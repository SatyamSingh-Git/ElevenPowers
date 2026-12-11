# The instruction on Gemini 4 Hydrogen — sweep of 2026-11-29

The held-out instruction study on a second model family and host:
[design](../../../docs/superpowers/specs/2026-11-29-heldout-gemini-design.md),
[host qualification](../../../docs/validation/2026-11-29-antigravity-qualification.md).
Two arms, `ordinary` and `instructed` (`GEMINI.md`), 40 tasks × 3 replicates = 240 slots,
Antigravity CLI 1.5.20, `gemini-4-hydrogen-medium`. Driver: `harness/sweep.py`.

**Status: running, 229 of 240 slots done (2026-12-11).**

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
| 1 | 2026-11-29 | 1,200 | 60 graded | 1,205 | the budget |
| 2 | 2026-11-30 13:40 | 1,400 | 61 graded, 1 breach, 4 refused (below) | 1,250 | a quota refusal, 15:17 |
| 3 | 2026-12-01 22:41 | 1,100 | 3 graded | 49 | stopped by hand, 22:43 (below) |
| 3b | 2026-12-01 22:45 | 1,000 | 52 graded | 1,012 | the budget |
| 4 | 2026-12-02 03:48 | 1,100 | 50 graded, 1 breach | 1,116 | the budget |

As of 2026-12-11: 226 of 240 graded, 2 breaches, 1 `host_failed`, 11 not yet launched (one
more window).

Logs: `E:\ep-gemini\sweep.log`, `sweep-2.log`, and one per later invocation.

Invocation 3 ran in an editor session; it was stopped to move the sweep to a scheduled task
(`E:\ep-gemini\run-windows.sh`, one invocation per window), so that closing the editor
cannot kill a run. Only the driver was stopped, not its runs: the two in flight
(`wheel-d7d625d4--ordinary--1` and `--instructed--1`) finished and graded on their own,
without a per-slot driver log, their `result.json` the record. Invocation 3b, in the same
quota window, has the 49 requests already used taken off its budget.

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
  harness is unchanged; the exit-code condition is fixed in the main checkout once this
  sweep is collected.
- **One had reached it:** `wrapt-46d10340--instructed--1` got 2 model responses before
  the refusal cut it off. That is `host_failed` under the design, final, and not run again.
  The budget of 1,400 was above the quota, which is what let a refusal reach a running
  slot.
