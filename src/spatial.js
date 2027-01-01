/* Retained concentric unit-circle stacks. Usage: construct(spec, bearings).
 * Bearings add as exact turns. SPACE is each local frame's entry/origin;
 * the carrier's U+0020 bearing remains separately at turn zero on its rim.
 * Unit circles are intrinsic. Dyadic radial sequencing is an explicit transform.
 * See spatial/README.md for the binary format and construction boundaries.
 */
// === CONTRACTS ===
// id: additive_bearings
//   summary: Add ordered constituent bearings exactly; do not substitute endpoint-vector summation.
// id: space_entry
//   summary: Enter at the preceding exit. The child contributes its own bearing to the next exit.
// id: radial_affixiation
//   given: Ordered closed participants in a local frame, including retained SPACE occurrences.
//   then: The last participant has depth zero. Each later participant halves all earlier radii. SPACE marks entry without another halving.
// id: concentric_units
//   summary: Every participant owns a unit circle centered on its parent local SPACE before radial projection; axial separation is display only.
// id: spatial_roundtrip
//   summary: Encode the construction and its actual local rays in one binary gonol; decode reconstructs and compares every ray before acceptance.
// === END CONTRACTS ===
(function(root, factory) {
  const cjs = typeof module === 'object' && module.exports;
  const api = factory(cjs ? require('./gnl-bits.js') : root.HCGnlBits, cjs ? require('./gnl.js') : root.HCGnl);
  if(cjs) module.exports=api;
  if(root) root.HCSpatial=api;
})(typeof globalThis === 'undefined' ? null : globalThis, function(Bits,Gnl) {
  'use strict';
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  function gcd(a,b){while(b){const n=a%b;a=b;b=n;}return a;}
  function turn(n,d){const g=gcd(n,d);return [n/g,d/g];}
  function add(a,b){const g=gcd(a[1],b[1]),d=a[1]/g*b[1];return turn((a[0]*(b[1]/g)+b[0]*(a[1]/g))%d,d);}
  function point(t,r=1){const a=2*Math.PI*t[0]/t[1];return [r*Math.sin(a),r*Math.cos(a),0];}
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  function canonical(v){
    if(v===null || typeof v!=='object') return JSON.stringify(v);
    if(Array.isArray(v)) return '['+v.map(canonical).join(',')+']';
    return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}';
  }
  // Count later attachments in one reverse pass. Reusing a child never
  // changes its interior. A source SPACE shares the next participant's slot.
  const spaceRef='catalog:'+Gnl.filename(' ');
  function stack(refs){
    const children=new Array(refs.length);
    let radius=0;
    for(let i=refs.length-1;i>=0;i--){
      const ref=refs[i];
      if(ref===spaceRef){
        children[i]={ref,depth:Math.max(0,radius-1)};
      }else{
        if(radius===255)throw Error('Stack exceeds the one-byte radius profile.');
        children[i]={ref,depth:radius++};
      }
    }
    return {children,radius};
  }
  function construct(spec,bearings){
    return reconstruct(spec,bearings,false);
  }
  // Only the historical reader may enter with legacy=true.
  function reconstruct(spec,bearings,legacy){
    const version=legacy?1:2;
    if(!spec || spec.schema!=='hc.spatial-spec/'+version || !spec.nodes || !own(spec.nodes,spec.root)) throw Error('Invalid spatial specification.');
    if(Object.keys(spec.nodes).length>10000) throw Error('Spatial specification exceeds 10,000 retained definitions.');
    if(!spec.sourceRecords || typeof spec.sourceRecords!=='object')throw Error('Retained source records required.');
    const checked=new Set();
    for(const name of Object.keys(spec.sourceRecords)){
      if(checked.has(name))continue;
      const graph=Gnl.resolve(name,key=>{
        if(!own(spec.sourceRecords,key) || !/^(?:[0-9a-f]{2})+$/.test(spec.sourceRecords[key]))throw Error('Missing or invalid retained source '+key);
        return Uint8Array.from(spec.sourceRecords[key].match(/../g),h=>parseInt(h,16));
      });
      for(const [key,source]of Object.entries(graph.definitions)){
        const n=spec.nodes['catalog:'+key];
        if(!n || n.identity!==key || n.kind!==source.kind || n.radius!==source.radius || n.left!==source.left || n.right!==source.right)throw Error('Canonical source identity mismatch: '+key);
        const refs=source.references.map(ref=>'catalog:'+ref);
        const children=legacy
          ? refs.map((ref,i)=>({ref,depth:source.kind==='sequence'?i+1:0}))
          : stack(refs).children;
        if(canonical(n.children)!==canonical(children))throw Error('Canonical source interior mismatch: '+key);
        const text=source.kind==='atom'?source.glyphs:source.kind==='affix'?(source.hostSide==='left'?source.glyphs.slice(1):source.glyphs.slice(0,-1)):key.slice(0,-4);
        if((n.kind==='atom'?n.glyph:n.text)!==text)throw Error('Canonical source spelling mismatch: '+key);
        checked.add(key);
      }
    }
    const frames=Object.create(null),active=new Set();
    function visit(id,level=0){
      if(active.has(id)) throw Error('Spatial reference cycle: '+id);
      if(own(frames,id))return frames[id];
      if(level>255 || !own(spec.nodes,id))throw Error('Missing or overdeep spatial reference: '+id);
      active.add(id);
      const n=spec.nodes[id];
      if(!n || !Array.isArray(n.children) || !Number.isInteger(n.radius) || n.radius<0 || n.radius>255)throw Error('Invalid node: '+id);
      const catalog=id.startsWith('catalog:') && n.kind!=='view';
      if(!legacy && catalog && (id!=='catalog:'+n.identity || !checked.has(n.identity)))throw Error('Missing compact source: '+id);
      let total=[0,1],text='',circles=[];
      if(n.kind==='atom'){
        if(n.children.length || n.radius!==0)throw Error('Invalid atom.');
        const b=bearings.bearing(n.glyph,spec.display);
        if(b.status!=='placed')throw Error('Unplaced scalar '+JSON.stringify(n.glyph));
        total=turn(...b.turn);text=n.glyph;
        circles=[{index:0,center:[0,0,0],unitRadius:1,depth:0,turn:total,tip:point(total),glyph:n.glyph}];
      }else{
        if(!['sequence','affix','view','word','definition','definitions'].includes(n.kind) || !n.children.length)throw Error('Unsupported or empty construction: '+id);
        if(!legacy && !catalog){
          const local=stack(n.children.map(e=>e.ref));
          if(n.radius!==local.radius)throw Error('Invalid stack radius: '+id);
          if(canonical(n.children)!==canonical(local.children))throw Error('Invalid append-and-halve depths: '+id);
        }
        for(const [i,e] of n.children.entries()){
          if(!Number.isInteger(e.depth)||e.depth<0||e.depth>255)throw Error('Invalid child radial depth.');
          const child=visit(e.ref,level+1),before=total;
          total=add(total,child.bearing);text+=child.text;
          const radius=Bits.radius(e.depth).scale,entry=legacy?total:before,to=point(entry,radius);
          circles.push({index:i,ref:e.ref,center:[0,0,0],unitRadius:1,depth:e.depth,
            childBearing:child.bearing,rotationBefore:before,turn:total,
            entryRay:{from:[0,0,0],to,vector:to.slice(),turn:entry,length:radius},
            ...(legacy?{}:{exitRay:{from:[0,0,0],to:point(total,radius),turn:total,length:radius}}),
            childTransform:{translation:to.slice(),rotation:before,scaleDepth:e.depth}});
        }
        if(n.text!==text)throw Error('Constructed text differs at '+id);
        if(n.kind==='view'){
          const source=visit(n.source,level+1),span=n.span;
          if(!Array.isArray(span)||span.length!==2||!span.every(Number.isInteger)||span[0]<0||span[1]<=span[0]||span[1]>[...source.text].length||[...source.text].slice(...span).join('')!==text)throw Error('Retained source view mismatch: '+id);
        }
      }
      const f={id,kind:n.kind,identity:n.identity,text,space:[0,0,0],carrierSpace: [0,1,0],bearing:total,radius:n.radius,circles};
      frames[id]=f;active.delete(id);return f;
    }
    visit(spec.root);
    // Retain removed portions and alternative source identities even when not active.
    for(const id of Object.keys(spec.nodes))visit(id);
    return {schema:'hc.spatial/'+version,spec,geometry:{root:spec.root,frames}};
  }
  const marker=[254,72,67,83,50]; // FE HCS2
  function encode(packet){
    if(!packet || packet.schema!=='hc.spatial/2' || packet.spec?.schema!=='hc.spatial-spec/2')throw Error('Expected hc.spatial/2 packet.');
    const body=new TextEncoder().encode(canonical(packet));
    const payload=new Uint8Array(body.length+5);payload.set(marker);payload.set(body,5);
    const root=packet.spec.nodes[packet.spec.root];
    return Bits.encode({left:root.left??0,payload,radius:root.radius,right:root.right??0});
  }
  function decode(bytes,bearings,{allowLegacy=false}={}){
    if(bytes.length>16*1024*1024)throw Error('Spatial file exceeds 16 MiB.');
    const e=Bits.decode(bytes);
    const header=Array.from(e.payload.slice(0,5)),legacy=same(header,[254,72,67,83,49]);
    if(legacy&&!allowLegacy)throw Error('Historical hc.spatial/1 geometry. Inspect the original or rebuild from source.');
    if(!legacy&&!same(header,marker))throw Error('Not hc.spatial/2; compact hc.gnl/1 uses its original decoder.');
    const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(e.payload.slice(5));
    const p=JSON.parse(text);
    if(canonical(p)!==text)throw Error('Noncanonical spatial payload.');
    const rebuilt=reconstruct(p.spec,bearings,legacy);
    if(canonical(rebuilt)!==text)throw Error('Spatial rays differ from their construction.');
    const root=p.spec.nodes[p.spec.root];
    if(e.radius!==root.radius || e.left!==(root.left??0) || e.right!==(root.right??0))throw Error('Spatial envelope mismatch.');
    return rebuilt;
  }
  /** Walk occurrences, not unique definitions. Every reused child gets a path. */
  function occurrences(packet){
    const out=[];
    function walk(id,path,space,rotation,depth){
      if(out.length>=100000)throw Error('Occurrence expansion exceeds 100,000.');
      const f=packet.geometry.frames[id];out.push({path,id,space,rotation,depth});
      if(f.kind==='atom')return;
      for(const c of f.circles){
        const t=add(rotation,c.entryRay.turn),v=point(t,2**(-depth-c.depth));
        walk(c.ref,path+'.'+c.index,space.map((a,i)=>a+v[i]),add(rotation,c.rotationBefore),depth+c.depth);
      }
    }
    walk(packet.spec.root,'0',[0,0,0],[0,1],0);return out;
  }
  return Object.freeze({add,point,canonical,stack,construct,encode,decode,occurrences});
});
