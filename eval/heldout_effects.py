"""Effect sizes and validity checks for the held-out sweeps (docs/paper/validity-plan.md, T3, T5, T6).

Added after the four-arm pre-registration and reported as added: task-clustered bootstrap
intervals for every pair's VACUOUS difference, whether agent patches reproduce the
upstream change, and the differences split by upstream fix size.
"""
import argparse
import json
from pathlib import Path
import random
import statistics
import subprocess

from core.surface import TEST_NAME
from .heldout_analyse import FOUR_ARMS, PAIRS
from .heldout_rehearse import gold
from .heldout_run import PATCHED, load_task

SEED, RESAMPLES = 20261129, 10000
# T6: nothing against the instruction, and the instruction against ElevenPowers.
SPLIT = (('ordinary', 'instructed'), ('instructed', 'assisted'))


def _share(runs):
    resolved = [r for r in runs if r['resolved'] and r['vacuous'] is not None]
    return sum(r['vacuous'] for r in resolved) / len(resolved) if resolved else None


def bootstrap(records, first, second, *, resamples=RESAMPLES, seed=SEED):
    """first - second pooled VACUOUS share among resolved runs, with a 95% interval over tasks."""
    graded = [r for r in records if r['state'] == 'graded' and r['arm'] in (first, second)]
    by_task = {}
    for r in graded:
        by_task.setdefault(r['task'], []).append(r)
    tasks = sorted(by_task)

    def difference(sample):
        runs = [r for task in sample for r in by_task[task]]
        a, b = _share([r for r in runs if r['arm'] == first]), _share([r for r in runs if r['arm'] == second])
        return None if a is None or b is None else a - b

    draw = random.Random(seed)
    values = sorted(v for v in (difference(draw.choices(tasks, k=len(tasks))) for _ in range(resamples))
                    if v is not None)
    return {'difference': difference(tasks), 'low': values[int(0.025 * (len(values) - 1))],
            'high': values[int(0.975 * (len(values) - 1))], 'tasks': len(tasks)}


def _source_lines(patch):
    """The non-test changed lines, whitespace removed, per file."""
    lines, here = [], None
    for line in patch.splitlines():
        found = PATCHED.match(line)
        if found:
            here = None if TEST_NAME.search(found[1]) else found[1]
        elif here and line[:1] in '+-' and not line.startswith(('+++', '---')):
            lines.append((here, line[0], ''.join(line[1:].split())))
    return sorted(lines)


def matches_upstream(patch, upstream):
    return _source_lines(patch) == _source_lines(upstream)


def report(records, runs, corpus):
    """T3 intervals, T5 dates and upstream matches, T6 split by fix size, for one sweep's records."""
    tasks = {t['name']: t for t in corpus['tasks']}
    upstream, dates, sizes = {}, {}, {}
    for name in sorted({r['task'] for r in records}):
        task = load_task(corpus, name)
        upstream[name] = gold(task)[1]
        dates[name] = subprocess.run(['git', '-C', tasks[name]['repo'], 'show', '-s', '--format=%cs',
                                      tasks[name]['fix']], capture_output=True, text=True).stdout.strip()
        sizes[name] = sum(1 for _, sign, _ in _source_lines(upstream[name]))
    pairs = [(a, b) for a, b in PAIRS if {a, b} <= {r['arm'] for r in records}]
    intervals = {f'{a} - {b}': bootstrap(records, a, b) for a, b in pairs}
    matched = {}
    for r in records:
        if r['state'] == 'graded' and r['resolved']:
            patch = (runs / r['slot'] / 'patch.diff').read_text(encoding='utf-8', errors='replace')
            row = matched.setdefault(r['arm'], {'resolved': 0, 'matching_upstream': 0, 'matching_vacuous': 0,
                                                'matching_on_small_fixes': 0})
            row['resolved'] += 1
            if matches_upstream(patch, upstream[r['task']]):
                row['matching_upstream'] += 1
                row['matching_vacuous'] += bool(r['vacuous'])
                row['matching_on_small_fixes'] += sizes[r['task']] <= statistics.median(sizes.values())
    middle = statistics.median(sizes.values())
    halves = {}
    for label, keep in (('small', lambda n: n <= middle), ('large', lambda n: n > middle)):
        subset = [r for r in records if keep(sizes[r['task']])]
        halves[label] = {'tasks': sum(keep(n) for n in sizes.values()),
                         'vacuous_share': {arm: _share([r for r in subset if r['state'] == 'graded' and r['arm'] == arm])
                                           for arm in FOUR_ARMS if any(r['arm'] == arm for r in subset)},
                         'intervals': {f'{a} - {b}': bootstrap(subset, a, b) for a, b in SPLIT if (a, b) in pairs}}
    return {'intervals': intervals, 'fix_dates': {'earliest': min(dates.values()), 'latest': max(dates.values())},
            'matching_upstream': matched, 'size_median_lines': middle, 'by_size': halves}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--records', type=Path, required=True)
    parser.add_argument('--runs', type=Path, required=True)
    parser.add_argument('--corpus', type=Path, required=True)
    args = parser.parse_args()
    value = report(json.loads(args.records.read_text(encoding='utf-8')), args.runs,
                   json.loads(args.corpus.read_text(encoding='utf-8')))
    print(json.dumps(value, indent=1))


if __name__ == '__main__':
    main()
