"""Mine and grade JavaScript tasks by the frozen rule
(docs/superpowers/specs/2026-12-21-heldout-javascript-design.md).

`eval.mine`'s procedure on npm projects. Each task gets its own dependencies, installed as of its
parent commit's date with install scripts off, so nothing published later is within reach.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import urllib.parse
import urllib.request

from core.process import run
from .bundle import GIT, apply_patch
from .heldout_sample import LowDisk, _discard, _name, clone, prune, resumed, sample
from .js_suite import command, tests
from .js_vacuity import is_source, is_test, link
from .mine import describe, git, materialise, origin, usable_report
from .preservation import _write

SUITE = 120
INSTALL = ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel=error']


def _files(repo, sha):
    return git(repo, 'diff-tree', '-r', '--no-commit-id', '--name-only', '--no-renames', '-z', sha).split('\0')


def candidates(repo, since, until, limit=400):
    """Single-parent commits changing source and tests together, newest first."""
    log = git(repo, 'log', '--no-merges', f'-{limit}', f'--since={since}', f'--until={until}', '--format=%H%x1f%s')
    found, seen = [], set()
    for line in log.splitlines():
        sha, _, subject = line.partition('\x1f')
        if not usable_report(subject, seen):
            continue
        files = _files(repo, sha)
        if any(is_source(f) for f in files) and any(is_test(f) for f in files):
            seen.add(subject.strip().lower())
            found.append(sha)
    return found


def install(tree, before):
    """Install the tree's dependencies as they stood at `before`; the reason if that fails."""
    try:
        done = run([shutil.which('npm'), *INSTALL, f'--before={before}'], cwd=Path(tree), timeout=300, shell=False)
    except subprocess.TimeoutExpired:
        return 'npm install timed out'
    if done.returncode:
        code = re.search(r'npm error code (\S+)', done.stderr or '')
        return f'npm install failed: {code[1] if code else done.returncode}'
    (Path(tree) / 'node_modules').mkdir(exist_ok=True)
    return ''


def _reachable(packages, name, published, before):
    """Whether an installed copy of the package itself may be newer than the parent commit."""
    for manifest in Path(packages).rglob(f'node_modules/{name}/package.json'):
        version = json.loads(manifest.read_text(encoding='utf-8')).get('version')
        if published.get(version, '9999') > before:
            return True
    return False


def _suite(tree, chosen, timeout=SUITE):
    try:
        return tests(tree, chosen, timeout=timeout)
    except subprocess.TimeoutExpired:
        return None


def _green(found):
    return bool(found) and all(found.values())


def _red(found):
    if found is None:
        return 'no report, or timed out'
    return next((name for name, passed in found.items() if not passed), 'the two runs differ' if found else 'no tests')


def _put(tree, files):
    for name, text in files.items():
        path = Path(tree) / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(text.encode('utf-8'))


def validate(repo, sha, work, packages, *, install=install, published):
    """(task, 'kept'), or (None, the reason). A kept task's dependencies are left in `packages`."""
    work, packages = Path(work), Path(packages)
    parent = git(repo, 'rev-parse', f'{sha}^').strip()
    before = subprocess.run([*GIT, '-C', str(repo), 'log', '-1', '--date=format-local:%Y-%m-%dT%H:%M:%S.000Z', '--format=%cd', parent],
                            capture_output=True, text=True, env={**os.environ, 'TZ': 'UTC'}).stdout.strip()
    base, fixed = work / 'base', work / 'fixed'
    materialise(repo, parent, base)
    materialise(repo, sha, fixed)
    changed = [f for f in _files(repo, sha) if f]
    try:
        hidden = {f: (fixed / f).read_bytes().decode('utf-8') for f in changed if is_test(f) and (fixed / f).is_file()}
        package = json.loads((base / 'package.json').read_text(encoding='utf-8'))
    except UnicodeDecodeError:
        return None, 'a test file is not text'
    except FileNotFoundError:
        return None, 'no package.json at the parent'
    if not hidden:
        return None, "the commit's test files are not in its tree"
    chosen = command(package)
    if not chosen:
        return None, 'the main tests use none of the four runners'
    if problem := install(base, before):
        return None, problem
    if _reachable(base, package.get('name'), published, before):
        return None, 'the package itself is installed at a version not known to predate the parent'
    # Named node_modules, because Node looks for a package's own dependencies in folders of that name.
    installed = packages / 'node_modules'
    packages.mkdir(parents=True)
    (base / 'node_modules').rename(installed)
    task, reason = None, ''
    try:
        link(installed, base)
        link(installed, fixed)
        # Raised, not a reason: a suite that cannot finish once never will, and the sampler skips the repository.
        first = tests(base, chosen, timeout=SUITE)
        again = _suite(base, chosen) if _green(first) else first
        if not _green(again) or again != first:
            return None, f'the suite is not green at the parent: {_red(again)}'
        after = _suite(fixed, chosen)
        if not _green(after):
            return None, f'the suite is not green with the fix: {_red(after)}'
        _put(base, hidden)
        without = {name for name, passed in (_suite(base, chosen) or {}).items() if passed}
        f2p = sorted(set(after) - without)
        p2p = sorted(set(after) & set(first))
        if not f2p:
            return None, "the fix's tests already pass without it"
        if not (p2p := [name for name in p2p if name not in f2p]):
            return None, 'nothing to preserve, so a regression could not be seen'
        source = [f for f in changed if is_source(f)]
        lines = [row.split('\t') for row in git(repo, 'show', '--numstat', '--no-renames', '--format=', sha).splitlines()]
        task = {'name': f'{Path(repo).name.split("__")[-1]}-{sha[:8]}', 'repo': str(repo), 'origin': origin(repo), 'base': parent,
                'fix': sha, 'before': before, 'prompt': describe(repo, sha), 'hidden_files': hidden, 'f2p': f2p, 'p2p': p2p,
                'command': [chosen[0], chosen[1]], 'packages': str(installed), 'changed': changed, 'gold_files': source,
                'gold_lines': sum(int(a) + int(b) for a, b, f in (r for r in lines if len(r) == 3) if f in source)}
        return task, 'kept'
    finally:
        for tree in (base, fixed):
            unlink(tree)
        if task is None:
            _discard(packages)


def unlink(tree):
    """Remove a tree's junction, so deleting the tree cannot reach the shared packages."""
    target = Path(tree) / 'node_modules'
    if target.exists():
        target.unlink() if target.is_symlink() else target.rmdir()


def grade(task, patch, work, *, timeout=SUITE):
    """The hidden tests on the agent's patch, with the base's own tests put back."""
    work = Path(work)
    tree, original = work / 'tree', work / 'original'
    materialise(Path(task['repo']), task['base'], tree)
    materialise(Path(task['repo']), task['base'], original)
    link(task['packages'], tree)
    subprocess.run([*GIT, 'init', '-q'], cwd=tree, capture_output=True, check=True)
    if trouble := apply_patch(tree, patch):
        return {'resolved': False, 'outcome': 'setup', 'detail': trouble[:300]}
    for path in _tracked(tree):
        # An agent's own broken test file would stop mocha from reporting anything.
        if is_test(path) and not (original / path).exists():
            (tree / path).unlink()
    for path in _tracked(original):
        if is_test(path):
            (tree / path).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(original / path, tree / path)
    _put(tree, task['hidden_files'])
    found = _suite(tree, task['command'], timeout)
    passed = {name for name, ok in (found or {}).items() if ok}
    unfixed = [name for name in task['f2p'] if name not in passed]
    broken = [name for name in task['p2p'] if name not in passed]
    outcome = 'unfixed' if unfixed else 'regressed' if broken else 'resolved'
    return {'resolved': outcome == 'resolved', 'outcome': outcome, 'detail': ', '.join((unfixed or broken)[:3])}


def _tracked(tree):
    skip = {'.git', 'node_modules'}
    found, pending = [], [Path(tree)]
    while pending:
        for path in pending.pop().iterdir():
            if path.name in skip:
                continue
            if path.is_dir():
                pending.append(path)
            else:
                found.append(path.relative_to(tree).as_posix())
    return found


def _published(name):
    """{version: publication time} for every version npm knows."""
    url = f"https://registry.npmjs.org/{urllib.parse.quote(name, safe='@')}"
    with urllib.request.urlopen(url, timeout=60) as response:
        return json.loads(response.read())['time']


def _version(tool):
    return run([shutil.which(tool), '--version'], cwd=Path.cwd(), timeout=30, shell=False).stdout.strip()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repos', type=Path, required=True, help='results/heldout-js/repos.json')
    parser.add_argument('--work', type=Path, required=True, help='clones and packages, outside any Git ancestor')
    parser.add_argument('--out', type=Path, required=True, help='the journal; an existing one is resumed')
    parser.add_argument('--since', default='2026-06-01')
    parser.add_argument('--until', default='2026-12-21T00:00:00+00:00')
    parser.add_argument('--seed', default='heldout-js-2026-12-21')
    parser.add_argument('--want', type=int, default=40)
    parser.add_argument('--cap', type=int, default=4)
    parser.add_argument('--min-free-gb', type=float, default=4)
    args = parser.parse_args()
    rule = {'seed': args.seed, 'since': args.since, 'until': args.until, 'want': args.want, 'cap': args.cap,
            'repos_sha256': hashlib.sha256(args.repos.read_bytes()).hexdigest(),
            'node': _version('node'), 'npm': _version('npm')}
    rows = {r['repo']: r for r in json.loads(args.repos.read_text(encoding='utf-8'))['rows'] if r['verdict'] == 'accepted'}
    journal = resumed(args.out, rule)
    published = {}

    def candidates_for(url):
        checkout = args.work / 'repos' / _name(url)
        if not checkout.exists() and not clone(url, checkout):
            return None
        published[url] = _published(rows[url]['project'])
        found = candidates(checkout, args.since, args.until)
        print(f"{url}: {len(found)} candidates", flush=True)
        return found

    def check(url, sha):
        name = _name(url)
        packages = args.work / 'packages' / f'{name}-{sha[:8]}'
        packages.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=args.work, ignore_cleanup_errors=True) as work:
            try:
                task, reason = validate(args.work / 'repos' / name, sha, work, packages, published=published[url])
            except subprocess.CalledProcessError as error:
                task, reason = None, f'git failed: {error.cmd[-1]}'
        print(f'  {sha[:8]} {reason}', flush=True)
        return (task and {**task, 'url': url, 'runner': rows[url]['runner']}), reason

    def write(kept, rejections, processed):
        _write(args.out, {'schema': 1, **rule, 'tasks': kept, 'rejections': rejections, 'processed': processed})
        prune(args.work, processed, kept)

    args.work.mkdir(parents=True, exist_ok=True)
    try:
        kept, rejections = sample(list(rows), candidates_for, check, seed=args.seed, want=args.want, cap=args.cap,
                                  progress=write, resume=journal,
                                  room=lambda: shutil.disk_usage(args.work).free >= args.min_free_gb * 2 ** 30)
    except LowDisk as error:
        raise SystemExit(f'stopped: {error}; free space and rerun the same command to resume')
    print(len(kept), 'tasks;', len(rejections), 'rejections')


if __name__ == '__main__':
    main()
