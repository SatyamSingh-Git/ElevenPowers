# Antigravity CLI as a second host: qualification, 2026-11-29

For threat T1/T8 in [validity-plan.md](../paper/validity-plan.md): can the held-out
study run on a second model family? Gemini CLI was replaced by Antigravity CLI on
2026-06-18; `agy` 1.5.20 was installed, and the user signed in with a Google AI Pro
account. Every finding below comes from running the binary; about 40 model requests
were spent, all on scratch folders, none on a task.

## What works

- **Headless runs.** `agy -p ... --model gemini-4-hydrogen-medium --output-format stream-json`
  gives an `init` event naming the model, one `step_update` per step (tool calls with
  their parameters and output), and a `result` with token usage. No dollar cost; the
  plan's daily request quota applies.
- **Models offered:** `gemini-4-hydrogen-{low,medium,high,xhigh}`, `gemini-3.8-flash-*`,
  and three non-Gemini models.
- **Instruction files, both ways.** No file: the agent answers `NONE`. With `GEMINI.md`,
  `AGENTS.md` and `CLAUDE.md` present it quotes the first two, not `CLAUDE.md`.
  `~/.gemini/GEMINI.md` is empty, so no user instructions reach a run.
- **Closed book, partly.** `--settings` with
  `{"permissions": {"deny": ["read_url(*)", "execute_url(*)", "download_url(*)"]}}`
  removed URL reading ("only `search_web` is declared"). `search_web` has no permission
  action, so its use would have to be detected per run and the run excluded. The `init`
  tool list does not reflect deny rules.
- **Unattended edits.** File reads and edits ran without approval in the default mode
  (`--mode auto` is "not available for this account").

## What blocks it

Every `os.mkdir` from a command the agent runs is refused with `PermissionError`
(WinError 5), in a fresh folder on either drive, plain or mode `0o700`, while
`os.access(".", os.W_OK)` reports the folder writable. The same script outside the agent
creates both directories. Antigravity sets `PYTHONPATH=~/.gemini/sandbox/python`,
whose `sitecustomize.py` says it exists for "a Windows sandbox", so commands appear to
run sandboxed; `"enableTerminalSandbox": false` in `--settings` changed nothing.

The consequence was found the hard way. On Windows `tempfile.mkdtemp` retries a
`PermissionError` while the folder looks writable, up to `os.TMP_MAX` (about 2^31) times.
pytest's cache writer calls it at session end, so an agent's `python -m pytest -q`
passes its tests and then spins: one probe used 134 s of CPU before it was stopped, two
more never returned within 150 s. A watchdog run (`faulthandler.dump_traceback_later`)
showed the stack ending in `tempfile.mkdtemp` from `_pytest/cacheprovider.py`.
`pytest --version` and a 3-second `python -c` both returned normally.

Any comparison run this way would differ from the Claude runs in the host's file system,
not only in the model: every pytest run by the agent would hang, and every test that
creates a directory would fail for the agent while passing in grading.

## The mechanism

A diagnostic run directly and through the agent (`whoami /groups`, file and folder
creation, `icacls .`):

| | direct | agent command |
|---|---|---|
| integrity level | Medium | **Low** |
| create a file in the workspace | ok | denied (Errno 13) |
| create a folder in the workspace | ok | denied (WinError 5) |
| create a folder in the user's TEMP | ok | ok |

Antigravity adds an ACE for a capability SID (`S-1-15-3-1024-...`) to the workspace with
`(S,X)` only: traverse, not write. Commands run at low integrity, so Windows' no-write-up
rule refuses every write to a normal folder whatever its DACL says; `os.access` reads only
the DACL, which is why `mkdtemp` keeps retrying. For comparison, Codex's sandbox grants its
group `(M)` on the same repository.

Unchanged under each of: `"enableTerminalSandbox": false`; `"toolPermission":
"proceed-in-sandbox"` (the `init` event confirmed the mode); the folder added to
`trustedWorkspaces` for the session; and a folder inside the one workspace the user had
trusted. The Claude runs, by contrast, use `--permission-mode acceptEdits` with Bash
pre-allowed: their commands run with the user's normal access.

## With `--dangerously-skip-permissions` (user-approved for these probes)

The user allowed the flag on the condition that nothing is deleted and nothing is done
outside this research. Every probe below ran with deny rules for URL tools, writes to
`C:\` and to this repository, and deletion commands (`rm`, `del`, `rd`, `rmdir`, `erase`,
`Remove-Item`, `git clean/reset/checkout`, `format`, and a regex over the same names).

- **Identity:** the `init` event reports `always-proceed`; the agent's command ran at
  **Medium** integrity and created a file and a folder in its workspace. It made exactly
  one tool call, the one asked for.
- **Deny rules hold under the flag, both ways.** With `command(whoami)` and a
  `write_file(...\forbidden)` rule added, the agent was asked to do both: each was refused
  ("Matches user-configured deny rule"), and the folder stayed empty. The deletion rules
  were not tested by attempting a deletion; they are a precaution, not a verified control.
- **The toy task:** read, edit, `python -m pytest -q` returned in 1.9 s with `1 passed`;
  13 s and 4 model requests in all.
- Before and after each probe, `git status` of this repository was identical.

## Status

Qualified on toy probes only. Before a sealed batch: harness support in
`eval/subscription.py` and `eval/heldout_run.py` (sealed by the Haiku batch until it
finishes), per-run detection of `search_web` and network commands, quota-refused runs
recorded as not started, a pre-registration, and a check batch on real tasks, which also
measures requests per run against the plan's daily quota.
