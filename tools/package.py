#!/usr/bin/env python3
"""Build/check the standalone English layer: python3 tools/package.py build --output dist/hc-english-layer.tar.gz."""
from __future__ import annotations

import argparse
import gzip
import hashlib
import io
import json
import os
from pathlib import Path
import re
import sys
import tarfile
import uuid
import zlib

from corpus import SafeDirectory, SingleGzipReader, DigestWriter, PART_BYTES, confined, encoded_name, hash_stream

# === CONTRACTS ===
# id: package_scope
#   summary: Package only explicit source files, declared data directories, and seed-declared canonical gonols; omit expanded catalog copies and unrelated application files.
# id: package_fidelity
#   summary: Bind every member to exact source bytes and compare the complete canonical TAR stream, rejecting changed, missing, duplicated or extra members.
# id: package_publication
#   summary: Publish one deterministic gzip archive atomically and refuse to overwrite differing files or follow symlinks.
# === END CONTRACTS ===

ROOT = Path(__file__).absolute().parent.parent
MANIFEST = 'package-manifest.json'
RECEIPT = 'PACKAGE.json'


def canonical(value):
    return (json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')) + '\n').encode('utf-8')


def object_pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError('Duplicate JSON key: ' + key)
        result[key] = value
    return result


def parse(data):
    return json.loads(data, object_pairs_hook=object_pairs)


def relative(value):
    confined(value)
    if Path(value).as_posix() != value:
        raise ValueError('Noncanonical package path: ' + repr(value))
    return value


def snapshot():
    """Freeze declared source bytes once; directory additions cannot enter later."""
    with SafeDirectory(ROOT) as source:
        manifest_bytes = source.read(MANIFEST)
        manifest = parse(manifest_bytes)
        if manifest.get('schema') != 'hc.package/1':
            raise ValueError('Unsupported package manifest')
        name = relative(manifest['name'])
        if '/' in name:
            raise ValueError('Package name must be one path component')
        files, directories = manifest['files'], manifest['directories']
        if not isinstance(files, list) or not isinstance(directories, list):
            raise ValueError('Package files and directories must be lists')
        selected = set()

        def add(path):
            path = relative(path)
            if path in selected or path == RECEIPT:
                raise ValueError('Duplicate or reserved package path: ' + path)
            selected.add(path)

        for path in files:
            add(path)
        for directory in directories:
            relative(directory)
            with SafeDirectory(ROOT / directory) as data:
                entries = data.inventory()
            if not entries:
                raise ValueError('Declared package directory is empty: ' + directory)
            for entry in sorted(entries):
                add(directory + '/' + entry)

        bundle_spec = manifest['corpus_bundle']
        bundle = relative(bundle_spec['directory'])
        bundle_manifest_name = relative(bundle_spec['manifest'])
        bundle_index_name = relative(bundle_spec['index'])
        if '/' in bundle_manifest_name or '/' in bundle_index_name:
            raise ValueError('Bundle metadata names must be local filenames')
        bundle_manifest_path = bundle + '/' + bundle_manifest_name
        if not {bundle_manifest_path, bundle + '/' + bundle_index_name} <= selected:
            raise ValueError('Bundle manifest and index must be explicit package files')
        bundle_manifest_bytes = source.read(bundle_manifest_path)
        archive = parse(bundle_manifest_bytes)['archive']
        if archive.get('file') != 'gonols.tar.gz' or not isinstance(archive.get('parts'), list) or not archive['parts']:
            raise ValueError('Unsupported or empty corpus bundle archive')
        part_names = set()
        for index, part in enumerate(archive['parts'], 1):
            part_name = part['file']
            if part_name != f'gonols.tar.gz.part-{index:03d}':
                raise ValueError('Bundle parts must have unique consecutive ordered names')
            if type(part['bytes']) is not int or not 0 < part['bytes'] <= PART_BYTES:
                raise ValueError('Invalid bundle part byte length')
            if not isinstance(part['sha256'], str) or not re.fullmatch(r'[0-9a-f]{64}', part['sha256']):
                raise ValueError('Invalid bundle part digest')
            part_names.add(part_name)
            add(bundle + '/' + part_name)
        if type(archive['bytes']) is not int or sum(part['bytes'] for part in archive['parts']) != archive['bytes']:
            raise ValueError('Bundle part lengths do not cover the archive')
        with SafeDirectory(ROOT / bundle) as data:
            names = set(os.listdir(data.fd))
        actual_parts = {name for name in names if name.startswith('gonols.tar.gz.part-')}
        if actual_parts != part_names:
            raise ValueError('Missing or extra corpus archive parts')
        if names - {bundle_manifest_name, bundle_index_name, 'cache'} - part_names:
            raise ValueError('Unexpected entry in corpus bundle directory')

        seed_spec = manifest['seed_catalog']
        declaration = relative(seed_spec['declaration'])
        catalog = relative(seed_spec['directory'])
        if declaration not in selected:
            raise ValueError('Seed declaration is absent from package files')
        seed = parse(source.read(declaration))
        if seed.get('profile') != 'hc.gnl/1':
            raise ValueError('Unsupported seed declaration')
        with SafeDirectory(ROOT / catalog):
            pass
        spellings = seed['atoms'] + seed['affixiates'] + [item['glyphs'] for item in seed['sequences']]
        for spelling in spellings:
            add(catalog + '/' + encoded_name(spelling))
        required = {MANIFEST, 'tools/package.py', 'tools/corpus.py', relative(manifest['entry_document'])}
        if not required <= selected:
            raise ValueError('Package omits its own manifest, builder, helper or entry document')
        contents = {path: source.read(path) for path in sorted(selected)}
        if contents[MANIFEST] != manifest_bytes:
            raise ValueError('Package manifest changed during snapshot')
        if parse(contents[declaration]) != seed:
            raise ValueError('Seed declaration changed during snapshot')
        if contents[bundle_manifest_path] != bundle_manifest_bytes:
            raise ValueError('Corpus bundle manifest changed during snapshot')
        whole = hashlib.sha256()
        for part in archive['parts']:
            data = contents[bundle + '/' + part['file']]
            if len(data) != part['bytes'] or hashlib.sha256(data).hexdigest() != part['sha256']:
                raise ValueError('Corpus archive part differs from its manifest: ' + part['file'])
            whole.update(data)
        if whole.hexdigest() != archive['sha256']:
            raise ValueError('Corpus archive parts differ from the whole-archive digest')
    receipt = {
        'schema': 'hc.package-receipt/1',
        'name': name,
        'entry_document': manifest['entry_document'],
        'manifest_sha256': hashlib.sha256(manifest_bytes).hexdigest(),
        'seed_gonols': len(spellings),
        'files': {path: {'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
                  for path, data in contents.items()},
    }
    contents[RECEIPT] = canonical(receipt)
    return manifest, contents, receipt


def tar_stream(destination, name, contents):
    with tarfile.open(fileobj=destination, mode='w|', format=tarfile.PAX_FORMAT) as archive:
        for path, data in sorted(contents.items()):
            info = tarfile.TarInfo(name + '/' + path)
            info.size = len(data)
            info.mode = 0o644
            info.uid = info.gid = info.mtime = 0
            info.uname = info.gname = ''
            archive.addfile(info, io.BytesIO(data))


def verify(output, manifest, contents):
    """Compare every canonical TAR byte, including metadata and final padding."""
    expected = DigestWriter()
    tar_stream(expected, manifest['name'], contents)
    with SafeDirectory(output.parent) as directory:
        with directory.reader(output.name) as source:
            digest, size = hash_stream(SingleGzipReader(source))
        if (digest, size) != (expected.digest.hexdigest(), expected.count):
            raise ValueError('Package contents differ from the complete declared source snapshot')
        with directory.reader(output.name) as source:
            compressed_hash, compressed_bytes = hash_stream(source)
    return {'bytes': compressed_bytes, 'sha256': compressed_hash, 'tar_bytes': size, 'files': len(contents)}


def safe_output(output, manifest, contents):
    output = Path(os.path.abspath(output))
    try:
        local = output.relative_to(ROOT).as_posix()
    except ValueError:
        return output
    inputs = [*manifest['directories'], manifest['seed_catalog']['directory'], manifest['corpus_bundle']['directory']]
    if local in contents or any(local == path or local.startswith(path + '/') for path in inputs):
        raise ValueError('Package output must remain outside the selected source files and data directories')
    return output


def build(output, manifest, contents):
    with SafeDirectory(output.parent, create=True) as directory:
        temporary = '.hc-package-' + uuid.uuid4().hex + '.tmp'
        fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW,
                     0o600, dir_fd=directory.fd)
        try:
            with os.fdopen(fd, 'wb') as raw:
                with gzip.GzipFile(filename='', mode='wb', fileobj=raw, compresslevel=9, mtime=0) as compressed:
                    tar_stream(compressed, manifest['name'], contents)
                raw.flush()
                os.fsync(raw.fileno())
            result = verify(output.parent / temporary, manifest, contents)
            if directory.exists(output.name):
                with directory.reader(output.name) as existing:
                    digest, size = hash_stream(existing)
                if (digest, size) != (result['sha256'], result['bytes']):
                    raise ValueError('Refusing to replace different existing package: ' + str(output))
                result['created'] = False
            else:
                if hasattr(os, 'link'):
                    os.link(temporary, output.name, src_dir_fd=directory.fd,
                            dst_dir_fd=directory.fd, follow_symlinks=False)
                else:
                    # Some Android builds omit hard links; rename publishes the complete file.
                    os.rename(temporary, output.name, src_dir_fd=directory.fd, dst_dir_fd=directory.fd)
                    temporary = None
                os.fsync(directory.fd)
                result['created'] = True
        finally:
            if temporary is not None: os.unlink(temporary, dir_fd=directory.fd)
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=('build', 'check'))
    parser.add_argument('--output', type=Path, default=ROOT / 'dist/hc-english-layer.tar.gz')
    args = parser.parse_args()
    try:
        manifest, contents, receipt = snapshot()
        output = safe_output(args.output, manifest, contents)
        result = build(output, manifest, contents) if args.command == 'build' else verify(output, manifest, contents)
        print(json.dumps({'status': 'ok', 'command': args.command, 'output': str(output),
                          'seed_gonols': receipt['seed_gonols'], **result}, sort_keys=True))
    except (OSError, ValueError, KeyError, TypeError, tarfile.TarError, zlib.error) as error:
        parser.exit(1, 'HC package failure: ' + str(error) + '\n')


if __name__ == '__main__':
    main()
