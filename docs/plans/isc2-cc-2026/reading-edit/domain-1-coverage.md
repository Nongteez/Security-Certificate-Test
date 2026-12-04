# Domain 1 source coverage and pilot checklist

Source line ranges refer to content/isc2-cc-2026/reading/domain-1.md. Academic inputs: ISC2 Update 2026/Domain 1/D1 sum.md, Domain 1.md, the published notes, topic metadata, scenario exports and prior Domain 1 final audit. The published notes and existing semantics are the Edit baseline.

Coverage is tracked at topic level. For the five pilot topics, the mapping identifies the content moved or restyled. The other 19 topics are preserved as copied sections and await editorial review after pilot acceptance. All eight existing review scenarios remain together in the final topic.

| Source lines | Topic | Edit destination | Status | Coverage |
|---|---|---|---|---|
| 9–45 | 1.1.1 Core Security Concepts & Assets | `topic-1-1-core-concepts` | Pilot | Source customer database and misconfiguration frame the terminology. Seven definitions and examples remain together. Risk separates likelihood and impact and keeps both exam distinctions. |
| 46–178 | 1.1.2 The CIA Triad | `topic-1-1-cia-triad` | Pilot (Hardened) | Opens with concise non-sequential C/I/A definitions and controls before the Hospital EHR synthesis case. Inline qualifications separate TLS (In-Transit) from AES-256 (At-Rest) and hash detection from application verification logic. All legacy decorative SVGs removed. |
| 179–205 | 1.1.3 Identification & Authentication (AAA) | `topic-1-1-identification-authentication` | Copied / redesign pending | 1. Identification — การระบุตัวตน, 2. Authentication — การพิสูจน์ตัวตน. diagrams: aaaLifecycle. 6 Markdown table lines |
| 206–269 | 1.1.4 Multi-Factor Authentication (MFA) | `topic-1-1-mfa` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 270–324 | 1.1.5 Authorization & Accounting | `topic-1-1-authorization-accounting` | Pilot (Hardened) | Case first, gutter-arrow two-step flow, Alice/Bob compare, explicit HTTP 403 (vs 401) + synthetic HTTP/1.1 fixture bridged to soft-wrapped verbatim Central Audit Log (`0px` desktop clipping), public exception, and four-concept table. |
| 325–490 | 1.1.6 Non-repudiation, Privacy & Data Protection | `topic-1-1-privacy-data-protection` | Copied / redesign pending | 1. Non-repudiation — การไม่อาจปฏิเสธความรับผิดชอบได้, 2. Privacy — การคุ้มครองความเป็นส่วนตัวของข้อมูล, 3. Accountability — ความรับผิดชอบที่ตรวจสอบย้อนหลังได้. diagrams: privacyFlow. 7 Markdown table lines |
| 491–559 | 1.1.7 Zero Trust & Defense in Depth | `topic-1-1-zero-trust-defense-in-depth` | Copied / redesign pending | 1. Zero Trust Architecture, 2. Defense in Depth (Layered Defense). diagrams: defenseInDepth |
| 560–588 | 1.2.1 Risk Definition & Core Components | `topic-1-2-risk-components` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 589–706 | 1.2.2 Quantitative Risk Analysis & Formulas | `topic-1-2-quantitative-risk` | Pilot (Hardened) | Retains variables, flood & E-Commerce cases, formulas, units, ARO average caveat, and Cost-Benefit rules. Removed false `>_`/ECG icons and Unicode KaTeX arrows; added zero-baseline proportional Safeguard ROI SVG (`d1-ale-safeguard-roi`). |
| 707–732 | 1.2.3 Risk Management Lifecycle | `topic-1-2-risk-lifecycle` | Copied / redesign pending | diagrams: riskLifecycle |
| 733–776 | 1.2.4 Risk Treatment: The 4 Responses | `topic-1-2-risk-treatment` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 777–830 | 1.2.5 Inherent Risk, Residual Risk, Risk Appetite & Tolerance | `topic-1-2-inherent-residual-risk` | Copied / redesign pending | diagrams: riskTreatmentDecisionFlow |
| 831–842 | 1.3.1 Security Governance Fundamentals | `topic-1-3-governance-fundamentals` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 843–873 | 1.3.2 Laws and Regulations | `topic-1-3-laws-regulations` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 874–896 | 1.3.3 Security Frameworks | `topic-1-3-security-frameworks` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 897–936 | 1.3.4 Security Document Hierarchy | `topic-1-3-document-hierarchy` | Copied / redesign pending | diagrams: documentHierarchy. 6 Markdown table lines |
| 937–974 | 1.3.5 Governance, Risk, and Compliance (GRC) | `topic-1-3-grc` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 975–1003 | 1.4.1 Security Control Categories | `topic-1-4-control-categories` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 1004–1075 | 1.4.2 Security Control Types / Functions | `topic-1-4-control-types` | Copied / redesign pending | diagrams: controlTimeline |
| 1076–1121 | 1.4.3 Contextual & Overlapping Controls | `topic-1-4-overlapping-controls` | Pilot (Hardened) | Added arrowless 2D orthogonal Category × Function SVG (`d1-overlapping-controls-matrix`), preserved 4-row table & 3-step guide, and upgraded transfer self-check to native `<details class="re-self-check">` disclosure. |
| 1122–1135 | 1.5.1 Professional Code of Conduct & Authority Boundaries | `topic-1-5-code-of-conduct` | Copied / redesign pending | Source text, examples and inline markup preserved in place. |
| 1136–1185 | 1.5.2 Due Care vs. Due Diligence | `topic-1-5-due-care-due-diligence` | Copied / redesign pending | 1. Due Care (ความระมัดระวังตามสมควร), 2. Due Diligence (ความพากเพียรตรวจสอบอย่างรอบคอบ). diagrams: dueCareDiligence. 7 Markdown table lines |
| 1186–1341 | 1.5.3 ISC2 Code of Ethics (The 4 Canons) | `topic-1-5-isc2-ethics` | Copied / redesign pending | 10 Markdown table lines |
| 1342–1644 | 1.5.4 Concept Distinctions, Scenarios & Quick Review | `topic-1-5-distinctions-scenarios` | Copied / redesign pending | 1. ตาราง 12 คู่คำที่มักสับสนในข้อสอบ (Concept Distinctions Matrix), 2. ตัวอย่างโจทย์สถานการณ์ทบทวน (Review Scenarios), 3. สรุป Keyword ลัดก่อนสอบ (Exam Keyword Cheat Sheet). 25 Markdown table lines |

## Objective 1.1 transformation, current review cycle

The seven Objective 1.1 topics now form one completed production reading view. This update supersedes the earlier copied/pilot descriptions for those seven rows. The original academic files remain read-only. Detailed source obligations, explanation choices and visual destinations are mapped in `objective-1-1-transformation.md`. Independent findings and resolutions are recorded in `objective-1-1-independent-review.md`. Human acceptance remains pending.

Each topic received its own four-state Chrome pass before moving to the next. The final production sweep covered 56 topic/theme/sidebar/width combinations. Screenshots before and after, focused SVG and raw evidence images are in `artifacts/reading-edit/objective-1-1/`. Direct topic links, heading and raw evidence rendering, narrow text size >=12px, zero page overflow and SVG outer bounds were checked. Manual focused image inspection caught and corrected inner engine-label overlap, Privacy connector overlap and inconsistent server connector endpoints.

Raw audit and HTTP/JSON fences are identical to the starting snapshot. All topic anchors remain in order. Licensed photographs and attributions remain. Content from Objective 1.2 onward was compared byte-for-byte against the starting snapshot. Additional transcript examples NDA, the bank single-zero change, checksum/email evidence, planned maintenance, Cloud Replica/DR site and Accounting event families were retained in concise prose. The original unconditional malware/PCI, crypto and prevention claims were qualified in their lesson context.
