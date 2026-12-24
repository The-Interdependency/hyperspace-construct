# Pinned English sources

The corpus combines the complete Open English WordNet snapshot described below
with both complete [MorphyNet English v1 datasets](morphynet/NOTICE.md).
MorphyNet contributes 225,131 derivational rows and 649,593 inflectional rows,
including source/target spellings and the source's affix and segmentation fields.
Its stored inflectional gzip expands to the unchanged original TSV bytes.
The source revisions, licenses and transformations are recorded separately;
dictionary data and derived corpus inventories are not covered by HC's MIT code
license. No source's morphology is executed as an HC selection rule.

## Open English WordNet 2025 source snapshot

This directory vendors all **73 YAML source files** from
[Open English WordNet](https://github.com/globalwordnet/english-wordnet) at
commit `dc343f2683279ecbb13fab4e2fd778d7b162d287` as lossless structured JSON data.

`oewn-2025.jsonl.gz` contains one UTF-8 JSON line per top-level source item:
`{"file":"entries-a.yaml","key":"A","value":{...}}`.
Files are ordered by filename; source mapping order and array order are retained.
Every source field survives, including forms, definitions, examples, senses,
relations, pronunciation and verb frames. YAML comments, quoting and formatting
are not copied into JSON; the source bytes are identified by per-file hashes.
No Unicode normalization, case folding, token replacement or inferred morphology
is applied. The gzip header has modification time zero and an empty original
filename, making the snapshot deterministic for the recorded normalization.

| Source inventory | Count |
| --- | ---: |
| Top-level source records | 235,567 |
| Distinct exact headword spellings | 128,009 |
| Headword/POS lexemes | 135,969 |
| Distinct explicitly listed form spellings | 4,411 |
| Headwords union listed forms | 131,798 |
| Senses | 185,129 |
| Synsets | 107,519 |
| Raw definition strings | 107,524 |
| Verb frames | 39 |

Headword strings are not asserted to be morphological roots. Listed forms are
those supplied by this source; they are not every possible English inflection.
The union of exact headwords/forms and every maximal non-whitespace run in those
strings and the definitions has **175,433 strings**, using **118 Unicode scalars**.
That is an explicit source-coverage count, not a chosen HC linguistic tokenizer
or proof that each token has its own glossary definition.

`source-manifest.json` records the source revision, every input SHA-256, the
reproducible source-tree hash recipe, output hashes, counts and verification.
Verification independently reopened all original YAML files and compared every
decoded JSON record, including value types and ordered arrays/mappings.

## Attribution and license

Open English WordNet is developed by the **Open English WordNet team** and derives
from **Princeton University WordNet**. Its source is distributed under **Creative
Commons Attribution 4.0 International**, with the underlying WordNet notices.
The exact source [LICENSE.md](LICENSE.md) and [WNDB_License.txt](WNDB_License.txt)
are retained here. The transformation is YAML-to-JSON normalization and gzip
packaging by The Interdependency LLC; lexical content is unchanged. The repository's
MIT code license does not replace these data licenses.

The conversion used an already-installed YAML reader as development tooling.
The vendored data adds no runtime package or network dependency to HC; gzip and
JSON decoding are available from the runtime's standard library.

**hmmm:** This is complete coverage of the pinned OEWN source. It does not claim
all possible English, a complete affix inventory, morphological roots, or glossary
definition closure.
