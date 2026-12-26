"""Render the explanatory film from emitted GNL files. Optional authoring dependency: Pillow."""
import argparse
import json
import math
from pathlib import Path
import subprocess
import textwrap

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
WIDTH, HEIGHT = 720, 820
PAPER, INK, MUTED = '#f7f4ec', '#192d35', '#455c62'
TEAL, PLUM, GOLD = '#006f70', '#8d395d', '#b47a1e'
FONTDIR = Path('/usr/share/fonts/truetype/dejavu')


def font(size, style='Sans'):
    return ImageFont.truetype(str(FONTDIR / ('DejaVu' + style + '.ttf')), size)


def text(x, y, value, size=23, color=INK, style='Sans'):
    pen.text((x, y), value, fill=color, font=font(size, style))


def para(y, value, size=24, width=46):
    for line in textwrap.wrap(value, width=width, break_long_words=False):
        text(38, y, line, size)
        y += int(size*1.4)
    return y


def page(kicker, title):
    global im, pen
    im = Image.new('RGB', (WIDTH, HEIGHT), PAPER)
    pen = ImageDraw.Draw(im)
    text(38, 25, 'THE INTERDEPENDENCY    /    HC', 17, TEAL, 'Sans-Bold')
    pen.line((38,65,682,65), fill=INK, width=2)
    text(38, 83, kicker.upper(), 18, PLUM, 'Sans-Bold')
    text(35, 120, title, 45, INK, 'Serif')
    pen.line((38,752,682,752), fill='#c7ceca', width=2)
    text(38,772,'HYPERSPACE CONSTRUCTION     /     WORD',16,MUTED,'Sans-Bold')
    text(632,768,str(len(frames)+1).zfill(2),22,TEAL,'SansMono')


def hold(seconds=3.7):
    frames.append(im)
    times.append(round(seconds*1000))


def inspect(path):
    result = subprocess.check_output(['node',str(HERE/'word.js'),'inspect',str(path)])
    return json.loads(result)


def plot(circles, box, label, extent=None):
    x,y,w,h=box
    pen.rounded_rectangle((x,y,x+w,y+h),14,fill='#e9efea')
    text(x+14,y+10,label,18,MUTED,'Sans-Bold')
    if not circles:
        return
    longest = extent if extent is not None else max(c['radius'] for c in circles)
    zoom=min(w-50,h-88)/(2*longest)
    cx,cy=x+w/2,y+h/2+4
    for c in circles:
        r=c['radius']*zoom
        pen.ellipse((cx-r,cy-r,cx+r,cy+r),outline='#9db2ae',width=2)
    for c in circles:
        dot=c['point']
        tip=(cx+dot['x']*zoom, cy+dot['y']*zoom)
        col=PLUM if c['id']=='n.gnl' else TEAL
        pen.line([(cx,cy),tip],fill=col,width=2)
        pen.ellipse((tip[0]-4,tip[1]-4,tip[0]+4,tip[1]+4),fill=col)
    pen.rectangle((cx-3,cy-3,cx+3,cy+3),fill=INK)
    legend=' '.join(c['id'][:-4] for c in circles)
    text(x+14,y+h-32,legend,19,INK,'SansMono')


def bits_section(title, lines, note):
    page('Bitstream  /  running.gnl',title)
    for i,line in enumerate(lines):
        text(40,215+i*40,line,23, TEAL if i%2==0 else INK,'SansMono')
    para(620,note,22,51)
    hold(4.3)


def build(directory,output,nested=None):
    wdir=directory/'construction-01'
    file=wdir/'running.gnl'
    run=inspect(file)
    page('Spelling call  /  01','Make running.gnl')
    para(207,'Begin with two reusable gonols and one witnessed target spelling.')
    text(39,345,'run   +   -ing',49,TEAL,'Serif')
    text(42,439,'word.opr  →  running',29,INK,'SansMono')
    para(553,'Two edits reach this target. Follow the one that inserts n at the right edge of run. Both files keep the edit owner.')
    hold()
    page('Boundary edit  /  02','Keep the occurrence')
    for i,(r,desc) in enumerate(zip(run['packet']['parts'],['intact base','inserted occurrence','intact suffix'])):
        text(42,215+i*82,r['id'],31,PLUM if i==1 else TEAL,'SansMono')
        text(300,222+i*82,desc,24)
    para(524,'The extra n points to the same n.gnl as the n inside run and the n inside -ing. Three paths enter one definition.')
    hold()
    page('Unit circle  /  03','Locate the baseline bearing')
    cx,cy,rad=358,390,148
    pen.ellipse((cx-rad,cy-rad,cx+rad,cy+rad),outline='#b9c5bf',width=2)
    carrier=run['baseline']['glyphs']
    n_slot=carrier.index('n')
    for i,g in enumerate(carrier):
        t=2*math.pi*i/len(carrier)
        dx,dy=math.sin(t),-math.cos(t)
        pen.line((cx+(rad-4)*dx,cy+(rad-4)*dy,cx+rad*dx,cy+rad*dy),fill=MUTED,width=1)
        if g=='n':
            pen.line((cx,cy,cx+rad*dx,cy+rad*dy),fill=PLUM,width=5)
        if g in (' ','n','e','r'):
            pen.text((cx+(rad+20)*dx,cy+(rad+20)*dy),'SPACE' if g==' ' else g,font=font(18,'Sans-Bold'),fill=PLUM if g=='n' else INK,anchor='mm')
    text(36,595,f'n = {n_slot}/{len(carrier)} turn clockwise from SPACE.',25,TEAL,'Sans-Bold')
    para(645,'All 235 corpus bearings occupy equal angular steps on the unit circle. Their frequency-even ordering spreads common characters around it.',20,55)
    hold()
    circles=run['circles']
    extent=max(c['radius'] for c in circles)
    for i,c in enumerate(circles):
        page('Concentric affixiation  /  04',f"Circle {i+1} of {len(circles)}    {c['id'][:-4]}")
        plot(circles[:i+1],(38,194,644,344),'SHARED CENTER  /  FIXED SCALE',extent)
        text(39,552,c['path']+'     '+c['id'],25,PLUM,'SansMono')
        text(39,598,'radius = 1/'+str(2**c['depth'])+'   •   turn = '+'/'.join(map(str,c['turn'])),24)
        para(651,'Each occurrence contributes one circle carrying one letter bearing. Equal-radius circles coincide in this view.',20,58)
        hold(2.6)
    page('Affixiate interior  /  05','Three circles in -ing')
    suffix=[c for c in circles if c['path'].startswith('word/2/')]
    for i,c in enumerate(suffix):
        plot([c],(38+218*i,230,205,220),c['id'][:-4],extent=1/8)
    para(501,'Separate views expose the three occurrence circles. Affixiating them gives them the same center. All three have full radius inside -ing and radius 1/8 inside running.',23,51)
    hold()
    page('Attachment  /  06','Keep the host and suffix')
    plot(circles,(38,200,644,325),'RUNNING  /  ALL SEVEN CIRCLES',extent)
    para(553,'The ordered tree retains run, the extra n, then -ing with its host to the left. The three n occurrences share one bearing and occupy three distinct radii.',23,49)
    hold()
    page('Encoding  /  07','Pack the actual file')
    fields=[('4 bits','left side   0000'),('183 bytes','payload   FE 03 …'),('8 bits','depth   00000011'),('4 bits','right side   0000')]
    data=file.read_bytes()
    fields[1]=(str(len(data)-2)+' bytes','payload   FE 03 …')
    for i,(a,b) in enumerate(fields):
        text(42,218+i*72,a,24,PLUM,'SansMono')
        text(244,218+i*72,b,26,INK,'SansMono')
    para(550,'The payload holds the source files, two edits, ordered spans and the spatial instructions. Pack MSB first. The payload begins four bits into the first byte.',22,54)
    hold()
    page('Encoding  /  08','Read across byte edges')
    for i,s in enumerate(['left   tag FE       version 03','0000 | 11111110 | 00000011','00001111  11100000  0011…']):
        text(40,232+i*72,s,26,TEAL if i==1 else INK,'SansMono')
    para(495,'The first physical byte is 0F. The field boundaries and the physical byte boundaries differ by four bits. Next, read the complete running.gnl bitstream.',22,50)
    hold()
    page('Encoding  /  instruction','Find the three n rays')
    payload=bytes(((a&15)<<4)|(b>>4) for a,b in zip(data[:-2],data[1:-1]))
    idx=list(run['packet']['sources']).index('n.gnl')
    instruction=bytes([1,idx>>8,idx&255,n_slot])
    offsets=[i for i in range(len(payload)) if payload.startswith(instruction,i)]
    assert len(offsets)==3
    text(40,220,' '.join(f'{b:02X}' for b in instruction),42,TEAL,'SansMono')
    text(40,313,'01     ray instruction',24)
    text(40,369,f'{idx:04X}   source-bank index for n.gnl',24)
    text(40,425,f'{n_slot:02X}     bearing {n_slot} on the 235-position chart',24)
    para(527,'The same letter bearing occurs at payload offsets '+', '.join(map(str,offsets))+'. Its place in each frame supplies its attachment and radius. Offsets here start at FE.',22,49)
    hold(4.5)
    for off in range(0,len(data),40):
        end=min(off+40,len(data))
        lines=[]
        for j in range(off,end,4):
            lines.append(f'{j:03d}   '+' '.join(f'{b:08b}' for b in data[j:min(j+4,end)]))
        bits_section('Bytes '+str(off)+'–'+str(end-1),lines,
                     f'{len(data)} physical bytes in all. Left column gives the decimal byte offset. Read each row from left to right.')
    page('Readback  /  09','Reopen the word')
    for i,r in enumerate(row for row in run['occurrences'] if row['id']=='n.gnl'):
        text(41,229+72*i,'n.gnl',28,PLUM,'SansMono')
        text(245,229+72*i,r['path'],27,INK,'SansMono')
    para(485,'Walk the active rays in order. Their turns recover r u n n i n g. Readback checks the geometry against the embedded native records, including the spelling hidden by a cropped span.',23,49)
    hold()
    for word in ['happiness','reductionism','unendurability','making','co-operate','dying']:
        v=inspect(wdir/(word+'.gnl'))
        page('Witnessed affix call  /  readback',word+'.gnl')
        edits=v['packet']['edits']
        text(37,210,edits[0]['id'][:-4]+'   +   '+edits[1]['id'][:-4],31,TEAL,'Serif')
        parts=[]
        for part in v['packet']['parts']:
            part_name=part['id'][:-4]
            parts.append(part_name+f"[{part['span'][0]}:{part['span'][1]}]")
        text(38,275,'   '.join(parts),19,INK,'SansMono')
        plot(v['circles'],(38,315,644,254),'WORD  /  CONCENTRIC OCCURRENCES')
        explains={'happiness':'Retain happ from happy. Insert i and attach -ness. The complete happy.gnl still contains y.',
                  'reductionism':'Attach the intact -ism star to reduction. The source bank retains the ordered interior of reduction.',
                  'unendurability':'Attach un- before endurability. The marked site faces the host on the right.',
                  'making':'Keep mak from make and attach -ing. The removed e stays addressable in the source.',
                  'co-operate':'Keep the co- star. Insert one literal hyphen before operate. The emitted hyphen occupies bearing 78/235.',
                  'dying':'Wide replacement keeps d, removes ie, inserts y, then attaches the intact -ing star.'}
        para(591,explains[word],22,53)
        hold(3.8)
    if nested:
        for word in ('reductionism','unendurability'):
            obj=inspect(nested/'construction-01'/(word+'.gnl'))
            page('Recursive reuse  /  second affix call',word)
            text(38,206,'OPEN THE SAVED INTERIOR',17,TEAL,'Sans-Bold')
            containers=[r for r in obj['occurrences'] if r['op']!='ray' and r['id']]
            for i,r in enumerate(containers):
                text(44,264+54*i,r['path'].replace('word','W',1),22,MUTED,'SansMono')
                text(278,260+54*i,r['id'],26,PLUM if r['op']=='star' else TEAL,'SansMono')
            para(552,'The base is itself an emitted word. Its original spelling edit, full-radius star, attachment, and exact file bytes reopen inside this construction.',23,50)
            hold(4)
    frames[0].save(output, save_all=True, append_images=frames[1:], duration=times, loop=0, disposal=2, optimize=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('directory',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--nested',type=Path)
    args=parser.parse_args()
    frames,times=[],[]
    build(args.directory,args.output,args.nested)
