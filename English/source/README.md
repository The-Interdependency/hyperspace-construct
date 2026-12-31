# Pinned spelling inventories

The data inputs are `../inventories/words.txt`, `../inventories/roots.txt`,
`../inventories/prefix.txt`, `../inventories/suffix.txt`, and `../inventories/affix.txt`.
They contain spellings only, one per line. `source-manifest.json` records their
exact hashes, counts, original source revisions, projection, and attachment side
for the one affix spelling whose two hyphens make its side ambiguous.

`words.txt` preserves the complete existing 715,652-entry spelling inventory.
`roots.txt` preserves the 471,714 source headword/lemma strings as construction
bases. Here a root is a stored lexical base, not a claim of morphological
irreducibility. `prefix.txt` preserves the 1,631 prefix spellings,
`suffix.txt` preserves the 672 suffix spellings, and `affix.txt` preserves the
1 conjoining affix spelling (`-<letter>-`), retaining all 2,304 side-marked
spellings with their host-slot markers.

Glossary content and source relation tables have been removed. The construction builder
reads no dictionary or morphological relation table. Source-format spellings
remain exact; their presence assigns no meaning or operation.

The spellings derive from Open English WordNet 2025 at
`dc343f2683279ecbb13fab4e2fd778d7b162d287` and MorphyNet English v1 at
`378144f64df58c78db5245af19d16a511ccecf3a`. The original sources are identified
for attribution and provenance; they are not runtime dependencies or required
downloads.

Open English WordNet is developed by the Open English WordNet team and derives
from Princeton University WordNet. The retained [LICENSE.md](LICENSE.md) and
[WNDB_License.txt](WNDB_License.txt) apply to its data. MorphyNet attribution and
licensing are retained in [morphynet/NOTICE.md](morphynet/NOTICE.md).
HC's MIT code license does not replace these data licenses.

**hmmm:** Complete coverage is relative to the pinned spelling lists. These
lists do not establish meanings or execution rules.
