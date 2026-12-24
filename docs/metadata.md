# Source metadata

The generated TypeScript collection and Mermaid graph use the official
The-Interdependency/skill-lib MSDMD collector at
`e0dc990b641ede37c4028a01be601b9b35705705`, with the generator identity recorded
in `generator-identity.json`. These are development records; the application
never loads them and requires no metadata tooling to run.

Generation calls `msdmd.collect.collect` with the repository root,
`repo='The-Interdependency/hyperspace-construct'`, `snapshot_identity=True`,
`required_sources=['src/model.js', 'web/app.js', 'src/gnl-bits.js']`, and
`generated_outputs=['docs/hc_msdmd.ts', 'docs/hc_msdmd.mmd']`.
The generated outputs are excluded from their own source snapshot to avoid a
circular identity. `render_typescript` uses import path `./msdmd-collection`;
`msdmd.visualize.render_mermaid` creates the companion graph. Generation rejects
error diagnostics and verifies helper compatibility. A second collection and
render must match both files byte for byte.

The pinned TypeScript reader marks `src/gnl.js` and `tools/gnl.js` as partial
because it treats their literal CommonJS `require()` calls as dynamic module
loading. Their native declarations and these warnings remain in the collection.
Generation additionally checks that each file has at least one native
`symbol-declaration` fact in the `typescript.source-metadata` namespace; this
checks discovery without claiming complete extraction. Neither file is admitted
as a fully supported required source or fact. Direct runtime checks are recorded
in `gnl-validation.md`.

Native metadata records declarations and coverage. It does not prove runtime
behavior. The separate validation record describes the exercised behavior.
