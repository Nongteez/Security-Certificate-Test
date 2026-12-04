# Visual Presentation Research — Icons, SVG Composition, Infographics & Non-Box Alternatives

- **Author:** Agent 02 (Independent Educational Research, Content Design & QA)
- **Scope:** Research Area C — Visual hierarchy, spatial composition, semantic iconography, alternatives to generic box-and-arrow diagrams, network topology, timelines, layered/orthogonal relationships, before/after comparisons, proportional infographics, math visualization, and annotated artifacts.

---

## 1. Core Visual Communication Principles (Gestalt, Tufte, Mayer, C4)

Every diagram or visual block in Reading Note (Edit) must pass **Mayer's Coherence Test**: *Does this visual communicate a spatial, structural, or quantitative relationship faster and more accurately than two sentences of prose?* If not, omit the visual (e.g., `Demo 10`, ISC2 Code of Ethics).

When a visual *is* justified, meaning must come from **pre-attentive visual channels** rather than text stuffed into identical rectangles:
- **Position & Containment (Gestalt Proximity / Common Region):** Enclose untrusted, DMZ, and internal assets inside distinct dashed Trust Zones so security boundaries are visible before reading a single word (`Demo 06`).
- **Shape Semantics (Iconic Encoding):** Use distinct domain glyphs — Cloud = Internet, Brick Wall = Firewall, Dual-Blade Rack = Server, Cylinder = Database — so learners never confuse a stateful firewall with a database server (`Demo 06`).
- **Scale & Common Zero Baseline (Tufte Visual Integrity):** Represent financial or time comparisons (`ALE before` vs. `Residual ALE` vs. `Control Cost`, `RPO` vs. `RTO`) with proportional bars anchored at `$0` (`Demo 09`).
- **Absence of Arrows Where Order Does Not Exist:** Never draw arrows between orthogonal categories (e.g., Security Control Category × Control Function, `Demo 07`) or ethical priority principles (`Demo 10`). Arrows carry an involuntary psychological meaning of *time* or *data flow*.
- **High Data-Ink Ratio:** Remove decorative drop shadows, neon gradients, redundant card borders, and filler icons that compete with Thai-English prose.

---

## 2. Semantic Iconography Governance (Fixing Observed Pilot Defects)

Live Chrome inspection of Domain 1 Pilot `1.2.2` exposed a critical failure mode: **attaching a CLI terminal prompt icon (`>_`) to financial SLE/ALE calculations and an ECG medical heartbeat icon to a multiplication chain**, plus `11` unhidden decorative SVGs across 5 topics.

### Strict Iconography Rules for Reading Note (Edit)
1. **Default to NO Icon:** Headings, definitions, worked math examples, and ordinary callouts do not need icons. Clear typography and a 3px left accent stripe carry hierarchy cleanly.
2. **Literal Semantic Match Only:** If an icon is used, its visual metaphor must be **100% literal**:
   - Terminal prompt (`>_`) → **strictly** Linux/CMD/PowerShell CLI snippets. Never financial math or general examples.
   - Brick firewall / lock / key / certificate / database cylinder → strictly inside network topology or technical architecture figures.
   - Warning triangle (`!`) → strictly high-stakes security or exam misconception warnings.
3. **Curated Micro-Palette (<=12 Glyphs, Single Stroke Standard):** Copy individual inline SVG paths from **Lucide (ISC)** and **Tabler Icons (MIT)** normalized to a 24×24 viewBox, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`. Do not mix filled Material icons, sketchy drawings, and thin outlines on the same page.
4. **Mandatory Accessibility Attribute:** Every decorative UI icon MUST carry `aria-hidden="true" focusable="false"`. Every standalone informative SVG diagram MUST carry `role="img" aria-label="..."` (and never rely solely on color without text labels).

---

## 3. Visual Archetype Selector — Alternatives to Generic Box-and-Arrow Diagrams

| Content Structure | Why Box-and-Arrow Fails | Superior Visual Archetype | Best ISC2 CC 2026 Applications | Reference Example |
| :--- | :--- | :--- | :--- | :--- |
| **Network Zones & Perimeter Controls** | Identical rectangles hide trust boundaries and make firewalls look like servers. | **Zoned Network Topology SVG** (dashed Trust Zones + Cloud/Firewall-Brick/Server-Rack/DB-Cylinder glyphs + protocol labels in clean gutters + blocked dashed path). | DMZ/Screened Subnet, Zero Trust segmentation, VPN tunnels, IDS vs. IPS placement (Domain 4). | `Demo 06` (`demo-06-topology-firewall-light.png`) |
| **Two Independent Taxonomies** | Arrows/numbered cards imply false chronology ("first Physical, then Detective"). | **2D Orthogonal Matrix SVG** (vertical axis = Category, horizontal axis = Function, highlighted shared cells, zero arrows). | Overlapping Security Controls (`1.4.3`), Governance Roles vs. Duties, Risk Likelihood × Impact heatmaps. | `Demo 07` (`demo-07-orthogonal-controls-light.png`) |
| **Quantitative Cost / Risk Change** | Text numbers or equal-width boxes obscure magnitude differences (`$40k` vs `$5k`). | **Common-Baseline Proportional Bar Infographic** (horizontal bars starting at `$0`, direct end labels, subtle gridlines). | Quantitative Risk SLE/ALE safeguard ROI (`1.2.2`), Qualitative vs. Quantitative comparison, Backup storage trade-offs. | `Demo 09` (`demo-09-infographic-light.png`) |
| **Incident / Disaster Recovery Timing** | Linear bullet list hides overlapping time windows (`RPO` looks backward, `RTO` looks forward from disruption). | **Anchored Incident Timeline SVG** (horizontal time axis with vertical `T₀ Disruption` marker, backward `RPO` bracket, forward `RTO` + `WRT` + `MTD` span brackets). | BCP/DRP recovery metrics (Domain 2 — RPO, RTO, WRT, MTD), Incident Response phases (`Prepare → Detect → Contain → Eradicate → Recover → Post-Incident`). | Recommended for Domain 2 & 5 |
| **Defense in Depth / Protocol Stacks** | Side-by-side boxes miss encapsulation or concentric protection. | **Concentric Rings or Vertical Layered Stack SVG** (explicit layer boundaries, outer-to-inner protection or OSI/TCP-IP encapsulation headers). | Defense in Depth (`1.1.7`), OSI 7-Layer vs. TCP/IP 4-Layer model, Shared Responsibility Cloud Model (IaaS/PaaS/SaaS). | Recommended for Domain 1 & 4 |
| **Before vs. After Safeguard / Attack** | Long comparative paragraphs force readers to hold two states in working memory. | **Split Before/After State Comparison** (matched visual slots showing exactly which control changed and resulting risk delta). | Least Privilege blast-radius reduction, Unpatched vs. Patched exposure, HTTP 401 vs. 403 (`Demo 05B`). | `Demo 05B` & `Demo 09` |
| **Multi-Step Mathematical Calculation** | Separate formula boxes + narrative tips split learner attention (`Pilot 1.2.2`). | **Unified Typographic Math Card** (`Formula Strip → Numbered Aligned Steps → Units → Decision Badge → Assumption Caveat`, zero decorative icons). | SLE, ARO, ALE, Safeguard Net Benefit (`1.2.2`), Availability SLA uptime math (`99.9%` vs `99.99%`). | `Demo 08` (`demo-08-09-math-infographic-light.png`) |
| **Raw Evidence + Interpretation** | Summarizing logs in prose cards destroys authentic field recognition. | **Vertical Evidence Stack** (`Raw Monospace Artifact [soft-wrapped]` → `Field-by-Field Breakdown Table` → `Bounded Inference`). | Syslog, Windows Event 4625, Suricata EVE JSON, HTTP 403, X.509 Certificate fields. | `Demo 04` (`demo-04-log-4stage-light.png`) |
| **Non-Visual Priority / Legal Rules** | Adding boxes/arrows creates false sequence and visual noise. | **Clean Prose + Numbered Priority List + Native `<details>` Self-Check** (zero diagram). | ISC2 Code of Ethics (`1.5.3`), Due Care vs. Due Diligence (`Demo 01`), Policy Hierarchy summaries. | `Demo 01` & `Demo 10` |

---

## 4. SVG Composition Standards for Thai-English Reading Note (Edit)

Adapted from `cathrynlavery/diagram-design` (MIT) and `bybit-exchange/svg-diagram` geometry discipline, calibrated specifically for SEC-CERT-TEST's `768px` column and `Noto Sans Thai` + `Inter` fonts:

1. **Coordinate Canvas:** Design on a `viewBox="0 0 720 H"` (`H <= 340` for standard diagrams) so SVG text at `font-size="13"`–`"15"` renders at **12–15px effective height** on desktop (`678px` inner figure width) and stays `>= 12px` even at simulated 200% zoom (`720×450` viewport — verified in Chrome across all 3 SVGs in `reference-demos.html`).
2. **Thai Diacritic Vertical Headroom:** Thai stacks upper vowels/tone marks (`ิ ี ึ ื ั ่ ้ ๊ ๋`) and lower vowels (`ุ ู`). Always reserve **`>= 22px` baseline-to-baseline line height** for `14px` Thai labels and **`>= 12px` top/bottom inner rect padding** so vowels never touch box borders.
3. **Stroke-Width Ladder:** Standardize across all diagrams:
   - `1px` dashed: background gridlines / axis guides
   - `1.5px`: dashed Trust Zone boundaries & secondary cell borders
   - `2px`: primary device glyphs & emphasized active cells
   - `2.5px`: active traffic/data flow arrows
4. **Theme-Aware CSS Variables Only:** Use `var(--text)`, `var(--text-muted)`, `var(--bg)`, `var(--panel-2)`, `var(--line)`, `var(--blue)`, `var(--green)`, `var(--red)`, `var(--amber)` inside SVG attributes — **never hardcode `#000` or `#fff`**. Verify both Light and Dark themes in Chrome (`demo-06-topology-firewall-light.png` vs `dark.png`; `demo-09-infographic-light.png` vs `dark.png`).
5. **Gutter Placement for Edge Labels:** Place protocol labels (`HTTPS/443`, `TLS/5432`) in clean open gutters above intermediary devices rather than directly across dashed zone borders (a concrete refinement verified in our Chrome polish pass of `Demo 06`).
6. **Color-Blind & Print Resilience:** Never encode meaning by hue alone — pair semantic colors with line style (solid allowed vs. dashed blocked), spatial position, or explicit text tags (`ALLOW`, `DENY + LOG`, `BLOCKED:`).
