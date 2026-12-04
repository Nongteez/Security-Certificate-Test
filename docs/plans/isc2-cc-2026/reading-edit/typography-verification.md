# Reading Note (Edit) typography verification

**Typography Implementation Complete — Human Visual Acceptance Pending**

The reference screenshots use the same Domain 1 text, 1440×900 viewport, light theme and expanded sidebar. The comparison changes the fonts and typography together. Body size moves from 17 to 16 px. Computed line height moves from 31.45 to 28.8 px. The 768 px content column stays centered.

| Pilot topic | Previous 17 px | Refined 16 px |
|---|---|---|
| Core Security Concepts | [Before](../../../../artifacts/reading-edit/typography/before/d1-core-concepts-1440-light-open.png) | [After](../../../../artifacts/reading-edit/typography/after/d1-core-concepts-1440-light-open.png) |
| CIA Triad | [Before](../../../../artifacts/reading-edit/typography/before/d1-cia-triad-1440-light-open.png) | [After](../../../../artifacts/reading-edit/typography/after/d1-cia-triad-1440-light-open.png) |
| Authorization & Accounting | [Before](../../../../artifacts/reading-edit/typography/before/d1-authorization-accounting-1440-light-open.png) | [After](../../../../artifacts/reading-edit/typography/after/d1-authorization-accounting-1440-light-open.png) |
| Quantitative Risk | [Before](../../../../artifacts/reading-edit/typography/before/d1-quantitative-risk-1440-light-open.png) | [After](../../../../artifacts/reading-edit/typography/after/d1-quantitative-risk-1440-light-open.png) |
| Raw Log detail, sidebar collapsed | [Before](../../../../artifacts/reading-edit/typography/before/d1-log-detail.png) | [After](../../../../artifacts/reading-edit/typography/after/d1-log-detail.png) |

## Chrome measurements

| Element | Size (px) | Weight | Computed line height (px) |
|---|---:|---:|---:|
| H1 | 28 | 700 | 37.8 |
| H2 | 22 | 600 | 31.9 |
| H3 | 18 | 600 | 27 |
| H4 | 16 | 600 | 24 |
| Paragraph and list | 16 | 400 | 28.8 |
| Inline emphasis | 16 | 600 | 28.8 |
| Table header | 15 | 600 | 24 |
| Table cell | 15 | 400 | 25.5 |
| Raw Log | 14 | 400 | 23.1 |
| Caption | 13 | 400 | 20.8 |

Chrome reported Inter and Noto Sans Thai as custom fonts painting glyphs in the same introductory paragraph. JetBrains Mono painted the raw Log glyphs. All three local WOFF2 requests returned HTTP 200. All three loaded on a fresh page when Google Fonts and jsDelivr were blocked, and the built-in math renderer still displayed the formulas.

The production browser run checked three desktop viewports (1280×800, 1440×900 and 1920×1080), both themes and both sidebar states. All 12 combinations measured a 768 px centered column and zero document overflow. The observed pre-interaction layout shift sum on the final cold-start run was 0.0060. It verified the shared 16 px setting in all five Domains, checked narrower reflow at 1024 and 512 CSS px, and tested the original reader, domain switching, reload, and Back. The 512 CSS px run emulates the space available at 200% zoom on 1024 px. It does not exercise Chrome's native zoom control.

Thai text, headings, tables and formulas were visually inspected in the four reference topics. Raw Log lines retain horizontal scrolling within their own region. HTML diagram labels use 14 px. Existing SVG labels retain the sizes and coordinates fitted to their individual viewBoxes, so they may measure outside 14–15 px after scaling. The scope of these screenshots is the Domain 1 pilot. They do not certify every existing diagram or all glyphs outside the bundled subsets.

## Build and regression evidence

- Production output contains 250 files, including the WOFF2 files and license text.
- Loader, packaging and delivery header tests passed 11/11. The packaging fixture now includes the local fonts and licenses.
- Reading persistence passed 20/20. The content contract verified 151 expected anchor IDs across all five Domains and matched the original source hashes.
- The browser scope checks found no Edit font in the original reader, Sidebar or Top Bar. This change is confined to the Edit stylesheet and packaging. It did not exercise full Quiz, Vocabulary or Learning Slides workflows in Chrome.

## Files in this refinement

- Updated `css/reading-edit.css`, `tools/production-runtime.mjs`, `tools/production-packaging.test.mjs` and `tools/verify-reading-edit-browser.mjs`.
- Updated `docs/superpowers/specs/2026-12-03-reading-note-edit-design.md` and `docs/superpowers/plans/2026-12-03-reading-note-edit.md`.
- Added this report and paired screenshots under `artifacts/reading-edit/typography/before/` and `artifacts/reading-edit/typography/after/`.
- Added `assets/fonts/reading-edit/inter-latin.woff2`, `noto-sans-thai.woff2`, `jetbrains-mono-latin.woff2`, `inter-OFL.txt`, `noto-sans-thai-OFL.txt` and `jetbrains-mono-OFL.txt`.

---

## Final Typography Audit Across All Five Domains (2026-12-03)

**Status: Verified PASS across all 5 domains, 19 objective pages, and 4 domain review pages — Pending Human Visual Acceptance**

### Scope Audited (Chrome CDP on `dist/`, External CDNs Blocked)

- **Coverage:** All **5 domains**, **19 objective reading pages**, **4 domain review pages** (`23` paginated views covering all `124` core topics + review anchors; `0` console errors).
- **Network Isolation:** Blocked `*fonts.googleapis.com*`, `*fonts.gstatic.com*`, `*cdn.jsdelivr.net*`, and `*unpkg.com*` via CDP `Network.setBlockedURLs`. All 3 local WOFF2 assets (`inter-latin.woff2`, `noto-sans-thai.woff2`, `jetbrains-mono-latin.woff2`) returned HTTP `200`.

### Compliance Matrix (Domains 1–5)

| Domain | Views Audited | Column Width | H1 (`px/wt/lh`) | H2 (`px/wt/lh`) | H3 (`px/wt/lh`) | Body `p`/`li` (`px/wt/lh/gap`) | Table `th` / `td` | Code (`px/lh`) | Legacy Font Leaks (Before → After) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Domain 1** | 5 obj | `768px` | `28/700/37.8` | `22/600/31.9` | `18/600/27` | `16/400/28.8/16` | `15/600/24` · `15/400/25.5` | `14/23.1` | 212+ → **0** |
| **Domain 2** | 4 obj + 1 rev | `768px` | `28/700/37.8` | `22/600/31.9` | `18/600/27` | `16/400/28.8/16` | `15/600/24` · `15/400/25.5` | `14/23.1` | 147 → **0** |
| **Domain 3** | 2 obj + 1 rev | `768px` | `28/700/37.8` | `22/600/31.9` | `18/600/27` | `16/400/28.8/16` | `15/600/24` · `15/400/25.5` | N/A | 93+ → **0** |
| **Domain 4** | 3 obj + 1 rev | `768px` | `28/700/37.8` | `22/600/31.9` | `18/600/27` | `16/400/28.8/16` | `15/600/24` · `15/400/25.5` | `14/23.1` | 160+ → **0** |
| **Domain 5** | 5 obj + 1 rev | `768px` | `28/700/37.8` | `22/600/31.9` | `18/600/27` | `16/400/28.8/16` | `15/600/24` · `15/400/25.5` | `14/23.1` | 136+ → **0** |

### Root-Cause Findings & Shared CSS Remediation

- **Verified Legacy Font-Family Leaks (Before Remediation):** Chrome `CSS.getPlatformFontsForNode` caught **848 visible elements across 20 legacy selectors** bypassing local `Reading Edit` WOFF2 fonts:
  - **475** `.reading-table td strong` / `.reading-bilingual-term .reading-term-en strong` nodes across Domains 1–5 declared legacy `'Space Grotesk', 'Noto Sans Thai'` and painted in Windows **`Segoe UI Semibold` (`isCustomFont: false`)** when offline.
  - **168** scenario elements (`.reading-scenario-badge`, `.reading-scenario-topic`, `.reading-scenario-answer-label`) across Domains 1–5 painted in system fallbacks (`Consolas`, `Segoe UI`, `Leelawadee UI`).
  - **205** HTML diagram badges (`.reading-mob-tier-num`, `.reading-mob-banner-tag`), inline math/formula tokens (`.reading-math-inline`, `.math-var`, `.reading-math-formula`, `.math-text`, `.math-inner`), and Domain 1 component badges declared unprefixed `'JetBrains Mono'` / `'Noto Sans Thai'`.
- **Shared Fix Applied ([reading-edit.css](../../../../css/reading-edit.css)):** Added two scoped `font-family` normalization rules under `.reading-edit-article .reading-body.reading-edit-content` routing legacy prose/emphasis/title selectors to `var(--re-text-font)` and legacy monospace/math/badge selectors to `var(--re-code-font)`. Preserved all intentional adaptive sizes, weights, and SVG coordinates without domain-specific overrides.
- **Post-Remediation CDP Platform Font Proof (`CSS.getPlatformFontsForNode`, external CDNs blocked):**
  - `h1` (`Inter-Bold`), `h2` (`Inter-SemiBold`), mixed Thai-English `p` (`Inter`, `Inter-SemiBold`, `Noto-Sans-Thai`, `Noto-Sans-Thai-SemiBold`), `td strong` (`Inter-SemiBold`, `custom: true` across all 5 domains), `.reading-scenario-badge` (`JetBrains-Mono-Bold`), `.reading-scenario-topic` (`Inter-SemiBold`), `.reading-scenario-answer-label` (`Noto-Sans-Thai-Bold` + `Inter-Bold`), `.re-raw-log code` / `code` (`JetBrains-Mono`), `.reading-math-inline` (`JetBrains-Mono-Medium`), and Domain Information Popover (`Inter` + `Noto-Sans-Thai`).
  - Zero remaining legacy font-family classes (`0 / 23` views).

### Adaptive Visual Typography Findings

- **Rendered Adaptive SVGs:** Domain 1 (`#d1-ale-safeguard-roi`, `#d1-overlapping-controls-matrix`, 30 text nodes: `11.2px–15px` effective rendered px, `0` under `10px`, `0` clipped) and Domain 2 (`#d2-grc-coordinated`, `#d2-rto-rpo-timeline`, `#d2-backup-chains`, 36 text nodes: `14px–16px` effective rendered px, `0` clipped) retain full author sizing freedom and legible Thai diacritics.
- **Legacy HTML Diagram Cards (`.reading-diag-mobile`):** Inside the `768px` reading column, legacy `[data-diagram]` cards in Domains 1, 3, 4, and 5 intentionally render their HTML fallback at the approved `14px` diagram-label token (`--re-diagram-label-size`), now unified on local WOFF2 fonts.

### Zoom, Viewport & Visual Evidence

- **Viewport Simulation vs. DPI/Scale Distinction:** Verified narrow desktop (`1024×800`, `615px` article, `0px` overflow), CSS 200% reflow simulation (`512×800`, `448px` article, `0px` overflow), 2× device pixel ratio (`deviceScaleFactor: 2`, `dpr: 2`, `768px` column, `0px` overflow), and CDP visual pinch-scale (`Emulation.setPageScaleFactor: 2`, `visualViewport.scale: 2`). Native desktop browser page-zoom (`Ctrl++` browser UI chrome zoom) cannot be actuated directly by headless CDP and remains an explicit manual human-check item.
- **Screenshots (`artifacts/reading-edit/typography-audit/`):**
  - Before/After pairs: [before-d3-table-strong-light.png](../../../../artifacts/reading-edit/typography-audit/before/before-d3-table-strong-light.png) → [after-d3-table-strong-light.png](../../../../artifacts/reading-edit/typography-audit/after/after-d3-table-strong-light.png), [before-d2-scenario-light.png](../../../../artifacts/reading-edit/typography-audit/before/before-d2-scenario-light.png) → [after-d2-scenario-light.png](../../../../artifacts/reading-edit/typography-audit/after/after-d2-scenario-light.png).
  - Representative Domain 1–5 & responsive views: [after-d1-formula-svg-light.png](../../../../artifacts/reading-edit/typography-audit/after/after-d1-formula-svg-light.png), [after-d1-raw-logs-collapsed-dark.png](../../../../artifacts/reading-edit/typography-audit/after/after-d1-raw-logs-collapsed-dark.png), [after-d2-rto-rpo-svg-light.png](../../../../artifacts/reading-edit/typography-audit/after/after-d2-rto-rpo-svg-light.png), [after-d4-ports-table-dark.png](../../../../artifacts/reading-edit/typography-audit/after/after-d4-ports-table-dark.png), [after-d5-crypto-table-light.png](../../../../artifacts/reading-edit/typography-audit/after/after-d5-crypto-table-light.png), [after-narrow-1024-d3-popover-light.png](../../../../artifacts/reading-edit/typography-audit/after/after-narrow-1024-d3-popover-light.png), [after-reflow-512-d5-dark.png](../../../../artifacts/reading-edit/typography-audit/after/after-reflow-512-d5-dark.png).
