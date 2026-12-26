#!/usr/bin/env node
'use strict';
/* Run node tools/spatial-check.js after building examples. Independent geometry,
 * source-retention, adverse binary, and complete Unicode admission checks.
 */
// === CHECKS ===
// id: spatial_addition_and_entry
//   summary: Independently sum scalar slot integers and measure every local SPACE ray, intrinsic circle and global child transform.
// id: source_and_occurrence_retention
//   summary: Replay every source envelope and compare view spans, targets, occurrence order, repetition, definition punctuation and binary corruption failures.
// === END CHECKS ===
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const S=require('../src/spatial.js'),G=require('../src/gnl.js'),Bits=require('../src/gnl-bits.js');
const T=require('./spatial.js'),table=require('../spatial/data/frequency_even_235.json');
const folder=path.join(__dirname,'../spatial/generated');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} != ${b}`);
const slots=new Map(table.rows.map(([h,a,b,n])=>[Buffer.from(h.replaceAll(' ',''),'hex').toString(),n]));
assert.equal(slots.size,235);
let files=0,frames=0,occurrences=0;
for(const file of fs.readdirSync(folder).filter(n=>n.endsWith('.gnl'))){
  const bytes=fs.readFileSync(path.join(folder,file)),p=S.decode(bytes,T.bearings),root=p.geometry.frames[p.spec.root];
  assert.ok(Buffer.from(S.encode(p)).equals(bytes));
  const all=S.occurrences(p);occurrences+=all.length;
  const spelling=all.filter(o=>p.spec.nodes[o.id].kind==='atom').map(o=>p.spec.nodes[o.id].glyph).join('');
  assert.equal(spelling,root.text);
  assert.equal(new Set(all.map(o=>o.path)).size,all.length);
  for(const [name,hex]of Object.entries(p.spec.sourceRecords)){
    const graph=G.resolve(name,n=>new Uint8Array(Buffer.from(p.spec.sourceRecords[n],'hex')));
    const source=graph.definitions[name],n=p.spec.nodes['catalog:'+name];
    assert.equal(n.identity,name);assert.equal(n.kind,source.kind);assert.equal(n.radius,source.radius);
    assert.equal(n.left,source.left);assert.equal(n.right,source.right);
    assert.deepEqual(n.children.map(e=>e.ref),'references'in source?source.references.map(r=>'catalog:'+r):[]);
  }
  for(const [id,f]of Object.entries(p.geometry.frames)){
    frames++;const n=p.spec.nodes[id];
    const sum=[...f.text].reduce((a,c)=>a+slots.get(c),0)%235;
    assert.equal(f.bearing[0]*235,sum*f.bearing[1]);
    if(n.kind==='view')assert.equal(f.text,[...p.geometry.frames[n.source].text].slice(...n.span).join(''));
    let cumulative=0;
    for(const c of f.circles){
      assert.equal(c.unitRadius,1);assert.deepEqual(c.center,[0,0,0]);
      if(f.kind==='atom')continue;
      const child=p.geometry.frames[c.ref];
      cumulative=(cumulative+[...child.text].reduce((a,g)=>a+slots.get(g),0))%235;
      assert.equal(c.turn[0]*235,cumulative*c.turn[1]);
      assert.deepEqual(c.entryRay.from,f.space);
      near(Math.hypot(...c.entryRay.vector),2**(-c.depth));
      near(c.entryRay.to[0],Math.sin(cumulative*2*Math.PI/235)*2**(-c.depth));
      near(c.entryRay.to[1],Math.cos(cumulative*2*Math.PI/235)*2**(-c.depth));
      assert.deepEqual(c.childTransform.translation,c.entryRay.to);
    }
  }
  for(const o of all.slice(1)){
    const parentPath=o.path.slice(0,o.path.lastIndexOf('.')),index=Number(o.path.slice(o.path.lastIndexOf('.')+1));
    const parent=all.find(x=>x.path===parentPath),circle=p.geometry.frames[parent.id].circles[index];
    near(Math.hypot(...o.space.map((v,i)=>v-parent.space[i])),2**(-parent.depth-circle.depth));
  }
  if(file==='running.gnl'){
    assert.deepEqual(p.spec.nodes[p.spec.root].children.map(e=>p.spec.nodes[e.ref].identity),['run.gnl','n.gnl','-ing.gnl']);
    assert.equal(all.filter(o=>p.spec.nodes[o.id].glyph==='n').length,3);
  }
  if(file==='07541996-n.gnl'){
    assert.equal(root.text,require('../spatial/inputs/definition.json').text);
    assert.ok(all.some(o=>p.spec.nodes[o.id].glyph==='-'));
  }
  const bad=JSON.parse(JSON.stringify(p));bad.geometry.frames[bad.spec.root].circles[0].entryRay.to[0]+=0.1;
  assert.throws(()=>S.decode(S.encode(bad),T.bearings),/rays differ/);
  assert.throws(()=>S.decode(bytes.subarray(0,bytes.length-1),T.bearings));
  const altered=Buffer.from(bytes);altered[altered.length-1]^=1;
  assert.throws(()=>S.decode(altered,T.bearings),/envelope mismatch/);
  files++;
}
for(const choice of ['widdershins','probability-equalized','clockwise']){
  const seen=new Set();for(const glyph of slots.keys()){const b=T.bearings.bearing(glyph,choice);assert.ok(!seen.has(b.turn[0]));seen.add(b.turn[0]);near(Math.hypot(...b.point),1);}
}
let unicode=0;
for(let cp=0;cp<0x110000;cp++){
  if(cp>=0xd800&&cp<=0xdfff)continue;
  const b=T.bearings.bearing(String.fromCodePoint(cp),'unicode-scalar');
  assert.equal((b.turn[0]+32)%0x110000,cp);unicode++;
}
assert.throws(()=>T.bearings.bearing('\ud800'));
const patches=require('../spatial/inputs/spelling-patches.json'),load=T.sourceLoader(require('../spatial/inputs/sources.json').records);
let alternatives=0;
for(const options of Object.values(patches))for(const [i,p]of options.entries()){const built=T.fromPatch(p,load,options,i);assert.equal(built.geometry.frames[built.spec.root].text,p.target);alternatives++;}
const tampered=JSON.parse(JSON.stringify(patches.happiness[0]));tampered.patches[0].remove='x';assert.throws(()=>T.fromPatch(tampered,load),/removed span/);
const definition=require('../spatial/inputs/definition.json');
const pair=T.fromDefinitions([definition,{...definition,id:'test-second-occurrence'}],load).at(-1);
assert.equal(pair.spec.nodes[pair.spec.root].children.length,2);
assert.equal(pair.geometry.frames[pair.spec.root].text,definition.text+definition.text);
assert.deepEqual(pair.geometry.frames[pair.spec.root].circles.map(c=>c.depth),[1,2]);
assert.throws(()=>T.fromDefinitions([definition,definition],load),/distinct definitions/);
const corrupted=S.decode(fs.readFileSync(path.join(folder,'running.gnl')),T.bearings);
corrupted.spec.nodes['catalog:r.gnl'].glyph='x';assert.throws(()=>S.construct(corrupted.spec,T.bearings),/source spelling mismatch/);
const multilingual={schema:'hc.definition-input/1',term:'case-and-script',id:'unicode-identity',parts:['A',' ','ë',' ','e\u0308',' ','А',' ','汉',' ','😀',' ','!']};multilingual.text=multilingual.parts.join('');
const unicodePacket=T.fromDefinition(multilingual,load)[0],unicodeCopy=S.decode(S.encode(unicodePacket),T.bearings);
assert.equal(unicodeCopy.geometry.frames[unicodeCopy.spec.root].text,multilingual.text);
assert.notDeepEqual(T.bearings.bearing('A').turn,T.bearings.bearing('А').turn);
assert.notDeepEqual(T.bearings.bearing('e').turn,T.bearings.bearing('ë').turn);
console.log(JSON.stringify({status:'passed',files,frames,occurrences,spellingAlternatives:alternatives,unicodeScalars:unicode,claim:'Construction, retention and replay; no semantic inference'},null,2));
