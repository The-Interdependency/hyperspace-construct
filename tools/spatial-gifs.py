#!/usr/bin/env python3
"""Render actual emitted geometry: python3 tools/spatial-gifs.py OUTPUT_DIRECTORY.

Pillow is a development renderer only. Emitters and spelling need no packages.
GIF byte panels are labeled excerpts for large records; the inspector and
*.bits.txt contain every emitted bit. Nothing is resampled into new geometry.
"""
import json
import math
from pathlib import Path
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parent.parent
OUT=Path(sys.argv[1] if len(sys.argv)>1 else ROOT/'spatial/generated')
OUT.mkdir(parents=True,exist_ok=True)
BG='#0b1320'; PANEL='#152236'; FG='#eaf1f7'; MUTED='#b5c8d8'; LINE='#668198'; ACCENT='#f2bc67'
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
MONO='/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
def font(n,mono=False):return ImageFont.truetype(MONO if mono else FONT,n)
def text(draw,xy,s,size=23,color=FG,mono=False):draw.text(xy,str(s),font=font(size,mono),fill=color)
def wrapped(draw,xy,s,width=850,size=23,color=FG):
    x,y=xy;line=''
    for w in s.split(' '):
        test=(line+' '+w).strip()
        if draw.textlength(test,font=font(size))>width and line:text(draw,(x,y),line,size,color);y+=size+10;line=w
        else:line=test
    text(draw,(x,y),line,size,color);return y+size+10
def name(frame):return 'SPACE' if frame['text']==' ' else frame['text']
def point(turn):
    a=2*math.pi*turn[0]/turn[1];return math.sin(a),math.cos(a)
def turn(t):return f'{t[0]}/{t[1]}'
def canvas(title,subtitle):
    im=Image.new('RGB',(960,1120),BG);d=ImageDraw.Draw(im)
    text(d,(38,28),title,36);wrapped(d,(38,84),subtitle,size=23)
    return im,d
def source_bits(data):
    n=len(data)-2
    payload=bytes(((data[i]&15)<<4)|(data[i+1]>>4) for i in range(n))
    depth=((data[n]&15)<<4)|(data[n+1]>>4)
    return data[0]>>4,payload,depth,data[-1]&15
def bits_panel(d,data,title):
    d.rounded_rectangle((26,755,934,1072),radius=18,fill=PANEL)
    text(d,(46,772),title,24)
    left,payload,depth,right=source_bits(data)
    text(d,(46,812),f'left {left:04b}   payload {len(payload)} bytes   radius {depth:08b}   right {right:04b}',20,mono=True)
    if len(data)<=24:
        text(d,(46,850),'Packed file bytes:',19,mono=True)
        for i in range(0,len(data),12):text(d,(46,877+(i//12)*27),data[i:i+12].hex(' ').upper(),19,mono=True)
        chunks=[data[i:i+8] for i in range(0,len(data),8)]
        for i,b in enumerate(chunks):text(d,(46,938+i*30),' '.join(f'{v:08b}' for v in b),17,mono=True)
    else:
        text(d,(46,852),f'File = {len(data):,} bytes / {len(data)*8:,} bits',22)
        text(d,(46,889),'Beginning (excerpt): '+data[:8].hex(' ').upper(),20,mono=True)
        text(d,(46,925),' '.join(f'{v:08b}' for v in data[:8]),17,mono=True)
        text(d,(46,961),'End (excerpt): '+data[-4:].hex(' ').upper(),20,mono=True)
        text(d,(46,1000),'Every bit is available in the inspector and .bits.txt.',20,MUTED)
def scene(packet,f,upto,index,total,filebytes):
    frames=packet['geometry']['frames'];rings=f['circles'];active=rings[upto-1]
    child=frames[active['ref']] if f['kind']!='atom' else f
    label=name(f)
    im,d=canvas('Bearings add · SPACE is entry',f'Step {index}/{total}  •  Construct '+label)
    text(d,(46,165),'CONCENTRIC RADII',22,MUTED);text(d,(540,165),'CYLINDER / ORDER',22,MUTED)
    cx,cy,r=235,390,163
    d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=LINE,width=2)
    for c in rings[:upto]:
        # Undo later halvings to show the actual prefix at this step.
        rr=r*2**(active['depth']-c['depth'])
        d.ellipse((cx-rr,cy-rr,cx+rr,cy+rr),outline=LINE,width=1)
        x,y=point(c['turn']);q=(cx+x*rr,cy-y*rr)
        color=ACCENT if c is active else LINE
        d.line((cx,cy,*q),fill=color,width=5 if c is active else 2)
        d.ellipse((q[0]-6,q[1]-6,q[0]+6,q[1]+6),fill=color)
        if 'exitRay' in c:
            x,y=point(c['entryRay']['turn']);u,v=cx+x*rr,cy-y*rr
            d.ellipse((u-8,v-8,u+8,v+8),outline=FG,width=2)
    d.ellipse((cx-6,cy-6,cx+6,cy+6),fill=FG);text(d,(cx-40,cy+13),'SPACE',20)
    text(d,(cx-27,cy-r-33),'0 turn',20,MUTED)
    step=min(32,270/max(1,len(rings)-1));rx,ry=120,28
    for i,c in enumerate(rings[:upto]):
        x0,y0=675,255+i*step
        d.ellipse((x0-rx,y0-ry,x0+rx,y0+ry),fill=BG,outline=LINE,width=2)
        x,y=point(c['turn']);color=ACCENT if c is active else LINE
        d.line((x0,y0,x0+x*rx,y0-y*ry),fill=color,width=3)
        cn=frames[c['ref']] if f['kind']!='atom' else f
        text(d,(811,y0-13),f'{i+1} '+name(cn)[:7],17,color)
    text(d,(46,585),f'Child {upto}/{len(rings)}: '+name(child),25)
    text(d,(46,628),'local '+turn(child['bearing'])+'  →  accumulated '+turn(active['turn'])+' turn',22,mono=True)
    text(d,(46,668),f'Radius at this step 1. Final depth {active["depth"]} in this whole.',22,MUTED)
    text(d,(46,704),'Hollow marks show SPACE entry. Solid marks show exit.',21,MUTED)
    source=packet['spec']['sourceRecords'].get(child['identity'])
    data=bytes.fromhex(source) if source else filebytes
    bits_panel(d,data,('Source '+child['identity']) if source else 'Emitted spatial .gnl · binary envelope')
    text(d,(38,1086),'Axial spacing is display only. Exact bearings and radial depths come from .gnl.',17,MUTED)
    return im
def animation(filename):
    src=ROOT/'spatial/generated'/filename;raw=src.read_bytes()
    packet=json.loads(subprocess.check_output(['node','tools/spatial.js','inspect',str(src)],cwd=ROOT))
    if packet['schema']!='hc.spatial/2':raise ValueError('Rebuild spatial examples before rendering')
    frames=packet['geometry']['frames'];root=frames[packet['spec']['root']];steps=[]
    def visit(id):
        f=frames[id]
        if f['kind']=='atom':steps.append((f,1));return
        for i,c in enumerate(f['circles']):
            if frames[c['ref']]['kind']!='atom':visit(c['ref'])
            # Reveal each intervening SPACE with the participant it enters.
            if c['ref']=='catalog: .gnl' and i+1<len(f['circles']):continue
            steps.append((f,i+1))
    visit(root['id'])
    intro,d=canvas(filename,'The actual emitted file drives each construction step.')
    y=wrapped(d,(46,190),root['text'],size=30)
    if packet['spec']['provenance']['kind']=='spelling-patch':
        prov=packet['spec']['provenance'];p=prov['alternatives'][prov['selectedAlternative']]
        y=wrapped(d,(46,y+35),'word.opr: '+p['root_reference']+' + '+p['affix_reference'],size=27)
        y=wrapped(d,(46,y+10),'Retained / inserted segments: '+' → '.join(s['reference']+str(s['span']) for s in p['ordered_segments']),size=24)
        for edit in p['patches']:
            added=''.join(r[:-4] for r in edit['insert_references'])
            if edit['remove'] or added:
                change=(edit['remove'] or '(empty)')+' → '+(added or '(empty)')
                y=wrapped(d,(46,y+5),edit['reference']+': '+change,size=24,color=ACCENT)
        wrapped(d,(46,y+25),f'{len(prov["alternatives"])} witnessed spelling alternatives retained. This demonstration selects alternative 0, without claiming semantic preference.',size=23)
    else:
        wrapped(d,(46,y+40),'Open English WordNet · happiness · 07541996-n. Exact definition, including its hyphen; explicit word, punctuation and SPACE spans.',size=24)
    bits_panel(d,raw,'Emitted spatial .gnl · binary envelope')
    images=[intro];durations=[3000]
    for i,(f,n)in enumerate(steps,1):images.append(scene(packet,f,n,i,len(steps),raw));durations.append(1400 if f['kind'] in ('word','definition','definitions') else 1050)
    end,d=canvas('Closed whole · interiors retained',filename)
    text(d,(46,180),'Whole bearing: '+turn(root['bearing'])+' turn',30)
    text(d,(46,235),f'{len(steps)} construction steps · {len(raw):,} emitted bytes',25)
    wrapped(d,(46,310),'Reopen any child in the interactive inspector. Each scale has the same readable local view. The next scale enters this whole through its SPACE.',size=28)
    bits_panel(d,raw,'Final bitstream · full stream supplied separately')
    images.append(end);durations.append(3500)
    out=OUT/(filename[:-4]+'-Construction.gif')
    images[0].save(out,save_all=True,append_images=images[1:],duration=durations,loop=0,optimize=False,disposal=2)
    (OUT/(filename+'.bits.txt')).write_text(' '.join(f'{v:08b}' for v in raw)+'\n')
    print(json.dumps({'file':out.name,'frames':len(images),'seconds':sum(durations)/1000,'bytes':out.stat().st_size}),flush=True)
    return out

def bearing_animation():
    js="const T=require('./tools/spatial.js');console.log(JSON.stringify([' ', 'r','u','n','.','ë'].map(g=>({glyph:g,views:['widdershins','probability-equalized','clockwise'].map(c=>({name:c,rows:T.bearings.rows.map(r=>({glyph:r.glyph,...T.bearings.bearing(r.glyph,c)}))}))}))));"
    data=json.loads(subprocess.check_output(['node','-e',js],cwd=ROOT));images=[]
    for entry in data:
        im=Image.new('RGB',(1500,680),BG);d=ImageDraw.Draw(im)
        text(d,(36,22),'One identity · three retained bearing choices',37)
        text(d,(36,77),'235 exact positions. SPACE at twelve o’clock. Selected glyph: '+('SPACE' if entry['glyph']==' ' else entry['glyph']),25,MUTED)
        for i,view in enumerate(entry['views']):
            cx,cy,r=250+500*i,340,155
            text(d,(cx-210,142),['Widdershins','Probability equalized','Clockwise'][i],27)
            d.ellipse((cx-r,cy-r,cx+r,cy+r),outline=LINE,width=2)
            for row in view['rows']:
                x,y=row['point'][:2];xx,yy=cx+x*r,cy-y*r
                d.ellipse((xx-2,yy-2,xx+2,yy+2),fill=LINE)
                if row['glyph']==entry['glyph']:selected=row
            x,y=selected['point'][:2];d.line((cx,cy,cx+x*r,cy-y*r),fill=ACCENT,width=5)
            text(d,(cx-52,cy-r-35),'SPACE',22)
            text(d,(cx-130,535),turn(selected['turn'])+' turn',31,ACCENT)
        text(d,(36,608),'EWT + written GUM counts. Balance outside that sample is unmeasured.',24,MUTED)
        images.append(im)
    out=OUT/'Bearing-Circles.gif';images[0].save(out,save_all=True,append_images=images[1:],duration=2300,loop=0,optimize=False,disposal=2)
    print(out.name,flush=True)

if __name__=='__main__':
    for file in ['running.gnl','happiness.gnl','reductionism.gnl','unendurability.gnl','making.gnl','co-operate.gnl','dying.gnl','07541996-n.gnl','happiness.definitions.gnl']:animation(file)
    bearing_animation()
