# Hyperspace Construct

A dependency-free, five-circle interface for Hyperspace Construction (HC).

Open `index.html` in a browser. No package installation, build step, server, remote model, or account is required. All executable code and display inventories live here.

The current construction has five active circles:

| Circle | Contents |
| --- | --- |
| Central, 27 positions | SPACE and 26 lowercase letters |
| Intersecting | Punctuation and digits |
| Third | Operator symbols |
| Fourth | A context window with variable scale |
| Fifth | Definitions |

Each circle folds into a retained geometric whole and can reopen. Each can hold a nested five-circle frame. Nesting preserves the containing circle and parent attachment; a nested frame has its own text, definitions, context window, and closure state.

Use the text field to change the current frame. Select a circle to close, reopen, inspect, or nest within it. Context controls narrow and move the visible window while retaining the full source. The requested fifth circle starts empty and retains definitions only if you enter them. No glossary is supplied. Export the workspace as JSON to keep a transferable copy, and import that file to reopen it. Browser-local storage is convenient working state, not a cloud backup.

The alphabet order, circle layout, ASCII secondary inventories, and fold scale are display choices recorded in `construction.json`. Unsupported characters remain present and are identified as unplaced; uppercase identity is retained. Punctuation can still be an operator in function while occupying its own circle.

The source model is in `src/model.js`; `web/app.js` binds its operations to the SVG display. Closing applies the model's geometric scale to its retained contents. The display does not claim to infer meaning, implement a complete English corpus, or recover semantics through a finished HC engine.

The separately packageable spelling layer lives in [English/](English/README.md): 715,652 word spellings, 471,714 construction bases in `roots.txt`, and 2,304 affixiates. The bases retain the source headword/lemma spellings; the name does not assert etymological irreducibility. The archive contains the base and affixiate gonols and their required glyphs, totaling 474,102 records. Each record has one radius byte and retains its referenced interiors. Complete ASCII and UTF-8 scalar inventories are included separately. Source pins, projection provenance, and licenses accompany the spelling lists; dictionary definitions and full semantic snapshots are excluded. See [the format](docs/gnl-format.md) for exact bytes and naming. The existing five-circle workspace JSON remains a separate interface format.

Affix-call spelling transformations live in `English/operators/word.opr`, separate from `.gnl` construction data. [Spelling operators](docs/spelling-operators.md) describes the complete scan, exact glyph changes, and replay commands. `English/operators/punctuation.opr` and `English/operators/sentence.opr` are reserved for later structural work.

Build its standalone distribution with `python3 tools/package.py build --output /tmp/hc-english.tar.gz`. See [packaging](docs/packaging.md) for isolated use and verification. Inventories, operators, and the shared gonol catalog have separate directories; packaging does not include the five-circle interface.

Audio and video remain the sixth and seventh circles for later work.

**hmmm:** The specified side fields and radial depths retain the construction. Full spatial exit placement and the reserved structural operators remain separate work.

HC code is MIT licensed; see `LICENSE`. The spelling inventories retain their
source licenses and attribution in [English/source/](English/source/README.md).

## Emit a spatial word

Run `python3 tools/spatial-word.py --root=run --affix=-ing --target=running --output words`. Each witnessed construction emits its own `running.gnl` with the 235-position combined EWT/written-GUM frequency-even carrier. The native file stores these bearings before any display selection. The [spatial word profile](spatial/README.md) describes readback, the bitstream, all seven examples and the remaining host-site pose.

### Unicode bearing display

On first use the frame opens in the combined EWT and written GUM frequency-even view. Inspecting two different glyphs in the same applied text reveals **Compare displays**. A duplicate click, a reload, or time spent on the page does not earn disclosure. Returning users keep their settings on the device. Restore default view resets the display while keeping the controls available. Export JSON includes a versioned display recipe after disclosure; Open JSON also accepts the original workspace format.

The choice registry in `src/display.js` covers bearing order, corpus, property, camera and one- or three-panel layout. Comparison reads left to right as widdershins, frequency-even and clockwise. The same occurrence is selected in all three panels. The alphabetical and scalar views remain available. The optional orthogonal UV circle carries category, case, primary Script, Ideographic or the small declared logic-symbol inventory. The mixed camera projects XY and UV with equal contributions. Letter-case folding and text normalization are never applied to these bearings.

The seven published example spellings use occurrence paths and radii read from their direct construction 01 files. The displayed outer radius identifies the zoom. Other text is inspected as a sequence of exact unit-radius scalar bearings. The drawing joins successive points to show reading order. Changing display settings leaves the five-circle model and binary word construction untouched.

The combined frequency table is the published [235-position UCHC profile](https://github.com/The-Interdependency/uchc/blob/ab5604d8a89ebf3e4d69df476a309a177a6425ad/human/english/docs/halving.md). EWT-only and GUM-only are additional display selections: they rerank their observed non-SPACE scalars on the same 235-slot layout. Unobserved scalars retain the SPACE-relative Unicode grid, including unassigned and invisible scalars. Their frequency is unknown outside the sample. The display's Unicode properties are pinned to UCD 15.1.0. Script means the primary Script property. The logic inventory maps ¬ ∧ ∨ ⇒ ⇔ ∀ ∃; everything else is Other under that inventory.

`tools/display-data.py UCD_DIRECTORY frequency_even_235.json` regenerates the offline browser table from Unicode data, pinned corpus counts and verified word files. The source Unicode data were condensed into range indexes; see [Unicode data terms](web/data/Unicode-NOTICE.txt). The source spelling distribution has no dependency on these UI files.

The [definition emitter](spatial/README.md#emit-a-definition) builds self-contained definition gonols from ordered words, punctuation and literal spaces. It can reopen a whole definition from a containing circle.
