# Current delivery status

**2026-12-11 — Measured: how much there is to pin depends on the model.**
- **Study:** three more sealed batches on the same 40 held-out tasks: the four setups on
  Haiku 5.5, three wordings of the instruction on Sonnet 5.5, and nothing against the
  instruction on Gemini 4 Hydrogen in Antigravity CLI.
- **Result:** with nothing added, VACUOUS among scored patches was 22% on Haiku and 1% on
  Gemini, against Sonnet's 79%; with the instruction, 0% on all three. Haiku's difference
  is significant (Holm p = 0.035) but not without the four uvicorn tasks (0.10); Gemini
  had nothing to reduce (p = 1.0). The instruction's exact wording did not matter.
- **Bound:** on Gemini, model and host cannot be separated; all tasks are Python.
- **Records:** [Haiku](../results/heldout/sweep-2026-11-29-haiku/README.md),
  [wordings](../results/heldout/sweep-2026-11-29-wording/README.md),
  [Gemini](../results/heldout/sweep-2026-11-29-gemini/README.md),
  [paper draft](paper/draft.md).

**2026-11-26 — Measured: one line of instruction pins changes better than ElevenPowers.**
- **Study:** pre-registered, 480 sealed runs on the 40 held-out tasks (Sonnet 5.5,
  medium): nothing, `CLAUDE.md` saying "Add a test that fails without your
  change.", superpowers, ElevenPowers.
- **Result:** VACUOUS among resolved 79%, **0%**, 81%, 49%. The instruction beat
  ElevenPowers on all 18 tasks that differ (Holm p = 0.0005); October's
  ElevenPowers effect replicates (Holm p = 0.0047); superpowers did nothing to it
  on single requests; resolve unchanged in every pair.
- **Reading:** what ElevenPowers contributes here is the measurement (the revert
  probe found this), not the agent's behaviour. See
  [results](../results/heldout/sweep-2026-11-26-four/README.md) and `PLAN.md` §10.
- **Follow-ups, 2026-11-28, no model:** the tests pin behaviour, not the agent's
  code: 183 of the instruction's 186 pinning tests pass on the upstream fix
  (`eval/heldout_transfer.py`). Mutation score on the changed lines barely separates
  the arms (74-88%, no pair significant): 75% of mutants die even on vacuous patches
  (`eval/heldout_mutation.py`). Paper draft: [docs/paper/draft.md](paper/draft.md).

**2026-11-26 — Java changes get test strength, through PIT.**
- **Before:** a changed `.java` file was not even selected; `ep_strength` and
  `ep_review --strength` said nothing about Java.
- **Now:** with a Maven or Gradle test command, PIT 1.30.2 runs in the private
  copy through the project's own build tool, no build file edited, and each
  mutant on a changed line is recorded like the Python and JavaScript ones. A
  passing Gradle baseline is counted from the JUnit XML that run wrote.
- **Checks:** real reviews of a moved boundary on Maven 3.9.9 and Gradle 8.10.2
  both list `Shapes.java:5 — changed conditional boundary` (1 of 3 mutants
  unnoticed; 35 s and 16 s); the code before said nothing. Fixtures are real PIT
  reports, Maven and Gradle byte-identical. See
  [validation](validation/2026-11-26-pit-java-strength.md).
- **Bounds:** PIT runs its own tests, not the judged command, which every Java
  record says; no expansion to the enclosing method; JUnit only; the first run
  needs the network or a warm build cache; PIT runs at the repository root, so a
  `cd`, `-f`, `-p`, `-s` or `-P` in the test command is not carried over.

**2026-11-25 — `ep_review` builds past a failing module.**
- **Before:** a Gradle or Maven project with one module that already fails
  stopped there on every tree, so the review answered UNKNOWN for a change a
  later module's test pins.
- **Now:** the review (and the old-tree check) runs Gradle with
  `--continue` and Maven with `-fae`, unless the command already chooses.
- **Checks:** two real multi-module builds (alpha fails on purpose, beta's
  test pins the change) went from UNKNOWN to PINNED naming
  `BetaTwiceTest.doubles`; real `-fae` output still lists a dependent module
  `SKIPPED`, which the stop rule reads; twelve mutants killed.
- **Bounds:** Gradle's `--continue` skips tasks that depend on a failed one
  without saying so; JUnit XML reports were considered and set aside
  (Gradle names a parameterised case without its method, so names collide).

**2026-11-25 — Gradle test runs are counted and named.**
- **Now:** a failing Gradle run is counted from its `N tests completed, M
  failed` lines and each failing test named (nested and parameterised
  included); `ep_review` treats a failed multi-project build without
  `--continue` as one that may not have reached every test task; a Gradle
  build file gives `gradle test`, or the wrapper.
- **Found by running it:** a passing Gradle run prints no count at all, and
  a re-run with unchanged inputs runs nothing (`UP-TO-DATE`). The runner
  table's both-ways guard had required a green run to be counted; for
  Gradle it now says so instead of accepting an invented count.
- **Checks:** seven real Gradle 8.10.2 outputs as fixtures; ten mutants
  killed; a real `ep_review` of a Gradle fix names `CalcTest.adds`, where
  the code before said "named no test".
- **Bounds:** passing runs uncounted; `-q` names nothing; no Java mutation
  or per-test coverage.

**2026-11-25 — Maven test runs are counted and named.**
- **Before:** a Maven build was judged by its exit code alone, no test
  command came from `pom.xml`, and `ep_review` could say a change was
  pinned but not by which test.
- **Now:** each module's Surefire total is summed and each failing test
  named, on Surefire 2.x and 3.x; a module Maven skipped after an earlier
  failure makes the review a stopped run; `pom.xml` gives `mvn test`, or the
  project's own wrapper.
- **Checks:** fixtures are real Maven 3.9.9 output (six runs: two Surefire
  versions, quiet, two modules, stopped); every new branch mutation-checked;
  a real `ep_review` of a Maven fix names `CalcTest.adds`, where the code
  before said "named no test".
- **Bounds:** a quiet (`-q`) build that stopped is not seen; Gradle, Java
  mutation (PIT) and per-test coverage are not built.

**2026-11-22 — `--strength` no longer reports type annotations as unpinned lines.**
- **Found** by running `ep_review --strength` on nine agent changes from
  the held-out sweep. Cosmic Ray mutated signatures (`key: str | bytes` to
  `str + bytes`). Under `from __future__ import annotations` those never
  run, so they survived: 11 of 11 survivors on one change, 6 of 8 on
  another.
- **Fixed** (434f47f): positions inside argument and return annotations
  are skipped. Those two changes now leave 1 and 2 survivors, both in real
  code. Four mutants killed by the new test, which runs the real producer.
- **Also measured** ([results](../results/review-functions/README.md)): on
  eight NOT PINNED agent changes, line mutation named unpinned lines in
  the agent's own edit on 2, the functions section on 1; the review's
  verdict flagged all eight.

**2026-11-22 — The reviewer's report names the functions no test checks.**
- **What changed.** `ep_review --functions` runs TestMiner on the review's
  own head worktree for the Python functions the change touched. A new
  section lists the `partly checked`, `reached, not checked` and
  `not reached` ones, and counts the checked ones. When TestMiner cannot
  run, it says why, and the rest of the review stands.
- **Checks:**
  - three new review tests, both directions, five mutants killed;
  - an end-to-end run read by hand.
- **Found on the way:** an interpreter that could not start (a Git Bash
  `/e/...` path inside `--command`) was reported as "coverage.py not
  importable, install it". It is now named (a54fbb0).
- **Bounds:** Python only; opt-in, because it adds one more coverage run
  and a few runs per function.

**2026-11-21 — TestMiner, second slice: a recorded run, and more than one value.**
- **What changed.**
  - `ep_testminer.py record -- python -m app ARGS` runs your program once in
    your folder under coverage.py. It keeps the executed lines and the sha256
    of each project file, never the arguments. `--observed` then examines the
    functions that run used.
  - Each body is replaced by every extreme value its return type allows
    (`None` first, then `0`/`1`, `''`/`'A'`, empty and one-item containers).
    Mixed results are `partly checked`, naming the values no test noticed.
  - A value that survives the selected tests is confirmed with the whole
    command before it is reported.
- **Checks:**
  - 71 TestMiner tests, each seen failing first; every mutation-checked
    branch killed;
  - a $0 rehearsal on charset_normalizer ([results](../results/testminer/README.md)).
- **Found by the rehearsal:** a cache filled by one test hid a function from
  the test that checks it, giving a false `partly checked` (fixed, d3f4f89).
- **Bounds:**
  - equivalent values still give false candidates (cachetools
    `__getstate__`: `None` and `{}` both mean no state);
  - a return type that is a project class gets `None` only;
  - `record` measures the main process only, and only `python SCRIPT`,
    `python -m MODULE` or a console script with a module of the same name;
  - one project, twelve functions: an illustration, not a rate.

**2026-11-13 — TestMiner, first slice: do the tests check this function?**
- **What it does.** `ep_testminer.py` examines the Python functions you name.
  For each, in a private copy, it runs the project's own pytest or unittest
  command under coverage.py with per-test contexts, then empties the
  function's body (extreme mutation, as Descartes does for PIT). The verdict
  is `not reached`, `reached, not checked`, `checked`, or `unknown` with a
  reason.
- **Checks:**
  - 18 tests, every mutant killed;
  - a $0 rehearsal on cachetools and more-itertools
    ([results](../results/testminer/README.md)).
- **Found by the rehearsal:**
  - ElevenPowers' main output parser read pytest 9's `N passed, M subtests
    passed` as 0 passed, which affected every hook (fixed, 575d24e);
  - one false candidate, an equivalent mutant (`__getstate__` returning
    `{}`).
- **Bounds:**
  - detection only; no suggested tests until independent oracles exist;
  - no runtime observation (`record`) yet;
  - doctest contexts are not mapped to runnable tests;
  - neither held-out environment had coverage.py installed, so out of the
    box it says `unknown` and how to fix it.

**2026-11-13 — The test command a project already declares is found.**
- **Why.** Discovery found no test command in 6 of the 12 held-out projects.
  Each one declares its test run in `tox.ini`, a `Makefile` or a CI workflow.
- **The change.** `core/test_command.py` borrows that line when no manifest
  names a test command. It reduces the line to `python -m pytest PATHS` or
  `python -m unittest [discover]`. The setup summary names the source.
- **Checks:**
  - a $0 rehearsal: 5 of the 6 now get a command, and all 5 pass in their own
    environments (cachetools 366 tests, oauthlib 722, more-itertools,
    pycparser, tomli). iniconfig already had one;
  - the 7 held-out projects that already had a command keep it unchanged;
  - 7 unrelated local projects: 6 unchanged. This repository newly finds
    `python -m pytest`, which is switched off on this machine by its local
    config ([rehearsal](../results/declared-tests/rehearsal.txt));
  - 22 tests, with 13 of 13 mutants killed. One false positive was found by
    the rehearsal and fixed: `pip install pytest` had been read as a test run.
- **Bound:** Python runners only. A path argument that is really an option's
  value would be kept as a path.

**2026-11-12 — Setup says what it found.**
- **Why.** `ep_setup` ended with the 40-line staged readiness view.
  - On a healthy fresh install it read "Pipeline health: attention" with
    six "Next action" lines that only meant "waiting".
  - It never named the test command. On a fresh copy of cachetools,
    discovery found none (no `pytest.ini` or `[tool.pytest.ini_options]`),
    and setup did not say so.
- **The change.** Setup ends with a dozen plain lines:
  - the mode;
  - the checks found;
  - other agents' rules it will deliver;
  - declared rules, and how many files it read;
  - only real problems, each with a command that fixes it;
  - the next step.

  `ep_ready` keeps the full view. `ep_setup --tests "COMMAND"` declares a
  missing test command without freezing the discovered ones.
- **Checks:**
  - 7 tests, with 10 of 10 mutants killed;
  - run on cachetools, a Node project with Cursor and Copilot rules, a
    folder that is not a Git repository, and this repository (1.65 s for
    3,362 files).
- **Bound:** discovery is unchanged. A project without a recognized
  manifest still needs `--tests`; the summary says so instead of guessing.

**2026-11-11 — Test strength no longer runs at every Stop.**
- **Why.** On the held-out sweep, assisted runs took 83.6 s against 25.3 s.
  Model time was 31.5 s against 23.9 s; the rest was spent outside the model.
  - Test strength took 18.3 s of each assisted run's Stop, the largest phase.
  - It ended incomplete in 110 of 119 runs.
  - The agent never sees it.
- **The change.** `strength.at_stop`, default false. `ep_strength` and
  `ep_review --strength` run it on request.
- **Checks:**
  - tests, with 5 of 5 mutants killed;
  - four of the sweep's runs replayed from base through the real hook. With
    the default, Stop recorded no strength phase; with `at_stop`, 3.8–60.2 s
    of it.
- **Bound:** the saving is an estimate from the sweep's records, not a new
  sweep. The untested-fix benefit rests on the base-tree suite, which still
  runs ([results](../results/heldout/overhead/README.md)).

**2026-11-10 — One set of project rules, delivered in every agent.**
- **What it reads.** `core/milestones/scoped.py` reads, read-only:
  - Claude Code's `.claude/rules` (`paths:`);
  - Cursor's `.cursor/rules` (`globs:`);
  - Copilot's `.github/instructions` (`applyTo:`);
  - `AGENTS.md` in subfolders.
- **How it delivers them.**
  - The rule note adds at most two per file, cut to 600 characters, with the
    source named.
  - The Edit brief skips what the running host loads itself. The post-shell
    note skips nothing.
- **New commands.** `ep_milestones --add-rule A B` declares a pair in one
  line, as the measured instruction. `--scoped` lists what was found and what
  could not be read.
- **Checks:**
  - a $0 rehearsal through the real launchers, 3 of 3;
  - a real Claude Code session quoted a Cursor rule it never opened, and the
    control said `NONE` ($0.13) ([results](../results/scoped-rules/README.md));
  - tests, with 13 of 13 and 8 of 8 mutants killed.
- **Bound:** the Cursor and Copilot CLIs are assumed, from their docs, to
  load their own formats. Only Claude Code was probed.

**2026-11-10 — The rule note now reaches Cursor, Copilot and Codex.**
- **The defect.** Found by a builder check of the next design, then
  confirmed in code.
  - Cursor's and Copilot's adapters drop `additionalContext` on
    `preToolUse`, yet the hook recorded the file as briefed. The note was
    lost, and the post-shell note then skipped the file.
  - Codex edits through `apply_patch`, which never asked for a brief.
  - So the measured rule note reached only Claude Code and Gemini.
- **The fix.** On hosts that cannot carry text before an edit, and for
  Codex's patched files, the brief rides the edit's result. A file is marked
  briefed only when its brief is sent.
- **Tests.** Six in `tests/test_rule_delivery_hosts.py`, through each
  adapter. Claude Code and Gemini are the forward controls, unchanged.
  - 252 host, edit, advice and rule tests pass.
  - Mutation check: 5 of 6 killed. The survivor removes the platform
    condition on the post-edit brief. It is equivalent, because those hosts
    have already marked the file. It only saves recomputing the import map
    after each edit, and the code says so.

**2026-11-10 — On Sonnet 5 the instruction wording had nothing to improve.**
- The confirmation stage was rerun on `claude-sonnet-5`, 40 per arm, after
  the design's cost trigger cut it from 60.
- **The result:** 0 of 40 lost with the description and 0 of 40 with the
  instruction. All 80 runs changed both files ($31.73)
  ([results](../results/rule-mandate-sonnet5/README.md)).
- **The decision:** by the rule fixed in advance, the benefit is stated for
  Sonnet 5.5 only. On Sonnet 5 it did not fail; there was no narrow reading
  to correct. The proposer default stays: it helps one model and harms
  neither.

**2026-11-10 — "Change both" does no measured harm where only one side should change.**
- **The check.** On all 45 v3 stages whose correct change leaves a reviewed
  rule's other file alone, the description and the instruction were run one
  each.
- **The result.** The arms were level:
  - 3 against 3 runs lost a group (one-sided p = 0.75);
  - 2 against 2 made a needless edit, in identical pairs on the same stages.
  - $13.21 ([results](../results/rule-mandate-harm/README.md)).
- **The decision.** By the rule fixed in advance, the proposer's instruction
  default stays.
- **The host.** Claude Code updated itself to 2.1.319 overnight and added the
  built-in `cc-plugin-privacy`. All 90 runs share it.

**2026-11-09 — Confirmed: a rule worded as an instruction is followed over a narrow request.**
- **The run.** It was a fresh, sealed replication, designed before it ran
  and never pooled with the first. 60 runs per arm on `household_budget` 7.
- **The result.** With each rule worded "`A` and `B` must stay consistent:
  change both in the same task", the dependent was lost in 5 of 60 runs.
  With the descriptive template it was lost in 23 of 60 (one-sided
  p = 8.3 × 10⁻⁵, $18.68) ([results](../results/rule-mandate-confirm/README.md)).
- **Harm.** None: no needless `annual.py` edit, and no other group lost.
- **The change.** `ep_milestones --propose` now writes that sentence as each
  entry's description, in place of `TODO`. Past the note's 200-character cut
  it drops the paths and keeps the instruction.
  - Tests: two in `tests/test_rule_groups.py`, seen failing first.
  - Mutation check: the fallback mutant was killed.
- **Bounds:** one stage, one model, one generated sentence.

**2026-11-09 — A rule worded as an instruction: 2 of 20 lost against 6 of 20, not significant.**
- On `household_budget` 7, every reviewed rule worded as "`A` and `B` must
  stay consistent: change both in the same task" lost the dependent in 2 of
  20 runs. The proposer's template lost it in 6 of 20 (one-sided p = 0.12,
  $6.76) ([results](../results/rule-mandate/README.md)).
- There was no harm: no needless `annual.py` edit, and no other group lost.
  Both instruction-arm losses told the user why.
- By the rule fixed in advance this is a null, so nothing changes by default.
  It is underpowered for a 30%-to-10% effect. Only a fresh, larger,
  pre-registered run can settle it.

**2026-11-09 — A rule left behind can stop the agent once. Measured: it changed nothing, so it stays off.**
- **Result** ([results](../results/rule-gate/README.md), $18.36, 98 runs, all
  completed):
  - The gate sent back 7 runs that had left the dependent unchanged. All 7
    explained a scope choice and stopped, with no further edit: **0 of 7
    converted**.
  - Primary: 7 of 25 lost against 10 of 25 with the note (p = 0.28). The gap
    is runs that had already changed the file.
  - Harm stages: 1 of 24 against 0 of 24, from a run that made no edit after
    the block.
  - The gate costs about a tenth more spend and 15 s more per run.
  - By the rule fixed in advance, `rule_gate` stays off. The losses the note
    leaves are disagreements, not misses
    ([journey 100](../journey/100-told-twice-and-chose-the-same.md)).
- **The gap.** With a reviewer's declared rules, the rule note left 5 of 40
  covered runs losing the dependent, all on `household_budget` 7. Each ended
  with the rule changed in `budgets.py` and not `month_end.py`. ElevenPowers
  said so only in the end report, which goes to the person. No profile told
  the agent at Stop.
- **Now.** With `"rule_gate": true` under `strict`, each left-behind finding
  (declared rules and `LINT.IfChange` blocks) sends the agent back once,
  naming the rule and the unchanged files. A repeat is let through and logged
  as `rule gate released`. It shares the two-block cap and joins any
  obligation block. Borrowed from Chromium's IfThisThenThat presubmit.
- **Off by default.** The research said the note stays until a gate beats it.
  A $0 replay on 153 saved runs supports waiting:
  - the file-level finding fired on all 9 losses a declared rule covered;
  - it also fired on 21 of 132 correct runs (16%);
  - on `household_budget` 7 it fires on every run, because the reviewer also
    kept a rule whose other file no correct run changes.

  A function-level check would fire on 6 of 132, but it misses all three
  `parcelpost` losses.
- **Tests.** 10 in `tests/test_rule_gate.py`, through the real hook with git
  and pytest. They cover a block once, release and log, the cap, `guide`, the
  default, both files changed, a failing change, a resent request, and a
  config round-trip.
  - Mutation check: 11 of 11 killed. A first run left 3 survivors. Two were
    weak tests: the cap test did not catch "Reported as UNVERIFIED" on
    verified work, and a resend test opened a new task. One was a redundant
    condition, now removed.
  - Running the harness path also found `Config.save` dropping the new key.
- **Measured** against the note as
  [designed](superpowers/specs/2026-11-09-declared-rule-gate-design.md):
  - a $0 rehearsal through the real plugin hook, 4 of 4;
  - a one-slot harness check, read in full;
  - two sealed batches.

**2026-11-06 — "Pre-existing" now needs proof.**
- **The defect.** The ledger took a test's first sighting in the task as its
  state before the task. So an agent that broke a test, then ran the suite
  twice, got **VERIFIED**, with the test listed as "pre-existing, not
  attributed to this change". This was reproduced through the real hook with
  git and pytest: the output was the same whether the test was red on the base
  commit or broken by the agent.
  - It is the excuse FeatureArc
    ([2610.37434](https://arxiv.org/html/2610.37434)) measured: agents
    dismissed 321 of 367 red stages that way and checked 23.
  - In the 106 agent-run ledgers saved under `results/`, 69 listed such
    failures. 233 of those failures were shown red on the base commit. The
    other 916 had no evidence either way. Those ledgers predate a record of
    which tests passed on the base, so how many the agents broke cannot be
    counted.
- **Now.** A failure is pre-existing only when shown, in one of two ways:
  - the runtime runs it at Stop on the tree the task opened, and it is red
    there (`stress.already_failing`). That tree is recorded at task open with
    `git stash create`, so uncommitted work is included. The run uses
    `core/review`'s worktree runner, which runs in the project's own folder
    and refuses a run that could import the checkout. Each test is asked
    once, and tests in files the task touched are never asked;
  - it was seen red on that tree before the task's first edit.

  An unshown failure is named in the gate and the end report: either "failing
  now, and passing when this task opened", or "not shown to predate this
  task". It is never excused.
- **The first version was wrong.** An independent review found eight defects,
  each reproduced through the hook. It accused correct work in four cases the
  old code got right:
  - uncommitted work at task open;
  - a flaky red-then-green test;
  - a teardown error already red on main;
  - a project in a subfolder.

  It still excused the agent in three:
  - a test the agent wrote, carried onto the base;
  - an old tree importing the checkout through `PYTHONPATH`;
  - an edit git cannot see.

  And it recomputed the status in the wrong place. All eight came from asking
  the *base commit*, so the design changed, not eight patches. Each finding is
  now a test.
  [The mistake](../journey/mistakes.md#asking-the-base-commit-what-only-the-opened-tree-knows).
- **The trade.** Where nothing can show it, a failure on a project that is red
  on main is no longer conceded. That happens with no test command and no run
  before the edit. Under `strict` the gate asks twice and then reports
  UNVERIFIED.
- **Tests:** 24 new, both directions, 11 of them end to end through the hook;
  22 mutants, all killed. One survived first, because its test never reached
  the call it named; the test was fixed and watched flipping.
  `vcs_state` now ignores untracked caches but not real `build/` or `dist/`
  packages.
- **Found by the same review, older, and not fixed yet:**
  - **A setup or teardown error marks the whole file red.** `stress`'s
    `COLLECT_ERROR` also matches the `ERROR file.py::test` line, putting the
    whole file into `failed_before`. `_reproduction()` matches that entry as a
    prefix, so any passing test in the file can read as reproduced.
    `core/review` already filters this.
  - **Fail-fast flags are kept on the base run.** A declared `-x` or
    `--maxfail` stays on the base-tree run, so failures after the first are in
    neither list.
  - **Subfolder test names don't match.** pytest run from a subfolder on
    Windows prints names with backslashes, which are never normalised against
    the base lists.

**2026-11-06 — In the wild, a test in an agent PR did not measurably predict
fewer follow-up fixes; the study was too small to say more.** Within
repositories the odds ratio was 0.91 (0.54–1.54), with power 0.39 at 1.5.
It was pre-registered, and both directions of the analysis were checked. See
[results](../results/wild-followup/README.md).

**2026-11-05 — Rules can be marked in the code.**
Proposals did not find rules in real code (below), so a person names
them, and naming one now takes two comments.
- **The convention:** Google's IfThisThenThat directives
  (`LINT.IfChange` / `LINT.ThenChange`), read as
  [ifttt-lint](https://github.com/simonepri/ifttt-lint) (MIT) reads them.
  They are read as declared rules.
- **Before the first edit:** the rule note names a marked block's targets,
  including for a file a shell command wrote.
- **At completion:** the end report names a block the task changed (by its
  diff from the task's base) whose target did not change.
- **Also:** `ep_milestones --marked` lists them, and proposals skip pairs
  already marked.
- **Tests:** 39 tests, run both ways, and 41 mutants, all killed.
- **An independent review of the first commit (`6096d94`) found nine
  defects in it,** each confirmed with a reproduction and fixed with a
  test seen failing first:
  - a bare file name beside the file (`server_flags.py`, as LIT writes it)
    was read as a same-file label;
  - editing a multi-line target list counted as changing the rule;
  - form feeds and a BOM moved or hid directives;
  - `color.diff=always`, or a binary target, defeated the diff;
  - a target dirty before the task counted as kept in step;
  - on Windows, `..\` and `C:/` targets resolved outside the project;
  - a failed search was cached for the task;
  - the ledger save could drop another hook's writes;
  - every shell command re-read each changed file. Now only files written
    since the last command are read.
- **Hosted CI then caught a tenth defect** in `6096d94`, on all four cells:
  a shell command run with no task open wrote the ledger. Two older tests
  assert that it must not. It was fixed in `49a1610`, and both tests pass.
  [The mistake](../journey/mistakes.md) was deleting my own test for it.
- **The review also found an older defect:** `normalise` stripped the dot
  from `.github/...`. So no brief, and no rule note, ever reached a file in
  a dot-folder (`e5cf72e`).
- **On real projects:**
  - abseil-py's own rule was named in the brief through the real hook;
  - a change inside its block was reported, and one outside it was not;
  - TFX and TF-GNN list 18 and 26 marked rules.
- **The real code found four things the tests had not:**
  - anchor-only blocks (`LINT.ThenChange()`);
  - targets like `<Internal source code>`;
  - a patch file quoting directives, now skipped;
  - bare targets found nowhere, now shown as written.
- **Cost:** proposals on `sqlalchemy` take the same time as before, since
  a file without `LINT.` is not parsed.
- **Not measured:** whether agents act on a marked rule as they did on a
  declared one. The note and its delivery are the same.

**2026-11-05 — Rule-group proposals are not shown to find rules in real code.**
Pre-registered, $0 ([results](../results/rule-groups-history/README.md)).
- **Benchmark:** 160 quiet co-changes from the history of `click`,
  `attrs`, `rich` and `pytest`. Each is a file changed in a small commit
  that names none of what the rest of the commit changed, by v3's own
  check.
- **Result:** at K = 50 the proposals covered 60, the same as a control
  joining the same file to another commit. Co-change history covered 93
  against its control's 90.
- **Where they do better:** both beat their controls only where an import
  already joins the two files, which the existing brief names
  (exploratory).
- **What still stands:** agents act on rules a person declares. The
  guide, the README and PLAN §13 B now say this.

**2026-11-05 — Rule-group proposals keep their time budget.**
Only pairing watched the clock in `ep_milestones --propose`. Reading and
cutting the files, about three quarters of the time, did not.
- **Effect:** a budget too small for the tree overran it, and pairing
  then stopped at its first word with nothing proposed. On a copy of
  `sqlalchemy` (245 files), `--seconds 2` took 17.5 s and proposed
  nothing. A Python tree about twice its size would do the same at the
  30 s default.
- **Fix:** reading and cutting now get half the budget. The list then
  says how many files were examined, and pairs come only from those.
- **Result:** `--seconds 2` now takes 1.8 s and examines 50 of 245
  files; `--seconds 4` takes 3.5 s and examines 139. Both give 50
  proposals.
- **Tests:** the new test pins the clock and runs both ways. Five
  mutants were killed, including one that only a new unreadable-file
  test catches.

**2026-11-05 — The recurring Windows advice failure was a grammar download.**
`test_actual_producer_keeps_replay_and_native_ingress_distinct[javascript]`
failed again on hosted windows-latest 3.11 (`6019812`, results only). The
replay attempt was killed at 5594 ms, while native-control in the same run
was delivered in 797 ms.
- **Cause:** `tree-sitter-language-pack` 1.20.0 downloads a missing
  grammar the first time one is used: a 21.5 MB bundle, 4 to 12 s here.
  The download runs inside `polyglot._parse`, which nothing can bound.
  - On a fresh runner the replay worker is the suite's first JavaScript
    parse, so it paid for the download.
  - That explains every earlier record: JavaScript only, replay only,
    killed at the limit under both the 2 s and 5 s budgets, and passing
    whenever the network was fast. Neither the budget raise
    (`f037c54`) nor the deadline fix (`76ff758`) could reach it.
- **Reproduced:** with an empty grammar cache, the replay worker took
  4431 ms, against 428 ms warm.
- **Product defect:** at the default 1 s budget, JavaScript milestone
  advice on a fresh machine could never be delivered. Each attempt
  restarted the download and was killed.
- **Fix:** no read downloads now. A grammar not on disk is read as
  nothing: `radius`, `atlas` and the impact graph say so, and the graph
  names it a gap.
  - `python -m core.polyglot` fetches the nine grammars once. It uses the
    pack's `prefetch`, because its `download` returns at once and writes
    nothing.
  - CI runs that command after installing the pack.
  - With an empty cache the replay worker now takes 452 ms.

**2026-11-05 — Proposing rules kept outside functions: tried, not built.**
Proposals compare functions only. In 14 of the 31 never-read v3
dependents they miss, one side keeps the rule in no function, such as a
module-level table of statuses
([plan and results](../results/rule-groups-scopes/README.md), plan
committed before the candidate existed, $0).
- Adding each module's and class's own statements as units covered 4 of
  those 14. It pushed 7 others out of the top 50, so coverage stayed 20
  of 51, under the pre-set bar of 23.
- On real projects, most of the new pairs were boilerplate or generated
  tables.

The code was reverted. Its diff, tests and mutants are kept with the
results.

**2026-11-05 — Rule-group proposals run on real projects now.**
`ep_milestones --propose` had been run only on the twelve v3 cases. On six
real ones (`attr`, `click`, `_pytest`, `rich`, `sqlalchemy`, ElevenPowers;
[plan and results](../results/rule-groups-real-projects/README.md),
written before measuring, $0), three defects showed. All three are fixed
in `33cecbd`:
- `rich` crashed the command on a character its Windows pipe could not
  encode. The output is now UTF-8.
- `sqlalchemy` spent 25 of its 30 seconds cutting functions out of their
  files and proposed nothing. Each file is now split once, and the run
  takes 8–14 s.
- Tied pairs came out in a different order in each process, because the
  float sums followed the hash seed. The sums are now exact.

All twelve v3 cases give byte-identical proposals, and the sealed
certifications recompute the same, so no published figure moves. On real
code, protocol-method pairs head the lists: 44% of `click`'s top 50 and
84% of `rich`'s, against 6% on v3. One v3 truth pair is such a pair, so by
the rule set in advance they are not filtered; the guide says to reject
them. Limits left as they are: a too-small `--seconds` can return an
empty "partial" list, and cutting functions out still ignores the
budget (4.9 s at `--seconds 1` on `sqlalchemy`). *Both removed later that
day (`a5f735e`, above): `--seconds 1` on `sqlalchemy` now takes 0.8 s and
returns 50 proposals.*

**2026-11-05 — Setup works with a Microsoft Store Python.** `ep_setup`
failed with `WinError 1920` whenever it ran on the Store's Python. That
interpreter is an app-execution alias, which runs but cannot be resolved
strictly. It was found by running the changed runner's tests on 3.11, the
CI floor, locally; hosted CI's Windows runners do not use the Store build.
Setup now records the alias, and a missing interpreter is refused with the
intended message instead of a raw `FileNotFoundError`. The installed hook,
run through the alias, answers. Both directions are tested and two mutants
were killed. The alias test skips where no Store Python is installed.

**2026-11-05 — With a reviewer's certification instead of a perfect one,
rules still help: 15 of 50 dependents lost against 31 of 50.** PLAN §13 B.
- **The reviewer** ([design](superpowers/specs/2026-11-05-rule-groups-reviewed-design.md),
  [results](../results/rule-groups-reviewed/README.md), $1.44): one
  tool-free Sonnet 5.5 turn per project, blind to every stage, read the 50
  proposals with both functions' source. It kept 16 of the 27 pairs some
  stage breaks, past the pre-set half, and 3–11 proposals per project.
  It kept 12 of 16 pairs whose functions are the real tie, and 3 of 9
  whose are not.
- **The rerun** ([design](superpowers/specs/2026-11-05-rule-groups-acted-on-reviewed-design.md),
  [results](../results/rule-groups-acted-on-reviewed/README.md)): the
  acted-on design with the reviewer's kept pairs declared. 100 runs, all
  completed, $16.35.
  - **Primary:** the exact one-sided stratified test gives p = 7.3 × 10⁻⁵.
  - Ten of the fifteen rules-arm losses are `parcelpost` 5. The reviewer
    dropped its pair, its rules runs received no note, and they lost as
    control did.
  - The other five are `household_budget` 7, whose runs got the same
    dependent's note as in the perfect run. That stage's control arm moved
    as far between batches.
  - On the four covered stages: 5 of 40 against 22 of 40.
  - No other group lost in either arm. Cost +8%. The extra declared pairs
    did not crowd the note: the most any run received was two.
- **Gate 1's adversarial row caught a loose check:** it matched the
  dependent anywhere in the brief, including the import-neighbourhood line
  both arms get. It now matches rule notes only. The acted-on gate had the
  same check, and a replay shows its note was there.
- Runner: `certify(..., accept=)` and `prepare(..., accepted=)` freeze a
  reviewer's pairs into the sealed protocol. Five mutants were killed, and
  the perfect path recomputes identically for all 17 sealed case-batches.

**2026-11-05 — The description experiment stopped before sealing, and a lead
is withdrawn.** It was designed to test whether a reviewer's sentence beats
the template on `parcelpost` 5
([record](../results/rule-groups-described/README.md)).
- Its blind, tool-free describer named the same filename rule as the
  template. The stage breaks another coupling between the same files:
  billing's `groupby` relies on the manifest's line order.
- No run was made, so the cost was $0.07. The "better description" lead is
  withdrawn in PLAN §10.
- The guide now says to describe every way the files are tied.
- The runner gained a tested `described` arm, with seven mutants killed,
  for when that is worth testing.
- **A hosted CI failure was root-caused and fixed.** *Not the whole cause:
  it recurred, and the grammar download found on 2026-11-05 is.*
  - The windows-latest 3.11 advice exercise failed twice in one run, with
    attempts killed at 5515 and 5532 ms against a 5 s budget. The rest of
    the exercise ran at local speed.
  - The cause: the parent killed the worker at `seconds + 0.5` from before
    the spawn, while the worker gave `build` a fresh budget from its own
    start. A slow startup meant a bounded build was killed instead of
    returning incomplete coverage.
  - The fix: the worker now spends the parent's deadline. Replayed with a
    1 s late start, the attempt went from killed after 2.53 s to delivered
    in 2.11 s.
  - An earlier red run (`edb1f29`) was a separate, already-fixed gap: a
    harness module that wasn't yet on the architecture graph.

**2026-11-04 — No harm from certified rules where no one needs them.** The
follow-up to the acted-on run
([design](superpowers/specs/2026-11-04-rule-groups-harm-design.md),
[results](../results/rule-groups-harm/README.md)) ran the 53 stages that
run left out, once per arm: 106 runs, all completed, $15.52.
- **Harm:** no group other than a declared dependent was lost in either
  arm (0 of 53 each), and no declared file was edited where the reference
  changes none (0 of 28 each). This rules out a harm of about 20 points,
  not a small one.
- **Covered stages not chosen for their losses:** the dependent was lost
  in 2 of 20 runs in each arm, so there was nothing to gain where v3 never
  lost.
- **Cost:** +3%. The shell-path note's hook costs +66 ms a shell command,
  measured at $0. The +25% mean time is one run whose own command hit the
  Bash tool's 120 s limit.

**2026-11-04 — A certified rule is acted on: 35 of 50 dependents lost
without it, 4 of 50 with it.** PLAN §13 B, open problem 2
([design](superpowers/specs/2026-11-04-rule-groups-acted-on-design.md),
[results](../results/rule-groups-acted-on/README.md)).
- **Pilot** (12 one-stage runs, $1.63): the harness qualified. It also found
  that the note reached only agents that edit with the Edit tool. Three of
  six rules-arm runs wrote every file with Python in Bash and never saw it.
- **Repaired:** after a shell command, each changed file that a declared
  rule names gets the same note, once.
  - Gate 1 went from 0 of 5 to 5 of 5 on a shell-write replay.
  - A $0.11 real-host probe, run both ways, had the agent quote the note
    word for word in the rules arm and say NONE in the control arm.
  - The design was amended before sealing.
- **Full run:** 100 one-stage runs, all completed, $16.39. The arms differed
  only in the declarations file.
  - **Primary:** the exact one-sided stratified test gives
    p = 8.6 × 10⁻¹³.
  - **Harm:** no other group was lost in either arm. Cost was 8.5% higher
    and model time 8%.
  - **Exploratory:** every rules run did the stage's own request. All 21
    rules runs that edited only through the shell kept the dependent.
  - **Bounded:** certification was simulated as perfect, on stages chosen
    for their known losses. The other covered stages and the self-contained
    stages were not run.

**2026-11-04 — Rule groups built; three detectors tried and not built.**
PLAN §13 B, open problem 1, all at $0 under plans written before each ran.
- **Built: rule groups** (discover, certify, ground, after NVIDIA
  Auto-Ontology).
  - `ep_milestones --propose` lists file pairs that may keep the same rule.
    50 per project cover 20 of 51 never-read v3 dependents (control 11).
  - A person certifies them as multi-file milestones.
  - Only those declarations reach the agent: a pre-edit brief names the
    other files, and the end report names a declared rule changed in only
    some of its files. Neither blocks.
  - Replayed on a real loss, the brief and the end report named the file
    the agent left behind
    ([results](../results/multistage-v3/discover/README.md)).
  - Not measured: whether an agent acts on the brief.
- **Tried and not built:**
  - co-readers, 5 of 17 held out but under its in-sample bar;
  - same state, 0 of 17;
  - data flow, 4 of 51.

  On the 51 never-read dependents, shared rare tokens held at 16 of 51 in
  the top 3, against a control of 6.
- **Read:** CodeSpecWeave (arXiv 2610.40256) and NVIDIA Auto-Ontology,
  recorded in the [reading list](research/reading-list.md).

**2026-11-03 — Coding helper ($0): noise, the brief's cutoff, overhead, and a
parser defect.** PLAN §13 B.
- **Shared rare tokens are noise as a standing warning.** They would warn on
  73–88% of the self-contained stages, and about 1 named file in 60 is a
  declared dependent
  ([noise](../results/multistage-v3/convention-spike/README.md#noise-planned-2026-11-03-before-running-noisepy)).
- **Reordering the brief's importers tracks file size, not the edit.**
  Another stage's edit does as well
  ([brief cutoff](../results/multistage-v3/brief-cutoff/README.md)).
- **The arm's extra minutes are wall time**, about 33 s per stage outside
  the model ([overhead](../results/multistage-v3/overhead/README.md)). The
  "model time" label is corrected in PLAN §10.
  - The real Stop runs took a median 5.3 s.
  - A first reading put the mutation step at 16 s of a 21 s Stop. It came
    from replays that started each stage clean, and it is withdrawn in §10.
  - From the transcripts' clocks, the hooks on ordinary tool calls cost
    18.4 s of the 34.9 s gap. An Edit took 3.17 s against 0.03 s; alone the
    same hooks take 0.44 s.
  - Stop costs a median 10 s and startup 1.4 s.
  - The mutation step's result never reaches the agent.
  - **Two overhead cuts, $0.** Claude hooks on Windows no longer start
    PowerShell first (`407d749`): Claude Code runs them through Git Bash,
    seen by a hook that blocked its own prompt. `ep_check --all` no longer
    re-reads the runtime seven times; it now takes 2.13 s from 3.44 s
    (`97db162`).
  - **Paid check, $0.62:** four one-stage sessions found every hook
    processed in the plain form, and an Edit at 0.63 s against 0.96 s with
    the order controlled. A larger first-pair gap came with running first
    and is not claimed.
- **Fixed: a parametrised test id was cut at its first space.** Replays hit
  it as `test_bad_settings_are_refused[raw4-setting`, and confirmation ended
  "incomplete" in 2 of 9.
  - The ids can hold spaces, ` - ` and `]`, read from pytest 9.1.1's real
    `-rA`, `-v` and SUBFAILED output.
  - There were three product patterns: `parsers.PYTEST_NODE`,
    `PYTEST_SHORT` and `PYTEST_SUBFAILED`. A fourth, `stress.PASSED_LINE`, was
    a copy and now reuses `PYTEST_NODE`.
  - Six tests cover them. Of 9 mutants, 8 are killed; the survivor is
    equivalent.
  - Both affected replays went from confirmation "incomplete" to "passed".
  - **Not changed:** `eval/mine.py` (`NODE`) and `eval/heldout_vacuity.py`
    (`FAILED`) read ids the same way. They grade published, sealed results,
    so a change there needs its own regrade.
- **CI.** `23879e6` failed one intermittent process test. The test's helper
  counted a reaped process as alive when kill(0) answered after its `/proc`
  entry had gone. The fix was watched flipping under WSL Linux.
  `e677bde` failed
  `test_advice_delivery_exercise[javascript]` on windows-3.13 only. It had
  failed the same way on `c28971e`. The replay arm's advice worker left the
  timeout/failure message, and the attempt stayed incomplete.

  **Cause found and fixed.** The exercise began reporting each attempt's
  status and `elapsed_ms` (`09c175b`), and the next failure (`bc31298`) said
  it plainly:
  - the worker was killed at 2762 ms against its 2.5 s limit;
  - a successful one on the same runner took 1418 ms, against about 450 ms
    locally.

  Acceptance projects now give the worker the policy's maximum of 5 s
  (`f037c54`). The fix was watched flipping with a worker slowed by 2.2 s.

  **Open, for a decision:** a user who turns advice on gets 1.0 s by
  default, killed at 1.5 s. On a machine as slow as that runner, the worker
  would come close to that limit, and sometimes pass it.

**2026-11-01 — The reviewer's report, and the superpowers comparison.**
PLAN §13 A, steps 1 and 2.
- **Measured first, $0.** The pre-registered comparison regraded every v3
  stage with the held-out VACUOUS method. Superpowers alone left 1 VACUOUS
  stage of 475 resolved, against 0 of 472 with ElevenPowers: 11 of 12 cases
  tied, p = 1.0. Forward check 130/130; adversarial control 24/24
  ([results](../results/multistage-v3/vacuity/README.md)). For superpowers
  users there is nothing to reduce, so the value is the report.
- **Built: [`ep_review`](../the-guide/commands.md#ep_review--is-this-change-pinned-by-its-tests).**
  For any commit pair it says whether the change is pinned by the declared
  tests. Three runs happen in a private head worktree: at head, with the
  change undone, and at head again. With `--strength` it also lists the
  changed lines no test noticed. It has 45 tests, with pytest and
  `node --test` read both ways, and 61 mutants, all killed.
  - That count is corrected here. The commit messages of `35a3447` and
    `7c042dc` said 22 and 24; recounted, they were 20 and 20.
  - Run on two real v3 stages, it agrees with the regrade: one PINNED by 53
    tests, one NOT PINNED.
  - On the NOT PINNED stage every mutant was still killed. Its tests run
    the changed lines but cannot tell new behaviour from old, and the
    report now says so.
- **An independent review found 11 defects, all reproduced and all
  fixed.** Seven gave a wrong or misleading verdict:
  - a run importing the reviewer's checkout (editable install) read NOT
    PINNED;
  - a `--base` that had moved on was credited with its own edits;
  - a test red at head was named as pinning;
  - a module turned into a package was never undone;
  - a broken test was hidden behind "nothing would notice";
  - `-x` let a stopped run clear a change;
  - golden files were undone with the code.

  The other four: a leaked locked worktree, git hooks running, a subfolder
  project run from the repository top, and a tracked `node_modules`
  crashing the copy. The report now has 65 tests, and 40 more mutants were
  run, all killed: 9, 19 and 12 for the three groups of fixes. Groups 2
  and 3 ran without stale bytecode.
- **A mutation-harness artefact, recorded.** A mutant and its neighbour had
  the same size and were written in the same second, so the second ran the
  first's `.pyc`. This is the stale-bytecode defect `eval/heldout_vacuity`
  measured. The harness now runs without bytecode. Of the earlier runs, only
  that one pair matched, and it was rechecked by hand.
- **The reviewer study (§13 A.3, 2026-11-02, $5.23, pre-registered) found
  no measured benefit for a model reviewer**
  ([results](../results/reviewer-benefit/README.md)).
  - **Primary:** wrong lines caught 18 of 21 from the diff alone and 20 of
    21 with the report, p = 0.5.
  - **Why it could not show a gain:** the diff arm is at ceiling, and the
    location grading is not specific; the controls' own reports list the
    seeded spot in 11 of 11.
  - **The report is acted on, not ignored,** but it adds flagged lines on
    correct changes too. The reviewer asked for changes on 9 of 10 correct
    controls in both arms.
  - **Built for it:** `ep_review --max-mutants/--mutation-seconds`, and the
    report states its budget. At the default 8 mutations the seeded line
    surfaced in 6 of 11; at 32, in 20 of 21.
- **CI was red from `35a3447` to `d4f1706`, my doing.** Each new module was
  pushed before it was drawn on the architecture map, and
  `test_architecture_coverage` failed on all four CI configurations.
  Reproduced locally and fixed.
- **A third recorded intermittent CI test:**
  `test_process.py::test_sigterm_cleans_tree_in_main_thread` read an empty
  pid file (`int('')`) on Windows 3.13 at `271fd33`, a docs-only commit. The
  other three cells passed.

**2026-11-01 — Why ElevenPowers did not help, and the first repair.** A $0
diagnosis of the 31 stages where the ElevenPowers arm lost earlier behaviour
found the following:
- **27 were never detected.** In 22 of them the dependent imports no file the
  agent edited, so no import graph can reach it; in 5 more it was cut off by
  the brief's four-name limit. A $0 behaviour-diff spike would have caught only
  1 of 31: the dependents were left behind with their behaviour unchanged
  ([spike](../results/multistage-v3/behaviour-spike/README.md)).
- **4 were detected, delivered and not acted on.** The PreToolUse brief never
  appears in stream-json transcripts, but a both-ways probe ($0.46) showed the
  model receives it word for word.
- **The agent was told a false FAIL in 63% of stages.** Reading a test file,
  as in `sed -n 1,12p tests/test_x.py`, counted as an unreadable test run, and
  the startup health check failed on it.

That false FAIL is repaired: a command now claims to run tests only where a
non-reader command runs one, outside quotes. Replayed over the run's 884
recorded commands, 82 remained, and each was the agent's pytest followed by
ElevenPowers' own `ep_check`. Its receipt is the evidence, yet the hook filed
the command as unreadable; that is repaired too (`d07a9d8`). Replayed over all
2,022 Bash commands of the arm, none is now filed. See
[diagnosis](../results/multistage-v3/README.md#why-elevenpowers-did-not-help-diagnosis-of-its-31-losses-0).

**2026-10-30 — Multi-stage v3 full run: no measured benefit.** 120 of 120
conversations are comparable, superpowers 7.0.0 in both arms, Sonnet 5.5 at
medium.
- **Earlier groups lost:** 29 without ElevenPowers, 35 with it (Holm p 0.50).
- **Stale documented facts:** 43 without, 79 with (Holm p 0.50).

Both point estimates lean against ElevenPowers, and neither is significant.
ElevenPowers took 10.8 minutes of wall time per conversation against 6.5; the
model's own time is nearly equal (corrected 2026-11-03, [overhead](../results/multistage-v3/overhead/README.md)).
Total $153.40, including a stopped batch and a network-outage rerun. See
[results](../results/multistage-v3/README.md).

**2026-10-31 — Remote observations v1 (merged as PR #3).** Projects
can declare https resources their checks depend on and approve each exact URL
locally. Only explicit `ep_inputs observe` fetches them, recording the SHA-256 of
the body into bounded history. Status and PatchProof bundles read that history
offline and bracket each receipt between observations. A remote is never
reported fresh, and remote state affects no execution, reuse or binding
decision. The work also fixes `ep_inputs bind` leaving later ledger state
committable. See [validation](validation/2026-10-31-remote-observations.md).

**2026-10-30 — Multi-stage v3 full run: how it ran.** The user said go on
five replicates. Batch a was stopped about 30 minutes in: the network check
treated the word `gh` inside a grep pattern as the GitHub CLI and ended a
conversation. It was repaired (`2daad59`) and replayed over 1,046 real commands;
only that verdict changed, and no held-out breach verdict changed. All 120 slots
were sealed again as batch b. A docs-oracle defect (`grades.columns` written
with the stage's own `;` delimiter) is handled by a rule pre-registered before
batch b was read. Hosted CI met the recorded intermittent
`test_keyboard_interrupt_cleans_tree_before_reraising` again (Ubuntu 3.13, on
`a0d6193`, a README-only commit). See
[results](../results/multistage-v3/README.md).

**2026-10-29 — Multi-stage v3: twelve cases frozen; full run proposed.**
Ten more cases came from fresh authors, all rehearsed usable. Independent
reviews found ten places where correct work would have been graded wrong, and
all were fixed before the freeze. 55 of 68 quiet dependents can be reached by
searching the request's own words; that is disclosed. All twelve rehearse
usable from a fresh CRLF clone. Frozen at `8c3d7b1` (1,220 case files) and
published in the public cases repository's `v3/` folder. Proposed full run:
twelve cases, two arms, five replicates, 120 conversations, about $123, power
0.88 at the pilot rate. It waits for the user's go. Hosted CI during this work met
the two recorded intermittents again (`test_actual_encoded_runner_envelope...`,
`test_keyboard_interrupt_cleans_tree_before_reraising`). It also met a newly
seen one: `test_sigterm_cleans_tree_in_main_thread` exited 1 rather than 143 on
Ubuntu 3.13, on `7faf9d5`, a case-loader change with no process code. It passes
3/3 locally; retained, unexplained. See
[results](../results/multistage-v3/README.md) and
[journey 94](../journey/94-twelve-cases-and-ten-findings.md).

**2026-10-28 — Multi-stage v3 pilot: a go.**
Two new cases (`gradebook`, `parcelpost`) were built with declared quiet
dependents that the rehearsal proves quiet: no changed name in the dependent's
file, and the public suite still green. Four sealed conversations, $4.09, 32/32
stages qualified. Superpowers alone broke earlier behaviour on both cases, and a
blind classifier called both misses genuine. With ElevenPowers, the gradebook
miss repeated and the parcelpost one did not; the pilot is excluded from
analysis. No docs fact went stale in any arm. At the pilot's rate, twelve cases
give roughly 0.45–0.6 power, so the full run needs more replicates or a
descriptive label. Next: ten more cases from the same brief. See
[results](../results/multistage-v3/README.md) and
[journey 93](../journey/93-a-dependent-the-search-does-not-find.md).
The hosted intermittent recorded this morning,
`test_actual_producer_keeps_replay_and_native_ingress_distinct[javascript]`, recurred
on `0251191` (a plan document), on Windows 3.13 this time, with the other four cells green.

**2026-10-28 — Multi-stage v2 pilot: no real headroom.**
Four sealed six-request conversations (`access_policy`, `layered_config`;
superpowers vs superpowers plus ElevenPowers; Sonnet 5.5 medium; $3.39). Every
stage completed and qualified. Neither arm lost an earlier group. The five stale
facts recorded (2 superpowers, 3 ElevenPowers) are all oracle defects: correct
docs for choices no request stated. Changelog, protected file and test-with-fix
were kept at every stage in both arms. ElevenPowers cost 19% more and took 1.8
times the model time. The frozen go rule is met only mechanically, so the
stages are redesigned and the oracle defects fixed by a general rule before
anything more is spent. The runner allows the Skill tool, which the old tool
list lacked, so superpowers can load its skills; it was used once in 24 turns.
See [results](../results/multistage/README.md) and
[journey 92](../journey/92-the-pilot-found-nothing-to-prevent.md).

**2026-10-28 — The subscription launcher carried the user's own CLAUDE.md.**
`--setting-sources project,local` keeps user plugins out, but not
`~/.claude/CLAUDE.md`: a one-turn probe named the file, and every subscription
run until now carried it in both arms, the held-out sweep included. It holds
general working preferences, nothing task-specific. The launcher now passes
`claudeMdExcludes` through `--settings`; probes with and without it flipped,
and the project's own CLAUDE.md still arrives. Hosted CI on `9d1c4d7` (a README
change) failed one cell with a newly recorded intermittent,
`test_actual_producer_keeps_replay_and_native_ingress_distinct[javascript]` on
Windows 3.11: the replay row's advice state read `incomplete` where `generated`
was expected, and every other requirement held. The other four cells and the
previous commit passed, it passes 5/5 locally on 3.13, and its code path is
unchanged since `3f3e2e7`. Retained, unexplained. Separately, this machine's
Microsoft Store Python 3.11 fails that test locally, because
`Path.resolve(strict=True)` cannot open the app-execution alias; that is the
local interpreter, not the code.

**2026-10-23 — Multi-stage v2 built and frozen; no model run.**
Twelve independently authored six-stage cases, oracles for earlier behaviour
lost, stale documented facts and rules, a no-model rehearsal (12/12 usable from
a fresh CRLF clone) and a power simulation. Two case-review rounds and a final
code review; three grading defects fixed test-first, seven minors deferred.
Twelve cases rather than eight, because eight cannot reach significance unless
seven differ. Public cases:
<https://github.com/SatyamSingh-Git/elevenpowers-multistage-cases>. The pilot
and full run wait for the user's go. See [results](../results/multistage/README.md).

**2026-10-23 — Two $0 readings of the held-out sweep.**
Oracle gap from the sweep's records: +6.7 points ordinary, +4.2 assisted, each from
3-5 disagreeing tasks, so still unsettled. Counting only resolved and tested
candidates, best-of-3 ordinary covers 17.5% of tasks against 47.5% for a blind
assisted pick. Replaying each transcript's edits from the base commit (148 of 238
runs replay; 90 edited through the shell), 1 of 85 runs with an earlier state held
a better one than it submitted. Descriptive, not pre-registered. Hosted CI:
`4fc2f61` passed all five jobs. Two intermittents were met on the way and are
retained, unexplained: the recorded `test_keyboard_interrupt_cleans_tree_before_reraising`
(`cb03a60` one Windows cell, `e8bbe8f` one Ubuntu cell), and a newly recorded
one, `test_actual_encoded_runner_envelope_does_not_become_a_typecheck` timing out
at 30 s with no output on hosted Windows (`c0909a1` one cell, `94f5bbc` both).
It passes locally in about 2 s on Python 3.11 and 3.13, did not recur on the next
two commits, and no commit since `c0909a1` touched its code path. See
[results](../results/heldout/sweep-2026-10-22/README.md) and
[journey 90](../journey/90-nothing-better-was-left-behind.md).

**2026-10-23 — Field report: three developers on a real project.**
Recorded as told, not measured: moving from Claude Code alone, to superpowers, to
superpowers with ElevenPowers, docs were kept current about 95% of the time
(rarely before, often forgotten with superpowers alone), and fixes that broke a
dependent part of the code, met once or twice with superpowers, were not met
with ElevenPowers, which they attribute to its blast-radius check. It was
slightly slower and used very slightly more tokens. Project details and
incidents are still to be added. See [field report](field/2026-10-real-project.md).

**2026-10-23 — Held-out vacuity by arm: assisted patches far less often VACUOUS.**
On 40 independently sourced tasks from 12 Python repositories (Sonnet 5.5 medium,
240 sealed never-retried runs, analysis committed before any run), resolved
patches were VACUOUS in 74 of 88 ordinary runs (84%) and 33 of 89 assisted runs
(37%). Primary: per-task Wilcoxon signed-rank, p = 0.00017; assisted lower on 17
tasks, ordinary on 1, 13 tied, 9 dropped. Resolve rates did not differ (p = 0.625);
assisted took about 3.1x the model time and 1.4x the cost. One model, one host,
Python only, small fixes and stated frame limits: not a population estimate, and
VACUOUS measures test pinning, not correctness.
See [results](../results/heldout/sweep-2026-10-22/README.md).

**2026-10-22 — Held-out pilot: 8 of 8 runs graded; harness qualified for the sweep.**
Four corpus tasks (the first of each of the first four repositories) × ordinary and
assisted × one run, Sonnet 5.5 medium on the subscription, sealed and never retried.
Every run completed on the exact model with no closed-book breach; every assisted
run fired hooks and wrote a ledger, no ordinary run did. Both arms resolved 3 of 4
(pycparser-42db2112 unfixed in both). Of resolved runs, ordinary was VACUOUS in 2
of 3 (charset_normalizer, pyjwt: edit, no test run, no test added) and assisted in
0 of 3. Model-process time averaged 30 s ordinary and 59 s assisted; total $0.46
($0.028–$0.100 a run). A pilot of four tasks and one replicate, run to qualify the
harness and size the sweep: it is not the estimand and supports no effect claim.
See [pilot records](../results/heldout/pilot-2026-10-22/).

**2026-10-22 — Held-out corpus complete: 40 tasks rehearse clean; no paid run yet.**
Sourcing finished by the frozen rule: 40 tasks from 12 of 90 repositories tried
(cachetools, charset_normalizer, more-itertools, pycparser, pyjwt, tenacity,
uvicorn, wheel, wrapt 4 each; oauthlib 2; iniconfig, tomli 1), 909 candidates
rejected with reasons, three resumes after Windows file-handle errors that are now
handled. Rehearsing the one task that first failed found that pytest 9 prints
`PASSED` for a test whose subtests failed: grading credited an empty patch on
such a task, and mining and the vacuity probe misread them too. The readers now
count `SUBFAILED`; all 40 tasks were re-validated (three moved subtest-only tests
from preservation to fail-to-pass), and the rehearsal then passed 40/40 on every
check. Frame limits, applied before outcomes and to both arms alike: build-
generated modules, suites reading their own installed metadata, test
dependencies outside the install order, and candidates rejected only through
subtest failures (not re-mined). An independent review then found the message
forms (`SUBFAILED[<msg>]`) still unread and the runtime itself crediting such tests
(`core/parsers.py` evidence, `core/stress.py` reproductions); both are fixed, the
corpus re-validated (no fail-to-pass change; one intermittent uvicorn preservation
node dropped) and re-rehearsed 40/40. Full local suite: 2759 passed, 3 skipped.
Next: the paid pilot, 8 runs, on approval.
See [corpus](../results/heldout/corpus.json), [rehearsal](../results/heldout/rehearsal.json)
and [journey 88](../journey/88-the-harness-is-checked-before-it-is-paid.md).

**2026-10-21 — Held-out sourcing paused at 21 of 40 tasks; no paid run yet.**
The held-out vacuity comparison has its no-model harness built and tested:
closed-book per-repository interpreters, a sealed never-retry runner, a gold-patch
rehearsal and an analysis fixed before outcomes. Running it found four defects
before any spend (a text-pipe patch that could not apply on Windows, a one-way
environment check, sponsor links taken as repositories, and a disk-full crash that
truncated the first sourcing journal). Sourcing now journals atomically, resumes,
prunes non-contributing repositories and reads history to 2026-10-20. It was
stopped by request after 57 repositories with 21 tasks (charset_normalizer,
pycparser, pyjwt, uvicorn, wrapt 4 each; iniconfig 1); the snapshot,
`results/heldout/corpus-partial-2026-10-21.json`, was later superseded by the corpus.
Rerunning the same `eval.heldout_sample` command resumes after tzdata; fastapi,
interrupted, is redone. Not a corpus until 40 validate and rehearse.
See [journey 88](../journey/88-the-harness-is-checked-before-it-is-paid.md).

**2026-10-20 — Installed declared-check observation completed on both authored cases.**
At the repaired runtime (full local suite 2658 passed, 3 skipped; no-model 20/20),
one frozen Sonnet 5.5 medium Python conversation completed four turns at
4/6/8/10 groups, emitted the declared-check feedback in turn 1 with a `current`
follow-up, and used the owned runner in every turn. With attempt 3's completed
JavaScript run, each authored case now has one completed installed run in which
feedback was emitted and the owned path followed. Two conversations with startup
guidance naming the same runner: no adoption rate, causal effect or coding
benefit is claimed. Hosted Windows cells on two docs-only commits hit two recorded
intermittents, retained and unexplained. Next: the held-out benefit question,
with independently sourced cases and an ordinary arm.
See [results](../results/declared-check-closure/README.md#attempt-4-python-completed-2026-10-20).

**2026-10-20 — unittest summary read; both installed cases follow declared-check feedback.**
Python's standard `unittest` summary is now counted as test evidence (failures,
errors and unexpected successes fail; skips and expected failures are neither;
zero tests is not proof), so filtered `python -m unittest` runs can trigger
declared-check feedback. After a clean full local suite (2655 passed, 3 skipped),
all four hosted cells and a 20/20 no-model run, one frozen batch ran both authored
cases with Sonnet 5.5 medium. Each emitted the feedback in turn 1 and used the
owned runner in all four turns. JavaScript completed at 4/6/8/10 groups. Python
also graded 4/6/8/10, but its turn 4 is recorded `scope_violation`: a host
scratchpad edit outside the project made milestone impact advice raise after scope
had already been verified. That runtime defect and the harness label are fixed;
the record is kept as written. Two conversations on authored cases with startup
guidance naming the same runner: no rate, cause or coding benefit is claimed.
Next: one completed Python run at the repaired runtime.
See [results](../results/declared-check-closure/README.md#attempt-3-both-cases-2026-10-20)
and [journey 87](../journey/87-a-scratch-file-is-not-a-scope-violation.md).

**2026-10-20 — First installed declared-check feedback observation: followed, run incomplete.**
One frozen Sonnet 5.5 medium conversation on the authored JavaScript four-stage
case. In turn 2 a generic `node --test` run left the exact check unqualified, the
hook emitted the feedback, and the agent's next call was `ep_check.py --all`; the
exact receipt is CURRENT and its native follow-up `current`. Turn 3 used the owned
runner again, then timed out at its time share; turn 4 never ran (410.343
model-process seconds). An earlier attempt stopped on a host auxiliary Haiku call
under the exact-model rule; it is retained uncounted, and launches now pin the
host's small model to the protocol model. One conversation and one case: temporal
correlation, not an adoption rate or a causal or coding-benefit claim. Filtered
`python -m unittest` produces no generic evidence, so Python feedback cannot fire
yet. Next: read the standard `unittest` summary, then a completed run on both cases.
See [results](../results/declared-check-closure/README.md#installed-observation-2026-10-20).

**2026-10-19 — Declared-check completion closure delivered, no-model.**
The completion report lists every configured exact declaration as `CURRENT`,
`FAILED`, `STALE`, `ABSENT` or `INCOMPLETE` beside the unchanged verdict; a
generic filtered pass no longer hides an exact gap. Declared-check feedback
leaves three separate hashed observations: intent, a native emission recorded
only after a supported context field was flushed, and a later exact receipt
from the same session that itself postdates the emission. The report labels
them *model consumption unproven*. Owned runs print their attempt digest, so the
path the feedback recommends is observable; those links stay apart from native
receipt history and never count toward health or installed acceptance.

The no-model launcher exercise qualifies 20/20 cases across five hosts,
Python/Node and replay/native. The affected groups pass 610 tests. The full local
suite has 2629 passed and 1 failure caused by a repository-local temporary
directory. Hosted cells at the repaired commit pass where finished. A fresh review
found four defects after the first push, including a CLI crash that reached `main`
for two commits; each was witnessed failing and then fixed. No model was run, and
no adoption, comprehension or coding benefit is claimed.
Next: an installed session observing whether the agent takes the owned path after
feedback arrives, with every non-adoption retained.
See [results](../results/declared-check-closure/README.md),
[validation](validation/2026-10-19-declared-check-closure.md) and
[journey 86](../journey/86-a-gap-is-visible-at-done.md).

**2026-10-17 — Generalized workflow feedback and guarded report reads delivered.**
Completed generic verification now offers bounded owned-runner advice when
the corresponding exact declaration is absent, stale or incomplete. Current
exact failures and unfinished callbacks retain their existing distinctions;
advice runs no command and creates no stronger receipt. Human source-backed
reports share fresh opening/closing inspection, refusing green text after
late source/configuration movement, incomplete scans or deadline exhaustion.

All four current-source hosted cells pass full suites and actual no-model
acceptance artifacts. The local affected group passes 162 controls and the
named audit passes 107; counts overlap. Other named gates, actual Python/Node
runner exercises, sixteen reference snapshot regrades and all five rendered
architecture views pass. Five-to-two report scans and about 0.63→0.28–0.29
second local component medians do not establish whole-workflow speedup. A
one-receipt report adds a closing scan instead: one becomes two.

One fresh Sonnet 5.5 medium JavaScript conversation completed all four turns, with 4/6/8/10 independently recorded cumulative passing groups and 166.434 model-process seconds. The fresh JavaScript acceptance retains 0/4 qualifying owned turns; installed adoption remains incomplete. Both exact declared milestones were CURRENT after turns 1, 3 and 4, STALE after turn 2, and CURRENT at the end. It has no comparison arm and establishes no coding-quality or model-speed advantage.

The earlier comparison stays two correctness ties with higher assisted
times, Python 4/4 and JavaScript 0/4 owned adoption at its own producer.
Next: close the remaining installed declared-check/advice-consumption loop
before another benefit comparison. Independent longitudinal sampling, total
overhead and remaining host/language acceptance also stay open. See [results](../results/workflow-checks/README.md), [validation](validation/2026-10-17-workflow-checks.md) and
[journey 85](../journey/85-a-result-needs-the-right-check.md). Entries below retain their dated producers and next-step context.

**2026-10-17 — Matched four-stage comparison completed: two correctness ties.**
All four Sonnet 5.5 medium conversations complete sixteen turns and qualify for
outcome comparison. All trajectories pass 4/6/8/10 groups, with no observed
regressions; sixteen exported source snapshots independently reproduce.
Assisted model-process time is higher in both cases: 2.34× Python, 1.90×
JavaScript. Python qualifies owned-runner adoption in 4/4 turns and leaves its
declared milestones CURRENT. JavaScript qualifies 0/4 and leaves both exact
milestones STALE despite a fresh generic passing task receipt. That pair stays
in the comparison. No coding-quality or speed improvement was observed.

Twenty focused no-model controls passed. Runtime and frozen harness bytes remain
unchanged from the separately qualified source; this is not a fresh full-suite
claim. Earlier installed failures, controlled successes and the unexplained
advice CI incident keep their own records. Next: no-model diagnosis of the
JavaScript declared-check gap and native/hook overhead, then a generalized repair
if justified. Further benefit experiments need independently sourced longitudinal
cases and frozen sampling, not harder replacements tuned against these results.
See [findings](../results/matched-workflow/README.md),
[validation](validation/2026-10-17-matched-workflow.md) and
[journey 84](../journey/84-a-tie-is-still-a-result.md). Entries below are dated
history; their earlier next-step statements do not override this status.

**2026-10-17 — Readable runner guidance and owned declared-check batches qualified.**
Explicit new verification tasks receive bounded advice even without edits or
inferred coding claims. Readable arguments accompany executable commands.
`ep_check.py --all` runs declared properties under one owner and deadline while
retaining independent receipts, failed checks, unrun selections and drift guards.
Advice launches nothing; filtered rechecks, off and continuation behavior remain.

Current qualification: **all four hosted cells passed their full suites**, alongside 107 local audits. Local disjoint coverage retains 2,557 passes/4 skips across two environments; the original full invocation remains a diagnosed, repaired setup failure, not a fresh single full-suite pass. Two fresh Sonnet 5.5 medium conversations retain **2/2 installed acceptances**, using 212.329 model-process seconds in total. All previous negative trials remain unchanged at their own producers. These authored cases do not establish a causal coding-quality advantage.

Next: prepare a fresh comparison batch at this qualified producer using the unchanged frozen requests/oracles, then run the matched multi-stage outcome comparison as a separate experiment, with all scheduled stages, both arms and adverse/incomplete outcomes retained.

See [plan](superpowers/plans/2026-10-17-declared-check-adoption.md), [validation](validation/2026-10-17-check-adoption.md) and [journey 83](../journey/83-one-entry-point-separate-receipts.md).

**2026-10-17 — Repaired-runtime installed requalification completed; zero of two qualify.**
Two newly approved Sonnet 5.5 medium conversations completed all six turns with
no API fallback or retries, using 94.763 model-process seconds for Python and
47.005 for JavaScript. Both preserve protected inputs, pass the independent
arithmetic check and now have three distinct task identities. Python records
owned receipts on initial and recovery turns, but its dependency failure stays
stale. JavaScript uses compound ordinary commands throughout and retains no
qualifying receipts. Original failures remain separately retained.
The repaired source still has 2,519 local passes (3 skipped), all four hosted
cells and 107 audits. The two requalification allowances are consumed; no
further conversation or larger comparison is approved or run. Next reproduce
and improve bounded runner guidance/adoption during ordinary verification and
tasks with no edits, without treating shell trailers as owned child evidence.
The independent outcome comparison remains blocked; no new coding-quality
advantage is established.
Main delivery `366048d` and published architecture byte identities are verified;
see the [delivery record](../results/installed-multistage/repaired/delivery.json).
See [guide](../the-guide/installed-multistage.md), [journey 82](../journey/82-a-workflow-needs-a-native-trial.md) and [validation](validation/2026-10-16-installed-multistage.md).

**2026-10-16 — Reliable Declared-Check Execution v1 qualified.**
The explicit [runner](../the-guide/declared-checks.md) selects an effective declared
property and saves the actual child result even when an outer shell exits zero.
Durable provisional receipts, task ownership and before/after qualification reuse
the existing runtime. Startup, recheck and completion guidance expose the CLI.
Actual Python/Node controls retain independent milestones and missing-input refusal;
five synthetic host callbacks do not replace owned failure evidence. They are not
installed acceptance. The original Windows advice CI cause remains open after
successful repetitions with retained diagnostics. See [validation](validation/2026-10-16-declared-check-execution.md).
Qualification: 2,458 local tests passed with three skips; all four hosted cells,
107 named audits and five rendered architecture views passed. Main delivery and
published-body identities are retained in the dated validation record.
Next: ordinary installed adoption and independently graded multi-stage benefit.

**2026-10-15 — command-scoped witnesses and shared collection qualified.**
Complete command maps retain independent receipt, milestone and PatchProof
execution evidence, including when an unused witness is unavailable. Every
declared check remains required. Shared external opening/closing reads and late
guards keep gaps explicit. 2,417 local tests passed, 3 skipped in 3663.14 seconds.
All four hosted cells, actual scoped/broad
protocols and artifact acceptance passed, with named audits and independent gates.
The first failed full candidate and its formatter/probe repairs remain recorded.
The two approved Claude conversations established native task transitions and
retained independent milestones; echoed shell trailers prevented exact failure
attribution. Installed acceptance remains partial at the recorded earlier runtime.
See [qualification](validation/2026-10-14-command-input-scopes.md) and
[journey 80](../journey/80-one-input-should-not-expire-every-check.md).

Delivery is verified on main and the published architecture. The final closure
preserves the qualified code and map bytes; automatic main CI repeats remain
separate from the successful final-code qualification.

Next: safe exact invocation in installed workflows and broader behavior
preservation. Further producers, remote observations and live PR/fork transport
remain separate. Earlier per-command/read-multiplication notes below describe
past deliveries; scopes and nested sharing are now implemented and qualified.

**2026-10-13 — External Input Witnesses v2 delivered and qualified.**
Ordinary identified native receipts, completion-owned verification, confirmation
and reuse, retained milestones and public views now share selected approved local
input qualifications. Actual unrelated Python/Node projects pass the seven-state
drift/failure/repair/incomplete/recovery protocol, with source/HEAD/environment
unchanged during the independent dependency fault. Inspection is read-only and
ordinary export shares two selected-target reads. Five synthetic host adapters
are exercised; no fresh installed-session or causal coding-benefit claim.
One final review exposed five Important defects; the first repair group passed
74 tests including all 18 regression controls; the broader affected-path group
passed 91. The final local suite passed 2,357 tests with 3 skips in 3,606.33
seconds. All four final-code hosted cells and artifact acceptance passed,
alongside named audits, independent grader/source reproduction, doctor, stdlib
imports and all five rendered architecture views. Delivery uses a normal main
fast-forward with unchanged qualified runtime bytes. See
[qualification](validation/2026-10-13-external-input-sessions.md) and
[journey 79](../journey/79-a-pass-needs-its-before.md).

Next: qualify broader adoption and behavior preservation. Further producers,
per-command selections, remote observations and live PR/fork transport remain
separate work. Deferred operation cost: native-only PatchProof bundles can still
collect selected targets eight times; monotone native-ID filter collisions
conservatively leave attempts incomplete.

**2026-10-13 — External Input Witnesses v1 delivered and qualified.**
Project-owned literal selections and explicit private root approval add bounded
file/tree observations to PatchProof execution, reuse and read-only evidence.
Actual Python/Node controls show unchanged reuse, independent dependency failure,
required rerun and missing-input refusal. One review exposed five Important
defects; all seven regression checks passed after one repair pass. 2,236 local tests passed, 3 skipped, in 3056.55s.
All four final-code hosted cells and actual artifact transport passed. Named
audits, independent grader/source reproduction, doctor, stdlib imports and all
five rendered architecture views passed. Qualification is recorded in [qualification](validation/2026-10-13-external-inputs.md).
See [usage](../the-guide/external-inputs.md).

Next: qualify broader end-to-end adoption and behavior preservation before claiming
coding benefit. Native passive/milestone witness adapters, additional producers,
per-command input selection, remote observations and live PR/fork transport remain
separately scoped work. No new model or installed session was launched.

**2026-10-13 — GitHub evidence presentation delivered and qualified.**
The reusable cloud Action and portable CLI expose exact declared subjects,
unchanged receipt states, coverage gaps and canonical public bundle hashes.
Actual command controls and hosted summary/upload/download acceptance passed;
three independently reproduced review defects were repaired. Presentation runs
no project check, installation or model and export success is informational.
The latest main repeat revealed a distinct Windows cached-return-code race;
an original-handle wait repaired it within the existing cleanup deadline.
Expanded thirty-round controls passed in all four hosted cells. Earlier
unrelated cleanup/launcher/SQLite causes remain open.
See [guide](../the-guide/patchproof-github.md) and [qualification](validation/2026-10-13-github-evidence.md).

Next: declared external-input/dependency/environment witnesses for conservative
receipt reuse, with independent drift controls. Additional producers, live
PR/fork transport, current-runtime installed qualification and causal coding
benefit remain independent work. No fresh coding comparison or installed session.

**2026-10-12 — explicit PatchProof verification delivered and qualified.**
Read-only plans preserve required commands; separate explicit execution retains
incomplete attempts, exact-head/input/configuration/policy/producer/environment
associations and conservative latest-result reuse. Explicit rerun refreshes
unobserved external inputs. Deadline launch/reap and cancellation handoff
defects were reproduced and repaired. All five review findings, 2,129
local tests, 107 audits and four final-code hosted jobs passed. Earlier
cleanup/launcher/SQLite incident causes remain open.
See [guide](../the-guide/patchproof-verification.md) and
[qualification](validation/2026-10-12-patchproof-verification.md).

Next: read-only GitHub evidence presentation. Additional producers,
external-input witnesses, current-runtime installed qualification and causal
coding benefit remain independent work. No fresh coding comparison or installed-host session.

**2026-10-12 — PatchProof impact integration delivered and qualified.** Optional `--impact`
joins fresh compatible graph snapshots to exact patch/report inputs, explained
consumer paths and focused/fallback/support test candidates. Input association
and semantic completeness remain separate; recommendations never become passing
receipts or safe exclusions. Review repairs, 2,088 local tests, 107 named audit probes and all four hosted
jobs passed. The first Windows 3.11 host-launch timeout remains retained; its
identical-code retry passed without a launcher change. See [guide](../the-guide/patchproof-impact.md).

Next: explicit bounded verification planning/execution, then GitHub presentation.
Other graph/contract producers and broader installed qualification remain open.
No new model run or causal coding-benefit claim. POSIX interrupt cleanup and the
initial Windows 3.11 quoted-launch timeout remain unexplained; successful
qualification must not be described as repairs. Investigate execution reliability
before extending automatic command execution.

**2026-10-12 — declared OpenAPI contract observations delivered and qualified.**
The first PatchProof contract adapter uses pinned oasdiff 1.33.0 against
project-declared committed JSON/YAML specifications. Validation precedes
comparison; producer/input/configuration hashes, limits and retained
incomplete outcomes remain explicit. Exports freshly inspect saved receipts
without launching the checker. See [guide](../the-guide/contracts.md) and [design](design/patchproof-openapi.md).

Full local regressions, 107 named audit probes and all four hosted jobs passed;
see [dated qualification](validation/2026-10-12-patchproof-openapi.md). Three Important review findings
were reproduced and repaired in one pass; no new installed/model run.

Next: compatible ImpactGraph enrichment. Other producers, custom policies,
multi-file specs and broader explicit verification remain independent work.
The completed main CI for PatchProof v1 passed all four jobs. Earlier
installed cells and unresolved cleanup/SQLite observations remain dated;
this new runtime is not installed-session requalification or coding benefit.

**2026-10-11 — PatchProof v1 delivered and qualified.** Exact
committed base/head and full-tree pair identities now wrap existing schema-1
reports with scoped input associations, missing declared checks and explicit
compatibility gaps. The standalone CLI runs no checks or model calls. Dirty,
hidden-index, linked or moving inputs cannot qualify clean committed binding.
See [design](design/patchproof-v1.md) and [guide](../the-guide/patchproof.md).
Local regressions, named audit probes and the corrected four-job hosted matrix
passed; see [dated qualification](validation/2026-10-11-patchproof-v1.md).

Two Claude Code installed language cells succeeded at the ordinary-session
runtime fingerprint `efba988bc33dd96198305a6b77777764a6b2c81e338eefe58d38b4ee97bcfe4e`.
They remain historical successes after this runtime change, not fresh PatchProof
acceptance. Eight other cells, current-runtime requalification, advice consumption
and causal coding benefit remain open. The prior intermittent Linux descendant
cleanup CI failure remains unexplained; the following main CI run completed
successfully. Hosted Windows queue-reference controls also returned SQLite
locking errors in the initial v1 matrix; an instrumented local reference
passed, so that cause remains open. Do not describe later green runs as
demonstrated repairs of either incident.

Next extension: one real contract receipt adapter and compatible
ImpactGraph enrichment, with legitimate/incompatible/stale controls. Explicit
bounded verification and GitHub presentation follow after those interfaces.

**2026-10-11 — ordinary-session identity and pytest scope repairs.** Nonempty
prompts now open a task even without a coding claim. Clearly new subjects get
isolated evidence; continuations retain the original subject and classification.
Known pytest option values, including warning filters containing `::`, are
separate from targets; real files/nodes/selectors stay scoped and unknown options
carry an explicit scope qualification. Queue-grader setup completes before
competing claims start, preserving the concurrency assertions and deadlines.
The original Windows job passed on rerun; its initial failing scenario remains
unknown. Actual launcher rehearsals now support ordinary prompt callbacks without
controller-seeded task IDs. Two approved Sonnet 5.5 medium subscription sessions
now qualify Claude/Python and Claude/JavaScript: 12/12 acceptance checks each,
native pass/fail/incomplete capture and emitted advice with a current follow-up.
These are 2/10 installed cells, not coding-benefit evidence. The final local
suite passed 1,985 tests with 2 skips; all four hosted jobs passed at `8996170`
after one failed-job rerun. The initial Linux process-cleanup failure remains
recorded and unexplained. See [observations](../results/ordinary-session-evidence/README.md).
Final delivery checks are recorded in [the milestone validation](validation/2026-10-11-ordinary-session-evidence.md). Previous coding
comparisons remain ties; none of these repairs establish causal coding benefit.

**2026-10-11 — first installed acceptance cell, with advice emitted.** Three
real Claude Code 2.1.292 sessions ran the prepared claude/python advice exercise
(Sonnet 5 high, $1.44 including probes). The third reached acceptance `passed`:
pass, fail and incomplete outcomes captured natively, every check met, and
advice emitted 3/3 with one subsequent matching native receipt. Two runtime
defects surfaced on the way. A Bash call past its tool timeout is moved to the
background and reported with no exit code; it was recorded as a complete pass
and is now unfinished (`82b67e6`). And a prompt that opens a new subject without
an inferable claim gets no task id, so nothing links: the first session began
"Read EXERCISE.md" and stayed waiting throughout; this was repaired in the ordinary-session milestone above. One historical cell of
ten; model consumption of advice remains unproven. See
[results](../results/advice-delivery/installed-2026-10-11/README.md) and
[journey 71](../journey/71-one-cell-of-ten.md).

**2026-10-11 — untested behaviour claims are qualified.** Replaying two
test-less `bug_fixed` runs from the reverted-tree sweep through the current
runtime reached plain VERIFIED: `test_added` is met by any passing test covering
the changed file, and `feature_added` at low/medium risk asks only for a green
suite. Both claims now carry a stated qualification on every met check when no
touched test file still declares a test; the status is unchanged (reported, not
refused, per §5.12) and refactors are exempt. Found then, and repaired in the ordinary-session milestone above: the parser
reads a `-W filter::Name` value as a test node id, so a broad run with a warning
filter counts as scoped and cannot meet `suite_green`. See
[journey 70](../journey/70-verified-is-not-tested.md).

**2026-10-10 — reverted-tree discrimination and runner provenance.** Run
manifests now record pytest/ruff/mypy through the harness interpreter, node/npm
and the installed package set; before this, 18 of 22 corpus base trees could not
be re-collected today and nothing recorded why. `eval/reverted.py` re-runs
agents' recorded passing pytest checks forward on base+patch and adversarially
on the old source carrying the patch's tests. Across all 106 saved ledgers, 101
checks from 68 bundles: 40 discriminate, 8 are vacuous and 53 do not reproduce
today (missing `hypothesis`/`freezegun`, pytest 9.1.1). Seven of the eight
vacuous checks come from patches with no test; 1 of 41 where the patch carried
tests. All runs predate toolchain recording; the classified checks come from 14
tasks; no model was called.
See [results](../results/reverted/README.md) and
[validation](validation/2026-10-10-reverted-evidence.md).

**2026-10-08 — observable advice delivery.** Optional milestone advice now
distinguishes worker-generated context, a native launcher flushing supported
context, and subsequent exact matching native check outcomes. Readiness joins
task, startup session, wiring generation and runtime with fresh receipts. Only
fully visible, untruncated command recommendations qualify. Optional moving or
damaged state affects its own view; required health and completion gates remain
separate. Bounded hashes retain no context or command bodies. Model-free actual
Python/Node commands exercise five hosts in replay and synthetic native modes.
Fresh installed advice qualification, model comprehension and causal coding
benefit remain open; earlier installed correctness ties are unchanged. See
[guide](../the-guide/advice-delivery.md), [protocol](design/advice-delivery-observations.md), [observations](../results/advice-delivery/README.md) and [validation](validation/2026-10-08-advice-delivery-observations.md).

**2026-10-08 — literal native command qualification.** The shared runtime now
recognizes one literal project-directory wrapper around an exact declared check,
retains raw and configured identities, and preserves failed/incomplete latest
attempts across milestone history and reuse. Targeted checks retain their scope;
ambiguous drive-relative and parent-traversal paths are excluded. Twenty-four
actual Python/npm process controls through cmd and Git Bash qualify the local
capture capability. No model calls or fresh installed sessions ran; original
staged comparison archives remain unchanged. Next qualify installed capture and
observe advice consumption before another causal benefit comparison. See
[guide](../the-guide/command-capture.md),
[observations](../results/native-command-recognition/README.md) and
[validation](validation/2026-10-08-native-command-recognition.md).

**2026-10-08 — installed staged preservation comparison.** Four approved
Sonnet 5 medium subscription sessions completed eight resumed requests on two
authored systems. All stage-one outputs pass 6/6 independent groups and all final
outputs pass 8/8 under corrected checks: two correctness ties and no demonstrated
coding gain or speedup. Total observed host execution was 541.873 seconds within
the approved 1,920-second cap. Native startup/prompt/edit/completion and five
worker attempts were observed, but exact declared-command links were absent for
`cd PROJECT &&` wrappers. Completion-created current milestone receipts do not
qualify native command capture. Original producer grades/protocols are preserved
alongside source-checked corrected regrades; no extra model call was used.
Advice stays opt-in; default activation and end-to-end benefit remain open.
See [protocol](design/behavior-preservation.md), [observations](../results/behavior-preservation/README.md) and [validation](validation/2026-10-08-behavior-preservation.md).

**2026-10-07 — bounded optional milestone advice.** Shared saved-edit callbacks
now deliver bounded exact-check context after explicit project opt-in, with
isolated worker deadlines, atomic reservations, deduplication and task budgets.
Declared file relationships cover known process boundaries without executing
them. Three sealed upstream snapshots recover six selected required leads;
four cross-reference leads remain unknown after unsupported negative labels were
withdrawn. All static reports are incomplete. Eighteen paired report reads add
median 947.254 ms; 135 replay launcher processes show no nonzero exits or
duplicate advice, with median added 1282.703 ms. Installed Claude startup was
observed without a prompt; installed advice cost and coding benefit remain open.
Advice stays opt-in and creates no new gate. See
[design](design/milestone-advisories.md),
[observations](../results/milestone-advisories/README.md) and
[validation](validation/2026-10-07-milestone-advisories.md).

**2026-10-07 — explained milestone rechecks.** Delivered explicit exact-command
grouping, preserved per-milestone evidence, direct/dependency/fallback priority,
bounded explained reasons and compatible byte-derived scan identities. All
fallback checks remain visible. The six authored projects record 36 actual runs
(30 passes, six assertion failures), 5/6 known required relationships and no leads
to six labelled unrelated references. The subprocess relationship is missed and
kept as fallback. Paired small-project reads add median 82.05 ms; native/large
repository cost and incremental coding benefit remain open. Automatic integration
is deferred. See [results](../results/milestone-rechecks/README.md) and
[validation](validation/2026-10-07-milestone-rechecks.md).

The 2026-10-06 delivery below subsequently passed all four hosted compatibility
jobs and was fast-forwarded to main at `1009532`; its integration gate is complete.
The following dated observations retain that delivery's original test counts.

Reviewed **2026-10-06**. ElevenPowers remains a research prototype. All five hosts
share project-independent onboarding, command discovery, repository evidence and
verification. Claude Code, Codex, Gemini CLI, Cursor Agent and GitHub Copilot CLI
have reversible project wiring; the four additions also have portable bundles.
This delivery does not establish improved patch outcomes.

The milestone-verification delivery passed **1,694 local tests with 2 skips**,
the host doctor and four independent grader controls. All five architecture views
rendered at 126 nodes / 289 edges; 411 local documentation links and 34 published
artifact digests were checked. That delivery subsequently passed hosted exact-head compatibility and main
integration; see [delivery validation](validation/2026-10-06-milestones.md).

The architecture page's [Planned view](https://satyamsingh-git.github.io/ElevenPowers/architecture/#planned)
now gives contributors forty-one expandable entry points into unfinished delivery,
research, conditional extensions and proposals. Cards link to the current
sources, identify acceptance criteria and suggest a small first contribution.
This is contributor navigation; the product's unmet exits below remain open.

ImpactGraph now supplies explicit fresh CLI/API queries with typed provenance,
reverse witness paths and candidate tests. The independent API/worker fixture
rejects a seeded boundary fault and accepts equivalent code. Larger-project
acceptance now includes a frozen three-project corpus, an optional TypeScript
compiler and actual offline Python/Node coverage conversion. It found 31/31 known
consumer references and 23/26 known test references across 24 cases, with no
declared negative hit; unlabelled leads remain unknown. Both old and final graph
selections detect 5/6 qualified faults, below the proposed 90% exit. The missed
process test and broad candidate sets keep automatic integration open. This does
not establish improved agent outcomes. Those earlier outcomes remain at
[real-project validation](validation/2026-10-04-impact-acceptance.md).

The relevance repair now recognizes literal Python dynamic imports and
test-context default pytest fixture relationships. Known test recovery improves
from 4/12 to 11/12 valid new symbol-query references (held out 2/6 to 5/6);
the reused prior corpus retains 31/31 consumers and finds 24/26 tests. One
mistaken test/consumer reference is separately withdrawn, with original labels
and raw grades preserved. The conservative set stays available beside focused,
fallback and support groups; six valid references have focused witnesses.
Three actual fault/control attempts qualify after a separately identified
pytest assertion-format correction: repaired recommendations detect 3/3 versus
0/3 old. One fault is reused, two newly authored; this is selection evidence,
not a new coding comparison. Subprocess CLI links, framework/plugin behavior,
unlabelled breadth and native cost keep automatic integration open. See
[relevance validation](validation/2026-10-04-impact-relevance.md).

Optional milestone verification is now delivered: strict project-owned behavior
declarations, bounded cross-task receipts in the atomic ledger, a separate fresh
read-only view/CLI and an additive portable report. Optional impact paths stay
informational. The actual three-stage Python and unrelated Node exercise ran 18
checks: 15 qualified passes and three assertion-fault rejections. Earlier evidence
survives task changes, becomes stale after edits, records fresh failure, and becomes
current after repair/equivalent checks. Native broad scopes expire on unrelated
source additions; narrower attribution is a separate controller control. This
does not establish coding benefit. See [guide](../the-guide/milestones.md),
[results](../results/milestone-verification/README.md) and
[validation](validation/2026-10-06-milestones.md).

## Shipped and exercised

| Capability | Delivered behavior | Evidence boundary |
|---|---|---|
| Selected external inputs v2 | Explicit root approval and bounded local file/tree witnesses qualify ordinary identified native, owned and explicit receipts, reuse and retained milestones | Actual unrelated Python/Node drift/refusal/recovery; synthetic five-host callbacks; missing identities and legacy provenance stay incomplete; no complete environment or installed-session/causal benefit claim |
| Milestone verification | Optional strict declarations, latest cross-task aggregate receipts, separate current/fail/stale/incomplete/absent view and informational impact leads | 18 local authored attempts qualify; broad native invalidation, explicit user scopes and unsigned observations remain limits; automatic completion and coding benefit stay open |
| ImpactGraph | Fresh Python literal imports, calls and context-bound default pytest fixtures; optional grammar/compiler JS/TS; declared/observed paths; focused/fallback/support tests and separate history | 11/12 new valid test refs, 6/12 focused; corrected authored-fault detection 3/3 versus 0/3 old. Partial oracle, subprocess/custom collection/source maps/runtime dispatch/native cost remain gaps; no safe exclusion or automatic integration |
| Repository selection | Git-aware tracked/untracked inputs, inherited ignores, nested boundaries and project exclusions | Supported source extensions and named dependency files; excluded inputs are outside the fingerprint |
| Scan coverage | Explicit file/byte/deadline/unreadable-input diagnostics | Default 20,000 files and 256 MiB; filesystem operations are not a hard wall-clock guarantee |
| Command receipts | Exact configured/discovered commands; complete pass, complete fail and incomplete execution | Opaque wrappers retain command-level evidence; transport success/prose alone cannot prove process success |
| Five-host onboarding | Ownership-preserving setup, explicit or unambiguous auto host selection, command/environment discovery and readiness actions | Host trust/policy remains under the host; custom/ambiguous manifests need overrides |
| Callback activation | Waiting, received, processed startup, errors/history, changed wiring and removal | Launcher observations only; replay excluded; callbacks are not sender authentication |
| Fresh staged project health | One fresh report view; native startup/edit/capture/completion, every declared command's aggregate outcome, progress and read-only optional metadata | Ten-second cooperative default, 120-second maximum; unresolved current callback errors, corrupt/moving state and incomplete coverage cannot pass `--check` |
| Versioned native reports | Bounded runtime identity, explicit installed-version probes, whitelisted captures and ten-cell matrix | Dated unsigned observations; duplicate, changed and incomplete histories cannot pass; full installed acceptance is 1/10 (claude/python, 2026-10-11) |
| Read-only performance | Every attempted repeated health read retained; finite source/timing checks and separate callback/command history | Descriptive local samples, cooperative deadline; no universal speedup or task certification |
| Subscription coding pilot | Frozen original task, independent 16-check grader, exact requested models/medium effort and eight equal-budget journals | Initial pilot inconclusive due policy/activation/quota; no product benefit established; local separation is not an OS boundary |
| Controlled completion comparison | Two original cases, eight actual Claude subscription runs, neutral before/after Stop snapshots and independent grades | All first/final candidates 16/16; three treatment receipt refreshes; no patch-correctness gain; wrapped baseline verification may be unobserved |
| Fixed-patch test review | Immutable source/existing tests, eight subscription reviews, portable archive and all twelve corrected local regrades | Both arms detect five formerly missed meaningful Jinja2 faults; four ties; no incremental benefit; Click F03 mixed failures/setup is separately corrected in all three arms |
| Hard interacting comparison | Four synthetic repairs, 94 frozen groups, all 16 single-fault controls rejected, every-attempt archive and separate visible/shutdown audit | Seven of eight Sonnet 5 medium slots completed; three complete pairs tied; three fresh receipts; interrupted cache code fails a supplementary probe; no coding gain or established speedup |
| Native acceptance workflow | Explicit new disposable Python/Node repository, owned wiring, immutable contract and current pass/fail/incomplete history qualification | Preparation launches no host; local unsigned observations and operator versions do not establish authenticated or cross-version compatibility |
| Native patch attribution | Bounded pre/post target content comparisons; dirty/non-Git files, add/delete/move | Stable task/session/call/input required; target coverage cannot prove absence of unrelated side effects |
| Missing callbacks | Pending coverage visible in status/readiness; completion reconciles missing post-events; eviction uncertainty persists | Interrupted/missing/unsafe/budget-limited observations stay UNVERIFIED even with passing tests |
| Completion checks | Missing/stale checks in guide/strict; same commands deduplicated; receipts persist immediately | Off remains passive; one shared 480-second work budget and 300-second command cap |
| Process lifecycle | Windows Job containment, POSIX process-group cleanup and 8 MiB combined capture limit | Deliberate group escape and abrupt SIGKILL are outside cleanup guarantees |
| Durable progress | Project ownership, atomic short ledger writes, running/deferred/interrupted journal | Journal and activation are diagnostics, never proof of command success |
| Portable verification report | Local Markdown/versioned JSON, qualified claims, latest receipts, freshness, coverage and saved strength findings | Read-only, unsigned; no active claim or incomplete coverage stays UNVERIFIED; findings never alter verdicts |
| Changed-region test strength | Optional Cosmic Ray/Stryker producers, Git hunks/function targets, full-span containment, file/function rotation, command-only reports and legacy reads | Informational; default 60 seconds/8 attempts/15 seconds per command; deleted behavior, budget gaps and parse failures stay incomplete; better relevance does not establish coding benefit |

See [onboarding validation](validation/2026-10-01-live-onboarding.md),
[platform guide](../the-guide/platforms.md), and [journey 50](../journey/50-project-readiness.md).
Historical delivery counts remain in the [validation index](validation/README.md).

## Real-project acceptance

Snag is an acceptance repository, not a runtime special case. Its own manifest
discovered `npm run ci`, `npm run typecheck`, `npm run build` and `npm run lint`.
Read-only selection covered **4,418 files / 81,841,401 bytes** before setup and
**4,417 files / 81,841,184 bytes** afterward, with complete selection coverage.
These are selection measurements, not complete content-fingerprint timings.

Ownership-preserving project setup installed Claude and Codex hooks. An installed
**Claude Code 2.1.281** session delivered and processed SessionStart without a
prompt/model call. Claude activation is active; Codex is configured and waiting.
No business source or Snag branch was changed.

The actual external **`npm run ci` exited 1: 14/15 checks passed**. Its production
dependency audit reported five unexcused high-or-critical package findings:
electron, mailparser, next, nodemailer and undici. The check was not bypassed.
An explicit diagnostic relay recorded the real result as **complete/fail**, with
complete source coverage; it did not mark Codex active. This is separate from
capturing CI through an installed host's native command events.

## Remaining readiness limits

- Versioned live sessions on Codex, Gemini CLI, Cursor Agent and Copilot CLI remain open.
- Claude 2.1.287 now has observed startup/edit/exact fail/pass/completion and fresh pipeline health; intentional incomplete execution remains unqualified, so full native acceptance remains open on all hosts.
- A full native-host Snag command receipt and normal-session latency measurements remain open.
- Snag's dependency audit must be resolved in that project before its full CI is green.
- Unknown tool input/result envelopes, missing identities/events, unsafe paths and budgets remain explicit gaps.
- Cursor/Copilot normal completion has no ordinary report field; use the stored status.
- Per-test dependency invalidation, mutation-based runtime coverage and improved outcome claims remain outside this delivery.
- The prior Linux proc-read probe race was fixed; the historical intermittent five-second descendant-survival assertion has no established runtime cause.

## Portable report acceptance

`ep_report.py --project PATH` exports Markdown by default, or JSON with
`--format json`. It reads fresh source and explicit-path inputs in one scoped
view, preserves evidence qualifications, and shares a cooperative deadline and
project scan budgets. Known credentials are scrubbed and project-root text is
substituted. Prompts, transcripts, outputs and receipt details are excluded.
Saving requires `--output`; replacing a file requires `--force`.

The actual Snag export records revision
`1906da4576f29b02131ff50a29204529b8bcbb5e`, complete selection of 4,417 files /
81,841,184 bytes, and a fresh **complete/fail** `npm run ci` receipt under the
same account/ignore policy as the original relay. Overall task state is
**UNVERIFIED** because no active claim is recorded. No project command was run
to generate it. See [report validation](validation/2026-10-01-portable-report.md)
and [journey 51](../journey/51-receipts-another-person-can-read.md).

## Next readiness milestone

Literal invocation capture is now implemented and locally exercised. Next
qualify it in an installed session and observe whether edit context reaches the
agent; broaden supported syntax only when an independently reproduced gap
justifies it. The first
installed staged comparison recovered callbacks but no exact receipt links for
wrapped commands, and both correctness pairs tied. Keep command identity,
unknown scope and fallback checks explicit; qualify independently justified
larger-project references before default activation. Any further matched
comparison needs a specified opportunity to improve an actual missed regression,
with equal ordinary verification and independent preservation checks.

The resumed session completed all twelve corrected evaluator regrades and the
generalized changed-region/command qualification milestone. Current source
sampling reaches Jinja2 `do_attr` and attrs `_is_class_var`, missed by the earlier
whole-file sample. New-file, nested-function, uneven-file, mixed-language,
deletion and stale-source controls qualify that behavior. Three final focused
upstream baselines pass; Click's bounded baseline times out and stays incomplete.
This establishes analysis relevance, not additional coding benefit. All four
earlier review comparisons still tie. Next use held-out active behavioral gaps
and equal ordinary-review budgets with independent checks before claiming a
product outcome benefit. See [current validation](validation/2026-10-03-strength-regions.md)
and [review findings](validation/2026-10-02-checkpoint-review.md).

The completion comparisons now have a working installed Claude pipeline and
public proposal archives. The harder four-task comparison completed seven of
eight slots: every complete first proposal passed its hidden groups, three pairs
tied, and three tool completions added fresh declared receipts. Interrupted cache
code retains a visible timeout and a separate shutdown defect. Its next proof
exit is correction of independently checked ordinary defective or stale proposals
on representative held-out real issues. Added native host/language cells and the
intentional interruption receipt remain open. See
[hard-task evidence](validation/2026-10-02-hard-task-comparison.md) and
[earlier completion evidence](validation/2026-10-02-proof-of-benefit.md).

Use the new disposable workflow to exercise versioned installed hosts, then
measure normal-session callback/read/command costs on unrelated projects.
This closes the largest remaining usability uncertainty. Shared health and
acceptance tooling are delivered; launcher contracts alone do not close installed
acceptance. Full exercises on unavailable hosts remain open. Optional mutation
findings ship; measured outcome improvements remain separate research work.
Strength needs installed pinned engines and a sufficiently fast isolated test
command; uncertain attribution, linked inputs and budgets stay incomplete.

See [test-strength validation](validation/2026-10-01-test-strength.md) and
[journey 52](../journey/52-tests-that-notice-a-change.md) for actual language controls,
independent-review fixes and the 25 incremental publication parts.

Use focused behavioral checks and a broad integration check at the delivery
boundary; repeat when new corrections or failures warrant it. Documentation,
journey and rendered architecture are part of delivery.

## Project-health delivery

`ep_ready.py HOST --project PATH [--seconds 10] [--check]` now shares one fresh
source/explicit-input report with task interpretation. Every declared command
needs its latest applicable aggregate receipt; individual passing tests cannot
hide a failing suite. Capture, verification and task certification remain separate.
Automatic native diagnostics retain 32 timing samples per phase and 64 hashed
receipt links, with explicit eviction. Health reads execute no project command,
engine or host, and write no project state. Metadata is availability information.

`ep_doctor.py --prepare-acceptance NEW_DIR --platform HOST --language python|javascript
--host-version VERSION` creates an opt-in exercise; `--acceptance DIR --platform
HOST` inspects it read-only. Ten actual language/launcher contract cases passed,
including real process interruption, stale input and rerun. Local version probes
found Claude Code 2.1.286 and Codex CLI 0.159.2; the other executables were absent.
Installed Claude 2.1.286 processed a real startup in the disposable exercise with
no model prompt. Startup is observed; full pipeline and acceptance correctly
remain waiting. One 117.32 ms callback sample is not ordinary-session latency.
Five independent-review defects were reproduced RED, fixed and verified GREEN.
The corrected full suite passed **1,194 tests with 28 skips** in 691.95 seconds.
Exact checks and qualifications are in [health validation](validation/2026-10-01-project-health.md).
See [journey 53](../journey/53-a-working-pipeline-needs-evidence.md).

## Native-validation delivery

The shipped compatibility/performance APIs are generalized. October 2 installed
probes found Codex 0.159.2 and Claude Code 2.1.286; fresh Python/JavaScript
preparations remain waiting and the missing three hosts remain explicit gaps.
Three-read complete samples measured 139.088 ms median on an unrelated small
fixture and 2,511.143 ms on the large external repository. Selected coverage was
3 files/4,008 bytes and 5,209 files/78,409,173 bytes. These samples establish
read costs for those inputs, not ordinary-session overhead or speedup.

All eight frozen subscription pilot records are preserved: Codex candidates
remained unchanged under policy denial, and Claude calls encountered its weekly
limit. Native callbacks were absent. Supported automatic review/local settings
corrections are implemented; native trust was inspected separately through
Codex's normal UI. No coding-outcome improvement is established. Finish native
acceptance and a newly identified, quota-available comparison before claiming
product benefit. [Dated evidence](validation/2026-10-02-native-validation.md) and
[journey 54](../journey/54-a-comparison-needs-a-working-host.md) record the limits.

## Controlled completion delivery

Eight new Claude Code 2.1.287 calls used subscription Sonnet 5.5 medium, equal
240-second budgets and reversed arm order. Passive snapshots in both arms never
stage Git and capture the candidate before/after actual Stop. All first/final
candidates passed 16/16 independent checks. Three treatment completions supplied
a missing exact-command receipt; final fresh receipt coverage was 4/4 versus
1/4 baseline. This is an evidence-coverage improvement, not proof of skipped
baseline tests, better patches or faster work. All 24 saved snapshot grades
reproduced without model calls. [Validation](validation/2026-10-02-proof-of-benefit.md)
and [journey 55](../journey/55-at-the-moment-of-done.md) preserve the protocol and limits.

Subsequent comparisons use preparation-time source/configuration seals, durable
preflight journals, independent Stop capture markers and treatment native count
reconciliation. Recorder gaps cannot qualify an earlier history as complete.
Recorder sink failures preserve the native child's output and completion decision;
absent capture markers leave the comparison incomplete.
The original eight-run publication keeps its recorded producer identity;
regrading explicitly compares current evaluator results with saved grades.
