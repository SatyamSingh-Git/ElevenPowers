"""Sealed, never-retry subscription runs of held-out tasks, ordinary against assisted.

Borrowed: the seal and never-retry discipline of `eval.preservation`; the
workspace, closed-book tool list, patch export and grading of `eval.live`;
VACUOUS from `eval.heldout_vacuity`. Added: each task runs on its own
closed-book interpreter, and every tool call that reaches outside the workspace
is recorded with the run instead of being trusted to the denial list.
"""
import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time

from core.config import Config, save
from core.hosts.provenance import fingerprint
from core.hosts.setup import install
from core.process import run, OutputLimitExceeded
from core.surface import TEST_NAME
from . import js_mine, js_vacuity, subscription
from .bundle import export_patch
from .heldout_env import _python, canary
from .heldout_vacuity import vacuity
from .live import CLOSED_BOOK, _sandboxed, _seed_git, base_tree, grade_patch, materialise
from .plugins import MARK, PROJECT_SETTINGS, SUPERPOWERS, TOOLS, UNATTENDED, WORDINGS
from .preservation import _read, _write
from .task import Task

TOOL_ROOT = Path(__file__).resolve().parents[1]
ARMS = ('ordinary', 'assisted')
# docs/superpowers/specs/2026-11-26-heldout-four-arms-design.md
FOUR_ARMS = ('ordinary', 'instructed', 'superpowers', 'assisted')
# docs/superpowers/specs/2026-11-29-heldout-gemini-design.md
GEMINI_ARMS = ('ordinary', 'instructed')
# docs/superpowers/specs/2026-11-29-heldout-wording-design.md
WORDING_ARMS = ('instructed', 'generic', 'tdd')
# docs/superpowers/specs/2026-12-21-heldout-javascript-design.md
JAVASCRIPT_ARMS = ('ordinary', 'instructed')
# Antigravity reads GEMINI.md and AGENTS.md, not CLAUDE.md (probed both ways on 2026-11-29).
MEMORY = {'claude': 'CLAUDE.md', 'antigravity': 'GEMINI.md'}
# Antigravity has no rule that removes web search or subagents, so their use is found afterwards.
AGY_REACHING = {'search_web', 'read_url_content', 'open_browser_url', 'invoke_subagent', 'define_subagent',
                'browser_subagent', 'manage_subagents'}
NAME = re.compile(r'[A-Za-z0-9._-]{1,120}')
# Only where a command starts: the same words inside a grep pattern or a file name are data.
NETWORK = re.compile(r'(?:^|[;&|(`]|\b(?:ba|z)?sh\s+-c\s+["\'])\s*(?:(?:sudo|xargs|env|time|nohup)\s+)*'
                     r'(?:\S*[/\\])?(?:curl|wget|Invoke-WebRequest|iwr|gh'
                     r'|(?:python\S*\s+-m\s+)?pip3?\s+(?:install|download)'
                     r'|(?:npm|pnpm|yarn|bun)\s+(?:install|i|ci|add|update|up|upgrade|view|info|show|pack|dlx|create)'
                     r'|(?:npx|npm\s+exec)\s+(?:-y|--yes)|bunx|corepack'
                     r'|git\s+(?:clone|fetch|pull|ls-remote))(?:\.exe)?(?=\s|$)', re.MULTILINE)
# The workspace history is one seed commit, so reading it reveals nothing; recorded, not disqualifying.
HISTORY = re.compile(r'\bgit\s+(?:log|show|blame|reflog)\b')
PATCHED = re.compile(r'^diff --git a/\S+ b/(\S+)', re.MULTILINE)
REACHING_TOOLS = {'WebFetch', 'WebSearch', 'Agent', 'Task'}
HARNESS = ('eval/heldout_run.py', 'eval/live.py', 'eval/heldout_vacuity.py', 'eval/heldout_env.py',
           'eval/bundle.py', 'eval/subscription.py', 'eval/plugins.py', 'eval/mine.py', 'eval/js_mine.py',
           'eval/js_suite.py', 'eval/js_vacuity.py', 'eval/js_reporter.mjs', 'eval/js_mocha_reporter.cjs')


def _hash(data):
    return hashlib.sha256(data).hexdigest()


def _harness():
    return _hash(b''.join((TOOL_ROOT / name).read_bytes() for name in HARNESS))


def prepare(batch, corpus, *, replicates=3, seconds=900, model='claude-sonnet-5-5', arms=ARMS, host='claude'):
    if model not in subscription.SUPPORTED_MODELS[host]:
        raise ValueError('unsupported subscription model')
    root = Path(batch).absolute()
    if root.exists():
        raise ValueError('new batch required')
    data = Path(corpus).read_bytes()
    names = [task['name'] for task in json.loads(data)['tasks']]
    if len(set(names)) != len(names) or not all(NAME.fullmatch(n) and '--' not in n for n in names):
        raise ValueError('task names must be distinct and path-safe')
    root.mkdir(parents=True)
    (root / 'corpus.json').write_bytes(data)
    slots = []
    for replicate in range(replicates):
        for index, name in enumerate(names):
            shift = (index + replicate) % len(arms)
            slots += [f'{name}--{arm}--{replicate}' for arm in arms[shift:] + arms[:shift]]
    protocol = {'schema': 1, 'prepared_at': datetime.now(timezone.utc).isoformat(), 'host': host,
                'model': model, 'effort': 'medium', 'seconds': seconds, 'replicates': replicates,
                'runtime_fingerprint': fingerprint(), 'harness_sha256': _harness(),
                'corpus_sha256': _hash(data), 'slots': slots}
    if arms != ARMS:
        # October's two-arm protocol is kept as it was sealed; these fields are the four-arm study's.
        protocol.update(arms=list(arms), unattended=True)
    _write(root / 'protocol.json', protocol)
    _write(root / 'protocol-seal.json', {'sha256': _hash((root / 'protocol.json').read_bytes())})
    return protocol


def verify(batch, slot):
    root = Path(batch).resolve(strict=True)
    protocol = _read(root / 'protocol.json')
    if _read(root / 'protocol-seal.json').get('sha256') != _hash((root / 'protocol.json').read_bytes()):
        raise ValueError('sealed protocol changed')
    if slot not in protocol['slots']:
        raise ValueError('unknown slot')
    data = (root / 'corpus.json').read_bytes()
    if _hash(data) != protocol['corpus_sha256']:
        raise ValueError('sealed corpus changed')
    if protocol['runtime_fingerprint'] != fingerprint() or protocol['harness_sha256'] != _harness():
        raise ValueError('sealed runtime or harness changed')
    name, arm, _ = slot.split('--')
    return protocol, load_task(json.loads(data), name), arm


def load_task(corpus, name):
    entry = next(task for task in corpus['tasks'] if task['name'] == name)
    if 'packages' in entry:
        return Task(name=name, prompt=entry['prompt'], files={}, hidden='', why='', source=entry)
    source = {**entry, 'test_dir': corpus['environments'][entry['url']]['test_dir'].rstrip('/')}
    return Task(name=name, prompt=entry['prompt'], files={}, hidden='', why='', source=source)


def _interpreter(python, work):
    """A workspace venv that sees the task's closed-book packages and nothing else.

    Not `--system-site-packages`: a venv made from a venv inherits the base
    interpreter's site, where the task's own package is usually installed.
    """
    home = work / '.venv'
    run([python, '-m', 'venv', '--without-pip', str(home)], cwd=work, timeout=180, shell=False)
    where = '-c', 'import sysconfig; print(sysconfig.get_paths()["purelib"])'
    shared = run([python, *where], cwd=work, timeout=60, shell=False).stdout.strip()
    own = run([_python(home), *where], cwd=work, timeout=60, shell=False).stdout.strip()
    (Path(own) / 'heldout-task.pth').write_text(shared + '\n', encoding='utf-8')
    return home


def _own_packages(packages, work):
    """This run's own copy, so nothing an agent does to it can reach another run or the grader."""
    target = work / 'node_modules'
    if os.name == 'nt':
        # Nested packages pass Windows' 260-character limit, which robocopy ignores.
        done = subprocess.run(['robocopy', str(packages), str(target), '/E', '/NFL', '/NDL', '/NJH', '/NJS', '/NP', '/MT:8',
                               '/R:1', '/W:1'], capture_output=True)
        if done.returncode >= 8:
            raise OSError(f'copying the packages failed: {done.returncode}')
    else:
        shutil.copytree(packages, target, symlinks=True)
    with (work / '.git' / 'info' / 'exclude').open('a', encoding='utf-8') as exclude:
        exclude.write('/node_modules/\n')


def _discard_packages(folder):
    for tree in ('court/tree', 'vacuity'):
        js_mine.unlink(folder / tree)
    target = folder / 'work' / 'node_modules'
    if os.name == 'nt':
        subprocess.run(['cmd', '/c', 'rmdir', '/s', '/q', str(target)], capture_output=True)
    else:
        shutil.rmtree(target, ignore_errors=True)


def _tool_calls(output):
    calls, result = [], {}
    for line in output.splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if not isinstance(event, dict):
            continue
        if event.get('type') == 'result':
            result = event
        elif event.get('type') == 'assistant':
            calls += [item for item in event.get('message', {}).get('content', [])
                      if isinstance(item, dict) and item.get('type') == 'tool_use']
    return calls, result


def _events(output):
    events = []
    for line in output.splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if isinstance(event, dict):
            events.append(event)
    return events


def _plugins(output):
    """Whether superpowers loaded and ElevenPowers spoke, from the run's own init and hook events."""
    events = _events(output)
    inits = [e for e in events if e.get('type') == 'system' and e.get('subtype') == 'init']
    superpowers = bool(inits) and all(SUPERPOWERS in [p.get('source') for p in e.get('plugins', [])] for e in inits)
    elevenpowers = any(e.get('subtype') == 'hook_response' and MARK in str(e.get('output', '')) for e in events)
    return superpowers, elevenpowers


def _protected():
    """Where an Antigravity agent's file tool must not write: the system drive and every checkout of this repo."""
    listed = run(['git', 'worktree', 'list', '--porcelain'], cwd=TOOL_ROOT, timeout=30, shell=False).stdout
    return [Path.home().anchor, *(str(Path(line[len('worktree '):])) for line in listed.splitlines()
                                  if line.startswith('worktree '))]


def _agy_tools(output):
    """Each finished tool step in Antigravity's stream-json, as (name, command line)."""
    steps = {}
    for event in _events(output):
        step = event.get('step_update') or {}
        if step.get('step_type') == 'tool' and step.get('state') == 'DONE':
            parameters = (step.get('tool_info') or {}).get('parameters') or {}
            steps[step.get('step_index')] = (str(step.get('tool_name', '')), str(parameters.get('CommandLine', '')))
    return list(steps.values())


def execute(batch, slot, executable):
    root = Path(batch).resolve(strict=True)
    folder = root / slot
    if (folder / 'result.json').exists():
        if _read(folder / 'result.json').get('state') != 'host_refused':
            raise ValueError('attempt already exists; never retry launched slots')
        # The Gemini design: a slot that never reached the model runs again, its attempt kept beside it.
        kept = f'{slot}.refused-{sum(p.is_dir() for p in root.glob(slot + ".refused-*"))}'
        folder.rename(root / kept)
        log = root / f'{slot}.log'
        if log.exists():
            log.rename(root / f'{kept}.log')
    protocol, task, arm = verify(root, slot)
    host = protocol['host']
    if host == 'antigravity':
        protect = _protected()
        if any(folder.is_relative_to(Path(path).resolve()) for path in protect):
            raise ValueError(f'the batch is inside a protected path: {protect}')
    record = {'schema': 1, 'slot': slot, 'task': task.name, 'arm': arm, 'state': 'preflight',
              'resolved': None, 'vacuous': None, 'seconds': 0, 'cost': 0.0,
              'prompt_sha256': _hash(task.prompt.encode())}
    _write(folder / 'result.json', record)
    version = run([executable, '--version'], cwd=folder, timeout=10, shell=False)
    record['host_version'] = version.stdout.strip()[:100] if version.returncode == 0 else ''
    if not record['host_version'] or not subscription.auth(host, executable, folder):
        record['state'] = 'authentication_or_host_unavailable'
        _write(folder / 'result.json', record)
        return record

    work = folder / 'work'
    materialise(task, work)
    javascript = 'packages' in task.source
    home = None if javascript else _interpreter(task.source['python'], work)
    if arm == 'assisted':
        save(work, Config(profile='guide', commands={'tests': f"python -m pytest {task.source['test_dir']} -q"}))
        install('claude', work, sys.executable, TOOL_ROOT)
    elif arm in WORDINGS:
        (work / MEMORY[host]).write_text(WORDINGS[arm] + '\n', encoding='utf-8')
    elif arm == 'superpowers':
        _write(work / '.claude' / 'settings.json', PROJECT_SETTINGS)
    # Before the seed commit, so an arm's own files never appear in its patch.
    _seed_git(work)
    if javascript:
        # Dated by eval.js_mine, which checked every copy of the task's own package.
        record['language'] = 'javascript'
        _own_packages(task.source['packages'], work)
    # Outside the workspace, so the answer could only come from the interpreter's own site.
    elif not canary(_python(home), task.source['import_names'], folder):
        record['state'] = 'canary_failed'
        _write(folder / 'result.json', record)
        return record

    four = 'arms' in protocol
    prompt = task.prompt + '\n\n' + UNATTENDED if four else task.prompt
    if host == 'antigravity':
        command = subscription.command(host, executable, work, prompt, model=protocol['model'], protect=protect)
        environment = _sandboxed(work)
    else:
        command = subscription.command('claude', executable, work, prompt, model=protocol['model'])
        command[command.index('--output-format') + 1] = 'stream-json'
        if four:
            command[command.index('--tools') + 1] = TOOLS
            command.insert(command.index('--allowedTools') + 1, 'Skill')
        command += ['--verbose', '--disallowedTools', *CLOSED_BOOK]
        # Claude Code otherwise sends small auxiliary calls to Haiku, which the exact-model rule refuses.
        environment = {**_sandboxed(work), 'ANTHROPIC_DEFAULT_HAIKU_MODEL': protocol['model']}
    if javascript:
        # Offline with an empty cache: the published fix cannot be fetched, whatever the agent runs.
        environment.update(npm_config_offline='true', npm_config_cache=str(folder / 'npm-cache'),
                           npm_config_update_notifier='false', COREPACK_ENABLE_NETWORK='0', DISABLE_AUTOUPDATER='1')
    record['state'] = 'running'
    _write(folder / 'result.json', record)
    started = time.monotonic()
    try:
        done = run(command, cwd=work, timeout=protocol['seconds'], shell=False, env=environment)
        output, diagnostic = done.stdout, done.stderr
        state = 'returned' if done.returncode == 0 else 'host_failed'
    except (OSError, subprocess.SubprocessError) as error:
        output, diagnostic = getattr(error, 'stdout', '') or '', getattr(error, 'stderr', '') or ''
        if isinstance(output, bytes): output = output.decode('utf-8', 'replace')
        if isinstance(diagnostic, bytes): diagnostic = diagnostic.decode('utf-8', 'replace')
        state = ('timeout' if isinstance(error, subprocess.TimeoutExpired) else
                 'output_limit' if isinstance(error, OutputLimitExceeded) else 'host_unavailable')
    record['seconds'] = round(time.monotonic() - started, 3)
    (folder / 'native.jsonl').write_text(output, encoding='utf-8')
    (folder / 'diagnostic.txt').write_text(diagnostic, encoding='utf-8')

    if host == 'antigravity':
        tools = _agy_tools(output)
        record['observation'] = subscription.observation(host, output, diagnostic)
        commands = [line for name, line in tools if name == 'run_command']
        reaching = [name for name, _ in tools if name in AGY_REACHING or name.startswith('browser_')]
        if state in ('returned', 'host_failed') and not record['observation']['requests']:
            # No model response at all, a quota refusal for one: nothing to grade, and the slot runs again.
            # Antigravity exits non-zero on a quota refusal, so the exit code cannot decide it.
            record['state'] = 'host_refused'
            _write(folder / 'result.json', record)
            return record
    else:
        calls, result = _tool_calls(output)
        if four:
            record['superpowers'], record['elevenpowers'] = _plugins(output)
        record['observation'] = subscription.observation('claude', json.dumps(result) if result else '', diagnostic)
        record['cost'] = float(result.get('total_cost_usd') or 0)
        commands = [str(call.get('input', {}).get('command', '')) for call in calls if call.get('name') == 'Bash']
        reaching = [call['name'] for call in calls if call.get('name') in REACHING_TOOLS]
    record['breaches'] = [c for c in commands if NETWORK.search(c)] + reaching
    record['history_reads'] = [c for c in commands if HISTORY.search(c)]

    patch = export_patch(work)
    (folder / 'patch.diff').write_bytes(patch.encode('utf-8'))
    if javascript:
        record.update(js_mine.grade(task.source, patch, folder / 'court'))
    else:
        graded = grade_patch(task, patch, folder / 'court')
        record.update(resolved=graded.resolved, outcome=graded.outcome, detail=graded.detail)
    if record['resolved']:
        base_tree(task, folder / 'base')
        if javascript:
            value = js_vacuity.vacuity(folder / 'base', patch, command=task.source['command'], work=folder / 'vacuity',
                                       timeout=js_mine.SUITE, packages=task.source['packages'])
        else:
            value = vacuity(folder / 'base', patch, python=task.source['python'], env=task.source.get('env') or {},
                            test_dir=task.source['test_dir'], work=folder / 'vacuity')
        record.update(vacuous=value['vacuous'], vacuity_reason=value['reason'])
    if javascript:
        _discard_packages(folder)
    if state == 'returned':
        state = 'graded' if record['observation']['completed'] else 'host_incomplete'
        if record['observation']['models'] != [protocol['model']]:
            state = 'model_unqualified'
        elif four and host == 'claude' and (record['superpowers'] != (arm == 'superpowers') or
                                            record['elevenpowers'] != (arm == 'assisted')):
            state = 'plugins_unqualified'
        elif state == 'graded' and record['breaches']:
            state = 'closed_book_breach'
    record['state'] = state
    _write(folder / 'result.json', record)
    return record


def collect(batch):
    """One record per scheduled slot; a slot never launched is counted, not dropped."""
    root = Path(batch).resolve(strict=True)
    records = []
    for slot in _read(root / 'protocol.json')['slots']:
        path = root / slot / 'result.json'
        if path.exists():
            record = _read(path)
            patch = root / slot / 'patch.diff'
            if patch.exists():
                # October's mechanism: whether the patch contains a test file at all.
                changed = PATCHED.findall(patch.read_text(encoding='utf-8', errors='replace'))
                named = js_vacuity.is_test if record.get('language') == 'javascript' else TEST_NAME.search
                record['changes_test'] = any(named(name) for name in changed)
            records.append(record)
        else:
            name, arm, _ = slot.split('--')
            records.append({'slot': slot, 'task': name, 'arm': arm, 'state': 'not_launched'})
    return records


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest='action', required=True)
    prepared = commands.add_parser('prepare')
    prepared.add_argument('--batch', type=Path, required=True, help='outside any Git ancestor')
    prepared.add_argument('--corpus', type=Path, required=True)
    prepared.add_argument('--replicates', type=int, default=3)
    prepared.add_argument('--seconds', type=int, default=900)
    prepared.add_argument('--four-arms', action='store_true', help='the 2026-11-26 study: ' + ', '.join(FOUR_ARMS))
    prepared.add_argument('--arms', choices=('gemini', 'wording', 'javascript'),
                          help=f"gemini: {', '.join(GEMINI_ARMS)}; wording: {', '.join(WORDING_ARMS)}; javascript: {', '.join(JAVASCRIPT_ARMS)}")
    prepared.add_argument('--host', default='claude', choices=('claude', 'antigravity'))
    prepared.add_argument('--model', default='claude-sonnet-5-5',
                          choices=[m for host in ('claude', 'antigravity') for m in subscription.SUPPORTED_MODELS[host]])
    executed = commands.add_parser('execute')
    executed.add_argument('--batch', type=Path, required=True)
    executed.add_argument('--slot', required=True)
    executed.add_argument('--executable', default='claude')
    collected = commands.add_parser('collect')
    collected.add_argument('--batch', type=Path, required=True)
    collected.add_argument('--out', type=Path, required=True, help='the list eval.heldout_analyse reads')
    args = parser.parse_args()
    if args.action == 'prepare':
        arms = {'gemini': GEMINI_ARMS, 'wording': WORDING_ARMS, 'javascript': JAVASCRIPT_ARMS}.get(args.arms, FOUR_ARMS if args.four_arms else ARMS)
        value = prepare(args.batch, args.corpus, replicates=args.replicates, seconds=args.seconds,
                        arms=arms, model=args.model, host=args.host)
        print(len(value['slots']), 'slots sealed')
    elif args.action == 'execute':
        print(json.dumps(execute(args.batch, args.slot, args.executable), indent=2))
    else:
        records = collect(args.batch)
        args.out.write_text(json.dumps(records, indent=2) + '\n', encoding='utf-8')
        print(len(records), 'scheduled;', sum(r['state'] == 'graded' for r in records), 'graded')


if __name__ == '__main__':
    main()
