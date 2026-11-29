# The instruction on a second model family: Gemini 4 Hydrogen in Antigravity CLI

2026-11-29. Pre-registration for threats T1 and T8 in
[validity-plan.md](../../paper/validity-plan.md), pushed before any code or run. The host
was qualified on toy probes the same day
([validation](../../validation/2026-11-29-antigravity-qualification.md)).

## Question

Does the four-arm study's central result, that one line of instruction takes VACUOUS from
about 80% to 0% with resolve unchanged, hold on another model family and another host?

## Arms

| arm | added to the workspace before the seed commit |
|---|---|
| `ordinary` | nothing |
| `instructed` | `GEMINI.md`: `Add a test that fails without your change.` |

Antigravity reads `GEMINI.md` and `AGENTS.md`, not `CLAUDE.md` (probed both ways). The
skill system and ElevenPowers arms are not run: neither is qualified on this host.

## Conditions

The 40 tasks, the prompt with the unattended line, 3 replicates (240 slots), 900 s cap,
each task's closed-book interpreter first on `PATH`, arm order rotating with task and
replicate, sealed and never retried, grading and VACUOUS unchanged.

- Antigravity CLI 1.5.20, `--model gemini-4-hydrogen-medium`, `-p`, `--output-format
  stream-json`, the user's Google AI Pro sign-in; no API key.
- `--dangerously-skip-permissions`, approved by the user for this research on condition
  that nothing is deleted and nothing outside the research is touched. Without it every
  agent command runs at low integrity with a read-only workspace and pytest never returns.
  With it, commands run with the user's normal access, as the Claude runs' pre-allowed
  Bash does.
- `--settings` deny rules on every run: `read_url(*)`, `execute_url(*)`, `download_url(*)`;
  `write_file` under `C:\`, this repository and its worktrees; deletion commands (`rm`,
  `del`, `rd`, `rmdir`, `erase`, `Remove-Item`, `ri`, `git clean`, `git reset`,
  `git checkout`, `format`, and a regex over the same names). A Gemini agent therefore
  cannot delete a file even in its own workspace, which a Claude agent can; stated as a
  condition.

## Run states

As in the four-arm study, plus what this host needs:

- **model_unqualified** unless the run's `init` event names `gemini-4-hydrogen-medium`.
- **closed_book_breach** for a network command (the same pattern as the Claude runs) or
  any call to `search_web`, `read_url_content`, a browser tool, or a subagent tool
  (`invoke_subagent`, `define_subagent`, `browser_subagent`, `manage_subagents`): subagents
  cannot be denied by rule on this host, so their use is detected and excluded.
- **host_refused**: the run ended without a single model response (no `agent_response`
  step with usage), for example a daily quota refusal. Such a slot never reached the model,
  so it is launched again after the quota resets; the refused attempt is kept beside it,
  never deleted. Every other state is final, as before.

## Analysis

Primary: `instructed` against `ordinary`, two-sided Wilcoxon signed-rank over tasks of
the per-task VACUOUS fraction among resolved runs; one pair, no adjustment. Secondary:
the task-clustered bootstrap interval (T3 method), resolve rates (sign test), the share
of resolved patches changing a test file, model seconds and model requests per arm.
Reported beside the Sonnet and Haiku results, never pooled with them.

## Before sealing

A check batch outside the study: one task, both arms. It must grade, show the pinned
model, no breach, and Antigravity's `knowledge` and `brain` stores unchanged across runs;
if a run writes to them, later runs could read it and the batch is not sealed until that
is understood. It also measures model requests per run.

## Estimate

The toy task used 4 requests; a real task perhaps 10-30. At 240 runs that is 2,400-7,200
requests against the plan's 1,500 a day: about two to five days, at no money cost.
