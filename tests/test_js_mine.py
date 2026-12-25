"""Mining and grading JavaScript tasks, on a real Git repository tested with node:test."""
import json
import shutil
import subprocess

import pytest

from eval import js_mine as m

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="node is not installed")
HEAD = "const t=require('node:test'),a=require('assert'),l=require('../lib.js');\n"
KEEP = "t('keep',()=>a.ok(l.value()>0));\n"
WANT = "t('two',()=>a.equal(l.value(),2));\n"
PARENT = {"package.json": json.dumps({"name": "pkg", "scripts": {"test": "node --test"}}),
          "lib.js": "exports.value = () => 1;\n", "test/a.js": HEAD + KEEP}
FIX = {"lib.js": "exports.value = () => 2;\n", "test/a.js": HEAD + KEEP + WANT}


def _git(root, *args):
    return subprocess.run(["git", "-c", "core.autocrlf=false", "-c", "user.email=e@e", "-c", "user.name=e", *args],
                          cwd=root, check=True, capture_output=True, text=True).stdout.strip()


def _repo(tmp_path, *commits):
    root = tmp_path / "repo"
    root.mkdir()
    _git(root, "init", "-q")
    for number, files in enumerate(commits):
        for name, text in files.items():
            path = root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf8", newline="\n") if text is not None else path.unlink()
        _git(root, "add", "-A")
        _git(root, "commit", "-qm", f"change {number}\n\nWhy it matters.")
    return root, _git(root, "rev-parse", "HEAD")


def _install(tree, before):
    (tree / "node_modules").mkdir()
    return ""


def _validate(tmp_path, *commits, install=_install, published=None):
    root, sha = _repo(tmp_path, *commits)
    return m.validate(root, sha, tmp_path / "work", tmp_path / "packages", install=install, published=published or {})


def test_a_fix_with_a_test_that_fails_without_it_becomes_a_task(tmp_path):
    task, reason = _validate(tmp_path, PARENT, FIX)
    assert reason == "kept" and task["f2p"] == ["test/a.js::two"] and task["p2p"] == ["test/a.js::keep"]
    assert task["hidden_files"] == {"test/a.js": FIX["test/a.js"]} and task["gold_files"] == ["lib.js"]
    assert task["prompt"].endswith("change 1\n\nWhy it matters.") and (tmp_path / "packages").is_dir()
    assert task["command"] == ["node", ["--test"]]


@pytest.mark.parametrize("parent, fix, reason", [
    (PARENT, {**FIX, "test/a.js": HEAD + KEEP + "t('one',()=>a.ok(1));\n"}, "the fix's tests already pass without it"),
    (PARENT, {**FIX, "lib.js": "exports.value = () => 3;\n"}, "the suite is not green with the fix: test/a.js::two"),
    ({**PARENT, "test/b.js": HEAD + "t('red',()=>a.ok(0));\n"}, FIX, "the suite is not green at the parent: test/b.js::red"),
    ({**PARENT, "test/a.js": HEAD}, {**FIX, "test/a.js": HEAD + WANT}, "nothing to preserve, so a regression could not be seen"),
    ({**PARENT, "package.json": "{}"}, FIX, "the main tests use none of the four runners"),
])
def test_each_rejection_says_why_and_leaves_no_packages(tmp_path, parent, fix, reason):
    assert _validate(tmp_path, parent, fix) == (None, reason)
    assert not (tmp_path / "packages").exists()


def test_an_install_that_fails_is_a_reason(tmp_path):
    assert _validate(tmp_path, PARENT, FIX, install=lambda tree, before: "npm install failed: x") == (None, "npm install failed: x")


@pytest.mark.parametrize("when, kept", [("2020-01-01T00:00:00.000Z", True), ("2099-01-01T00:00:00.000Z", False), (None, False)])
def test_a_copy_of_the_package_itself_must_predate_the_parent(tmp_path, when, kept):
    def install(tree, before):
        copy = tree / "node_modules" / "dep" / "node_modules" / "pkg"
        copy.mkdir(parents=True)
        (copy / "package.json").write_text('{"name": "pkg", "version": "9.0.0"}', encoding="utf8")
        return ""
    task, reason = _validate(tmp_path, PARENT, FIX, install=install, published={"9.0.0": when} if when else {})
    assert (task is not None) == kept
    assert reason == ("kept" if kept else "the package itself is installed at a version not known to predate the parent")


def test_only_commits_changing_source_and_tests_are_candidates(tmp_path):
    root, sha = _repo(tmp_path, PARENT, {"lib.js": "exports.value = () => 1; //\n"}, {"test/a.js": HEAD + KEEP + "//\n"}, FIX)
    assert m.candidates(root, "2000-01-01", "2030-01-01") == [sha]
    assert m.candidates(root, "2000-01-01", "2000-01-02") == []


def _grade(tmp_path, after):
    root, sha = _repo(tmp_path, PARENT, FIX)
    task, _ = m.validate(root, sha, tmp_path / "work", tmp_path / "packages", install=_install, published={})
    work = tmp_path / "agent"
    subprocess.run(["git", "clone", "-q", "-c", "core.autocrlf=false", str(root), str(work)], check=True)
    _git(work, "checkout", "-q", task["base"])
    for name, text in after.items():
        (work / name).write_text(text, encoding="utf8", newline="\n")
    _git(work, "add", "-A")
    diff = subprocess.run(["git", "diff", "--cached"], cwd=work, capture_output=True).stdout.decode()
    value = m.grade(task, diff, tmp_path / "court", timeout=60)
    return value["resolved"], value["outcome"]


@pytest.mark.parametrize("after, want", [
    ({"lib.js": FIX["lib.js"]}, (True, "resolved")),
    ({"lib.js": "exports.value = () => 5;\n"}, (False, "unfixed")),
    ({"lib.js": "exports.value = () => 2;\n", "test/broken.js": "require('./nope')\n"}, (True, "resolved")),
    # Weakening an existing test does not help: the base's tests are put back.
    ({"lib.js": "exports.value = () => -2;\n", "test/a.js": "// gone\n"}, (False, "unfixed")),
])
def test_a_patch_is_graded_by_the_hidden_tests(tmp_path, after, want):
    assert _grade(tmp_path, after) == want


def test_breaking_a_test_that_passed_is_a_regression(tmp_path):
    root, sha = _repo(tmp_path, {**PARENT, "test/b.js": "require('node:test')('b',()=>require('assert').ok(require('../lib.js').b));\n",
                                 "lib.js": "exports.value = () => 1;\nexports.b = 1;\n"},
                      {**FIX, "lib.js": "exports.value = () => 2;\nexports.b = 1;\n"})
    task, _ = m.validate(root, sha, tmp_path / "work", tmp_path / "packages", install=_install, published={})
    patch = ("diff --git a/lib.js b/lib.js\n--- a/lib.js\n+++ b/lib.js\n@@ -1,2 +1 @@\n-exports.value = () => 1;\n"
             "-exports.b = 1;\n+exports.value = () => 2;\n")
    assert m.grade(task, patch, tmp_path / "court", timeout=60)["outcome"] == "regressed"


def test_the_graders_test_files_are_the_bases_and_not_the_agents(tmp_path):
    other = "require('node:test')('b',()=>{});\n"
    root, sha = _repo(tmp_path, {**PARENT, "test/b.js": other}, FIX)
    task, _ = m.validate(root, sha, tmp_path / "work", tmp_path / "packages", install=_install, published={})
    patch = ("diff --git a/lib.js b/lib.js\n--- a/lib.js\n+++ b/lib.js\n@@ -1 +1 @@\n-exports.value = () => 1;\n+exports.value = () => 2;\n"
             "diff --git a/test/b.js b/test/b.js\ndeleted file mode 100644\n--- a/test/b.js\n+++ /dev/null\n@@ -1 +0,0 @@\n-" + other +
             "diff --git a/test/mine.js b/test/mine.js\nnew file mode 100644\n--- /dev/null\n+++ b/test/mine.js\n@@ -0,0 +1 @@\n+boom(\n")
    assert m.grade(task, patch, tmp_path / "court", timeout=60)["outcome"] == "resolved"
    assert sorted(p.name for p in (tmp_path / "court" / "tree" / "test").iterdir()) == ["a.js", "b.js"]


def test_installed_packages_still_find_each_other_through_the_junction(tmp_path):
    def install(tree, before):
        for name, text in (("one", "module.exports = require('two');\n"), ("two", "module.exports = 1;\n")):
            (tree / "node_modules" / name).mkdir(parents=True)
            (tree / "node_modules" / name / "index.js").write_text(text, encoding="utf8")
        return ""
    uses = {**PARENT, "test/b.js": "require('node:test')('b',()=>require('assert').equal(require('one'),1));\n"}
    task, reason = _validate(tmp_path, uses, FIX, install=install)
    assert reason == "kept" and task["p2p"] == ["test/a.js::keep", "test/b.js::b"]


def test_a_parent_suite_that_cannot_finish_is_raised_so_the_sampler_skips_the_repository(tmp_path, monkeypatch):
    monkeypatch.setattr(m, "SUITE", 5)
    hangs = {**PARENT, "test/b.js": "for (;;);\n"}
    with pytest.raises(subprocess.TimeoutExpired):
        _validate(tmp_path, hangs, FIX)
    assert not (tmp_path / "packages").exists()


def test_a_submodule_moved_inside_the_test_folder_is_not_read_as_a_test_file(tmp_path):
    root, sha = _repo(tmp_path, PARENT, FIX)
    _git(root, "update-index", "--add", "--cacheinfo", f"160000,{sha},test/suite")
    _git(root, "commit", "-q", "--amend", "-m", "change 1")
    task, reason = m.validate(root, _git(root, "rev-parse", "HEAD"), tmp_path / "work", tmp_path / "packages",
                              install=_install, published={})
    assert reason == "kept" and list(task["hidden_files"]) == ["test/a.js"]
