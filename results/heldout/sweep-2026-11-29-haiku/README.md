# Four arms on Haiku 5.5 — sweep of 2026-11-29

The four-arm study repeated on a second model, everything else unchanged:
[addendum](../../../docs/superpowers/specs/2026-11-29-heldout-four-arms-haiku-design.md).
Harness: `../sweep-2026-11-26-four/harness/` (driver and delivery probe, the probe now
taking the model).

**Status: done, 480 of 480 launched, 453 graded.** Every follow-up is done (below).

## Mutation score (`mutation.json`, the four-arm mutation design unchanged)

Mutants killed on the changed lines: ordinary 82% (317/386), instructed 90% (375/415),
superpowers 86% (308/360), assisted 91% (346/381); 14 to 19 resolved runs per arm had no
mutant. No pair differs after Holm (smallest adjusted p 0.71). As on Sonnet, mutation
score on the changed lines barely separates the arms that VACUOUS separates.

## The revert probe with new files, and its repeatability (`regrade-new-files*.json`)

Seven resolved patches create a source file (ordinary 2, instructed 3, assisted 2); none
changed verdict. Four runs did change, all uvicorn: graded again on a fresh base tree, the
verdict agreed on 328 of 332 runs (98.8%, Cohen's kappa 0.95), 300 of 300 outside uvicorn.
Re-graded, ordinary - instructed has Holm p 0.035 and no other pair is below 0.12: the
same reading.

## Test transfer (`transfer.json`, the four-arm transfer design unchanged)

| | ordinary | instructed | superpowers | assisted |
|---|---|---|---|---|
| resolved runs changing a test | 63 | 87 | 67 | 75 |
| all pinning tests transfer | 53 | 76 | 61 | 64 |
| no pinning test | 5 | 6 | 5 | 8 |
| pinning tests transferring | 114 / 115 | 212 / 218 | 151 / 158 | 151 / 151 |

Primary (instructed - assisted, share of runs whose pinning tests all transfer): one task
differs, p = 1.0. As on Sonnet, the tests that pin the change pass on the maintainers' fix.

## Result (pre-registered analysis, `analysis.json`)

| | ordinary | instructed | superpowers | assisted |
|---|---|---|---|---|
| graded of 120 | 112 | 116 | 112 | 113 |
| closed-book breach (excluded) | 8 | 3 | 8 | 5 |
| timeout (excluded) | 0 | 1 | 0 | 2 |
| resolved | 82 | 87 | 80 | 83 |
| **VACUOUS among resolved** | 18 (22%) | **0 (0%)** | 13 (16%) | 7 (8%) |
| resolved patches changing a test file | 63 | 87 | 67 | 75 |
| mean model seconds | 73.1 | 77.0 | 62.2 | 132.2 |

| pair (first - second) | tasks differing | tied / dropped | p | Holm p |
|---|---|---|---|---|
| ordinary - instructed | 9 | 21 / 10 | 0.0079 | **0.040** |
| ordinary - superpowers | 7 | 21 / 12 | 0.197 | 0.20 |
| instructed - assisted | 4 | 27 / 9 | 0.100 | 0.20 |
| superpowers - assisted | 7 | 22 / 11 | 0.049 | 0.15 |
| ordinary - assisted | 6 | 23 / 11 | 0.034 | 0.13 |

Resolve did not differ in any pair (sign tests, p 0.51 to 1.0). $7.47 for all 480 runs
($6.42 of it on the graded ones).

By the reading fixed in advance: the instruction is significant against nothing, as on
Sonnet, and nothing else is. **The baseline is the difference between the models.** With
nothing added, Haiku left 22% of its resolved patches VACUOUS against Sonnet's 79%,
because it wrote a test unasked in 63 of 82 resolved runs (Sonnet: 18 of 91). The
instruction still took VACUOUS to 0, on 87 of 87; with so little left to remove, the
skill system and ElevenPowers could not be told apart from nothing.

## Added afterwards (`effects.json`, by the validity plan's designs)

- **Intervals** (task-clustered bootstrap): ordinary - instructed +0.22 [+0.09, +0.36];
  ordinary - superpowers +0.06 [-0.02, +0.13]; instructed - assisted -0.08 [-0.18, -0.01];
  superpowers - assisted +0.08 [+0.00, +0.17]; ordinary - assisted +0.14 [+0.02, +0.27].
- **Breaches counted as graded:** the 24 breach runs (an agent ran `pip install`) were
  graded like the rest; counted in, ordinary - instructed has Holm p 0.026 and no other
  pair is below 0.08. Excluding them does not make the result.
- **Fix size:** ordinary 0.24 and 0.19 VACUOUS on smaller and larger fixes, instructed 0
  on both; ordinary - instructed +0.24 [+0.07, +0.44] and +0.19 [0.00, +0.40].
- **Matching upstream:** ordinary 15, instructed 7, superpowers 17, assisted 14 resolved
  patches reproduce the upstream change; 1, 0, 0 and 2 of them VACUOUS.

## Before sealing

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
