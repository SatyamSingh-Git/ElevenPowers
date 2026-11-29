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

## Deviation: four workers from slot 103

The four-arm design runs two workers on alternate slots. At slot 102 of 480, to finish
sooner, two more were added (`harness/tail.py`) that launch from slot 480 backwards and
stop 16 slots before the highest slot the forward workers have started, so no slot can
be reached by both drivers; each skips any slot with a `result.json`, which a run writes
in its first second. Nothing else differs: the same launch command, sealed protocol,
harness and grading. The extra load lengthens wall time only, against a 900 s cap that
Haiku runs (30-70 s of model time) are far from. Slot order within the batch is therefore
not launch order; every record keeps its own time.
