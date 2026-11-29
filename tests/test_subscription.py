import json
from types import SimpleNamespace

import pytest

from eval import subscription


def test_exact_models_and_equal_effort_no_bypass(tmp_path):
    for host, model in [('codex', 'gpt-6.1-sol'), ('claude', 'claude-sonnet-5-5')]:
        args = subscription.command(host, 'host.exe', tmp_path, 'PROMPT')
        assert model in args and 'medium' in str(args)
        assert not any('bypass' in arg or arg == '--bare' for arg in args)
        assert 'PROMPT' in args
    assert '--approve-for-me' in subscription.command('codex', 'host.exe', tmp_path, 'PROMPT')
    assert '--sandbox' not in subscription.command('codex', 'host.exe', tmp_path, 'PROMPT')
    assert 'project,local' in subscription.command('claude', 'host.exe', tmp_path, 'PROMPT')


def test_the_users_own_claude_md_is_excluded_wherever_the_config_lives(monkeypatch, tmp_path):
    monkeypatch.delenv('CLAUDE_CONFIG_DIR', raising=False)
    monkeypatch.setattr(subscription.Path, 'home', lambda: tmp_path / 'home')
    args = subscription.command('claude', 'host.exe', tmp_path, 'PROMPT')
    excluded = json.loads(args[args.index('--settings') + 1])['claudeMdExcludes']
    assert str(tmp_path / 'home' / '.claude' / 'CLAUDE.md') in excluded
    assert args.index('--settings') < args.index('--allowedTools')
    monkeypatch.setenv('CLAUDE_CONFIG_DIR', str(tmp_path / 'elsewhere'))
    args = subscription.command('claude', 'host.exe', tmp_path, 'PROMPT')
    excluded = json.loads(args[args.index('--settings') + 1])['claudeMdExcludes']
    assert str(tmp_path / 'elsewhere' / 'CLAUDE.md') in excluded
    assert not any('home' in path for path in excluded)


def test_subscription_auth_and_api_refusal(monkeypatch, tmp_path):
    monkeypatch.setattr(subscription, 'run', lambda *a, **k: SimpleNamespace(returncode=0, stdout='Logged in using ChatGPT', stderr=''))
    monkeypatch.setattr(subscription.os, 'environ', {})
    assert subscription.auth('codex', 'host', tmp_path)
    monkeypatch.setattr(subscription.os, 'environ', {'OPENAI_API_KEY': 'private'})
    with pytest.raises(ValueError, match='API'):
        subscription.auth('codex', 'host', tmp_path)
    monkeypatch.setattr(subscription.os, 'environ', {})
    monkeypatch.setattr(subscription, 'run', lambda *a, **k: SimpleNamespace(returncode=0, stdout=json.dumps({'loggedIn': True, 'authMethod': 'claude.ai', 'subscriptionType': 'max', 'private': 'secret'}), stderr=''))
    assert subscription.auth('claude', 'host', tmp_path)
    monkeypatch.setattr(subscription, 'run', lambda *a, **k: SimpleNamespace(returncode=0, stdout='API key', stderr=''))
    assert not subscription.auth('codex', 'host', tmp_path)


def test_usage_unavailable_and_error_not_completion():
    assert subscription.observation('codex', '')['completed'] is False
    codex = '\n'.join(json.dumps(x) for x in [
        {'type': 'item.completed', 'item': {'type': 'agent_message', 'text': 'private'}},
        {'type': 'turn.completed', 'usage': {'input_tokens': 3, 'output_tokens': 4}}])
    value = subscription.observation('codex', codex)
    assert value['completed'] and value['usage']['input_tokens'] == 3
    assert 'private' not in str(value)
    assert not subscription.observation('claude', '{"is_error": true, "result": "private"}')['completed']


def test_antigravity_runs_pinned_unattended_and_denied_the_web_writes_elsewhere_and_deletion(tmp_path):
    args = subscription.command('antigravity', 'agy.exe', tmp_path, 'PROMPT', protect=('C:\\', 'E:\\repo'))
    assert args[:3] == ['agy.exe', '-p', 'PROMPT']
    assert args[args.index('--model') + 1] == 'gemini-4-hydrogen-medium'
    assert args[args.index('--output-format') + 1] == 'stream-json'
    assert '--dangerously-skip-permissions' in args
    deny = json.loads(args[args.index('--settings') + 1])['permissions']['deny']
    assert {'read_url(*)', 'execute_url(*)', 'download_url(*)', 'write_file(C:\\)', 'write_file(E:\\repo)',
            'command(rm)', 'command(del)', 'command(Remove-Item)', 'command(git clean)'} <= set(deny)
    with pytest.raises(ValueError, match='model'):
        subscription.command('antigravity', 'agy.exe', tmp_path, 'PROMPT', model='gemini-3.8-flash-medium')


def test_antigravity_auth_needs_the_pinned_model_listed_and_no_api_key(monkeypatch, tmp_path):
    monkeypatch.setattr(subscription.os, 'environ', {})
    listed = 'gemini-4-hydrogen-high\tGemini 4 Hydrogen (High)\ngemini-4-hydrogen-medium\tGemini 4 Hydrogen (Medium)\n'
    monkeypatch.setattr(subscription, 'run', lambda *a, **k: SimpleNamespace(returncode=0, stdout=listed, stderr=''))
    assert subscription.auth('antigravity', 'agy', tmp_path)
    # Signed out, `agy models` still exits 0.
    signed_out = 'Error: Please sign in to view available models. Launch the CLI without arguments to sign in.\n'
    monkeypatch.setattr(subscription, 'run', lambda *a, **k: SimpleNamespace(returncode=0, stdout=signed_out, stderr=''))
    assert not subscription.auth('antigravity', 'agy', tmp_path)
    monkeypatch.setattr(subscription, 'run', lambda *a, **k: SimpleNamespace(returncode=0, stdout=listed, stderr=''))
    monkeypatch.setattr(subscription.os, 'environ', {'GEMINI_API_KEY': 'private'})
    with pytest.raises(ValueError, match='API'):
        subscription.auth('antigravity', 'agy', tmp_path)


# The shapes Antigravity CLI 1.5.20 printed on 2026-11-29 (docs/validation/2026-11-29-antigravity-qualification.md).
AGY_RUN = [
    {'event': 'init', 'conversation_id': 'c', 'init': {'model': 'gemini-4-hydrogen-medium', 'cwd': 'w',
                                                      'tools': ['run_command'], 'permission_mode': 'always-proceed'}},
    {'event': 'step_update', 'step_update': {'conversation_id': 'c', 'step_index': 0, 'state': 'DONE',
                                             'step_type': 'user_input'}},
    {'event': 'step_update', 'step_update': {'step_index': 1, 'state': 'ACTIVE', 'step_type': 'agent_response',
                                             'text_delta': 'Fix'}},
    {'event': 'step_update', 'step_update': {'step_index': 1, 'state': 'DONE', 'step_type': 'agent_response',
                                             'usage': {'input_tokens': 10, 'output_tokens': 2, 'thinking_tokens': 1,
                                                       'cache_read_tokens': 0, 'total_tokens': 12}}},
    {'event': 'step_update', 'step_update': {'step_index': 2, 'state': 'DONE', 'step_type': 'tool',
                                             'tool_name': 'run_command',
                                             'tool_info': {'name': 'run_command',
                                                           'parameters': {'CommandLine': 'python -m pytest -q'},
                                                           'output': 'Command exited with code 0.'}}},
    {'event': 'step_update', 'step_update': {'step_index': 3, 'state': 'DONE', 'step_type': 'agent_response',
                                             'usage': {'input_tokens': 20, 'output_tokens': 4, 'thinking_tokens': 2,
                                                       'cache_read_tokens': 5, 'total_tokens': 24}}},
    {'event': 'result', 'result': {'conversation_id': 'c', 'status': 'SUCCESS', 'response': 'Fixed it.',
                                   'duration_seconds': 13.0, 'num_turns': 1,
                                   'usage': {'input_tokens': 30, 'output_tokens': 6, 'thinking_tokens': 3,
                                             'cache_read_tokens': 5, 'total_tokens': 36}}}]


def test_antigravity_observation_reads_the_model_completion_usage_and_requests():
    value = subscription.observation('antigravity', '\n'.join(json.dumps(e) for e in AGY_RUN))
    assert value['completed'] and value['models'] == ['gemini-4-hydrogen-medium'] and value['requests'] == 2
    assert value['usage'] == {'input_tokens': 30, 'output_tokens': 6, 'thinking_tokens': 3, 'cache_read_tokens': 5}
    assert value['completion_language']
    unfinished = [*AGY_RUN[:-1], {'event': 'result', 'result': {'status': 'SUCCESS', 'response': 'It was prefixed.'}}]
    assert not subscription.observation('antigravity', '\n'.join(json.dumps(e) for e in unfinished))['completion_language']
    failed = [*AGY_RUN[:-1], {'event': 'result', 'result': {'status': 'ERROR', 'response': 'quota'}}]
    assert not subscription.observation('antigravity', '\n'.join(json.dumps(e) for e in failed))['completed']
    refused = subscription.observation('antigravity', json.dumps(AGY_RUN[0]))
    assert not refused['completed'] and refused['requests'] == 0


def test_observed_quota_and_policy_failures_remain_explicit():
    quota = '{"is_error":true,"api_error_status":429,"result":"weekly limit","modelUsage":{}}'
    assert subscription.observation('claude', quota)['failure'] == 'quota_exhausted'
    assert subscription.observation('codex', '', 'rejected: blocked by policy')['failure'] == 'blocked_by_policy'
