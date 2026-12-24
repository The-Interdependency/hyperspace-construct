# English corpus and gonol files

The full inventory is built from every record of two pinned sources: all 73
Open English WordNet 2025 source files and both complete MorphyNet English v1
datasets. Sources, definitions, listed forms, source morphology alternatives and
license notices are included locally in [source/](source/README.md). No network,
remote dictionary, package installation or learned model is needed to build or
read the delivered data. This stage constructs gonol files from letters and the
specified side/radius fields. Applying affixiates as operators is later work.

The complete actual binary files are packaged in three ordered
`gonols.tar.gz.part-001` through `gonols.tar.gz.part-003` files, with an index
and a manifest. The commands below read all parts automatically as one archive.
[corpus-manifest.json](corpus-manifest.json) gives computed counts
and source identities. [corpus-coverage.json](corpus-coverage.json) separately
reports source coverage, source anomalies and glossary definition gaps. A file
existing is not treated as evidence that its meaning has been recovered.

```sh
python3 tools/corpus.py check
python3 tools/corpus.py extract
node tools/corpus-inspect.js check
node tools/corpus-inspect.js word 'A/C'
node tools/corpus-inspect.js word running
node tools/corpus-inspect.js affix -ing
```

Run these commands from the repository root. Extraction creates one native file
per gonol under `English/build/gonols`. The Python checker compares every archive
record with the complete source inventory; the Node checker independently
resolves every extracted record through HC's native codec. Neither uses a sample.
Standard-library Python and Node are the only tools required.

Extraction creates 718,027 small gonol files plus index metadata. Allow several
GiB on a typical Linux filesystem: each small file also consumes filesystem
storage beyond its few payload bytes.

The archive parts keep publication within transport limits; they do not divide
or sample the inventory. Each part and the whole archive have recorded byte
counts and checksums. A local rebuild also writes the joined archive to
`English/build/gonols.tar.gz`. That ignored cache is not needed for checking or
extraction from a fresh checkout.

Reserved filename characters are reversibly escaped: `A/C` is stored as
`A%2FC.gnl`, with the original glyphs retained in its construction. Case and
Unicode distinctions remain intact. Every exact spelling has one canonical
`<glyphs>.gnl` file in a flat catalog. If `a-` occurs in both word and affixiate
inventories, both refer to the same `a-.gnl` construction. Inventory membership
cannot create a second instruction or change its side fields or radius.

`words.txt`, `headwords.txt`, `forms.txt`, `affixiates.txt` and `glyphs.txt` list
the corresponding inventories one per line. Headwords and upstream lemma fields
are not relabeled as independently established roots. Raw source-format anomalies
remain flagged and traceable; the build does not silently correct or discard them.

## Complete character inventories

The complete character inventories are separate from `glyphs.txt`, which contains
only the 229 scalar values observed in the pinned corpus:

| File | Records | Contents |
| --- | ---: | --- |
| `glyphs-ascii-safe.txt` | 95 | Printable ASCII, including SPACE |
| `glyphs-ascii.jsonl` | 128 | All ASCII values, including controls |
| `glyphs-utf8.jsonl` | 1,112,064 | Every Unicode scalar value encodable in UTF-8 |

The JSONL files contain one JSON string per LF-delimited record. Each string
decodes to exactly one scalar. JSON escapes preserve newline, NUL and other
controls without confusing them with record separators. Other invisible values
remain in their exact UTF-8 encoding. Split records on LF bytes only; Unicode
line separators can occur within a string. No normalization is applied.

The full Unicode inventory includes unassigned values, noncharacters and private
use values. It enumerates scalar values, not font glyphs or every possible
combining sequence, and is not restricted to English. Surrogate code points are
excluded because they are not Unicode scalars. No meanings or operators are
attached to these records.

`glyph-inventory.json` records the exact ranges, file hashes and primary sources.
The standard-library generator verifies every record and refuses to replace a
different existing file:

```sh
python3 tools/glyphs.py check
python3 tools/glyphs.py build
```

These files do not extend the current `.gnl` profile or create additional gonols.

## Original records retained

The original 36 files remain byte-identical at the catalog root:

- SPACE and the 26 lowercase letters. SPACE's filename is literally ` .gnl`.
- `re-.gnl`, `de-.gnl`, `-s.gnl`, `-es.gnl`, `-ing.gnl`, and `-er.gnl`.
- `run.gnl`, `running.gnl`, and `runner.gnl`.

`running.gnl` references `run.gnl`, `n.gnl`, and `-ing.gnl`, in that order. Its one radius byte is **3** (`00000011`), representing three halvings. The referenced records retain their interiors. The three occurrences of `n`—inside `run`, inserted between the stem and suffix, and inside `-ing`—share a definition while keeping distinct positions.

`runner.gnl` retains the discussed `-er` alternative. These explicit construction examples do not yet implement an operator that derives consonant insertion or ranks completions.

The original `-ing` layout remains six bytes. A compound uses a tagged payload of UTF-8 filename references. See [the binary format](../docs/gnl-format.md) and the local [profile](gnl-profile.json). A letter such as `s.gnl` remains distinct from its affixiate `-s.gnl`.

From the repository root, using Node's built-in modules only:

```sh
node tools/gnl.js check
node tools/gnl.js inspect English/running.gnl
node tools/gnl.js build
```

`build` reads the explicit [seed inputs](seed.json), validates their reference closure, and creates missing files. It accepts byte-identical existing files and refuses to overwrite a different gonol. `check` reads the actual binary files and rejects broken references or cycles.

The filesystem CLI requires Node/platform support for `O_NOFOLLOW` and
`O_NONBLOCK` (verified on Linux). It opens each gonol once, validates and reads
the same descriptor, and rejects symlinks and nonregular files. The in-memory
browser/CommonJS codecs do not require these filesystem flags.

**hmmm:** Coverage is complete relative to the pinned sources, not every possible
English expression. Glossary-definition closure, general geometric affixiation,
completion ranking, additional side operations, and multiple morphological
constructions of one spelling remain separate completion requirements.
