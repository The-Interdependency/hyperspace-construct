'use strict';

const fs = require('node:fs');
const path = require('node:path');
const Bits = require('../src/gnl-bits');
const F = require('../src/frequency235');
const Word = require('./word');

const utf8 = new TextDecoder('utf-8', {fatal:true, ignoreBOM:true});
const MAGIC = Buffer.from([0xfd, 1]);
const NONE = 0xffffffff;
const POLAR = NONE - 1;
const TAG = {scalar:0, spelling:1, word:2, definition:3};
function check(ok, message) { if (!ok) throw Error(message); }
function uint(value) {
  const field = Buffer.alloc(4);
  field.writeUInt32BE(value);
  return field;
}
function field(bytes) { return Buffer.concat([uint(bytes.length), bytes]); }
function string(s) {
  check(typeof s === 'string' && Buffer.from(s).toString() === s, 'Invalid source string');
  return field(Buffer.from(s));
}
function scalarBytes(s) {
  const [i,n] = F.turn(s);
  return n === 235 ? Buffer.from([i]) : Buffer.from([255,i >> 16,(i >> 8) & 255,i & 255]);
}
function cursor(input) {
  const bytes = Buffer.from(input);
  let offset = 0;
  function take(n) {
    check(n <= bytes.length-offset, 'Truncated definition field');
    const value = bytes.subarray(offset, offset+n);
    offset += n;
    return value;
  }
  function number() { return take(4).readUInt32BE(); }
  function block() { return take(number()); }
  function scalar() {
    const i = take(1)[0];
    if (i === 255) return F.scalarAt(take(3).readUIntBE(0,3));
    check(i < 235, 'Reserved scalar slot');
    return F.glyphs[i];
  }
  return {take, number, block, scalar, done:() => offset === bytes.length, position:() => offset};
}
function tokenize(text) {
  return text.match(/[\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]/gu) || [];
}
function attachment(site, count) {
  if (site == null) return uint(NONE);
  if (Array.isArray(site?.turn)) {
    const [n,d] = site.turn;
    check(site.turn.length === 2 && Number.isInteger(n) && Number.isInteger(d) &&
      n >= 0 && n < d && d <= NONE, 'Invalid SPACE location on the unit circle');
    return Buffer.concat([uint(POLAR),uint(n),uint(d)]);
  }
  check(Number.isInteger(site) && site >= 0 && site < count && site < POLAR, 'SPACE occurrence outside child interior');
  return uint(site);
}
function getAttachment(input) {
  const tag = input.number();
  if (tag === NONE) return null;
  if (tag !== POLAR) return tag;
  const turn = [input.number(),input.number()];
  check(turn[0] < turn[1], 'Invalid stored SPACE location');
  return {turn};
}
function compile(spec, directory = '.') {
  const collection = Array.isArray(spec.definitions);
  const tokens = collection ? spec.definitions : (spec.tokens || tokenize(spec.text));
  check(Array.isArray(tokens) && tokens.length > 0 && spec.name, 'Expected named, nonempty construction');
  const words = spec.words || {};
  const chunks = [MAGIC, Buffer.from([Number(collection)]), string(spec.name), string(spec.source || ''),
    attachment(spec.entry, tokens.length), uint(tokens.length)];
  const recovered = [];
  tokens.forEach((item, i) => {
    let tag, data, entry = uint(NONE);
    if (collection) {
      tag = TAG.definition;
      data = fs.readFileSync(path.resolve(directory, item));
      check(!read(data).collection, 'Expected a definition in this collection');
    } else {
      const token = typeof item === 'string' ? item : item.text;
      check(typeof token === 'string' && token.length && Buffer.from(token).toString() === token, 'Invalid token');
      recovered.push(token);
      const word = typeof item === 'object' && item.file || (Object.hasOwn(words,token) && words[token]);
      const chars = Array.from(token);
      const isWord = typeof item === 'object' ? item.kind === 'word' || Boolean(word) : /^[\p{L}\p{M}\p{N}]+$/u.test(token);
      if (isWord) {
        entry = attachment(typeof item === 'object' && item.entry != null ? item.entry : spec.entries?.[i], chars.length);
        if (word) {
          tag = TAG.word;
          data = fs.readFileSync(path.resolve(directory, word));
          check(Word.read(data).recovered === token, 'Embedded word spelling differs');
        } else {
          tag = TAG.spelling;
          data = Buffer.concat(chars.map(scalarBytes));
        }
      } else {
        check(chars.length === 1, 'Expected an individual punctuation, symbol or whitespace occurrence');
        tag = TAG.scalar;
        data = scalarBytes(token);
      }
    }
    chunks.push(Buffer.from([tag]), entry, field(data));
  });
  if (!collection) check(recovered.join('') === spec.text, 'Tokens differ from source text');
  const bytes = Buffer.from(Bits.encode({left:0,right:0,radius:0,payload:Buffer.concat(chunks)}));
  read(bytes);
  return bytes;
}

function wordInterior(bytes, embedded) {
  if (embedded) {
    const word = Word.inspect(bytes);
    check(word.packet.version === 3, 'Definition requires a 235-carrier spatial word');
    return {text:word.recovered, frame:word.packet, rays:word.circles.map(c => ({
      path:c.path, glyph:c.id.slice(0,-4), depth:c.depth, turn:c.turn
    }))};
  }
  const input = cursor(bytes), rays = [];
  while (!input.done()) {
    const glyph = input.scalar();
    rays.push({path:'word/'+rays.length, glyph, depth:rays.length+1, turn:F.turn(glyph)});
  }
  check(rays.length, 'Empty spelling');
  return {text:rays.map(r=>r.glyph).join(''), rays};
}

function read(bytes, nesting = 0) {
  check(nesting <= 1, 'Nested definition collections are unsupported');
  const envelope = Bits.decode(bytes);
  const input = cursor(envelope.payload);
  check(!envelope.left && !envelope.right && !envelope.radius && input.take(2).equals(MAGIC), 'Invalid definition envelope');
  const kind = input.take(1)[0];
  check(kind <= 1 && (!nesting || !kind), 'Invalid definition kind');
  const name = utf8.decode(input.block()), source = utf8.decode(input.block());
  const entry = getAttachment(input), count = input.number(), children = [];
  check(name && count && (typeof entry !== 'number' || entry < count), 'Invalid definition header');
  for (let i=0; i<count; i++) {
    const startBit = 4 + 8*input.position();
    const tag = input.take(1)[0], landmark = getAttachment(input), data = input.block();
    const row = {index:i, depth:i+1, startBit, endBit:4+8*input.position()};
    if (kind) {
      check(tag === TAG.definition && landmark === null, 'Invalid collection member');
      const child = read(data, nesting+1);
      Object.assign(row,{kind:'definition', text:child.name, turn:child.turn, child});
    } else if (tag === TAG.scalar) {
      const atom = cursor(data), glyph = atom.scalar();
      check(atom.done() && landmark === null, 'Invalid scalar member');
      Object.assign(row,{kind:'scalar',text:glyph,turn:F.turn(glyph)});
    } else {
      check(tag === TAG.word || tag === TAG.spelling, 'Unknown word representation');
      const child = wordInterior(data, tag === TAG.word);
      check(typeof landmark !== 'number' || landmark < child.rays.length, 'Invalid word SPACE occurrence');
      // A scalar tip is its retained SPACE site. Radial projection from
      // the common center preserves this exact ray at the enclosing scale.
      const site = child.rays[landmark];
      Object.assign(row,{kind:'word',text:child.text,landmark:site?.path ?? landmark,
        turn:landmark?.turn ?? site?.turn ?? (child.rays.length === 1 ? child.rays[0].turn : null),child});
    }
    children.push(row);
  }
  check(input.done(), 'Unexpected trailing definition bytes');
  return {profile:'hc.spatial-definition/1',collection:Boolean(kind),name,source,
    text:kind ? null : children.map(c=>c.text).join(''), entry,
    turn:entry?.turn ?? children[entry]?.turn ?? null, children};
}

// A frame's SPACE is its local origin. Each child opens at the tip of its
// incoming spoke. Local polar fields remain exact when a projection collapses.
function geometry(record) {
  const rows = [];
  function visit(children, parent, center, scaleDepth, heading) {
    for (const child of children) {
      const id = parent+'/'+(child.index ?? child.path);
      const depth = scaleDepth + child.depth;
      const angle = child.turn && heading != null ? (heading + child.turn[0]/child.turn[1]) % 1 : null;
      const r = 2 ** -depth;
      let tip = null;
      if (center && angle != null && r) {
        const a = angle*2*Math.PI;
        const p = [center[0]+r*Math.sin(a),center[1]-r*Math.cos(a)];
        if (p[0] !== center[0] || p[1] !== center[1]) tip = p;
      }
      let measuredTurn = null;
      if (tip) {
        const dx = tip[0] - center[0], dy = tip[1] - center[1];
        measuredTurn = (Math.atan2(dx,-dy)/(2*Math.PI)+1)%1;
      }
      rows.push({id,parent,measuredTurn,kind:child.kind || 'glyph',text:child.text ?? child.glyph,
        localDepth:child.depth,depth,localTurn:child.turn,center,space:tip});
      if (child.child) visit(child.child.children || child.child.rays,id,tip,depth,angle);
    }
  }
  visit(record.children,'root',[0,0],0,0);
  return rows;
}

module.exports = {compile,read,geometry,tokenize};
if (require.main === module) {
  try {
    const [op,file,out] = process.argv.slice(2);
    if (op === 'build' && out) {
      const bytes = compile(JSON.parse(fs.readFileSync(file,'utf8')),path.dirname(file));
      // Atomic, no-clobber publication. An identical retry is successful.
      const temp = fs.mkdtempSync(path.join(path.dirname(out),'.definition-'));
      try {
        const stage = path.join(temp,'record');
        fs.writeFileSync(stage,bytes);
        try { fs.linkSync(stage,out); }
        catch (e) { if (e.code !== 'EEXIST' || !fs.readFileSync(out).equals(bytes)) throw e; }
      } finally { fs.rmSync(temp,{recursive:true,force:true}); }
    } else if (op === 'inspect') {
      const record = read(fs.readFileSync(file));
      console.log(JSON.stringify({...record,geometry:geometry(record)}, null, 2));
    } else throw Error('Use build <recipe.json> <output.gnl> or inspect <file.gnl>');
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
