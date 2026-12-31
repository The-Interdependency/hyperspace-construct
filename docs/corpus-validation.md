# Spelling inventory and construction evidence

The build consumes pinned spelling-only lists and constructs every listed base
and affixiate with its required glyph records. Verification covers the entire
construction inventory. No glossary definitions or semantic snapshots are build
inputs.

## Inputs and construction scope

| Inventory | Count |
| --- | ---: |
| Retained word spellings in `words.txt` | 715,652 |
| Construction bases in `roots.txt` | 471,714 |
| Prefix spellings in `prefix.txt` | 1,631 |
| Suffix spellings in `suffix.txt` | 672 |
| Conjoining affix spellings in `affix.txt` | 1 |
| Affixiate spellings total | 2,304 |
| Prefix spellings | 1,631 |
| Suffix spellings | 673 |
| Required glyph records | 210 |
| Actual binary gonol files | 474,102 |

The counts overlap. A one-scalar base reuses its glyph record, and the 62
spellings shared by the base and affixiate inventories reuse one affixiate
record each. The original 36 records remain in the catalog. `run`, `running`,
and `runner` are already present in the base inventory.

The bases preserve source headword/lemma spellings; the word "root" does not
claim etymological irreducibility. The complete retained word list also includes
spellings outside this construction set. Those entries remain in `words.txt`
without creating additional gonols. Case, combining characters, and source
spelling anomalies are preserved.

Projection provenance is recorded in `English/source/source-manifest.json`;
attribution and license notices remain in `English/source/`. The source pins
identify Open English WordNet at
`globalwordnet/english-wordnet@dc343f2683279ecbb13fab4e2fd778d7b162d287` and
MorphyNet at `kbatsuren/MorphyNet@378144f64df58c78db5245af19d16a511ccecf3a`.
The retained inputs are the spelling projections, rather than the complete
upstream datasets. The `hc.corpus/2` profile pins the lists used by the build.

## Complete construction checks

`python3 tools/corpus.py build` verifies the pinned spelling inputs and
independently decodes every binary archive member against its expected
construction. Checks cover exact path inventory, glyph spelling, side fields,
reference order, and terminal radius. The original 36 records are compared byte
for byte with the retained seed catalog.

The archive is transported in ordered parts of at most 8 MiB. The manifest
identifies every part and their concatenation by exact byte counts and hashes.
`check` and `extract` consume all listed parts directly. A joined cache or remote
source is not required in a fresh checkout.

`python3 tools/corpus.py extract` verifies the inputs and archive before
publication, preflights existing targets, creates one native file per gonol, and
checks all extracted bytes and the complete inventory afterward.

Final base/affixiate build, extraction, and native replay all passed for
**474,102 gonols**, with zero omissions. The native counts are 471,588 ordinary
constructions, 2,304 affixiates, and 210 glyphs. All original 36 records remain
byte-identical (183 bytes in total).

Before removal, every one of the previous 718,027 payloads was checked. The
retained 474,102 files are unchanged; 243,906 excess word constructions and 19
unused glyph records were removed. An independent filter of the previous index
matches the new index byte for byte: 49,628,820 bytes, SHA-256
`a0cd191cf79500dda4ffe2a8b7423e2a395239835b90a993d7f22ad9d97d0162`.
The spelling-only archive before directory organization was 17,173,910 bytes, SHA-256
`e409d73178dc8e52d378be9027f48c44533cf8af37e27e8f45e7a7e9929e8c01`.

The native replay resolves every extracted file through the JavaScript codec,
including complete index/file bijection. The commit's
`Complete source and native gonol replay` CI check records the result of the
fresh-checkout run.

Compression is transport only. Verification checks the shipped part and whole
archive hashes, then compares the entire decompressed index and canonical TAR
stream with the expected constructions, including every gonol and archive
padding. Different valid compression does not create different instructions.

The workflow retains full extraction, native replay, the complete character
inventory check, and the original-record check. It also rederives
[`word.opr`](spelling-operators.md) from every spelling. Python and Node standard
libraries supply the construction tools; no project package or network
dictionary is loaded.

## Complete character inventory checks

`python3 tools/glyphs.py check` checks all 128 ASCII values, all 95 printable
ASCII values, and all 1,112,064 Unicode scalars in ascending order. Every JSONL
record must round-trip to exactly one scalar; no normalization is performed.
The check rejects missing, extra, reordered, or changed records and verifies
the manifest's counts, byte lengths, ranges, and hashes. These inventories are
independent of the 210 glyph records required by the construction catalog.

Independent complete enumeration agreed with the delivered character files.
Rebuilding preserved their hashes and modification times. A conflicting existing
manifest blocked publication of missing outputs. Symbolic links and a FIFO were
rejected without changing their targets.

## Format and transport review

Independent adverse-input review exercised the following distinctions:

- Reserved-character encoding is canonical and reversible. A slash remains
  distinct from a literal percent escape; case and composed/decomposed Unicode
  remain distinct.
- A shared spelling resolves to one canonical file. Bare `s` and marked `-s`
  remain distinct. The `--` suffix uses its side fields to distinguish the host
  slot from its literal hyphen interior.
- Missing indexed records, extra records, invalid constructions, symbolic links,
  nonregular files, and nested catalog directories fail verification.
- Missing, extra, reordered, modified, or symlinked archive parts fail before
  extraction. A 15-part boundary fixture exercised joins within compressed data.
- Conflicting outputs block publication before missing outputs are written.
  Identical outputs are accepted. Concurrent mutation of an entire catalog is
  not claimed to be atomic.
- Independent Python packing and native JavaScript decoding agree on escaped
  names, Unicode, repeated occurrences, and retained source spelling anomalies.

Filesystem access uses descriptor checks and rejects symbolic links. Linux
support for `O_NOFOLLOW`, `O_NONBLOCK`, and directory-relative operations is
required. Extraction checks case and Unicode preservation before creating the
catalog. The native checker binds the complete index to its manifest.

An independent spelling-only input fixture preserved case, combining-character
identity, escaped names, and all original 36 bytes. A word outside the base set
created no gonol. Modified hashes, duplicate or reordered lines, missing final
LF, a base absent from the word list, a missing seed affix, an overlong base,
NUL, invalid UTF-8, missing or invalid attachment-side disambiguation, and a
symlinked input were all rejected. The native `root`, `word`, and `affix` lookup
names resolve an identical exact spelling to the same physical file.

## Construction and spelling changes

The `.gnl` files retain constituents and the specified side/radius fields.
`running` retains `run`, the inserted `n`, and `-ing`, with one radius byte equal
to 3. Its recorded result is distinct from the process that produces a spelling
change.

Affix-call spelling changes belong in `English/operators/word.opr`: what changes, where it
changes, and the observed alternatives. Construction verification does not
select an alternative or supply a meaning. `English/operators/punctuation.opr` and
`English/operators/sentence.opr` are reserved filenames for later structural work. The
existing fifth circle remains available for user-entered definitions and starts
empty.

**hmmm:** A retained spelling and a verified construction are inspectable facts.
Choosing a spelling change requires its own recorded evidence.

## Directory organization (2026-12-24)

Inventories now live in `English/inventories/`, spelling operators in
`English/operators/`, and all native constructions share
`English/gonols/catalog/`. The original 36 records live in that catalog;
extraction extends it instead of creating a separate seed copy. Compressed
transport lives in `English/gonols/bundle/`. Source provenance stays in
`English/source/`.

A complete streaming comparison against commit
`05681f4a525652829a3f972cc5ce6eb2fe57dd97` verified all 474,102 gonol payloads
and the complete index byte for byte. All seven moved inventory files,
`word.opr`, and the original 36 native records are unchanged. The archive's
internal metadata changed only `inputs`, `profile_sha256`, and
`default_extraction` to bind the organized paths. No gonol filename, reference,
side field, or radius changed.

The organized archive is 17,173,931 bytes, SHA-256
`8fb57b72874e176a86566ae8bc1a84881d5d51e0c04794ee25c8f674c421f9e4`.
The full source-derived build passed with 474,102 gonols and zero omissions.

The [standalone package](packaging.md) selects local tools, codecs, data, profiles,
and licenses explicitly. CI builds it, unpacks it outside the checkout, and runs
the complete extraction, character check, morphology regeneration, native replay,
and seed checks there. It then rebuilds the package after extraction and requires
byte equality, preventing expanded catalog files from duplicating constructions
in a distribution. Consult the exact commit's CI run for execution results.
