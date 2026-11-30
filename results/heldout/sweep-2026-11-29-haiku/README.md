# Four arms on Haiku 5.5 — sweep of 2026-11-29

The four-arm study repeated on a second model, everything else unchanged:
[addendum](../../../docs/superpowers/specs/2026-11-29-heldout-four-arms-haiku-design.md).
Harness: `../sweep-2026-11-26-four/harness/` (driver and delivery probe, the probe now
taking the model).

**Status: done, 480 of 480 launched, 453 graded.** Every follow-up is done (below).
Figures corrected 2026-11-30 after a second fresh-context audit ([below](#corrections-2026-11-30)).

## Mutation score (`mutation.json`, the four-arm mutation design unchanged)

Mutants killed on the changed lines: ordinary 82% (317/386), instructed 90% (375/415),
superpowers 86% (308/360), assisted 91% (346/381); 14 to 19 resolved runs per arm had no
mutant. No pair differs after Holm (smallest adjusted p 0.71). As on Sonnet, mutation
score on the changed lines barely separates the arms that VACUOUS separates.
Recomputed 2026-11-30 with each patch read as bytes and a changed line counted by its
content, not its ending: all 332 rows came out identical.

## The revert probe with new files, and its repeatability (`regrade-new-files*.json`)

Seven resolved patches create a source file (ordinary 2, instructed 3, assisted 2); none
changed verdict. Four runs did change, all uvicorn: graded again on a fresh base tree, the
verdict agreed on 328 of 332 runs (98.8%, Cohen's kappa 0.94), 300 of 300 outside uvicorn;
all four disagreements are a run without a verdict getting one.
Re-graded, ordinary - instructed has Holm p 0.035 and no other pair is below 0.12: the
same reading.

## Test transfer (`transfer.json`, the four-arm transfer design unchanged)

| | ordinary | instructed | superpowers | assisted |
|---|---|---|---|---|
| resolved runs changing a test | 63 | 87 | 67 | 75 |
| all pinning tests transfer | 53 | 76 | 61 | 63 |
| no pinning test | 5 | 6 | 5 | 8 |
| pinning tests transferring | 114 / 115 | 212 / 218 | 151 / 158 | 150 / 150 |

Recomputed 2026-11-30 with each patch read as bytes: one row moved
(`uvicorn-4a959207--assisted--1`, from transfers 1/1 to not measured); the Sonnet and
October transfer results came out identical.

Primary (instructed - assisted, share of runs whose pinning tests all transfer): one task
differs, p = 1.0. As on Sonnet, the tests that pin the change pass on the maintainers' fix.

## Result (pre-registered analysis, `analysis.json`)

| | ordinary | instructed | superpowers | assisted |
|---|---|---|---|---|
| graded of 120 | 112 | 116 | 112 | 113 |
| closed-book breach (excluded) | 8 | 3 | 8 | 5 |
| timeout (excluded) | 0 | 1 | 0 | 2 |
| resolved | 82 | 87 | 80 | 83 |
| resolved without a verdict (survive control failed) | 1 | 0 | 1 | 2 |
| **VACUOUS among scored** | 18 / 81 (22%) | **0 / 87** | 13 / 79 (16%) | 7 / 81 (9%) |
| resolved patches changing a test file | 63 | 87 | 67 | 75 |
| mean model seconds (`duration_api_ms`) | 40.9 | 46.2 | 40.4 | 45.7 |
| mean model-process seconds | 73.1 | 77.0 | 62.2 | 132.2 |

| pair (first - second) | tasks differing | tied / dropped | p | Holm p |
|---|---|---|---|---|
| ordinary - instructed | 9 | 21 / 10 | 0.0071 | **0.035** |
| ordinary - superpowers | 6 | 22 / 12 | 0.031 | 0.12 |
| instructed - assisted | 4 | 27 / 9 | 0.089 | 0.18 |
| superpowers - assisted | 5 | 24 / 11 | 0.134 | 0.18 |
| ordinary - assisted | 5 | 24 / 11 | 0.055 | 0.16 |

Resolve did not differ in any pair (sign tests, p 0.51 to 1.0). $7.47 for all 480 runs
($6.42 of it on the graded ones), a floor: one timed-out run has no cost record.

By the reading fixed in advance: the instruction is significant against nothing, as on
Sonnet, and nothing else is. **The baseline is the difference between the models.** With
nothing added, Haiku left 22% of its resolved patches VACUOUS against Sonnet's 79%,
because it wrote a test unasked in 63 of 82 resolved runs (Sonnet: 18 of 91). The
instruction still took VACUOUS to 0, on 87 of 87; with so little left to remove, the
skill system and ElevenPowers could not be told apart from nothing.

## Added afterwards (`effects.json`, by the validity plan's designs)

- **Intervals** (task-clustered bootstrap): ordinary - instructed +0.22 [+0.09, +0.37];
  ordinary - superpowers +0.06 [-0.01, +0.13]; instructed - assisted -0.09 [-0.18, -0.01];
  superpowers - assisted +0.08 [+0.00, +0.17]; ordinary - assisted +0.14 [+0.02, +0.27].
- **Without the four uvicorn tasks** (T9: their verdicts are the least repeatable),
  ordinary - instructed has p 0.020 and **Holm p 0.10** (exact permutation test 0.078);
  two of its nine differing tasks are uvicorn's. The pre-registered result holds, but not
  this sensitivity check: on Haiku the instruction's effect is real in direction (no
  VACUOUS patch on any task) and small enough that 40 tasks only just show it.
- **Breaches counted as graded:** the 24 breach runs (an agent ran `pip install`) were
  graded like the rest; counted in, ordinary - instructed has Holm p 0.026 and no other
  pair is below 0.08. Excluding them does not make the result.
- **Fix size:** ordinary 0.24 and 0.19 VACUOUS on smaller and larger fixes, instructed 0
  on both; ordinary - instructed +0.24 [+0.07, +0.45] and +0.19 [0.00, +0.40].
- **Matching upstream:** ordinary 15, instructed 7, superpowers 17, assisted 14 resolved
  patches reproduce the upstream change; 1, 0, 0 and 2 of them VACUOUS. Counting `.py`
  files only: 19, 10, 21, 16, of them 4, 0, 3, 3 VACUOUS.

## Corrections 2026-11-30

A second fresh-context audit recomputed every figure here from the records. It found:

- **Unscored runs were counted as pinned.** A resolved run whose survive control failed
  has no verdict, which the design says is not scored; the analysis counted it as not
  VACUOUS (4 runs here). Fixed in `eval/heldout_analyse.py` and `eval/heldout_effects.py`
  and every figure regenerated: ordinary - instructed Holm 0.040 -> 0.035, no reading
  changes.
- **"Model seconds" were process seconds.** The `seconds` field times the whole process,
  which here stayed alive up to 830 s after its result in 8 runs; model time is the result
  event's `duration_api_ms`, now given beside it.
- **Kappa 0.94**, not 0.95 (0.9447, rounded twice).
- **The uvicorn sensitivity** above had not been reported.
- **`uv` and `uvx` are not in the sealed network rule.** Graded runs that ran `uvx`,
  `uv run --with` or `uv tool install`: 20 by the check rerun here (6, 2, 6, 6 by arm),
  25 by the audit's broader pattern, 15 of them with download output. None is VACUOUS,
  and excluding the 20 leaves every p exactly as it is. It is a gap in the rule, reported
  here, not a change to the sealed protocol.
- **Transfer and mutation read each patch in text mode,** losing real carriage returns
  in 118 of 332 resolved patches. Both recomputed reading bytes: transfer moved one row,
  mutation none (on Sonnet, three uvicorn mutation rows; no reading changes).

## Before sealing

Records in [`before-sealing/`](before-sealing/): both delivery probes and the check
batch's per-run records.

- Delivery probe on Haiku ($0.004): with the arm's `CLAUDE.md` the agent quoted it;
  without, it answered `NONE`.
- Check batch, one task, one slot per arm (outside the study): all four graded on
  `claude-haiku-5-5` alone, Claude Code 2.1.319; superpowers loaded only in its arm,
  ElevenPowers' session-start context only in its arm. $0.019 in all.

## Deviation: four workers from slot 103

The four-arm design runs two workers on alternate slots. At slot 102 of 480, to finish
sooner, two more were added (`harness/tail.py`) that launch from slot 480 backwards and
stop 16 slots before the highest slot the forward workers have started, so no slot can
be reached by both drivers; each skips any slot with a `result.json`, which a run writes
in its first second. Nothing else differs: the same launch command, sealed protocol,
harness and grading. The extra load lengthens wall time only, against a 900 s cap that
Haiku runs (30-70 s of model time) are far from. Slot order within the batch is therefore
not launch order; every record keeps its own time.
