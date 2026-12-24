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

Use the text field to change the current frame. Select a circle to close, reopen, inspect, or nest within it. Context controls narrow and move the visible window while retaining the full source. Add definitions explicitly; none are supplied by a remote dictionary. Export the workspace as JSON to keep a transferable copy, and import that file to reopen it. Browser-local storage is convenient working state, not a cloud backup.

The alphabet order, circle layout, ASCII secondary inventories, and fold scale are display choices recorded in `construction.json`. Unsupported characters remain present and are identified as unplaced; uppercase identity is retained. Punctuation can still be an operator in function while occupying its own circle.

The source model is in `src/model.js`; `web/app.js` binds its operations to the SVG display. Closing applies the model's geometric scale to its retained contents. The display does not claim to infer meaning, implement a complete English corpus, or recover semantics through a finished HC engine.

The complete pinned-source English inventory lives in [English/](English/README.md), including the full OEWN 2025 dictionary and both complete MorphyNet English v1 files. The corpus archive contains actual `<glyphs>.gnl` records, not a sampled seed list. Each record has one radius byte and retains its referenced interiors. [Coverage](English/corpus-coverage.json) distinguishes stored spellings from independently supplied glossary definitions; source morphology is not promoted into HC geometry. See [the format](docs/gnl-format.md) for exact bytes and naming. The existing five-circle workspace JSON remains a separate interface format.

Audio and video remain the sixth and seventh circles for later work.

**hmmm:** Complete glossary closure, grammar, and geometric meaning recovery remain construction work. This first interface keeps those places available without inventing their results.

HC code is MIT licensed; see `LICENSE`. Included dictionary and morphology data
retain their own licenses and attribution in [English/source/](English/source/README.md).
