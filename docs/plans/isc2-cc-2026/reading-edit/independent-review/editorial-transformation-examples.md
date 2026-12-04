# Editorial Transformation Examples & Semantic Preservation Ledger

- **Author:** Agent 02 (Independent Educational Research & Reference Library)
- **Core Rule:** **Preserve academic meaning, qualifications, and technical syntax — NOT literal source wording.**
- **Purpose:** Practical before-and-after transformations drawn from real SEC-CERT-TEST Domain 1–5 sources demonstrating all **12 editorial moves (Section 5)** without dropping a single unique academic fact.

---

## 1. Transformation Showcase (Real Project Sources — All 12 Moves)

### Case 1 — Reordering Teaching Sequence, Inline Technical Precision & Cutting Heading Spam (`Domain 1 · 1.1.2 CIA Triad`)
- **Moves Demonstrated:** *Improving teaching sequence · Rewriting long sentences · Removing unnecessary punctuation/icons · Replacing repetitive headings with meaningful transitions.*
- **Before (Literal/Overloaded Pilot):** Opened immediately with a 10-line Hospital EHR box packed with 8 undefined terms (`AES-256`, `In-Transit`, `At-Rest`, `SHA-256`, `Digital Signature`, `Redundant DB`, `UPS`, `Dual ISP`) before explaining what C, I, or A mean; used 15 headings (`H3`/`H4`/`H5`) including 4 decorative shield-icon `<h5>` headers; equated `AES-256` directly with In-Transit transport protection and stated unqualified automatic medication refusal on hash mismatch.
- **After (Transformed — Hardened `domain-1.md` L56–161):** Opens with a 3-bullet non-sequential CIA overview answering 3 plain questions (*ใครเห็นได้? ข้อมูลยังถูกต้องไหม? เปิดใช้ได้ทันเวลาไหม?*), teaches each pillar's definition and controls cleanly with bold lead-ins (`15 → 6` headings), and then synthesizes all 3 in the Hospital EHR case with **inline precision** (`TLS` for In-Transit vs `AES-256` At-Rest; hash detects tampering while application logic enforces rejection).

### Case 2 — Combining Duplicate Explanations & Stripping Redundant Words (`Domain 1 · 1.1.1 Core Concepts`)
- **Moves Demonstrated:** *Removing redundant words · Combining duplicate explanations · Separating English terminology from Thai explanations.*
- **Before (Redundant):** Intro prose explained `ฐานข้อมูลลูกค้า (Customer Database)` and immediately repeated `"ตัวอย่าง: ฐานข้อมูลลูกค้า (Customer Database)"` inside the boxed `.re-rows` card underneath a legacy hamburger-icon `<h4>` heading with trailing colon.
- **After (Transformed):** Intro grounds the Asset/Vulnerability/Threat Actor/Exploit relationship smoothly in natural Thai; `.re-rows` introduces each `Canonical English (คำแปล)` cleanly once without repeating parenthetical glosses, and the trailing colon + decorative hamburger SVG are removed (`<h4>คำศัพท์รากฐานที่ต้องแยกความหมายให้ชัดเจน</h4>`).

### Case 3 — Shortening Diagram Labels & Moving Detail Outside Diagrams (`Domain 2 · 2.2.5 BC vs. DR` & `Domain 3 · 3.2.2 SoD`)
- **Moves Demonstrated:** *Shortening diagram labels · Replacing full sentences with concise visual labels · Removing colons/quotes/parentheses/numbering from visual labels · Moving supporting information outside diagrams.*
- **Before (Literal Source Text Stuffed Into SVG Node):**
  - `"2. Disaster Recovery (DR): "แผนกู้คืนระบบเทคโนโลยีสารสนเทศ (IT Recovery) เพื่อนำเซิร์ฟเวอร์ ฐานข้อมูล และเครือข่ายกลับมาทำงานได้ตาม RTO/RPO หลังภัยพิบัติ""` *(28 words, quotes, colon, nested parentheses, arbitrary numbering inside a narrow box!)*
- **After (Transformed — `Lab A` `svg-bc-dr-containment`):**
  - SVG Box Title: **`Disaster Recovery (DR) · ขอบเขต IT`** *(5 tokens, zero quotes/colons/numbering; zero border collision verified in Chrome!)*
  - SVG Short Scannable Bullets (3–5 words each): `กู้คืนเซิร์ฟเวอร์ ฐานข้อมูล และเครือข่าย` / `สลับระบบไป Recovery Site (Hot/Warm/Cold)` / `กู้ข้อมูลจาก Backup ให้ทัน RTO / RPO`
  - Supporting nuance (exact scope boundary, flood example, how DR supports BC without replacing non-IT staffing/communications) sits cleanly in the adjacent prose & `<figcaption>`.

### Case 4 — Converting Verbose Formulas & Dense Tip Walls Into Clean Density (`Domain 1 · 1.2.2 Quantitative Risk`)
- **Moves Demonstrated:** *Rewriting long sentences · Selecting appropriate information density · Removing unnecessary colons/icons · Preserving mathematical syntax.*
- **Before:** Two stacked `.reading-concept-item` cards for `AV`/`EF`, CLI `>_` terminal icons on SLE/ALE worked examples, bare Unicode `$→ ARO = 2$` inside KaTeX, a single 100-word tip paragraph mixing `10,000/ปี` and `$10,000/ปี`, and 8 bordered boxes.
- **After (Hardened `domain-1.md` L632–765):** Compact `.re-rows` for `AV`/`EF`, zero false icons, pure LaTeX math with `→` outside math delimiters, consistent `$` currency across two crisp sentences in the Cost-Benefit tip, unified 4-step `.re-worked-example` business case, and a zero-baseline proportional bar SVG (`d1-ale-safeguard-roi`) where concise labels (`ALE ก่อนใช้ Control` + `$40,000`) communicate magnitude instantaneously while full derivation stays in the numbered steps above.

### Case 5 — Separating Raw Technical Syntax From Narrative (`Domain 1 · 1.1.5` & `Domain 5 · 5.2.2 SIEM`)
- **Moves Demonstrated:** *Preserving meaningful syntax untouched · Separating raw evidence from human prose · Replacing card-wrapped logs.*
- **Before:** Pilot `1.1.5` claimed `HTTP 403 Forbidden` inside a compare card while showing a horizontally clipped (`454px` hidden) non-HTTP Central Audit Log; original `5.2.2` described 3 correlated SIEM events as plain unaligned italic bullets.
- **After:** `1.1.5` preserves every original character of the verbatim Central Audit Log (now `0px` clipped via soft-wrap), adds a clearly badged `Synthetic Fixture` RFC 9112 HTTP/1.1 `403` snippet separating protocol layer from audit schema, and `Lab F2` organizes the 3 Domain 5.2.2 events into a concise OCSF correlation table preserving individual severities, join key (`src_ip`), and analyst verification caveat.

### Case 6 — Replacing Boxed Definitions With Calm Prose (`Domain 3 · 3.1.4 Access Review` & `Domain 1 · 1.5.3 Ethics`)
- **Moves Demonstrated:** *Removing excessive cards & unnecessary colons · Selecting calm information density.*
- **Before:** Original `domain-3.md` wraps all 6 Audit Findings inside 6 separate `<section class="reading-concept-unit"><h4>Finding Name (คำแปล):</h4>` boxes — creating 6 stacked boxes for 6 one-sentence definitions.
- **After:** Present the 6 findings in one scannable `.re-rows` list (removing trailing colons and card clutter) while elevating the single hardest concept — **Privilege Creep (Role Changes)** — into a stepped accumulation SVG (`Lab B`, `svg-privilege-creep`) so visual weight goes strictly where understanding benefits most!

---

## 2. Semantic Preservation & Transformation Ledger

Every editorial transformation MUST remain auditable against the original academic source without duplicating wording verbatim in every visual:

| Source File & Anchor | Original Academic Obligation | Editorial Change Made | Exact Destination Where Meaning Is Preserved | Status |
| :--- | :--- | :--- | :--- | :---: |
| `reading/domain-1.md` `#topic-1-1-cia-triad` | 3 CIA pillars, controls, Hospital EHR case, blood-type risk, exam table & keywords | Reordered definitions before EHR; cut 9 micro-headings; qualified TLS vs AES-256 & hash vs app logic inline | Hardened `reading-edit/domain-1.md` L56–195 (`0` facts dropped) | **Preserved + Qualified** |
| `reading/domain-1.md` `#topic-1-1-authorization-accounting` | Alice/Bob policy, 2-step flow, verbatim Central Log (`SUCCESS`/`DENIED_UNAUTHORIZED`), public exception, 4-concept table | Fixed gutter arrow; soft-wrapped verbatim log (`0px` clip); added synthetic HTTP 403 bridge | Hardened `reading-edit/domain-1.md` L287–362 (raw log bytes 100% verbatim) | **Preserved** |
| `reading/domain-1.md` `#topic-1-2-quantitative-risk` | `AV/EF/SLE/ARO/ALE`, flood & E-Commerce `$200k` cases, ARO average caveat, Cost-Benefit rule & non-financial caveats | Merged `AV/EF` cards into `.re-rows`; stripped false icons; fixed KaTeX arrows & `$`; added proportional ROI bar SVG | Hardened `reading-edit/domain-1.md` L626–765 (all numbers/units exact) | **Preserved** |
| `reading/domain-2.md` `#topic-2-2-bc-vs-dr` & `#topic-2-2-bia` | BC umbrella vs DR IT subset; `RTO ≤ MTD` upper bound ceiling & `WRT` buffer | Compressed long sentences into nested containment SVG (`Lab A`) & adaptive hero KPI (`Lab E`) | `advanced-reference-lab.html` Lab A & Lab E + adjacent prose captions | **Preserved (Candidate)** |
| `reading/domain-3.md` `#topic-3-1-access-review` | Periodic Access Review + 6 Audit Findings + Role Changes / Privilege Creep | Replaced repetitive card stack concept with stepped accumulation SVG (`Lab B`) showing `RETAINED` vs `REVOKED` | `advanced-reference-lab.html` Lab B + `.re-rows` pattern for remaining 5 findings | **Preserved (Candidate)** |
| `reading/domain-5.md` `#topic-5-2-monitoring-siem-correlation` | Agent vs Agentless, SIEM Normalization, 3-event correlation (Port scan → 50 failed logons → Success) | Restructured 3 italic bullets into OCSF normalized correlation table (`Lab F2`) + SOC verification limit | `advanced-reference-lab.html` Lab F2 (`0` events dropped) | **Preserved (Candidate)** |
