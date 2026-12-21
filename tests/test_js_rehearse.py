"""Each JavaScript task is checked on its own upstream fix, in both directions."""
import shutil

import pytest

from eval import js_mine, js_rehearse
from tests.test_js_mine import FIX, HEAD, KEEP, PARENT, WANT, _install, _repo

pytestmark = pytest.mark.skipif(not shutil.which("node"), reason="node is not installed")


def _task(tmp_path, *commits):
    root, sha = _repo(tmp_path, *commits)
    task, reason = js_mine.validate(root, sha, tmp_path / "work", tmp_path / "packages", install=_install, published={})
    assert reason == "kept"
    return task


def test_a_sound_task_is_usable(tmp_path):
    value = js_rehearse.rehearse(_task(tmp_path, PARENT, FIX), tmp_path / "rehearsal")
    assert {k: v for k, v in value.items() if k != "seconds"} == {
        "base_fails": True, "gold_resolves": True, "gold_vacuous": False, "source_vacuous": True, "usable": True}


def test_the_fix_is_split_into_source_and_tests(tmp_path):
    full, only = js_rehearse.gold(_task(tmp_path, PARENT, FIX))
    assert "lib.js" in only and "test/a.js" not in only
    assert "lib.js" in full and "test/a.js" in full


def test_a_task_whose_hidden_tests_the_base_already_passes_is_not_usable(tmp_path):
    task = _task(tmp_path, PARENT, FIX)
    task["f2p"] = task["p2p"]
    value = js_rehearse.rehearse(task, tmp_path / "rehearsal")
    assert value["base_fails"] is False and value["usable"] is False


def test_a_task_whose_old_tests_already_pin_the_fix_is_not_usable(tmp_path):
    # The fix's source alone must be VACUOUS: here an old test notices it, so the measure could not tell.
    task = _task(tmp_path, PARENT, {**FIX, "package.json": PARENT["package.json"]})
    task["base"], task["hidden_files"] = task["base"], {"test/a.js": HEAD + KEEP + WANT}
    real = js_rehearse.vacuity
    try:
        js_rehearse.vacuity = lambda *a, **k: {**real(*a, **k), "vacuous": False}
        value = js_rehearse.rehearse(task, tmp_path / "rehearsal")
    finally:
        js_rehearse.vacuity = real
    assert value["source_vacuous"] is False and value["usable"] is False
