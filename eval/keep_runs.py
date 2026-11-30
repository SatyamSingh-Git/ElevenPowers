"""Copy a sealed batch's per-run records for keeping and publishing, byte for byte but for the user's name.

Each slot's `patch.diff`, `native.jsonl` and `result.json`, its driver log, and the runtime's JSON
records under `work/.elevenpowers/`: hook output never reaches native.jsonl, so the ledger is the only
record of what ElevenPowers told the agent. The rest of the work tree is rebuildable and left out.
The copy is made in bytes: a text-mode
copy on Windows rewrote every line ending as CRLF, and 198 of the four-arm sweep's 480 patches hold
real carriage returns that such a copy cannot give back. The name is replaced wherever it occurs,
in any case, inside paths and longer words too, because a name left in one escaped path is a leak.
"""
import argparse
from pathlib import Path
import re

FILES = ('patch.diff', 'native.jsonl', 'result.json')


def keep(batch, out, name):
    pattern = re.compile(re.escape(name.encode()), re.IGNORECASE)
    altered = 0
    for folder in sorted(p for p in Path(batch).iterdir() if p.is_dir()):
        sources = [folder / file for file in FILES if (folder / file).exists()]
        sources += sorted((folder / 'work' / '.elevenpowers').glob('*.json'))
        log = folder.with_name(folder.name + '.log')
        sources += [log] if log.exists() else []
        for source in sources:
            data = source.read_bytes()
            scrubbed = pattern.sub(b'user', data)
            altered += scrubbed != data
            target = Path(out) / source.relative_to(batch)
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(scrubbed)
    return altered


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--batch', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    # The user's name is this machine's home folder name, so it is never written into the repository.
    print(keep(args.batch, args.out, Path.home().name), 'files had the name replaced')


if __name__ == '__main__':
    main()
