"""The held-out follow-ups hand each run's patch on byte for byte; a text-mode read turns CRLF into LF."""
import json
import sys

import pytest

from eval import heldout_mutation, heldout_transfer

# A patch whose added line carries a real carriage return, as 198 of the four-arm sweep's do.
PATCH = (b"diff --git a/pkg/mod.py b/pkg/mod.py\n--- a/pkg/mod.py\n+++ b/pkg/mod.py\n@@ -1 +1 @@\n"
         b"-x = 1\r\n+x = 2\r\n"
         b"diff --git a/test/test_mod.py b/test/test_mod.py\n--- /dev/null\n+++ b/test/test_mod.py\n"
         b"@@ -0,0 +1 @@\n+def test_x(): pass\n")


@pytest.mark.parametrize("module, step", [(heldout_transfer, "transfer"), (heldout_mutation, "score")])
def test_the_patch_reaches_the_follow_up_as_its_bytes(tmp_path, monkeypatch, module, step):
    (tmp_path / "runs" / "t--ordinary--0").mkdir(parents=True)
    (tmp_path / "runs" / "t--ordinary--0" / "patch.diff").write_bytes(PATCH)
    (tmp_path / "records.json").write_text(json.dumps([{"slot": "t--ordinary--0", "task": "t", "arm": "ordinary",
                                                        "state": "graded", "resolved": True}]), encoding="utf-8")
    (tmp_path / "corpus.json").write_text("{}", encoding="utf-8")
    seen = []
    monkeypatch.setattr(module, "load_task", lambda corpus, name: name)
    monkeypatch.setattr(module, step, lambda task, patch, work: seen.append(patch) or
                        {"outcome": "stub", "killed": 0, "mutants": 0})
    monkeypatch.setattr(module, "analyse", lambda rows: {})
    monkeypatch.setattr(sys, "argv", ["x", "--records", str(tmp_path / "records.json"), "--runs", str(tmp_path / "runs"),
                                      "--corpus", str(tmp_path / "corpus.json"), "--work", str(tmp_path / "work"),
                                      "--out", str(tmp_path / "out.json")])
    module.main()
    assert seen == [PATCH.decode("utf-8")]
