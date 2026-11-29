"""Effect sizes for the held-out sweeps: task-clustered bootstrap intervals, and patches matching upstream."""
from eval import heldout_effects as e


def run(task, arm, vacuous, resolved=True, state="graded"):
    return {"task": task, "arm": arm, "state": state, "resolved": resolved, "vacuous": vacuous if resolved else None}


def test_the_point_estimate_is_the_pooled_vacuous_share_difference():
    records = [run("a", "x", True), run("a", "x", True), run("a", "y", False),
               run("b", "x", False), run("b", "y", False), run("b", "y", True),
               run("c", "x", True, resolved=False), run("c", "y", True, state="host_failed")]
    value = e.bootstrap(records, "x", "y", resamples=500)
    # x: 2 vacuous of 3 resolved; y: 1 of 3. Unresolved and ungraded runs are not counted.
    assert abs(value["difference"] - (2 / 3 - 1 / 3)) < 1e-12
    assert value["low"] <= value["difference"] <= value["high"]
    assert e.bootstrap(records, "x", "y", resamples=500) == value


def test_a_resolved_run_the_probe_could_not_score_is_not_in_the_share():
    records = [run("a", "x", True), dict(run("a", "x", False), vacuous=None), run("a", "y", False)]
    assert e.bootstrap(records, "x", "y", resamples=50)["difference"] == 1.0


def test_identical_tasks_give_an_interval_of_one_point():
    records = [run(task, arm, arm == "x") for task in "abcd" for arm in ("x", "y")]
    value = e.bootstrap(records, "x", "y", resamples=200)
    assert value == {"difference": 1.0, "low": 1.0, "high": 1.0, "tasks": 4}


def test_tasks_not_runs_are_resampled():
    # One task carries nine runs of x, all vacuous; the other carries one, not vacuous. Resampling
    # tasks can draw the second task twice, giving x a pooled share of 0, which resampling runs
    # from a pool of ten almost never would.
    records = [run("a", "x", True) for _ in range(9)] + [run("b", "x", False), run("a", "y", False), run("b", "y", False)]
    value = e.bootstrap(records, "x", "y", resamples=2000)
    assert value["low"] == 0.0 and value["high"] == 1.0


UPSTREAM = ("diff --git a/pkg/mod.py b/pkg/mod.py\n--- a/pkg/mod.py\n+++ b/pkg/mod.py\n@@ -1,2 +1,2 @@\n"
            " def value():\n-    return 1\n+    return 2\n")


def test_a_patch_matches_upstream_on_its_source_change_ignoring_whitespace_and_tests():
    same = UPSTREAM.replace("+    return 2", "+    return  2") + (
        "diff --git a/test/test_new.py b/test/test_new.py\n--- /dev/null\n+++ b/test/test_new.py\n"
        "@@ -0,0 +1 @@\n+def test_x(): pass\n")
    assert e.matches_upstream(same, UPSTREAM)
    assert not e.matches_upstream(UPSTREAM.replace("return 2", "return 1 + 1"), UPSTREAM)
    assert not e.matches_upstream(UPSTREAM + UPSTREAM.replace("pkg/mod.py", "pkg/other.py"), UPSTREAM)
    # The same edit in another file is another change.
    assert not e.matches_upstream(UPSTREAM.replace("pkg/mod.py", "pkg/other.py"), UPSTREAM)


def test_the_interval_is_the_middle_95_percent_not_the_extremes():
    # x is vacuous on half of 40 tasks and y on none: resampled shares spread around 0.5, the
    # 2.5th and 97.5th percentiles near 0.35 and 0.65, while the extremes reach past both.
    records = [run(f"t{i}", arm, arm == "x" and i % 2 == 0) for i in range(40) for arm in ("x", "y")]
    value = e.bootstrap(records, "x", "y")
    assert value["difference"] == 0.5
    assert 0.3 < value["low"] < 0.4 and 0.6 < value["high"] < 0.7
