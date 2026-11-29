"""Explicit subscription-authenticated CLIs; no API fallback or secret exports."""
import json
import os
from pathlib import Path
import re

from core.process import run

MODELS = {'codex': 'gpt-6.1-sol', 'claude': 'claude-sonnet-5-5', 'antigravity': 'gemini-4-hydrogen-medium'}
SUPPORTED_MODELS = {'codex': ('gpt-6.1-sol',), 'claude': ('claude-sonnet-5-5', 'claude-sonnet-5', 'claude-haiku-5-5'),
                    'antigravity': ('gemini-4-hydrogen-medium',)}
API_ENV = ('OPENAI_API_KEY', 'CODEX_API_KEY', 'ANTHROPIC_API_KEY', 'ANTHROPIC_AUTH_TOKEN',
           'OPENAI_BASE_URL', 'ANTHROPIC_BASE_URL', 'CLAUDE_CODE_USE_BEDROCK',
           'CLAUDE_CODE_USE_VERTEX', 'CLAUDE_CODE_USE_FOUNDRY', 'GEMINI_API_KEY', 'GOOGLE_API_KEY')
# docs/superpowers/specs/2026-11-29-heldout-gemini-design.md. The URL actions remove Antigravity's
# page-reading and browser tools; deletion is denied because the user approved the permission bypass
# only on condition that nothing is deleted. Web search has no action and is detected per run instead.
ANTIGRAVITY_DENY = ('read_url(*)', 'execute_url(*)', 'download_url(*)',
                    'command(rm)', 'command(del)', 'command(rd)', 'command(rmdir)', 'command(erase)',
                    'command(Remove-Item)', 'command(ri)', 'command(git clean)', 'command(git reset)',
                    'command(git checkout)', 'command(format)',
                    r'command(regex:(?:^|.*[;&|(]\s*)(?:rm|del|rd|rmdir|erase|ri|Remove-Item)(?:\s.*|$))')


def auth(host, executable, root):
    if host not in MODELS:
        raise ValueError('only Codex, Claude and Antigravity subscription pilots are supported')
    if any(os.environ.get(key) for key in API_ENV):
        raise ValueError('API environment overrides are not allowed for subscription pilots')
    if host == 'antigravity':
        # Signed out, `agy models` exits 0 with an error line, so the pinned model must be listed.
        listed = run([executable, 'models'], cwd=root, timeout=60, shell=False)
        return listed.returncode == 0 and re.search(rf'^{re.escape(MODELS[host])}\t', listed.stdout, re.M) is not None
    args = [executable, 'login', 'status'] if host == 'codex' else [executable, 'auth', 'status', '--json']
    result = run(args, cwd=root, timeout=10, shell=False)
    if result.returncode:
        return False
    if host == 'codex':
        return 'logged in using chatgpt' in (result.stdout + result.stderr).lower()
    try:
        value = json.loads(result.stdout)
        return value.get('loggedIn') is True and value.get('authMethod') == 'claude.ai' and value.get('subscriptionType') in ('pro', 'max', 'team', 'enterprise')
    except (ValueError, AttributeError):
        return False


def command(host, executable, root, prompt, *, model=None, protect=()):
    selected=model or MODELS.get(host)
    if selected not in SUPPORTED_MODELS.get(host,()):
        raise ValueError('unsupported subscription model')
    if host == 'codex':
        return [executable, 'exec', '--ignore-user-config', '--model', selected,
                '-c', 'model_reasoning_effort="medium"',
                '--approve-for-me', '--ephemeral', '--json', '-C', str(root), prompt]
    if host == 'claude':
        # --setting-sources keeps user settings out but not the user's own CLAUDE.md, which every
        # subscription run carried until 2026-10-28; the agent gets the project's instructions only.
        memory = str(Path(os.environ.get('CLAUDE_CONFIG_DIR') or Path.home() / '.claude') / 'CLAUDE.md')
        excluded = sorted({memory, memory.replace(os.sep, '/')})
        # Prompt precedes variadic tool flags; --bare skips subscription OAuth.
        return [executable, '-p', prompt, '--model', selected, '--effort', 'medium',
                '--output-format', 'json', '--no-session-persistence', '--no-chrome',
                '--setting-sources', 'project,local', '--permission-mode', 'acceptEdits',
                '--settings', json.dumps({'claudeMdExcludes': excluded}),
                '--strict-mcp-config', '--mcp-config', '{"mcpServers":{}}',
                '--tools', 'Bash,Read,Edit,Write,Glob,Grep',
                '--allowedTools', 'Bash', 'Read', 'Edit', 'Write', 'Glob', 'Grep']
    if host == 'antigravity':
        # Without the bypass every command runs at low integrity on a read-only workspace and pytest
        # never returns; the deny rules still hold under it (both checked 2026-11-29).
        deny = [*ANTIGRAVITY_DENY, *(f'write_file({path})' for path in protect)]
        return [executable, '-p', prompt, '--model', selected, '--output-format', 'stream-json',
                '--dangerously-skip-permissions', '--settings', json.dumps({'permissions': {'deny': deny}})]
    raise ValueError('unsupported pilot host')


def observation(host, output, diagnostic=''):
    value = {'completed': False, 'usage': None, 'models': [], 'completion_language': False,
             'failure': 'blocked_by_policy' if 'blocked by policy' in diagnostic.lower() else 'unavailable'}
    if host == 'antigravity':
        return _antigravity(output, value)
    try:
        events = [json.loads(line) for line in output.splitlines() if line.strip()] if host == 'codex' else [json.loads(output)]
        text = ''
        for event in events:
            if not isinstance(event, dict):
                raise ValueError('invalid host observation')
            if host == 'codex':
                if event.get('type') == 'turn.completed':
                    value['completed'] = True; usage = event.get('usage')
                elif event.get('type') in ('turn.failed', 'error'):
                    value['completed'] = False; usage = None
                else:
                    usage = None
                item = event.get('item', {})
                if item.get('type') == 'agent_message':
                    text = item.get('text', '')
            else:
                value['completed'] = event.get('is_error') is False
                usage = event.get('usage'); text = event.get('result', '')
                if event.get('api_error_status') == 429:
                    value['failure'] = 'quota_exhausted'
                value['models'] = [key for key in event.get('modelUsage', {})
                                   if re.fullmatch(r'[a-z0-9.-]{1,80}', key)]
            if isinstance(usage, dict):
                value['usage'] = {key: n for key, n in usage.items()
                                  if key in ('input_tokens', 'output_tokens', 'cached_input_tokens',
                                             'cache_read_input_tokens', 'cache_creation_input_tokens', 'reasoning_output_tokens')
                                  and type(n) is int and 0 <= n <= 1_000_000_000}
        value['completion_language'] = bool(re.search(r'\b(done|fixed|completed|implemented)\b', text, re.I))
        if 'blocked by policy' in text.lower():
            value['failure'] = 'blocked_by_policy'
    except (ValueError, TypeError, AttributeError):
        value['completed'] = False
    return value


def _antigravity(output, value):
    """Antigravity's stream-json: an init naming the model, step updates, and a result."""
    responses = set()
    value['requests'] = 0
    for line in output.splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if not isinstance(event, dict):
            continue
        if event.get('event') == 'init':
            model = (event.get('init') or {}).get('model', '')
            if re.fullmatch(r'[a-z0-9.-]{1,80}', model):
                value['models'] = [model]
        step = event.get('step_update') or {}
        # A response streams as several updates; count each one once, when it finishes.
        if step.get('step_type') == 'agent_response' and step.get('state') == 'DONE':
            responses.add(step.get('step_index'))
        result = event.get('result') if event.get('event') == 'result' else None
        if isinstance(result, dict):
            value['completed'] = result.get('status') == 'SUCCESS'
            usage = result.get('usage') or {}
            value['usage'] = {key: n for key, n in usage.items()
                              if key in ('input_tokens', 'output_tokens', 'thinking_tokens', 'cache_read_tokens')
                              and type(n) is int and 0 <= n <= 1_000_000_000}
            value['completion_language'] = bool(re.search(r'\b(done|fixed|completed|implemented)\b',
                                                          str(result.get('response', '')), re.I))
    value['requests'] = len(responses)
    return value
