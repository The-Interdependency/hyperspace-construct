# Spatial construction

## Affixiation

The [construction specification](../docs/construction-spec.md) applies at each
scale. Each new participant enters at radius 1 and halves the preceding radii.

| Local frame | Reading order | Local radii |
|---|---|---|
| `running` | `run`, inserted `n`, `-ing` | ¼, ½, 1 |
| `run` | `r`, `u`, `n` | ¼, ½, 1 |
| `-ing` | `i`, `n`, `g` | ¼, ½, 1 |
| `making` | retained `mak`, `-ing` | ½, 1 |

The suffix contributes one attachment to the word. Open it to inspect all
three letters. The three occurrences of `n` in `running` have distinct paths.

The emitter constructs actual local unit-circle stacks, sums bearings, places
SPACE entry rays and attaches retained child interiors. It emits binary
`<word>.gnl` files. It does not infer morphology or semantics geometrically:
the existing `word.opr` supplies the spelling patch that is constructed.

## Run

Node.js and its standard library suffice for the emitter and inspector.
Python's standard library is needed only for spelling operations/source extraction.

```sh
node tools/spatial.js build-examples
node tools/spatial-check.js
node tools/spatial-view.js
# Open spatial/generated/Spatial-Construction.html directly, offline.
node tools/spatial.js inspect spatial/generated/running.gnl
```

Outputs: `running.gnl`, `happiness.gnl`, `reductionism.gnl`,
`unendurability.gnl`, `making.gnl`, `co-operate.gnl`, `dying.gnl`,
`07541996-n.gnl` and `happiness.definitions.gnl`. Differing existing outputs
are refused. If the default directory holds HCS1 outputs, move it aside before
running the commands above. To compare revisions without touching it, use
`node tools/spatial.js build-examples /tmp/hc-spatial-revision`.

```sh
node tools/spatial.js build-examples /tmp/hc-spatial-revision
node tools/spatial.js definition spatial/inputs/definition.json /tmp/hc-definitions
# Development rendering only; Pillow is not a runtime dependency.
python3 tools/spatial-gifs.py
```

For another witnessed word, use the independent spelling layer first:

```sh
python3 tools/corpus.py extract
python3 tools/morphology.py apply --root=make --affix=-ing --target=making > /tmp/making.jsonl
node tools/spatial.js word /tmp/making.jsonl English/gonols/catalog /tmp/hc-words 0
```

The final argument explicitly selects a spelling alternative. There is no
automatic grammatical or semantic preference. The seven examples explicitly
select alternative zero, with every observed alternative retained in the file.
`spelling-patches.json` stores the actual output of the pinned spelling operator;
replay all seven calls with `python3 tools/spatial-patches.py`.
`sources.json` contains 59 exact compact records selected from the verified
shipped corpus archive. Recreate that small closure with
`python3 tools/spatial-sources.py`. The script verifies the transport and reports
definition words absent from the construction-base catalog. `emotions` and `of`
are built from their exact glyphs rather than falsely attributed to catalog files.

## Geometry implemented

The construction rule is **bearings add**. This implementation treats
bearings as clockwise turns from twelve o'clock, adds them exactly modulo one,
and retains order in the cumulative bearings, radial depths and occurrence edges.

For each child with local bearing `b_i`, the entry turn is the preceding exit
`t_(i-1)`, starting at zero. Its exit is `t_i = (t_(i-1) + b_i) mod 1`.
Both rays have length `2^-d_i`. At turn `t` the endpoint relative to parent
SPACE is `2^-d_i × (sin(2πt), cos(2πt), 0)`. The child's SPACE and translation
use the entry ray. The child's exit supplies the next entry direction.
The whole's bearing is the final sum, including every repeated occurrence.
Exact rational turns are authoritative; Cartesian coordinates are floating-point
evaluations of those turns. This is not an exact algebraic trigonometry engine.

Every local frame's structural SPACE is its origin `(0,0,0)`. The carrier's
U+0020 scalar bearing at `(0,1,0)` is retained separately. Structural entry and
the textual SPACE occurrence have different geometric roles; neither is dropped.

Each local participant owns a unit circle centered on the same parent SPACE.
Its depth counts later attachments in that frame. The emitter counts backwards
once, while the checker independently halves earlier radii on every append.
A retained U+0020 shares the following entry and contributes no extra halving.
For explicit parts `["a"," ","word"]`, the two words have radii ½ and 1.
The space and `word` enter at the exit bearing of `a`. Repeated spaces retain
distinct occurrences. A trailing SPACE stays at full radius.

Child-local interiors are translated to their child SPACE, rotated by the
preceding cumulative bearing, and scaled by the recorded local dyadic depth.
This construction is applied recursively. `occurrences()` composes those actual
transforms and gives every reuse a distinct root-to-occurrence path. Every scale
can be inspected in its own unit frame, without losing the parent attachment.

The cylinder separates unit circles axially by occurrence index for viewing.
Its spacing does not create an additional native geometric coordinate.

## Identity and edits

Canonical compact records, exact Unicode scalars, side fields and interiors are
retained. A partial source span creates a **view of that source**, rather than
renaming the source or inventing a new root. The full original remains in the
same file, including removed letters. A view recomputes its local depths and
bearing from retained occurrences. In `making`, the last retained letter `k`
reaches radius 1 within `mak`. The source `make` still ends in `e` at radius 1.
Inserted glyphs retain their own canonical identities.

| Output | Explicit demonstrated spelling construction |
| --- | --- |
| running | run + inserted n + -ing |
| happiness | happy[0:4] + inserted i + -ness |
| reductionism | reduction + -ism |
| unendurability | unendurable[0:9] + inserted i + inserted l + -ity |
| making | make[0:3] + -ing |
| co-operate | co- + inserted literal hyphen + operate |
| dying | die[0:1] + inserted y + -ing |

These are witnessed constructions, not etymologies. `reduction` and
`unendurable` retain their existing canonical interiors; no unrequested semantic
decomposition into additional morphemes is asserted.

## Definitions

The definition input contains exact text and explicit parts that concatenate to
that text. Words, punctuation and literal spaces retain distinct occurrences.
The emitter constructs each part, then the definition, then its participation
in the term's definition circle. No tokenizer or parser supplies the claimed
geometry. The fixture splits `well-being` into `well`, `-`, `being` explicitly,
and retains all source spaces as scalar occurrences. Its source does not end
with a period, so none is added.

The definition CLI also accepts an array of 1–255 distinct definition inputs for
one exact term. It emits every definition and one ordered definition circle;
shared canonical interiors remain shared while occurrence attachments stay
distinct. Conflicting source identities and duplicate definition IDs fail.

The real fixture is Open English WordNet `07541996-n`, for **happiness**:
“emotions experienced when in a state of well-being”. The exact source repository,
commit, blob, field and license are in `inputs/definition.json`.

## Binary profile

`hc.spatial/2` and the unchanged compact `hc.gnl/1` share the envelope

`left4 | payload8n | radius8 | right4`

The payload starts `FE 48 43 53 32` (`FE HCS2`), followed by canonical
UTF-8 JSON containing the source closure, construction, selected alternative,
retained alternatives and actual local geometric rays. There is one terminal
radius byte in the outer gonol; recursively retained source gonols retain their
own original radius fields. For emitted words and definitions the byte counts
attachments. For example, `running` retains byte 3 while its child depths are
2, 1 and 0. No new side-operation code is assigned.

The CLI `inspect` command and offline viewer can read historical `hc.spatial/1`
files as labeled originals. The default decoder rejects HCS1. To inspect
historical geometry explicitly use `S.decode(bytes,bearings,{allowLegacy:true})`.
Only HCS2 is emitted. Rebuild from the source patch or supplied definition to
change geometry. Relabeling a packet cannot migrate its rays.

The spatial reader checks retained native sources, reconstructs every local
frame and ray, and rejects mismatched geometry or envelope fields. It does not
authenticate an untrusted file's claimed external provenance. The self-contained
profile prioritizes inspectability over compression.

The complete original bitstream is pageable and downloadable in the inspector.
GIFs show the actual source envelopes while constructing a part and explicitly
labeled beginning/end excerpts of larger emitted files. They do **not** claim
to show tens of thousands of bits simultaneously. Every bit is supplied in
`*.gnl.bits.txt` when GIFs are rendered.

## Bearing choices and exact alignments

| Existing surface | Placement |
| --- | --- |
| Legacy HC letters | SPACE + a–z, 27 alphabetic positions |
| Legacy HC marks | 10 digits + 23 ASCII punctuation marks, 33 positions |
| Legacy HC symbols | 9 ASCII symbols |
| UCHC / new HC default | Pinned 235-character probability-balanced placement |
| UCHC / new HC widdershins | Same 235, descending frequency counterclockwise |
| UCHC / new HC clockwise | Same 235, descending frequency clockwise |
| UCNS / new HC Unicode | SPACE-relative scalar grid, modulus 0x110000; surrogate holes preserved |

The three primary views are always shown **widdershins left, balanced center,
clockwise right**. The new emitter defaults to the balanced 235 placement.
The 27-bearing alphabetic baseline remains an API choice. The inspector reveals
advanced display selection after three character/interior inspections; this is
a revisable interface default, not a claim about a universal learning threshold.

No two distinct characters share a bearing within any one 235 profile. No
punctuation and letter coincide on the full scalar grid either. In the **separate
legacy** 27/33 circles, `i` and double quote share direction 1/3 turn, and `r`
and slash share 2/3 turn. These are equal angular directions, not necessarily
coincident world points. The two coprime 235 and 0x110000 grids intersect only
at turn zero, used by SPACE.

## hmmm: not invented

- Full-Unicode **probability balance** is not established by an English sample
  containing 235 observed characters. The implemented full-scalar fallback
  preserves identity but supplies no frequency estimate. Completing a globally
  balanced profile requires a corpus/language weighting and an unseen-character
  policy; those choices can change every bearing.
- An orthogonal category circle needs a declared category membership/order and
  projection convention. Case, script and symbol function overlap: a lowercase
  Cyrillic letter is both lowercase and Cyrillic. Unicode General_Category,
  Script/Script_Extensions and binary properties supply distinct facts, not one
  exclusive list. “Logic symbol” also needs its admitted inventory/context.
- A circle wholly orthogonal to both x and y occupies an additional two-axis
  plane, such as z–w in 4D. Its coding shape is `(0,0,cos φ,sin φ)` beside the
  primary `(sin θ,cos θ,0,0)`. A 3D x–z or y–z circle is a different display
  option, sharing an axis. No category angle or category precedence is invented.
- The retained compact filename/reference profile excludes NUL and sequences
  above 255 participants. The bearing API covers all valid Unicode scalars,
  including NUL; that fact does not silently expand the file profile.
- The fourteen unassigned side operations, semantic sense selection, punctuation
  structural operators and grammatical rules remain outside this construction.

## Preservation, validation and review

The spatial repair leaves the standalone spelling package at its merged PR #5
state. Spatial code, definition prose, rendering tools and assets live outside
that package. The original five-circle application is unchanged.

`node tools/spatial-check.js` independently checks scalar sums, all emitted local
rays and global child distances, source bytes/interiors, partial spans, order,
repeated n occurrences, all spelling alternatives, binary corruption refusal,
and every valid Unicode scalar. `docs/hc_msdmd.*` remains the historical PR #4
metadata snapshot; this new module's live declarations are in `manifest.json`
and its source contracts, not a falsely refreshed snapshot.

The generated HTML and GIFs are development outputs and can be rebuilt.
