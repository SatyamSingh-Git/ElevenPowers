# Threats to validity: what is done about each

2026-11-29. Written before any of these analyses is computed. Each threat from the draft
([§6](draft.md)), the strongest fix available here, and its status. Analyses marked
*added* were not in the four-arm pre-registration and are reported as added afterwards.

| # | threat | what is done | cost | status |
|---|---|---|---|---|
| T1 | one model | the whole design on Haiku 5.5 ([addendum](../superpowers/specs/2026-11-29-heldout-four-arms-haiku-design.md)) | ~$3 | running |
| T2 | one wording of the instruction | two more wordings plus the original, fresh, same tasks (below) | ~$30 | after T1 |
| T3 | p-values without effect sizes | task-clustered bootstrap 95% intervals for every pair's vacuity difference (*added*) | $0 | now |
| T4 | the revert probe skips a fix placed in a new file (one task) | re-grade every resolved run with new files included; report both (*added*) | $0 | after T1 (the probe is in the sealed harness) |
| T5 | the model may have seen the fixes | each task's commit date; the share of agent patches identical to the upstream change, per arm (*added*) | $0 | now |
| T6 | small fixes only | the vacuity differences split at the median upstream fix size (*added*) | $0 | now |
| T7 | the authors built one of the setups | sealed protocols and analysis pushed before runs (done); one fresh-context review of the analysis code against the records, told nothing of the conclusions | review only | at the end |
| T8 | one host, Python only | not addressable on this machine (no Codex install); stated as a limit | — | stated |

## T2 design (fixed now)

Three `instructed`-style arms, each a one-line `CLAUDE.md`, everything else as in the
four-arm design (Sonnet 5.5, medium, 40 tasks × 3 replicates, sealed, never retried):

- `instructed`: `Add a test that fails without your change.` (the original, as anchor);
- `generic`: `Write tests for your changes.` (the wording most often seen in real project files);
- `tdd`: `Use test-driven development: write a failing test before you change the code.`

Primary: `generic` and `tdd` each against `instructed` on per-task VACUOUS fraction,
two-sided signed-rank over tasks, Holm over the two. Secondary: each against the four-arm
sweep's `ordinary` arm, descriptive (a different batch, five days apart).

## T3 design (fixed now)

For each of the five pairs: resample the 40 tasks with replacement 10,000 times (seed
20261129); in each resample, per arm, the pooled VACUOUS share among resolved runs of
the sampled tasks; report the difference and the 2.5th/97.5th percentiles. Same for the
Haiku sweep.

## T5 design (fixed now)

Commit date of each task's upstream fix from its repository. A run *matches upstream*
when its non-test source change, ignoring whitespace, equals the upstream source change.
Reported per arm; a between-arm difference could not come from memorisation that every
arm shares.

## T6 design (fixed now)

Tasks split at the median upstream source change (10.5 lines): the pooled VACUOUS share
per arm in each half, with the T3 bootstrap interval for instruction minus nothing and
instruction minus ElevenPowers.
