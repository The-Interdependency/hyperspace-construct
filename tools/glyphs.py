#!/usr/bin/env python3
"""Build/check complete scalar inventories; no corpus or gonol files are changed."""
from __future__ import annotations

import argparse
import contextlib
import hashlib
import itertools
import json
import os
from pathlib import Path
import shutil
import stat
import tempfile
import uuid


ROOT = Path(__file__).absolute().parent.parent
MANIFEST = "glyph-inventory.json"
CATALOGS = {
    "glyphs-ascii.jsonl": {
        "format": "json-string-per-LF-line",
        "ranges": [[0, 127]],
        "count": 128,
    },
    "glyphs-ascii-safe.txt": {
        "format": "literal-scalar-per-LF-line",
        "ranges": [[32, 126]],
        "count": 95,
    },
    "glyphs-utf8.jsonl": {
        "format": "json-string-per-LF-line",
        "ranges": [[0, 55295], [57344, 1114111]],
        "count": 1112064,
    },
}
SOURCES = [
    {
        "url": "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-3/",
        "sections": ["3.9: D76, D79, D92"],
        "scope": "Unicode scalar range and UTF-8 encoding",
    },
    {
        "url": "https://www.rfc-editor.org/rfc/rfc3629.html#section-3",
        "sections": ["1", "3"],
        "scope": "ASCII compatibility and exclusion of surrogate encodings",
    },
    {
        "url": "https://www.rfc-editor.org/rfc/rfc5234.html#appendix-B.1",
        "sections": ["B.1: SP, VCHAR, CTL"],
        "scope": "ASCII ranges, including the 95 printable values with SPACE",
    },
    {
        "url": "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-2/",
        "sections": ["2.2.3", "2.11"],
        "scope": "Characters, glyphs, and combining sequences are distinct",
    },
    {
        "url": "https://www.rfc-editor.org/rfc/rfc8259.html#section-7",
        "sections": ["7", "8.1", "8.2"],
        "scope": "JSON string escapes, UTF-8, and unpaired surrogate limitations",
    },
]


def scalars(spec):
    return itertools.chain.from_iterable(range(start, end + 1) for start, end in spec["ranges"])


def record(codepoint, spec):
    value = chr(codepoint)
    if spec["format"] == "json-string-per-LF-line":
        value = json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    return (value + "\n").encode("utf-8")


def manifest_bytes(files):
    manifest = {
        "schema": "hc.glyph-inventory/1",
        "encoding": "UTF-8",
        "file_bom": False,
        "line_separator": "LF (U+000A), including the final record",
        "ordering": "Ascending Unicode scalar value",
        "normalization": "None",
        "scope": {
            "inventory_unit": "One Unicode scalar value per decoded record",
            "unicode_scalar_ranges": ["U+0000..U+D7FF", "U+E000..U+10FFFF"],
            "excluded_range": "U+D800..U+DFFF (surrogates)",
            "includes": "Assigned, unassigned, noncharacter, private-use, and invisible scalar values",
            "language_filter": "None; the full scalar range is not English-specific",
            "glyph_boundary": "Filenames retain glyphs; records enumerate scalars, not font glyphs or all combining sequences",
            "ascii_safe_scope": "Printable ASCII U+0020..U+007E, including SPACE; not a guarantee of safety in every application",
            "corpus_boundary": "Independent of the gonol catalog; no words, gonols, radii, side fields, or operators are changed",
        },
        "jsonl": {
            "record_type": "JSON string decoding to exactly one scalar",
            "ensure_ascii": False,
            "escaping": "JSON-required escapes only: U+0000..U+001F, quotation mark, and reverse solidus",
            "reader": "Split on LF bytes only; Unicode line separators may occur inside a record",
            "bom_scalar": "U+FEFF is inventory data inside its string, not a file BOM",
        },
        "generator": "tools/glyphs.py (Python standard library only; no network or Unicode database required)",
        "sources": SOURCES,
        "files": files,
    }
    return (json.dumps(manifest, ensure_ascii=False, indent=2, sort_keys=True) + "\n").encode("utf-8")


@contextlib.contextmanager
def directory_fd(path):
    """Open an existing directory without following any symlink component."""
    for flag in ("O_DIRECTORY", "O_NOFOLLOW", "O_NONBLOCK"):
        if not getattr(os, flag, 0):
            raise ValueError("Filesystem safety requires " + flag)
    absolute = Path(os.path.abspath(path))
    flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
    try:
        fd = os.open(absolute.anchor, flags)
    except PermissionError:
        # Android app storage denies opening traversal ancestors such as /data.
        fd = os.open(str(absolute), flags)
    else:
        try:
            for part in absolute.parts[1:]:
                child = os.open(part, flags, dir_fd=fd)
                os.close(fd)
                fd = child
        except BaseException:
            os.close(fd)
            raise
    try:
        yield fd
    finally:
        os.close(fd)


@contextlib.contextmanager
def reader(directory, name):
    fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=directory)
    with os.fdopen(fd, "rb") as stream:
        if not stat.S_ISREG(os.fstat(stream.fileno()).st_mode):
            raise ValueError("Expected regular file: " + name)
        yield stream


def verify_catalog(stream, name, spec):
    digest = hashlib.sha256()
    count = size = 0
    for codepoint in scalars(spec):
        line = stream.readline(32)
        expected = record(codepoint, spec)
        if line != expected:
            raise ValueError(f"{name}: invalid or missing record {count + 1}; expected U+{codepoint:04X}")
        if spec["format"] == "json-string-per-LF-line":
            value = json.loads(line.decode("utf-8"))
        else:
            value = line[:-1].decode("utf-8")
        if not isinstance(value, str) or len(value) != 1 or ord(value) != codepoint:
            raise ValueError(f"{name}: record {count + 1} did not round-trip")
        digest.update(line)
        size += len(line)
        count += 1
    if stream.read(1):
        raise ValueError(name + ": extra record or trailing bytes")
    if count != spec["count"]:
        raise ValueError(name + ": catalog range/count mismatch")
    return {**spec, "bytes": size, "sha256": digest.hexdigest()}


def check(directory):
    files = {}
    for name, spec in CATALOGS.items():
        with reader(directory, name) as stream:
            files[name] = verify_catalog(stream, name, spec)
    expected = manifest_bytes(files)
    with reader(directory, MANIFEST) as stream:
        if stream.read(len(expected) + 1) != expected:
            raise ValueError(MANIFEST + ": metadata or canonical bytes differ")
    return files


def same_file(directory, name, expected):
    try:
        with reader(directory, name) as actual, expected.open("rb") as source:
            while True:
                block = source.read(65536)
                if actual.read(len(block) if block else 1) != block:
                    raise ValueError("Refusing to replace different existing file: " + name)
                if not block:
                    return True
    except FileNotFoundError:
        return False


def install(directory, name, expected):
    """Publish a complete file atomically, never replacing an existing path."""
    temporary = ".glyphs-" + uuid.uuid4().hex + ".tmp"
    fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW,
                 0o644, dir_fd=directory)
    moved = False
    try:
        with os.fdopen(fd, "wb") as target, expected.open("rb") as source:
            shutil.copyfileobj(source, target)
            target.flush()
            os.fsync(target.fileno())
        if hasattr(os, "link"):
            try:
                os.link(temporary, name, src_dir_fd=directory, dst_dir_fd=directory, follow_symlinks=False)
            except FileExistsError:
                if not same_file(directory, name, expected):
                    raise ValueError("Target disappeared during publication: " + name)
        else:
            # Some Android builds omit hard links; rename publishes the complete file.
            os.rename(temporary, name, src_dir_fd=directory, dst_dir_fd=directory); moved = True
        os.fsync(directory)
    finally:
        if not moved: os.unlink(temporary, dir_fd=directory)


def build(directory):
    with tempfile.TemporaryDirectory(prefix="hc-glyph-inventory-") as temporary:
        staging = Path(temporary)
        files = {}
        for name, spec in CATALOGS.items():
            path = staging / name
            with path.open("wb") as stream:
                for codepoint in scalars(spec):
                    stream.write(record(codepoint, spec))
            with path.open("rb") as stream:
                files[name] = verify_catalog(stream, name, spec)
        (staging / MANIFEST).write_bytes(manifest_bytes(files))
        names = (*CATALOGS, MANIFEST)
        # Check every destination before publishing any missing inventory.
        missing = [name for name in names if not same_file(directory, name, staging / name)]
        for name in missing:
            install(directory, name, staging / name)
    return check(directory)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("build", "check"))
    parser.add_argument("--directory", type=Path, default=ROOT / "English/inventories",
                        help="existing output directory (default: repository English/inventories/)")
    args = parser.parse_args()
    try:
        with directory_fd(args.directory) as directory:
            files = build(directory) if args.command == "build" else check(directory)
    except (OSError, ValueError) as error:
        parser.exit(1, str(error) + "\n")
    print(json.dumps({"status": "ok", "command": args.command, "files": files}, sort_keys=True))


if __name__ == "__main__":
    main()
