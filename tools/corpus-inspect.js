#!/usr/bin/env node
'use strict';
// Native HC codec replay over the complete extracted corpus, with no packages.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const G = require('../src/gnl.js');
const S = require('../src/gnl-storage.js');
const defaultDirectory = path.resolve(__dirname, '../English/gonols/catalog');

function logicalName(id) {
  if (typeof id !== 'string') throw TypeError('A corpus file identity is required.');
  return S.decodeName(id);
}
const transport = Object.freeze({
  spellingOf: id => logicalName(id).slice(0, -4),
  glyphReference: glyph => S.encodeName(G.filename(glyph))
});

function identity(kind, glyphs) {
  const name = S.encodeName(G.filename(glyphs));
  if (kind === 'glyph') {
    if (Array.from(glyphs).length !== 1) throw Error('A glyph must be one Unicode scalar.');
    return name;
  }
  if (['word', 'root', 'affix'].includes(kind)) return name;
  throw Error('Choose root, word, affix, or glyph.');
}

function loader(directory, cacheShared = false) {
  S.assertDirectory(directory);
  const cache = new Map();
  return id => {
    if (cache.has(id)) return cache.get(id);
    const name = logicalName(id);
    const bytes = S.read(directory, name);
    if (cacheShared && Array.from(name.slice(0, -4)).length === 1) cache.set(id, bytes);
    return bytes;
  };
}

function inspect(kind, glyphs, directory = defaultDirectory) {
  S.assertDirectory(directory);
  S.assertCaseSensitive(directory, 'a.gnl');
  const id = identity(kind, glyphs), load = loader(directory, true), bytes = load(id);
  const construction = G.resolve(id, name => name === id ? bytes : load(name), transport);
  return {kind: construction.definitions[id].kind, glyphs, file: id, byteCount: bytes.length, record: G.decode(bytes), construction};
}

function check(directory = defaultDirectory) {
  S.assertDirectory(directory);
  S.assertCaseSensitive(directory, 'a.gnl');
  const expected = new Map();
  const manifest = JSON.parse(Buffer.from(S.readPhysical(directory, 'MANIFEST.json')).toString('utf8'));
  const indexBytes = Buffer.from(S.readPhysical(directory, 'INDEX.jsonl'));
  if (manifest.profile !== 'hc.corpus/2' || indexBytes.length !== manifest.index.bytes || crypto.createHash('sha256').update(indexBytes).digest('hex') !== manifest.index.sha256) throw Error('Corpus index does not match its manifest.');
  for (const line of indexBytes.toString('utf8').split('\n')) {
    if (!line) continue;
    const row = JSON.parse(line);
    logicalName(row.path);
    if (expected.has(row.path) || !Number.isSafeInteger(row.bytes) || row.bytes < 2 || row.glyphs !== transport.spellingOf(row.path)) throw Error('Invalid or duplicate corpus index entry.');
    expected.set(row.path, row);
  }
  if (!expected.size) throw Error('The corpus index is empty.');
  if (expected.size !== manifest.index.records || expected.size !== manifest.counts.gonol_files) throw Error('Corpus index count differs from its manifest.');
  const actual = new Set(), read = loader(directory, true);
  const load = id => {
    if (!expected.has(id)) throw Error('Referenced gonol is absent from the corpus index: ' + id);
    const bytes = read(id);
    if (bytes.length !== expected.get(id).bytes) throw Error('Gonol byte count differs from the corpus index: ' + id);
    return bytes;
  };
  const counts = {glyph: 0, word: 0, affixiate: 0};
  for (const file of fs.readdirSync(directory).sort()) {
    if (!file.endsWith('.gnl')) {
      if (['INDEX.jsonl', 'MANIFEST.json'].includes(file)) continue;
      throw Error('Unexpected extracted corpus entry: ' + file);
    }
    const id = file;
    if (!expected.has(id)) throw Error('Unindexed corpus file: ' + id);
    const bytes = load(id), decoded = G.decode(bytes), entry = expected.get(id);
    if (['left', 'right', 'radius'].some(field => decoded[field] !== entry[field])) throw Error('Indexed gonol fields differ from the binary record: ' + id);
    const graph = G.resolve(id, name => name === id ? bytes : load(name), transport);
    const kinds = {glyph: 'atom', word: 'sequence', affixiate: 'affix'};
    if (kinds[entry.kind] !== graph.definitions[id].kind) throw Error('Indexed gonol kind differs from its construction: ' + id);
    actual.add(id);
    counts[entry.kind] += 1;
  }
  for (const id of expected.keys()) if (!actual.has(id)) throw Error('Indexed corpus file is missing: ' + id);
  return {result: 'PASS', files: actual.size, counts, scope: 'Exact index/file bijection and every full radial reference construction. Run corpus.py check to bind this index to the complete pinned spelling inventories.'};
}

function main() {
  const args = process.argv.slice(2);
  let result;
  if (args[0] === 'check' && args.length <= 2) result = check(args[1] && path.resolve(args[1]));
  else if (['root', 'word', 'affix', 'glyph'].includes(args[0]) && args.length >= 2 && args.length <= 3) result = inspect(args[0], args[1], args[2] && path.resolve(args[2]));
  else throw Error('Usage: node tools/corpus-inspect.js check [directory] | root|word|affix|glyph <glyphs> [directory]');
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
}
if (require.main === module) { try { main(); } catch (error) { process.stderr.write(error.message + '\n'); process.exitCode = 1; } }
module.exports = Object.freeze({identity, inspect, check, transport});
