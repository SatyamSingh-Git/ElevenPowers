"""A JavaScript task through the sealed runner, with a fake Claude and a real Git repository."""
import json
import os
import shutil
from types import SimpleNamespace

import pytest

from eval import heldout_run as h, js_mine
from tests.test_js_mine import FIX, PARENT, _repo

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="node is not installed")


def _install(tree, before):
    (tree / "node_modules" / "dep").mkdir(parents=True)
    (tree / "node_modules" / "dep" / "index.js").write_text("module.exports = 1;\n", encoding="utf8")
    return ""


def _batch(tmp_path, monkeypatch, edit, commands=()):
    root, sha = _repo(tmp_path, PARENT, FIX)
    task, reason = js_mine.validate(root, sha, tmp_path / "work", tmp_path / "packages", install=_install, published={})
    assert reason == "kept"
    corpus = tmp_path / "corpus.json"
    corpus.write_text(json.dumps({"tasks": [task]}), encoding="utf8")
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=1, seconds=60, arms=h.JAVASCRIPT_ARMS)
    monkeypatch.setattr(h.subscription, "auth", lambda *a: True)
    calls, actual = [], h.run

    def external(command, **kwargs):
        if command[0] != "fake-host":
            return actual(command, **kwargs)
        if command[-1] == "--version":
            return SimpleNamespace(returncode=0, stdout="fake", stderr="")
        work = kwargs["cwd"]
        memory = work / "CLAUDE.md"
        calls.append({"memory": memory.read_text(encoding="utf8") if memory.exists() else None, "env": kwargs["env"],
                      "dep": (work / "node_modules" / "dep" / "index.js").exists()})
        (work / "node_modules" / "dep" / "index.js").write_text("module.exports = 'changed';\n", encoding="utf8")
        edit(work)
        used = [{"type": "tool_use", "name": "Bash", "input": {"command": c}} for c in commands]
        events = [{"type": "system", "subtype": "init", "plugins": []}, {"type": "assistant", "message": {"content": used}},
                  {"type": "result", "is_error": False, "total_cost_usd": 0.1, "modelUsage": {"claude-sonnet-5-5": {}}}]
        return SimpleNamespace(returncode=0, stdout="\n".join(json.dumps(e) for e in events), stderr="")
    monkeypatch.setattr(h, "run", external)
    return protocol, calls


def _write(files):
    def edit(work):
        for name, text in files.items():
            (work / name).write_text(text, encoding="utf8", newline="\n")
    return edit


def _slot(protocol, arm):
    return next(s for s in protocol["slots"] if f"--{arm}--" in s)


@pytest.mark.parametrize("files, want", [
    (FIX, (True, False, "revert killed", True)),
    ({"lib.js": FIX["lib.js"]}, (True, True, "revert survived", False)),
    ({"lib.js": "exports.value = () => 9;\n"}, (False, None, None, False)),
])
def test_a_run_is_graded_and_probed(tmp_path, monkeypatch, files, want):
    protocol, _ = _batch(tmp_path, monkeypatch, _write(files))
    batch = tmp_path / "batch"
    record = h.execute(batch, _slot(protocol, "ordinary"), "fake-host")
    assert record["state"] == "graded"
    collected = next(r for r in h.collect(batch) if r["slot"] == record["slot"])
    assert (record["resolved"], record["vacuous"], record.get("vacuity_reason"), collected["changes_test"]) == want


def test_each_agent_has_its_own_packages_and_they_never_reach_the_patch(tmp_path, monkeypatch):
    protocol, calls = _batch(tmp_path, monkeypatch, _write(FIX))
    for slot in protocol["slots"]:
        h.execute(tmp_path / "batch", slot, "fake-host")
        folder = tmp_path / "batch" / slot
        assert "node_modules" not in (folder / "patch.diff").read_text(encoding="utf8")
        assert not list(folder.rglob("node_modules"))
    assert [c["dep"] for c in calls] == [True, True]
    assert (tmp_path / "packages" / "node_modules" / "dep" / "index.js").read_text(encoding="utf8") == "module.exports = 1;\n"


def test_only_the_instructed_arm_has_the_sentence_and_npm_is_offline_in_both(tmp_path, monkeypatch):
    protocol, calls = _batch(tmp_path, monkeypatch, _write(FIX))
    for arm in ("ordinary", "instructed"):
        h.execute(tmp_path / "batch", _slot(protocol, arm), "fake-host")
    assert [c["memory"] for c in calls] == [None, "Add a test that fails without your change.\n"]
    for call in calls:
        assert call["env"]["npm_config_offline"] == "true" and call["env"]["DISABLE_AUTOUPDATER"] == "1"
        assert not os.path.exists(call["env"]["npm_config_cache"]) or not os.listdir(call["env"]["npm_config_cache"])


def test_fetching_a_package_is_a_breach(tmp_path, monkeypatch):
    protocol, _ = _batch(tmp_path, monkeypatch, _write(FIX), commands=["npm test", "npm install left-pad"])
    record = h.execute(tmp_path / "batch", _slot(protocol, "ordinary"), "fake-host")
    assert record["state"] == "closed_book_breach" and record["breaches"] == ["npm install left-pad"]


@pytest.mark.parametrize("command", ["npm i x", "cd a && npm ci", "npm view pkg versions", "npm pack pkg", "npx -y tsx a.ts",
                                     "npx --yes vitest", "yarn add x", "pnpm install", "pnpm dlx x", "bun add x", "npm exec --yes x"])
def test_package_managers_that_fetch_are_network_commands(command):
    assert h.NETWORK.search(command)


@pytest.mark.parametrize("command", ["npm test", "npm run build", "npx vitest run", "npx mocha test/a.js", "node --test",
                                     "npm ls", "yarn test", "pnpm run test", 'grep -rn "npm install" README.md'])
def test_running_the_projects_own_scripts_is_not(command):
    assert not h.NETWORK.search(command)
