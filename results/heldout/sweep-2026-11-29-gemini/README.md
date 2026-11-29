# The instruction on Gemini 4 Hydrogen — sweep of 2026-11-29

The held-out instruction study on a second model family and host:
[design](../../../docs/superpowers/specs/2026-11-29-heldout-gemini-design.md),
[host qualification](../../../docs/validation/2026-11-29-antigravity-qualification.md).
Two arms, `ordinary` and `instructed` (`GEMINI.md`), 40 tasks × 3 replicates = 240 slots,
Antigravity CLI 1.5.20, `gemini-4-hydrogen-medium`. Driver: `harness/sweep.py`.

**Status: running.**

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
The plan's daily quota is the limit (about 1,500 requests): each invocation of the
driver is given a request budget and stops before the quota would cut a run off.
