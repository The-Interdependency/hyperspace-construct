# GNL file profile and corpus transport

Each gonol has one logical file named `<glyphs>.gnl`. The binary envelope is
shared by the original records and the root/affixiate construction catalog.
`English/gonols/bundle/corpus-manifest.json` records the exact catalog inventory. Word
spellings remain in `English/inventories/words.txt`; construction bases come from
`English/inventories/roots.txt`, prefixes from `English/inventories/prefix.txt`, and suffixes from `English/inventories/suffix.txt`. The files
contain construction data, not glossary definitions.

## Recorded hc.gnl/1 construction

These fields and relations describe the existing compact implementation.
The owner's updated affixiation rule is recorded in
[the current construction specification](construction-spec.md): newest circle
at radius 1, every earlier circle halved, including recursive affix interiors.
The compact implementation's existing fields and relations follow:

- Characters use UTF-8.
- A four-bit field at each side describes that side's behavior: `0000` means
  affixable; `1111` means not affixable. The other fourteen patterns remain
  available for specific operations. They are not start/stop markers.
- Ordinary letters and completed words are affixable on both sides. A suffix
  such as `-ing` has `0000` on the left and `1111` on the right; a prefix such as
  `re-` has the reverse arrangement.
- One radius byte belongs to each gonol. It records halving depth `d`:
  `r = R × 2^(-d)`. Zero is full radius; one unsigned byte represents depths
  0 through 255.
- An affixiate's constituent letters have equal, full local radius. Their
  spelling order does not introduce successive internal halvings.
- `running` references the existing `run`, `n`, and `-ing` gonols in that order.
  Its single radius byte is `00000011` (3). The middle reference is the
  additional occurrence specified by the affixiation example.
- Letters occupy the inner circle; affixiates occupy the next concentric circle.

In this first profile, a sequential word's ordered reference occurrences have
local depths 1 through N, and its one final radius byte records N. Affixiate
reference occurrences have local depth zero, and the affixiate's radius byte is
zero. A leaf character also has depth zero. Referenced records retain their
interiors; reusing a record does not merge its distinct occurrences.

## Binary envelope

The following storage choices make the specified fields mechanically readable.
They are implementation choices, not additional geometric or linguistic laws.

| Field, in order | Size |
| --- | --- |
| Left-side behavior | 4 bits |
| Payload | N bytes |
| Radius depth | 8 bits |
| Right-side behavior | 4 bits |

Bits are packed most-significant first. The payload starts four bits into the
first physical byte. The complete file is exactly `N + 2` bytes. The file's end
locates the final fields, so a reader never searches payload bits for `0000` or
`1111`. An embedded zero or one sequence cannot terminate the record.

The envelope codec preserves all sixteen side codes. No execution meaning is
invented for the fourteen unassigned codes.

## Literal and reference payloads

A literal payload is its unchanged UTF-8 byte sequence. A reference payload
starts with `FF`, followed by one or more NUL-terminated UTF-8 filenames:

```text
FF UTF8(filename₁) 00 UTF8(filename₂) 00 ... UTF8(filenameₙ) 00
```

`FF` cannot occur in valid UTF-8. NUL cannot occur in an actual filename. These
facts distinguish the two payload forms without changing literal character
bytes or assigning another side operation. The reference marker and terminators
are storage framing; they are not characters in the gonol.

References are ordered and may repeat. Resolution uses exact filenames in the
same catalog. Missing references and cycles are errors. Sequence filenames must
match the exact spelling of their resolved constituents. Ordinary atoms and
sequences require the ratified affixable-on-both-sides codes. Invalid UTF-8, empty
references and missing terminators are rejected. Filesystem loaders encode
reserved characters and confine file access to the declared catalog. Reference
records carry no per-reference radius bytes.

### `running.gnl`

At the logical field level:

| Field | Value |
| --- | --- |
| Left behavior | `0000` |
| References | `run.gnl`, `n.gnl`, `-ing.gnl`, in order |
| Whole's radius byte | `00000011` |
| Right behavior | `0000` |

Its payload is `FF` followed by the three UTF-8 filenames and their NUL
terminators. That payload occupies 24 bytes; the complete file occupies
**26 bytes**. Its packed physical bytes are:

```text
0F F7 27 56 E2 E6 76 E6 C0 06 E2 E6 76 E6 C0 02
D6 96 E6 72 E6 76 E6 C0 00 30
```

The three occurrences of `n`—inside `run`, inserted between constituents, and
inside `-ing`—can resolve to the same letter file while retaining different
occurrence paths. The record stores the specified result. It does not by itself
prove that a geometric operator derived the inserted occurrence.

### The original literal `-ing` example

The original proposed payload `UTF8("-ing")`, left behavior zero, radius zero,
and right behavior fifteen packs into these **six bytes**:

```text
02 D6 96 E6 70 0F
```

The seeded `-ing.gnl` uses this original six-byte form. Each interior UTF-8
glyph resolves to its existing single-glyph file (`i.gnl`, `n.gnl`, `g.gnl`)
with full local radius. The glyph supplies its exact filename key, so the
compact literal form still reuses the letter records. Compound word
records use the explicit filename-reference payload described above.

## Original records and catalog identity

The original 36 records remain byte-identical within the root/affixiate catalog:

- SPACE and `a` through `z`: 27 leaf files.
- `re-`, `de-`, `-s`, `-es`, `-ing`, and `-er`: six affixiate files.
- `run`, `running`, and `runner`: three word files.

SPACE's exact filename is **` .gnl`**, with one leading U+0020 SPACE. A leading
hyphen is an ordinary filename character: `-ing.gnl` keeps that spelling.
Consumers using a shell must keep such paths separate from command options.

Names preserve their original code points, case, combining characters, and BOM.
Filesystem-reserved ASCII/control characters and the percent escape marker are
encoded as canonical uppercase `%HH` in physical names only: logical
`A/C.gnl` becomes `A%2FC.gnl`, while literal `%2F.gnl` becomes `%252F.gnl`.
Ordinary names remain unchanged. No case folding or Unicode normalization is
permitted. The filesystem must preserve these distinctions. NUL remains outside
this NUL-framed reference profile; the pinned construction lists contain no NUL.
The separate complete character inventories include NUL as data without
extending this `.gnl` profile.

The corpus uses one flat catalog in `English/gonols/catalog/` of `<escaped glyphs>.gnl` files. Required glyphs,
roots, and affixiates can share a file. A reference `a.gnl`
always identifies that glyph; a reference `a-.gnl` always identifies the same
affixiate construction, even when the spelling also appears in `roots.txt`.
No source-list label creates another construction or another set of instructions.
Where an affix interior itself contains a hyphen, the side fields distinguish
that literal glyph from the host-slot marker. Bare `s` and marked `-s` remain
different spellings and different records, as specified.

The root list names source headword/lemma spellings as construction bases; it
does not claim etymological irreducibility. A spelling appearing only in
`words.txt` is retained in that inventory without requiring a gonol. The catalog
contains 474,102 records, including 210 required glyphs.

`resolve` accepts storage-only `spellingOf` and `glyphReference` adapters for
the reserved-character filename encoding. Its default retains the original logical-name behavior.
Filesystem callers must use `gnl-storage.js`, not join logical names directly
onto paths. The complete corpus's native reader is `tools/corpus-inspect.js`.

The original-record CLI requires the catalog parent to declare `hc.gnl/1` in
`gnl-profile.json`, beside `seed.json`; it refuses another declared profile. The core decoder
implements this profile explicitly.

The writer refuses to overwrite an existing file whose bytes differ. Existing
references are resolved from the catalog supplied to the reader; a pinned
repository revision identifies a particular catalog version.

## Construction and operator boundary

Successful binary round trips and reference resolution establish that the files
retain the specified fields, ordering, multiplicity, and reusable constituents.
Affix-call spelling transformations belong in `English/operators/word.opr`, separate from
the `.gnl` envelope. Their evidence identifies what changes, where, and the
observed alternatives. A stored result such as `running` does not itself select
or execute a change.

`English/operators/punctuation.opr` and `English/operators/sentence.opr` are reserved filenames for
later structural work. The existing five-circle interface remains available;
its fifth circle starts empty and retains only user-entered definitions. The
construction catalog supplies no glossary.

**hmmm:** The remaining fourteen side codes and full spatial exit placement
remain unspecified. Observed spelling alternatives do not assign them meanings.
