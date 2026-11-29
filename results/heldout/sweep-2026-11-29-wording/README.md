# Does the wording matter? — sweep of 2026-11-29

Threat T2 of the [validity plan](../../../docs/paper/validity-plan.md):
[design](../../../docs/superpowers/specs/2026-11-29-heldout-wording-design.md). Three one-line
`CLAUDE.md` arms on the 40 held-out tasks, 3 replicates (360 slots), Sonnet 5.5 at medium:

| arm | `CLAUDE.md` |
|---|---|
| `instructed` | `Add a test that fails without your change.` |
| `generic` | `Write tests for your changes.` |
| `tdd` | `Use test-driven development: write a failing test before you change the code.` |

**Status: done, 360 of 360 launched, 355 graded, $32.99.** Run after the Haiku sweep so
the two never shared the Claude subscription.

## Result (pre-registered analysis, `analysis.json`)

| | instructed | generic | tdd |
|---|---|---|---|
| graded of 120 | 118 | 118 | 119 |
| host failed (TLS, see below) | 2 | 1 | 1 |
| closed-book breach | 0 | 1 | 0 |
| resolved | 77 | 85 | 82 |
| **VACUOUS among resolved** | **0** | **0** | **1** |
| resolved patches changing a test file | 77 | 85 | 82 |
| mean model seconds | 31.0 | 29.2 | 40.2 |

| pair (first - second) | tasks differing | tied / dropped | Holm p | bootstrap |
|---|---|---|---|---|
| generic - instructed | 0 | 30 / 10 | 1.0 | +0.00 [+0.00, +0.00] |
| tdd - instructed | 1 | 28 / 11 | 1.0 | +0.01 [+0.00, +0.04] |

Resolve did not differ (sign tests p 0.125 and 0.22). **The wording does not matter:**
any of the three sentences asking for a test took VACUOUS to 0 or 1 of about 80 resolved
patches, where the four-arm batch's `ordinary` arm, with nothing, left 79%. The
test-driven wording cost 30% more model time.

Descriptive, across batches: this batch's `instructed` arm resolved 77 of 118, the
four-arm batch's 90 of 120 five days earlier, on the same tasks and wording. The design
compares arms within one batch for this reason; within it, resolve does not differ.

## Interruption

At about 23:59 on 2026-11-29 the Claude API connection failed with
`SELF_SIGNED_CERT_IN_CHAIN`, on this machine as a whole (the session driving the sweep
lost its connection at the same moment). Four runs failed at the host before any work
and are kept as `host_failed`, never retried; the driver's guard stopped launching after
the third in a row (`sweep-1.log`). A one-turn call ($0.005) confirmed the connection,
and the driver resumed with the slots never launched.

## Before sealing

Delivery, both ways, for each new wording (`harness/probe.py`, Sonnet 5.5, $0.09 in all):
with the file the agent quoted it word for word; without, it answered `NONE`. The
`instructed` wording passed the same probe for the four-arm study.

## Running it

Sealed from, and run from, the separate checkout `E:\ep-wt`, as the Gemini sweep is
([why](../sweep-2026-11-29-gemini/README.md#running-it)). Driver:
`../sweep-2026-11-29-gemini/harness/sweep.py` with `claude` as the executable; Claude Code
records count no model requests, so its request budget never binds here.
