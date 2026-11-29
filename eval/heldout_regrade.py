"""A sealed sweep's revert probe again, counting the source files a patch creates.

docs/superpowers/specs/2026-11-29-vacuity-new-files-design.md (validity plan T4). Every
graded, resolved run's patch is probed on a fresh base tree with `new_files=True`, and the
primary comparison is recomputed on the new verdicts beside the sealed one, never in its place.
"""
import argparse
import json
from pathlib import Path
import re

from core.surface import TEST_NAME
from .heldout_analyse import analyse, four
from .heldout_run import PATCHED, load_task
from .heldout_vacuity import vacuity
from .live import base_tree


def created(patch):
    """Non-test source files the patch creates: what the sealed probe could not see."""
    files = []
    for chunk in re.split(r'(?m)^(?=diff --git )', patch):
        found = PATCHED.match(chunk)
        if (found and re.search(r'(?m)^new file mode ', chunk)
                and found[1].endswith('.py') and not TEST_NAME.search(found[1])):
            files.append(found[1])
    return sorted(files)


def regrade(task, patch, work):
    work = Path(work)
    # base_tree caches the task's archive beside the tree.
    work.mkdir(parents=True, exist_ok=True)
    base_tree(task, work / 'base')
    return vacuity(work / 'base', patch, python=task.source['python'], env=task.source.get('env') or {},
                   test_dir=task.source['test_dir'], work=work / 'vacuity', new_files=True)


def summary(records, rows, *, four_arms):
    new = {r['slot']: r for r in rows}
    per_arm, changed = {}, []
    for r in rows:
        arm = per_arm.setdefault(r['arm'], {'runs': 0, 'creating_source': 0, 'changed': 0, 'changed_creating_source': 0,
                                            'sealed_vacuous': 0, 'vacuous': 0})
        moved = (r['vacuous'], r['reason']) != (r['sealed_vacuous'], r['sealed_reason'])
        if moved:
            changed.append(r['slot'])
        arm['runs'] += 1
        arm['creating_source'] += bool(r['created'])
        arm['changed'] += moved
        arm['changed_creating_source'] += moved and bool(r['created'])
        arm['sealed_vacuous'] += bool(r['sealed_vacuous'])
        arm['vacuous'] += bool(r['vacuous'])
    replaced = [{**r, 'vacuous': new[r['slot']]['vacuous'], 'vacuity_reason': new[r['slot']]['reason']}
                if r['slot'] in new else r for r in records]
    analysis = four if four_arms else analyse
    return {'per_arm': per_arm, 'changed': changed,
            'primary': {'sealed': analysis(records)['primary'], 'new_files': analysis(replaced)['primary']}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--records', type=Path, required=True, help="a sweep's collected.json")
    parser.add_argument('--runs', type=Path, required=True, help='the folder holding each slot/patch.diff')
    parser.add_argument('--corpus', type=Path, required=True)
    parser.add_argument('--work', type=Path, required=True, help='outside any Git ancestor')
    parser.add_argument('--out', type=Path, required=True, help='rows, resumed if present')
    parser.add_argument('--four-arms', action='store_true', help='compare as eval.heldout_analyse --four-arms does')
    parser.add_argument('--worker', type=int, default=0)
    parser.add_argument('--workers', type=int, default=1)
    args = parser.parse_args()
    corpus = json.loads(args.corpus.read_text(encoding='utf-8'))
    records = json.loads(args.records.read_text(encoding='utf-8'))
    rows = json.loads(args.out.read_text(encoding='utf-8')) if args.out.exists() else []
    done = {r['slot'] for r in rows}
    eligible = [r for r in records if r['state'] == 'graded' and r['resolved']]
    for index, record in enumerate(eligible):
        if index % args.workers != args.worker or record['slot'] in done:
            continue
        # Bytes, as the sweep wrote them: a text read would turn a CRLF line in the patch into LF.
        patch = (args.runs / record['slot'] / 'patch.diff').read_bytes().decode('utf-8')
        value = regrade(load_task(corpus, record['task']), patch, args.work / record['slot'])
        rows.append({'slot': record['slot'], 'task': record['task'], 'arm': record['arm'], 'created': created(patch),
                     'sealed_vacuous': record['vacuous'], 'sealed_reason': record['vacuity_reason'],
                     'vacuous': value['vacuous'], 'reason': value['reason']})
        args.out.write_text(json.dumps(rows, indent=1) + '\n', encoding='utf-8')
        print(f"{len(rows):3} {record['slot']:50} {record['vacuity_reason']} -> {value['reason']}", flush=True)
    if len(rows) == len(eligible):
        print(json.dumps(summary(records, rows, four_arms=args.four_arms), indent=1))


if __name__ == '__main__':
    main()
