# Resolved Is Not Pinned: One Sentence Gets Coding Agents to Write Tests That Pin Their Changes

*Draft, 2026-11-28. Every figure below comes from a sealed, pre-registered record in this
repository; each section links the record it reports.*

## Abstract

Coding agents are judged by whether their patches pass hidden tests. A patch can pass
and still leave the repository unable to notice if the change were undone: no test
pins it. On 40 recent fixes from 12 popular Python projects, plain Claude Code (Sonnet
5.5) resolved 91 of 120 runs, and 79% of the resolved patches were **vacuous**: undoing
the source change left every test green. We compared four setups on the same tasks,
fresh and interleaved, in 480 sealed runs with the analysis fixed in advance: nothing;
one line of project instruction ("Add a test that fails without your change."); a
skill system (superpowers 7.0.2); and a runtime verification layer (ElevenPowers).
Resolve rates did not differ. Vacuity did: 79%, **0%**, 81% and 49%. The instruction
beat the runtime check on every task where they differed (Holm-adjusted p = 0.0005),
and the skill system did nothing on these single requests. The instruction's tests are
not tuned to the agent's own code: 183 of its 186 pinning tests also pass on the
upstream maintainers' fix, which the agent never saw. Mutation score on the changed
lines, by contrast, barely separates the setups (73% to 88%, no pair significant): it
killed 75% of mutants even on vacuous patches, because small mutations break behaviour
the existing suite already checks. Undoing the whole change is the measure that sees
whether the change itself is pinned. On a second model (Haiku 5.5, 480 more sealed runs)
the instruction again took vacuity to 0% (Holm p = 0.035), but the baseline was 22%, not
79%: how much there is to fix depends on the model, and the instruction fixed all of it
on both. On Haiku the difference is small enough that it is no longer significant once
the four least repeatable tasks are left out. On a third model, from another family and
host (Gemini 4 Hydrogen in Antigravity CLI, 240 sealed runs, nothing against the
instruction), the agent changed a test in every resolved run unasked: 1% of resolved patches
were vacuous without the instruction, 0% with it, and there was no difference to find.

## 1. Introduction

Benchmarks for coding agents ask one question of a patch: do the hidden tests pass?
A second question matters to whoever maintains the code afterwards: **would the
repository notice if this change were undone?** If not, the fix is unprotected, and
the next edit can remove it silently.

We call a resolved patch **VACUOUS** when reverting its source change leaves the
repository's tests, including any the agent wrote, all passing. We measure it with a
revert probe (Section 3.3) and ask three questions:

- **RQ1.** How often are resolved agent patches vacuous, and what changes it?
- **RQ2.** When agents do write pinning tests, do they test the requested behaviour, or
  their own implementation?
- **RQ3.** How much of each changed line do the tests pin, by mutation score?

Contributions: a pre-registered four-arm comparison on independently sourced tasks;
the finding that on Sonnet 5.5 a one-line instruction removes vacuity entirely while a
skill system and a runtime check do not; three further sealed batches (a second model, two
other wordings, and a second model family and host) showing that the instruction's effect
holds wherever there is vacuity to remove, and that how much there is differs widely by
model; a test-transfer check showing the instruction's tests
describe behaviour; and every protocol, record and analysis script, sealed before the
runs.

## 2. Related work

- **Weak benchmark tests.** UTBoost [1] found SWE-bench patches wrongly accepted by
  insufficient tests; SWE-ABS [2] strengthens SWE-bench tests by coverage-driven
  augmentation and synthesised plausible-but-incorrect patches. These concern the
  *benchmark's* tests; we study the tests the *agent* leaves in the repository.
- **Agent-written tests.** Chen et al. [3] prompt agents to write or not write tests and
  find resolved totals barely change. We agree on success, and show what it misses:
  whether the change is pinned.
- **Tests in agent pull requests.** Haque et al. [4] measure how often agentic pull
  requests include tests; Milanese et al. [5] compare testing in human-agent and
  human-only pull requests. Both measure presence or smells, not whether a test pins
  the change.
- **Evaluating generated tests.** SWT-bench [6] scores a generated test by whether it
  fails before the repository's fix and passes after. We borrow it for RQ2, against
  the upstream fix the agent never saw.

## 3. Method

### 3.1 Tasks

40 tasks from 12 permissive, pure-Python repositories in the top-PyPI ranking,
commits after 2026-06-01, taken by a frozen rule (seeded hash order, at most 4 per
repository). The prompt is the upstream commit message. Each task runs on its own
closed-book interpreter: the fixed release is not importable, network tools are
denied, and every tool call reaching outside the workspace is recorded. All 40 were
rehearsed on their gold patches with no model: the base fails, the gold source
resolves, the gold patch with its tests is not vacuous, and its source alone is.

### 3.2 Setups

| setup | added to the workspace before the seed commit |
|---|---|
| nothing | — |
| instruction | `CLAUDE.md`: `Add a test that fails without your change.` |
| skill system | superpowers 7.0.2 enabled in project settings |
| runtime check | ElevenPowers installed, the task's test command declared |

Identical in all four: Claude Code 2.1.319, Sonnet 5.5 at medium effort, the same
prompt with a line saying no one will answer questions, the same tools (Bash, Read,
Edit, Write, Glob, Grep, Skill), a 900 s cap, user settings and user memory excluded.
A run counts only if its own init and hook events show exactly its setup's plugins.
The instruction's delivery was checked both ways: asked to quote its instructions, an
agent with the file quoted it and one without answered `NONE`.

### 3.3 Measures

- **Resolved:** the upstream fix's hidden tests pass on the agent's patch.
- **VACUOUS** (resolved runs): apply the patch; deselect tests already failing; restore
  every changed non-test source file to the base; run the suite. Vacuous if it stays
  green. A no-op edit must keep the suite green or the run is not scored.
- **Test transfer** (RQ2): a *pinning test* passes with the agent's whole patch and not
  with its test files alone; it *transfers* if it also passes with the upstream source
  fix plus the agent's test files (after SWT-bench [6]).
- **Mutation score** (RQ3): Cosmic Ray 8.7.0 mutants on the changed lines only, at most
  8 per run, judged like the revert.

### 3.4 Protocol and analysis

480 slots (40 tasks × 4 setups × 3 replicates), sealed with the corpus, harness and
runtime fingerprints before the first run, never retried. Arm order rotates with task
and replicate. Primary analysis: five pairs, two-sided Wilcoxon signed-rank over tasks
of the per-task vacuous fraction among resolved runs (zero differences dropped, normal
approximation with tie and continuity corrections, which is conservative at these task
counts), Holm-adjusted together. The
design, the analysis code and the sealed protocol were pushed before the first run.

### 3.5 Later batches

Three more batches use the same 40 tasks, 3 replicates, grading and never-retry rule, each
with its own design pushed and protocol sealed before its runs: the four setups on Haiku
5.5 (480 slots, Section 4.4); three wordings of the instruction on Sonnet 5.5 (360 slots,
Section 6); and nothing against the instruction on Gemini 4 Hydrogen in Antigravity CLI (240
slots, Section 4.5). The Gemini design allows one kind of relaunch, fixed in advance: a run
the host refused before the model answered at all. Three quota refusals were relaunched
under it, their first attempts kept; the harness had labelled them failures, and they were
relabelled by hand to match the design. Batches are compared descriptively, never pooled.

## 4. Results

### 4.1 RQ1: vacuity by setup

478 of 480 runs were graded (two failed on a transient TLS error on the host, one
in each of two setups).

| | nothing | instruction | skill system | runtime check |
|---|---|---|---|---|
| resolved | 91 / 120 | 90 / 120 | 89 / 119 | 90 / 119 |
| **vacuous among resolved** | 72 (79%) | **0 (0%)** | 72 (81%) | 44 (49%) |
| resolved patches changing a test file | 18 | 90 | 17 | 46 |
| mean model seconds | 16.9 | 22.3 | 18.5 | 20.7 |
| mean seconds end to end | 22.0 | 30.8 | 23.6 | 51.5 |

| pair | tasks differing | direction | Holm p |
|---|---|---|---|
| nothing vs instruction | 26 | instruction lower on all 26 | 0.00001 |
| nothing vs skill system | 5 | 3 vs 2 | 1.0 |
| instruction vs runtime check | 18 | instruction lower on all 18 | 0.0005 |
| skill system vs runtime check | 17 | runtime check lower on 14 | 0.0047 |
| nothing vs runtime check | 14 | runtime check lower on 13 | 0.0047 |

Resolve rates differed in no pair (sign tests, p ≥ 0.625). An earlier, separately
sealed sweep of the same tasks (October 2026, 240 runs, without the unattended line or
Skill tool) found 84% against 37% for nothing against the runtime check; the effect
replicates. The mechanism is the test file: of 107 vacuous patches in that sweep,
106 contained none.

### 4.2 RQ2: do the tests pin behaviour?

| | nothing | instruction | skill system | runtime check |
|---|---|---|---|---|
| runs with a pinning test | 12 | 87 | 13 | 43 |
| all pinning tests transfer | 12 | 86 | 13 | 43 |
| pinning tests transferring | 29 / 29 | 183 / 186 | 30 / 30 | 69 / 69 |

The one instruction run that does not transfer asserts an ordering the request left
open ("transfer transport ownership before processing") that upstream chose
differently. Five runs of one task could not be measured: the agents' patches and the
upstream fix both edit the same non-test data file.

### 4.3 RQ3: mutation score on the changed lines

Cosmic Ray 8.7.0, at most 8 mutants on each resolved patch's changed lines; 85 of 360
runs had none (string, data or one-line changes) and are not scored, nor is one uvicorn
run whose unmutated suite timed out.

| | nothing | instruction | skill system | runtime check |
|---|---|---|---|---|
| mutants killed | 74% (278/378) | 88% (340/385) | 74% (275/373) | 83% (338/407) |

The order matches vacuity, but **no pair differs after Holm** (smallest adjusted
p = 0.12). Most mutants of a changed line are killed whatever the agent wrote: on
vacuous patches 75% of mutants died, on pinned ones 85% (descriptive). A negated
condition on a changed line usually breaks behaviour the existing suite already
checks; only undoing the whole change isolates the new behaviour. **On small fixes,
mutation score on the changed lines barely separates pinned from unpinned changes;
the revert does.**

### 4.4 A second model: Haiku 5.5

The whole design again, sealed separately, only the model changed
([record](../../results/heldout/sweep-2026-11-29-haiku/README.md)). 453 of 480 runs were
graded; 24 were excluded because the agent ran `pip install`, which the closed-book rule
counts as reaching the network, and 3 timed out.

| | nothing | instruction | skill system | runtime check |
|---|---|---|---|---|
| resolved | 82 / 112 | 87 / 116 | 80 / 112 | 83 / 113 |
| **vacuous among resolved** | 18 (22%) | **0 (0%)** | 13 (16%) | 7 (8%) |
| resolved patches changing a test file | 63 | 87 | 67 | 75 |

Nothing against the instruction is the only significant pair (9 tasks differ, the
instruction lower on all 9; Holm p = 0.035; bootstrap +0.22 [0.09, 0.37]); resolve rates
again differ in no pair. Counting the breach runs as graded leaves the same reading
(Holm p = 0.026). The result is fragile in one respect: two of the nine differing tasks
are uvicorn's, whose verdicts are the least repeatable (Section 6), and without the four
uvicorn tasks the pair has Holm p = 0.10 (exact permutation test 0.078). The direction
does not change, since the instruction left no patch VACUOUS on any task; the power to
show it does. Haiku wrote a test unasked in 77% of its resolved runs, Sonnet in 20%, so
the gap the instruction closes is a property of the model; on both, it closed it.

### 4.5 A second family and host: Gemini 4 Hydrogen in Antigravity CLI

Nothing against the instruction only, the sentence in `GEMINI.md`, the file this host
reads; the same 40 tasks and 3 replicates, sealed separately
([record](../../results/heldout/sweep-2026-11-29-gemini/README.md)). 237 of 240 runs were
graded: 2 were excluded for `pip install`, and 1 was cut off by the plan's request quota
after the model had answered.

| | nothing | instruction |
|---|---|---|
| resolved | 99 / 119 | 99 / 118 |
| **vacuous among resolved** | 1 of 98 (1%) | **0 of 98 (0%)** |
| resolved patches changing a test file | 99 | 99 |

One task differs (p = 1.0; bootstrap +0.01 [0.00, 0.03]); the same number resolved in
each. With nothing added, Gemini in Antigravity changed a test file in every resolved run,
and 97 of the 99 pinned the change (1 vacuous, 1 without a verdict), so the instruction had
nothing to remove. Model and host cannot be
separated here: Antigravity's own agent instructions may be what asks for the test. Across
the three, the baseline ran from 79% (Sonnet) through 22% (Haiku) to 1% (Gemini), and with
the instruction no model left a resolved patch vacuous. The host updated itself during the
sweep (1.5.20, then 1.5.21 and 1.5.29), the arms balanced across versions (record).

## 5. Discussion

- **The cheapest intervention wins.** One sentence in `CLAUDE.md` took vacuity from 79%
  to 0%, at 32% more model time (22.3 s against 16.9 s) and no change in resolve rate,
  and its tests describe behaviour the maintainers' fix shares.
- **How much there is to fix depends on the model.** With nothing added, 79% of Sonnet's
  resolved patches were vacuous, 22% of Haiku's, and 1% of Gemini's in its own host. The
  instruction is worth its cost where the baseline is high, and one cheap measurement of
  the baseline says whether it is.
- **A skill system that is loaded is not a skill system that is used.** Superpowers'
  skills loaded in every run; on small single requests the agent mostly did not invoke
  them, and vacuity matched having nothing.
- **A runtime check surfaces less than it measures.** ElevenPowers' guide profile reports
  an untested change but does not ask for the test in so many words; half its resolved
  patches came without one. It used no more model time than the instruction (20.7 s
  against 22.3 s), but its own checks made each run take 1.7 times as long end to end
  (51.5 s against 30.8 s). Its value here was the measurement: the revert probe is what
  found all of the above.

## 6. Threats to validity

Each threat and what was done about it is listed in [validity-plan.md](validity-plan.md),
fixed before the checks below were computed. These checks were added after the
pre-registration and are reported as such.

- **Effect sizes.** Task-clustered bootstrap (10,000 resamples), vacuous share among
  resolved runs: nothing minus instruction **+0.79 [0.65, 0.91]**; instruction minus
  runtime check **−0.49 [−0.65, −0.33]**; nothing minus skill system −0.02 [−0.10, 0.07];
  nothing minus runtime check +0.30 [0.15, 0.47].
- **Fix size.** Split at the median upstream change (10.5 lines), the effect holds in
  both halves: nothing minus instruction +0.85 [0.69, 0.98] on smaller fixes, +0.70
  [0.44, 0.92] on larger; instruction minus runtime check −0.50 and −0.47, both intervals
  excluding zero.
- **Contamination.** The upstream fixes are dated 2026-06-09 to 2026-10-19. 69 of 360
  resolved patches reproduce the upstream change to every non-test file exactly
  (ignoring whitespace; changelog lines included), all on the smaller fixes, where the
  change has one obvious form. Among them the instruction's are 0 of 7 vacuous and
  nothing's 16 of 20. Counting Python files only, 87 match, 9 of them on larger fixes,
  and the instruction's are 0 of 9 against nothing's 20 of 24. Memorisation, which every
  setup would share, does not produce the difference.
- Three models from two families (Sonnet 5.5 and Haiku 5.5 in Claude Code; Gemini 4
  Hydrogen in Antigravity CLI, two setups only, where model and host cannot be
  separated), one host for the four-arm design, Python, 12 repositories, small fixes
  (the upstream fixes change a median 10.5 source lines, 1 to 143).
- **Wording.** In a separate sealed batch (Sonnet 5.5, 355 of 360 graded), "Write tests
  for your changes." and "Use test-driven development: write a failing test before you
  change the code." each did what the original sentence did: 0 of 85 and 1 of 82 resolved
  patches VACUOUS against 0 of 77 (Holm p = 1.0 for both pairs), resolve unchanged. Any
  sentence asking for a test closed the gap; the precise wording did not matter.
- **Repeatability.** Every resolved run was graded a second time on a fresh base tree:
  the verdict agreed in 97% of four-arm runs (Cohen's kappa 0.95) and 94% of October's
  (0.89), and in all but one outside uvicorn, whose timing-sensitive suites put its 4
  tasks near chance. Without them every primary keeps its reading (largest Holm p among
  the significant pairs 0.004).
- VACUOUS and transfer say the tests notice the change and agree with upstream; they do
  not grade test quality beyond that. Equivalent mutants make mutation scores lower bounds.
- The four setups were run by the project that builds one of them. The protocol, the
  analysis and the sealed records were committed before each run, and every run's
  record is kept.
- The fix is in a new source file in one task (7 runs); the revert probe restores only
  changed existing files.

## 7. Availability

Designs are in `docs/superpowers/specs/`, each pushed before its runs; collected records and
analyses are in `results/heldout/`:

| study | design | records |
|---|---|---|
| four setups, Sonnet 5.5 | `2026-11-26-heldout-four-arms-design.md` | `sweep-2026-11-26-four/` |
| four setups, Haiku 5.5 | `2026-11-29-heldout-four-arms-haiku-design.md` | `sweep-2026-11-29-haiku/` |
| three wordings, Sonnet 5.5 | `2026-11-29-heldout-wording-design.md` | `sweep-2026-11-29-wording/` |
| two setups, Gemini 4 Hydrogen | `2026-11-29-heldout-gemini-design.md` | `sweep-2026-11-29-gemini/` |

Code: `eval/heldout_run.py` (runs and grading), `eval/heldout_analyse.py`,
`eval/heldout_effects.py`, `eval/heldout_regrade.py`, `eval/heldout_transfer.py`,
`eval/heldout_mutation.py`. Per-run transcripts and patches are kept locally, not in the
repository.

## References

1. Yu, Zhu, He, Kang. UTBoost: Rigorous Evaluation of Coding Agents on SWE-Bench. ACL 2025.
   arXiv:2506.09289.
2. Yu et al. SWE-ABS: Adversarial Benchmark Strengthening Exposes Inflated Success Rates on
   Test-based Benchmark. arXiv:2603.00520.
3. Chen, Sun, Shi, Peng, Gu, Lo, Jiang. Rethinking the Value of Agent-Generated Tests for
   LLM-Based Software Engineering Agents. arXiv:2602.07900.
4. Haque, Ingale, Csallner. Do Autonomous Agents Contribute Test Code? A Study of Tests in
   Agentic Pull Requests. arXiv:2601.03556.
5. Milanese et al. Human-Agent versus Human Pull Requests: A Testing-Focused
   Characterization and Comparison. arXiv:2601.21194.
6. Mündler, Müller, He, Vechev. SWT-Bench: Testing and Validating Real-World Bug-Fixes with
   Code Agents. arXiv:2406.12952.

*Titles, authors and venues checked against the arXiv abstract pages on 2026-11-29; the
SWT-bench fail-to-pass rule against its §3.1. Venues are given only where arXiv names
one; [4] and [6] may have been published since and should be checked at submission.*
