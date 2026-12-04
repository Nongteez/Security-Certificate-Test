# Independent Educational Quality Audit — Domain 1 Pilot & Skill Architecture

- **Author:** Agent 02 (Independent Educational Research, Content Design & QA)
- **Audit Target:**
  1. Initial shared skill (`.agents/skills/educational-visual-explainer/`, `SKILL.md` SHA-256 `6B02C52F...`)
  2. Agent 01's newer draft skills (`.agent/skills/educational-visual-explainer/` and `.agent/skills/educational-content-reviewer/`) inspected at baseline commit `474d9ec1e38398e04de9ed60a49dfb39c4262703`
  3. All **5 Domain 1 pilot topics** in `content/isc2-cc-2026/reading-edit/domain-1.md` (SHA-256 `A20C20FD...`): `1.1.1`, `1.1.2`, `1.1.5`, `1.2.2`, and `1.4.3`.
- **Verification Basis:** Direct source-line audit of `domain-1.md` + visual inspection of all 7 prior pilot screenshots (`artifacts/reading-edit/educational/after/d1-*.png`) + live Chrome CDP DOM audit (`1440×900` Light) with 2 focused evidence captures (`pilot-finding-1-2-2-math-icons-light.png`, `pilot-finding-1-1-5-flow-and-log-light.png`).

---

## 1. Executive Verdict on the Reported `87.4/100` Pilot Score

Agent 01's `docs/plans/isc2-cc-2026/reading-edit/educational-pilot.md` reports a pilot average of **`87.4 / 100`** across the 5 Domain 1 pilot topics. **Independent evidence shows this score significantly overstates rollout readiness.**

Why `87.4/100` is misleading:
1. **Self-graded rubric without blocking gates:** Two real academic/pedagogical qualifications in `1.1.2` (AES-256 In-Transit phrasing and unqualified hash-mismatch rejection claim) were recorded as notes inside `educational-pilot.md` (line 19) **without fixing `domain-1.md` where students actually read**.
2. **Broken DOM & hidden technical evidence were missed:** Live Chrome inspection of `1.1.5` shows a real DOM nesting bug inside `.re-flow` (`2. → ประเมินคำขออ่าน`) and **`454px` of horizontally clipped raw log text** (`scrollW: 1172px` vs `clientW: 718px`), hiding the exact `STATUS="DENIED_UNAUTHORIZED"` evidence on desktop.
3. **Misleading icons & visual noise went unpenalized:** In `1.2.2`, financial ALE/SLE worked math boxes carry a **terminal prompt icon (`>_`)** and the calculation pipeline uses an **ECG heartbeat icon**, while stacking 8 bordered/accented containers in a single topic.
4. **Accessibility gaps were unmeasured:** Across the 5 pilot topics, Chrome DOM inspection counted **11 unhidden decorative `<svg>` elements** lacking `aria-hidden="true"` and **8 legacy `.reading-intro-label` heading-styled elements**.

**Independent Audit Verdict:** The pilot proved valuable structural progress (clean KaTeX math rendering, improved 768px reading measure, calmer whitespace vs. original Reading Notes), **but the underlying skill and pilot topics are NOT ready to scale to 124 topics until P0/P1 defects are resolved.**

---

## 2. Distinction Between Initial Skill (`.agents/skills/`) and Newer Draft (`.agent/skills/`)

| Dimension | Initial Skill (`.agents/skills/educational-visual-explainer/`) | Agent 01 Newer Draft (`.agent/skills/educational-visual-explainer/` + `educational-content-reviewer/`) | Independent Finding |
| :--- | :--- | :--- | :--- |
| **Files Present** | `SKILL.md`, `references/visual-patterns.md`, `references/review.md` | `SKILL.md`, `references/editorial-method.md`, `references/technical-representation.md`, plus separate `educational-content-reviewer/SKILL.md` | **P0 Split-Brain Risk:** Both copies coexist; `.agent/AGENTS.md` prefers `.agent/skills/`, whereas Codex/other tooling discovers `.agents/skills/`. |
| **Reference Integrity** | Internal links valid | `.agent/skills/educational-visual-explainer/SKILL.md` (L20–23) references `references/visual-patterns.md`, `references/review.md`, and `../../../docs/plans/isc2-cc-2026/reading-edit/authoring-workflow.md` — **none exist at those paths!** | **P0 Broken References:** Any agent activating the newer skill hits 3 dead links immediately. |
| **Editorial Depth** | Visual-first; weak semantic taxonomy | Adds `editorial-method.md` and `technical-representation.md` (meaningful progress!) | Still lacks: Expertise Reversal guardrails, blind-reader comprehension testing, explicit mapping for all 21 semantic roles, Thai SVG headroom math, and native `<details>` self-check disclosure. |
| **Pilot Alignment** | Pilot topics were authored under the initial skill | Pilot topics in `domain-1.md` have **not yet been re-audited or remediated** under the newer draft | All 5 Domain 1 pilot findings below reflect the live `domain-1.md` currently in the repo. |

---

## 3. Live Chrome DOM Telemetry Across the 5 Pilot Topics

Measured in headless Chrome (`1440×900`, Light theme, `#reading-notes-edit` Domain 1, zero console/network errors):

| Pilot Topic | Total SVGs | Unhidden Decorative SVGs (`!aria-hidden`) | Legacy `.reading-intro-label` | Heading Sequence Inside Topic | KaTeX Errors | Concrete Live Chrome Defects |
| :--- | :---: | :---: | :---: | :--- | :---: | :--- |
| **1.1.1 Core Concepts** | 2 | **1** | 1 | `H3, H4, H4, H5, H5` | 0 | Legacy hamburger-menu SVG icon; repeated `Customer Database` example right after intro prose. |
| **1.1.2 CIA Triad** | 6 | **4** | 4 | `H3, H4, H4, H5, H4, H5, H5, H5, H4, H5, H5, H4, H5, H5, H5` | 0 | **15 headings** in one topic (heading fatigue); 8-acronym EHR box appears *before* defining C/I/A. |
| **1.1.5 AuthZ & Acct** | 2 | **1** | 1 | `H3, H4, H5, H5, H5, H4, H4, H5` | 0 | **`.re-flow` DOM bug** (`2. → ประเมินคำขออ่าน`); **raw log clips `454px` off-screen** (`1172px` vs `718px`); UI says `HTTP 403` while log is custom key-value audit format. |
| **1.2.2 Quant Risk** | 6 | **5** | 2 | `H3, H4, H5, H5, H4, H4, H5, H4, H5` | 0 | **Terminal `>_` icon on financial math**; **ECG icon on Calculation Pipeline**; Unicode `→` inside KaTeX; mixed `$` currency formatting. |
| **1.4.3 Overlapping Controls** | 1 | 0 | 0 | `H3` | 0 | **Defeated self-check** (answer printed immediately beneath question with no disclosure); lacks 2D orthogonal visual. |

*Evidence captures (created by Agent 02 in Chrome):*
- `artifacts/reading-edit/independent-review/pilot-finding-1-2-2-math-icons-light.png` (confirms terminal `>_` icon on SLE worked calculation in `1.2.2`)
- `artifacts/reading-edit/independent-review/pilot-finding-1-1-5-flow-and-log-light.png` (confirms `2. → ประเมินคำขออ่าน` `.re-flow-link` nesting defect and `HTTP 403 Forbidden` claim separated from file-audit log in `1.1.5`)

---

## 4. Topic-by-Topic Audit Across All 6 Quality Dimensions

### Topic 1: `1.1.1 Core Security Concepts & Assets` (`domain-1.md` L9–52)
- **What Works Well:** Clear opening definition of Assets and why security balances protection against business utility; concise 3-part breakdown of Asset / Threat / Vulnerability.
- **Academic & Teaching Weaknesses:** Immediately repeats `Customer Database` in both intro prose and the following boxed list (Mayer's Redundancy violation). Lacks a compact conceptual relationship visual showing *where* a Security Control intervenes between Threat, Vulnerability, and Asset (whereas prose lists them linearly).
- **Editorial, Visual & Accessibility Weaknesses:** Retains legacy `.reading-intro-label` with a generic hamburger-menu icon (`L23`, missing `aria-hidden="true"`).

### Topic 2: `1.1.2 The CIA Triad` (`domain-1.md` L54–195)
- **What Works Well:** Distinguishes Confidentiality, Integrity, and Availability clearly in later subsections with concrete healthcare context.
- **Academic Accuracy Defects (P0):**
  1. `L66` writes `"เข้ารหัสด้วย AES-256 ทั้งขณะส่งผ่านเครือข่าย (In-Transit) และขณะจัดเก็บ (At-Rest)"` — **technically imprecise:** AES-256 is a symmetric block cipher, whereas In-Transit protection uses a transport protocol (e.g., TLS 1.3, which may negotiate an AES-256-GCM cipher suite). A novice reading `L66` learns to equate AES-256 directly with a network transport protocol.
  2. `L67` states `"หากผลแฮชไม่ตรง ระบบจะปฏิเสธการจ่ายยาทันที"` as an unqualified absolute fact, omitting that hashing detects modification while enforcement depends on application verification logic / digital signature workflows.
  3. **Critical QA Process Failure:** Agent 01 acknowledged both issues in `educational-pilot.md` (L19) but **left `domain-1.md` unedited**, demonstrating why external review notes cannot substitute for inline academic qualification.
- **Teaching Sequence & Cognitive Load Defect (P1):** `L62–72` opens the entire topic with a dense `Hospital EHR System` box packed with **8 undefined technical terms** (`AES-256`, `In-Transit`, `At-Rest`, `SHA-256`, `Digital Signature`, `Redundant Database Server`, `UPS`, `Dual ISP`) *before* teaching what Confidentiality, Integrity, or Availability mean. Violates ISO 24495-1 and Sweller's prerequisite sequencing.
- **Editorial & Accessibility Defects (P2):** Contains **15 heading tags** (`H3`/`H4`/`H5`) inside one topic, fragmenting reading rhythm, plus **4 unhidden decorative SVGs** and 4 legacy `.reading-intro-label` wrappers.

### Topic 3: `1.1.5 Authorization & Accounting` (`domain-1.md` L287–359)
- **What Works Well:** Strong pedagogical framing ("ล็อกอินผ่านเหมือนกัน แต่เปิดไฟล์ได้คนเดียว") that cleanly contrasts Authentication vs. Authorization using Alice (`Finance_Senior`) and Bob (`Marketing_Intern`).
- **Technical Representation Defects (P1):**
  1. **Protocol vs. Audit Schema Mismatch:** The UI compare card (`L313`) asserts `ปฏิเสธการเข้าถึง (HTTP 403 Forbidden)`, yet the accompanying raw log (`L326–327`) is a custom synthetic file-audit line (`ACTION="READ" TARGET="Q4_Audit_Report.xlsx" STATUS="DENIED_UNAUTHORIZED"`) with **zero HTTP status code `403`, zero HTTP method/URI, and zero explanation** bridging the HTTP layer and the application audit log.
  2. **Clipped Core Evidence on Desktop (Chrome-verified):** `.re-raw-log` overflows by **`454px`** horizontally (`scrollW: 1172px`, `clientW: 718px`), cutting off the exact `STATUS="SUCCESS"` and `STATUS="DENIED_UNAUTHORIZED"` tokens unless the student manually scrolls inside the code strip.
- **Visual / DOM Bug (P1 — Chrome-verified):** Inside `.re-flow` (`L298–302`), the connector `<span class="re-flow-link">→</span>` renders as the first child inside `<li>` #2, producing **`2. → ประเมินคำขออ่าน`** (visible in `pilot-finding-1-1-5-flow-and-log-light.png`).
- **Accessibility Defect (P2):** `1` unhidden decorative SVG; raw log scroll region lacks explicit wrapping or clear visual cue when clipped.

### Topic 4: `1.2.2 Quantitative Risk Analysis & Formulas` (`domain-1.md` L624–748)
- **What Works Well:** KaTeX renders equations cleanly with zero `.katex-error` nodes; covers `AV`, `EF`, `SLE`, `ARO`, `ALE`, and safeguard cost-benefit logic thoroughly.
- **Visual & Iconography Defects (P1 — Chrome-verified):**
  1. Both financial worked-example boxes (`L663`, `L702`) display a **CLI terminal prompt icon (`>_`)** next to `"ตัวอย่างการคำนวณ SLE:"` / `"ตัวอย่างการคำนวณ ALE:"` (visible in `pilot-finding-1-2-2-math-icons-light.png`). A shell prompt icon on financial risk math is semantically false and distracts readers.
  2. `Calculation Pipeline` (`L712`) uses an **ECG medical heartbeat pulse icon** for a multiplication chain (`AV × EF = SLE × ARO = ALE`).
  3. **Container Fatigue:** Stacks **8 bordered/accented visual containers** inside one topic (mixing `.reading-concept-item`, `.reading-formula-card`, `.re-worked-example`, `.reading-example-box`, and tip callout).
- **Editorial & Mathematical Representation Defects (P1–P2):**
  1. Uses bare Unicode arrow inside KaTeX math mode (`$→ ARO = 2$` at `L677–681`, `L705–706`) instead of standard LaTeX `\rightarrow` or plain prose outside math delimiters.
  2. Inconsistent currency notation (`10,000/ปี` vs `$10,000/ปี`) inside a dense ~100-word tip block (`L725`).
  3. Lacks a proportional before-vs-after safeguard visual (which immediately clarifies why `$10k` control cost + `$5k` residual ALE beats `$40k` baseline ALE — demonstrated in our Demo 09).
- **Accessibility Defect (P2):** **5 unhidden decorative `<svg>` elements** in this single topic (almost half of the pilot's total).

### Topic 5: `1.4.3 Contextual & Overlapping Controls` (`domain-1.md` L1118–1149)
- **What Works Well:** Shortest, calmest topic in the pilot (`0` unhidden SVGs, `0` legacy intro labels, crisp 4-row table mapping CCTV / Firewall / Guard across Category vs. Function).
- **Teaching & Transfer Defect (P1):** The transfer self-check question (`L1131`) is immediately followed on `L1133` by the full answer in plain visible text with zero friction or disclosure. Learners see the answer in the same saccade as the question, eliminating retrieval practice.
- **Visual Opportunity (P2):** Because the core concept is **two orthogonal axes** (Control Category × Control Function, with zero chronological sequence), a compact 2D orthogonal SVG matrix (our Demo 07) communicates simultaneous multi-function membership far more intuitively than a flat table plus a legacy numbered `3-step` blue callout box.

---

## 5. Summary of Audit Scores vs. Independent Findings

| Quality Dimension | Pilot Strengths | Unresolved Weaknesses Blocking 124-Topic Scale |
| :--- | :--- | :--- |
| **Academic Quality** | Accurate ISC2 CC 2026 scope & bilingual terminology overall | Inline qualifications missing in `1.1.2` (`AES-256` transport phrasing; absolute hash-rejection claim) despite pilot notes flagging them. |
| **Teaching Quality** | Strong Alice/Bob mental model in `1.1.5`; good calm prose in `1.4.3` | Jargon front-loading before definitions in `1.1.2`; defeated visible-answer self-check in `1.4.3`. |
| **Editorial Quality** | 768px measure and Thai-English readability vastly better than original notes | 15 headings in `1.1.2`; 8 stacked boxes in `1.2.2`; mixed `$` formatting and dense 100-word tip wall in `1.2.2`. |
| **Visual Quality** | Clean whitespace and readable typography | Wrong semantic icons (`>_` terminal on math, ECG pulse on pipeline); `.re-flow` arrow inside `<li>` #2; missing orthogonal & proportional visual archetypes. |
| **Technical Representation** | Dedicated dark code surface exists (`.re-raw-log`) | `454px` desktop horizontal clipping hides key audit fields in `1.1.5`; `HTTP 403` claim mismatched against non-HTTP synthetic audit record. |
| **Accessibility** | Zero KaTeX errors; good base body contrast & 16px size | `11` unhidden decorative SVGs missing `aria-hidden="true"`; `8` legacy heading-styled `.reading-intro-label` nodes; no `<details>` support in parser for accessible self-checks. |
