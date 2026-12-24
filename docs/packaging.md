# Standalone English layer

The spelling inventories, spelling operators, gonol catalog, codecs, and local
tools can be distributed independently of the five-circle interface and later
construction work. Python 3.12+ and Node.js with their standard libraries are
the host runtimes; no package installation, sibling repository, network service,
Git checkout, or remote data download is needed. Filesystem operations require
POSIX no-follow support and case-sensitive, Unicode-preserving storage.

## Build and check

From the repository root:

```sh
python3 tools/package.py build --output dist/hc-english-layer.tar.gz
python3 tools/package.py check --output dist/hc-english-layer.tar.gz
```

`package-manifest.json` selects exact code and documentation files, complete
inventory/operator/provenance directories, and only the native gonols
named by the seed declaration. Bundle metadata is selected explicitly; archive
parts come only from the corpus manifest's complete ordered part list. Missing,
duplicated, reordered, extra, or changed parts are rejected. The bundle's `cache/`
directory is excluded; any other unexpected bundle entry is rejected.
Every selected input must exist and be a regular
file; symlinks are rejected. The original 36 gonols come from the same canonical
catalog used by extraction. Already-extracted additional gonols and caches do
not create a second construction set inside the package.

The archive contains a single `hc-english-layer/` directory. `PACKAGE.json`
records the exact byte length and SHA-256 of every packaged source file. Its
manifest and builder are included so the package can rebuild itself. The archive
uses sorted paths, fixed TAR ownership/mode/time, and a gzip header without a
filename or timestamp. Rebuilding unchanged inputs with the same runtime yields
identical bytes. Compression-library changes may change compressed bytes;
`check` compares the entire decompressed canonical TAR against the local declared
inputs, including file data, metadata, receipt, and padding. It rejects missing,
additional, duplicated, or changed archive members and trailing gzip data.
Hashes bind content; they are not a signature proving publisher identity.

Publication creates the complete archive atomically. A different existing output
is refused. An identical output is retained unchanged. Use another output path
for a changed package. Output paths inside selected source/data directories are
refused so a later build cannot accidentally package its own previous archive.

## Use away from the repository

Extract into a new destination, then run the packaged commands:

```sh
mkdir -p /tmp/hc-standalone
tar -xzf dist/hc-english-layer.tar.gz -C /tmp/hc-standalone
cd /tmp/hc-standalone/hc-english-layer
node tools/gnl.js check
python3 tools/glyphs.py check
python3 tools/morphology.py apply --root=run --affix=-ing --target=running
python3 tools/corpus.py extract
node tools/corpus-inspect.js check
```

Extraction verifies the complete local bundle and extends
`English/gonols/catalog/`. Existing identical seed files are reused. Each exact
spelling has one canonical record even when it belongs to several inventories;
root, affixiate, and glyph membership does not create category-specific copies.
The full extraction creates 474,102 small files, requiring several GiB of disk
space and at least that many available filesystem inodes. The compact package
contains the verified archive parts instead of another expanded copy.

`python3 tools/corpus.py check` verifies the bundled corpus without extraction.
`python3 tools/morphology.py check` repeats the complete spelling derivation;
the example `apply` command is a focused replay rather than that complete check.

The packaged source licenses and attribution remain in `English/source/`.
Inventory overlap, source identity, and the binary reference format are retained.
Spelling alternatives remain separate from finished native spatial construction;
this package adds no grammatical roles or structural operators.

**hmmm:** Packaging proves that this layer can travel and operate independently.
It does not complete the remaining construction semantics.
