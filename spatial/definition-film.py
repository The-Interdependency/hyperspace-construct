"""Render the definition example from its native file and inspected SPACE rays."""
import argparse
from pathlib import Path
import math
import subprocess
import json
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
BG, PANEL, INK, MUTED = '#101a29', '#192a3d', '#f3efe3', '#b6c6d8'
GOLD, TEAL, RING = '#ffc876', '#72ded3', '#4c6680'
FONTS = Path('/usr/share/fonts/truetype/dejavu')
def font(n, mono=False):
    return ImageFont.truetype(str(FONTS / ('DejaVuSansMono.ttf' if mono else 'DejaVuSans.ttf')), n)

def page(section, title, subtitle):
    im = Image.new('RGB', (800,760), BG)
    d = ImageDraw.Draw(im)
    d.text((32,26), section, font=font(19,True), fill=TEAL)
    d.text((30,68), title, font=font(39), fill=INK)
    d.text((32,129),subtitle,font=font(20),fill=MUTED)
    d.rounded_rectangle((23,181,777,634),18,fill=PANEL)
    return im,d

def ring(d, x, y, r, color=RING):
    d.ellipse((x-r,y-r,x+r,y+r), outline=color,width=2)
def dot(d,x,y,color):
    d.ellipse((x-5,y-5,x+5,y+5),fill=color)
def polar(d,turn,x,y,r):
    ring(d,x,y,r)
    a=2*math.pi*turn[0]/turn[1]
    p=(x+r*math.sin(a),y-r*math.cos(a))
    d.line((x,y,*p),fill=GOLD,width=4)
    dot(d,*p,GOLD)
    dot(d,x,y,TEAL)
    return p

def footer(d,lines):
    for i,s in enumerate(lines):
        d.text((32,653+32*i),s,font=font(19),fill=MUTED)
def label(s):
    return 'SPACE' if s==' ' else s
def film(file, out):
    data=file.read_bytes()
    r=json.loads(subprocess.check_output(['node',HERE/'definition.js','inspect',file]))
    rows=r['children']
    frames,durations=[],[]
    def save(im,ms):
        frames.append(im.convert('P',palette=Image.Palette.ADAPTIVE,colors=128))
        durations.append(ms)
    im,d=page('01   SOURCE','Building a definition',r['name']+'   /   English noun, sense 1')
    d.text((52,222),'“'+r['text']+'”',font=font(29),fill=INK)
    for y,s in [(317,'7 words'),(377,'6 literal SPACE occurrences'),(437,'1 punctuation mark')]:
        d.text((55,y),s,font=font(28),fill=TEAL)
    d.text((55,551),'English Wiktionary  ·  revision 87423417',font=font(22),fill=MUTED)
    footer(d,['Read from the emitted definition. Each occurrence has its own path.',
              'Wiktionary contributors  ·  CC BY-SA 4.0']);save(im,3900)
    centers=(200,402,140)
    for k,c in enumerate(rows):
        t=c['turn']; depth=c['depth']
        im,d=page('02   ASSEMBLE   /   %02d OF %02d'%(k+1,len(rows)),label(c['text']),
                  'Parent SPACE → child SPACE   ·   clockwise turns from the upward axis')
        polar(d,t,*centers)
        d.text((63,202),'Occurrence circle',font=font(19),fill=MUTED)
        d.text((55,566),'Magnified ×'+str(2**depth),font=font(20,True),fill=TEAL)
        d.text((392,227),'Radial depth',font=font(19),fill=MUTED)
        d.text((392,255),str(depth)+'   ·   r = 1/'+str(2**depth),font=font(29),fill=INK)
        d.text((392,319),'Entry bearing',font=font(19),fill=MUTED)
        d.text((392,347),'%s / %s turn'%tuple(t),font=font(29),fill=GOLD)
        d.text((392,407),'SPACE attachment',font=font(19),fill=MUTED)
        d.text((392,441),c.get('landmark') or 'scalar carrier site',font=font(20,True),fill=INK)
        # A second view uses a single unchanged scale for every disk.
        d.text((396,507),'All disks at common scale',font=font(17),fill=MUTED)
        for q in rows[:k+1]:
            rr=58*2**(1-q['depth'])
            if rr>=1: ring(d,634,568,rr)
        dot(d,634,568,TEAL)
        footer(d,['Source so far   '+''.join(q['text'] for q in rows[:k+1]).replace(' ','·'),
                  'Physical bits [%d, %d)   ·   positions counted from zero'%(c['startBit'],c['endBit'])])
        save(im,1550 if c['text']!=' ' else 950)
    w=next(c for c in rows if c['text']=='running')
    im,d=page('03   ENTER THE WORD','Inside running','The selected SPACE opens the exact embedded spatial word.')
    for i,ray in enumerate(w['child']['rays']):
        y=212+54*i
        d.text((55,y),ray['glyph'],font=font(25,True),fill=GOLD if ray['glyph']=='n' else INK)
        d.text((115,y),ray['path'],font=font(20,True),fill=MUTED)
        d.text((370,y),'r = 1/'+str(2**ray['depth']),font=font(21,True),fill=TEAL)
        d.text((560,y),'%d/%d'%tuple(ray['turn']),font=font(21,True),fill=INK)
    footer(d,['Three n occurrences share one direction, with three radial depths.',
              'The original spelling patch, attachment, and source bytes reopen here.']);save(im,4400)
    im,d=page('03   ENTER THE WORD','Three occurrences of n','Magnified around the word’s SPACE, in its local orientation.')
    x,y=246,410
    n_rays=[ray for ray in w['child']['rays'] if ray['glyph']=='n']
    for ray in sorted(n_rays,key=lambda ray:ray['depth']):
        polar(d,ray['turn'],x,y,600*2**-ray['depth'])
    for i,ray in enumerate(n_rays):
        d.text((459,286+i*76),ray['path'],font=font(19,True),fill=MUTED)
        d.text((459,316+i*76),'radius 1/'+str(2**ray['depth']),font=font(22),fill=INK)
    footer(d,['One shared center. Three separate SPACE sites along the 166/235 ray.',
              'Each local radius scales by the word’s occurrence radius on entry.']);save(im,3100)
    im,d=page('04   ENTER THE DEFINITION','One closed definition','On the enclosing circle, the entire definition is one occurrence.')
    polar(d,r['turn'],221,398,138)
    d.text((425,281),'Selected site',font=font(20),fill=MUTED)
    d.text((425,326),'Final period',font=font(30),fill=INK)
    d.text((425,390),'%d/%d turn'%tuple(r['turn']),font=font(28),fill=GOLD)
    footer(d,['This example selects each word’s final glyph and the definition’s period.',
              'These source-site choices are explicit in the example recipe.']);save(im,3700)
    for start in range(0,len(data),32):
        end=min(start+32,len(data))
        im,d=page('05   PHYSICAL BITSTREAM','The emitted bytes',f'{file.name}   ·   {len(data)} bytes   ·   MSB first')
        d.text((53,203),'Byte offset       hex             binary',font=font(21,True),fill=TEAL)
        for j,off in enumerate(range(start,end,4)):
            chunk=data[off:off+4]
            d.text((52,257+43*j),f'{off:04X}   '+chunk.hex(' ').upper().ljust(11)+'   '+' '.join(f'{b:08b}' for b in chunk),
                   font=font(19,True),fill=INK)
        footer(d,[f'Bytes {start}–{end-1} of {len(data)}. The payload starts after four side bits.',
                  'FD 01 = definition profile. Final twelve bits = unit depth and right side.'])
        save(im,1650)
    frames[0].save(out,save_all=True,append_images=frames[1:],duration=durations,loop=0,disposal=2,optimize=False)
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('definition',type=Path)
    p.add_argument('gif',type=Path)
    a=p.parse_args()
    film(a.definition,a.gif)
