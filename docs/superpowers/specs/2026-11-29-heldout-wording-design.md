# Does the wording matter? Three instructions, one sweep

2026-11-29. Pre-registration for threat T2 in [validity-plan.md](../../paper/validity-plan.md),
pushed before any code or run. The four-arm study
([design](2026-11-26-heldout-four-arms-design.md)) found one line of `CLAUDE.md`,
`Add a test that fails without your change.`, took VACUOUS from 79% to 0% on Sonnet 5.5.
A reader will ask whether that is the sentence or any mention of tests.

## Arms

Each is a one-line `CLAUDE.md` written before the seed commit, exactly as the
`instructed` arm is now:

| arm | `CLAUDE.md` |
|---|---|
| `instructed` | `Add a test that fails without your change.` |
| `generic` | `Write tests for your changes.` |
| `tdd` | `Use test-driven development: write a failing test before you change the code.` |

`instructed` is rerun as the anchor rather than borrowed from the four-arm batch, so all
three share one batch, one host version and interleaved order.

## Same as the four-arm design

The 40 tasks, the prompt with the unattended line, the tools with Skill, Sonnet 5.5 at
medium effort, 3 replicates (360 slots), 900 s cap, closed book, arm order rotating with
task and replicate, plugin qualification (no plugin in any arm), sealed and never retried.
Grading, VACUOUS and its survive control unchanged.

## Analysis

Primary: `generic` against `instructed` and `tdd` against `instructed`, two-sided
Wilcoxon signed-rank over tasks of the per-task VACUOUS fraction among resolved runs,
Holm over the two. Secondary, descriptive: the task-clustered bootstrap interval for each
of the three pairs (T3 method), resolve rate per arm, share of resolved patches changing
a test file, and each arm against the four-arm batch's `ordinary` (a different batch,
reported as such, no test).

## Delivery check before sealing

The instruction-delivery probe is run once per new wording: asked to quote its
instructions, the agent must quote the line; without the file it must answer `NONE`.

## Estimate

360 runs at the four-arm batch's Sonnet rate ($0.079 a run, about 30 s of model time
each for `instructed`): about $30 and 3 hours with two workers.

## Order

After the Haiku batch finishes, because the arms are added to `eval/heldout_run.py`,
which that batch has sealed.
