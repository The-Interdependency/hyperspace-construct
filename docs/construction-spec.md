# Hyperspace Construct — specification

Owner: Erin Patrick Spencer. Revised with the owner's affixiation, master-list and stack corrections.

## Affixiation

Each affixiation adds a circle at radius 1 and halves the radius of every previous circle. The last affixiate sits at radius 1, where its bearing serves as the attachment site for the next atomic affixiate. Bearings add.

An affixiate has its own recursive interior. For example, `-ing` experiences radial halving internally and affixes as though a single letter.

| Construction stage inside `-ing` | Radii in reading order |
|---|---|
| `i` | 1 |
| `in` | ½, 1 |
| `ing` | ¼, ½, 1 |

Affixiation concentricates unit circles with one letter bearing per circle, preserving radial sequencing, concentricity, occurrence order and attachment.

The word `a` possesses one letter at full radius. In `a word` affixiated as a sentence, `a` is at half radius and `word` is at full radius. The SPACE beginning `word` sits at the bearing provided by `a`.

SPACE is the multiscale entry. The ray from parent SPACE to child SPACE is the bearing. Entry into each child occurs through its SPACE at every scale.

Prefix and suffix notation identifies the host site: `re-`, `de-`, `-ing`, `-er`, `-s`, `-es`. Preserve the distinction between the literal letter `s` and affixiate `-s`, and preserve the distinct interiors of `-s` and `-es`. Preserve literal hyphens occurring in spellings such as `co-operate`.

## Stacks and scales

| Whole | Stack of |
|---|---|
| Word | Letters |
| Sentence | Words |
| Paragraph | Sentences |
| Chapter | Paragraphs |
| Larger wholes | Their constituent wholes |

A stack of circles is a cylinder. The sentence stack of words gives each word a portion of one full radius.

Phrase operators, such as prepositions, indicate phrases that join the sentence gonol as one construct. The ending sentence operator `.` affixiates the complete sentence.

Make the smallest and largest scales equally viewable. Allow any scale to overlap any other. Common comparisons include sentences with sentences and paragraphs with paragraphs. Preserve linear, unfolded, concentric and cylinder views.

## Identity and retention

Preserve canonical identities, exact character sequences, case, individual occurrences, their order and multiplicity, attachment, origin, SPACE and recursive interiors. A constructed whole participates atomically at the next scale while retaining its interior.

Each circle can close and reopen while retaining its contents. Nested frames retain their parent attachments. Changing a context window retains the complete source.

## Bearing circles and choices

Lowercase letters plus SPACE on a unit-circle circumference establish the baseline bearing circle. Prefer probability-equalized numerologonol placement, especially for projection lifts. The `.gnl` emitter uses the 235.

Display the three views together:

| Left | Center | Right |
|---|---|---|
| Widdershins | Probability equalized | Clockwise |

The larger carrier holds all UTF symbols, ordered to roughly equalize probability around the whole circle, with most-likely to least-likely proceeding counterclockwise and clockwise.

An orthogonal category circle distinguishes lowercase, uppercase, punctuation, digits, logic symbols, ideograms, Cyrillic and other categories.

Preserve display choices, a way to choose, and a sensible default. Reveal choices after sufficient use provides context.

## English master lists

The `.txt` files are the master lists of permissible character combinations for non-jargon English. Store one entry per line.

| File | Required contents |
|---|---|
| `words.txt` | Every permutation of English letters that bears meaning: the scope of a Scrabble-style dictionary extended to longer words. |
| `roots.txt` | Every set of letters to which a prefix or suffix can be added. |
| `prefix.txt` | Every prefix, retaining the established host-side notation. |
| `suffix.txt` | Every suffix, retaining the established host-side notation. |
| `affix.txt` | Every conjoining affix (`-<letter>-`), retaining the established host-side notation. |
| `punctuation_marks.txt` | Punctuation marks, one per line. |

A future version includes the process for Latin and Greek.

Retain the requested ASCII and UTF-8 inventories, including invisible characters, with reversible handling of control characters. Organize inventories, operators and gonols separately, sharing canonical constructions across inventory memberships. Preserve the independently packageable spelling layer.

## Native files and fields

Each gonol has a logical `<glyphs>.gnl` identity. Retain exact Unicode and occurrence references. Each gonol has one radius byte for halving depth: `r = R × 2^(-d)`, with depth zero representing full radius.

| Field | Size |
|---|---|
| Left-side behavior | 4 bits |
| UTF-8 payload / references | N bytes |
| Radius depth | 8 bits |
| Right-side behavior | 4 bits |

`0000` means affixable; `1111` means closed to affixiation on that side. Ordinary letters and completed words are affixable on both sides. A prefix has a right host site; a suffix has a left host site. Fourteen further side codes remain available for operations.

## Word, punctuation and sentence operations

`word.opr` triggers on affixiation and supplies spelling changes and their locations, including doubled consonants, `y`/`i` changes, dropped letters, longer replacements and hyphenated prefixes. Retain the ordered source and inserted occurrences, removed spans and observed alternatives.

`punctuation.opr` triggers on punctuation inclusion and contains structural punctuation operations, including sentence closure and nesting.

`sentence.opr` contains clause identification, subject–predicate agreement and diagrammatic sentence-display rules.

All punctuation has operator roles. Every question mark ends a sentence; periods take their role from their use. Lowercase is the standard. Uppercase indicates distinctive status such as an entity name. Support full names, including the meaningful spaces in `Erin Patrick Spencer` and the distinction from `Erin`.

## Definitions and reference construction

Each word and punctuation mark of a definition receives a bearing on a unit circle. Each definition also receives a bearing on a unit circle. Preserve radial sequencing, concentricity and parent-SPACE to child-SPACE entry throughout. Emit definition `.gnl` files.

The reference whole includes definitions for the admitted words, including words appearing within definitions, and carries punctuation and grammatical relationships through the geometric construction. Use the Unicode English catalog as supporting material for the definition phase.

Construct supplied text under the admitted rules and compare it with the reference across scales. The construction itself performs its claimed geometric functions and retains the path and relationships used in comparison.

## Workspace and interaction

The workspace has five active circles: letters/SPACE, punctuation/digits, operator symbols, variable-scale context and definitions. Audio and video occupy the sixth and seventh circles in the plan. Each active circle can contain a nested five-circle frame with its own text, definitions, context and closure state.

The interactive textbook begins by asking the user's first name and visibly constructing its gonol, with full-name capability. Show construction for every English word. Ask how the user's day goes, construct the entered text, move it through the corpus-word cylinder and stop at its match. Show whole-sentence affixiation at its ending period.

HC carries its required implementation and admitted data locally. Preserve source attribution and licenses. Keep the spelling layer independently usable and packageable.

## Demonstrations

Emit and demonstrate:

- `running.gnl`
- `happiness.gnl`
- `reductionism.gnl`
- `unendurability.gnl`
- `making.gnl`
- `co-operate.gnl`
- `dying.gnl`

Create GIFs explaining each construction step, including the bitstream. Show a real definition being built. Display the cylinder usefully. Provide an inspectable experience on Erin's phone.

Explain the existing bearing circles, exact punctuation/letter alignments, probability-equalized baseline and category-circle implementation.

## Implementation record

The following table records implementation history alongside the specification.

| Surface | Recorded implementation |
|---|---|
| Merged baseline | PR #4, commit `543e53497b8dae43334dae972bae762eb2a36437`. |
| Workspace | Five-circle model, folding, nesting, context movement, user-entered definitions, browser-local persistence and JSON import/export. |
| Character inventories | 95 printable ASCII values; all 128 ASCII values; 1,112,064 Unicode scalars. |
| Current spelling projections | 715,652 word spellings; 471,714 source-derived bases; 2,304 affixiates split into 1,631 prefixes in `prefix.txt`, 672 suffixes in `suffix.txt`, and 1 conjoining affix in `affix.txt`. These are the existing data to evaluate against the master-list definitions above. |
| Catalog | 474,102 compact records, including 210 required glyph records and the original 36 seeds. |
| Original binary examples | `-ing.gnl`: six bytes. `running.gnl`: 26 bytes, referencing `run.gnl`, `n.gnl`, `-ing.gnl`, with stored radius byte 3. |
| Existing radius implementation | Equal-radius affix interiors and sequence depths 1 through N. Revision target: the append-at-1 rule above, including recursive affix interiors. |
| Spelling operator | Boundary transformations, ordered spelling patches, observed alternatives and wider anchored replacements. |
| Packaging | Independent English package containing local data, tools, codecs and provenance. |
| Draft spatial work | PR #5, commit `2572170e6024cde3d670ca2aa414668e233ac652`: spatial emitter, nine examples, definition fixture, bearing choices, inspector and GIFs. Its construction requires revision to the corrected rules above. |
| Punctuation list | `English/inventories/punctuation_marks.txt`, created from the 33 punctuation characters in HC's existing 235 carrier and ASCII marks inventory. |

In the existing byte-packing implementation, “most significant bit first” means writing bits from the largest place value to the smallest. For an eight-bit number those values are 128, 64, 32, 16, 8, 4, 2, 1. The number 3 is therefore `00000011`. The codec fills bytes in that order.

Sources: Erin's instructions and corrections in this conversation; the merged HC source and profiles; the earlier HC and reference-construction contracts. The latest direct corrections govern the affixiation, master-list definitions and stack hierarchy above.
