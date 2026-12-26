"""Build offline projection tables from UCD 15.1.0 and the pinned UCHC frequency table."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
LIMIT = 0x110000


def ranges(file, default, only=None):
    values = [default] * LIMIT
    for line in file.read_text().splitlines():
        fields = line.partition('#')[0].strip()
        if not fields:
            continue
        interval, prop, *_ = [part.strip() for part in fields.split(';')]
        if only and prop not in only:
            continue
        ends = interval.split('..')
        first, last = int(ends[0],16), int(ends[-1],16)
        values[first:last+1] = [prop] * (last-first+1)
    names = sorted(set(values))
    slots = {name:i for i,name in enumerate(names)}
    return {'names':names, 'starts':[i*256+slots[v] for i,v in enumerate(values)
                                     if i==0 or v!=values[i-1]]}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('ucd', type=Path)
    p.add_argument('frequency', nargs='?', type=Path, default=ROOT/'src/data/frequency_even_235.json')
    args=p.parse_args()
    if '15.1.0' not in (args.ucd/'ReadMe.txt').read_text():
        p.error('Expected Unicode 15.1.0')
    if hashlib.sha256(args.frequency.read_bytes()).hexdigest() != '7e275c419d9d226e05d7d6eaa5bcabffbebc6c43ffb151a517f25577dbaca4f7':
        p.error('Expected UCHC frequency_even_235.json at ab5604d8')
    rows=json.loads(args.frequency.read_text())['rows']
    data={'frequency':[[ord(bytes.fromhex(raw).decode()),a,b,i] for raw,a,b,i in rows],
          'category':ranges(args.ucd/'extracted/DerivedGeneralCategory.txt','Cn'),
          'case':ranges(args.ucd/'DerivedCoreProperties.txt','Uncased',{'Uppercase','Lowercase'}),
          'script':ranges(args.ucd/'Scripts.txt','Unknown'),
          'ideographic':ranges(args.ucd/'PropList.txt','Other',{'Ideographic'}),
          'examples':{}}
    for file in sorted((ROOT/'spatial/examples/direct/construction-01').glob('*.gnl')):
        result=json.loads(subprocess.check_output(['node',ROOT/'spatial/word.js','inspect',file]))
        data['examples'][file.stem]=[[o['path'],o['depth']] for o in result['occurrences'] if o['op']=='ray']
    header='// Derived from UCD 15.1.0 (c) 2023 Unicode, Inc. See Unicode-NOTICE.txt.\n'
    (ROOT/'web/data/bearings.js').write_text(header+'globalThis.HCBearingData='+json.dumps(data,separators=(',',':'))+';\n')


if __name__=='__main__':
    main()
