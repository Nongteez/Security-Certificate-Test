# Domain 5 — comprehensive refinement delivery

**Historical review — rejected during human acceptance. Domain 5 reopened for design remediation.**

Five objectives, 33 lesson topics and the separate Summary & Review were inspected. The final light desktop walkthrough showed 161 H4–H6 subsection headings, including headings produced by learning components. Coverage comparisons use the original notes, `D5 sum.md`, `Domain 5.md`, the Domain 5 source worksheet and prior objective reviews. [Findings register and screenshots](domain-5-comprehensive-refinement-audit.md) · [Independent review](domain-5-final-independent-review.md)

| View | Changes verified |
|---|---|
| 5.1 · Data Security | Preserve academic and interactive content; add mobile readings for 11 diagrams; keep key-count results at narrow widths while suppressing the undersized mesh. |
| 5.2 · Security Operations | Repair the normalized two-record Firewall artifact and add mobile scroll instructions to the wide operational comparisons. |
| 5.3 · Incident Response | Align the Incident entry point with 5.2; clarify IRP and forensic readiness grouping; add text alternatives and make the large interactive diagrams readable by scrolling. |
| 5.4 · Asset Protection | Separate CAB advice from delegated approval and ACL enforcement from IPS/WAF inspection. Describe patch, change, vulnerability and configuration work as coordinating responsibilities. Add mobile alternatives and retain all widget controls. |
| 5.5 · Security Testing | Refine all six topics with clear roles, everyday evidence, an aligned source-vs-runtime comparison, a trust-boundary diagram, physical/human safeguard comparisons and five bilingual checks. Red/Blue/Purple identity is conveyed by text, icon and color in both themes. |
| Summary & Review | Keep 12 distinctions, eight exam traps, 12 core cases, five integrated A–E cases, memory cues, five process references and ten takeaways. The 12 cases keep their numeric IDs and conceal their answers until opened. Resolve cross-objective vocabulary, interpretation and governance contradictions. |

## Browser and regression checks

- **Visual walkthrough:** 96 baseline and 96 final Chrome layout states across 320, 390, 768, 1024, 1366, 1440 and 1920 px, both themes, and collapsed sidebar at desktop size. The final run observed zero page overflow and zero visible SVG labels clipped by the viewBox or a hiding parent, down from 18 clipped figure occurrences in the baseline. Screenshots of all 34 topic/review entries and diagram evidence were inspected. [Baseline metrics](../../../../artifacts/reading-edit/domain-5/comprehensive/before/browser-metrics.json) · [Final metrics](../../../../artifacts/reading-edit/domain-5/comprehensive/final/browser-metrics.json)
- **Learning behavior:** 18 mounted widgets exercised (17 reset controls invoked), 46 English-first questions and 184 option translations checked, answer selection locked and reset, and 17 review disclosures started closed. Actual Enter/focus-visible checked on the CAB case. The normalized Firewall text matched both original records and their newline exactly. [Live learning checks](../../../../artifacts/reading-edit/domain-5/comprehensive/learning/learning-checks.json)
- **Objective 5.2 preservation:** The existing detailed suite also passed its 108 scenario states and 12 bilingual questions. All eight dedicated CLS samples remained below 0.1, with a maximum of 0.04935. [Objective 5.2 regression](../../../../artifacts/reading-edit/domain-5/comprehensive/retained-5.2/objective-5-2-interactions.json)
- **Navigation:** 23 isolated views, 128 indexed topics, 44 directional transitions, all eight directional cross-domain boundaries, review navigation, direct links, browser history, reload, resume and progress. The existing checks also verified isolation of the Original Reading Notes.
- **Code and packaging:** 24 parser/loader/build/original-reading checks and 20 persistence checks passed. All five content contracts retained their original source hashes and anchors, including all 40 Domain 5 anchors. An isolated production build verified **255 files** against exact source bytes; the workspace `dist` was preserved.

### CLS from Chrome

Each result is a direct page entry with cache cleared. The fixture observed from document start through font readiness and another 1.5 seconds, used CLS session windows and excluded only Chrome-marked recent-input shifts. A run used 1440 px light and 390 px dark. All 12 final values were below 0.1. The maximum was **0.07624**; baseline maximum was **0.07629**. The audit addressed readability and accuracy without depending on a CLS reduction.

| View | Baseline light | Final light | Baseline dark | Final dark |
|---|---:|---:|---:|---:|
| 5.1 | 0.07629 | 0.07624 | 0.07407 | 0.07407 |
| 5.2 | 0.04936 | 0.04936 | 0.00389 | 0.00230 |
| 5.3 | 0.05152 | 0.05236 | 0.06299 | 0.06299 |
| 5.4 | 0.05652 | 0.05652 | 0.00268 | 0.00268 |
| 5.5 | 0.05055 | 0.04964 | 0.00440 | 0.01017 |
| Summary & Review | 0.04882 | 0.04886 | 0.00201 | 0.00190 |

## Changed files and protected scope

| File | Scope |
|---|---|
| `content/isc2-cc-2026/reading-edit/domain-5.md` | Domain 5 educational content, visual alternatives, quiz and review |
| `css/reading-edit.css` | Domain 5 selectors and local role/example classes |
| `js/ui/components/reading-asset-widgets.js` | Two labels in the existing Domain 5 legacy-system figure |
| `tools/verify-reading-edit-browser.mjs` | Entry points for two Domain 5 Chrome checks |
| `tools/fixtures/domain-5-comprehensive-browser.mjs` | New Chrome evidence and learning checks |
| `docs/plans/isc2-cc-2026/reading-edit/domain-5-comprehensive-refinement-audit.md`, `domain-5-comprehensive-refinement-report.md`, `domain-5-final-independent-review.md` | Findings, delivery and independent review |
| `docs/plans/isc2-cc-2026/reading-edit/domain-5-coverage.md`, `implementation-tracker.md`, `docs/plans/task.md` | Source-map and acceptance status |
| `artifacts/reading-edit/domain-5/comprehensive/` | Before/after, focus, interaction and CLS evidence |

The working changes are limited to the paths above. Original academic sources, Original Reading Notes, Domains 1–4, slides, study cards, flashcards, standalone Quiz, Vocabulary, question banks, parser, shared quiz engine and progress schema are preserved. Prior Objective evidence remains in its original folders. Evidence started before the Domain 5 baseline commit appeared and was rechecked against the committed application state. No overlapping edit was active when authoring began.

Wide tables and detailed interactive diagrams can be scrolled inside the reading column. Chrome was headless. Native browser zoom at 200%, physical touch devices and spoken screen-reader output were outside verification. Human acceptance remains pending.
