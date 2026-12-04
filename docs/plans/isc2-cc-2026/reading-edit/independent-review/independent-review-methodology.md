# Independent Educational Review Methodology — Process, Severities & Blocking Criteria

- **Author:** Agent 02 (Independent Educational Research, Content Design & QA)
- **Scope:** Section 13 — Designing an independent educational quality review process that evaluates actual understanding, academic accuracy, technical fidelity, and accessibility rather than merely checking whether an author followed a template.

---

## 1. Why Template-Compliance & Self-Graded Scores Fail

Our audit of the Domain 1 pilot (`87.4/100`) proved that numeric rubrics without hard blocking gates allow serious defects to pass:
- Academic caveats in `1.1.2` were recorded in external review notes (`educational-pilot.md` L19) while leaving student-facing text (`domain-1.md` L66–67) unqualified.
- Visually neat pages still passed with a broken `.re-flow` arrow inside `<li>` #2 (`1.1.5`), `454px` horizontally clipped log evidence (`1.1.5`), terminal `>_` icons on financial math (`1.2.2`), defeated open-answer self-checks (`1.4.3`), and `11` unhidden decorative SVGs.

**Core Rule:** *A lesson must NEVER pass solely because it looks attractive, follows a skill checklist, or passes automated layout scripts.*

---

## 2. Five-Stage Independent Review Protocol

Every topic or domain batch must be reviewed by a **separate, read-only reviewer context** (no shared authoring bias) executing five mandatory passes:

### Pass 1 — Source Traceability & Inline Qualification Audit
- Compare every claim, definition, formula, unit, and exception in the edited lesson directly against `ISC2 Update 2026/` official source materials and the original `reading/` file.
- Verify that every caveat or edge case exists **inline where students read the claim** — never solely inside an external QA log.
- Verify all required topic IDs, anchors, and exam-relevant English terms are preserved.

### Pass 2 — Blind-Reader Comprehension & Prerequisite Pass *(Adapted from Anthropic `doc-coauthoring` Stage 3)*
- Read the rendered lesson *before* consulting the author's design notes or source worksheet, role-playing an ISC2 CC novice encountering the topic for the first time.
- Flag every undefined acronym introduced before its core definition (ISO 24495-1 violation — as observed in `1.1.2` EHR box).
- Attempt the topic's transfer self-check using **only** information taught in that topic. Flag any self-check whose answer is visible in the same eye fixation without disclosure (`1.4.3`), or whose reasoning requires untaught leaps.
- Test for **Expertise Reversal / Over-Scaffolding** (Sweller): flag simple 2-sentence definitions bloated into tall cards or unnecessary flowcharts.

### Pass 3 — Semantic & Technical Artifact Fidelity Pass
- Independently classify each block's semantic role (from the 21-role taxonomy) and confirm no two incompatible roles were flattened into the same format (e.g., orthogonal relationship drawn with sequence arrows; raw log converted into a generic UI card).
- Validate every technical artifact against its real standard (RFC 5424 Syslog, RFC 9112 HTTP/1.1, Windows Event IDs, Suricata EVE JSON, RFC 5280 X.509, ordered firewall tables, Longest-Prefix-Match routing).
- Confirm all synthetic fixtures use RFC 5737 / RFC 2606 safe documentation values and carry an explicit `Synthetic` badge.
- Confirm every icon matches its literal semantic domain (zero `>_` terminal icons on math; zero decorative icons lacking `aria-hidden="true"`).

### Pass 4 — Live Chrome Browser, Theme, Reflow & Accessibility Pass
- Inspect the actual built lesson in Chrome across `1440×900` Light, `1440×900` Dark, `1024×768` (sidebar collapsed/expanded), and `200%` reflow check (`720×450` or native browser zoom — explicitly reporting which method was used).
- Verify: `0px` horizontal page overflow; `0px` hidden horizontal clipping on primary raw log/HTTP evidence on desktop; `0` clipped SVG `<text>` nodes; Thai vowel/tone-mark headroom; Light & Dark contrast; `0` KaTeX render errors; keyboard focusability (`tabindex="0"`) on scrollable tables/code regions; `aria-hidden="true"` on decorative SVGs; `role="img" aria-label="..."` on informative diagrams; dev-only `axe-core` audit pass.
- Clearly distinguish **actual browser inspection** vs. **source-code inspection** vs. **untested checks** (such as live NVDA/VoiceOver screen-reader speech).

### Pass 5 — Verdict & Evidence-Backed Remediation Loop
- Issue one of three dispositions:
  - **`BLOCKED`** — Any Blocker (`P0`) present; cannot merge or accept regardless of numeric score.
  - **`NEEDS REVISION`** — Zero Blockers, one or more Significant (`P1`) defects present; requires targeted fix and re-verification.
  - **`RECOMMENDED FOR OWNER ACCEPTANCE`** — Zero Blockers, zero unresolved Significant defects, complete browser evidence attached. *(Final rollout acceptance always remains a human owner decision.)*

---

## 3. Severity Classification Matrix (All 10 Defect Categories — Section 13)

| # | Defect Category | Blocker (`P0` — Rejects Approval) | Significant (`P1` — Must Fix Before Acceptance) | Minor (`P2` — Fix in Polish Pass) | Optional (`P3` — Author Discretion) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Academic Errors** | Factually wrong definition, protocol conflation (`AES-256` = transport protocol), wrong formula/unit, private key shown inside X.509 cert, unqualified absolute claim contradicting ISC2 exam truth. | Ambiguous wording that allows a plausible exam misinterpretation without outright falsehood. | Minor phrasing imprecision that does not alter technical meaning. | Alternative phrasing preference. |
| 2 | **Missing Academic Content** | Omitted ISC2 CC 2026 exam objective, missing core term/formula/exception, or dropped topic ID/anchor. | Missing supporting qualification or exam boundary condition present in source material. | Minor secondary example omitted while concept remains complete. | Extra optional enrichment beyond ISC2 scope. |
| 3 | **Misleading Diagrams** | Sequence arrows implying false chronology on non-temporal concepts (CIA, overlapping controls, ethics priority); continuous arrow crossing a denied firewall boundary; non-zero baseline distorting chart proportions. | Identical generic boxes hiding device/trust-zone distinctions where topology matters; clipped or crossing SVG labels; broken DOM connectors (`.re-flow` arrow inside `<li>` #2). | Slight spacing imbalance or sub-optimal gutter label placement. | Minor color-harmony polish. |
| 4 | **Incorrect Technical Artifacts** | Corrupted/mutated source evidence; wrong HTTP code (`401` vs `403` swapped); missing HTTP header/body blank line; synthetic log falsely presented as real incident; real sensitive/production IP or secret leaked. | Generic UI card replacing a raw log where authentic recognition is taught; protocol/schema mismatch (`HTTP 403` UI claim paired with non-HTTP audit log); desktop horizontal clipping hiding key evidence (`454px` in `1.1.5`). | Missing `SYNTHETIC` badge on obviously illustrative RFC 5737 snippet; slightly verbose CLI output. | Alternate realistic syntax color tint. |
| 5 | **Weak Teaching Sequence** | Prerequisite inversion that blocks core comprehension (e.g., testing calculation before defining variables). | Front-loading 6+ undefined technical terms before defining core concepts (`1.1.2` EHR intro); defeated visible-answer self-check (`1.4.3`). | Abrupt transition between two adjacent subsections. | Alternate narrative hook. |
| 6 | **Poor Examples** | Example contradicts the principle it illustrates or teaches insecure practice without warning. | Unbounded example easily mistaken for a universal rule; repetitive example duplicating intro prose verbatim (`1.1.1`). | Slightly dated or generic scenario context. | Swapping industry domain (e.g., finance vs. healthcare). |
| 7 | **Information Hierarchy Problems** | Core definition or critical warning buried/hidden so learners miss the topic's main objective. | Excessive heading fragmentation (`15` headings in `1.1.2`); stacked container fatigue (`8` bordered boxes in `1.2.2`); dense 100-word mixed-format tip wall (`1.2.2` L725). | Minor legacy `.reading-intro-label` styling inconsistency; inconsistent currency symbol (`10,000` vs `$10,000`). | Micro-tuning vertical rhythm. |
| 8 | **Visual Composition Problems** | Broken layout rendering content unreadable or overlapping text in Light or Dark mode. | Semantically false icons (`>_` CLI prompt on financial math, ECG pulse on formula pipeline); Thai diacritics touching SVG box borders. | Inconsistent stroke weights across icons on the same page. | Minor alignment refinement (`2–4px`). |
| 9 | **Accessibility Defects** | Unreadable contrast (`<4.5:1` body / `<3:1` UI/diagram strokes) in Light or Dark mode; keyboard trap; page horizontal overflow breaking 200% zoom reflow. | Unhidden decorative SVGs polluting screen-reader output (`11` across Domain 1 pilot); informative SVG missing `role="img"` + `aria-label`; skipped heading levels breaking document outline; unfocusable horizontal scroll container. | Redundant ARIA attributes where native HTML suffices. | Adding extra descriptive `aria-describedby` polish. |
| 10 | **Optional Stylistic Improvements** | *(Never Blocker)* | *(Never Significant)* | Minor wording rhythm or sentence length trimming. | Personal prose tone or visual taste preferences that do not affect learning, accuracy, or accessibility. |

---

## 4. Non-Negotiable Blocking Acceptance Criteria

A Reading Note (Edit) topic is **automatically blocked** from owner acceptance if **any** of the following is true:
1. Any **Academic Error (`P0`)** or **Missing Academic Content (`P0`)** remains unresolved inline in the student-facing Markdown file.
2. Any **Misleading Diagram (`P0`)** implies false chronology, false permission traversal, or distorted quantitative scale.
3. Any **Technical Artifact (`P0`)** corrupts source bytes/fields, mixes real sensitive data, or violates basic protocol framing (e.g., HTTP blank-line delimiter, X.509 public-only invariant).
4. Any **Significant (`P1`)** defect in teaching sequence, clipped primary evidence, broken DOM connectors (`.re-flow`), semantically false icons (`>_` on math), or WCAG 2.2 AA accessibility remains open without an explicit owner waiver.
5. Browser verification evidence is missing, fails in Dark mode or `1024px` / `200%` reflow, or conflates source-code inspection with real Chrome rendering.
