# The instruction on Gemini 4 Hydrogen — sweep of 2026-11-29

The held-out instruction study on a second model family and host:
[design](../../../docs/superpowers/specs/2026-11-29-heldout-gemini-design.md),
[host qualification](../../../docs/validation/2026-11-29-antigravity-qualification.md).
Two arms, `ordinary` and `instructed` (`GEMINI.md`), 40 tasks × 3 replicates = 240 slots,
Antigravity CLI 1.5.20, `gemini-4-hydrogen-medium`. Driver: `harness/sweep.py`.

**Status: done, 240 of 240 launched, 237 graded (2026-12-11).**

## Result (pre-registered analysis, `analysis.json`)

| | ordinary | instructed |
|---|---|---|
| graded of 120 | 119 | 118 |
| closed-book breach (excluded) | 1 | 1 |
| host_failed (final) | 0 | 1 |
| resolved | 99 | 99 |
| resolved without a verdict (survive control failed; suite timed out) | 1 | 1 |
| **VACUOUS among scored** | 1 / 98 (1%) | **0 / 98** |
| resolved patches changing a test file | 99 | 99 |
| mean model requests per graded run | 20.1 | 20.9 |
| mean run seconds, as Antigravity reports them (`duration_seconds`) | 139.5 | 143.0 |
| mean process seconds | 145.7 | 149.3 |

The design asks for model seconds; Antigravity reports no model-only time, so its own run
time, which includes the agent's commands, is given beside the process time.

Primary (ordinary - instructed, two-sided Wilcoxon signed-rank over tasks of the VACUOUS
share among resolved runs): **one task differs** (`pyjwt-5fde08a6`, ordinary 1 of 3), 33
tied, 6 with no resolved run in an arm; **p = 1.0**. Resolve: 2 tasks better each way, 36
tied, sign test p = 1.0. Task-clustered bootstrap (`effects.json`): +0.010, 95% interval
[0.00, +0.03]. 4,921 model requests in all, on the subscription; no dollar cost.

By the reading fixed in advance, the instruction made no difference here, and the reason
is the baseline: **with nothing added, Gemini in Antigravity changed a test file in every
one of its 99 resolved runs**; 97 of them pinned the change, 1 was VACUOUS and 1 got no
verdict. Sonnet left 79% of
its resolved patches VACUOUS and Haiku 22%; the instruction took both to 0. Here there was
nothing left for it to remove. Model and host are not separable in this design:
Antigravity's own agent instructions may be what asks for the test.

## Deviations

Two, neither touching how a run is graded:

- **Three refused runs relabelled by hand.** The sealed harness recorded three runs that
  never reached the model as `host_failed`; by the design's definition they are
  `host_refused`, and they were kept and relaunched as such
  ([below](#quota-refusals-the-harness-recorded-as-host_failed-2026-11-30)). The kept
  attempts still carry the harness's label.
- **The host updated itself during the sweep**, as follows.

The design names Antigravity CLI 1.5.20; the CLI updates itself and was not pinned. Runs
up to 2026-11-30 used 1.5.20, those of 2026-12-01 and 12-02 1.5.21, and the last 11
(2026-12-11) 1.5.29: graded runs 60 / 53 / 6 in `ordinary` and 61 / 52 / 5 in
`instructed`. Slots run replicate by replicate, so every task has runs on two versions (34
tasks) or three (6),
and the two arms of a replicate ran on the same one in 118 of 120 pairs (the exceptions:
`wheel-986a440c` replicate 1, its `ordinary` slot relaunched after a refusal, and
`more-itertools-0e6acdf9` replicate 2, split by the pause between invocations 4 and 5). The
one VACUOUS run used 1.5.21. Before the last 11, the deny-rule probe was repeated on 1.5.29, both ways
(`deny-probe-1.5.29/`): `python --version` and a write in the workspace ran; `whoami` and a
write to a denied folder were refused ("Permission denied ... Matches"), the folder stayed
empty, and the sealed harness still read the run (completed, the pinned model, 5 requests).

## Before sealing

- Delivery, both ways (2026-11-29): with `GEMINI.md` and `AGENTS.md` present the agent
  quoted both and not `CLAUDE.md`; with none it answered `NONE`.
- Cross-conversation memory: one conversation was given a made-up codeword; a second, in
  another folder, asked for any codeword it knew, answered `NONE`. Antigravity's per-
  conversation stores (`brain`, `implicit`) gain one entry per run and change none.
- Deny rules under the permission bypass, both ways: a denied command and a write to a
  denied folder were each refused, and the folder stayed empty.
- Check batch (one task, both arms, outside the study, run through this harness): both
  graded on `gemini-4-hydrogen-medium` alone, resolved, not VACUOUS, no breach, no deny
  rule hit; 10 and 15 model requests, 71 s and 87 s.
- The corpus is byte-identical to the Sonnet and Haiku sweeps' (`corpus_sha256` equal).

## Running it

The batch was sealed from a separate checkout of this repository (`E:\ep-wt`), and runs
from it, because the main checkout was serving the Haiku sweep. The seal covers the
harness files' bytes, so that checkout's harness files stay unchanged until the sweep ends.
The plan's quota is the limit: each invocation of the driver is given a request budget
and stops before the quota would cut a run off. The quota is not daily, as first
estimated, but per window: about 1,250 counted requests, the window resetting 5 hours
after its first request (measured 2026-11-30, below). The budget is 1,100 per window
from then on.

| invocation | launched | budget | runs ended | requests | ended by |
|---|---|---|---|---|---|
| 1 | 2026-11-29 | 1,200 | 60 graded | 1,222 | the budget |
| 2 | 2026-11-30 13:40 | 1,400 | 61 graded, 1 breach, 4 refused (below) | 1,250 | a quota refusal, 15:17 |
| 3 | 2026-12-01 22:41 | 1,100 | 3 graded | 49 | stopped by hand, 22:43 (below) |
| 3b | 2026-12-01 22:45 | 1,000 | 52 graded | 1,026 | the budget |
| 4 | 2026-12-02 03:48 | 1,100 | 50 graded, 1 breach | 1,130 | the budget |
| 5 | 2026-12-11 19:09 | 1,100 | 11 graded | 244 | every slot launched |

Requests are every run's, including the one still finishing when the driver stopped
launching (the budget is checked before a launch, so it is overshot by up to one run per
worker); they sum to the 4,921 above.

Between 4 and 5 the scheduled task's process was ended while it waited for the next
window (the laptop slept from 07:08 to 08:39 on 2026-12-02); no run was in flight.
Invocation 5 ran in an editor session.

Logs: `E:\ep-gemini\sweep.log`, `sweep-2.log`, and one per later invocation; per-run records
in `runs/` (kept by `eval/keep_runs.py`, not in Git), pre-sealing records in `before-sealing/`.

Invocation 3 ran in an editor session; it was stopped to move the sweep to a scheduled task
(`E:\ep-gemini\run-windows.sh`, one invocation per window), so that closing the editor
cannot kill a run. Only the driver was stopped, not its runs: the two in flight
(`wheel-d7d625d4--ordinary--1` and `--instructed--1`) finished and graded on their own,
without a per-slot driver log, their `result.json` the record. Invocation 3b ran in the
same quota window, so it was given 1,000 rather than 1,100, leaving room for invocation
3's runs (49 requests in the end).

## Quota refusals the harness recorded as `host_failed` (2026-11-30)

At 15:17, with 1,248 requests counted in that window, Antigravity refused four runs:
`RESOURCE_EXHAUSTED (code 429): Individual quota reached ... Resets in 3h23m24s`, 5
hours after the window's first request. The driver stopped after the third in a row, as
designed.

- **Three never reached the model** (`wheel-d7d625d4--ordinary--1`,
  `wheel-0ca6f24e--instructed--1`, `wheel-986a440c--ordinary--1`: no model response, no
  tokens). The design defines exactly that as `host_refused`, to be launched again after
  the quota resets with the refused attempt kept. The harness recorded them `host_failed`
  instead: it tests for a refusal only when the host exits 0, and Antigravity exits non-zero
  on a quota refusal; its test faked a refusal that exited 0. Following the design, each
  attempt was kept beside its slot as `<slot>.refused-0` (folder and log, unchanged), the
  name the harness itself gives a refused attempt, and the slot launches again. The sealed
  harness is unchanged; after collection the condition was fixed in the main checkout
  (`eval/heldout_run.py`: no model response is a refusal whatever the exit code), with a
  test of a non-zero quota refusal watched failing first and one that a run cut off after
  the model answered stays `host_failed`. All three relaunched slots graded.
- **One had reached it:** `wrapt-46d10340--instructed--1` got 2 model responses before
  the refusal cut it off. That is `host_failed` under the design, final, and not run again.
  The budget of 1,400 was above the quota, which is what let a refusal reach a running
  slot.
