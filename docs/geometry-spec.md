# Hyperspace Construct — geometry specification

Owner: Erin Patrick Spencer. Geometry descriptions extracted from the specification.

## Affixiation

Each affixiation adds a circle at radius 1 and halves the radius of every previous circle. The last affixiate sits at radius 1, where its bearing serves as the attachment site for the next atomic affixiate. Bearings add.

An affixiate has its own recursive interior. For example, `-ing` experiences radial halving internally and affixes as though a single letter.

| Construction stage inside `-ing` | Radii in reading order |
|---|---|
| `i` | 1 |
| `in` | ½, 1 |
| `ing` | ¼, ½, 1 |

Affixiation concentricates unit circles with one letter bearing per circle, preserving radial sequencing, concentricity, occurrence order and attachment.

For radius R and halving depth d:

`r = R × 2^(-d)`

with depth zero representing full radius.

## SPACE entry

The word `a` possesses one letter at full radius. In `a word` affixiated as a sentence, `a` is at half radius and `word` is at full radius. The SPACE beginning `word` sits at the bearing provided by `a`.

SPACE is the multiscale entry. The ray from parent SPACE to child SPACE is the bearing. Entry into each child occurs through its SPACE at every scale.

## Stacks and scales

| Whole | Stack of |
|---|---|
| Word | Letters |
| Sentence | Words |
| Paragraph | Sentences |
| Chapter | Paragraphs |
| Larger wholes | Their constituent wholes |

A stack of circles is a cylinder.

Phrase operators, such as prepositions, indicate phrases that join the sentence gonol as one construct. The ending sentence operator `.` affixiates the complete sentence.

Make the smallest and largest scales equally viewable. Allow any scale to overlap any other. Preserve linear, unfolded, concentric and cylinder views.

## Bearings

Bearings are relative to the corpus. There is no canon selection of characters, bearings or glyphs. Canon is the method of selecting characters and generating bearings for a corpus set. Units of meanings are the symbols which convey meaning; utf is a comprehensive list of units of meaning. All the units of meaning contained in a corpus receive an address on the circumference of a unit circle.

- each unit of meaning in a corpus is listed one per line in `units_of_meaning.txt`
- each definition of a unit of meaning is listed one per line in `<unit_of_meaning>.txt`
- each unique word in a corpus is listed one per line in `words.txt`
- each definition of a word is listed one per line in `<word>.txt`

For English:

- each affixiate is listed one per line in `prefix.txt` or `suffix.txt` as appropriate.
- each conjoining affix (`-<letter>-`) is listed one per line in `affix.txt`.

Punctuation performs operations on text according to its definition.

## Identity and retention

Preserve canonical identities, exact character sequences, case, individual occurrences, their order and multiplicity, attachment, origin, SPACE and recursive interiors. A constructed whole participates atomically at any scale while retaining its interior.

## Definitions and reference construction

Each word and punctuation mark of a definition receives a bearing on a unit circle. Each definition receives a bearing on a unit circle. Preserve radial sequencing, concentricity and parent-SPACE to child-SPACE entry throughout.

The reference whole includes definitions for the admitted words, including words appearing within definitions, and carries punctuation and grammatical relationships through the geometric construction.

Construct supplied text under the admitted rules and compare it with the reference across scales. The construction itself performs its claimed geometric functions and retains the path and relationships used in comparison.
