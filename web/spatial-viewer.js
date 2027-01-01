/* Offline inspector. Built by node tools/spatial-view.js; reads actual .gnl bytes.
 * No input becomes a bearing profile, and no source text is normalized.
 */
'use strict';
const el=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const B=HCBearings.create(HCExamples.table),S=HCSpatial;
let bytes,packet,filename,trail=[],visits=0,bytePage=0,glyph='r';
function svg(tag,attrs={},text){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text!==undefined)n.textContent=text;return n;}
function node(id){return packet.geometry.frames[id];}
function current(){return node(trail.at(-1)||packet.spec.root);}
function label(n){return n.kind==='atom'?(n.text===' '?'SPACE':n.text):n.text;}
function button(text,run){const b=document.createElement('button');b.textContent=text;b.onclick=()=>{run();visits++;el('choice-panel').hidden=visits<3;};return b;}
function hexBytes(hex){return Uint8Array.from(hex.match(/../g),s=>parseInt(s,16));}
function setFile(name,b){
  const next=S.decode(b,B,{allowLegacy:true});
  packet=next;bytes=b;filename=name;trail=[packet.spec.root];bytePage=0;
  glyph=[...current().text][0];el('choice').value=packet.spec.display;
  el('choice').disabled=packet.schema==='hc.spatial/1';
  draw();
}
function radiusLabel(depth){
  return ['1','½','¼','⅛'][depth]??('2^−'+depth);
}
function save(name,data,type='application/octet-stream'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function carriers(){
  el('carriers').replaceChildren();
  for(const [choice,title]of [['widdershins','Widdershins'],['probability-equalized','Probability equalized'],['clockwise','Clockwise']]){
    const div=document.createElement('div'),h=document.createElement('h3');h.textContent=title;div.append(h);const s=svg('svg',{viewBox:'0 0 320 320',role:'img','aria-label':title+' bearing circle'});div.append(s);
    s.append(svg('circle',{cx:160,cy:160,r:118,fill:'none',stroke:'#70869a'}));
    for(const row of B.rows){const b=B.bearing(row.glyph,choice),[x,y]=b.point;s.append(svg('circle',{cx:160+x*118,cy:160-y*118,r:row.glyph===glyph?5:1.6,fill:row.glyph===glyph?'#f2bc67':'#6b829a'}));}
    const b=B.bearing(glyph,choice),[x,y]=b.point;s.append(svg('line',{x1:160,y1:160,x2:160+x*118,y2:160-y*118,stroke:'#f2bc67','stroke-width':3}));s.append(svg('text',{x:160,y:17,'text-anchor':'middle','font-size':13},'SPACE'));s.append(svg('text',{x:160,y:306,'text-anchor':'middle','font-size':19},(glyph===' '?'SPACE':glyph)+' · '+b.turn.join('/')+' turn'));
    el('carriers').append(div);
  }
  const b=B.bearing(glyph,packet.spec.display);el('bearing').textContent='U+'+glyph.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')+' · UTF-8 '+Array.from(new TextEncoder().encode(glyph),v=>v.toString(16).toUpperCase().padStart(2,'0')).join(' ')+' · '+b.evidence;
}
function draw(){
  const f=current(),n=packet.spec.nodes[f.id];el('status').textContent=filename+' · '+S.occurrences(packet).length+' retained occurrences';el('focus').textContent=label(f);el('back').disabled=trail.length<2;
  const legacy=packet.schema==='hc.spatial/1';
  el('context').textContent='Whole bearing '+f.bearing.join('/')+' turn. '+
    (legacy?'Historical HCS1 geometry. Rebuild from source for corrected radii.':
    f.kind==='atom'?'One exact scalar bearing.':
    'Each attachment halves earlier radii. Hollow points mark SPACE entry and solid points mark exit.');
  el('glyphs').replaceChildren(...[...new Set([...f.text])].map(g=>button(g===' '?'SPACE':g,()=>{glyph=g;carriers();})));
  el('alpha-option').disabled=Object.values(packet.spec.nodes).some(n=>n.kind==='atom'&&!/^[ a-z]$/.test(n.glyph));
  carriers();el('parts').replaceChildren();el('flat').replaceChildren();el('cylinder').replaceChildren();
  const flat=el('flat'),cyl=el('cylinder'),cx=230,cy=190,R=155;
  flat.append(svg('circle',{cx,cy,r:R,fill:'none',stroke:'#70869a'}));flat.append(svg('circle',{cx,cy,r:5,fill:'#f4f8fc'}));flat.append(svg('text',{x:cx+9,y:cy-10,'font-size':16},'SPACE'));
  const rings=f.circles,step=Math.min(28,235/Math.max(1,rings.length-1));
  for(const [i,c]of rings.entries()){
    const t=c.turn,pt=S.point(t),r=f.kind==='atom'?1:2**(-c.depth),name=f.kind==='atom'?label(f):label(node(c.ref));
    flat.append(svg('circle',{cx,cy,r:R*r,fill:'none',stroke:'#456079'}));flat.append(svg('line',{x1:cx,y1:cy,x2:cx+pt[0]*R*r,y2:cy-pt[1]*R*r,stroke:'#f2bc67','stroke-width':2}));flat.append(svg('circle',{cx:cx+pt[0]*R*r,cy:cy-pt[1]*R*r,r:4,fill:'#f2bc67'}));
    if(c.exitRay){
      const [x,y]=c.entryRay.to;
      flat.append(svg('circle',{cx:cx+x*R,cy:cy-y*R,r:6,stroke:'#9ee7ea','stroke-width':2,fill:'none'}));
    }
    const y=75+i*step,ex=190,rx=130,ry=37;
    cyl.append(svg('ellipse',{cx:ex,cy:y,rx,ry,fill:'#101d2d',stroke:'#70869a'}));cyl.append(svg('line',{x1:ex,y1:y,x2:ex+pt[0]*rx,y2:y-pt[1]*ry,stroke:'#f2bc67','stroke-width':2}));cyl.append(svg('circle',{cx:ex+pt[0]*rx,cy:y-pt[1]*ry,r:4,fill:'#f2bc67'}));cyl.append(svg('text',{x:330,y:y+5,'font-size':14},(i+1)+'. '+(name===' '?'SPACE':name).slice(0,13)));
    if(f.kind!=='atom'){
      const child=node(c.ref);
      const part=child.kind==='affix'?child.identity.slice(0,-4):name;
      el('parts').append(button((i+1)+'. '+part+' · '+radiusLabel(c.depth)+' R',()=>{trail.push(c.ref);glyph=[...child.text][0];draw();}));
    }
  }
  cyl.append(svg('text',{x:25,y:360,'font-size':15},'Unit circles · order runs downward'));
  el('record').textContent=JSON.stringify({node:n,geometry:f,provenance:packet.spec.provenance},null,2);showBytes();
}
function showBytes(){
  const e=HCGnlBits.decode(bytes),marker=String.fromCharCode(...e.payload.slice(1,5));
  el('encoding').textContent='Original file: '+bytes.length+' bytes. 4 left bits | '+e.payload.length+' payload bytes (FE '+marker+' + UTF-8 construction) | radius '+e.radius+' (8 bits) | 4 right bits. Changing a view does not change these bytes.';
  const start=bytePage*16,end=Math.min(bytes.length,start+16);el('bits').textContent='Physical bytes '+start+'–'+(end-1)+' of '+bytes.length+'\n\n'+Array.from(bytes.slice(start,end),(v,i)=>(start+i).toString().padStart(6)+'  '+v.toString(16).toUpperCase().padStart(2,'0')+'  '+v.toString(2).padStart(8,'0')).join('\n');el('prevbytes').disabled=!bytePage;el('nextbytes').disabled=end===bytes.length;
}
Object.keys(HCExamples.files).forEach(name=>{const o=document.createElement('option');o.value=name;o.textContent=name;el('example').append(o);});
el('example').value='running.gnl';el('example').onchange=()=>setFile(el('example').value,hexBytes(HCExamples.files[el('example').value]));
el('back').onclick=()=>{trail.pop();glyph=[...current().text][0];draw();};
el('download').onclick=()=>save(filename,bytes);el('allbits').onclick=()=>save(filename+'.bits.txt',Array.from(bytes,v=>v.toString(2).padStart(8,'0')).join(' ')+'\n','text/plain');
el('prevbytes').onclick=()=>{bytePage--;showBytes();};el('nextbytes').onclick=()=>{bytePage++;showBytes();};
el('choice').onchange=()=>{try{const spec=JSON.parse(JSON.stringify(packet.spec));spec.display=el('choice').value;packet=S.construct(spec,B);draw();}catch(e){el('choice').value=packet.spec.display;el('status').textContent=e.message;}};
el('open').onchange=async()=>{try{const f=el('open').files[0];if(f.size>16*1024*1024)throw Error('File exceeds 16 MiB.');setFile(f.name,new Uint8Array(await f.arrayBuffer()));}catch(e){el('status').textContent=e.message;}};
setFile('running.gnl',hexBytes(HCExamples.files['running.gnl']));
