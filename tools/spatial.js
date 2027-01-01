#!/usr/bin/env node
'use strict';
/* Usage: node tools/spatial.js build-examples [OUTPUT_DIRECTORY]
 *        node tools/spatial.js inspect WORD.gnl
 *        node tools/spatial.js definition INPUT.json OUTPUT_DIRECTORY
 *        node tools/spatial.js word PATCHES.json CATALOG OUTPUT_DIRECTORY ALTERNATIVE
 * JSON definition input supplies exact parts whose concatenation is its text.
 * Word input is word.opr's JSONL or JSON array; alternatives require selection.
 */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const G=require('../src/gnl.js'),Storage=require('../src/gnl-storage.js');
const S=require('../src/spatial.js'),B=require('../src/bearings.js');
const ROOT=path.resolve(__dirname,'..');
const table=JSON.parse(fs.readFileSync(path.join(ROOT,'spatial/data/frequency_even_235.json'),'utf8'));
const bearings=B.create(table);
const readJSON=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const copy=v=>JSON.parse(JSON.stringify(v));
const profileHash=crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT,'spatial/data/frequency_even_235.json'))).digest('hex');

function builder(load){
  const nodes=Object.create(null),records=Object.create(null);
  function canonical(name){
    const id='catalog:'+name;
    if(nodes[id])return id;
    const graph=G.resolve(name,n=>{const b=load(n);records[n]=Buffer.from(b).toString('hex');return b;});
    for(const [key,n] of Object.entries(graph.definitions)){
      // Keep the compact envelope verbatim. Its reference order, not its
      // historical occurrence depths, supplies the new local construction.
      const {children}=S.stack(n.references.map(ref=>'catalog:'+ref));
      const node={identity:key,kind:n.kind,radius:n.radius,left:n.left,right:n.right,children};
      if(n.kind==='atom')node.glyph=n.glyphs;
      else node.text=n.kind==='affix'?(n.hostSide==='left'?n.glyphs.slice(1):n.glyphs.slice(0,-1)):key.slice(0,-4);
      if(n.kind==='affix')node.hostSide=n.hostSide;
      nodes['catalog:'+key]=node;
    }
    return id;
  }
  function textOf(id){return nodes[id].kind==='atom'?nodes[id].glyph:nodes[id].text;}
  function view(id,start,end){
    const n=nodes[id],chars=[...textOf(id)];
    if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>chars.length||start>=end)throw Error('Invalid retained scalar span.');
    if(start===0 && end===chars.length)return id;
    const key=id+'#span:'+start+':'+end;
    if(nodes[key])return key;
    let offset=0;const refs=[];
    for(const e of n.children){
      const count=[...textOf(e.ref)].length,a=Math.max(0,start-offset),b=Math.min(count,end-offset);
      if(a<b)refs.push(view(e.ref,a,b));
      offset+=count;
    }
    nodes[key]={identity:n.identity,kind:'view',source:id,span:[start,end],text:chars.slice(start,end).join(''),left:n.left,right:n.right,...S.stack(refs)};
    return key;
  }
  function literal(text){
    G.filename(text);
    const name=text+'.gnl';
    try{return canonical(name);}catch(error){if(!String(error.message).includes('Missing source'))throw error;}
    if([...text].length===1){
      const b=G.encodeLiteral({glyphs:text,left:0,right:0,radius:0});
      records[name]=Buffer.from(b).toString('hex');
      const id='catalog:'+name;nodes[id]={identity:name,kind:'atom',glyph:text,radius:0,left:0,right:0,children:[]};return id;
    }
    const refs=[...text].map(g=>literal(g));
    if(refs.length>255)throw Error('A sequence exceeds the one-byte radius profile.');
    const id='literal:'+name;
    nodes[id]={identity:name,kind:'sequence',text,left:0,right:0,...S.stack(refs)};return id;
  }
  const spec=(root,provenance)=>({schema:'hc.spatial-spec/2',display:'probability-equalized',bearingProfile:table.profile,bearingTableSha256:profileHash,root,nodes,sourceRecords:records,provenance});
  return {nodes,canonical,view,literal,textOf,spec};
}

function fromPatch(p,load,alternatives=[p],selection=0){
  if(p.schema!=='hc.spelling-patch/1'||!p.ordered_segments?.length)throw Error('Expected ordered word.opr patch.');
  if(!Number.isInteger(selection)||!alternatives[selection]||S.canonical(alternatives[selection])!==S.canonical(p))throw Error('Selected alternative does not match the supplied patch.');
  const b=builder(load),r=b.canonical(p.root_reference),a=b.canonical(p.affix_reference);
  const base=b.nodes[r],affix=b.nodes[a];
  if(affix.kind!=='affix' || affix.hostSide!==(p.side==='suffix'?'left':'right'))throw Error('Affix attachment mismatch.');
  if((p.side==='suffix'?base.right:base.left)!==0)throw Error('Canonical base is closed on this side.');
  if(!Array.isArray(p.patches)||p.patches.length!==2)throw Error('Two operand patches required.');
  const edited=[r,a].map((id,i)=>{
    const edit=p.patches[i],chars=[...b.textOf(id)],span=edit.span;
    if(edit.reference!==b.nodes[id].identity||!Array.isArray(span)||span.length!==2||!span.every(Number.isInteger)||span[0]<0||span[1]<span[0]||span[1]>chars.length||chars.slice(...span).join('')!==edit.remove)throw Error('Patch removed span differs from canonical source.');
    const inserts=edit.insert_references.map(name=>{const key=b.canonical(name);if(b.nodes[key].kind!=='atom')throw Error('Patch insert must be a scalar.');return b.textOf(key);}).join('');
    return chars.slice(0,span[0]).join('')+inserts+chars.slice(span[1]).join('');
  });
  if((p.side==='prefix'?edited[1]+edited[0]:edited[0]+edited[1])!==p.target)throw Error('Operand edits do not produce the target.');
  const refs=p.ordered_segments.map(e=>{
    const id=b.canonical(e.reference),node=b.nodes[id];
    const allowed=e.coordinates==='glyph'?node.kind==='atom':
      e.coordinates==='affix-body'?e.reference===p.affix_reference:
      e.coordinates==='root-glyphs'?e.reference===p.root_reference&&base.kind!=='affix':
      e.coordinates==='base-affix-body'?e.reference===p.root_reference&&base.kind==='affix':false;
    if(!allowed)throw Error('Segment source coordinates do not match canonical identity.');
    return b.view(id,...e.span);
  });
  const text=refs.map(b.textOf).join('');
  if(text!==p.target)throw Error('Patch does not reconstruct target.');
  if(refs.length>255)throw Error('Word exceeds one-byte radius profile.');
  const root='word:'+G.filename(p.target);
  b.nodes[root]={identity:G.filename(p.target),kind:'word',text,left:0,right:0,...S.stack(refs)};
  return S.construct(b.spec(root,{kind:'spelling-patch',selectedAlternative:selection,alternatives:copy(alternatives),claim:'Spelling compatibility, not semantic selection or geometric derivation of the spelling edit'}),bearings);
}

function fromDefinition(input,load){
  if(input.schema!=='hc.definition-input/1'||!Array.isArray(input.parts)||input.parts.join('')!==input.text||!input.parts.length)throw Error('Definition needs explicit exact parts covering all source text.');
  G.filename(input.id);G.filename(input.term);
  const b=builder(load),refs=input.parts.map(b.literal);
  if(refs.length>255)throw Error('Definition exceeds one-byte radius profile.');
  const root='definition:'+input.id;
  b.nodes[root]={identity:input.id+'.gnl',kind:'definition',text:input.text,left:0,right:0,...S.stack(refs)};
  const packet=S.construct(b.spec(root,{kind:'definition',input:copy(input),claim:'Exact supplied definition spans; no parsing, grammar, meaning recovery or sense selection'}),bearings);
  const parent=copy(packet.spec),collection='definitions:'+input.term;
  parent.nodes[collection]={identity:input.term+'.definitions.gnl',kind:'definitions',text:input.text,left:0,right:0,...S.stack([root])};parent.root=collection;
  return [packet,S.construct(parent,bearings)];
}
function fromDefinitions(inputs,load){
  if(!Array.isArray(inputs))return fromDefinition(inputs,load);
  if(!inputs.length || inputs.length>255 || new Set(inputs.map(i=>i.id)).size!==inputs.length || inputs.some(i=>i.term!==inputs[0].term))throw Error('Supply 1–255 distinct definitions of one exact term.');
  const packets=inputs.map(i=>fromDefinition(i,load)[0]),spec=copy(packets[0].spec);
  for(const p of packets.slice(1))for(const field of ['nodes','sourceRecords'])for(const [id,value]of Object.entries(p.spec[field])){
    if(Object.prototype.hasOwnProperty.call(spec[field],id)&&S.canonical(spec[field][id])!==S.canonical(value))throw Error('Definition source identity conflict: '+id);
    spec[field][id]=value;
  }
  const root='definitions:'+inputs[0].term;
  spec.nodes[root]={identity:inputs[0].term+'.definitions.gnl',kind:'definitions',text:inputs.map(i=>i.text).join(''),left:0,right:0,...S.stack(packets.map(p=>p.spec.root))};
  spec.root=root;spec.provenance={kind:'definitions',inputs:copy(inputs),claim:'Explicit ordered definitions; no inferred relation or sense preference'};
  return [...packets,S.construct(spec,bearings)];
}
function write(directory,name,bytes){
  fs.mkdirSync(directory,{recursive:true});Storage.assertDirectory(directory);
  const target=Storage.pathFor(directory,name);
  try{const old=Storage.read(directory,name);if(!Buffer.from(old).equals(Buffer.from(bytes)))throw Error('Refusing different existing output '+target);return target;}
  catch(error){if(error.code!=='ENOENT')throw error;}
  const fd=fs.openSync(target,fs.constants.O_WRONLY|fs.constants.O_CREAT|fs.constants.O_EXCL|fs.constants.O_NOFOLLOW,0o600);
  try{fs.writeFileSync(fd,bytes);}finally{fs.closeSync(fd);}return target;
}
function sourceLoader(records){return name=>{if(!Object.prototype.hasOwnProperty.call(records,name))throw Error('Missing source '+name);return new Uint8Array(Buffer.from(records[name],'hex'));};}
function savePacket(out,p){const bytes=S.encode(p);S.decode(bytes,bearings);return write(out,p.spec.nodes[p.spec.root].identity,bytes);}
function main(args){
  const command=args.shift();
  const records=readJSON(path.join(ROOT,'spatial/inputs/sources.json')).records,load=sourceLoader(records);
  if(command==='build-examples'){
    const out=path.resolve(args[0]||path.join(ROOT,'spatial/generated'));
    const patches=readJSON(path.join(ROOT,'spatial/inputs/spelling-patches.json'));
    for(const [word,options]of Object.entries(patches)){
      // Explicit illustration selection; all witnesses remain in the emitted file.
      const p=fromPatch(options[0],load,options,0);console.log(savePacket(out,p));
    }
    for(const p of fromDefinition(readJSON(path.join(ROOT,'spatial/inputs/definition.json')),load))console.log(savePacket(out,p));
  }else if(command==='inspect'){
    const p=S.decode(fs.readFileSync(args[0]),bearings,{allowLegacy:true});
    if(p.schema==='hc.spatial/1')console.error('Historical hc.spatial/1 geometry. Rebuild from source for append-and-halve radii.');
    console.log(JSON.stringify(p,null,2));
  }else if(command==='definition'){
    for(const p of fromDefinitions(readJSON(args[0]),load))console.log(savePacket(args[1],p));
  }else if(command==='word'){
    const input=fs.readFileSync(args[0],'utf8').trim();let options;
    try{options=JSON.parse(input);}catch{options=input.split('\n').map(JSON.parse);}
    if(!Array.isArray(options))options=[options];
    const selection=args[3]===undefined?(options.length===1?0:NaN):Number(args[3]);
    if(!Number.isInteger(selection)||!options[selection])throw Error('Choose an explicit alternative index.');
    const p=fromPatch(options[selection],name=>Storage.read(args[1],name),options,selection);console.log(savePacket(args[2],p));
  }else throw Error('Use build-examples, inspect, definition, or word.');
}
if(require.main===module){try{main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={builder,fromPatch,fromDefinition,fromDefinitions,sourceLoader,bearings,savePacket};
