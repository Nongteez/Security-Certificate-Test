# Visual Patterns & Adaptive Visual Design Standards

## 1. Adaptive Visual Design Freedom

**Preserve application-level typography & layout:**
- Reading column: `max-width: 768px`, centered regardless of sidebar open/collapsed state.
- Application body text: `16px / 1.8`, local fonts (`Inter`, `Noto Sans Thai`, `JetBrains Mono`), Sidebar/Top Bar untouched.

**Context-aware freedom inside educational content:**
Agents are explicitly authorized to adapt the following to suit the specific concept being taught:
- Diagram & annotation font sizes, font weights, and label sizes.
- Icon sizes, SVG dimensions (`viewBox`), aspect ratios, and visual proportions.
- Component spacing, diagram orientation (horizontal vs. vertical), infographic composition, visual grouping, information density, and content layout.

**Rules that govern freedom (instead of arbitrary fixed dimensions):**
1. Never force content into predefined card layouts when clean prose, a table, or a tailored SVG communicates more clearly.
2. Do not force all diagrams or labels to share one identical box size or font size; evaluate **actual rendered readability in Chrome** (recommended minimum rendered diagram text `>= 12px` even at narrow/200% zoom, `13–15px` desktop).
3. Keep diagrams concise — shorten labels, remove filler colons/parentheses/numbering, and move supporting explanations into surrounding prose.

---

## 2. Visual Archetype Selector (Alternatives to Generic Box-and-Arrow)

Before drawing any visual, pass **Mayer's Coherence Test**: *Does this visual show spatial containment, orthogonal axes, time direction, or quantitative proportion faster than prose?* If not, omit the visual.

| Cognitive / Structural Need | Recommended Pattern | Anti-Pattern to Avoid |
| :--- | :--- | :--- |
| Short definition, priority order, or caveat | Clean prose + selective bold / `<ol>` (`Demo 01`, `Demo 10`). | Tall bordered definition cards or flow arrows on non-sequential ethics canons. |
| 2–4 concepts compared on shared axes | Semantic `<table>` (`Demo 02`) or `.re-compare` with matched sub-headings. | Unmatched prose cards or 60-word paragraphs stuffed inside table cells. |
| Genuine chronological sequence / workflow | Vertical `.re-steps` or clean directional flow (CSS gap/pseudo-element connectors — **never** nest `<span class="re-flow-link">` inside `<li>`). | Adding arrows to simultaneous concepts (CIA, Control Categories, GRC). |
| Two independent taxonomies (e.g., Category × Function) | **2D Orthogonal Matrix SVG** (`Demo 07`) with **zero arrows**. | Numbered 3-step boxes or arrow chains implying false temporal order. |
| Network architecture & trust boundaries | **Zoned Topology SVG** (`Demo 06`) with dashed Trust Zones + distinct device glyphs (Cloud, Firewall Brick, Server Rack, DB Cylinder) + gutter protocol labels + blocked dashed path. | Identical gray rectangles connected by arrows; continuous arrows crossing denied boundaries. |
| Time windows / recovery / accumulation | **Anchored Horizontal Timeline SVG** (shared `T₀` anchor separating backward `RPO` from forward `RTO`/`WRT`/`MTD`) or dated before/after rows. | Drawing one forward arrow for both RPO and RTO. |
| Layered protection / protocol stacks | **Vertical Layered Stack SVG** or compact matched-row responsibility matrix. | Giant concentric full-screen circles with cramped curved text. |
| Quantitative magnitude / Before-vs-After ROI | **Common Zero-Baseline Proportional Bar SVG** (`Demo 09`) with direct value labels. | Equal-width KPI boxes that hide 8:1 risk reductions, or truncated non-zero axes. |
| Multi-step calculation | Unified `.re-worked-example` (`Formula → Inputs/Units → Substitution → Result → Caveat`, `Demo 08`) + **zero decorative icons**. | Fragmented multi-box math carrying CLI `>_` or ECG icons. |
| Raw technical evidence | Soft-wrapped monospace container + adjacent field-breakdown table + bounded inference (`Demo 04`, `Demo 05`). | Generic rounded UI card summarizing log fields; `454px` horizontal desktop clipping. |

---

## 3. Strict Semantic Iconography Policy

1. **Default to NO icon.** Prose headings, definitions, worked math examples, and standard tips do not need icons.
2. **Literal semantic match only:**
   - `>_` terminal prompt → **strictly** CLI transcripts (NEVER financial math or general examples).
   - Firewall brick / server rack / database cylinder / cloud / lock → strictly inside architecture/network figures or literal security states.
   - Warning triangle → strictly high-stakes security or misconception warnings.
3. **Single stroke standard:** Reuse inline SVG outline paths consistent with Lucide (ISC) / Tabler Icons (MIT) on `24×24`, `stroke-width="1.75"`, `stroke="currentColor"`. Never mix unrelated icon families or vendor brand logos (Simple Icons).
4. **Accessibility:** Every decorative icon MUST include `aria-hidden="true" focusable="false"`. Every informative diagram MUST include `role="img" aria-label="..."` and never rely on color alone (pair with line style or explicit text tags like `ALLOW` / `DENY`).

---

## 4. SVG Composition & Parser Safety Constraints (`js/core/markdown-parser.js`)

- **CRITICAL PARSER ALLOWLIST:** `js/core/markdown-parser.js` currently whitelists ONLY these SVG tags: `<svg>`, `<g>`, `<path>`, `<circle>`, `<rect>`, `<line>`, `<polyline>`, `<polygon>`, `<text>`.
  - **DO NOT USE** `<ellipse>`, `<defs>`, `<marker>`, `<tspan>`, `<foreignObject>`, `<style>`, or `<script>` inside Markdown Reading Note (Edit) SVGs unless the shared parser is updated — they will be HTML-escaped and render as visible raw text!
  - Draw arrowheads with `<polygon points="..."/>` and database cylinders/ellipses with `<path d="..."/>` (cubic/arc commands).
- **Theme-Aware Styling Only:** Use CSS variables (`var(--text)`, `var(--text-muted)`, `var(--bg)`, `var(--border)`, `var(--accent)`, etc.) or `currentColor` — never hardcode `#000` or `#fff` so Light and Dark themes remain WCAG-contrasted.
- **Thai Diacritic Headroom:** Reserve `>= 22px` vertical spacing for `14px` Thai labels and `>= 12px` top/bottom box padding so upper vowels/tone marks (`ิ ี ั ่ ้`) and lower vowels (`ุ ู`) never collide with borders.
- **Stroke-Width Ladder:** `1px` dashed guides · `1.5px` zone/cell borders · `2px` primary device glyphs · `2.5px` active flow arrows.
- **Gutter Label Placement:** Place edge/protocol labels (`HTTPS/443`, `TLS/5432`) in open gutters rather than overlapping dashed zone borders.
- **Unique IDs:** Prefix any internal HTML/SVG anchor IDs with domain/topic identifiers to avoid collisions.

## Adaptive copy and proportions

Start with the smallest complete relationship. Put the subject labels before annotations in the visual hierarchy. Short labels may use a larger weight or size than their annotations. Adjust viewBox, spacing, icon weight and grouping to the intended composition. Prefer wrapping HTML when text would crowd a fixed SVG canvas. The application column and body tokens set a reading baseline; they do not fix the size of labels or require existing card templates. Keep nearby text an equivalent accessible explanation of the encoded relationship. Test actual scaled glyph size, bounding boxes, contrast and Thai clearance in Chrome. If labels still fail at the narrow reading width, simplify or use table/prose rather than shrinking away the problem.
