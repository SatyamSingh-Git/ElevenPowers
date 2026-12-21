"""Choose JavaScript repositories from a public npm ranking by the rule fixed before mining.

The npm side of `eval.heldout_source`: names in the ranking's order, kept when the source is on
GitHub under a permissive licence, holds one package, and is tested with a runner that
`eval.js_suite` reads. Every rejected name keeps its reason.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import urllib.error
import urllib.parse
import urllib.request

from .js_suite import command

PERMISSIVE = {'MIT', 'ISC', 'BSD-2-CLAUSE', 'BSD-3-CLAUSE', 'APACHE-2.0', '0BSD'}
GITHUB = re.compile(r'(?:github\.com[/:]|^github:|^)([\w.-]+)/([\w.-]+?)(?:\.git)?(?:[#/].*)?$')


def _repo(metadata):
    found = metadata.get('repository') or ''
    url = found.get('url', '') if isinstance(found, dict) else found
    match = re.search(GITHUB.pattern, url[url.index('github.com'):] if 'github.com' in url else url)
    return f'https://github.com/{match[1]}/{match[2]}' if match else ''


def _permissive(licence):
    if not isinstance(licence, str) or not licence:
        return False
    return all(any(choice.strip(' ()').upper() in PERMISSIVE for choice in re.split(r'\bOR\b', term))
               for term in re.split(r'\bAND\b', licence))


def _verdict(name, metadata, root):
    found = metadata(name)
    if not found:
        return {'reason': 'metadata unavailable'}
    repo = _repo(found)
    if not repo:
        return {'reason': 'no GitHub source'}
    if not _permissive(found.get('license')):
        return {'repo': repo, 'reason': 'licence not permissive'}
    package = root(repo)
    if not package:
        return {'repo': repo, 'reason': 'no package.json at the repository root'}
    if package.get('workspaces') or package.get('name') != name:
        return {'repo': repo, 'reason': 'more than one package'}
    chosen = command(package)
    if not chosen:
        return {'repo': repo, 'reason': 'test script uses none of the four runners'}
    return {'repo': repo, 'verdict': 'accepted', 'reason': 'kept', 'runner': chosen[0]}


def select(names, metadata, root):
    with ThreadPoolExecutor(16) as pool:
        found = list(pool.map(lambda name: _verdict(name, metadata, root), names))
    return [{'project': name, 'rank': rank, 'repo': '', 'verdict': 'rejected', **value}
            for rank, (name, value) in enumerate(zip(names, found), 1)]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ranking', type=Path, required=True, help="npm-high-impact's lib/top-download.js")
    parser.add_argument('--limit', type=int, default=600)
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    raw = args.ranking.read_bytes()
    hashes = {}

    def fetch(url):
        for _ in range(3):
            try:
                with urllib.request.urlopen(url, timeout=30) as response:
                    body = response.read()
                hashes[url] = hashlib.sha256(body).hexdigest()
                return json.loads(body)
            except urllib.error.HTTPError as error:
                if error.code == 404:
                    return None
            except (urllib.error.URLError, TimeoutError):
                pass
        return None

    names = re.findall(r"^  '([^']+)',?$", raw.decode('utf-8'), re.M)[:args.limit]
    rows = select(names, lambda name: fetch(f"https://registry.npmjs.org/{urllib.parse.quote(name, safe='@')}/latest"),
                  lambda repo: fetch(repo.replace('github.com', 'raw.githubusercontent.com') + '/HEAD/package.json'))
    accepted = [row for row in rows if row['verdict'] == 'accepted']
    value = {'schema': 1, 'ranking_sha256': hashlib.sha256(raw).hexdigest(), 'limit': args.limit,
             'accepted': len(accepted), 'rows': rows, 'fetched_sha256': dict(sorted(hashes.items()))}
    args.out.write_text(json.dumps(value, indent=1) + '\n', encoding='utf-8')
    print(len(accepted), 'accepted of', len(rows))


if __name__ == '__main__':
    main()
