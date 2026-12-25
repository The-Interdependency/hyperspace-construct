#!/usr/bin/env python3
"""Emit one spatial .gnl per witnessed construction, using the local spelling layer."""
import argparse
import base64
import json
from pathlib import Path
import subprocess
import sys
import tarfile

import corpus
import morphology as morph

ROOT = Path(__file__).resolve().parents[1]
ENGLISH = ROOT / 'English'
DEMOS = (
    ('running', 'run', '-ing', False),
    ('happiness', 'happy', '-ness', False),
    ('reductionism', 'reduction', '-ism', False),
    ('unendurability', 'endurability', 'un-', False),
    ('making', 'make', '-ing', False),
    ('co-operate', 'operate', 'co-', False),
    ('dying', 'die', '-ing', True),
)


def source_records(patches):
    """Read only requested records from the checksum-verified native archive."""
    wanted = {' .gnl'}
    for patch in patches:
        for logical in (patch['root_reference'], patch['affix_reference'],
                        *(s['reference'] for s in patch['ordered_segments'])):
            spelling = logical[:-4]
            wanted.add(corpus.encoded_name(spelling))
            wanted.update(corpus.encoded_name(c) for c in spelling)
    # The three seed sequences may reference non-glyph children, recursively.
    seed = json.loads(morph.read_file(ENGLISH, 'gonols/seed.json'))
    sequences = {s['glyphs'] + '.gnl': s['references'] for s in seed['sequences']}
    pending = list(wanted)
    while pending:
        for ref in sequences.get(pending.pop(), ()):
            if ref not in wanted:
                wanted.add(ref)
                pending.append(ref)
                wanted.update(corpus.encoded_name(c) for c in ref[:-4])
    records = {}
    with corpus.SafeDirectory(ENGLISH / 'gonols/bundle') as directory:
        manifest = json.loads(directory.read('corpus-manifest.json'))
        with corpus.archive_reader(directory, manifest) as stream:
            with tarfile.open(fileobj=stream, mode='r|gz') as archive:
                for member in archive:
                    if member.name in wanted:
                        if not member.isfile():
                            raise ValueError('Expected regular catalog member')
                        records[member.name] = archive.extractfile(member).read()
                        wanted.remove(member.name)
                    archive.members.clear()
                    if not wanted:
                        break
    return {k: base64.b64encode(v).decode('ascii') for k, v in records.items()}


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--demo', action='store_true')
    p.add_argument('--root')
    p.add_argument('--affix')
    p.add_argument('--target')
    p.add_argument('--wide', action='store_true')
    p.add_argument('--base-gnl', type=Path, help='use this emitted word as the closed base interior')
    p.add_argument('--output', type=Path, required=True)
    args = p.parse_args()
    if args.demo and any((args.root, args.affix, args.target, args.wide, args.base_gnl)):
        p.error('Use --demo or supply one affix call.')
    if not args.demo and not all((args.root, args.affix, args.target)):
        p.error('Supply --root, --affix and --target.')
    calls = DEMOS if args.demo else [(args.target, args.root, args.affix, args.wide)]
    lexicon = morph.Lexicon(ENGLISH)
    operator = morph.load_operator(morph.read_file(ENGLISH, 'operators/word.opr'))
    patches = []
    for target, root, affix, wide in calls:
        candidates = list(morph.apply(lexicon, operator, root, affix, target, wide))
        if not candidates:
            raise ValueError('No witnessed construction for ' + repr(target))
        patches.extend(candidates)
    data = {'patches': patches, 'records': source_records(patches)}
    if args.base_gnl:
        if args.base_gnl.name != corpus.encoded_name(args.root):
            p.error('Nested filename must match the exact base')
        data['baseRecord'] = base64.b64encode(morph.read_file(args.base_gnl.parent, args.base_gnl.name)).decode('ascii')
    proc = subprocess.run(['node', str(ROOT / 'spatial/word.js'), 'compile'],
                          input=json.dumps(data).encode(), stdout=subprocess.PIPE, check=True)
    built = json.loads(proc.stdout)
    counts = {}
    for patch, encoded in zip(patches, built, strict=True):
        target = patch['target']
        counts[target] = counts.get(target, 0) + 1
        directory = args.output / ('construction-%02d' % counts[target])
        directory.mkdir(parents=True, exist_ok=True)
        path = directory / corpus.encoded_name(target)
        morph.publish(path, base64.b64decode(encoded, validate=True))
        print(path)


if __name__ == '__main__':
    try:
        main()
    except (ValueError, OSError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
