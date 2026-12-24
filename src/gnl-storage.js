'use strict';
// Filesystem transport only: logical gonol names and their bytes stay unchanged.
// Reserved ASCII/control characters and the escape marker use canonical %HH.
// Ordinary names require a case-sensitive, Unicode-preserving filesystem.
const fs = require('node:fs');
const path = require('node:path');
const reserved = /[\u0000-\u001f<>:"/\\|?*%]/u;

function logicalName(name) {
  if (typeof name !== 'string' || !name.endsWith('.gnl') || name.length <= 4) throw TypeError('A nonempty logical <glyphs>.gnl name is required.');
  for (const glyph of name) {
    const point = glyph.codePointAt(0);
    if (point >= 0xd800 && point <= 0xdfff) throw TypeError('A gonol name cannot contain an unpaired UTF-16 surrogate.');
  }
  return name;
}

function encodeName(name) {
  logicalName(name);
  return Array.from(name, glyph => reserved.test(glyph)
    ? '%' + glyph.codePointAt(0).toString(16).toUpperCase().padStart(2, '0')
    : glyph).join('');
}

function decodeName(name) {
  logicalName(name);
  let result = '';
  for (let index = 0; index < name.length; index += 1) {
    const glyph = name[index];
    if (glyph !== '%') {
      if (reserved.test(glyph)) throw TypeError('A physical gonol filename contains an unescaped reserved character.');
      result += glyph;
      continue;
    }
    const digits = name.slice(index + 1, index + 3);
    if (!/^[0-9A-F]{2}$/u.test(digits)) throw TypeError('A physical gonol filename has an invalid or noncanonical escape.');
    const decoded = String.fromCharCode(parseInt(digits, 16));
    if (!reserved.test(decoded)) throw TypeError('Ordinary filename characters must not be escaped.');
    result += decoded;
    index += 2;
  }
  if (encodeName(result) !== name) throw TypeError('A physical gonol filename is not canonical.');
  return result;
}

function pathFor(directory, name) {
  return path.join(directory, encodeName(name));
}

// Uses an already-present cased name, so read-only operations remain read-only.
// A case variant that resolves without having its own directory entry means
// the filesystem would conflate distinct logical names such as a.gnl and A.gnl.
function assertCaseSensitive(directory, knownName = 'gnl-profile.json') {
  if (typeof knownName !== 'string' || knownName !== path.basename(knownName) || /[\0/\\]/u.test(knownName)) throw TypeError('A known local filename is required for the case-sensitivity check.');
  const index = knownName.search(/[A-Za-z]/u);
  if (index < 0) throw TypeError('The case-sensitivity check requires an existing filename with an ASCII letter.');
  const letter = knownName[index];
  const variant = knownName.slice(0, index) + (letter === letter.toUpperCase() ? letter.toLowerCase() : letter.toUpperCase()) + knownName.slice(index + 1);
  const original = fs.lstatSync(path.join(directory, knownName));
  const alternate = fs.lstatSync(path.join(directory, variant), { throwIfNoEntry: false });
  if (alternate && original.dev === alternate.dev && original.ino === alternate.ino) {
    const names = fs.readdirSync(directory);
    if (!names.includes(knownName) || !names.includes(variant)) throw Error('Gonol storage requires a case-sensitive filesystem; distinct spellings must remain distinct files.');
  }
  return true;
}

function assertDirectory(directory) {
  const stat = fs.lstatSync(directory);
  if (!stat.isDirectory() || stat.isSymbolicLink()) throw Error('Corpus directory must be a real local directory, not a symlink.');
}

function readPhysical(directory, name) {
  if (typeof name !== 'string' || name !== path.basename(name) || /[\0/\\]/u.test(name)) throw TypeError('A local filename is required.');
  const location = path.join(directory, name);
  if (!Number.isInteger(fs.constants.O_NOFOLLOW) || fs.constants.O_NOFOLLOW === 0 || !Number.isInteger(fs.constants.O_NONBLOCK) || fs.constants.O_NONBLOCK === 0) throw Error('This filesystem loader requires O_NOFOLLOW and O_NONBLOCK support.');
  const descriptor = fs.openSync(location, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
  try {
    if (!fs.fstatSync(descriptor).isFile()) throw Error('Gonol must be a regular local file: ' + name);
    return new Uint8Array(fs.readFileSync(descriptor));
  } finally { fs.closeSync(descriptor); }
}

function read(directory, name) { return readPhysical(directory, encodeName(name)); }

module.exports = Object.freeze({ encodeName, decodeName, pathFor, assertCaseSensitive, assertDirectory, readPhysical, read });
