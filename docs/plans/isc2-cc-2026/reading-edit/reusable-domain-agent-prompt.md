# Reusable Domain Implementation Agent Prompt (Reading Note Edit)

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


Copy and fill in the bracketed fields (`[N]`, `[BATCH]`, `[OWNER]`) when assigning any future Domain 1–5 Reading Note (Edit) refinement task after explicit project owner approval of the rollout.

---

```markdown
# SEC-CERT-TEST — Reading Note (Edit) Domain [N] Refinement ([BATCH])

## Assignment
Complete one objective with all subtopics, visuals, source coverage, Chrome inspection and independent review before moving to the next. Verify its isolated reading view and topic deep links.
Refine Domain [N] — [DOMAIN TITLE] ([OBJECTIVE: one complete objective and every associated topic]) in `content/isc2-cc-2026/reading-edit/domain-[N].md` for ISC2 CC 2026 Reading Note (Edit).

## Mandatory Reading & Skill Entry Order
1. Read `docs/plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md`.
2. Load `.agents/skills/educational-visual-explainer/SKILL.md` and read its on-demand `references/` (`editorial-method.md`, `explanation-patterns.md`, `visual-patterns.md`, `technical-representation.md`, `review.md`).
3. Inspect relevant examples (noting approval status) in `docs/plans/isc2-cc-2026/reading-edit/golden-reference-library.md`.
4. Read your assigned domain plan: `docs/superpowers/plans/2026-12-03-reading-note-edit/domain-[N].md`.
5. Inspect the complete read-only academic sources under `ISC2 Update 2026/Domain [N]/` and `content/isc2-cc-2026/reading/domain-[N].md`.

## Core Standards (See Master Guide for Details)
- **Editorial freedom + semantic preservation:** Preserve all unique academic meaning, qualifications (inline!), terminology, formulas, units, and navigation IDs — NOT literal source wording. Rewrite prose, shorten diagram labels, strip unnecessary punctuation/numbering from visuals, and switch presentation formats whenever it improves clarity.
- **Adaptive visual design:** Preserve app-level layout (`768px` column, `16px / 1.8` body, Sidebar/Top Bar untouched), while freely adapting diagram typography, proportions, icons, and SVG layout. Use parser-safe tags only (`js/core/markdown-parser.js`) and verify rendered readability in Chrome.
- **Authentic technical artifacts:** Preserve genuine log/CLI/protocol/policy structures; badge synthetic fixtures explicitly using RFC 5737 / RFC 2606 safe values.

## Ownership & Scope Boundaries
- **You may edit ONLY:**
  - `content/isc2-cc-2026/reading-edit/domain-[N].md`
  - `docs/plans/isc2-cc-2026/reading-edit/domain-[N]-coverage.md`
  - `artifacts/reading-edit/domain-[N]/`
  - Domain [N] rows in `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md`
- **Do NOT modify:** original `reading/` files, `ISC2 Update 2026/`, other domains, shared CSS/JS/parser/manifest, Sidebar/Top Bar, Quiz/Slides/Vocabulary, package manifests, or concurrent agents' work. Propose any shared CSS/parser needs to the shared infrastructure owner.
- **Do NOT** install dependencies or generate raster images.

## Verification, Independent Review & Acceptance
1. Map all unique source obligations in `domain-[N]-coverage.md` (keep internal planning out of student markup).
2. Run `node tools/verify-reading-edit-contract.mjs --domain=[N]`.
3. Build and inspect actual Chrome rendering:
   - `node tools/build-production.mjs`
   - `node tools/verify-reading-edit-browser.mjs --dist --domain=[N] --screenshots=artifacts/reading-edit/domain-[N]`
   - Visually inspect screenshots across desktop widths, Light/Dark themes, `1024px`, and `200%` reflow.
4. Submit the batch, coverage ledger, and screenshots to `.agents/skills/educational-content-reviewer/SKILL.md` in a separate read-only review context.
5. Resolve all blocking (`P0`) and significant (`P1`) findings inline in `domain-[N].md`, re-verify, update `implementation-tracker.md` to `Ready for human acceptance`, and stop for explicit project owner approval.
```
