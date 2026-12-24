#!/usr/bin/env python3
"""Build, check and extract the complete vendored HC corpus. Standard library only."""
from __future__ import annotations
import argparse, contextlib, gzip, hashlib, io, json, os, re, shutil, stat, sys, tarfile, tempfile, unicodedata, uuid, zlib
from pathlib import Path
ROOT = Path(__file__).absolute().parent.parent
ENGLISH = ROOT / 'English'
RESERVED = frozenset('<>:"/\\|?*%')
LISTS = ('words.txt', 'headwords.txt', 'forms.txt', 'affixiates.txt', 'glyphs.txt')
OUTPUTS = LISTS + ('corpus-coverage.json', 'corpus-index.jsonl.gz', 'corpus-manifest.json')
PART_BYTES = 8 * 1024 * 1024
PROFILE = 'hc.corpus/1'

def fail(message): raise ValueError(message)
def text(value, where, empty=False):
    if not isinstance(value, str) or (not value and not empty): fail('Expected text: ' + where)
    if '\0' in value or any(0xD800 <= ord(c) <= 0xDFFF for c in value): fail('NUL or lone surrogate in ' + where)
    return value

def reserved(c): return ord(c) < 32 or c in RESERVED

def encoded_name(glyphs):
    text(glyphs, 'filename glyphs')
    return ''.join(f'%{ord(c):02X}' if reserved(c) else c for c in glyphs + '.gnl')

def decoded_name(name):
    result = []; i = 0
    while i < len(name):
        c = name[i]
        if c == '%':
            digits = name[i + 1:i + 3]
            if not re.fullmatch(r'[0-9A-F]{2}', digits): fail('Noncanonical filename escape')
            c = chr(int(digits, 16))
            if not reserved(c): fail('Unnecessary filename escape')
            i += 3
        else:
            if reserved(c): fail('Unescaped reserved filename character')
            i += 1
        result.append(c)
    logical = ''.join(result)
    if not logical.endswith('.gnl') or encoded_name(logical[:-4]) != name: fail('Noncanonical gonol filename')
    return logical[:-4]

def confined(relative):
    if not isinstance(relative, str) or '\0' in relative or '\\' in relative: fail('Invalid relative path')
    parts = relative.split('/')
    if not parts or any(part in ('', '.', '..') for part in parts): fail('Unconfined or noncanonical relative path')
    return parts

class SafeDirectory:
    """Descriptor-relative access; no component may be a symlink."""
    def __init__(self, root, create=False):
        for flag in ('O_NOFOLLOW', 'O_NONBLOCK', 'O_DIRECTORY'):
            if not getattr(os, flag, 0): fail('Filesystem operation requires ' + flag)
        self.root = Path(os.path.abspath(root))
        flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
        fd = os.open(self.root.anchor, flags)
        try:
            for part in self.root.parts[1:]:
                if create:
                    try: os.mkdir(part, 0o755, dir_fd=fd)
                    except FileExistsError: pass
                child = os.open(part, flags, dir_fd=fd); os.close(fd); fd = child
        except BaseException:
            os.close(fd); raise
        self.fd = fd
    def close(self):
        if self.fd is not None: os.close(self.fd); self.fd = None
    def __enter__(self): return self
    def __exit__(self, *_): self.close()
    @contextlib.contextmanager
    def parent(self, relative, create=False):
        parts = confined(relative); fd = os.dup(self.fd)
        try:
            for part in parts[:-1]:
                if create:
                    try: os.mkdir(part, 0o755, dir_fd=fd)
                    except FileExistsError: pass
                child = os.open(part, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW, dir_fd=fd)
                os.close(fd); fd = child
            yield fd, parts[-1]
        finally: os.close(fd)
    @contextlib.contextmanager
    def reader(self, relative):
        with self.parent(relative) as (parent, leaf):
            fd = os.open(leaf, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=parent)
        try:
            if not stat.S_ISREG(os.fstat(fd).st_mode): fail('Expected regular file: ' + relative)
            with os.fdopen(fd, 'rb', closefd=False) as stream: yield stream
        finally: os.close(fd)
    def read(self, relative):
        with self.reader(relative) as stream: return stream.read()
    def exists(self, relative):
        try:
            with self.parent(relative) as (parent, leaf):
                result = os.stat(leaf, dir_fd=parent, follow_symlinks=False)
                if not stat.S_ISREG(result.st_mode): fail('Existing path is not a regular file: ' + relative)
                return True
        except FileNotFoundError: return False
    def install(self, relative, stream):
        """Publish a complete temporary file without replacing an existing name."""
        with self.parent(relative, create=True) as (parent, leaf):
            temporary = '.hc-write-' + uuid.uuid4().hex
            fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o644, dir_fd=parent)
            try:
                with os.fdopen(fd, 'wb', closefd=False) as destination:
                    shutil.copyfileobj(stream, destination); destination.flush()
                os.link(temporary, leaf, src_dir_fd=parent, dst_dir_fd=parent, follow_symlinks=False)
            finally:
                os.close(fd); os.unlink(temporary, dir_fd=parent)
    def inventory(self, flat=False):
        result = set()
        for base, directories, files, fd in os.fwalk('.', dir_fd=self.fd, follow_symlinks=False):
            if flat and directories: fail('Unexpected directory in flat gonol catalog')
            for name in directories:
                if not stat.S_ISDIR(os.stat(name, dir_fd=fd, follow_symlinks=False).st_mode): fail('Nonregular extraction directory')
            for name in files:
                if not stat.S_ISREG(os.stat(name, dir_fd=fd, follow_symlinks=False).st_mode): fail('Nonregular extracted file')
                result.add((Path(base) / name).as_posix())
        return result
    def assert_name_fidelity(self):
        token = '.hc-probe-' + uuid.uuid4().hex + '-a-é'
        fd = os.open(token, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=self.fd)
        try:
            for alias in (token.replace('-a-', '-A-'), unicodedata.normalize('NFD', token)):
                try: os.stat(alias, dir_fd=self.fd, follow_symlinks=False)
                except FileNotFoundError: continue
                fail('Extraction requires case-sensitive Unicode-preserving storage')
        finally: os.close(fd); os.unlink(token, dir_fd=self.fd)

@contextlib.contextmanager
def source_reader(directory, path):
    """Raw source stream, accepting a lossless gzip packaging of a TSV."""
    with contextlib.ExitStack() as stack:
        try: stream = stack.enter_context(directory.reader(path))
        except FileNotFoundError:
            if not path.endswith('.tsv'): raise
            compressed = stack.enter_context(directory.reader(path + '.gz'))
            stream = stack.enter_context(gzip.GzipFile(fileobj=compressed))
        yield stream

def hash_stream(stream):
    digest = hashlib.sha256(); count = 0
    for block in iter(lambda: stream.read(1024 * 1024), b''): digest.update(block); count += len(block)
    return digest.hexdigest(), count

class JoinedParts(io.RawIOBase):
    """Read ordered, already-open archive parts as one compressed stream."""
    def __init__(self, streams):
        self.streams = streams; self.position = 0
    def readable(self): return True
    def read(self, size=-1):
        result = []; remaining = size
        while self.position < len(self.streams) and remaining != 0:
            block = self.streams[self.position].read(remaining)
            if not block:
                self.position += 1
                continue
            result.append(block)
            if remaining > 0: remaining -= len(block)
        return b''.join(result)

class DigestReader(io.RawIOBase):
    """Bind source verification to the exact bytes consumed by the parser."""
    def __init__(self, stream):
        self.stream = stream; self.digest = hashlib.sha256(); self.count = 0
    def readable(self): return True
    def read(self, size=-1):
        data = self.stream.read(size); self.digest.update(data); self.count += len(data)
        return data
    def readinto(self, buffer):
        data = self.read(len(buffer)); buffer[:len(data)] = data
        return len(data)

class DigestWriter(io.RawIOBase):
    def __init__(self): self.digest = hashlib.sha256(); self.count = 0
    def writable(self): return True
    def write(self, data):
        self.digest.update(data); self.count += len(data)
        return len(data)

class SingleGzipReader(io.RawIOBase):
    """Decode exactly one complete gzip member; refuse hidden trailing members."""
    def __init__(self, source):
        self.source = source; self.decoder = zlib.decompressobj(31)
        self.buffer = bytearray(); self.ended = False; self.started = False
    def readable(self): return True
    def read(self, size=-1):
        while not self.ended and (size < 0 or len(self.buffer) < size):
            chunk = self.source.read(65536)
            if not self.started:
                if len(chunk) < 10 or chunk[:8] != b'\x1f\x8b\x08\0\0\0\0\0': fail('Noncanonical or truncated gzip header')
                self.started = True
            if not chunk:
                if not self.decoder.eof: fail('Truncated gzip member')
                self.ended = True; break
            self.buffer.extend(self.decoder.decompress(chunk))
            if self.decoder.unused_data: fail('Trailing gzip data or concatenated member')
            if self.decoder.eof:
                if self.source.read(1): fail('Trailing gzip data or concatenated member')
                self.ended = True
        take = len(self.buffer) if size < 0 else min(size, len(self.buffer))
        result = bytes(self.buffer[:take]); del self.buffer[:take]
        return result
    def readinto(self, buffer):
        data = self.read(len(buffer)); buffer[:len(data)] = data
        return len(data)

def output_names(manifest):
    if manifest['archive'].get('file') != 'gonols.tar.gz': fail('Unexpected archive identity')
    parts = manifest['archive']['parts']
    for index, part in enumerate(parts, 1):
        if part['file'] != f'gonols.tar.gz.part-{index:03d}' or not 0 < part['bytes'] <= PART_BYTES:
            fail('Invalid archive part inventory')
    if not parts or sum(part['bytes'] for part in parts) != manifest['archive']['bytes']:
        fail('Archive part lengths do not cover the whole archive')
    return OUTPUTS + tuple(part['file'] for part in parts)

@contextlib.contextmanager
def archive_reader(directory, manifest):
    output_names(manifest)
    with contextlib.ExitStack() as stack:
        streams = []; whole = hashlib.sha256()
        for part in manifest['archive']['parts']:
            stream = stack.enter_context(directory.reader(part['file']))
            digest = hashlib.sha256(); count = 0
            for block in iter(lambda: stream.read(1024 * 1024), b''):
                whole.update(block); digest.update(block); count += len(block)
            if digest.hexdigest() != part['sha256'] or count != part['bytes']: fail('Archive part checksum mismatch: ' + part['file'])
            stream.seek(0); streams.append(stream)
        if whole.hexdigest() != manifest['archive']['sha256']: fail('Whole archive checksum mismatch')
        yield JoinedParts(streams)

def sha(data): return hashlib.sha256(data).hexdigest()
def json_bytes(value): return (json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':'), allow_nan=False) + '\n').encode('utf-8')
def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result: fail('Duplicate JSON key: ' + key)
        result[key] = value
    return result

def parse_json(data): return json.loads(data, object_pairs_hook=unique_object)
def pack(left, payload, radius, right):
    if not (0 <= left <= 15 and 0 <= right <= 15 and 0 <= radius <= 255): fail('Invalid GNL envelope field')
    number = (left << (8 * len(payload) + 12)) | (int.from_bytes(payload, 'big') << 12) | (radius << 4) | right
    return number.to_bytes(len(payload) + 2, 'big')

def unpack(data):
    """Independent bytewise decoder, not the encoder's integer construction."""
    if len(data) < 3: fail('Truncated GNL record')
    return (data[0] >> 4, bytes(((data[i] & 15) << 4) | (data[i + 1] >> 4) for i in range(len(data) - 2)), ((data[-2] & 15) << 4) | (data[-1] >> 4), data[-1] & 15)

def hazard_labels(value):
    flags = []
    if value != value.strip(): flags.append('source-boundary-whitespace')
    if '#' in value or '&amp;' in value: flags.append('source-markup')
    if any(reserved(c) for c in value): flags.append('escaped-filename-characters')
    return flags

class Corpus:
    def __init__(self):
        self.words, self.headwords, self.forms, self.affixes, self.glyphs = set(), set(), set(), {}, set()
        self.definition_tokens, self.defined_heads = set(), set()
        self.records, self.legacy, self.inputs = {}, {}, {}
        self.source_counts = {}
    def affix(self, spelling, side):
        text(spelling, 'affix spelling')
        if side not in ('prefix', 'suffix'): fail('Invalid affix side')
        previous = self.affixes.setdefault(spelling, side)
        if previous != side: fail('Affix-side filename collision: ' + repr(spelling))
    def add_record(self, path, kind, glyphs, side=None):
        if len(confined(path)) != 1: fail('Gonol catalog must be flat')
        if decoded_name(path.rsplit('/', 1)[-1]) != glyphs: fail('Filename does not round-trip')
        if len(path.rsplit('/', 1)[-1].encode('utf-8')) > 255: fail('Filename component exceeds 255 bytes: ' + repr(glyphs))
        record = (kind, glyphs, side)
        if path in self.records and self.records[path] != record: fail('Gonol path collision: ' + path)
        self.records[path] = record
    def word_path(self, word):
        return encoded_name(word)
    def affix_path(self, affix):
        return encoded_name(affix)
    def expected(self, path):
        kind, glyphs, side = self.records[path]
        if path in self.legacy: return self.legacy[path]
        if kind == 'glyph': return 0, glyphs.encode('utf-8'), 0, 0
        if kind == 'affixiate': return (15, glyphs.encode('utf-8'), 0, 0) if side == 'prefix' else (0, glyphs.encode('utf-8'), 0, 15)
        refs = [encoded_name(c) for c in glyphs]
        return 0, b'\xff' + b''.join(ref.encode('utf-8') + b'\0' for ref in refs), len(glyphs), 0
    def encoded(self, path): return pack(*self.expected(path))
    def index_row(self, path):
        kind, glyphs, _ = self.records[path]
        data = self.encoded(path); left, _, radius, right = self.expected(path)
        row = {'path': path, 'kind': kind, 'glyphs': glyphs, 'bytes': len(data), 'left': left, 'right': right, 'radius': radius}
        flags = hazard_labels(glyphs)
        if flags: row['source_hazards'] = flags
        return row

def read_corpus():
    corpus = Corpus()
    with SafeDirectory(ENGLISH) as source:
        profile_bytes = source.read('corpus-profile.json'); profile = parse_json(profile_bytes)
        if profile.get('profile') != PROFILE: fail('Unsupported corpus profile')
        corpus.profile_sha256 = sha(profile_bytes)
        required_sources = {'source/oewn-2025.jsonl.gz', 'source/morphynet/eng.derivational.v1.tsv', 'source/morphynet/eng.inflectional.v1.tsv'}
        if set(profile.get('sources', {})) != required_sources: fail('Corpus profile must pin every consumed data source')
        for path, expected in profile['sources'].items():
            if not isinstance(expected, str) or not re.fullmatch(r'[0-9a-f]{64}', expected): fail('Malformed source hash')
            with source_reader(source, path) as stream: actual, count = hash_stream(stream)
            if actual != expected: fail('Source hash mismatch: ' + path)
            corpus.inputs[path] = {'sha256': actual, 'bytes': count}
        metadata = {}
        for path in ('source/source-manifest.json', 'source/morphynet/manifest.json', 'source/morphynet/source-hazards.json', 'source/LICENSE.md', 'source/WNDB_License.txt', 'source/morphynet/README.upstream.md'):
            data = source.read(path); metadata[path] = data
            corpus.inputs[path] = {'sha256': sha(data), 'bytes': len(data)}
        manifest = parse_json(metadata['source/source-manifest.json'])
        expected_files = {Path(row['path']).name: row['top_level_records'] for row in manifest['inputs']}
        counts, seen, head_senses, defined_synsets = {}, set(), {}, set()
        definition_rows = lexemes = senses = 0
        with source.reader('source/oewn-2025.jsonl.gz') as compressed:
            consumed = DigestReader(compressed)
            with gzip.GzipFile(fileobj=consumed) as rows:
                for line in rows:
                    row = parse_json(line)
                    if set(row) != {'file', 'key', 'value'}: fail('Malformed OEWN snapshot record')
                    file, key, value = row['file'], text(row['key'], 'OEWN key'), row['value']
                    if file not in expected_files or (file, key) in seen: fail('Unexpected or repeated OEWN item')
                    seen.add((file, key)); counts[file] = counts.get(file, 0) + 1
                    if file.startswith('entries-'):
                        if not isinstance(value, dict): fail('Malformed OEWN lexical item')
                        corpus.headwords.add(key); links = head_senses.setdefault(key, set())
                        for entry in value.values():
                            if not isinstance(entry, dict): fail('Malformed OEWN lexical entry')
                            lexemes += 1; forms = entry.get('form', [])
                            if not isinstance(forms, list): fail('Malformed OEWN form array')
                            for form in forms: corpus.forms.add(text(form, 'OEWN listed form'))
                            for sense in entry.get('sense', []):
                                links.add(text(sense['synset'], 'sense synset')); senses += 1
                    elif file != 'frames.yaml':
                        if not isinstance(value, dict) or not isinstance(value.get('definition', []), list): fail('Malformed OEWN synset')
                        definitions = value.get('definition', [])
                        if definitions: defined_synsets.add(key)
                        for definition in definitions:
                            definition = text(definition, 'OEWN definition'); definition_rows += 1
                            corpus.definition_tokens.update(definition.split()); corpus.glyphs.update(definition)
            if consumed.digest.hexdigest() != profile['sources']['source/oewn-2025.jsonl.gz']: fail('Consumed OEWN source hash mismatch')
        if counts != expected_files: fail('Incomplete OEWN snapshot file inventory')
        if sum(counts.values()) != manifest['counts']['snapshot_records']: fail('OEWN snapshot record count mismatch')
        corpus.defined_heads = {head for head, links in head_senses.items() if links & defined_synsets}
        corpus.source_counts['oewn'] = {'files': len(counts), 'snapshot_records': sum(counts.values()), 'headword_spellings': len(head_senses), 'lexemes': lexemes, 'senses': senses, 'definition_rows': definition_rows}
        del seen, head_senses, defined_synsets
        morph_manifest = parse_json(metadata['source/morphynet/manifest.json'])
        for filename, columns in (('eng.derivational.v1.tsv', 6), ('eng.inflectional.v1.tsv', 4)):
            rows_count = 0
            with source_reader(source, 'source/morphynet/' + filename) as binary:
                consumed = DigestReader(binary)
                with io.TextIOWrapper(io.BufferedReader(consumed), encoding='utf-8', errors='strict', newline='') as rows:
                    for line in rows:
                        rows_count += 1; fields = line.removesuffix('\n').split('\t')
                        if len(fields) != columns: fail(f'Malformed {filename} row {rows_count}')
                        for field in fields: text(field, filename, empty=True)
                        corpus.headwords.add(text(fields[0], filename + ' source'))
                        corpus.forms.add(text(fields[1], filename + ' target'))
                        if columns == 6:
                            bare, side = text(fields[4], 'derivational affix'), fields[5]
                            if side not in ('prefix', 'suffix'): fail('Unexpected derivational side')
                            corpus.affix(bare + '-' if side == 'prefix' else '-' + bare, side)
                        else:
                            for tail in fields[3].split('|')[1:]:
                                if tail: corpus.affix('-' + tail, 'suffix')
                if consumed.digest.hexdigest() != profile['sources']['source/morphynet/' + filename]: fail('Consumed MorphyNet source hash mismatch')
            if rows_count != morph_manifest['files'][filename]['rows']: fail('MorphyNet row-count mismatch')
            corpus.source_counts[filename] = rows_count
        seed_bytes = source.read('seed.json'); seed = parse_json(seed_bytes)
        corpus.inputs['seed.json'] = {'sha256': sha(seed_bytes), 'bytes': len(seed_bytes)}
        if seed.get('profile') != 'hc.gnl/1' or len(seed['atoms']) != 27 or len(seed['affixiates']) != 6 or len(seed['sequences']) != 3: fail('Original 36-record seed changed unexpectedly')
        for glyph in seed['atoms']:
            if len(text(glyph, 'seed atom')) != 1: fail('Seed atom is not one scalar')
            path = encoded_name(glyph)
            corpus.glyphs.add(glyph); corpus.add_record(path, 'glyph', glyph)
            corpus.legacy[path] = (0, glyph.encode('utf-8'), 0, 0)
        for affix in seed['affixiates']:
            side = 'prefix' if affix.endswith('-') else 'suffix'; corpus.affix(affix, side)
            path = encoded_name(affix); corpus.add_record(path, 'affixiate', affix, side)
            corpus.legacy[path] = (15, affix.encode('utf-8'), 0, 0) if side == 'prefix' else (0, affix.encode('utf-8'), 0, 15)
        for sequence in seed['sequences']:
            word = text(sequence['glyphs'], 'seed word'); path = encoded_name(word)
            corpus.words.add(word); corpus.add_record(path, 'word', word)
            refs = sequence['references']
            corpus.legacy[path] = (0, b'\xff' + b''.join(text(ref, 'seed reference').encode('utf-8') + b'\0' for ref in refs), len(refs), 0)
        for path in corpus.legacy:
            original = source.read(path)
            if unpack(original) != corpus.expected(path) or original != corpus.encoded(path): fail('Original gonol differs from its explicit recipe: ' + path)
            corpus.inputs[path] = {'sha256': sha(original), 'bytes': len(original)}
    corpus.words.update(corpus.headwords); corpus.words.update(corpus.forms)
    for surface in tuple(corpus.words): corpus.words.update(surface.split())
    corpus.words.update(corpus.definition_tokens)
    for word in corpus.words:
        text(word, 'word')
        if len(word) > 255: fail('Word exceeds one radius byte: ' + repr(word))
        corpus.glyphs.update(word)
    for affix in corpus.affixes: corpus.glyphs.update(affix)
    for group in (corpus.words, corpus.headwords, corpus.forms, corpus.affixes, corpus.glyphs):
        for value in group:
            text(value, 'inventory value')
            if '\n' in value or '\r' in value: fail('Inventory value cannot be represented losslessly one per line')
    for glyph in corpus.glyphs: corpus.add_record(encoded_name(glyph), 'glyph', glyph)
    for word in corpus.words:
        if len(word) > 1 and word not in corpus.affixes:
            corpus.add_record(corpus.word_path(word), 'word', word)
    for affix, side in corpus.affixes.items(): corpus.add_record(corpus.affix_path(affix), 'affixiate', affix, side)
    for word in corpus.words:
        if corpus.records[corpus.word_path(word)][1] != word: fail('Word does not share its exact catalog identity')
    corpus.paths = sorted(corpus.records)
    return corpus

def write_gzip(source, destination):
    with open(destination, 'xb') as output:
        with gzip.GzipFile(filename='', fileobj=output, mode='wb', compresslevel=6, mtime=0) as compressed:
            shutil.copyfileobj(source, compressed)

def materialize_metadata(corpus, stage, compressed_index=True):
    inventories = dict(zip(LISTS, (corpus.words, corpus.headwords, corpus.forms, corpus.affixes, corpus.glyphs)))
    output_hashes = {}
    for name, values in inventories.items():
        data = ''.join(value + '\n' for value in sorted(values)).encode('utf-8')
        (stage / name).write_bytes(data)
        output_hashes[name] = {'sha256': sha(data), 'bytes': len(data), 'lines': len(values)}
    undefined = sorted(corpus.definition_tokens - corpus.defined_heads)
    counts = {'words': len(corpus.words), 'headwords': len(corpus.headwords), 'forms': len(corpus.forms), 'affixiates': len(corpus.affixes), 'prefixes': sum(side == 'prefix' for side in corpus.affixes.values()), 'suffixes': sum(side == 'suffix' for side in corpus.affixes.values()), 'glyphs': len(corpus.glyphs), 'gonol_files': len(corpus.records), 'definition_tokens': len(corpus.definition_tokens), 'independently_defined_OEWN_headwords': len(corpus.defined_heads), 'definition_tokens_without_independent_definition': len(undefined)}
    coverage = {'profile': PROFILE, 'source_counts': corpus.source_counts, 'counts': counts.copy(), 'definition_token_policy': 'exact maximal non-whitespace runs; punctuation retained', 'definition_tokens_without_independent_OEWN_definition': undefined, 'definition_closure': len(undefined) == 0, 'headwords_are_roots': False, 'source_hazards': {'file': 'source/morphynet/source-hazards.json', 'retained': True, 'word_boundary_whitespace': sorted(w for w in corpus.words if w != w.strip()), 'affix_boundary_hyphens': sorted(a for a in corpus.affixes if a.startswith('-') and a.endswith('-')), 'marked_affix_fields': sorted(a for a in corpus.affixes if '#' in a or '&amp;' in a)}, 'hmmm': ['Coverage is complete for the pinned source inputs, not all possible English.', 'Raw morphology and anomalous strings are retained, not promoted into geometric rules.', 'No missing glossary definition is invented.']}
    data = json_bytes(coverage); (stage / 'corpus-coverage.json').write_bytes(data)
    output_hashes['corpus-coverage.json'] = {'sha256': sha(data), 'bytes': len(data)}
    index = stage / 'INDEX.jsonl'; total_bytes = 0
    with index.open('xb') as output:
        for path in corpus.paths:
            row = corpus.index_row(path); output.write(json_bytes(row)); total_bytes += row['bytes']
    with index.open('rb') as source: index_sha, index_bytes = hash_stream(source)
    if compressed_index:
        with index.open('rb') as source: write_gzip(source, stage / 'corpus-index.jsonl.gz')
    counts['gonol_bytes'] = total_bytes
    core = {'profile': PROFILE, 'profile_sha256': corpus.profile_sha256, 'inputs': corpus.inputs, 'counts': counts, 'inventories': output_hashes, 'index': {'file': 'INDEX.jsonl', 'sha256': index_sha, 'bytes': index_bytes, 'records': len(corpus.records)}, 'archive_order': 'gonol paths sorted by exact Unicode spelling, then INDEX.jsonl and MANIFEST.json', 'default_extraction': 'English/build/gonols', 'runtime_packages': [], 'scope': 'Exact source coverage and binary/radial construction, without inferred morphology or definition closure.'}
    (stage / 'MANIFEST.json').write_bytes(json_bytes(core))
    return core

def tar_info(path, size):
    entry = tarfile.TarInfo(path)
    entry.size = size; entry.mtime = 0; entry.mode = 0o644
    entry.uid = entry.gid = 0; entry.uname = entry.gname = ''
    return entry

def stream_tar(corpus, stage, destination):
    with tarfile.open(fileobj=destination, mode='w|', format=tarfile.PAX_FORMAT) as archive:
        for path in corpus.paths:
            data = corpus.encoded(path)
            archive.addfile(tar_info(path, len(data)), io.BytesIO(data))
        for name in ('INDEX.jsonl', 'MANIFEST.json'):
            with (stage / name).open('rb') as source:
                archive.addfile(tar_info(name, (stage / name).stat().st_size), source)

def write_archive(corpus, stage, core):
    archive_path = stage / 'gonols.tar.gz'
    with archive_path.open('xb') as destination:
        with gzip.GzipFile(filename='', fileobj=destination, mode='wb', compresslevel=6, mtime=0) as compressed:
            stream_tar(corpus, stage, compressed)
    with archive_path.open('rb') as source: digest, count = hash_stream(source)
    parts = []
    with archive_path.open('rb') as source:
        for index, data in enumerate(iter(lambda: source.read(PART_BYTES), b''), 1):
            name = f'gonols.tar.gz.part-{index:03d}'
            (stage / name).write_bytes(data)
            parts.append({'file': name, 'bytes': len(data), 'sha256': sha(data)})
    manifest = {**core, 'archive': {'file': 'gonols.tar.gz', 'sha256': digest, 'bytes': count, 'parts': parts}}
    (stage / 'corpus-manifest.json').write_bytes(json_bytes(manifest))
    return manifest

def verify_record(corpus, path, data):
    decoded = unpack(data)
    if decoded != corpus.expected(path): fail('Gonol does not match its source-derived construction: ' + path)
    left, payload, radius, right = decoded
    if payload.startswith(b'\xff'):
        if not payload.endswith(b'\0'): fail('Unterminated GNL reference')
        refs = payload[1:-1].decode('utf-8', 'strict').split('\0')
        if len(refs) != radius or left != 0 or right != 0: fail('Invalid sequence envelope')
        for reference in refs:
            confined(reference)
            if reference not in corpus.records: fail('Missing catalog-root reference: ' + reference)
    else:
        glyphs = payload.decode('utf-8', 'strict')
        kind, expected, side = corpus.records[path]
        if glyphs != expected or radius != 0: fail('Invalid literal gonol')
        if kind == 'affixiate':
            interior = glyphs[:-1] if side == 'prefix' else glyphs[1:]
            for glyph in interior:
                if encoded_name(glyph) not in corpus.records: fail('Affix interior glyph is missing')

def verify_bundle(directory, corpus, expected):
    """Verify shipped transport hashes and every source-derived decoded byte."""
    core = parse_json((expected / 'MANIFEST.json').read_bytes())
    canonical = DigestWriter(); stream_tar(corpus, expected, canonical)
    with SafeDirectory(directory) as actual:
        manifest = parse_json(actual.read('corpus-manifest.json'))
        if {key: value for key, value in manifest.items() if key != 'archive'} != core:
            fail('External manifest differs from complete source reconstruction')
        output_names(manifest)
        actual_parts = {name for name in os.listdir(actual.fd) if name.startswith('gonols.tar.gz.part-')}
        if actual_parts != {part['file'] for part in manifest['archive']['parts']}:
            fail('Archive part inventory is not an exact bijection')
        for name in LISTS + ('corpus-coverage.json',):
            with actual.reader(name) as source: actual_value = hash_stream(source)
            with (expected / name).open('rb') as source: expected_value = hash_stream(source)
            if actual_value != expected_value: fail('Inventory differs from source reconstruction: ' + name)
        with actual.reader('corpus-index.jsonl.gz') as compressed:
            index = SingleGzipReader(compressed)
            with (expected / 'INDEX.jsonl').open('rb') as source:
                while True:
                    wanted = source.read(1024 * 1024); received = index.read(1024 * 1024)
                    if wanted != received: fail('Decompressed index differs from source reconstruction')
                    if not wanted: break
        expected_names = iter(corpus.paths + ['INDEX.jsonl', 'MANIFEST.json']); checked = 0
        with archive_reader(actual, manifest) as compressed:
            decoded_stream = DigestReader(SingleGzipReader(compressed))
            with tarfile.open(fileobj=decoded_stream, mode='r|') as archive:
                for member in archive:
                    wanted = next(expected_names, None)
                    if member.name != wanted or not member.isfile() or member.linkname:
                        fail('Archive inventory/type/order mismatch: ' + member.name)
                    confined(member.name)
                    data = archive.extractfile(member).read()
                    if member.name in corpus.records:
                        verify_record(corpus, member.name, data); checked += 1
                    elif data != (expected / member.name).read_bytes(): fail('Internal archive metadata mismatch')
                    archive.members.clear()
                for _ in iter(lambda: decoded_stream.read(1024 * 1024), b''): pass
            if (decoded_stream.digest.hexdigest(), decoded_stream.count) != (canonical.digest.hexdigest(), canonical.count):
                fail('Complete decoded TAR differs from canonical source construction')
        if next(expected_names, None) is not None or checked != len(corpus.records): fail('Archive omits records')
    return {'profile': PROFILE, 'result': 'PASS', 'gonol_files': checked, 'words': len(corpus.words), 'affixiates': len(corpus.affixes), 'glyphs': len(corpus.glyphs), 'omissions': 0}

def make_expected(corpus, stage):
    core = materialize_metadata(corpus, stage)
    return write_archive(corpus, stage, core)

def publish(stage, destination):
    manifest = parse_json((stage / 'corpus-manifest.json').read_bytes())
    names = output_names(manifest)
    with SafeDirectory(destination, create=True) as output:
        pending = []
        actual_parts = {name for name in os.listdir(output.fd) if name.startswith('gonols.tar.gz.part-')}
        if not actual_parts <= {part['file'] for part in manifest['archive']['parts']}: fail('Unexpected existing archive part')
        # Complete conflict preflight before the first published file.
        for name in names:
            if output.exists(name):
                with output.reader(name) as source: existing = hash_stream(source)
                with (stage / name).open('rb') as source: wanted = hash_stream(source)
                if existing != wanted: fail('Existing output differs; refusing overwrite: ' + name)
            else: pending.append(name)
        for name in pending:
            with (stage / name).open('rb') as source: output.install(name, source)
    return len(pending)

def cache_joined_archive(stage, directory):
    with SafeDirectory(Path(directory) / 'build', create=True) as cache:
        name = 'gonols.tar.gz'
        if cache.exists(name):
            with cache.reader(name) as stream: existing = hash_stream(stream)
            with (stage / name).open('rb') as stream: wanted = hash_stream(stream)
            if existing != wanted: fail('Existing joined archive differs; refusing overwrite')
        else:
            with (stage / name).open('rb') as stream: cache.install(name, stream)

def preflight_joined_archive(stage, directory):
    try: cache = SafeDirectory(Path(directory) / 'build')
    except FileNotFoundError: return
    with cache:
        if cache.exists('gonols.tar.gz'):
            with cache.reader('gonols.tar.gz') as stream: existing = hash_stream(stream)
            with (stage / 'gonols.tar.gz').open('rb') as stream: wanted = hash_stream(stream)
            if existing != wanted: fail('Existing joined archive differs; refusing overwrite')

def build(directory):
    corpus = read_corpus()
    print(json.dumps({'stage': 'source_inventory', 'words': len(corpus.words), 'affixiates': len(corpus.affixes), 'glyphs': len(corpus.glyphs), 'gonol_files': len(corpus.records)}), file=sys.stderr, flush=True)
    with tempfile.TemporaryDirectory(prefix='hc-corpus-build-') as temporary:
        stage = Path(temporary); manifest = make_expected(corpus, stage)
        # Every binary is independently decoded before persistent publication.
        result = verify_bundle(stage, corpus, stage)
        preflight_joined_archive(stage, directory)
        result['created_outputs'] = publish(stage, directory)
        cache_joined_archive(stage, directory)
        result['archive_bytes'] = manifest['archive']['bytes']; result['archive_sha256'] = manifest['archive']['sha256']
        return result

def check(directory):
    corpus = read_corpus()
    with tempfile.TemporaryDirectory(prefix='hc-corpus-check-') as temporary:
        expected = Path(temporary); materialize_metadata(corpus, expected, compressed_index=False)
        return verify_bundle(directory, corpus, expected)

def extract(directory, destination):
    corpus = read_corpus()
    with tempfile.TemporaryDirectory(prefix='hc-corpus-extract-') as temporary:
        expected = Path(temporary); materialize_metadata(corpus, expected, compressed_index=False)
        result = verify_bundle(directory, corpus, expected)
        with SafeDirectory(destination, create=True) as output:
            wanted_paths = set(corpus.paths) | {'INDEX.jsonl', 'MANIFEST.json'}
            if not output.inventory(flat=True) <= wanted_paths: fail('Unexpected existing extraction file')
            pending = set()
            for path in corpus.paths:
                if output.exists(path):
                    if output.read(path) != corpus.encoded(path): fail('Existing gonol differs; refusing overwrite: ' + path)
                else: pending.add(path)
            for name in ('INDEX.jsonl', 'MANIFEST.json'):
                if output.exists(name):
                    if output.read(name) != (expected / name).read_bytes(): fail('Existing archive metadata differs: ' + name)
                else: pending.add(name)
            output.assert_name_fidelity(); created = len(pending)
            # Use the completely checked expected construction, not an unchecked
            # archive reread between validation and publication.
            for path in corpus.paths:
                if path in pending: output.install(path, io.BytesIO(corpus.encoded(path)))
            for name in ('INDEX.jsonl', 'MANIFEST.json'):
                if name in pending:
                    with (expected / name).open('rb') as stream: output.install(name, stream)
            for path in corpus.paths: verify_record(corpus, path, output.read(path))
            for name in ('INDEX.jsonl', 'MANIFEST.json'):
                if output.read(name) != (expected / name).read_bytes(): fail('Extracted metadata differs')
            if output.inventory(flat=True) != wanted_paths: fail('Extracted inventory is not an exact bijection')
        return {**result, 'directory': str(Path(destination).absolute()), 'created_files': created, 'existing_identical_files': len(corpus.records) + 2 - created}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=('build', 'check', 'extract'))
    parser.add_argument('--output', type=Path, default=ENGLISH, help='Directory containing the corpus bundle outputs')
    parser.add_argument('--directory', type=Path, default=ENGLISH / 'build/gonols', help='Native extraction destination')
    args = parser.parse_args()
    operation = {'build': build, 'check': check, 'extract': lambda directory: extract(directory, args.directory)}[args.command]
    try: result = operation(args.output)
    except (ValueError, OSError, KeyError, TypeError, UnicodeError, tarfile.TarError, json.JSONDecodeError, zlib.error) as error:
        print('HC corpus failure: ' + str(error), file=sys.stderr); return 1
    print(json.dumps(result, ensure_ascii=False, indent=2)); return 0

if __name__ == '__main__': raise SystemExit(main())
