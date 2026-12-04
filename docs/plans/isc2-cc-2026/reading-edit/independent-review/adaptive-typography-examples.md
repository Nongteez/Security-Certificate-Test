# Adaptive Typography & Rendered Scale Reference

- **Author:** Agent 02 (Independent Educational Research & Reference Library)
- **Core Principle:** **Consistent typography means coherent hierarchy — NOT identical font sizes everywhere.**
- **Fixed Application Baseline (Protected):** `768px` reading column, `16px / 1.8` body prose (`Inter` + `Noto Sans Thai`), `14px / 1.65` code/logs (`JetBrains Mono`), Sidebar/Top Bar untouched.
- **Adaptive Freedom Zone:** Within diagrams, infographics, metric callouts, and visual figures, adapt typography and geometry to reflect semantic importance — then verify **actual rendered pixel heights in Chrome** (not just raw SVG `viewBox` attributes!).

---

## 1. Before vs. After Proof: Why Adaptive Scale Beats Uniform `14px` (`Lab E`)

Verified in Chrome (`artifacts/reading-edit/independent-review/adv-lab-e-adaptive-typography-light.png`):

| Element | Before (Uniform Flat Card) | After (Adaptive Semantic Scale) | Measured Chrome Font Size | Educational Impact |
| :--- | :---: | :---: | :---: | :--- |
| **Core Formula / Hero Value** (`RTO 4 ชม. ≤ MTD 6 ชม.`) | `14px` regular, buried in line 1–2 | **`28px` bold, `--blue` hero KPI** | `14px` → **`28px`** (`2.0×`) | Eye locks onto the exam-critical inequality in `<0.5s`. |
| **Primary Concept Label** | `14px` regular | **`15px` semibold, `--text`** | `14px` → **`15px`** | Names the metric cleanly without competing with the hero value. |
| **Supporting Buffer & Caveat** (`WRT 2 ชม.`, `Synthetic BIA Target`) | `14px` regular (same weight as hero!) | **`13px` regular, `--text-muted`** | `14px` → **`13px`** | Visually recedes until needed, reducing clutter by ~40% while remaining crisp and legible. |

---

## 2. All 10 Adaptive Typographic & Spatial Variables (Section 7)

| # | Adaptive Variable | Recommended Range / Practice | Concrete Chrome-Measured Example | Anti-Pattern to Avoid |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Diagram Title Size** | `15–17px` bold (`700`), high-contrast `--text` or umbrella accent | `Lab A` BC umbrella title: `17px` (`21px` rendered box height) vs `15px` DR subtitle. | Making diagram titles smaller than body prose or identical to minor footnotes. |
| 2 | **Node Labels** | `14–15px` semibold/bold (`600–700`) | `Demo 06` (`FW-Edge`, `Web Server`): `14px` → `15px` rendered height at `678px` width. | Cramming 12-word sentences at `10px` inside cramped boxes. |
| 3 | **Supporting Descriptions** | `12.5–14px` regular (`400`), `--text-muted` | `Demo 07` (`ทำให้ผู้บุกรุกลังเล`): `13px` muted beneath `14px` bold `CCTV (ติดเด่น)`. | Equal weight/color for primary title and secondary gloss. |
| 4 | **Annotations & Axis Ticks** | `12–13px` regular, `--text-muted` (verify `>= 12px` rendered even at `1024px` / narrow) | `Demo 09` `$0–$40k` axis ticks: `12px` → `14px` desktop / `12px` at `200%` simulated zoom. | Unreadable `8–9px` axis ticks when an oversized `viewBox="0 0 1200 ..."` shrinks into `680px`. |
| 5 | **Hero Numeric Values** | `24–28px` bold in HTML metric blocks; `14–15px` bold in bar end-labels | `Lab E` (`RTO 4 ชม. ≤ MTD 6 ชม.`): `28px`; `Demo 09` (`$40,000`, `+$25,000 / ปี`): `14px` bold semantic color. | Burying `$40,000` inside plain `14px` prose bullets. |
| 6 | **Icon Sizes** | `16–18px` inline callouts; `48–60px` semantic topology device glyphs (`Demo 06`) | `Demo 06` Firewall Brick `54×54`, Server Rack `60×54`, Cloud/DB matched visual mass. | Oversized `40px` decorative icons beside tiny `13px` text labels. |
| 7 | **Stroke Weights** | Consistent 4-rung ladder: `1px` dashed guide · `1.5px` zone/cell · `2px` device/emphasis · `2.5px` active flow | `Lab C` (`T₀` & arrows `2.5px`, axis `2.5px`, backup tick `2px`); `Demo 06` (zones `1.5px`, arrows `2.5px`). | Uniform heavy `3px` black borders around every minor cell. |
| 8 | **Visual Spacing & Thai Headroom** | `>= 22px` baseline spacing for `14px` Thai labels; `>= 14px` inner box padding; open gutters for edge labels | `Lab A` refinement pass: shortening DR title restored clean `30px+` right inner margin after Chrome caught `IT` touching the border. | Tight `14px` Thai line spacing where tone marks (`้ ่ ิ ี`) collide with box strokes. |
| 9 | **SVG Dimensions (`viewBox`)** | Match `viewBox` width closely to `720px` (ratio `~0.94×` inside `678–682px` rendered container) | All 7 Chrome-verified SVGs across `reference-demos.html` and `advanced-reference-lab.html` use `viewBox="0 0 720 H"` → `minTextH: 14–16px` desktop! | Authoring `viewBox="0 0 1400 600"` which auto-scales `16px` SVG text down to `7.7px` unreadable dust! |
| 10 | **Aspect Ratio & Orientation** | Choose horizontal (`720×220–285`) for timelines, bars, and 3-zone topologies; choose vertical (`720×336`) for 3–5 stage workflows (`topic-3-2-sod`) or 4-layer stacks (`Lab D`) | `Lab D` (`720×244`), `Lab C` (`720×228`), `topic-3-2-sod` (`720×336`). | Forcing a 6-step IR lifecycle into a tiny horizontal strip where each box is `90px` wide. |

---

## 3. Mandatory Rendered-Size Verification Rule

Never assume `font-size="14"` in SVG code equals `14px` on screen!
$$\text{Rendered Text Size} = \text{SVG font-size} \times \frac{\text{Rendered SVG Width (px)}}{\text{viewBox Width}}$$
- Always measure actual rendered text bounding boxes (`getBoundingClientRect().height`) in Chrome AND visually inspect inner-rect margins (automated SVG outer-edge clipping checks miss inner-box overflow — proven directly during our Lab A visual critique pass!).
