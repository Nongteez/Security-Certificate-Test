# Domain 2 — Reading Note (Edit) Source-to-Edit Coverage Map, QA Evidence & Handoff

- **Domain:** ISC2 CC 2026 Domain 2 — Security Governance (`17.3%` Exam Weight; Objectives `2.1`–`2.4` + Summary & Review)
- **Owner:** Agent 02 (Domain 2 Reading Note Edit Implementation)
- **Status:** Implemented & Browser-Verified — **Awaiting Human Acceptance**
- **Edited Content File:** `content/isc2-cc-2026/reading-edit/domain-2.md`
- **Read-Only Protected Sources (Verified Byte-Identical via SHA-256):**
  - `content/isc2-cc-2026/reading/domain-2.md`: `c91c1f3ae3b722ed4188c656f72c1bca1feba17c70535f03ef9a08d069d3c295`
  - `content/isc2-cc-2026/reading/domain-2.js`: `6e5abb8aebeef9399531d6e6ac99bb39e94fe98e59263a38e3ab4dfc39558cbe`
  - `content/isc2-cc-2026/reading/domain-2-scenarios.js`: `aba809ec9256e4f7edc9301938d99a2aedd59721464523acd176f128ff37cf30`
- **Academic Reference Sources Audited:**
  - `ISC2 Update 2026/Domain 2/D2 sum.md` (633 lines)
  - `ISC2 Update 2026/Domain 2/Domain 2.md` (731 lines)
  - `ISC2 Update 2026/Domain 2/D2 surm.md` (814 lines)
  - `ISC2 Update 2026/Domain 2/D2 Example.md` (1,501 lines)
  - `ISC2 Update 2026/Domain 2/DOMAIN 2.txt` (115 transcript blocks)
  - `docs/superpowers/plans/2026-12-03-reading-note-edit.md`
  - `docs/superpowers/specs/2026-12-03-reading-note-edit-design.md`
  - `docs/superpowers/plans/2026-12-03-reading-note-edit/domain-2.md`
  - `docs/superpowers/plans/2026-12-03-reading-note-edit/source-inventory.json`
  - `docs/plans/isc2-cc-2026/reading-notes-phase-3a-domain-2-batch-a.md`
  - `docs/plans/isc2-cc-2026/reading-notes-domain2-grc-table-readability-fix.md`

---

## 1. Domain 2 Complete Objective & Topic Inventory (Verified Against `domain-2.js`)

Domain 2 contains **4 official objectives (28 menu topics)** plus **1 Summary & Review section (1 menu topic + 1 preserved legacy alias anchor + 12 scenarios)** — `34` primary navigation anchors (`35` total anchors including `topic-2-4-review-scenarios`):

- **Objective 2.1 (`obj-2-1`):** 2.1 Plan Governance, Risk, and Compliance (GRC) — 6 topics
- **Objective 2.2 (`obj-2-2`):** 2.2 Understand redundancy — 8 topics
- **Objective 2.3 (`obj-2-3`):** 2.3 Understand security awareness — 6 topics
- **Objective 2.4 (`obj-2-4`):** 2.4 Measure cybersecurity effectiveness — 8 topics
- **Review (`domain-2-review`):** Domain 2 Summary & Review — `topic-2-review-scenarios` (preserving alias `topic-2-4-review-scenarios`), 12 concept distinctions, 17 exam traps, 12 `:::scenario` blocks.

---

## 2. Academic & Semantic Review Results

1. **No Sequential Implication for GRC (`2.1.1`):** Replaced original `grcAlignment` (which rendered directional arrows `GOVERNANCE → RISK MANAGEMENT → COMPLIANCE`) with custom parser-safe inline SVG `d2-grc-coordinated` (`720×245`) using bidirectional dashed coordination lines under shared Business Objectives & Organizational Resilience.
2. **GRC Frameworks Table Fit (`2.1.4`):** Explained NIST CSF (with all 6 CSF 2.0 functions), ISO/IEC 27001 (ISMS + policy ≠ certification nuance), and COBIT individually first, then summarized in a crisp 3-column table (`Framework / Standard | จุดเน้นหลัก (Core Focus) | คีย์เวิร์ดจำสอบ (Exam Cue)`) that avoids the legacy `780px` `.reading-table-grc-frameworks` horizontal scroll inside the `768px` reading column while preserving all regulatory category distinctions (GDPR, HIPAA, SOX, PCI DSS, CMMC) and the *Compliance ≠ 100% security* caveat.
3. **High-Legibility Recovery Visuals (`2.2.6` & `2.2.7`):**
   - Replaced cramped SVGs (`backupRestoreChains` / `drSiteTiers` with `9px–11px` fonts) with native `720px` SVGs (`d2-rto-rpo-timeline`, `d2-backup-chains`, rendered minimum text height `17px` at `>=1280px` and `14px` at `1024px`/200% zoom, `0` clipped labels) using theme-aware `var(--blue)`, `var(--green)`, `var(--red)`, `var(--text)`, `var(--panel-2)` tokens.
   - Preserved `ACC-D2-01` academic accuracy: explicit 16:30/17:00/18:00 illustrative assumptions (`RPO = 30 min`, `RTO = 1 hr` target ≠ tested outcome), simplified non-overlapping planning model `MTD >= RTO + WRT` (acknowledging real overlap and non-inevitable organizational failure), and complete 14:00 E-Commerce worked example (`RPO = 2h`, `RTO = 4h` actual `3.5h`, `WRT = 0.5h`, `MTD = 5h`).
   - Preserved Archive Bit mechanism caveat (some file backup tools, not universal), Tuesday corrupted Incremental tape scenario, all 4 site tiers (Hot, Warm, Cold, Cloud DR / DRaaS) with non-guarantee timing caveats, Hospital EHR vs. Billing Archive BIA scenario, and Redundancy / Failover / Failback distinctions.
4. **Security Culture, Awareness & Social Engineering (`2.3.1`–`2.3.6`):** Preserved Culture vs. Awareness vs. Training vs. Education, Leadership "Tone at the Top" & Blameless Reporting, all 6 psychological triggers, all 11 social engineering techniques (including Bulk Phishing, Tailgating vs. Piggybacking, Dumpster Diving, BEC, AI Deepfake Voice Cloning), full "นิรันดร์" CFO Friday 16:30 / 1.5M THB scenario (OSINT, Typosquatting, Dual Authorization, Out-of-Band Verification, Report Phishing), NIST SP 800-63B-4 scoped length rules (`>=15` single-factor / `>=8` with MFA), Password Hashing + unique Salt + cost vs. Encryption / Display Masking, and Phishing-Resistant MFA (FIDO2/WebAuthn/Passkeys) caveats.
5. **Measurement, MTTD/MTTR, KPI/KRI & Reporting (`2.4.1`–`2.4.8`):** Preserved `ACC-D2-02` accuracy ("Defined measurable value", periodic or near-real-time dashboard refresh cadence, local study-aid non-sequential 6-part grouping), MTTD worked calculation (`(10+20+30)/3 = 20 min`), explicit MTTR multi-meaning caveat (*Respond / Remediate / Repair / Restore* — verify full name and boundaries), AI Model Drift KRI + phishing-report context caveat, exact 4-row Scorecard (`Patch 95%/91%`, `MFA 100%/97%`, `Training 95%/98%`, `Critical Vulns < 10 / 12`) with directionality rule, and full Exam Keyword Trigger Matrix with contextual caveat.
6. **Review Completeness (`domain-2-review`):** Preserved all 12 Concept Distinctions, all 17 Exam Traps (grouped by objective), and all 12 `:::scenario` practice cards verbatim in meaning and reasoning.

---

## 3. Source-to-Edit Coverage Mapping & Topic Completion Checklist

| Source Block (`reading/domain-2.md`) | Objective & Topic Anchor | Key Academic Concepts & Caveats Preserved | Target Presentation in `reading-edit/domain-2.md` | Status |
|---|---|---|---|---|
| Title & Lead (L1) | Lead | Domain 2: Security Governance, 17.3% weight, 4 objectives overview | Calm `.reading-lead` narrative framing | verified |
| 2.1.1 (L9–50) | `obj-2-1` / `topic-2-1-grc-foundations` | GRC 3 pillars (Governance, Risk, Compliance), non-sequential coordination, central organizational questions, Direction/Oversight/Accountability, Governance ≠ configuring servers, 5 Compliance sources, online app MFA scenario | Bespoke inline SVG `d2-grc-coordinated` (`720×278` w/ semantic icons & dashed connectors) + central-question `.re-rows` + unified MFA `.re-example` | verified |
| 2.1.2 (L51–61) | `obj-2-1` / `topic-2-1-purpose-of-grc` | Silo problem vs. Integrated GRC transformation, all 7 core purposes (incl. third-party/cross-border obligations & evidence reuse), 24/7 online retail order scenario | Before/After transformation SVG `d2-grc-silo-to-integrated` (`720×288`) + 7-row `.re-rows` + 24/7 retail prose | verified |
| 2.1.3 (L62–69) | `obj-2-1` / `topic-2-1-importance-of-grc` | All 5+ benefits (risk reduction, critical asset protection, regulatory compliance & penalty avoidance, better decisions/accountability, resilience) vs. 4 negative consequences; continuous management discipline ≠ software/docs alone | Side-by-side `.re-compare` with `.re-status.is-allowed` / `.is-denied` + continuous management closing prose | verified |
| 2.1.4 (L70–88) | `obj-2-1` / `topic-2-1-frameworks-standards` | NIST CSF 2.0 (6 functions with cross-cutting non-linear `Govern`), ISO/IEC 27001 (ISMS + policy docs ≠ certification), COBIT (terminology corrected from `"Information Technologies"` to historical `"Information and Related Technologies"` / standalone name), 5-category classification (`NIST CSF`, `COBIT`, `ISO/IEC 27001`, `GDPR`, `HIPAA`, `SOX`, `PCI DSS`, `CMMC` with non-universal applicability), Compliance ≠ 100% security | Numbered breakdowns + NIST CSF 2.0 SVG `d2-nist-csf2-govern` (`720×286`) + compact 3-col table + 5-row `.re-rows` + blockquote caveat | verified |
| 2.1.5 (L89–126) | `obj-2-1` / `topic-2-1-grc-tools` | Fragmented spreadsheet sprawl, all 6 GRC platform capabilities (Risk Registers, Policy, Compliance, Control, Audit, Risk Assessments), 15-department quarterly Excel scenario, cross-framework evidence reuse, human accountability/risk-acceptance boundary | System hub SVG `d2-grc-platform-hub` (`720×326`) + 6-row `.re-rows` + explicitly badged `Illustrative / Synthetic` GRC record table (`PR.AA`/`PR.DS`/`PR.IR`) | verified |
| 2.1.6 (L127–155) | `obj-2-1` / `topic-2-1-risk-register` | Inherent vs. Residual Risk defined inline, exact Ransomware record (ERP/customer DB, phishing/unpatched, High/High, Critical, IT Manager/CISO, Mitigation, EDR/Immutable tested backups/Segmentation/MFA, In Progress, Expected Low–Medium unverified, non-universal matrix caveat, zero invented scores), Risk Owner vs. Execution (IT ≠ automatic business risk owner), all 12 fields, Treatment strategies, qualified residual-risk rule (Mitigation vs. Avoidance), Shadow AI, Risk Register ≠ technical control | Structured Risk Register Record SVG `d2-risk-register-record` (`720×406` w/ `21px` CRITICAL & dashed `19px` LOW–MEDIUM) + Owner vs. Execution `.re-compare` + 12-field reference table + Shadow AI `.re-example` | verified |
| 2.2.1 (L163–179) | `obj-2-2` / `topic-2-2-bc-foundations` | BC = keep business running, 5-element scope, all 8 disruption types | Prose + grouped `.re-rows` (all 8 disruptions) | verified |
| 2.2.2 (L180–191) | `obj-2-2` / `topic-2-2-bcp-components` | BC (capability) vs. BCP (plan), all 8 BCP elements | Prose + 8-row `.re-rows` | verified |
| 2.2.3 (L192–201) | `obj-2-2` / `topic-2-2-bia` | BIA as Business-IT bridge, 4 outputs, `RTO <= MTD`, MTD ceiling & non-inevitable failure caveat, BIA ≠ Risk Assessment | Prose + `.re-rows` + logical relationship explanation | verified |
| 2.2.4 (L202–211) | `obj-2-2` / `topic-2-2-dr-it-scope` | DR IT-focused scope, 5 purposes & organizational values, GDPR/HIPAA non-uniformity caveat | Prose + `.re-rows` | verified |
| 2.2.5 (L212–249) | `obj-2-2` / `topic-2-2-bc-vs-dr` | BC vs. DR (`DR ⊂ BC` + coordinated plans), 5-row comparison table, Flash Flood banking scenario (BCP vs. DRP) | `<figure class="re-figure">` `.re-compare` + compact table + split `.re-example` | verified |
| 2.2.6 (L250–325) | `obj-2-2` / `topic-2-2-rto-rpo` | 16:30/17:00/18:00 assumptions, RPO/RTO/WRT/MTD definitions, `MTD >= RTO + WRT` planning model + overlap/survival caveats, 14:00 E-Commerce worked case | Inline SVG `d2-rto-rpo-timeline` + `.re-rows` + KaTeX formula + `.re-worked-example` | verified |
| 2.2.7 (L326–428) | `obj-2-2` / `topic-2-2-drp-sites` | Full/Diff/Incr + Archive Bit caveat + 3-2-1/Immutable/Backup ≠ Restore, Thu 09:00 chains, Ransomware Tue tape failure, Hot/Warm/Cold/Cloud DR + caveats, Hospital EHR vs. Archive, Redundancy/Failover/Failback | Table + inline SVG `d2-backup-chains` + `.re-example` (Tape failure) + Site Tiers table + `.re-example` (Hospital) | verified |
| 2.2.8 (L429–455) | `obj-2-2` / `topic-2-2-dr-testing` | Why test DRP, 5 test levels (Checklist → Full Interruption), non-mandatory universal sequence, senior approval for Full Interruption, post-test metrics | Prose + 5-row table + governance blockquote | verified |
| 2.3.1 (L462–469) | `obj-2-3` / `topic-2-3-security-culture` | Shared responsibility, 6 cultural behaviors, suspicious email reporting example, Awareness vs. Culture | Prose + `.re-rows` + distinction takeaway | verified |
| 2.3.2 (L470–478) | `obj-2-3` / `topic-2-3-security-leadership` | Tone at the Top, 6 leadership duties, Blameless Reporting, Executive MFA Lead-by-Example | Prose + 6-row `.re-rows` | verified |
| 2.3.3 (L479–502) | `obj-2-3` / `topic-2-3-awareness-programs` | Awareness definition, 5 purposes, continuous program, Awareness vs. Training vs. Education | Numbered purposes + 3-row comparison table | verified |
| 2.3.4 (L503–514) | `obj-2-3` / `topic-2-3-social-engineering-psychology` | Psychological manipulation targeting human element, IT admin pretext, 6 triggers (Trust, Fear, Urgency, Authority, Greed, Helpfulness) | Prose + 6-row trigger table | verified |
| 2.3.5 (L515–559) | `obj-2-3` / `topic-2-3-social-engineering-techniques` | All 11 techniques (Phishing/Bulk, Spear, Whaling, Vishing, Smishing, Pretexting, Tailgating, Piggybacking, Baiting, Shoulder Surfing, Dumpster Diving) + BEC + AI Deepfake Voice + "นิรันดร์" CFO 1.5M THB scenario | 11-row table + 2026 AI/Pretexting note + progressive `.re-example` | verified |
| 2.3.6 (L560–572) | `obj-2-3` / `topic-2-3-password-protection` | 7 user practices + 5 org duties, NIST SP 800-63B-4 (`>=15` / `>=8` scoped), Hashing + Salt + Cost vs. Encryption/Masking, MFA vs. Phishing-Resistant Auth (FIDO2/Passkeys caveats) | `.re-compare` (User vs. Org) + technical caveats list | verified |
| 2.4.1 (L579–589) | `obj-2-4` / `topic-2-4-measurement-rationale` | Continuous measurement/monitoring, 7 rationales, feedback loop | Prose + 7-row `.re-rows` | verified |
| 2.4.2 (L590–599) | `obj-2-4` / `topic-2-4-metrics-characteristics` | Defined measurable value, 5 core + 4 domain examples, 91/100 patch calc, 4 characteristics (Relevant, Measurable, Consistent, Meaningful) | Prose + 4-row domain table + 4-row `.re-rows` | verified |
| 2.4.3 (L600–618) | `obj-2-4` / `topic-2-4-mttd-mttr` | MTTD + `(10+20+30)/3 = 20 min` worked calc; MTTR = Respond (with multi-meaning & boundary caveat) | `.re-compare` + `.re-worked-example` | verified |
| 2.4.4 (L619–639) | `obj-2-4` / `topic-2-4-kpi-vs-kri` | KPI vs. KRI, 6 KRIs + AI Model Drift, phishing-report ambiguity & context caveats | `.re-compare` + compact table + blockquote caveat | verified |
| 2.4.5 (L640–646) | `obj-2-4` / `topic-2-4-dashboards` | Visual representation (Charts/Graphs/Tables/Trends), 5 displayed views, periodic vs. near-real-time refresh cadence caveat | Prose + `.re-example` with refresh-cadence takeaway | verified |
| 2.4.6 (L647–662) | `obj-2-4` / `topic-2-4-scorecards` | Actual vs. Target, exact 4-row sample table (`95%/91%`, `100%/97%`, `95%/98%`, `< 10 / 12`), directionality guidance | Prose + 4-row Scorecard table + reading rule | verified |
| 2.4.7 (L663–669) | `obj-2-4` / `topic-2-4-reports` | Formal detailed report, 7 contents incl. Recommended Actions, Dashboard vs. Scorecard vs. Report contrast | Prose + 7-row `.re-rows` + 3-col `.re-compare` | verified |
| 2.4.8 (L670–688) | `obj-2-4` / `topic-2-4-memory-aid` | 6-part memory aid (Measures vs. Communication, non-sequential), refresh cadence note, 6-row Exam Keyword Trigger Matrix + contextual caveat | `<figure class="re-figure">` `.re-compare` + 6-row table | verified |
| Review (L691–1017) | `domain-2-review` / `topic-2-review-scenarios` (+ `topic-2-4-review-scenarios`) | All 12 Concept Distinctions, all 17 Exam Traps, all 12 `:::scenario` practice cards | 12-row `.re-rows` + grouped 17 exam traps + 12 `:::scenario` blocks | verified |

---

## 4. Verification & Real Chrome Browser QA Evidence

### 4.1 Automated & Contract Verification
| Command | Result | Key Evidence |
|---|---|---|
| `node tools/verify-reading-edit-contract.mjs --domain=2` | **PASS** | `Domain 2: 34 unique navigation anchors and original source hashes verified` |
| `node --test tools/reading-edit-loader.test.mjs` | **2/2 PASS** | Independent edit cache & no fallback to original notes on fetch failure |
| `node tools/verify-reading-edit-browser.mjs --domain=2` | **PASS (12/12 states)** | Cold-start CLS `0.0027 < 0.1`; `article: 768`, `offset: 0`, `pageOverflow: 0`, `font: 16` across `1280×800`, `1440×900`, `1920×1080` × Light/Dark × Expanded/Collapsed; 0 console/network errors |
| `node tools/verify-reading-persistence.mjs` | **20/20 PASS** | Original Reading Notes persistence & deep links preserved |
| `node tools/verify-reading-notes-domain2.mjs` | **9/9 PASS** | Original Domain 2 Reading Notes structure, diagrams, scenarios preserved |
| `node --test tools/production-packaging.test.mjs` | **3/3 PASS** | Packaging integrity checks clean |
| `node --test tools/verify-delivery-headers.test.mjs` | **6/6 PASS** | CSP/delivery/caching header tests clean |
| `Get-FileHash -Algorithm SHA256` (3 original Domain 2 files) | **3/3 MATCH** | `reading/domain-2.md`, `domain-2.js`, `domain-2-scenarios.js` byte-identical |

*Pre-existing unrelated baseline disclosure:* `node tools/verify-social-metadata.mjs` returned `137/139` (`FAIL: visible home overview in initial HTML` in `index.html` / `dist/index.html`) due to concurrent shared-shell changes outside Agent 02's scope; Agent 02 did not modify `index.html` or `dist/`.

### 4.2 Real Chrome 25-State Desktop Matrix (Headless Chrome via CDP)
Tested all **25 states** (`1920×1080`, `1440×900`, `1366×768`, `1280×800`, `1280×720`, `1024×768` × Light/Dark × Sidebar Expanded/Collapsed + `200% zoom` at `720×450` CSS px):
- **Page-level horizontal overflow:** `0px` across all **25/25** states.
- **Article column width & centering:** `768px` centered (`offset: 0px`) across all standard desktop widths (`1280px`–`1920px` expanded & collapsed, plus `1024px` collapsed); cleanly fluid (`615px` at `1024px` expanded, `641px` at `200% zoom`) with `offset: 0px`.
- **Tables:** `0` overflowing tables across all `1280px`–`1920px` states (including GRC Frameworks, Risk Register, BC vs. DR, Backup Strategies, DR Site Tiers, DR Testing, Social Engineering, Scorecard, and Measurement Trigger Matrix). At narrow `1024px` expanded and `200% zoom`, the two 5-column DR tables scroll cleanly inside `.reading-table-wrapper` without page overflow.
- **Inline SVGs (`d2-grc-coordinated`, `d2-rto-rpo-timeline`, `d2-backup-chains`):** `720×245` / `720×245` / `720×270` at desktop, `0` clipped text labels, minimum rendered text box height `17px` at `>=1280px` and `14px` at `1024px`/200% zoom.
- **Zero leaks & errors:** `rawLeak: false` (including Markdown `**`, math `$$`, and HTML entity `&lt;`/`&gt;`/`&amp;` checks — one `&lt; 10` backtick entity caught visually in `07-scorecard-memory-light-1440.png` was fixed and re-verified), `0` console errors, `0` network errors.
- **Interactive & Isolation:** Sidebar anchor navigation, `sec_cert_reading_edit_progress_v1` reload persistence (`activeDomainAfterReload: "2"`), and original `#reading-notes` Domain 2 independence (`origHasOriginalDiag: true`) all verified.

### 4.3 Representative Visual Evidence (`artifacts/reading-edit/domain-2/`)
- `01-top-grc-light-1440.png` — 2.1.1 GRC Coordinated Diagram & Pillars (Light, 1440×900)
- `02-frameworks-risk-light-1440.png` — 2.1.4 GRC Frameworks 3-Column Table (Light, 1440×900)
- `03-bc-vs-dr-light-1440.png` — 2.2.5 BC vs. DR Scopes & Comparison Table (Light, 1440×900)
- `04-rto-rpo-timeline-light-1440.png` — 2.2.6 RTO/RPO Timeline SVG & Definitions (Light, 1440×900)
- `05-backup-chains-light-1440.png` — 2.2.7 Differential vs. Incremental Backup Chains SVG (Light, 1440×900)
- `06-social-eng-scenario-light-1440.png` — 2.3.5 Social Engineering Techniques Table (Light, 1440×900)
- `07-scorecard-memory-light-1440.png` — 2.4.6 Security Scorecard & Reading Rule (Light, 1440×900)
- `08-review-scenarios-light-1440.png` — Domain 2 Review 12 Concept Distinctions (Light, 1440×900)
- `09-grc-dark-1440.png` — 2.1.1 GRC Coordinated Diagram (Dark, 1440×900)
- `10-rto-rpo-dark-1440.png` — 2.2.6 RTO/RPO Timeline SVG with Theme Tokens (Dark, 1440×900)
- `11-rto-rpo-collapsed-1920-light.png` — 2.2.6 Centered 768px Column, Collapsed Sidebar (Light, 1920×1080)
- `12-memory-aid-dark-1366.png` — 2.4.8 6-Part Measurement Memory Aid (Dark, 1366×768)

---

## 5. Shared Infrastructure Dependencies & Known Limitations

- **Zero shared files modified by Agent 02.** All work stayed strictly inside Domain 2 owned paths.
- **Parser & CSS notes for Shared Infrastructure Owner (Non-blocking):**
  1. `js/core/markdown-parser.js` `VALID_HTML_TAG_REGEX` passes structural HTML and `<svg>`, `<g>`, `<path>`, `<circle>`, `<rect>`, `<line>`, `<polyline>`, `<polygon>`, `<text>`, while `<defs>`, `<marker>`, `<tspan>` are not included. Domain 2 inline SVGs therefore use `<polygon>` arrowheads and separate `<text>` nodes cleanly.
  2. `css/reading-edit.css` currently applies `16px` body / `15px` table font size (matching `verify-reading-edit-browser.mjs` assertion `font === 16`), whereas the initial design spec suggested `~17px` body. Agent 02 deferred to the shared stylesheet owner rather than overriding typography locally.
  3. Because `markdown-parser.js` triggers `.reading-table-grc-frameworks` (`min-width: 780px`) when a table header contains both `Framework / Standard` and `คำจำสั้นสำหรับสอบ`, Topic 2.1.4 uses a 3-column summary table (`Framework / Standard | จุดเน้นหลัก (Core Focus) | คีย์เวิร์ดจำสอบ (Exam Cue)`) to avoid desktop horizontal scroll inside `768px`.

---

## 6. Domain 2 Handoff Notes (Reusable Presentation Patterns)

Future domain editors and reviewers can reuse the patterns validated in Domain 2:
1. **Non-Sequential Governance Relationships (`2.1.1`, `2.4.8`):** Use dashed coordination lines or 2-column `.re-compare` groupings inside `<figure class="re-figure">` instead of directional arrows whenever concepts operate concurrently rather than chronologically.
2. **Example-First Reference Tables (`2.1.6`):** Present one concrete, readable record (`.re-example` + `.re-rows`) before introducing a 12-field reference table so learners understand how fields connect before memorizing field definitions.
3. **Theme-Calibrated `720px` Inline SVGs (`2.1.1`, `2.2.6`, `2.2.7`):** Author inline SVGs at `viewBox="0 0 720 H"` (`H <= 270`) using `var(--blue)`, `var(--green)`, `var(--red)`, `var(--text)`, `var(--text-muted)`, `var(--panel-2)`, `var(--line)`, `14px–16px` text, and `<polygon>` arrowheads for 1:1 crisp rendering and WCAG contrast in both Light and Dark themes without modifying shared CSS/parser code.
4. **Split Responsibility Scenarios (`2.2.5`, `2.2.7`, `2.3.6`):** Use `.re-compare` inside `.re-example` to contrast paired operational roles (BCP vs. DRP in the flood scenario; Incremental vs. Differential in the corrupted-tape case; Hot vs. Cold in the Hospital EHR vs. Billing Archive case; User vs. Org password responsibilities) with `.re-status.is-allowed` / `.is-denied` cues.
5. **Backtick Entity Rule:** Inside Markdown inline code spans (`` `...` ``), always write literal `<` / `>` (e.g., `` `< 10` ``) rather than HTML entities (`&lt;`), because `parseInline` escapes code spans automatically.
6. **Production Packaging Note:** Before deployment, the build/release owner should run `node tools/build-production.mjs` so the updated `content/isc2-cc-2026/reading-edit/domain-2.md` is copied into `dist/`. Human acceptance remains pending.
## Isolated editorial transformation addendum

The BC/DR lab uses the full existing 2.2.5 topic as its comparison. See the [source-to-destination map and Chrome evidence](semantic-transformation-evaluation.md). The production topic and its coverage status are separate from this candidate.

---

## 7. Objective 2.1 ChatGPT-Style Educational Transformation & Independent Review (2026-12-03)

- **Scope:** Production transformation of Objective `2.1` (`2.1.1`–`2.1.6`) in `content/isc2-cc-2026/reading-edit/domain-2.md` ONLY (Objectives `2.2`–`2.4`, `domain-2-review`, Domain 1, Original Reading Notes, and shared infrastructure untouched).
- **Terminology & Academic Qualification Corrections Documented (Original Read-Only Sources Unchanged):**
  1. **COBIT Naming (`2.1.4`):** Original `reading/domain-2.md` expanded COBIT as *"Control Objectives for Information Technologies"* (omitting *"and Related"*). `reading-edit/domain-2.md` now uses **COBIT** accurately as ISACA's standalone framework name while noting its historical expansion (*Control Objectives for Information and Related Technologies*).
  2. **Residual Risk Qualification (`2.1.6`):** Replaced the unqualified absolute claim (*"ความเสี่ยงไม่สามารถลดลงเป็นศูนย์ได้"*) with an academically qualified explanation aligned with `DOMAIN 2.txt` and `D2 surm.md`: under **Mitigation** (continuing an activity with controls), residual risk practically cannot be reduced to zero and must be evaluated against risk appetite, whereas only **Avoidance** eliminates a specific activity's risk.
- **5 Adaptive Inline SVGs Added/Refined in `obj-2-1` (Parser-Safe, Theme-Aware, Zero Clipped/Overlapping Labels):**
  - `d2-grc-coordinated` (`720×278`, `13px–16.5px`) — Coordinated GRC pillars with semantic outline icons & dashed non-sequential connectors.
  - `d2-grc-silo-to-integrated` (`720×288`, `12px–15.5px`) — Organizational transformation from Siloed Approach to Integrated GRC.
  - `d2-nist-csf2-govern` (`720×286`, `13px–16.5px`) — NIST CSF 2.0 cross-cutting `Govern` foundation guiding `Identify`, `Protect`, `Detect`, `Respond`, `Recover` via open gutter connectors.
  - `d2-grc-platform-hub` (`720×326`, `12.5px–16px`) — Departmental records converging into Centralized GRC Platform + 6 capabilities.
  - `d2-risk-register-record` (`720×406`, `12px–21px`) — Structured 12-field Ransomware Risk Register record highlighting `CRITICAL` Inherent Risk (`21px`) → `Mitigation (4 Controls)` → dashed `LOW – MEDIUM` Expected Residual Risk (`19px`).
- **Independent `$educational-content-reviewer` Pass (`85ca58f8-7a67-46ec-ab33-bb87be38f680`):**
  - Initial verdict: `NEEDS REVISION` (`0 P0`, `2 P1`, `4 P2`).
  - **All findings resolved inline and re-verified:**
    - `P1-1`: Added explicit inline definition of **Inherent Risk** in `2.1.6` intro, caption, and `Risk Rating` table row.
    - `P1-2`: Recaptured `after-2-1-6-risk-register-light.png` & `dark.png` accurately scrolled to `#topic-2-1-risk-register`, plus added `focused-2-1-4-table-and-classification-light.png` and `focused-2-1-6-fields-and-shadow-ai-light.png`.
    - `P2-1`: Aligned `"ตัวอย่างจำลองการทำงาน"` (`2.1.5`) and `"ตัวอย่างระเบียน"` (`2.1.6`) with `Illustrative / Synthetic` labels.
    - `P2-2`: Removed premature `(15 Departments)` from `2.1.5` SVG header and added accurate NIST CSF 2.0 backup category (`PR.DS` Data/Backups) alongside `PR.AA` and `PR.IR` with brief glosses.
    - `P2-3`: Moved the dense `2.1.6` SVG footnote cleanly into `<figcaption>` for airy bottom margin (`720×406`).
    - `P2-4`: Synced this coverage report and `implementation-tracker.md` Objective `2.1` rows.
- **Visual Evidence (`artifacts/reading-edit/domain-2/obj-2-1/`):**
  - Before (`6` captures): `before/before-2-1-1-grc-foundations.png` through `before/before-2-1-6-risk-register.png`.
  - After (`16` captures): Light & Dark captures for Topics `2.1.1`–`2.1.6`, plus focused captures for `2.1.4` table/classification, `2.1.5` illustrative GRC record, `2.1.6` owner comparison & Shadow AI, `1024×800` narrow desktop, and `520×800` mobile width.
- **Status:** Objective `2.1` (`2.1.1`–`2.1.6`) updated to `Ready for human acceptance`. Stopped before Objective `2.2` pending human acceptance.

