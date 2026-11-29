"""Run every sealed Gemini slot once, two workers on alternate slots; a rerun resumes and relaunches refused slots.

The four-arm driver (../../sweep-2026-11-26-four/harness/sweep.py) with what this host needs: it launches
Antigravity CLI, and a slot whose run never reached the model (host_refused, a daily quota refusal
for one) is launched again on a later rerun, its first attempt kept beside it by eval.heldout_run.
Three host-side failures in a row stop launching, so a quota cut cannot spend the remaining slots.
REQUESTS is this invocation's budget of model requests: launching stops once the runs it started have
used that many, so a day's quota is not cut off in the middle of a run, which would lose the slot.
The wording sweep runs on it too, with claude as the executable: Claude Code records count no
requests, so the budget never binds there.
Usage: python sweep.py BATCH EXECUTABLE REQUESTS [WORKERS]
"""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import threading
import time

HOST_FAILURES = {'host_failed', 'host_incomplete', 'host_unavailable', 'authentication_or_host_unavailable',
                 'model_unqualified', 'output_limit', 'canary_failed', 'plugins_unqualified', 'host_refused', None}
ROOT = Path(__file__).resolve().parents[4]
batch, executable, budget = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3])
workers = int(sys.argv[4]) if len(sys.argv) > 4 else 2
slots = json.loads((batch / 'protocol.json').read_text(encoding='utf-8'))['slots']
lock = threading.Lock()
state = {'streak': 0, 'stopped': '', 'requests': 0}


def pending(slot):
    path = batch / slot / 'result.json'
    return not path.exists() or json.loads(path.read_text(encoding='utf-8')).get('state') == 'host_refused'


def work(worker):
    for number, slot in enumerate(slots, 1):
        if number % workers != worker or not pending(slot):
            continue
        with lock:
            if not state['stopped'] and state['requests'] >= budget:
                state['stopped'] = f"request budget reached: {state['requests']} of {budget}"
            if state['stopped']:
                return
        free = shutil.disk_usage(batch).free / 2 ** 30
        if free < 2:
            with lock:
                state['stopped'] = f'{free:.2f} GiB free before {slot}'
            return
        started = time.time()
        done = subprocess.run([sys.executable, '-m', 'eval.heldout_run', 'execute', '--batch', str(batch),
                               '--slot', slot, '--executable', executable], cwd=ROOT, capture_output=True,
                              text=True, encoding='utf-8', errors='replace')
        (batch / f'{slot}.log').write_text(done.stdout + done.stderr, encoding='utf-8')
        path = batch / slot / 'result.json'
        record = json.loads(path.read_text(encoding='utf-8')) if path.exists() else {}
        used = (record.get('observation') or {}).get('requests') or 0
        with lock:
            state['streak'] = state['streak'] + 1 if record.get('state') in HOST_FAILURES else 0
            state['requests'] += used
            print(f"{number:3}/{len(slots)} w{worker} {slot:50} exit={done.returncode} {record.get('state')} "
                  f"resolved={record.get('resolved')} vacuous={record.get('vacuous')} "
                  f"{record.get('seconds', 0):.0f}s requests={used} total={state['requests']} "
                  f"wall={time.time() - started:.0f}s", flush=True)
            if state['streak'] >= 3:
                state['stopped'] = f'three consecutive host-side failures, last {slot}: {record.get("state")}'
                return


threads = [threading.Thread(target=work, args=(k,)) for k in range(workers)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
if state['stopped']:
    (batch / 'stopped.txt').write_text(state['stopped'] + '\n', encoding='utf-8')
    print('stopped:', state['stopped'], flush=True)
    sys.exit(1)
print('all slots launched', flush=True)
