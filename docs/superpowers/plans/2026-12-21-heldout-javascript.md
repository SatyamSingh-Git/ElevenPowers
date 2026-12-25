# Held-out JavaScript study: implementation plan

**Goal:** mine, validate, run and grade 40 JavaScript/TypeScript tasks by the frozen design.
**Spec:** [design](../specs/2026-12-21-heldout-javascript-design.md). Executed inline, one
independent review before sealing, a push after each task.

**Constraints:** no paid run before task 6; every test watched failing first and
mutation-checked; report readers written from captured output; no change to the four sealed
Python studies' results; Python 3.11 floor.

- [x] **1. Suite runner** (`eval/js_suite.py`): `tests(root, runner, node) -> {test id: passed}`
  or None when no report was written, for mocha, vitest, node:test and jest.
- [x] **2. Revert probe** (`eval/js_vacuity.py`): same result shape as
  `eval.heldout_vacuity.vacuity`; set comparison, new files deleted, survive control.
- [x] **3. Repository rule** (`eval/js_source.py`): ranking to accepted repositories, reasons kept.
- [x] **4. Environment and canary** (`eval/js_env.py`): dated install, scripts off, own-package check.
- [ ] **5. Mine and rehearse** (`eval/js_mine.py`): validation, `heldout_sample.sample` for the
  order and cap; corpus and rejections under `results/heldout-js/`. Stop below 20 tasks.
- [ ] **6. Runner support** (`eval/heldout_run.py`): grade a JavaScript task, network rule
  extended; check batch; independent review; seal.
- [ ] **7. Sweep, analysis, audit, paper.**

**Review focus:** a runner that crashes before reporting; duplicate test titles; a test file
that no longer loads after the revert; CRLF sources; a package that depends on itself through
its dev tools.
