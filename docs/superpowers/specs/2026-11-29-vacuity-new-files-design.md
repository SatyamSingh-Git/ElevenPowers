# The revert probe and new source files

2026-11-29. Design for threat T4 in [validity-plan.md](../../paper/validity-plan.md),
pushed before any code or re-grade.

## The defect

`eval/heldout_vacuity.py` finds the patch's source change with `git diff HEAD` on a work
tree where the patch has been applied but nothing staged. A file the patch creates is
untracked, so it is not in that diff: it is neither reverted nor counted. A patch whose
whole source change is a new module is scored `patch changed no source`; one that edits
an existing file and adds a new one has only the edit reverted. Known to affect the
upstream fix of one task (wrapt-15068aae); how many agent patches it affects is what the
re-grade measures.

## The change

`vacuity(..., new_files=False)`. With `new_files=True` the changed set is read after
`git add -A --intent-to-add` (so new files appear in the diff), and reverting a file that
does not exist at `HEAD` deletes it. The survive control is unchanged: it appends a no-op
to the first changed file, which exists in the patched tree either way. The default stays
`False`, so the sealed sweeps' grading is reproduced byte for byte.

## Re-grade

For every graded, resolved run of the October sweep, the four-arm Sonnet sweep and the
Haiku sweep: rerun the probe on the kept base tree and patch with `new_files=True`. Report
per sweep and arm the runs whose verdict or reason changes, and the primary comparisons
recomputed on the new verdicts, beside the sealed ones, never replacing them.

## Tests

Forward: a patch whose only source change is a new module that a test imports is graded
not vacuous with `new_files=True`, and `patch changed no source` with the default. A patch
adding an unused new module beside a pinned edit keeps its verdict. Adversarial: a new
module that nothing imports, plus an unpinned edit, stays vacuous (deleting an unused file
breaks nothing). Each test watched failing before the change.

## Order

After the Haiku batch finishes: `heldout_vacuity.py` is in the sealed harness.
