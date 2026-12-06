# Objective 5.4 — Understand Asset Protection: Educational Transformation Report

- **Status:** **OBJECTIVE 5.4 — READY FOR HUMAN ACCEPTANCE** *(Pass 2 Independent Review Verdict: `READY FOR HUMAN ACCEPTANCE`; human owner acceptance remains pending before rollout or publication)*
- **Certification / Module:** ISC2 CC 2026 — Reading Note (Edit), Domain 5: Security Operations
- **Destination:** `content/isc2-cc-2026/reading-edit/domain-5.md` (`#obj-5-4`)
- **Read-Only Sources (Verified Unmodified):** `ISC2 Update 2026/Domain 5/D5 sum.md` (Part 4, L671–850), `ISC2 Update 2026/Domain 5/Domain 5.md` (Sections 8–11, L526–740), `content/isc2-cc-2026/reading/domain-5.md` (L1035–1311), official ISC2 CC 2026 Exam Outline.

---

## 1. Educational Direction & Scope Coverage

Objective 5.4 is structured around **Secure Asset Lifecycle & Change Governance**, progressing across all 5 topics without modifying Original Reading Notes, Objectives 5.1/5.2/5.3/5.5, standalone Quiz, Question Banks, Learning Slides, or Vocabulary:

| Topic | Anchor ID | Primary Educational Transformation | Key Visual / Interactive Assets |
| :--- | :--- | :--- | :--- |
| **5.4.1** Asset Lifecycle Management (ALM) | `topic-5-4-asset-lifecycle-management` | Covers broad asset scope (hardware, software, cloud/SaaS, data, virtual/container, OT/IoT, credentials, Shadow IT); clarifies non-linear lifecycle with concurrent `Maintain ⇄ Monitor`, `Retire` vs. `Dispose` distinction, cross-team governance ownership, and link to NIST SP 800-88 Rev. 2 in Objective 5.1.4 | Interactive `ap-alm-explorer` (6 stages + concurrent `Maintain ⇄ Monitor` SVG + Asset Inventory Example + Reset) |
| **5.4.2** End of Life (EOL) / End of Support (EOS) Risks & Compensating Controls *(Highlight #1)* | `topic-5-4-eol-eos-compensating-controls` | Distinguishes `EOL`, `EOS`, `EoS` (`End of Sale`), and `EOSL` (`End of Service Life`) as vendor-specific milestones; clarifies why unsupported systems become high-risk targets without implying guaranteed compromise; teaches exposure-reduction compensating controls alongside Risk Ownership, periodic review, and migration/decommissioning | Interactive `ap-legacy-protection` (`LEGACY-01`, all `16/16` independent 4-control combinations, `Apply All`, `Reset`, separate `Monitoring Zone: SIEM / Collector`, permanent `The underlying vulnerability remains.` banner, zero fabricated risk score) |
| **5.4.3** Configuration Management, Baselines & Drift *(Highlight #2)* | `topic-5-4-configuration-management-baselines` | Separates External Reference Guidance (`CIS Benchmarks`, `DISA STIGs`, `NIST SP 800-128`, vendor settings) from Approved Organizational Baselines; updates password-policy example to **NIST SP 800-63B Rev. 4**; teaches sudden & gradual Drift causes (unauthorized, human error, un-updated approved changes, documented exceptions) and Actual State vs. Last-Verified/Stale Scan state | Static `#d54-baseline-svg` (wrapped in focusable `.re-ap-fig-scroll`), interactive `ap-config-drift` (coherent Ubuntu Linux `SRV-APP-01`, `Simulate Change → Scan → Review Drift → Authorized Remediate & Verify`, bounded `4/6` & `6/6` check ratios), shared bilingual quiz `d54-asset-eol-drift-check` (4 Qs) |
| **5.4.4** The 5-Step Patch Management Process *(Highlight #3)* | `topic-5-4-patch-management-process` | Distinguishes **Patch Management** from broader **Vulnerability Management** (**NIST SP 800-40 Rev. 4**); frames the 5-step process as a continuous teaching cycle with emergency/zero-day paths; contrasts CVSS-only vs. Contextual Risk-Based Prioritization (`Exposure`, `Exploitability / KEV`, `Asset Criticality`, `Compensating Controls`); models safe staging validation and production rollback (restoring availability while flagging `VULNERABLE`) | Interactive `ap-patch-lifecycle` (5 steps + expected outputs), `ap-patch-priority` (synthetic CVSS-only `9.8 → 8.1 → 7.5` vs. Risk-Based `VPN 8.1 → Internal App 7.5 → Isolated Lab 9.8`), `ap-patch-deploy` (`v2.4.0 → v2.4.1`, all 3 scenarios: Success, Staging Fail blocks Prod, Prod Fail Rollback) |
| **5.4.5** The 7-Step Change Management Process & CAB *(Highlight #4)* | `topic-5-4-change-management-process` | Covers **Standard / Normal / Emergency** changes; clarifies `CAB` advises on Risk/Impact while formal **Change Authority** approves/rejects (CAB does not hold unilateral technical execution); teaches mandatory post-implementation documentation & baseline updates to prevent future false-positive drift; models RFC review with post-edit invalidation | Static `#d54-change-workflow-svg`, `#d54-cab-svg`, `#d54-baseline-update-svg` (all 3 in focusable `.re-ap-fig-scroll`), interactive `ap-rfc-cab` (`RFC-2026-0042` `10.10.20.0/24 → 10.20.30.10 TCP/443`, Pending / Revision Required / Illustrative Review Passed / Post-Edit Invalidation), shared bilingual quiz `d54-patch-change-check` (5 Qs) |

### Design Candidates Implemented, Reused & Consolidated
- **Implemented in modular `js/ui/components/reading-asset-widgets.js` (7 widgets):** `ap-alm-explorer`, `ap-legacy-protection`, `ap-config-drift`, `ap-patch-lifecycle`, `ap-patch-priority`, `ap-patch-deploy`, `ap-rfc-cab`.
- **Static informative parser-safe SVGs in `content/isc2-cc-2026/reading-edit/domain-5.md` (4 figures):** `#d54-baseline-svg`, `#d54-change-workflow-svg`, `#d54-cab-svg`, `#d54-baseline-update-svg` (zero disallowed SVG tags; all wrapped in keyboard-focusable `.re-ap-fig-scroll`).
- **Reused without duplication:**
  - Shared bilingual educational quiz engine (`js/ui/components/reading-review.js` + `css/reading-review.css`) reused for both `d54-asset-eol-drift-check` (4 Qs, 16 options) and `d54-patch-change-check` (5 Qs, 20 options) with complete Thai translations and zero answer leakage.
  - Asset Inventory Example integrated cleanly inside `ap-alm-explorer`; cross-referenced Objective 5.1.4 (NIST SP 800-88 Rev. 2 sanitization) and Objective 5.2 (SIEM telemetry correlation) rather than duplicating widgets.
- **Omitted intentionally:** No fabricated risk-score meter or percentage in `ap-legacy-protection`, no invented composite risk formula in `ap-patch-priority`, and no separate standalone Asset Inventory / Shadow IT simulator beyond `ap-alm-explorer` to avoid clutter.

---

## 2. Academic Accuracy Corrections & Authoritative References

All **21 / 21** academic review candidates were independently verified against primary references (**NIST SP 800-40 Rev. 4**, **NIST SP 800-63B Rev. 4**, **NIST SP 800-128**, **NIST SP 800-88 Rev. 2**, **FIRST CVSS**, **CISA KEV**, **ITIL 4 Change Enablement**, **ISC2 CC 2026 Exam Outline**) and resolved inline in Markdown prose and interactive widgets without modifying original source files:

| # | Topic | Original Source Claim / Issue | Corrected Explanation | Authoritative Reference |
| :---: | :---: | :--- | :--- | :--- |
| 1–3 | 5.4.1 | Linear 6-stage ALM framing; narrow physical-only view; single-owner assumption; blurred Retire/Dispose | Non-linear lifecycle with concurrent `Maintain ⇄ Monitor`; broad asset types + Shadow IT; shared governance across IT/Asset Owners/Security/Procurement; explicit `Retire` vs. `Dispose` distinction + NIST SP 800-88 Rev. 2 cross-reference | NIST SP 800-88 Rev. 2; ISC2 CC 2026 |
| 4–6 | 5.4.2 | Treated EOL/EOS uniformly; implied guaranteed exploitation; conflated `EoS` and `EOSL` | Vendor-specific milestone definitions (`EOL`, `EOS`, `EoS` = End of Sale, `EOSL` = End of Service Life); elevated unpatched exposure rather than guaranteed breach; compensating controls reduce exposure while **the underlying vulnerability remains** (requiring Risk Ownership, periodic review, and migration/retirement plan) | ISC2 CC 2026; NIST SP 800-40 Rev. 4 |
| 7–8 | 5.4.2 | Implied VLAN alone isolates traffic or WAF/IPS/SIEM cover all threats equally | Clarified VLAN alone does not isolate without ACL/Firewall enforcement; WAF applies to supported web/HTTP traffic and IPS depends on visibility/signatures; SIEM sits in a separate Monitoring Zone for detection/investigation (not direct prevention); zero fabricated risk percentages | NIST SP 800-128; ISC2 CC 2026 |
| 9–10 | 5.4.3 | Treated external benchmarks as directly identical to org baselines; cited legacy "complex password policy" example | Separated External Guidance (`CIS`, `DISA STIGs`, `NIST SP 800-128`, vendor settings) from tailored, approved Organizational Baselines (varied by OS/role); updated password baseline note to **NIST SP 800-63B Rev. 4** (minimum length 8+ with MFA / 15+ sole factor, breached-password blocklists, no mandatory composition rules or arbitrary periodic rotation) | NIST SP 800-128; NIST SP 800-63B Rev. 4 |
| 11–13 | 5.4.3 | Narrowed Drift to slow unauthorized edits; mixed Windows/Linux artifacts; conflated actual state with scan visibility | Explained both gradual and sudden Drift (unauthorized edits, human error, approved changes missing baseline updates, documented exceptions); modeled coherent Ubuntu Linux `SRV-APP-01`; explicitly separated **Actual Host State** from **Last-Verified / Stale Scan** and framed `4/6` / `6/6` as bounded sample checks (not total security proof) | NIST SP 800-128 |
| 14–16 | 5.4.4 | Conflated Patch & Vulnerability Management; treated 5 steps as strictly sequential without emergency paths; ranked solely by CVSS | Distinguished Patch Management from broader Vulnerability Management (**NIST SP 800-40 Rev. 4**); noted feedback loops and emergency/zero-day paths; contrasted CVSS-only (`9.8 → 8.1 → 7.5`) against Contextual Risk-Based Prioritization (`Exposure`, `CISA KEV / Active Exploitation`, `Asset Criticality`, `Compensating Controls`) without fabricating risk formulas | NIST SP 800-40 Rev. 4; FIRST CVSS; CISA KEV |
| 17–18 | 5.4.4 | Omitted compatibility/rollback failure risk trade-off | Modeled all 3 deployment outcomes (`v2.4.0 → v2.4.1`): Staging Compatibility Failure blocks Prod (protecting stability while keeping mitigation active); Production Rollback restores availability while explicitly marking **`VULNERABLE — Remediation Still Required`** | NIST SP 800-40 Rev. 4 |
| 19–21 | 5.4.5 | Implied every change goes through full 7-step CAB; overstated CAB as unilateral approver; omitted post-edit invalidation & baseline sync | Distinguished **Standard** (pre-approved), **Normal** (assessed), and **Emergency** (expedited + post-hoc review) changes; clarified CAB advises on Risk/Impact while formal **Change Authority** approves/rejects; enforced post-edit RFC invalidation in `ap-rfc-cab`; linked post-implementation documentation to baseline updates to prevent false-positive Drift | ITIL 4 Change Enablement; NIST SP 800-128; ISC2 CC 2026 |

---

## 3. Actual Chrome Browser Verification, CLS & Regression Evidence

### A. Visual & Interactive QA (`artifacts/reading-edit/domain-5/obj-5-4/`)
- **Evidence Artifacts (`27` PNGs + `1` JSON summary):**
  - `before/` (`5` PNGs): `5.4.1-before-light.png` – `5.4.5-before-light.png`
  - `after/` (`9` PNGs): `5.4.1-after-light.png`, `5.4.2-after-light.png`, `5.4.2-after-dark.png`, `5.4.3-after-light.png`, `5.4.4-after-light.png`, `5.4.5-after-light.png`, `5.4.5-after-dark.png`, `5.4.5-cab-light.png`, `5.4.5-baseline-update-light.png`
  - `interactive/` (`9` PNGs): `alm-explorer-light.png`, `legacy-unprotected-light.png`, `legacy-all-controls-light.png`, `legacy-all-controls-dark.png`, `config-drift-detected-light.png`, `patch-priority-risk-light.png`, `patch-deploy-rollback-light.png`, `rfc-cab-passed-light.png`, `quiz-bilingual-thai-light.png`
  - `responsive/` (`4` PNGs): `320-light-legacy.png`, `390-dark-legacy.png`, `320-light-baseline-fig.png`, `1024-dark-baseline-fig.png`
  - Telemetry log: `artifacts/reading-edit/domain-5/obj-5-4/qa-summary.json`
- **All 7 widgets verified in live Chrome (`dist/`):**
  - `ap-alm-explorer`: `6/6` stages + keyboard `Enter` activation + concurrent `Maintain ⇄ Monitor` SVG + Reset.
  - `ap-legacy-protection`: **All `16/16` independent control combinations**, `Apply All`, `Reset`, ACL/Firewall + IPS/WAF orthogonal corridor (`80px`), `Telemetry ↓` to SIEM Zone, permanent `The underlying vulnerability remains.` banner.
  - `ap-config-drift`: Actual vs. Stale Scan separation, `4/6` drift detection, Review Drift, Authorized Remediate & Verify (`6/6`), Reset, keyboard-focusable table wrapper (`tabindex="0" role="region"`).
  - `ap-patch-lifecycle`: `5/5` stages + Expected Outputs + Reset.
  - `ap-patch-priority`: CVSS-only (`9.8` first) vs. Contextual Risk-Based (`VPN 8.1` first) + Reset + keyboard-focusable table wrapper.
  - `ap-patch-deploy`: `3/3` scenarios (Success, Staging Fail blocks Prod, Production Failure Rollback restoring availability while flagging `VULNERABLE`) + Reset.
  - `ap-rfc-cab`: Pending, Revision Required, Illustrative Review Passed, Post-Edit Invalidation (`modified`), and Reset.
- **Shared Bilingual Quizzes (`d54-asset-eol-drift-check` & `d54-patch-change-check`):** `9/9` stems (`data-review-stem-th hidden`) and `36/36` options (`data-review-option-th`) verified (English default `aria-pressed="false"`, Thai toggle, answer lock, step jump, prev/next, results, reset, zero answer leakage).
- **Navigation & Cross-Objective Continuity:** `5.3 → 5.4 → 5.5 → 5.4`, reload/resume, active sidebar highlight (`obj-5-4`), mobile sidebar drawer at `390px`, and **Objective 5.3 widget regression** all passed with `0` console errors and `0` page errors.

### B. Measured CLS Telemetry (Reported Honestly Without Exclusions)
- **Shared browser harness (`node tools/verify-reading-edit-browser.mjs --dist --domain=5 --port=5297`):** Cold-start CLS = **`0.0080`** (`0.00797`), `pageOverflow = 0` across all 12 Light/Dark × Sidebar Open/Closed combinations (`1280`, `1440`, `1920`).
- **Objective 5.4 dedicated QA (`qa-summary.json`, `no-store` local server):**
  - `coldStartLight1440`: **`0.0566`**
  - `afterInteractionsLight1440`: **`0.0566`** (**`+0.0000` post-interaction shift** across all 7 widgets + 2 bilingual quizzes)
  - `objectiveNav53to54`: **`0.000`**
  - `320-light`: **`0.000`** (`overflow: 0`)
  - `390-dark`: **`0.000`** (`overflow: 0`)
  - `640-reflow-200pct` (`640×480` viewport-simulated 200% zoom reflow of 1280px, verified via DOM telemetry): **`0.000`** (`overflow: 0`)
  - `768-light`: **`0.0089`** (`overflow: 0`)
  - `1366-light`: **`0.0236`** (`overflow: 0`)
  - `1440-dark`: **`0.0565`** (`overflow: 0`)
  - `1920-light`: **`0.0753`** (`overflow: 0`)
  - `1024-dark`: **`0.2107`** (`overflow: 0`) — shift sources recorded at `794ms` (`0.0237`: `reading-content-pane`, `reading-nav-objective-item expanded`) and `925ms` (`0.1870`: `reading-structure-pilot`), originating from shared shell async Markdown hydration + shared `font-display: swap` webfont reflow under `no-store` headers rather than Objective 5.4's widgets. Logged as a shared-infrastructure improvement proposal in `domain-5-coverage.md` (preload WOFF2 fonts / shell hydration skeleton in shared scope).

### C. Regression Test Results
| Command | Result | Key Evidence |
| :--- | :---: | :--- |
| `node tools/markdown-parser.test.mjs` | **PASS** (`exit 0`) | `9/9` passed (H1–H6, DRP freeze guard, all 5 domains parse cleanly) |
| `node tools/reading-edit-loader.test.mjs` | **PASS** (`exit 0`) | `3/3` passed (cache isolation, `<details>` whitelist, `on*=` escaping) |
| `node tools/production-packaging.test.mjs` | **PASS** (`exit 0`) | `3/3` passed (`dist/` built with `255` files, `15,654,029` bytes) |
| `node tools/verify-reading-persistence.mjs` | **PASS** (`exit 0`) | `20/20` scenarios passed (resume, deep links, Quiz & Slides isolation) |
| `node tools/verify-reading-edit-contract.mjs --domain=1..5` | **PASS** (`exit 0`) | D1 `29`, D2 `34`, D3 `20`, D4 `28`, D5 `40` anchors & original hashes verified |
| `node tools/verify-reading-edit-browser.mjs --dist --domain=5 --port=5297` | **PASS** (`exit 0`) | Cold-start CLS `0.0080`, 12/12 layouts `pageOverflow: 0`, 0 browser errors |

---

## 4. Exact Changed-File Manifest & Protected Scope Verification

- **Created:**
  - `js/ui/components/reading-asset-widgets.js`
  - `docs/plans/isc2-cc-2026/reading-edit/objective-5-4-transformation.md`
  - `docs/plans/isc2-cc-2026/reading-edit/objective-5-4-independent-review.md`
  - `artifacts/reading-edit/domain-5/obj-5-4/` (`27` PNGs + `qa-summary.json`)
- **Modified (Objective 5.4 Scoped):**
  - `content/isc2-cc-2026/reading-edit/domain-5.md` (`#obj-5-4` only; Objectives 5.1, 5.2, 5.3, 5.5 untouched)
  - `js/ui/screen-reading-edit.js` (minimal `mountAssetWidgets` import & call)
  - `css/reading-edit.css` (appended `#obj-5-4`-scoped CSS rules only)
  - `tools/production-runtime.mjs` (registered `js/ui/components/reading-asset-widgets.js`)
  - `docs/plans/isc2-cc-2026/reading-edit/domain-5-coverage.md`
  - `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md`
- **Protected & Concurrent Scope Confirmed Untouched:** `ISC2 Update 2026/`, `content/isc2-cc-2026/reading/`, Domains 1–4, Objectives 5.1/5.2/5.3/5.5, Learning Slides, Vocabulary, standalone Quiz, Question Banks, Reading Progress schema, `index.html`, and concurrent Objective 5.2 working-tree files (`reading-soc-priority.js`, `objective-5-2-transformation.md`, `objective-5-2-browser.mjs`, `verify-reading-edit-browser.mjs`, `artifacts/reading-edit/domain-5/obj-5-2/`).

### Remaining Limitations & Untested Environments
- Physical iOS/Android hardware devices, native desktop browser `200%` zoom UI (verified via viewport-simulated `640×480` Chrome reflow telemetry `overflow: 0, cls: 0` plus `320px`/`390px` captures), and live screen-reader speech output (NVDA/JAWS/VoiceOver; verified ARIA roles, `aria-pressed`, `aria-live`, `aria-disabled`, `tabindex="0"`, and keyboard `Enter` via Chrome DevTools Protocol instead) were not tested directly.
- Human owner acceptance remains pending. Objective 5.5, Domain 5 Summary & Review, Domain 5 Final Audit, Cross-Domain Audit, and Git merge/rebase/commit/push operations were intentionally NOT started.
