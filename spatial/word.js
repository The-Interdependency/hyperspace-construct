'use strict';
// hc.spatial-word/3. The native catalog and the independently packaged v1 codec
// stay intact. A spatial file embeds the exact native definitions it consumes.
const fs = require('node:fs');
const Bits = require('../src/gnl-bits');
const Gnl = require('../src/gnl');
const Storage = require('../src/gnl-storage');
const { inventories } = require('../src/model');

const Frequency = require('../src/frequency235');
const Stack = require('./stack');
const CURRENT_VERSION = 3;
const supported = version => [1,2,CURRENT_VERSION].includes(version);
const carrierId = version => version === 3 ? Frequency.profile : 'hc.central-27/1';
const utf8 = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true});
const transport = {
  spellingOf: name => Storage.decodeName(name).slice(0, -4),
  glyphReference: glyph => Storage.encodeName(Gnl.filename(glyph)),
};
function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}

function ray(glyph, version) {
  if (version === 3) return Frequency.turn(glyph);
  // This named HC chart admits the central carrier only. A mark on the
  // interface's second circle has no stipulated transport into this one.
  const i = inventories.letters.indexOf(glyph);
  return i < 0 ? null : [i, inventories.letters.length];
}

function nativeTree(graph, name, version) {
  const def = graph.definitions[name];
  const id = Storage.decodeName(name);
  if (def.kind === 'atom') return {id, op: 'ray', turn: ray(def.glyphs, version)};
  const op = def.kind === 'affix' ? 'star' : 'sequence';
  const children = def.references.map(ref => nativeTree(graph, ref, version));
  return op === 'star' ? {id, op, host: def.hostSide, children} : {id, op, children};
}

function leaves(node) {
  if (!node) return [];
  return node.op === 'ray' ? [node] : node.children.flatMap(leaves);
}

function glyph(node) {
  if (node.turn === null) return node.id.slice(0, -4);
  const [i, n] = node.turn;
  if (n === Frequency.modulus) return Frequency.scalarAt(i);
  const carrier = n === 235 ? Frequency.glyphs : inventories.letters;
  requireThat(n === carrier.length && Number.isInteger(i) && i >= 0 && i < n, 'Invalid carrier turn');
  return carrier[i];
}

// Keep a geometric window onto a complete canonical interior. Edge ordinals
// and source paths survive clipping, including gaps at either attachment edge.
function windowTree(node, start, end, cursor = {index: 0}) {
  if (!node) return null;
  if (node.op === 'ray') {
    const i = cursor.index++;
    return i >= start && i < end ? node : null;
  }
  return {...node, children: node.children.map(child => windowTree(child, start, end, cursor))};
}

function activeLeaves(node) {
  if (!node) return [];
  return node.op === 'ray' ? [node] : node.children.flatMap(activeLeaves);
}

function rebase(node, version) {
  if (!node) return null;
  if (node.op === 'ray') return {...node, turn:ray(glyph(node),version)};
  return {...node, children:node.children.map(child => rebase(child,version))};
}

function compile(patch, bank, baseBytes = null, version = CURRENT_VERSION) {
  requireThat(patch.schema === 'hc.spelling-patch/1', 'Expected a spelling patch');
  const records = new Map(), operands = new Map();
  function definition(logical) {
    if (!operands.has(logical)) {
      const name = Storage.encodeName(logical);
      const graph = Gnl.resolve(name, key => {
        const value = bank[key];
        requireThat(typeof value === 'string', 'Missing native record ' + key);
        const bytes = Buffer.from(value, 'base64');
        records.set(key, bytes.toString('base64'));
        return bytes;
      }, transport);
      operands.set(logical, nativeTree(graph, name, version));
    }
    return operands.get(logical);
  }
  definition(' .gnl');
  if (baseBytes) {
    const native = definition(patch.root_reference);
    const nested = read(baseBytes);
    requireThat(native.op === 'sequence' && nested.recovered + '.gnl' === patch.root_reference,
      'Nested word must match the canonical base identity');
    for (const [name, encoded] of Object.entries(nested.packet.sources)) {
      requireThat(!records.has(name) || records.get(name) === encoded, 'Nested native identity conflict: ' + name);
      requireThat(!Object.hasOwn(bank,name) || bank[name] === encoded, 'Catalog differs from nested source: ' + name);
      records.set(name,encoded);
    }
    const interior = nested.packet.version === version ? nested.packet.frame : rebase(nested.packet.frame,version);
    operands.set(patch.root_reference, {id:patch.root_reference, ...interior});
  }
  const edits = patch.patches.map((p, k) => {
    const id = k === 0 ? patch.root_reference : patch.affix_reference;
    requireThat(p.reference === id, 'Patch source mismatch');
    const tree = definition(id);
    const scalars = leaves(tree).map(glyph);
    const [a,b] = p.span;
    requireThat(Number.isInteger(a) && Number.isInteger(b) && a >= 0 && a <= b && b <= scalars.length &&
      scalars.slice(a,b).join('') === p.remove, 'Invalid edit span');
    return {id, span: [a,b], insert: p.insert_references};
  });
  const affix = definition(edits[1].id);
  const prefix = patch.side === 'prefix';
  requireThat(affix.op === 'star' && affix.host === (prefix ? 'right' : 'left') &&
    (prefix || patch.side === 'suffix'), 'Host site mismatch');
  const base = definition(edits[0].id);
  requireThat(base.op !== 'star' || base.host === (prefix ? 'left' : 'right'), 'Base attachment is closed');
  function pieces(edit, owner) {
    const n = leaves(definition(edit.id)).length;
    const [a,b] = edit.span;
    const edgeRight = (owner === 0) !== prefix;
    requireThat(edgeRight ? b === n : a === 0, 'Edit is away from the attachment edge');
    const parts = [];
    if (a) parts.push({owner, id: edit.id, span: [0,a]});
    for (const id of edit.insert) {
      requireThat(definition(id).op === 'ray', 'Insertion requires a scalar gonol');
      parts.push({owner, id, span: [0,1]});
    }
    if (b < n) parts.push({owner, id: edit.id, span: [b,n]});
    return parts;
  }
  const rootParts = pieces(edits[0], 0), affixParts = pieces(edits[1], 1);
  const parts = prefix ? [...affixParts,...rootParts] : [...rootParts,...affixParts];
  const segments = parts.map(p => [p.id, ...p.span]);
  requireThat(JSON.stringify(segments) === JSON.stringify(patch.ordered_segments.map(s =>
    [s.reference, ...s.span])), 'Operator and spatial construction disagree');
  const children = parts.map(p => windowTree(definition(p.id), ...p.span));
  const frame = {op:'sequence', children};
  const recovered = activeLeaves(frame).map(glyph).join('');
  requireThat(recovered === patch.target, 'Spatial construction does not reproduce target');
  const packet = {version, chart:carrierId(version), mode:patch.mode, edits, parts, frame,
    sources:Object.fromEntries([...records].sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0))};
  if (baseBytes) packet.baseRecord = Buffer.from(baseBytes).toString('base64');
  return {packet, recovered};
}

const OPCODES = {gap:0, ray:1, sequence:2, left:3, right:4};

function encode(packet) {
  const version = packet.version ?? 1;
  requireThat(supported(version), 'Unknown spatial version');
  requireThat(packet.chart === carrierId(version), 'Carrier does not match spatial version');
  const chunks = [Buffer.from([0xfe, version])];
  function byte(n) {
    requireThat(Number.isInteger(n) && n >= 0 && n <= 255, 'Field exceeds one byte');
    chunks.push(Buffer.from([n]));
  }
  function short(n) {
    requireThat(Number.isInteger(n) && n >= 0 && n <= 65535, 'Field exceeds two bytes');
    chunks.push(Buffer.from([n >>> 8, n & 255]));
  }
  const ids = new Map(Object.keys(packet.sources).map((name,i) => [Storage.decodeName(name),i]));
  function ref(id) { short(ids.get(id)); }
  function putNode(node) {
    if (!node) { byte(OPCODES.gap); return; }
    byte(OPCODES[node.op === 'star' ? node.host : node.op]);
    ref(node.id);
    if (node.op === 'ray') {
      if (version < 3) byte(node.turn ? node.turn[0] : 255);
      else {
        requireThat(node.turn && (node.turn[1] === 235 || node.turn[1] === Frequency.modulus), 'Invalid frequency-profile turn');
        glyph(node); // Validate the exact slot or the canonical fallback.
        const [index,denominator] = node.turn;
        if (denominator === 235) byte(index);
        else { byte(255); byte(index >>> 16); short(index & 65535); }
      }
    }
    else {
      byte(node.children.length);
      node.children.forEach(putNode);
    }
  }
  byte((packet.mode === 'wide-boundary' ? 1 : 0) + (packet.baseRecord ? 128 : 0));
  if (packet.baseRecord) {
    const nested = Buffer.from(packet.baseRecord,'base64');
    const size = Buffer.alloc(4);
    size.writeUInt32BE(nested.length);
    chunks.push(size, nested);
  }
  short(ids.size);
  for (const [name, encoded] of Object.entries(packet.sources)) {
    const native = Buffer.from(encoded, 'base64');
    chunks.push(Buffer.from(name, 'utf8')); byte(0);
    short(native.length); chunks.push(native);
  }
  for (const e of packet.edits) {
    ref(e.id); byte(e.span[0]); byte(e.span[1]); byte(e.insert.length);
    e.insert.forEach(ref);
  }
  byte(packet.parts.length);
  for (const p of packet.parts) {
    byte(p.owner); ref(p.id); byte(p.span[0]); byte(p.span[1]);
  }
  packet.frame.children.forEach(putNode);
  return Buffer.from(Bits.encode({left:0, right:0, radius:packet.parts.length,
    payload:Buffer.concat(chunks)}));
}

function read(bytes) {
  const {left, radius, right, payload} = Bits.decode(bytes);
  requireThat(left === 0 && right === 0 && payload[0] === 0xfe && supported(payload[1]), 'Unknown spatial envelope');
  let offset = 2;
  function take(n) {
    requireThat(offset + n <= payload.length, 'Truncated spatial field');
    const slice = payload.subarray(offset, offset+n);
    offset += n;
    return slice;
  }
  const byte = () => take(1)[0];
  const short = () => { const [a,b] = take(2); return 256*a + b; };
  const flags = byte();
  const mode = ['boundary-scalar','wide-boundary'][flags & 127];
  const baseBytes = flags & 128 ? take(Buffer.from(take(4)).readUInt32BE()) : null;
  requireThat(mode && radius > 0, 'Invalid spatial header');
  const count = short(), ids = [], sources = Object.create(null);
  for (let i = 0; i < count; i++) {
    const end = payload.indexOf(0, offset);
    requireThat(end > offset, 'Missing catalog identity');
    const name = utf8.decode(take(end-offset)); byte();
    ids.push(Storage.decodeName(name));
    sources[name] = Buffer.from(take(short())).toString('base64');
  }
  function ref() {
    const name = ids[short()];
    requireThat(name !== undefined, 'Invalid source index');
    return name;
  }
  function getNode() {
    const op = byte();
    if (op === OPCODES.gap) return null;
    const id = ref();
    if (op === OPCODES.ray) {
      const i = byte();
      if (payload[1] === 3) {
        const turn = i === 255 ? [byte()*65536 + short(), Frequency.modulus] : [i,235];
        const node = {id,op:'ray',turn};
        requireThat(glyph(node)+'.gnl' === id, 'Stored bearing disagrees with source identity');
        return node;
      }
      requireThat(i < 27 || i === 255, 'Unknown central bearing');
      return {id, op:'ray', turn:i === 255 ? null : [i,27]};
    }
    requireThat([2,3,4].includes(op), 'Unknown spatial instruction');
    const children = Array.from({length:byte()}, getNode);
    return op === 2 ? {id,op:'sequence',children} :
      {id,op:'star',host:op === 3 ? 'left' : 'right',children};
  }
  const edits = Array.from({length:2}, () => ({id:ref(), span:[byte(),byte()],
    insert:Array.from({length:byte()},ref)}));
  requireThat(byte() === radius, 'Depth and top-level arity differ');
  const parts = Array.from({length:radius}, () => ({owner:byte(),id:ref(),span:[byte(),byte()]}));
  const frame = {op:'sequence',children:Array.from({length:radius},getNode)};
  requireThat(offset === payload.length, 'Trailing spatial instructions');
  const p = {version:payload[1], chart:carrierId(payload[1]), mode, edits, parts, frame, sources};
  if (baseBytes) p.baseRecord = Buffer.from(baseBytes).toString('base64');
  // Rebuild the field from the embedded source bytes; reject divergent rays,
  // windows, ports, unreferenced records, or edges even if spelling survives.
  const patches = p.edits.map(e => {
    const graph = Gnl.resolve(Storage.encodeName(e.id), name => Buffer.from(p.sources[name], 'base64'), transport);
    const source = leaves(nativeTree(graph, graph.root,p.version)).map(glyph);
    return {reference:e.id, span:e.span, remove:source.slice(...e.span).join(''), insert_references:e.insert};
  });
  const af = Gnl.decode(Buffer.from(p.sources[Storage.encodeName(p.edits[1].id)], 'base64'));
  const recovered = activeLeaves(p.frame).map(glyph).join('');
  const checked = compile({schema:'hc.spelling-patch/1', mode:p.mode, root_reference:p.edits[0].id,
    affix_reference:p.edits[1].id, patches, side:af.left === 15 ? 'prefix' : 'suffix',
    ordered_segments:p.parts.map(s => ({reference:s.id, span:s.span})), target:recovered}, p.sources, baseBytes, p.version);
  requireThat(encode(checked.packet).equals(Buffer.from(bytes)), 'Embedded geometry and native construction differ');
  return {packet:p, recovered, radius};
}

// Each chart has its own SPACE and exact polar program. XY coordinates are
// evaluations of that program. Starting a new chart never asserts a transform
// into its parent. The port constraint records precisely which frames meet.
function placeLegacy(frame) {
  const occurrences = [], ports = [], charts = [];
  function chart(id, reason) {
    charts.push({id,reason});
    return {chart:id, x:0, y:0, heading:0};
  }
  function visit(node, path, origin, depth, localDepth) {
    const row = {path, id:node.id || null, op:node.op, depth, localDepth, origin};
    occurrences.push(row);
    if (node.op === 'ray') {
      row.turn = node.turn;
      if (node.turn === null) {
        row.tip = null;
        return chart(path + '/next-SPACE', 'carrier transport unresolved');
      }
      const heading = (origin.heading + node.turn[0] / node.turn[1]) % 1;
      const angle = 2 * Math.PI * heading;
      const radius = 2 ** -depth;
      row.tip = {chart:origin.chart, x:origin.x + radius * Math.sin(angle),
        y:origin.y - radius * Math.cos(angle), heading};
      return row.tip;
    }
    const star = node.op === 'star';
    let start = origin;
    if (star) {
      start = chart(path + '/star-SPACE', 'marked host-site pose unresolved');
      row.center = start;
      const port = {star:path, hostSide:node.host, incoming:origin, starSpace:start.chart};
      ports.push(port);
    }
    let cursor = start;
    node.children.forEach((child, i) => {
      if (!child) return;
      const exponent = star ? 0 : i + 1;
      const end = visit(child, path + '/' + i, star ? start : cursor, depth + exponent, exponent);
      if (!star) cursor = end;
    });
    if (!star) return cursor;
    // The host succeeds a prefix and precedes a suffix. A suffix has no
    // specified onward exit. Retain the incoming host frame for its join.
    const next = chart(path + '/next-SPACE', 'outgoing star transport unresolved');
    const port = ports.find(p => p.star === path);
    port.hostSpace = node.host === 'right' ? next : origin;
    return next;
  }
  visit(frame, 'word', chart('word/SPACE','word-local datum'), 0, 0);
  return {occurrences, ports, charts};
}

// v2 uses a unit reference circle and one concentric, single-bearing circle
// per active letter or literal SPACE. Circle identity is its occurrence path.
// The origin marks the shared center. U+0020 occupies the zero-turn perimeter.
function place(frame, version = CURRENT_VERSION) {
  const origin = {chart:'word/SPACE', x:0, y:0, heading:0};
  const baseline = {center:origin, radius:1, glyphs:version === 3 ? Frequency.glyphs : inventories.letters, zero:' '};
  const occurrences = [], circles = [], ports = [];
  function visit(node, path, depth, localDepth) {
    const row = {path, id:node.id || null, op:node.op, depth, localDepth, origin};
    occurrences.push(row);
    if (node.op === 'ray') {
      row.turn = node.turn;
      row.tip = null;
      if (node.turn === null) {
        const mark = inventories.marks.indexOf(glyph(node));
        if (mark >= 0) row.localBearing = {chart:'marks', turn:[mark,inventories.marks.length]};
        return;
      }
      const heading = node.turn[0] / node.turn[1];
      const radius = 2 ** -depth;
      const angle = 2 * Math.PI * heading;
      row.tip = {chart:origin.chart, x:radius*Math.sin(angle), y:-radius*Math.cos(angle), heading};
      circles.push({path, id:node.id, center:origin, depth, radius, turn:node.turn, point:row.tip});
      return;
    }
    if (node.op === 'star') {
      row.center = origin;
      ports.push({star:path, hostSide:node.host, center:origin, portBearing:null});
    }
    node.children.forEach((child, i) => {
      if (!child) return;
      const exponent = node.op === 'star' ? 0 : i + 1;
      visit(child, path + '/' + i, depth + exponent, exponent);
    });
  }
  visit(frame, 'word', 0, 0);
  const space = Stack.frameSpace(origin);
  const stack = version === 3 ? {space, layers:circles.map((circle,i) => ({
    path:circle.path, ...Stack.layer(space, Stack.frameSpace(circle.center), i+1, circle.turn, circle.depth)
  }))} : undefined;
  return {baseline, stack, circles, occurrences, ports, charts:[{id:origin.chart, reason:'common word center and baseline'}]};
}

function inspect(bytes) {
  const {packet, recovered, radius} = read(bytes);
  return {recovered, radius, ...(packet.version === 1 ? placeLegacy(packet.frame) : place(packet.frame,packet.version)), packet};
}
module.exports = {compile, encode, read, inspect, place};
if (require.main === module) {
  try {
    if (process.argv[2] === 'compile') {
      const {patches, records, baseRecord} = JSON.parse(fs.readFileSync(0,'utf8'));
      const result = patches.map(p => {
        const bytes = encode(compile(p,records, baseRecord ? Buffer.from(baseRecord,'base64') : null).packet);
        requireThat(inspect(bytes).recovered === p.target, 'Independent read failed');
        return bytes.toString('base64');
      });
      process.stdout.write(JSON.stringify(result));
    } else if (process.argv[2] === 'inspect' && process.argv.length === 4) {
      const filename = process.argv[3], bytes = fs.readFileSync(filename);
      const result = inspect(bytes);
      requireThat(require('node:path').basename(filename) === Storage.encodeName(Gnl.filename(result.recovered)), 'Filename/spelling mismatch');
      console.log(JSON.stringify(result, null, 2));
    } else throw new Error('Use inspect <word.gnl>');
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
