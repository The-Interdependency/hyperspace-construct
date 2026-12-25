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

The chart is explicitly named `hc.central-27/1` here. Its zero is SPACE. The HC interface's clockwise SPACE, a–z ordering supplies the local coordinate convention. Changing the carrier changes the construction version. A literal SPACE is a zero-turn occurrence with a radius. A local frame's SPACE datum consumes no text. Other glyphs retain their identity with an open turn. In particular, the punctuation circle supplies no selected transport into the letter chart.

For sequence edge i starting at 1, child frame radius is parent radius times 2^-i, following the newer HC catalog. For star edges the exponent is zero. Along a path, exponents add. This preserves PR #4's increasing depth order, which differs from UCNS's historical append-and-rescale order. A ray's origin is the preceding tip and its zero direction is the inherited heading. In the displayed planar coordinates, measured clockwise from up,

```
heading = (incoming heading + local turn) mod 1
tip = origin + 2^(-path depth) * (sin(2π heading), -cos(2π heading))
```

A sequence child opens at its attachment and evaluates its own rays at the composed scale. Its last retained tip and direction feed the following occurrence. Its frame radius and its origin-to-tip displacement are different quantities. An edit is a window into the canonical source tree. Its retained edges keep their original ordinals, omitted edges consume no path step, and every original byte remains recoverable. This file profile represents clipping explicitly. It makes no claim that the old spelling bytes alone select a spatial reconstruction.

A star opens its own chart. Its children start from one SPACE and have equal local radii. The star opcode distinguishes the host on the left from the host on the right. A join binds the appropriate host frame. Its rigid transform into the star frame stays open until the marked site's coordinates and oriented SPACE are specified. Local chart coordinates remain available on both sides. Coordinates with different chart IDs cannot be subtracted. A cropped-away affix still has its complete source and host side in the edit record. The compiler claims no linguistic ranking, inferred meaning, physical z-axis or universal carrier.

## Bitstream

`hc.spatial-word/1` is a new payload in the original MSB-first four-field envelope. Its version tag begins with FE, impossible in valid UTF-8 and distinct from the FF reference tag. The original decoder continues to reject the new payload. The spatial reader consumes the new payload and uses the original resolver for all embedded native operands. Legacy catalog records, including the 26-byte seed for running, retain their identities.

| Field in logical order | Encoding |
|---|---|
| Left side | Four zero bits |
| Format and spelling mode | FE 01 followed by 00 for local or 01 for wide |
| Source bank | Big-endian u16 count. For each entry, NUL-terminated UTF-8 physical filename, big-endian u16 byte count, exact native GNL bytes. Zero-based bank order follows the writer's sorted physical names. |
| Edits | Base then affix. Each stores u16 source index, u8 scalar start, u8 exclusive end, u8 insertion count, one u16 glyph index per insertion. |
| Active parts | u8 count. Each stores u8 owner (0 base, 1 affix), u16 source index and u8 start/end of the retained window. Inserted glyphs use [0,1). |
| Spatial program | One instruction tree per active part. 00 is a gap at an original source ordinal. 01 is a ray with u16 source index and u8 turn index (FF means unresolved). 02 is a sequence. 03 and 04 are stars with host left and right. Containers store u16 source index, u8 arity and child instructions in original order. All central turns use denominator 27. |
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
