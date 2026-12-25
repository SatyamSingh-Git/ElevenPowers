"""Run a JavaScript project's own test command and name every test's result.

mocha, vitest, node:test and jest, each read from a report it writes to a file, never from
console text. A test is `file::full title`; one that is skipped is left out, and of several
with one name all must pass. A test file that does not load is a failed `file::`, except in
mocha, which then writes no report: None, meaning no test is known to have passed.
"""
import json
from pathlib import Path
import re
import shlex
import shutil
import tempfile

from core.process import run
from core.surface import TEST_NAME

RUNNERS = ('mocha', 'vitest', 'jest')
OTHERS = ('ava', 'borp', 'jasmine', 'karma', 'lab', 'qunit', 'tap', 'tape', 'uvu')
REPORTER = Path(__file__).with_name('js_reporter.mjs')
MOCHA_REPORTER = Path(__file__).with_name('js_mocha_reporter.cjs')
VALUED = re.compile(r'^(-R|--reporter|--reporters|--reporter-options?|-O|--outputFile|--test-reporter|--test-reporter-destination|--timeouts?|--testTimeout)$')
# Per test, in ms: the runners' own 2 to 5 s defaults fail slow tests on a busy machine.
LIMIT = '60000'
DROPPED = re.compile(r'^(--reporters?|--reporter-options?|--outputFile|--test-reporter|--test-reporter-destination|--timeouts?|--testTimeout|--coverage(\.\w+)*)(=|$)')


def _words(text):
    try:
        return shlex.split(text)
    except ValueError:
        return []


def _arguments(words):
    kept, skip = [], False
    for word in words:
        if skip:
            skip = False
        elif VALUED.match(word):
            skip = True
        elif not DROPPED.match(word):
            kept.append(word)
    return kept


def _steps(scripts, script, depth=0):
    for part in re.split(r'&&|\|\||;', scripts.get(script) or ''):
        words = _words(part)
        if words[:2] == ['npm', 'run'] and len(words) > 2 and depth < 3:
            yield from _steps(scripts, words[2], depth + 1)
        else:
            yield words


def command(package):
    """(runner, arguments) from the package's test script, following `npm run`.

    None if its first tests run another way: a runner named later covers only a side suite.
    """
    for words in _steps(package.get('scripts') or {}, 'test'):
        for i, word in enumerate(words):
            if word in RUNNERS:
                rest = _arguments(words[i + 1:])
                return (word, ['run', *(w for w in rest if w not in ('run', 'watch'))] if word == 'vitest' else rest)
            if word == 'node' and '--test' in words[i:]:
                return 'node', _arguments(words[i + 1:])
            if word in OTHERS or word == 'node' and any(TEST_NAME.search(w) for w in words[i + 1:]):
                return None
    return None


def _named(rows, root):
    value = {}
    for file, title, passed in rows:
        path = Path(file)
        if path.is_absolute():
            path = path.resolve().relative_to(Path(root).resolve())
        name = f'{path.as_posix()}::{title}'
        value[name] = value.get(name, True) and passed
    return value


def read_mocha(report, root):
    return _named([(r['file'], r['fullTitle'], passed) for key, passed in (('passes', True), ('failures', False))
                   for r in report[key]], root)


def read_jest(report, root):
    rows = []
    for file in report['testResults']:
        rows += [(file['name'], r['fullName'], r['status'] == 'passed') for r in file['assertionResults']
                 if r['status'] in ('passed', 'failed')]
        if file['status'] == 'failed' and not file['assertionResults']:
            rows.append((file['name'], '', False))
    return _named(rows, root)


def _program(root, runner):
    home = Path(root) / 'node_modules' / runner
    try:
        entry = json.loads((home / 'package.json').read_text(encoding='utf-8'))['bin']
    except FileNotFoundError:
        return None
    return home / (entry if isinstance(entry, str) else entry[runner])


def tests(root, command, *, timeout, env=None):
    """{test: passed}, or None when the runner wrote no report. A timeout is raised."""
    runner, arguments = command
    node = shutil.which('node')
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as scratch:
        report = Path(scratch) / 'report.json'
        if runner == 'node':
            line = [node, f'--test-reporter={REPORTER.as_uri()}', f'--test-reporter-destination={report}', *arguments]
        else:
            program = _program(root, runner)
            if not program:
                return None
            flags = {'mocha': ['--reporter', str(MOCHA_REPORTER), '--reporter-options', f'output={report}', '--timeout', LIMIT],
                     'vitest': ['--reporter=json', f'--outputFile={report}', f'--testTimeout={LIMIT}'],
                     'jest': ['--json', f'--outputFile={report}', f'--testTimeout={LIMIT}']}[runner]
            line = [node, str(program), *arguments, *flags]
        run(line, cwd=Path(root), timeout=timeout, shell=False, env=env)
        text = report.read_text(encoding='utf-8') if report.exists() else ''
    if not text.strip():
        return None
    if runner == 'node':
        rows = [json.loads(line) for line in text.splitlines()]
        return _named([(r['file'] or r['name'], r['title'], r['passed']) for r in rows], root)
    return (read_mocha if runner == 'mocha' else read_jest)(json.loads(text), root)
