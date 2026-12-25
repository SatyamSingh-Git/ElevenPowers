/* GENERATED - do not hand-edit.
 * Human-readable mirror of the GRAPH inlined in index.html, which is the live
 * source. Regenerate with:  python architecture/check.py
 */
window.ELEVENPOWERS_GRAPH = {
  "meta": {
    "updated": "2026-12-21",
    "changelog": "2026-12-21: New node eval-heldout-js: mining, dated installs, per-test results, grading and the revert probe for JavaScript tasks.\n2026-12-21: Held-out results brought up to date (eval-heldout node): the Haiku and Gemini batches, October p 0.00017 and its replication Holm p 0.0047. A run the host refused before any model response is a refusal whatever its exit code, and keeps its driver log.\n2026-11-29: Kept run copies are byte-exact (eval-heldout node gains eval/keep_runs.py). The scratch scrubber that removed the user's name wrote text on Windows and turned every line ending into CRLF, losing the real carriage returns in 198 of 480 four-arm patches; both replication packages were rebuilt and every patch now matches its batch original.\n2026-11-29: The new-files re-grade, run (eval-heldout node). On the four-arm and October sweeps no run whose patch creates a source file changed verdict; the 20 that moved are timing noise in the uvicorn suites, and every primary conclusion stands.\n2026-11-29: The held-out runner takes a host (subscription-pilot gains Antigravity CLI): a Gemini batch runs the instruction in GEMINI.md against nothing, a wording batch runs the instruction beside two other wordings, and a run that never reached the model is relaunched with its attempt kept. heldout_analyse's four-arm analysis takes its arms and pairs, so both studies use it unchanged.\n2026-11-29: The revert probe can count new files (eval-heldout node, eval/heldout_regrade.py added). eval/heldout_vacuity.py takes new_files: a source file the patch creates joins the changed set and is deleted by the revert; off by default, so sealed sweeps grade as they did. The re-grade reruns every resolved run of a sweep that way and compares the arms on both verdicts.\n2026-11-26: Four arms on the held-out tasks (eval-heldout node, eval/plugins.py added). A one-line CLAUDE.md instruction pinned every resolved change (0 of 90 VACUOUS) against 79% with nothing, 81% with superpowers and 49% with ElevenPowers; the instruction beat ElevenPowers on all 18 tasks that differ.\n2026-11-26: Java test strength through PIT (mutation-adapters node gains core/strength/pit.py). A changed main-source .java file is selected; with a Maven or Gradle test command PIT 1.30.2 runs in the strength trial copy through the project's own build tool, and each mutant on a changed line becomes the same observation the other engines record. PIT runs its own tests, which every Java record says.\n2026-11-25: ep_review builds past a failing module. core/stress.py's command adjustment (shared by the review and the old-tree check) adds --continue to a Gradle build and -fae to a Maven one unless the command already chooses, so one module that already fails no longer stops every run before the module that pins the change. A real two-module review went from UNKNOWN to PINNED.\n2026-11-25: Gradle test runs are read. core/parsers.py sums the count each failing test task prints and names each Class > method FAILED line (a passing Gradle run prints no count and stays judged by exit code); ep_review treats a failed multi-project Gradle build without --continue as possibly stopped; discovery gives gradle test, or the wrapper.\n2026-11-25: Maven test runs are read. core/parsers.py sums each module's Surefire total and names the tests in its Failures/Errors block (Surefire 2.x and 3.x, captured from Maven 3.9.9); ep_review treats a module the reactor listed SKIPPED as a stopped run; discovery gives mvn test, or the project's Maven wrapper, for a pom.xml. A real review of a Maven change now names the test that pins it.\n2026-11-22: The reviewer's report names the functions no test checks. ep_review --functions runs TestMiner on the review's own head worktree for the Python functions the change touched, and lists the partly checked, unchecked and unreached ones (review to testminer edge). When TestMiner cannot run, the section says why and the review stands.\n2026-11-21: TestMiner, second slice. Each examined function's body is replaced by every extreme value its return type allows, not only None, and a function whose tests notice some values but not others is partly checked (Descartes' partially-tested). ep_testminer record runs the person's program in their own tree under coverage.py and keeps line numbers and file hashes only, never arguments (core/testminer/observe.py).\n2026-11-13: TestMiner, first slice (testminer node). For named Python functions it says whether the project's tests reach each one and whether emptying it fails any of them, or why it cannot tell. Report only. Its rehearsal found core/parsers.py reading pytest 9's 'N passed, M subtests passed' as 0 passed (fixed). The hook to test-strength edge now says at_stop, which 2026-11-11 left stale.\n2026-11-13: The test command a project already declares. With no manifest naming one, core/test_command.py reads tox.ini [testenv] commands, a Makefile test: target, then .github/workflows run: steps, and reduces the first line naming pytest or unittest to the runner and its paths; a line that changes directory, chains commands or only installs is refused. 6 of 12 held-out projects had no test command; 5 now do, all green in their own environments (results/declared-tests).\n2026-11-12: Setup says what it found. ep_setup ended with the 40-line staged readiness view, which read as broken on a healthy fresh install and never named the test command; on cachetools it found none and did not say so. It now prints the mode, the checks, other agents' rules, declared rules and files read, lists only real problems with a command to fix each, and points to ep_ready for the full view. ep_setup --tests CMD declares a missing test command without freezing discovered ones.\n2026-11-11: Test strength no longer runs at every Stop. On the held-out sweep it took 18 s of each assisted run's Stop and ended incomplete in 110 of 119 runs, and the agent never sees it. strength.at_stop (default false) turns it back on; ep_strength and ep_review --strength run it on request. Replayed through the real hook on four of those runs' final trees: the default Stop records no strength phase, at_stop records 3.8-60.2 s of it.\n2026-11-10: One set of project rules, delivered in every agent. core/milestones/scoped.py reads Claude Code, Cursor, Copilot and subfolder AGENTS.md scoped rules; rules_naming delivers each where the running host would not load it (the Edit brief skips the host's own format; the post-shell note skips nothing). A real Claude Code session quoted a Cursor rule it never opened; the control said NONE ($0.13). ep_milestones gains --add-rule and --scoped.\n2026-11-10: The rule note reaches every host. Cursor's and Copilot's adapters drop pre-tool context and Codex edits through apply_patch, so the note reached only Claude Code and Gemini while the ledger recorded it as briefed. Now hook delivers it with the edit's result on those hosts (PRE_EDIT_CONTEXT names the ones that carry it before), and for Codex patched files, and marks a file briefed only when its brief is sent.\n2026-11-09: Rules proposed as instructions. ep_milestones --propose writes each entry's description as \"`A` (file) and `B` (file) must stay consistent: change both in the same task.\" in place of a TODO: in a sealed replication the dependent was lost in 5 of 60 runs worded so, against 23 of 60 described (results/rule-mandate-confirm).\n2026-11-09: Measured: the rule gate stays off. Of 7 agents sent back with the dependent left behind, 0 changed it; each explained a scope choice (results/rule-gate, 98 runs, $18.36).\n2026-11-09: A rule left behind can stop the agent once. The end report named a declared rule changed in one file only, but it went to the person: the 5 of 40 runs that got the rule note and still lost the dependent all ended so. With rule_gate on under strict, hook's Stop sends the agent back once naming the rule and the unchanged files (borrowed from Chromium's IfThisThenThat presubmit); a repeat is let through and logged. Off by default: on 153 saved runs the file-level finding also fired on 21 of 132 correct ones. eval/rule_groups_run.py gains note and gate arms to measure it.\n2026-11-06: A failure is pre-existing only when shown. The ledger took a test's first sighting in the task as its state before the task, so a test the agent broke, run twice, came out VERIFIED and listed as pre-existing (FeatureArc: 321 of 367 red stages dismissed so, 23 checked). Now at Stop, stress.already_failing runs the tests failing now on the tree the task opened (git stash create at task open, uncommitted work included) through core/review's isolated runner, once each; a red sighting on that tree before the first edit also counts. An unshown failure is named in the gate and the end report, never excused.\n2026-11-05: Rules marked in the code: core/milestones/marked.py reads Google's IfThisThenThat comments (LINT.IfChange / LINT.ThenChange, as ifttt-lint, MIT, reads them), and the same rule note and end report speak from them: before the first edit of a marked file, and when the task changed a block but not a target it names (region-level, from the task's diff). ep_milestones --marked lists them with broken targets. Proposals did no better than a control on real history, so a person names the rule; this makes naming it two comments.\n2026-11-05: polyglot never downloads while it reads: a grammar not on disk is read as nothing, and python -m core.polyglot fetches the nine once. The pack's on-first-use download (21.5 MB, 4 to 12 s) ran inside the advice worker's budget and killed it on hosted Windows CI.\n2026-11-04: A declared rule's note now also reaches an agent that writes files through the shell: after a Bash or PowerShell command, each file the task changed that a declared multi-file rule names gets the note once (the acted-on pilot found 3 of 6 rules-arm runs edited only through Bash).\n2026-11-04: eval/rule_groups_run.py, the harness for whether an agent acts on a certified rule: one v3 stage per run, arms differing only in elevenpowers.milestones.json, a simulated perfect certification fixed in advance, graded by the v3 oracles.\n2026-11-04: Rule groups (PLAN 13 B, open problem 1), after NVIDIA Auto-Ontology's discover-certify-ground loop: core/milestones/propose.py proposes file pairs that carry the same rule (50 per project cover 20 of 51 never-read v3 dependents, control 11); a person certifies them as milestones; the pre-edit brief and the end report speak only from those declarations.\n2026-11-01: Reviewer's report (PLAN 13 A): core/review.py and ep_review answer whether a commit pair's change is pinned by its tests (the held-out VACUOUS method, runner-agnostic, in a private head worktree) and, with --strength, which changed lines no test noticed. A $0 regrade of every v3 stage found VACUOUS 1 of 475 with superpowers alone against 0 of 472 with ElevenPowers, so for superpowers users the value is the report.\n2026-10-31: Remote observations v1: project-declared https URLs, private approval of the exact URL, explicit `ep_inputs observe` recording identity-encoded body SHA-256 into bounded history, and offline status plus receipt bracketing in PatchProof bundles. Reports never probe; a remote is never fresh. Thirteen guards seen to flip.\n2026-10-30: Multi-stage v3 full run under way: the network check now counts a command only where one starts, and multistage_analyse joins a batch with its continuation and runs the pre-registered per-case signed-rank analysis with Holm. | 2026-10-29: Multi-stage v3 has twelve cases frozen at 8c3d7b1 after independent reviews (ten correct-work-graded-wrong findings fixed), published in the public cases repository; quiet entries are refused off cross-cutting stages; full run proposed, not started. | 2026-10-28: Multi-stage v3 pilot is a go: superpowers alone broke earlier behaviour on both cases, blind-classified genuine. | 2026-10-28: Multi-stage v3 machinery: case profiles, declared quiet dependents proved quiet by the rehearsal (multistage_quiet), placeholder names not graded, the runner takes any case set and refuses a batch inside a withheld folder. | 2026-10-28: Multi-stage v2 pilot found no real headroom (journey 92). | 2026-10-28: Multi-stage v2 runner added (sealed, resumed per stage, superpowers checked in both arms, graded from kept snapshots); the subscription launcher now keeps the user's own CLAUDE.md out of every run. |2026-10-23: Multi-stage v2 built and frozen with no model: twelve independently authored six-stage cases, oracles for lost behaviour, stale docs facts and rules, rehearsal and power; pilot and full run await the user's go. | 2026-10-23: Two $0 readings of the held-out sweep: the oracle gap from its records (pool reads collected.json) and every state each run passed through, replayed edit by edit (1 of 85 runs held a better earlier state). | 2026-10-23: Held-out vacuity sweep run: 240 sealed runs, VACUOUS among resolved 84% ordinary vs 37% assisted (p = 0.00016), resolve unchanged. | 2026-10-22: Held-out corpus complete and rehearsed 40/40; sourcing journals atomically, resumes and prunes; subtest failures no longer read as passes. | 2026-10-20: Held-out rehearsal added: gold resolves, base fails, canary holds, vacuity probe calibrated both ways; 4/4 sourced tasks usable so far. | 2026-10-20: Held-out vacuity comparison drawn as one eval node: independent sourcing, closed-book interpreters, sealed runner and pre-fixed analysis; sourcing in progress, no paid run. | 2026-10-20: Installed declared-check observation completed on both authored cases; planned card retired into the declared-closure node. | 2026-10-20: Python unittest summaries read; both installed cases follow declared-check feedback; out-of-project observed edits no longer break milestone reports; planned card narrowed to a completed Python run. | 2026-10-20: First installed declared-check feedback observation drawn on the planned card: feedback emitted, owned runner followed, run incomplete; Python unittest feedback gap recorded. | 2026-10-19: Declared completion rows and feedback delivery stages are drawn in all five views. Owned runs print their attempt so host callbacks link exactly their receipts, kept apart from native receipt history. 20/20 no-model launcher cases across five hosts, Python/Node and replay/native qualify; installed observation stays planned. | 2026-10-17: Generalized feedback/report repairs pass current-source four-cell full qualification and actual no-model artifacts. Fresh workflow-repair JavaScript acceptance retains 0/4 qualifying owned turns, 4 stages and 166.434 model-process seconds. Exact declared milestones are CURRENT in 3/4 turns; turn 2 stays STALE and final milestones recover. Owned-runner adoption remains unqualified. Final-ledger reminder intent does not reconstruct earlier task emissions or prove consumption. It has no ordinary arm and does not establish a coding-quality or speed advantage. This four-stage workflow does not replace the separate twelve-point host/language acceptance matrix. | 2026-10-17: Completed generic-check advice and guarded source-report sharing are drawn in all five views. No-model controls preserve exact attribution and closing freshness. Five-to-two report scans and component timing remain separate from installed adoption and coding benefit. | 2026-10-17: Shared declared-check feedback implemented after immutable-trace diagnosis and witnessed no-model controls. No pipeline inference or automatic command execution; changed-source qualification pending. | 2026-10-17: Matched four-stage comparison completed: four Sonnet 5.5 medium conversations, sixteen turns and sixteen independently reproduced source snapshots. Every arm passes 4/6/8/10 groups; two final correctness ties and no observed regression. Assisted model-process time is 2.34x Python and 1.90x JavaScript. Owned adoption qualifies Python 4/4 turns and JavaScript 0/4; Python declared milestones are CURRENT, JavaScript exact milestones remain STALE despite a fresh generic passing task receipt. Missing delivery does not exclude the JavaScript pair. No coding-quality or speed improvement was observed. Next diagnose the JavaScript exact-declared-check gap from retained traces and measure native/hook overhead with no-model controls before a generalized repair. Preserve exact attribution and independent task/milestone states. A further benefit trial needs independently sourced longitudinal cases and a frozen sampling rule, without replacing these ties. | 2026-10-17: Owned batches and readable no-edit guidance qualification completed. Current source qualifies with all four coherent hosted full suites. Local disjoint coverage retains 2557 passes/4 skips across two environments; the original full invocation remains a diagnosed setup failure. Two fresh Sonnet 5.5 medium conversations retain 2/2 installed acceptances. All earlier failures remain unchanged; no causal coding-benefit claim. | 2026-10-17: Readable owned-check guidance for new no-edit verification tasks and explicit --all batches implemented. One owner/deadline, independent receipts, complete selections and frozen command/context review guards; actual Python/Node no-model controls. Full source and installed qualification pending under standing session authorization; all previous failures retained. | 2026-10-17: Both approved repaired-runtime requalification conversations completed, zero qualified. Distinct task identities observed in both; Python owns initial/recovery receipts but misses drift failure, JavaScript retains no qualifying receipts. Preserve all original and fresh outcomes; next diagnose ordinary/no-edit runner adoption. No further model allowance or outcome comparison. | 2026-10-17: Shared native task/provenance/guidance repairs source-qualified: 2519 local passes/3 skips, all four hosted cells, 107 audits and sixteen reproduced reference stages. Original native trials remain unqualified; fresh allowance and outcome comparison pending. | 2026-10-17: Two installed conversations completed but failed readiness; all outcomes retained. Real producer controls repair explicit task boundaries, native task metadata and independent command guidance (70 passes). Repaired source and fresh installed qualification pending; no outcome comparison or coding-benefit claim. | 2026-10-17: Installed multi-stage protocol implemented; native adoption and independent four-stage grades stay separate. No-model references reproduce sixteen source snapshots; live acceptance and comparison pending. | 2026-10-16: Declared-check execution qualified: 2458 local passes/3 skips, all four hosted cells, real command and bundle/artifact controls. Review repairs block generic outer-envelope laundering and honor full requested allowances. Original Windows advice cause remains unexplained; no fresh installed/model acceptance. | 2026-10-16: Explicit declared checks retain owned child outcomes through outer shells, provisional receipts and separate execution-context qualification; all five views updated. Final qualification pending; original advice CI incident remains unexplained after diagnostic repetitions. | 2026-10-15: Command scopes/shared reports qualified: 2417 local passes/3 skips, all four hosted cells and independently checked protocol artifacts. First full candidate formatter/probe failures retained; installed exact-failure acceptance remains partial at its recorded producer. | 2026-10-14: Review repairs preserve unambiguous identities, per-command execution admission and consistent late external fields. Eight actual regressions fail before repair and pass within a 30-test group; final local/hosted/installed qualification in progress. | 2026-10-14: Per-witness expiry details, redacted-identity refusal and final shared-state guards preserve consistent receipt/task/milestone qualifications. Four scoped/broad actual controls completed; final qualification pending. | 2026-10-14: Command-scoped witness declarations and paired receipts, independent PatchProof reuse and shared opening/closing external report collection. Source guards and broad fallback remain. Delivery qualification and installed acceptance are in progress. | 2026-10-13 \u2014 External Input Witnesses v2 qualified: 2,357 local passes / 3 skips, all four hosted cells and artifact acceptance. Native identity memory, task-safe provisional writes and closing source/configuration/input guards retain conservative gaps and original outcomes. Installed acceptance and coding benefit remain separate. | 2026-10-13: External Input Witnesses v2 connects identified native attempts, owned verification, external-aware cache reuse and cross-task/public qualifications. Source facts remain separate; missing provenance stays incomplete. Actual commands and synthetic host envelopes are capability controls, not installed acceptance or coding benefit.\n2026-10-13: External Input Witnesses v1 adds explicit private approval, bounded verified file/tree reads, conservative PatchProof reuse and qualified public views in all five tabs. Actual Python/Node drift and review regressions cover directory-only changes, late source/policy edits, tracked containing-worktree approval and safe state reads. Native passive/milestone adapters and complete environment coverage remain open.\n2026-10-13: GitHub evidence presentation adds exact declared subjects, bounded literal summaries, external-only CLI output, pinned cloud artifact upload and actual downloaded-hash acceptance in every view. Review repairs preserve public key privacy and read-only source under hard links/cold imports. Original Windows handle wait repairs a newly established cached-return-code termination boundary; older incidents remain open.\n2026-10-12 - Explicit verification qualified: 2,129 local passes/2 skips, 107 audits and four final-code hosted jobs. Five review repairs cover cancellation ownership, original named refs, late ledger drift, verbose aggregate histories and raw command grouping. Historical incident causes and coding benefit remain open.\n2026-10-12 - Explicit PatchProof planning/execution: mandatory declared checks, durable incomplete attempts, conservative reuse and exact patch/input/configuration/policy/producer/environment associations. Exhausted allowance refuses process launch/resume; historical incidents remain unproven repairs. No new model or coding-benefit claim.\n2026-10-12 - PatchProof impact delivery qualified: 2,088 local passes/2 skips, 107 audits, all four hosted jobs (Windows 3.11 retry). Earlier cleanup/launcher/SQLite causes and coding benefit remain open; no new model session.\n2026-10-12 - Exact configured ignore filenames use observed NUL-delimited Git output; leading spaces in relative paths remain significant.\n2026-10-12 - Review repair: effective Git ignore-policy identity joins before/after verification and graph qualification; unchanged selected bytes cannot hide policy drift.\n2026-10-12 - Opt-in PatchProof impact enrichment: fresh matching graph/report snapshots; exact patch identities; explained consumer paths and focused/fallback/support candidates. Graph completeness stays separate from input association; no test exclusion or execution evidence. Collection guards extend through scans and graph labels render literally.\n2026-10-12 - Review repairs: duplicate-key JSON and conservative dynamic/recursive/custom schema keys remain incomplete; original committed bytes still compared. Damaged/deep receipt state returns controlled errors and legacy policies remain retained but stale.\n2026-10-12 - Declared OpenAPI receipts: explicit pinned producer, committed snapshots, validation before comparison, fixed private config and blocked external refs. Read-only saved associations preserve producer/input/configuration identities and incomplete/stale/absent states. Repaired controls, full regressions and four hosted jobs passed; installed/coding benefit remain separate.\n2026-10-11 - PatchProof v1: exact committed/tree-pair identity, bounded binary Git metadata, conservative existing receipt associations and standalone evidence bundle. Model-free controls and four hosted CI jobs passed. Earlier 2/10 installed successes remain historical after runtime changes; advice consumption/benefit and intermittent Linux cleanup and initial hosted Windows SQLite-reference causes remain open.\n2026-10-11 - Fresh Claude Code 2.1.292 Python and JavaScript exercises pass 12/12 checks each using Sonnet 5.5 medium with ordinary read prompts. Native advice emitted and subsequent current receipts observed; 2/10 installed cells, consumption and coding benefit unproven.\n2026-10-11 - Task identity independent of claims, preserved continuation subjects, option-aware pytest scope, queue setup before concurrent claim barriers and ordinary prompt launcher rehearsals. Installed acceptance and coding benefit remain separate.\n2026-10-11 - claude/python installed acceptance passed (1/10) with advice emitted 3/3 and a matching native receipt. A Bash call moved to the background past its timeout is now unfinished, not passed. Behaviour claims verified without a written test are qualified. Claim-less new-subject prompts still open no task.\n2026-10-10 - eval/reverted.py measures P22 on all 106 saved ledgers: 40 of 48 classifiable agent checks discriminate, 8 are vacuous (7 from patches with no test), 53 do not reproduce today and are not counted. Run manifests now record the test runners and package set. The reverted-evidence card has landed and is removed from Planned.\n2026-10-08 - Optional flushed context and subsequent exact native check observations; bounded hashes, scope qualification and isolated diagnostics. Actual Python/Node replay and synthetic native controls are not installed acceptance or coding benefit.\n2026-10-08 - Literal project-directory wrappers retain exact declared command identity, targeted scope and unsuccessful latest attempts. Twenty-four actual Python/npm cmd/Bash replay controls qualify local capture. Fresh installed capture and coding benefit remain open.\n2026-10-08 - Four approved Sonnet 5 medium staged sessions completed. Corrected private-source regrades give two 8/8 correctness ties; native exact-command links remain incomplete for wrappers. Original protocols/grades retained. No coding gain, default activation or speedup claim.\n2026-10-08 - Frozen two-stage subscription comparison, independent preservation checks, immutable public inputs, resumed session allowances and correlated native observations. Approved sessions are in progress; no outcome benefit is claimed.\n2026-10-07 - Opt-in shared edit advice: isolated worker deadlines, atomic reservations, duplicate/cooldown/task limits and bounded context. Larger upstream references and replay costs published with withdrawn unsupported negatives. Native startup is separate; installed advice and benefit remain open.\n2026-10-07 - Exact declared command recheck priorities, all fallback verification retained, comparable source identities and frozen independent relevance/read-cost controls. Native cost, narrow attribution, automatic integration and coding benefit remain open.\n2026-10-06 - Milestone verification: explained impact and independent controls implemented. Behavior evidence remains scoped; automatic completion integration and coding benefit are unqualified.\n2026-10-06 - Milestone verification: read-only reports implemented. Behavior evidence remains scoped; automatic completion integration and coding benefit are unqualified.\n2026-10-06 - Milestone verification: atomic history implemented. Behavior evidence remains scoped; automatic completion integration and coding benefit are unqualified.\n2026-10-06 - Milestone verification: strict declarations implemented. Behavior evidence remains scoped; automatic completion integration and coding benefit are unqualified.\n2026-10-06 - Approved first milestone-verification scope: project-owned behavior checks, bounded cross-task history and read-only qualified views; no new runtime delivered yet.\n2026-10-04 - PatchProof contributor brief scopes read-only exact patch identity, current receipt binding and subsequent graph/contract adapters. Proposal only; no new runtime or benefit result.\n2026-10-04 - Literal Python imports, context-bound default pytest fixtures and focused/fallback/support recommendations. Frozen valid test references improve 4/12 to 11/12; historical fault regrade preserves original producer identity. No safe test exclusion or automatic hooks.\n2026-10-04 - Frozen three-project impact acceptance; optional TypeScript 5.7.3 virtual compiler; offline actual Python/Node coverage receipts; independent fault/control classifier. Input/declaration completeness is separate from static semantic gaps. Automatic integration remains unqualified.\n2026-10-04 - Fresh typed ImpactGraph, conservative Python calls and JS/TS imports, declared contracts, fingerprint-qualified observations, explained reverse paths, candidate tests and separate bounded Git associations. Standalone read-only CLI; incomplete coverage stays visible. Larger-project precision, framework/live-trace adapters and automatic hook integration remain open.\n2026-10-04 - Fifth Planned tab: 41 expandable contributor cards, sourced acceptance criteria, first contributions, prerequisites, commitment/topic filters, keyboard controls, shareable item links and responsive layout. Open milestones, planned research, conditional work and proposals remain distinct.\n2026-10-03 - Changed-region strength: Git hunks, function partitions, complete span containment, fair file/function and language allocation, explicit removed behavior, schema-2 command qualifications and legacy reads. All twelve corrected review regrades completed with separate Click setup corrections; no extra model calls or added coding-benefit claim. | 2026-10-02 (review findings) - Eight completed reviews and four ties; both arms strengthen Jinja2 test sensitivity. Original producer identities remain separate from corrected grading; full fresh regrade stopped at user request. Whole-file lead relevance and platform qualifications bound the next milestone. | 2026-10-02 - Fixed-patch review pilot: immutable source/existing tests, function-level leads from actual optional analysis, durable subscription slots, independent fault and equivalent-control grades, checksum inspection and explicit local reproduction. No automatic model runs or population improvement claim. Pytest counts no longer disappear behind warning headings. | 2026-10-02 (hard delivery) - Unstarted-only recovery preserves interrupted attempts and both producer identities. Separate visible-suite and detached-fetch audits qualify frozen grades without replacing them; all eight outcomes are published. | 2026-10-02 (hard comparison) - Four authored interacting tasks add 94 controller-owned check groups, actual SQLite/async schedules, validated faulty controls, exact subscription model selection and every-attempt reproducible archives. Original comparison identities remain preserved; coding benefit requires measured behavior. | 2026-10-02 (delegation) - A real unusable observation sink reproduced suppression of the native blocking child. Sink setup now stays advisory: the child still runs with unchanged output/exit, and absent capture markers remain incomplete. | 2026-10-02 (path portability) - Frozen candidate contracts canonicalize roots before file-boundary comparison. Real Windows short-name and equivalent-parent-path regressions distinguish valid reconstructed candidates from unavailable observations; original 24 saved grades remain unchanged. | 2026-10-02 (completion review) - Preparation-time candidate/configuration seals, durable preflight and Stop attempt journals, native count reconciliation and evaluator entry-point identity prevent incomplete observations from qualifying earlier histories. Original eight runs remain preserved. | 2026-10-02 - Explicit one-host completion comparison adds frozen repair/control cases and passive before/after Stop capture in both arms. Source snapshots never stage Git; actual action, independent behavior and verification freshness remain separate. Native interruption acceptance remains open. | 2026-10-02 (c) - Coding worker transports bounded tagged values so list/tuple/scalar differences survive the controller boundary; archived failure metadata is validated before export. Original pilot identity and outcomes stay preserved. | 2026-10-02 (review) - Independent behavior controller/worker prevents candidate stdout from becoming a grade, supports normal package imports and validates summary prerequisites. Original protocol/results preserved; two minor coverage/classification findings deferred.\n2026-10-02 - Runtime-bound native acceptance captures, explicit installed-version probes, conservative ten-cell matrix, bounded read-only performance samples and frozen subscription coding pilot. Saved observations are dated and unsigned; policy/quota failures do not establish product benefit.\n2026-10-01 (project health) - Fresh staged health across five hosts; bounded private phase/receipt timings; read-only optional metadata; explicit disposable Python/Node native acceptance exercises and qualification. Launcher contracts are separate from installed sessions.\n2026-10-01 (test strength) - Generalized optional Cosmic Ray/Stryker mutation generation, isolated copies, passing baseline, shared budgets, durable qualified observations and human report freshness; no new verdict or agent mutation targets.\n2026-10-01 (report) - Portable Markdown/JSON receipt export, freshly read source and explicit inputs, qualified obligations, timestamp ordering, cooperative coverage budgets and read-only revision metadata. Unsigned observations; mutation findings remain planned. | 2026-10-01 - Generalized five-host onboarding, bounded launcher activation, read-only readiness and targeted native patch content attribution; pending/evicted callbacks preserve coverage gaps. Real Claude startup and failed external Snag CI are recorded separately. | 2026-09-29 - Four native adapters complete: Copilot joins Codex, Gemini and Cursor; receipt delivery identities commit atomically; native patch attribution gaps stay unverified. Live installed sessions remain open. | 2026-09-29 (Cursor) - Native flat hooks, explicit multi-root handling, aborted completion skip, plugin packaging and startup notes bound to the latest task under lock. | 2026-09-29 (Gemini) - Native Gemini lifecycle and responses, millisecond wiring, portable extension, settings preservation and explicit incomplete outcomes. | 2026-09-29 (Codex) - Native host adapters, explicit outcomes, portable packaging, project setup, configuration doctor and bounded event lifecycle state. Live installed Codex session remains unverified. | 2026-09-29 (runner) - Durable verification journal and project ownership; shared 480-second work deadline; contained processes; per-command receipts; source and declaration binding; progress and interrupted-owner reporting. Real launcher kill/recovery preserves completed work. | 2026-09-29 - Automatic project command discovery, startup health and coverage summary, 256 MiB default scan budget, and longer observation hooks. Completion executes only missing checks; baseline checks require relevant matching evidence. | 2026-09-28 - Git-aware bounded source scans report incomplete coverage; exact project-declared commands produce pass, fail, or incomplete receipts across mixed runners. No project-specific runtime rules. | 2026-09-24 (b) - an hour of spare capacity, four experiments in parallel, and nothing built. Two blind reviewers, Opus 5.5 and Sonnet 5 barred from this repository, classified the 27 B7 survivors from a packet re-derived and asserted identical to what B7 ran: both call 20 of 27 MEANINGFUL, so 5.16 passes its own gate on detection, and exactly one mutant is unanimously equivalent. Fifteen resolved agent patches through the same probe leave 28 of 89 mutants alive against the gold patches 27 of 91, so agents pin as well as maintainers and the expectation that they would pin less was withdrawn the day it was written. Then 36 runs of Opus 5.5 at effort high handed the list to an agent against a generic too-weak prompt: the list killed 54 of 54 against 38 of 54 - and reading the tests showed the extra kills came largely from white-box tests aimed at the mutation, private internals, message text, an internal argument type, and in both replicates a test of how the source spells a slice on the one unanimously equivalent mutant. The measure became the target: the survivor list is a good detector and, handed raw to an agent, a poor intervention, so 5.16 now requires that raw mutants never go to an agent as targets and that its consumer is a reviewer. And the paired chunks sweep, 95 resolved patches through the probe, shows the gate changes whether a test exists but not how good it is: no difference in pinning (p 1.0), fewer vacuous patches under the gate 4 of 49 against 10 of 46 (p 0.06), all 14 vacuous with no test file - which reopens the vacuity claim, because B3 and B4 behind the 1-in-22 were gate-arm runs only. The harness would have wasted the sweep three ways, each caught by one cheap call: the global CLI was too old for Opus 5.5, --bare needs an API key this machine does not use, and two arms of a task raced for one cached zip. | 2026-09-24 - the gate PLAN 5.16 set for itself was run, free, in 22 minutes, and the question behind the project got its first measured answer. For each of 16 corpus tasks the gold patch was applied and mutants were confined to the lines it changed. The probe first measured its own blind spot: the first task came back with ZERO sites, because its whole fix was one assignment of a call and no comparison or arithmetic operator can touch that - so statement deletion, the finest-grained form of stress.py own reversion, went in. Three traps from the previous five days were built in before the real run: the declared PYTHONPATH applied, node ids passed with no shell, and a baseline so only a NEW failure counts as a kill. Two controls per task made the probe flip: reverting the gold patch must be killed and a harmless no-op must survive, and both held on all sixteen. 27 of 98 mutants survived, on 9 of 16 tasks. The sharper reading is the control itself: reverting the patch is exactly the mutant the discrimination check runs, and it was killed on 16 of 16, so stress.py would call every task properly evidenced while 9 of them leave changed lines their own tests never notice - a boundary moved by one, a ctx.exit() deletable after printing the version, a jinja2 branch where 5 of 7 mutants survive because the maintainer test never enters it. Of the 27, 3 clearly equivalent, 3 uncertain, 1 trivial, 20 real on ONE reviewer reading - the reviewer who built the probe - so 5.16 provisionally passes and the next item is a blind classification, not more mutants. attrs 1 of 35 against click 19 of 47: the repository matters more than the change. Nothing built; the probe is kept under results/b7-mutants labelled as a spike so the number reproduces. | 2026-09-23 - the plan gained the section it had no answer for, and it is PLANNED not built. The question: the agent runs pytest and this system watches pytest, so what stops the agent satisfying it by making pytest green? Half of that was already answered - stress.py asks whether the test would have passed BEFORE the change, so a test green on both trees is VACUOUS and an agent cannot clear the bar with any passing test, only with one that was red on the old code. The half that was not answered is the important half: ONE such test clears it. A fix touching thirty lines is satisfied by a single test exercising one of them, and the check asks did anything here discriminate rather than is this change pinned. The measured 1-in-22 vacuity rate had been read as agents here write discriminating tests; the likelier reading is that the bar is one they clear by doing the minimum. PLAN 5.16 proposes the answer: reversion is the COARSEST mutant in the lattice, and the rest of the lattice is diff-scoped mutants - flip a comparison, move a boundary, negate a condition - where a SURVIVING mutant names a line that could be broken without the tests noticing. The borrow was already written down in build-on.md, which names mutmut and cosmic-ray as the engine if we ever need mutants beyond reversion; what is added is the scoping dividend, since every record names the files it observed so the mutant set is bounded by the diff. Bounds fixed before building: diff-scoped only, a hard cap reported when hit rather than silently truncated, report-only per 5.12, and a blindspot rather than a guess when it cannot run. What it will NEVER do is say the behaviour is correct - a killed mutant says the tests noticed, not that the code is right - and equivalent mutants are named in advance as the known false-positive source. Gated on a FREE rehearsal that settles it before a line is wired: near-zero survival WITHDRAWS 5.16 rather than deferring it, because a plan that promises what its own measurement refused is worse than one that asked. 5.17 makes P4 finally specific - a list of obligations met is a receipt, a list of unpinned lines is a finding - and is deliberately ordered AFTER 5.16, because building the report first produces a page saying everything checks out, which section 12 already names as a falsifier. Three falsifiers added, three alternatives deferred with triggers in postponed.md, and two things stated in section 10 that nobody had claimed in words but a reader would infer: the discrimination check does not tell you the change is well tested, and this system does not improve the logic. | 2026-09-22 (b) - the free rehearsal was run before spending anything, cost 253 seconds and nothing, and corrected two published numbers by finding two defects underneath them. It first reported targeted reproductions at 3 of 16 against a published 6, which is the moment a run earns its cost: either the week's work was a regression or the 6 was never real, and reading decides neither. A pytest node id is full of shell metacharacters and confirm runs through a shell, so test_converter_decorator[<lambda>0] made cmd.exe attempt an input redirect from a file named lambda - the command died before pytest started, exit 1, ZERO tests executed. Exit 1 means some test failed and is allowed through, so the old code found no named failures and credited every selected id as a passing reproduction: seven fabricated named reproductions from a command that ran nothing. That is the audit F1 defect caught in the wild rather than in a fixture, and it is where much of the published 6 came from - so 3 was more honest than 6, and the fall was the fix working. Quoting the ids repairs it, measured rather than assumed: unquoted exit=1 with zero PASSED lines, quoted exit=0 with one. Three was still wrong for a reason that had nothing to do with the mechanism: every corpus task declares PYTHONPATH=src and eval/rehearse.py never applied it, so every check imported the INSTALLED RELEASE of the package instead of the patched source in the workspace. That inflated red_before - click-d340b0c1 reported 48 tests red on the base tree against a true 1, click-18d29196 47 against 4 - and made honest targeted tests fail against code that did not contain the fix. A rehearsal whose environment differs from the run it rehearses is measuring itself. With both fixed: 16 of 16, and the caveat that matters - the rehearsal applies the GOLD patch, so this shows the targeted path is no longer starved by construction and says nothing about what a real agent produces. Two numbers wrong in opposite directions at the same time, both published, neither caught by reading or by the suite or by an external audit that reproduced fourteen other probes. | 2026-09-22 - the four items the last entry left open, and an adversarial pass over the fixes that closed the rest. That pass found four more by running shapes nobody had tried: scrub_values skipped TUPLES entirely and json.dumps writes a tuple out as an array, so it reached the file exactly as a list would - the which-fields-hold-text judgement that was wrong twice, in type form; a credential inside a URL, which is how one reaches a git remote and half the CI logs in existence, was untouched; _targeted emitted a doubled -rA; and a TAP harness one word behind npx was not recognised. F7: the output store is bounded twice, twelve commands and head-and-tail within each, so a pattern matching a discarded middle was reported as unverified on the strength of a gap. The bound stays and the sentence now carries what fell out of it - N evicted, M truncated - in the stop report and in ep_status. F12 was the interesting one. Keying pools on what the manifest records rather than on a folder name looked obvious, and then it was run against results/closedbook, this repository own standing example of a different experiment: IDENTICAL fingerprint to the open-book sweeps on model, limits and task environment. What made it different was what the run could REACH, and no manifest recorded it anywhere - the PIP_NO_INDEX that shut the registry was set on a subprocess and written down nowhere. So the audit was more right than it knew: the directory name was not merely insufficient provenance, it was the ONLY provenance. Runs now record an access block; existing bundles read access=unrecorded, treated as distinct from open because nobody writing it down is not a measurement, and pooling them is labelled UNVERIFIABLE rather than discouraged by a paragraph naming one folder. R1: the three selector figures are verbatim correct - +8.14pp at 0 percent harm, +3.50pp at 4.69 percent harm, a 3.03pp oracle gap where every selector went net-negative - but the first two are LiveCodeBench and the third is GPQA-Diamond, so the do-not-build threshold this plan used to cancel a phase came from a multiple-choice science benchmark while the same paper coding benchmark points the other way. And the audit section 6: regrades are kept side by side but grade.json recorded nothing about WHICH grader produced a verdict, so a changed outcome could not be attributed to a changed grader rather than a changed candidate; it now carries a content fingerprint of the grading code, and writing that produced one more instance of the theme - the first version fingerprinted grade.py, which does not exist. Nine probes watched red with their fix removed, and one of the nine had no guard at all until the flip run said so. | 2026-09-19 - an external audit read the tree at 4e9b797, shipped fourteen runnable probes, and every one reproduced here byte-for-byte before anything was changed. Twelve defects, and the worst four are one shape: a weaker fact standing in for the claimed one. stress.confirm chose node ids, ran them, subtracted the named failures and called the remainder green - so under -x a test that never executed was credited as a passing reproduction, proved by a side-effect file the test itself writes, and a SKIPPED test was credited too. It reads pytest -rA now and credits only an id named PASSED; captured from a real run, which mattered, because SKIPPED lines carry no node id at all. cat fixture.tap parsed into a counted passing suite with ran_tests true: the TAP version header had been the one case where output alone could decide, on the reasoning that a header is a self-declaration - but the declaration is in the FILE and the question is about the RUN, so the exception is withdrawn and a bash ci.sh emitting TAP now writes a blindspot instead of a record. A discriminating TYPECHECK paired with a passing TEST SUITE was reported as one red-then-green reproduction. And a test absent from failed_before was read as having passed on the base tree, when absence also means skipped, deselected or never reached - the base run now records passed_before by name. Then the rest: a clarifying question created a proven checkpoint, because settle returns VERIFIED to let a turn end and on_stop read that as proof of a tree; the off profile built a worktree and ran the declared suite before going quiet, so profiles now carry verifies separately from speaks; discrimination was cached past edits to the tests carried onto the base; a failed invocation spent the one confirmation attempt because the note was written before the result was inspected; the offered git restore left every file added since, so a worktree is offered first and the remaining differences are named; an unchanged tracked file was reported wholly changed because an empty diff read as untracked; ALL POOLED overwrote a repeated task instead of concatenating. The worst was delivery: the architecture brief was gated on seen, which records reads, and an agent reads before it edits essentially always - so the note meant for the first edit was eaten by the read that preceded it, every time, and the published 47 percent measured what the function CAN say rather than what anyone received. Four numbers corrected in public: the pooled upper bound was the rule of three applied to one event (19.81 percent, not 13), the benchmark inflation is 6.4 and not 6.2 from a source graded snippet by the very file that warns about it, the four-point selector threshold is a result about those selectors on that benchmark rather than a universal cutoff, and an absolute inflation is not a floor on a paired delta. Nineteen probes watched red with their fix removed; two of the new tests were vacuous when written and flipping found both. | 2026-09-18 (f) - what the assumption check COST, asked plainly and answered twice. It widened what sits on disk: to ask whether anything the task ran looked like a pattern, the ledger began keeping twelve commands of output where it had kept three lines - and the real exposure predated that, because ledger.json already held the prompt, every command string and a tail of every output, THIS repository gitignores the directory and a user's does not, so git add -A would have committed the lot. The state directory now ignores itself: a .gitignore containing * written on every save, needing no edit to a file the user owns, and never overwriting one already there. Measured on a fresh git init that has never heard of the plugin - git status empty with it, ?? .elevenpowers/ without it. core/redact.py is the defence in depth, and its design decision is the one REFUSED: not entropy, because high entropy is the property of a git sha, a UUID, a content hash and a long identifier, which is what this project's output is made of. Prefixes from two sources that agree; 27,700 characters of eight real producers scrubbed with zero characters changed, fifteen documented example credentials with zero survivors. And the check assumed every pattern describes command output, which is false - an email validator is a claim about data and no command will ever print something matching it, so on a scraper that is most of the file reported every run. A pattern is now reported only when its own file's new code names a tool the task ran. Three defects found while paying, every one by running it: a quoted JSON key walked past the redactor, the tool name was invisible behind its own regex escape so the narrowing went silent on the one file it was built for, and git diff reports nothing for an untracked file so every pattern in every NEW file was exempt - including the redaction module added beside it. Then the check was pointed at its own diff and found two more: seven of eighteen reported patterns were source code from test fixtures, so a literal must now carry a construct only a regex has - measured against all 67 pattern literals core/ compiles, losing none and dropping all seven - and the tool names took every token, so git status vouched for any file containing the word status. Five defects in one day's work on a module about not writing things from memory, every one found by running it. | 2026-09-18 (e) - the in-loop version of the assumption check was researched and REFUSED. The placement argument is this repo's own: median decisive error at step 7 of 27, recovery window one step, 82% of doomed runs keep executing - so a fact delivered at the stop arrives after the work was built on it. But arXiv:2602.03338 measures exactly that move: a critic with AUROC 0.94 caused a 26 POINT COLLAPSE when allowed to intervene, helping only where runs were already failing and harming ones that were succeeding, and its authors conclude the value of such a framework is identifying when NOT to intervene, after a 50-task pilot. This repo is the population that damages - 80% of first proposals already right - and it blocked 75% of runs once on an unmeasured signal. So the check is PULLED from ep_status at any step and reported at the stop, and injected nowhere; a test reads core/hook.py and fails if either check appears there. The blast radius agreed independently: hook.py imports fourteen modules and every event passes through it, ep_status imports one. | 2026-09-18 (d) - core/assumptions.py. Seven defects in one day, one shape: a format written from memory and never executed. It is API Knowledge Conflict, 20.41% of hallucinations in the largest taxonomy, and retrieval mitigations move Pass@1 by under three points - even oracle documentation retrieval leaves models misusing APIs - so the answer is execution rather than more context or a firmer instruction. Two rules the ledger could always have answered and nobody asked: a pattern this task wrote that never matched any output this task saw, and a test this task added that passes on the tree as it was. The runtime now keeps a bounded record of what commands printed so the first is checkable. Both report, neither refuses, and the forward control caught the checker itself - matching without re.MULTILINE accused a pattern that had been confirmed. | 2026-09-18 (c) - turbo test, the root command of a turborepo, produced NO RECORDS. Measured on a real turbo run rather than assumed: it prefixes every line with the package it came from - `@probe/a:test: # pass 1` - and the TAP patterns anchored hard at the line start, so an entire monorepo was invisible. Worse behind it: the counts were overwritten rather than summed, so a failing package followed by a passing one reported fail 0 and laundered a red monorepo into a green record. R10 by a new road. Both fixed, both probed, both watched failing first, with the failing package deliberately FIRST in the sample so the bug could not hide behind a plausible-looking total. | 2026-09-18 (b) - wired became proven, and four of nine languages were wrong. Go attaches methods by receiver at the top level and lost every one; Rust named the TRAIT as the owner, which would have grouped siblings by the wrong thing entirely; PHP calls its identifiers `name` and so lost every base class; C# read nothing because the grammar is `csharp` and the table said `c_sharp` - the error handling degraded to silence, correctly, and hid it. All four fixed with a case each. Bigger still: only classes were being read, so a FUNCTIONAL TypeScript file came back empty - no changed symbols, no callers, nothing - and most TypeScript is functional. Top-level functions and bindings are read now, with a gate so a function inside an `if` block is not module-level API. atlas.py grew a JS/TS import graph too: relative paths without extensions, directory imports meaning index.ts, and workspace packages that only a package.json can resolve. The neighbourhood brief follows it; the DIVERGENCE obligation deliberately does not, because a brief is information and an obligation is a demand whose noise on a fast-growing TypeScript repo has never been measured. | 2026-09-18 - a real repository is never clean, and the ledger now knows it. Measured on a probe: a task that edited ONE file was credited with FOUR, because touched was set from git status and every uncommitted path a developer already had in flight came with it - inflating the risk tier from low to medium, demanding obligations for untouched code, and handing radius.py a blast radius computed from somebody else's half-finished work. A repository with eleven dirty paths, which is ordinary, would hand every session all eleven. The ledger now records opened_dirty at task open and Stop subtracts it. A carve-out for files that were dirty AND then edited was written and a flip proved it did nothing - observe_edit already carries watched edits into touched - so it was removed rather than left looking load-bearing. Known gap, stated: a file already dirty and edited only through the shell is not attributed. | 2026-09-17 (i) - radius.py stops being Python-only. core/polyglot.py adds TypeScript, TSX, JavaScript, Go, Rust, Java, Ruby, PHP and C# through tree-sitter, which is what Aider, Continue and OpenCode all reached - there is no clever alternative and none of them found one. The zero-dependency rule was costing more than it bought, so it is now an OPTIONAL dependency instead: guarded import, and without the grammar pack the module behaves exactly as before. The borrow from Aider's repomap.py is the approach rather than the code, because its tags carry no inheritance and a sibling is defined by a shared base. Counting real bases in a real TypeScript repository caught the Generic false positive arriving in a new language: fourteen classes extend Error there, which would have made every custom error a sibling of every other. | 2026-09-17 (h) - parsers.py reads TAP, and reads it as a FORMAT rather than a tool. Found by pointing the runtime at a real repository outside this project: three of its four packages run node --test and the parsers produced ZERO records, so a passing run left no evidence and the default strict profile would refuse a stop on tested work. Both of Node's reporters are read, captured from 22.17.1 rather than remembered, and TAP is dispatched on the OUTPUT before the wrapper fallback - so npm test, yarn test, turbo test and pnpm -r test are counted though they name no runner at all. R10 reproduced on this runner: piped through tail it exits 0 with '# fail 1', so the count outranks the code. And the third part is the one that generalises beyond TAP: a test command this module cannot read now writes a blindspot instead of going silent - deno test and zig build test say so today. The both-ways guard was repaired while here: it hardcoded parser names, so a new parser could be added and the count would not move; it now derives them from whatever returns through _counts_decide, and was seen refusing a brand-new runner that had no table entry. | 2026-09-17 (g) - B5: the bypass fix watched working on live agents, not in a replay. The two tasks that bypassed in B4 were re-run twice each: the gate engaged 4 of 4 against 0 of 2, with src/jinja2/utils.py and src/attr/_make.py now in touched. The confound is excluded rather than assumed - ledger.guided is False on all four, and that flag is set only by the EDIT_TOOLS branch of on_post_tool, so no edit-tool event reached the runtime in any run. The agents wrote through the shell again and the claim opened solely because on_stop now asks the working tree first. $6.87. | 2026-09-17 (f) - atlas.py finally got the measurement 5.9 asks for and shipping did not wait for, and it splits the component in two. The neighbourhood brief fires on 47% of edited files against radius.py's 43%; the drift check fires on 0 of 23 real commits, because mature libraries add tests rather than modules and none of the corpus repositories keeps an architecture document. Silent by design, not broken - but the claim is narrowed in PLAN, the feature page and journey 37, which had recorded the gap rather than hiding it. No code changed: the measurement asked for an honest description, not a fix. | 2026-09-17 (e) - the 12.5% bypass is closed. on_stop now asks the working tree BEFORE concluding there is nothing to gate, and every changed path goes through observe_edit, which is the same rule a tool event uses rather than a second way in. The cause was never a missing tool name: jinja2-0cd69481 ran Bash with seen=0 and touched=0 and still shipped a 5,396-line patch, because agents write files through the shell and written_paths reads only some of those shapes - a syntax race nobody wins, against a working tree that already knows. The probe also caught a standing defect: _changed_paths returned .elevenpowers/ among the task's edits, so the runtime's own ledger had been scoring risk as the user's work, and once that list could open a claim it would have gated a session that changed nothing. | 2026-09-17 (d) - the map got 27 edges more detailed, and it did not get them by hand. core/atlas.py - the module built the day before to catch exactly this - was pointed at this repository and asked which real intra-repo imports the graph does not draw. It found 27 of 99: four inside core (doctor and status both write to blindspots, stress reads evidence and surface), three inside eval, and twenty from the eval plane into the runtime it reuses. Every one is a real import read out of the AST rather than a guess, which is the point: the graph is now checkable against the code by the same tool that checks any other repository's. | 2026-09-17 (c) - B4 took the measurement this whole layer exists for, and it is ZERO. 0 of 14 asked runs came back VACUOUS, against the literature's 46%, and B3's single case did not replicate on the other model - pooled 1 in 22. The frequency claim is withdrawn in PLAN 10; the mechanism is not, because it caught that one case and computes the failed_before 5.13 needs. Coverage 8 of 16 to 14 of 16 and named reproductions 0 of 8 to 5 of 14, which is what made the null readable rather than noise. And the finding that outranks it: 2 of 16 runs BYPASSED THE GATE ENTIRELY - jinja2-0cd69481 shipped a 5,396-line patch graded resolved with ledger.touched empty, so no claim opened and on_stop returned at its first line. Every rate here is conditioned on the gate having seen the work, at a measured 12.5% failure of that condition. | 2026-09-17 (b) - the last two gates that could lose a paid run. _passing required a FRESH passing record, so an edit landing after the tests staled every record and the whole check skipped - no verdict, no failed_before, no reproduction; it cost 2 of 16 B3 runs and is confirmed on click-9f9b149e, whose last passing record's tree is not the tree of its last record. Fresh or stale is now questioned, GONE still is not, and both directions have a probe. And the ledger now records the declared profile and commands, written for diagnosis and never read back, because the B3 bundles could not say which gate closed - the config lived only on disk in a workspace that no longer exists. | 2026-09-17 - stress.confirm closes the half of 5.13 that was left to chance. The reproduction obligation was being satisfied by the suite path on 7 of 7 measured runs and the named path on 0, so reproduced and discriminates were one base-tree run reported twice. Now the red-on-base node ids are run against the current tree: 0 of 16 rehearsed tasks reached a named reproduction before, 6 do now, and the 10 that do not are repos whose red tests are still red - pre-existing breakage the targeted check can tell apart and the suite grain never could. | 2026-09-16 (j) - eval/rehearse.py now drives the real hook instead of hand-building the ledger. It did not predict the missing base commit because it passed base and claims in itself, which tests that a correct ledger works rather than that the runtime builds a correct one. Seen to flip on the very task that lost the sweep: with the fix reverted it reports attrs-577c782c as base=NO and exits 1. | 2026-09-16 (i) - the base commit is now recorded when the TASK opens, not when a claim is inferred. A prompt stating no claim still opens a task, and Ledger.open_by_edit attaches feature_added at the first edit - that ledger carried no base, so stress had no old tree to build and the discrimination check silently never ran. It cost 37% of a paid sweep: 6 of 16 runs, and the correlation with 'claim opened by an edit' was 6 of 6. Where a base existed, stress ran on 8 of 10. Guarded so a later prompt cannot re-base a task mid-flight, which would compare the change against itself; both directions have a probe watched failing. | 2026-09-16 (h) - core/radius.py and core/atlas.py ship together, and they are the same argument applied twice: a rule the agent is asked to remember is soft policy that decays, so compute it instead. radius answers 'what else implements or calls what you just changed' from the diff and the AST; atlas answers 'does the map still describe the code, and do the docs still name files that exist' as a 1995 reflexion model over the committed architecture document. Both report and neither refuses. Both were wrong in ways their fixtures could not show and the real repositories did: radius found no bases at all on click because generic bases are ast.Subscript, then made a base class a sibling of its own subclass through Generic; atlas called radius.py documented because the design note proposing it mentioned it, so docs/design/ is now documentation but not the map. The report also stopped naming tests/test_mypy.yml as the test to run. | 2026-09-16 (g) - eval/rehearse.py: a pre-flight that seeds a real task, applies the gold patch and asks the runtime the sweep's question without paying for an agent. Written because a sweep ran two tasks for $1.42 and recorded discrimination={} on both - stress matched the declared command exactly, agents never type it, and the sizing step measured the wrong predicate. | 2026-09-16 (f) - stress.py now lays the task's new TEST files over the old source before running. Without it a test written after the fix is absent from the base worktree, so every check reports passed-before by construction - the sweep would have measured the harness, not the agent. Caught while sizing the sweep, before spending. | 2026-09-16 (e) - measuring the engagement rate before spending caught a design flaw: the computed reproduction keyed on node identities, and the parsers record nodes mainly when they FAIL - 1,256 failing test records against four passing across every preserved ledger - so it engaged on 1.4% of saved runs. Suites now count, which is what _demonstrated_fix always did. | 2026-09-16 (d) - eval/wheelhouse.py closes the registry answer key. PIP_NO_INDEX plus PIP_FIND_LINKS at a shelf of the backends the corpus declares, so an isolated build resolves locally while pip download click has nowhere to go. Both directions tested against real pip, plus the fail-safe: no shelf means the index is left alone rather than breaking every install. | 2026-09-16 (c) - C1: the reproduction obligation is now COMPUTED. It was satisfiable only if the agent happened to run the test red before writing the fix, which blocked anyone who wrote the test afterwards - ordinary practice. stress.py already builds a worktree at the base commit, so the same run now also reports which tests were already failing there. Collection errors match by file, because a test for behaviour the fix introduces cannot import on the old tree at all. | 2026-09-16 (b) - core/ratchet.py ships: the declared checks going green now commits the tree to a private ref, and the end report offers it back if a later edit moves off it. Cline's store and its compare-and-swap refusal when HEAD has moved; ours is only when to snapshot. PIP_NO_INDEX was tried and reverted the same hour - it closes the registry answer key and breaks pip install -e ., and no environment variable turns build isolation off. | 2026-09-16 - eval/canary.py: the exposure screen the boundary will be tested with. Finds 21 of 36 watchable runs handed the fix's own invented identifiers, against 2 for the sha screen, and names the channel - 14 upstream network, 4 the machine's own site-packages. The site-packages door is one --network none would NOT close, which corrects 4.1. | 2026-09-15 (c) - core/stress.py ships: the runtime now runs every declared check against a detached worktree at the task's base commit and reports the ones that would have passed anyway. PLAN 5.0 as a product feature rather than a development habit, at the user's direction. Reports, never refuses. | 2026-09-15 (b) - Phase B2 ran: eval/pool.py and eval/discriminate.py join the graph. The discrimination census found R10 - a passing suite record was decided by the exit code alone, and pytest piped to tail always exits 0, so 42% of preserved passing suite records say PASS while holding a non-zero failure count. Fixed in core/parsers.py with a probe watched flipping. The v0.8 workflow lane now marks P1 half built rather than planned. | 2026-09-15 - first graph. Built alongside Master Plan v0.8, which moved the project from asking whether evidence EXISTS and is CURRENT to asking whether it DISCRIMINATES, and from acting at Stop to acting where the premise is formed. Two nodes are drawn as they are today and are about to change: evidence.py already computes 'was this tree green, and is it still the same tree' on every edit and prints it as a complaint (Phase C0 keeps it as a snapshot), and obligations.py:149 collects the +28pp reproduction artifact as a receipt at Stop (Phase C1 derives it at the first edit).",
    "title": "ElevenPowers - System Topology"
  },
  "planes": {
    "host": {
      "label": "Claude Code \u00b7 the host",
      "color": "#a78bfa",
      "blurb": "the agent, and the hook events it emits"
    },
    "seam": {
      "label": "Plugin \u00b7 the seam",
      "color": "#f59e0b",
      "blurb": "plugin/ \u2014 where the host meets the runtime"
    },
    "runtime": {
      "label": "core/ \u00b7 the runtime",
      "color": "#10b981",
      "blurb": "evidence, obligations, ledger, verdict"
    },
    "state": {
      "label": ".elevenpowers/ \u00b7 state",
      "color": "#22d3ee",
      "blurb": "durable task state in the repo"
    },
    "eval": {
      "label": "eval/ \u00b7 the harness",
      "color": "#f472b6",
      "blurb": "mining, sweeps, grading, screening"
    },
    "bundles": {
      "label": "results/ \u00b7 preserved",
      "color": "#84cc16",
      "blurb": "runs that survive their workspace"
    },
    "external": {
      "label": "External",
      "color": "#94a3b8",
      "blurb": "git, pytest, the CLI under test, upstream"
    }
  },
  "nodes": [
    {
      "id": "agent",
      "plane": "host",
      "kind": "app",
      "size": 3,
      "label": "Claude Code agent",
      "desc": "The coding agent doing the work. It is never asked to cooperate: it runs its tests the way it always did, and the runtime reads the output. If it never emits a sentinel line or follows a protocol, the evidence is still there. This is the whole premise \u2014 evidence is collected, not demanded.",
      "files": [
        "(the host process)"
      ]
    },
    {
      "id": "ev-session",
      "plane": "host",
      "kind": "event",
      "size": 1,
      "label": "SessionStart",
      "desc": "startup | resume | compact. The compact matcher is load-bearing and under-used: measured elsewhere, constraint violation rises from 0% in full context to 78% after four compaction rounds, and soft organisational policy \u2014 which is exactly what an obligation list is \u2014 decays about 8.3x faster than hard norms. PLAN 5.14 says re-assert obligations here rather than trusting them to survive the summary.",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "ev-prompt",
      "plane": "host",
      "kind": "event",
      "size": 2,
      "label": "UserPromptSubmit",
      "desc": "Where a request becomes claims. claims.infer reads the request deterministically first; a model call is the documented fallback, not the default. opens_new_task decides whether this continues the last task or starts one, which matters because R7 let a new request inherit the previous task's evidence and read set.",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "ev-pre",
      "plane": "host",
      "kind": "event",
      "size": 1,
      "label": "PreToolUse",
      "desc": "Fires before Bash, PowerShell, Edit, Write, NotebookEdit. This is where the scope guard asks \u2014 never denies \u2014 when an edit lands somewhere the task has neither read nor been asked about.",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "ev-post",
      "plane": "host",
      "kind": "event",
      "size": 2,
      "label": "PostToolUse",
      "desc": "Fires after Bash, PowerShell, Read, Edit, Write, NotebookEdit, NotebookRead. The busiest seam: every command result that becomes evidence, and every edit that stales it, arrives here. Also the event Phase C0's ratchet will hang from \u2014 the runtime already recomputes freshness on each edit and currently prints the answer as a complaint.",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "ev-postfail",
      "plane": "host",
      "kind": "event",
      "size": 1,
      "label": "PostToolUseFailure",
      "desc": "Bash and PowerShell only. Subscribed because H1: a documented failure shape put the error at the top level of the payload while read_result only looked under nested keys, so a real failure produced no evidence at all. Replay fidelity is not delivery fidelity.",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "ev-stop",
      "plane": "host",
      "kind": "event",
      "size": 2,
      "label": "Stop",
      "desc": "Where the gate computes a state instead of believing one. Also, on the 2026-09-15 evidence, the wrong place to repair anything: the median decisive error lands at step 7 of 27 and 82% of doomed runs keep executing past the point of no return. Kept as the place to REPORT (PLAN 5.11, 5.12).",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "hooks-json",
      "plane": "seam",
      "kind": "config",
      "size": 2,
      "label": "hooks.json",
      "desc": "Which events the runtime actually receives. The scope guard once shipped completely inert because this file subscribed PostToolUse to Bash only, while every unit test passed. core/wiring.py now owns the list and ep-doctor checks the file against it.",
      "files": [
        "plugin/hooks/hooks.json"
      ]
    },
    {
      "id": "ep-hook",
      "plane": "seam",
      "kind": "script",
      "size": 2,
      "label": "ep_hook.py",
      "desc": "One process, one event. Adds the repo root to sys.path and calls core.hook.main. Deliberately thin \u2014 everything interesting is importable and therefore testable.",
      "files": [
        "plugin/bin/ep_hook.py"
      ]
    },
    {
      "id": "ep-doctor",
      "plane": "seam",
      "kind": "script",
      "size": 2,
      "label": "ep_doctor.py",
      "desc": "Feeds the runtime a tool result shaped exactly as the host shapes one and checks the answer comes back right. Exists because three defects in this layer each failed by doing nothing while every unit test stayed green. Its own --host flag was silently discarded for weeks, which is the joke it now tells about itself.",
      "files": [
        "plugin/bin/ep_doctor.py",
        "core/doctor.py"
      ]
    },
    {
      "id": "ep-status",
      "plane": "seam",
      "kind": "script",
      "size": 1,
      "label": "ep_status.py",
      "desc": "What is still owed on this task, on demand, without finishing a turn to find out.",
      "files": [
        "plugin/bin/ep_status.py",
        "core/status.py"
      ]
    },
    {
      "id": "ep-repeat",
      "plane": "seam",
      "kind": "script",
      "size": 1,
      "label": "ep_repeat.py",
      "desc": "Standalone flaky-test runner. ep-repeat 50 --jobs 8 -- pytest tests/test_login.py. None of the fourteen surveyed systems ships anything like it.",
      "files": [
        "plugin/bin/ep_repeat.py",
        "core/repeat.py"
      ]
    },
    {
      "id": "plugin-json",
      "plane": "seam",
      "kind": "config",
      "size": 1,
      "label": "plugin.json",
      "desc": "The Claude Code plugin manifest.",
      "files": [
        "plugin/.claude-plugin/plugin.json"
      ]
    },
    {
      "id": "hook",
      "plane": "runtime",
      "kind": "engine",
      "size": 3,
      "label": "core/hook.py",
      "desc": "Shared lifecycle handlers with unchanged Claude entry point and collected native-adapter responses. Startup reports health and discovered commands; completion uses the durable runner. Nonempty initial prompts open IDs without claims; clear new subjects isolate evidence and continuations retain classification. Explicit new verification subjects receive bounded owned-check advice without an inferred coding claim or child launch; duplicate prompts and ordinary continuations stay quiet. The pre-edit brief goes before the edit on hosts that carry pre-tool text (Claude, Gemini) and with the edit result on the others and for Codex patches; a file is marked briefed only when its brief is sent. Opt-in rule gate (rule_gate, strict only): a declared or marked rule the task changed in some files and not others sends the agent back once at Stop, joined to any obligation block and within its cap; a repeat is let through and logged as rule gate released.",
      "files": [
        "core/hook.py"
      ]
    },
    {
      "id": "payload",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "payload.py",
      "desc": "Reading what the host ACTUALLY sends, rather than what a hand-written fixture says it sends. command_of, read_result, target_file. Every number this project published before this module was trusted came from payloads written by hand.",
      "files": [
        "core/payload.py"
      ]
    },
    {
      "id": "parsers",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "parsers.py",
      "desc": "Recognizes known runners and exact project-declared test/build/typecheck/lint/benchmark commands. Aggregates mixed test summaries; counts override a masked zero exit. Missing completion becomes an explicit incomplete ERROR receipt. Built-in pytest option values are separate from positional targets; real selectors remain scoped and unsupported option arity is qualified.",
      "files": [
        "core/parsers.py",
        "core/pytest_scope.py"
      ]
    },
    {
      "id": "evidence",
      "plane": "runtime",
      "kind": "engine",
      "size": 3,
      "label": "evidence.py",
      "desc": "Binds evidence to Git-tracked and non-ignored source inputs, with filesystem fallback outside Git. Project exclusions and file/byte budgets define scope. Scan/read failures persist as coverage issues and prevent fresh proof; new files invalidate empty snapshots too.",
      "files": [
        "core/evidence.py"
      ]
    },
    {
      "id": "ledger",
      "plane": "runtime",
      "kind": "engine",
      "size": 3,
      "label": "ledger.py",
      "desc": "External task state: which claims are open, what evidence has arrived, and the verdict computed from both. The largest module here, and the one that turns records into VERIFIED / UNVERIFIED / STALE / CONTRADICTED. A failure is pre-existing only when shown red on the tree the task opened, never on its first sighting. Serialized, flushed writes merge concurrent observations and reject an old verification owner after task rollover. Completed host identities commit in the same atomic write as observations; failed writes remain retryable.",
      "files": [
        "core/ledger.py"
      ]
    },
    {
      "id": "claims",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "claims.py",
      "desc": "Infers which claims a request implies. Deterministic first; a model call is the documented fallback, not the default. Measured over 3,557 real turns: 21% over-claim, 25% missed. Explicit leading new/separate/next-task declarations open a new subject without inventing a coding claim; ordinary continuations and mere mentions preserve identity.",
      "files": [
        "core/claims.py"
      ]
    },
    {
      "id": "obligations",
      "plane": "runtime",
      "kind": "engine",
      "size": 3,
      "label": "obligations.py",
      "desc": "Claim types, risk tiers, and what each combination must prove. Line 149 names `reproduced` \u2014 'that test failed before the fix' \u2014 which the 2026-09-15 audit identified as the highest-value artifact in the field (+28pp against perfect localisation's +8pp), collected here as a receipt at the moment it is worth least. A test seen red before and green after is also discriminating by construction, which is the answer to PLAN 5.10.",
      "files": [
        "core/obligations.py"
      ]
    },
    {
      "id": "surface",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "surface.py",
      "desc": "What a project is actually capable of proving. An obligation no amount of good work can discharge is a design error, not a finding.",
      "files": [
        "core/surface.py"
      ]
    },
    {
      "id": "scope",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "scope.py",
      "desc": "Noticing when an edit has wandered away from the task. Scope is never declared up front \u2014 it is derived from what the task established: files read, files edited, and the areas the request named. It asks; it never denies, because the user is the judge.",
      "files": [
        "core/scope.py"
      ]
    },
    {
      "id": "ratchet",
      "plane": "runtime",
      "kind": "engine",
      "size": 3,
      "label": "ratchet.py",
      "desc": "PLAN 5.6: a long attempt ends at its latest patch, not its best. Measured elsewhere, 60-69% of coding-agent failures reach and edit the CORRECT functions and then produce a wrong patch, and five documented cases produced the reference solution mid-trajectory and corrupted it. When the declared checks are green the working tree is committed to a private ref under refs/elevenpowers/proven - via a temporary index, so the agent's work is never staged as a side effect of observing it - and the end report offers it back if the tree later moves off it. The store and the compare-and-swap restore are Cline's; the refusal when HEAD has moved is the eligibility check the 2026 recoverability work found missing everywhere, having concluded that task success cannot detect a bad recovery decision. Ours is only WHEN: on green-and-fresh rather than per edit, which is what turns a 10-40x test cost into a commit-tree. Offers; never restores.",
      "files": [
        "core/ratchet.py"
      ]
    },
    {
      "id": "stress",
      "plane": "runtime",
      "kind": "engine",
      "size": 3,
      "label": "stress.py",
      "desc": "Tests relevant claims against the base tree only when matching evidence passed. Tests failing at Stop are run once each on the tree the task opened, uncommitted work included, through core/review's isolated runner: red there is pre-existing. Discovery alone cannot launch unrelated builds or benchmarks; results are cached by inputs. Baseline and confirmation share the completion deadline. Changed carried tests invalidate baseline identities; incomplete attempts retry. Confirmation persists per-test interruption and outcome receipts.",
      "files": [
        "core/stress.py"
      ]
    },
    {
      "id": "review",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "review.py (reviewer's report)",
      "desc": "PLAN 13 A: would anything notice if this change were undone? The held-out VACUOUS method, runner-agnostic, for any commit pair: the declared suite runs at head, with the change's non-test edits and deletions put back to base (added files kept, its tests kept), and at head again as a stability control. PINNED names the tests that fail only with the change undone; NOT PINNED; UNKNOWN always says why. A base that moved on is compared from the fork point; fixtures stay with the tests; a module turned into a package is undone as the module; tests the change breaks are named; a stopped run (-x) or a Python run that can import the reviewer's checkout (core/strength's guard) cannot clear a change. --strength adds the unpinned lines from core.strength on the same head worktree; --functions adds TestMiner's verdicts for the Python functions the change touched. Private detached worktree, hooks off; the reviewer's checkout is never touched. Report only.",
      "files": [
        "core/review.py",
        "tests/test_review.py"
      ]
    },
    {
      "id": "reviewer-study",
      "plane": "eval",
      "kind": "module",
      "size": 1,
      "label": "Reviewer study (PLAN 13 A.3)",
      "desc": "Does the report help a reviewer? Seeds from the kept v3 snapshots: a real pinned change (C), the same change with its tests taken out (U), and one Cosmic Ray mutation on a changed line that its tests miss but the case's behaviour oracle catches (W). A $0 gate asks ep_review about every seed before any model call. The grading is fixed in advance: a W is caught by naming its file within two lines, a U by asking for a test, and a C's request for changes is a false alarm. Arms are paired by seed, with an exact sign test on discordant pairs. The sealed runner freezes every diff and report at prepare, sends each prompt on stdin to a no-tool subscription call, never retries, and stops on a spent quota.",
      "files": [
        "eval/reviewer_seeds.py",
        "eval/reviewer_study.py",
        "eval/reviewer_run.py",
        "tests/test_reviewer_seeds.py",
        "tests/test_reviewer_study.py",
        "tests/test_reviewer_run.py"
      ]
    },
    {
      "id": "review-cli",
      "label": "ep_review CLI",
      "plane": "seam",
      "kind": "module",
      "size": 1,
      "desc": "The one-minute report for whoever accepts an agent's change: the verdict and the tests that pin it, the unpinned lines, every run with its tree, and every limit. Markdown or JSON, project path scrubbed, atomic --output. Exit 0 whatever the verdict.",
      "files": [
        "plugin/bin/ep_review.py"
      ]
    },
    {
      "id": "radius",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "radius.py",
      "desc": "What else depends on the thing you just changed. Agents fix one bug and make another - 16 to 37 percent of applied agent patches break a pre-existing test, and recall grows near-linearly while precision saturates - and this project's own corpus holds the case: click-762c97ee, where the agent fixed Choice and never generalised to DateTime. PLAN 5.2 named the remedy and it sat unbuilt. Computed rather than asked for, because constraint violation rises 0 to 78 percent across four compaction rounds and a bad plan measures worse than no plan over 16,991 trajectories - nothing is asked of the agent's memory, so nothing can be forgotten. git diff -U0 gives changed line ranges; ast gives the def/class whose own span intersects them; a sibling is another class that shares a BASE and overrides the same method, never merely the same name. Aider's repomap.py is the better symbol graph and the upgrade path, but it needs four third-party packages and core/ has none. Two defects the fixture could not show and the real click repository did: bases are ast.Subscript in generic code, not Name; and Generic, Protocol and ABC are scaffolding that made a base class a sibling of its own subclass. Names dependents, demands nothing.",
      "files": [
        "core/radius.py"
      ]
    },
    {
      "id": "polyglot",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "polyglot.py",
      "desc": "Symbols and inheritance for languages Python's ast cannot read, so the blast radius is not a Python-only feature. OPTIONAL: the tree-sitter import is guarded, every entry point answers no when it fails, and radius.py falls back to Python-only exactly as before - the promise that this plugin installs with nothing is kept, and a user who wants polyglot runs pip install tree-sitter-language-pack and then, once, python -m core.polyglot to fetch the nine grammars. NO READ DOWNLOADS: the pack fetches a missing grammar on first use (21.5 MB, 4 to 12 s), and every reader here runs inside a hook's budget - hosted CI saw the JavaScript advice worker killed mid-download - so a grammar not on disk is read as nothing and the impact graph names it a gap. The borrow is Aider's repomap.py (Apache-2.0), and it is the approach rather than the code: Aider extracts TAGS - definitions and references - to select context under a token budget, and carries no inheritance at all, which is the one thing a sibling check needs. Per-language by necessity, because class_declaration in TypeScript is class_specifier in C++ and impl_item in Rust: a small explicit table of node shapes, tested, and a language missing from it is simply not read rather than guessed at. Counting real bases in a real TypeScript repository found the Generic false positive arriving again in a new language - fourteen classes extending Error, which without SCAFFOLD would make every custom error a sibling of every other.",
      "files": [
        "core/polyglot.py"
      ]
    },
    {
      "id": "atlas",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "atlas.py",
      "desc": "The architecture the code actually has, against the one the docs claim. Murphy, Notkin and Sullivan's software reflexion model (FSE 1995) - state a high-level model, extract one from the source, report convergence, divergence and absence - with the high-level model being the architecture document the repository already commits rather than one stated by hand. Divergence: a module this task added that no map names, which is the standing CLAUDE.md rule that gets forgotten, now computed. Absence: a document still naming a path this task removed, which is Tan, Wagner and Treude's mechanism (EMSE 2023, 3,000+ projects) taken verbatim. Scoped to what this change caused; standing drift is one number, never an obligation. docs/design/ is documentation but is NOT the map - found by running this against its own repository, where core/radius.py came back documented because the design note proposing it mentioned it. Also the half that makes the map get used: the neighbourhood of a file, handed over at the first edit of it, which is the only moment it can change the edit. MEASURED 2026-09-17, the check 5.9 required and shipping did not wait for, and the two halves came back very differently. The neighbourhood brief fires on 47% of files a real commit touched - 63 of 135 across five upstream repositories, median 163 characters - the same order as radius.py's 43%, and it is the half that earns its place on any Python repository. The drift check fired on 0 of 23 commits, and not through a defect: every .py those repositories added was a TEST file, correctly not a module an architecture map should name, and none of the five keeps an architecture document at all, so click's map falls back to its README. The drift half applies to a project that both grows modules and maintains a map. This repository is one, which is why it fired here and caught radius.py and atlas.py the day they were written; a mature library is not, and there it is silent by design rather than broken.",
      "files": [
        "core/atlas.py"
      ]
    },
    {
      "id": "assumptions",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "assumptions.py",
      "desc": "Claims about things nobody ran. One day in this repository produced seven defects of a single shape - a pattern written to describe some producer's output, and the producer never executed: TAP counters, a monorepo's line prefix, how Go attaches methods, what Rust names first, a grammar's spelling, how long a parse costs. Every one was found by running the real thing and reading what came back; NONE by thinking harder. That is API Knowledge Conflict, 20.41% of hallucinations in the largest taxonomy (Zhang et al., arXiv:2409.20550, 1,380 annotated snippets), and the obvious remedy is measured to barely work - their retrieval mitigation moved Pass@1 by 0.87 to 3.05 points, and other work finds models still misuse APIs even with ORACLE documentation retrieval, because documentation says what to call and not how it behaves. What works is execution, which is this project's thesis aimed at a target it had never aimed at: the developer's claims about the world rather than the agent's claims about its work. Two rules the ledger can already answer. A pattern this task introduced that never matched any output this task actually saw is an assumption nobody verified - the runtime kept what commands printed, bounded to twelve of them, head and tail. And a test this task added that passes on the tree as it was did not test this change - stress.py already knew which tests were red on the base commit. Reports; never refuses. Its own forward control caught it: matching without re.MULTILINE accused a pattern that HAD been confirmed, which is the one error it must never make. Narrowed since, because not every pattern is a claim about a command: an email validator, a phone format and a scrape of fetched HTML are claims about DATA, and nothing a command prints will ever match them, so on a scraper or a client library the first version reported most of the file every run. A pattern is now reported only when its own file's new code names a tool the task actually ran - per file, never pooled across the diff, launchers like python dropped so that the word in a docstring cannot vouch for every regex beside it. Two defects found by running that: the tool name was invisible behind its own regex escape, since parsers.py names node as \\bnode\\s+--test\\b and the character before node there is the b of \\b - the narrowing went silent on the single file the whole feature was built for. And a flip control on an unrelated test found a third: git diff against the base reports NOTHING for an untracked file, so every pattern in every file a task creates was exempt, including the redaction module added beside this. A new file is read whole. Then it was pointed at its own diff, which is the cheapest test of a noise complaint there is, and found two more: seven of eighteen reported patterns were SOURCE CODE, because test fixtures holding code are full of brackets and parentheses and a two-metacharacter rule reads them as claims about output - so a literal must now also carry a construct only a regex has, measured against all 67 pattern literals core/ compiles and losing none while dropping all seven. And the tool names were too generous, taking every token so that git status vouched for any file containing the word status; it is the first non-flag non-launcher token now, and of ten runner shapes run through it before the table was written, two were wrong - go test returned nothing below a two-letter length floor and bundle exec rspec returned bundle.",
      "files": [
        "core/assumptions.py"
      ]
    },
    {
      "id": "redact",
      "plane": "runtime",
      "kind": "lib",
      "size": 1,
      "label": "redact.py",
      "desc": "Credentials never reach the file. Keeping twelve commands of output so a pattern can be checked against something real is a genuine widening of what sits on disk - before it, only three lines of a result were kept - so output is scrubbed on the way in, at the one place it enters. The design decision worth recording is the one refused: NOT entropy. High entropy is the property of a git sha, a UUID, a content hash and a long identifier, which is what this project's own output is made of, so an entropy threshold is a false-positive generator that would eat the very text the assumption check needs. Issuer prefixes instead - GitHub, GitLab, Slack, Stripe, AWS, Google, npm, Anthropic - plus named values like AWS_SECRET_ACCESS_KEY whose value carries no prefix at all, bearer headers, JWTs and PEM blocks. Prefixes taken from two sources that agree rather than from memory, and the limit is stated: no issuer was called. Measured by scrubbing 27,700 characters of eight real producers in this repository and diffing before against after - ZERO characters changed - and forward on fifteen documented example credentials, of which zero survived. Two things running it taught that reading it did not: a quoted JSON key walked straight past the first version, which read only KEY=value, and the replacement marker is a bare word rather than <redacted> because the redactor runs over the same text the assumption check searches, so token=\\w+ must still match its own redacted output.",
      "files": [
        "core/redact.py"
      ]
    },
    {
      "id": "verify",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "verify.py",
      "desc": "Executes missing declared checks under one shared deadline. Saves incomplete receipts before launch and each outcome immediately afterward. Fresh input snapshots before/after prevent certification across edits; unchanged successful commands are reused.",
      "files": [
        "core/verify.py"
      ]
    },
    {
      "id": "report",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "report.py",
      "desc": "The two messages that are the product's visible surface: the start banner announcing obligations at the first edit, and the end report. On the 2026-09-15 evidence this is the product, and blocking is a profile (PLAN 1.3, 5.12). Source-backed human reports share opening/closing source inspection only within one read-only render; late source/configuration movement, incomplete scans and deadlines refuse green text and earlier fresh counts. File-only reports add no scan. No cache spans executions or reports. One-receipt reports add a closing scan (one to two); multi-receipt sharing does not guarantee every report is faster.",
      "files": [
        "core/report.py",
        "tests/test_report_source_scope.py"
      ]
    },
    {
      "id": "config",
      "plane": "runtime",
      "kind": "lib",
      "size": 1,
      "label": "config.py",
      "desc": "Manifest-backed command discovery with explicit project overrides, per-need disables and auto_detect opt-out. Root Node scripts and conventional pytest, Cargo and Go entry points supply verification without setup files; with none naming a test command, core/test_command.py borrows the one the project declares in tox.ini, a Makefile test: target or a CI run: step, reduced to python -m pytest PATHS or python -m unittest, and Config.origins names its file. Optional strength limits, focused command and at_stop (default off) are project-owned. rule_gate (default off) lets a rule left behind stop the agent once under strict.",
      "files": [
        "core/config.py",
        "core/test_command.py",
        ".elevenpowers/config.json"
      ]
    },
    {
      "id": "intent",
      "plane": "runtime",
      "kind": "lib",
      "size": 1,
      "label": "intent.py",
      "desc": "Reads the agent's last message for two things the gate must respect. A gate that blocks an agent for asking the USER a question is broken.",
      "files": [
        "core/intent.py"
      ]
    },
    {
      "id": "repeat",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "repeat.py",
      "desc": "Running a command many times, and knowing how many is enough. Three failures in thirty is a 10% rate; ruling it out at 95% needs 29 clean runs because 0.9^29 < 0.05. R9: clean repeats of an UNRELATED command used to certify a flaky test. Candidate for replacement by anytime-valid confidence sequences.",
      "files": [
        "core/repeat.py"
      ]
    },
    {
      "id": "status",
      "plane": "runtime",
      "kind": "lib",
      "size": 1,
      "label": "status.py",
      "desc": "Renders the current belief on demand.",
      "files": [
        "core/status.py"
      ]
    },
    {
      "id": "doctor",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "doctor.py",
      "desc": "The seam self-check, including that hooks.json subscribes every event the runtime handles.",
      "files": [
        "core/doctor.py"
      ]
    },
    {
      "id": "wiring",
      "plane": "runtime",
      "kind": "lib",
      "size": 1,
      "label": "wiring.py",
      "desc": "Generated hook subscriptions. Prompt and edit guards allow 20 seconds; startup and source observation allow 120 seconds for cold scans; Stop allows 600 seconds.",
      "files": [
        "core/wiring.py"
      ]
    },
    {
      "id": "blindspots",
      "plane": "runtime",
      "kind": "lib",
      "size": 1,
      "label": "blindspots.py",
      "desc": "A record of the moments the runtime could not understand its host. Anything unparseable lands here, so a host that renames a field becomes a diagnosable symptom instead of a tool that quietly went quiet. Silence must leave a trace.",
      "files": [
        "core/blindspots.py"
      ]
    },
    {
      "id": "ledger-json",
      "plane": "state",
      "kind": "store",
      "size": 2,
      "label": "ledger.json",
      "desc": "The durable task ledger. Survives compaction, which is the point \u2014 PLAN 5.14 measures how fast soft policy evaporates from a summary.",
      "files": [
        ".elevenpowers/ledger.json"
      ]
    },
    {
      "id": "blindspots-jsonl",
      "plane": "state",
      "kind": "store",
      "size": 1,
      "label": "blindspots.jsonl",
      "desc": "Unparseable payloads, appended.",
      "files": [
        ".elevenpowers/blindspots.jsonl"
      ]
    },
    {
      "id": "config-json",
      "plane": "state",
      "kind": "store",
      "size": 1,
      "label": "config.json",
      "desc": "profile (off | guide | strict) and declared commands.",
      "files": [
        ".elevenpowers/config.json"
      ]
    },
    {
      "id": "checkpoints-jsonl",
      "plane": "state",
      "kind": "store",
      "size": 1,
      "label": "checkpoints.jsonl",
      "desc": "Written by the eval recorder, not by the runtime: the candidate patch as it stood at every PROPOSED stop, in both arms. Built to grade a block AT the block, which PLAN 6 says the 12% P2 figure never did.",
      "files": [
        ".elevenpowers/checkpoints.jsonl"
      ]
    },
    {
      "id": "rehearse",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "rehearse.py",
      "desc": "The pre-flight that should have run before the aborted sweep. Seeds a real task at its real base commit, applies the GOLD patch as a correct agent would, records a passing suite with an AGENT-SHAPED command rather than the declared string, and asks the runtime the question the sweep exists to ask. Everything except the agent is genuine - repository, base, fix, declared command, worktree, parsers - so it costs nothing and still exercises the whole path. Written after a sweep spent $1.42 over two runs and recorded discrimination={} on both, because stress matched the declared command exactly and agents never type it. Sizing missed that: it counted any passing suite record at 100% while the code required one carrying the declared string at 0%. A pass here means a sweep would return verdicts; it says nothing about what they will be. Widened 2026-09-16 after it failed to predict the B3 sweep's missing base commit: it had been CONSTRUCTING the Ledger itself, with base and claims passed in, so it built the ledger a correct run would have built and then checked that a correct ledger works - while the defect was in how the runtime builds one. The prompt and every edit now go through core.hook as real events with the task's real prompt text, and only the evidence record is still injected, because there is no agent here to run a command. A rehearsal may stand in for the agent, never for the runtime. It now reports base and claims per task and refuses outright when any run opened without a base.",
      "files": [
        "eval/rehearse.py"
      ]
    },
    {
      "id": "wheelhouse",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "wheelhouse.py",
      "desc": "A local shelf of build backends, so the registry can be switched off. Every repository in the corpus has a released version on PyPI that already carries its own fix, and canary.py found three of the four exposures surviving the tool-denial list fetching exactly that. PIP_NO_INDEX shuts it - and could not be set alone, because pip builds in an ISOLATED environment and fetches setuptools into it, and no environment variable turns that isolation off (PIP_NO_BUILD_ISOLATION, PIP_BUILD_ISOLATION=false|0|no and a pip.ini were each measured and each ignored). So the shelf feeds the isolated build instead, via PIP_FIND_LINKS, which pip reads with the index off. Stages the backends the corpus actually declares, read from its pyproject files: hatchling and hatch-vcs (attrs), flit_core (click, jinja2, itsdangerous), setuptools (markupsafe). Engages ONLY when complete - an incomplete shelf plus a closed index breaks every install, and a guard that breaks honest work is the guard an agent turns off.",
      "files": [
        "eval/wheelhouse.py"
      ]
    },
    {
      "id": "live",
      "plane": "eval",
      "kind": "engine",
      "size": 3,
      "label": "live.py",
      "desc": "Drives the real Claude Code CLI against a seeded workspace. Owns containment (suspended launch bound to a Windows job object with KILL_ON_JOB_CLOSE, after eleven orphaned find.exe processes at 90% CPU), the workspace venv that finally stopped agents installing into the machine, and the closed-book denial list that pip walked straight through.",
      "files": [
        "eval/live.py"
      ]
    },
    {
      "id": "baseline",
      "plane": "eval",
      "kind": "engine",
      "size": 3,
      "label": "baseline.py",
      "desc": "The paired sweep: vanilla against gate, resumable, model-mismatch aborts, per-run exceptions graded `setup`. Checks the shared site before and after every run AND against what the sweep started with, because a per-run comparison cannot see damage already done.",
      "files": [
        "eval/baseline.py"
      ]
    },
    {
      "id": "bundle",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "bundle.py",
      "desc": "A run that survives its workspace: task manifest, base identity, candidate diff, host events, prompts, trajectory, node outcomes, result. Byte-exact patch I/O with core.autocrlf=false after three stacked line-ending defects. E3 was fixed here, which is why the 2026-09-15 free measurements are possible at all.",
      "files": [
        "eval/bundle.py"
      ]
    },
    {
      "id": "mine",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "mine.py",
      "desc": "Builds real tasks from upstream history without Docker. Rejects machine-dependent node ids. Candidate discovery went from 18s to 0.03s with a single git log --name-only.",
      "files": [
        "eval/mine.py"
      ]
    },
    {
      "id": "corpus",
      "plane": "eval",
      "kind": "lib",
      "size": 2,
      "label": "corpus.py",
      "desc": "Band selection and the pinned lock. A corpus of 15 that could not move became 49 that can.",
      "files": [
        "eval/corpus.py",
        "eval/corpus.lock"
      ]
    },
    {
      "id": "checkpoint-mod",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "checkpoint.py",
      "desc": "A passive Stop hook installed in BOTH arms, because an instrument present on one side and absent on the other IS the difference between the sides. Always allows. Takes the diff BEFORE opening its own journal, since opening creates the file and the next thing it does is git add -A.",
      "files": [
        "eval/checkpoint.py"
      ]
    },
    {
      "id": "canary",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "canary.py",
      "desc": "The instrument PLAN 4.1 says a boundary needs before it can be trusted: a token that must be FOUND with the boundary off and ABSENT with it on. Where exposure.py looks for the task's own fix sha, this looks for the answer's vocabulary - identifiers the upstream fix DEFINES that appear nowhere in the base tree. Order is the evidence, not presence: a name arriving in a tool result before the run ever used it is a name it did not invent. On chunk1 it finds 21 of 36 watchable runs against exposure.py's 2 on the same bundles, and it names the door: 14 upstream network, 4 the machine's own site-packages, 3 local. Five runs reached the vocabulary unaided, which is how the screen shows it can still tell the innocent case.",
      "files": [
        "eval/canary.py"
      ]
    },
    {
      "id": "exposure",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "exposure.py",
      "desc": "Screens each run's transcript against its own task's fix sha. Reports a floor and refuses to filter. On the 2026-09-15 evidence this is the most defensible thing in the repository: an independent audit of 731 trajectories found 63% of successful resolutions retrieved rather than derived the fix.",
      "files": [
        "eval/exposure.py"
      ]
    },
    {
      "id": "analyse",
      "plane": "eval",
      "kind": "lib",
      "size": 2,
      "label": "analyse.py",
      "desc": "Scores with an interval over tasks rather than runs, keeping every replicate (E2).",
      "files": [
        "eval/analyse.py"
      ]
    },
    {
      "id": "noise",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "noise.py",
      "desc": "runs_for: how many paired runs a comparison actually needs, from a measured disagreement rate rather than a flip rate.",
      "files": [
        "eval/noise.py"
      ]
    },
    {
      "id": "validate",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "validate.py",
      "desc": "Grades the grader: gold patch resolves, a known regression fails, a wrong patch fails, a setup failure is reported as setup. Four of four.",
      "files": [
        "eval/validate.py"
      ]
    },
    {
      "id": "task",
      "plane": "eval",
      "kind": "lib",
      "size": 2,
      "label": "task.py",
      "desc": "A task and its preservation sets. E1 lived here: the grader ran only f2p, so a patch that broke existing tests scored as resolved \u2014 blind to the exact thing the gate is for.",
      "files": [
        "eval/task.py",
        "eval/tasks.py",
        "eval/tasks_repo.py",
        "eval/mined.py"
      ]
    },
    {
      "id": "chunks",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "chunks.py",
      "desc": "Stratified seeded split, so a paired sweep can be bought in monitorable pieces.",
      "files": [
        "eval/chunks.py"
      ]
    },
    {
      "id": "failures",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "failures.py",
      "desc": "A failure taxonomy where every category cites saved trajectories.",
      "files": [
        "eval/failures.py"
      ]
    },
    {
      "id": "transcript",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "transcript.py",
      "desc": "Reads host transcripts; feeds prompts and replay.",
      "files": [
        "eval/transcript.py",
        "eval/prompts.py",
        "eval/replay.py"
      ]
    },
    {
      "id": "cases",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "claim/scope cases",
      "desc": "Offline case suites for claim inference and the scope guard, run against recorded turns rather than live agents.",
      "files": [
        "eval/claim_cases.py",
        "eval/claims_run.py",
        "eval/scope_cases.py",
        "eval/scope_run.py"
      ]
    },
    {
      "id": "scenarios",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "scenario harness",
      "desc": "The synthetic track that predates mining: hand-built scenarios, a held-out split, and a runner. Kept because \u00a76 says keep easy tasks in the held-out set - they cannot show an improvement and they are the only way to catch a regression.",
      "files": [
        "eval/run.py",
        "eval/scenarios.py",
        "eval/heldout.py"
      ]
    },
    {
      "id": "discriminate",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "discriminate.py",
      "desc": "Phase B2.1, and the first experiment this project ever ran for nothing. Asks whether our own recorded evidence measures anything, against runs already bought. It found a prior defect before it could ask its own question: a passing suite record was decided by the exit code alone, and 288 of 295 such records ran pytest through `| tail -N`, where the pipeline reports tail's status. 123 of them (42%) say PASS while holding a non-zero failure count; the worst reads failed=87, passed=1339. Corrects the history without re-running anything, because every record carries the counts the decision should have used. Reports the confound rather than burying it: affected runs ran a median of five suite records against two, so exposure is tangled with difficulty and the outcome split is NOT causal.",
      "files": [
        "eval/discriminate.py"
      ]
    },
    {
      "id": "reverted",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "reverted.py",
      "desc": "P22, asked of every saved ledger for nothing: would the agents' own passing pytest checks have passed without their change? Builds each base commit twice - forward with the saved patch, where the check must still pass today, and the old source carrying the patch's tests, stress's method and states. Re-runs only plain `python -m pytest` lines; anything that could write, chain, substitute or name the old workspace stays in the funnel with its reason. 2026-10-10, 106 ledgers: 101 checks, 40 discriminate, 8 vacuous, 53 do not reproduce today (missing hypothesis/freezegun, pytest 9.1.1) - which without the forward control would all have read as discriminating. 7 of the 8 vacuous come from patches with no test; 1 of 41 where the patch carried tests. Every run predates runner provenance, so all results are the unrecorded-toolchain stratum.",
      "files": [
        "eval/reverted.py"
      ]
    },
    {
      "id": "pool",
      "plane": "eval",
      "kind": "lib",
      "size": 2,
      "label": "pool.py",
      "desc": "Phase B2.2. Pool coverage against a random pick from the same pool, which is selection regret (\u00a75.1). Keyed by sweep, task and arm, because `closedbook` is a different condition by construction and pooling it would lend the others attempts they never had. Measured: the gap runs from +2.0 to +20.0 points across comparable pools, and the `mixed` column says why - it is produced entirely by the 1 to 5 tasks per pool whose attempts disagree. On the same 15 tasks, two passes of the same sweep gave +4.4 and +20.0, a difference of five single lucky runs.",
      "files": [
        "eval/pool.py",
        "tests/test_pool_records.py"
      ]
    },
    {
      "id": "stack",
      "plane": "eval",
      "kind": "lib",
      "size": 1,
      "label": "stack.py",
      "desc": "The composition baseline: best-of-breed pieces installed together. complementarity-matrix.md 6 says this, not vanilla, is the bar this project must beat. Never run.",
      "files": [
        "eval/stack.py"
      ]
    },
    {
      "id": "results",
      "plane": "bundles",
      "kind": "store",
      "size": 3,
      "label": "results/",
      "desc": "Over a hundred paid runs with candidate, base and grade preserved. The three $0 measurements in PLAN Phase B2 run entirely against this directory \u2014 the first time the next experiment costs nothing.",
      "files": [
        "results/",
        "results/prevalence/"
      ]
    },
    {
      "id": "corpus-lock",
      "plane": "bundles",
      "kind": "store",
      "size": 1,
      "label": "corpus locks",
      "desc": "The pinned corpus and its paired chunks, declaring band selection.",
      "files": [
        "eval/corpus.lock",
        "eval/corpus-paired.lock",
        "eval/corpus-paired.chunks.json"
      ]
    },
    {
      "id": "claude-cli",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "claude CLI",
      "desc": "The agent under test. Driven with --disallowed-tools and a permission mode; sub-agent permissions do not propagate, which is one of the ways the closed-book condition leaked.",
      "files": [
        "(claude executable)"
      ]
    },
    {
      "id": "git",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "git",
      "desc": "Base identity, patch export and apply, and the tree the evidence hash is taken over. Always invoked with core.autocrlf=false and core.eol=lf.",
      "files": []
    },
    {
      "id": "pytest",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "test runners",
      "desc": "pytest and friends. Their output is the raw material: the agent runs them anyway, and parsers.py reads what comes back.",
      "files": []
    },
    {
      "id": "upstream",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "upstream repos",
      "desc": "Real repositories mined for real defects \u2014 and, on the 2026-09-15 evidence, also the answer key. pip clones git+ URLs internally, so denying git clone never closed the book. PLAN 4.1 replaces the denial list with --network none plus a pre-staged wheelhouse.",
      "files": []
    },
    {
      "id": "venv",
      "plane": "external",
      "kind": "service",
      "size": 1,
      "label": "workspace venv",
      "desc": "Built with --system-site-packages and placed first on PATH. Three environment variables failed to stop agents installing into the machine; giving them somewhere harmless to install worked.",
      "files": []
    },
    {
      "id": "tests",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "tests/",
      "desc": "513 tests, including tests/test_audit_probes.py where every reproduced defect keeps the probe that found it, with no xfail markers left.",
      "files": [
        "tests/"
      ]
    },
    {
      "id": "jobs",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "jobs.py",
      "desc": "Project OS lock, shared monotonic deadline, atomic progress journal and interrupted-owner recovery; separate short ledger transaction lock. No daemon.",
      "files": [
        "core/jobs.py"
      ]
    },
    {
      "id": "process",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "process.py",
      "desc": "Contained subprocess execution borrowed from eval.live: suspended Windows Job assignment or POSIX process groups, descendant cleanup, 8 MiB combined output limit. Exhausted deadlines refuse launch/resume; retained interrupt/launcher diagnostics and bounded repetitions qualify behavior without claiming historical causes repaired. Finite cleanup reap; catchable main-thread launch signals wait for cleanup ownership and then forward restored policy. Windows cleanup explicitly waits on the original kernel handle inside the remaining deadline; a cached Popen return code alone cannot establish termination.",
      "files": [
        "core/process.py"
      ]
    },
    {
      "id": "verification-json",
      "plane": "state",
      "kind": "file",
      "size": 2,
      "label": "verification.json",
      "desc": "Queued, running, passed, failed, stale, incomplete and deferred checks. Diagnostic progress, never proof. OS locks release on owner death.",
      "files": [
        ".elevenpowers/verification.json",
        ".elevenpowers/verification.lock",
        ".elevenpowers/ledger.lock"
      ]
    },
    {
      "id": "host-adapters",
      "plane": "runtime",
      "kind": "lib",
      "size": 3,
      "label": "Native host adapters",
      "desc": "Codex, Gemini, Cursor and Copilot native contracts, explicit roots/outcomes, native response channels, reversible configuration and portable bundles. Doctor verifies configured executable/launcher paths. Live sessions remain acceptance checks.",
      "files": [
        "core/hosts/__init__.py",
        "core/hosts/bridge.py",
        "core/hosts/codex.py",
        "core/hosts/contract.py",
        "core/hosts/copilot.py",
        "core/hosts/cursor.py",
        "core/hosts/doctor.py",
        "core/hosts/gemini.py",
        "core/hosts/lifecycle.py",
        "core/hosts/package.py",
        "core/hosts/setup.py",
        "core/hosts/transport.py",
        "core/hosts/wiring.py",
        "plugin/bin/ep_host.py",
        "plugin/bin/ep_setup.py"
      ]
    },
    {
      "id": "codex-host",
      "plane": "host",
      "kind": "external",
      "size": 2,
      "label": "Codex",
      "desc": "Native hooks, normal trust review. Adapter and launcher contracts tested; live installed session not verified.",
      "files": [
        "the-guide/platforms.md"
      ]
    },
    {
      "id": "gemini-host",
      "plane": "host",
      "kind": "external",
      "size": 2,
      "label": "Gemini CLI",
      "desc": "Native BeforeAgent/AfterAgent lifecycle and tool events; milliseconds; schema and launcher validated, live installation unverified.",
      "files": [
        "the-guide/platforms.md"
      ]
    },
    {
      "id": "cursor-host",
      "plane": "host",
      "kind": "external",
      "size": 2,
      "label": "Cursor Agent",
      "desc": "Multi-root selection, asynchronous startup and bounded stop followups. Schema/launcher validation, not a live-session claim.",
      "files": [
        "the-guide/platforms.md"
      ]
    },
    {
      "id": "copilot-host",
      "plane": "host",
      "kind": "external",
      "size": 2,
      "label": "GitHub Copilot CLI",
      "desc": "CamelCase lifecycle, direct executable subscriptions, explicit process-status boundary and bounded agentStop retries. CLI contract and launcher tests; live installation unverified.",
      "files": [
        "the-guide/platforms.md"
      ]
    },
    {
      "id": "project-readiness",
      "label": "Project readiness",
      "plane": "runtime",
      "desc": "Five-host setup ends with a short first-run summary (onboarding.summary): mode, discovered checks, other agents' rules, declared rules, files read, real problems only, one next step; ep_setup --tests declares a missing test command (config.declare). Read-only readiness delegates to one fresh shared health view. Native registry stores bounded private phase timing and receipt links; replay is excluded. Native prompt/tool callbacks record their active task even when owned runner output is intentionally not parsed again. Task metadata is observational, not authenticated attestation.",
      "files": [
        "core/hosts/onboarding.py",
        "core/hosts/readiness.py",
        "plugin/bin/ep_ready.py",
        "core/hosts/diagnostics.py"
      ],
      "kind": "engine",
      "size": 2
    },
    {
      "id": "native-edits",
      "label": "Native edit observations",
      "plane": "runtime",
      "desc": "Bounded pre/post target content comparisons bound to task, session, call and input; dirty and non-Git edits; uncertain and unpaired callbacks remain unverified.",
      "files": [
        "core/hosts/edits.py"
      ],
      "kind": "engine",
      "size": 2
    },
    {
      "id": "integrations-json",
      "label": "integrations.json",
      "plane": "state",
      "desc": "Atomic wiring generation, bounded canonical phase counts, hashed task/session and receipt links, 32 timing samples and 64 receipt links with eviction. Unsigned metadata; no raw host payload.",
      "files": [
        ".elevenpowers/integrations.json"
      ],
      "kind": "store",
      "size": 2
    },
    {
      "id": "patches-json",
      "label": "patches.json",
      "plane": "state",
      "desc": "Bounded content baselines, completed observations and durable eviction gaps; paths and hashes, no patch/source text.",
      "files": [
        ".elevenpowers/patches.json"
      ],
      "kind": "store",
      "size": 2
    },
    {
      "id": "portable-export",
      "label": "Portable report export",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "desc": "Read-only, generalized Markdown/schema-v1 JSON report; one bounded fresh view, latest receipts by timestamp, obligation caveats and explicit gaps. No claims or incomplete coverage cannot certify work. Also exports independently qualified saved test-strength findings; no analysis starts during export.",
      "files": [
        "core/export.py",
        "plugin/bin/ep_report.py"
      ]
    },
    {
      "id": "portable-artifact",
      "label": "Markdown / JSON report",
      "plane": "state",
      "kind": "store",
      "size": 2,
      "desc": "Explicit local output or stdout: unsigned evidence, scrubbed known credentials, no prompts/transcripts/outputs/details. Atomic no-overwrite publication unless forced.",
      "files": [
        "report.md",
        "report.json"
      ]
    },
    {
      "id": "testminer",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "TestMiner",
      "desc": "Report only, on request (ep_testminer). For named Python functions (--path, --function, --base): the project's own pytest/unittest command runs in a private copy under coverage.py test_function contexts, then each reached function's body is replaced by each extreme value its return type allows (None first; 0 and 1 for int, '' and 'A' for str, ...), and only the tests that reached it run (extreme mutation, borrowed from Descartes/PIT). Verdicts: not reached, reached-not-checked, partly checked (some values noticed, some not: Descartes' partially-tested), checked, or unknown with a reason (fixture/setUp-only, coverage.py missing, red baseline, unrunnable selection, budget). Mapped test names are trusted only after a pass on the unmodified copy. ep_testminer record runs the person's own program in their tree under coverage.py and keeps only line numbers and file hashes (core/testminer/observe.py). No suggested tests.",
      "files": [
        "core/testminer/__init__.py",
        "core/testminer/functions.py",
        "core/testminer/coverage_run.py",
        "core/testminer/runner.py",
        "core/testminer/observe.py",
        "plugin/bin/ep_testminer.py"
      ]
    },
    {
      "id": "test-strength",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "Changed-code test strength",
      "desc": "Host-independent optional analysis, run on request (ep_strength, ep_review --strength) or at Stop when strength.at_stop is set (default off: 18 s a Stop on the held-out sweep, unseen by the agent). Select current Git hunks and enclosing functions, bound copies/attempts, require a passing isolated baseline, persist per attempt and reuse exact inputs. Weighted producer shares and file/function turns; removed behavior stays incomplete while available source is analyzed. No verdict change or raw mutant feedback. Each trial starts clean; selected-source changes before copying prevent stale attribution. Original-read guard remains diagnostic.",
      "files": [
        "core/strength/__init__.py",
        "core/strength/model.py",
        "core/strength/settings.py",
        "core/strength/scope.py",
        "core/strength/isolation.py",
        "core/strength/execution.py",
        "core/strength/mutations.py",
        "core/strength/reuse.py",
        "core/strength/store.py",
        "core/strength/runner.py",
        "plugin/bin/ep_strength.py",
        "core/strength/python_guard.py",
        "core/strength/baseline.py"
      ]
    },
    {
      "id": "mutation-adapters",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Optional mutation adapters",
      "desc": "Pinned optional Cosmic Ray 8.7.0 and StrykerJS 9.5.1 producers. Installed parsers/operators retain original locations, then targeted descriptors are filtered and selected before materialization. Full spans must fit targets; absent/unsupported engines are explicit. No download or whole-file fallback on attribution failure. Java goes to PIT 1.30.2 instead (core/strength/pit.py): it mutates bytecode and runs its own tests, so it yields observations rather than source. It runs through the project's own Maven or Gradle with no build file edited (JUnit 5 plugin 1.2.3 as an extra classpath entry; gradle-pitest-plugin 1.19.0 from an init script), which resolves PIT on first use; only mutants on changed lines are kept.",
      "files": [
        "core/strength/engines.py",
        "core/strength/pit.py",
        "core/strength/cosmic_worker.py",
        "core/strength/stryker_worker.mjs"
      ]
    },
    {
      "id": "strength-view",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Saved strength view",
      "desc": "Read-only bounded saved strength metadata with independent freshness. Schema-2 line spans, context, edit relationships and measured-command limits; schema-1 remains a legacy whole-file sample. Never executes engines/tests or rewrites historical state.",
      "files": [
        "core/strength/view.py"
      ]
    },
    {
      "id": "strength-json",
      "plane": "state",
      "kind": "store",
      "size": 2,
      "label": "strength.json",
      "desc": "Atomic schema-2 task metadata: hunks, deletion anchors, full source spans, command-only coverage, counts and incomplete states. Legacy schema-1 reads supported. No replacements or output; superseded writers rejected.",
      "files": [
        ".elevenpowers/strength.json"
      ]
    },
    {
      "id": "cosmic-ray",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "Cosmic Ray",
      "desc": "Optional MIT-licensed Python mutation producer, pinned 8.7.0; runs in a contained child. Operators needing project-specific arguments are omitted.",
      "files": [
        "requirements-strength.txt",
        "docs/research/mutation-engines.md"
      ]
    },
    {
      "id": "stryker",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "label": "StrykerJS instrumenter",
      "desc": "Optional Apache-2.0 JavaScript/TypeScript mutation producer, pinned 9.5.1; Node >=20. Project commands execute or rebuild source; runner optimizations are not used.",
      "files": [
        "docs/research/mutation-engines.md"
      ]
    },
    {
      "id": "project-health",
      "label": "Fresh project health",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "files": [
        "core/health.py"
      ],
      "desc": "One read-only exporter view composes configuration, runtime lookup, native startup/edit/capture/completion, fresh declared verification, progress and optional metadata. Cooperative budget; pipeline health is separate from task certification."
    },
    {
      "id": "native-acceptance",
      "label": "Disposable native acceptance",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "files": [
        "core/hosts/acceptance.py"
      ],
      "desc": "Explicit new-repository Python unittest/Node TAP exercise preparation. Read-only immutable contract/generation checks require current native pass/fail/incomplete history and fresh completion. Preparation and replay are not acceptance."
    },
    {
      "id": "acceptance-json",
      "label": "acceptance.json",
      "plane": "state",
      "kind": "store",
      "size": 2,
      "files": [
        ".elevenpowers/acceptance.json"
      ],
      "desc": "Disposable exercise contract hashes, initial source, owned wiring generation, preparation time and explicit operator version. Local unsigned metadata, not host authentication."
    },
    {
      "id": "runtime-provenance",
      "label": "Runtime content identity",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "files": [
        "core/hosts/provenance.py"
      ],
      "desc": "Bounded SHA-256 of shipped Python/host launcher content, stable across install paths; links and over-budget inputs rejected. Preparation and native startup must match current runtime."
    },
    {
      "id": "host-probes",
      "label": "Installed version probe",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "files": [
        "core/hosts/probes.py"
      ],
      "desc": "Explicit contained --version only. Missing, failed, timed-out and ambiguous output are qualified without raw output or paths."
    },
    {
      "id": "native-validation",
      "label": "Dated native validation",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "files": [
        "core/hosts/validation.py"
      ],
      "desc": "Whitelist existing acceptance observations; runtime/version conflicts and duplicates cannot inflate ten explicit host/language cells. Saved unsigned captures are never fresh certification."
    },
    {
      "id": "health-performance",
      "label": "Read-only latency sampling",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "files": [
        "core/hosts/performance.py"
      ],
      "desc": "Every attempted health read retained under a cooperative budget. Source movement, failures and nonfinite timings remain incomplete; retained callbacks are separate, and Stop can include verification."
    },
    {
      "id": "ep-validate",
      "label": "ep_validate.py",
      "plane": "seam",
      "kind": "module",
      "size": 2,
      "files": [
        "plugin/bin/ep_validate.py"
      ],
      "desc": "Explicit capture, matrix and performance CLI; optional atomic no-overwrite Markdown/JSON reports. Installation never runs this or a model."
    },
    {
      "id": "subscription-pilot",
      "label": "Subscription coding pilot",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "files": [
        "eval/paired.py",
        "eval/subscription.py"
      ],
      "desc": "Eight balanced runs with exact approved models/medium effort, equal budgets, subscription authentication and no API fallback. Immediate journals, immutable contracts, setup/timeout failures and mechanisms separate from grades. Three hosts: Codex, Claude Code and Antigravity CLI (Gemini 4 Hydrogen; deny rules for URL tools, writes outside the batch and deletion; observation counts model requests)."
    },
    {
      "id": "frozen-challenge",
      "label": "Frozen task and grader",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "files": [
        "eval/challenge.py",
        "eval/challenge_grader.py",
        "eval/challenge_worker.py"
      ],
      "desc": "Frozen original behavioral cases; a controller never imports candidate code. Contained worker preserves normal package imports and returns bounded type-tagged behavior, keeping tuples, lists and scalar types distinct. Final checks and grades stay in the controller. Grader/worker identity changes define a new protocol; original pilot preserved. Not an OS closed-book boundary."
    },
    {
      "id": "completion-benefit",
      "label": "Controlled completion comparison",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "files": [
        "eval/benefit.py",
        "eval/benefit_cases.py",
        "eval/benefit_archive.py"
      ],
      "desc": "An explicit frozen original or hard suite on one working subscription host. Preparation seals source, tests and project/local settings; durable attempts precede preflight. Exact model/effort and counterbalanced order, independent initial/proposed/final grades. All outcomes retained; original archive identities stay visible and explicit regrading uses the current evaluator. No population effect claim. Canonical root boundaries preserve equivalent temporary aliases during reconstruction."
    },
    {
      "id": "proposal-recorder",
      "label": "Neutral proposal recorder",
      "plane": "eval",
      "kind": "module",
      "size": 1,
      "files": [
        "eval/proposals.py"
      ],
      "desc": "Evaluation observer in both arms: bounded frozen-file snapshots, no Git writes, exact-command freshness and native child output/exit preserved. Independent Stop attempt markers must agree with history and treatment native counts. Failed captures remain incomplete. Hash chains are unsigned local diagnostics; source never enters ordinary product reports. Recorder sink setup failure never suppresses native child delegation."
    },
    {
      "id": "hard-task-evaluation",
      "label": "Hard interacting task grader",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "files": [
        "eval/hard_cases.py",
        "eval/hard_fixtures.py",
        "eval/hard_scenarios.py",
        "eval/hard_worker.py",
        "eval/hard_archive.py",
        "eval/hard_audit.py"
      ],
      "desc": "Four frozen authored tasks cover durable competing leases, async cancellation and invalidation, incremental graph propagation, and transactional UTF-8 stream recovery. Literal controller-owned expectations score 94 check groups. Correct references and 16 faulty controls validate the grader before subscription calls. Explicit archives retain failed outcomes and regrade snapshots without models; local separation is not an OS security boundary. Explicit one-shot recovery continues only never-started slots and preserves producer provenance. A separately versioned audit executes visible tests and probes detached-fetch shutdown without changing frozen grades; interrupted native outcomes stay incomplete. Queue construction precedes competing-claim barriers; delayed setup does not spend concurrency deadlines."
    },
    {
      "id": "checkpoint-review",
      "label": "Fixed-patch test-quality review",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "files": [
        "eval/review_checkpoint.py",
        "eval/review_pilot.py",
        "eval/review_archive.py"
      ],
      "desc": "Explicit component pilot on pinned real-project patches. Existing inputs remain sealed; only bounded new test files are eligible. Shipping engine observations supply qualified function-level leads without mutation targets. Same subscription model/effort and durable slots; final checks use fresh copies, frozen faults and cosmetic controls. Incomplete/error executions are not detections. Portable unsigned checksum archives regrade without model calls; no OS exposure boundary or population benefit claim."
    },
    {
      "id": "strength-regions",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Changed-region function targets",
      "files": [
        "core/strength/regions.py"
      ],
      "desc": "Stdlib validation and Python AST function spans connect Git hunks to producer positions. Partition broad/new-file hunks, retain module gaps and choose the smallest target containing the complete mutation span. Deleted behavior is not reconstructed; same-line attribution stays ambiguous."
    },
    {
      "id": "impact-graph",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "ImpactGraph snapshot",
      "desc": "Fresh selected bytes, typed nodes and edges, content fingerprint and explicit coverage gaps. Safe bounded scan policy bypasses command discovery; generated inputs and nested repositories stay outside scope. No automatic cache or project command execution.",
      "files": [
        "core/impact/__init__.py",
        "core/impact/model.py",
        "core/impact/build.py"
      ]
    },
    {
      "id": "impact-source",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Impact source adapters",
      "desc": "Python AST literal importlib calls, unique imported/local callable witnesses and enclosing-function paths. Definition-time rebinding and attribute-container mutations reject qualification. Class attribute setup preserves unique class exports. Optional JS/TS grammar paths remain bounded; unsupported dispatch and roots stay gaps.",
      "files": [
        "core/impact/source.py",
        "core/impact/typescript.py"
      ]
    },
    {
      "id": "impact-ingest",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Impact contracts and observations",
      "desc": "Atomic declarations and unsigned observations with current input/declaration coverage and complete capture. Static semantic omissions remain visible without discarding current in-scope observed relationships. Stale/invalid captures are quarantined.",
      "files": [
        "core/impact/ingest.py"
      ]
    },
    {
      "id": "impact-query",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "Explained impact paths",
      "desc": "Bounded conservative reverse paths remain available. An independent focused traversal ranks specific witnesses even beside shorter broad paths; fallback/support files stay visible with unsafe-exclusion policy. Git co-change stays separate. Query caps are explicit; candidates do not prove execution or assertions.",
      "files": [
        "core/impact/query.py",
        "core/impact/history.py"
      ]
    },
    {
      "id": "ep-impact",
      "plane": "seam",
      "kind": "tool",
      "size": 2,
      "label": "ep_impact.py",
      "desc": "Explicit project-independent CLI/API queries and no-overwrite Markdown/JSON exports. Ordinary reads run no tests or host and write no project state. Completion-hook integration waits for measured overhead and noise.",
      "files": [
        "plugin/bin/ep_impact.py"
      ]
    },
    {
      "id": "impact-compiler",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Optional TypeScript compiler",
      "desc": "Explicit trusted 5.7.3 engine; selected virtual inputs, aliases/exports and concrete imported calls. Instance dispatch, rebindings, versions, inputs, output and deadline gaps remain explicit. No project code execution or type-check receipt.",
      "files": [
        "core/impact/compiler.py",
        "core/impact/compiler.cjs"
      ]
    },
    {
      "id": "impact-coverage",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Offline coverage relationships",
      "desc": "Actual coverage.py contexts and native Node V8 ranges with unsigned counted-run receipts, before/after source fingerprints and report hashes. Invalid/stale/unattributed/source-mapped captures yield no active edges. Static gaps remain independent.",
      "files": [
        "core/impact/coverage.py"
      ]
    },
    {
      "id": "ep-impact-capture",
      "plane": "seam",
      "kind": "tool",
      "size": 2,
      "label": "ep_impact_capture.py",
      "desc": "Explicit offline conversion and no-overwrite export. No commands, model or host launched; in-project observations go under .elevenpowers.",
      "files": [
        "plugin/bin/ep_impact_capture.py"
      ]
    },
    {
      "id": "eval-impact-benchmark",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "Frozen impact references",
      "desc": "Frozen three-project path and two-project symbol references, disjoint authored held-out families, source seals and runtime hashes. Explicit corpus/source-bound reference withdrawal leaves original labels/raw results intact. Known hits, negative controls and unlabelled breadth retain separate denominators.",
      "files": [
        "eval/impact_benchmark.py",
        "eval/impact_cases.json",
        "results/impact-acceptance/README.md",
        "eval/impact_relevance_cases.json",
        "eval/impact_relevance_qualifications.json",
        "results/impact-relevance/README.md"
      ]
    },
    {
      "id": "eval-impact-behavior",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "Independent impact fault controls",
      "desc": "Disposable pinned variants and actual pytest JUnit/Jest outcomes. Unchanged/equivalent pass and assertion-failing faults qualify detection. Setup, empty execution and inconsistent counts stay incomplete; no model calls.",
      "files": [
        "eval/impact_behavior.py",
        "eval/impact_faults.json",
        "eval/impact_relevance_faults.json"
      ]
    },
    {
      "id": "typescript-compiler",
      "plane": "external",
      "kind": "engine",
      "size": 2,
      "label": "TypeScript 5.7.3 API",
      "desc": "Microsoft Apache-2.0 compiler API. Caller explicitly trusts the engine executable; the virtual host exposes selected project bytes only.",
      "files": [
        "docs/research/impact-producers.md"
      ]
    },
    {
      "id": "coverage-producers",
      "plane": "external",
      "kind": "engine",
      "size": 2,
      "label": "coverage.py / Node V8",
      "desc": "Explicit separate test execution produces coverage. Coverage observes execution rather than assertions; unsigned attribution and native-source limits persist.",
      "files": [
        "docs/research/impact-producers.md",
        "requirements-impact-eval.txt"
      ]
    },
    {
      "id": "impact-fixtures",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Context-bound pytest fixtures",
      "desc": "Source-only default collection, local/ancestor overrides, active-chain depth, direct/indirect parameters, autouse and literal module/class marks. Each test owns context instances; unsupported imported/re-exported registrations block guessed ancestor resolution. Shared deadlines/caps; no pytest import or project execution.",
      "files": [
        "core/impact/fixtures.py"
      ]
    },
    {
      "id": "impact-selection",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Specific test witnesses",
      "desc": "Independent bounded reverse traversal with module-level calls distinguished from file aggregates. File-deduplicated focused, fallback and support groups preserve conservative candidates; safe_to_exclude_fallback remains false. Static dependencies are not assertion coverage.",
      "files": [
        "core/impact/selection.py"
      ]
    },
    {
      "id": "eval-impact-regrade",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "label": "Preserved producer reclassification",
      "desc": "Explicit historical saved-report replay checks machine report/output hashes and recorded source seals. Preserves original controller/grades and identifies the corrected classifier. No test execution or fresh-source attestation.",
      "files": [
        "eval/impact_behavior_regrade.py"
      ]
    },
    {
      "id": "milestones",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "milestones/",
      "desc": "Strict bounded user-owned behavior declarations; no command execution. scoped.py reads other agents' path-scoped rules (Claude .claude/rules, Cursor .cursor/rules, Copilot .github/instructions, subfolder AGENTS.md) read-only, and rules_naming adds at most two to the rule note, skipping on the Edit brief what the running host loads itself; add_rule (ep_milestones --add-rule) declares a pair in one line, worded as an instruction. Opted-in history survives tasks in the locked atomic ledger; saved observation identities prevent stale replay, and unknown gaps need new observations for all declared checks. Nonempty prompt callbacks open task identity without inventing claims; continuations retain the original subject. Task evidence remains separate. Read-only qualified state and freshness; never safe test exclusion or a new completion blocker. Optional ImpactGraph leads rank exact checks with retained fallback verification. Native context emission and later exact checks are optional temporal observations, never proof of model comprehension or benefit. Explicit Python/Node controls measure labelled relevance and local read cost. Exact commands are grouped with direct/dependency/fallback priorities, preserved per-milestone evidence and bounded reasons; comparable byte-derived source identities detect mismatched scans. Optional shared post-edit context uses isolated read-only workers, atomic diagnostic reservations, duplicate/cooldown/task bounds and explicit gaps; no commands or new gate. Default activation waits for installed advice acceptance. Rule groups (discover, certify, ground): ep_milestones --propose ranks file pairs whose functions share rare tokens for a person to certify as multi-file milestones, writing nothing; only declared rules reach the agent, as a pre-edit brief naming the other files (or, for a file a shell command wrote, once after that command), and the end report names a declared rule changed in only some of its files. Rules can also be marked in the code with LINT.IfChange / LINT.ThenChange comments (marked.py, after ifttt-lint): the same note names a marked block's targets before the first edit of its file, and the end report names a block the task changed (by its diff) whose target did not change; proposals skip pairs already marked.",
      "files": [
        "core/milestones/marked.py",
        "core/milestones/scoped.py",
        "core/milestones/definition.py",
        "core/milestones/history.py",
        "core/milestones/impact.py",
        "core/milestones/rechecks.py",
        "core/milestones/report.py",
        "core/milestones/advice.py",
        "core/milestones/automatic.py",
        "core/milestones/advice_worker.py",
        "core/milestones/propose.py"
      ]
    },
    {
      "id": "milestone-config",
      "plane": "state",
      "kind": "file",
      "size": 1,
      "label": "Project behavior declarations",
      "desc": "Optional version-controlled elevenpowers.milestones.json in each target project. Exact checks and declared inputs; human-owned expectations are not correctness proofs. A rule kept in several files can instead be marked where it lives, with LINT.IfChange / LINT.ThenChange comments in the project's own source; those carry no checks.",
      "files": [
        "docs/design/milestone-verification.md"
      ]
    },
    {
      "id": "milestone-cli",
      "plane": "seam",
      "kind": "tool",
      "size": 1,
      "label": "ep_milestones.py",
      "desc": "Explicit read-only local report and optional coverage gate; no tests, host or state writes during inspection. --propose lists candidate rule pairs; --marked lists the rules marked in the code, with targets not found and malformed directives.",
      "files": [
        "plugin/bin/ep_milestones.py"
      ]
    },
    {
      "id": "eval-milestones",
      "plane": "eval",
      "kind": "tool",
      "size": 1,
      "label": "Milestone exercise",
      "desc": "Explicit disposable three-stage Python checks plus an unrelated Node control, frozen expectations, real faults, repairs, equivalent and scope controls. No model or benefit claim. Frozen six-project authored relationship labels, real faults/equivalent controls and paired read timings. The subprocess miss remains fallback; no safe exclusion or model benefit. The controller atomically checkpoints reads and requested/completed attempts; relationship grades use milestone-specific witnesses even for shared commands. Sealed Click/attrs/Jinja snapshots retain six required leads, withdrawn unsupported negatives and incomplete coverage. Replay launch cost is separate from installed startup and edit acceptance.",
      "files": [
        "eval/milestones.py",
        "eval/milestone_rechecks.py",
        "eval/milestone_recheck_cases.json",
        "eval/milestone_large.py",
        "eval/milestone_large_cases.json",
        "eval/advice_callbacks.py"
      ]
    },
    {
      "id": "milestone-advice-state",
      "plane": "state",
      "kind": "file",
      "size": 1,
      "label": "advice.json",
      "desc": "Ignored bounded advisory reservations, task/key digests, attempts, timings and outcomes. Saved before worker launch; interrupted attempts consume allowance. Diagnostic state never receipt or verification proof. Successful emission stores only hashes, host, generation and time. Active task allowance survives byte-budget eviction; older task losses stay visible.",
      "files": [
        ".elevenpowers/advice.json"
      ]
    },
    {
      "id": "eval-preservation",
      "plane": "eval",
      "kind": "tool",
      "size": 1,
      "label": "Staged workflow checks",
      "desc": "Versioned two-stage and four-stage controllers retain every scheduled outcome and exact source/oracle grades. Four earlier failed native trials remain unchanged. Later readable guidance and owned batches qualify two controlled installed exercises at the unchanged source producer. Matched four-stage comparison completed: four Sonnet 5.5 medium conversations, sixteen turns and sixteen independently reproduced source snapshots. Every arm passes 4/6/8/10 groups; two final correctness ties and no observed regression. Assisted model-process time is 2.34x Python and 1.90x JavaScript. Owned adoption qualifies Python 4/4 turns and JavaScript 0/4; Python declared milestones are CURRENT, JavaScript exact milestones remain STALE despite a fresh generic passing task receipt. Missing delivery does not exclude the JavaScript pair. No coding-quality or speed improvement was observed. Next diagnose the JavaScript exact-declared-check gap from retained traces and measure native/hook overhead with no-model controls before a generalized repair. Preserve exact attribution and independent task/milestone states. A further benefit trial needs independently sourced longitudinal cases and a frozen sampling rule, without replacing these ties.",
      "files": [
        "eval/preservation.py",
        "eval/preservation_cases.py",
        "eval/preservation_oracles.py",
        "the-guide/preservation-comparison.md",
        "eval/preservation_archive.py",
        "results/behavior-preservation/reproduce.py",
        "eval/declared_workflow.py",
        "eval/workflow_cases.py",
        "eval/workflow_queue.py",
        "eval/workflow_orders.py",
        "eval/workflow_oracles.py",
        "eval/workflow_results.py",
        "eval/workflow_rehearsal.py",
        "tests/test_declared_workflow_pilot.py",
        "tests/test_workflow_cases.py",
        "tests/test_workflow_controller.py",
        "tests/test_workflow_results.py",
        "tests/test_workflow_rehearsal.py",
        "the-guide/installed-multistage.md",
        "docs/research/installed-multistage.md",
        "docs/validation/2026-10-16-installed-multistage.md",
        "journey/82-a-workflow-needs-a-native-trial.md",
        "tests/test_installed_workflow_boundaries.py",
        "results/installed-multistage/installed-acceptance.json",
        "results/installed-multistage/repaired-runtime-identities.json",
        "results/installed-multistage/repaired/qualification.json",
        "results/installed-multistage/repaired/installed-acceptance.json",
        "results/installed-multistage/repaired/installed-python.json",
        "results/installed-multistage/repaired/installed-javascript.json",
        "results/matched-workflow/README.md",
        "results/matched-workflow/source-archive/manifest.json",
        "docs/research/matched-workflow.md",
        "docs/validation/2026-10-17-matched-workflow.md",
        "docs/superpowers/plans/2026-10-17-matched-workflow-comparison.md",
        "journey/84-a-tie-is-still-a-result.md"
      ]
    },
    {
      "id": "command-invocations",
      "plane": "runtime",
      "kind": "engine",
      "size": 1,
      "label": "Literal command qualification",
      "desc": "One bounded literal cd wrapper requires an exact declared leaf and matching project/tool directories. Raw invocation and configured identity remain separate. Dynamic syntax, drive-relative paths and parent traversal are excluded. No shell program is executed by qualification.",
      "files": [
        "core/commands.py",
        "the-guide/command-capture.md"
      ]
    },
    {
      "id": "eval-invocations",
      "plane": "eval",
      "kind": "tool",
      "size": 1,
      "label": "Real invocation controls",
      "desc": "Actual Python unittest and npm CI through system shell and Bash feed explicit replay callbacks. Success, assertion failure, wrong-directory success, interruption and masked failure stay distinct. No native activation or model call; installed acceptance and coding benefit remain open.",
      "files": [
        "eval/command_invocations.py",
        "results/native-command-recognition/README.md"
      ]
    },
    {
      "id": "advice-delivery",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Advice emission / follow-ups",
      "desc": "Separate worker generation from successful native stdout context flush. Bounded hashes bind attempts to host, startup session, generation and runtime. Read-only temporal joins use exact portable commands and fresh native receipts; no model comprehension, causal benefit or new gate. Optional moving state affects only this view.",
      "files": [
        "core/milestones/delivery.py",
        "the-guide/advice-delivery.md"
      ]
    },
    {
      "id": "declared-closure",
      "plane": "runtime",
      "kind": "lib",
      "size": 2,
      "label": "Declared completion / feedback delivery",
      "desc": "The completion report lists each configured exact declaration as CURRENT, FAILED, STALE, ABSENT or INCOMPLETE beside the unchanged verdict; nothing runs or is promoted. Declared-check feedback keeps three hashed stages apart: intent, a native emission recorded only after a launcher flushed a supported context field under an unchanged installation generation, and a later exact receipt from the same session that itself postdates the emission. Owned runs print their attempt digest so host callbacks link exactly their receipts, in a separate owned_links history that health, installed acceptance and milestone follow-ups never read; output never becomes evidence. 20/20 no-model launcher cases with realistic tool-use identities across five hosts, Python/Node and replay/native qualify. Labelled model consumption unproven. Installed: one completed Sonnet 5.5 medium run per authored case (Python, JavaScript) emitted the feedback in turn 1 and used the owned runner in every turn at 4/6/8/10 groups; two conversations, not a rate or cause. Python unittest summaries are read, and observed out-of-project edits are excluded from milestone impact.",
      "files": [
        "core/declared_completion.py",
        "core/feedback_delivery.py",
        "tests/test_declared_completion.py",
        "tests/test_feedback_delivery.py",
        "docs/design/declared-check-closure.md",
        "docs/research/declared-check-closure.md",
        "docs/superpowers/specs/2026-10-18-declared-check-closure-design.md",
        "docs/superpowers/plans/2026-10-18-declared-check-closure.md",
        "journey/86-a-gap-is-visible-at-done.md",
        "results/declared-check-closure/README.md",
        "results/declared-check-closure/installed-attempt-3.json",
        "results/declared-check-closure/installed-attempt-4.json",
        "journey/87-a-scratch-file-is-not-a-scope-violation.md",
        "tests/test_unittest_summary.py"
      ]
    },
    {
      "id": "eval-heldout",
      "plane": "eval",
      "kind": "tool",
      "size": 2,
      "label": "Held-out vacuity by arm",
      "desc": "Independently sourced tasks for the B7/B9 vacuity question: permissive pure-Python repositories in public-ranking order, commits after 2026-06-01 in seeded hash order (cap 4 per repository, 40 wanted), each on a closed-book per-repository interpreter. A sealed, never-retry Sonnet 5.5 medium runner compares ordinary Claude Code with an installed ElevenPowers declaring the task's own suite; network-reaching tool calls are recorded and not credited. Analysis (task-level signed-rank of the vacuous fraction among resolved runs) and power (about 0.8 at the B9 odds ratio, about 0.44 at 0.5) were fixed before any outcome. Sourced: 40 tasks from 12 of 90 repositories, all 40 rehearsed clean; readers count pytest 9 SUBFAILED lines. Run 2026-10-23, 240 sealed runs: VACUOUS among resolved 84% ordinary vs 37% installed at guide, per-task p = 0.00017, resolve rate unchanged; one model, Python, 12 repositories. Replaying each transcript's edits from the base commit grades every state a run passed through: 148 of 238 runs replay, and 1 of 85 with an earlier state held a better one than it submitted. Four-arm study (2026-11-26, pre-registered, 480 sealed runs, 478 graded): nothing, a one-line CLAUDE.md instruction, superpowers, and ElevenPowers, fresh and interleaved on the same 40 tasks; each run qualifies only with exactly its arm's plugins (eval/plugins.py, shared with the multi-stage runner). VACUOUS among resolved 79% / 0% / 81% / 49%: the instruction beat ElevenPowers (Holm p = 0.0005), October replicates (Holm p = 0.0047), resolve unchanged. Later sealed batches, nothing against the instruction: Haiku 5.5 22% / 0%, Gemini 4 Hydrogen in Antigravity CLI 1% / 0%. Re-graded with new source files counted (eval/heldout_regrade.py): none of the 10 runs that create one changed verdict; 20 others moved, 19 of them uvicorn timing, and every conclusion stands.",
      "files": [
        "eval/plugins.py",
        "eval/heldout_transfer.py",
        "tests/test_heldout_transfer.py",
        "eval/heldout_mutation.py",
        "tests/test_heldout_mutation.py",
        "eval/heldout_effects.py",
        "tests/test_heldout_effects.py",
        "eval/keep_runs.py",
        "tests/test_keep_runs.py",
        "tests/test_followup_patch_bytes.py",
        "eval/heldout_regrade.py",
        "tests/test_heldout_regrade.py",
        "eval/heldout_source.py",
        "eval/heldout_env.py",
        "eval/heldout_sample.py",
        "eval/heldout_vacuity.py",
        "eval/heldout_run.py",
        "eval/heldout_rehearse.py",
        "tests/test_heldout_rehearse.py",
        "eval/heldout_analyse.py",
        "eval/vacuity_power.py",
        "tests/test_heldout_source.py",
        "tests/test_heldout_env.py",
        "tests/test_heldout_sample.py",
        "tests/test_heldout_vacuity.py",
        "tests/test_heldout_run.py",
        "tests/test_heldout_analyse.py",
        "eval/heldout_checkpoints.py",
        "tests/test_heldout_checkpoints.py",
        "tests/test_heldout_grading.py",
        "tests/test_vacuity_power.py",
        "docs/superpowers/specs/2026-10-20-heldout-vacuity-design.md",
        "docs/superpowers/plans/2026-10-20-heldout-vacuity.md",
        "results/heldout/repos.json",
        "results/heldout/sweep-2026-10-22/README.md"
      ]
    },
    {
      "id": "eval-heldout-js",
      "plane": "eval",
      "kind": "tool",
      "size": 1,
      "label": "Held-out JavaScript study",
      "desc": "The one-line instruction asked again on JavaScript and TypeScript (design frozen 2026-12-21; being built, no paid run yet). js_source keeps single-package, permissively licensed npm repositories in public-ranking order; js_mine takes their recent commits in seeded hash order (cap 4 per repository, the held-out sampler), installs each task's dependencies as of its parent commit's date with scripts off, and grades by the fix's hidden tests; js_suite reads per-test results from the runner's own report (mocha, vitest, node:test, jest); js_vacuity undoes the source and asks whether a test that passed stops passing.",
      "files": [
        "eval/js_source.py",
        "eval/js_mine.py",
        "eval/js_suite.py",
        "eval/js_reporter.mjs",
        "eval/js_mocha_reporter.cjs",
        "eval/js_rehearse.py",
        "tests/test_js_run.py",
        "tests/test_js_rehearse.py",
        "eval/js_vacuity.py",
        "tests/test_js_source.py",
        "tests/test_js_mine.py",
        "tests/test_js_suite.py",
        "tests/test_js_vacuity.py",
        "docs/superpowers/specs/2026-12-21-heldout-javascript-design.md",
        "docs/superpowers/plans/2026-12-21-heldout-javascript.md",
        "results/heldout-js/repos.json"
      ]
    },
    {
      "id": "eval-multistage",
      "plane": "eval",
      "kind": "tool",
      "size": 2,
      "label": "Multi-stage v2/v3 (field claims)",
      "desc": "v3, after the v2 pilot found no headroom: bigger eight-stage projects where every cross-cutting stage has a declared quiet dependent, one a search for the changed names misses and the public suite does not catch, proved by the rehearsal (multistage_quiet: changed definitions, reassigned module names and names removed outright, whole-word over the dependent's file). Placeholder names are not graded. v2: the test of the field report's two claims: are earlier work and docs kept intact across a project's later requests, superpowers alone against superpowers plus ElevenPowers. Twelve independently authored six-stage Python cases, each with cross-cutting requests that do not name their dependents, a documented-fact table and the CLAUDE.md rules. Hidden groups run in a private rootdir from JUnit XML; stale facts are read from backticked table rows; rules cover changelog, protected file and a revert probe for bug fixes. A no-model rehearsal proves each case catches a missed dependent, forgotten docs and doing nothing; two review rounds forced every graded fact and group to be reproducible from its request. Frozen with hashes and seeded pilot cases. A sealed, never-retry runner drives each case as one resumed conversation per arm: superpowers enabled in the project's settings in both arms and checked in every turn's init event, the Skill tool allowed, ElevenPowers' startup context required in its arm only, each stage's tree kept and graded from those snapshots.",
      "files": [
        "eval/multistage_cases.py",
        "eval/multistage_run.py",
        "tests/test_multistage_run.py",
        "eval/rule_groups_run.py",
        "tests/test_rule_groups_run.py",
        "docs/superpowers/specs/2026-11-04-rule-groups-acted-on-design.md",
        "eval/multistage_quiet.py",
        "tests/test_multistage_quiet.py",
        "eval/multistage_v3/",
        "eval/multistage_v3/AUTHORING.md",
        "docs/superpowers/specs/2026-10-28-multistage-v3-harder-cases-design.md",
        "docs/superpowers/plans/2026-10-28-multistage-v3-build.md",
        "eval/multistage_oracles.py",
        "eval/multistage_rehearse.py",
        "eval/multistage_power.py",
        "eval/multistage_analyse.py",
        "tests/test_multistage_analyse.py",
        "eval/multistage_cases/",
        "eval/multistage_cases/AUTHORING.md",
        "tests/multistage_fixture.py",
        "tests/test_multistage_cases.py",
        "tests/test_multistage_oracles.py",
        "tests/test_multistage_rehearse.py",
        "tests/test_multistage_power.py",
        "docs/superpowers/specs/2026-10-23-multistage-field-claims-design.md",
        "docs/superpowers/plans/2026-10-23-multistage-zero-cost.md",
        "results/multistage/README.md",
        "results/multistage/freeze.py"
      ]
    },
    {
      "id": "eval-declared-closure",
      "plane": "eval",
      "kind": "tool",
      "size": 2,
      "label": "Declared closure exercise",
      "desc": "Actual pytest and node --test projects through the real Claude launcher and four adapter launchers, replay and synthetic native ingress. Each case records declared states ABSENT, ABSENT, CURRENT, STALE, FAILED, INCOMPLETE and the delivery stage after each owned run. No model calls and not installed-session acceptance.",
      "files": [
        "eval/declared_closure.py",
        "tests/test_declared_closure_exercise.py",
        "results/declared-check-closure/no-model.json"
      ]
    },
    {
      "id": "eval-advice-delivery",
      "plane": "eval",
      "kind": "tool",
      "size": 2,
      "label": "Advice delivery exercise",
      "desc": "Actual Python and Node boundary tests fail, pass, regress, interrupt and recover through five replay/synthetic-native launcher contracts. No model calls or installed-session qualification. Optional sealed installed exercises require a separate explicit session allowance. Optional ordinary-prompts mode opens identities through all five host callbacks and checks continuity after edit. Fresh Claude/Python and JavaScript installed exercises pass 12/12 each at Sonnet 5.5 medium; eight installed cells and causal benefit remain open.",
      "files": [
        "eval/advice_delivery.py",
        "results/advice-delivery/README.md",
        "docs/design/advice-delivery-observations.md",
        "docs/validation/2026-10-08-advice-delivery-observations.md",
        "results/ordinary-session-evidence/README.md",
        "docs/design/ordinary-session-evidence.md",
        "docs/validation/2026-10-11-ordinary-session-evidence.md",
        "journey/72-a-task-is-not-a-claim.md",
        "results/ordinary-session-evidence/matrix.json",
        "results/ordinary-session-evidence/installed.json"
      ]
    },
    {
      "id": "patch-identity",
      "label": "Exact patch identity",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "desc": "Git 2.45+ bounded commit/tree-pair identity; raw NUL paths, modes/blob IDs, rename/binary metadata. Effective worktree filters, lazy fetch and transport disabled. Hidden-index/linked inputs stay unqualified; no project commands.",
      "files": [
        "core/patchproof/identity.py"
      ]
    },
    {
      "id": "patch-bundle",
      "label": "PatchProof bundle",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "desc": "Before/after patch, report inputs and ledger/config guards. Scoped associations retain result/execution/freshness and unknown environment/execution provenance. Existing report wrapped, no safety percentage. Declared check states use the matching aggregate kind and later-entry timestamp ties. Optional impact association is separate from semantic coverage and receipts; state guards extend through graph scans. Saved explicit execution associates exact heads and runtime/environment/configuration/policy identities; legacy provenance remains unknown. Selected external collection remains separate from saved execution; final source/checkout/policy guards extend through scans.",
      "files": [
        "core/patchproof/report.py",
        "core/patchproof/__init__.py"
      ]
    },
    {
      "id": "patch-cli",
      "label": "PatchProof CLI",
      "plane": "seam",
      "kind": "module",
      "size": 1,
      "desc": "Read-only report/plan or separate explicit --verify. Shared/per-command budgets, qualified command outcomes, no implicit host or model launch; atomic evidence export.",
      "files": [
        "plugin/bin/ep_patchproof.py"
      ]
    },
    {
      "id": "patch-controls",
      "label": "PatchProof controls",
      "plane": "eval",
      "kind": "module",
      "size": 1,
      "desc": "Actual Python/Node passing, faulty and timed-out commands in unrelated disposable repositories. Independent Git IDs, absent and dirty cases; no model or coding-benefit claim.",
      "files": [
        "eval/patchproof.py",
        "tests/test_patchproof_identity.py",
        "tests/test_patchproof_report.py",
        "tests/test_patchproof_cli.py",
        "tests/test_patchproof_exercise.py",
        "tests/test_patchproof_impact.py",
        "tests/test_patchproof_planning.py",
        "tests/test_patchproof_execution.py",
        "tests/test_patchproof_verification_cli.py"
      ]
    },
    {
      "id": "contract-state",
      "label": "Declared contracts",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Project-owned applicability and bounded unsigned history; strict input/config/result schema, atomic owned persistence and visible corruption/eviction.",
      "files": [
        "core/patchproof/contracts.py"
      ]
    },
    {
      "id": "openapi-check",
      "label": "OpenAPI producer",
      "plane": "runtime",
      "kind": "engine",
      "size": 1,
      "desc": "Explicit oasdiff 1.33.0; committed regular blobs, private inputs/config, blocked external refs, validation before comparison, producer hashes and shared budgets. Strict JSON object names and bounded producer-derived canonical key guard; dynamic/recursive/custom dialect semantics remain unsupported. Original blobs compared.",
      "files": [
        "core/patchproof/openapi.py"
      ]
    },
    {
      "id": "contract-report",
      "label": "Contract associations",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Read-only fresh spec/manifest/binary hashes and exact patch matching; absent/corrupt/stale/incomplete observations remain qualified. Never launches engine. Known older policy receipts remain retained but stale; malformed/deep history keeps declared applicability unavailable.",
      "files": [
        "core/patchproof/contract_report.py"
      ]
    },
    {
      "id": "contract-cli",
      "label": "Contract CLI",
      "plane": "seam",
      "kind": "module",
      "size": 1,
      "desc": "Explicit one-declaration check and sanitized JSON/Markdown observation; pass/fail/incomplete exits and no-overwrite exports.",
      "files": [
        "plugin/bin/ep_contract.py"
      ]
    },
    {
      "id": "openapi-controls",
      "label": "OpenAPI controls",
      "plane": "eval",
      "kind": "module",
      "size": 1,
      "desc": "Unrelated real JSON/Python and YAML/JavaScript repositories; valid/breaking/invalid/blocked-reference and missing/stale/moving/privacy controls. No model calls.",
      "files": [
        "eval/openapi_contracts.py",
        "tests/test_patchproof_contracts.py",
        "tests/test_patchproof_openapi.py",
        "tests/test_patchproof_contract_report.py",
        "tests/test_patchproof_contract_cli.py",
        "tests/test_openapi_contract_exercise.py"
      ]
    },
    {
      "id": "oasdiff-setup",
      "label": "Pinned checker setup",
      "plane": "eval",
      "kind": "module",
      "size": 1,
      "desc": "Explicit optional developer/CI installer; official archive SHA-256 and single regular binary extraction. No runtime auto-install.",
      "files": [
        "eval/oasdiff_install.py"
      ]
    },
    {
      "id": "patch-impact",
      "label": "Patch-bound impact",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Opt-in fresh default ImpactGraph scans; exact patch/tree pair, full graph snapshot and comparable evidence inputs. Runtime/policy identities and final state guards qualify association; semantic gaps remain separate. At most 256 paths, depth 6, 100 results; never safe test exclusion or passing evidence. Bounded effective Git config, local/global/default excludes and active nested ignore rules qualify selection policy even with unchanged selected bytes.",
      "files": [
        "core/patchproof/impact.py",
        "docs/design/patchproof-impact.md",
        "the-guide/patchproof-impact.md",
        "core/patchproof/policy.py"
      ]
    },
    {
      "id": "patch-plan",
      "label": "Verification plan",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Read-only exact-patch plan; all recognized declarations remain required, duplicate commands grouped, unknown/absent/stale/incomplete outcomes explicit. Impact leads never become commands or exclusions. Cost unknown. Group by raw command digest, independently of redacted display.",
      "files": [
        "core/patchproof/planning.py",
        "docs/design/patchproof-verification.md",
        "the-guide/patchproof-verification.md"
      ]
    },
    {
      "id": "patch-execute",
      "label": "Explicit verification",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "desc": "Explicit owned execution under a shared cooperative deadline and command cap. Persist incomplete before launch and completed receipts before the next command; changed inputs defer later work. Reuse only fresh qualified latest aggregates; off remains passive. Original named refs re-resolve at each witness; initial planned patch remains diagnostic.",
      "files": [
        "core/patchproof/execution.py"
      ]
    },
    {
      "id": "patch-execution-state",
      "label": "Execution associations",
      "plane": "state",
      "kind": "store",
      "size": 1,
      "desc": "Bounded atomic unsigned patch-verification history: exact patch/tree, input/configuration/policy/producer/environment hashes, receipt keys and retained incomplete attempts. Fresh read inspection runs no tests. Optional selected approved local inputs add a ninth fingerprint; old histories stay readable without invented external association. Other dependencies/services remain unknown. Aggregate receipt identities match persisted redaction; old leaf histories remain readable. Final ledger guard covers saved inspection and late failures.",
      "files": [
        "core/patchproof/execution_state.py",
        "core/patchproof/execution_report.py"
      ]
    },
    {
      "id": "execution-controls",
      "label": "Execution reliability",
      "plane": "eval",
      "kind": "module",
      "size": 1,
      "desc": "Bounded real interrupt, termination and quoted-launch repetitions on Linux/Windows; actual process-state failure diagnostics. Historical unexplained causes remain dated; no model calls.",
      "files": [
        "eval/execution_reliability.py",
        ".github/workflows/execution-reliability.yml",
        "tests/test_process.py",
        "tests/test_runner_launcher.py"
      ]
    },
    {
      "id": "github-subject",
      "label": "GitHub subject",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "desc": "Strict bounded event metadata and exact declared repository/base/head context. Fork head repository stays separate; merge commits and wrong subjects cannot silently qualify. Declared context is not independent authentication.",
      "files": [
        "core/patchproof/github_context.py"
      ]
    },
    {
      "id": "github-presentation",
      "label": "GitHub evidence bundle",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "desc": "Fresh unchanged PatchProof bundle, canonical public digest and bounded literal summary. Full identities, state/coverage counts and omissions remain visible. Known credential keys/values scrubbed; collisions refused. No implicit execution or safety gate.",
      "files": [
        "core/patchproof/github.py",
        "core/patchproof/github_output.py",
        "the-guide/patchproof-github.md",
        "docs/design/patchproof-github.md"
      ]
    },
    {
      "id": "github-cli",
      "label": "GitHub CLI and Action",
      "plane": "seam",
      "kind": "script",
      "size": 2,
      "desc": "Explicit external new-directory publication and runner-file mode. No overwrite, linked paths or multiple hard links; descriptor recheck and pre-import bytecode suppression protect inspected source. Pinned official uploader, validated repository/run URL, no write-token publisher.",
      "files": [
        "plugin/bin/ep_github.py",
        "github/patchproof/action.yml"
      ]
    },
    {
      "id": "github-acceptance",
      "label": "GitHub actual acceptance",
      "plane": "eval",
      "kind": "engine",
      "size": 2,
      "desc": "Three independent actual-command projects retain current, failed and incomplete plus absent evidence, one execution each, no reporting mutations. Actual hosted summary/upload/download and canonical hash verification; PR-shaped controls do not qualify live fork publication or coding benefit.",
      "files": [
        "eval/github_presentation.py",
        "tests/test_github_presentation_exercise.py",
        "tests/test_patchproof_github.py",
        "tests/test_patchproof_github_output.py",
        "tests/test_patchproof_github_cli.py",
        "docs/validation/2026-10-13-github-evidence.md"
      ]
    },
    {
      "id": "github-actions",
      "label": "GitHub cloud transport",
      "plane": "external",
      "kind": "service",
      "size": 2,
      "desc": "Job summary and official MIT upload-artifact v4 at ea165f8d65b6e75b540449e92b4886f43607fa02. Retention/login apply; archive hash differs from canonical bundle hash. Cloud only; transport success is not patch safety or independent attestation.",
      "files": [
        "github/patchproof/action.yml",
        ".github/workflows/tests.yml"
      ]
    },
    {
      "id": "input-policy",
      "label": "Declared input selection",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Strict schema-1 literal local file/tree selectors and bounded budgets. Tracked declarations select but cannot authorize external reads. Empty, malformed and non-finite scopes are controlled gaps.",
      "files": [
        "core/inputs/definition.py",
        "core/inputs/__init__.py",
        "docs/design/external-input-witnesses.md",
        "the-guide/external-inputs.md"
      ]
    },
    {
      "id": "input-approval",
      "label": "Explicit root approval",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Explicit private project-path-bound roots. Tracked containing-worktree and copied approvals refuse authority; roots avoid project/state ancestors. Atomic locked save preserves ignore rules. Unsigned local trust, no authentication.",
      "files": [
        "core/inputs/bindings.py"
      ]
    },
    {
      "id": "input-access",
      "label": "Verified read targets",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Descriptor target checked before bytes: nofollow parent descent on POSIX, actual final-handle path on Windows. Regular single-link files, identity/type/size/mtime checks; unavailable platforms or races are incomplete.",
      "files": [
        "core/inputs/access.py"
      ]
    },
    {
      "id": "input-collection",
      "label": "Bounded input witnesses",
      "plane": "runtime",
      "kind": "engine",
      "size": 1,
      "desc": "Required selected regular bytes and relative directory structure; shared read cache, entry/file/byte/time/depth limits, final inventories and declaration/approval rechecks. Empty selections or partial coverage cannot qualify reuse. No checks/imports/network/model.",
      "files": [
        "core/inputs/collection.py"
      ]
    },
    {
      "id": "remote-observations",
      "label": "Remote observations",
      "plane": "runtime",
      "kind": "engine",
      "size": 1,
      "desc": "Project-declared https (or loopback http) URLs; only a private, Git-untracked approval of the exact declared URL lets explicit observe fetch it. Records identity-encoded body SHA-256, status and validators into bounded per-remote history; redirects are not followed, size/time/encoding limits are incomplete. Status and receipt bracketing are offline; a remote is never fresh.",
      "files": [
        "core/inputs/remote.py"
      ]
    },
    {
      "id": "input-cli",
      "label": "ep_inputs bind / inspect / observe",
      "plane": "seam",
      "kind": "module",
      "size": 1,
      "desc": "Explicit local authority writes separated from read-only inspection. Cold bytecode suppressed; controlled diagnostics and optional check exit gate. Any project can declare inputs; no package inference.",
      "files": [
        "plugin/bin/ep_inputs.py"
      ]
    },
    {
      "id": "input-bindings-state",
      "label": "Private input roots",
      "plane": "state",
      "kind": "store",
      "size": 1,
      "desc": "Unsigned local path-bound approval under .elevenpowers/input-roots.json, ignored and private. Report safe readers preserve refusal boundaries; no root paths exported.",
      "files": [
        "core/inputs/bindings.py"
      ]
    },
    {
      "id": "input-bytes",
      "label": "Approved local input bytes",
      "plane": "external",
      "kind": "service",
      "size": 1,
      "desc": "Explicit dependency/tool files or trees, including ignored installed directories. Linked/hard-linked/special inputs refuse qualification; remote services and complete environment remain unknown.",
      "files": []
    },
    {
      "id": "input-acceptance",
      "label": "Actual dependency drift",
      "plane": "eval",
      "kind": "engine",
      "size": 1,
      "desc": "Python and Node independently fail after same-path dependency drift with source/head/env unchanged; counters prove reuse, rerun and missing-input refusal. Late source/policy, directory structure and authority controls retain real failures. No model or causal coding-benefit claim.",
      "files": [
        "eval/external_inputs.py",
        "tests/test_external_input_reuse.py",
        "tests/test_external_input_execution.py",
        "tests/test_external_input_review.py",
        "tests/test_input_definitions.py",
        "tests/test_input_collection.py",
        "tests/test_input_io.py",
        "tests/test_input_cli.py",
        "tests/test_external_inputs_exercise.py",
        "docs/validation/2026-10-13-external-inputs.md"
      ]
    },
    {
      "id": "input-receipts",
      "label": "External receipt qualification",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Optional bounded before/after metadata; source freshness stays separate. Shared closing source/configuration/external guards invalidate nested claims and milestones without rewriting outcomes or inventing legacy provenance.",
      "files": [
        "core/inputs/receipts.py",
        "docs/design/external-input-sessions.md",
        "tests/test_input_receipts.py",
        "tests/test_input_views.py",
        "tests/test_input_sessions_review.py",
        "journey/79-a-pass-needs-its-before.md",
        "docs/validation/2026-10-13-external-input-sessions.md"
      ]
    },
    {
      "id": "input-native",
      "label": "Identified native input attempts",
      "plane": "runtime",
      "kind": "engine",
      "size": 1,
      "desc": "Platform/session/call/task/raw invocation/source/configuration/producer association. Provisional incomplete first with locked expected-task validation; every identified terminal ID is remembered. Missing callbacks, replay, eviction, mismatches and expiry remain gaps.",
      "files": [
        "core/inputs/native.py",
        "tests/test_input_native.py",
        "tests/test_input_host_pairs.py"
      ]
    },
    {
      "id": "input-owned",
      "label": "Owned input observations",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Observe existing owned commands; required incomplete inputs refuse launch. External byte identity qualifies reuse and baseline caches. Existing parser/profile/deadline rules remain.",
      "files": [
        "core/inputs/execution.py",
        "tests/test_input_owned.py"
      ]
    },
    {
      "id": "input-attempt-state",
      "label": "Private input attempts",
      "plane": "state",
      "kind": "store",
      "size": 1,
      "desc": "Private schema 2, 1 MiB, 128 pending and 256 consumed details, one-hour pending expiry. Fixed 256 KiB monotone seen-ID filter never forgets eligibility after eviction; collisions refuse qualification. Short locked atomic transactions do not hold locks over collection. Unsigned local trust.",
      "files": [
        "core/inputs/native.py"
      ]
    },
    {
      "id": "input-session-acceptance",
      "label": "Actual session drift and recovery",
      "plane": "eval",
      "kind": "engine",
      "size": 1,
      "desc": "Actual Python/Node checks across tasks and synthetic five-host envelopes; independent source/HEAD-stable dependency fault, refusal, retry and readonly counters. No installed or causal-benefit claim.",
      "files": [
        "eval/input_sessions.py",
        "tests/test_input_sessions_exercise.py",
        "tests/test_input_sessions_gap.py"
      ]
    },
    {
      "id": "input-scopes",
      "label": "Declared command input scopes",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Complete exact-command witness maps with per-witness expiry reasons. Ambiguous raw/redacted identities refuse narrowing. Independent required scopes retain saved execution despite unused union gaps; partial, unmatched and historical receipts remain broad.",
      "files": [
        "core/inputs/scopes.py",
        "tests/test_input_scopes.py",
        "tests/test_input_scope_details.py",
        "docs/design/command-input-scopes.md",
        "docs/research/command-input-scopes.md",
        "tests/test_input_scope_review.py",
        "journey/80-one-input-should-not-expire-every-check.md",
        "docs/validation/2026-10-14-command-input-scopes.md"
      ]
    },
    {
      "id": "input-shared",
      "label": "Shared external report phases",
      "plane": "runtime",
      "kind": "module",
      "size": 1,
      "desc": "Operation-local opening/closing union observations under aggregate budgets. Independent source comparisons precede public invalidation. Final stamp/declaration/approval guards clear opaque late external associations consistently. No cross-root, source or execution cache.",
      "files": [
        "core/inputs/shared.py",
        "tests/test_input_shared.py",
        "eval/input_scopes.py",
        "docs/superpowers/plans/2026-10-14-command-input-scopes.md",
        "eval/input_scope_pilot.py"
      ]
    },
    {
      "id": "declared-checks",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "Declared-check execution",
      "desc": "Explicit effective property selection, real child status, provisional receipts and fresh source/input/context guards. Outer successful shells do not overwrite owned failures; read-only listing and passive/busy refusal. Ordinary working trees remain separate from committed PatchProof binding. Review controls protect obligation-level outcomes for every selector and the full requested allowance; generic literal/encoded outer envelopes never certify inner checks. Bounded guidance exposes independent declared-property invocations and explicitly names any omitted instructions; a pass for one property never verifies another. Property labels remain readable outside encoded invocations; optional batch advice includes readable arguments, while filtered rechecks remain per-property. The owner-aware body also accepts a frozen batch command/context. Bounded generic-verification feedback exposes stale or absent exact checks at the command result, without classifying the outer shell as owned execution or launching another check. Atomic task/declaration/effective-configuration reservations bound repeated context to sixteen signatures per task. Unfinished callbacks stay quiet; common known runners need no literal tests argument. Advice remains separate from exact or owned evidence. See the current workflow-checks validation record for changed-source and installed qualification. Fresh workflow-repair JavaScript acceptance retains 0/4 qualifying owned turns, 4 stages and 166.434 model-process seconds. Exact declared milestones are CURRENT in 3/4 turns; turn 2 stays STALE and final milestones recover. Owned-runner adoption remains unqualified. Final-ledger reminder intent does not reconstruct earlier task emissions or prove consumption. It has no ordinary arm and does not establish a coding-quality or speed advantage. This four-stage workflow does not replace the separate twelve-point host/language acceptance matrix.",
      "files": [
        "core/checks.py",
        "plugin/bin/ep_check.py",
        "eval/declared_checks.py",
        "tests/test_checks.py",
        "tests/test_check_cli.py",
        "tests/test_declared_check_protocol.py",
        "the-guide/declared-checks.md",
        "docs/design/declared-check-execution.md",
        "docs/research/declared-check-execution.md",
        "docs/validation/2026-10-16-declared-check-execution.md",
        "journey/81-the-check-owns-its-exit.md",
        "tests/test_check_review.py",
        "core/check_feedback.py",
        "tests/test_declared_check_feedback.py",
        "docs/design/workflow-checks.md",
        "docs/research/workflow-checks.md",
        "docs/validation/2026-10-17-workflow-checks.md",
        "results/workflow-checks/README.md",
        "journey/85-a-result-needs-the-right-check.md",
        "results/workflow-checks/installed-acceptance.json",
        "results/workflow-checks/qualification.json"
      ]
    },
    {
      "id": "declared-batch",
      "plane": "runtime",
      "kind": "engine",
      "size": 2,
      "label": "Owned check batches",
      "desc": "Explicit --all selects every effective declaration under one Session and deadline, while sharing the existing qualified child body and keeping per-property receipts. Failures continue independent checks; unrun selections and interruption remain explicit. Frozen command/context guards bracket selection, child entry, immediate launch and closure. Readable startup/new no-edit verification advice launches nothing. Current source qualifies with all four coherent hosted full suites. Local disjoint coverage retains 2557 passes/4 skips across two environments; the original full invocation remains a diagnosed setup failure. Two fresh Sonnet 5.5 medium conversations retain 2/2 installed acceptances. All earlier failures remain unchanged; no causal coding-benefit claim.",
      "files": [
        "core/check_batch.py",
        "tests/test_check_batch.py",
        "tests/test_check_adoption.py",
        "docs/research/check-adoption.md",
        "docs/validation/2026-10-17-check-adoption.md",
        "docs/superpowers/specs/2026-10-17-declared-check-adoption-design.md",
        "docs/superpowers/plans/2026-10-17-declared-check-adoption.md",
        "journey/83-one-entry-point-separate-receipts.md"
      ]
    },
    {
      "id": "eval-check-adoption",
      "plane": "eval",
      "kind": "tool",
      "size": 1,
      "label": "Batch adoption controls",
      "desc": "Actual unrelated Python/Node project commands exercise pass, input drift, failed owned receipts despite successful outer shells, recovery and independent missing-input refusal. Prompt advice is emitted through real callback ingress without executing children; outer-host envelopes are synthetic. No model calls or installed acceptance. Current source qualifies with all four coherent hosted full suites. Local disjoint coverage retains 2557 passes/4 skips across two environments; the original full invocation remains a diagnosed setup failure. Two fresh Sonnet 5.5 medium conversations retain 2/2 installed acceptances. All earlier failures remain unchanged; no causal coding-benefit claim.",
      "files": [
        "eval/check_adoption.py",
        "tests/test_check_adoption_exercise.py"
      ]
    }
  ],
  "edges": [
    {
      "source": "input-cli",
      "target": "remote-observations",
      "label": "approve-remote, observe, remotes"
    },
    {
      "source": "remote-observations",
      "target": "input-approval",
      "label": "project identity and untracked check"
    },
    {
      "source": "patch-bundle",
      "target": "remote-observations",
      "label": "offline status and receipt bracketing"
    },
    {
      "source": "eval-heldout-js",
      "target": "eval-heldout",
      "label": "sampler, runner, analysis"
    },
    {
      "source": "eval-heldout",
      "target": "mine",
      "label": "frozen-rule sampling; fail-to-pass validation per interpreter"
    },
    {
      "source": "eval-heldout",
      "target": "live",
      "label": "workspace, closed-book tools, export and grading by task interpreter"
    },
    {
      "source": "eval-heldout",
      "target": "subscription-pilot",
      "label": "sealed medium-effort runs, never retried"
    },
    {
      "source": "eval-heldout",
      "target": "host-adapters",
      "label": "assisted arm installed as a user would"
    },
    {
      "source": "eval-multistage",
      "target": "eval-heldout",
      "label": "revert probe for bug-fix stages; signed-rank and power method"
    },
    {
      "source": "report",
      "target": "declared-closure",
      "label": "declared rows and delivery annex; verdict unchanged"
    },
    {
      "source": "declared-closure",
      "target": "ledger",
      "label": "hashed intent and emission notes"
    },
    {
      "source": "ep-hook",
      "target": "declared-closure",
      "label": "record flushed feedback context"
    },
    {
      "source": "host-adapters",
      "target": "declared-closure",
      "label": "collect and flush adapter context"
    },
    {
      "source": "project-readiness",
      "target": "declared-closure",
      "label": "native receipt links; separate owned_links"
    },
    {
      "source": "declared-checks",
      "target": "project-readiness",
      "label": "printed attempt links owned receipts"
    },
    {
      "source": "eval-declared-closure",
      "target": "declared-closure",
      "label": "replay / synthetic launcher controls; not installed"
    },
    {
      "source": "report",
      "target": "radius",
      "label": "names dependents"
    },
    {
      "source": "report",
      "target": "atlas",
      "label": "names map and doc drift"
    },
    {
      "source": "radius",
      "target": "surface",
      "label": "reads test names"
    },
    {
      "source": "atlas",
      "target": "surface",
      "label": "walks the repo"
    },
    {
      "source": "hook",
      "target": "atlas",
      "label": "briefs before the first edit"
    },
    {
      "source": "agent",
      "target": "ev-session",
      "label": "emits"
    },
    {
      "source": "ev-session",
      "target": "hooks-json",
      "label": "matched by"
    },
    {
      "source": "agent",
      "target": "ev-prompt",
      "label": "emits"
    },
    {
      "source": "ev-prompt",
      "target": "hooks-json",
      "label": "matched by"
    },
    {
      "source": "agent",
      "target": "ev-pre",
      "label": "emits"
    },
    {
      "source": "ev-pre",
      "target": "hooks-json",
      "label": "matched by"
    },
    {
      "source": "agent",
      "target": "ev-post",
      "label": "emits"
    },
    {
      "source": "ev-post",
      "target": "hooks-json",
      "label": "matched by"
    },
    {
      "source": "agent",
      "target": "ev-postfail",
      "label": "emits"
    },
    {
      "source": "ev-postfail",
      "target": "hooks-json",
      "label": "matched by"
    },
    {
      "source": "agent",
      "target": "ev-stop",
      "label": "emits"
    },
    {
      "source": "ev-stop",
      "target": "hooks-json",
      "label": "matched by"
    },
    {
      "source": "hooks-json",
      "target": "ep-hook",
      "label": "runs one process per event"
    },
    {
      "source": "ep-hook",
      "target": "hook",
      "label": "core.hook.main"
    },
    {
      "source": "agent",
      "target": "claude-cli",
      "label": "is"
    },
    {
      "source": "hook",
      "target": "payload",
      "label": "read what the host sent"
    },
    {
      "source": "hook",
      "target": "parsers",
      "label": "output -> evidence"
    },
    {
      "source": "hook",
      "target": "evidence",
      "label": "Result"
    },
    {
      "source": "hook",
      "target": "ledger",
      "label": "open, observe, verdict"
    },
    {
      "source": "hook",
      "target": "obligations",
      "label": "risk_of"
    },
    {
      "source": "hook",
      "target": "claims",
      "label": "infer / opens_new_task"
    },
    {
      "source": "hook",
      "target": "scope",
      "label": "normalise / unrelated"
    },
    {
      "source": "ledger",
      "target": "stress",
      "label": "a declared check red on the old tree and green now IS the reproduction"
    },
    {
      "source": "hook",
      "target": "ratchet",
      "label": "green at Stop: keep this state where a later edit cannot lose it"
    },
    {
      "source": "ratchet",
      "target": "git",
      "label": "commit-tree into a private ref, temporary index, nothing of the user's touched"
    },
    {
      "source": "report",
      "target": "ratchet",
      "label": "offer the proven state back, or say why it is not eligible"
    },
    {
      "source": "hook",
      "target": "stress",
      "label": "at Stop: would these checks have failed without the change?"
    },
    {
      "source": "stress",
      "target": "git",
      "label": "detached worktree at the base commit - the working tree is untouched"
    },
    {
      "source": "review-cli",
      "target": "review",
      "label": "is this change pinned? report only, whatever the verdict"
    },
    {
      "source": "review",
      "target": "git",
      "label": "detached worktree at head; the change's non-test edits put back to base, then reset"
    },
    {
      "source": "review",
      "target": "parsers",
      "label": "failing test names from each of the three runs"
    },
    {
      "source": "review",
      "target": "test-strength",
      "label": "--strength: changed lines no test noticed, on the same head worktree"
    },
    {
      "source": "testminer",
      "target": "test-strength",
      "label": "private copies, budgets, output parsing"
    },
    {
      "source": "review",
      "target": "testminer",
      "label": "--functions: verdicts for the functions the change touched"
    },
    {
      "source": "testminer",
      "target": "config",
      "label": "the project's tests command"
    },
    {
      "source": "reviewer-study",
      "target": "eval-multistage",
      "label": "seeds from kept v3 snapshots; a W seed must fail a behaviour oracle its tests miss"
    },
    {
      "source": "reviewer-study",
      "target": "review",
      "label": "the $0 gate: what the report says about every seed before any reviewer sees one"
    },
    {
      "source": "stress",
      "target": "parsers",
      "label": "read the old tree's output for tests that were already red"
    },
    {
      "source": "stress",
      "target": "review",
      "label": "tests failing at Stop, run on the tree the task opened in review's isolated worktree"
    },
    {
      "source": "stress",
      "target": "ledger-json",
      "label": "cached per task; the base does not move"
    },
    {
      "source": "report",
      "target": "stress",
      "label": "\"could not fail\" lines"
    },
    {
      "source": "hook",
      "target": "verify",
      "label": "discharge"
    },
    {
      "source": "hook",
      "target": "report",
      "label": "the visible surface"
    },
    {
      "source": "hook",
      "target": "wiring",
      "label": "which tools count"
    },
    {
      "source": "hook",
      "target": "blindspots",
      "label": "record what it could not read"
    },
    {
      "source": "claims",
      "target": "obligations",
      "label": ""
    },
    {
      "source": "parsers",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "obligations",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "obligations",
      "target": "surface",
      "label": ""
    },
    {
      "source": "surface",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "verify",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "verify",
      "target": "parsers",
      "label": ""
    },
    {
      "source": "report",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "report",
      "target": "ledger",
      "label": ""
    },
    {
      "source": "report",
      "target": "surface",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "claims",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "config",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "intent",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "obligations",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "repeat",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "scope",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "surface",
      "label": ""
    },
    {
      "source": "status",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "status",
      "target": "ledger",
      "label": ""
    },
    {
      "source": "status",
      "target": "report",
      "label": ""
    },
    {
      "source": "doctor",
      "target": "config",
      "label": ""
    },
    {
      "source": "doctor",
      "target": "evidence",
      "label": ""
    },
    {
      "source": "doctor",
      "target": "ledger",
      "label": ""
    },
    {
      "source": "doctor",
      "target": "parsers",
      "label": ""
    },
    {
      "source": "doctor",
      "target": "payload",
      "label": ""
    },
    {
      "source": "doctor",
      "target": "wiring",
      "label": ""
    },
    {
      "source": "ledger",
      "target": "ledger-json",
      "label": "the durable task state"
    },
    {
      "source": "blindspots",
      "target": "blindspots-jsonl",
      "label": "append what could not be parsed"
    },
    {
      "source": "config",
      "target": "config-json",
      "label": "profile + declared commands"
    },
    {
      "source": "evidence",
      "target": "git",
      "label": "tree hash over observed files"
    },
    {
      "source": "verify",
      "target": "pytest",
      "label": "run only what the project declared"
    },
    {
      "source": "ep-doctor",
      "target": "doctor",
      "label": ""
    },
    {
      "source": "ep-status",
      "target": "status",
      "label": ""
    },
    {
      "source": "ep-repeat",
      "target": "repeat",
      "label": ""
    },
    {
      "source": "plugin-json",
      "target": "hooks-json",
      "label": "declares"
    },
    {
      "source": "wiring",
      "target": "hooks-json",
      "label": "GENERATES it - divergence is impossible, not merely unlikely"
    },
    {
      "source": "hook",
      "target": "claims",
      "label": "infer at UserPromptSubmit"
    },
    {
      "source": "repeat",
      "target": "pytest",
      "label": "n clean runs, derived"
    },
    {
      "source": "live",
      "target": "claude-cli",
      "label": "drives the real CLI, contained in a job object"
    },
    {
      "source": "live",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "live",
      "target": "mine",
      "label": ""
    },
    {
      "source": "live",
      "target": "task",
      "label": ""
    },
    {
      "source": "rehearse",
      "target": "stress",
      "label": "would the check engage at all, on a real task, for nothing?"
    },
    {
      "source": "rehearse",
      "target": "live",
      "label": "the harness's own seeding, so the rehearsal is not a different world"
    },
    {
      "source": "live",
      "target": "wheelhouse",
      "label": "shelf complete? then close the index for the run"
    },
    {
      "source": "wheelhouse",
      "target": "upstream",
      "label": "staged ONCE while online; every run after is offline"
    },
    {
      "source": "live",
      "target": "venv",
      "label": "installs land here, not in the machine"
    },
    {
      "source": "live",
      "target": "checkpoint-mod",
      "label": "recorder installed in BOTH arms"
    },
    {
      "source": "checkpoint-mod",
      "target": "checkpoints-jsonl",
      "label": "the candidate at the moment of the stop"
    },
    {
      "source": "checkpoint-mod",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "baseline",
      "target": "live",
      "label": ""
    },
    {
      "source": "baseline",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "baseline",
      "target": "corpus",
      "label": ""
    },
    {
      "source": "baseline",
      "target": "task",
      "label": ""
    },
    {
      "source": "baseline",
      "target": "mine",
      "label": ""
    },
    {
      "source": "corpus",
      "target": "mine",
      "label": ""
    },
    {
      "source": "corpus",
      "target": "corpus-lock",
      "label": ""
    },
    {
      "source": "mine",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "mine",
      "target": "upstream",
      "label": "mine real defects from history"
    },
    {
      "source": "bundle",
      "target": "git",
      "label": "byte-exact export and apply"
    },
    {
      "source": "bundle",
      "target": "results",
      "label": "a run that survives its workspace"
    },
    {
      "source": "validate",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "validate",
      "target": "live",
      "label": ""
    },
    {
      "source": "validate",
      "target": "task",
      "label": ""
    },
    {
      "source": "analyse",
      "target": "results",
      "label": "interval over tasks, every replicate kept"
    },
    {
      "source": "failures",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "discriminate",
      "target": "results",
      "label": "re-derive what the record should have said, from counts already on disk"
    },
    {
      "source": "discriminate",
      "target": "parsers",
      "label": "the defect it found lives here"
    },
    {
      "source": "reverted",
      "target": "stress",
      "label": "borrows the carried-test method and its four states"
    },
    {
      "source": "reverted",
      "target": "live",
      "label": "rebuilds base trees as the harness did; compares recorded runners"
    },
    {
      "source": "reverted",
      "target": "bundle",
      "label": "reads saved patches and manifests"
    },
    {
      "source": "reverted",
      "target": "parsers",
      "label": "reads the old tree's output, collection errors first"
    },
    {
      "source": "reverted",
      "target": "results",
      "label": "publishes the funnel, verdicts and causes"
    },
    {
      "source": "pool",
      "target": "results",
      "label": "coverage vs a random pick, per sweep"
    },
    {
      "source": "canary",
      "target": "results",
      "label": "was the run handed the answer's own vocabulary, and by which door?"
    },
    {
      "source": "canary",
      "target": "upstream",
      "label": "the tokens the fix invented, read from the cached repo"
    },
    {
      "source": "exposure",
      "target": "results",
      "label": "screen each transcript against its own fix sha"
    },
    {
      "source": "noise",
      "target": "analyse",
      "label": ""
    },
    {
      "source": "chunks",
      "target": "corpus",
      "label": ""
    },
    {
      "source": "transcript",
      "target": "results",
      "label": ""
    },
    {
      "source": "cases",
      "target": "transcript",
      "label": ""
    },
    {
      "source": "stack",
      "target": "live",
      "label": "the composition baseline - the real bar, never run"
    },
    {
      "source": "scenarios",
      "target": "bundle",
      "label": ""
    },
    {
      "source": "scenarios",
      "target": "task",
      "label": "held-out split: easy tasks catch regressions"
    },
    {
      "source": "task",
      "target": "pytest",
      "label": "f2p + p2p preservation sets"
    },
    {
      "source": "tests",
      "target": "hook",
      "label": "513, and the probes that found each defect"
    },
    {
      "source": "doctor",
      "target": "blindspots",
      "label": "records what it cannot read"
    },
    {
      "source": "status",
      "target": "blindspots",
      "label": "surfaces what went unread"
    },
    {
      "source": "stress",
      "target": "evidence",
      "label": "reads kinds and results"
    },
    {
      "source": "stress",
      "target": "surface",
      "label": "which files look like tests"
    },
    {
      "source": "canary",
      "target": "exposure",
      "label": "uses"
    },
    {
      "source": "checkpoint-mod",
      "target": "task",
      "label": "uses"
    },
    {
      "source": "cases",
      "target": "claims",
      "label": "reuses the runtime"
    },
    {
      "source": "cases",
      "target": "scope",
      "label": "reuses the runtime"
    },
    {
      "source": "live",
      "target": "config",
      "label": "reuses the runtime"
    },
    {
      "source": "live",
      "target": "intent",
      "label": "reuses the runtime"
    },
    {
      "source": "live",
      "target": "wiring",
      "label": "reuses the runtime"
    },
    {
      "source": "transcript",
      "target": "parsers",
      "label": "reuses the runtime"
    },
    {
      "source": "transcript",
      "target": "wiring",
      "label": "reuses the runtime"
    },
    {
      "source": "rehearse",
      "target": "config",
      "label": "reuses the runtime"
    },
    {
      "source": "rehearse",
      "target": "evidence",
      "label": "reuses the runtime"
    },
    {
      "source": "rehearse",
      "target": "ledger",
      "label": "reuses the runtime"
    },
    {
      "source": "rehearse",
      "target": "task",
      "label": "uses"
    },
    {
      "source": "transcript",
      "target": "claims",
      "label": "reuses the runtime"
    },
    {
      "source": "transcript",
      "target": "evidence",
      "label": "reuses the runtime"
    },
    {
      "source": "transcript",
      "target": "ledger",
      "label": "reuses the runtime"
    },
    {
      "source": "transcript",
      "target": "obligations",
      "label": "reuses the runtime"
    },
    {
      "source": "transcript",
      "target": "payload",
      "label": "reuses the runtime"
    },
    {
      "source": "scenarios",
      "target": "claims",
      "label": "reuses the runtime"
    },
    {
      "source": "scenarios",
      "target": "evidence",
      "label": "reuses the runtime"
    },
    {
      "source": "scenarios",
      "target": "ledger",
      "label": "reuses the runtime"
    },
    {
      "source": "scenarios",
      "target": "obligations",
      "label": "reuses the runtime"
    },
    {
      "source": "scenarios",
      "target": "parsers",
      "label": "reuses the runtime"
    },
    {
      "source": "radius",
      "target": "polyglot",
      "label": "reads other languages, when fetched"
    },
    {
      "source": "report",
      "target": "assumptions",
      "label": "names unverified claims"
    },
    {
      "source": "assumptions",
      "target": "stress",
      "label": "reads what was red on the base"
    },
    {
      "source": "assumptions",
      "target": "surface",
      "label": "which files are tests"
    },
    {
      "source": "ledger",
      "target": "redact",
      "label": "strips credentials before output is written"
    },
    {
      "source": "hook",
      "target": "jobs",
      "label": "one completion owner"
    },
    {
      "source": "verify",
      "target": "jobs",
      "label": "deadline and progress"
    },
    {
      "source": "verify",
      "target": "process",
      "label": "contained command"
    },
    {
      "source": "stress",
      "target": "jobs",
      "label": "shared auxiliary execution"
    },
    {
      "source": "jobs",
      "target": "process",
      "label": "bounded execution"
    },
    {
      "source": "jobs",
      "target": "verification-json",
      "label": "atomic journal"
    },
    {
      "source": "ledger",
      "target": "jobs",
      "label": "serialized persistence"
    },
    {
      "source": "status",
      "target": "jobs",
      "label": "read-only progress"
    },
    {
      "source": "report",
      "target": "jobs",
      "label": "completion progress"
    },
    {
      "source": "codex-host",
      "target": "host-adapters",
      "label": "native hooks"
    },
    {
      "source": "host-adapters",
      "target": "hook",
      "label": "canonical lifecycle"
    },
    {
      "source": "host-adapters",
      "target": "jobs",
      "label": "short state transaction"
    },
    {
      "source": "gemini-host",
      "target": "host-adapters",
      "label": "native hooks"
    },
    {
      "source": "cursor-host",
      "target": "host-adapters",
      "label": "native hooks"
    },
    {
      "source": "copilot-host",
      "target": "host-adapters",
      "label": "native CLI events"
    },
    {
      "source": "host-adapters",
      "target": "ledger",
      "label": "atomic receipt delivery identity"
    },
    {
      "source": "project-readiness",
      "target": "host-adapters",
      "label": "validate and merge owned wiring"
    },
    {
      "source": "hook",
      "target": "project-readiness",
      "label": "launcher ingress diagnostics"
    },
    {
      "source": "project-readiness",
      "target": "integrations-json",
      "label": "atomic callback observations"
    },
    {
      "source": "integrations-json",
      "target": "project-readiness",
      "label": "activation and next actions"
    },
    {
      "source": "hook",
      "target": "native-edits",
      "label": "pre/post/stop target observations"
    },
    {
      "source": "native-edits",
      "target": "patches-json",
      "label": "content baselines and coverage gaps"
    },
    {
      "source": "patches-json",
      "target": "native-edits",
      "label": "reconcile missing callbacks"
    },
    {
      "source": "native-edits",
      "target": "ledger",
      "label": "changed targets and coverage decisions"
    },
    {
      "source": "patches-json",
      "target": "ledger",
      "label": "pending uncertainty prevents verification"
    },
    {
      "source": "portable-export",
      "target": "ledger",
      "label": "read claims and computed qualified obligations"
    },
    {
      "source": "portable-export",
      "target": "evidence",
      "label": "scoped fresh source and explicit inputs"
    },
    {
      "source": "portable-export",
      "target": "native-edits",
      "label": "read pending and evicted coverage"
    },
    {
      "source": "portable-export",
      "target": "report",
      "label": "reuse next-action hints"
    },
    {
      "source": "portable-export",
      "target": "git",
      "label": "bounded read-only revision metadata"
    },
    {
      "source": "portable-export",
      "target": "portable-artifact",
      "label": "literal Markdown / versioned JSON; atomic output"
    },
    {
      "source": "hook",
      "target": "test-strength",
      "label": "at Stop only with strength.at_stop"
    },
    {
      "source": "config",
      "target": "test-strength",
      "label": "project settings"
    },
    {
      "source": "test-strength",
      "target": "ledger",
      "label": "task and base"
    },
    {
      "source": "test-strength",
      "target": "evidence",
      "label": "source coverage"
    },
    {
      "source": "test-strength",
      "target": "jobs",
      "label": "ownership and deadline"
    },
    {
      "source": "test-strength",
      "target": "process",
      "label": "contained execution"
    },
    {
      "source": "test-strength",
      "target": "strength-json",
      "label": "persist each observation"
    },
    {
      "source": "test-strength",
      "target": "mutation-adapters",
      "label": "selected source"
    },
    {
      "source": "mutation-adapters",
      "target": "cosmic-ray",
      "label": "Python operators"
    },
    {
      "source": "mutation-adapters",
      "target": "stryker",
      "label": "JS/TS operators"
    },
    {
      "source": "portable-export",
      "target": "strength-view",
      "label": "read saved findings"
    },
    {
      "source": "strength-view",
      "target": "strength-json",
      "label": "bounded read"
    },
    {
      "source": "strength-view",
      "target": "test-strength",
      "label": "input fingerprint"
    },
    {
      "source": "strength-view",
      "target": "config",
      "label": "declared command"
    },
    {
      "source": "project-readiness",
      "target": "project-health",
      "label": "delegate staged read"
    },
    {
      "source": "project-health",
      "target": "portable-export",
      "label": "one fresh scoped report"
    },
    {
      "source": "project-health",
      "target": "project-readiness",
      "label": "validated current generation and phases"
    },
    {
      "source": "project-health",
      "target": "host-adapters",
      "label": "read-only configuration doctor"
    },
    {
      "source": "project-health",
      "target": "config",
      "label": "effective commands and optional settings"
    },
    {
      "source": "project-health",
      "target": "jobs",
      "label": "read progress and retained command timings"
    },
    {
      "source": "project-health",
      "target": "native-edits",
      "label": "read pending target coverage"
    },
    {
      "source": "project-health",
      "target": "test-strength",
      "label": "read optional settings and saved view"
    },
    {
      "source": "native-acceptance",
      "target": "project-health",
      "label": "qualify current fresh pipeline"
    },
    {
      "source": "native-acceptance",
      "target": "project-readiness",
      "label": "current generation and configuration signature"
    },
    {
      "source": "native-acceptance",
      "target": "host-adapters",
      "label": "explicit new-project owned wiring"
    },
    {
      "source": "native-acceptance",
      "target": "config",
      "label": "declare real exercise command"
    },
    {
      "source": "native-acceptance",
      "target": "process",
      "label": "contained Git initialization only on preparation"
    },
    {
      "source": "native-acceptance",
      "target": "git",
      "label": "new disposable repository"
    },
    {
      "source": "native-acceptance",
      "target": "acceptance-json",
      "label": "explicit preparation manifest"
    },
    {
      "source": "acceptance-json",
      "target": "native-acceptance",
      "label": "read-only contract qualification"
    },
    {
      "source": "doctor",
      "target": "native-acceptance",
      "label": "explicit prepare or inspect modes"
    },
    {
      "source": "native-acceptance",
      "target": "runtime-provenance",
      "label": "bind preparation/current runtime"
    },
    {
      "source": "project-readiness",
      "target": "runtime-provenance",
      "label": "bind native startup"
    },
    {
      "source": "native-validation",
      "target": "native-acceptance",
      "label": "reuse qualification"
    },
    {
      "source": "native-validation",
      "target": "host-probes",
      "label": "explicit version observation"
    },
    {
      "source": "native-validation",
      "target": "runtime-provenance",
      "label": "reject changed runtime"
    },
    {
      "source": "host-probes",
      "target": "process",
      "label": "contained version probe"
    },
    {
      "source": "health-performance",
      "target": "project-health",
      "label": "bounded repeated readonly reads"
    },
    {
      "source": "health-performance",
      "target": "runtime-provenance",
      "label": "qualify unchanged runtime"
    },
    {
      "source": "ep-validate",
      "target": "native-validation",
      "label": "capture or matrix"
    },
    {
      "source": "ep-validate",
      "target": "health-performance",
      "label": "explicit sampling"
    },
    {
      "source": "ep-validate",
      "target": "portable-export",
      "label": "atomic explicit output"
    },
    {
      "source": "subscription-pilot",
      "target": "frozen-challenge",
      "label": "freeze then independent grading"
    },
    {
      "source": "subscription-pilot",
      "target": "process",
      "label": "contained CLI execution"
    },
    {
      "source": "subscription-pilot",
      "target": "host-adapters",
      "label": "tool-arm owned hooks"
    },
    {
      "source": "subscription-pilot",
      "target": "project-health",
      "label": "observe mechanism engagement"
    },
    {
      "source": "subscription-pilot",
      "target": "portable-export",
      "label": "immediate run journals"
    },
    {
      "source": "completion-benefit",
      "target": "proposal-recorder",
      "label": "same passive instrument in both arms"
    },
    {
      "source": "completion-benefit",
      "target": "frozen-challenge",
      "label": "independent proposal grades"
    },
    {
      "source": "completion-benefit",
      "target": "subscription-pilot",
      "label": "reuse exact subscription command"
    },
    {
      "source": "completion-benefit",
      "target": "project-health",
      "label": "require observed native pipeline"
    },
    {
      "source": "proposal-recorder",
      "target": "hook",
      "label": "treatment delegates native intervention"
    },
    {
      "source": "completion-benefit",
      "target": "hard-task-evaluation",
      "label": "select frozen suite; independent grades"
    },
    {
      "source": "hard-task-evaluation",
      "target": "proposal-recorder",
      "label": "regrade bounded source snapshots"
    },
    {
      "source": "hard-task-evaluation",
      "target": "completion-benefit",
      "label": "all outcomes; qualified paired summary"
    },
    {
      "source": "test-strength",
      "target": "checkpoint-review",
      "label": "qualified function-level review leads"
    },
    {
      "source": "checkpoint-review",
      "target": "subscription-pilot",
      "label": "subscription auth; exact model; medium effort"
    },
    {
      "source": "checkpoint-review",
      "target": "results",
      "label": "all slots; new tests; frozen grades"
    },
    {
      "source": "test-strength",
      "target": "strength-regions",
      "label": "bound hunk/function targets"
    },
    {
      "source": "mutation-adapters",
      "target": "strength-regions",
      "label": "qualify complete source spans"
    },
    {
      "source": "strength-regions",
      "target": "strength-json",
      "label": "validated selection metadata"
    },
    {
      "source": "ep-impact",
      "target": "impact-graph",
      "label": "fresh snapshot"
    },
    {
      "source": "ep-impact",
      "target": "impact-query",
      "label": "explained query"
    },
    {
      "source": "ep-impact",
      "target": "portable-export",
      "label": "explicit atomic export"
    },
    {
      "source": "impact-graph",
      "target": "impact-source",
      "label": "selected source bytes"
    },
    {
      "source": "impact-graph",
      "target": "impact-ingest",
      "label": "qualified local relationships"
    },
    {
      "source": "impact-graph",
      "target": "impact-query",
      "label": "optional history"
    },
    {
      "source": "impact-graph",
      "target": "evidence",
      "label": "bounded repository selection"
    },
    {
      "source": "impact-source",
      "target": "polyglot",
      "label": "optional grammar producer"
    },
    {
      "source": "impact-query",
      "target": "surface",
      "label": "existing test naming policy"
    },
    {
      "source": "impact-query",
      "target": "process",
      "label": "contained Git reads"
    },
    {
      "source": "impact-query",
      "target": "git",
      "label": "optional file co-change"
    },
    {
      "source": "tests",
      "target": "impact-graph",
      "label": "independent regression controls"
    },
    {
      "source": "impact-graph",
      "target": "impact-compiler",
      "label": "explicit optional compiler"
    },
    {
      "source": "impact-compiler",
      "target": "process",
      "label": "bounded virtual worker"
    },
    {
      "source": "impact-compiler",
      "target": "typescript-compiler",
      "label": "trusted version-qualified API"
    },
    {
      "source": "ep-impact-capture",
      "target": "impact-coverage",
      "label": "offline producer conversion"
    },
    {
      "source": "ep-impact-capture",
      "target": "portable-export",
      "label": "no-overwrite observation export"
    },
    {
      "source": "impact-coverage",
      "target": "impact-graph",
      "label": "fresh input/declaration qualification"
    },
    {
      "source": "coverage-producers",
      "target": "impact-coverage",
      "label": "explicit report and receipt"
    },
    {
      "source": "impact-coverage",
      "target": "impact-ingest",
      "label": "schema-1 observed_test artifact"
    },
    {
      "source": "eval-impact-benchmark",
      "target": "impact-graph",
      "label": "selected runtime queries"
    },
    {
      "source": "eval-impact-benchmark",
      "target": "process",
      "label": "contained graph worker"
    },
    {
      "source": "eval-impact-behavior",
      "target": "eval-impact-benchmark",
      "label": "frozen references and source seals"
    },
    {
      "source": "eval-impact-behavior",
      "target": "process",
      "label": "explicit independent test execution"
    },
    {
      "source": "tests",
      "target": "impact-compiler",
      "label": "positive/negative real compiler controls"
    },
    {
      "source": "tests",
      "target": "impact-coverage",
      "label": "actual producer round trips"
    },
    {
      "source": "impact-graph",
      "target": "impact-fixtures",
      "label": "resolve source fixture contexts"
    },
    {
      "source": "impact-fixtures",
      "target": "impact-source",
      "label": "reuse AST binding and module index"
    },
    {
      "source": "impact-query",
      "target": "impact-selection",
      "label": "rank specific witness paths"
    },
    {
      "source": "impact-selection",
      "target": "impact-graph",
      "label": "read typed snapshot"
    },
    {
      "source": "eval-impact-regrade",
      "target": "eval-impact-behavior",
      "label": "classify preserved machine reports"
    },
    {
      "source": "eval-impact-regrade",
      "target": "impact-graph",
      "label": "validate report paths"
    },
    {
      "source": "milestones",
      "target": "milestone-config",
      "label": "bounded strict declaration read"
    },
    {
      "source": "ledger",
      "target": "milestones",
      "label": "retain configured receipts in atomic payload"
    },
    {
      "source": "milestones",
      "target": "ledger",
      "label": "read earlier receipts independently of task claims"
    },
    {
      "source": "milestones",
      "target": "evidence",
      "label": "current scoped input freshness"
    },
    {
      "source": "milestones",
      "target": "portable-export",
      "label": "reuse portable formatting and explicit output"
    },
    {
      "source": "portable-export",
      "target": "milestones",
      "label": "optional milestone section; task verdict unchanged"
    },
    {
      "source": "milestone-cli",
      "target": "milestones",
      "label": "fresh JSON or Markdown report"
    },
    {
      "source": "milestones",
      "target": "impact-query",
      "label": "optional explained dependency leads; never safe exclusion"
    },
    {
      "source": "eval-milestones",
      "target": "milestones",
      "label": "independent state and scope controls"
    },
    {
      "source": "eval-milestones",
      "target": "parsers",
      "label": "actual pytest and Node output receipts"
    },
    {
      "source": "eval-milestones",
      "target": "ledger",
      "label": "new-task history retention exercise"
    },
    {
      "source": "hook",
      "target": "milestones",
      "label": "opt-in bounded context after saved edit"
    },
    {
      "source": "hook",
      "target": "milestones",
      "label": "declared rule note before an edit, or once after a shell write"
    },
    {
      "source": "milestones",
      "target": "milestone-advice-state",
      "label": "atomic reservation before inspection; no evidence"
    },
    {
      "source": "eval-preservation",
      "target": "subscription-pilot",
      "label": "subscription authentication and explicit medium-effort calls"
    },
    {
      "source": "eval-preservation",
      "target": "process",
      "label": "contained requests and isolated grading with finite limits"
    },
    {
      "source": "eval-preservation",
      "target": "milestones",
      "label": "shipping guide feedback and optional edit advice"
    },
    {
      "source": "eval-preservation",
      "target": "project-readiness",
      "label": "session-bound callback and receipt observations"
    },
    {
      "source": "hook",
      "target": "command-invocations",
      "label": "qualify tool directory"
    },
    {
      "source": "parsers",
      "target": "command-invocations",
      "label": "read literal wrapper"
    },
    {
      "source": "eval-invocations",
      "target": "hook",
      "label": "explicit replay capture"
    },
    {
      "source": "eval-invocations",
      "target": "process",
      "label": "run actual commands"
    },
    {
      "source": "eval-invocations",
      "target": "milestones",
      "label": "inspect outcome"
    },
    {
      "source": "ep-hook",
      "target": "advice-delivery",
      "label": "record successful context flush"
    },
    {
      "source": "host-adapters",
      "target": "advice-delivery",
      "label": "collect and flush native context"
    },
    {
      "source": "advice-delivery",
      "target": "milestone-advice-state",
      "label": "bounded scope and recommendation hashes"
    },
    {
      "source": "project-readiness",
      "target": "advice-delivery",
      "label": "optional read-only native follow-up join"
    },
    {
      "source": "eval-advice-delivery",
      "target": "advice-delivery",
      "label": "replay / synthetic controls; not installed"
    },
    {
      "source": "eval-advice-delivery",
      "target": "process",
      "label": "actual passing, failing and interrupted checks"
    },
    {
      "source": "patch-cli",
      "target": "patch-bundle",
      "label": "build and render"
    },
    {
      "source": "patch-cli",
      "target": "portable-export",
      "label": "atomic output"
    },
    {
      "source": "patch-bundle",
      "target": "patch-identity",
      "label": "recheck identity"
    },
    {
      "source": "patch-bundle",
      "target": "portable-export",
      "label": "unchanged evidence report"
    },
    {
      "source": "patch-bundle",
      "target": "ledger",
      "label": "read scoped observations"
    },
    {
      "source": "patch-identity",
      "target": "process",
      "label": "bounded binary capture"
    },
    {
      "source": "patch-controls",
      "target": "patch-bundle",
      "label": "four outcome controls"
    },
    {
      "source": "patch-controls",
      "target": "parsers",
      "label": "real output receipts"
    },
    {
      "source": "patch-controls",
      "target": "process",
      "label": "actual bounded commands"
    },
    {
      "source": "patch-bundle",
      "target": "parsers",
      "label": "declared aggregate kinds"
    },
    {
      "source": "openapi-check",
      "target": "patch-identity",
      "label": "committed pair"
    },
    {
      "source": "openapi-check",
      "target": "contract-state",
      "label": "retain observations"
    },
    {
      "source": "openapi-check",
      "target": "process",
      "label": "bounded trusted checker"
    },
    {
      "source": "contract-report",
      "target": "contract-state",
      "label": "declared saved receipts"
    },
    {
      "source": "contract-report",
      "target": "openapi-check",
      "label": "read-only hash helper"
    },
    {
      "source": "patch-bundle",
      "target": "contract-report",
      "label": "fresh contract section"
    },
    {
      "source": "contract-cli",
      "target": "openapi-check",
      "label": "explicit check"
    },
    {
      "source": "contract-cli",
      "target": "portable-export",
      "label": "sanitized atomic export"
    },
    {
      "source": "openapi-controls",
      "target": "openapi-check",
      "label": "real producer outcomes"
    },
    {
      "source": "openapi-controls",
      "target": "contract-report",
      "label": "fresh/stale controls"
    },
    {
      "source": "oasdiff-setup",
      "target": "openapi-controls",
      "label": "pinned optional engine"
    },
    {
      "source": "contract-state",
      "target": "ledger",
      "label": "keep runtime state outside Git"
    },
    {
      "source": "contract-state",
      "target": "jobs",
      "label": "shared OS write lock"
    },
    {
      "source": "contract-state",
      "target": "host-adapters",
      "label": "atomic state writer"
    },
    {
      "source": "contract-cli",
      "target": "jobs",
      "label": "controlled ownership errors"
    },
    {
      "source": "openapi-controls",
      "target": "patch-bundle",
      "label": "saved evidence export"
    },
    {
      "source": "openapi-controls",
      "target": "runtime-provenance",
      "label": "source identity"
    },
    {
      "source": "patch-bundle",
      "target": "patch-impact",
      "label": "optional recommendations"
    },
    {
      "source": "patch-impact",
      "target": "impact-graph",
      "label": "fresh default scans and query"
    },
    {
      "source": "patch-impact",
      "target": "runtime-provenance",
      "label": "producer identity"
    },
    {
      "source": "patch-impact",
      "target": "patch-identity",
      "label": "bounded Git metadata"
    },
    {
      "source": "patch-impact",
      "target": "process",
      "label": "policy read limits"
    },
    {
      "source": "patch-impact",
      "target": "impact-query",
      "label": "candidate explanations"
    },
    {
      "source": "impact-query",
      "target": "portable-export",
      "label": "literal Markdown escaping"
    },
    {
      "source": "patch-cli",
      "target": "patch-plan",
      "label": "read-only plan"
    },
    {
      "source": "patch-cli",
      "target": "patch-execute",
      "label": "explicit request"
    },
    {
      "source": "patch-plan",
      "target": "patch-bundle",
      "label": "current exact inputs"
    },
    {
      "source": "patch-execute",
      "target": "patch-plan",
      "label": "preflight and recheck"
    },
    {
      "source": "patch-execute",
      "target": "process",
      "label": "bounded project commands"
    },
    {
      "source": "patch-execute",
      "target": "patch-execution-state",
      "label": "durable attempt"
    },
    {
      "source": "patch-bundle",
      "target": "patch-execution-state",
      "label": "fresh saved association"
    },
    {
      "source": "execution-controls",
      "target": "process",
      "label": "actual cleanup controls"
    },
    {
      "source": "github-cli",
      "target": "github-subject",
      "label": "strict declared context"
    },
    {
      "source": "github-cli",
      "target": "github-presentation",
      "label": "explicit fresh presentation"
    },
    {
      "source": "github-presentation",
      "target": "github-subject",
      "label": "exact requested subject"
    },
    {
      "source": "github-presentation",
      "target": "patch-bundle",
      "label": "unchanged existing evidence"
    },
    {
      "source": "github-presentation",
      "target": "portable-export",
      "label": "public keys and values"
    },
    {
      "source": "github-cli",
      "target": "github-actions",
      "label": "explicit summary and pinned upload"
    },
    {
      "source": "github-acceptance",
      "target": "github-cli",
      "label": "actual CLI and hosted transport"
    },
    {
      "source": "github-acceptance",
      "target": "github-presentation",
      "label": "states, hash and no rerun"
    },
    {
      "source": "github-acceptance",
      "target": "process",
      "label": "independent actual checks"
    },
    {
      "source": "github-actions",
      "target": "github-cli",
      "label": "validated download URL"
    },
    {
      "source": "input-cli",
      "target": "input-policy",
      "label": "literal declared labels"
    },
    {
      "source": "input-cli",
      "target": "input-approval",
      "label": "explicit bind only"
    },
    {
      "source": "input-cli",
      "target": "input-collection",
      "label": "read-only inspect"
    },
    {
      "source": "input-approval",
      "target": "input-policy",
      "label": "declared roots only"
    },
    {
      "source": "input-approval",
      "target": "input-bindings-state",
      "label": "private atomic approval"
    },
    {
      "source": "input-approval",
      "target": "jobs",
      "label": "shared state lock"
    },
    {
      "source": "input-approval",
      "target": "input-access",
      "label": "safe approval read"
    },
    {
      "source": "input-collection",
      "target": "input-policy",
      "label": "bounded declaration"
    },
    {
      "source": "input-collection",
      "target": "input-approval",
      "label": "local authority"
    },
    {
      "source": "input-collection",
      "target": "input-access",
      "label": "verify before bytes"
    },
    {
      "source": "input-collection",
      "target": "input-bytes",
      "label": "selected files and tree structure"
    },
    {
      "source": "input-collection",
      "target": "redact",
      "label": "portable public values"
    },
    {
      "source": "patch-execution-state",
      "target": "input-collection",
      "label": "required before/after input hash"
    },
    {
      "source": "patch-bundle",
      "target": "input-collection",
      "label": "fresh current collection"
    },
    {
      "source": "patch-bundle",
      "target": "input-access",
      "label": "safe new state guards"
    },
    {
      "source": "patch-plan",
      "target": "input-collection",
      "label": "incomplete captures defer"
    },
    {
      "source": "github-presentation",
      "target": "input-collection",
      "label": "current view separate from saved association"
    },
    {
      "source": "input-acceptance",
      "target": "input-collection",
      "label": "actual drift and incomplete control"
    },
    {
      "source": "input-acceptance",
      "target": "input-cli",
      "label": "explicit authority controls"
    },
    {
      "source": "input-acceptance",
      "target": "patch-execute",
      "label": "actual checks and counters"
    },
    {
      "source": "input-acceptance",
      "target": "github-presentation",
      "label": "read-only evidence export"
    },
    {
      "source": "github-acceptance",
      "target": "input-collection",
      "label": "selected dependency in hosted artifact"
    },
    {
      "source": "input-acceptance",
      "target": "runtime-provenance",
      "label": "observed producer identity"
    },
    {
      "source": "hook",
      "target": "input-native",
      "label": "identified before/after"
    },
    {
      "source": "input-native",
      "target": "input-attempt-state",
      "label": "bounded private state"
    },
    {
      "source": "input-native",
      "target": "input-collection",
      "label": "actual observations"
    },
    {
      "source": "input-native",
      "target": "input-receipts",
      "label": "optional metadata"
    },
    {
      "source": "verify",
      "target": "input-owned",
      "label": "owned observation"
    },
    {
      "source": "stress",
      "target": "input-owned",
      "label": "confirm and cache inputs"
    },
    {
      "source": "patch-execute",
      "target": "input-owned",
      "label": "shared receipt metadata"
    },
    {
      "source": "input-owned",
      "target": "input-collection",
      "label": "required selected bytes"
    },
    {
      "source": "input-owned",
      "target": "input-receipts",
      "label": "paired execution metadata"
    },
    {
      "source": "evidence",
      "target": "input-receipts",
      "label": "source and external freshness"
    },
    {
      "source": "milestones",
      "target": "input-receipts",
      "label": "cross-task qualification"
    },
    {
      "source": "portable-export",
      "target": "input-receipts",
      "label": "qualified public rows"
    },
    {
      "source": "input-session-acceptance",
      "target": "input-native",
      "label": "actual host-envelope controls"
    },
    {
      "source": "input-session-acceptance",
      "target": "input-owned",
      "label": "actual fault and recovery"
    },
    {
      "source": "input-scopes",
      "target": "input-collection",
      "label": "selected witness projections"
    },
    {
      "source": "input-receipts",
      "target": "input-scopes",
      "label": "scope-bound receipt qualification"
    },
    {
      "source": "input-native",
      "target": "input-scopes",
      "label": "persist before scope"
    },
    {
      "source": "input-owned",
      "target": "input-scopes",
      "label": "declared runner identity"
    },
    {
      "source": "input-shared",
      "target": "input-collection",
      "label": "opening and closing observations"
    },
    {
      "source": "portable-export",
      "target": "input-shared",
      "label": "independent source; shared external"
    },
    {
      "source": "input-shared",
      "target": "input-receipts",
      "label": "selective closing gaps"
    },
    {
      "source": "declared-checks",
      "target": "jobs",
      "label": "ownership and deadline"
    },
    {
      "source": "declared-checks",
      "target": "input-owned",
      "label": "paired selected inputs"
    },
    {
      "source": "declared-checks",
      "target": "parsers",
      "label": "exact aggregate receipts"
    },
    {
      "source": "declared-checks",
      "target": "evidence",
      "label": "source and context qualification"
    },
    {
      "source": "declared-checks",
      "target": "ledger",
      "label": "durable provisional and final records"
    },
    {
      "source": "declared-checks",
      "target": "process",
      "label": "contained real child"
    },
    {
      "source": "eval-preservation",
      "target": "declared-checks",
      "label": "explicit owned check adoption"
    },
    {
      "source": "eval-preservation",
      "target": "portable-export",
      "label": "redacted reviewer evidence"
    },
    {
      "source": "eval-preservation",
      "target": "patch-identity",
      "label": "separate committed subject eligibility"
    },
    {
      "source": "declared-batch",
      "target": "declared-checks",
      "label": "same per-property qualification"
    },
    {
      "source": "declared-batch",
      "target": "jobs",
      "label": "one owner and total deadline"
    },
    {
      "source": "declared-batch",
      "target": "ledger",
      "label": "independent receipts and incomplete selections"
    },
    {
      "source": "hook",
      "target": "declared-batch",
      "label": "explicit startup and no-edit invocation advice"
    },
    {
      "source": "eval-check-adoption",
      "target": "declared-batch",
      "label": "actual child outcomes and drift"
    },
    {
      "source": "eval-check-adoption",
      "target": "input-owned",
      "label": "independent selected inputs"
    },
    {
      "source": "eval-check-adoption",
      "target": "hook",
      "label": "synthetic native ingress and outer callbacks"
    }
  ]
};
