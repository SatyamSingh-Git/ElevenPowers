# Does the wording matter? — sweep of 2026-11-29

Threat T2 of the [validity plan](../../../docs/paper/validity-plan.md):
[design](../../../docs/superpowers/specs/2026-11-29-heldout-wording-design.md). Three one-line
`CLAUDE.md` arms on the 40 held-out tasks, 3 replicates (360 slots), Sonnet 5.5 at medium:

| arm | `CLAUDE.md` |
|---|---|
| `instructed` | `Add a test that fails without your change.` |
| `generic` | `Write tests for your changes.` |
| `tdd` | `Use test-driven development: write a failing test before you change the code.` |

**Status: sealed, not started.** It starts when the Haiku sweep finishes, so the two never
share the Claude subscription at once (rate-limit failures would be lost slots).

## Before sealing

Delivery, both ways, for each new wording (`harness/probe.py`, Sonnet 5.5, $0.09 in all):
with the file the agent quoted it word for word; without, it answered `NONE`. The
`instructed` wording passed the same probe for the four-arm study.

## Running it

Sealed from, and run from, the separate checkout `E:\ep-wt`, as the Gemini sweep is
([why](../sweep-2026-11-29-gemini/README.md#running-it)). Driver:
`../sweep-2026-11-29-gemini/harness/sweep.py` with `claude` as the executable; Claude Code
records count no model requests, so its request budget never binds here.
