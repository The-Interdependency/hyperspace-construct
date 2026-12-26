'use strict';
// Exercise the emitted binary through the reader, including corruption that
// would still spell the right word if someone ignored its spatial program.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {read, inspect, encode, compile, place} = require('./word');
const Bits = require('../src/gnl-bits');
const Gnl = require('../src/gnl');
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
    assert.equal(result.packet.version,2);
    assert.equal(result.baseline.radius,1);
    assert.deepEqual(result.baseline.glyphs,[' ', ...'abcdefghijklmnopqrstuvwxyz']);
    assert.equal(result.circles.map(c=>c.id.slice(0,-4)).join(''),word.replaceAll('-',''));
    assert.equal(new Set(result.circles.map(c=>c.path)).size,result.circles.length);
    for (const c of result.circles) {
      assert.deepEqual(c.center,result.baseline.center);
      const turn = result.baseline.glyphs.indexOf(c.id.slice(0,-4)) / 27;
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
assert.deepEqual(ns.map(n=>n.tip.heading),[14/27,14/27,14/27]);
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
assert.ok(co.occurrences.find(o=>o.id==='-.gnl').turn===null);
assert.deepEqual(co.occurrences.find(o=>o.id==='-.gnl').localBearing,{chart:'marks',turn:[20,33]});
assert.deepEqual(co.circles[0].center,co.circles.at(-1).center);
// A literal SPACE consumes an occurrence as well as carrying zero turn.
const literal=place({op:'sequence',children:[{id:' .gnl',op:'ray',turn:[0,27]}]});
assert.equal(literal.occurrences[1].tip.y,-0.5);
const coincident=place({op:'star',host:'left',children:[
  {id:'s.gnl',op:'ray',turn:[19,27]}, {id:'s.gnl',op:'ray',turn:[19,27]}]});
assert.equal(coincident.circles.length,2);
assert.deepEqual(coincident.circles[0].point,coincident.circles[1].point);
assert.notEqual(coincident.circles[0].path,coincident.circles[1].path);
const legacy=inspect(encode({...running.packet,version:1}));
assert.deepEqual(legacy.occurrences[3].origin,legacy.occurrences[2].tip);
const broken=read(bytes).packet;
broken.frame.children[0].children[1].turn=[2,27];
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
