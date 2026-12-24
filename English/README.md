# Initial English gonols

Each binary file is named `<glyphs>.gnl`. This initial set contains 36 files:

- SPACE and the 26 lowercase letters. SPACE's filename is literally ` .gnl`.
- `re-.gnl`, `de-.gnl`, `-s.gnl`, `-es.gnl`, `-ing.gnl`, and `-er.gnl`.
- `run.gnl`, `running.gnl`, and `runner.gnl`.

`running.gnl` references `run.gnl`, `n.gnl`, and `-ing.gnl`, in that order. Its one radius byte is **3** (`00000011`), representing three halvings. The referenced records retain their interiors. The three occurrences of `n`—inside `run`, inserted between the stem and suffix, and inside `-ing`—share a definition while keeping distinct positions.

`runner.gnl` retains the discussed `-er` alternative. These explicit construction examples do not yet implement an operator that derives consonant insertion or ranks completions.

The original `-ing` layout remains six bytes. A compound uses a tagged payload of UTF-8 filename references. See [the binary format](../docs/gnl-format.md) and the local [profile](gnl-profile.json). A letter such as `s.gnl` remains distinct from its affixiate `-s.gnl`.

From the repository root, using Node's built-in modules only:

```sh
node tools/gnl.js check
node tools/gnl.js inspect English/running.gnl
node tools/gnl.js build
```

`build` reads the explicit [seed inputs](seed.json), validates their reference closure, and creates missing files. It accepts byte-identical existing files and refuses to overwrite a different gonol. `check` reads the actual binary files and rejects broken references or cycles.

The filesystem CLI requires Node/platform support for `O_NOFOLLOW` and
`O_NONBLOCK` (verified on Linux). It opens each gonol once, validates and reads
the same descriptor, and rejects symlinks and nonregular files. The in-memory
browser/CommonJS codecs do not require these filesystem flags.

**hmmm:** This is an initial English set, not the complete corpus. General affixiation geometry, completion ranking, additional side operations, and multiple constructions sharing one spelling remain open.
