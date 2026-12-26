#!/usr/bin/env python3
"""Extract a verified, small source closure: python3 tools/spatial-sources.py.

Reads the shipped corpus archive; never rebuilds or modifies the spelling layer.
All selected records remain exact compact hc.gnl/1 bytes in sources.json.
"""
import hashlib
import io
import json
from pathlib import Path
import tarfile
from corpus import encoded_name
from morphology import publish

ROOT = Path(__file__).resolve().parent.parent

def main():
    patches = json.loads((ROOT/'spatial/inputs/spelling-patches.json').read_text())
    definition = json.loads((ROOT/'spatial/inputs/definition.json').read_text())
    seed = json.loads((ROOT/'English/gonols/seed.json').read_text())
    names = set(seed['atoms'] + seed['affixiates'])
    names.update(row['glyphs'] for row in seed['sequences'])
    optional=set(definition['parts'])
    names.update(optional)
    for target, options in patches.items():
        if not options: raise ValueError('No witnessed spelling construction: '+target)
        names.add(target)
        for p in options:
            names.update([p['root_reference'][:-4],p['affix_reference'][:-4]])
            names.update(s['reference'][:-4] for s in p['ordered_segments'])
    for spelling in list(names): names.update(spelling)
    physical = {encoded_name(n): n+'.gnl' for n in names}
    folder=ROOT/'English/gonols/bundle'
    manifest=json.loads((folder/'corpus-manifest.json').read_text())
    parts=[]
    for part in manifest['archive']['parts']:
        b=(folder/part['file']).read_bytes()
        if len(b)!=part['bytes'] or hashlib.sha256(b).hexdigest()!=part['sha256']: raise ValueError('Corpus transport drift')
        parts.append(b)
    archive=b''.join(parts)
    if hashlib.sha256(archive).hexdigest()!=manifest['archive']['sha256']: raise ValueError('Corpus archive drift')
    records={}
    with tarfile.open(fileobj=io.BytesIO(archive),mode='r|gz') as stream:
        for member in stream:
            if member.name not in physical: continue
            if not member.isfile(): raise ValueError('Expected native source file')
            name=physical[member.name]
            if name in records: raise ValueError('Duplicate source')
            records[name]=stream.extractfile(member).read().hex()
    absent=set(physical.values())-records.keys()
    required_absent=absent-{n+'.gnl' for n in optional}
    if required_absent: raise ValueError('Missing canonical sources: '+repr(sorted(required_absent)))
    result={'schema':'hc.spatial-sources/1','corpus_sha256':manifest['archive']['sha256'],'definition_literal_sequences':sorted(absent),'records':records}
    publish(ROOT/'spatial/inputs/sources.json',(json.dumps(result,ensure_ascii=False,sort_keys=True,indent=2)+'\n').encode())
    print(json.dumps({'source_records':len(records),'payload_bytes':sum(len(v)//2 for v in records.values())}))

if __name__=='__main__': main()
