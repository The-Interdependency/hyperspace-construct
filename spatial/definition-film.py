"""Animate the prerun cylinder from its decoded geometry and physical bits."""
import json
import math
from pathlib import Path
import subprocess
import sys
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
BG, WHITE, SUB = '#101927', '#fff5df', '#b3c5d3'
RING, BACK, AXIS, CYAN, GOLD = '#72889d', '#324456', '#8caaaf', '#71e0d4', '#ffbd71'
def font(size, bold=False, mono=False):
    face = 'DejaVuSansMono' if mono else 'DejaVuSans'
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/'+face+('-Bold' if bold else '')+'.ttf', size)
def txt(d,xy,s,size=22,color=WHITE,bold=False,mono=False):
    d.text(xy,s,font=font(size,bold,mono),fill=color,stroke_width=0)
def sheet(k,title,sub):
    im=Image.new('RGB',(700,844),BG)
    d=ImageDraw.Draw(im)
    txt(d,(29,18),k,18,CYAN,True,True)
    txt(d,(26,52),title,39,WHITE,True)
    txt(d,(28,109),sub,22,SUB)
    d.line((28,155,672,155),fill=BACK,width=2)
    return im,d
def foot(d,head,line1,line2):
    d.rounded_rectangle((23,686,677,824),radius=18,fill='#203043')
    txt(d,(43,700),head,21,CYAN,True)
    txt(d,(43,739),line1,22)
    txt(d,(43,775),line2,21,SUB)
def dot(d,x,y,r,c):
    d.ellipse((x-r,y-r,x+r,y+r),fill=c)
def cylinder(d,rows,count,focus=None,word=False):
    # One common oblique projection, constant scale on every disk.
    x,y0,rx,ry=218,216,151,32
    pitch=53 if word else 28
    shown=rows[:count]
    if not shown: return
    last=y0+pitch*(shown[-1]['ordinal']-1)
    d.line((x-rx,y0,x-rx,last),fill=BACK,width=2)
    d.line((x+rx,y0,x+rx,last),fill=BACK,width=2)
    d.line((x,y0-40,x,last+31),fill=AXIS,width=2)
    for row in shown:
        i=row['ordinal']-1
        y=y0+pitch*i
        active=i==focus or (focus=='n' and row['text']=='n')
        col=GOLD if active else RING
        box=(x-rx,y-ry,x+rx,y+ry)
        d.arc(box,180,360,fill=GOLD if active else BACK,width=3 if active else 2)
        d.arc(box,0,180,fill=col,width=3 if active else 2)
        dot(d,x,y,4,CYAN if active else AXIS)
        mark=row['mark']
        if mark:
            mx,my=x+rx*mark['x'],y+ry*mark['y']
            if active:
                d.line((x,y,mx,my),fill=GOLD,width=3)
            dot(d,mx,my,6 if active else 4,GOLD if active else CYAN)
        d.line((x+rx+7,y,x+rx+29,y),fill=col,width=2)
        label=row['text']
        txt(d,(x+rx+40,y-13),label if label!=' ' else 'SPACE',23 if label!=' ' else 16,
            GOLD if active else SUB if label==' ' else WHITE,active)
        if active and word:
            txt(d,(x+rx+85,y-11),f"{row['carrierTurn'][0]}/235",17,GOLD,False,True)
    if isinstance(focus,int):
        # Both endpoints come from the inspected parent-local attachment.
        ray=rows[focus]
        start=y0+pitch*(ray['parentSpace']['layer']-1)
        end=y0+pitch*(ray['space']['layer']-1)
        d.line((x,start,x,end),fill=CYAN,width=3)
        d.polygon(((x,end),(x-5,end-9),(x+5,end-9)),fill=CYAN)
        dot(d,x,start,5,CYAN)
    txt(d,(49,636),'●  SPACE origin',18,CYAN)
    txt(d,(303,636),'Each circle has radius 1',18,SUB)
def film(file,out):
    data=file.read_bytes()
    bits=''.join(format(b,'08b') for b in data)
    rec=json.loads(subprocess.check_output(['node',HERE/'definition.js','inspect',file]))
    root=[r for r in rec['geometry'] if r['parent']=='root']
    wi=next(i for i,r in enumerate(root) if r['text']=='running')
    word=[r for r in rec['geometry'] if r['parent']==root[wi]['id']]
    frames,delays=[],[]
    def save(im,ms):
        frames.append(im.convert('P',palette=Image.Palette.ADAPTIVE,colors=96))
        delays.append(ms)
    title=rec['text']
    im,d=sheet('01 / PRERUN   ·   ENGLISH WIKTIONARY / CC BY-SA 4.0','A definition, folded',title)
    cylinder(d,root,len(root),wi)
    foot(d,'One disk per occurrence','Read down the cylinder. The gold disk is “running”.',
         'Its seven letters are folded inside that one disk.')
    save(im,3400)
    for i,r in enumerate(root):
        im,d=sheet('02 / STACK THE DEFINITION','Affixiation stacks unit circles',title)
        cylinder(d,root,i+1,i)
        label='literal SPACE' if r['text']==' ' else r['text']
        foot(d,f'Layer {i+1:02d} / {len(root)}     {label}',
             'The next circle shares the same axis and radius.',
             'Layer spacing in this view shows occurrence order.')
        save(im,450 if r['text']==' ' else 720)
    for i,r in enumerate(word):
        im,d=sheet('03 / ENTER RUNNING','Inside the seventh disk','Enter through the word’s own SPACE at its center.')
        cylinder(d,word,i+1,i,True)
        foot(d,'Glyph '+str(i+1)+' / 7     '+r['text'],
             'The gold mark is the glyph’s 235-carrier bearing.',
             'The cyan center is the entry into this layer.')
        save(im,700)
    im,d=sheet('03 / ENTER RUNNING','Where are the three n’s?','One bearing on three different unit circles.')
    cylinder(d,word,len(word),'n',True)
    foot(d,'166 / 235 turn','Read the n marks down the cylinder at layers 3, 4, 6.',
         'Their stored word depths are 4, 2, 3 respectively.')
    save(im,4000)
    # Compose the actual file as a closed operand at the enclosing scale.
    js = ("const d=require(process.argv[1]);const b=d.compile({name:'prerun senses',"
          "definitions:[process.argv[2]]});console.log(JSON.stringify(d.geometry(d.read(b))));")
    group=json.loads(subprocess.check_output(['node','-e',js,str(HERE/'definition.js'),str(file.resolve())]))
    disk=next(row for row in group if row['parent']=='root')
    im,d=sheet('04 / CLOSE THE DEFINITION','Fourteen disks become one','The enclosing stack receives the whole definition.')
    # Shrink the open view as one image; both diagrams use decoded geometry.
    mini=Image.new('RGB',(670,670),BG)
    cylinder(ImageDraw.Draw(mini),root,len(root),None)
    im.paste(mini.crop((43,173,548,617)).resize((298,264),Image.Resampling.LANCZOS),(23,283))
    d.line((328,407,392,407),fill=CYAN,width=4)
    d.polygon(((394,407),(380,400),(380,414)),fill=CYAN)
    d.ellipse((411,371,661,445),outline=GOLD,width=4)
    dot(d,536,408,6,CYAN)
    txt(d,(86,555),'Opened',23,SUB)
    txt(d,(454,555),disk['text'],23,WHITE,True)
    foot(d,'Enter again through SPACE','The word cylinder still opens inside the definition.',
         'Closing it preserves the source text and every layer.')
    save(im,3200)
    leaf=rec['children'][-1]
    embedded=rec['children'][wi]
    for c,field,offset,n,explain in [
        (None,'Payload tag and version',4,16,'FD 02 identifies the unit-circle definition format.'),
        (embedded,'Word body length',embedded['startBit']+8,32,'185 bytes reopen the original running.gnl.'),
        (leaf,'The final period',leaf['endBit']-8,8,'Slot 37 places the period on its unit circle.')]:
        im,d=sheet('05 / READ THE FILE',field,f"{file.name}   ·   {len(data)} bytes   ·   most significant bit first")
        txt(d,(30,180),'Whole file',25,WHITE,True)
        txt(d,(31,218),'128 bits per row, read left to right',19,SUB)
        for i,b in enumerate(bits):
            x=32+(i%128)*5; y=266+(i//128)*6
            color=('#ffd795' if b=='1' else '#9e6b3c') if offset<=i<offset+n else (CYAN if b=='1' else '#29384b')
            d.rectangle((x,y,x+3,y+4),fill=color)
        txt(d,(32,481),f'Bits {offset}–{offset+n-1}',24,GOLD,True)
        val=bits[offset:offset+n]
        for j in range(0,len(val),16):
            txt(d,(30,526+51*(j//16)),' '.join(val[k:k+8] for k in range(j,min(j+16,len(val)),8)),34,WHITE,False,True)
        foot(d,'Decode the highlighted field',explain,'Cyan cells are 1. Dark cells are 0.')
        save(im,3500)
    frames[0].save(out,save_all=True,append_images=frames[1:],duration=delays,loop=0,disposal=2,optimize=False)
if __name__=='__main__':
    film(Path(sys.argv[1]),Path(sys.argv[2]))
