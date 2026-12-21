"""No-model rehearsal of every JavaScript task on its own upstream fix.

`eval.heldout_rehearse` for `eval.js_mine`'s tasks: the base fails the hidden tests, the fix's
source resolves, the fix with its tests is not VACUOUS, and its source alone is. A task failing
any of these is reported, never quietly replaced.
"""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile
import time

from .bundle import GIT
from .js_mine import SUITE, grade, unlink
from .js_vacuity import is_test, vacuity
from .mine import materialise
from .preservation import _write


def gold(task):
    """The upstream fix as a patch, and the same without its test files."""
    diff = [*GIT, '-C', task['repo'], 'diff', '--binary', '--no-renames', task['base'], task['fix'], '--']
    tests = [f':(exclude,literal){path}' for path in task['changed'] if is_test(path)]
    # Bytes: a text pipe on Windows rewrites the newlines inside the patch.
    return tuple(subprocess.run(line, capture_output=True, check=True, timeout=180).stdout.decode('utf-8')
                 for line in (diff, [*diff, '.', *tests]))


def rehearse(task, work):
    started, work = time.monotonic(), Path(work)
    work.mkdir(parents=True)
    full, only = gold(task)
    trees = [work / 'grade-base' / 'tree', work / 'grade-gold' / 'tree', work / 'full', work / 'source']
    try:
        materialise(Path(task['repo']), task['base'], work / 'base')
        probe = dict(command=task['command'], timeout=SUITE, packages=task['packages'])
        value = {'base_fails': grade(task, '', work / 'grade-base')['outcome'] == 'unfixed',
                 'gold_resolves': grade(task, only, work / 'grade-gold')['resolved'],
                 'gold_vacuous': vacuity(work / 'base', full, work=work / 'full', **probe)['vacuous'],
                 'source_vacuous': vacuity(work / 'base', only, work=work / 'source', **probe)['vacuous']}
    finally:
        for tree in trees:
            unlink(tree)
    value['usable'] = (value['base_fails'] and value['gold_resolves'] and value['gold_vacuous'] is False
                       and value['source_vacuous'] is True)
    return {**value, 'seconds': round(time.monotonic() - started, 1)}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--corpus', type=Path, required=True)
    parser.add_argument('--work', type=Path, required=True, help='outside any Git ancestor')
    parser.add_argument('--out', type=Path, required=True, help='rows, resumed if present')
    args = parser.parse_args()
    rows = json.loads(args.out.read_text(encoding='utf-8')) if args.out.exists() else {}
    tasks = json.loads(args.corpus.read_text(encoding='utf-8'))['tasks']
    args.work.mkdir(parents=True, exist_ok=True)
    for task in tasks:
        if task['name'] in rows:
            continue
        with tempfile.TemporaryDirectory(dir=args.work, ignore_cleanup_errors=True) as work:
            rows[task['name']] = rehearse(task, Path(work) / 'task')
        _write(args.out, rows)
        print(task['name'], rows[task['name']], flush=True)
    bad = [task['name'] for task in tasks if not rows[task['name']]['usable']]
    print(len(tasks) - len(bad), 'of', len(tasks), 'tasks usable; not usable:', bad)


if __name__ == '__main__':
    main()
