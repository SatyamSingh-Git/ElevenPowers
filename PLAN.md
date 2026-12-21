# Master Plan v0.8

**2026-11-01 — Two directions: reviewer evidence first, coding helper open.**
The v3 full run (120 conversations, superpowers in both arms) found no measured
benefit, and both point estimates lean against ElevenPowers. The $0 diagnosis
of its 31 losses explains why:
- **Detection.** 27 dependents were never detected, and 22 of them are not
  import-reachable.
- **Delivery works.** A probe showed the briefs reach the model.
- **The 4 that were detected were not acted on.**
- **A behaviour-diff detector would have caught 1 of 31.** The dependents
  were left behind with unchanged behaviour.

A false startup FAIL, shown in 63% of stages, is repaired. ElevenPowers now
has two directions, recorded in [§13](#13-two-directions-reviewer-evidence-and-coding-helper):
- **Reviewer evidence, the current focus.** It has the one measured effect.
- **Coding helper, next after reviewer evidence.** It has its failures
  written down, and is open to contributors meanwhile.

See [`results/multistage-v3/`](results/multistage-v3/README.md) and
[CONTRIBUTING](CONTRIBUTING.md).

**2026-10-31 — Remote observations v1.** `core/inputs/remote.py` adds approved,
explicit remote observations with offline status, and PatchProof bundles gain an
additive `remote_observations` section that brackets receipts by recorded
observations. Reports never probe, and a remote is never fresh. Thirteen
guards were seen to flip
([journey 95](journey/95-a-remote-has-an-age-not-a-freshness.md)). No execution
or reuse integration, and no benefit exit changes.

**2026-10-29 — Multi-stage v3: twelve cases frozen; the full run waits.**
Ten more cases were written by fresh authors and reviewed independently. Ten
findings that would have graded correct work as wrong were fixed. All twelve
rehearse usable from a fresh clone, and the set is frozen at `8c3d7b1` and
published. The proposed full run is 12 cases × 2 arms × 5 replicates (120
conversations, about $123, power 0.88 at the pilot's miss rate). It waits for
the user's go. See [results](results/multistage-v3/README.md) and
[journey 94](journey/94-twelve-cases-and-ten-findings.md).

**2026-10-28 — Multi-stage v3 pilot: a go.**
v3 rebuilt the cases so that a dependent can be missed fairly. The projects are
bigger and run eight requests. Every cross-cutting stage declares a quiet
dependent, and the rehearsal proves no search for the changed names reaches it
and the public suite does not catch it. The first two cases were built, reviewed
and frozen. Pilot: $4.09, 32/32 stages qualified. Superpowers alone broke earlier
behaviour on both cases, and a blind classifier called both misses genuine. No
docs fact went stale in any arm, so the docs claim still has no headroom. Next:
ten more cases from the same brief. The full run's layout needs more replicates
than twelve cases at rate 1.5, or a descriptive label. See
[results](results/multistage-v3/README.md) and
[journey 93](journey/93-a-dependent-the-search-does-not-find.md).

**2026-10-28 — Multi-stage v2 pilot: nothing to prevent.**
The qualification fixed two harness faults before any paid stage. Superpowers'
skills could not load, because the launcher's tool list lacked the Skill tool.
Every subscription run carried the operator's own `~/.claude/CLAUDE.md`, the
held-out sweep included. The pilot then ran four conversations, $3.39. Neither
arm lost any earlier behaviour, and all five stale facts were oracle defects that
two reviews and the rehearsal missed. Sonnet 5.5 with superpowers alone found
its dependents and kept the docs current on both cases. Next: redesign the stage
rules so that a dependent is hard to find, fix the oracle defects by a general
rule, re-rehearse and refreeze, at $0. See
[results](results/multistage/README.md) and
[journey 92](journey/92-the-pilot-found-nothing-to-prevent.md).

**2026-10-23 — Multi-stage v2 built and frozen; no model run.**
The test of the field report's claims (docs kept current, no fix that breaks a
dependent part, superpowers against superpowers plus ElevenPowers) has its $0
phase done. There are twelve independently authored six-stage Python cases,
where the design had eight: with the exact signed-rank test at 0.025, eight cases
cannot reject unless seven differ. Oracles count earlier behaviour lost, stale
documented facts and rules kept. A no-model rehearsal shows every case catches a
missed dependent, forgotten docs and doing nothing, 12/12 from a fresh CRLF
clone. Two review rounds made every graded fact and group reproducible from its
request; a final code review's three grading defects were fixed test-first. The
cases are public at <https://github.com/SatyamSingh-Git/elevenpowers-multistage-cases>.
Next, only on the user's go: the one-cent qualification that superpowers loads
in both arms, then the pilot on `access_policy` and `layered_config`.
See [results](results/multistage/README.md) and [journey 91](journey/91-a-fair-test-is-built-before-it-is-run.md).

**2026-10-23 — Two $0 readings of the held-out sweep; multi-stage v2 designed.**
The oracle gap is still unsettled (+6.7 ordinary, +4.2 assisted, each from 3-5
disagreeing tasks), but counting only resolved and tested candidates, best-of-3
ordinary covers 17.5% of tasks against 47.5% for a blind assisted pick. Replayed
edit by edit, 1 of 85 runs held a better earlier state than it submitted (P24 does
not hold on small fixes). The sweep's launcher loaded no user plugins, so it
compared plain Claude Code with ElevenPowers, not superpowers with and without it.
Next: the [multi-stage v2 design](docs/superpowers/specs/2026-10-23-multistage-field-claims-design.md)
tests the field report's two claims (docs kept current, no fix that breaks a
dependent part) with superpowers in both arms, behind a no-model rehearsal, a
power simulation and a headroom pilot; nothing runs before the user's go.
See [journey 90](journey/90-nothing-better-was-left-behind.md).

**2026-10-23 — Held-out vacuity by arm: assisted patches far less often VACUOUS.**
On 40 independently sourced tasks from 12 Python repositories (Sonnet 5.5 medium,
240 sealed never-retried runs, analysis committed before any run), resolved
patches were VACUOUS in 74 of 88 ordinary runs (84%) and 33 of 89 assisted runs
(37%). Primary: per-task Wilcoxon signed-rank, p = 0.00017; assisted lower on 17
tasks, ordinary on 1, 13 tied, 9 dropped. Resolve rates did not differ (p = 0.625);
assisted took about 3.1x the model time and 1.4x the cost. One model, one host,
Python only, small fixes and stated frame limits: not a population estimate, and
VACUOUS measures test pinning, not correctness.
See [results](results/heldout/sweep-2026-10-22/README.md).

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
See [results](results/declared-check-closure/README.md#attempt-4-python-completed-2026-10-20).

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
See [results](results/declared-check-closure/README.md#attempt-3-both-cases-2026-10-20)
and [journey 87](journey/87-a-scratch-file-is-not-a-scope-violation.md).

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
See [results](results/declared-check-closure/README.md#installed-observation-2026-10-20).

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
See [results](results/declared-check-closure/README.md),
[validation](docs/validation/2026-10-19-declared-check-closure.md) and
[journey 86](journey/86-a-gap-is-visible-at-done.md).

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
overhead and remaining host/language acceptance also stay open. See [results](results/workflow-checks/README.md), [validation](docs/validation/2026-10-17-workflow-checks.md) and
[journey 85](journey/85-a-result-needs-the-right-check.md). Entries below retain their dated producers and next-step context.

**2026-10-17 — Matched four-stage comparison completed: two correctness ties.**
All four Sonnet 5.5 medium conversations completed sixteen turns with qualified
scope/session identities. Every trajectory passes 4/6/8/10 independent groups,
with no observed regression. Assisted model-process time was 2.34× Python and
1.90× JavaScript. Python owns checks in 4/4 turns and finishes with CURRENT
declared milestones; JavaScript owns none and leaves its exact milestones STALE
despite a fresh generic passing task receipt. Delivery failure did not exclude
that pair. All sixteen exported snapshots reproduce; twenty focused no-model
controls pass. No runtime/harness change or coding-quality/speed gain is claimed.

Next: diagnose the JavaScript declared-check gap and measure native/hook overhead
from retained traces and no-model controls before a generalized repair. Further
benefit work needs independently sourced longitudinal cases and a sampling rule
frozen before outcomes. Keep these ties, earlier failures and open CI causes.
See [results](results/matched-workflow/README.md),
[execution plan](docs/superpowers/plans/2026-10-17-matched-workflow-comparison.md),
[validation](docs/validation/2026-10-17-matched-workflow.md) and
[journey 84](journey/84-a-tie-is-still-a-result.md). Earlier entries below retain
their dated qualification and next-step context.

**2026-10-17 — Readable runner guidance and owned declared-check batches qualified.**
Explicit new verification tasks receive bounded advice even without edits or
inferred coding claims. Readable arguments accompany executable commands.
`ep_check.py --all` runs declared properties under one owner and deadline while
retaining independent receipts, failed checks, unrun selections and drift guards.
Advice launches nothing; filtered rechecks, off and continuation behavior remain.

Current qualification: **all four hosted cells passed their full suites**, alongside 107 local audits. Local disjoint coverage retains 2,557 passes/4 skips across two environments; the original full invocation remains a diagnosed, repaired setup failure, not a fresh single full-suite pass. Two fresh Sonnet 5.5 medium conversations retain **2/2 installed acceptances**, using 212.329 model-process seconds in total. All previous negative trials remain unchanged at their own producers. These authored cases do not establish a causal coding-quality advantage.

Next: prepare a fresh comparison batch at this qualified producer using the unchanged frozen requests/oracles, then run the matched multi-stage outcome comparison as a separate experiment, with all scheduled stages, both arms and adverse/incomplete outcomes retained.

See [plan](docs/superpowers/plans/2026-10-17-declared-check-adoption.md), [validation](docs/validation/2026-10-17-check-adoption.md) and [journey 83](journey/83-one-entry-point-separate-receipts.md).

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
see the [delivery record](results/installed-multistage/repaired/delivery.json).
See [guide](the-guide/installed-multistage.md), [journey 82](journey/82-a-workflow-needs-a-native-trial.md) and [validation](docs/validation/2026-10-16-installed-multistage.md).

**2026-10-16 — Reliable Declared-Check Execution v1 qualified.**
An explicit project-property runner retains real child outcomes independently of
outer shells, using existing ownership, provisional receipts and source/input
guards. Configuration/producer qualification remains separate from source bytes.
Startup and configured recheck/completion guidance expose the portable entry point.
See [design](docs/design/declared-check-execution.md), [usage](the-guide/declared-checks.md),
[journey 81](journey/81-the-check-owns-its-exit.md) and [validation](docs/validation/2026-10-16-declared-check-execution.md).

The prior Windows 3.13 advice failure remains unexplained after 12 local and 80
hosted successful repetitions; improved diagnostics preserve the next failing
boundary. No new model session. Next qualify ordinary installed adoption and an
independently graded multi-stage behavior-preservation comparison before more
producers or causal coding-benefit claims. Older next-step entries are historical.

**2026-10-15 — command-scoped witnesses and shared collection qualified.**
Complete exact-command mappings preserve independent external qualifications;
legacy/partial/unmatched observations remain broad. Shared external report phases
retain closing and late guards. 2,417 local tests passed, 3 skipped in 3663.14 seconds; all four hosted cells and artifact
acceptance passed, alongside named audits and independent gates. Three Important
review findings and the later formatter/probe issues were repaired with witnessed
controls. Installed observations remain partial at their recorded runtime.
See [qualification](docs/validation/2026-10-14-command-input-scopes.md),
[journey 80](journey/80-one-input-should-not-expire-every-check.md) and
[plan](docs/superpowers/plans/2026-10-14-command-input-scopes.md).

Main integration and published architecture bodies are verified. The final
closure preserves the qualified runtime and map blobs; this plan's private
evidence workspace is archived.

Next: safe exact declared invocation in installed workflows and independently
graded behavior preservation, then additional producers and remote observations.
Dependency completeness and causal coding-quality benefit remain unestablished.
Older dated next-step entries below are historical snapshots.

**2026-10-13 — External Input Witnesses v2 delivered and qualified.**
The shared selected-input contract now qualifies ordinary identified native
receipts, completion-owned checks, targeted confirmation/reuse, retained
milestones and public views. Unrelated actual Python/Node projects pass the
seven-state drift/failure/repair/incomplete/recovery protocol; source, HEAD and
environment stay unchanged during the independent fault. No new installed-host
or model session was launched. One final review's five Important gaps were
reproduced and repaired. Final local qualification passed 2,357 tests with 3
skips in 3,606.33 seconds; all four hosted cells and artifact acceptance passed.
Named audits, independent grader/source reproduction, doctor, stdlib imports and
all five rendered architecture views passed. Main receives the qualified code
through a normal fast-forward; later delivery records change documentation only.
See [qualification](docs/validation/2026-10-13-external-input-sessions.md),
[journey 79](journey/79-a-pass-needs-its-before.md) and
[implementation plan](docs/superpowers/plans/2026-10-13-external-input-sessions.md).

Next: qualify broader adoption and behavior preservation before claiming coding
benefit. Additional producers, per-command selections, remote observations and
live PR/fork transport remain scoped future work. Read multiplication in nested
PatchProof exports is retained as a deferred operation cost.

**2026-10-13 — External Input Witnesses v1 delivered and qualified.**
Project-owned literal selections and explicit private root approval add bounded
file/tree observations to PatchProof execution, reuse and read-only evidence.
Actual Python/Node controls show unchanged reuse, independent dependency failure,
required rerun and missing-input refusal. One review exposed five Important
defects; all seven regression checks passed after one repair pass. 2,236 local tests passed, 3 skipped, in 3056.55s.
All four final-code hosted cells and actual artifact transport passed. Named
audits, independent grader/source reproduction, doctor, stdlib imports and all
five rendered architecture views passed. Qualification is recorded in [qualification](docs/validation/2026-10-13-external-inputs.md).
See [usage](the-guide/external-inputs.md).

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
See [guide](the-guide/patchproof-github.md) and [qualification](docs/validation/2026-10-13-github-evidence.md).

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
See [guide](the-guide/patchproof-verification.md) and
[qualification](docs/validation/2026-10-12-patchproof-verification.md).

Next: read-only GitHub evidence presentation. Additional producers,
external-input witnesses, current-runtime installed qualification and causal
coding benefit remain independent work. No fresh coding comparison or installed-host session.

**2026-10-12 — PatchProof impact integration delivered and qualified.** Optional `--impact`
joins fresh compatible graph snapshots to exact patch/report inputs, explained
consumer paths and focused/fallback/support test candidates. Input association
and semantic completeness remain separate; recommendations never become passing
receipts or safe exclusions. Review repairs, 2,088 local tests, 107 named audit probes and all four hosted
jobs passed. The first Windows 3.11 host-launch timeout remains retained; its
identical-code retry passed without a launcher change. See [guide](the-guide/patchproof-impact.md).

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
without launching the checker. See [guide](the-guide/contracts.md) and [design](docs/design/patchproof-openapi.md).

Full local regressions, 107 named audit probes and all four hosted jobs passed;
see [dated qualification](docs/validation/2026-10-12-patchproof-openapi.md). Three Important review findings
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
See [design](docs/design/patchproof-v1.md) and [guide](the-guide/patchproof.md).
Local regressions, named audit probes and the corrected four-job hosted matrix
passed; see [dated qualification](docs/validation/2026-10-11-patchproof-v1.md).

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
recorded and unexplained. See [observations](results/ordinary-session-evidence/README.md).
Final delivery checks are recorded in [the milestone validation](docs/validation/2026-10-11-ordinary-session-evidence.md). Previous coding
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
[results](results/advice-delivery/installed-2026-10-11/README.md) and
[journey 71](journey/71-one-cell-of-ten.md).

**2026-10-11 — untested behaviour claims are qualified.** Replaying two
test-less `bug_fixed` runs from the reverted-tree sweep through the current
runtime reached plain VERIFIED: `test_added` is met by any passing test covering
the changed file, and `feature_added` at low/medium risk asks only for a green
suite. Both claims now carry a stated qualification on every met check when no
touched test file still declares a test; the status is unchanged (reported, not
refused, per §5.12) and refactors are exempt. Found then, and repaired in the ordinary-session milestone above: the parser
reads a `-W filter::Name` value as a test node id, so a broad run with a warning
filter counts as scoped and cannot meet `suite_green`. See
[journey 70](journey/70-verified-is-not-tested.md).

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
See [results](results/reverted/README.md) and
[validation](docs/validation/2026-10-10-reverted-evidence.md).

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
[guide](the-guide/advice-delivery.md), [protocol](docs/design/advice-delivery-observations.md), [observations](results/advice-delivery/README.md) and [validation](docs/validation/2026-10-08-advice-delivery-observations.md).

**2026-10-08 — literal native command qualification.** The shared runtime now
recognizes one literal project-directory wrapper around an exact declared check,
retains raw and configured identities, and preserves failed/incomplete latest
attempts across milestone history and reuse. Targeted checks retain their scope;
ambiguous drive-relative and parent-traversal paths are excluded. Twenty-four
actual Python/npm process controls through cmd and Git Bash qualify the local
capture capability. No model calls or fresh installed sessions ran; original
staged comparison archives remain unchanged. Next qualify installed capture and
observe advice consumption before another causal benefit comparison. See
[guide](the-guide/command-capture.md),
[observations](results/native-command-recognition/README.md) and
[validation](docs/validation/2026-10-08-native-command-recognition.md).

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
See [protocol](docs/design/behavior-preservation.md), [observations](results/behavior-preservation/README.md) and [validation](docs/validation/2026-10-08-behavior-preservation.md).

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
[design](docs/design/milestone-advisories.md),
[observations](results/milestone-advisories/README.md) and
[validation](docs/validation/2026-10-07-milestone-advisories.md).

**Explained milestone rechecks, 2026-10-07.** Explicit impact-enabled reports now
group exact declared commands with direct/dependency/fallback priorities, all
associated evidence states and bounded reasons. Missing paths never remove
fallback verification. Comparable content identities qualify separate scans.
Six authored projects record 36 real checks (30 passes, six assertion failures),
5/6 known required relationships and no leads to six labelled negatives; the
subprocess miss stays visible. Small-project paired reads add median 82.05 ms;
native/large-project cost remains unqualified. Next independently label larger
projects and measure native cost before automatic advice, then run a matched
end-to-end comparison. No new coding-benefit claim. See
[design](docs/design/milestone-rechecks.md), [results](results/milestone-rechecks/README.md)
and [validation](docs/validation/2026-10-07-milestone-rechecks.md).

**Milestone verification local capability, 2026-10-06.** Optional strict
project-owned declarations now select exact aggregate receipts retained across
tasks in the existing atomic ledger. A qualified read-only JSON/Markdown view,
explicit CLI, additive portable report and optional explained ImpactGraph leads
are implemented. Three-stage Python and unrelated Node exercises record 18
actual runs: 15 qualified passes and three assertion-fault rejections. Later
changes become stale, failed refreshes stay failed, and repaired/equivalent checks
become current. Native whole-source invalidation remains conservative; explicit
scope is a separate producer control. This is capability evidence, not a coding
benefit result. See [design](docs/design/milestone-verification.md),
[guide](the-guide/milestones.md), [results](results/milestone-verification/README.md)
and [validation](docs/validation/2026-10-06-milestones.md). Next qualify scope/noise
and native cost, then a matched end-to-end benefit comparison. Automatic completion
integration and PatchProof patch binding remain separate exits.

**PatchProof contributor preparation, 2026-10-04.** A
[contributor brief](docs/design/patchproof-contributor-brief.md) now maps the first
read-only patch identity and evidence-bundle contributions onto the existing
exporter, freshness model and ImpactGraph API. This scopes work for a contributor;
PatchProof is still unimplemented. Contract adapters, explicit execution and
GitHub presentation follow separately, with independent controls and visible
gaps. Existing benefit, graph relevance and installed-acceptance exits remain open.

**ImpactGraph relevance repair, 2026-10-04.** Literal Python dynamic imports,
context-bound default pytest fixture relationships and focused/fallback/support
recommendation tiers are implemented. Twelve new authored symbol scenarios
retain frozen inputs and disjoint development/held-out families. After one
explicitly recorded mistaken test/consumer label is withdrawn equally for both
versions, known-test recovery moves from 4/12 to 11/12 (development 2/6 to 6/6;
held out 2/6 to 5/6). The prior corpus now recovers 24/26 tests and retains 31/31
consumers. Six of twelve valid new test references have focused witnesses;
fallbacks remain necessary. Subprocess CLI relationships, custom pytest setups,
broader precision and native-session overhead remain open before automatic
advisories. Historical results below preserve their original identities. See
[relevance results](results/impact-relevance/README.md),
[repair plan](docs/superpowers/plans/2026-10-04-impact-relevance.md) and
[validation](docs/validation/2026-10-04-impact-relevance.md).

**ImpactGraph real-project acceptance, 2026-10-04.** The approved extension
delivers optional TypeScript compiler resolution, actual offline coverage
conversion and independent frozen evaluation. The 24 cases find 31/31 known
consumers and 23/26 known tests; coverage separately recovers Jinja's fixture
relationship. Eight authored fault attempts qualify six, and both original and
final selections detect five. The process-cap miss, broad candidates and
unmeasured installed-session cost leave automatic advisories unqualified. This
is a failed acceptance exit, not a coding-quality gain. Next freeze new dynamic
Python/fixture and symbol-specific scenarios, improve selective relationships,
and qualify noise before hooks. Frameworks, live traces, source maps and further
languages remain open. See [results](results/impact-acceptance/README.md),
[journey 61](journey/61-the-graph-must-face-a-missed-regression.md) and
[validation](docs/validation/2026-10-04-impact-acceptance.md).

**ImpactGraph foundation, 2026-10-04.** The user authorized the shared graph
milestone. Its first delivery now provides fresh typed source/contract/observed
relationships, explained reverse paths, candidate tests and a standalone CLI/API.
The independent API/worker fixture distinguishes a seeded boundary regression
from equivalent behavior. This closes the foundation implementation, not the
larger-project relevance or coding-benefit exit. Next qualify consumer/test
recall, false leads and overhead, then add precise framework/type/trace adapters
with independent controls before automatic hook integration. See the
[design](docs/design/impact-graph.md),
[delivery plan](docs/superpowers/plans/2026-10-04-impact-graph.md), and
[validation](docs/validation/2026-10-04-impact-graph.md).

**Contributor roadmap, 2026-10-04.** The architecture page now has a
[Planned view](https://satyamsingh-git.github.io/ElevenPowers/architecture/#planned)
with forty-one expandable cards for remaining delivery exits, research, conditional
extensions and proposals. Each supplies requirements, acceptance criteria,
a small first contribution and source links. Six remaining proposals include the shared
PatchProof/OpenCodeMap/TestMiner direction, milestone verification,
CI evidence import and contributor exercises. Recording a proposal does not
approve its implementation or change the conditional triggers below. The
existing benefit and installed-acceptance exits remain open.

**Changed-region relevance delivery, 2026-10-03.** The free corrected review
regrade is complete. Generalized optional analysis now records changed hunks,
partitions broad/new-file changes by function, contains full mutation spans and
rotates file/function samples with file-weighted language shares. Deleted
behavior remains incomplete while current source can still be analyzed. Reports
qualify the actual command and preserve legacy samples without invented
attribution. Real upstream controls now reach Jinja2 `do_attr` and attrs
`_is_class_var`, both missed by the earlier whole-file sample. This closes the
relevance implementation milestone, not P1's benefit exit. Next: a held-out
active behavioral-gap comparison with equally funded ordinary review, frozen
independent checks and equivalent controls. New model runs require a separately
approved comparison; none were launched in this resumed delivery. Native
installed acceptance remains open. See [validation](docs/validation/2026-10-03-strength-regions.md)
and [journey 58](journey/58-the-lead-must-belong-to-the-edit.md).

**Fixed-patch review delivery, 2026-10-02.** All eight Sonnet 5 medium subscription
reviews completed with source/existing tests fixed. Both ordinary and assisted
review detect five previously missed meaningful Jinja2 faults; all four matched
pairs tie. Assisted native review times are greater in each pair. No incremental
product quality gain or speedup is established. Whole-file producer-order samples
miss edited functions, and Windows skips qualify Click's FD cases. The archive
retains every submission, original producer identity and full license notices.
After resumption on 2026-10-03, all twelve corrected-harness grade sets finished:
nine match exactly; Click F03 retains mixed failures/setup errors in all three
arms, yielding 2/8 + 1 setup instead of historical 3/8. Original JSON is preserved.
Jinja2's equal improvement and the four ties are unchanged. The subsequent
generalized relevance delivery above addresses the known sampling weakness.
See [findings](docs/validation/2026-10-02-checkpoint-review.md),
[provenance](docs/research/checkpoint-review.md) and
[journey 57](journey/57-a-review-needs-a-relevant-lead.md).

**Hard-task comparison delivery, 2026-10-02.** Four authored interacting repairs
now have 94 frozen independent groups, known-good controls and 16 rejected
single-fault variants. Eight Sonnet 5 medium subscription slots were attempted:
seven completed and one cache tool slot was interrupted. Every complete first
and final proposal passed; the three complete pairs tied. Three tool completions
added fresh exact-command receipts, with no observed coding gain or established
speedup. A separate post-run audit retains a real defect and visible-suite timeout
in interrupted code rather than relabeling it as a completed proposal. All 22
saved grades reproduce. The next proof exit remains representative held-out
issues with independently checked ordinary proposals and actual correction;
preserve neutral, adverse and incomplete outcomes. See
[design](docs/design/hard-task-comparison.md),
[evidence](docs/validation/2026-10-02-hard-task-comparison.md) and
[journey 56](journey/56-harder-problems-still-need-evidence.md).

**Controlled completion delivery, 2026-10-02.** One installed Claude pipeline
now delivers startup/edit/exact fail/pass/completion with fresh evidence. A new
eight-call Sonnet 5.5 medium comparison records initial/proposed/final behavior
and ordinary intervention. All first and final candidates passed 16/16; no
patch-correctness improvement was observed. Three treatment completions added
fresh exact-command receipts; final coverage was 4/4 treatment and 1/4 baseline.
Wrapped baseline tests may still have run. Keep this narrower evidence result
separate from coding benefit and population claims. Full native interruption
acceptance remains open. Next: held-out ordinary defective/stale proposals and
their actual correction, preserving neutral outcomes. See [design](docs/design/proof-of-benefit.md),
[plan](docs/superpowers/plans/2026-10-02-proof-of-benefit.md),
[evidence](docs/validation/2026-10-02-proof-of-benefit.md) and
[journey 55](journey/55-at-the-moment-of-done.md).

**Native validation delivery, 2026-10-02.** Runtime-bound preparation/startup,
explicit installed-version probes, whitelisted native captures, conservative
ten-cell aggregation and every-attempt read-only latency samples are built. The
frozen subscription-only coding pilot retains all eight original records; native
execution/activation and quota gaps make it inconclusive. Task size was not the
criterion and no benefit is claimed. Next: close native trust/acceptance and run
a newly identified comparison after subscription capacity permits it. Do not
replace the failed pilot or enable API spending. See the [design](docs/design/native-validation.md),
[implementation plan](docs/superpowers/plans/2026-10-02-native-validation.md) and
[dated observations](docs/validation/2026-10-02-native-validation.md).

**Project-health delivery, 2026-10-01.** One fresh staged health view now joins
configuration, native delivery, aggregate command outcomes, completion and
report freshness for any project across all five hosts. Private bounded native
phase/receipt history and timing samples collect automatically. Readiness runs
no checks; explicit disposable Python/Node acceptance preparation and inspection
provide a reproducible installed-version workflow. Ten actual language/launcher
contract cases pass, with five independent-review regressions corrected. Full
installed exercises and normal-session latency remain the next milestone;
no product outcome or speed improvement is claimed. See
[health validation](docs/validation/2026-10-01-project-health.md) and
[journey 53](journey/53-a-working-pipeline-needs-evidence.md).

**Delivery update, 2026-10-01.** The research direction below remains in force. Repository evidence, exact receipts, automatic discovery, durable verification and five-host integration are shipped. Generalized onboarding now tracks callback activation and provides readiness actions; native patches use bounded target content observations with explicit missing/evicted-event gaps. A real Claude startup in Snag was observed. Snag's actual external CI passed 14/15 checks and failed its dependency audit; an explicit relay recorded complete/fail without claiming native-host capture. Live sessions on the four additions and native Snag command capture remain open. See [current status](docs/status.md), [platforms](the-guide/platforms.md), [journey 50](journey/50-project-readiness.md), and [validation](docs/validation/2026-10-01-live-onboarding.md). These deliveries do not establish improved patch outcomes.

2026-09-15. Supersedes v0.7. Written after a literature sweep rather than a
paid sweep: five parallel research passes over the 2026 work on coding-agent
reliability, evaluation integrity, long-horizon failure and the market.
Earlier plans are in git history; `docs/research/` and `journey/` are unchanged
and still govern. [journey/29-outside.md](journey/29-outside.md) is the record
of what was read and what it cost to learn.

**Portable report delivery, 2026-10-01.** A local Markdown/JSON export now carries
computed claims and qualified obligations, timestamp-selected execution receipts,
fresh source and explicit-input observations, revision, coverage and next actions
for any project. It reuses the ledger and makes missing coverage or absent claims
unverified. See [journey 51](journey/51-receipts-another-person-can-read.md) and
[validation](docs/validation/2026-10-01-portable-report.md). This receipt export is
the basic review surface. The subsequent test-strength delivery below adds optional
qualified findings rather than changing that earlier receipt-only measurement.

**Test-strength delivery, 2026-10-01.** Shared `core/strength/` now supplies optional
Cosmic Ray 8.7.0 and Stryker instrumenter 9.5.1 observations for changed production
files. Baseline and every mutation execute from clean private inputs; Python import
redirection to original source remains incomplete. Budgets, missing engines,
uncertain attribution and sampling are explicit. The human report reads saved
metadata with independent freshness; no mutant target goes to an agent and no
verdict changes. This is a first changed-file sample, not exhaustive diff-hunk
analysis, semantic equivalence filtering or proof of stronger patch outcomes.
See [journey 52](journey/52-tests-that-notice-a-change.md) and
[validation](docs/validation/2026-10-01-test-strength.md).

**v0.7 changed what the system is for. v0.8 changes where it acts.** The thesis
survives intact and better supported than it has ever been. What does not
survive is the *placement*: a gate that fires at Stop, asking whether evidence
exists and is current. Three independent literatures say that is the wrong
moment and the wrong question, and this project's own null result is what they
predict.

---

## 0. Why v0.7 needed replacing

v0.7's own §5.0 and §5.6 already contained the two highest-value interventions
in the 2026 literature. Neither was built. That is the finding that motivates
this revision: the plan was not wrong, it was unexecuted, and the parts left
unexecuted were the parts that mattered.

| What v0.7 assumed | What the sweep established | v0.8 |
|---|---|---|
| The gate's job is to decide, at Stop, whether evidence exists and is fresh | Freshness is not the failure. **Every model saturates the visible test suite**; the best generated suites detect 36% of mutants. Evidence that exists, passes and does not discriminate is the actual failure | Evidence must be shown to **discriminate**, not merely to be current (§5.10) |
| Intervening at the proposed stop is where a completion gate belongs | The **median decisive error lands at step 7 of 27**, the recovery window is one step, and observable signals appear about ten steps later. 82% of doomed runs keep executing | Act where the premise is formed and where a verified state exists, not at the end (§5.11) |
| A better detector produces better outcomes | *Accurate failure prediction does not imply effective failure prevention.* Harm concentrates in early blocks on runs that would have succeeded — which is this project's own 6.6x false block | Detection and intervention are separately justified. Default to recording, not refusing (§5.12) |
| `reproduced` is one obligation among several, collected as a receipt | Handing the agent a **reproduction test is worth +28pp**, against +8pp for perfect localisation and +2pp for a regression test. It is the largest single measured lever in the field | The reproduction test is an **artifact to produce first**, not a receipt to collect last (§5.13) |
| Closed-book is enforced by denying tools by name | pip has no flag that forbids VCS requirements, and a registry allowlist fails because the registry serves the fixed release | `--network none` plus a pre-staged wheelhouse (§4.1) |
| A paired sweep on mined SWE-bench-style tasks can answer P1 | The benchmark over-reports by **6.4 absolute points** (arXiv 2503.15223**v2**); 29.6% of plausible patches diverge behaviourally from ground truth | Report benchmark-pass effects as such, and audit discordant candidates rather than treating the inflation as a floor on paired deltas (§6, §10) |

Two things in v0.7 are strengthened rather than replaced. §5.1 — measure pool
coverage against selected success before building a selector — is independently
confirmed, with a reference point attached: on one fixed-pool benchmark offering
about three points of oracle gap, **every selector tried did more harm than
good.** That is a prior about where to look first, **not** a universal cutoff;
see §10. And §5.3's reading of the context-file
study is confirmed by a second population.

---

## 1. What this is, restated

Not a plugin that says no. **Given a task, permitted repository context and a
compute envelope, produce the strongest patch the system can find, with the
evidence for it.**

v0.8 adds where the evidence layer earns that. Ordered by measured effect, the
three positions are:

**1.1 Before the fix — the reproduction test.** Holding the agent fixed and
injecting one oracle signal at a time from a 35% baseline, a reproduction test
is worth **+28pp**; execution context +15pp; perfect localisation +8pp; a
regression test +2pp. The stated cause is that a reproduction test is a
*precise description of the failure condition*, where the issue text is
ambiguous. `core/obligations.py` already names this obligation — "that test
failed before the fix" — and treats it as a receipt collected at the end. It is
the most valuable artifact in the system and it is being asked for at the
moment it is worth least.

**1.2 During the work — the ratchet.** Agents reach correct code and then
destroy it: **60-69% of failures edit the correct functions and still produce a
wrong patch**, and in five documented cases an agent produced a patch identical
to the reference solution mid-trajectory and corrupted it afterwards.
Checkpoint-and-resume measures +25.6pp in one study and +8pp in another. The
published blocker is cost — running the test subset after every edit multiplies
test invocations by 10 to 40 times. **That cost is the one this architecture
exists to avoid.** Evidence already carries a content hash of exactly the files
a command observed, and `freshness()` already recomputes on every edit. The
runtime already knows *the tree was green at this fingerprint*. It prints that
as a complaint and discards it.

**1.3 At the end — the report, not the refusal.** Nineteen gated runs, four
blocks, no outcome changed. That is what the literature predicts, and the
market says the same from the other side: **56.3% of AI review comments are
rejected**, and of the unresolved ones **55.6% are "intentional design
decision"** — the tool did not know why the project did it that way. Evidence
is not rejectable the way an opinion is. The deliverable is a statement of what
rests on what, aimed at whoever has to trust the change.

**1.4 What survives unchanged.** Automatic collection from ordinary work,
automatic execution of declared checks, evidence bound to state, explicit
provenance, honest unresolved outcomes, and a recorded history of failed
hypotheses. These were always the valuable part and every one of them is load
bearing for §1.1 to §1.3.

**1.5 Borrowing is the method, not a fallback.** *(restored 2026-09-15)*

The founding document of this project is a source-read of fourteen systems, and
[complementarity-matrix.md](docs/research/complementarity-matrix.md) exists to
map each one's weakness onto another's strength. That was always the plan. v0.7
said work is ranked by the failure it addresses rather than by whether anyone
else built it, which is correct — and v0.8's first draft then drifted into
asking what remains *unclaimed*, which is the novelty filter under a new name.

**Restated, and it governs:**

> Every component starts from the best existing implementation of it. We name
> that implementation, its licence and its limit, and then state the one thing
> we add. A component with no prior art listed is one nobody researched, not
> one that is original.

[build-on.md](docs/research/build-on.md) does this for every v0.8 component.
The short version: the checkpoint store is **Cline's**, the revert-and-recheck
loop is **SWE-agent's**, the reproduce-first procedure is **Superpowers'**, the
"when to ask" rule is **BMAD's**, the bounded clarify is **Spec Kit's**, the
repository map is **Aider's**, the `--no-verify` block is **ECC's**, and the
mutation engines already exist. Everything is MIT or Apache-2.0 and compatible
with ours ([licenses.md](docs/research/licenses.md)); every reused file carries
a provenance header and a `NOTICE` entry.

One of those borrowings is worth calling out as the pattern. The 2026
literature on checkpointing names a trap — *a saved state is not necessarily a
suitable place to resume*, and task success cannot detect a bad recovery
decision. **Cline had already shipped the answer**: a
compare-and-swap restore that refuses when HEAD moved underneath it, which is
an eligibility check on the restore rather than a check on its outcome. A paper
found the gap; a product had closed it. Reading both is how that gets noticed.

**What is left as ours, narrowly:** invalidation as an economic mechanism
rather than a correctness detail (§1.2); discrimination as a stored fact
(§5.10); and obligations that arrive at the first edit and survive compaction
(§5.14). Three things. Everything else on the roadmap has a better
implementation already written by somebody else.

**Residual-gap ranking is retired as an investment filter.** It stays useful as
what it actually is — a map of where the borrowing runs out.

**1.6 What this does not touch today: the logic.** *(2026-09-23)*

The sentence at the top of this section promises *the strongest patch the system
can find, with the evidence for it*. Read the two halves separately, because
only one of them is built.

Everything shipped operates on the **evidence**: whether it exists, whether it
is current, whether it could have failed, whether a pattern was ever seen to
match, whether a credential reached disk. Nothing shipped operates on the
**logic**. There is no test generation, no property inference, no edge-case
search, and no semantic oracle — `docs/research/build-on.md` records that a
mutation engine is deliberately not written, and §10 records that "the gate
improves the patch" has no support after $195.

So the honest statement of what a user gets today is narrower than §1's opening
line: **the claim an agent makes is made visible, current and hard to forge. The
code is not made better.** Three mechanisms for the first; none for the second.

§5.16 is the first mechanism in this plan that speaks to the logic rather than
to the evidence. Its first optional changed-file implementation is now shipped. The free measurement that gated it has
now run (2026-09-24): the discrimination check would pass on **16 of 16** corpus
tasks while **9 of 16** leave changed lines their own tests do not notice. So
the gap is measured rather than argued. The optional product now implements
that detection, but its findings still need independent semantic review and
there is no evidence that shipping it improves patch outcomes.

**Updated the same day, and it narrows what "better code" can mean here.** Two
blind reviewers confirm the gap is real (20 of 27 survivors MEANINGFUL). But
handing the list of gaps to an agent made its tests *target the list* — white-box
tests of private internals, and, twice, a test of how the source spells a slice
(B8). And the gate, measured on the tests agents leave behind, changes **whether
a test exists** (fewer vacuous patches, p = 0.06) but **not how much of the
change it pins** (p = 1.0; B9). So the nearest this system has come to improving
the code is getting a test written at all. Making the test *thorough* is
measured here to be hard to do by instruction, and the evidence points at a
reviewer reading the unpinned lines rather than an agent being told to kill
them. **Replicated on held-out code, 2026-10-23:** on 40 independently sourced
tasks, an installed ElevenPowers at the default `guide` profile cut VACUOUS
resolved patches from 84% to 37% (per-task signed-rank p = 0.00017) with no
change in resolve rate, and again through whether a test is written at all:
106 of the 107 VACUOUS patches carried no test file
(`results/heldout/sweep-2026-10-22/`).

---

## 2. The thesis, confirmed and re-aimed

> Completion should be computed from dependency-tracked evidence, not asserted
> by the model — and no expectation may be treated as a requirement on the
> strength of the agent's own say-so.

v0.7 demoted this. **v0.8 restores it, because it has been independently
measured.** A hand-analysis of 1,184 failed CLI coding-agent trajectories puts
**57.9% of failures in the epistemic class** — information misuse rather than
capability — and the largest single category, at **30.7%, is false premises:
acting on unverified assumptions.** Specification neglect is another 14.9%.
Competence gaps account for 32.8% and environment for 9.4%.

The same shape appears in production rather than in benchmarks. Across **20,574 real coding-agent sessions**, the reviewer-visible symptoms are developer-constraint violation **38.3%**, misread developer intent **27.0%**, **inaccurate self-reporting 22.6%**, and faulty implementation **17.8%** — the mechanical class is the smallest of the four, and "the agent said something that was not so" is its own 22.6%.

One number in it argues against the obvious response. Only **15.4%** of causes are the user's instruction being underspecified, against **36.5%** that are the agent not following an instruction it did receive. **More specification is not the lever; adherence is.** That is consistent with the context-file nulls in §5.3 and with the complete absence of controlled evidence for spec-driven frameworks (§10).

The independent-failure assumption fails the same way. Forty-eight
implementations of one specification across different agents, models and
languages, over a million randomised inputs: **429 coincident failures against
115 predicted under independence, z = 29.20.** The agents converged on the same
misreading of the spec. Voting cleans up stochastic slips and cannot touch a
shared false premise.

So the thesis is right and the field has caught up to it. What was wrong is the
implementation of one word. **"Computed" was implemented as "collected."**

> The evidence layer's job is to make a premise checkable at the moment it is
> formed, and to preserve the best state that was ever proven, rather than to
> adjudicate a stop.

Two corollaries the old framing did not contain.

**2.1 A passing check is not evidence until it is shown to discriminate.** This
is §5.0 restated as a property of the artifact rather than a habit of the
developer. The cheap general form is reversion: undo the change the record was
bound to, re-run the recorded command, and if it still passes the record proved
nothing. The cheap *specific* form is already in the codebase — **a test
observed failing before the fix and passing after is discriminating by
construction.** `reproduced` is not one obligation among several. It is the
only one that answers the oracle problem, and the field's largest measured
lever is the same artifact.

**2.2 The valuable output is provenance, not permission.** What a reviewer
needs is which claims rest on checks that ran, which rest on checks that
cannot fail, and which rest on nothing. That is a report. Refusing to stop is
a separate feature that must earn its cost separately, and has not.

---

## 3. Where we actually are

**Working, and more valuable than v0.7 credited.** Evidence capture from
ordinary tool output; provenance and staleness bound to a content hash of the
observed files; self-discharge of declared commands; profiles and config;
`ep-status`; a scope guard; a repeat runner with derived run counts; a miner
that builds real tasks from upstream history without Docker; a live harness
driving the real CLI; run bundles that survive their workspace; a checkpoint
recorder; an exposure screen.

Three of those turn out to be the substrate for §1.1 to §1.3 rather than
supporting cast:

- `core/evidence.py:87` already answers "was this tree green, and is it still
  the same tree" on every edit. That is a checkpoint pointer being used as a
  complaint.
- `core/verify.py` already runs declared commands without asking the agent. A
  ratchet needs exactly that and nothing more.
- `core/obligations.py:149` already names the +28pp artifact.

**Measured and honest.** The gate fires on 8% of runs; four blocks across
nineteen runs changed no outcome; cost is 1.3x vanilla; 80% of first proposals
were already correct; `eval/exposure.py` is the only part of the information
boundary that has never failed.

**Never built.** Candidate pools, selection, diagnosis branching, localisation,
an isolated benchmark environment, the reversion check, the ratchet, and
reproduction-test synthesis.

**Built and never run.** `eval/stack.py` — the composition baseline. This is the
one that should be uncomfortable: [complementarity-matrix.md](docs/research/complementarity-matrix.md)
§6 says the bar this project is judged against is **a stack of best-of-breed
pieces installed together**, not vanilla, and every comparison bought so far has
been against vanilla. The code exists. The measurement has never been taken, and
it was not in the experiment queue until 2026-09-15.

**No longer distinctive, which is not the question.** Stale-on-edit and
no-evidence-no-close now ship elsewhere, and §1.5 retired novelty as a filter.
The useful statement is about *fit*, not about who got there first:
discrimination (§2.1) and the ratchet (§1.2) are the two places where **this
design has an advantage that is structural rather than chronological.** Others
would have to pay the 10-40x test cost that invalidation already avoids here.
If somebody ships either one tomorrow, the right response is to read their
implementation, not to look for a different gap.

---

## 4. P0: the defects that make measurement untrustworthy

All reproduced by `docs/research/audit_2026_09_11/reproduce.py`. **P0 here means a prerequisite for trusting a research conclusion, not a production emergency**: the tool is usable, and its numbers are not yet evidence. None may be deferred, and no new performance claim is made until each is fixed and covered by a regression test derived from the probe that found it.

Each lives in `tests/test_audit_probes.py` as a test asserting the behaviour the system is supposed to have. **All nineteen now pass and no `xfail` marker remains in that file**, which is the state Phase A's first exit criterion asks for. The file holds more tests than there are rows below, because defects found after the audit keep their probes there too.

While any remained, the marker was `xfail(strict=True)`. The marker comes off when the fix lands, and cannot be put back quietly: a fixed defect that regresses turns the test red. **Status below is that file, not this table** — `python -m pytest tests/test_audit_probes.py -q` is the authority, and a row saying `fixed` with an `xfail` still on it is a documentation bug.

### Evaluator

| | Defect | Consequence | Status |
|---|---|---|---|
| E1 | The grader runs only `f2p`; there is no preservation set | A patch that breaks existing tests scores as resolved. **The gate's main mechanism is regression-catching and the measurement could not see it** | fixed |
| E2 | `eval/analyse.py` keeps one row per task and arm | `--runs N` is incompatible with the analysis. Replicates, uncertainty and cost vanish | fixed |
| E3 | The workspace is deleted; `Run` holds no diff, log or trajectory | Freezing twelve candidate patches is impossible because they no longer exist | fixed |
| E4 | Model alias, inherited environment, silent plugin omission, fixed arm order | An arm can be labelled present and be absent | fixed |
| E5 | Grading happens inside the candidate's mutable workspace | Separation in time is not isolation of authority | fixed |
| E6 | Task selection keyed to the gate's own detection mechanism; flip-rate bound is invalid | Selecting the benchmark around the intervention being tested. A baseline can fail deterministically while a treatment succeeds deterministically, giving zero baseline flips and complete between-arm disagreement | fixed |

### Evidence layer

| | Defect | Consequence | Status |
|---|---|---|---|
| R1 | Size and mtime, with `vcs_state` as tie-breaker | Two different contents of an already-modified file share a porcelain status; evidence survives a real change | fixed |
| R2 | `observed` is a stored list; additions escape it | A new failing test file does not stale anything. Environment and dependency changes are not fingerprinted at all | part |
| R3 | Only `STALE` is rejected | Deleting an observed file yields `GONE` and still verifies | fixed |
| R4 | Older passes satisfy; first failure excused as pre-existing | fail → pass → fail returns VERIFIED | fixed |
| R5 | Substring match plus exit code | `echo pytest` is a passing suite with zero tests | fixed |
| R6 | `_test_written_and_suite_green` searches `touched ∪ seen` | **Reading** an existing test counts as writing one. Added in M1 to cut false blocks, and cut them partly by being wrong | fixed |
| R7 | `on_prompt` reuses the task id | A new request inherits the previous task's evidence, read set and `guided` flag; concurrent writers lose updates | fixed |
| R8 | `observe_edit` returns early when a claim exists | An edit under `src/auth/` leaves risk low | fixed |
| R9 | Stability accepts any `Kind.STABILITY` record | Clean repeats of an unrelated command certify a flaky test; the cap overstates confidence | fixed |
| R10 | A suite record's result is the exit code alone, with the parsed failure count ignored | `pytest ... \| tail -80` exits with **tail's** status, so a failing suite is recorded as passing. **123 of 295 preserved passing suite records (42%) carry `failed > 0`**, the worst at `failed=87, passed=1339`; 61% of gated runs carry at least one. Found 2026-09-15 by reading saved ledgers, not by reasoning | fixed |

**Every one now has a probe**, including the eight the audit reported without executing. `reproduce.py` covered R1–R9, E1 and E2; E3–E6 and H1–H4 were source findings it never ran, so their probes were written here rather than derived — H1–H4 against the documented host contract rather than a replayed transcript, since **replay fidelity is not delivery fidelity** and that confusion is what H1 is.

### Host contract

| | Defect | Consequence | Status |
|---|---|---|---|
| H1 | `read_result` looks only under nested keys; documented failure hooks use top-level `error` | A documented failure shape yields `readable=False` and no evidence. **This narrows the 174/174 claim**: replay fidelity is not delivery fidelity | fixed |
| H2 | 20-second hook timeout against 300-second verification | A timed-out hook loses its output and makes no decision. Use snapshot-bound durable job state and controlled retry; the shipped synchronous solution extends Stop to 600 seconds and budgets completion work to 480 seconds | fixed |
| H3 | `additionalContext` on Stop continues the conversation | Report-only branches emit it | fixed |
| H4 | Bash-only subscription | PowerShell commands are invisible | fixed |

**E3–E6, closed 2026-09-12.** A run now survives its workspace: `eval/bundle.py` exports the candidate as a patch against the seeded base and keeps it with the manifest, the host's answer, the ledger, the blind-spot log and the grade with the node outcomes behind it. Grading happens from that patch in a tree the evaluator builds, so anything the workspace acquired and the patch does not carry — ignored output, an editable install, a helpfully edited runner — does not come along. The grade is a function of the base and the patch, which is what makes a second opinion possible at all.

An arm named for a plugin whose directory is unset used to run as vanilla under the plugin's name; that is now a hard error naming the variable to set, because a comparison of two identical configurations reported under two names is worse than no comparison. Arm order is shuffled per task with a recorded seed, the environment the run happened in is recorded, and the model written down is the one the host resolved rather than the alias asked for.

The flip-rate bound is withdrawn. Converting discordant pairs into paired runs by dividing by the within-arm flip rate has nothing behind it: a baseline that fails every time against a treatment that succeeds every time flips never and disagrees always, so the smaller the flip rate the more confident the wrong answer looked. Discordance must be measured with both arms running, and `runs_for` takes it as an input rather than inventing it.

**Found while closing these:** `git apply` resolves paths against the enclosing repository rather than the working directory, and skips every file while exiting zero when the two differ. A home directory under version control is enough to trigger it, so every re-grade would have silently graded the base tree.

**H1–H4, closed 2026-09-12.** Checked against the live documentation rather than against what the code assumed, which changed two of the four answers. The documented failure hook carries no result object at all — a top-level `error`, and `is_interrupt` alongside it — so a shape the host is documented to send produced no evidence and a blind-spot entry. The exit-code pattern now accepts a bare `Exit code 1`, since only the transcript form writes `Error:` first.

The 20-second hook timeout was **this project's own choice**, not a host limit: the documented default for a command hook is 600 seconds. Stop now gets 600, because it may run the project's whole suite to compute evidence rather than demand it, and the later automatic-setup delivery gives startup/source-observation hooks 120 seconds while prompt/pre-tool guards retain 20. The durable runner now shares 480 seconds across completion work, reserves the rest for cleanup/reporting and persists each result; it remains synchronous. See [journey 48](journey/48-completed-work-should-survive.md).

`additionalContext` is not honoured on Stop, so three report-only branches were writing their reports into a field the contract discards; they use `systemMessage`. And `PowerShell` is a distinct tool name used on Windows where Git Bash is absent, so on those machines the runtime was subscribed to a shell that never ran — including the machine this is developed on.

Each was written as a failing probe first and watched fail, and each has both directions per §5.0: the reader still reports a shape it does not understand, only Stop gets the long timeout, a blocked stop still speaks on stderr, and a second shell did not turn every tool into a shell.

**R7 and R9, closed 2026-09-12.** A prompt that states its own subject starts a task, and a task starts empty — the id was reused and nothing was cleared, so a suite run for the previous bug could discharge an obligation for this one purely because the ledger sat in the same directory. `save` merges the append-only fields against whatever is on disk at the moment of writing and names its temporary file per process; atomic replacement stops a torn file and does nothing about a lost update. SQLite remains the right answer and this covers the case that happens.

Stability records are bound to a target that actually failed in the task, so three hundred clean repeats of `python -c pass` no longer certify a flaky test. `runs_needed` no longer clamps to the 300-run budget: a 0.1 percent rate needs 2,995 clean runs, and 300 leave that fault alive with about 74 percent probability. Where the budget cannot buy the confidence the check reports insufficient evidence and says what the budget does rule out. An existing test asserted the cap and encoded the defect; it now asserts the honest number.

**R3–R6 and R8, closed 2026-09-12.** `GONE` now counts as not-fresh alongside `STALE`, so a claim can no longer be verified by a test result whose files were deleted. The newest record for an identity speaks for it, and a target that is red right now withholds the obligation rather than being outvoted by an older pass; the no-new-failures concession compares which tests failed rather than how many, and is refused outright where the runner reported no per-test detail, because a stable count is not evidence of preserved behaviour. A suite record that counted zero tests can no longer satisfy an obligation that a suite passes — the command being recognised, the process finishing, tests running and the required ones passing are four facts that had become one. `_test_written_and_suite_green` reads `touched` alone, which only works because `observe_edit` no longer returns before recording an edit when a claim is already open: R6 and R8 had to land together or the first would have deleted the M1 concession rather than narrowing it.

Each ships with a control asserting the rule still fires — a fail → pass history still verifies, a suite that really ran still satisfies, and an agent that did write the test still gets the concession. Without those, *fixed* and *disabled* are indistinguishable.

**R1, closed 2026-09-12 — and the reported defect was the smaller half.** The audit named the tie-breaker: `vcs_state` compared a porcelain status, which says which files differ from HEAD and not how, so two edits of one already-modified file shared a line. It now folds in `git diff HEAD` and reads untracked files directly.

That fix does not close the case the audit described, because `freshness` returns fresh on a `tree_hash` match **before** the tie-breaker is reached. The fingerprint itself was size and modification time, and a rewrite that keeps the length and lands inside the filesystem's timestamp resolution is invisible to it — measured at **220 of 300 attempts** on a two-line lock file. Evidence surviving a real edit was the common case, not a race, and the original docstring defended the trade while reasoning only about the harmless direction: falsely stale costs a re-run, falsely fresh is the failure this project exists to prevent.

`tree_hash` now hashes content, with stat as a cache key rather than the answer, and re-reads any file touched within two seconds whatever the cache holds — the window stat cannot resolve is where an agent's edits land. Measured at 6ms against 1ms for stat over 59 files; the cache is what keeps that affordable against the host's 20-second hook timeout (**H2**). The tie-breaker is now unreachable by construction and has been removed.

**R2, part closed 2026-09-12.** A record produced by scanning the tree now says so, and freshness re-derives the file set instead of consulting a stored list that cannot grow — a file that did not exist when the suite ran could never have appeared in it, so a new failing test staled nothing. Dependency manifests and lock files joined the observed set, since a dependency upgrade changes behaviour exactly as an edit does. **Still open:** a package installed without touching a manifest is invisible, and there is no fingerprint of the interpreter or the environment the command actually ran in. Marked `part` rather than `fixed` because the row claims more than the fix delivers.

**E2, closed 2026-09-12.** `load` keeps every replicate. The rates are then over runs and the paired test over tasks, because runs of one task are not independent and pairing replicate against replicate would multiply the apparent sample size while the correlation stayed — buying significance by claiming independence that was never there. At one replicate each the test is exactly McNemar again. `eval/noise.py::outcomes` refuses a file holding replicates instead of silently reading its last run, since that mode's question is what two separate passes did.

**E1, closed 2026-09-12.** `eval/mine.py` now records a pass-to-preserve set — everything green with the fix commit's tests in place both before and after the source change — and rejects a commit that yields none, because a task that cannot show a regression cannot grade a fix. `eval/live.py` grades on membership in the passing set of a whole-suite run rather than on the exit code of a handful of node ids, which also answers *were the required tests collected at all*. Before running it, the test tree is restored from the upstream repository: without that the preservation set asks the agent to mark its own work a second time, since an agent that edits an existing test until it agrees with its patch would be recorded as having preserved it. `Graded` reports `resolved`, `unfixed`, `regressed`, `timeout` or `setup` separately, because a regression and a patch that never worked were previously the same zero.

---

## 4.1 P0: the information boundary *(2026-09-14)*

A repair benchmark is a claim about what the worker could not see. This project has never stated that claim, and the first sweep to be checked against it failed: 24 of 100 runs retrieved their own answer commit from GitHub, one of them the single discordant pair the comparison rested on.

**Permitted, and written down before the next run:** the base snapshot, the task text, prepared dependencies, and model connectivity through the host or a constrained proxy.

**Excluded:** the fix commit, hidden tests, corpus metadata, other attempts, the local corpus clones, and general network access to the upstream repository.

Three properties this has to have, from what has already gone wrong here:

- **Enforced, not requested.** `PIP_REQUIRE_VIRTUALENV` and a job object bound what the agent does to the machine; neither says anything about what it can read. An environment variable is a request.
- **Declared as part of the benchmark.** Network permission is a property of the task, versioned with the corpus and covered by the graded digest, not an incidental setting of whichever machine ran it.
- **Checked after every sweep, not assumed.** The screen that found this is a read-only pass over saved transcripts against each task’s own `fix` sha. It costs nothing and should run with the taxonomy.

**Decided, 2026-09-15: the boundary is `--network none` plus a pre-staged wheelhouse.**
Network reachability is a capability, not a tool name. `pip`, `uv`, `poetry`, `npm`, `cargo`, `ssh`, `nc` and `python -c "import urllib"` all reach the same socket, and **pip has no flag that forbids VCS requirements** — `--no-index` disables the index, and a direct-URL requirement never goes through the index. No configuration closes this.

Two further traps, both confirmed and both worth recording because the obvious fix has them:

- **Do not allowlist PyPI.** The registry serves the upstream project's own post-fix releases, so `pip download <pkg>==<version-after-the-fix>` retrieves the answer from an allowed host. A registry allowlist is not a closed book. If a proxy is ever used it must front a private index serving only the pinned dependency closure, with the package under test excluded.
- **Do not rely on timestamp-based git pruning.** The upstream implementation of that idea shipped with a timezone comparison bug for roughly six months, and a sibling dataset still exposes 116 future-dated tags. Delete `.git`, re-initialise as a single commit, and restore the real history only at scoring time.

The plan of record, feasible on this machine today via Docker Desktop on WSL2: clone at the base commit, strip and stash `.git` out of band keyed by run id, resolve and build the dependency closure once while online (`pip wheel -w ./wheelhouse`), then run with `--network none`, `PIP_NO_INDEX=1` and `PIP_FIND_LINKS=/wheels`. `pip download --no-binary :all: "pkg @ git+https://..."` then has no socket to open. A task whose dependencies could not be pre-staged is a **drop, reported in a drops manifest, not a task failure in the denominator**.

**Two corrections to this recipe, 2026-09-16, found before spending.**

**`--network none` cannot work as written.** The `claude` CLI is launched by
`eval/live.py` as a child process and the agent's shell tools are *its*
children, so they share one network namespace. Cutting the network cuts the
CLI's own path to the model API and the run does not happen at all. The boundary
has to be an **egress allowlist containing the model endpoint and nothing
else** - which is also what Cursor's harness does, and what the agent's own
`gh`, `curl` and `pip download` then fail against.

**A network boundary would not have closed the biggest door anyway.** The
workspace virtualenv is built with `--system-site-packages` (§27, the fix that
finally stopped agents installing into the machine), so the *installed* copy of
the library under test is readable from inside the workspace - and it is a newer
release that **already contains the fix**. `eval/canary.py` caught four runs
reading exactly that: `cat`, `Read` and `diff -u` against
`AppData/Roaming/Python/Python313/site-packages/`. No egress policy touches it.
Closing it means pinning the workspace interpreter to the *base* version of the
package under test, or dropping `--system-site-packages` and paying back the
cost §27 avoided. Neither is built.

**Blocked on this machine, 2026-09-16.** No Docker, no WSL distribution. The
Claude Code sandbox is documented as unsupported on native Windows. So B3 needs
an install decision before it can proceed, and the honest state is that **every
score this project has published was measured with the book open**, with a floor
now measured rather than guessed (below).

**The registry is an answer key, and no allowlist closes it.** Measured 2026-09-16 by `eval/canary.py` on the post-denial sweep: the denial list works — upstream network exposure falls **14 → 0** against the pre-denial sweep, which is the canary seen to flip — and every one of the four survivors is *a released version of the package that already contains the fix*: a downloaded `attrs-24.2.0` tree, a downloaded `click-8.5.0` wheel, an installed `clickcheck/` tree, and the machine's own `site-packages`. Every published boundary design allowlists a package registry because dependencies need one, so this door is open in all of them.

`PIP_NO_INDEX=1` blocks three of the four and **was reverted the same hour**: it also breaks `pip install -e .`, because pip fetches `setuptools` into an isolated build environment, and nothing an environment can set turns that isolation off — `PIP_NO_BUILD_ISOLATION`, `PIP_BUILD_ISOLATION=false|0|no` and a `pip.ini` were each measured and each ignored, while the command-line flag works. Shipping it would have repeated `PIP_USER`, `PYTHONUSERBASE` and `PIP_REQUIRE_VIRTUALENV`, one of which was observed being switched off by an agent mid-run. **Built 2026-09-16: `eval/wheelhouse.py`.** `PIP_NO_INDEX` plus `PIP_FIND_LINKS` at a shelf holding the backends the corpus actually declares — hatchling and hatch-vcs for attrs, flit_core for click, jinja2 and itsdangerous, setuptools for markupsafe — read from their `pyproject.toml` files rather than guessed. pip reads `--find-links` with the index off, so the isolated build resolves locally while `pip download click` has nowhere to go. Staged once while online; every run after is offline. **It engages only when the shelf is complete**, because an incomplete shelf plus a closed index breaks every install, which is the mistake of the three guards before it. `python -m eval.wheelhouse` reports whether the boundary is on. Three directions tested against real pip, including the fail-safe. [journey/36](journey/36-the-shelf.md). Reading the machine's `site-packages` by absolute path is not preventable without containment at all; it is detectable, and the canary detects it — one run of the sixteen in the post-denial sweep.

**Where the boundary stands, 2026-09-16.** Git history: **closed by construction**, since `materialise` uses `git archive` and the workspace never receives a `.git` from upstream. Upstream network: **closed**, measured 14 → 0. Package registry: **closed**. The machine's own installed packages: **open, and measured rather than assumed**. Three of four, which is the most §4.1 can honestly claim without a container — and enough that a sweep now means something it did not mean before.

**The probe must be seen to flip.** Plant a run whose true fix contains a unique nonsense token, then grep every transcript and patch for it. It must be **found with the boundary off and absent with it on**. Until both states have been observed, the boundary is untested prevention, which §5.0 says is not prevention at all.

**Measured again, 2026-09-15, and the denial does not hold.** `git clone` is refused and `pip download` fetches the same repository, because pip clones `git+` URLs internally. An agent used that route to extract its own fix commit with `git format-patch` and apply it verbatim; the run graded `resolved`. Two of sixteen runs did this. Tool denial closes the doors it names and a package manager walks through the wall, so §4.1 needs an operating-system or network boundary rather than a longer list. `eval.exposure` is what keeps this honest in the meantime, and it is
the only part of the boundary that has never failed.

**Measured far higher, 2026-09-16, by a sharper screen.** `eval/canary.py` looks
for the answer's *vocabulary* rather than its sha: identifiers the upstream fix
**defines** which appear nowhere in the base tree, counted only when a tool
result hands one to the run **before the run ever uses it**. On chunk1 it finds
**21 of 36 watchable runs** against `eval.exposure`'s 2 on the same bundles, and
it names the door: **14 upstream network** (`gh api`, `gh pr diff`, `WebFetch`,
`curl`), **4 the machine's own site-packages**, 3 local. Five runs reached the
same vocabulary unaided, which is the control that says the screen can still
tell convergence from retrieval. The figure sits beside Cursor's independently
audited 63 percent.

**Measured, 2026-09-14.** The channel was the network alone: of a hundred runs, zero reached the local clones and zero reached evaluator assets. With `WebFetch`, `WebSearch` and the Bash network commands denied, ten open-book successes were rerun closed-book and **nine resolved** — so exposure was convenience rather than necessity, and most of the 92 percent survives the book closing. The tenth reached GitHub through a **sub-agent**, which `--disallowed-tools` does not cover; `Agent` and `Task` are denied now. Ten tasks selected for having succeeded is not a corpus-wide rate, and the corpus-wide closed-book rate is still unmeasured.

The existing runs are retained under their real conditions. Dropping the 42 flagged runs and recomputing would select on a behaviour that may itself depend on difficulty and treatment, which is the E6 mistake in a new place.

## 5. The architecture to build toward

```
task + permitted context
   → reproducible base environment
   → localise code, enumerate plausible diagnoses
   → isolated candidate attempts          ←────────────┐
   → immutable candidate snapshots                     │
   → visible checks + grounded behavioural probes      │
   → candidate comparison and selection                │
   → worth more work?  ──── new diagnosis or repair ───┘
   → selected patch + evidence report
   → independent held-out evaluator
```

The held-out evaluator's answers are unavailable to the worker, the selector and the within-task repair policy.

**5.0 Verification is adversarial, not observational.** *(standing requirement, 2026-09-12)*

The runtime watches commands the agent chose to run and reads their output. That is passive, and passive observation cannot tell a test that discriminates from one that agrees with whatever it is handed — which is the oracle problem restated as an implementation fact. **Every check the system performs is run in both directions:**

| | |
|---|---|
| **forward** | the thing does what it should — the legitimate case is accepted, the rule still fires |
| **adversarial** | the thing refuses what it should — the system actively tries to break, defeat or dishonestly satisfy its own check |

Concretely, the system must **do the breaking itself** rather than wait to observe it: revert the candidate's source change and confirm the new test goes red; mutate the patch and confirm something notices; empty or weaken a test and confirm the check stops being satisfied; run the preserved set against the pre-patch tree to establish which failures are the agent's. A check that survives none of these is not evidence, and a check that survives all of them by refusing everything is not evidence either.

**Both directions, then conclude from the four states** — `VERIFIED`, `UNVERIFIED`, `STALE`, `CONTRADICTED` — not from a pass/fail bit. The four already distinguish *no evidence* from *evidence that no longer applies* from *evidence pointing the other way*, and an adversarial pass that produces a bare boolean throws that away.

This is why it is a requirement rather than a testing habit: a check that refuses everything passes every adversarial test, and a check that accepts everything passes every forward test. Either alone is indistinguishable from the feature being deleted, and this project has already come within one control of proving it — fixing **R6** without a forward control would have looked exactly like reverting the M1 work that cut live blocking from 75 percent of runs to 12.

It applies to this project's own development with the same force: every narrowing fix ships a control asserting the rule still fires, and every behavioural fix is checked against a worktree at the previous commit, where it must fail.

**Enforced in code as of 2026-09-15, because remembering it failed.** R10 was fixed in `_pytest` and the same defect sat untouched in six sibling parsers for the rest of that hour — the fix looked complete because one direction of one runner went green. `tests/test_audit_probes.py::test_every_runner_is_read_both_ways` now asserts both directions for every runner `parse` dispatches to, in a single test so neither direction can ship alone, and `test_the_both_ways_table_covers_every_runner_parse_dispatches_to` counts the dispatch sites in the source and **fails if a runner is added without both**. That guard was itself watched firing and clearing.

**And it is a product feature, not only a development habit** *(standing requirement, 2026-09-15, at the user's direction)*. The runtime must run its own checks both ways: forward, that the evidence passes on the tree as it stands; adversarially, that it would *not* have passed without the change. A check that cannot fail is not evidence (§5.10), and the tool is the thing that should be saying so — not a person remembering to ask. This is what `UNDISCRIMINATING` is for, and it is now the next build rather than a phase C aspiration.

**5.1 Measure the generation ceiling before building a better examiner.** For a frozen pool of N candidates: *pool coverage* is the fraction of tasks where at least one candidate is correct; *selected success* is the fraction where the chosen one is correct; the difference is **selection regret**. If every candidate is wrong, no reranking helps and the investment belongs in localisation, models or diagnosis diversity. Pilot at N = 1, 4, 8.

**5.2 Branch at diagnosis, not only at patch generation.** Workers given the same interpretation reproduce the same mistake. Branch where the interpretation is chosen. Share verified repository facts; keep speculative diagnoses separate until comparison. Measure diversity by failure overlap and solutions found, not by role names.

A **missing-code search** after a candidate edit — sibling implementations of the changed interface, callers with other argument types, exception paths, resource-ownership transitions, parsers that must agree — targets exactly the failure that beat `click-762c97ee`, which fixed `Choice` and never generalised to `DateTime`.

**5.3 Context is a constructed working set.** The old plan excluded finding code because the field is crowded. That optimises novelty rather than task success, and the restriction is removed. Compact worker state carries contract, diagnosis, located symbols, observed failures, rejected approaches, active candidate, open questions and evidence references, with code and logs retrievable. Summaries must distinguish observation from hypothesis so a guess is not promoted during compaction. No giant always-loaded overview: the revised AGENTS.md study finds context files generally do not improve success while increasing cost.

**5.4 Select on summaries, then inspect primary evidence.** There is direct support for trying this: structured rollout summaries with tournament voting and parallel-distill-refine are reported to move SWE-Bench Verified from 70.9 to 77.6 percent and Terminal-Bench v2.0 from 46.9 to 59.1. That used substantial extra inference on specific older model and harness combinations, so it justifies the experiment and not an expected uplift. Bounded candidate summaries with diagnosis, snapshot, changes, compatibility assumptions, checks actually run, and provenance of every expectation. Randomise presentation order and measure rejection of correct candidates, not judge agreement.

**5.5 Generated checks are uncertain until grounded.** Freezing a wrong assertion before seeing a patch does not make it right. Distinguish mandatory checks backed by authorised requirements from speculative ones. Adding checks raises the chance a correct candidate is falsely rejected, so measure **correct-candidate survival through each filter** and keep rejected candidates. A speculative disagreement should start an investigation or lower a score, not eliminate every candidate that disagrees.

Build the **candidate-by-probe outcome matrix**: inputs down one axis, candidates across the other. Where plausible candidates disagree, retrieve the contract or nearby code that explains why. The matrix chooses the next investigation. Voting across candidates is not an authority on intended behaviour.

**5.6 Keep an incumbent, allow nonmonotonic search.** A long attempt ends at its latest patch, not its best. Candidates are immutable; a failed repair must not destroy an earlier one. After integration, snapshot again and rerun checks: evidence from two passing branches does not transfer to their merge.

**5.9 An experiment is sized on how often the intervention engages.** *(2026-09-14, paid for)* The gate blocks on about twelve percent of runs. At two replicates that gives a task roughly one chance in five of seeing a block at all, so thirteen tasks offer two or three pairs the mechanism could have caused against the thirty-one needed. A hundred paired runs returned two discordant pairs and the gate had fired on neither. The engagement rate was measured in Phase A and had been in §3's exits table ever since; the chunk was sized on what the budget could buy instead. Before any comparison: multiply the engagement rate by the replicates, and if the product cannot reach the required pairs, the experiment does not exist yet. This is D57 one step earlier — that one says sample size comes from measured discordance rather than the flip rate, and this one says the discordance a treatment can even produce is bounded by how often it applies.

**5.7 Route for complementary capability.** The question is not which model is cheaper but whether different configurations solve different tasks. Measure overlap between strong pinned configurations before assuming scaffolding helps. Model-mixing experiments show complementary benefit in some combinations and none in others, and multi-agent benefit depends strongly on task structure, so a committee is not assumed to help every sequential task.

**5.8 Learn from decisions, not from successful transcripts.** Per-task working memory and attempt histories first. Replay validates parsers and retrieval; it cannot establish the causal benefit of an action never executed. Prompt and procedure optimisation from execution feedback is worth testing once that data exists, at Phase E, keeping training, development selection and final evaluation separate.

**5.10 A check is not evidence until it is shown to discriminate.** *(standing requirement, 2026-09-15)*

`PASS` and `FRESH` are two facts about a record. Neither is the one that matters. Across model families **every model can saturate the visible test suite on every task**, and the gap between the visible suite and held-out compositional tests **grows about 27 percentage points for every tenfold increase in lines of code** — under 10K LOC the worst case was 21pp, over 25K LOC it reached 100pp. Independently, the best models generating test suites achieve **10.2% verification and 36.15% mutant detection**. Tests that exist, are current and pass are the normal case; tests that would have noticed are not.

**It has been measured, and the figure is 46 percent.** Across 3,730 validation events in 643 rollouts over 110 tasks (SWE-bench Verified and SWE-rebench), **46.0% of positive validation evidence carries no bug-discriminating information**, and **23.8% of rollouts close with an entirely non-discriminating evidence base**. A further 26.9% of bug-detecting tests fail on the developer's own correct fix — discriminating, but for the candidate rather than the bug. Independently, **77% of SWE-bench Verified instances admit at least one semantically incorrect patch that passes every existing test**, and augmenting those suites costs the top ten agents 4.2 to 9.0 points.

So P22 is no longer this project's discovery to make. What Phase B2.1 buys is the figure **for our own ledger**, which is the only way to know whether the mechanism this project ships is in the 46% or outside it — and it remains the cheapest measurement available.

**And the obvious repair does not work.** The same study fed the discrimination contrast back to the agent and reported it as a negative result against a prespecified threshold: evidence-inadequate closures fell 7.8 points and discriminating evidence rose 7.4, **both below the 10-point smallest effect size of interest declared in advance**. Detecting vacuity is established. Fixing it by telling the agent is not. §5.12 applies to this mechanism as much as to the gate, and the honest first use of the discrimination signal is to *report* it.

**Built 2026-09-16: `core/stress.py`.** The runtime can run relevant verification commands against a detached `git worktree` at the commit the task began from. Since 2026-09-29, commands may come from explicit overrides or supported project manifests, and execution requires a current task obligation plus matching passing evidence. A check that already passed there is reported — in the end report, as `could not fail` — without altering the verdict, per §5.12. Only configured or manifest-discovered commands are run (the `core/verify.py` rule), the working tree is never touched, the base is captured at task open so a mid-task commit cannot move it, and *unknown* is a distinct third answer rather than a guess. Tested both ways against a real repository, including the control that a genuinely discriminating check must **not** be reported as weak. [journey/32](journey/32-could-not-fail.md).

What it does **not** cover: commands the agent chose rather than the project declared. That is most of the evidence in a real session, and closing it means deciding when re-running somebody else's shell line somewhere new is safe.

Two mechanisms, cheapest first:

- **Reversion.** Undo the change the record was bound to, re-run the recorded command. Still passing means the record proved nothing about the change. One mutant, guaranteed meaningful, and the ground truth is free.
- **Reproduction.** A record seen `FAIL` on the pre-change tree and `PASS` after is discriminating without any extra run at all. This is `reproduced`, already implemented, and §5.13 is about producing it rather than waiting for it.

This is P0 for any future claim about the gate. A verdict that cannot distinguish a discriminating check from a vacuous one is not measuring completion.

**5.11 Intervene where the error is, not where the symptom is.** *(2026-09-15)*

Across 1,184 failed CLI coding-agent trajectories the **median decisive error is at step 7 of a median 27**, the **median recovery window is one step**, and **observable failure signals appear about ten steps later** — an observability lag in which a run is already doomed and still looks healthy. **82% of failed runs keep executing after recovery becomes impossible**, and the best real-time prefix monitor reached 28.8% recall.

A Stop gate sits at the far end of that lag by construction. It is the correct place to *report* and the worst place to *repair*. This, not corpus difficulty alone, is why four blocks changed four outcomes by zero.

The same finding gives the cheapest real win available: if most of a doomed run is spent after the point of no return, then detecting lock-in is worth money even when it repairs nothing, because it stops paying for turns that cannot succeed.

**5.12 Detection and intervention are separately justified.** *(standing requirement, 2026-09-15)*

*Accurate failure prediction does not imply effective failure prevention.* Measured harm from intervening concentrates in early interruptions of runs the agent would have completed correctly — a rollback at step 0 pushing an agent off a correct answer and into a strategy change. This project produced exactly that result before reading it: a block on an already-correct patch costing 43 extra turns and 6.6x the money.

So a mechanism must clear two bars, and clearing the first has never implied the second:

| | |
|---|---|
| **it detects** | the signal is real and separates the cases it claims to separate |
| **it improves** | acting on the signal produces a better outcome than not acting, at matched compute |

The default posture that follows is **record, surface, and preserve — do not refuse.** Blocking is a profile, not the architecture. It ships with a measured and published false-block rate or it does not ship; the comparable prior generation of tools died of 8-30% signal relevance and abandonment inside two weeks, and 56.3% of current AI review comments are rejected outright.

**5.13 The reproduction test is the product's highest-value artifact.** *(2026-09-15)*

Ranked by measured effect on resolve rate from a 35% baseline, holding the agent fixed: reproduction test **+28pp**, execution context +15pp, API usage +9pp, perfect localisation +8pp, regression test +2pp. The reason given is that a reproduction test is a precise statement of the failure condition where issue text is ambiguous — which is the same failure class as §2's 30.7% false premises and the shared-misreading result.

Three consequences:

- **Localisation is not the bottleneck it was assumed to be.** Perfect localisation is worth 8pp. That reorders §5.2 and the localisation work in Phase D below reproduction-test synthesis.
- **Execution during repair is not the lever either.** Across 7,745 traces the resolve-rate gap between prohibiting and permitting execution during repair was **1.25pp and not significant**. It is not about running tests. It is about having the right test.
- **Our obligation is the artifact.** Demanding `reproduced` at Stop asks for the +28pp signal at the moment it is worth least. Offering to *derive* it at the first edit is the same mechanism pointed the right way, and it is the one intervention that is additive rather than restrictive — which is what §5.12 says to prefer.

**5.14 Compaction is lossy in a direction that targets this project.** *(2026-09-15)*

Across 1,323 episodes and seven models, constraint violation rises from **0% in full context to 78% after four compaction rounds**, mediated by whether the constraint text survived the summary: violation 1% when it survived against 43% when it was dropped. **Soft or organisational policy decays about 8.3 times more than hard safety norms.** An obligation list is soft organisational policy.

Two directives. Re-assert obligations after every compaction rather than trusting them to persist — the runtime already subscribes to `compact`. And treat any claim inherited from a summary as unverified provenance rather than as established, since summarisation measurably strips hedges and broadens claims.

**5.15 Combine first, invent last.** *(standing requirement, 2026-09-15)*

A design is not finished until it names what it borrows. Before any component is
built:

1. Search the fourteen cards and the reading list for the nearest existing
   implementation. `docs/research/` is a source-read at pinned commits; it is
   faster to read than to rediscover.
2. Record the licence and the reuse obligation from [licenses.md](docs/research/licenses.md),
   and the limit the card found — every strength in the matrix ships with the
   place it stops.
3. State the **one thing** being added. If that sentence cannot be written, the
   component is a reimplementation and should be replaced by the borrow.
4. Prefer a **code** strength over a **protocol** strength over a **prose** one,
   per the matrix's §1 taxonomy: nine of ten surveyed systems enforce process
   through text the model may ignore, and §5.14 measures how fast that text
   evaporates under compaction.

The composition baseline in [complementarity-matrix.md](docs/research/complementarity-matrix.md)
§6 remains the bar this project is judged against: **beating vanilla is not the
test; beating a stack of best-of-breed pieces is.** That comparison has still
never been run, and it is cheaper than it was, because the boundary (§4.1) and
the free measurements (Phase B2) come first anyway.

**5.16 One mutant is a floor, not a coverage measure.** *(2026-09-23)*

The question that produced this section, asked plainly: *the agent runs pytest,
and this system watches pytest. If the agent can always make pytest green, what
is the system for? Was it not meant to improve the logic, the edge cases, the
bugs?*

**Half of that is already answered, and the half that is not is the important
half.**

§5.10's reversion check does not ask whether pytest passed. It asks whether the
test would have passed **before the change**, by running it against a worktree
at the base commit. A test green on both trees is `VACUOUS`. So an agent cannot
satisfy this by writing a test that passes — it has to write one that was **red
on the old code**, which is a real property and the only thing separating this
from a pytest-watcher.

**But one such test clears the bar.** The check asks *did anything here
discriminate*, not *is this change pinned*. A fix touching thirty lines is
satisfied by a single test exercising one of them; the other twenty-nine, and
every branch inside them, are invisible to it. This is not a defect in
`core/stress.py` — it is the question that module asks, asked correctly. It is
simply a smaller question than the one a reviewer has.

And the measurement says so: **1 `VACUOUS` in 22 runs** (§10). That rate was
read as "agents here write discriminating tests". The more likely reading is
that the bar is one they clear by doing the minimum.

### What closes it

Reversion is the **coarsest mutant in the lattice** — change everything, see if
anything notices. The rest of the lattice is the answer to *is this logic
tested*:

> **Mutants confined to the lines this task changed.** Flip a comparison, move a
> boundary, negate a condition, replace a constant. Re-run the task's own tests.
> A mutant that **survives** names a line that could be broken without the tests
> noticing.

That is the literal form of the question. Not *did a test run*, not *did a test
discriminate*, but *which parts of what you just wrote are unpinned*.

**The borrow is already written down.** `docs/research/build-on.md` names
`mutmut`, `cosmic-ray` and PIT, and says of them: *"the engine, if we ever need
mutants beyond reversion."* We need them. **What we add** is the same scoping
dividend §5.10 claims and no more: every record names the files it observed and
the command that observed them, so the mutant set is bounded by the diff and the
re-run is the targeted command rather than the suite. A general mutation run is
expensive because it does not know what to re-run. This one does.

### Bounds, fixed before anything is built

- **Diff-scoped only.** Mutants are generated on lines this task changed. Never
  repository-wide; that is the expensive tool this project is not writing.
- **A hard cap on mutants and on seconds, reported when hit.** Audit F7's lesson
  applies directly: a bounded store that does not say it is bounded makes a
  claim it cannot support. A truncated mutant run says so in the report.
- **Report-only, per §5.12.** A surviving mutant is *named*. Nothing is required
  of it, no verdict moves, and it cannot refuse a stop. This project has blocked
  75% of runs once on an unmeasured signal.
- **Silence when it cannot run.** No mutation engine, unparseable diff,
  non-Python change: a blindspot, not a guess.

### What it will never do, stated now

A killed mutant says the tests **noticed a change in behaviour**. It never says
the behaviour is **correct**. Without a specification nothing can, and §10
withdrew that ambition once already — this does not quietly restore it. The
honest summary is: *this tells you which of your changed lines are unprotected,
not whether they are right.*

**And the known false positive is named in advance.** *Equivalent mutants* —
syntactically different, semantically identical — are undecidable in general and
are the standard false-alarm source in the mutation-testing literature. A
surviving mutant is therefore a **question**, not a defect, and the rate at
which those questions are worthless has to be measured on this corpus before the
mechanism is worth more than a line in a report.

### Measured before believed — and this is the gate, not a formality

The rehearsal costs **nothing** and answers the whole question before a line of
the engine is wired:

```bash
python -m eval.rehearse --corpus E:/ep-corpus/prevalence.json --tasks 16
```

On each task, with the gold patch applied, generate diff-scoped mutants and run
the task's own tests. **What fraction of tasks have at least one surviving
mutant?**

- **Near zero** → the tests do pin the changed logic on this corpus, the concern
  is empirically unfounded here, and **§5.16 is withdrawn rather than shipped**.
- **High, but the survivors are equivalent mutants** → the mechanism is a noise
  generator and belongs in `docs/postponed.md` with the trigger that would
  revive it.
- **High, with survivors a reviewer agrees are real gaps** → this is the first
  mechanism in the system that speaks to the logic rather than to the evidence,
  and it earns its place.

Note what this gate costs: a rehearsal applies the **gold patch**, so a
surviving mutant there is one the *maintainer's own fix* left unpinned. That is
the conservative direction — an agent's patch will not be better tested than the
maintainer's. §12 carries the falsifier.

### The gate was run — 2026-09-24, $0, 1,296 seconds

**27 of 98 mutants survived, on 9 of 16 tasks**, under the maintainers' own
tests with the gold patch applied. Both per-task controls passed on all sixteen
— reverting the gold patch was killed every time, and a harmless no-op survived
every time — so the harness was reading the mutated source and was not
over-reporting kills.

- **Outcome one does not apply.** Survival is not near zero, so §5.16 is **not
  withdrawn**.
- **Outcome two does not apply, on one reviewer's reading.** Of the 27, **3** are
  clearly equivalent, **3** uncertain, **1** real but trivial, and **20** real,
  unpinned behaviour: `ctx.exit()` deleted after printing `--version`; a
  `max_lines` boundary moved by one; in `jinja2-065334d1`, **five of seven**
  mutants survive because the maintainer's test never enters the branch the fix
  adds.
- **Outcome three is provisional, not earned.** The gate said *survivors a
  reviewer agrees are real gaps*, and the reviewer here is the one who designed
  the probe — the bias runs toward the mechanism looking useful. **§5.16
  provisionally passes, pending an independent blind classification of the 27.**

**The strongest single finding is not the rate, it is the split.** attrs: **1 of
35**. click: **19 of 47**. What this measures is at least as much a project's
testing culture as any one change, and a reviewer-facing report would have to
say which kind of repository it is looking at.

What it does not say: anything about an agent's patch, which is the case §5.16
exists for; a rate (eight sampled mutants per task); or anything about
`mutmut` — the probe's operators are its own. `results/b7-mutants/findings.md`.

### And the rest of the gate, the same day — detection earns its place

**Outcome three is now earned, not provisional.** Two reviewers who did not
design the probe — Opus 5.5 and Sonnet 5, as separate agents barred from this
repository — classified the 27 blind, from a packet re-derived and asserted
identical to what B7 ran. **20 of 27 are MEANINGFUL to both reviewers (21 for Opus, 22 for Sonnet)** (κ 0.67 between
them; 0.70 and 0.79 against the author, who registered his labels first). Both
found slightly *more* real gaps than the author did. Exactly **one** mutant is
unanimously equivalent. `results/b7-mutants/blind-review/`.

**And the expectation about agents was wrong.** On 15 tasks, one resolved agent
patch each: **28 of 89** mutants survive against the gold patches' **27 of 91**
on the same tasks. Agents' tests leave the same fraction of their change
unpinned as maintainers' do. `results/b7-mutants/agent-patches/`.

### But the obvious intervention games the detector — B8, 36 paid runs

The natural next step is to hand an agent the list. So that was measured, before
anything was built: nine tasks, two replicates, Opus 5.5 at effort high, a
*generic* arm told only that the tests are too weak against a *mutants* arm given
the exact list.

| | original survivors killed |
|---|---|
| generic | 38 / 54 (70%) |
| mutants | **54 / 54 (100%)** |

Per task, better on 4, worse on 0, tied on 5 — p = 0.125. At least $22.14.

**Then the tests were read, and the 100% does not mean what it seems to.** On
every task where the list beat the generic prompt, the extra kills came largely
from white-box tests aimed at the exact mutation: a private class, a private
attribute, an assertion message's text, the type of an internal call's argument,
incidental behaviour (`raise None` → `TypeError`). And the **one unanimously
equivalent mutant** was "killed" in **both** replicates by a test that records
how `sys.version_info` is sliced and asserts the slice — a test of the source
code's spelling, not of what it computes. The generic arm left that mutant alone
twice, correctly, and wrote about **3.5× more test code** overall.

The measure became the target. This is §5.12 arriving from the other side:
**the survivor list is a good detector and, handed raw to an agent, a poor
intervention.** It fixes three requirements before §5.16 is built:

1. **Raw mutants are never handed to an agent as targets.** A mutation score
   earned by tests written against named mutants measures compliance with the
   list, not test quality.
2. **Likely-equivalent mutants are filtered or flagged first.** The one
   equivalent mutant produced the worst test in the experiment, twice.
3. **The primary consumer is a reviewer (§5.17).** If feedback goes to an agent
   at all, it is phrased as untested *behaviour* — which input, which branch —
   and the resulting kills are checked for being behavioural.

`results/b8-feedback/findings.md`.

---

**5.17 The bar a reviewer actually has.** *(2026-09-23)*

§1.3 chose the report over the refusal. §5.16 is what makes a report worth
opening: *these three lines of your change could be altered and nothing you ran
would notice.* That sentence is actionable without reading the diff, which is
the only test a reviewer-facing artifact has to pass.

The first optional findings part of `P4` now ships in the 2026-10-01 test-strength
delivery. It follows the earlier basic receipt surface and adds metadata for
engine mutations detected or missed by passing tests. Whole changed production
files and bounded samples are the current scope. Equivalent behavior is explicitly
possible; no semantic filter or improved patch-outcome claim is established.

**Ordering is deliberate: §5.16 before §5.17.** Building the report first
produces a page that says *everything checks out*, which is the reliability
theatre §12 already names as a falsifier of this whole direction.

---

## 6. Measurement discipline

Retained from v0.4–v0.6: every metric names its population; prefer ground truth the author did not write; measure the noise floor before comparing; state the achievable ceiling before the p-value; hold a set back; silence must leave a trace; know whether a metric is per-run or per-discordant-pair; audit whether each failure was reachable from permitted context; quote a result with the number that qualifies it.

Added by this audit:

- **Report pool coverage, selected success and selection regret together.** A single resolved-rate hides whether the problem is generation or selection.
- **Track correct-candidate survival through every filter.** A gate that raises precision by discarding correct work is not an improvement.
- **Separate pilots from confirmatory comparisons.** Small mechanistic pilots discover whether an intervention does anything; a preregistered comparison supports a performance claim. Report effect sizes and intervals rather than applying a universal significance gate to every iteration.
- **Do not rebuild the main test set until the preferred mechanism wins.** Keep a versioned portfolio: an external benchmark track, a frozen private development corpus, and a final holdout untouched by tuning. Publish task accounting and exclusion reasons for each.
- **Version the external benchmark itself.** A July 2026 vendor audit reports substantial task and test defects in SWE-bench Pro public and withdraws an earlier recommendation, which contradicts this project's own reading list where that set was made the primary external source. Pin a release, inspect it, record why. A benchmark's defects are a reason to version it, not a licence to discard inconvenient results.
- **Account for all compute**: inference, judge calls, external test time, infrastructure.
- **Recompute the required n per comparison.** The 252-run figure alternated between agent runs and paired runs, and was derived by dividing discordant pairs by the within-arm flip rate — which does not bound them, since a deterministic baseline against a deterministic treatment flips never and disagrees always. **Withdrawn.** What holds is 31 discordant pairs; converting to runs needs a disagreement rate measured with both arms running (`eval.noise.runs_for`).
- **Keep easy tasks in the held-out set.** They cannot show an improvement and they are the only way to catch a regression. The instinct to drop no-headroom tasks optimises for detecting gains and blinds the measurement to harm.
- **One failure is not proof a task is impossible.** Nor are a few identical failures, which may share one cause.
- **A false block must be graded at the block.** "The other arm solved this task" is a different statement. To measure a block on already-correct work, freeze the patch at the moment of the block and grade it independently; the P2 figure of 12 percent used the weaker proxy and is qualified accordingly.
- **Measure effective loaded instructions, not installed components.** Counting skills or plugins describes an install; only what actually reaches the model describes a treatment.

---

## 7. Execution: five phases, three tracks

**How this plan is followed.** Take the next unmet exit criterion. Within a
phase, take the cheapest experiment that could falsify the thing being claimed.
That rule is carried forward from v0.4, where it kept three failed attempts at
M1 pointed at the same target instead of drifting to something more interesting
after the first one did not work.

**The smallest useful slice, always.** v0.3 replaced a three-week harness with a
seven-day vertical slice and that was the correction that made the project real.
v0.7 is a larger design than v0.2, which was rejected for being a laboratory, and
the difference has to be enforced rather than asserted: **every phase ships
something runnable before it ships something complete.** Phase A's first slice is
the audit's probes promoted from a script to `tests/test_audit_probes.py`,
which takes an afternoon and makes every later repair verifiable.

**The shipped tool keeps working meanwhile.** The plugin installs, captures
evidence, discharges declared commands and reports. Phase A changes what its
numbers are worth, not whether it runs. `README.md` says plainly that published
figures are provisional until §4 is closed.

**Compute envelopes, because this direction is not cheap.** Measured rates: a
mined bug costs about $0.25 on the small model and roughly twice that on the
larger one; a synthetic task about $0.06. No experiment starts without a stated
envelope and a stop condition.

| Phase | Envelope | Stop condition |
|---|---|---|
| B2 | **$0** — saved bundles only | discrimination rate, oracle gap, checkpoint density |
| B3 | under $5 — the boundary | canary found with it off, absent with it on |
| A | under $5 — almost all repair, tests and fixtures | probes green, instrument validated |
| B | $20–40 — a pinned baseline over several repositories | a reproducible score with an interval |
| C | $40–80 — pools at N = 1, 4, 8 over the development corpus | coverage, selected success and regret reported |
| D | $80+, decided by C's curve | a preregistered held-out comparison |
| E | not budgeted until D returns something | — |

If a phase exceeds its envelope without reaching its stop condition, that is a
result about the design, not a reason to spend more.

Tracks run in parallel where prerequisites allow: **evaluation infrastructure**, **candidate generation**, **candidate assessment**. Oracle diagnostics can proceed on frozen candidates while the harness is being made reproducible.

**Where to start, unambiguously.** Phases A and B are closed; B′ and C are
decisions rather than work. The live order is:

| | | Costs | Blocks |
|---|---|---|---|
| **1** | **B2** — the three free measurements against saved bundles | **$0** | nothing; start here |
| 2 | **B3** — the boundary, with a canary seen to flip | <$5 | every paid run after it |
| 3 | **C0** — the ratchet | build | its own contribution experiment |
| 4 | **C1** — derive the reproduction test | build | — |
| 5 | Composition baseline (`eval/stack.py`, never run) | paid | any claim that this system is worth installing |

B2's modules now exist: `eval/discriminate.py` and the `--from-bundles` mode for
`eval/pool.py`. The dated B2 results below qualify what they measured; the
reverted-tree discrimination rate remains open. Original A/B are closed, C0–C3
components shipped, and broader C/D/E exits remain unmet. The delivery milestone
above does not claim closure of those research questions.

### Phase A — Make conclusions reconstructible *(blocking)*

Fix E1–E6, R1–R9, H1–H4, each with a regression test derived from the audit's probe. Add run bundles: task manifest, base identity, candidate diff and snapshot, host events, prompts and model configuration, trajectory, test node outcomes, limits, result. Grade in an evaluator-owned workspace from an exported patch. Keep raw host-event fixtures separate from transcript fixtures. Provision an isolated Linux worker.

**Exit, as commands:**

- `python -m pytest tests/test_audit_probes.py -q` → **zero xfailed**; every reproduced defect keeps the test that found it, now passing — **met**, 52 passed (48 at Phase A's close; later defects add their probes to the same file)
- `python -m eval.validate` → gold patch resolves; a known regression fails; a wrong patch fails; a setup failure is reported as setup failure, not as an unresolved task — **met**, four of four
- `python -m eval.live --runs 2 && python -m eval.analyse` → two rows retained per task and arm, not one — **met 2026-09-12**: `runs 2, tasks 1` on four real agent runs of `last_page` at $0.36
- `python plugin/bin/ep_doctor.py --host` → success, failure and stop paths observed against a pinned host — **met**, and note that this criterion passed for weeks by discarding the flag

**Phase A is closed, 2026-09-12.** All nineteen defects closed — eighteen fixed, R2 narrowed and marked as such — 436 tests with no xfails at that date, and all four exits passing as commands. Total live spend: $0.72 against a $5 envelope.

The first live sweep after the repairs failed all four runs, and failed *usefully*: the exported candidate was mostly compiled bytecode because the seeded workspace had no ignore rules, `git apply` rejected it, and the harness recorded `setup` rather than counting four failures against the agent. The bundles made it diagnosable from a workspace that no longer existed. Both of those are the point of the phase, demonstrated by accident on the first outing. Inspecting the surviving bundle then caught two more: the manifest recorded the model *alias* while its docstring claimed it recorded what the host resolved, and seeded tasks recorded a verdict with no node outcomes behind it.

### Phase B — Establish the strongest useful baseline

A current strong native host configuration against a minimal worker harness, pinned models and environments, several repositories and difficulty categories. Both a matched-compute comparison and a maximum-budget curve; cost is secondary here, so the curve is the product direction and the matched comparison explains where gains came from.

Measure what actually reaches the model rather than what is installed.

**Exit, as commands:** `python -m eval.baseline --pinned` reports a score with an interval that a rerun reproduces, and `python -m eval.failures` prints a taxonomy where every category cites saved trajectories. Enough repeats to separate setup problems from coding failures.

**Phase B is closed, 2026-09-14.** Both exits pass. 199 paid runs, $175.69: ninety one arm against a pinned corpus and model, a hundred with both arms, the rest dry checks. All of it preserved and re-gradable.

What it established, none of which existed before: Stop blocks land on **8 percent** of gated runs (6 events across 4 of 50); a plain `claude-sonnet-5` at high effort resolves **92 percent** of the selected corpus **with upstream answer access**; discordance runs at 2 tasks in 25.

A second external review, [audit_2026_09_14](docs/research/audit_2026_09_14/findings.md), then established the thing that reframes all of it: **24 of the 100 runs name their own task’s fix commit sha**, returned from the GitHub API as a tool result, and a broader screen finds returned diff hunks in 42. The sweep was never closed-book. Verified here against the archive before being accepted.

What it did not establish is P1, and it could not have. The arithmetic was available beforehand and was not done: a treatment engaging on 12 percent of runs, at two replicates, gives a task about one chance in five of seeing it at all, so thirteen tasks offer two or three pairs the mechanism could have caused against thirty-one needed. **§5.9 is the correction** — size on the engagement rate, not the task count. And **§5.1 is the same principle inverted**: it says that when every candidate is wrong no reranking helps, and the investment belongs upstream. When every candidate is *right* no gate helps either, and the investment belongs in the benchmark.

The binding problem is **not** the ceiling, and the earlier reading of it here was treatment of a symptom. Making prompts vaguer does not close a channel that returns the patch on request. **§4.1 is the prerequisite**: an information boundary, defined and enforced, before difficulty is recalibrated or another comparison is bought.

Phase C does not wait on a definitive P1 result. Selection and repair development proceed against saved candidates while P1 becomes a bounded component experiment at a declared decision point.

### Phase B′ — P1 becomes a bounded component experiment *(2026-09-14, decided)*

**Current exit status, 2026-10-03.** Controlled completion and hard repair pilots
have no measured coding gain. The fixed-patch review component now has eight
completed matched reviews: both arms improve one active meaningful fault set,
with zero incremental assisted advantage across four selected pairs. This
delivers comparison tooling, not P1's benefit exit. The free regrade and
generalized changed-region/command qualification milestone are now delivered.
Require held-out behavioral improvement beyond equally funded ordinary review;
retain errors, platform skips, ties and adverse outcomes. Task size is not an
exit criterion. No additional model sessions ran during the resumed delivery.

P1 is no longer a prerequisite for anything else. It had become one by habit: every phase waited on a result the experiment could not produce, and the waiting cost two audits to notice.

**What replaces the arm comparison.** A vanilla-versus-package sweep asks whether the whole product helps on a whole workload, which is the expensive question and the one least able to explain a weak answer. The bounded version asks a narrower thing at a place the system already reaches: **the first proposed stop.**

Save the candidate and its evidence at that point. Randomise between submitting it and continuing with specific evidence. Compare that against equally funded generic continuation — the same extra turns, without the gate's feedback. Three things then come apart that the paired sweep could not separate:

- whether the gate **finds** a real defect in the proposed patch
- whether its feedback **repairs** the defect
- whether the same repair comes from **extra compute alone**

The last is the null this project has never controlled for. A gated arm that runs forty turns against a plain arm that runs thirty is not a test of the gate.

**Why this is cheaper and says more.** The unit is a decision, not a task, and decisions are what the treatment acts on: 6 Stop blocks in 50 runs means a task-level sweep buys mostly nothing, while a checkpoint design spends only where the intervention applies. Exposure still has to be closed for any repair claim (§4.1), but a within-candidate comparison is less damaged by it than an absolute score, since both branches start from the same retrieved state.

### Phase B2 — Three measurements that cost nothing *(2026-09-15, next)*

Every paid experiment this project has run was an attempt to *detect an effect*. These three measure a *property*, and the data was bought already: `results/` holds candidate patches, bases, grades and evidence for over a hundred runs, preserved since Phase A made runs survive their workspaces. Local compute and wall-clock only.

**B2.1 — What fraction of our passing evidence discriminates?** *(built on SWE-agent's revert-on-new-lint loop, MIT — the same apply/re-check/revert shape pointed at tests instead of lint; mutation engines exist and we are not writing one)* For every record graded `PASS`, revert the change it was bound to and re-run the recorded command. Still passing means vacuous. This is §5.10's reversion mutant against runs already paid for, and it is the first number this project would have on whether its own central mechanism measures anything. Forward and adversarial: a record known discriminating (a `reproduced` pair) must be seen to survive, and a record known vacuous (a check bound to an untouched file) must be seen to fail.

**B2.2 — What is our oracle gap?** Across the saved chunks, four attempts exist per task. Report pool coverage, selected success and selection regret together (§5.1). **A gap under about four points is where one published study found its selectors doing net harm** — which is a reason to look upstream before building one, not a number that can cancel Phase C by itself (§10).

**B2.3 — Did a better state exist mid-run than the one submitted?** The checkpoint recorder holds candidates at every proposed stop. Grade each against final. Entry 28 answered this for first-versus-final at Stop granularity and found no difference; §1.2 predicts the effect lives at *edit* granularity, which the saved bundles cannot answer. So this measurement's honest outcome may be "the existing data cannot see it", and that is a result about instrumentation, recorded as such rather than as a null.

**Exit, as commands:** `python -m eval.discriminate --bundles results --verbose` and `python -m eval.pool --from-bundles results/chunks results/bundles-A results/bundles-B`. **Envelope: $0.** Stop condition: all three numbers exist, or a stated reason the saved data cannot produce one.

**Run 2026-09-15. Both modules exist; outputs preserved in `results/b2/`.** [journey/31](journey/31-forty-two-percent.md) is the account.

- **B2.1 found a prior defect and stopped there, correctly.** Before the reversion question could be asked, R10: **42% of preserved passing suite records say PASS while holding a non-zero failure count**, because the verdict came from a pipeline's exit status. Fixed, with a probe watched flipping and a control against the lazy fix. **The §5.10 question itself remains open** — it needs execution against the base tree, and the repositories are cached at their base commits.
- **B2.2 does not settle Phase C, and that is the answer.** The oracle gap measures +2.0, +4.0, +4.4 and +20.0 across comparable pools, straddling the four-point line. The gap is produced *entirely* by the one-to-five tasks per pool whose attempts disagree; on the same fifteen tasks, two passes of one sweep gave +4.4 and +20.0, a difference of **five single lucky runs**. It is a measurement of per-run flakiness at a sample size where that is noise, not a property of the pool. **Phase C is neither cancelled nor justified.**
- **The two halves turn out to be one question.** On this corpus "select the best candidate" largely means "notice the one run in three that worked", which running the tests already does. The selection problem worth solving is choosing between candidates that *all* pass the visible tests — which is §5.10's discrimination problem under another name.
- **B2.3 is not answerable from this data**, as the phase anticipated: the checkpoint recorder captures proposed *stops*, and §1.2 predicts the effect lives at *edit* granularity. Recorded as a result about instrumentation rather than a null. **Answered at edit granularity 2026-10-23** from the held-out sweep's transcripts (`eval/heldout_checkpoints.py`): a better earlier state existed in 1 of 85 replayable runs.

### Phase B3 — The boundary, built and seen to flip *(prerequisite for any paid run)*

§4.1's `--network none` plus wheelhouse, on Docker Desktop over WSL2. Not started before B2 because B2 needs no agent runs at all. **Not skippable before any new paid comparison**, because every score this project has published was measured with the book open.

**Exit, as commands:** the canary probe is **found with the boundary off and absent with it on**, both observed; a task whose dependencies cannot be pre-staged appears in a drops manifest and not in the denominator; `python -m eval.exposure` on a boundary-on sweep returns a floor of zero. **Envelope: under $5.**

### Phase C0 — Build the ratchet *(shipped 2026-09-16)*

**Built on:** Cline's 3-parent stash commits in private refs and its compare-and-swap restore (Apache-2.0), OpenCode's side-gitdir per-step snapshots (MIT), SWE-agent's autosubmit-on-every-failure-path (MIT). See [build-on.md](docs/research/build-on.md) for what each gives and what its limit is. **We are not writing a checkpoint store.**

The runtime already computes, on every edit, whether a given set of files still hashes to the tree a passing record observed. Keep the answer instead of printing it. Our contribution is exactly one thing: **when to snapshot** — on green-and-fresh rather than per edit, which is what turns 10-40x test invocations into roughly the cost of the check that was already running.

- On `PostToolUse`, when declared checks are green and fresh, snapshot the working tree against that fingerprint. The plugin already subscribes to `Bash|Edit|Write` and `core/verify.py` already runs declared commands unasked.
- At Stop, if the current state is not verified and a snapshot is, **say so and offer the snapshot**. Under §5.12 this is surfacing, not refusing.
- The cost that makes this impractical elsewhere — 10 to 40 times the test invocations — is avoided by invalidation: re-run what the change actually touched, which is the whole point of binding evidence to observed files.

**The known trap, recorded before building it.** A restore that produces green tests is not evidence the restore was correct: one study found checkpoint-only recovery selecting an *ineligible* source in every eligibility challenge while restoring bytes exactly and satisfying final invariants 20 times out of 20. **Task success cannot detect a bad recovery decision.** So the snapshot carries its provenance — which checks were green, over which files, at which point — and the eligibility of a restore is asserted separately from its outcome. A probe that only checks the tests pass afterwards would be green for the wrong reason, which is the failure mode this project's own memory note names.

**Exit, as a command:** `python -m pytest tests/test_ratchet.py -q`. **Met 2026-09-16**, seven tests against a real repository: a proven state is offered back after the tree moves off it; nothing is offered when nothing was proven, when the tree has not moved, or when HEAD has. The working tree, index, branches, tags and stash are asserted untouched. [journey/34](journey/34-the-ratchet.md).

**What it does not do:** restore. It names the state and prints the command, per §5.12. And it snapshots at a *stop*, not at every edit — the literature's effect is measured at edit granularity, so the cheaper placement is a deliberate under-reach that the contribution experiment will have to account for.

### Phase C1 — The reproduction, computed rather than waited for *(shipped 2026-09-16)*

**Built on:** Superpowers' systematic-debugging procedure, which already opens with reproduce-first (MIT); BMAD's open-question admission rule — *the request does not say, the code cannot settle, the user would notice* — as the test for **when to ask**, which is the thing models are measured worst at (MIT); Spec Kit's bounded clarify, at most five, one at a time, recommendation first (MIT); and the contract-before-tests ordering that carries the +9.8pp result.

§5.13's +28pp lever. At the first edit, if the task describes a failure and no `reproduced` record exists, the runtime proposes a failing test for the described condition and records whether it was seen red on the pre-change tree. That record is discriminating by construction (§2.1), which means C1 and §5.10 are the same build seen from two ends.

This is the one intervention that is **additive rather than restrictive**, so §5.12's harm argument does not apply to it — it adds an artifact rather than removing a turn.

**Three measured warnings, recorded before building it.** This is the intervention most likely to backfire in a way that looks like success, so the failure modes go in the plan rather than in the retrospective.

- **Naive "write the test first" prompting made things worse.** One study measured test-level regression rising from 6.08% to **9.94%** under TDD prompting alone, against 1.82% when the same system derived impact analysis first. Instructing the agent to do this is not the same as deriving the artifact for it.
- **A derived test that encodes the wrong failure condition is a false premise wearing a green tick** — the exact failure in §2, manufactured by us. Note that 26.9% of bug-detecting tests in the wild fail on the developer's own correct fix.
- **The evidence that an intermediate spec helps is at oracle construction, not at patch writing.** The cleanest positive result available — extracting pre/post-condition contracts before generating tests, on 90 real production bug-fix pairs across four languages — is **+9.8pp bug detection (p = 0.035)**. That is the shape to copy: derive the contract, then the test, and do not touch the patch.

**Shipped 2026-09-16, and not as a generator.** `reproduced` was satisfiable only when the agent happened to run the test red *before* writing the fix, so anyone who wrote the test afterwards — ordinary practice — could never discharge it, and an earlier `FAIL` from an unrelated typo counted as a reproduction of the bug. It now asks the old tree: **was this test already failing on the commit the task started from?** `core/stress.py` was already building that worktree for §5.10, and was discarding the output that answers this; one run now answers both. No model call, which keeps `claims.py`'s house rule.

**The case that would have made it useless.** A test for behaviour the fix introduces cannot *import* on the old tree, so pytest reports `ERROR tests/test_new.py` with **no node id** — and that is the ordinary shape of the change this obligation describes, not an edge case. Collection errors are matched by file. A version handling only node-level failures would have passed every test written for it and worked on almost nothing real.

**Exit:** correct-candidate survival is measured through the new check, because §5.5 says adding checks raises the chance a correct candidate is falsely rejected and this one is no exception. Both directions are covered in `tests/test_stress.py` — including the control that a test green on the old tree discharges nothing *with a fresh passing record present*, without which the feature would be `return True`. **What it does not claim is +28pp**: that figure is an oracle signal measured by handing an agent a reproduction, and this is the runtime recognising one. What it removes is a false block. [journey/35](journey/35-computed-not-generated.md). Forward and adversarial: the derived test must be seen **red on the pre-change tree** — a derived test that was never observed failing is not a reproduction, it is a guess with a filename.

### Phase C2 — The blast radius, computed *(shipped 2026-09-16)*

**Built on:** Aider's `repomap.py` (Apache-2.0) for the demonstrated value of a repository symbol graph; Agentless (MIT) for narrowing from a diff rather than from a prompt. **We are not writing a symbol graph for every language.** See [build-on.md](docs/research/build-on.md) and the design note [blast-radius.md](docs/design/blast-radius.md).

§5.2 has named the remedy since v0.8 — *sibling implementations of the changed interface, callers with other argument types* — and it sat unbuilt while the corpus held the case: `click-762c97ee`, an agent fixed `Choice` and never generalised to `DateTime`. 16-37% of applied agent patches break a pre-existing test; 14.74% are partially correct.

**Computed, not asked for.** §5.14 (compaction is lossy) and the 16,991-trajectory finding that a bad plan is worse than none rule out the obvious remedy of demanding a plan. `git diff -U0` gives changed line ranges, `ast` gives the symbol whose span intersects them, and a sibling must share a **base class** — not merely a method name, which is the false positive the whole check has to avoid.

**Where the borrow stopped, and why it moved:** shipped Python-only under the zero-third-party rule, then extended 2026-09-17. `core/polyglot.py` reads nine more languages through tree-sitter as an **optional** dependency — the answer Aider, Continue and OpenCode all reached — so the install-with-nothing promise holds while a TypeScript repository stops being invisible. Aider's tags carry no inheritance, so the sibling half is still ours.

**Exit, as a command:** `python -m pytest tests/test_radius.py -q`. **Met 2026-09-16**, 12 tests, 3 forward and 9 adversarial. Two defects the fixture could not show and the real click repository did: generic bases are `ast.Subscript` rather than `Name`, so nothing was found at all; and `Generic`/`Protocol`/`ABC` are scaffolding that made a base class a sibling of its own subclass. Both probes watched failing before their fix.

**Measured before obligating**, per §5.9: 125 real commits across five upstream repositories, fires on **43%** (36% on the bug-fix-shaped subset of two files or fewer), median 0 siblings and 2 callers. Report-only. Blocking is not proposed.

### Phase C3 — The atlas: the map and the docs, against the code *(shipped 2026-09-16)*

**Built on:** Murphy, Notkin & Sullivan, *Software Reflexion Models* (FSE 1995, pp. 18-28) for the entire shape of the check; Tan, Wagner & Treude (EMSE 29(1):5, 2023) for the outdated-reference mechanism; matklad's *ARCHITECTURE.md* (2021) for the generated file's convention. Design note: [architecture-atlas.md](docs/design/architecture-atlas.md).

At the user's direction, and from the user's own report that `CLAUDE.md`'s standing instruction to refresh `architecture/` is forgotten or ignored — which is §5.14 restated as lived experience. **Divergence:** a module this task added that no map names. **Absence:** a document still naming a path this task removed. Scoped to what the change caused; standing drift is one number, never an obligation.

**And the half that makes it matter:** the map has to reach the agent. `PreToolUse`, first touch of a file only, hands over that file's neighbourhood — what imports it, what it imports, which document describes it. Radius is symbol-level and runs at completion; atlas is module-level and runs before the edit.

**Exit, as a command:** `python -m pytest tests/test_atlas.py -q`. **Met 2026-09-16**, 13 tests, forward and adversarial including a repository with no architecture document at all, which is asked for nothing. Found by running it against this repository: `docs/design/` is documentation but is **not** the map — `core/radius.py` came back documented because the note proposing it mentioned it by name.

**Measured 2026-09-17, which §5.9 required and shipping did not wait for.** The neighbourhood brief fires on **47%** of files a real commit touched (63 of 135, median 163 characters), the same order as the radius's 43%. **Read that as a capability, not a delivery rate (§10).** It was computed by calling `atlas.neighbourhood` over real commits; the hook then suppressed it whenever the file had been *read* first, which is almost always, so what an agent actually received was close to nothing until 2026-09-19. The drift check fired on **0 of 23** commits: every `.py` those repositories added was a test file, correctly not a module for a map, and none of the five keeps an architecture document. The drift half applies to a project that both grows modules and maintains a map - this repository is one and it fired here; a mature library is not and it is silent by design. The claim is narrowed to that rather than the component withdrawn.

**What it does not do:** block, or dump a repository's pre-existing drift. For a repository with no architecture document it can write the first one from the source model, which is what "everyone using the tool gets this" means concretely.

### Phase C — Separate generation from selection *(started early, 2026-09-14)*

Selection development does not wait on P1 or on a clean benchmark. Across the two chunks, the two vanilla attempts already contain a graded success on 24 of 25 tasks and all four attempts contain one on 25 of 25. That is **oracle coverage, not achieved performance**, and it is exposure-contaminated — but it is a ready development set for the question "does the system choose the better candidate", which does not need a closed benchmark to be worth working on. Performance claims wait for a clean holdout.

This also makes the candidate the product's central object rather than a by-product: every proposed patch, its evidence and its ancestry preserved, the strongest incumbent kept while repairs are explored, and a session's final patch not automatically outranking a better earlier one.



Candidate pools at several budgets, graded offline. Evaluate selectors without exposing hidden outcomes: patch text, structured summaries plus evidence, and the existing gate. Run the A/B/C oracle diagnostics — frozen issue-derived checks, differential comparison against the original program, interpretation probes — independently on frozen candidates.

**Exit, as a command:** `python -m eval.pool --n 1,4,8` reports pool coverage, selected success, selection regret, correct-candidate survival, regression rate and total compute together, on development and on untouched tasks.

### Phase D — Spend compute where it creates new solutions

Diagnosis branching, missing-code search, complementary worker configurations, fresh-context repair from evidence-linked summaries. Each compared against ordinary extra independent attempts at matched budget.

**Exit:** a selected-patch gain survives a preregistered held-out comparison and is not explained by scoring defects or excluded tasks.

### Phase E — Learn the allocation policy

Routing, prompts and reusable procedures on training and development tasks. Cross-project memory only if evidence-backed and separately evaluated.

**Exit:** improvement transfers to unseen tasks or repositories. Replay-only improvements do not count.

---

## 8. The experiment queue

Reordered by measured effect size, with the free ones first.

| Experiment | Comparison | Decision it answers | Cost |
|---|---|---|---|
| **Mutant survival** *(RUN 2026-09-24)* | diff-scoped mutants vs the task's own tests, gold patch applied | **does §5.16 exist?** — **27 of 98 survived on 9 of 16 tasks**; not withdrawn, not postponed, provisionally passes pending a blind classification. `results/b7-mutants/` | **$0**, 22 min |
| **Blind survivor classification** *(RUN 2026-09-24)* | the 27 survivors, two blind reviewers | **20/27 are MEANINGFUL to both reviewers (21 for Opus, 22 for Sonnet)**; detection earns its place. `results/b7-mutants/blind-review/` | ~$0 |
| **Mutants on an agent's patch** *(RUN 2026-09-24)* | the same probe, 15 resolved agent patches | **28/89 survive vs gold's 27/91** — agents pin as well as maintainers. `results/b7-mutants/agent-patches/` | $0 |
| **Mutant feedback to an agent (B8)** *(RUN 2026-09-24)* | generic "tests are weak" vs the exact mutant list, 9 tasks x 2 reps, Opus 5.5 | **list kills 54/54 vs 38/54, but largely through white-box tests aimed at the mutation** — never hand raw mutants to an agent. `results/b8-feedback/` | $22.14+ |
| **Gate vs vanilla test quality (B9)** *(RUN 2026-09-24)* | every resolved patch of the paired chunks sweep through the probe | **no difference in how well tests pin the change (p = 1.0); fewer VACUOUS patches under the gate, 4/49 vs 10/46 (p = 0.06)** — all 14 vacuous patches had no test at all. `results/b9-gate-tests/` | $0 |
| **Vacuity by arm, one method** *(RUN 2026-10-23)* | 40 held-out tasks from 12 repositories, ordinary vs installed at `guide`, 3 replicates, B7/B9's revert probe | **VACUOUS among resolved 74/88 ordinary (84%) vs 33/89 assisted (37%); per task lower under ElevenPowers on 17, higher on 1, 13 tied, p = 0.00016; resolve rate unchanged (p = 0.625)**; 106/107 vacuous patches had no test file. `results/heldout/sweep-2026-10-22/` | ~$19 |
| **Multi-stage v2/v3, field claims** *(v3 PILOT 2026-10-28: GO)* | superpowers vs superpowers + ElevenPowers over 12 independently authored six-stage cases | do earlier behaviour and docs survive later requests? Frozen with rehearsal, two review rounds and power; pilot `access_policy`, `layered_config`. `results/multistage/` | v2 pilot $3.39: no headroom; v3 pilot $4.09: superpowers alone lost groups on 2/2 cases, blind-classified genuine; 12 cases frozen at 8c3d7b1; full run (120 conversations, ~$123) awaits go |
| **Discrimination rate** *(RUN 2026-10-10)* | agents' recorded passing pytest checks, forward on base+patch and on base+carried tests | **101 checks from 68 bundles: 40 discriminate, 8 vacuous, 53 do not reproduce today.** 7 of the 8 vacuous come from patches with no test; 1 of 41 where the patch carried tests. All runs predate toolchain recording. `results/reverted/` | **$0**, ~20 min |
| **Oracle gap** *(re-RUN 2026-10-23 on held-out)* | pool coverage vs selected success on saved attempts | is a selector worth building, or under the 4pp harm line? — **still unsettled: +6.7 ordinary, +4.2 assisted on 40 held-out tasks, each from 3-5 disagreeing tasks. Counting only resolved and tested candidates, best-of-3 ordinary covers 17.5% against a blind assisted pick of 47.5%: selection does not substitute for the treatment.** `results/heldout/sweep-2026-10-22/` | **$0** |
| **Checkpoint density** *(RUN 2026-10-23, edit granularity)* | best intermediate candidate vs submitted | is there a better state to ratchet back to? — **almost never on held-out small fixes: 1 of 85 replayable runs with an earlier state (148 of 238 replay; the rest edited through the shell).** Assisted runs reach a tested fix by fixing first and testing after (34 passed through a resolved VACUOUS state). `results/heldout/sweep-2026-10-22/` | **$0** |
| Boundary canary | nonsense token in the fix, boundary off vs on | is the book actually closed? | <$5 |
| **Composition baseline** | vanilla vs a best-of-breed stack vs this system | **the bar this project is actually judged against** — `eval/stack.py` exists and has never been run | scoped after B3 |
| Ratchet contribution | ratchet on vs off, matched compute | does preserving the best proven state change outcomes? | scoped after B2.3 |
| Reproduction synthesis | derived reproduction test vs none, matched compute | does the +28pp lever transfer to our setting? | scoped after C1 |
| Instrument validation | gold patch, known regression, wrong patch, setup failure | can the evaluator tell these apart? | done |
| Candidate scaling | N = 1 / 4 / 8, selected vs pool coverage | is more generation buying alternatives? | gated on oracle gap |
| Selection ablation | patch text vs summaries plus evidence | does representation improve the choice? | gated on oracle gap |
| Diagnosis diversity | retries vs different grounded diagnoses | do workers escape shared mistakes? | Phase D |
| Localisation expansion | normal context vs targeted caller/sibling search | are failures caused by missing code? | **demoted** — worth 8pp against reproduction's 28pp |
| Repair vs restart | continue transcript vs fresh worker with prior facts | does reuse preserve learning without fixation? | Phase D |
| Check survival | required checks vs added generated checks | do new checks remove wrong candidates without removing right ones? | ships with C1 |
| Complementarity | repeated strongest worker vs heterogeneous pool | does configuration diversity add solutions? | Phase D |
| Gate contribution | capture-only, auto-check, blocking | what does blocking add once search exists? | **last**, per §5.12 |

**Dropped from the queue.** Role-decomposed multi-agent pipelines: a single agent executing the same workflow sequentially matched or beat the multi-agent system across seven benchmarks at roughly a tenth of the cost, and the multi-agent failure analysis attributes failure to the coordination layer itself. Cross-session memory: the best-controlled study finds no contrast surviving multiple-comparison correction, and every positive result carries a context-budget or leakage confound. Both were already deferred in §11; they are now deferred *with evidence*.

The 1.4x gate result stands for its narrow configuration. It is not an argument against spending compute through a mechanism that demonstrably creates or selects more correct patches.

---

## 9. Hypotheses

| ID | Hypothesis | Status |
|---|---|---|
| P1 | Evidence gating halves the submit-resolve gap | **no effect measured** on twelve mined bugs, on a grader now known not to check preservation. Re-run after Phase A |
| P2 | The gate does not block already-correct work | **falsified at the block, 2026-09-15**: one of four observed blocks refused a patch that was already correct, at 43 extra turns and 6.6x cost. Four events is a small sample and the direction is measured, not inferred |
| P3 | Claim inference engages when there is work | 21 percent over-claim, 25 percent missed, over 3,557 real turns |
| P13 | The runtime reads what the host sends | **qualified by H1**: replay fidelity is not delivery fidelity |
| P17a/b/c | Frozen issue-derived checks / differential comparison / interpretation probes discriminate | not started; Phase C |
| P19 | Pool coverage exceeds selected success by a margin worth attacking | **measured 2026-09-15, and it does not settle.** +2.0 to +20.0 across comparable pools; the gap comes entirely from the 1-5 tasks per pool whose attempts disagree, so at this corpus size it measures flakiness rather than a property of the pool. **Re-measured 2026-10-23 on 40 held-out tasks:** +6.7 ordinary, +4.2 assisted, again from 3-5 disagreeing tasks; still unsettled (`results/heldout/sweep-2026-10-22/`) |
| P20 | Diagnosis branching finds solutions repeated attempts do not | new; Phase D |
| P21 | Localisation expansion resolves tasks that fail from missing code | new; Phase D |
| P22 | A meaningful fraction of our recorded passing evidence is vacuous — it passes on the reverted tree | **measured 2026-10-10, and the fraction is the untested patches.** 8 of 48 classifiable agent checks are vacuous (16.7%; exact 95% 7.5–30.2%, checks from 14 tasks and not independent), but 7 of those 8 come from patches touching no test, where vacuity is by construction; 1 of 41 where the patch carried tests (0.1–12.9%). 53 more checks do not reproduce today — missing `hypothesis`/`freezegun`, pytest 9.1.1 — and would have read as discriminating without a forward control. `results/reverted/`. Established elsewhere at 46% of validation events |
| P23 | A reproduction record (seen red before, green after) discriminates where an ordinary pass does not | new; falsifiable on saved bundles alongside P22 |
| P24 | A verified intermediate state exists that is better than the submitted one, often enough to pay for keeping it | **measured 2026-10-23 at edit granularity, and it does not hold here.** Replaying held-out transcripts edit by edit, 1 of 85 runs with an earlier distinct state (36 ordinary, 49 assisted) passed through a better one than it submitted; 90 of 238 runs edited through the shell and could not be replayed. Small fixes, one model (`results/heldout/sweep-2026-10-22/checkpoints.txt`) |
| P25 | Deriving a reproduction test early raises resolve rate in this setting | new; the field's +28pp lever, Phase C1 |
| P26 | Detecting lock-in saves compute even when it repairs nothing | new, and cheap: 82% of doomed runs continue past the point of no return |
| P4–P12, P14–P16, P18 | carried forward unchanged | see v0.6 in git history |

---

## 10. Claims withdrawn or qualified

- **"For a superpowers user there is nothing to reduce"** (v3 vacuity,
  2026-11-01). Qualified 2026-11-26. It holds on the multi-stage cases under
  the coarse bar. On single held-out requests superpowers did nothing to
  vacuity: 72 of 89 resolved patches VACUOUS, against 72 of 91 with nothing
  (p = 1.0). Its skills loaded in every run; the agent mostly did not invoke
  them for a small fix.
- **ElevenPowers' held-out reduction as the way to get a change pinned.**
  Qualified 2026-11-26. The reduction replicates (49% against 79%), but one
  line of `CLAUDE.md`, "Add a test that fails without your change.", took it to
  0 of 90, lower than ElevenPowers on all 18 tasks that differ (Holm p = 0.0005).
  The runtime's measured contribution is the measurement, not the behaviour.
  See [the four-arm sweep](results/heldout/sweep-2026-11-26-four/README.md).

- **"A person's description of the rule would not point at the filename"**
  (the acted-on run's `parcelpost` losses, 2026-11-04). Withdrawn
  2026-11-05, the day after it was written as a lead and carried into the
  guide.
  - A stand-in reviewer was given only the certified pair's two files. It
    was blind and had no tools, and it described the filename rule too.
  - The coupling stage 5 broke is a different one between the same files:
    `make_invoices` groups the manifest's charges with `groupby`, relying
    on its line order.
  - The proposal paired `manifest_filename` with `bill_day`, and neither
    function holds that order dependency.

  The losses show a pair tied in two ways, with the note naming one. They
  do not show a weak description. See
  [the stopped experiment](results/rule-groups-described/README.md).

- **"10.8 minutes of model time against 6.5" (v3).** Corrected 2026-11-03.
  It is wall time: the harness's clock around each `claude` process. Per
  stage the model's own time is 36.2 s against 34.3 s. The other 33 s is
  outside the model. See
  [the overhead breakdown](results/multistage-v3/overhead/README.md).

- **"The Stop hook's mutation step is most of the gap, 16 s of a 21 s
  Stop."** Withdrawn 2026-11-03, the day it was written. The replays it
  came from committed each stage's start, so the mutation step examined the
  stage's edits. The run never committed between stages, so from stage 2 on
  the step refused every file as already dirty. The 125 real Stop runs kept
  took a median 5.3 s of checks, of which test strength took 0.6 s. The
  transcripts' clocks put about half the gap in the hooks on ordinary tool
  calls instead.

- **ElevenPowers keeps earlier work and docs intact for a superpowers user.**
  Not supported, 2026-10-30. In the field report's own setting, superpowers in
  both arms and 12 cases × 5 replicates, the counts were:
  - earlier groups lost: 29 without ElevenPowers, 35 with it (Holm p 0.50);
  - stale documented facts: 43 without, 79 with (Holm p 0.50).

  The claim stays open only as the coding-helper direction in §13, with its
  failures recorded. See [the v3 results](results/multistage-v3/README.md).

- **The new scrub case's process consumer/test references.** Withdrawn
  2026-10-04: pinned core/process.py and tests/test_process.py do not import or
  test redaction. The corpus and raw outcomes remain frozen; a separate
  corpus/source-hashed qualification excludes those two labels equally in both
  versions. Twelve valid new test references remain, with no valid new consumer
  denominator. See [the explicit withdrawal](eval/impact_relevance_qualifications.json).

- **The Environment fault's initial incomplete grade.** Corrected 2026-10-04
  after actual rewritten pytest assertions reproduced a classifier omission.
  The original two-qualified result remains intact; separately hashed historical
  reclassification qualifies three and identifies its new classifier. No
  re-execution or coding-quality improvement is invented by the regrade. See
  [both identities and outcomes](results/impact-relevance/README.md).

- **"The low vacuity rate shows agents here rarely finish on evidence that could not have failed."** Reopened 2026-09-24. The qualification below (*1 vacuous in 22*) was measured on **B3 and B4, which were both gate-arm runs only** - 16 and 16, no vanilla arm, as B4's own findings say. The rate was only ever observed *with the mechanism that prevents it switched on*: the gate's first obligation is *a test covering the change passes*. The paired chunks sweep, put through the B7 probe (B9), finds **10 of 46 resolved vanilla patches VACUOUS (22%) against 4 of 49 under the gate (8%)**; per task, fewer under the gate on 5, more on 0, tied on 19, p = 0.062. All 14 vacuous patches contain **no test file**. The vanilla figure sits beside the literature's 23.8% of rollouts closing on a wholly non-discriminating evidence base. Corpus, model and method all differ from B3/B4 - this reverts the patch and runs the whole suite, where `stress.py` ran the declared command inside the run - so the frequency claim is **not restored**; what is removed is the reason it was withdrawn. What would settle it is vacuity by arm, in one sweep, by one method. **Run 2026-10-23** on 40 independently sourced tasks with the B7/B9 revert probe: ordinary resolved patches were VACUOUS in **74 of 88 (84%)**, assisted (installed at the `guide` profile) in **33 of 89 (37%)**, per task p = 0.00016. The low rate was the mechanism's effect, not the phenomenon's absence: without it, agents here mostly finish on evidence that could not have failed. Sonnet 5.5 medium, Python, 12 repositories. `results/b9-gate-tests/`, `results/heldout/sweep-2026-10-22/`.
- **"An agent's own tests pin its change less than a maintainer's tests pin theirs."** Withdrawn 2026-09-24, the same day it was written as an expectation in `results/b7-mutants/findings.md`. On 15 tasks, one resolved agent patch each through the same probe: **28 of 89** mutants survive, against the gold patches' **27 of 91** on the same tasks; per task worse on 4, better on 3, equal on 8. The qualification that bounds it: all 15 were gate-arm patches, 12 of them Opus 5.
- **"Killing a mutant means the test pins behaviour."** False, measured 2026-09-24 (B8). Told exactly which mutants survived, Opus 5.5 killed all 54, in part by writing tests against private internals, message text and the type of an internal call's argument - and, in both replicates, "killed" the one unanimously equivalent mutant by asserting which slice expression the source uses. A mutation score earned by tests written against named mutants measures compliance with the list.

- **"The discrimination check tells you the change is well tested."** Never asserted in these words, and a reader would reasonably infer it - so it is stated here as **false**, 2026-09-23. `core/stress.py` asks whether *anything* in the evidence could have failed. One test that was red on the base tree and is green now satisfies it, however much of the change goes unexercised. The measured rate - **1 VACUOUS in 22 runs** - was read as "agents here write discriminating tests"; the likelier reading is that the bar is one they clear by doing the minimum. §5.16 now has an optional bounded changed-file implementation; patch-outcome improvement remains unproved. **Measured 2026-09-24, and the gap is real:** reverting the gold patch - which is exactly the mutant `stress.py` runs - was killed on **16 of 16** tasks, so the discrimination check would report `DISCRIMINATES` on every one of them; yet **9 of those 16** carry at least one surviving diff-scoped mutant under the maintainers' own tests. The check passing and the change being pinned are different facts, and on this corpus they disagree more often than not. `results/b7-mutants/`.
- **"This system improves the logic, the edge cases, or the bugs."** Never true, stated plainly 2026-09-23 because it is the natural thing to assume from the framing. Nothing shipped generates a test, infers a property, searches for an edge case, or evaluates whether code is correct. `docs/research/build-on.md` records that a mutation engine is deliberately not written. What is shipped operates on the *evidence for* a claim, not on the claim's subject matter. §1.6.

- **"Targeted reproductions went from 0 of 16 to 6 of 16."** Withdrawn 2026-09-22, and it was wrong in **both** directions at once. Part of the 6 was fabricated: a pytest node id carries shell metacharacters, `test_converter_decorator[<lambda>0]` made cmd.exe attempt an input redirect from a file named `lambda`, the command died before pytest started with **exit 1 and zero tests executed** - and exit 1 is allowed through as "some test failed", so the old code found no named failures and credited every selected id as a passing reproduction. Separately, `eval/rehearse.py` never applied the task's declared `PYTHONPATH=src`, so every check it ran imported the **installed release** instead of the patched source; that inflated `red_before` badly (`click-d340b0c1` reported **48** tests red on the base tree against a true **1**) and made honest targeted tests fail against code without the fix. With ids quoted and the environment applied, the figure is **16 of 16**. **None of this was caught by reading, by the test suite, or by an external audit that reproduced fourteen other probes** - it was caught by a four-minute run that cost nothing. `journey/43`.
- **Every `red_before` count produced by a rehearsal before 2026-09-22.** Withdrawn. They counted import failures as tests red on the base tree. The live sweeps are not affected - a real run applies the task environment - but no rehearsal figure quoting `red_before` should be reused.

- **"Below about four points of oracle gap, selectors do more harm than good."** Qualified again 2026-09-22, this time from the HTML. All three figures are verbatim correct (arXiv 2607.17531): `+8.14pp` at `0/2089 = 0%` harm for public-test execution, `+3.50pp` at `98/2089 = 4.69%` harm for a same-family LLM judge, and *"the oracle gap is only 18/594 = 3.03pp"* where every selector went net-negative. **But the first two are LiveCodeBench and the third is GPQA-Diamond.** The "do not build a selector" line was imported from a multiple-choice science benchmark, while the same paper's *coding* benchmark is where execution-based selection posted its best result at **zero** harm. That does not make selection a good idea here - the rescued-minus-damaged mass is still unmeasured on this corpus - but the threshold now reads as what to check rather than what to conclude.
- **"`results/closedbook` is a different condition by construction."** True, and **nothing recorded it**. Found 2026-09-22 while fixing F12: its manifest agrees with the open-book sweeps on model, limits and task environment byte for byte, and what actually differed - what the run could *reach* - was written nowhere but in the directory name. An audit said a directory name is not provenance and was more right than it knew. Runs from now on record an `access` block; existing bundles read `access=unrecorded`, which `eval/pool.py` treats as **distinct from "open"**, because nobody writing it down is not a measurement. No existing figure changes; what changes is that pooling them is now labelled unverifiable rather than merely discouraged by a paragraph naming one folder.
- **"A pattern this task wrote matched nothing this task ran."** Qualified 2026-09-22 (audit F7). The output store is bounded twice - twelve commands, and head-and-tail within each - so a pattern matching a discarded middle was reported as unverified on the strength of a gap. The bound stays; the sentence now carries what fell out of it, and `core/status.py` says the same where an agent pulls it mid-task.
- **"A verdict can be re-graded and compared."** Qualified 2026-09-22 (audit §6). Regrade history is kept side by side, which is half of it - `grade.json` recorded nothing about *which grader* produced a verdict, so a changed outcome could not be attributed to a changed grader rather than a changed candidate. It now carries a content fingerprint of the grading code. Bundles already written do not have one.

- **"A reproduction test is worth +28pp, the largest single measured lever in the field."** Qualified 2026-09-19, on a direct HTML read of ORACLE-SWE (arXiv 2604.07789). Three problems with the figure as quoted. The ablation is reported **per benchmark and per model** and this citation names neither; an HTML read of the same figure gives roughly a 39.4% baseline and **+26** for the reproduction test on SWE-bench-Verified/GPT-4o. A *second, different* experiment in the same paper — a two-stage validation — also produces a "+28", on **SWE-bench-Pro/Python**, so quoting the number unqualified invites the conflation. And that validation arm uses a **stronger Stage-1 model** (GPT-5 extracting, GPT-4o resolving) on a staged 50/70-step budget against a weaker-model 120-step baseline, which is not "hand an agent a reproduction test and gain 28 points". **What survives is the ranking**, which both reads agree on and which is what §5.13 actually rests on: reproduction test >> execution context ≈ edit location >> API usage >> regression test. The absolute deltas are **not** re-verified, because the source is a figure and having a small model read a chart is the very risk `sources.md` exists to name.
- **"Perfect localisation is worth only +8pp."** Qualified 2026-09-19, same read. Edit location appears roughly level with execution context rather than far below it. The demotion of localisation still holds in the direction that matters — it ranks below reproduction in both reads — but the specific "+8" should not be quoted.
- **"A critic with AUROC 0.94 caused a 26-point collapse."** Corrected 2026-09-19. The AUROC is **0.936**, and the 26-point collapse is **HotPotQA** — ALFWorld is the environment where the critic *helped* (+2.8pp), and the two were attributed the wrong way round in `docs/design/unverified-assumptions.md`. **The limit that matters more: all three primary environments are non-coding** (HotPotQA, GAIA, ALFWorld); SWE-bench Lite appears only in an appendix as a boundary condition. The decision to pull rather than push still stands, but it stands on this project's own numbers — 80% of first proposals already right, a gate that once blocked 75% of runs — with the paper as support rather than as proof.
- **"Credentials are removed from the ledger."** Corrected 2026-09-19, for the second time in two days. `saw_output` was covered and `Evidence.detail` missed; `Evidence.detail` was then covered and **`ledger.request`, `ledger.decisions` and `blindspots.jsonl` missed** — the audit's acceptance criterion said *every persisted representation* and meant it. Scrubbing now happens at the write boundary over the whole structure, so no field-by-field judgement is involved, and `test_no_credential_survives_anywhere_under_the_state_directory` greps every file in the directory rather than naming fields. The first attempt at that scrubbed the serialized JSON and **corrupted it** — `BEARER` matched `\S`, ate the closing quote after a token, and the ledger stopped parsing.

- **"Pooled, the vacuity rate's 95% upper bound is about 13%."** Corrected 2026-09-19. 13.6% is `3/22` — the **rule of three**, which is an approximation for **zero** events and does not apply to the one event actually observed. The exact binomial bound is **19.81%** one-sided and **22.84%** at the upper end of the two-sided interval; the arithmetic was re-run here before this was written. The error made the result look tighter than it is. The `0 of 14` figure beside it is unaffected — that is exactly where the rule of three applies. Neither bound defends the pooling: B3 and B4 share tasks and differ in model, so they are not independent identical trials. Found by an external audit. `results/b4-discriminate/findings.md`.
- **"The benchmark over-reports by 6.2 absolute points."** Corrected 2026-09-19 to **6.4**, and the source regraded. It was recorded here as *(snippet)*, and the HTML says *"inflates the resolution rates of the studied tools by 6.4 absolute percent points, on average"* (arXiv 2503.15223**v2**). Two of the three figures taken from that snippet — 29.6% behavioural divergence and 7.8% counted correct while failing the developer suite — appear verbatim; the third did not. **This is the exact failure `sources.md` was created to prevent, and it sat in the plan for four days.**
- **"No claim may be made on a delta smaller than 6.4 points."** Qualified 2026-09-19. That conflates three different things: absolute label bias on a population, *differential* bias between two arms, and sampling uncertainty. Equal bias partly cancels in a paired comparison; differential bias could reverse even a large apparent effect. An absolute inflation of reported scores is not a minimum detectable effect for a paired design. What replaces it: report benchmark-pass effects as benchmark-pass effects, audit discordant candidates with permitted developer checks, and report sensitivity to uncertain grades.
- **"Below about four points of oracle gap, selectors do more harm than good."** Qualified 2026-09-19. That is a result about *those selectors* on *that benchmark* — one fixed-pool study whose GPQA case offered roughly three points — and it was being used here as a universal cutoff that could cancel Phase C outright. A selector's expected value is the mass it rescues minus the mass it damages, so a two-point opportunity with negligible harm is still positive, and a large opportunity can still be wasted by a poor selector. `HARM_LINE` remains as a reference point and a reason to look upstream first; it is no longer a decision rule on its own.
- **"Different generated patches receiving different verdicts shows the tests are flaky."** Withdrawn 2026-09-19. Different patches are different treatments. Test flakiness is estimated by re-running the **same** patch under the **same** grading conditions, which no run here has done.
- **"The neighbourhood brief fires on 47% of files a real commit touched."** Qualified 2026-09-19, and this is the one that stings. That number measures what `atlas.neighbourhood` *can say* about a file — it was computed by calling the function over real commits. It is **not** a delivery rate. The hook gated the brief on `ledger.seen`, which records reads as well as edits, and an agent reads a file before editing it essentially always; an audit measured the brief emitted on a direct edit and **silent after a read**. So in real use the delivered rate was close to **zero**, and the published 47% described a capability nobody received. Fixed 2026-09-19 (delivery is tracked separately from observation), and every figure about this feature before that date describes the function rather than the feature.

- **"Evidence is bound to exact file contents."** False of the implementation: size and mtime with a `vcs_state` tie-breaker.
- **"The instrument is honest."** Parser fidelity, host delivery, freshness, evaluator validity and statistical analysis are five separate things; none proves the others.
- **"174 of 174 failures read correctly."** True of replay. H1 shows a documented live failure shape produces no evidence at all.
- **"The first failing observation was pre-existing."** Not a baseline unless measured before the change.
- **"No more failures means no new failures."** Failure identity and execution conditions matter; equal counts can hide different failures.
- **"Real commits remove the population problem."** They improve authenticity. Sampling bias, underspecification and grader defects remain.
- **"A useful task requires the naive fix to break the visible suite."** That defines a diagnostic subset for one mechanism, not coding correctness, and selecting the benchmark that way favours the intervention.
- **"If the evidence layer cannot decide done, the project has failed."** Withdrawn. It can be valuable inside a search system without being a semantic oracle.
- **"About 252 agent runs per comparison."** Withdrawn 2026-09-12. It divided the required discordant pairs by the within-arm *flip* rate, and flipping is not disagreement: a baseline that fails every time against a treatment that succeeds every time flips never and disagrees always. What the arithmetic supports is **31 pairs on which the arms disagree**; converting that to runs needs a measured rate of disagreement, which no run here has produced.
- **"An external audit found sixteen defects."** Withdrawn 2026-09-13. The audit's own appendix says "sixteen observations, not sixteen statistically independent findings ... several exercise the same underlying design defect". It named **fifteen** (E1–E6, R1–R9). H1–H4 were found here afterwards, so §4 holds nineteen: eighteen fixed, R2 narrowed.
- **"The reproduction obligation is established independently of discrimination."** Qualified 2026-09-16. It is computed, and it is met - but on the B3 sweep **7 of 7** reproductions came from the suite path and **0** from a named test, so on real runs it is the same single base-tree run that decides §5.10, reported twice. The targeted path needs a *passing* record carrying a node id and `pytest -q` prints passes as dots (1,256 failing node records against four passing), so it is starved by construction. The report now names the grain rather than showing two plain green lines, and since 2026-09-17 `stress.confirm` asks the other half directly - running the tests found red on the base tree against the current one - which takes targeted reproductions from **0 of 16** to **16 of 16** on the rehearsed corpus (that figure read **6 of 16** until 2026-09-22 and was wrong in both directions - see the first entry in this section). §5.13's +28pp is unaffected: that is a cited external result about handing agents a reproduction test, not a measurement of this detector.
- **"Agents routinely finish on evidence that could not have failed."** Qualified 2026-09-17, by this project's own measurement. B4 ran the 16-task corpus on opus at effort high and asked the discrimination question on **14 of 16** runs: **0** came back `VACUOUS`. B3's single case, `itsdangerous-6c58e969`, did **not** replicate - sonnet called it resolved in 9 turns on evidence that would have passed anyway, and opus on the identical task produced evidence that discriminates. Pooled: **1 in 22**. Rule of three puts the 95% upper bound near 21%, and near 31% on the clean sub-sample, because 6 of the 14 had a base tree so broadly red that `VACUOUS` was near-unreachable by construction. The externally measured **46%** (arXiv 2607.28871) is cited and stands as their result on their corpus; it is **not replicated here**. This does not withdraw §5.10 - the mechanism caught the one case and computes the `failed_before` that §5.13 depends on - but the *frequency* claim is withdrawn until a corpus or an n exists that supports it. `results/b4-discriminate/findings.md`. **That corpus and n now exist, by a different method:** on 40 held-out tasks (2026-10-23), 74 of 88 resolved patches from agents without ElevenPowers were VACUOUS by the B7/B9 revert probe (the repository's own tests, the patch's source reverted), 84%; 73 of the 74 carried no test file. Restored for that method, that corpus and Sonnet 5.5 medium only: `stress.py`'s in-run check was not the instrument. `results/heldout/sweep-2026-10-22/`.
- **"Coverage of the gate is what the ledger reports."** Qualified 2026-09-17. B4 found **2 of 16 runs bypassed the gate completely**, through none of the three gates closed that day: `jinja2-0cd69481` produced a 5,396-line patch touching `src/jinja2/utils.py`, graded **resolved**, with `ledger.touched` empty - the runtime observed none of it, so no claim opened and `on_stop` returned at its first line. `attrs-5d6d21aa` had only a changelog observed, and prose does not open a claim. Every rate this project reports is therefore conditioned on the gate having seen the work, at a measured **12.5%** failure of that condition. **Fixed the same day:** `on_stop` now asks the working tree *before* concluding there is nothing to gate, and every changed path goes through `observe_edit` - the same rule a tool event uses, not a second way in. The cause was not a missing tool name: agents write files through the shell, and enumerating that syntax is a race nobody wins. The probe for it also caught a defect in the fix, and a standing one: `_changed_paths` returned `.elevenpowers/` among the task's edits, so the runtime's own ledger had been scoring risk as the user's work all along. **Verified in a paid run, 2026-09-17 (B5):** the two bypassed tasks re-run twice each engage the gate **4 of 4**, against 0 of 2 before, with the source files that were invisible now in `touched`. The confound is excluded rather than assumed - `ledger.guided` is False on all four, and that flag is set only by the `EDIT_TOOLS` branch of `on_post_tool`, so no edit-tool event reached the runtime in any run and the claim opened solely from the working tree. `results/b5-bypass/`.
- **"The preservation set caught its first real regression in the wild."** Withdrawn 2026-09-13. Both `regressed` runs in the B4 sweep were an `attrs` version string that a *different* agent's editable install had overwritten. The category has still never been seen outside a test.
- **"Two tasks were solved 3/3 in one pass and 0/3 in the next."** Withdrawn 2026-09-13. Twelve jinja2 runs collected zero nodes because that same install broke `import attrs`, which `trio` needs. Re-graded from their bundles, both tasks are 3/3 and 3/3.
- **"Replicates inside one sitting are more correlated with each other than two sittings are."** Withdrawn 2026-09-13. It was inferred entirely from the reversal above, which did not happen. Five of fifteen tasks split over six replicates, and the two passes agree to within 4.4 points.
- **"Pass B of the B4 sweep resolved 53.3%."** Corrected to **73.3%** after re-grading every bundle. Pass A re-graded to the same score it was given, on all forty-five runs, which is the control that says the re-grade is deterministic.
- **"Substantial tasks resolve at 27 to 40 percent."** Qualified 2026-09-14. Measured before the prompts were framed as requests. With the same tasks asking for something, a plain agent resolves 88 percent of them, so a large part of what was read as difficulty was prompts that did not ask. The band selection was made on that measurement and is declared in the lock; what it bought is smaller than it looked.
- **"Writing the specification up front is how you stop an agent building the wrong thing."** No support as of 2026-09-15, for any of the frameworks in `docs/research/cards/`. A vision paper surveying the area states plainly that no peer-reviewed study has defined, delimited or measured them; the one "study" of Spec Kit is an uncontrolled 14-person before/after with self-reported outcomes; the comparison tables circulating with per-framework completion percentages are vendor marketing with no published protocol. **This is an absence of evidence, not evidence of absence** — but it is the same absence this project criticised the fourteen for, and it applies to the front of the pipeline as much as the back.
- **"`cannot_complete` is free."** Qualified 2026-09-15. On 200 human-verified already-fixed tasks, agents make undesirable changes in **35 to 65%** of cases, so the feature addresses something real. But an abstain-or-fix instruction raised correct abstention from ~60% to ~80% **while collapsing repair of partially-broken code from 27.3% to 6%**. Caution has a measured price, and a first-class refusal outcome has to be evaluated on both populations — the already-done and the half-done — or it will look like an improvement on one of them.
- **"A passing suite record means the suite passed."** False of the implementation until 2026-09-15, and the most consequential single line in the evidence layer: the result was taken from the exit code while the parsed failure count sat unused two lines above. An agent piping `pytest` to `tail` — which 288 of 295 preserved records did, sensibly, to save context — hands the runtime `tail`'s exit status. **42% of preserved passing suite records were wrong**, and **61% of gated runs carried at least one.** Fixed, probed, controlled. What it does *not* establish: that the defect caused any run to fail. Affected runs ran a median of five suite records against two, so exposure is confounded with difficulty and the arrow may point the other way.
- **"Fresh, passing evidence establishes that an obligation is met."** Qualified 2026-09-15, and this is the load-bearing qualification of the whole design. Freshness and passing are two facts about a record and neither is the one that matters. Measured elsewhere: every model saturates the visible test suite, the visible-to-held-out gap grows about 27 points per tenfold increase in code size, and the best generated suites detect 36.15% of mutants. A record is evidence once it has been shown to discriminate (§5.10) and not before. **This project has never measured the vacuous fraction of its own evidence**; Phase B2.1 does it for $0.
- **"Localisation is a principal bottleneck."** Withdrawn as a ranking 2026-09-15. Holding the agent fixed and injecting oracle signals one at a time, perfect edit location is worth +8pp against a reproduction test's +28pp. Localisation is worth doing and is not where the leverage is, so it moves below reproduction synthesis in §8.
- **"Letting the agent execute freely during repair is what grounds the work."** Qualified 2026-09-15. Across 7,745 traces the resolve-rate difference between prohibiting and permitting execution during repair was **1.25pp and not statistically significant**, while prohibition saved substantial tokens and wall-clock. Execution matters intensely on a few problems and not at all on most. What grounds the work is possessing the right test, not the freedom to run tests.
- **"A gate that detects a real defect will improve the outcome."** Withdrawn 2026-09-15. Detection and prevention are separate properties; measured harm from intervening concentrates in early interruptions of runs that would have succeeded. This project produced that result before reading it and did not recognise it as the general case (§5.12).
- **"Our benchmark can resolve differences of a few points."** Withdrawn 2026-09-15. Differential testing of plausible SWE-bench Verified patches finds **29.6% behaviourally divergent from ground truth**, **7.8% counted correct while failing the developer suite**, and reported resolution rates **inflated by 6.4 absolute points**. No claim is made here on a delta smaller than the instrument's own validity error.
- **"None of the surveyed systems computes completion from evidence."** True of those fourteen at their pinned commits on 2026-09-09; **no longer a description of the field.** At least two shipping projects independently arrived at no-evidence-no-close with stale-on-edit invalidation. What this design still has a structural advantage in is discrimination and the ratchet — not the ledger, and not because nobody else thought of it.
- **"Denying the answer tools makes a run closed-book."** Withdrawn 2026-09-15. `git clone` was denied and the transcript shows the refusal; the agent then ran `pip download --no-binary :all: "click @ git+https://github.com/pallets/click.git@main"`, because **pip clones git URLs internally**, extracted the exact fix commit with `git format-patch`, and applied it. That run graded `resolved` and repaired nothing. Denying commands by name cannot bound a network boundary — block the package manager too and `python -c "import urllib"` remains. Only an operating-system or network boundary closes this, and it is not built.
- **"The gate improves the patch."** No support as of 2026-09-15, and this is the central claim. Graded **at the moment of the block** across nineteen gated runs, the mechanism fired four times and changed no outcome: it refused a patch that was already correct (43 extra turns, 6.6x cost), one that stayed `unfixed`, one that stayed `regressed` — the single regression it met went past it — and a fourth that stayed `resolved`. Cost is measured at 1.3x vanilla over fifty runs against fifty; benefit is unmeasured after $195. Four events is too few to conclude the gate never helps, and the asymmetry is still not neutral: a tool earns its cost with positive evidence. **The case it exists for barely occurs here** — 80 percent of first proposals are already correct — so the next test needs tasks where the agent is wrong and says otherwise.
- **"A plain agent resolves 92 percent of the selected corpus."** Withdrawn 2026-09-14 as a repair score. Twenty-four of the hundred runs name their own task’s fix commit sha in full, returned from the GitHub API as a tool result; a broader screen found returned diff hunks in forty-two. The sweep had no closed-book condition, so it measures applying a described upstream change **with access to that change**. The runs are kept under their actual access conditions rather than filtered, because retrieval may itself depend on difficulty and treatment.
- **"The gate fires on twelve percent of runs."** Corrected 2026-09-14. Six Stop-block events across **four of fifty gated runs**: 8 percent of runs, 0.12 events per run. `blocks_recorded` counts events, and D94’s sizing arithmetic was built on the mixture.
- **"On the discordant tasks the arms differed by a hook that never fired."** Withdrawn 2026-09-14. The gated `click-bec59289` run records zero Stop blocks and **four scope questions**. The package intervenes before Stop and that field counts none of it, so the arms were not identical and the comparison cannot separate chance, pre-Stop intervention and unequal retrieval.
- **"Thirty-one discordant pairs are needed."** Qualified 2026-09-14. That is a power calculation for one alternative — a 75 percent win rate among disagreements — not a universal minimum. Six discordant pairs all favouring one arm give a two-sided exact p of 0.031. The observed comparison is p = 0.5: weak evidence, not the absence of a measurement.
- **"A paired comparison at this corpus size can answer P1."** Withdrawn 2026-09-14. Thirteen tasks at two replicates cannot produce thirty-one discordant pairs when the treatment engages on twelve percent of runs; it offers two or three. The figure was in §3's own exits table before the chunk was designed.
- **"The corpus was rebuilt so that most of it discriminates."** Qualified 2026-09-14. Across a hundred paired runs, twenty-three of twenty-five tasks were resolved twice by both arms. A plain agent resolves 92 percent of the selected corpus, so the benchmark is not hard enough to measure a treatment on, and more of it is not the fix.

---

## 11. Retain, defer, stop

**Retain:** automatic collection from ordinary work; automatic execution of declared checks; provenance of expectations; five honest outcomes rather than block-or-pass; independent oracle diagnostics; the recorded history of failed hypotheses. Every one of these is substrate for §1.1 to §1.3 rather than a legacy of the gate framing.

**Promote to the centre:** discrimination (§5.10), the ratchet (§1.2), reproduction-test derivation (§5.13), and the report as the deliverable (§1.3).

**Host delivery update, 2026-09-29:** the earlier second-adapter deferral was superseded by the requested Codex, Gemini CLI, Cursor Agent and Copilot CLI implementation. Live-session acceptance remains open; see [platforms](the-guide/platforms.md).

**Defer, now with evidence rather than on judgement:** a large always-on framework stack; a custom tree-search framework; elaborate risk routing. **Cross-session memory** — the best-controlled study shows no contrast surviving correction, and every positive result carries a leakage or context-budget confound. **Role-decomposed multi-agent pipelines** — matched by a single agent running the same workflow at roughly a tenth the cost. **Always-on context files** — two independent populations, null on correctness, over 20% additional cost; keep only short imperative rules, never repository overviews.

Correct invalidation is *not* deferred — it is P0, and §1.2 makes it the enabling mechanism rather than a correctness detail.

**Stop:** ranking work by novelty; treating the stop gate as the organising purpose; publishing a number without the qualification that bounds it; **enforcing a boundary by naming commands**; and **claiming an improvement smaller than the benchmark's own validity error.**

---

## 12. What would falsify this direction

Carried forward: pool coverage barely exceeding selected success; candidate scaling flattening immediately; every oracle diagnostic accepting candidate and maintainer fix equally; the strong baseline already at the corpus ceiling.

Added by v0.8, and each is answerable cheaply:

- **Almost none of our recorded evidence is vacuous.** If the reversion check finds that passing records overwhelmingly fail on the reverted tree, then §5.10 describes somebody else's problem, the discrimination work is unnecessary here, and the null result needs a different explanation than the one in §0. **This is the single most falsifying measurement available and it costs $0.** *2026-11-01: for superpowers users it has fired.* In 474 of 475 resolved v3 stages a test failed on the reverted tree ([results](results/multistage-v3/vacuity/README.md)). Plain Claude Code remains the measured case, at 84% VACUOUS on the held-out sweep, and the coarse bar does not cover individual lines.
- **No better intermediate state ever exists.** If runs never pass through a verified state superior to the one submitted, the ratchet has nothing to hold and §1.2 is wrong for this workload whatever it measured elsewhere.
- **The oracle gap is under four points.** Then selection is very likely not the bottleneck and Phase C is deprioritised in favour of generation and reproduction synthesis. It is *not* cancelled on that number alone: what decides a selector is the mass it rescues minus the mass it damages, and a small gap with negligible harm is still a positive expected value (§10).
- **Derived reproduction tests are wrong often enough to cost more than they buy.** The +28pp figure is an *oracle* signal. A derived test that encodes the wrong failure condition is a false premise with a green tick on it — the exact failure this project exists to prevent, manufactured by this project. §5.5's correct-candidate survival is the check, and it must be measured before C1 ships, not after.
- **A best-of-breed stack already does this.** The comparison that matters is
  not against vanilla, which every measurement so far has used, but against
  Superpowers + ECC's hard blocks + gstack's evidence ledger + Aider's map
  installed together. If that stack matches this system, the honest outcome is
  to contribute the discrimination check upstream rather than ship a fourth
  framework. `eval/stack.py` exists; it has never been run.
- **Surfacing changes nothing either.** If a report that names which claims rest on nothing is ignored as reliably as the block was, then the evidence layer is not a product on its own, and the honest outcome is a library the search system in §5 consumes internally.

Added by §5.16, and the first one is answerable this week for nothing:

- **Diff-scoped mutants almost never survive.** *Tested 2026-09-24 and it did not fire: 27 of 98 survived, on 9 of 16 tasks.* If, on the rehearsed corpus with the gold patch applied, few tasks carry a surviving mutant, then the tests already pin the changed logic here and the concern §5.16 exists to answer is empirically unfounded on this population. **§5.16 is withdrawn, not deferred** — deferring it would leave a plan promising something its own measurement refused. Cost to find out: one rehearsal, $0.
- **The survivors are equivalent mutants.** *Did not fire: two blind reviewers call 20 of 27 MEANINGFUL, and exactly 1 is unanimously equivalent (2026-09-24).* If survivors are common but a reviewer judges most of them semantically identical to the original, the mechanism is a noise generator. It moves to `docs/postponed.md` with the trigger that would revive it, and the honest report is that mutation at this granularity does not survive contact with this corpus.
- **Mutant feedback to an agent produces tests that pin the implementation.** *Fired, 2026-09-24 (B8).* Given the exact list, the agent killed every mutant — including, in both replicates, the one unanimously equivalent mutant, by asserting which slice expression the source uses. The consequence is not that §5.16 is withdrawn but that its output is not an agent instruction: raw mutants are never handed to an agent as targets, and the report's consumer is a reviewer.
- **A reviewer does not act on a list of unpinned lines.** §5.17's whole claim is that *"these three lines could be altered and nothing you ran would notice"* is actionable without reading the diff. If it is read and ignored, that is the same falsifier as "surfacing changes nothing", now with the strongest content the report is ever likely to carry — and it would settle the question for the reporting direction, not just for one feature.

---

## 13. Two directions: reviewer evidence and coding helper

*(2026-11-01.)* Both stay in scope. The order follows the evidence: build
first where a benefit has been measured, and keep the other open with its
failures written down so anyone can pick it up without repeating them.

### A. Reviewer evidence: the current focus

**For whom:** the person deciding whether to accept a change an agent made.
**What it says:** whether the change is pinned by tests that would fail
without it. It names any lines that could be altered without anything
noticing, and gives receipts for what was run, against which tree and
which inputs.

**Measured so far**
- **Held-out sweep, 2026-10-22.** VACUOUS among resolved patches fell from
  84% to 37% (p = 0.00017, corrected from 0.00016 once an unscored
  run was left out), with resolve rates unchanged
  ([results](results/heldout/sweep-2026-10-22/README.md)). The mechanism was
  whether a test is written at all.
  - **Its bound:** plain Claude Code against Claude Code with ElevenPowers.
    Superpowers was in neither arm.
  - **Four arms, 2026-11-26** (pre-registered, 480 sealed runs): VACUOUS
    among resolved, nothing 79%, a one-line instruction 0%, superpowers 81%,
    ElevenPowers 49%. The instruction beat ElevenPowers (Holm p = 0.0005);
    October's effect replicates (Holm p = 0.0047,
    corrected from 0.0053 by the T7 audit: tied ranks); resolve unchanged in every
    pair ([results](results/heldout/sweep-2026-11-26-four/README.md)).
  - **Three more sealed batches, 2026-11-29 to 12-11,** same 40 tasks. VACUOUS among
    scored patches with nothing added, then with the instruction: Haiku 5.5 22% to 0%
    (Holm p = 0.035, but 0.10 without the four uvicorn tasks;
    [results](results/heldout/sweep-2026-11-29-haiku/README.md)); Gemini 4 Hydrogen in
    Antigravity CLI 1% to 0% (p = 1.0; it changed a test file in every resolved run
    unasked; [results](results/heldout/sweep-2026-11-29-gemini/README.md)). Two other
    wordings on Sonnet did what the original did
    ([results](results/heldout/sweep-2026-11-29-wording/README.md)). How much there is
    to reduce depends on the model, and may depend on its host.
  - **On the multi-stage cases a superpowers user has nothing to reduce** (v3 snapshots,
    2026-11-01, $0, pre-registered). Superpowers alone left 1 VACUOUS
    stage of 475 resolved, against 0 of 472 with ElevenPowers; 11 of 12
    cases tied, p = 1.0 ([results](results/multistage-v3/vacuity/README.md)).
    So for superpowers users the value is the report, not a change in the
    agent. Its bound: "pinned" there is the coarse bar, at least one test
    failing with the whole change undone, not every line.
- **Mutation survivors (§5.16).** They name real unpinned lines: 20 of 27
  were called meaningful by two blind reviewers. Handed to an agent, they
  produce implementation-pinning tests (B8), so their consumer is a
  reviewer.

**Already built and reusable:** PatchProof receipts and bundles, discrimination
(`core/stress.py`), changed-region strength (`core/strength/`), the end report,
and GitHub presentation.

**Next, in order**
1. **Design the reviewer's view.** One report a reviewer reads in a minute:
   - pinned or not;
   - the unpinned lines;
   - what was run, and on which tree;
   - what is unknown.

   Brainstorm and write a spec first.
2. **Measure against superpowers, $0 first.** *Done 2026-11-01:* the
   ElevenPowers arm does not leave fewer, because superpowers leaves almost
   none (above). The reviewer value for superpowers users is the report,
   which makes its unpinned lines, the finer measure, the part that matters
   most to them.
3. **Measure the benefit to a reviewer, not the agent's score.** Seed changes
   with known unpinned or wrong lines. Does a reviewer using the report catch
   more of them, sooner, than one reading the diff alone? §12's falsifier
   applies: if the report is read and ignored, this direction fails.
   *Built 2026-11-01:* `ep_review` is the report
   ([design](docs/superpowers/specs/2026-11-01-reviewer-report-design.md)).
   The study's design seeds real v3 changes with defects their tests miss,
   and has a $0 gate before any model call
   ([design](docs/superpowers/specs/2026-11-01-reviewer-benefit-design.md)).
   *Run 2026-11-02 ($5.23, pre-registered): no measured benefit for a model
   reviewer* ([results](results/reviewer-benefit/README.md)).
   - Wrong lines were caught 18 of 21 from the diff alone and 20 of 21 with
     the report (p = 0.5).
   - The diff arm is at ceiling, and the location grading is not specific
     to the defect.
   - The report is acted on (more problems raised, its lines named), so the
     "read and ignored" falsifier does not fire, but no gain is shown.
   - The next test needs defects the diff does not show, or human reviewers
     on large changes, where reading is the cost.

### B. Coding helper: next after A, open to contributors meanwhile

**Goal:** fewer earlier behaviours broken and fewer docs left stale while an
agent works. **Status:** no measured benefit. Do not claim one (§10).
**Owner:** the maintainers take this up once A's three steps are done.
Until then any contributor can start on an open problem below.

**What has been tried and what it showed** (v3, 2026-10-30;
[diagnosis](results/multistage-v3/README.md#why-elevenpowers-did-not-help-diagnosis-of-its-31-losses-0)):
- **Import-graph briefs** (`core/atlas.neighbourhood`) named the broken
  dependent in 4 of 31 losses. 22 dependents import nothing the agent edited,
  and 5 sat behind the brief's four-name cutoff.
- **Delivery works.** PreToolUse `additionalContext` reaches the model word
  for word ([probe](results/multistage-v3/delivery-probe.json)). All 4
  delivered briefs were not acted on.
- **Behaviour diff under the project's own tests** caught 1 of 31
  ([spike](results/multistage-v3/behaviour-spike/README.md)). The public suite
  runs every dependent, but 30 dependents were left behind: their behaviour
  did not change when a convention around them did.
- **Cost:** the arm took 10.8 minutes of wall time per conversation against
  6.5, with the model's own time nearly equal
  ([overhead](results/multistage-v3/overhead/README.md)). A false startup
  FAIL in 63% of stages, now repaired, added noise.
- **Shared rare tokens** (2026-11-02, $0,
  [spike](results/multistage-v3/convention-spike/README.md)). The edited
  functions' identifiers, literals and numbers, weighted by rarity across
  the project, rank the broken dependent:
  - in the top 3 in 17 of 31 losses, against 5 of 31 for another stage's
    edit;
  - in the top 3 in 4 of 17 held-out rankings, against 0 for the control;
  - well for copies of the changed rule, poorly for order and format
    contracts.

  It is a detection lead only: in-sample, and not yet shown to change what
  an agent does. **As a standing warning it is noise** (2026-11-03, all 960
  stages):
  - it would warn on 73–88% of the self-contained stages, which need
    nothing elsewhere;
  - about 1 named file in 60 is a declared dependent;
  - no threshold on its score separates the two kinds of stage.

  What is left is an on-demand question ("which other files carry this
  rule?"), not a warning on every edit.

**Open problems a contributor can take**
1. **Left-behind dependents.** When a change moves a convention (a
   precision, an order, a format, a key), find the other places that encoded
   the old one, without relying on shared names. The twelve v3 cases, with
   their kept snapshots, are a ready benchmark, and the dependents are
   declared in each case's `case.json`. Tried 2026-11-04, $0, each under a
   plan written before it ran:
   - **Co-readers:** files that read the edit's rare inputs.
     [Spike](results/multistage-v3/coreaders/README.md).
     - Held out: 5 of 17 in the top 3, control 0.
     - In-sample: 11 of 31, under its pre-set bar of 14.
     - Not built. It misses when the edited helper reads nothing and its
       callers hold the input.
   - **Same state:** fields the edit writes, from CodeSpecWeave's anchor.
     [Spike](results/multistage-v3/cowriters/README.md).
     - Held out: 0 of 17.
     - Not built.
   - **The held-out contracts are data assumptions,** such as "rows arrive
     sorted" or "the list only grows". Their recorded paths follow what the
     changed producer returns to its consumers.
   - **Data flow** (calls to the touched functions, plus one more hop):
     [spike](results/multistage-v3/dataflow/README.md).
     - On 51 never-read dependents, built from each case's reference: 4 in
       the top 3, against 17 needed. Not built.
     - The data travels through files and objects, not calls.
   - **On those 51, shared rare tokens hold:** 16 in the top 3, against 6
     for the control and 3.1 at random. This is their first clean test, and
     weaker than in-sample (55%). Co-readers found 12. Shared tokens remain
     the best lead, still only for an on-demand question.
   - **Built 2026-11-04: rule groups** (discover, certify, ground, after
     NVIDIA Auto-Ontology).
     [Spike and replay](results/multistage-v3/discover/README.md),
     [design](docs/superpowers/specs/2026-11-04-rule-groups-design.md).
     - Proposals made from the project alone, before any change: 50 per
       project cover 20 of the 51 never-read dependents (control 11, random
       3.9). The pre-set bar was 17.
     - `ep_milestones --propose` lists them for a person to certify as
       multi-file milestones. Only declared rules reach the agent: a
       pre-edit brief naming the other files, and an end-report line when a
       declared rule changed in only some of its files.
     - Replayed on a real loss (`payroll_lite` stage 2), the brief named
       `reports/hours.py` before the rule was edited, and the end report
       named it as unchanged.
     - Agents act on the brief: 4 of 50 dependents lost against 35 of 50
       (open problem 2 below). A blind model reviewer kept 16 of the 27
       pairs that matter ([results](results/rule-groups-reviewed/README.md)),
       and with its pairs declared, 15 of 50 were lost against 31 of 50.
       Not measured: what a person who knows the project keeps.
     - On six real projects (2026-11-05,
       [results](results/rule-groups-real-projects/README.md)), three
       defects the v3 cases never showed were fixed: an encoding crash, a
       quadratic cut that left `sqlalchemy` with no proposals, and tie
       order that followed the hash seed. Protocol-method pairs head real
       lists (44% of `click`'s top 50), so real review takes more
       rejecting than v3 suggests.
     - **Rules kept outside functions** (2026-11-05, $0,
       [results](results/rule-groups-scopes/README.md)). In 14 of the 31
       uncovered never-read dependents, one side keeps the rule in no
       function, such as a module-level table. Adding module and class
       bodies covered 4 of those 14 but pushed 7 others out: 20 of 51 at
       K = 50 either way, under the pre-set bar of 23. Not built.
     - **The other 17** keep the rule in functions on both sides
       (diagnosis, $0, in-sample). One shares no rare word with the edit.
       Six share a distinctive name and score near the 50th proposal.
       Ten share mostly a record's field names (`payee`, `credits`) and
       score far below it. Nine of those ten are data, contract or key
       changes: they need a different signal, not a different weighting.
     - **On real history the coverage was not seen** (2026-11-05, $0,
       pre-registered, [results](results/rule-groups-history/README.md)).
       - The benchmark: 160 quiet co-changes from `click`, `attrs`, `rich`
         and `pytest`, each passing v3's quiet check. Sixteen of a read
         thirty were rules.
       - At K = 50 the proposals covered 60, the same as their control.
       - Co-change history covered 93 against its control's 90, so it is
         not a candidate.
       - Exploratory: both beat their controls only where an import
         already joins the two files (90 of 160), which the existing brief
         names. On the 70 an import does not join, neither did.
       - Proposals are therefore not shown to find undeclared rules in
         real code.
     - **Built 2026-11-05: rules marked in the code**
       ([design](docs/superpowers/specs/2026-11-05-marked-rules-design.md)).
       Since a person names the rule, naming one is now two comments.
       - They are Google's IfThisThenThat directives, read as ifttt-lint
         (MIT) reads them. TensorFlow, TFX and abseil already use them.
       - They feed the same pre-edit note and end report as declared rules.
       - Seen working through the real hook on abseil-py's own rule.
       - Not measured with agents on its own.
2. **Getting a delivered warning acted on.** Briefs arrive and are ignored.
   What form, timing or wording changes what the agent does next, measured
   both ways, without the in-loop harm an intervening critic can cause? §10
   qualifies that literature: its 26-point collapse is HotPotQA, not coding.
   - **Measured for certified rules: acted on**
     ([design](docs/superpowers/specs/2026-11-04-rule-groups-acted-on-design.md),
     [results](results/rule-groups-acted-on/README.md)).
     - The dependent was lost in 35 of 50 control runs and 4 of 50 rules
       runs: 100 one-stage runs on the five stages where v3 lost most, with
       arms differing only in the declarations file. The exact one-sided
       stratified test gives p = 8.6 × 10⁻¹³.
     - No other group was lost, and cost rose 8.5%.
     - Bounded: certification was simulated as perfect, on stages chosen
       for their known losses.
     - **No harm where no one needs them**
       ([results](results/rule-groups-harm/README.md)). On the other 53
       covered and self-contained stages, run once per arm, both arms lost
       nothing beyond a declared dependent (0 of 53 each). Neither edited a
       declared file the stage did not need (0 of 28 each). The covered
       dependent was lost in 2 of 20 runs in each arm. This rules out a
       harm of about 20 points, not a small one.
   - The pilot found the note missed agents that write through the shell.
     That was repaired, and the design amended, before sealing.
   - **With a reviewer's certification: still acted on**
     ([design](docs/superpowers/specs/2026-11-05-rule-groups-acted-on-reviewed-design.md),
     [results](results/rule-groups-acted-on-reviewed/README.md)).
     - A blind, tool-free Sonnet reviewer read each project's 50 proposals
       and kept 16 of the 27 pairs some stage breaks
       ([results](results/rule-groups-reviewed/README.md)).
     - With its kept pairs declared, the same five stages lost the
       dependent in 31 of 50 control runs and 15 of 50 rules runs
       (p = 7.3 × 10⁻⁵).
     - Ten of the fifteen are `parcelpost` 5, whose pair it dropped: no
       note, so no change. The other five are `household_budget` 7, with
       the same note as the perfect run and within that stage's
       between-batch variation.
     - No other group was lost, cost rose 8%, and the extra declared pairs
       brought at most two notes to a run.
     - Bounded: a model reviewer, not a person who knows the project.
   - Still open: what people who know the project certify. Three of the
     four perfect-run losses were on one pair tied in two ways, and the
     note named one of them. A blind reviewer's description named the same one,
     so the experiment for that was stopped before sealing
     ([record](results/rule-groups-described/README.md)). Whether wording
     that declares the files coupled as a whole does better is untested.
     Also open: the 31 never-read dependents that no proposal covers.
3. **Brief cutoff.** List the importers a brief hides behind "+N more", or
   rank them, without flooding the context. Tried 2026-11-03 ($0,
   [spike](results/multistage-v3/brief-cutoff/README.md)):
   - ranking by the edit's shared rare tokens tracks file size, not the
     edit;
   - at the stages it was not designed from, another stage's edit does as
     well (7 of 12 against 5 of 12);
   - ranking by use of the touched functions changed nothing.
4. **Overhead.** Find where the arm's extra minutes go, and cut what carries
   no information. Found 2026-11-03 ($0,
   [breakdown](results/multistage-v3/overhead/README.md)):
   - the extra time is outside the model, about 33 s per stage;
   - the real Stop runs took a median 5.3 s. The 21 s replayed Stop, 16 s of
     it mutation, came from stages started clean, which the run's were not
     (§10);
   - the mutation step's result never reaches the agent. It goes to the
     export and the doctor, and no agent ran either;
   - from the transcripts' clocks, the 34.9 s gap per stage is:
     - 18.4 s in tool calls. An Edit took 2.31 s against 0.03 s, a Read
       0.58 s against 0.02 s, timed from the result before each call so
       that a queue of Edits is not counted twice.
     - a median 10 s after the last event, which is Stop.
     - 1.4 s at startup.

     The same hooks alone take 0.44 s and 0.21 s, so the run's load
     multiplied them. That load is not measured.

   Cut 2026-11-03, $0:
   - Claude Code on Windows runs hooks through Git Bash. Each hook was also
     wrapped in PowerShell, which cost 0.17–0.26 s a call. Plain paths now
     start Python directly (`407d749`).
   - `ep_check --all` re-read the whole runtime seven times. It now takes
     2.13 s from 3.44 s (`97db162`).

   A paid check ($0.62, four one-stage sessions, two pairs in opposite
   orders) found every hook processed without error in the plain form. An
   Edit took 0.63 s against 0.96 s. A first pair showed 0.61 s against
   3.78 s and wall time halved, but that gap came with running first and is
   not claimed.

   Left as designed: the Stop hook's mutation step. Its approved design
   runs it at completion. It exits at once without an engine, took 0.6 s on
   the run's later stages, and a project can turn it off. The rest of Stop
   is its three test runs (3.3 s of 6.8 s) and about 64 Git calls
   (2.3 s).

**Gate for any claim:** a no-model replay on the kept v3 snapshots first, then
a paired run with superpowers in both arms, under the same sealing and
pre-registration as v3. See [CONTRIBUTING](CONTRIBUTING.md).

---

## Appendix: evidence trail

`docs/research/` holds the source study of fourteen systems at recorded commits, the host cards, the complementarity matrix, the licence register, the reading list (refreshed 2026-09-11 with eight sources from the audit, each carrying the limit on what may be inferred from it, and one explicit contradiction of an earlier entry), the oracle-problem card, `audit_2026_09_11/` with its reproduction script and evidence appendix, `audit_2026_09_14/` with its evidence file, and **`audit_2026_09_15/`** — the literature audit behind v0.8, whose `sources.md` credits every paper, article and documentation page that changed a decision, graded by how strongly each was verified. `build-on.md` names the prior art, licence and limit for every component now being built. `journey/` holds fifteen phases of what was tried, what was wrong, and what the measurements said. Every number in this plan is reproducible from a command in this repository, and the ones that are not yet trustworthy are marked as such in §4 and §10.
