"""Two more workers for a sweep already running: they launch slots from the last one backwards.

Added 2026-11-29 while the forward driver (sweep-2026-11-26-four/harness/sweep.py) was at slot 86,
to finish sooner. They stop MARGIN slots before the highest slot the forward workers have
started, so the two drivers never reach for the same slot; the forward driver skips every slot
these launched, since each has a result.json from its first second. Same launch, same guard.
Usage: python tail.py BATCH [WORKERS]
"""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import threading
import time

HOST_FAILURES = {'host_failed', 'host_incomplete', 'host_unavailable', 'authentication_or_host_unavailable',
                 'model_unqualified', 'output_limit', 'canary_failed', 'plugins_unqualified', None}
MARGIN = 16
batch = Path(sys.argv[1])
workers = int(sys.argv[2]) if len(sys.argv) > 2 else 2
slots = json.loads((batch / 'protocol.json').read_text(encoding='utf-8'))['slots']
lock = threading.Lock()
state = {'streak': 0, 'stopped': '', 'lowest': len(slots) + 1}


def forward_frontier():
    started = [n for n, slot in enumerate(slots, 1) if n < state['lowest'] and (batch / slot / 'result.json').exists()]
    return max(started, default=0)


def work(worker):
    for number in range(len(slots), 0, -1):
        slot = slots[number - 1]
        if number % workers != worker:
            continue
        with lock:
            if state['stopped']:
                return
            if (batch / slot / 'result.json').exists():
                continue
            if number - forward_frontier() <= MARGIN:
                state['stopped'] = f'met the forward workers at slot {number}'
                return
            state['lowest'] = min(state['lowest'], number)
        free = shutil.disk_usage(batch).free / 2 ** 30
        if free < 2:
            with lock:
                state['stopped'] = f'{free:.2f} GiB free before {slot}'
            return
        started = time.time()
        done = subprocess.run([sys.executable, '-m', 'eval.heldout_run', 'execute', '--batch', str(batch),
                               '--slot', slot], cwd='E:/ElevenPowers', capture_output=True, text=True,
                              encoding='utf-8', errors='replace')
        (batch / f'{slot}.log').write_text(done.stdout + done.stderr, encoding='utf-8')
        path = batch / slot / 'result.json'
        record = json.loads(path.read_text(encoding='utf-8')) if path.exists() else {}
        with lock:
            state['streak'] = state['streak'] + 1 if record.get('state') in HOST_FAILURES else 0
            print(f"{number:3}/{len(slots)} t{worker} {slot:50} exit={done.returncode} {record.get('state')} "
                  f"resolved={record.get('resolved')} vacuous={record.get('vacuous')} "
                  f"{record.get('seconds', 0):.0f}s ${record.get('cost', 0):.3f} wall={time.time() - started:.0f}s",
                  flush=True)
            if state['streak'] >= 3:
                state['stopped'] = f'three consecutive host-side failures, last {slot}: {record.get("state")}'
                return


threads = [threading.Thread(target=work, args=(k,)) for k in range(workers)]
for thread in threads:
    thread.start()
for thread in threads:
    thread.join()
print('tail stopped:', state['stopped'] or 'every slot launched', flush=True)
if state['stopped'].startswith(('three', 'disk')) or 'GiB' in state['stopped']:
    sys.exit(1)
