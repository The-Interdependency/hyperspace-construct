# Source metadata

The generated TypeScript collection and Mermaid graph use the official
The-Interdependency/skill-lib MSDMD collector at
`e0dc990b641ede37c4028a01be601b9b35705705`, with the generator identity recorded
in `generator-identity.json`. These are development records; the application
never loads them and requires no metadata tooling to run.

Generation uses Python 3.12, the toolkit's pinned `docstring-parser==0.18.0`
for native Python docstrings, and the recorded TypeScript reader. The parser is
installed only in the external development tooling environment; it is not an
HC dependency or needed for corpus build, check, extraction or native replay.

Generation calls `msdmd.collect.collect` with the repository root,
`repo='The-Interdependency/hyperspace-construct'`, `snapshot_identity=True`,
`required_sources=['src/model.js', 'web/app.js', 'src/gnl-bits.js', 'tools/corpus.py', 'tools/glyphs.py', 'tools/morphology.py', 'tools/package.py']`,
and `max_file_bytes=16777216`. The `generated_outputs` exclusions are:

```python
[
    'docs/hc_msdmd.ts', 'docs/hc_msdmd.mmd',
    'English/inventories/words.txt', 'English/inventories/roots.txt', 'English/inventories/prefix.txt', 'English/inventories/suffix.txt',
    'English/inventories/glyphs-ascii-safe.txt', 'English/inventories/glyphs-ascii.jsonl',
    'English/inventories/glyphs-utf8.jsonl',
    'English/gonols/bundle/corpus-index.jsonl.gz',
    *['English/gonols/bundle/' + part['file'] for part in corpus_manifest['archive']['parts']],
]
```

`corpus_manifest` is the parsed `English/gonols/bundle/corpus-manifest.json`.
The corpus and character-inventory manifests remain included and bind these
derived artifacts to their source identities or ranges, exact counts and checksums.
`English/operators/word.opr` remains included as an artifact identity; the native Python
reader extracts its generator and checker from `tools/morphology.py`.
The ignored additional `English/gonols/catalog/` records and
`English/gonols/bundle/cache/` files stay outside the repository snapshot. The
original 36 catalog records remain tracked.
The generated outputs are excluded from their own source snapshot to avoid a
circular identity. `render_typescript` uses import path `./msdmd-collection`;
`msdmd.visualize.render_mermaid` creates the companion graph. Generation rejects
error diagnostics and verifies helper compatibility. A second collection and
render must match both files byte for byte.

The pinned TypeScript reader marks `src/gnl.js`, `src/gnl-storage.js`,
`tools/gnl.js` and `tools/corpus-inspect.js` as partial
because it treats their literal CommonJS `require()` calls as dynamic module
loading. Their native declarations and these warnings remain in the collection.
Generation additionally checks that each file has at least one native
`symbol-declaration` fact in the `typescript.source-metadata` namespace; this
checks discovery without claiming complete extraction. These files are not admitted
as a fully supported required source or fact. Direct runtime checks are recorded
in `gnl-validation.md` and `corpus-validation.md`.

Native metadata records declarations and coverage. It does not prove runtime
behavior. The separate validation record describes the exercised behavior.
