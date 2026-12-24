# Full corpus construction evidence

The corpus expansion preserves the original 36 binary records and builds from
every record of the pinned English sources. Verification covers the whole
inventory, not a sample. The source scope is recorded here so that a large
inventory is not mistaken for a finished English glossary or meaning engine.

## Inputs and coverage

| Inventory | Count |
| --- | ---: |
| OEWN 2025 source files | 73 |
| OEWN normalized source records | 235,567 |
| OEWN definition strings | 107,524 |
| MorphyNet derivational rows | 225,131 |
| MorphyNet inflectional rows | 649,593 |
| Combined exact word/surface strings | 715,652 |
| Source headword/lemma strings | 471,714 |
| Listed/target form strings | 614,363 |
| Side-qualified affixiate spellings | 2,304 |
| Prefix spellings | 1,631 |
| Suffix spellings | 673 |
| Unicode scalar values observed in the corpus | 229 |
| Actual binary gonol files | 718,027 |

The counts overlap: a one-scalar word reuses its glyph record, and the original
words and affixiates reuse their original records. The 84 spellings shared by
word and affixiate inventories also reuse one record each. Headwords and source lemma
fields are not classified as verified roots. Affix counts include raw source
anomalies, which remain identified in the coverage report and record index.

The OEWN source revision is
`globalwordnet/english-wordnet@dc343f2683279ecbb13fab4e2fd778d7b162d287`.
The MorphyNet revision is
`kbatsuren/MorphyNet@378144f64df58c78db5245af19d16a511ccecf3a`.
Their full local snapshots, checksums, licenses and transformation descriptions
live in `English/source/`. An independent reread compared every OEWN normalized
record against all 73 original YAML files, including types and ordered content.
MorphyNet's packaged inflectional TSV decompresses to the exact original bytes.

## Complete construction checks

`python3 tools/corpus.py build` derives all inventories from the complete pinned
sources, verifies source bytes and row counts, and independently decodes every
binary archive member against its expected construction. It checks exact path
bijection, glyph spelling, side fields, reference order and terminal radius.
The original 36 records are compared byte for byte against the retained catalog.

The generated archive is transported as three ordered parts of at most 8 MiB.
The manifest binds each part and their concatenation with exact byte counts and
checksums. `check` and `extract` consume the parts directly. No joined cache,
download, dictionary package or sampled fallback is needed in a fresh checkout.

`python3 tools/corpus.py extract` verifies the complete sources and archive
before publication, preflights all existing targets, creates one native file
per gonol, and checks all extracted bytes and the complete inventory afterward.

Complete flat-catalog build verification passed: 718,027 gonols, 46,773,853
payload bytes, and zero omissions. The source-derived index also matches an
independently flattened baseline exactly, establishing that all retained record
descriptions are unchanged. Its SHA-256 is
`9efae47c35fdb6676694ff780886c88d232f028e5cb87bac1a3d378d48551d11`.

The native replay checks every extracted file through the JavaScript codec,
including complete index/file bijection. Full extraction and native replay are
required by the commit's `Complete source and native gonol replay` CI check;
the commit's check result records whether that fresh-checkout run passed.

Compression is transport only. Verification checks the shipped part and whole
archive hashes, then compares the entire decompressed index and canonical TAR
stream against source reconstruction, including every gonol and archive padding.
It does not require another runtime's compressor to emit identical gzip bytes.
Different valid compression of the same construction does not create different
gonol instructions.

The retained `.github/workflows/corpus.yml` repeats full extraction and native
replay on a fresh Linux checkout, the complete character-inventory check, and
the original-record check.
Python and Node standard libraries supply the tools; no project package or
network dictionary is loaded.

## Complete character inventory checks

`python3 tools/glyphs.py check` checks all 128 ASCII values, all 95 printable
ASCII values, and all 1,112,064 Unicode scalars in ascending order. Every JSONL
record must round-trip to exactly one scalar; no normalization is performed.
The check rejects missing, extra, reordered or changed records and verifies
the manifest's exact counts, byte lengths, ranges and hashes. These inventories
are independent of the 229 observed corpus scalar values and the gonol archive.

Independent complete enumeration agreed with the delivered files. Rebuilding
preserved their hashes and modification times. A conflicting existing manifest
blocked publication of missing outputs, and symbolic links and a FIFO were
rejected without changing the targets.

## Independent adverse-input review

Separate review exercised the following failures and distinctions:

- Reserved-character encoding is canonical and reversible; a slash is distinct
  from a literal percent escape. Case and composed/decomposed Unicode remain
  distinct. Ordinary filenames remain unchanged.
- The shared word/affixiate spellings resolve to one canonical file, regardless
  of inventory membership. Bare `s` and marked `-s` remain distinct. A `--`
  suffix uses its side fields to distinguish the host slot from its literal
  hyphen interior; this does not execute an affixiation operation.
- Missing indexed words, unindexed records, invalid constructions, symlinked
  directories or files, and nonregular files fail verification.
- Missing, extra, reordered, modified or symlinked archive parts fail before
  extraction. A boundary fixture using 15 small parts verifies joins within
  compressed data; production parts remain 8 MiB.
- A conflicting existing output blocks publication before missing outputs are
  written. Byte-identical outputs are accepted, making publication and
  extraction idempotent. Concurrent mutation of a whole catalog is not claimed
  to be an atomic operation.
- Independent Python packing and native JavaScript decoding agree on an
  adversarial corpus fixture, including escaped names, Unicode, repeated
  occurrences and raw source anomalies.

The parts transport and filesystem access use descriptor checks and reject
symbolic links. Linux support for `O_NOFOLLOW`, `O_NONBLOCK` and directory-relative
operations is required. Extraction probes case and Unicode preservation before
creating the corpus. The native checker additionally binds the complete index
to its manifest and checks exact index/file bijection.

## Meaning and glossary boundary

Every one of the 60,814 distinct exact non-whitespace tokens in the supplied
definitions has an entry in `words.txt`. Punctuation remains attached under this
source-coverage policy; this is not a new HC grammatical tokenizer.
Of those tokens, 33,549 lack an exact OEWN headword with an independent
definition. That count includes punctuated strings and inflected spellings;
it does not mean that many underlying English concepts are undefined.
The full missing-token list is retained in `English/corpus-coverage.json`.

This stage constructs files from letters and retains the specified side/radius
fields. It does not implement the operator step. Most corpus words use ordered
glyph construction. The specified `running`
construction still references `run`, the inserted `n`, and `-ing`, with one
radius byte equal to 3. Bulk construction does not invent a morphological
decomposition or use the source's relations to select one. The source's
alternatives remain available as data for subsequent geometric construction.

**hmmm:** The pinned sources are fully represented. A recursively closed
glossary, general geometric affixiation, full exit placement, grammar, and
geometric recovery of meaning remain unfinished and are not inferred from
successful serialization or corpus size.
