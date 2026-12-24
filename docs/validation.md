# First five circles: validation

Reviewed on 2026-12-23. This review covers the standalone browser interface and its dependency-free local model. It does not establish semantic understanding, inference, a complete English corpus, a closed glossary, or a mathematical meaning-recovery system.

## Model and interface checks

- JavaScript syntax checks passed for `src/model.js` and `web/app.js`.
- The central carrier has 27 positions: SPACE and a–z. Punctuation/digits and operator symbols occupy separate circles. Uppercase source characters remain intact; unsupported characters remain explicitly unplaced.
- Closing and reopening each circle preserves its contents and nested ownership. The SVG applies the fold transform to the whole interior, including definition geometry, attachments, and nested frames.
- Changing context scale and center changes the selected source window while preserving the complete source.
- Export/import round trips preserve workspace data. Malformed imports, invalid parent edges, duplicate attachments, and invalid counters are rejected. Rejected edits leave the workspace unchanged.
- Counter exhaustion is valid to export and import; further allocation fails without partial mutation. Large valid workspaces containing emoji or escaped control characters round-trip within the 8 MiB UTF-8 import limit.
- A scratch DOM harness exercised the actual interface event bindings: unapplied drafts survive folding, text applies, unsupported Unicode remains visible, context narrows, nested content survives its parent's fold, definitions can be added, invalid imports preserve the current workspace, and valid imports round-trip.
- User text is rendered through text nodes. The reviewed runtime requires no external scripts, network requests, packages, or build step.

## Browser checks

The integrating reviewer exercised the desktop preview and a 390 px iframe. The browser checks covered context narrowing, retaining nested definition content through folding, and the existing fieldbook's word disk, affix, and search interactions. Mobile circle controls use 14 px text and 44 px close buttons. Focused geometry is clipped to its SVG viewport. The final screenshot and computed overflow check passed; the focused circle no longer paints over adjacent controls. The 390 px phone frame had no horizontal content overflow.

## Findings repaired

- The identifier counter can now represent its exhausted state without making the next export invalid.
- Import size is measured in UTF-8 bytes, with a limit that admits the model's bounded valid exports, including escaped control characters.
- Definition terms and bodies retain separate, exact geometric sequences without inserted punctuation.
- Definition nesting is labeled **Nest a copy** and explains that copies can be edited independently.
- Term and label input limits admit valid astral Unicode characters; the model still enforces its code-point limits.
- Mobile controls were enlarged, and focused SVG content was prevented from painting over adjacent controls.

## Limits

The alphabet order, circle placement, sample symbol inventories, and fold scale are declared display choices. The checks establish the implemented retention, navigation, context-window, and persistence behavior within this scope. They do not certify rendering performance for a maximally populated workspace or claim that illustrative geometry already performs linguistic inference.

**hmmm:** the interface preserves the material and the options; the semantic construction remains to be built and tested.
