# Hyperspace Construct

A dependency-free, five-circle interface for Hyperspace Construction (HC).

The [current construction specification](docs/construction-spec.md) records the
owner's corrected rule: each affixiation adds a circle at radius 1 and halves
every earlier circle. Affixiates apply that rule internally and participate as
atomic wholes. It also defines the English master lists and recursive stack
hierarchy. In the spatial emitter, both `run | n | -ing` and the three letters
inside `-ing` now occupy ¼, ½ and 1 of their own local radius.

Spatial word and definition construction uses the dependency-free HCS2 profile.
Run `node tools/spatial.js build-examples`, `node tools/spatial-check.js` and
`node tools/spatial-view.js`, then open
`spatial/generated/Spatial-Construction.html`. It emits all seven demonstration
words as binary `.gnl` files, retains their recursive interiors, and uses additive
235-character bearings with SPACE-to-SPACE entry rays. See
[the spatial construction contract](spatial/README.md). The spelling package
and the original five-circle workspace below retain their independent formats.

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

**hmmm:** This emitter requires witnessed spelling patches or explicit definition
parts. The reserved punctuation and sentence operators remain separate work.

HC code is MIT licensed; see `LICENSE`. The spelling inventories retain their
source licenses and attribution in [English/source/](English/source/README.md).
