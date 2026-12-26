# Spatial word gonols

From the checkout, the following command reads the merged English package, executes the spelling call and emits the native spatial word. The output directory holds one subdirectory per witnessed construction. Each file has the exact word as its logical name and uses the existing reversible filename escaping. No extraction or installation is required.

```sh
python3 tools/spatial-word.py --root=run --affix=-ing --target=running --output words
node spatial/word.js inspect words/construction-01/running.gnl
python3 tools/spatial-word.py --demo --output words
node spatial/check.js words
```

`--wide` enables the existing wide boundary rule for calls such as `die + -ing`. The seven example calls are in `DEMOS`. The run writes all compatible patches for each call. Ordinal directory names are the existing operator's iteration order. Different calls with the same target can use different output directories. Publication is idempotent for identical bytes and refuses a conflicting file. Completed files survive interruption. An absent witness or unresolved catalog reference stops the build. The operator and its packaged distribution are independent of this tool.

## Spatial operations

An emitted word contains its own exact source definitions and an executable polar frame. The reader walks the frame to recover its spelling, then verifies all rays, source windows and joins against the embedded definitions. It uses no corpus or external sidecar. This verifies internal consistency. The emitter reads the actual checksum-verified bundle and uses the pinned spelling operator for corpus provenance.

The emitted baseline is the 235-position [UCHC frequency-even carrier](https://github.com/The-Interdependency/uchc/blob/ab5604d8a89ebf3e4d69df476a309a177a6425ad/human/english/docs/halving.md), profile `english.frequency-even.ewt-gum-written-235/1`. Its pinned table is in `src/data/frequency_even_235.json`. Use its clockwise index directly; SPACE is at position zero. Each observed scalar, including literal punctuation, occupies its specified slot. Other Unicode scalars keep the exact UCNS SPACE-relative scalar bearing `((codepoint - 32) mod 0x110000) / 0x110000`. Encoding preserves that grid denominator even when the fraction could be reduced.

Affixiation stacks local unit circles on a shared axis. The inspector exposes this as `stack`, with one unit carrier per active scalar and one marked bearing per circle. Looking along the axis aligns their centers. The historical `circles` output shows the radial sequence at the dyadic scales below. Its path through the retained construction identifies its circle even when the same glyph, radius and point occur twice. All bearings use the baseline’s zero. The exact geometry is given by the carrier index, the native denominator and the integer depth.

```
r = 2^(-path depth)
turn = stored index / carrier denominator
point = center + r * (sin(2π turn), -cos(2π turn))
```

The existing HC radius rule sets the local depth of the ith sequence child to i (starting at 1), and each affix-star child to zero. Depths add along a path. Equal-radius occurrence circles can coincide. For running, the n inside run occupies radius 1/16, the inserted n occupies 1/4, and the n inside -ing occupies 1/8. All three select 166/235 turn. The i, n and g inside -ing each retain their own full-radius local circle and their original occurrence order.

Each source window retains its original ordinals, clipped positions and native bytes. Prefix and suffix nodes retain the marked host side. No additional perimeter bearing for a host marker is assigned. The literal hyphen in co-operate occupies 78/235 in the word. The independent marks display can still draw it at 20/33.

## Bitstream

`hc.spatial-word/3` is a new payload in the original MSB-first four-field envelope. Its version tag begins with FE, impossible in valid UTF-8 and distinct from the FF reference tag. The spatial reader dispatches FE 01 records to their historical tip-to-tip placement. FE 02 retains concentric alphabetical bearings. Newly compiled records use FE 03 for concentric frequency-even bearings. A prior base supplied explicitly to a new construction retains its exact input bytes while the outer profile applies its own placement to the embedded occurrence tree. The original decoder continues to reject the new payload. The spatial reader consumes the new payload and uses the original resolver for all embedded native operands. Legacy catalog records, including the 26-byte seed for running, retain their identities.

| Field in logical order | Encoding |
|---|---|
| Left side | Four zero bits |
| Format and spelling mode | FE 03 followed by 00 for local or 01 for wide |
| Source bank | Big-endian u16 count. For each entry, NUL-terminated UTF-8 physical filename, big-endian u16 byte count, exact native GNL bytes. Zero-based bank order follows the writer's sorted physical names. |
| Edits | Base then affix. Each stores u16 source index, u8 scalar start, u8 exclusive end, u8 insertion count, one u16 glyph index per insertion. |
| Active parts | u8 count. Each stores u8 owner (0 base, 1 affix), u16 source index and u8 start/end of the retained window. Inserted glyphs use [0,1). |
| Spatial program | One instruction tree per active part. 00 is a gap at an original source ordinal. 01 is a ray with u16 source index and u8 turn index 0–234; FF introduces a big-endian u24 SPACE-relative fallback index. 02 is a sequence. 03 and 04 are stars with host left and right. Containers store u16 source index, u8 arity and child instructions in original order. Frequency slots use denominator 235. Reserved bytes EB–FE, surrogate holes and fallback encodings of observed characters are rejected. |
| Whole radius | One u8 equal to the active-part count |
| Right side | Four zero bits |

The high nibble of each logical payload byte shares a physical byte with the preceding field. EOF locates the radius byte and final side nibble. No geometric operation codes are assigned to the fourteen reserved side values. Exact turn numerators, topology and depth rules determine local translations independent of floating-point rendering.

Sources for the decisions include [HC PR #4](https://github.com/The-Interdependency/hyperspace-construct/pull/4), [UCHC's ratified SPACE direction and origin at attachment](https://github.com/The-Interdependency/uchc/blob/ab5604d8a89ebf3e4d69df476a309a177a6425ad/human/english/docs/ordinal-decisions-2026-10-27.md) and the [UCNS native star and sequence boundary](https://github.com/The-Interdependency/ucns/blob/39b950cc0257184225156ecb354918c15827cfcf/src/ucns/normal_grid.py). The December 22 reference contract distinguishes the marked affix host site from an unmarked star exit.

## Reuse an emitted word

Pass a previously emitted file with `--base-gnl` to retain its complete spatial interior when applying another affix. The exact bytes of the previous construction travel inside the new one. Its recovered spelling and native identities must agree with the selected base. For example:

```sh
python3 tools/spatial-word.py --root=reduce --affix=-tion --target=reduction --output first
python3 tools/spatial-word.py --root=reduction --affix=-ism --target=reductionism --base-gnl=first/construction-01/reduction.gnl --output second
python3 tools/spatial-word.py --root=endure --affix=-ability --target=endurability --output first
python3 tools/spatial-word.py --root=endurability --affix=un- --target=unendurability --base-gnl=first/construction-01/endurability.gnl --output second
```

When the mode byte's high bit is set, a big-endian u32 length and that many bytes of the nested spatial base follow the mode byte. The outer source bank includes the participating native definitions. The reader reopens and verifies the inner record at each level. Choosing construction 01 in these examples is explicit. Each different choice can be carried as a separate construction. To regenerate the film from the seven direct calls, run `python3 spatial/film.py words Spatial-Word-Construction.gif` with Pillow and DejaVu fonts installed. The emitter and reader use only standard libraries.

## Emit a definition

Run the following from the checkout. The example builds the English noun sense of *prerun*, then enters that definition from a containing circle. Each file can reopen offline.

```sh
cd spatial/examples/definitions
node ../../definition.js build prerun.json prerun.gnl
node ../../definition.js build definitions.json definitions.gnl
node ../../definition.js inspect definitions.gnl
node ../../check-definition.js
python3 ../../definition-film.py prerun.gnl Prerun-Definition.gif
```

The input supplies `name`, exact `text`, optional source attribution and optional `words` mapping spellings to existing version-3 spatial word files. All relative file paths start at the recipe. The writer embeds and validates each selected word file byte for byte. An unmapped word has a spelling-only interior, represented by the ordered 235-carrier scalar rays with the native Unicode fallback. No morphology is inferred. By default contiguous Unicode letters, marks and numbers form a word. Every other scalar is one occurrence, including literal whitespace. For a source with other word boundaries use `tokens`, e.g. `[{"text":"co-operate","kind":"word","file":"co-operate.gnl"},"."]`. Concatenation must exactly reproduce the input, including case and whitespace.

Affixiation stacks one local unit circle per occurrence. The definition and each closed word have a SPACE origin at the center of their frame. Mounting the existing child frame on its layer transports that origin. The entry ray is the displacement from the parent SPACE to the mounted child SPACE. Each stack has its own coordinate chart, identified by its parent path. Within these coaxial stacks the two SPACE origins align in x and y, giving an axial ray with undefined planar azimuth. A glyph or punctuation mark retains its own 235-carrier bearing on the circumference. Geometric SPACE and literal U+0020 are independently recoverable. Integer layer ordinals express axial order; the film uses even spacing as a display choice. Physical axial pitch is unspecified.

The radial sequence still has its exact local depth at each occurrence. In an embedded word the original sequence and star depths, host sites, clipped positions and source bytes reopen unchanged. The word reader also exposes the unit-circle stack. Looking into a nested cylinder uses its own unit frame. Definition recipes require no attachment indices. A collection recipe supplies an ordered `definitions` list and a name.

The four-field envelope retains zero left and right side nibbles and zero whole depth. The logical payload starts FD 02, kind (00 definition or 01 collection), length-prefixed UTF-8 name and attribution, then child count. Each occurrence stores a tag and length-prefixed body. Counts and lengths are big-endian u32. Tags 00/01 carry one or many scalar slots (bytes 00–EA or FF followed by the u24 fallback). Tag 02 embeds a spatial word and 03 embeds a definition. SPACE is slot 00. Tag and span establish order, bodies reopen child frames, and the profile supplies unit circles and the frame origin. The reader retains historical FD 01 selector semantics when decoding old files. The inspector reports physical bit ranges with exclusive ends.

Example text from [English Wiktionary contributors, “prerun”, revision 87423417](https://en.wiktionary.org/w/index.php?title=prerun&oldid=87423417), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The definition text is reproduced verbatim. The cylinder drawing is generated from the emitted example.
