# Reading Note (Edit) — Authoritative 124-Topic Implementation Tracker

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


- **Source of Truth:** `docs/superpowers/plans/2026-12-03-reading-note-edit/source-inventory.json` (`124` core topics + `4` domain review entries = `128` tracked anchors across Domains 1–5).
- **Shared Typography Audit (2026-12-03):** **PASS** across all 5 domains, 19 objectives, and 4 domain review pages (`0` legacy font leaks after shared `css/reading-edit.css` font-family normalization; local WOFF2 `Inter` / `Noto Sans Thai` / `JetBrains Mono` verified via Chrome CDP with external CDNs blocked). See [typography-verification.md](typography-verification.md).
- **Rollout Gate:** **Paused for Human Acceptance of Master Authoring Standard** (`8 / 124` topics `Human accepted`: Objective 3.2).

## Allowed Topic States
`Not started` · `Source reviewed` · `Explanation planned` · `Content refined` · `Visual implementation completed` · `Academic review completed` · `Browser review completed` · `Independent review completed` · `Ready for human acceptance` · `Human accepted` · `Blocked`

## Executive Summary

| Domain | Core Topics (+ Review) | Current Baseline Status | Open Blockers / Notes | Human Accepted |
| :--- | :---: | :--- | :--- | :---: |
| **Domain 1: Security Principles** | 24 | 5 pilot topics hardened, Chrome-verified (`dist/`), and independently reviewed (`Ready for human acceptance`); 19 topics `Browser review completed` (pre-consolidated standard) | All pilot P0/P1/P2 findings resolved (`consolidation-and-remediation-report.md`); awaiting human acceptance before remaining 19 topics | 0 / 24 |
| **Domain 2: Security Governance** | 28 (+1 review) | **Objective 2.1 (`2.1.1`–`2.1.6`) transformed, Chrome-verified (`dist/`), and independently reviewed (`Ready for human acceptance`)**; Objectives `2.2`–`2.4` + review at initial `Browser review completed` | Objective 2.1 P1/P2 findings resolved (`domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/`); awaiting human acceptance before Objective 2.2 | 0 / 28 |
| **Domain 3: IAM Concepts** | 16 (+1 review) | **Objective 3.1 (`3.1.1`–`3.1.8`) transformed, Chrome-verified (`dist/`), and independently reviewed (`Ready for human acceptance`)**; **Objective 3.2 (`3.2.1`–`3.2.8`) transformed, Chrome-verified (`dist/`), independently reviewed, and `Human accepted` (2026-12-05)**; **Domain 3 Review transformed, Chrome-verified (`dist/`), and independently reviewed (`Ready for human acceptance`)** | Objective 3.1 P1 findings resolved; P2 residuals (narrow-table scroll cue, SVG label size) documented in `objective-3-1-independent-review.md`; Objective 3.2 P1/P2 findings resolved over three review rounds, two accepted P3 limitations documented in `objective-3-2-independent-review.md`; Domain 3 Review P2 findings resolved over two review rounds (forced-colors/zoom evidence is emulation only, documented in `domain-3-review-independent-review.md`); Objective 3.1 and the Domain 3 Review awaiting human acceptance | 8 / 16 |
| **Domain 4: Networking & Cloud** | 23 (+1 review) | `Not started` (identical baseline copy; `4.2.3 DMZ` tested in isolated lab only) | Awaiting owner rollout approval | 0 / 23 |
| **Domain 5: Security Operations** | 33 (+1 review) | `Not started` (identical baseline copy; `5.1.7` & `5.2.1` tested in isolated lab only) | Awaiting owner rollout approval | 0 / 33 |
| **Total** | **124 (+4 review)** | **5 Domain 1 pilot topics ready for human acceptance; Domain 2 initial draft exists; Domain 3 transformed (Objective 3.2 `Human accepted`; Objective 3.1 and Domain 3 Review `Ready for human acceptance`); Domains 4–5 untouched** | **Rollout paused pending explicit owner acceptance of Master Guide & hardened pilot** | **8 / 124** |

---

## Domain 1: Security Principles (24 Topics)

| Anchor ID | Topic | State | Evidence / Coverage | Open Findings / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| `topic-1-1-core-concepts` | 1.1.1 Core Security Concepts & Assets | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-1-cia-triad` | 1.1.2 The CIA Triad | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-1-identification-authentication` | 1.1.3 Identification & Authentication (AAA) | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-1-mfa` | 1.1.4 Multi-Factor Authentication (MFA) | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-1-authorization-accounting` | 1.1.5 Authorization & Accounting | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-1-privacy-data-protection` | 1.1.6 Non-repudiation, Privacy & Data Protection | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-1-zero-trust-defense-in-depth` | 1.1.7 Zero Trust & Defense in Depth | `Ready for human acceptance` | `objective-1-1-transformation.md`, `objective-1-1-independent-review.md`, `artifacts/reading-edit/objective-1-1/` | Seven-topic production transformation, topic-by-topic Chrome review and source mapping. Human acceptance pending |
| `topic-1-2-risk-components` | 1.2.1 Risk Definition & Core Components | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-2-quantitative-risk` | 1.2.2 Quantitative Risk Analysis & Formulas | `Ready for human acceptance` | `domain-1-coverage.md`, `after-1-2-2-roi-chart-light.png` & `dark.png` | False `>_`/ECG icons & Unicode KaTeX fixed; proportional ROI SVG added (`0` clipped); awaiting human acceptance |
| `topic-1-2-risk-lifecycle` | 1.2.3 Risk Management Lifecycle | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-2-risk-treatment` | 1.2.4 Risk Treatment: The 4 Responses | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-2-inherent-residual-risk` | 1.2.5 Inherent Risk, Residual Risk, Risk Appetite & Tolerance | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-3-governance-fundamentals` | 1.3.1 Security Governance Fundamentals | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-3-laws-regulations` | 1.3.2 Laws and Regulations | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-3-security-frameworks` | 1.3.3 Security Frameworks | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-3-document-hierarchy` | 1.3.4 Security Document Hierarchy | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-3-grc` | 1.3.5 Governance, Risk, and Compliance (GRC) | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-4-control-categories` | 1.4.1 Security Control Categories | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-4-control-types` | 1.4.2 Security Control Types / Functions | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-4-overlapping-controls` | 1.4.3 Contextual & Overlapping Controls | `Ready for human acceptance` | `domain-1-coverage.md`, `after-1-4-3-details-expanded-light.png` & `dark.png` | 2D orthogonal SVG matrix + accessible `<details class="re-self-check">` verified in Chrome & AXTree; awaiting human acceptance |
| `topic-1-5-code-of-conduct` | 1.5.1 Professional Code of Conduct & Authority Boundaries | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |
| `topic-1-5-due-care-due-diligence` | 1.5.2 Due Care vs. Due Diligence | `Browser review completed` | `domain-1-coverage.md`, `Demo 01` | Needs independent review under Master Guide |
| `topic-1-5-isc2-ethics` | 1.5.3 ISC2 Code of Ethics (The 4 Canons) | `Browser review completed` | `domain-1-coverage.md`, `Demo 10` | Needs independent review under Master Guide |
| `topic-1-5-distinctions-scenarios` | 1.5.4 Concept Distinctions, Scenarios & Quick Review | `Browser review completed` | `domain-1-coverage.md` | Needs independent review under Master Guide |

---

## Domain 2: Security Governance (28 Topics + 1 Review)

| Anchor ID | Topic | State | Evidence / Coverage | Open Findings / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| `topic-2-1-grc-foundations` | 2.1.1 GRC Foundations: 3 Pillars Defined | `Ready for human acceptance` | `domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/` | Coordinated SVG `d2-grc-coordinated` + central questions + MFA scenario; independent review passed — human acceptance pending |
| `topic-2-1-purpose-of-grc` | 2.1.2 The Purpose of GRC | `Ready for human acceptance` | `domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/` | Siloed→Integrated SVG `d2-grc-silo-to-integrated` + 7 purposes + 24/7 retail case; independent review passed — human acceptance pending |
| `topic-2-1-importance-of-grc` | 2.1.3 The Importance of GRC | `Ready for human acceptance` | `domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/` | Effective vs. Ineffective GRC `.re-compare` (5 benefits / 4 consequences) + continuous management discipline; human acceptance pending |
| `topic-2-1-frameworks-standards` | 2.1.4 GRC Frameworks and Standards | `Ready for human acceptance` | `domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/` | NIST CSF 2.0 `d2-nist-csf2-govern` + 3-col table + COBIT terminology fix + 5-category list; human acceptance pending |
| `topic-2-1-grc-tools` | 2.1.5 Centralized GRC Tools and Platforms | `Ready for human acceptance` | `domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/` | System hub SVG `d2-grc-platform-hub` + 6 capabilities + illustrative GRC record (`PR.AA`/`PR.DS`/`PR.IR`); human acceptance pending |
| `topic-2-1-risk-register` | 2.1.6 The Risk Register & Risk Tracking | `Ready for human acceptance` | `domain-2-coverage.md`, `artifacts/reading-edit/domain-2/obj-2-1/` | 12-field Ransomware SVG `d2-risk-register-record` + Inherent/Residual Risk inline defs + Owner vs. Execution + Shadow AI; human acceptance pending |
| `topic-2-2-bc-foundations` | 2.2.1 Business Continuity (BC) Foundations | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-2-bcp-components` | 2.2.2 The Business Continuity Plan (BCP) | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-2-bia` | 2.2.3 Business Impact Analysis (BIA) | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-2-dr-it-scope` | 2.2.4 Disaster Recovery (DR) & IT Scope | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-2-bc-vs-dr` | 2.2.5 BC vs. DR: Scope & Relationship | `Browser review completed` | `domain-2-coverage.md`, `03-bc-vs-dr-light-1440.png` | Existing golden candidate; [isolated editorial variant](semantic-transformation-evaluation.md) independently reviewed for owner acceptance. |
| `topic-2-2-rto-rpo` | 2.2.6 RTO and RPO Recovery Metrics | `Browser review completed` | `domain-2-coverage.md`, `04-rto-rpo-timeline-light-1440.png`, `authoring-lab/recovery-metrics-*` | Golden candidate; pending independent review |
| `topic-2-2-drp-sites` | 2.2.7 DRP, Backup & Recovery Sites | `Browser review completed` | `domain-2-coverage.md`, `05-backup-chains-light-1440.png` | Pending independent review |
| `topic-2-2-dr-testing` | 2.2.8 DR Testing, Exercises & Drills | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-3-security-culture` | 2.3.1 Security Culture as Shared Responsibility | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-3-security-leadership` | 2.3.2 Security Leadership & Accountability | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-3-awareness-programs` | 2.3.3 Security Awareness Programs | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-3-social-engineering-psychology` | 2.3.4 Social Engineering & Psychology | `Browser review completed` | `domain-2-coverage.md`, `06-social-eng-scenario-light-1440.png` | Pending independent review |
| `topic-2-3-social-engineering-techniques` | 2.3.5 Common Social Engineering Techniques | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-3-password-protection` | 2.3.6 Password Protection & Modern Authentication | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-measurement-rationale` | 2.4.1 Rationale for Security Measurement | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-metrics-characteristics` | 2.4.2 Security Metrics Characteristics | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-mttd-mttr` | 2.4.3 Incident Response Metrics: MTTD & MTTR | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-kpi-vs-kri` | 2.4.4 Key Performance (KPI) vs. Risk (KRI) Indicators | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-dashboards` | 2.4.5 Security Dashboards: Operational Visualization | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-scorecards` | 2.4.6 Security Scorecards: Benchmark Comparison | `Browser review completed` | `domain-2-coverage.md`, `07-scorecard-memory-light-1440.png` | Pending independent review |
| `topic-2-4-reports` | 2.4.7 Cybersecurity Reports: Formal Communication | `Browser review completed` | `domain-2-coverage.md` | Pending independent review |
| `topic-2-4-memory-aid` | 2.4.8 The 6-Part Measurement Memory Aid | `Browser review completed` | `domain-2-coverage.md`, `12-memory-aid-dark-1366.png` | Pending independent review |
| `topic-2-review-scenarios` | Domain 2 Review, Distinctions & Scenarios (Review) | `Browser review completed` | `domain-2-coverage.md`, `08-review-scenarios-light-1440.png` | Pending independent review |

---

## Domain 3: Identity and Access Management (IAM) Concepts (16 Topics + 1 Review)

| Anchor ID | Topic | State | Evidence / Coverage | Open Findings / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| `topic-3-1-jml-lifecycle` | 3.1.1 IAM Overview & The JML Lifecycle | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-roles-definition` | 3.1.2 Roles Definition & Permission Alignment | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-provisioning` | 3.1.3 Identity Provisioning: 6 Example Activities | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-access-review` | 3.1.4 Access Review & 6 Core Audit Findings | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-deprovisioning` | 3.1.5 Deprovisioning: Triggers & Revocation | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-iam-frameworks` | 3.1.6 IAM Management Frameworks: NIST SP 800-63 vs CSF | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-iam-tools` | 3.1.7 IAM Technology Stack: Directory, IdP & Access | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-1-least-privilege` | 3.1.8 Principle of Least Privilege (PoLP) | `Ready for human acceptance` | `objective-3-1-transformation.md`, `objective-3-1-independent-review.md`, `objective-3-1-visual-refinement.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-1/` (incl. `refine-before/`, `refine-after/`) | Objective 3.1 production transformation plus visual hierarchy, spacing and iconography refinement; Chrome-verified (128 states incl. 1920/1280, `dist/` re-verified); refinement independent review passed (F1–F7 fixed; F8 approved-diagram label size at 390px tracked, out of scope). Earlier F7 table-scroll residual resolved by stacked layouts. Human acceptance pending |
| `topic-3-2-logical-controls` | 3.2.1 Logical vs. Physical Access Controls | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-sod` | 3.2.2 Segregation of Duties (SoD): 3-Stage Workflow | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-polp-vs-sod` | 3.2.3 Least Privilege vs. Segregation of Duties | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-dac` | 3.2.4 Discretionary Access Control (DAC) | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-mac` | 3.2.5 Mandatory Access Control (MAC) | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-rbac` | 3.2.6 Role-Based Access Control (RBAC) | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-abac` | 3.2.7 Attribute-Based Access Control (ABAC) | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-2-models-matrix` | 3.2.8 Master Access Control Models Comparison Matrix | `Human accepted` | `objective-3-2-transformation.md`, `objective-3-2-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/obj-3-2/` | Objective 3.2 production transformation, Chrome-verified (128 states + `dist/`), independent review READY after three rounds (all P1/P2 resolved). Human accepted by the owner on 2026-12-05 |
| `topic-3-review-scenarios` | Domain 3 Review, Distinctions & Scenarios (Review) | `Ready for human acceptance` | `domain-3-review-transformation.md`, `domain-3-review-independent-review.md`, `domain-3-coverage.md`, `artifacts/reading-edit/domain-3/review/` | Domain 3 Review production transformation (10/10 distinctions, 14/14 traps in 4 groups, 10/10 matrix concepts, 12/12 scenarios with answers hidden until revealed), Chrome-verified (16 states + `dist/`), independent review READY after two rounds (all P2 resolved or accepted; real Contrast themes/zoom untested). Awaiting human acceptance |

---

## Domain 4: Networking and Cloud Security Concepts (23 Topics + 1 Review)

| Anchor ID | Topic | State | Evidence / Coverage | Open Findings / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| `topic-4-1-fundamentals-topologies` | 4.1.1 Network Fundamentals & Topologies | `Not started` | Baseline copy verified (`reading/domain-4.md` identical) | Start Batch 1 after owner rollout approval |
| `topic-4-1-osi-model` | 4.1.2 OSI 7-Layer Reference Model | `Not started` | — | Batch 1 |
| `topic-4-1-tcp-ip-mapping` | 4.1.3 TCP/IP 4-Layer Architecture Mapping | `Not started` | — | Batch 1 |
| `topic-4-1-ipv4-cidr-nat` | 4.1.4 IPv4 Addressing, Subnetting, Classes & NAT | `Not started` | — | Batch 1 |
| `topic-4-1-ipv6-architecture` | 4.1.5 IPv6 Architecture, SLAAC & Dual-Stack | `Not started` | — | Batch 1 |
| `topic-4-1-tcp-vs-udp` | 4.1.6 Transport Layer Protocols (TCP vs. UDP) | `Not started` | — | Batch 2 |
| `topic-4-1-ports-multiplexing` | 4.1.7 Network Ports, Multiplexing & Core Services | `Not started` | — | Batch 2 |
| `topic-4-1-network-devices` | 4.1.8 Network Devices & Security Filtering | `Not started` | — | Batch 2 |
| `topic-4-1-wireless-security` | 4.1.9 Wireless Security: Wi-Fi, Bluetooth & VPN | `Not started` | — | Batch 2 |
| `topic-4-1-network-threats-iot` | 4.1.10 Network Threats, Embedded Systems & IoT Security | `Not started` | — | Batch 2 |
| `topic-4-2-segmentation-blast-radius` | 4.2.1 Network Segmentation & Blast Radius Reduction | `Not started` | — | Batch 3 |
| `topic-4-2-firewall-zones` | 4.2.2 Firewall Security Zones & Trust Boundaries | `Not started` | — | Batch 3 |
| `topic-4-2-dmz-architecture` | 4.2.3 Demilitarized Zone (DMZ) Architecture | `Not started` | Isolated lab only: `authoring-lab/dmz-boundary-*`, `Demo 06` | Batch 3 (production `domain-4.md` untouched) |
| `topic-4-2-vlans-routing` | 4.2.4 Virtual Local Area Networks (VLANs) & Routing | `Not started` | — | Batch 3 |
| `topic-4-2-microsegmentation` | 4.2.5 Micro-Segmentation & East-West Traffic Control | `Not started` | — | Batch 3 |
| `topic-4-2-defense-in-depth` | 4.2.6 Defense in Depth Layered Strategy | `Not started` | — | Batch 3 |
| `topic-4-2-zero-trust` | 4.2.7 Zero Trust Architecture (ZTA) in Networking | `Not started` | — | Batch 3 |
| `topic-4-3-cloud-characteristics` | 4.3.1 Cloud Computing Foundations & 5 Characteristics | `Not started` | — | Batch 4 |
| `topic-4-3-service-models` | 4.3.2 Cloud Service Models (IaaS, PaaS, SaaS, FaaS) | `Not started` | — | Batch 4 |
| `topic-4-3-shared-responsibility` | 4.3.3 The Shared Responsibility Model | `Not started` | — | Batch 4 |
| `topic-4-3-deployment-models` | 4.3.4 Cloud Deployment Models | `Not started` | — | Batch 4 |
| `topic-4-3-hybrid-vs-multicloud` | 4.3.5 Critical Deployment Distinction (Hybrid vs. Multi-Cloud) | `Not started` | — | Batch 4 |
| `topic-4-3-cloud-network-controls` | 4.3.6 Cloud Network Architecture & Security Controls | `Not started` | — | Batch 4 |
| `topic-4-review-scenarios` | Domain 4 Review, Distinctions & Scenarios (Review) | `Not started` | — | Batch 4 |

---

## Domain 5: Security Operations (33 Topics + 1 Review)

| Anchor ID | Topic | State | Evidence / Coverage | Open Findings / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| `topic-5-1-data-handling-classification` | 5.1.1 Data Handling, Governance & Classification | `Not started` | Baseline copy verified (`reading/domain-5.md` identical) | Start Batch 1 after owner rollout approval |
| `topic-5-1-data-labeling-tagging` | 5.1.2 Data Labeling & Metadata Tagging | `Not started` | — | Batch 1 |
| `topic-5-1-data-masking-obfuscation` | 5.1.3 Data Masking & Obfuscation | `Not started` | — | Batch 1 |
| `topic-5-1-data-sanitization-destruction` | 5.1.4 Data Sanitization & NIST SP 800-88 | `Not started` | — | Batch 1 |
| `topic-5-1-data-states-controls` | 5.1.5 Data States & Protection Controls | `Not started` | — | Batch 1 |
| `topic-5-1-cryptography-symmetric-asymmetric` | 5.1.6 Cryptography Foundations: Symmetric vs. Asymmetric | `Not started` | — | Batch 1 |
| `topic-5-1-hashing-digital-signatures` | 5.1.7 Hashing, Integrity & Digital Signatures | `Not started` | Isolated lab only: `authoring-lab/hashing-integrity-*`, `Demo 02` | Batch 1 (production `domain-5.md` untouched) |
| `topic-5-1-tpm-vs-hsm` | 5.1.8 Hardware Security: TPM vs. HSM | `Not started` | — | Batch 1 |
| `topic-5-2-logging-telemetry-audit` | 5.2.1 Logging, Telemetry & Audit Trails | `Not started` | Isolated lab only: `authoring-lab/logging-monitoring-*`, `Demo 04` | Batch 2 (production `domain-5.md` untouched) |
| `topic-5-2-monitoring-siem-correlation` | 5.2.2 Security Monitoring, SIEM & Telemetry Correlation | `Not started` | — | Batch 2 |
| `topic-5-2-edr-antivirus` | 5.2.3 Endpoint Detection & Response (EDR) and Antivirus | `Not started` | — | Batch 2 |
| `topic-5-2-dlp-controls` | 5.2.4 Data Loss Prevention (DLP) Across Environments | `Not started` | — | Batch 2 |
| `topic-5-2-snmp-traps-network-monitoring` | 5.2.5 Network Monitoring & Protocol Traps | `Not started` | — | Batch 2 |
| `topic-5-2-alert-triage-prioritization` | 5.2.6 Alert Triage & Risk Matrix Prioritization | `Not started` | — | Batch 2 |
| `topic-5-2-threat-actors-motivations` | 5.2.7 Threat Actors & Motivations | `Not started` | — | Batch 2 |
| `topic-5-2-cti-iocs-pyramid` | 5.2.8 Cyber Threat Intelligence (CTI) & Indicators of Compromise | `Not started` | — | Batch 2 |
| `topic-5-2-mitre-attack-framework` | 5.2.9 MITRE ATT&CK Framework: Tactics, Techniques & Procedures | `Not started` | — | Batch 2 |
| `topic-5-3-ir-goals-terminology` | 5.3.1 Incident Response Goals, Terminology & Event vs. Incident | `Not started` | — | Batch 3 |
| `topic-5-3-irp-roles-csirt` | 5.3.2 Incident Response Plan (IRP) & Roles | `Not started` | — | Batch 3 |
| `topic-5-3-irp-lifecycle-phases` | 5.3.3 The 6-Phase Incident Response Lifecycle | `Not started` | — | Batch 3 |
| `topic-5-3-evidence-handling-chain-of-custody` | 5.3.4 Evidence Handling, Chain of Custody & Forensic Readiness | `Not started` | — | Batch 3 |
| `topic-5-3-ir-exercises-tabletop-simulation` | 5.3.5 Incident Response Exercises: Tabletop vs. Technical Simulation | `Not started` | — | Batch 3 |
| `topic-5-4-asset-lifecycle-management` | 5.4.1 Asset Lifecycle Management (ALM) | `Not started` | — | Batch 4 |
| `topic-5-4-eol-eos-compensating-controls` | 5.4.2 End of Life (EOL) / End of Support (EOS) Risks & Compensating Controls | `Not started` | — | Batch 4 |
| `topic-5-4-configuration-management-baselines` | 5.4.3 Configuration Management, Baselines & Drift | `Not started` | — | Batch 4 |
| `topic-5-4-patch-management-process` | 5.4.4 The 5-Step Patch Management Process | `Not started` | — | Batch 4 |
| `topic-5-4-change-management-process` | 5.4.5 The 7-Step Change Management Process & CAB | `Not started` | — | Batch 4 |
| `topic-5-5-security-teaming` | 5.5.1 Security Assessment Strategies & Teaming: Blue, Red & Purple | `Not started` | — | Batch 5 |
| `topic-5-5-vulnerability-assessment-pentest` | 5.5.2 Vulnerability Assessment vs. Penetration Testing | `Not started` | — | Batch 5 |
| `topic-5-5-appsec-sast-dast` | 5.5.3 Application Security Testing: SAST vs. DAST | `Not started` | — | Batch 5 |
| `topic-5-5-threat-modeling-design` | 5.5.4 Threat Modeling in Secure System Design & STRIDE | `Not started` | — | Batch 5 |
| `topic-5-5-physical-penetration-testing` | 5.5.5 Physical Penetration Testing & Facility Controls | `Not started` | — | Batch 5 |
| `topic-5-5-social-engineering-testing` | 5.5.6 Social Engineering Testing & Awareness | `Not started` | — | Batch 5 |
| `topic-5-review-scenarios` | Domain 5 Review, Distinctions & Scenarios (Review) | `Not started` | — | Batch 5 |

Objective 1.1 current production revision supersedes prior pilot notes for its seven rows. Golden Reference registration remains pending explicit owner acceptance.
