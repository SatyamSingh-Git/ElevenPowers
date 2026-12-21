"""VACUOUS for a JavaScript or TypeScript patch: does undoing its source stop a passing test?

`eval.heldout_vacuity` on the runners of `eval.js_suite`, with the three differences the design
fixes (docs/superpowers/specs/2026-12-21-heldout-javascript-design.md): test results are compared
as sets, a source file the patch creates is deleted by the revert, and the survive control's
no-op is `;void 0;`.
"""
import os
from pathlib import Path
import re
import shutil
import subprocess

from core.surface import TEST_NAME
from .bundle import GIT, apply_patch
from .js_suite import tests

# core.surface.TEST_NAME misses test.js, test-browser.js and type tests such as index.test-d.ts.
OWN_TEST = re.compile(r'(^|/)(tests?|test-[^/]+)\.[cm]?[jt]sx?$|\.test-d\.[cm]?tsx?$')
SOURCE = re.compile(r'(?<!\.d)\.([cm]?[jt]s|[jt]sx)$')
NO_OP = '\n;void 0;\n'


def is_test(path):
    return bool(TEST_NAME.search(path) or OWN_TEST.search(path))


def is_source(path):
    return bool(SOURCE.search(path)) and not is_test(path)


def _git(root, *args):
    return subprocess.run([*GIT, *args], cwd=root, capture_output=True, text=True, encoding='utf-8',
                          errors='replace', timeout=180)


def link(packages, root):
    """The task's installed packages, shared by every tree through a junction and kept out of Git."""
    target = Path(root) / 'node_modules'
    if os.name == 'nt':
        subprocess.run(['cmd', '/c', 'mklink', '/J', str(target), str(Path(packages).resolve())], check=True, capture_output=True)
    else:
        target.symlink_to(Path(packages).resolve(), target_is_directory=True)


def seed(base, root, packages=None):
    shutil.copytree(base, root)
    _git(root, 'init', '-q')
    (Path(root) / '.git' / 'info' / 'exclude').write_text('/node_modules\n', encoding='utf-8')
    _git(root, 'add', '-A')
    _git(root, '-c', 'user.email=e@e', '-c', 'user.name=e', 'commit', '-qm', 'base')
    if packages:
        link(packages, root)


def _changed(root):
    _git(root, 'add', '-A', '--intent-to-add')
    listed = _git(root, 'diff', '--name-only', '--no-renames', '-z', 'HEAD').stdout.split('\0')
    return sorted(p for p in listed if is_source(p))


def _passing(root, command, timeout, env):
    try:
        found = tests(root, command, timeout=timeout, env=env)
    except subprocess.TimeoutExpired:
        return None
    return {name for name, passed in (found or {}).items() if passed}


def vacuity(base, patch, *, command, work, timeout, packages=None, env=None):
    base, root = Path(base), Path(work)
    seed(base, root, packages)
    if apply_patch(root, patch):
        return {'vacuous': None, 'reason': 'patch did not apply'}
    changed = _changed(root)
    if not changed:
        return {'vacuous': None, 'reason': 'patch changed no source'}
    green = _passing(root, command, timeout, env)
    if green is None:
        return {'vacuous': None, 'reason': 'suite timed out'}
    if not green:
        return {'vacuous': None, 'reason': 'no test passes with the patch'}
    patched = {rel: (root / rel).read_bytes() for rel in changed if (root / rel).exists()}
    for rel in changed:
        if (base / rel).exists():
            (root / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(base / rel, root / rel)
        else:
            (root / rel).unlink()
    killed = not green <= (_passing(root, command, timeout, env) or set())
    for rel in changed:
        if rel in patched:
            (root / rel).write_bytes(patched[rel])
        else:
            (root / rel).unlink()
    if patched:
        first = next(iter(patched))
        (root / first).write_bytes(patched[first] + NO_OP.encode())
        survived = green <= (_passing(root, command, timeout, env) or set())
        (root / first).write_bytes(patched[first])
        if not survived:
            return {'vacuous': None, 'reason': 'survive control failed'}
    return {'vacuous': not killed, 'reason': 'revert killed' if killed else 'revert survived', 'changed': changed}
