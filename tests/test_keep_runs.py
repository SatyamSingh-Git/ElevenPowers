"""Kept run copies are the batch's bytes, with only the user's name replaced."""
from eval import keep_runs


def _slot(root, slot, files):
    folder = root / slot
    folder.mkdir(parents=True)
    for name, data in files.items():
        (folder / name).write_bytes(data)


def test_line_endings_and_every_other_byte_survive_and_only_the_name_changes(tmp_path):
    patch = b"diff --git a/x.py b/x.py\r\n-old\r\n+new\n binary\x00tail\r"
    native = b'{"cwd": "C:\\\\Users\\\\Pat\\\\x", "tmp": "pytest-of-PAT"}\n'
    _slot(tmp_path / "batch", "t--ordinary--0", {"patch.diff": patch, "native.jsonl": native,
                                                 "result.json": b'{"state": "graded"}\r\n',
                                                 "diagnostic.txt": b"pat was here"})
    (tmp_path / "batch" / "t--ordinary--0" / "work").mkdir()
    keep_runs.keep(tmp_path / "batch", tmp_path / "kept", "pat")
    kept = tmp_path / "kept" / "t--ordinary--0"
    assert (kept / "patch.diff").read_bytes() == patch
    assert (kept / "native.jsonl").read_bytes() == b'{"cwd": "C:\\\\Users\\\\user\\\\x", "tmp": "pytest-of-user"}\n'
    assert (kept / "result.json").read_bytes() == b'{"state": "graded"}\r\n'
    assert sorted(p.name for p in kept.iterdir()) == ["native.jsonl", "patch.diff", "result.json"]


def test_the_runtime_ledger_and_the_driver_log_are_kept_but_not_the_work_tree(tmp_path):
    # Hook output never reaches native.jsonl, so the ledger is the only record of what the
    # runtime told the agent; the driver log is the run's stdout and stderr.
    _slot(tmp_path / "batch", "t--assisted--0", {"result.json": b"{}"})
    runtime = tmp_path / "batch" / "t--assisted--0" / "work" / ".elevenpowers"
    runtime.mkdir(parents=True)
    (runtime / "ledger.json").write_bytes(b'{"briefed": "C:\\\\Users\\\\Pat"}\r\n')
    (runtime / "verification.json").write_bytes(b"{}")
    (runtime / "ledger.lock").write_bytes(b"")
    (runtime.parent / "mod.py").write_bytes(b"x = 1\n")
    (tmp_path / "batch" / "t--assisted--0.log").write_bytes(b"pat: graded\r\n")
    keep_runs.keep(tmp_path / "batch", tmp_path / "kept", "pat")
    kept = tmp_path / "kept"
    assert (kept / "t--assisted--0.log").read_bytes() == b"user: graded\r\n"
    assert (kept / "t--assisted--0" / "work" / ".elevenpowers" / "ledger.json").read_bytes() == \
        b'{"briefed": "C:\\\\Users\\\\user"}\r\n'
    assert sorted(p.relative_to(kept).as_posix() for p in kept.rglob("*") if p.is_file()) == [
        "t--assisted--0.log", "t--assisted--0/result.json",
        "t--assisted--0/work/.elevenpowers/ledger.json", "t--assisted--0/work/.elevenpowers/verification.json"]


def test_a_name_that_is_part_of_a_longer_word_is_still_replaced_and_nothing_else_is(tmp_path):
    _slot(tmp_path / "batch", "s", {"patch.diff": b"Patrick and PATH\n"})
    keep_runs.keep(tmp_path / "batch", tmp_path / "kept", "pat")
    assert (tmp_path / "kept" / "s" / "patch.diff").read_bytes() == b"userrick and userH\n"
