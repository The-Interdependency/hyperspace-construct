/*
 * HC .gnl payloads and reference resolution. Literal payloads are UTF-8.
 * A reference payload starts with FF, followed by NUL-terminated UTF-8 catalog
 * file identities. FF is a storage tag, not an attachment-operation code.
 * Resolution constructs an ordered graph with exact local halving depths. It
 * supplies no angles, translations, inflection rules, or linguistic inference.
 */
// === CONTRACTS ===
// id: gnl_scalar_identity
//   summary: Preserve exact Unicode scalar strings and catalog file identities without normalization or BOM removal.
// id: gnl_references
//   summary: Resolve actual referenced files once per definition while retaining ordered and repeated occurrence edges; missing files and cycles fail.
// id: gnl_radial_relations
//   summary: Atom and affix definitions have radius depth zero; affix members share local depth zero; sequence members have depths one through the stored terminal depth.
// === END CONTRACTS ===
(function (root, factory) {
  'use strict';
  const commonJS = typeof module === 'object' && module.exports;
  const bits = commonJS ? require('./gnl-bits.js') : root && root.HCGnlBits;
  const api = factory(bits);
  if (commonJS) module.exports = api;
  if (root) root.HCGnl = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Bits) {
  'use strict';
  if (!Bits) throw new Error('Load gnl-bits.js before gnl.js.');
  const encoder = new TextEncoder();
  const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

  function scalarText(value, name) {
    if (typeof value !== 'string') throw new TypeError(name + ' must be text.');
    for (const glyph of value) {
      const point = glyph.codePointAt(0);
      if (point >= 0xd800 && point <= 0xdfff) {
        throw new TypeError(name + ' contains an unpaired UTF-16 surrogate.');
      }
    }
    return value;
  }

  /** Exact logical name. Filesystem transport escapes reserved characters. */
  function filename(glyphs) {
    scalarText(glyphs, 'Glyphs');
    if (!glyphs.length || glyphs.includes('\0')) {
      throw new TypeError('Glyphs must be nonempty and cannot contain NUL in the NUL-framed reference profile.');
    }
    return glyphs + '.gnl';
  }

  function reference(value) {
    scalarText(value, 'Reference');
    if (!value.endsWith('.gnl') || filename(value.slice(0, -4)) !== value) {
      throw new TypeError('A reference must be an exact catalog <glyphs>.gnl file identity.');
    }
    return value;
  }

  function inputRecord(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      throw new TypeError('A gonol record is required.');
    }
    return value;
  }

  function utf8(bytes, where) {
    try { return decoder.decode(bytes); }
    catch (_) { throw new TypeError(where + ' contains invalid UTF-8.'); }
  }

  /** Encode the original literal envelope, including any affix host-slot dash. */
  function encodeLiteral(record) {
    inputRecord(record);
    filename(record.glyphs);
    return Bits.encode({ left: record.left, payload: encoder.encode(record.glyphs), radius: record.radius, right: record.right });
  }

  /** Encode ordered references; duplicate references are distinct occurrences. */
  function encodeReferences(record) {
    inputRecord(record);
    if (!Array.isArray(record.references) || record.references.length < 1 || record.references.length > 255) {
      throw new RangeError('A reference payload requires between 1 and 255 filenames.');
    }
    const names = record.references.map(name => encoder.encode(reference(name)));
    const size = 1 + names.reduce((sum, name) => sum + name.length + 1, 0);
    const payload = new Uint8Array(size);
    payload[0] = 255;
    let offset = 1;
    names.forEach(name => {
      payload.set(name, offset);
      offset += name.length + 1;
    });
    return Bits.encode({ left: record.left, payload, radius: record.radius, right: record.right });
  }

  /** Decode storage without assigning meanings to unrecognized side codes. */
  function decode(bytes) {
    const envelope = Bits.decode(bytes), payload = envelope.payload;
    const result = { left: envelope.left, radius: envelope.radius, right: envelope.right };
    if (!payload.length) throw new TypeError('A gonol payload cannot be empty.');
    if (payload[0] !== 255) {
      const glyphs = utf8(payload, 'Literal payload');
      filename(glyphs);
      return { ...result, kind: 'literal', glyphs };
    }
    const references = [];
    let start = 1;
    for (let i = 1; i < payload.length; i += 1) {
      if (payload[i] !== 0) continue;
      if (i === start) throw new TypeError('A reference filename cannot be empty.');
      references.push(reference(utf8(payload.subarray(start, i), 'Reference filename')));
      if (references.length > 255) throw new RangeError('A reference payload cannot exceed 255 filenames.');
      start = i + 1;
    }
    if (start !== payload.length) throw new TypeError('A reference filename is not NUL-terminated.');
    if (!references.length) throw new TypeError('A reference payload requires at least one filename.');
    return { ...result, kind: 'references', references };
  }

  function definition(name, record, spellingOf, glyphReference) {
    for (const side of ['left', 'right']) {
      if (record[side] !== 0 && record[side] !== 15) {
        throw new Error(name + ': operation code ' + record[side].toString(2).padStart(4, '0') + ' on the ' + side + ' side has no assigned construction semantics.');
      }
    }
    const result = { filename: name, left: record.left, radius: record.radius, right: record.right };
    if (record.kind === 'references') {
      if (record.left !== 0 || record.right !== 0) {
        throw new Error(name + ': ordinary sequence gonols are affixable on both sides.');
      }
      if (record.radius !== record.references.length) {
        throw new Error(name + ': sequence radius depth must equal its reference count.');
      }
      return Object.freeze({ ...result, kind: 'sequence', references: Object.freeze(record.references.slice()) });
    }
    if (record.glyphs !== spellingOf(name)) throw new Error(name + ': literal spelling does not match its filename.');
    if (record.radius !== 0) throw new Error(name + ': a canonical atom or affix requires radius depth zero.');
    const glyphs = Array.from(record.glyphs);
    if (glyphs.length === 1) {
      if (record.left !== 0 || record.right !== 0) {
        throw new Error(name + ': ordinary glyph gonols are affixable on both sides.');
      }
      return Object.freeze({ ...result, kind: 'atom', glyphs: record.glyphs, references: Object.freeze([]) });
    }
    const leading = record.left === 0 && record.right === 15;
    const trailing = record.left === 15 && record.right === 0;
    if ((!leading && !trailing) || (leading && glyphs[0] !== '-') || (trailing && glyphs[glyphs.length - 1] !== '-')) {
      throw new Error(name + ': affix side codes disagree with its host-slot dash.');
    }
    const interior = leading ? glyphs.slice(1) : glyphs.slice(0, -1);
    return Object.freeze({
      ...result, kind: 'affix', glyphs: record.glyphs, hostSide: leading ? 'left' : 'right',
      references: Object.freeze(interior.map(glyphReference))
    });
  }

  /**
   * Resolve a whole from a synchronous loader of actual .gnl file bytes.
   * Definition identity is its filename. Each edge's parent and index identify
   * an occurrence inside that definition; root-to-edge paths retain reuse at
   * multiple scales. Only local halving depths are supplied by this layer.
   */
  function resolve(rootFilename, loadFn, transport = {}) {
    reference(rootFilename);
    if (typeof loadFn !== 'function') throw new TypeError('A synchronous gonol file loader is required.');
    const spellingOf = transport.spellingOf || (name => name.slice(0, -4));
    const glyphReference = transport.glyphReference || filename;
    if (typeof spellingOf !== 'function' || typeof glyphReference !== 'function') throw new TypeError('Transport name adapters must be functions.');
    const definitions = Object.create(null), states = Object.create(null), spellings = Object.create(null), edges = [];

    function enter(name) {
      let bytes;
      try { bytes = loadFn(name); }
      catch (error) { throw new Error('Cannot load ' + name + ': ' + (error && error.message ? error.message : String(error))); }
      if (bytes === null || bytes === undefined) throw new Error('Missing gonol file: ' + name);
      if (!(bytes instanceof Uint8Array)) throw new TypeError(name + ': the loader must return Uint8Array file bytes synchronously.');
      definitions[name] = definition(name, decode(bytes), spellingOf, glyphReference);
      states[name] = 1;
      return { filename: name, next: 0 };
    }

    const stack = [enter(rootFilename)];
    while (stack.length) {
      const frame = stack[stack.length - 1], current = definitions[frame.filename];
      if (frame.next === current.references.length) {
        // Validate the exact filename against the recorded constituents. This is
        // storage consistency, not an inflection or meaning-recovery operation.
        if (current.kind === 'atom') spellings[frame.filename] = current.glyphs;
        else if (current.kind === 'affix') {
          spellings[frame.filename] = current.hostSide === 'left' ? current.glyphs.slice(1) : current.glyphs.slice(0, -1);
        } else {
          const expected = spellingOf(frame.filename);
          let spelling = '';
          for (const child of current.references) {
            if (spelling.length + spellings[child].length > expected.length) {
              throw new Error(frame.filename + ': reference construction does not match its filename.');
            }
            spelling += spellings[child];
          }
          if (spelling !== expected) throw new Error(frame.filename + ': reference construction does not match its filename.');
          spellings[frame.filename] = spelling;
        }
        states[frame.filename] = 2;
        stack.pop();
        continue;
      }
      const index = frame.next++, child = current.references[index];
      edges.push(Object.freeze({ parent: frame.filename, child, index, depth: current.kind === 'sequence' ? index + 1 : 0 }));
      if (own(states, child) && states[child] === 1) {
        throw new Error('Gonol reference cycle: ' + [...stack.map(item => item.filename), child].join(' -> '));
      }
      if (!own(states, child)) stack.push(enter(child));
    }
    return Object.freeze({ root: rootFilename, definitions: Object.freeze(definitions), edges: Object.freeze(edges) });
  }

  return Object.freeze({ filename, encodeLiteral, encodeReferences, decode, resolve });
});
