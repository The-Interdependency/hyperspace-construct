# Initial GNL validation

Reviewed on 2026-12-23. The scope is binary records, exact filename references,
and the specified radial-depth relations. It is not a claim of full spatial
construction or linguistic inference.

## Independent checks

- A Python bit-string decoder, independent of the JavaScript codecs, read all
  **36 actual `.gnl` files (183 bytes total)**. Both side nibbles, every payload,
  and the single radius byte matched the explicit seed inputs.
- `-ing.gnl` is six bytes: `02 D6 96 E6 70 0F`. `running.gnl` is 26 bytes and
  stores radius depth 3 with ordered references `run.gnl`, `n.gnl`, `-ing.gnl`.
- All 36 files resolve. The `running` graph assigns its three constituent edges
  depths 1, 2, and 3. The `-ing` interior edges all have local depth zero.
- Shared definitions load once. Three distinct edges to `n.gnl` remain present
  across the `run`, inserted-`n`, and `-ing` occurrence paths.
- UTF-8 payload round trips preserve SPACE, BOM, composed and combining Unicode,
  and an astral character. Lone UTF-16 surrogates are rejected instead of being
  silently replaced.
- Missing files, cycles, wrong terminal radius, malformed UTF-8, unterminated
  references, and path-escaping reference names were rejected.
- A differing existing file caused `build` to fail before creating other missing
  seed files. The existing bytes remained unchanged.
- Filesystem operations reject a missing or unsupported directory profile.

## Findings repaired and rechecked

- A reference record named `running.gnl` could previously contain only the
  constituents of `run`. Post-order filename consistency now rejects it.
- Ordinary atoms and word sequences could previously resolve with non-affixable
  sides. Construction admission now enforces their specified `0000`/`0000`
  sides; the lower-level binary codec still preserves every four-bit value.
- Directory-profile validation now applies to `build`, `check`, and `inspect`.
- GitHub CodeQL identified a path-check/read race in the filesystem loader.
  The loader now opens once with `O_NOFOLLOW` and `O_NONBLOCK`, validates the
  open descriptor with `fstat`, reads that same descriptor, and closes it in
  `finally`. A path replacement after validation cannot redirect that read.
  Direct checks reject symbolic links, directories, and FIFOs; platforms lacking
  these flags fail explicitly. The core in-memory codecs are unaffected.

The focused rechecks passed, and no remaining source-review finding was found
within this scope. The checks used scratch harnesses and temporary catalogs;
no permanent test suite was added.

**hmmm:** These checks establish storage fidelity and the declared radial
relations. They do not establish automatic consonant insertion, completion
ranking, fully oriented affix exits, a complete English corpus, or preservation
of multiple alternative constructions under one filename.
