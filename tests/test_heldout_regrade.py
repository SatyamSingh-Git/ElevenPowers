"""The sealed sweeps' revert probe again, counting the source files a patch creates."""
from tests.test_heldout_grading import _task
from tests.test_heldout_vacuity import _new


def _created(path, body):
    return f"diff --git a/{path} b/{path}\nnew file mode 100644\n" + _new(path, body)


def test_a_fix_in_a_new_module_its_test_imports_is_regraded_as_pinned(tmp_path):
    from eval import heldout_regrade as h
    task, _ = _task(tmp_path)
    patch = (_created("pkg/extra.py", "def extra():\n    return 3\n")
             + _created("test/test_extra.py", "from pkg.extra import extra\n\n\ndef test_extra():\n    assert extra() == 3\n"))
    assert h.created(patch) == ["pkg/extra.py"]
    assert h.regrade(task, patch, tmp_path / "work") == {"vacuous": False, "reason": "revert killed"}


def test_the_new_verdicts_are_compared_beside_the_sealed_ones_which_stay():
    from eval import heldout_regrade as h

    def record(slot, vacuous):
        task, arm, _ = slot.split("--")
        return {"slot": slot, "task": task, "arm": arm, "state": "graded", "resolved": True, "vacuous": vacuous,
                "vacuity_reason": "revert survived" if vacuous else "revert killed", "seconds": 1, "cost": 0}

    records = [record("a--ordinary--0", True), record("a--assisted--0", True),
               record("b--ordinary--0", True), record("b--assisted--0", False)]
    rows = [{"slot": r["slot"], "task": r["task"], "arm": r["arm"], "created": [], "sealed_vacuous": r["vacuous"],
             "sealed_reason": r["vacuity_reason"], "vacuous": r["vacuous"], "reason": r["vacuity_reason"]}
            for r in records]
    rows[1].update(created=["pkg/extra.py"], vacuous=False, reason="revert killed")
    value = h.summary(records, rows, four_arms=False)
    assert value["primary"]["sealed"]["differences"] == {"b": 1.0}
    assert value["primary"]["new_files"]["differences"] == {"a": 1.0, "b": 1.0}
    assert value["changed"] == ["a--assisted--0"]
    assert value["per_arm"]["assisted"] == {"runs": 2, "creating_source": 1, "changed": 1, "changed_creating_source": 1,
                                            "sealed_vacuous": 1, "vacuous": 0}
    assert records[1]["vacuous"] is True
