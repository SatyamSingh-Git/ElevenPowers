# Threats to validity: what is done about each

2026-11-29. Written before any of these analyses is computed. Each threat from the draft
([§6](draft.md)), the strongest fix available here, and its status. Analyses marked
*added* were not in the four-arm pre-registration and are reported as added afterwards.

| # | threat | what is done | cost | status |
|---|---|---|---|---|
| T1 | one model | the whole design on Haiku 5.5 ([addendum](../superpowers/specs/2026-11-29-heldout-four-arms-haiku-design.md)) | $7.47 | done: the instruction again 0%, from a 22% baseline ([result](../../results/heldout/sweep-2026-11-29-haiku/README.md)) |
| T2 | one wording of the instruction | two more wordings plus the original, fresh, same tasks ([design](../superpowers/specs/2026-11-29-heldout-wording-design.md)) | $32.99 | done: any of the three wordings takes VACUOUS to 0 or 1 of ~80 ([result](../../results/heldout/sweep-2026-11-29-wording/README.md)) |
| T3 | p-values without effect sizes | task-clustered bootstrap 95% intervals for every pair's vacuity difference (*added*) | $0 | done (Sonnet), below |
| T4 | the revert probe skips a fix placed in a new file (one task) | re-grade every resolved run with new files included; report both (*added*, [design](../superpowers/specs/2026-11-29-vacuity-new-files-design.md)) | $0 | done (Sonnet, October), below; Haiku done ([result](../../results/heldout/sweep-2026-11-29-haiku/README.md)) |
| T5 | the model may have seen the fixes | each task's commit date; the share of agent patches identical to the upstream change, per arm (*added*) | $0 | done (Sonnet), below |
| T6 | small fixes only | the vacuity differences split at the median upstream fix size (*added*) | $0 | done (Sonnet), below |
| T7 | the authors built one of the setups | sealed protocols and analysis pushed before runs (done); one fresh-context review of the analysis code against the records, told nothing of the conclusions | review only | done (Sonnet records), below |
| T8 | one host, Python only | a second model family and host: Gemini 4 Hydrogen in Antigravity CLI, instruction against nothing ([design](../superpowers/specs/2026-11-29-heldout-gemini-design.md)); still Python only | quota only | done: the agent changed a test file in all 99 resolved runs unasked; VACUOUS 1 of 98 against 0 of 98, p = 1.0 ([result](../../results/heldout/sweep-2026-11-29-gemini/README.md)) |
| T9 | the VACUOUS verdict may not be repeatable | the T4 re-grade is a second grading of every resolved run: agreement and Cohen's kappa, and the primaries without the least reliable tasks (*added*) | $0 | done (Sonnet, October), below |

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

## Results so far

Four-arm Sonnet sweep, `results/heldout/sweep-2026-11-26-four/effects.json`, computed by
`eval/heldout_effects.py` after the designs above were pushed.

**T3.** Difference in pooled VACUOUS share among resolved runs, 95% task-clustered interval:

| pair | difference | interval |
|---|---|---|
| ordinary - instructed | +0.79 | [+0.65, +0.91] |
| ordinary - superpowers | -0.02 | [-0.10, +0.07] |
| instructed - assisted | -0.49 | [-0.65, -0.33] |
| superpowers - assisted | +0.32 | [+0.17, +0.48] |
| ordinary - assisted | +0.30 | [+0.15, +0.47] |

The intervals agree with the Holm-adjusted tests: the four significant pairs exclude zero,
ordinary against superpowers straddles it.

**T4.** `eval/heldout_regrade.py` reran the probe with `new_files=True` on every graded,
resolved run, on a fresh base tree (`regrade-new-files.json`, with `-analysis.json` and
`-control.json`, in each sweep's folder). Patches creating a non-test source file: 7 of
360 four-arm (ordinary 3, instructed 2, superpowers 1, assisted 1) and 3 of 177 October,
every one `wrapt-15068aae`'s new `exceptions.py`. **None changed verdict:** each patch
also edits existing files, and once those are reverted nothing imports the new module.

Ten runs in each sweep did change, none of them creating a file, so `new_files` left
their changed set as it was: 19 are `uvicorn` (10 of 48 four-arm uvicorn runs, 9 of 24
October) and one `wrapt-c27d859a`; of the other runs, 0 of 312 and 1 of 153 moved. Rerun
with the sealed probe itself (`new_files` off), 11 of those 20 again differed from their
sealed verdict. They come from the uvicorn suites' timing on a machine running other
sweeps at the time, not from new files. They are left in the re-graded verdicts:

| pair (first - second) | sealed p | sealed Holm p | re-graded p | re-graded Holm p |
|---|---|---|---|---|
| ordinary - instructed | < 0.00001 | 0.00001 | < 0.00001 | 0.00001 |
| ordinary - superpowers | 1.0 | 1.0 | 0.61 | 0.61 |
| instructed - assisted | 0.00012 | 0.0005 | 0.00014 | 0.0006 |
| superpowers - assisted | 0.0020 | 0.0047 | 0.0065 | 0.013 |
| ordinary - assisted | 0.0016 | 0.0047 | 0.0015 | 0.0044 |
| October ordinary - assisted | 0.00016 | | 0.00015 | |

Every conclusion stands. VACUOUS among resolved moves by noise only: four-arm 72/0/72/44
sealed against 71/0/68/43 re-graded, October 74/33 against 70/29. The sealed uvicorn
verdicts carry the same noise, which this check measured only where a verdict moved.

Two things found on the way. The four-arm `runs/` copies in the repository's folder have
every line ending rewritten to CRLF (all 360; 119 had real carriage returns that can no
longer be told apart); read as bytes, two tried did not apply. The re-grade read the
batch folder's own `patch.diff`, byte for byte what the sweep graded. And a uvicorn test sends `CTRL_C_EVENT` with `os.kill`, which on
Windows reaches every process on the console: run from a PowerShell console it killed
the re-grade, so it was run from Git Bash, as the sweeps are.

**T5.** Upstream fixes are dated 2026-06-09 to 2026-10-19. "Non-test source change" was
implemented as every non-test file, so a match must also reproduce upstream's changelog
lines (15 of 40 upstream fixes have some). Resolved patches matching: ordinary 20/91,
instructed 7/90, superpowers 21/89, assisted 21/90, every one on a task below the median
fix size; vacuous among them 16/20, 0/7, 17/21, 10/21. Counting `.py` files only (found
by the T7 audit, recomputed here): 24, 9, 27, 27 match, 9 of them above that median;
vacuous 20/24, 0/9, 23/27, 16/27. The order is the same under both readings, so
reproducing upstream does not explain the difference between arms.

**T6.** Twenty tasks in each half. Vacuous share, smaller fixes: ordinary 0.85,
instructed 0.00, superpowers 0.87, assisted 0.50; larger: 0.70, 0.00, 0.71, 0.47.
ordinary - instructed +0.85 [+0.69, +0.98] and +0.70 [+0.44, +0.92]; instructed - assisted
-0.50 [-0.72, -0.28] and -0.47 [-0.70, -0.23]. The effect holds in both halves.

**T7.** A fresh-context reviewer, given the designs, the code and the records but no
conclusions, recomputed every figure in `analysis.json`, `transfer.json`, `mutation.json`
and `effects.json` with its own code, and checked `collected.json` against all 480 run
folders. Everything matched except:

- tied per-task differences were ranked apart when float error left them unequal; fixed
  (`eval/vacuity_power.py`, test watched failing first). Two Holm p-values move from
  0.0053 to 0.0047, nothing else in the primary analysis, and the mutation analysis still
  rounds to its published values;
- the T5 definition question above, now stated with both readings;
- the signed-rank test is a normal approximation, conservative here (exact p for
  instructed - assisted 7.6e-6 against 1.2e-4 published); kept as sealed;
- the bootstrap's percentile index rounds down rather than interpolating (bounds move by
  at most 0.0006); kept.

The same review is due on the Haiku records once they are analysed.

**T9.** With `new_files` set the probe acts exactly as sealed unless a patch creates a
source file (10 runs, none of which moved), so the T4 re-grade is a test-retest of the
verdict on every resolved run, on a fresh base tree. Sealed against re-graded:

| sweep | runs | agreement | Cohen's kappa | outside uvicorn | uvicorn |
|---|---|---|---|---|---|
| four-arm | 360 | 97.2% | 0.95 | 312 of 312 (kappa 1.00) | 38 of 48 (kappa 0.59) |
| October | 177 | 94.4% | 0.89 | 152 of 153 (kappa 0.99) | 15 of 24 (kappa -0.05) |
| Haiku | 332 | 98.8% | 0.94 | 300 of 300 (kappa 1.00) | 28 of 32 |

The verdict is repeatable everywhere but uvicorn, whose suites are timing-sensitive under
load; there it is close to chance. Without the four uvicorn tasks (*added* sensitivity),
the four-arm primaries keep their reading, Holm p: ordinary - instructed 0.00003,
ordinary - superpowers 1.0, instructed - assisted 0.003, superpowers - assisted 0.004,
ordinary - assisted 0.004; October 0.00017. The noise is the same in every arm, so it
blurs differences rather than making them. **On Haiku the sensitivity does not hold:**
without uvicorn, ordinary - instructed has Holm p 0.10 (exact permutation 0.078), against
0.035 with it; the direction is unchanged (no instructed patch VACUOUS on any task), but
the effect is small enough on that model that 36 tasks do not show it.

Also found by T4: the four-arm `runs/` copies and both replication packages had every
line ending rewritten (a text-mode scrubber). They were rebuilt with `eval/keep_runs.py`,
and all 719 patches now match their batch originals byte for byte. No published figure
depended on the broken copies.
