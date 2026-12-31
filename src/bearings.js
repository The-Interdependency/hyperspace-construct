/* Pinned HC display choices. Usage: create(table).bearing('e').
 * Exact rational turns own identity; floating points are rendering coordinates.
 * All circles use clockwise turns from twelve o'clock, with positive y up.
 */
// === CONTRACTS ===
// id: exact_bearings
//   summary: Preserve the 235 pinned distinct scalar bearings and expose ranked views without changing scalar identities.
// id: unseen_scalars
//   summary: Preserve all valid scalars on the established SPACE-relative Unicode grid; never claim frequency evidence for unseen scalars.
// === END CONTRACTS ===
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.HCBearings = api;
})(typeof globalThis === 'undefined' ? null : globalThis, function () {
  'use strict';
  const choices = Object.freeze(['widdershins', 'probability-equalized', 'clockwise', 'alphabetic-27', 'unicode-scalar']);
  const scalar = g => {
    if (typeof g !== 'string' || [...g].length !== 1 || /[\uD800-\uDFFF]/u.test(g)) throw TypeError('One Unicode scalar required.');
    return g.codePointAt(0);
  };
  function point(numerator, denominator) {
    const angle = 2 * Math.PI * numerator / denominator;
    return [Math.sin(angle), Math.cos(angle), 0];
  }
  function create(data) {
    const decoder = new TextDecoder('utf-8', {fatal:true, ignoreBOM:true});
    const rows = data.rows.map(([hex, a, b, slot]) => ({glyph:decoder.decode(Uint8Array.from(hex.split(' '), h=>parseInt(h,16))), count:a+b, slot, hex}));
    if (rows.length !== 235 || new Set(rows.map(r=>r.glyph)).size !== 235 || new Set(rows.map(r=>r.slot)).size !== 235) throw Error('Invalid 235 inventory.');
    for (const r of rows) { scalar(r.glyph); if (!Number.isInteger(r.slot) || r.slot < 0 || r.slot >= 235 || !Number.isSafeInteger(r.count) || r.count < 0) throw Error('Invalid bearing row.'); }
    if (!rows.some(r=>r.glyph === ' ' && r.slot === 0)) throw Error('SPACE must occupy zero.');
    const ranked = rows.slice().sort((a,b)=>b.count-a.count || (a.hex<b.hex?-1:a.hex>b.hex?1:0));
    if (ranked[0].glyph !== ' ') throw Error('SPACE must lead this pinned frequency profile.');
    const rank = new Map(ranked.map((r,i)=>[r.glyph,i]));
    const slots = new Map(rows.map(r=>[r.glyph,r.slot]));
    for (const [i,r] of ranked.slice(1).entries()) {
      const right = i % 2, start = right ? data.right_start : data.left_start;
      const pos = 1 + ((start - 1 + data.stride * Math.floor(i/2)) % 117 + 117) % 117;
      if (r.slot !== (right ? pos : 235-pos)) throw Error('Pinned probability placement mismatch.');
    }
    function bearing(glyph, choice = 'probability-equalized') {
      const cp = scalar(glyph);
      if (!choices.includes(choice)) throw Error('Unknown bearing choice: '+choice);
      let numerator, denominator, evidence;
      if (choice === 'alphabetic-27') {
        numerator = [' ', ...'abcdefghijklmnopqrstuvwxyz'].indexOf(glyph);
        if (numerator < 0) return {glyph, scalar:cp, choice, status:'unplaced', reason:'Outside lowercase + SPACE baseline'};
        denominator = 27; evidence = 'alphabetic display';
      } else if (choice !== 'unicode-scalar' && slots.has(glyph)) {
        numerator = choice === 'probability-equalized' ? slots.get(glyph) : choice === 'clockwise' ? rank.get(glyph) : (235-rank.get(glyph))%235;
        denominator = 235; evidence = 'EWT + written GUM';
      } else {
        numerator = (cp - 32 + 0x110000) % 0x110000; denominator = 0x110000;
        evidence = 'Unicode scalar position; no frequency estimate';
      }
      return {glyph, scalar:cp, choice, status:'placed', turn:[numerator,denominator], point:point(numerator,denominator), evidence};
    }
    return Object.freeze({bearing, rows: Object.freeze(rows.map(Object.freeze)), choices});
  }
  return Object.freeze({create, point, scalar, choices});
});
