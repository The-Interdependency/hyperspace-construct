'use strict';

// Exact native turns from the UCHC English frequency-even profile. Unobserved
// scalars use UCNS's SPACE-relative scalar grid, with surrogate holes intact.
const table = require('./data/frequency_even_235.json');
const modulus = 0x110000;
const glyphs = Array(235);
const slots = new Map();
for (const [hex,,,slot] of table.rows) {
  const glyph = Buffer.from(hex.replaceAll(' ', ''), 'hex').toString('utf8');
  if (!Number.isInteger(slot) || slot < 0 || slot >= 235 || glyphs[slot] !== undefined || slots.has(glyph)) {
    throw Error('Invalid frequency-even table');
  }
  glyphs[slot] = glyph;
  slots.set(glyph, slot);
}
if (slots.size !== 235 || glyphs[0] !== ' ') throw Error('Incomplete frequency-even table');
Object.freeze(glyphs);

function turn(glyph) {
  const cp = glyph.codePointAt(0);
  if (Array.from(glyph).length !== 1 || (cp >= 0xd800 && cp <= 0xdfff)) throw Error('Expected one Unicode scalar');
  return slots.has(glyph) ? [slots.get(glyph),235] : [(cp-32+modulus)%modulus,modulus];
}

function scalarAt(index) {
  const cp = (index+32)%modulus;
  if (!Number.isInteger(index) || index < 0 || index >= modulus || (cp >= 0xd800 && cp <= 0xdfff)) {
    throw Error('Invalid scalar turn');
  }
  const glyph = String.fromCodePoint(cp);
  if (slots.has(glyph)) throw Error('Observed scalar must use its 235-position bearing');
  return glyph;
}

module.exports = {profile:table.profile,glyphs,modulus,turn,scalarAt};
