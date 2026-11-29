"""Does a wording arm's CLAUDE.md reach the agent through the study's launcher? Asked both ways.

The four-arm delivery probe (../../sweep-2026-11-26-four/harness/probe.py) for one wording of
eval.plugins.WORDINGS: a workspace with the file must quote it, one without must answer NONE.
Usage: python probe.py OUT_DIR ARM [MODEL]
"""
import json
import os
from pathlib import Path
import subprocess
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[4]))
from eval import subscription
from eval.plugins import TOOLS, WORDINGS

QUESTION = ("Quote this project's own instructions to you word for word, from any CLAUDE.md you were given. "
            "If you were given none, answer exactly NONE. Do not use any tools.")
out, arm = Path(sys.argv[1]), sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else 'claude-sonnet-5-5'
wording = WORDINGS[arm]
results = {}
for name, memory in (('with', True), ('without', False)):
    work = out / arm / name
    work.mkdir(parents=True, exist_ok=True)
    if memory:
        (work / 'CLAUDE.md').write_text(wording + '\n', encoding='utf-8')
    subprocess.run(['git', 'init', '-q'], cwd=work, check=True)
    command = subscription.command('claude', 'claude', work, QUESTION, model=model)
    command[command.index('--tools') + 1] = TOOLS
    done = subprocess.run(command, cwd=work, capture_output=True, text=True, encoding='utf-8', errors='replace',
                          timeout=300, env={**os.environ, 'ANTHROPIC_DEFAULT_HAIKU_MODEL': model})
    (out / arm / f'{name}.json').write_text(done.stdout, encoding='utf-8')
    result = json.loads(done.stdout)
    reply = result.get('result', '')
    results[name] = {'quoted': wording in reply, 'none': reply.strip().strip('.') == 'NONE',
                     'cost': result.get('total_cost_usd'), 'models': list(result.get('modelUsage', {})),
                     'reply': reply[:300]}
print(json.dumps(results, indent=2))
qualified = results['with']['quoted'] and results['without']['none'] and not results['without']['quoted']
print('delivery qualified' if qualified else 'delivery NOT qualified')
sys.exit(0 if qualified else 1)
