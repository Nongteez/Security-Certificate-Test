# Domain 3 Review — Educational Transformation Report

- **Scope:** the `domain-3-review` slice of `content/isc2-cc-2026/reading-edit/domain-3.md` (from `<section … id="domain-3-review">` to end of file). Nothing else in production was changed.
- **Author:** Agent 03. **Independent review:** see `domain-3-review-independent-review.md`.
- **Status:** **Ready for Human Acceptance** (pending the owner). Domain 3 as a whole is **not** declared accepted: Objective 3.1 is still awaiting human acceptance; Objective 3.2 was human accepted on 2026-12-05.
- **Repository path note:** the brief names `D:\_Coding\SEC-CERT-TEST`, which does not exist on this machine. All work was done in the real repository `C:\Users\Settapon.cs\OneDrive\Desktop\Project\Security-Certificate-Test`.

## Result in one view

| Part | Source units | Delivered | Form |
|---|---|---|---|
| 1. Concept Distinctions (`topic-3-review-distinctions`) | 10 pairs | **10 / 10** | Ten pairs, each with its own layout: icon rows, process flow, boxed status comparison, timeline SVG, aspect rows, model-flow SVG, worked AuthN/AuthZ example, two-step comparison, icon rows with examples, three-way card set |
| 2. Exam Traps (`topic-3-review-traps`) | 14 cues | **14 / 14** in 4 groups (5 / 3 / 5 / 1) | Native `<details>` per cue: cue visible, answer + boundary note on open |
| 3. Keyword-to-Concept Matrix (`topic-3-review-quickref`) | 10 concepts × 4 dimensions | **10 / 10**, all 4 dimensions | Labelled responsive grid (no horizontal scroll, no JS) |
| 4. Review Scenarios (`topic-3-review-practice`) | 12 scenarios | **12 / 12** | Number, neutral title, situation, question, `<details>` with answer, original concept title, explanation and key evidence |

Full unit-by-unit mapping, clarifications C-R-1..8 and rendering limitations: `domain-3-coverage.md` → "Three-layer ledger — Domain 3 Review".

## Design decisions

1. **Answers hidden until the learner asks.** The original used `:::scenario`, whose shared renderer always shows the answer and reasoning, and its card header showed the concept name (e.g. "Segregation of Duties (SoD)") above the situation. The Review now uses native `<details>`; titles describe the situation, not the concept. The original concept title is kept inside the answer ("หัวข้อแนวคิด"). The shared component was not modified.
2. **No answer leakage.** Scenario 09's attribute-category labels (Subject / Device &amp; Location / Requested Action / Environmental) were moved from the situation into the post-reveal evidence list; every condition stays in the situation. QA checks each scenario's pre-reveal text (title, situation, question, summary) against its answer terms.
3. **Distinctions are not one repeated card.** The ten original cards were identical two-term boxes in a grid. Each pair now uses the representation that fits its distinction (process for A2, timeline for A4, aspect rows for A5, flows for A6, a worked denial for A7, a three-way comparison for A10). Only A3 uses bordered boxes; A8 and A10 use top-ruled item sets.
4. **Matrix for phones.** A 4-column table needs horizontal scrolling at 390 px. Each concept is a row with a 3-cell grid (keywords / purpose / example) that sits side by side at ≥ ~560 px column width and stacks on phones. Bilingual dimension names are in the lead; each cell carries a short bilingual label (Keywords · คำบ่งชี้ / Purpose · วัตถุประสงค์ / Example · ตัวอย่าง). Keywords stay verbatim in quotes, in the body font.
5. **Traps as self-tests, not merged.** T06/T07 (both SoD) and T10/T11 (both MAC) stay separate. Each answer carries a one-line boundary note (e.g. orphaned ≠ inactive, SoD ≠ guarantee). A note states that keywords are recognition cues, not guaranteed answers.
6. **Anchors.** `topic-3-review-scenarios` (sidebar/inventory) stays on the intro H3. The three original span anchors became the H3 ids of parts 1–3; part 4 uses the new `topic-3-review-practice`. The overview list is plain text because in-content hash links break the route.

## Semantic spacing (measured, all 16 states)

| Relationship | Target | Measured |
|---|---|---|
| Heading icon → heading text | 8–12 px | 10 px |
| Paragraph → paragraph | 16 px | 16 px (8–12 px inside compact label/answer stacks) |
| Distinction pair → pair | 32–40 px | 36 px |
| Trap group → group | ~32 px | 32 px (all four) |
| Scenario → scenario | 32–40 px | 36 px |
| Major section transition | 48–64 px | 56 px |

Typography is inherited from the shared Reading Edit scope (Inter / Noto Sans Thai / JetBrains Mono; 16 px body; line-height 1.80; 768 px column at desktop) — measured, not changed.

## Iconography

23 distinct glyphs, 29 placements, each with one meaning (e.g. `user-plus` give access, `user-minus` remove access, `merge` "concepts overlap/coexist" ×2, `lightbulb` boundary note ×4, `circle-alert` "cue is not a guarantee" ×2, `id-card` identity proofing / digital identity ×2, `ban` denied, `lock` account lockout, `monitor` logical controls, `door-open` physical controls). Repeated glyphs repeat the same meaning; no icon was added or removed to reach a count. Scenarios show no icons before reveal. All icons are `aria-hidden`, `focusable="false"`, ≥ 16 px and aligned with their first text line (automated).

## Verification evidence (final run, 2026-12-05)

All commands ran with `set -o pipefail`; failures were not masked.

- Two background regression runs crashed (exit 1) during the build / browser start while the reviewer agent was active. Each step was re-run in the foreground and passed.
- While writing this report, a shell-quoting mistake executed some backticked command names from the report text. All were read-only verifiers or builders, and nothing was deleted. One of them partly re-wrote the after-captures and was stopped. The after folder was then deleted and regenerated by a clean full run (the first row below).

| Check | Result |
|---|---|
| `node tools/qa-domain-3-review.mjs --wide --forced --screenshots=artifacts/reading-edit/domain-3/review/after` | **PASS** — see the detail list under this table |
| `node tools/qa-domain-3-review.mjs --dist --quick` | **PASS** (built site) |
| `node tools/verify-reading-edit-contract.mjs --domain=N` for N = 1–5 | **PASS** ×5 (Domain 3: 20 unique anchors, original source hashes verified) |
| `node --test tools/reading-edit-loader.test.mjs` | **PASS** 3/3 |
| `node tools/build-production.mjs` | **PASS** 250 files; `dist/content/isc2-cc-2026/reading-edit/domain-3.md` byte-identical to source |
| `node tools/verify-reading-edit-browser.mjs --dist --domain=3` | **PASS** (1280/1440/1920 × light/dark × sidebar states) |
| `node tools/verify-reading-edit-browser.mjs --dist --objective-navigation` | **PASS** (19 objectives / 124 topics / 4 reviews) |
| `node tools/qa-domain-3-obj-3-1.mjs --quick` and `node tools/qa-domain-3-obj-3-2.mjs --quick` | **PASS** (Objectives 3.1 and 3.2 unaffected) |
| Slice boundary | Everything before the Review section tag is byte-identical to the pre-edit file (SHA-256 prefix `ef413ac328b35001` before and after), so Objectives 3.1 and 3.2 are untouched |
| Generator parity | `build-review.mjs` applied to the pre-edit file reproduces the production file byte-for-byte (IDENTICAL) |
| Live preview | `http://127.0.0.1:5310` (Python http.server over `dist`) serves `domain-3.md` with SHA-256 `d48909b4e886551a…`, the same as dist and source. In the in-app browser the Review shows 10 pairs, 14 traps, 10 concepts and 12 scenarios, with all answers closed |

What the full matrix run (first row) covered:

- **States:** 16 — light and dark × 1440, 1440 with the sidebar collapsed, 1024, 768, 640, 390, 1920 and 1280.
- **Counts:** 10 pairs, 14 traps in 4 groups, 10 concepts, 12 scenarios.
- **Answer leakage:** none before reveal for all 12 scenarios, and no concept icons before reveal.
- **Keyboard:** all 26 disclosures open and close with Enter and show a visible focus ring.
- **Reveal:** each of the 12 scenarios is hidden before opening and shows its answer, explanation and evidence after.
- **Reload:** restores the scroll position.
- **Console errors:** 0.
- **SVGs:** smallest text is 14.02 px at 390 and 17.85 px at other widths; no clipping or overlap.
- **Spacing:** all targets met.

**Not tested:**

- Real Windows Contrast themes. Only CDP forced-colors media emulation was run.
- Real browser zoom. Only a 640 px viewport at DPR 2 was run.
- Screen-reader speech.

The deployed Vercel site is **not** updated: nothing was committed or pushed.

## Artifact manifest

- `artifacts/reading-edit/domain-3/review/before/`:
  - `review-before.md` (the original slice)
  - `baseline-hashes.txt` (file hashes, HEAD `fe0d1322`, git status)
  - 10 baseline tiles (light/dark × 1440/390)
  - `qa-metrics.json`
- `artifacts/reading-edit/domain-3/review/after/`:
  - 80 part captures: `review-{theme}-{width}[-closed]-{part}.png`, 16 states × 5 parts
  - 16 open-state captures (`open-*`): lifecycle traps and scenarios 09/10/11, × light/dark × 1440/390
  - 2 forced-colors-emulation tiles and 2 zoom-200 tiles
  - `qa-metrics.json`
- `artifacts/reading-edit/domain-3/review/authoring/`:
  - `build-review.mjs` (the generator)
  - `icons-review.mjs` and `icons32.mjs` (icon geometry)
- `tools/qa-domain-3-review.mjs`: the Agent 03-owned QA tool.
- Docs:
  - this report
  - `domain-3-review-independent-review.md`
  - the Review ledger, clarifications C-R-1..8 and limitations in `domain-3-coverage.md`
  - the tracker row `topic-3-review-scenarios`

## Unchanged by this work

- Objectives 3.1 and 3.2, and all other domains.
- Original Reading Notes and academic sources.
- Learning Slides, Quiz, Vocabulary, Question Banks and progress schemas.
- Shared shell, CSS, JS, parsers and renderers, including the `:::scenario` component.
