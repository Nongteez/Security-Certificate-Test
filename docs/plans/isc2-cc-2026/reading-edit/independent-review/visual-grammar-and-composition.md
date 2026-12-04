# Visual Grammar & Composition Reference

- **Author:** Agent 02 (Independent Educational Research & Reference Library)
- **Purpose:** Teaches future agents how **16 pre-attentive visual properties** communicate cybersecurity meaning directly — replacing the default anti-pattern of identical rectangles connected by arrows.
- **Visual Lab Evidence:** Every archetype below is Chrome-verified in Light and Dark themes across `artifacts/reading-edit/independent-review/reference-demos.html` and `advanced-reference-lab.html`.

---

## 1. The 16 Visual Properties — Meaning & Cybersecurity Application

| # | Visual Property | What It Communicates to the Reader's Eye | Cybersecurity Usage Rule |
| :---: | :--- | :--- | :--- |
| 1 | **Position** | Reading priority (top/left = entry or baseline; center = anchor `T₀`; right = outcome). | Place `T₀ Disruption` centrally on recovery timelines (`Lab C`) so past (`RPO`) sits left and future (`RTO`) sits right. |
| 2 | **Size** | Relative importance or hierarchy (larger = primary concept or hero KPI). | Make the key inequality `RTO 4 ชม. ≤ MTD 6 ชม.` (`28px`) dominate supporting annotations (`13px`) (`Lab E`). |
| 3 | **Scale** | Measurable magnitude on a shared axis. | Use one linear scale (`10px = $1,000`) anchored at `$0` across all compared bars (`Demo 09` / `1.2.2`). |
| 4 | **Proportion** | Exact ratio between quantities (`$40k` vs `$5k` = 8:1). | Never draw equal-width boxes for unequal financial or time metrics; bar length must match numeric ratio. |
| 5 | **Containment** | Subset, scope, or trust-zone membership (`B` lives inside `A`). | Put `DR` physically *inside* `BC` (`Lab A`); put Web Server inside dashed `DMZ` Trust Zone (`Demo 06`). |
| 6 | **Alignment** | Shared category, column, or reading rail. | Align all 4 Defense in Depth description strings on one crisp vertical rail (`x=256`, refined in `Lab D`). |
| 7 | **Proximity** | Belonging together (Gestalt Law of Proximity). | Place field annotations directly beneath the raw log (`Demo 04`) and place caveats beside the claim they qualify. |
| 8 | **Grouping** | Shared structural role without implying sequence. | Group `Physical` row cells together and `Technical` row cells together in an orthogonal matrix (`Demo 07`). |
| 9 | **Direction** | Strict temporal order, packet flow, or causal progression. | Use directional arrowheads **ONLY** for genuine time/flow (`RPO ←` vs `RTO →` in `Lab C`; `HTTPS/443 →` in `Demo 06`). Ban arrows on CIA, Ethics Canons, and Overlapping Controls! |
| 10 | **Connections** | Allowed path vs. blocked/denied path. | Encode allowed paths with solid lines (`2.5px`) and blocked/prohibited paths with dashed red lines + explicit `BLOCKED` / `DENIED` text (`Demo 06`, `topic-3-2-sod`). |
| 11 | **Shape** | Distinct functional role of a component. | Use Cloud = Internet, Brick Wall = Firewall, Dual-Blade Rack = Server, Cylinder = Database (`Demo 06`) — never identical gray boxes for every device. *(Note: in production Markdown SVGs, draw cylinders with `<path>` instead of `<ellipse>` for parser safety.)* |
| 12 | **Color** | Semantic state (Blue = system/primary, Green = allowed/benefit, Amber = caution/residual, Red = risk/denied, Neutral = inactive/revoked). | Always pair color with text (`ALLOW`, `DENY`, `RETAINED`, `REVOKED`) and/or line style (solid vs dashed) so meaning survives color blindness and printing. |
| 13 | **Contrast** | Foreground readability & active vs. inactive emphasis across Light and Dark themes. | Use dedicated Light/Dark CSS tokens (`--re-viz-*`, `--text`, `--text-muted`); never hardcode `#000`/`#fff` or reuse white-on-solid badge text tokens for Light-mode bar fills (real defect caught & fixed during our Chrome pilot pass!). |
| 14 | **Typography** | Clear hierarchy between diagram title, primary node label, and secondary caption. | Vary weight and size intentionally (`17px` umbrella title → `15px` subset → `13.5px` detail); keep `>= 22px` Thai diacritic line height. |
| 15 | **Whitespace** | Visual breathing room, clean separation of ideas, and scanability. | Leave generous inner box padding (`>= 14–18px`) and place edge labels in open gutters (`HTTPS/443` above `FW-Edge` in `Demo 06`) so text never touches borders. |
| 16 | **Visual Emphasis** | Directs the eye to the 1–2 load-bearing changes or boundaries first. | Emphasize only the active cells (`CCTV` Deterrent/Detective in `Demo 07`), retained legacy permissions (`RETAINED` dashed red in `Lab B`), or net benefit (`+$25k` green in `Demo 09`). |

---

## 2. Relationship-to-Visual-Grammar Mapping (9 Core Cybersecurity Archetypes)

| # | Academic Relationship | Required Visual Grammar | Why Box-and-Arrow Fails | Verified Chrome Screenshot |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Scope & Containment (`BC vs. DR`)** | Outer `BC` rectangle physically containing inner `DR` IT-recovery rectangle + side-by-side Non-IT ops (`zero arrows`). | Equal boxes or `BC → DR` arrows imply they are sequential steps or separate silos. | `adv-lab-a-b-containment-creep-light.png` |
| 2 | **Complementary Goals (`CIA Triad`)** | Equal-weight grouped rows (`.re-rows`) anchored on one shared system (`zero arrows`). | `C → I → A` arrows falsely imply Confidentiality happens before Integrity. | `d1-cia-triad-1440-light-open.png` |
| 3 | **Accumulation Over Time (`Privilege Creep`)** | Horizontally stepped bars per career stage showing `RETAINED` dashed red legacy rights beside new active rights (`Lab B`). | Plain bullets hide the visual growth of excess privileges across Mover transitions. | `adv-lab-a-b-containment-creep-light.png`, `adv-lab-b-c-dark.png` |
| 4 | **Layered Protection (`Defense in Depth`)** | Vertical tapered protective stack (`Perimeter → Network → Host/IAM → Data`) with aligned horizontal text (`Lab D`). | Concentric circles cramp/curve Thai text; horizontal boxes hide containment. | `adv-lab-c-d-timeline-layered-light.png` |
| 5 | **Decision Branches (`Authorization`)** | Shared precondition flow (`1. AuthN → 2. AuthZ` with gutter arrow) feeding side-by-side exclusive outcomes (`Allow` vs `HTTP 403`). | Chaining Allow and Deny linearly makes mutually exclusive outcomes look sequential. | `after-1-1-5-flow-and-logs-light.png`, `dark.png` |
| 6 | **Trust Boundaries (`DMZ`)** | Dashed red/blue/green Trust Zones + Cloud/Firewall-Brick/Server-Rack/DB-Cylinder glyphs + blocked bypass dashed path (`Demo 06`). | Identical boxes hide which devices enforce policy vs host data. | `demo-06-topology-firewall-light.png`, `dark.png` |
| 7 | **Opposing Time Directions (`RPO vs. RTO/MTD`)** | Shared vertical `T₀` disruption axis with **leftward** `RPO` bracket and **rightward** `RTO` + `WRT` bounded by `MTD` (`Lab C`). | Single forward arrow teaches the #1 exam misconception (reading RPO forward). | `adv-lab-c-d-timeline-layered-light.png`, `adv-lab-b-c-dark.png` |
| 8 | **Quantitative Magnitude (`ALE Safeguard ROI`)** | Common zero-baseline horizontal bars (`10px = $1,000`) with direct end labels (`Demo 09` / `1.2.2`). | Equal-sized KPI boxes hide the 8:1 drop from `$40k` to `$5k`. | `after-1-2-2-roi-chart-light.png`, `dark.png` |
| 9 | **Evidence Annotation (`Security Logs`)** | Soft-wrapped raw monospace artifact + adjacent field-by-field breakdown table + bounded inference (`Demo 04`, `Lab F`). | Rounding logs into generic UI cards destroys field syntax recognition. | `demo-04-log-4stage-light.png`, `adv-lab-f-artifacts-light.png` |
