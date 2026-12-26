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

Affixiation makes the occurrence circles concentric. Each active scalar selects exactly one baseline bearing on its own circle. Its path through the retained construction identifies its circle even when the same glyph, radius and point occur twice. All bearings use the baseline’s zero. The exact geometry is given by the carrier index, the native denominator and the integer depth.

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
