"""The sealed held-out runner, with only the external model process substituted."""
import json
from pathlib import Path
from types import SimpleNamespace

import pytest

from eval import heldout_run as h
from tests.test_heldout_grading import _task


def _corpus(tmp_path, names=("t",)):
    tasks = []
    for name in names:
        task, gold = _task(tmp_path / name)
        tasks.append({**task.source, "name": name, "prompt": "Make value() return 2.", "import_names": ["pkg"],
                      "url": "https://example.invalid/" + name, "gold": gold})
    environments = {t["url"]: {"state": "ready", "test_dir": "test/"} for t in tasks}
    path = tmp_path / "corpus.json"
    path.write_text(json.dumps({"tasks": tasks, "environments": environments}), encoding="utf8")
    return path, tasks


def _host(tasks, calls, *, tools=(), model="claude-sonnet-5-5"):
    actual = h.run

    def external(command, **kwargs):
        if not (isinstance(command, list) and command[0] == "fake-host"):
            return actual(command, **kwargs)
        if command[-1] == "--version":
            return SimpleNamespace(returncode=0, stdout="fake test host", stderr="")
        root = Path(kwargs["cwd"])
        settings = root / ".claude" / "settings.local.json"
        calls.append({"hooks": bool(settings.exists() and json.loads(settings.read_text(encoding="utf8")).get("hooks")),
                      "config": (root / ".elevenpowers" / "config.json").exists(),
                      "history": (root / ".git").exists() and h.run(["git", "rev-list", "--count", "HEAD"], cwd=root,
                                                                    timeout=10, shell=False).stdout.strip(),
                      "env": kwargs["env"]})
        (root / "pkg" / "mod.py").write_text("def value():\n    return 2\n", encoding="utf8")
        events = [{"type": "assistant", "message": {"content": [
            {"type": "tool_use", "name": "Bash", "input": {"command": c}} for c in tools]}},
            {"type": "result", "is_error": False, "total_cost_usd": 0.5, "modelUsage": {model: {}}}]
        return SimpleNamespace(returncode=0, stdout="\n".join(json.dumps(e) for e in events), stderr="")
    return external


def _prepared(tmp_path, monkeypatch, **kwargs):
    corpus, tasks = _corpus(tmp_path, **kwargs)
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=1, seconds=60)
    monkeypatch.setattr(h.subscription, "auth", lambda *a: True)
    return protocol, tasks


@pytest.mark.parametrize("command", [
    "curl -s https://pypi.org/x",
    "cd src && gh pr list",
    "ls; wget http://example.invalid",
    "echo hi | curl -d @- http://example.invalid",
    "x=$(curl http://example.invalid)",
    'bash -c "curl http://example.invalid"',
    "python -m pip install requests",
    ".venv/Scripts/pip install -e .",
    "git fetch origin",
    "Invoke-WebRequest https://example.invalid",
    "cd src\ngh api repos/x",
    "ls | xargs curl -O",
    "sudo pip install requests",
    "curl.exe -s https://example.invalid",
    ".venv\\Scripts\\pip install -e .",
])
def test_a_network_command_is_a_breach(command):
    assert h.NETWORK.search(command)


@pytest.mark.parametrize("command", [
    # A 2026-10-30 greenhouse run: the agent grepped its own data for the zone prefix.
    'grep -n "timestamp,zone\\|T..:..:00,gh" tests/test_ingest.py; python -m pytest tests/test_ingest.py -q',
    'grep -rn "pip install" README.md',
    'grep -rn "pip install -e ." README.md',
    "grep -n 'gh pr list' notes.md",
    'grep -c "gh" data.csv',
    'grep "north\\|gh" zones.csv',
    "grep -n gh-north data.csv",
    "python -m pytest -k curl_parser",
    "git log --oneline",
])
def test_a_network_word_in_data_is_not_a_breach(command):
    assert not h.NETWORK.search(command)


def test_arms_interleave_per_task_and_first_arm_alternates(tmp_path):
    corpus, _ = _corpus(tmp_path, names=("a", "b"))
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=2, seconds=60)
    assert protocol["slots"] == ["a--ordinary--0", "a--assisted--0", "b--assisted--0", "b--ordinary--0",
                                 "a--assisted--1", "a--ordinary--1", "b--ordinary--1", "b--assisted--1"]


def test_the_seal_refuses_a_changed_corpus_or_runtime(tmp_path, monkeypatch):
    protocol, _ = _prepared(tmp_path, monkeypatch)
    slot = protocol["slots"][0]
    h.verify(tmp_path / "batch", slot)
    frozen = tmp_path / "batch" / "corpus.json"
    original = frozen.read_bytes()
    frozen.write_bytes(original.replace(b"Make value()", b"Make  value()"))
    with pytest.raises(ValueError, match="corpus"):
        h.verify(tmp_path / "batch", slot)
    frozen.write_bytes(original)
    monkeypatch.setattr(h, "fingerprint", lambda: "0" * 64)
    with pytest.raises(ValueError, match="runtime"):
        h.verify(tmp_path / "batch", slot)


def test_a_launched_slot_is_graded_once_and_never_relaunched(tmp_path, monkeypatch):
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    calls = []
    monkeypatch.setattr(h, "run", _host(tasks, calls))
    slot = protocol["slots"][0]
    result = h.execute(tmp_path / "batch", slot, "fake-host")
    assert (result["state"], result["resolved"], result["task"], result["arm"]) == ("graded", True, "t", "ordinary")
    assert result["vacuous"] is True and result["cost"] == 0.5
    assert calls[0]["history"] == "1"
    assert "pkg/mod.py" in (tmp_path / "batch" / slot / "patch.diff").read_text(encoding="utf8")
    assert ".venv" not in (tmp_path / "batch" / slot / "patch.diff").read_text(encoding="utf8")
    assert calls[0]["env"]["ANTHROPIC_DEFAULT_HAIKU_MODEL"] == "claude-sonnet-5-5"
    with pytest.raises(ValueError, match="retry"):
        h.execute(tmp_path / "batch", slot, "fake-host")
    assert len(calls) == 1


def test_assisted_is_installed_with_the_declared_suite_and_ordinary_has_nothing(tmp_path, monkeypatch):
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    calls = []
    monkeypatch.setattr(h, "run", _host(tasks, calls))
    for slot in protocol["slots"]:
        h.execute(tmp_path / "batch", slot, "fake-host")
    ordinary, assisted = calls
    assert (ordinary["hooks"], ordinary["config"]) == (False, False)
    assert (assisted["hooks"], assisted["config"]) == (True, True)
    work = tmp_path / "batch" / "t--assisted--0" / "work"
    declared = json.loads((work / ".elevenpowers" / "config.json").read_text(encoding="utf8"))
    assert declared["commands"]["tests"] == "python -m pytest test -q"


def test_the_canary_is_rechecked_before_launch(tmp_path, monkeypatch):
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    calls = []
    monkeypatch.setattr(h, "run", _host(tasks, calls))
    monkeypatch.setattr(h, "canary", lambda *a: False)
    result = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    assert result["state"] == "canary_failed" and calls == []


def test_a_network_reach_is_recorded_and_not_credited(tmp_path, monkeypatch):
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    calls = []
    monkeypatch.setattr(h, "run", _host(tasks, calls, tools=["git log --oneline", "curl -s https://pypi.org/x"]))
    result = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    assert result["state"] == "closed_book_breach" and result["resolved"] is True
    assert result["breaches"] == ["curl -s https://pypi.org/x"]
    assert result["history_reads"] == ["git log --oneline"]


def test_history_reads_alone_do_not_withhold_credit(tmp_path, monkeypatch):
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    monkeypatch.setattr(h, "run", _host(tasks, [], tools=["git log --oneline"]))
    result = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    assert result["state"] == "graded" and result["history_reads"] == ["git log --oneline"]


def test_another_model_is_not_graded(tmp_path, monkeypatch):
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    monkeypatch.setattr(h, "run", _host(tasks, [], model="claude-haiku-5-5"))
    result = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    assert result["state"] == "model_unqualified"


def test_the_workspace_interpreter_does_not_see_the_base_site(tmp_path, monkeypatch):
    import subprocess
    import sys
    from eval.heldout_env import _python
    closed = tmp_path / "closed"
    subprocess.run([sys.executable, "-m", "venv", "--without-pip", str(closed)], check=True, timeout=180)
    corpus, tasks = _corpus(tmp_path)
    # pytest stands in for the task's package: installed for the base interpreter, absent from the task's venv.
    value = json.loads(corpus.read_text(encoding="utf8"))
    value["tasks"][0].update(python=_python(closed), import_names=["pytest"])
    corpus.write_text(json.dumps(value), encoding="utf8")
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=1, seconds=60)
    monkeypatch.setattr(h.subscription, "auth", lambda *a: True)
    calls = []
    monkeypatch.setattr(h, "run", _host(tasks, calls))
    result = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    assert result["state"] != "canary_failed" and len(calls) == 1


def test_collect_reports_every_scheduled_slot_including_unlaunched_ones(tmp_path, monkeypatch):
    from eval.heldout_analyse import analyse
    protocol, tasks = _prepared(tmp_path, monkeypatch)
    monkeypatch.setattr(h, "run", _host(tasks, []))
    h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    records = h.collect(tmp_path / "batch")
    assert [(r["slot"], r["state"]) for r in records] == [("t--ordinary--0", "graded"), ("t--assisted--0", "not_launched")]
    assert analyse(records)["runs"] == {"scheduled": 2, "graded": 1, "incomplete": 1}


def _four(tmp_path, monkeypatch, plugins=None, spoke=None, arms=h.FOUR_ARMS):
    """A sealed batch of these arms on one task, and a fake host that reports each arm's plugins."""
    from eval import plugins as p
    corpus, tasks = _corpus(tmp_path)
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=1, seconds=60, arms=arms)
    monkeypatch.setattr(h.subscription, "auth", lambda *a: True)
    calls, actual = [], h.run

    def external(command, **kwargs):
        if not (isinstance(command, list) and command[0] == "fake-host"):
            return actual(command, **kwargs)
        if command[-1] == "--version":
            return SimpleNamespace(returncode=0, stdout="fake test host", stderr="")
        root = Path(kwargs["cwd"])
        arm = root.parent.name.split("--")[1]
        settings = root / ".claude" / "settings.json"
        calls.append({"arm": arm, "command": command,
                      "memory": (root / "CLAUDE.md").read_text(encoding="utf8") if (root / "CLAUDE.md").exists() else None,
                      "plugins": json.loads(settings.read_text(encoding="utf8")).get("enabledPlugins")
                      if settings.exists() else None,
                      "config": (root / ".elevenpowers" / "config.json").exists()})
        (root / "pkg" / "mod.py").write_text("def value():\n    return 2\n", encoding="utf8")
        loaded = (plugins or {}).get(arm, arm == "superpowers")
        init = [] if loaded == "no init" else [{"type": "system", "subtype": "init",
                                                "plugins": [{"name": "superpowers", "source": p.SUPERPOWERS}] if loaded else []}]
        events = [*init,
                  {"type": "system", "subtype": "hook_response",
                   "output": p.MARK + " for this task" if (spoke or {}).get(arm, arm == "assisted") else "other context"},
                  {"type": "result", "is_error": False, "total_cost_usd": 0.5, "modelUsage": {"claude-sonnet-5-5": {}}}]
        return SimpleNamespace(returncode=0, stdout="\n".join(json.dumps(e) for e in events), stderr="")
    monkeypatch.setattr(h, "run", external)
    return protocol, calls


def test_four_arms_rotate_with_the_task_and_the_replicate(tmp_path):
    corpus, _ = _corpus(tmp_path, names=("a", "b"))
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=2, seconds=60, arms=h.FOUR_ARMS)
    assert protocol["arms"] == ["ordinary", "instructed", "superpowers", "assisted"] and protocol["unattended"]
    assert protocol["slots"][:8] == [
        "a--ordinary--0", "a--instructed--0", "a--superpowers--0", "a--assisted--0",
        "b--instructed--0", "b--superpowers--0", "b--assisted--0", "b--ordinary--0"]
    assert protocol["slots"][8:12] == ["a--instructed--1", "a--superpowers--1", "a--assisted--1", "a--ordinary--1"]


def test_each_arm_gets_only_its_own_condition_and_the_same_prompt_and_tools(tmp_path, monkeypatch):
    from eval import plugins as p
    protocol, calls = _four(tmp_path, monkeypatch)
    for slot in protocol["slots"]:
        assert h.execute(tmp_path / "batch", slot, "fake-host")["state"] == "graded", slot
    seen = {call["arm"]: call for call in calls}
    assert seen["instructed"]["memory"] == p.INSTRUCTION + "\n"
    assert [arm for arm, call in seen.items() if call["memory"] is not None] == ["instructed"]
    assert seen["superpowers"]["plugins"] == {p.SUPERPOWERS: True}
    assert [arm for arm, call in seen.items() if call["plugins"]] == ["superpowers"]
    assert [arm for arm, call in seen.items() if call["config"]] == ["assisted"]
    prompts = {call["command"][call["command"].index("-p") + 1] for call in calls}
    assert prompts == {"Make value() return 2.\n\n" + p.UNATTENDED}
    for call in calls:
        command = call["command"]
        assert command[command.index("--tools") + 1] == p.TOOLS
        assert "Skill" in command[command.index("--allowedTools"):]
    patch = (tmp_path / "batch" / "t--instructed--0" / "patch.diff").read_text(encoding="utf8")
    assert "CLAUDE.md" not in patch and "pkg/mod.py" in patch


def test_a_run_without_exactly_its_arms_plugins_is_unqualified(tmp_path, monkeypatch):
    protocol, _ = _four(tmp_path, monkeypatch, plugins={"superpowers": False, "ordinary": True})
    states = {slot.split("--")[1]: h.execute(tmp_path / "batch", slot, "fake-host")["state"]
              for slot in protocol["slots"]}
    assert states == {"ordinary": "plugins_unqualified", "instructed": "graded",
                      "superpowers": "plugins_unqualified", "assisted": "graded"}


def test_collect_records_whether_a_patch_changes_a_test_file(tmp_path, monkeypatch):
    protocol, _ = _four(tmp_path, monkeypatch)
    for slot in protocol["slots"][:2]:
        h.execute(tmp_path / "batch", slot, "fake-host")
    tested = tmp_path / "batch" / protocol["slots"][1] / "patch.diff"
    tested.write_text(tested.read_text(encoding="utf8") + "diff --git a/test/test_mod.py b/test/test_mod.py\n",
                      encoding="utf8")
    records = h.collect(tmp_path / "batch")
    assert [r.get("changes_test") for r in records] == [False, True, None, None]


def test_elevenpowers_silent_or_no_init_event_is_unqualified_too(tmp_path, monkeypatch):
    protocol, _ = _four(tmp_path, monkeypatch, plugins={"superpowers": "no init"}, spoke={"assisted": False})
    states = {slot.split("--")[1]: h.execute(tmp_path / "batch", slot, "fake-host")["state"]
              for slot in protocol["slots"]}
    assert states == {"ordinary": "graded", "instructed": "graded",
                      "superpowers": "plugins_unqualified", "assisted": "plugins_unqualified"}


def test_a_haiku_batch_records_its_model_and_launches_it(tmp_path, monkeypatch):
    corpus, _ = _corpus(tmp_path)
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=1, seconds=60, arms=h.FOUR_ARMS,
                         model="claude-haiku-5-5")
    assert protocol["model"] == "claude-haiku-5-5"
    monkeypatch.setattr(h.subscription, "auth", lambda *a: True)
    seen = []
    actual = h.run

    def external(command, **kwargs):
        if isinstance(command, list) and command[0] == "fake-host" and command[-1] != "--version":
            seen.append((command[command.index("--model") + 1], kwargs["env"]["ANTHROPIC_DEFAULT_HAIKU_MODEL"]))
            return SimpleNamespace(returncode=0, stdout="", stderr="")
        if isinstance(command, list) and command[0] == "fake-host":
            return SimpleNamespace(returncode=0, stdout="fake", stderr="")
        return actual(command, **kwargs)
    monkeypatch.setattr(h, "run", external)
    h.execute(tmp_path / "batch", protocol["slots"][0], "fake-host")
    assert seen == [("claude-haiku-5-5", "claude-haiku-5-5")]
    with pytest.raises(ValueError, match="model"):
        h.prepare(tmp_path / "other", corpus, model="claude-haiku-4")


def _gemini(tmp_path, monkeypatch, steps=None, reported="gemini-4-hydrogen-medium", status="SUCCESS", code=0, stderr=""):
    """A sealed Gemini batch on one task, and a fake Antigravity host replaying the given steps."""
    from tests.test_subscription import AGY_RUN
    corpus, _ = _corpus(tmp_path)
    protocol = h.prepare(tmp_path / "batch", corpus, replicates=1, seconds=60, arms=h.GEMINI_ARMS,
                         host="antigravity", model="gemini-4-hydrogen-medium")
    monkeypatch.setattr(h.subscription, "auth", lambda *a: True)
    monkeypatch.setattr(h, "_protected", lambda: ["Z:\\protected"])
    calls, actual = [], h.run

    def external(command, **kwargs):
        if not (isinstance(command, list) and command[0] == "fake-agy"):
            return actual(command, **kwargs)
        if command[-1] == "--version":
            return SimpleNamespace(returncode=0, stdout="1.5.20", stderr="")
        root = Path(kwargs["cwd"])
        calls.append({"arm": root.parent.name.split("--")[1], "command": command,
                      "gemini": (root / "GEMINI.md").read_text(encoding="utf8") if (root / "GEMINI.md").exists() else None,
                      "claude": (root / "CLAUDE.md").exists()})
        (root / "pkg" / "mod.py").write_text("def value():\n    return 2\n", encoding="utf8")
        init = {**AGY_RUN[0], "init": {**AGY_RUN[0]["init"], "model": reported}}
        result = {"event": "result", "result": {**AGY_RUN[-1]["result"], "status": status}}
        events = [init, *(AGY_RUN[1:-1] if steps is None else steps), result]
        return SimpleNamespace(returncode=code, stdout="\n".join(json.dumps(e) for e in events), stderr=stderr)
    monkeypatch.setattr(h, "run", external)
    return protocol, calls


def _tool(name, **parameters):
    return {"event": "step_update", "step_update": {"step_index": 9, "state": "DONE", "step_type": "tool",
                                                    "tool_name": name, "tool_info": {"name": name, "parameters": parameters}}}


def test_a_gemini_batch_runs_two_arms_on_antigravity_with_the_instruction_in_gemini_md(tmp_path, monkeypatch):
    from eval import plugins as p
    protocol, calls = _gemini(tmp_path, monkeypatch)
    assert (protocol["host"], protocol["model"], protocol["arms"]) == (
        "antigravity", "gemini-4-hydrogen-medium", ["ordinary", "instructed"])
    records = {slot.split("--")[1]: h.execute(tmp_path / "batch", slot, "fake-agy") for slot in protocol["slots"]}
    assert {arm: r["state"] for arm, r in records.items()} == {"ordinary": "graded", "instructed": "graded"}
    assert records["instructed"]["observation"]["requests"] == 2 and records["instructed"]["cost"] == 0
    seen = {call["arm"]: call for call in calls}
    assert seen["instructed"]["gemini"] == p.INSTRUCTION + "\n" and seen["ordinary"]["gemini"] is None
    assert not any(call["claude"] for call in calls)
    for call in calls:
        command = call["command"]
        assert command[command.index("-p") + 1] == "Make value() return 2.\n\n" + p.UNATTENDED
        assert "--dangerously-skip-permissions" in command
        assert "write_file(Z:\\protected)" in json.loads(command[command.index("--settings") + 1])["permissions"]["deny"]
    patch = (tmp_path / "batch" / "t--instructed--0" / "patch.diff").read_text(encoding="utf8")
    assert "GEMINI.md" not in patch and "pkg/mod.py" in patch


@pytest.mark.parametrize("step", [
    _tool("search_web", query="cachetools fix"),
    _tool("read_url_content", Url="https://github.com/x"),
    _tool("browser_click_element", index=1),
    _tool("invoke_subagent", task="find the fix"),
    _tool("run_command", CommandLine="curl -s https://pypi.org/x"),
])
def test_gemini_web_search_browsing_subagents_and_network_commands_are_breaches(tmp_path, monkeypatch, step):
    from tests.test_subscription import AGY_RUN
    protocol, _ = _gemini(tmp_path, monkeypatch, steps=[*AGY_RUN[1:-1], step])
    record = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-agy")
    assert record["state"] == "closed_book_breach" and record["breaches"]


def test_a_gemini_test_run_is_not_a_breach(tmp_path, monkeypatch):
    from tests.test_subscription import AGY_RUN
    steps = [*AGY_RUN[1:-1], _tool("run_command", CommandLine="python -m pytest -q")]
    protocol, _ = _gemini(tmp_path, monkeypatch, steps=steps)
    record = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-agy")
    assert record["state"] == "graded" and record["breaches"] == []


def test_a_gemini_run_that_never_reached_the_model_is_relaunched_and_the_attempt_kept(tmp_path, monkeypatch):
    protocol, _ = _gemini(tmp_path, monkeypatch, steps=[], status="ERROR")
    slot = protocol["slots"][0]
    assert h.execute(tmp_path / "batch", slot, "fake-agy")["state"] == "host_refused"
    _gemini(tmp_path / "again", monkeypatch)
    assert h.execute(tmp_path / "batch", slot, "fake-agy")["state"] == "graded"
    kept = tmp_path / "batch" / f"{slot}.refused-0" / "result.json"
    assert json.loads(kept.read_text(encoding="utf8"))["state"] == "host_refused"
    with pytest.raises(ValueError, match="never retry"):
        h.execute(tmp_path / "batch", slot, "fake-agy")
    assert [r["slot"] for r in h.collect(tmp_path / "batch")] == protocol["slots"]


# Antigravity 1.5.20's stderr on 2026-11-30; the host exited non-zero.
QUOTA = ('error: Individual quota reached. Please upgrade your subscription to increase your limits. Resets in '
         '3h23m24s.\nAGY_ERROR: {"short_error":"RESOURCE_EXHAUSTED (code 429): Individual quota reached.",'
         '"status":"RESOURCE_EXHAUSTED","error_code":429,"code_kind":"http","retryable":true}\n')


def test_a_quota_refusal_that_exits_non_zero_is_still_a_refusal(tmp_path, monkeypatch):
    # Three runs of the sealed Gemini sweep never reached the model and were recorded
    # host_failed, because only an exit of 0 was tested for a refusal.
    protocol, _ = _gemini(tmp_path, monkeypatch, steps=[], status="ERROR", code=1, stderr=QUOTA)
    assert h.execute(tmp_path / "batch", protocol["slots"][0], "fake-agy")["state"] == "host_refused"


def test_each_refused_attempt_keeps_its_driver_log_and_the_next_number(tmp_path, monkeypatch):
    # The driver writes <slot>.log beside the slot, so a relaunch would overwrite the refusal's.
    protocol, _ = _gemini(tmp_path, monkeypatch, steps=[], status="ERROR", code=1, stderr=QUOTA)
    slot, batch = protocol["slots"][0], tmp_path / "batch"
    for n in range(3):
        assert h.execute(batch, slot, "fake-agy")["state"] == "host_refused"
        (batch / f"{slot}.log").write_text(f"attempt {n}", encoding="utf8")
    kept = sorted(p.name for p in batch.glob(f"{slot}.refused-*"))
    assert kept == [f"{slot}.refused-{n}{end}" for n in (0, 1) for end in ("", ".log")]
    assert [(batch / f"{slot}.refused-{n}.log").read_text(encoding="utf8") for n in (0, 1)] == ["attempt 0", "attempt 1"]


def test_a_run_cut_off_after_the_model_answered_stays_failed(tmp_path, monkeypatch):
    protocol, _ = _gemini(tmp_path, monkeypatch, status="ERROR", code=1, stderr=QUOTA)
    record = h.execute(tmp_path / "batch", protocol["slots"][0], "fake-agy")
    assert record["state"] == "host_failed" and record["observation"]["requests"]


def test_a_gemini_run_reporting_another_model_is_unqualified(tmp_path, monkeypatch):
    protocol, _ = _gemini(tmp_path, monkeypatch, reported="gemini-3.8-flash-medium")
    assert h.execute(tmp_path / "batch", protocol["slots"][0], "fake-agy")["state"] == "model_unqualified"


def test_a_gemini_workspace_inside_a_protected_path_is_refused(tmp_path, monkeypatch):
    protocol, _ = _gemini(tmp_path, monkeypatch)
    monkeypatch.setattr(h, "_protected", lambda: [str(tmp_path)])
    with pytest.raises(ValueError, match="protected"):
        h.execute(tmp_path / "batch", protocol["slots"][0], "fake-agy")


def test_the_host_and_model_must_agree(tmp_path):
    corpus, _ = _corpus(tmp_path)
    with pytest.raises(ValueError, match="model"):
        h.prepare(tmp_path / "a", corpus, arms=h.GEMINI_ARMS, host="antigravity", model="claude-sonnet-5-5")
    with pytest.raises(ValueError, match="model"):
        h.prepare(tmp_path / "b", corpus, arms=h.GEMINI_ARMS, model="gemini-4-hydrogen-medium")


def test_each_wording_arm_gets_only_its_own_sentence(tmp_path, monkeypatch):
    from eval import plugins as p
    protocol, calls = _four(tmp_path, monkeypatch, arms=h.WORDING_ARMS)
    for slot in protocol["slots"]:
        assert h.execute(tmp_path / "batch", slot, "fake-host")["state"] == "graded", slot
    assert {call["arm"]: call["memory"] for call in calls} == {arm: p.WORDINGS[arm] + "\n" for arm in h.WORDING_ARMS}
    assert p.WORDINGS["instructed"] == p.INSTRUCTION
