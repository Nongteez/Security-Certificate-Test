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
| 2.2.1 (L163–179) | `obj-2-2` / `topic-2-2-bc-foundations` | BC = keep business running, 5-element non-sequential ecosystem, alternate office/remote example, all 8 disruption types | `d2-bc-ecosystem` + `d2-bc-office-continuity` + `d2-bc-disruptions` (distinct semantic icons) | verified |
| 2.2.2 (L180–191) | `obj-2-2` / `topic-2-2-bcp-components` | BC (capability) vs. BCP (written plan), all 8 independent BCP elements (non-sequential caveat) | Illustrative BCP Operational Blueprint `.re-example` + 8-icon reference table | verified |
| 2.2.3 (L192–201) | `obj-2-2` / `topic-2-2-bia` | BIA as Business-IT bridge, 5 impact categories, 4 outputs, $RTO \le MTD$ & $RTO \gt MTD$, MTD ceiling & non-inevitable failure caveat, MTD ≠ direct RPO formula, BIA ≠ Risk Assessment | `d2-bia-bridge` + 4-row icon impact breakdown + `d2-bia-mtd-rto-bar` + icon-led BIA vs. Risk `.re-compare` | verified |
| 2.2.4 (L202–211) | `obj-2-2` / `topic-2-2-dr-it-scope` | DR IT-focused scope (6 components), pre-incident off-site backup/replication, 5 DR values, GDPR/HIPAA non-uniformity caveat | `d2-dr-architecture` (`72px` gutters, 6 IT icons) + 5-icon `.re-rows` (Scales of Justice on Compliance) | verified |
| 2.2.5 (L212–249) | `obj-2-2` / `topic-2-2-bc-vs-dr` | BC vs. DR (`DR ⊂ BC` + conceptual/coordination caveats), 6-row comparison table, 1.5m Flash Flood banking scenario (300 WFH, Alt Call Center, Manual, 3h Cloud DRP, 2-week HQ closure) | `d2-bc-dr-scope` + 6-row table + `d2-flood-parallel` (semantic icons & clear 3h vs. 2w distinction) | verified |
| 2.2.6 (L250–325) | `obj-2-2` / `topic-2-2-rto-rpo` | 16:30/17:00/18:00 true 1:2 timeline + assumptions/target caveats, RPO/RTO/WRT/MTD defs, `MTD >= RTO + WRT` + overlap/survival caveats, 14:00 E-Commerce worked case (`2h`/2,000 orders, `3.5h` vs `4h`, `0.5h` WRT, `4.0h <= 5h`) | `d2-rto-rpo-timeline` + 4-icon `.re-rows` + KaTeX formula + `d2-ecom-timeline` + interactive `recovery-metrics-sim` | verified |
| 2.2.7 (L326–428) | `obj-2-2` / `topic-2-2-drp-sites` | Full/Diff/Incr + Archive Bit caveat + 3-2-1/Immutable/Air-gapped + Backup ≠ Restore; Thu 15:00 Ransomware Tue CRC error; Hot/Warm/Cold/Cloud DR + caveats; Hospital EHR (`~15m` caveat) vs. Billing Archive; Redundancy ≠ Backup, Failover, Failback validation | `d2-backup-accumulation` + table + `d2-backup-chains` + `backup-strategy-sim` (Full/Diff/Incr) + `d2-dr-sites-visual` + table + `d2-hospital-bia-sites` + `failover-state-sim` (3-check Failback) + 4-icon `.re-rows` | verified |
| 2.2.8 (L429–455) | `obj-2-2` / `topic-2-2-dr-testing` | Real plan failure causes, 3 goals, 5 test levels (qualitative), non-mandatory sequence caveat, Senior Management Risk Approval + scope, Synthetic DR Exercise Report (`DR-EX-SYNTHETIC-01`) | 5-icon table + warning governance blockquote + `d2-parallel-vs-cutover` + styled `.reading-table` `.re-example` | verified |
| 2.3.1 (L462–469) | `obj-2-3` / `topic-2-3-security-culture` | Shared responsibility (non-identical duties & specialist accountability caveats), all 6 cultural behaviors (5 icon groups), SOC suspicious-email reporting, Awareness vs. Culture (single-action caveat) | `d2-shared-responsibility` + 5-icon `.re-rows` + Awareness vs. Culture `.re-compare` + blockquote caveat | verified |
| 2.3.2 (L470–478) | `obj-2-3` / `topic-2-3-security-leadership` | Tone at the Top (non-guarantee caveat), all 6 leadership duties (incl. #6 responsibilities understood), Executive MFA Lead-by-Example (CEO/CFO/IT/Employee), Punitive vs. Blameless Reporting + deliberate-misconduct accountability caveat | `d2-leadership-influence` + 6-icon `.re-rows` + `.re-policy-strip` MFA example + Punitive vs. Blameless `.re-compare` | verified |
| 2.3.3 (L479–502) | `obj-2-3` / `topic-2-3-awareness-programs` | Awareness definition, all 5 objectives, continuous non-sequential program (Onboarding, Annual Refresher, Phishing Sims, Role-Specific), Awareness vs. Training vs. Education (non-ladder, overlapping audiences) | 5-icon `.re-rows` + `d2-continuous-awareness` + 3 spaced `.re-concept-group` sections + interactive `ate-classifier-sim` | verified |
| 2.3.4 (L503–514) | `obj-2-3` / `topic-2-3-social-engineering-psychology` | Psychological manipulation targeting Human Element, unauthorized disclosure/unintended actions, fake IT Admin example, all 6 triggers (Trust, Fear, Urgency, Authority, Greed, Helpfulness) + compound-trigger caveat | `d2-human-element-interaction` + 6 independent spaced `.re-concept-group` sections with distinct `28px` semantic icons | verified |
| 2.3.5 (L515–559) | `obj-2-3` / `topic-2-3-social-engineering-techniques` | All 11 techniques (Phishing/Bulk, Spear, Whaling, Vishing, Smishing, Pretexting, Tailgating, Piggybacking, Baiting, Shoulder Surfing, Dumpster Diving) + taxonomy/channel/Pretexting orthogonal dims + Tailgating/Piggybacking overlap caveat + BEC + AI Voice Cloning + Niran Friday 16:30 / 1.5M THB case | `d2-phishing-taxonomy`, `d2-pretexting-dimension`, `d2-tailgating-vs-piggybacking`, `d2-ai-voice-call` + channel/physical icon rows + 11-row index + RFC 2606 `.re-email-artifact` + `bec-redflags-sim` + `bec-decision-sim` + collapsed `<details class="re-self-check">` outcome | verified |
| 2.3.6 (L560–572) | `obj-2-3` / `topic-2-3-password-protection` | 7 user practices + 5 org controls (unusual activity caveat), NIST SP 800-63B-4 (`>=15` / `>=8` floor scoped), Salted Adaptive Hashing vs. Encryption/Masking + Synthetic Credential Store, MFA categories (`Password + PIN ≠ MFA`), Traditional MFA limits (AiTM vs. Fatigue), FIDO2/WebAuthn Origin & RP ID binding, 3 Remaining Risks | Icon `.re-compare` + `d2-nist-password-length`, `d2-password-storage-flow`, `d2-webauthn-origin-flow` + accessible Synthetic Credential Store + comparison table + `mfa-factor-sim` + `origin-bound-sim` + 3 Remaining Risk icon rows | verified |
| 2.4.1 (L579–589) | `obj-2-4` / `topic-2-4-measurement-rationale` | Controls ≠ effectiveness, all 7 measurement rationales w/ practical examples, 6-step Continuous Improvement Cycle w/ feedback loop & non-guarantee caveat | 7 icon-led `.re-rows` + cyclical SVG `d2-improvement-cycle` | verified |
| 2.4.2 (L590–599) | `obj-2-4` / `topic-2-4-metrics-characteristics` | Defined measurable value, 4 forms (Count/Percentage/Ratio/Average), 4 domain examples, `91/100 = 91%` worked calc + denominator/scope caveat, 4 characteristics (Relevant, Measurable, Consistent [Scope/Cut-off/Method], Meaningful) w/ Weak vs. Improved, Same Data Different Audience | `.re-metric-strip` + table + KaTeX calc + 100-unit `d2-patch-100-grid` + 4 `.re-concept-group` + Engineer vs. Executive `.re-compare` | verified |
| 2.4.3 (L600–618) | `obj-2-4` / `topic-2-4-mttd-mttr` | MTTD + `(10+20+30)/3 = 20 min` worked calc vs. strict `< 60 min` + hidden-outlier caveat; MTTR = Respond (with multi-meaning Remediate/Repair/Restore/Resolve boundary caveat); single-incident TTD/TTR vs. multi-incident Mean | `.re-compare` + `d2-mttd-mttr-timeline` + accessible Synthetic Timestamp Log + KaTeX formula + interactive `mttd-calc-sim` (strict `< 60`) | verified |
| 2.4.4 (L619–639) | `obj-2-4` / `topic-2-4-kpi-vs-kri` | Purpose-driven KPI vs. KRI, 15-day Vuln SLA KPI (`91%` vs `≥ 95%`, distinct from server Patch Compliance) vs. Critical Backlog KRI (`12` crossing `< 10`), all 7 KRIs incl. `AI Model Drift`, same-data KPI/KRI dual perspective (`3` privileged accounts), Phishing Reports dual-cause caveat | `.re-compare` + `d2-kpi-vs-kri-charts` + 7-icon `.re-rows` + interactive `kpi-kri-lens-sim` + `d2-phishing-reports-trend` + summary table | verified |
| 2.4.5 (L640–646) | `obj-2-4` / `topic-2-4-dashboards` | Visual representation, realistic reconciled SOC Dashboard (`48` incidents = `36/12`; `W1:10..W4:11`; `12/28/45` vulns; `76→91%` patch trend; period vs. snapshot; Last Updated Timestamp), monitoring ≠ security caveat, Periodic vs. Near Real-Time Refresh Cadence (no universal threshold + delay caveat) | Interactive `soc-dashboard-sim` (Monthly/Weekly + 3 proportional SVG charts) + 4-point interpretation + interactive `refresh-cadence-sim` | verified |
| 2.4.6 (L647–662) | `obj-2-4` / `topic-2-4-scorecards` | Actual vs. Target, exact 4-row Scorecard (`91%/≥95%`, `97%/100%`, `98%/≥95%`, `12/<10`) w/ non-color statuses, Percentage Points vs. Percentage Change (`-4 pp` vs `-4.21%`), Direction of Improvement + MTTR speed ≠ quality caveat | Accessible Scorecard table + pp blockquote + Direction `.re-compare` + interactive 2×2 `scorecard-sim` (`9` pass / `10` fail + non-security-score disclaimer) | verified |
| 2.4.7 (L663–669) | `obj-2-4` / `topic-2-4-reports` | Formal report for Executives/Board/Auditors/Regulators, all 7 contents, realistic Northstar Executive Report (facts vs. explanations vs. actions/owners/deadlines; internal gap ≠ legal breach; 3-incident sample vs. 48-incident pop), `91%` across Dashboard/Scorecard/Report | 7-icon `.re-rows` + embedded `.re-report-doc` w/ accessible Actions table + 3-tool `.re-compare` | verified |
| 2.4.8 (L670–688) | `obj-2-4` / `topic-2-4-memory-aid` | 6-part memory aid (Measures: Metric encompassing KPI/KRI vs. Communication: Dashboard/Scorecard/Report; non-sequential many-to-many), refresh cadence & metric reminders, Exam Keyword Trigger Matrix + contextual caveat, 6 scenario checks | `d2-measurement-memory-map` + 6-row table + caveat blockquote + interactive 6-question `measurement-quiz-sim` (isolated from Quiz) | verified |
| Review (L691–1017) | `domain-2-review` / `topic-2-review-scenarios` (+ `topic-2-4-review-scenarios`) | Non-sequential Domain 2 Knowledge Overview, Objectives 2.1–2.4 recaps, all 12 Concept Distinctions (4 accessible tables), Fictional Meridian Logistics Ransomware 4-lens scenario, 3-question exam mindset + all 17 filterable Exam Traps, all 12 original Review Scenarios (shared 12-question interactive quiz) + 4-item Cross-Objective Synthesis Check (shared 4-question interactive quiz) | `d2-review-system-map` + 4-icon `.re-rows` + 4 accessible distinction tables + `d2-review-ransomware-lenses` + shared `[data-reading-keywords]` 17-trap filter + shared `[data-reading-quiz="domain2-review"]` (12 scenarios) & `[data-reading-quiz="domain2-synthesis"]` (4 cross-objective scenarios) via `reading-review.js` | verified (Pass 2 Ready for human acceptance) |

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

---

## 8. Objective 2.2 Educational Transformation, Simulators & Independent Review (2026-12-05)

- **Scope:** Resumed and completed production transformation of Objective `2.2` (`2.2.1`–`2.2.8`) following resolution of the P0 shared Markdown parser freeze ([domain-2-freeze-remediation.md](domain-2-freeze-remediation.md)). Objectives `2.1`, `2.3`, `2.4`, `domain-2-review`, Domain 1, Domains 3–5, `js/core/markdown-parser.js`, and all original read-only sources preserved untouched.
- **Visuals, Semantic Icons, Spacing & Interactive Simulators:**
  - `16` parser-safe, theme-aware SVGs (`minRenderedPx >= 12.0px`, `clippedCount: 0`) + `89` semantic outline icons (`aria-hidden="true"`).
  - `#obj-2-2`-scoped semantic vertical rhythm (`h3: 44px/12px`, `h4: 30px/10px`, `h5: 26px/10px`, media/examples/simulators: `24px`, `.re-rows: 16px 24px`, `12px` icon-to-text gap).
  - `3` interactive accessible simulators verified in Light & Dark modes and via live keyboard (`ArrowRight` + `Enter`): `recovery-metrics-sim` (`2.2.6`), `backup-strategy-sim` with Full/Diff/Incr + `Backup ≠ Restore` (`2.2.7A`), and `failover-state-sim` with 3-step Pre-Failback checklist (`2.2.7C`).
- **3-Pass Independent `$educational-content-reviewer` Audit (`18210cfe-ea94-4e49-b819-074aa1e434b7`):**
  - Resolved all findings inline (`P0-1` `d2-dr-architecture` gutter clipping, `P0-2` `$RTO \gt MTD$` KaTeX parse error, `P1-1` `ศูนย์ข้อมูลหาย` Thai correction, `P1-2` Compliance Scales icon, `P1-3` 6 newly captured visuals + `d2-flood-parallel` line width, `P1-4` Failover capture state, `P2-1..4`, `P3-1`).
  - Final Pass 3 Verdict: **`READY FOR HUMAN ACCEPTANCE`** (`0` P0, `0` P1). See [objective-2-2-transformation.md](objective-2-2-transformation.md) and [objective-2-2-independent-review.md](objective-2-2-independent-review.md).
- **Evidence (`artifacts/reading-edit/domain-2/obj-2-2/after/`):** 35 Chrome PNGs (all 8 topics Light/Dark, all focused diagrams, all 3 simulators Light/Dark, narrow `1024px`, `200%` reflow `720px`, `520px`) + `obj-2-2-chrome-metrics.json` (`katexCount: 4`, `katexErrorCount: 0`, `rawLeak: false`, `overflow: 0`, `consoleErrorCount: 0`).
- **Status:** Objective `2.2` (`2.2.1`–`2.2.8`) updated to `Ready for human acceptance`. Stopped before Objective `2.3` pending explicit human visual and academic acceptance.

---

## 9. Objective 2.3 High-Fidelity Educational & Technical Transformation & Independent Review (2026-12-05)

- **Scope:** Production transformation of Objective `2.3` (`2.3.1`–`2.3.6`) in `content/isc2-cc-2026/reading-edit/domain-2.md` (+ `#obj-2-3`-scoped CSS in `css/reading-edit.css` and 5 interactive widgets inside `mountInteractiveWidgets()` in `js/ui/screen-reading-edit.js`). Objectives `2.1`, `2.2`, `2.4`, `domain-2-review`, `js/core/markdown-parser.js`, Domain 1, Domains 3–5, and all read-only sources preserved untouched.
- **Visuals, Semantic Icons, Spacing & Interactive Learning:**
  - `11` bespoke parser-safe, theme-aware SVGs (`minRenderedPx >= 12.0px`, `clipped: []`) + `62` concept-matched Lucide-style outline icons (`aria-hidden="true"`).
  - `#obj-2-3`-scoped semantic vertical rhythm (`h3: 44px/12px`, `h4:not(.re-sim-title): 30px/10px`, `.re-concept-group: 24px`, `.re-icon-row` `12px` gap, zero inline `style=` attributes).
  - `5` accessible interactive exercises verified in Chrome with live keyboard `Enter` focus retention (`ateFocusKept`/`rfFocusKept`/`decFocusKept`/`mfaFocusKept` all `true`): `ate-classifier-sim` (`2.3.3`), `bec-redflags-sim` & `bec-decision-sim` (`2.3.5`), `mfa-factor-sim` & `origin-bound-sim` (`2.3.6`).
- **2-Pass Independent `$educational-content-reviewer` Audit (`069560f7-df6c-4cb3-ac66-4c7f904d1ced`):**
  - Resolved all `4` `P1` and `6` `P2` findings inline (`P1-1` `2.3.6` `h3→h4` hierarchy, `P1-2` Synthetic Credential Store `role="region" tabindex="0"` + `scope="col"`, `P1-3` live keyboard focus retention in Widgets 4–7, `P1-4` collapsed `<details class="re-self-check">` around BEC outcome banner, plus `P2-1..6`).
  - Final Pass 2 Verdict: **`READY FOR HUMAN ACCEPTANCE`** (`16/16` dimensions PASS, `0` P0, `0` P1, `0` P2). See [objective-2-3-transformation.md](objective-2-3-transformation.md) and [objective-2-3-independent-review.md](objective-2-3-independent-review.md).
- **Evidence (`artifacts/reading-edit/domain-2/obj-2-3/`):** `6` before PNGs + `39` after Chrome PNGs + `obj-2-3-chrome-metrics.json` (`headingSkips: []`, `katexCount: 0`, `rawLeaks: []`, `overflow: 0` across `1920`/`1024`/`720` reflow/`520`, `0` console/page/network errors); full regression PASS (`12/12` parser/loader tests, `20/20` persistence tests, `12/12` Domain 2 Chrome states, `19`-objective / `124`-topic cross-domain navigation).
- **Status:** Objective `2.3` (`2.3.1`–`2.3.6`) updated to `Ready for human acceptance`. Stopped before Objective `2.4` pending explicit human visual and academic acceptance.

---

## 10. Objective 2.4 Educational Transformation, Analytics & Independent Review (2026-12-05)

- **Scope:** Production transformation of Objective `2.4` (`2.4.1`–`2.4.8`) in `content/isc2-cc-2026/reading-edit/domain-2.md` (+ `#obj-2-4`-scoped CSS in `css/reading-edit.css` and 6 interactive analytics widgets inside `mountInteractiveWidgets()` in `js/ui/screen-reading-edit.js`). Objectives `2.1`, `2.2`, `2.3`, `domain-2-review`, `js/core/markdown-parser.js`, Domain 1, Domains 3–5, and all read-only sources preserved untouched.
- **Unified Dataset, Visuals, Semantic Icons & Interactive Learning:**
  - Reconciled fictional dataset **Northstar Retail Group (`northstar-retail.example`, Nov 2026)** across all 8 topics (`91/100` Patch Compliance, `48` incidents = `36/12` and `W1:10..W4:11`, `12/28/45` vulns, `3` privileged accounts without MFA, `18→54` phishing reports, separate 3-incident `10/20/30 → 20 min` MTTD sample).
  - `10` rendered proportional SVG diagrams/charts (`minRenderedPx >= 12.0px`, `clipped: []`), `42` decorative outline icons (`aria-hidden="true"`), `3` verified KaTeX formulas (`katexErrors: []`), formal embedded Executive Cybersecurity Report (`.re-report-doc`), and `6` accessible interactive components (`mttd-calc-sim`, `kpi-kri-lens-sim`, `soc-dashboard-sim`, `refresh-cadence-sim`, `scorecard-sim`, `measurement-quiz-sim`).
- **2-Pass Independent `$educational-content-reviewer` Audit (`001ef51d-9f8b-4954-87a8-ee6b007ff584`):**
  - Resolved `P1-1` (`d2-measurement-memory-map` inner subtitle border crossing), `P2-2` (`24–30 Nov 2026` weekly calendar day labels), and `P3-1`–`P3-3` inline; `P2-1` (6-column desktop scroll on keyboard-focusable timestamp table) partially mitigated and disclosed transparently as non-blocking.
  - Final Pass 2 Verdict: **`READY FOR HUMAN ACCEPTANCE`** (`16/16` dimensions PASS, `0` P0, `0` P1). See [objective-2-4-transformation.md](objective-2-4-transformation.md) and [objective-2-4-independent-review.md](objective-2-4-independent-review.md).
- **Evidence (`artifacts/reading-edit/domain-2/obj-2-4/`):** `8` before PNGs + `41` after Chrome PNGs + `obj-2-4-chrome-metrics.json` (local WOFF2 fonts verified with Google Fonts CDNs blocked, `14/14` boundary & focus retention checks `true`, `overflow: 0`, `0` console/page/network errors); full regressions PASS (`12/12` parser/loader, `20/20` persistence, `9/9` original Domain 2, `12/12` Domain 2 Chrome states, `19`-objective / `124`-topic cross-domain navigation).
- **Status:** Objective `2.4` (`2.4.1`–`2.4.8`) updated to `Ready for human acceptance`. Stopped pending explicit human visual and academic acceptance before Final Domain 2 Audit.

