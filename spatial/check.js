'use strict';
// Exercise the emitted binary through the reader, including corruption that
// would still spell the right word if someone ignored its spatial program.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {read, inspect, encode, compile, place} = require('./word');
const Bits = require('../src/gnl-bits');
const Gnl = require('../src/gnl');
const table = require('../src/data/frequency_even_235.json');
const carrier = [];
for (const [hex,,,slot] of table.rows) carrier[slot]=Buffer.from(hex.replaceAll(' ',''),'hex').toString('utf8');
const root = process.argv[2];
const words = {running:2,happiness:2,reductionism:3,unendurability:3,making:2,'co-operate':2,dying:1};
function variant(word,n=1) {
  return fs.readFileSync(path.join(root, 'construction-' + String(n).padStart(2,'0'), word+'.gnl'));
}
const near = (a,b) => assert.ok(Math.abs(a-b)<1e-12, a+' != '+b);
let count = 0;
for (const [word,num] of Object.entries(words)) {
  for (let n=1; n<=num; n++) {
    const bytes = variant(word,n);
    const result = inspect(bytes);
    assert.equal(result.recovered,word);
    assert.deepEqual(encode(result.packet),bytes);
    assert.equal(result.occurrences.filter(o=>o.op==='ray').map(o=>o.id.slice(0,-4)).join(''),word);
    assert.ok(result.packet.sources[' .gnl']);
    assert.equal(result.ports.length,1);
    for (const ray of result.occurrences.filter(o=>o.op==='ray' && o.turn)) {
      near(Math.hypot(ray.tip.x-ray.origin.x, ray.tip.y-ray.origin.y),2**-ray.depth);
      near(ray.tip.heading,(ray.origin.heading+ray.turn[0]/ray.turn[1])%1);
    }
    assert.equal(result.packet.version,3);
    assert.equal(result.baseline.radius,1);
    assert.deepEqual(result.baseline.glyphs,carrier);
    assert.equal(result.packet.chart,table.profile);
    assert.equal(result.circles.map(c=>c.id.slice(0,-4)).join(''),word);
    assert.equal(new Set(result.circles.map(c=>c.path)).size,result.circles.length);
    for (const c of result.circles) {
      assert.deepEqual(c.center,result.baseline.center);
      const slot = carrier.indexOf(c.id.slice(0,-4));
      assert.deepEqual(c.turn,[slot,235]);
      const turn = slot / 235;
      near(c.point.x,2**-c.depth * Math.sin(2*Math.PI*turn));
      near(c.point.y,-(2**-c.depth) * Math.cos(2*Math.PI*turn));
    }
    count++;
  }
}
const bytes=variant('running'), running=inspect(bytes);
const ns=running.occurrences.filter(o=>o.id==='n.gnl');
assert.deepEqual(ns.map(n=>n.path),['word/0/2','word/1','word/2/1']);
assert.deepEqual(ns.map(n=>n.localDepth),[3,2,0]);
assert.deepEqual(running.packet.parts.map(p=>p.id),['run.gnl','n.gnl','-ing.gnl']);
assert.deepEqual(ns.map(n=>n.tip.heading),[166/235,166/235,166/235]);
assert.deepEqual(ns.map(n=>2**-n.depth),[1/16,1/4,1/8]);
const spokes=running.occurrences.filter(o=>o.path.startsWith('word/2/'));
assert.deepEqual(spokes.map(o=>o.depth),[3,3,3]);
assert.deepEqual(spokes.map(o=>o.origin),[spokes[0].origin,spokes[0].origin,spokes[0].origin]);
assert.equal(running.ports[0].hostSide,'left');
assert.deepEqual(running.ports[0].center,running.baseline.center);
const alt=inspect(variant('running',2));
assert.notEqual(running.packet.parts[1].owner,alt.packet.parts[1].owner);
const happy=inspect(variant('happiness'));
assert.equal(happy.packet.frame.children[0].children[4],null);
assert.equal(Gnl.decode(Buffer.from(happy.packet.sources['happy.gnl'],'base64')).references[4],'y.gnl');
assert.equal(inspect(variant('dying')).packet.mode,'wide-boundary');
const co=inspect(variant('co-operate'));
assert.equal(co.ports[0].hostSide,'right');
assert.equal(co.occurrences.filter(o=>o.id==='-.gnl').length,1);
assert.deepEqual(co.occurrences.find(o=>o.id==='-.gnl').turn,[78,235]);
assert.deepEqual(co.circles[0].center,co.circles.at(-1).center);
// A literal SPACE consumes an occurrence as well as carrying zero turn.
const literalSpace=place({op:'sequence',children:[{id:' .gnl',op:'ray',turn:[0,235]}]});
assert.equal(literalSpace.occurrences[1].tip.y,-0.5);
const coincident=place({op:'star',host:'left',children:[
  {id:'s.gnl',op:'ray',turn:[carrier.indexOf('s'),235]}, {id:'s.gnl',op:'ray',turn:[carrier.indexOf('s'),235]}]});
assert.equal(coincident.circles.length,2);
assert.deepEqual(coincident.circles[0].point,coincident.circles[1].point);
assert.notEqual(coincident.circles[0].path,coincident.circles[1].path);
// Exercise authentic legacy files by reconstructing the exact historical seed.
const patch = {schema:'hc.spelling-patch/1',mode:'boundary-scalar',target:'running',
  root_reference:'run.gnl',affix_reference:'-ing.gnl',side:'suffix',
  patches:[{reference:'run.gnl',span:[3,3],remove:'',insert_references:['n.gnl']},
    {reference:'-ing.gnl',span:[0,0],remove:'',insert_references:[]}],
  ordered_segments:running.packet.parts.map(p=>({reference:p.id,span:p.span}))};
const hashes=['9622aaaff7227e572814f1acd236b448ecb86c4032e26a5acae695f9c1e309e5',
  'd0e4873c634511bed791c48855c64e4f3853f34926b1d3233e2df293b4da6f4d'];
for (const version of [1,2]) {
  const old=encode(compile(patch,running.packet.sources,null,version).packet);
  assert.equal(require('node:crypto').createHash('sha256').update(old).digest('hex'),hashes[version-1]);
  const legacy=inspect(old);
  assert.deepEqual(legacy.occurrences.find(r=>r.id==='n.gnl').turn,[14,27]);
  if (version===1) assert.deepEqual(legacy.occurrences[3].origin,legacy.occurrences[2].tip);
}
// Independent byte oracle: every published slot must occupy the ray's one
// bearing byte. The wide fallback carries three explicit bytes after FF.
const Storage=require('../src/gnl-storage');
const literal=(text,left=0,right=0)=>Buffer.from(Gnl.encodeLiteral({glyphs:text,radius:0,left,right})).toString('base64');
const suffixBank={' .gnl':literal(' '),'s.gnl':literal('s'),'-s.gnl':literal('-s',0,15)};
function suffixCall(base) {
  return {schema:'hc.spelling-patch/1',mode:'boundary-scalar',side:'suffix',target:base+'s',
    root_reference:base+'.gnl',affix_reference:'-s.gnl',
    patches:[{reference:base+'.gnl',span:[Array.from(base).length,Array.from(base).length],remove:'',insert_references:[]},
      {reference:'-s.gnl',span:[0,0],remove:'',insert_references:[]}],
    ordered_segments:[{reference:base+'.gnl',span:[0,Array.from(base).length]},{reference:'-s.gnl',span:[0,1]}]};
}
for (const g of [...carrier,'🌱','\u{10FFFF}']) {
  const name=Storage.encodeName(g+'.gnl');
  const {packet}=compile(suffixCall(g),{...suffixBank,[name]:literal(g)});
  const bytes=encode(packet);
  const idx=Object.keys(packet.sources).indexOf(name);
  const slot=carrier.indexOf(g);
  const value=(g.codePointAt(0)-32+0x110000)%0x110000;
  const field=slot>=0?[slot]:[255,value>>>16,(value>>>8)&255,value&255];
  const ray=Buffer.from([1,idx>>>8,idx&255,...field]);
  const instructions=Buffer.from(Bits.decode(bytes).payload);
  assert.deepEqual(instructions.subarray(-8-ray.length,-8),ray);
  assert.equal(inspect(bytes).recovered,g+'s');
  assert.deepEqual(inspect(bytes).circles[0].turn,slot>=0?[slot,235]:[value,0x110000]);
}
const oldBase=encode(compile(patch,running.packet.sources,null,2).packet);
const nativeRun=Buffer.from(Gnl.encodeReferences({references:['run.gnl','n.gnl','-ing.gnl'],left:0,right:0,radius:3}));
const mixed=compile(suffixCall('running'),{...running.packet.sources,...suffixBank,'running.gnl':nativeRun.toString('base64')},oldBase);
const reopened=inspect(encode(mixed.packet));
assert.deepEqual(Buffer.from(reopened.packet.baseRecord,'base64'),oldBase);
assert.ok(reopened.circles.every(c=>c.turn[1]===235));
const broken=read(bytes).packet;
broken.frame.children[0].children[1].turn=[2,235];
assert.throws(()=>read(encode(broken)));
const badPort=read(bytes).packet;
badPort.frame.children[2].host='right';
assert.throws(()=>read(encode(badPort)));
const env=Bits.decode(bytes);
assert.throws(()=>read(Bits.encode({...env,radius:2})));
assert.throws(()=>read(bytes.subarray(0,-1)));
console.log(count+' spatial records passed reconstruction, geometry and binary checks.');
if (process.argv[3]) {
  const nested = process.argv[3];
  for (const [target,base] of [['reductionism','reduction'],['unendurability','endurability']]) {
    const original = fs.readFileSync(path.join(nested,'construction-01',base+'.gnl'));
    for (let i=1; i<=3; i++) {
      const location=path.join(nested,'construction-0'+i,target+'.gnl');
      const result=inspect(fs.readFileSync(location));
      assert.equal(result.recovered,target);
      assert.deepEqual(Buffer.from(result.packet.baseRecord,'base64'),original);
      const rootOccurrence=result.occurrences.find(r=>r.id===base+'.gnl');
      assert.ok(rootOccurrence);
      assert.ok(result.ports.some(port=>port.star.startsWith(rootOccurrence.path+'/')));
      assert.ok(result.ports.some(port=>!port.star.startsWith(rootOccurrence.path+'/')));
    }
  }
  console.log('Six nested variants reopened with both star ports and exact inner file bytes.');
}
