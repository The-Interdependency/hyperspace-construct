# MorphyNet English v1 source data

This directory preserves both complete English v1 TSVs from
[kbatsuren/MorphyNet](https://github.com/kbatsuren/MorphyNet) at commit
`378144f64df58c78db5245af19d16a511ccecf3a`. The derivational TSV is a byte-for-byte
copy. The inflectional TSV is packaged as deterministic gzip; decompression
recovers the exact original bytes. This keeps each upload below the publishing
interface's size limit without dropping records. `README.upstream.md` is the
exact upstream README, renamed locally.

The upstream README declares [Creative Commons Attribution-ShareAlike 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
That data license is separate from HC's code license. Credit Khuyagbaatar
Batsuren, Gábor Bella, Fausto Giunchiglia, and Wiktionary contributors.

Reference: Batsuren, K., Bella, G., and Giunchiglia, F. (2021),
[MorphyNet: a Large Multilingual Database of Derivational and Inflectional Morphology](https://aclanthology.org/2021.sigmorphon-1.5/).

`manifest.json` records source identity, exact hashes, computed counts and
coverage. `source-hazards.json` identifies source-format anomalies without
changing or removing the original rows. These audit files were added by HC.

The source supplies lexical observations and alternatives. It does not supply
HC's geometric laws, determine which candidate HC must select, or establish
a universally complete English inventory.
