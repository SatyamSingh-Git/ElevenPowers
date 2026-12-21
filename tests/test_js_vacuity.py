"""The revert probe on a small node:test project, run for real."""
import difflib
import shutil

import pytest

from eval import js_vacuity as v

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="node is not installed")
BASE = {"lib.js": "exports.value = () => 1;\n", "old.js": "exports.x = 1;\n",
        "test.js": "const t=require('node:test'),a=require('assert'),l=require('./lib.js');\n"
                   "t('positive',()=>a.ok(l.value()>0));\n"}
FIX = {"lib.js": "exports.value = () => 2;\n"}
PIN = BASE["test.js"] + "t('two',()=>a.equal(l.value(),2));\n"
RED = "t('always red',()=>a.ok(false));\n"


def _patch(after):
    out = []
    for name in sorted(after):
        old, new = BASE.get(name), after[name]
        out.append(f"diff --git a/{name} b/{name}\n")
        if old is None:
            out.append("new file mode 100644\n")
        if new is None:
            out.append("deleted file mode 100644\n")
        out += difflib.unified_diff((old or "").splitlines(True), (new or "").splitlines(True),
                                    f"a/{name}" if old else "/dev/null", f"b/{name}" if new else "/dev/null")
    return "".join(out)


def _probe(tmp_path, after, base=BASE, timeout=60):
    root = tmp_path / "base"
    root.mkdir()
    for name, text in base.items():
        (root / name).write_text(text, encoding="utf8", newline="\n")
    value = v.vacuity(root, _patch(after), command=("node", ["--test", "test.js"]), work=tmp_path / "work", timeout=timeout)
    return value["vacuous"], value["reason"]


@pytest.mark.parametrize("after, want", [
    ({**FIX, "test.js": PIN}, (False, "revert killed")),
    (FIX, (True, "revert survived")),
    # A red test cannot pin anything, and does not stop the rest from being read.
    ({**FIX, "test.js": BASE["test.js"] + RED}, (True, "revert survived")),
    ({**FIX, "test.js": PIN + RED}, (False, "revert killed")),
    ({"test.js": PIN.replace(",2)", ",1)")}, (None, "patch changed no source")),
    ({**FIX, "test.js": "throw new Error('broken')\n"}, (None, "no test passes with the patch")),
    # Every changed file is put back before the control, not only the one that carries the no-op.
    ({**FIX, "old.js": "exports.x = 2;\n", "test.js": PIN + "t('x',()=>a.equal(require('./old.js').x,2));\n"},
     (False, "revert killed")),
    # The change is a new file, and only its absence shows it.
    ({"extra.js": "module.exports = 3;\n", "test.js": BASE["test.js"] + "t('extra',()=>a.equal(require('./extra.js'),3));\n"},
     (False, "revert killed")),
    ({"old.js": None, "test.js": BASE["test.js"] + "t('gone',()=>a.throws(()=>require('./old.js')));\n"},
     (False, "revert killed")),
])
def test_the_change_is_pinned_only_if_undoing_it_stops_a_passing_test(tmp_path, after, want):
    assert _probe(tmp_path, after) == want


def test_a_suite_the_no_op_edit_breaks_is_not_scored(tmp_path):
    reads = "t('size',()=>a.ok(!require('fs').readFileSync('lib.js','utf8').includes('void 0')));\n"
    assert _probe(tmp_path, {**FIX, "test.js": BASE["test.js"] + reads}) == (None, "survive control failed")


def test_a_suite_that_hangs_with_the_patch_is_not_scored(tmp_path):
    assert _probe(tmp_path, {"lib.js": "for (;;);\n"}, timeout=6) == (None, "suite timed out")


def test_a_suite_that_hangs_only_once_the_change_is_undone_pins_it(tmp_path):
    hangs = "t('two',()=>{while(l.value()!==2);});\n"
    assert _probe(tmp_path, {**FIX, "test.js": BASE["test.js"] + hangs}, timeout=12) == (False, "revert killed")


def test_a_patch_that_does_not_apply_is_not_scored(tmp_path):
    assert _probe(tmp_path, FIX, {**BASE, "lib.js": "other\n"}) == (None, "patch did not apply")


def test_installed_packages_are_neither_source_nor_copied_back(tmp_path):
    packages = tmp_path / "packages"
    (packages / "dep").mkdir(parents=True)
    (packages / "dep" / "index.js").write_text("module.exports = 7;\n", encoding="utf8")
    root = tmp_path / "base"
    root.mkdir()
    for name, text in BASE.items():
        (root / name).write_text(text, encoding="utf8", newline="\n")
    after = {**FIX, "test.js": PIN + "t('dep',()=>a.equal(require('dep'),7));\n"}
    value = v.vacuity(root, _patch(after), command=("node", ["--test", "test.js"]), work=tmp_path / "work",
                      timeout=60, packages=packages)
    assert value == {"vacuous": False, "reason": "revert killed", "changed": ["lib.js"]}
    assert (packages / "dep" / "index.js").exists()


@pytest.mark.parametrize("path, test, source", [
    ("test.js", True, False), ("tests.mjs", True, False), ("test-browser.js", True, False), ("test/a.js", True, False),
    ("src/a.spec.ts", True, False), ("index.test-d.ts", True, False), ("lib/latest.js", False, True),
    ("src/testing.ts", False, True), ("index.d.ts", False, False), ("index.d.mts", False, False),
    ("a.tsx", False, True), ("README.md", False, False), ("package.json", False, False)])
def test_which_files_are_tests_and_which_are_source(path, test, source):
    assert (v.is_test(path), v.is_source(path)) == (test, source)
