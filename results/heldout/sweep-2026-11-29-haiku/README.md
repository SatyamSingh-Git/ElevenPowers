# Four arms on Haiku 5.5 — sweep of 2026-11-29

The four-arm study repeated on a second model, everything else unchanged:
[addendum](../../../docs/superpowers/specs/2026-11-29-heldout-four-arms-haiku-design.md).
Harness: `../sweep-2026-11-26-four/harness/` (driver and delivery probe, the probe now
taking the model).

**Status: running.**

## Before sealing

- Delivery probe on Haiku ($0.004): with the arm's `CLAUDE.md` the agent quoted it;
  without, it answered `NONE`.
- Check batch, one task, one slot per arm (outside the study): all four graded on
  `claude-haiku-5-5` alone, Claude Code 2.1.319; superpowers loaded only in its arm,
  ElevenPowers' session-start context only in its arm. $0.019 in all.
