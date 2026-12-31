#!/usr/bin/env python3
"""Build, check, and replay corpus-witnessed boundary spelling edits; stdlib only."""
from __future__ import annotations
import argparse, bisect, contextlib, functools, gzip, hashlib, io, json, os, resource, stat, struct, sys, time, uuid, zlib
from pathlib import Path

ROOT = Path(__file__).absolute().parent.parent
SCHEMA = 'hc.spelling-operators/1'
KINDS = ('identity', 'delete', 'insert', 'substitute')
PACK = struct.Struct('>8I')

def encoded(value):
    return (json.dumps(value, ensure_ascii=False, separators=(',', ':'), sort_keys=True) + '\n').encode('utf-8')

def operator_bytes(document):
    result = io.BytesIO()
    with gzip.GzipFile(filename='', mode='wb', fileobj=result, compresslevel=9, mtime=0) as stream:
        stream.write(encoded(document))
    return result.getvalue()

def load_operator(data):
    if data[:10] != b'\x1f\x8b\x08\x00\x00\x00\x00\x00\x02\xff': raise ValueError('Expected deterministic gzip operator container')
    decoder = zlib.decompressobj(31)
    raw = decoder.decompress(data) + decoder.flush()
    if not decoder.eof or decoder.unused_data or decoder.unconsumed_tail: raise ValueError('Expected one complete gzip member without trailing bytes')
    document = json.loads(raw)
    if encoded(document) != raw: raise ValueError('Noncanonical operator JSON encoding')
    return document

@contextlib.contextmanager
def directory(path):
    for flag in ('O_DIRECTORY', 'O_NOFOLLOW', 'O_NONBLOCK'):
        if not getattr(os, flag, 0): raise ValueError('Filesystem safety requires ' + flag)
    path = Path(os.path.abspath(path)); flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
    try:
        fd = os.open(path.anchor, flags)
    except PermissionError:
        # Android app storage denies opening traversal ancestors such as /data.
        fd = os.open(str(path), flags)
    else:
        try:
            for part in path.parts[1:]:
                child = os.open(part, flags, dir_fd=fd); os.close(fd); fd = child
        except BaseException:
            os.close(fd); raise
    try:
        yield fd
    finally: os.close(fd)

def read_file(root, relative):
    relative = Path(relative)
    with directory(Path(root) / relative.parent) as parent:
        fd = os.open(relative.name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=parent)
        with os.fdopen(fd, 'rb') as stream:
            if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode): raise ValueError('Expected regular file: ' + str(relative))
            return stream.read()

def publish(path, data):
    path = Path(os.path.abspath(path))
    with directory(path.parent) as parent:
        try: existing = read_file(path.parent, path.name)
        except FileNotFoundError: existing = None
        if existing is not None:
            if existing != data: raise ValueError('Refusing to replace different output: ' + str(path))
            return
        temporary = '.morphology-' + uuid.uuid4().hex + '.tmp'
        fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o644, dir_fd=parent)
        moved = False
        try:
            with os.fdopen(fd, 'wb') as stream:
                stream.write(data); stream.flush(); os.fsync(stream.fileno())
            if hasattr(os, 'link'):
                try: os.link(temporary, path.name, src_dir_fd=parent, dst_dir_fd=parent, follow_symlinks=False)
                except FileExistsError:
                    if read_file(path.parent, path.name) != data: raise ValueError('Output appeared with different contents')
            else:
                # Some Android builds omit hard links; rename publishes the complete file.
                os.rename(temporary, path.name, src_dir_fd=parent, dst_dir_fd=parent); moved = True
            os.fsync(parent)
        finally:
            if not moved: os.unlink(temporary, dir_fd=parent)

def inventory(raw, name):
    if not raw.endswith(b'\n'): raise ValueError(name + ': final LF required')
    values = raw[:-1].decode('utf-8').split('\n')
    if any(not v or '\0' in v or any(0xD800 <= ord(c) <= 0xDFFF for c in v) for v in values):
        raise ValueError(name + ': expected nonempty scalar spellings without NUL')
    if any(a >= b for a, b in zip(values, values[1:])): raise ValueError(name + ': unique scalar order required')
    return values

def affix_parts(spelling, overrides, marked_side=None):
    leading, trailing = spelling.startswith('-'), spelling.endswith('-')
    if marked_side == 'affix':
        if not (leading and trailing) or spelling not in overrides: raise ValueError('Conjoining affix requires both markers and an explicit host side: ' + repr(spelling))
        side = overrides[spelling]
    elif marked_side is not None:
        if marked_side not in ('prefix', 'suffix') or not (leading if marked_side == 'suffix' else trailing):
            raise ValueError('Affix side conflicts with its host marker: ' + repr(spelling))
        side = overrides.get(spelling, marked_side)
    else:
        side = overrides.get(spelling) if leading and trailing else 'suffix' if leading else 'prefix' if trailing else None
    if side not in ('prefix', 'suffix'): raise ValueError('Unresolved affix side: ' + repr(spelling))
    body = spelling[1:] if side == 'suffix' else spelling[:-1]
    if not body: raise ValueError('Empty affix body: ' + repr(spelling))
    return side, body

class Lexicon:
    def __init__(self, folder):
        self.folder = Path(folder)
        # Physical folders do not change the pinned logical inventory identities.
        raw = {name: read_file(folder, 'inventories/' + name) for name in ('words.txt', 'roots.txt', 'prefix.txt', 'suffix.txt', 'affix.txt')}
        self.pins = {name: {'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()} for name, data in raw.items()}
        self.words = inventory(raw['words.txt'], 'words.txt')
        self.word_ids = {word: i for i, word in enumerate(self.words)}
        self.roots = inventory(raw['roots.txt'], 'roots.txt')
        self.root_ids = {word: i for i, word in enumerate(self.roots)}
        if any(root not in self.word_ids for root in self.roots): raise ValueError('Every root must occur in words.txt')
        self.prefixes = inventory(raw['prefix.txt'], 'prefix.txt')
        self.suffixes = inventory(raw['suffix.txt'], 'suffix.txt')
        self.conjoining = inventory(raw['affix.txt'], 'affix.txt')
        prefix_set, suffix_set, conjoining_set = set(self.prefixes), set(self.suffixes), set(self.conjoining)
        if prefix_set & suffix_set or prefix_set & conjoining_set or suffix_set & conjoining_set: raise ValueError('Affix inventories overlap')
        if any(not value.endswith('-') for value in self.prefixes): raise ValueError('Prefix spelling has no host marker')
        if any(not value.startswith('-') for value in self.suffixes): raise ValueError('Suffix spelling has no host marker')
        if any(not (value.startswith('-') and value.endswith('-')) for value in self.conjoining): raise ValueError('Conjoining affix spelling is not marked at both ends')
        self.affix_spellings = tuple(sorted(prefix_set | suffix_set | conjoining_set))
        manifest = json.loads(read_file(folder, 'source/source-manifest.json'))
        if not isinstance(manifest, dict) or not isinstance(manifest.get('inventories'), dict): raise ValueError('Invalid source manifest structure')
        overrides = manifest.get('affix_boundary_sides', {})
        if not isinstance(overrides, dict) or set(overrides) != conjoining_set or any(v not in ('prefix', 'suffix') for v in overrides.values()):
            raise ValueError('Invalid affix side overrides')
        for name, values in (('words.txt', self.words), ('roots.txt', self.roots), ('prefix.txt', self.prefixes), ('suffix.txt', self.suffixes), ('affix.txt', self.conjoining)):
            if manifest.get('inventories', {}).get(name) != {**self.pins[name], 'lines': len(values)}:
                raise ValueError('Source manifest does not pin ' + name)
        self.pins['affix_boundary_sides'] = {'value': overrides, 'sha256': hashlib.sha256(encoded(overrides)).hexdigest()}
        self.affixes = [(s, *affix_parts(s, overrides, 'affix' if s in conjoining_set else 'suffix' if s in suffix_set else 'prefix')) for s in self.affix_spellings]
        self.affix_lookup = {s: (side, body) for s, side, body in self.affixes}
        self.glyphs = tuple(sorted(set(''.join(self.words))))
        self.reversed_words = None

    def base(self, identity, attachment_side):
        spelling = self.roots[identity]
        if spelling in self.affix_lookup:
            side, body = self.affix_lookup[spelling]
            if side == attachment_side: return None
            return body
        return spelling

    def metadata(self):
        return {'inputs': self.pins, 'counts': {'words': len(self.words), 'roots': len(self.roots), 'affixiates': len(self.affixes), 'observed_scalars': len(self.glyphs)}, 'affixes': [list(a) for a in self.affixes]}

    def wide_words(self, root, side, target):
        if target is not None:
            if target in self.word_ids: yield target
            return
        if side == 'suffix': spellings, first = self.words, root[0]
        else:
            if self.reversed_words is None: self.reversed_words = sorted(w[::-1] for w in self.words)
            spellings, first = self.reversed_words, root[-1]
        for index in range(bisect.bisect_left(spellings, first), len(spellings)):
            word = spellings[index]
            if not word.startswith(first): break
            yield word if side == 'suffix' else word[::-1]

class EdgeIndex:
    """Exact spellings and their one-scalar terminal branches."""
    def __init__(self, items, edge):
        self.edge, self.exact, self.extensions = edge, {}, {}
        for identity, spelling in items:
            self.exact.setdefault(spelling, []).append(identity)
            core, glyph = (spelling[:-1], spelling[-1]) if edge == 'right' else (spelling[1:], spelling[0])
            self.extensions.setdefault(core, []).append((identity, ord(glyph) + 1))
        self.match = functools.lru_cache(maxsize=16384)(self._match)
    def _match(self, observed):
        result = [(i, 0, 0) for i in self.exact.get(observed, ())]
        result.extend((i, c, 0) for i, c in self.extensions.get(observed, ()))
        if observed:
            core, glyph = (observed[:-1], observed[-1]) if self.edge == 'right' else (observed[1:], observed[0])
            inserted = ord(glyph) + 1
            result.extend((i, 0, inserted) for i in self.exact.get(core, ()))
            result.extend((i, c, inserted) for i, c in self.extensions.get(core, ()) if c != inserted)
        return tuple(result)

def kind(removed, inserted): return (3 if inserted else 1) if removed else (2 if inserted else 0)

def rewrite(source, removed, inserted, edge):
    glyph = chr(inserted - 1) if inserted else ''
    if removed:
        if not source or ord(source[-1 if edge == 'right' else 0]) + 1 != removed: raise ValueError('Edit misses source boundary')
        source = source[:-1] if edge == 'right' else source[1:]
    return source + glyph if edge == 'right' else glyph + source

def copy_edge(source, removed, inserted, edge):
    if not inserted: return False
    retained = source[:-1] if removed and edge == 'right' else source[1:] if removed else source
    return bool(retained) and ord(retained[-1 if edge == 'right' else 0]) + 1 == inserted

def derive(lexicon, progress=False):
    groups, root_changes, affix_changes = {}, {}, {}
    whole = hashlib.sha256(); total = 0; started = time.monotonic()
    for side in ('prefix', 'suffix'):
        root_edge = 'left' if side == 'prefix' else 'right'
        affix_edge = 'right' if side == 'prefix' else 'left'
        bases = {i: lexicon.base(i, side) for i in range(len(lexicon.roots))}
        roots = EdgeIndex(((i, s) for i, s in bases.items() if s is not None), root_edge)
        affix_items = [(i, body) for i, (_, item_side, body) in enumerate(lexicon.affixes) if item_side == side]
        affixes = EdgeIndex(affix_items, affix_edge)
        maximum = max((len(body) for _, body in affix_items), default=0) + 1
        for wid, word in enumerate(lexicon.words):
            for width in range(min(len(word), maximum) + 1):
                split = width if side == 'prefix' else len(word) - width
                observed_affix, observed_root = (word[:split], word[split:]) if side == 'prefix' else (word[split:], word[:split])
                amatches = affixes.match(observed_affix)
                if not amatches: continue
                rmatches = roots.match(observed_root)
                for aid, af, at in amatches:
                    body = lexicon.affixes[aid][2]
                    if rewrite(body, af, at, affix_edge) != observed_affix: raise ValueError('Affix index replay failed')
                    acopy = copy_edge(body, af, at, affix_edge)
                    for rid, rf, rt in rmatches:
                        source = bases[rid]
                        if rewrite(source, rf, rt, root_edge) != observed_root: raise ValueError('Root index replay failed')
                        witness = (aid, rf, rt, af, at, rid, wid, split)
                        data = PACK.pack(*witness); whole.update(data)
                        key = (aid, kind(rf, rt), kind(af, at))
                        if key not in groups: groups[key] = [0, hashlib.sha256(), list(witness[1:])]
                        group = groups[key]; group[0] += 1; group[1].update(data)
                        for hist, changed, copied in ((root_changes, (aid, rf, rt), copy_edge(source, rf, rt, root_edge)), (affix_changes, (aid, af, at), acopy)):
                            entry = hist.setdefault(changed, [0, 0]); entry[0] += 1; entry[1] += copied
                        total += 1
            if progress and (wid + 1) % 100000 == 0:
                print(json.dumps({'side': side, 'words_checked': wid + 1, 'candidates': total, 'elapsed_seconds': round(time.monotonic() - started, 2)}), file=sys.stderr, flush=True)
        roots.match.cache_clear(); affixes.match.cache_clear()
        del roots, affixes, bases
    rows = [[*key, count, digest.hexdigest(), witness] for key, (count, digest, witness) in sorted(groups.items())]
    return {'schema': SCHEMA, **lexicon.metadata(), 'algorithm': 'exhaustive-boundary-scalar/1',
            'scope': 'Corpus-witnessed spelling compatibility only; no roles, meanings, or inferred productivity',
            'operations': list(KINDS), 'scalar_codes': '0 means no glyph; otherwise Unicode scalar value plus one',
            'base_identity': 'Canonical affix gonols used as bases contribute their body and permit attachment only at their open side; all identities are retained',
            'group_fields': ['affix_id', 'root_operation', 'affix_operation', 'support', 'sha256', 'first_witness'],
            'witness_fields': ['root_remove', 'root_insert', 'affix_remove', 'affix_insert', 'root_id', 'word_id', 'split'],
            'histogram_fields': ['affix_id', 'remove', 'insert', 'support', 'copies_adjacent_retained_edge'],
            'histogram_scope': 'Marginal operand counts over complete candidate constructions, not unique words or independent joint rules',
            'root_changes': [[*key, *counts] for key, counts in sorted(root_changes.items())],
            'affix_changes': [[*key, *counts] for key, counts in sorted(affix_changes.items())],
            'stream': {'order': 'prefix then suffix; words in inventory order; observed affix widths ascending; identity, deletion, insertion, substitution matches; IDs ascending within each kind; affix match before root match',
                       'encoding': 'Eight unsigned 32-bit big-endian integers: affix_id followed by witness_fields', 'candidates': total, 'sha256': whole.hexdigest()},
            'wide': {'materialized': False, 'affix': 'Exact canonical body', 'root': 'Maximal unchanged prefix for suffix attachment; maximal unchanged suffix for prefix attachment; at least one retained scalar', 'selection': 'Lazy sorted-trie interval; no replacement width or result cap'},
            'groups': rows}

def valid_scalar_code(v): return type(v) is int and 0 <= v <= 0x110000 and not 0xD801 <= v <= 0xE000

def valid_digest(value): return isinstance(value, str) and len(value) == 64 and all(c in '0123456789abcdef' for c in value)

def validate(document, lexicon):
    if not isinstance(document, dict) or document.get('schema') != SCHEMA or document.get('algorithm') != 'exhaustive-boundary-scalar/1': raise ValueError('Unsupported operator format')
    fields = {'schema', 'inputs', 'counts', 'affixes', 'algorithm', 'scope', 'operations', 'scalar_codes', 'base_identity', 'group_fields', 'witness_fields', 'histogram_fields', 'histogram_scope', 'root_changes', 'affix_changes', 'stream', 'wide', 'groups'}
    if set(document) != fields: raise ValueError('Missing or unknown operator fields')
    for field in ('scope', 'scalar_codes', 'base_identity', 'histogram_scope'):
        if not isinstance(document[field], str) or not document[field]: raise ValueError('Invalid operator scope/representation field')
    expected_fields = {'group_fields': ['affix_id', 'root_operation', 'affix_operation', 'support', 'sha256', 'first_witness'], 'witness_fields': ['root_remove', 'root_insert', 'affix_remove', 'affix_insert', 'root_id', 'word_id', 'split'], 'histogram_fields': ['affix_id', 'remove', 'insert', 'support', 'copies_adjacent_retained_edge']}
    if any(document[k] != v for k, v in expected_fields.items()): raise ValueError('Unknown operator record layout')
    wide = document['wide']
    if not isinstance(wide, dict) or set(wide) != {'materialized', 'affix', 'root', 'selection'} or wide['materialized'] is not False or any(not isinstance(wide[k], str) or not wide[k] for k in ('affix', 'root', 'selection')): raise ValueError('Invalid lazy-wide declaration')
    for key, expected in lexicon.metadata().items():
        if document.get(key) != expected: raise ValueError('Operator input mismatch: ' + key)
    if document.get('operations') != list(KINDS): raise ValueError('Unknown operation')
    groups = document.get('groups')
    if not isinstance(groups, list): raise ValueError('Expected group array')
    previous, count, keys = None, 0, set()
    for row in groups:
        if not isinstance(row, list) or len(row) != 6: raise ValueError('Invalid group')
        aid, rk, ak, support, digest, witness = row; key = (aid, rk, ak)
        if any(type(v) is not int for v in (aid, rk, ak, support)) or not 0 <= aid < len(lexicon.affixes) or rk not in range(4) or ak not in range(4) or support < 1 or (previous is not None and key <= previous): raise ValueError('Invalid group identity/support/order')
        if not valid_digest(digest): raise ValueError('Invalid group digest')
        if not isinstance(witness, list) or len(witness) != 7 or any(type(v) is not int or v < 0 for v in witness): raise ValueError('Invalid witness')
        rf, rt, af, at, rid, wid, split = witness
        if not all(valid_scalar_code(v) for v in (rf, rt, af, at)) or rid >= len(lexicon.roots) or wid >= len(lexicon.words): raise ValueError('Witness scalar/ID out of range')
        if kind(rf, rt) != rk or kind(af, at) != ak or (rf and rf == rt) or (af and af == at): raise ValueError('Noncanonical edit')
        _, side, body = lexicon.affixes[aid]; source = lexicon.base(rid, side)
        if source is None: raise ValueError('Witness uses a closed base side')
        r = rewrite(source, rf, rt, 'left' if side == 'prefix' else 'right')
        a = rewrite(body, af, at, 'right' if side == 'prefix' else 'left')
        if (a + r if side == 'prefix' else r + a) != lexicon.words[wid] or split != (len(a) if side == 'prefix' else len(r)): raise ValueError('Witness replay failed')
        previous = key; count += support; keys.add(key)
    stream = document.get('stream', {})
    if not isinstance(stream, dict) or set(stream) != {'order', 'encoding', 'candidates', 'sha256'} or any(not isinstance(stream[k], str) or not stream[k] for k in ('order', 'encoding')): raise ValueError('Invalid candidate stream structure')
    if stream.get('candidates') != count or not valid_digest(stream.get('sha256')): raise ValueError('Invalid candidate stream')
    for name in ('root_changes', 'affix_changes'):
        rows = document.get(name); previous = None; hist_total = 0
        if not isinstance(rows, list): raise ValueError('Missing operand histogram')
        for row in rows:
            if not isinstance(row, list) or len(row) != 5 or any(type(v) is not int for v in row): raise ValueError('Invalid histogram row')
            aid, removed, inserted, support, copied = row; key = (aid, removed, inserted)
            if not 0 <= aid < len(lexicon.affixes) or not valid_scalar_code(removed) or not valid_scalar_code(inserted) or support < 1 or not 0 <= copied <= support or (not inserted and copied) or (removed and removed == inserted) or (previous is not None and key <= previous): raise ValueError('Invalid histogram values')
            previous = key; hist_total += support
        if hist_total != count: raise ValueError('Histogram count mismatch')
    return keys

def variants(source, glyphs, edge):
    yield source, 0, 0
    removed = ord(source[-1] if edge == 'right' else source[0]) + 1
    yield rewrite(source, removed, 0, edge), removed, 0
    for glyph in glyphs:
        inserted = ord(glyph) + 1
        yield rewrite(source, 0, inserted, edge), 0, inserted
    for glyph in glyphs:
        inserted = ord(glyph) + 1
        if removed != inserted: yield rewrite(source, removed, inserted, edge), removed, inserted

def patch(reference, source, removed, inserted, edge, coordinate):
    start = len(source) - len(removed) if edge == 'right' else 0
    if source[start:start + len(removed)] != removed: raise ValueError('Patch misses source span')
    pieces = []
    if start: pieces.append({'reference': reference, 'span': [0, start], 'coordinates': coordinate})
    pieces.extend({'reference': c + '.gnl', 'span': [0, 1], 'coordinates': 'glyph'} for c in inserted)
    end = start + len(removed)
    if end < len(source): pieces.append({'reference': reference, 'span': [end, len(source)], 'coordinates': coordinate})
    return {'reference': reference, 'coordinates': coordinate, 'span': [start, end], 'remove': removed, 'insert_references': [c + '.gnl' for c in inserted]}, pieces

def construction(root_identity, source, affix, side, body, target, rf, rt, af, at, mode, base_is_affix=False):
    base_coordinates = 'base-affix-body' if base_is_affix else 'root-glyphs'
    rp, rs = patch(root_identity + '.gnl', source, rf, rt, 'left' if side == 'prefix' else 'right', base_coordinates)
    ap, aps = patch(affix + '.gnl', body, af, at, 'right' if side == 'prefix' else 'left', 'affix-body')
    segments = aps + rs if side == 'prefix' else rs + aps
    sources = {base_coordinates: source, 'affix-body': body}
    replay = ''.join((s['reference'][:-4] if s['coordinates'] == 'glyph' else sources[s['coordinates']])[slice(*s['span'])] for s in segments)
    if replay != target: raise ValueError('Ordered gonol-reference patches failed replay')
    return {'schema': 'hc.spelling-patch/1', 'mode': mode, 'target': target, 'root_reference': root_identity + '.gnl', 'affix_reference': affix + '.gnl', 'side': side, 'patches': [rp, ap], 'ordered_segments': segments,
            'standing': 'Corpus-witnessed spelling compatibility; no semantic or grammatical assertion'}

def apply(lexicon, document, root, affix, target=None, wide=False):
    keys = validate(document, lexicon)
    if root not in lexicon.root_ids or affix not in lexicon.affix_lookup: raise ValueError('Root and affix must belong to pinned inventories')
    if target is not None and target not in lexicon.word_ids: raise ValueError('Target is absent from the pinned word inventory')
    aid = lexicon.affix_spellings.index(affix); _, side, body = lexicon.affixes[aid]
    source = lexicon.base(lexicon.root_ids[root], side)
    if source is None: raise ValueError('The canonical base gonol is closed on this attachment side')
    rv = tuple(variants(source, lexicon.glyphs, 'left' if side == 'prefix' else 'right'))
    av = tuple(variants(body, lexicon.glyphs, 'right' if side == 'prefix' else 'left'))
    for a, af, at in av:
        for r, rf, rt in rv:
            if (aid, kind(rf, rt), kind(af, at)) not in keys: continue
            word = a + r if side == 'prefix' else r + a
            if word not in lexicon.word_ids or (target is not None and word != target): continue
            edits = [chr(v - 1) if v else '' for v in (rf, rt, af, at)]
            yield construction(root, source, affix, side, body, word, *edits, 'boundary-scalar', root in lexicon.affix_lookup)
    if not wide: return
    for word in lexicon.wide_words(source, side, target):
        if side == 'suffix':
            if not word.endswith(body): continue
            stem = word[:-len(body)]; original, observed = source, stem
        else:
            if not word.startswith(body): continue
            stem = word[len(body):]; original, observed = source[::-1], stem[::-1]
        retained = 0
        for a, b in zip(original, observed):
            if a != b: break
            retained += 1
        if not retained: continue
        removed, inserted = original[retained:], observed[retained:]
        if max(len(removed), len(inserted)) <= 1: continue
        if side == 'prefix': removed, inserted = removed[::-1], inserted[::-1]
        yield construction(root, source, affix, side, body, word, removed, inserted, '', '', 'wide-boundary', root in lexicon.affix_lookup)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=('build', 'check', 'apply'))
    parser.add_argument('--directory', type=Path, default=ROOT / 'English', help='English layer root containing inventories/, operators/, and source/')
    parser.add_argument('--output', type=Path, help='operator path; defaults to DIRECTORY/operators/word.opr')
    parser.add_argument('--root', help='exact construction-base identity')
    parser.add_argument('--affix', help='exact marked identity; use --affix=-ing for leading hyphens')
    parser.add_argument('--target', help='exact target filter, preserving every construction of that target')
    parser.add_argument('--wide', action='store_true', help='also lazily enumerate longer retained-core root replacements')
    parser.add_argument('--progress', action='store_true')
    args = parser.parse_args(); started = time.monotonic()
    try:
        lexicon = Lexicon(args.directory); output = args.output or args.directory / 'operators/word.opr'
        if args.command == 'build':
            document = derive(lexicon, args.progress); validate(document, lexicon)
            data = operator_bytes(document); publish(output, data)
            result = {'status': 'ok', 'command': 'build', 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest(), 'groups': len(document['groups']), 'candidates': document['stream']['candidates'], 'candidate_sha256': document['stream']['sha256']}
        else:
            data = read_file(output.parent, output.name); document = load_operator(data); validate(document, lexicon)
            if args.command == 'check':
                if encoded(document) != encoded(derive(lexicon, args.progress)): raise ValueError('Operator differs from exhaustive corpus derivation')
                result = {'status': 'ok', 'command': 'check', 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest(), 'groups': len(document['groups']), 'candidates': document['stream']['candidates'], 'candidate_sha256': document['stream']['sha256']}
            else:
                if args.root is None or args.affix is None: raise ValueError('apply requires --root and --affix')
                count = 0
                for candidate in apply(lexicon, document, args.root, args.affix, args.target, args.wide):
                    sys.stdout.buffer.write(encoded(candidate)); count += 1
                result = {'status': 'ok', 'command': 'apply', 'candidates': count, 'wide': args.wide}
        result['elapsed_seconds'] = round(time.monotonic() - started, 3)
        result['peak_rss_kib'] = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss
        print(json.dumps(result, sort_keys=True), file=sys.stderr if args.command == 'apply' else sys.stdout)
    except (OSError, ValueError, KeyError, TypeError, struct.error, zlib.error) as error: parser.exit(1, str(error) + '\n')

if __name__ == '__main__': main()
