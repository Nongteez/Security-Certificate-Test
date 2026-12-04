# Educational pilot evaluation and agent handoff

Status: pilot implemented, human acceptance pending. Future Domain owners can invoke `$educational-visual-explainer` in a Codex chat rooted in this repository. The skill lives under `.agents/skills/educational-visual-explainer/` with two references. If it does not appear in an already open chat, start a chat from the repository or open `SKILL.md` explicitly. The package does not install tools or ship in `dist/`.

[Research, renderer audit and licensing decisions](educational-research.md) · [Source-to-Edit coverage](domain-1-coverage.md)

## Golden lessons and matched Chrome captures

Both snapshots use the same 1440×900 light viewport, expanded sidebar, last-approved 16 px typography and 768 px measure. Academic source and required facts are held constant while teaching order and presentation change. The before snapshot is the actual prior production build (Domain 1 Edit SHA-256 `ad8d25b1c23fe2cace1a995d31812363d90efe6261435c18727d2abf7f1f96c0`).

| Topic | Learning change | Browser evidence |
|---|---|---|
| Core Concepts | Put the customer database and misconfiguration before the seven definitions. Use prose to separate asset, threat actor, weakness and risk, and explain that a control must match the path it addresses. | [Before](../../../../artifacts/reading-edit/educational/before/d1-core-concepts-1440-light-open.png) · [After](../../../../artifacts/reading-edit/educational/after/d1-core-concepts-1440-light-open.png) |
| CIA Triad | Open with the same hospital record and three questions. Keep the three security consequences next to each other before the full controls, examples and exam distinctions. | [Before](../../../../artifacts/reading-edit/educational/before/d1-cia-triad-1440-light-open.png) · [After](../../../../artifacts/reading-edit/educational/after/d1-cia-triad-1440-light-open.png) |
| Authorization & Accounting | Same authentication result leads to policy evaluation, then the outcomes differ by role. Explain what a rejected read proves before showing verbatim evidence. The icon and its connector are redundant to a two-item ordered list and explanatory caption. | [Before](../../../../artifacts/reading-edit/educational/before/d1-authorization-accounting-1440-light-open.png) · [After](../../../../artifacts/reading-edit/educational/after/d1-authorization-accounting-1440-light-open.png) · [Flow detail](../../../../artifacts/reading-edit/educational/after/d1-auth-flow.png) |
| Quantitative Risk | Put the flood example before the definitions. Carry through the assumption and units, then explain why the same loss per event gives different annual estimates. | [Before](../../../../artifacts/reading-edit/educational/before/d1-quantitative-risk-1440-light-open.png) · [After](../../../../artifacts/reading-edit/educational/after/d1-quantitative-risk-1440-light-open.png) |
| Overlapping Controls | Held-out topic, beyond the original four reference lessons. The same camera or firewall can be compared by category and function. The self-check asks for reasoning about simultaneous functions. | [Before](../../../../artifacts/reading-edit/educational/before/d1-overlapping-controls-1440-light-open.png) · [After](../../../../artifacts/reading-edit/educational/after/d1-overlapping-controls-1440-light-open.png) |

The legacy source mentions AES-256 both in transit and at rest in a fictional hospital scenario without specifying a transport protocol. The pilot preserves that source representation. The example's hash-mismatch response is a scenario-specific rule. It does not establish a general clinical or system design recommendation.

## Paired rubric and held-out application

A read-only reviewer scored the actual predecessor and then the skill-assisted versions using the same source scope and rubric. This is a matched editorial review by one informed reviewer. It is neither a blinded experiment nor evidence of learner gains. Scores were recorded before the final wording and visual corrections to the threat distinction, fictional case label, arrow alignment and table header. The corrected artifacts are linked above. The baseline accessibility score was retained even after discovering the renderer already sets the article to `lang="th"` and tags standalone English. That column should be interpreted cautiously. Mixed inline speech was not verified.

| Topic | Academic /25 | Clarity /20 | Hierarchy /15 | Visual fit /15 | Readability /10 | Thai–English /5 | Access /5 | Integration /5 | Total /100 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Core Concepts | 21 → 22 | 15 → 17 | 11 → 13 | 11 → 13 | 8 → 8 | 4 → 4 | 3 → 4 | 3 → 4 | 76 → 85 |
| CIA Triad | 23 → 23 | 16 → 18 | 12 → 14 | 12 → 13 | 8 → 8 | 4 → 4 | 3 → 4 | 4 → 4 | 82 → 88 |
| Authorization & Accounting | 22 → 23 | 16 → 18 | 12 → 14 | 12 → 13 | 8 → 8 | 4 → 4 | 3 → 4 | 4 → 4 | 81 → 88 |
| Quantitative Risk | 23 → 24 | 16 → 17 | 12 → 13 | 12 → 12 | 8 → 8 | 4 → 4 | 3 → 4 | 4 → 4 | 82 → 86 |
| Overlapping Controls | 22 → 23 | 16 → 18 | 12 → 14 | 11 → 14 | 8 → 8 | 4 → 4 | 3 → 4 | 3 → 5 | 79 → 90 |
| Mean | 22.2 → 23.0 | 15.8 → 17.6 | 11.8 → 13.6 | 11.6 → 13.0 | 8 → 8 | 4 → 4 | 3 → 4 | 3.6 → 4.2 | **80.0 → 87.4** |

The reviewer found clearer ordering because the database and EHR examples appear before the glossary or long control lists. The firewall and CCTV rows compare like dimensions. The interpretation of a denied read limits what can be inferred from the log, and the new ARO note separates average frequency from a fixed schedule. The font, readability and bilingual wording scores stayed level. Integration reflects the existing reader, preserved records and anchors, and consistent structures that can be inspected in Chrome. Remaining limitations include the dense cost-benefit caveat and the source's combined Accounting/Auditing label. The reviewer did not find lost source objectives. The hospital's fictional rules and the distinction between source cases and general guidance should remain explicit before broader rollout.

Held-out application: A visible lobby camera sends alerts that a guard watches. The reviewer derived **Physical** for the category, **Deterrent** for visible placement and **Detective** for the monitored alert. The lesson's question is near its answer, so this tests application by the reviewer rather than independent recall by a learner. No prediction about exam scores follows from this result.

## Browser and build evidence

- Actual Chrome on locally served `dist/`, 1280×800, 1440×900 and 1920×1080, two themes and two sidebar states. All 12 combinations measured 768 px, centered, with 16 px body text and zero document overflow. Measured cold-start layout shift sum was 0.0034.
- Tested reflow at 1024 and 512 CSS pixels, source anchor navigation, same-page lesson switching and a clean load of every Edit Domain. Checked the ordered list, inline SVG accessibility treatment, caption, Thai article language and bounding boxes. Existing raw Log and both formulas rendered. Local fonts and formula fallback worked when external hosts were blocked. Standard run had no console errors or failed requests. This does not certify native browser zoom or screen-reader speech.
- Original source hash and navigation contract passed for all 151 IDs across five Domains. The two raw Log lines matched the previous content exactly. Comparison against the pre-change build confirmed that only five Domain 1 topic blocks changed and the other 19 retained their source text. Domain 2 had separate workspace changes relative to that build and was left untouched in this pass. The production build verifier matched all 250 runtime files exactly.
- Loader tests 2/2, packaging/header tests 9/9, and reading persistence 20/20 passed. The built-in skill validator could not start because its host Python environment lacks PyYAML. An independent check validated the two required fields, name/path consistency, intact reference links and script-free package.

## Ownership and files

The Domain owner maintains scoped Edit content and the coverage ledger. The shared infrastructure owner maintains the `re-*` patterns. Use the decision table in the skill to choose prose, HTML or SVG. The `.re-flow` implementation is a small static pattern. Timeline, topology and decision concepts in the reference are authoring guidance and do not imply new runtime components. Keep nonvisual equivalents and avoid copying a pattern when the relationship is different.

- Added `.agents/skills/educational-visual-explainer/SKILL.md`, `references/visual-patterns.md` and `references/review.md`.
- Updated `content/isc2-cc-2026/reading-edit/domain-1.md`, `css/reading-edit.css` and `tools/verify-reading-edit-browser.mjs`.
- Added `educational-research.md` and `educational-pilot.md`; updated `domain-1-coverage.md` in this directory, the design specification, master plan and tracker. Added Chrome screenshots in `artifacts/reading-edit/educational/before/` and `after/`. Rebuilt local `dist/`.

The owner decision is whether the five reference examples read naturally enough to use as the pattern for the remaining titles. Any academic discrepancy remains a review item rather than a design preference.
