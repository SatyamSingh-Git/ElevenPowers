# The instruction on JavaScript and TypeScript: design

> **Approved 2026-12-21 (approach A) and frozen before any task was mined.** This file is the
> pre-registration. Any later change is listed under "Deviations", never made in place.

## Intent

Every task in the four sealed studies is Python. The paper's main remaining limit is that
its finding (agents leave resolved changes unpinned, and one sentence fixes it) may be
about Python projects and pytest. This study asks the same question in a second language.

## Question and analysis (fixed)

- **Arms:** `ordinary` (nothing added) and `instructed` (`CLAUDE.md`: `Add a test that fails
  without your change.`), the same sentence as before.
- **Model and host:** Claude Code with Sonnet 5.5 at medium effort, the setting with the
  highest Python baseline (79%). The Claude Code version is recorded per run, with updates
  turned off for the sweep.
- **Primary:** two-sided Wilcoxon signed-rank over tasks of the per-task VACUOUS fraction
  among scored resolved runs; one pair, no adjustment. Tasks where an arm has no scored
  resolved run are dropped and counted.
- **Secondary:** task-clustered bootstrap interval, resolve rate (sign test), share of
  resolved patches changing a test file, model seconds, cost.
- **Against Python:** descriptive only. The tasks, repositories and Claude Code version
  differ, so no test compares the languages.
- **Reading, fixed now:** a significant difference extends the finding to JavaScript. A
  null with a low `ordinary` rate means there was little to fix. A null with a high rate in
  both arms means the instruction does not carry over, and is reported as prominently.

## Size

40 tasks x 3 replicates x 2 arms = 240 runs. Simulated power (`eval/vacuity_power.py`,
resolve 0.75, heterogeneity 1, 400 simulations, signed-rank):

| baseline VACUOUS | odds ratio | 20 tasks | 40 tasks |
|---|---|---|---|
| 79% | 0.1 | 0.98 | 1.00 |
| 40% | 0.1 | 0.90 | 1.00 |
| 22% | 0.1 | 0.75 | 0.97 |

20 tasks would do if JavaScript looks like Python, but not if its baseline is as low as
Haiku's, so 40. If fewer than 40 validate, all that do are used; below 20, the study stops.

## Tasks (rule frozen before mining)

1. **Ranking:** `npm-high-impact` 1.14.0, `top-download`, first 600 names, in order.
2. **Repository:** on GitHub, permissive licence, one package (no workspaces), and its test
   script uses mocha, vitest, node:test or jest. Each can write a per-test report.
3. **Commits:** one parent, dated from 2026-06-01, touching source (`.js .cjs .mjs .ts .cts
   .mts .jsx .tsx`, not `.d.ts`) and a test file.
4. **Validation:** the suite is green twice at the parent, the fix's tests fail there and
   pass with the fix, and undoing the fix's source turns them red again. The last check also
   rejects projects whose tests run built output rather than the source.
5. **Order and cap:** sha256(seed, repository, commit), at most 4 per repository, until 40.
   Every rejection is kept with its reason.

Feasibility, counted 2026-12-21 before this rule was frozen: 454 permissive repositories in
the 600 names; 187 single-package ones use those four runners; 97 of them have at least 3
recent commits that are not merges or housekeeping by title. No patch was read and no test
run.

## Closed book

- Dependencies are installed with `npm install --before=<parent commit's date>`, so no
  package published after that date, the released fix included, can be in `node_modules`.
  Checked: `--before=2026-06-01` gave undici 7.26.0, without it 7.30.5.
- Install scripts are off. A task that needs them fails validation and is rejected.
- A canary checks every copy of the task's own package in `node_modules` against its
  publication date.
- The network rule gains npm, npx, yarn, pnpm, corepack and bun commands that fetch.

## Grading

As in Python, with three parts that differ:

- **Tests are named from the runner's own report** (file plus full title), never from
  console text. Each runner's report is captured from a real run before its reader is written.
- **The revert probe compares sets.** The change is pinned if any test that passed with the
  patch does not pass once the source is undone. A test missing because its file no longer
  loads counts as not passing.
- **Survive control:** append `;void 0;` to the changed file; every test must still pass or
  the run is not scored.

New source files are deleted by the revert, as the Python re-grade does. The study uses its
own test-file rule, because `core.surface.TEST_NAME` does not recognise a root-level
`test.js`, which many of these projects use. (That is also a gap in the product, to be
fixed separately.)

## Approaches considered

| | what it adds | cost | why not |
|---|---|---|---|
| **A. JavaScript/TypeScript, 40 tasks, two arms** (recommended) | a second language with four different test runners | about 240 runs | |
| B. The same with all four setups | whether the runtime check and skill system also carry over | about 480 runs | the paper's claim is about the instruction; add later if A is positive |
| C. Rust | a compiled language, one uniform test command | about 240 runs, slow builds | tests often sit inside source files, so undoing the source also removes the tests and the measure breaks |

Java was not costed: Maven is not installed here.

## Phases, with a stop after each

1. **Build and mine, no model:** environment, report readers, sampler, revert probe; tests
   in both directions, each watched failing first. Stop if fewer than 20 tasks validate.
2. **Rehearse, no model:** every task on its own fix: the parent fails, the fix resolves and
   is not VACUOUS, the fix's source alone is VACUOUS.
3. **Check batch:** one task, both arms, outside the study.
4. **Seal, push, sweep:** 240 runs, two workers, never retried.
5. **Analyse, independent audit, paper.**

## Estimate

Sonnet's four-arm runs averaged about $0.08 to $0.09, so about **$20 to $25** on the
subscription, and 3 to 4 hours for the sweep at two workers. JavaScript runs may differ; the
check batch gives the first real figure, and the estimate is restated before the sweep.

## Deviations

- **2026-12-21, during mining, at 29 tasks.** The rule above does not say what happens when a
  suite cannot finish. As in the Python study, a repository is now skipped once a parent
  commit's suite exceeds the 120 s limit, instead of trying its remaining commits. Prompted by
  undici (212 candidates), before any of its results were seen.
- **2026-12-21, same point.** Two harness faults were fixed and eight repositories mined again
  from the start (every one with an unread report, and node-cross-spawn, which follows them in
  the ranking): mocha before 9.2 cannot write its JSON report to a file, so its suites read as
  having no result; and each test now gets 60 s instead of the runners' 2 to 5 s, because a
  sound entities test failed on a busy machine. No agent had run.
- **2026-12-25, during mining, at 33 tasks.** A project is now rejected when the first tests in
  its test script run another way than the four runners (borp, tape, a plain `node test/x.js`),
  even if one of the four is named later. The miner had taken that later runner, so undici's
  113 commits tried so far were all rejected as "the fix's tests already pass without it" from
  a small jest side suite that never ran the fix's tests. Of the 154 accepted repositories, as
  their scripts stand on this date, only undici and esprima change; neither had given a task,
  and the 33 kept tasks' commands are unchanged. `repos.json` still lists both, and the miner
  rejects their commits. Known limit, left as it is: only the first test command of a script
  is run, so a project that splits its tests over several (marked) may lose sound commits.
