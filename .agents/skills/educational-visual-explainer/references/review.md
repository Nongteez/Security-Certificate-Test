# Verification, Renderer Capabilities & Review Handoff Reference

## 1. Renderer Capabilities & Known Limitations

- **Supported in `js/core/markdown-parser.js`:** Standard Markdown prose, headings (`H1–H4` with preserved explicit IDs), lists, tables, fenced code blocks, vendored offline KaTeX math (`$...$` and `$$...$$`), numeric `<sup>`, `:::scenario` directives, and whitelisted structural/SVG HTML tags:
  - HTML: `section`, `div`, `aside`, `header`, `footer`, `main`, `article`, `p`, `span`, `strong`, `em`, `b`, `i`, `br`, `small`, `var`, `kbd`, `h1–h6`, `ul`, `ol`, `li`, `table`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`, `blockquote`, `pre`, `code`, `figure`, `figcaption`, `details`, `summary`, `img`, `picture`, `a` (inline `on*=` event handlers are strictly rejected).
  - SVG: `svg`, `g`, `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `text`.
- **NOT currently supported in shared parser (do NOT use in production `reading-edit/domain-N.md`):**
  - `<ellipse>`, `<defs>`, `<marker>`, `<tspan>`, `<foreignObject>`, `<style>`, `<script>` (draw arrows with `<polygon>`, cylinders with `<path>`).
- **CSS Contract (`css/reading-edit.css`):** Scoped under `.reading-edit-article` / `.reading-edit-content`. Live shared classes: `.re-example`, `.re-compare`, `.re-compare-item`, `.re-before-after`, `.re-rows`, `.re-permissions`, `.re-permission-row`, `.re-status` (`.is-allowed`/`.is-denied`/`.is-revoked`), `.re-steps`, `.re-step`, `.re-flow-figure` + `.re-flow` + `.re-flow-link` (gutter-positioned transition arrow), `.re-worked-example`, `.re-table`, `.re-log-summary`, `.re-raw-log` (soft-wrapped `pre-wrap`), `.re-figure`, `.re-takeaway`, and `details.re-self-check` (native zero-JS accessible disclosure for transfer self-checks).

---

## 2. Mandatory Verification Commands (Per Domain)

Run after each implementation batch and before submitting to `$educational-content-reviewer`:

1. **Contract & Source Integrity Check:**
   ```powershell
   node tools/verify-reading-edit-contract.mjs --domain=N
   ```
   Verifies read-only SHA-256 hashes of original `reading/` sources and exact uniqueness of all required objective, topic, and review IDs in `source-inventory.json`.
2. **Production Build & Browser Verification:**
   ```powershell
   node tools/build-production.mjs
   node tools/verify-reading-edit-browser.mjs --dist --domain=N --screenshots=artifacts/reading-edit/domain-N
   ```
   Inspect actual screenshots across `1280×800`, `1440×900`, `1920×1080`, Light & Dark themes, sidebar open/collapsed, plus `1024px` and `200%` reflow checks. Confirm:
   - `768px` centered column, `16px` body text, `0px` page overflow, `0` console/CSP/network errors, `0` KaTeX errors.
   - Readable rendered SVG labels (`>= 12px` even at narrow/reflow), zero label/line crossings, Thai diacritic clearance, `aria-hidden="true"` on decorative icons, `role="img" aria-label="..."` on informative diagrams, keyboard focus on scrollable code/tables.
   - Explicitly distinguish **real Chrome capture**, **viewport-simulated zoom**, **source inspection**, and **untested checks** (such as live screen-reader speech).

---

## 3. Golden Reference Library & Independent Review Handoff

- Consult approved/candidate reference implementations in [golden-reference-library.md](../../../../docs/plans/isc2-cc-2026/reading-edit/golden-reference-library.md) before designing new patterns. **Note:** Do not treat `Pending Human Approval` examples as mandatory templates.
- After completing batch verification, invoke **`$educational-content-reviewer`** in a fresh read-only context with:
  1. Original source paths (`ISC2 Update 2026/` + `content/isc2-cc-2026/reading/domain-N.md`)
  2. Edited lesson path (`content/isc2-cc-2026/reading-edit/domain-N.md`)
  3. Domain plan (`docs/superpowers/plans/2026-12-03-reading-note-edit/domain-N.md`)
  4. Coverage/source-to-edit ledger (`docs/plans/isc2-cc-2026/reading-edit/domain-N-coverage.md`)
  5. Captured Chrome screenshots (`artifacts/reading-edit/domain-N/`)
- Update topic states in [implementation-tracker.md](../../../../docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md) only after evidence is recorded. Final rollout requires explicit human owner acceptance.

## Evidence for editorial transformation

Mark every unique proposition with its source and new home in prose, caption, table or example. In paired review, grade meaning at the lesson boundary and how effectively the visual communicates its intended relationship. Compare raw technical strings separately, including significant whitespace. Do not use word overlap, retained punctuation, counts of repeated details or fixed visual font sizes as acceptance evidence. See the BC/DR case and semantic criteria in the project's [reference library](../../../../docs/plans/isc2-cc-2026/reading-edit/golden-reference-library.md).
