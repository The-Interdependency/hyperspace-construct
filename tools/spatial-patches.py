#!/usr/bin/env python3
"""Replay every demonstration spelling call: python3 tools/spatial-patches.py.

Uses existing word.opr without changing it. Publishes identical snapshots only;
choose --output for a differing review candidate. Standard library only.
"""
import argparse
import json
from pathlib import Path
from morphology import Lexicon, load_operator, read_file, apply, publish

ROOT=Path(__file__).resolve().parent.parent
CALLS=[('run','-ing','running',False),('happy','-ness','happiness',False),
       ('reduction','-ism','reductionism',False),('unendurable','-ity','unendurability',True),
       ('make','-ing','making',False),('operate','co-','co-operate',False),('die','-ing','dying',True)]

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output',type=Path,default=ROOT/'spatial/inputs/spelling-patches.json')
    args=parser.parse_args()
    lex=Lexicon(ROOT/'English');doc=load_operator(read_file(ROOT/'English','operators/word.opr'))
    result={target:list(apply(lex,doc,root,affix,target,wide)) for root,affix,target,wide in CALLS}
    if any(not rows for rows in result.values()):raise ValueError('A demonstration has no witnessed construction')
    publish(args.output,(json.dumps(result,ensure_ascii=False,indent=2)+'\n').encode())
    print(json.dumps({'words':len(result),'alternatives':sum(map(len,result.values()))}))

if __name__=='__main__': main()
