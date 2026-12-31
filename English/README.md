# English corpus and gonol files

The [current construction specification](../docs/construction-spec.md) defines
the master lists for permissible character combinations in non-jargon English:

| File | Required contents, one entry per line |
| --- | --- |
| `inventories/words.txt` | Every permutation of English letters that bears meaning, including longer words |
| `inventories/roots.txt` | Every set of letters to which a prefix or suffix can be added |
| `inventories/prefix.txt` | Every prefix |
| `inventories/suffix.txt` | Every suffix |
| `inventories/affix.txt` | Every conjoining affix (`-<letter>-`) |
| `inventories/punctuation_marks.txt` | Punctuation marks |

The punctuation file contains the 33 punctuation characters already present in
the 235 carrier and ASCII marks inventory. Its source identity and checksum are
recorded in `source/punctuation-marks.json`. A future version includes the
process for Latin and Greek. The counts and projection descriptions below
describe the existing data to evaluate against these master-list requirements.

The build reads pinned spelling-only lists. Their projection provenance, source
revisions, and license notices are retained in [source/](source/README.md).
Dictionary definitions, semantic relations, and complete dictionary or morphology
snapshots are excluded. No network, remote dictionary, package installation, or
learned model is needed to build or read the delivered data.

## Layout

| Directory | Contents |
| --- | --- |
| `inventories/` | Word, root/base, affixiate, and character lists; character inventory manifest |
| `operators/` | `operators/word.opr`; punctuation and sentence operator names remain reserved |
| `gonols/catalog/` | One canonical native file per spelling; the original 36 are retained here |
| `gonols/bundle/` | Compressed transport parts, complete index, and corpus manifest |
| `gonols/` | Gonol/corpus profiles and original seed recipe |
| `source/` | Pinned source provenance and license notices |

Extraction extends `gonols/catalog/`; it does not create a second seed catalog.
Roots, affixiates, and required glyphs share records by exact spelling. Inventory
membership does not determine a second physical location.

This layer has its own [standalone package](../docs/packaging.md), including the
local tools and codecs. It works without the five-circle interface, Git, metadata
tooling, a sibling repository, or a network connection.

| Inventory | Entries | Purpose |
| --- | ---: | --- |
| `inventories/words.txt` | 715,652 | Complete retained spelling inventory, one entry per line |
| `inventories/roots.txt` | 471,714 | Construction bases from the source headword/lemma fields |
| `inventories/prefix.txt` | 1,631 | Exact prefix spellings with their host-slot markers |
| `inventories/suffix.txt` | 672 | Exact suffix spellings with their host-slot markers |
| `inventories/affix.txt` | 1 | Exact conjoining affix spellings (`-<letter>-`) with their host-slot markers |

Here, a root is a construction base; the name does not assert etymological
irreducibility. Entries retain their exact spelling, including case and source
anomalies. The root and affixiate inventories determine which constructions are
stored as `.gnl` files. Inclusion in `inventories/words.txt` alone does not create a gonol.

The actual binary files are packaged in ordered `gonols/bundle/gonols.tar.gz.part-NNN` files,
with an index and a manifest. The commands below read every listed part as one
archive. [corpus manifest](gonols/bundle/corpus-manifest.json) records the exact part
inventory, computed counts, and input identities.

```sh
python3 tools/corpus.py check
python3 tools/corpus.py extract
node tools/corpus-inspect.js check
node tools/corpus-inspect.js root 'A/C'
node tools/corpus-inspect.js root running
node tools/corpus-inspect.js affix -ing
```

Run these commands from the repository or unpacked package root. Extraction creates one native file
per gonol under `English/gonols/catalog`. The Python checker compares every archive
record with the complete root/affixiate inventory; the Node checker independently
resolves every extracted record through HC's native codec. Neither uses a sample.
Standard-library Python and Node are the only tools required.

Extraction creates 474,102 small gonol files plus index metadata, including the
210 glyph records required by the constructions. Allow several
GiB on a typical Linux filesystem: each small file also consumes filesystem
storage beyond its few payload bytes.

The archive parts keep publication within transport limits; they do not divide
or sample the inventory. Each part and the whole archive have recorded byte
counts and checksums. A local rebuild also writes the joined archive to
`English/gonols/bundle/cache/gonols.tar.gz`. That ignored cache is not needed for checking or
extraction from a fresh checkout.

Reserved filename characters are reversibly escaped: `A/C` is stored as
`A%2FC.gnl`, with the original glyphs retained in its construction. Case and
Unicode distinctions remain intact. Every exact spelling has one canonical
`<glyphs>.gnl` file in a flat catalog. If `a-` occurs in both root and affixiate
inventories, both refer to the same `a-.gnl` construction. Inventory membership
cannot create a second instruction or change its side fields or radius.

The `.gnl` envelope stores constituents and the specified side/radius fields.
Affix-call spelling transformations belong in `operators/word.opr`, with changes and their
locations recorded separately from the base and affixiate files. Observed
alternatives are retained without assigning meanings. `operators/punctuation.opr` and
`operators/sentence.opr` are reserved for later structural work.

## Complete character inventories

The complete character inventories are independent of the 210 glyph records
needed by the root/affixiate catalog:

| File | Records | Contents |
| --- | ---: | --- |
| `inventories/glyphs-ascii-safe.txt` | 95 | Printable ASCII, including SPACE |
| `inventories/glyphs-ascii.jsonl` | 128 | All ASCII values, including controls |
| `inventories/glyphs-utf8.jsonl` | 1,112,064 | Every Unicode scalar value encodable in UTF-8 |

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

`inventories/glyph-inventory.json` records the exact ranges, file hashes and primary sources.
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

`running.gnl` references `run.gnl`, `n.gnl`, and `-ing.gnl`, in that order. Its one radius byte is **3** (`00000011`), representing three halvings. The referenced records retain their interiors. The three occurrences of `n`—inside `run`, inserted between the stem and suffix, and inside `-ing`—share a glyph record while keeping distinct positions.

`runner.gnl` retains the discussed `-er` alternative. These records preserve the
specified constructions; the records themselves do not select or execute a
spelling transformation.

The original `-ing` layout remains six bytes. A compound uses a tagged payload of UTF-8 filename references. See [the binary format](../docs/gnl-format.md) and the local [profile](gonols/gnl-profile.json). A letter such as `s.gnl` remains distinct from its affixiate `-s.gnl`.

From the repository root, using Node's built-in modules only:

```sh
node tools/gnl.js check
node tools/gnl.js inspect English/gonols/catalog/running.gnl
node tools/gnl.js build
```

`build` reads the explicit [seed inputs](gonols/seed.json), validates their reference closure, and creates missing files. It accepts byte-identical existing files and refuses to overwrite a different gonol. `check` reads the actual binary files and rejects broken references or cycles.

For a custom catalog directory, keep `gnl-profile.json` and `seed.json` in its
immediate parent. The directory argument always names the catalog itself.

The filesystem CLI requires Node/platform support for `O_NOFOLLOW` and
`O_NONBLOCK` (verified on Linux). It opens each gonol once, validates and reads
the same descriptor, and rejects symlinks and nonregular files. The in-memory
browser/CommonJS codecs do not require these filesystem flags.

**hmmm:** The lists retain the pinned spelling inventory. Spelling changes and
their observed alternatives belong to the separate operator work; neither list
membership nor successful file reconstruction supplies a meaning.
