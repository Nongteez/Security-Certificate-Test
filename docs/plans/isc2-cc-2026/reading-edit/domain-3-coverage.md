# Domain 3 Reading Note (Edit) — Source Coverage Ledger

Owner: Agent 03 (Domain 3). Scope recorded: **Objective 3.1** (`obj-3-1`, eight topics) and **Objective 3.2** (`obj-3-2`, eight topics; ledger below). The **Domain 3 Review** (`domain-3-review`) is transformed; its ledger is the last section below.

Read-only academic sources:

- `ISC2 Update 2026/Domain 3/Domain 3.md` (Objective 3.1 §1–9)
- `ISC2 Update 2026/Domain 3/D3 sum.md` (§3.1 1–7)
- `ISC2 Update 2026/Domain 3/D3 Example.md` (§1–9, including `[เสริม]` enrichment)
- `ISC2 Update 2026/Domain 3/DOMAIN 3.txt` (course transcript 00:01:23–00:14:03)
- `content/isc2-cc-2026/reading/domain-3.md` lines 3–451 (original Reading Note, including ENR-D3-04 and the generated diagrams `iamLifecycle` and `nistSp80063Framework` in `js/core/diagram-generator.js`)

Baseline: `artifacts/reading-edit/domain-3/obj-3-1/before-domain-3.md` (SHA-256 `84ece836…b65b`, identical to the original Reading Note). Status values: `verified` = destination exists in production and was checked in the rendered page.

## Three-layer ledger — Objective 3.1

Destinations name the production anchor and the format that carries the fact. `D3x` IDs refer to the SVG `id` in production.

### 3.1.1 `topic-3-1-jml-lifecycle`

| Academic source (location) | Educational prose destination | Visual destination | Status |
|---|---|---|---|
| IAM = policies, processes, technologies governing who / what / under what conditions; right users, right time, keep unauthorized out (Reading Note L11; Domain 3.md §1) | Opening paragraph | `d3-iam-dimensions` (Who / What / Conditions, examples labelled illustrative in caption) | verified |
| Identity → Access → Control → Review → Remove (D3 sum intro; Reading Note L13–14) | Paragraph + five-row `re-rows` definitions; explicit “mnemonic, not one-time workflow” | — | verified |
| Define Roles → Provisioning → Apply Access Controls → Access Review → Deprovisioning, “not fixed order” (Domain 3.md §1) | Sentence after the five rows | — | verified |
| JML: Joiner create/provision, Mover review/modify, Leaver deprovision (Domain 3.md §2; D3 Example §2 table incl. risks) | Four-column JML table (event, IAM action, failure risk) | `d3-jml-lifecycle` (Mover side loop “เกิดซ้ำได้”, direct Active→Leaver “ออกได้แม้ไม่เคยเป็น Mover”, dashed Periodic Access Review rail across all stages) | verified |
| Generated `iamLifecycle`: Mover optional/repeatable; reviews throughout; Leaver disable promptly, revoke app access, retain logs; Joiner unique ID, initial credentials | JML table + Leaver retention paragraph + lead paragraph | `d3-jml-lifecycle` + caption | verified |
| Define roles and responsibilities before Grant Access (exam rule, Reading Note L49–55; transcript 00:01:23) | Bold exam paragraph; also distinguishes defining roles vs granting access | — | verified |
| Leaver: disable, revoke all access, return equipment; account and evidence retention policy-dependent (Reading Note L44–45; generated diagram) | Leaver row + paragraph pointing to 3.1.5 | Leaver box “ถอนสิทธิ์ · คืนอุปกรณ์” | verified |
| Somkid Finance → Helpdesk illustrative policy; retain justified common access, revoke obsolete ERP approval, grant approved Helpdesk reset, Domain Admin not authorized, verify effective access, order follows policy, combined permissions ≠ automatic SoD violation (Reading Note L34–37) | `re-example` with policy statement, effective-access and order sentence, SoD caveat takeaway | `re-before-after` permission panels with text status (not colour-only) | verified |
| Mover risk: Privilege Accumulation / Creep (Reading Note L32) | JML table Mover row | — | verified |

### 3.1.2 `topic-3-1-roles-definition`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Define roles & responsibilities before granting; role as “hat”; define permissions once per role instead of per employee (transcript 00:01:23–00:04:17) | Opening paragraph | — | verified |
| Role / Permission / Access definitions and examples (Reading Note L60–79; Domain 3.md §3) | Three-row definition table | — | verified |
| Role → Job Function → Required Access (all sources) | Caption | `d3-role-alignment` (Security Analyst → monitoring/analysis → read-only Security Logs, SIEM, EDR) | verified |
| Five-role table with full job functions and permissions (Reading Note L83–89) | Full table retained, every permission preserved | — | verified |
| “Should not receive automatically” column (D3 Example §3) | Second line in each Required Access cell | — | verified |
| Finance Employee records receipts/invoices without approving own payments; no network admin access automatically (Reading Note L89; Domain 3.md §3; transcript) | Bold in table + closing paragraph | — | verified |
| Assignments depend on organizational policy | Sentence before table | — | verified |

### 3.1.3 `topic-3-1-provisioning`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Provisioning definition and “Create Identity + Grant Required Access” | Opening paragraph | — | verified |
| Activities are examples, not a fixed sequence; prerequisites job requirement, business need, policy approval (Reading Note L96) | Prerequisite paragraph + bold “not a numbered sequence” | `re-compare` grouping (no numbers) | verified |
| HR not universal approver; verified job information informs role; designated authority approves (Reading Note L115) | Prerequisite paragraph; JSON `approvals` field and breakdown | — | verified |
| Six activities with details: AD/Cloud Identity; unique ID for accountability; roles from verified job info; read/write/modify per role; ERP/CRM/Email; initial password, Smart Card CAC/PIV, MFA token, biometrics (Reading Note L98–137) | Six `re-rows` items in two groups | — | verified |
| Permissions come automatically with the role; read-only HR portal for own attendance; credential = user ID + password (transcript 00:04:51–00:06:22) | Granting Permissions and Application Access rows; credential row | — | verified |
| Finance Joiner example (Domain 3.md §4; D3 Example §4) | Synthetic JSON identity record (Finance Employee) | `re-raw-log` JSON + field breakdown + bounded interpretation | verified (new synthetic, labelled) |
| PIV/CAC GAO image, attribution, chip stores private key and certificate, protection implementation-dependent (Reading Note L138–147) | Figure retained with original image, alt text, badge and attribution; caption rewritten without absolute claim | Authentic photograph | verified |

### 3.1.4 `topic-3-1-access-review`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Why access drifts; Periodic Access Review; line managers and data owners (Reading Note L151) | Opening paragraph, adds system owners and policy-designated authorities | — | verified |
| Six findings with definitions (all sources) | Three-column table with distinct examples and responses | — | verified |
| Findings not mutually exclusive | Paragraph before table | — | verified |
| 90 days illustrative; threshold organization-defined (Reading Note L165) | Unused Accounts row | — | verified |
| Orphaned: departed user’s account; no identifiable accountable owner even if active; activity ≠ ownership (Reading Note L193) | Orphaned row + Unused vs Orphaned paragraph (Dormant ≠ orphaned from D3 Example §5) | — | verified |
| Transcript examples: network admin accessing database (inappropriate), engineer promoted to manager (role change), unused accounts delete/disable | Table examples | — | verified |
| Finance → IT 6 months, still opens Financial Reporting System; review → authorized decision → apply → verify; Finance denied, IT allowed (Reading Note L197–204; all sources) | Paragraph + `re-steps` four-step sequence (genuine chronology) | Status markers in step 4 | verified |
| Kant: Finance Officer, SAP AP payment approval, 3 years, Internal Auditor, IT provisioned log/report read, manager no deprovision request, IT no check, both rights → serious SoD violation, quarterly review by system owner & audit manager, IGA SoD alert, Excessive/Obsolete Permissions, revoke all payment approval, future transition policy (Reading Note L206–229) | Narrative paragraphs “why / detected / fixed”; SoD qualified as “under this organization’s policy” | `d3-kant-privilege-timeline` (initial, provisioning, stale right, SoD conflict, review, remediation, verification with denied/allowed) | verified |
| Key takeaway: Mover highest creep risk; PAR + Least Privilege (Reading Note L228) | `re-takeaway` | — | verified |
| — (new) | Synthetic JSON Lines audit log of finding → decision → removal → denied/allowed checks; field table; “what it proves / does not prove” | `re-raw-log` | verified (new synthetic, labelled) |

### 3.1.5 `topic-3-1-deprovisioning`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Definition; Remove/Disable; not always delete (all sources) | Opening paragraph | — | verified |
| Provisioning vs Deprovisioning pair (Domain 3.md §6) | Opening paragraph | — | verified |
| Four triggers; Termination immediate for insider threat; Role Change partial (Reading Note L236–263) | Trigger table with scope column (partial vs full offboarding) | — | verified |
| Network Administrator moves → revoke Network Admin privileges (Domain 3.md §6) | Role Change row | — | verified |
| Four activities (Reading Note L265–292) | `re-rows`; “order varies, app-local accounts” sentence | — | verified |
| Disable ≠ Lockout (Reading Note L269); Disable vs Delete with retention/audit/file ownership/system dependency; disable ≠ all logs kept; delete ≠ all logs lost (Reading Note L294–300) | Three-row Disable/Delete/Lockout table + paragraph | — | verified |
| ENR-D3-04 full text: immediate revocation of accounts, access, digital keys, session tokens; insider threat; access/transaction logs and audit trail retained per retention policy and legal/regulatory requirements; forensic readiness; compliance auditing (Reading Note L302–309) | Two parallel `re-compare` items | — | verified (wording clarification C-3) |
| Surviving session scenario; supported revocation; verify with existing session; retain evidence; behaviour varies (Reading Note L310–311) | Scenario paragraph + four-state table + native self-check | State-transition table with text statuses | verified |
| D3 Example `[เสริม]`: end sessions, revoke tokens, evidence retention without login rights | ENR comparison lead sentence | — | verified |

### 3.1.6 `topic-3-1-iam-frameworks`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| SP 800-63 Digital Identity vs CSF broader risk management (all sources) | Scope paragraph + two-row table + exam memory line | — | verified |
| 63A Identity Proofing/IAL; 63B Authentication/AAL; 63C Federation/FAL with enrollment, authenticator, SSO details (Reading Note L320–325; generated diagram) | Three bullets + Proofing vs Authentication paragraph (D3 Example `[เสริม]`) | `d3-sp80063-areas` (no arrows) | verified |
| CSF functions incl. Govern in 2.0; PR.AA under Protect (Reading Note L331) | CSF paragraph with full PR.AA name | `d3-csf-functions` (Govern centre, five functions, no sequence arrows, Protect + PR.AA highlighted) | verified |
| Summary note “not a deep transcription of NIST” (D3 Example §7) | Kept scope to the slide-level framing; no new NIST requirements | — | verified |

### 3.1.7 `topic-3-1-iam-tools`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Seven IAM capabilities (Domain 3.md §8; D3 sum §6; transcript 00:09:43) — previously missing from the Reading Note | Opening paragraph | — | verified (added) |
| Directory Services, IdPs, Access Management Platforms with responsibilities and examples; LDAP is a protocol (Reading Note L340–361) | Three-row table + LDAP paragraph | `d3-iam-stack` logical architecture | verified |
| Directory need not act as IdP; products combine roles (D3 Example §8 `[เสริม]`) | Paragraph after figure + figure caption | — | verified |
| SAML 2.0 / OAuth 2.0 / OIDC table and mnemonic (Reading Note L366–382) | Three explanatory paragraphs, comparison table, mnemonic line | `d3-saml-concept`, `d3-oauth-roles`, `d3-oidc-concept` (conceptual, stated as not full message sequences) | verified (clarifications C-1, C-2) |
| AuthN vs AuthZ definitions (Reading Note L386–393) | Two bullets + “AuthN success ≠ access to everything” + self-check | — | verified |

### 3.1.8 `topic-3-1-least-privilege`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Definition; users, service accounts, programs (Reading Note L398) | Opening paragraph | — | verified |
| Not too little, not admin “just in case”, not equal department rights (D3 Example §9; D3 sum) | Opening paragraph | — | verified |
| Purpose: limit damage from accidental or malicious actions (Domain 3.md §9; transcript 00:11:09) | Second paragraph | — | verified |
| Finance → Accounting not Network Admin (all sources) | Second paragraph | — | verified |
| Security Analyst illustrative role (brief) | Labelled illustrative policy + before/after permission table + consequence paragraph | Table with text statuses | verified (new illustrative, labelled) |
| — (new) | Four-option native-disclosure exercise: insufficient (none), insufficient (one), excessive, sufficient | `details.re-self-check` | verified |
| Three implementation practices incl. no admin account for daily work (Reading Note L400–420) | `re-rows` | — | verified |
| Four benefits (Reading Note L422–449); transcript audit attribution reasoning | Benefits table; bounded “reduces, does not prevent every compromise” paragraph | — | verified |

## Academic clarifications (source left unchanged)

| ID | Original statement (Reading Note) | Production wording | Authority |
|---|---|---|---|
| C-1 | SAML 2.0 primary purpose “Authentication & Authorization” | Federated authentication / enterprise web SSO; assertions may carry attributes the SP uses for its own authorization decision | OASIS SAML 2.0 Core (assertions with authentication, attribute and authorization-decision statements); access decision remains at the relying SP |
| C-2 | OAuth 2.0 data format “JSON / Access Token” | Access token format is not mandated (opaque string or JWT); the token response is JSON | RFC 6749 §1.4, §5.1; RFC 9068 defines an optional JWT profile |
| C-3 | ENR-D3-04 “ต้องไม่ถูกลบทำลายโดยเด็ดขาด” (logs must absolutely not be destroyed) and revocation “โดยทันที (Immediately)” | Logs must not be deleted as part of revocation and are retained per retention policy and legal/regulatory requirements; revocation occurs immediately at the authorized effective time | Consistent with the original’s own retention-policy clause and the Reading Note caveat that disable/delete do not determine log survival |
| C-4 | PIV caption “stores private key securely” | Designed to protect keys; not a guarantee against extraction in every circumstance | Original inline caveat (implementation-dependent) moved into the main caption sentence |

## Rendering limitations recorded

- The shared parser allows no `input`, `button` or `script`; interactive demos were implemented with native `<details>` disclosures and a static state-transition table. No shared JavaScript was added.
- Generated diagrams `iamLifecycle` and `nistSp80063Framework` are no longer referenced by Objective 3.1; their content is mapped above. The generator definitions are untouched.

---

## Three-layer ledger — Objective 3.2

Baseline: `artifacts/reading-edit/domain-3/obj-3-2/before/obj-3-2-before.md`, the original 290-line `obj-3-2` section, which is identical to the original Reading Note's Objective 3.2. `B-Lnn` refers to a line in that file. Sources also include `ISC2 Update 2026/Domain 3/Domain 3.md` (Objective 3.2 slide content); the generated diagrams `biometricSensitivityCurve`, `leastPrivilegeVsSod` and `accessControlModels` in `js/core/diagram-generator.js`; and `domain-3-knowledge-map.md` KNOW-D3-016..022 with references R09–R13 and R21. The three generated diagrams are no longer referenced from Objective 3.2. Their content is mapped below, and the generator is untouched. `verified` means the destination exists in production and was checked in the rendered page.

### 3.2.1 `topic-3-2-logical-controls`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Access control splits into logical and physical (B-L8) | Opening paragraph; the dividing question is "what is being protected" | Two `re-compare` items with icons | verified |
| Logical = technology, hardware, software and policy mechanisms (B-L13). The original also listed passwords, biometrics, ACL and encryption examples | Logical item: no longer "software-only"; the examples are kept | — | verified |
| Physical = barriers protecting premises and equipment; "การ์ดรักษาความปลอดภัย" (B-L20) | Physical item: "ยามรักษาความปลอดภัย (Security Guards)" restored as the source meaning, plus "บัตรผ่านเข้าออก (Access Badges)" as an added example (C-3.2-1) | — | verified |
| Biometrics serve both sides (B-L28–44 scenario) | H4 "ชีวมิติใช้ได้ทั้งสองฝั่ง" | — | verified |
| FAR = Type II, FRR = Type I, and the CER crossing (B-L34, L41, L44; `biometricSensitivityCurve`) | Definitions with qualified Type I/II terminology, plus the FAR/FRR/CER table | `d3-biometric-tradeoff`: strictness on the x-axis, FAR (solid red) falling, FRR (dashed amber) rising, CER/EER marked at B, labelled synthetic | verified |
| Insult Rate wording in the generated diagram | Mentioned as a synonym of FRR in the definition row | — | verified |
| Threshold behaviour | Exclusive `<details name="d3-bio-threshold">` with A, B and C. Synthetic values are FAR/FRR 8/1, 3/3 and 0.5/9 %, and match the chart points | Synthetic bars inside each option | verified |
| Vault/military vs airport scenario (B-L28–43) | H4 scenario as two contrasted settings: raised threshold → FRR ↑; slightly lowered threshold → throughput, with residual FAR risk | Two `re-compare` items | verified |
| CER used as a procurement comparison (B-L41, L44 "lowest CER best") | Kept as a comparison metric, but not as the universally optimal operating point (C-3.2-2) | — | verified |
| Approved vs observed access (brief) | H4 "ตรวจผลจริงเทียบกับสิทธิ์ที่อนุมัติ": approved access vs what the system actually enforces, with review of the mismatch | Synthetic `re-raw-log` artifact (labelled synthetic) | verified |

### 3.2.2 `topic-3-2-sod`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| SoD definition, Separation of Duties synonym (B-L53) | Opening paragraph | — | verified |
| Golden rule: one critical process needs more than one person (B-L55) | Paragraph. The three-stage example is labelled illustrative, and the real number of people follows risk (≥2) | Caption of `d3-sod-workflow` | verified |
| Benefits: fraud, errors, unauthorized actions, insider threat (B-L58–61) | H4 "SoD ช่วยอะไร": wording is "reduces / makes harder", never "guarantees" (C-3.2-4) | Icon rows | verified |
| Employee A request → B approve/pay → C or System record/reconcile (B-L64–66) | H4 three-stage example; "Employee C หรือ System" preserved | `d3-sod-workflow`: A/B/C lanes, dashed duty boundaries, blocked self-approval path | verified |

### 3.2.3 `topic-3-2-polp-vs-sod`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| LP vs SoD intro (B-L69) | Opening paragraph | `d3-control-dimensions`: vertical (amount of privilege on one account), horizontal (chained work steps), and Need-to-Know as data scope; mnemonic caveat in the caption | verified |
| Comparison table: Focus, Core Rule, Primary Risk Mitigated, Keyword Trigger (B-L73–78; `leastPrivilegeVsSod`) | Full table, extended with a Need-to-Know column. The "Exam Keyword Triggers" row is kept, with no frequency claims | Focusable table wrapper and a four-column scroll hint | verified |
| LP / Need to Know / SoD triad callout (B-L81–87) | Need-to-Know is kept distinct from permission level. LP means *sufficient* access, not zero access | — | verified |
| Principles combine | H4 "ใช้ร่วมกันได้ ไม่ต้องเลือกอย่างใดอย่างหนึ่ง" | — | verified |

### 3.2.4 `topic-3-2-dac`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Definition; decision maker = resource owner (B-L91–96) | Opening paragraph. Owner authority is bounded by system and organizational policy (C-3.2-6) | — | verified |
| Owner sets and changes Read/Write/Execute (B-L103) | H4 ACL section with an ACL table | ACL table | verified |
| Pros: flexible, easy, no admin dependence (B-L110) | Pros/cons `re-compare` | — | verified |
| Cons: owner may over-share; Trojan/malware inherits user rights (B-L117) | Cons item and share-demo outcomes | — | verified |
| Owner sharing behaviour | Exclusive `<details name="d3-dac-share">` with four options: no change, add Read, add Read+Write, external share blocked by org policy | — | verified |
| Examples: NTFS permissions, Linux/Unix file permissions (B-L124) | NTFS caveat paragraph; H4 Linux example with an `ls -l` / `chmod` artifact and a synthetic-example label; ACLs not exclusive to DAC (C-3.2-7) | `<pre><code>` artifact | verified |

### 3.2.5 `topic-3-2-mac`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Definition; central authority, users cannot change (B-L129–134) | Opening paragraph | — | verified |
| Labels on objects: Unclassified, Confidential, Secret, Top Secret (B-L146) | Paragraph | `d3-mac-levels` | verified |
| Clearance on subjects via background check (B-L153) | Paragraph | `d3-mac-decision` (Clearance + Label + Need-to-Know → policy → permit/deny branches) | verified |
| Exam distinction: clearance alone is insufficient; Need-to-Know is required (B-L157; R12/R13) | Exam callout | Decision diagram plus MAC case 3 | verified |
| Pros: limits unauthorized disclosure (B-L164) / cons: inflexible, complex (B-L171) | Pros/cons | — | verified |
| Use: military, government, high-security (B-L178) | Paragraph. SELinux is explained as type enforcement and also MLS, not only military labels (C-3.2-8) | — | verified |
| Exercise (brief) | Four `<details>` MAC cases with outcomes and reasons | — | verified |

### 3.2.6 `topic-3-2-rbac`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Definition (B-L183; "most widely used" removed, C-3.2-9); decision basis = predefined job roles (B-L188) | Opening paragraph | — | verified |
| Permissions bound to roles, users assigned roles (B-L195) | Paragraph | `d3-rbac-relation`: many-to-many users ↔ roles ↔ permissions | verified |
| Pros: easy management, consistency, scalability (B-L202), plus 20 new Finance employees | Pros and onboarding example | — | verified |
| Cons: role explosion (B-L209) | H4 "บทบาทที่ดีกับบทบาทที่มีปัญหา": role explosion vs overprivileged role kept distinct; roles ≠ approvers | Compare items | verified |
| Use: hospital (doctor, nurse, pharmacist, …) (B-L216) | H4 hospital and ERP examples table | Table | verified |

### 3.2.7 `topic-3-2-abac`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Definition; decision basis = policy evaluation of attributes (B-L221–226) | Opening paragraph. Policy evaluation is distinguished from policy administration (C-3.2-10) | `d3-abac-evaluation` (subject, resource, action, environment, device → evaluation → permit/deny) | verified |
| Subject, Object, Environmental and Device attributes (B-L233–236) | Attribute table. Categories are presented as common examples, not a universal taxonomy | — | verified |
| Action must be evaluated with attributes (B-L243) | Action row in the table and in the pseudocode | — | verified |
| Finance-contract policy sentence (B-L250) | H4 policy plus the exact pseudocode form, labelled illustrative | `<pre><code>` | verified |
| Study-scope callout (B-L255–259) | Enrichment paragraph kept, with ABAC ≠ Zero Trust | — | verified |
| Evaluator (brief) | Exclusive `<details name="d3-abac-request">` with six requests showing per-condition marks and the outcome. QA re-evaluated all six against the pseudocode: 6/6 consistent | — | verified |

### 3.2.8 `topic-3-2-models-matrix`

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| Intro (B-L263) | Paragraph. The models can coexist | — | verified |
| 5-column matrix (B-L267–272; `accessControlModels`) | Full five-column matrix. "Decision Maker" renamed "Decision Basis / Authority" (C-3.2-11) | Focusable wrapper and a five-column scroll hint | verified |
| Hospital scenario: Dr. Somchai `Research_2026.docx` (DAC); Dr. Somkiat Top Secret without Need-to-Know (MAC); Emergency Nurse / Cardiologist (RBAC); nurse tablet 08:00–16:00 vs personal phone 22:00 (ABAC) (B-L275–285) | H4 scenario, with all four outcomes preserved | Icon rows | verified |
| HR Manager / IT Staff / Finance Employee (Domain 3.md RBAC slide) | RBAC role table | — | verified |
| Model identification (brief) | Five `<details>` exercise items, including a hybrid RBAC+ABAC case | — | verified |

## Academic clarifications — Objective 3.2 (source left unchanged)

| ID | Original statement | Production wording | Authority |
|---|---|---|---|
| C-3.2-1 | "การ์ดรักษาความปลอดภัย" (guard, per D3 Example "Locks, doors, guards") | "ยามรักษาความปลอดภัย (Security Guards)" kept, with "บัตรผ่านเข้าออก (Access Badges)" added as a separate example. The first draft had replaced guards with cards; the independent review flagged this (P1-1) and it was corrected | `ISC2 Update 2026/Domain 3/D3 Example.md` |
| C-3.2-2 | Takeaway: the device with the lowest CER is best | CER is a single-number comparison metric. The operating threshold is chosen by risk (vault vs airport) and is not universally optimal | Generated diagram (FAR falls / FRR rises with sensitivity); ISO/IEC 2382-37 terminology |
| C-3.2-3 | FAR = Type II, FRR = Type I stated as absolute | The Type I/II mapping is stated as depending on the null hypothesis ("the claimant is the genuine owner"). Production does not use FMR/FNMR; they are noted here only as the ISO equivalents | ISO/IEC 2382-37; ISO/IEC 19795-1 |
| C-3.2-4 | SoD "ป้องกัน…" fraud (implied absolute) | Reduces and makes fraud harder; collusion remains possible | KNOW-D3-017; NIST SP 800-53 AC-5 |
| C-3.2-5 | "ความปลอดภัยสูงสุด" claims | Softened to relative statements | Editorial accuracy |
| C-3.2-6 | DAC owner "decides" without limit | The owner decides within system and organizational constraints | R11 (NIST DAC) |
| C-3.2-7 | ACL listed as the DAC mechanism | ACLs are also used under other models | R11; SP 800-162 |
| C-3.2-8 | MAC example set implied military-only labels | SELinux is mainly type enforcement and also supports MLS | SELinux project documentation; R12 |
| C-3.2-9 | RBAC "นิยมใช้งานมากที่สุด" | Removed (unsupported prevalence claim) | R10 (NIST RBAC FAQ) |
| C-3.2-10 | ABAC "Policy Engine" as decision maker | Policy evaluation is distinct from policy authoring/approval (the figure caption and prose say this; the PDP/PAP names are not introduced) | R09 (NIST SP 800-162 §3) |
| C-3.2-11 | Matrix column "Decision Maker" | "Decision Basis / Authority", because ABAC and MAC decide by evaluating policy rather than by a person | R09, R12 |
| C-3.2-12 | Logical controls described as software mechanisms | Technology, hardware, software and policy mechanisms (the original list is kept whole) | B-L13 itself; KNOW-D3-016 |
| C-3.2-13 | MAC clearance comparison | Clearance alone does not authorize; Need-to-Know or formal access approval is also required | R12; R13 (EO 13526 §4.1(a)) |

## Rendering limitations recorded — Objective 3.2

- The parser and CSP allow no `input`, `button` or `script`. The FAR/FRR threshold "slider", the DAC permission demo and the ABAC evaluator were therefore built as exclusive `<details name>` groups with preset states. Each group is keyboard-operable and resets by closing. A free-form slider or attribute-toggle evaluator would need a shared JavaScript capability owned by the shell maintainers, which is out of scope here.
- MAC cases and model identification use plain disclosure exercises.
- The five- and four-column tables scroll inside focusable wrappers at narrow widths. A visible scroll hint precedes each one.

## Three-layer ledger — Domain 3 Review

Baseline: `artifacts/reading-edit/domain-3/review/before/review-before.md`, the original 309-line `domain-3-review` slice, identical to the original Reading Note review. `B-Lnn` refers to a line in that file. Production slice: from `<section … id="domain-3-review">` to the end of `content/isc2-cc-2026/reading-edit/domain-3.md`, generated by `artifacts/reading-edit/domain-3/review/authoring/build-review.mjs` (parity verified). `verified` means the destination exists in production and was checked in the rendered page by `tools/qa-domain-3-review.mjs` and by screenshot inspection.

Unit counts: **10 / 10** distinction pairs, **14 / 14** exam traps, **10 / 10** matrix concepts (× 4 dimensions), **12 / 12** scenarios — 46 / 46 source units.

### Section framing

| Academic source | Prose destination | Visual destination | Status |
|---|---|---|---|
| H2 title and intro sentence (B-L3–5) | Kept verbatim (trailing colon dropped) | — | verified |
| H3 `topic-3-review-scenarios` "Domain 3 Review &amp; Practical Analysis" (B-L6) | Kept as the intro heading; it stays the sidebar/inventory anchor | `book-open` heading icon | verified |
| Span anchors `topic-3-review-distinctions`, `-traps`, `-quickref` (B-L7–9) | Promoted to the H3 ids of sections 1–3. Section 4 gets the new id `topic-3-review-practice` | Overview list of the four parts (non-link, because in-content hash links break the double-hash route) | verified |

### Concept Distinctions (B-L11–153)

| Unit | Academic source | Destination | Status |
|---|---|---|---|
| A1 | Provisioning = give access; Deprovisioning = remove / disable access (B-L14–26) | Icon-led rows `user-plus` (green) / `user-minus` (red), "Give Access" / "Remove / Disable Access" in the labels | verified |
| A2 | Periodic Access Review = periodic check for residual/excess rights; Deprovisioning = the action, on triggers or after findings (B-L28–40) | Definitions kept; 4-step `re-flow` Review → Authorized Decision → Revoke → Verify (the paragraph states that Revoke is the Deprovisioning step); note that deprovisioning does not have to wait for a review cycle (leaver / contract end triggers) | verified |
| A3 | PoLP = one person's minimum necessary access; SoD = more than one person for a critical process (B-L42–54) | Two boxed items with allowed/denied status lines (Helpdesk reset ✓ / no Domain Admin ✗; "ทำได้: requester → other approver" / "ห้าม: self-approval" — meaning carried in text, not colour only); "and still sufficient to work"; "เพื่อป้องกันการทุจริต" → "ลดความเสี่ยง" (C-R-3) | verified |
| A4 | Creep = accumulation on role change without revocation; Excessive = over-granted at provisioning or broader than job (B-L56–68) | Definitions kept; SVG `d3-review-creep` (creep timeline Finance → IT with stale Finance; second new hire with over-granted Admin); note that the terms overlap, not mutually exclusive | verified |
| A5 | DAC owner discretion "อำนาจเด็ดขาด"; MAC central labels/clearances, users cannot change (B-L70–82) | Aspect rows (who decides / basis / can user change) in two columns; owner discretion qualified "within system and policy limits" (C-R-1); MAC adds Need-to-Know and policy; ACL not DAC-only note | verified |
| A6 | RBAC predefined job roles, scalable; ABAC dynamic attributes incl. Requested Action, Environment, Device Posture (B-L84–96) | Definitions kept; SVG `d3-review-rbac-abac` (Users → Roles → Permissions; Attributes + Requested Action → Policy Evaluation → Permit / Deny); coexistence note | verified |
| A7 | AuthN proves claimed identity; AuthZ what you are allowed to do (B-L98–110) | Definitions kept; synthetic example: MFA login passes, payroll request denied (`log-in` ✓ / `ban` ✗), labelled hypothetical | verified |
| A8 | Identity Proofing (SP 800-63A) real-world evidence before enrollment; Authentication (SP 800-63B) possession of credentials in daily use (B-L112–124) | Two items with `id-card` / `key`; adds "when it happens" (generally at enrollment / every login); authenticator wording aligned with Objective 3.1 and Scenario 12; term labels match Objective 3.1 "(SP 800-63A/B)" | verified |
| A9 | Logical = technology, software, policy for digital resources; Physical = premises, server rooms, hardware (B-L126–138) | Icon rows `monitor` / `door-open` with examples (ACL, firewall rules, password policy; badges, locks, guards); note logical ≠ software-only | verified |
| A10 | Disable (administrative, ≠ lockout; retention per policy and system relationships) vs Delete (retention, evidence, file ownership; logs not always destroyed) (B-L140–152) | Three items Disable / Delete / Account Lockout (lockout is anchored in B-L145; "usually temporary, some policies need an administrator to unlock"); dependencies added to Delete; note that disabling may not end open sessions/tokens | verified |

### Exam Traps (B-L155–170) — 14 cues, 4 groups, answers in native `<details>`

| New id | Source bullet | Group | Answer kept | Boundary note added | Status |
|---|---|---|---|---|---|
| T01 | B-L157 | Identity Lifecycle | Define Roles and Responsibilities | "not yet defined" is the cue | verified |
| T02 | B-L158 | Identity Lifecycle | Provisioning | covers identity, roles, access, initial credentials | verified |
| T03 | B-L159 | Identity Lifecycle | Privilege Accumulation / Privilege Creep | overlaps Excessive Permissions | verified |
| T04 | B-L160 | Identity Lifecycle | Orphaned Accounts | ownership/authorization, not inactivity alone | verified |
| T05 | B-L169 | Identity Lifecycle | Disable Account (not Delete immediately) | policy-dependent; sessions/tokens may need separate revocation | verified |
| T06 | B-L161 | Security Principles | SoD | self-approval rule | verified |
| T07 | B-L162 | Security Principles | SoD | reduces, does not guarantee (collusion) | verified |
| T08 | B-L163 | Security Principles | PoLP | still sufficient access; "อย่างยิ่งยวด" dropped (C-R-4) | verified |
| T09 | B-L164 | Access Control Models | DAC | discretion within limits; ACL not DAC-only | verified |
| T10 | B-L165 | Access Control Models | MAC | clearance alone insufficient | verified |
| T11 | B-L166 | Access Control Models | MAC | central policy enforces labels | verified |
| T12 | B-L167 | Access Control Models | RBAC | roles are not approvers | verified |
| T13 | B-L168 | Access Control Models | ABAC | evaluates action too; coexists with RBAC | verified |
| T14 | B-L170 | Digital Identity | Identity Proofing (NIST SP 800-63A) | ≠ Authentication (SP 800-63B) | verified |

Entries sharing an answer (T06/T07, T10/T11) stay separate. A cue-not-guarantee note precedes the groups. No frequency claims.

### Keyword-to-Concept Matrix (B-L172–185)

All 10 rows (Provisioning, Deprovisioning, Periodic Review, Privilege Creep, Least Privilege, SoD, DAC, MAC, RBAC, ABAC) keep all four dimensions: concept, trigger keywords (verbatim, quoted, body font), core purpose, scenario example. Bilingual column names are kept in the lead paragraph; each cell carries a short bilingual label so the 3 dimensions stack readably on phones (labelled grid instead of a 4-column table; no JS). Changed wording: Least Privilege purpose "ป้องกัน" → "จำกัด" damage spread; SoD purpose "ป้องกันการทุจริต" → "ลดความเสี่ยงการทุจริต" (C-R-3); DAC purpose "ตามความพอใจ" → "ตามดุลยพินิจ ภายในขอบเขตที่ระบบและนโยบายอนุญาต" (C-R-1). Keyword "Prevent fraud" is kept verbatim as a cue. Status: verified.

### Review Scenarios (B-L187–307)

Each scenario: number, neutral situation title, situation, question, `<details>` with answer (status line), original concept title ("หัวข้อแนวคิด"), explanation and key evidence. Automated check: no answer term in the title, situation, question or summary before reveal; no concept icons before reveal; every answer names its concept.

| # | Source | Neutral title | Changes | Status |
|---|---|---|---|---|
| 01 | B-L189–197 | ทีมพัฒนาซอฟต์แวร์ชุดใหม่ก่อนเปิดสิทธิ์ | none | verified |
| 02 | B-L199–207 | พนักงานใหม่ฝ่ายการเงินวันแรก | none | verified |
| 03 | B-L209–217 | ย้ายจากฝ่ายบริการลูกค้าไปฝ่ายการตลาด | none | verified |
| 04 | B-L219–227 | นโยบายขั้นตอนสั่งซื้อและจ่ายเงิน | "ป้องกัน" → "ลดความเสี่ยง"; collusion caveat (C-R-3) | verified |
| 05 | B-L229–237 | ขอบเขตงานของทีม Helpdesk | question "อย่างยิ่งยวด" dropped (C-R-4); sufficient-access sentence | verified |
| 06 | B-L239–247 | เอกสารผลการทดลองของนักวิจัย R&amp;D | "ห้ามอย่างเด็ดขาด" → "ไม่ได้รับอนุญาต"; "สิทธิ์ขาด" → discretion within limits (C-R-1) | verified |
| 07 | B-L249–257 | เอกสารชั้นความลับในหน่วยงานความมั่นคง | explanation adds Need-to-Know + policy; clearance alone insufficient (C-R-5) | verified |
| 08 | B-L259–267 | กลุ่มสิทธิ์ในระบบเวชระเบียน | none | verified |
| 09 | B-L269–277 | เงื่อนไขระบบโอนเงินข้ามประเทศ | all conditions kept (Finance Manager, company laptop, disk encryption, office network, international transfer, Mon–Fri, 08:30–17:00); the attribute-category labels moved from the situation into key evidence to avoid pre-reveal hints (C-R-6); all-conditions + RBAC coexistence sentence | verified |
| 10 | B-L279–287 | วันสุดท้ายของพนักงานฝ่ายขาย | answer/explanation: disabling keeps the account linked to logs; log retention depends on policy and system, keeping the account alone does not guarantee it (C-R-2) | verified |
| 11 | B-L289–297 | ผลตรวจบัญชี ERP ประจำไตรมาส | both parts kept (Orphaned Accounts + Periodic Access Review; 8 ERP accounts; 3 months); review discovers, remediation is a separate step (C-R-7) | verified |
| 12 | B-L299–307 | สมัครใช้พอร์ทัลบริการภาครัฐ | none | verified |

## Academic clarifications — Domain 3 Review (source left unchanged)

| ID | Original statement | Production wording | Authority |
|---|---|---|---|
| C-R-1 | DAC owner "อำนาจเด็ดขาด" / "สิทธิ์ขาด" / "ตามความพอใจ" (B-L75, L182, L246) | Owner discretion within system and organizational policy limits | Same as C-3.2-6 (R11, NIST DAC) |
| C-R-2 | Disable "เพื่อรักษา … Audit Logs" (B-L285–286) | Disable keeps the account for audit linkage and file ownership; log retention is governed by retention policy and system configuration | B-L145/L149 (the review's own distinction #10); 3.1 ENR-D3-04 |
| C-R-3 | SoD "เพื่อป้องกันการทุจริต" (B-L51, L181, L226) | Reduces fraud/error risk; collusion remains possible | Same as C-3.2-4 (KNOW-D3-017; NIST SP 800-53 AC-5) |
| C-R-4 | "เท่าที่จำเป็นอย่างยิ่งยวด" (B-L47, L163, L234) | "เท่าที่จำเป็นต่องาน", with access still sufficient for the job | Editorial accuracy; consistent with 3.1.8 |
| C-R-5 | MAC explanation compares label vs clearance only (B-L256) | Adds Need-to-Know and policy, as the scenario's own situation (B-L253) already states | Same as C-3.2-13 |
| C-R-6 | Scenario 09 situation carries attribute-category labels in parentheses | Labels kept, moved to the post-reveal evidence list; every condition stays in the situation | Brief: no pre-reveal answer hints |
| C-R-7 | Scenario 11 "ค้นพบและกำจัดบัญชีเหล่านี้" | Review discovers; disabling/removal per policy is the follow-up action | Brief §10 (review is not remediation); 3.1.4 |
| C-R-8 | Distinction #9 "เทคโนโลยี ซอฟต์แวร์ และนโยบาย" | Kept, plus note that logical controls are not software-only | Same as C-3.2-12 |

## Rendering limitations recorded — Domain 3 Review

- The `:::scenario` component always renders the answer and reasoning visibly, so the Review uses native `<details>` disclosures instead (no new JS, no shared-component change). The legacy component is untouched.
- In-content `href="#…"` links would break the `#/reading-edit/domain-3#anchor` route (only sidebar `[data-scroll-to]` links are routed), so the overview list is plain text.
- The Review route is `#/reading-edit/domain-3#domain-3-review`. Deep links to the section H3 ids (`#topic-3-review-traps` etc.) fall back to Objective 3.1 in the shared view selector (`selectedView`, `js/ui/screen-reading-edit.js` L129–132, read from code; not exercised in the browser), so only the review anchor is a valid direct route; this is shared-shell behaviour and out of scope.
- The matrix uses a labelled grid instead of a 4-column table so it stays readable at 390 px without horizontal scrolling or JS.

## All-domains quality pass — 2026-12-07

- Objective 3.1: two "ส่วนเสริม" info callouts added — non-human identity (bot / service account) lifecycle before 3.1.6, and AI-assisted login monitoring with an MFA factor-type recap before 3.1.8. Basis: KNOW-D3-014/-024/-025 in `ISC2 Update 2026/Domain 3/domain-3-knowledge-map.md` (marked Missing / Required supplementation in `source-review-and-coverage-analysis.md`); NIST SP 800-63B-4.
- Objective 3.2 (human accepted 2026-12-05): 3.2.4 DAC weakness now names the trojan using owner discretion to change ACLs or re-share (MAC prevents this); 3.2.7 ABAC wrap-up notes that request 2 is also deniable by RBAC and requests 3–5 show what ABAC adds. Re-acceptance requested.
- Domain 3 Review: question stems of Scenarios 03–10 made neutral so they no longer name the answer; answers and reasoning unchanged.
- Details: [all-domains-quality-refinement.md](all-domains-quality-refinement.md).
