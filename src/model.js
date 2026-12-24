/*
 * Hyperspace Construct: retained first-five-circle geometry.
 * The circle allocation and reversible closure are the accepted specification.
 * Bearing order, layer spacing, fold factor and secondary ASCII inventories are
 * display choices. This module performs no semantic inference or dictionary lookup.
 * Source and examples live in Git. Working frames are owned by the caller and
 * can be exported; this module neither stores data nor uses the network.
 */
// === CONTRACTS ===
// id: retained_closure
//   summary: Closing changes the local geometric scale only; point identities, interiors and child attachments survive reopening.
// id: nested_frames
//   summary: Every nested frame has exactly one parent circle; imports reject missing attachments and cycles.
// id: source_distinctions
//   summary: Original code points, order and case are retained; characters outside the carrier remain explicitly unplaced.
// id: atomic_mutation
//   summary: Invalid text, context, definition or nested-frame input leaves the previous workspace unchanged.
// === END CONTRACTS ===
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.HCModel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const CIRCLES = Object.freeze([
    Object.freeze({ id: 'letters', label: 'Letters + SPACE', color: '#b6d8a3' }),
    Object.freeze({ id: 'marks', label: 'Punctuation + digits', color: '#f2b76d' }),
    Object.freeze({ id: 'operators', label: 'Operator symbols', color: '#c8b8e9' }),
    Object.freeze({ id: 'context', label: 'Context window', color: '#86c7d1' }),
    Object.freeze({ id: 'definitions', label: 'Definitions', color: '#e7a8c3' })
  ]);
  const IDS = CIRCLES.map(c => c.id);
  const ascii = Array.from({ length: 95 }, (_, i) => String.fromCodePoint(i + 32));
  const inventories = Object.freeze({
    letters: Object.freeze([' ', ...'abcdefghijklmnopqrstuvwxyz']),
    marks: Object.freeze([... '0123456789', ...ascii.filter(g => /\p{P}/u.test(g))]),
    operators: Object.freeze(ascii.filter(g => /\p{S}/u.test(g)))
  });
  const LIMITS = Object.freeze({ text: 500, term: 64, label: 64, frames: 64, definitions: 32, scale: 32, importBytes: 8 * 1024 * 1024 });
  const FOLD_SCALE = 0.16;
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const fail = message => { throw new Error(message); };
  const cpLength = text => Array.from(text).length;
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);

  function keys(value, names, where) {
    if (!record(value)) fail(where + ' must be an object.');
    const actual = Object.keys(value);
    if (actual.length !== names.length || actual.some(key => !names.includes(key))) fail(where + ' has missing or unsupported fields.');
  }
  function textValue(value, max, where, nonempty) {
    if (typeof value !== 'string') fail(where + ' must be text.');
    if (value.length > max * 2 || cpLength(value) > max) fail(where + ' is limited to ' + max + ' code points.');
    if (nonempty && !value.trim()) fail(where + ' cannot be empty.');
    return value;
  }
  function finite(value, low, high, where) {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < low || value > high) fail(where + ' must be between ' + low + ' and ' + high + '.');
    return value;
  }
  function circleId(id) {
    if (!IDS.includes(id)) fail('Choose one of the first five circles.');
    return id;
  }
  function frameId(id) {
    if (typeof id !== 'string' || !/^f[1-9]\d{0,8}$/.test(id)) fail('Frame identity is invalid.');
    return id;
  }
  function nextNumber(ws) {
    if (!Number.isSafeInteger(ws.nextId) || ws.nextId < 2 || ws.nextId > 1000000000) fail('Workspace identity counter is invalid or exhausted.');
    return ws.nextId;
  }
  function freshFrame(id, label, parent, text) {
    const circles = {};
    IDS.forEach(key => { circles[key] = { closed: false, children: [] }; });
    return { id, label, parent, text, context: { center: 0.5, scale: 1 }, definitions: [], circles };
  }

  /** Create an independent root with the exact supplied text. */
  function create(text = 'words retain their parts.') {
    textValue(text, LIMITS.text, 'Source text', false);
    const frames = Object.create(null);
    frames.f1 = freshFrame('f1', 'Root', null, text);
    return { version: 1, rootId: 'f1', frames, nextId: 2 };
  }
  function getFrame(ws, id) {
    if (!record(ws) || ws.version !== 1 || !record(ws.frames)) fail('Workspace is invalid.');
    frameId(id);
    if (!own(ws.frames, id)) fail('The requested frame does not exist.');
    return ws.frames[id];
  }
  function getCircle(ws, id, which) {
    circleId(which);
    const frame = getFrame(ws, id);
    return { frame, circle: frame.circles[which] };
  }
  function setText(ws, id, text) {
    const frame = getFrame(ws, id);
    textValue(text, LIMITS.text, 'Source text', false);
    frame.text = text;
    return frame;
  }
  function toggleCircle(ws, id, which) {
    const { circle } = getCircle(ws, id, which);
    circle.closed = !circle.closed;
    return circle.closed;
  }
  /** Attach a new independent frame to one retained parent-circle interior. */
  function nest(ws, parentId, which, label = 'Nested frame', text = '') {
    const { circle } = getCircle(ws, parentId, which);
    textValue(label, LIMITS.label, 'Frame label', true);
    textValue(text, LIMITS.text, 'Nested text', false);
    if (Object.keys(ws.frames).length >= LIMITS.frames) fail('This workspace is limited to ' + LIMITS.frames + ' nested frames. Export it before starting another.');
    const counter = nextNumber(ws), id = 'f' + counter;
    if (counter > 999999999) fail('Workspace identities are exhausted.');
    if (own(ws.frames, id)) fail('The next frame identity already exists.');
    const child = freshFrame(id, label, { frameId: parentId, circleId: which }, text);
    ws.frames[id] = child;
    circle.children.push(id);
    ws.nextId = counter + 1;
    return id;
  }
  function setContext(ws, id, patch) {
    const frame = getFrame(ws, id);
    if (!record(patch) || Object.keys(patch).length === 0 || Object.keys(patch).some(key => key !== 'center' && key !== 'scale')) fail('Context accepts center and scale only.');
    const center = own(patch, 'center') ? finite(patch.center, 0, 1, 'Context center') : frame.context.center;
    const scale = own(patch, 'scale') ? finite(patch.scale, 1, LIMITS.scale, 'Context scale') : frame.context.scale;
    frame.context = { center, scale };
    return frame.context;
  }
  function addDefinition(ws, id, term, text) {
    const frame = getFrame(ws, id);
    textValue(term, LIMITS.term, 'Definition term', true);
    textValue(text, LIMITS.text, 'Definition text', true);
    if (frame.definitions.length >= LIMITS.definitions) fail('A frame is limited to ' + LIMITS.definitions + ' definition entries.');
    const counter = nextNumber(ws), definitionId = 'd' + counter;
    if (counter > 999999999) fail('Workspace identities are exhausted.');
    frame.definitions.push({ id: definitionId, term, text });
    ws.nextId = counter + 1;
    return definitionId;
  }
  function kind(glyph) {
    if (glyph === ' ') return 'space';
    if (/\p{L}/u.test(glyph)) return 'letter';
    if (/\p{Nd}/u.test(glyph)) return 'digit';
    if (/\p{P}/u.test(glyph)) return 'punctuation';
    if (/\p{M}/u.test(glyph)) return 'combining';
    if (/\s/u.test(glyph)) return 'whitespace';
    if (/\p{C}/u.test(glyph)) return 'control';
    return 'symbol';
  }
  const angleAt = (index, count) => -Math.PI / 2 + index * 2 * Math.PI / Math.max(1, count);
  function pointAt(index, count, radius) {
    const angle = angleAt(index, count);
    return { angle, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
  }
  function occurrences(text, identity) {
    let offset = 0;
    return Array.from(text, (glyph, index) => {
      const normalized = /^[A-Z]$/.test(glyph) ? glyph.toLowerCase() : glyph;
      let inventory = null, bearing = null;
      for (const key of ['letters', 'marks', 'operators']) {
        const found = inventories[key].indexOf(normalized);
        if (found >= 0) { inventory = key; bearing = found; break; }
      }
      const position = inventory ? pointAt(bearing, inventories[inventory].length, 0.5) : { angle: null, x: null, y: null };
      const occurrence = { id: identity + ':g' + index, index, sourceIndex: index, offset, glyph, scalar: glyph.codePointAt(0), kind: kind(glyph), inventory, circleId: inventory, bearing, uppercase: /\p{Lu}/u.test(glyph), unplaced: inventory === null, ...position };
      offset += glyph.length;
      return occurrence;
    });
  }
  /** Code-point positions are distinct from UTF-16 offsets; both are retained. */
  function inspectText(ws, id) { return occurrences(getFrame(ws, id).text, id); }

  /** Moving/zooming the window never changes its source string. */
  function contextWindow(ws, id) {
    const frame = getFrame(ws, id), glyphs = Array.from(frame.text), total = glyphs.length;
    const width = total ? Math.max(1, Math.ceil(total / frame.context.scale)) : 0;
    const start = Math.max(0, Math.min(total - width, Math.round(frame.context.center * total - width / 2)));
    const end = start + width;
    return { start, end, text: glyphs.slice(start, end).join(''), total };
  }
  function sequence(points, kindName) {
    return points.slice(1).map((point, i) => ({ from: points[i].id, to: point.id, kind: kindName || 'sequence' }));
  }
  /**
   * Local points remain fixed when closed. Consumers apply foldScale to the
   * complete local group, including child attachment points and interiors.
   * This affine fold is exactly reversible and is a display construction.
   */
  function geometry(ws, id, which) {
    const { frame, circle } = getCircle(ws, id, which);
    const source = inspectText(ws, id), carriers = [], content = [], interiors = [], links = [];
    const window = contextWindow(ws, id);
    if (own(inventories, which)) {
      inventories[which].forEach((glyph, bearing) => carriers.push({ id: id + ':' + which + ':b' + bearing, glyph, label: glyph === ' ' ? 'SPACE' : glyph, kind: 'bearing', bearing, inventory: which, ...pointAt(bearing, inventories[which].length, 1) }));
      source.filter(item => item.inventory === which).forEach(item => {
        // Axial order distinguishes repeated occurrences sharing an x/y bearing.
        content.push({ ...item, z: (item.index + 1) / (source.length + 1) * 0.25 });
      });
      links.push(...sequence(content));
    } else if (which === 'context') {
      source.forEach(item => content.push({ ...item, kind: 'context-glyph', sourceKind: item.kind, ...pointAt(item.index, Math.max(1, source.length), 0.72), inWindow: item.index >= window.start && item.index < window.end }));
      links.push(...sequence(content, 'context-order'));
    } else {
      frame.definitions.forEach((definition, index) => {
        const position = pointAt(index, frame.definitions.length, 0.72);
        content.push({ id: definition.id, glyph: definition.term, label: definition.term, kind: 'definition', definitionId: definition.id, ...position });
        // Each definition retains its own ordered character geometry. It can be
        // opened as a nested frame by the caller; no definition is invented here.
        const termPoints = occurrences(definition.term, definition.id + ':term').map(item => ({ ...item, ...pointAt(item.index, cpLength(definition.term), 0.12), role: 'term', sourceKind: item.kind, kind: 'definition-glyph' }));
        const textPoints = occurrences(definition.text, definition.id + ':text').map(item => ({ ...item, ...pointAt(item.index, cpLength(definition.text), 0.22), role: 'text', sourceKind: item.kind, kind: 'definition-glyph' }));
        const local = [...termPoints, ...textPoints];
        interiors.push({ id: definition.id, term: definition.term, text: definition.text, center: { x: position.x, y: position.y }, points: local, links: [...sequence(termPoints, 'term-order'), ...sequence(textPoints, 'definition-order')] });
      });
    }
    const attachments = circle.children.map((childId, index) => ({ id: id + ':' + which + ':child:' + childId, glyph: getFrame(ws, childId).label, label: getFrame(ws, childId).label, kind: 'child', childId, ...pointAt(index + 0.5, circle.children.length, 0.88) }));
    return {
      frameId: id, circleId: which, radius: 1, closed: circle.closed, foldScale: circle.closed ? FOLD_SCALE : 1,
      origin: { id: id + ':' + which + ':origin', x: 0, y: 0, z: 0 },
      points: [...carriers, ...content, ...attachments], carriers, occurrences: content, interiors, links,
      children: circle.children.slice(), attachments, window: which === 'context' ? window : null,
      unplaced: source.filter(item => item.unplaced),
      layout: 'Illustrative local bearings and spacing; no semantic equivalence is inferred.'
    };
  }

  /** Validate a bounded JSON data tree without loading any executable content. */
  function validate(value) {
    keys(value, ['version', 'rootId', 'frames', 'nextId'], 'Workspace');
    if (value.version !== 1) fail('Unsupported workspace version.');
    frameId(value.rootId);
    if (!record(value.frames)) fail('Workspace frames must be an object.');
    const names = Object.keys(value.frames);
    if (!names.length || names.length > LIMITS.frames) fail('Workspace must contain between 1 and ' + LIMITS.frames + ' frames.');
    if (!own(value.frames, value.rootId)) fail('Root frame is missing.');
    nextNumber(value);
    let highestId = 0;
    const definitions = new Set(), incoming = new Map();
    names.forEach(id => {
      frameId(id);
      highestId = Math.max(highestId, Number(id.slice(1)));
      const frame = value.frames[id];
      keys(frame, ['id', 'label', 'parent', 'text', 'context', 'definitions', 'circles'], 'Frame ' + id);
      if (frame.id !== id) fail('Frame identity does not match its key.');
      textValue(frame.label, LIMITS.label, 'Frame label', true);
      textValue(frame.text, LIMITS.text, 'Frame source', false);
      keys(frame.context, ['center', 'scale'], 'Frame context');
      finite(frame.context.center, 0, 1, 'Context center'); finite(frame.context.scale, 1, LIMITS.scale, 'Context scale');
      if (id === value.rootId) { if (frame.parent !== null) fail('The root frame cannot have a parent.'); }
      else {
        keys(frame.parent, ['frameId', 'circleId'], 'Frame parent');
        frameId(frame.parent.frameId); circleId(frame.parent.circleId);
        if (!own(value.frames, frame.parent.frameId) || frame.parent.frameId === id) fail('Frame parent is missing or self-referential.');
      }
      if (!Array.isArray(frame.definitions) || frame.definitions.length > LIMITS.definitions) fail('Definition entries exceed the per-frame limit.');
      frame.definitions.forEach(definition => {
        keys(definition, ['id', 'term', 'text'], 'Definition');
        if (typeof definition.id !== 'string' || !/^d[1-9]\d{0,8}$/.test(definition.id) || definitions.has(definition.id)) fail('Definition identity is invalid or repeated.');
        definitions.add(definition.id); highestId = Math.max(highestId, Number(definition.id.slice(1)));
        textValue(definition.term, LIMITS.term, 'Definition term', true); textValue(definition.text, LIMITS.text, 'Definition text', true);
      });
      keys(frame.circles, IDS, 'Frame circles');
      IDS.forEach(which => {
        const circle = frame.circles[which]; keys(circle, ['closed', 'children'], 'Circle');
        if (typeof circle.closed !== 'boolean' || !Array.isArray(circle.children) || circle.children.length > LIMITS.frames) fail('Circle closure or children are invalid.');
        const unique = new Set();
        circle.children.forEach(childId => {
          frameId(childId);
          if (unique.has(childId) || !own(value.frames, childId)) fail('A child attachment is repeated or missing.');
          unique.add(childId);
          if (incoming.has(childId)) fail('A nested frame has more than one parent attachment.');
          incoming.set(childId, { frameId: id, circleId: which });
        });
      });
    });
    if (value.nextId <= highestId) fail('The identity counter would reuse an existing identity.');
    names.forEach(id => {
      const parent = value.frames[id].parent, edge = incoming.get(id);
      if (id === value.rootId) { if (edge) fail('The root frame cannot be nested.'); }
      else if (!edge || edge.frameId !== parent.frameId || edge.circleId !== parent.circleId) fail('Parent and child attachments disagree.');
    });
    const visited = new Set();
    function visit(id, ancestors) {
      if (ancestors.has(id)) fail('Nested frames cannot form a cycle.');
      if (visited.has(id)) return;
      const path = new Set(ancestors); path.add(id); visited.add(id);
      IDS.forEach(which => value.frames[id].circles[which].children.forEach(child => visit(child, path)));
    }
    visit(value.rootId, new Set());
    if (visited.size !== names.length) fail('Workspace contains an unreachable frame or nested cycle.');
    return value;
  }
  function exportWorkspace(ws) {
    validate(ws);
    return JSON.stringify(ws, null, 2);
  }
  function importWorkspace(text) {
    if (typeof text !== 'string' || text.length > LIMITS.importBytes) fail('Workspace JSON must be text smaller than 8 MiB.');
    let utf8Bytes = 0;
    for (const glyph of text) {
      const point = glyph.codePointAt(0);
      utf8Bytes += point <= 0x7f ? 1 : point <= 0x7ff ? 2 : point <= 0xffff ? 3 : 4;
      if (utf8Bytes > LIMITS.importBytes) fail('Workspace JSON must be smaller than 8 MiB.');
    }
    let raw;
    try { raw = JSON.parse(text); } catch (_) { fail('The file is not valid JSON.'); }
    validate(raw);
    // Copy only validated fields into fresh containers, never merge imported keys.
    const frames = Object.create(null);
    Object.keys(raw.frames).forEach(id => {
      const old = raw.frames[id], frame = freshFrame(id, old.label, old.parent ? { ...old.parent } : null, old.text);
      frame.context = { ...old.context };
      frame.definitions = old.definitions.map(definition => ({ ...definition }));
      IDS.forEach(which => { frame.circles[which] = { closed: old.circles[which].closed, children: old.circles[which].children.slice() }; });
      frames[id] = frame;
    });
    return { version: 1, rootId: raw.rootId, frames, nextId: raw.nextId };
  }
  return Object.freeze({ CIRCLES, inventories, LIMITS, FOLD_SCALE, create, getFrame, setText, toggleCircle, nest, setContext, addDefinition, inspectText, contextWindow, geometry, exportWorkspace, importWorkspace });
});
