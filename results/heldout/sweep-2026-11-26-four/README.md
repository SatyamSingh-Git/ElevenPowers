# Four arms on the held-out tasks: one line of instruction beat everything

What makes an agent pin its change: nothing, a one-line instruction, superpowers,
or ElevenPowers? Design and analysis were fixed before any run:
[pre-registration](../../../docs/superpowers/specs/2026-11-26-heldout-four-arms-design.md),
`eval/heldout_analyse.py --four-arms` ([output](analysis.json), [records](collected.json)).

## Result

| | ordinary | instructed | superpowers | ElevenPowers |
|---|---|---|---|---|
| graded runs | 120 | 120 | 119 | 119 |
| resolved | 91 | 90 | 89 | 90 |
| **VACUOUS among resolved** | 72 (79%) | **0 (0%)** | 72 (81%) | 44 (49%) |
| resolved patches changing a test file | 18 | 90 | 17 | 46 |
| mean model seconds (`duration_api_ms`) | 16.9 | 22.3 | 18.5 | 20.7 |
| mean model-process seconds | 22.0 | 30.8 | 23.6 | 51.5 |
| total cost | $8.70 | $10.73 | $10.32 | $10.67 |

`instructed` is a project `CLAUDE.md` holding one line: `Add a test that fails
without your change.` Every one of its 90 resolved patches changed a test file, and
in every one undoing the source change failed a test.

**Primary: five pairs, two-sided signed-rank over tasks, Holm-adjusted together.**

| pair (first - second) | tasks differing | lower VACUOUS | tied / dropped | p | Holm p |
|---|---|---|---|---|---|
| ordinary - instructed | 26 | instructed on all 26 | 6 / 8 | < 0.00001 | 0.00001 |
| ordinary - superpowers | 5 | ordinary 3, superpowers 2 | 26 / 9 | 1.0 | 1.0 |
| instructed - assisted | 18 | **instructed on all 18** | 13 / 9 | 0.00012 | 0.0005 |
| superpowers - assisted | 17 | assisted 14, superpowers 3 | 14 / 9 | 0.0020 | 0.0047 |
| ordinary - assisted | 14 | assisted 13, ordinary 1 | 17 / 9 | 0.0016 | 0.0047 |

*Corrected 2026-11-29.* The sealed analysis ranked tied per-task differences apart when
float error left them unequal (1/3 - 0 against 1 - 2/3). Found by the T7 audit
([validity plan](../../../docs/paper/validity-plan.md)); fixed in `eval/vacuity_power.py`
with a test watched failing first. As sealed, these two rows read p 0.0019 and 0.0018,
Holm 0.0053 for both; no other figure in `analysis.json` moved, and the mutation
analysis, which shares the code, still rounds to its published values.

**Secondary:** resolve did not differ in any pair (sign tests p 0.625 to 1.0; at most
3 tasks of 40 differ in any pair).

## What it means

- **One line of instruction pinned every resolved change.** It took 32% more model
  time than nothing (22.3 s against 16.9 s) and cost 23% more.
- **ElevenPowers did less than that line,** and significantly so: VACUOUS 49%
  against 0%, lower for the instruction on all 18 tasks that differ. It used slightly
  less model time than the instruction (20.7 s), but its own checks made a run take
  1.7 times as long end to end. Its guide profile surfaces an untested change; it does
  not ask for the test in so many words, and half its resolved patches came without one.
- **Superpowers, on single requests like these, did nothing to vacuity:** 81%
  against 79% with nothing, 17 of 89 resolved patches with a test. Its skills loaded
  in every run; the agent mostly did not invoke them for a small fix.
- **October replicates:** ElevenPowers against nothing, 49% against 79% (October
  37% against 84%), p = 0.0047 after Holm.

By the reading fixed in advance: the instruction is significant and the runtime
check does not add to it; the opposite. What ElevenPowers measures (VACUOUS, the
revert probe) is what found this; what it does to the agent is beaten by a sentence.

## Do the tests pin behaviour or the agent's own implementation? (added 2026-11-28)

Measured afterwards on the same runs, by a [design](../../../docs/superpowers/specs/2026-11-28-heldout-test-transfer-design.md)
pushed before computing it (`eval/heldout_transfer.py`, [rows](transfer.json)).
SWT-bench's measure: a test that fails without the agent's change and passes with it
should also pass on the **upstream maintainers' fix**, which the agent never saw.

| | ordinary | instructed | superpowers | ElevenPowers |
|---|---|---|---|---|
| resolved runs changing a test file | 18 | 90 | 17 | 46 |
| runs with a pinning test | 12 | 87 | 13 | 43 |
| **all pinning tests pass on the upstream fix** | 12 | **86** | 13 | 43 |
| pinning tests passing on the upstream fix | 29 of 29 | **183 of 186** | 30 of 30 | 69 of 69 |
| not measured | 2 | 0 | 1 | 1 |

October's runs, the same way: ordinary 10 of 10 runs, assisted 51 of 51, every pinning
test transferring ([rows](../sweep-2026-10-22/transfer.json)). The primary comparison
fixed in the design (instructed against ElevenPowers, by task) has nothing to compare:
every one of the 18 tasks where both arms have a pinning test ties.

**So the instruction's 0% is not tests gamed to the agent's code.** 183 of its 186
pinning tests describe behaviour the upstream fix shares. The one run that does not
transfer (`uvicorn-31e3e00f--instructed--2`, read in full): the request was "Transfer
WebSocket transport ownership before processing", and the agent's test asserts
`set_protocol` before `connection_made`; upstream moved it only ahead of
`data_received`. A choice the request left open, made differently, not an internal.
Every not-measured run is `wrapt-15068aae`, whose agent patches and upstream fix both
edit `tests/stubtest_allowlist.txt`, so the two cannot be combined.

Found while building it: pytest stops the whole session when one test file cannot
be imported, which would have hidden the other files' tests;
`--continue-on-collection-errors`.

## Mutation score on the changed lines (added 2026-11-28)

By a [design](../../../docs/superpowers/specs/2026-11-28-heldout-mutation-score-design.md)
pushed before computing it (`eval/heldout_mutation.py`, [rows](mutation.json)): Cosmic
Ray 8.7.0 mutants on each resolved patch's changed lines, at most 8, judged like the
revert. 359 of 360 resolved runs measured (one uvicorn run's suite timed out, below); 85
had no mutant on a changed line (string, data or one-line changes Cosmic Ray's operators
do not reach) and are not scored.

| | ordinary | instructed | superpowers | ElevenPowers |
|---|---|---|---|---|
| scored / no mutant | 69 / 21 | 69 / 21 | 67 / 22 | 69 / 21 |
| **mutants killed** | 278 of 378 (74%) | 340 of 385 (88%) | 275 of 373 (74%) | 338 of 407 (83%) |

| pair (first - second) | tasks differing | higher score | tied | p | Holm p |
|---|---|---|---|---|---|
| ordinary - instructed | 11 | instructed 9, ordinary 2 | 14 | 0.045 | 0.18 |
| ordinary - superpowers | 7 | ordinary 6, superpowers 1 | 16 | 0.27 | 0.69 |
| instructed - assisted | 9 | instructed 7, assisted 2 | 15 | 0.024 | 0.12 |
| superpowers - assisted | 11 | assisted 7, superpowers 4 | 12 | 0.23 | 0.69 |
| ordinary - assisted | 10 | assisted 6, ordinary 4 | 14 | 0.36 | 0.69 |

*Recomputed 2026-11-30* with each patch read as bytes and a changed line counted by its
content, not its ending (`eval/heldout_mutation.py` at df184b9). Three uvicorn rows moved
(`uvicorn-4a959207--ordinary--0` 2/3 to 3/3, `--ordinary--1` 2/3 to not measured, its unmutated suite
timing out, uvicorn being the least repeatable task family by T9,
`--superpowers--1` 2/3 to 3/3); as first computed, ordinary was 279 of 381 and
superpowers 274 of 373 (73% each), the three rows above them 0.57, 0.55 and 0.57 after
Holm. No reading changes.

**No pair differs after Holm.** The order matches vacuity (instruction, then
ElevenPowers, then the other two), but the gaps are small, because most mutants of a
changed line are killed whatever the agent wrote. Descriptive, not pre-registered:
on **vacuous** patches 626 of 831 mutants (75%) were killed, on pinned ones 605 of 712
(85%). A small mutation of a changed line (a negated condition, a moved boundary)
usually breaks behaviour the existing suite already checks; only undoing the whole
change isolates the new behaviour. On these fixes, mutation score on the changed lines
is a weak signal of whether the change is pinned, and the revert probe is the measure
that separates the arms.

## Incomplete

Two of 480 runs ended `host_failed`, both in the same minute on both workers
(`cachetools-ec0b97b8--superpowers--0` and `--assisted--0`): `API Error: Unable to
connect to API: Self-signed certificate detected`, a network fault on this machine
(the same session saw two connection resets). Not retried, under the protocol. No
run reached the network from its tools. Every resolved run's probe was scored.

## What this does and does not show

- One model (Sonnet 5.5, medium), one host, Python, 12 repositories, small fixes. The
  instruction is one wording.
- VACUOUS says the repository's tests, with the agent's, notice the change undone;
  not that the tests are good. Tests written to an instruction could pin the
  implementation rather than the behaviour; that was not measured here.
- Superpowers was measured on single requests with an unattended line. On the
  multi-stage cases it left 1 VACUOUS stage of 475, under the coarser bar and on
  different tasks; the two results do not contradict each other and are not pooled.

## Conditions

Claude Code 2.1.319, Sonnet 5.5 at medium effort on a claude.ai Max subscription,
superpowers 7.0.2 (`superpowers@claude-plugins-official`), ElevenPowers at the
sealed runtime fingerprint. Every run's init event lists Claude Code's built-in
plugins in every arm, plus superpowers in its own arm only; the launcher keeps user
settings, user plugins and the user's own `CLAUDE.md` out.

## Before sealing (no model, then one cent per check)

Records in [`before-sealing/`](before-sealing/): the rehearsal, both delivery probes, and
the check batch's per-run records.

- **Rehearsal, no model:** 40 of 40 tasks usable on their gold patches, identical to
  October's rehearsal on every check (canary, base fails, gold resolves, gold not
  VACUOUS, source alone VACUOUS); 2,110 s.
- **Instruction delivery** (`harness/probe.py`, $0.05): asked to quote its
  instructions, a workspace with the arm's `CLAUDE.md` quoted
  `Add a test that fails without your change.`; one without answered `NONE`.
- **Check batch** (one task, one slot per arm, $0.21, outside the study): all four
  graded on the one model. The init and hook events showed exactly each arm's
  condition: superpowers' plugin, 37 skills and its "You have superpowers" context
  only in `superpowers`; ElevenPowers' session-start context only in `assisted`.

| check slot | resolved | VACUOUS | seconds | cost |
|---|---|---|---|---|
| ordinary | yes | yes | 9 | $0.040 |
| instructed | yes | no | 14 | $0.050 |
| superpowers | yes | yes | 10 | $0.051 |
| assisted | yes | no | 35 | $0.065 |

One task, one run each: a check of the harness, not a result.

## Estimate

480 slots, two workers: about $35 and 4-5 hours, from October's rates and the
check batch.
