# Spelling operators

`English/operators/word.opr` is a deterministic gzip container holding a canonical JSON
spelling operator built from the complete
local `English/inventories/words.txt`, `roots.txt`, `prefix.txt`, and `suffix.txt` inventories. It records observed
construction alternatives. An observation establishes exact spelling compatibility;
it does not establish meaning, a grammatical role, or permission to produce an
unobserved word.

```sh
python3 tools/morphology.py build --progress
python3 tools/morphology.py check --progress
python3 tools/morphology.py apply --root=run --affix=-ing --target=running
python3 tools/morphology.py apply --root=happy --affix=-ness --target=happiness
python3 tools/morphology.py apply --root=make --affix=-ing --target=making
python3 tools/morphology.py apply --root=operate --affix=co- --target=co-operate
python3 tools/morphology.py apply --root=die --affix=-ing --target=dying --wide
```

The optional exact `--target` filter preserves every construction of that target.
Without it, `apply` streams every compatible target and construction. There is no
ranking or result-count cutoff. An absent root, affixiate, or explicitly selected
target is an error. A present target can still have zero compatible constructions.

## Complete local boundary pass

At every possible split of every corpus word, the builder independently matches
the base and the affixiate body against four boundary transformations:

| Operation | Source boundary | Observed boundary |
|---|---|---|
| Identity | unchanged | unchanged |
| Delete | one scalar | empty |
| Insert | empty | one scalar |
| Substitute | one scalar | a different scalar |

Both operands may change simultaneously. The affected boundary is the attachment
edge: the right edge of the base and left edge of a suffix, or the left edge of the
base and right edge of a prefix. Empty *observed* operands remain possible when a
one-scalar source is deleted. Source operands are nonempty.

Exact spellings and their one-scalar terminal branches provide indexed lookups.
The scan does not compare each word against every root. Every candidate is replayed
against the witnessed target, including candidates with punctuation, whitespace,
or non-ASCII scalars. Case and normalization remain unchanged. A bounded lookup
cache changes resource use only; cache eviction never discards candidates.

Root-list entries are stored construction bases, not claims of irreducibility.
If a base is also an affixiate, its canonical gonol contributes its body rather
than its host-slot marker, and its closed side remains closed. Prefix bases accept
attachment on the right; suffix bases accept attachment on the left. Different
identities with the same expanded body are preserved. The explicit `--` suffix
override comes from `source/source-manifest.json`.

## Stored observations

The schema is `hc.spelling-operators/1`. The three spelling files are pinned by
exact byte lengths and SHA-256. The canonical side-override value has its own hash.
Source-manifest prose and source dictionary relations are not operative inputs.
Input spellings require unique Unicode scalar order, LF framing, and a final LF;
the existing gonol reference profile excludes NUL and surrogate code points.

`groups` contains each observed affixiate and operand-operation combination, its
complete support count, its complete witness-stream SHA-256, and its first exact
witness. It compacts repeated tuples rather than storing millions of copies.
`root_changes` and `affix_changes` preserve every observed exact scalar replacement
and support count separately. These marginal histograms do not assert that any two
changes can be combined independently. A copy-edge count increases only when the
inserted scalar equals the adjacent retained scalar in that operand.

Scalar code `0` represents no scalar; every other code is the Unicode scalar value
plus one. IDs address the exact ordered inventories. Field names and stream order
are recorded in the operator file. Counts measure candidate constructions, not
distinct words. SHA-256 covers a deterministic stream of eight big-endian unsigned
32-bit integers per witness, including both operand edits and the witnessed split.

The gzip container has one member, zero timestamp, no filename, and level-nine
compression. The loader verifies its fixed header, complete stream, CRC/trailer,
and absence of trailing members or bytes. Its decompressed JSON is canonical.
Compressed bytes have a publication hash; regenerating with a different zlib
version need not reproduce those compressed bytes.

`check` repeats the complete indexed derivation and requires byte-identical
decompressed operator JSON, including all counts, histograms, first witnesses, and
digests. `apply` checks
the pinned inputs and file structure, executes only supported local operation
combinations, regenerates exact edits, and requires full-corpus word membership.
It validates stored first witnesses and replays the requested candidates; only
`check` rederives full completeness. Generalizing an observed edit to an unlisted
spelling is not implemented.

## Ordered construction patches

Each output line is one `hc.spelling-patch/1` JSON object. It retains the logical
base and affixiate `.gnl` identities, exact removed spans, inserted scalar `.gnl`
references, and the ordered retained/inserted segments that reconstruct the target.
Spans are half-open scalar indexes. Affixiate spans address the expanded body,
excluding its host-slot marker. Filesystem escaping is not part of logical identity.

For the insertion construction of `running`, the ordered segments refer to `run.gnl`,
`n.gnl`, and `-ing.gnl`. Other compatible constructions remain separate outputs.
Replay resolves these segments from the pinned spellings and canonical body rule;
the tool does not rewrite existing binary gonols or store a new derived-word gonol.
Inserted scalar references are logical identities; a corresponding native atom
file may not currently exist. This replay does not certify native reference closure.
This is an ordered-glyph geometric patch. It does not assert a completed spatial
exit placement or assign new radius bytes.

## Longer boundary replacements

`--wide` additionally searches longer base replacements with the affixiate body
unchanged. It factors the maximal unchanged prefix for suffix attachment, or maximal
unchanged suffix for prefix attachment. At least one scalar must remain. Thus
`die` can retain `d`, replace `ie` with `y`, and attach `-ing` when `dying` is present.

Sorted prefix intervals form a lazy trie-equivalent index. Longer replacements are
not constrained by an arbitrary width or result cap. Candidates already covered by
the local pass are not duplicated. These wider possibilities are generated on demand;
the operator does not claim that the full potentially quadratic pair set has been
materialized or linguistically validated. Replacing an entire base without any
retained anchor is excluded.

## Rebuilding and boundaries

The `--directory` argument names the English layer root; its `inventories/` and
`source/` supply inputs, and its `operators/word.opr` is the default output.
Logical inventory keys and operator bytes do not change when these files move.

The implementation uses Python's standard library, local files, and POSIX safe-file
operations. It performs no network access and loads no packages. `build` accepts an
identical existing output without changing it and refuses to replace a different
file. Use `--output /existing/staging-directory/word.opr` for a reviewable rebuild.
Publication is atomic for the one output file. Symlinks and nonregular output paths
are rejected.

**hmmm:** Spelling compatibility preserves options; it cannot establish which option
an author intended. Longer replacements and a full spatial construction remain
separate from the completely checked local boundary pass.
