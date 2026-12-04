# Reading Note (Edit) — Golden Reference Library

- **Purpose:** Consolidates the strongest representative educational examples from Agent 01's authoring lab, Domain 1–2 implementations, and Agent 02's isolated Chrome-verified demonstrations so future domain agents can study concrete editorial, visual, and technical patterns.
- **Approval Policy (Strict):** **NO example below is marked `Human Approved` until the project owner explicitly approves it.** Examples marked `Pending Human Approval` or `Needs Remediation Before Approval` are **illustrative references only — NOT mandatory design templates**.

---

## Summary Index (14 Representative Patterns)

| # | Topic / Pattern | Source Material | Location / Implementation | Approval Status |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **CIA Triad** | Domain 1 `topic-1-1-cia-triad` | Hardened Pilot `reading-edit/domain-1.md` + Authoring Lab | `Pending Human Approval` |
| 2 | **BC vs. DR** | Domain 2 `topic-2-2-bc-vs-dr` | `reading-edit/domain-2.md` | `Pending Human Approval` |
| 3 | **Authentication & Authorization** | Domain 1 `topic-1-1-authorization-accounting` | Hardened Pilot `reading-edit/domain-1.md` + Authoring Lab | `Pending Human Approval` |
| 4 | **Privilege Creep (Accumulation)** | Domain 3 `topic-3-1-access-review` + `Demo 03` | `Demo 03` (`reference-demos.html`) + Planned Domain 3 Batch 1 | `Candidate Reference (Synthetic — Pending Human Approval)` |
| 5 | **Defense in Depth** | Domain 1 `topic-1-1-zero-trust-defense-in-depth` / Domain 4 `4.2.6` | Layered/Zoned Pattern (`Demo 06` + Planned D1/D4) | `Candidate Reference (Pending Human Approval)` |
| 6 | **Overlapping Security Controls (2D Orthogonal)** | Domain 1 `topic-1-4-overlapping-controls` | Hardened Pilot `reading-edit/domain-1.md` (`d1-overlapping-controls-matrix` + `<details>`) + `Demo 07` | `Pending Human Approval` |
| 7 | **RTO and RPO** | Domain 2 `topic-2-2-rto-rpo` | `reading-edit/domain-2.md` + Authoring Lab (`recovery-metrics`) | `Pending Human Approval` |
| 8 | **DMZ Architecture** | Domain 4 `topic-4-2-dmz-architecture` + `Demo 06` | Authoring Lab (`dmz-boundary`) + `Demo 06` (`reference-demos.html`) | `Pending Human Approval` |
| 9 | **Security Logs** | Domain 5 `topic-5-2-logging-telemetry-audit` + Synthetic RFC 5424 `Demo 04` | Authoring Lab (`logging-monitoring`) + `Demo 04` (`reference-demos.html`) | `Pending Human Approval` |
| 10 | **Terminal & PowerShell** | Authoring Lab Appendix + `Demo 05A` | `artifact-formats` + `Demo 05A` (`reference-demos.html`) | `Pending Human Approval` |
| 11 | **HTTP Requests & Responses (`403 vs. 401`)** | Hardened Pilot `1.1.5` + `Demo 05B` + Lab Appendix | `reading-edit/domain-1.md` (`1.1.5`) + `Demo 05B` (`reference-demos.html`) | `Pending Human Approval` |
| 12 | **IAM Permissions & SoD Enforcement** | Domain 3 `topic-3-2-sod` (Fresh-Agent Pilot) + `Demo 03` | `fresh-agent-readiness-test.md` + `Demo 03` (`reference-demos.html`) | `Candidate Reference (Isolated — Pending Human Approval)` |
| 13 | **Risk Calculations (+ Proportional ROI)** | Domain 1 `topic-1-2-quantitative-risk` + `Demo 08–09` | Hardened Pilot `reading-edit/domain-1.md` (`d1-ale-safeguard-roi`) + `Demo 08–09` | `Pending Human Approval` |
| 14 | **Effective Plain Prose (No Diagram Needed)** | Domain 1 `1.1.1`, `1.5.2`, `1.5.3` | Hardened Pilot `1.1.1` + `Demo 01` & `Demo 10` (`reference-demos.html`) | `Pending Human Approval` |

## Editorial Compression Showcase (Long Source Text → Concise Visual Label)

| Original Verbose Wording | Concise Visual Label (Inside SVG / Table) | Detail Safely Moved to Adjacent Prose |
| :--- | :--- | :--- |
| `"1. ใบขอสั่งซื้อสินค้าและการจัดซื้อ (Purchasing / Request — พนักงานคนที่ 1 สร้างคำขอ...)"` | `1. Purchasing / Request · Employee A` | Full PO creation & denied approval boundary moved to `.re-rows` below the SVG (`topic-3-2-sod`). |
| `"มาตรการควบคุมทางกายภาพที่ช่วยยับยั้งใจผู้บุกรุกก่อนลงมือและบันทึกภาพเพื่อสืบสวนย้อนหลัง"` | `CCTV (ติดเด่น)` / `CCTV (บันทึก/ดูสด)` | Context-dependent exam framing moved into surrounding prose & `<details>` self-check (`1.4.3`). |
| `"ความเสียหายทางการเงินเฉลี่ยต่อปีที่คาดว่าจะเกิดขึ้นก่อนติดตั้งระบบสำรองข้อมูลอัตโนมัติบนคลาวด์ ($40,000)"` | `ALE ก่อนใช้ Control` + `$40,000` | Full `AV = $200,000 × EF 0.40 × ARO 0.5` derivation kept in unified `.re-steps` above the bar chart (`1.2.2`). |

---

## Detailed Reference Entries

### 1. CIA Triad (`topic-1-1-cia-triad`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-1.md` (`#topic-1-1-cia-triad`) + `ISC2 Update 2026/Domain 1/`.
- **Learning Objective:** Distinguish Confidentiality, Integrity, and Availability as complementary security goals using one consistent healthcare case.
- **Semantic Classification:** Core concepts + Scenario + Technical mechanisms + Inline qualifications.
- **Explanation Strategy:** Conceptual explanation + Counterfactual comparison on a single asset.
- **Editorial Decisions:** Keep C, I, and A complementary (zero sequence arrows); define core concepts before introducing technical acronyms; qualify `TLS` vs `AES-256` cipher and application-level hash verification inline.
- **Visual Decisions:** Grouped `.re-rows` replacing an oversized full-screen triangle; zero decorative icons.
- **Final Implementation Reference:** Isolated lab excerpt in `tools/fixtures/reading-authoring-lab.mjs` (`cia-triad`); production `domain-1.md` requires remediation of pilot P0/P1 findings (`L62–72`).
- **Browser Screenshots:** `artifacts/reading-edit/authoring-lab/cia-triad-after.png`, `artifacts/reading-edit/authoring-lab/cia-triad-detail.png`.
- **Academic Review Findings:** Pilot `domain-1.md` L66–67 still carries unqualified AES-256 In-Transit phrasing and absolute hash-rejection wording (must fix inline before approval).
- **Educational Review Findings:** Lab variant effectively holds one EHR case constant across C/I/A; blind-reader check warns against front-loading 8 undefined terms before defining C/I/A.
- **Common Anti-Patterns:** Drawing `C → I → A` with directional arrows; giant decorative triangle crowding out prose; leaving academic caveats only in QA notes.
- **Approval Status:** **Lab: Pending Human Approval | Production Pilot: Needs Remediation.**

### 2. Business Continuity vs. Disaster Recovery (`topic-2-2-bc-vs-dr`)

**Isolated variant · Pending Human Approval.** The [editorial transformation lab](semantic-transformation-evaluation.md) compares the existing cards with a compact support figure, the scope table and a rewritten bank scenario. Use it as an example of distributing information across formats. The lab is a separate candidate and has not replaced the existing lesson or changed its status.
- **Source Reference:** `content/isc2-cc-2026/reading/domain-2.md` (`#topic-2-2-bc-vs-dr`) + `ISC2 Update 2026/Domain 2/`.
- **Learning Objective:** Separate Business Continuity (keeping critical business operations running) from Disaster Recovery (restoring IT systems/infrastructure) during the same disruption.
- **Semantic Classification:** Important distinction + Comparison + Scenario.
- **Explanation Strategy:** Comparison + Shared-scenario contrast (flood disruption).
- **Editorial Decisions:** Preserve the exact scope boundary (BC is broader than IT; DR is an IT subset supporting BC) using matched comparison criteria.
- **Visual Decisions:** Balanced 2-column `.re-compare` with aligned scope/goal/example rows instead of vague overlapping prose.
- **Final Implementation Reference:** `content/isc2-cc-2026/reading-edit/domain-2.md` (`#topic-2-2-bc-vs-dr`).
- **Browser Screenshot:** `artifacts/reading-edit/domain-2/03-bc-vs-dr-light-1440.png`.
- **Academic Review Findings:** Preserves original Domain 2 scope boundary and flood scenario (verified in Domain 2 coverage pass; pending independent `$educational-content-reviewer` sign-off under consolidated guide).
- **Educational Review Findings:** Scannable side-by-side layout resolves the most common Domain 2 confusion cleanly.
- **Common Anti-Patterns:** Collapsing BC into IT backups or claiming DR covers non-IT business staffing/facilities.
- **Approval Status:** **Pending Human Approval** (and independent reviewer pass).

### 3. Authentication & Authorization (`topic-1-1-authorization-accounting`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-1.md` (`#topic-1-1-authorization-accounting`) + `Demo 05B` synthetic HTTP/1.1 framing.
- **Learning Objective:** Separate identity verification (Authentication) from permission enforcement (Authorization) and interpret access-denial evidence accurately.
- **Semantic Classification:** Scenario + Process + Comparison + Raw artifact + Bounded evidence interpretation.
- **Explanation Strategy:** Scenario-based explanation + Evidence-based explanation + Misconception correction (`403 vs. 401`).
- **Editorial Decisions:** Lead with "both logged in, only one can open the file"; separate narrative fact ("authenticated via MFA") from raw log evidence (`DENIED_UNAUTHORIZED` proves denied read, not failed login); bridge `HTTP 403` vs file-audit schema explicitly.
- **Visual Decisions:** Ordered steps for actual sequential decision (AuthN → AuthZ check), side-by-side Alice/Bob outcome compare, plus soft-wrapped raw monospace artifact (`0px` desktop clipping).
- **Final Implementation Reference:** Lab excerpt (`authorization-accounting` in `reading-authoring-lab.mjs`) + `Demo 05B` in `artifacts/reading-edit/independent-review/reference-demos.html`. *(Production `domain-1.md` still has `.re-flow-link` inside `<li>` #2 and `454px` clipped `.re-raw-log`.)*
- **Browser Screenshots:** `artifacts/reading-edit/authoring-lab/authorization-accounting-detail.png`, `artifacts/reading-edit/independent-review/demo-05-terminal-http-light.png` (contrast with defect capture `pilot-finding-1-1-5-flow-and-log-light.png`).
- **Academic Review Findings:** Original Alice/Bob raw log fields preserved identically in lab; `Demo 05B` accurately distinguishes `HTTP 403 Forbidden` from `401 Unauthorized`.
- **Educational Review Findings:** Lab + `Demo 05B` eliminate horizontal log clipping and clarify evidence boundaries; production `domain-1.md` needs `.re-flow` and `.re-raw-log` remediation.
- **Common Anti-Patterns:** Nesting arrow spans inside `<li>`; hiding `STATUS="DENIED_UNAUTHORIZED"` behind horizontal scroll; claiming `HTTP 403` without showing or linking HTTP framing.
- **Approval Status:** **Lab & Demo 05B: Pending Human Approval | Production Pilot: Needs Remediation.**

### 4. Privilege Creep & Principle of Least Privilege (`Demo 03` & Domain 3 `3.1.4` / `3.1.8`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-3.md` (`#topic-3-1-access-review`, `#topic-3-1-least-privilege`) + Synthetic `Demo 03` (`reference-demos.html`).
- **Learning Objective:** Show how unrevoked role permissions accumulate over time (Privilege Creep) and how Least Privilege bounds blast radius without replacing MFA/monitoring.
- **Semantic Classification:** Scenario + Before/After permission state + Security consequence + Scope limit.
- **Explanation Strategy:** Scenario-based explanation + Before and after + Cause and effect.
- **Editorial Decisions:** Explicitly contrast required scope (`orders:read_single`) against denied scope (`orders:write`, `customers:bulk_export`) and state the exact security boundary (limits blast radius, does not block phishing).
- **Visual Decisions:** Clean `.re-example` + scannable permission rows with explicit text status (for Domain 3 Privilege Creep, add dated Before/After rows showing retained old permissions vs. revoked permissions).
- **Final Implementation Reference:** `Demo 03` in `artifacts/reading-edit/independent-review/reference-demos.html` (production `domain-3.md` not yet refined).
- **Browser Screenshot:** `artifacts/reading-edit/independent-review/demo-03-example-light.png`.
- **Academic Review Findings:** Explicitly labeled synthetic; accurately frames blast-radius containment and defense-in-depth complementarity.
- **Educational Review Findings:** Strong template for Domain 3 Batch 1–2 (`JML`, `Access Review`, `Least Privilege`); real Domain 3 production golden sample will replace synthetic demo once Domain 3 Batch 1 is reviewed.
- **Common Anti-Patterns:** Teaching Least Privilege as "prevents credential theft"; using color-only status badges without text (`ALLOWED` / `REVOKED`).
- **Approval Status:** **Candidate Reference (Synthetic) — Pending Human Approval.**

### 5. Defense in Depth & Overlapping Controls (`Demo 07` + Domain 1 `1.1.7` / `1.4.3` & Domain 4 `4.2.6`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-1.md` (`#topic-1-1-zero-trust-defense-in-depth`, `#topic-1-4-overlapping-controls`) + `domain-4.md` (`#topic-4-2-defense-in-depth`).
- **Learning Objective:** Understand how layered, independent controls contain failure when one layer breaks, and how one control can hold a fixed Category while serving multiple Functions simultaneously.
- **Semantic Classification:** Relationship (layered / 2D orthogonal) + Core concept + Examples.
- **Explanation Strategy:** Layered protection + 2D Orthogonal classification (zero arrows).
- **Editorial Decisions:** Explicitly state that overlapping controls and defense layers reinforce each other rather than executing as a rigid linear checklist.
- **Visual Decisions:** Compact 2D Orthogonal Matrix SVG (`Demo 07`, zero arrows, `0` clipped labels) for `1.4.3`; compact vertical layered stack or zoned architecture (`Demo 06`) for Defense in Depth.
- **Final Implementation Reference:** `Demo 07` (`reference-demos.html`) + Lab excerpt (`overlapping-controls` in `reading-authoring-lab.mjs`).
- **Browser Screenshots:** `artifacts/reading-edit/independent-review/demo-07-orthogonal-controls-light.png`, `artifacts/reading-edit/authoring-lab/overlapping-controls-after.png`.
- **Academic Review Findings:** Preserves ISC2 CC Category vs. Function orthogonality without false chronology.
- **Educational Review Findings:** 2D SVG matrix immediately clarifies why CCTV is both `Physical + Deterrent` and `Physical + Detective`.
- **Common Anti-Patterns:** Giant decorative concentric circles with unreadable curved text; numbered 3-step boxes implying sequential order on orthogonal controls.
- **Approval Status:** **Pending Human Approval.**

### 6. RTO and RPO Recovery Metrics (`topic-2-2-rto-rpo`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-2.md` (`#topic-2-2-rto-rpo`) + `ISC2 Update 2026/Domain 2/`.
- **Learning Objective:** Derive RPO (maximum tolerable data loss looking backward from disruption `T₀`) and RTO (maximum tolerable downtime looking forward from `T₀`), plus WRT and MTD, distinguishing target objectives from observed recovery.
- **Semantic Classification:** Timeline + Quantitative definitions + Distinction (Target vs. Observed).
- **Explanation Strategy:** Timeline + Worked scenario anchored at `T₀`.
- **Editorial Decisions:** Anchor every metric to a single outage timestamp `T₀`; separate RPO backward axis from RTO/WRT/MTD forward axis; keep target SLA distinct from actual measured outage duration.
- **Visual Decisions:** Horizontal anchored timeline SVG (`04-rto-rpo-timeline-light-1440.png`) and compact time-direction table (`recovery-metrics-after.png`), tested in Light, Dark, and collapsed sidebar.
- **Final Implementation Reference:** `content/isc2-cc-2026/reading-edit/domain-2.md` (`#topic-2-2-rto-rpo`) + Authoring Lab (`recovery-metrics`).
- **Browser Screenshots:** `artifacts/reading-edit/domain-2/04-rto-rpo-timeline-light-1440.png`, `artifacts/reading-edit/domain-2/10-rto-rpo-dark-1440.png`, `artifacts/reading-edit/authoring-lab/recovery-metrics-after.png`.
- **Academic Review Findings:** Correctly preserves backward RPO vs. forward RTO/WRT/MTD semantics and source numbers.
- **Educational Review Findings:** Eliminates the classic student mistake of reading RPO and RTO in the same forward direction.
- **Common Anti-Patterns:** Single forward arrow labeled "RPO → RTO"; crowding all 4 metric definitions inside one cramped SVG axis.
- **Approval Status:** **Pending Human Approval.**

### 7. DMZ / Screened Subnet Architecture (`topic-4-2-dmz-architecture` + `Demo 06`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-4.md` (`#topic-4-2-dmz-architecture`) + Synthetic RFC 5737 `Demo 06`.
- **Learning Objective:** Explain why public-facing services sit in a Screened Subnet (DMZ) between dual trust boundaries and how top-down ordered firewall rules block direct Internet-to-Internal DB access.
- **Semantic Classification:** System architecture + Ordered policy table + Security consequence + Scope qualification.
- **Explanation Strategy:** System architecture + Mechanism explanation.
- **Editorial Decisions:** Explicitly qualify that DMZ protection depends on enforced policy at *both* outer and inner boundaries; cross-link exact RFC 5737 IPs (`192.0.2.10`, `198.51.100.20`) and ports (`TCP/443`, `TCP/5432`) between diagram and ordered firewall table.
- **Visual Decisions:** Theme-aware inline SVG (`Demo 06`) using distinct glyphs (Cloud, Firewall Brick, Server Rack, DB Cylinder — *note: convert DB `<ellipse>` to `<path>` for production parser compatibility*), dashed Trust Zones, gutter-aligned protocol labels, and dashed red blocked bypass path.
- **Final Implementation Reference:** Authoring Lab (`dmz-boundary` in `reading-authoring-lab.mjs`) + `Demo 06` (`reference-demos.html`).
- **Browser Screenshots:** `artifacts/reading-edit/independent-review/demo-06-topology-firewall-light.png`, `artifacts/reading-edit/independent-review/demo-06-topology-firewall-dark.png`, `artifacts/reading-edit/authoring-lab/dmz-boundary-after.png`.
- **Academic Review Findings:** Correctly blocks continuous Internet→Internal arrows and preserves Top-Down First-Match firewall semantics ending in Default Deny.
- **Educational Review Findings:** Distinct device glyphs + trust zones make boundaries immediately legible in both Light and Dark themes (`0` clipped labels).
- **Common Anti-Patterns:** Identical generic rectangles for Internet/Firewall/Web/DB; continuous arrow piercing the internal network; unnumbered bullet lists hiding firewall rule shadowing.
- **Approval Status:** **Pending Human Approval.**

### 8. Security Log Interpretation (`topic-5-2-logging-telemetry-audit` + `Demo 04`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-5.md` (`#topic-5-2-logging-telemetry-audit`) + Synthetic RFC 5424 `Demo 04`.
- **Learning Objective:** Read raw RFC 5424 Syslog / `sshd` fields accurately, distinguish event recording from SIEM monitoring/correlation, and apply bounded forensic inference.
- **Semantic Classification:** Counter-example + Raw artifact + Annotated evidence + Bounded interpretation.
- **Explanation Strategy:** Evidence-based explanation + Misconception correction.
- **Editorial Decisions:** Contrast bad generic card against authentic RFC 5424 line (`<38>1`, UTC timestamp, `sshd`, `invalid user admin`, `192.0.2.44`); state both *what each field proves* and *what it does not prove* (NTP sync caveat, proxy/compromised-host attribution limit).
- **Visual Decisions:** Dark monospace soft-wrapped `.artifact-shell` (`0px` desktop clipping) badged `SYNTHETIC FIXTURE` paired directly above a semantic field-breakdown table.
- **Final Implementation Reference:** `Demo 04` (`reference-demos.html`) + Authoring Lab (`logging-monitoring`).
- **Browser Screenshots:** `artifacts/reading-edit/independent-review/demo-04-log-4stage-light.png`, `artifacts/reading-edit/authoring-lab/logging-monitoring-after.png`.
- **Academic Review Findings:** RFC 5424 `<PRI>` math (`4 × 8 + 6 = 38`), RFC 5737 IP, and bounded attribution verified; lab also corrected source's over-broad "mandatory real-time fields" phrasing.
- **Educational Review Findings:** 4-stage flow teaches genuine SOC log literacy instead of card reading.
- **Common Anti-Patterns:** Generic UI card erasing timestamp/PRI syntax; horizontally clipped raw logs; equating source IP with attacker identity.
- **Approval Status:** **Pending Human Approval.**

### 9. Technical Artifact Presentation (CLI, PowerShell, JSON, HTTP/1.1)
- **Source Reference:** Authoring Lab Synthetic Appendix (`reading-authoring-lab.mjs`) + `Demo 05A/B` (`reference-demos.html`).
- **Learning Objective:** Recognize authentic wire/terminal structure (prompt vs. command vs. stdout vs. stderr vs. exit code; HTTP start line + headers + mandatory blank line + body; valid JSON).
- **Semantic Classification:** Raw artifacts + Technical mechanisms + Interpretation.
- **Explanation Strategy:** Evidence-based explanation + Mechanism explanation.
- **Editorial Decisions:** Explicitly mark synthetic fixtures; stack HTTP Request → Response vertically inside `768px` width so headers never clip; preserve mandatory blank line between HTTP headers and body; keep explanations outside the code fence.
- **Visual Decisions:** High-contrast monospace surfaces (`JetBrains Mono`), 6 semantic CSS token classes (zero Shiki/Highlight.js runtime), keyboard-focusable `role="region" tabindex="0"` containers, `0px` horizontal clipping.
- **Final Implementation Reference:** Authoring Lab (`artifact-formats`) + `Demo 05A/B` (`reference-demos.html`).
- **Browser Screenshots:** `artifacts/reading-edit/independent-review/demo-05-terminal-http-light.png`, `artifacts/reading-edit/authoring-lab/artifact-formats-after.png`, `artifacts/reading-edit/authoring-lab/artifact-formats-dark-1024.png`.
- **Academic Review Findings:** Valid JSON, authentic Bash/PowerShell streams, and RFC 9112 HTTP CRLF blank-line framing verified in Chrome DOM.
- **Educational Review Findings:** Immediately resolves common student confusion across terminal streams and HTTP `401` vs `403`.
- **Common Anti-Patterns:** Side-by-side HTTP boxes truncating `Authorization:` headers in 768px column; omitting the blank line before HTTP body; mixing Linux flags into `C:\>` prompts.
- **Approval Status:** **Pending Human Approval.**

### 10. Worked Risk Calculations & Proportional Safeguard ROI (`topic-1-2-quantitative-risk` + `Demo 08` & `Demo 09`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-1.md` (`#topic-1-2-quantitative-risk`) + Unified `Demo 08` & `Demo 09` (`reference-demos.html`).
- **Learning Objective:** Calculate `SLE`, `ALE`, post-control `Residual ALE`, and `Net Annual Benefit` with consistent units, and visually judge safeguard ROI while honoring non-financial/statistical limits.
- **Semantic Classification:** Mathematical formulas + Worked calculation + Proportional quantitative comparison + Statistical caveat.
- **Explanation Strategy:** Worked calculation + Before and after + Misconception correction (`ARO` ≠ fixed timer).
- **Editorial Decisions:** Unify all 5 calculation steps in one continuous container (Formula → Inputs/Units → Substitution → Result → Caveat); use pure LaTeX in KaTeX (zero bare Unicode arrows); pair with a zero-baseline proportional bar chart when comparing Before vs. After safeguard economics.
- **Visual Decisions:** Zero CLI/terminal (`>_`) or ECG icons; aligned 2-column step grid (`Demo 08`) + shared `$0`–`$40k` horizontal bar SVG (`Demo 09`, Light & Dark verified).
- **Final Implementation Reference:** Authoring Lab (`quantitative-risk`) + `Demo 08–09` (`reference-demos.html`). *(Production `domain-1.md` still needs removal of `>_`/ECG icons, Unicode KaTeX arrows, and container stacking.)*
- **Browser Screenshots:** `artifacts/reading-edit/independent-review/demo-08-09-math-infographic-light.png`, `artifacts/reading-edit/independent-review/demo-09-infographic-light.png`, `artifacts/reading-edit/independent-review/demo-09-infographic-dark.png`, `artifacts/reading-edit/authoring-lab/quantitative-risk-detail.png`.
- **Academic Review Findings:** Exact dimensional checks (`$`, ratio `0–1`, `/event`, `/year`) and non-financial governance caveat preserved.
- **Educational Review Findings:** Unified math + proportional zero-baseline bars make safeguard ROI graspable in 2 seconds without split attention.
- **Common Anti-Patterns:** Terminal `>_` icons on financial math (`pilot-finding-1-2-2-math-icons-light.png`); equal-width KPI boxes obscuring 8:1 dollar deltas; omitting units.
- **Approval Status:** **Lab & Demos 08–09: Pending Human Approval | Production Pilot: Needs Remediation.**

### 11. Effective Plain Prose & Visual Restraint (`topic-1-1-core-concepts`, `Demo 01`, `Demo 10`)
- **Source Reference:** `content/isc2-cc-2026/reading/domain-1.md` (`#topic-1-1-core-concepts`, `#topic-1-5-due-care-due-diligence`, `#topic-1-5-isc2-ethics`).
- **Learning Objective:** Demonstrate when ordinary Thai-English prose with selective bold and a clean numbered priority list outperforms boxes, icons, and flowcharts.
- **Semantic Classification:** Definitions + Priority list + Important distinction + Visual restraint rationale.
- **Explanation Strategy:** Plain prose (zero diagrams).
- **Editorial Decisions:** Open with the central distinction (`Due Care` action vs. `Due Diligence` verification; `ISC2 Code of Ethics` priority precedence vs. procedural steps); strip card wrappers and decorative icons completely.
- **Visual Decisions:** Pure 768px typography + selective bolding + clean `<ol>` (and native `<details>` self-check prototype in `Demo 10` pending shared parser allowlist).
- **Final Implementation Reference:** `Demo 01` & `Demo 10` (`reference-demos.html`) + Authoring Lab (`core-concepts`).
- **Browser Screenshots:** `artifacts/reading-edit/independent-review/demo-01-02-prose-compare-light.png`, `artifacts/reading-edit/independent-review/demo-10-prose-selfcheck-light.png`, `artifacts/reading-edit/authoring-lab/core-concepts-after.png`.
- **Academic Review Findings:** Canonical ISC2 Code of Ethics wording and Due Care/Due Diligence boundaries preserved accurately.
- **Educational Review Findings:** Proves Sweller's Expertise Reversal & Mayer's Coherence in practice — calmest, fastest-reading reference pattern in the library.
- **Common Anti-Patterns:** Drawing 4 Code of Ethics Canons as `1 → 2 → 3 → 4` workflow boxes; wrapping 2-sentence definitions in bordered cards with generic shield icons.
- **Approval Status:** **Pending Human Approval.**
