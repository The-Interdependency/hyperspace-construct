#!/usr/bin/env node
'use strict';
// Local file operations only. The core codecs use no filesystem or network.
const fs = require('node:fs');
const path = require('node:path');
const G = require('../src/gnl.js');
const Bits = require('../src/gnl-bits.js');
const Storage = require('../src/gnl-storage.js');
const defaultDirectory = path.resolve(__dirname, '../English/gonols/catalog');

// The catalog is beside gnl-profile.json and seed.json in its parent directory.
// Catalog paths are transport only; payload references remain exact file identities.
const transport = Object.freeze({
  spellingOf: file => Storage.decodeName(file).slice(0, -4),
  glyphReference: glyph => Storage.encodeName(G.filename(glyph))
});
function readMetadata(directory, name) {
  const parent = path.dirname(directory);
  Storage.assertDirectory(parent);
  return JSON.parse(Buffer.from(Storage.readPhysical(parent, name)).toString('utf8'));
}
function profileAt(directory) {
  Storage.assertDirectory(directory);
  const profile = readMetadata(directory, 'gnl-profile.json');
  if (profile.profile !== 'hc.gnl/1') throw Error('Unsupported GNL directory profile.');
  Storage.assertCaseSensitive(path.dirname(directory), 'gnl-profile.json');
  if (fs.lstatSync(path.join(directory, 'a.gnl'), {throwIfNoEntry: false})) Storage.assertCaseSensitive(directory, 'a.gnl');
  return profile;
}
function loadFrom(directory) {
  const glyphs = new Map();
  return file => {
    const logical = Storage.decodeName(file);
    if (G.filename(logical.slice(0, -4)) !== logical) throw Error('Invalid catalog reference: ' + file);
    if (glyphs.has(file)) return glyphs.get(file);
    const bytes = Storage.readPhysical(directory, file);
    if (Array.from(logical.slice(0, -4)).length === 1) glyphs.set(file, bytes);
    return bytes;
  };
}
function same(a, b) { return a.length === b.length && a.every((v, i) => v === b[i]); }
function seedRecords(directory) {
  profileAt(directory);
  const seed = readMetadata(directory, 'seed.json');
  if (seed.profile !== 'hc.gnl/1') throw Error('Unknown seed profile.');
  const records = new Map();
  function add(glyphs, bytes) {
    const file = Storage.encodeName(G.filename(glyphs));
    if (records.has(file)) throw Error('Repeated seed filename: ' + file);
    records.set(file, bytes);
  }
  for (const glyphs of seed.atoms) {
    if (Array.from(glyphs).length !== 1) throw Error('A seed atom must be one Unicode scalar.');
    add(glyphs, G.encodeLiteral({glyphs, left: 0, radius: 0, right: 0}));
  }
  for (const glyphs of seed.affixiates) {
    const suffix = glyphs.startsWith('-'), prefix = glyphs.endsWith('-');
    if (suffix === prefix || Array.from(glyphs).length < 2) throw Error('Affixiate requires exactly one host-slot side: ' + glyphs);
    add(glyphs, G.encodeLiteral({glyphs, left: suffix ? 0 : 15, radius: 0, right: prefix ? 0 : 15}));
  }
  for (const item of seed.sequences) add(item.glyphs, G.encodeReferences({references: item.references.map(Storage.encodeName), left: 0, radius: item.references.length, right: 0}));
  // Resolve every candidate before any file is written. The declared seed is closed.
  for (const file of records.keys()) G.resolve(file, name => {
    if (!records.has(name)) throw Error('Seed reference is absent: ' + name);
    return records.get(name);
  }, transport);
  return records;
}
function build(directory) {
  const records = seedRecords(directory), existing = loadFrom(directory), pending = [];
  for (const [file, bytes] of records) {
    const location = path.join(directory, file);
    if (fs.lstatSync(location, {throwIfNoEntry: false})) {
      if (!same(existing(file), bytes)) throw Error('Existing gonol differs; refusing overwrite: ' + file);
    } else pending.push([location, bytes]);
  }
  for (const [location, bytes] of pending) fs.writeFileSync(location, bytes, {flag: 'wx'});
  const result = check(directory);
  return {...result, created: pending.length, unchanged: records.size - pending.length};
}
function check(directory) {
  const expected = seedRecords(directory), load = loadFrom(directory);
  for (const [file, bytes] of expected) if (!same(load(file), bytes)) throw Error('Seed bytes differ: ' + file);
  const files = fs.readdirSync(directory).filter(name => name.endsWith('.gnl')).sort();
  let byteCount = 0;
  for (const file of files) { const bytes = load(file); byteCount += bytes.length; G.resolve(file, load, transport); }
  return {profile: 'hc.gnl/1', files: files.length, seedFiles: expected.size, bytes: byteCount, result: 'PASS'};
}
function inspect(location) {
  const directory = path.dirname(location), file = path.basename(location);
  Storage.decodeName(file);
  profileAt(directory);
  const load = loadFrom(directory), bytes = load(file);
  const record = G.decode(bytes), graph = G.resolve(file, name => name === file ? bytes : load(name), transport);
  return {
    file, byteCount: bytes.length, hex: Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(' ').toUpperCase(),
    leftBits: record.left.toString(2).padStart(4, '0'), rightBits: record.right.toString(2).padStart(4, '0'),
    radiusByte: record.radius.toString(2).padStart(8, '0'), radiusDepth: record.radius,
    radiusScale: Bits.radius(record.radius).scale, payload: record,
    construction: graph,
    standing: 'Binary records and radial relations; no claim of automatic inflection, candidate ranking, or complete spatial placement.'
  };
}
function main() {
  const [command, argument, ...extra] = process.argv.slice(2);
  if (extra.length) throw Error('Too many arguments.');
  let result;
  if (command === 'build') result = build(path.resolve(argument || defaultDirectory));
  else if (command === 'check') result = check(path.resolve(argument || defaultDirectory));
  else if (command === 'inspect' && argument) result = inspect(path.resolve(argument));
  else throw Error('Usage: node tools/gnl.js build [catalog] | check [catalog] | inspect <file.gnl>; gnl-profile.json and seed.json belong in the catalog parent.');
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
}
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(error.message + '\n'); process.exitCode = 1; } }
module.exports = Object.freeze({build, check, inspect});
