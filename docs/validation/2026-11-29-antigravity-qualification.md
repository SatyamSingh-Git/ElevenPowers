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

## Status

Not qualified. Open: whether the sandbox can be turned off for a headless session by
another setting or value. Until it can, the second-host replication is not run, and T8
stays a stated limit.
