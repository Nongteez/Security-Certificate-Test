# Master Authoring Guide Integration Handoff (Non-Destructive)

- **Author:** Agent 02 (Independent Educational Research & Reference Library)
- **Recipient:** Project Owner / Shared Authoring Standard Maintainer
- **Boundary Respect:** This handoff does **not** overwrite `MASTER-AUTHORING-GUIDE.md`, `.agents/skills/`, or shared infrastructure. It maps exactly how the newly created **Advanced Educational Explanation Reference Library** integrates cleanly into the existing handbook without duplicating content.

---

## 1. Mandatory vs. Topic-Specific Reference Classification

| Tier | Reference Document | Integration Role in `MASTER-AUTHORING-GUIDE.md` |
| :--- | :--- | :--- |
| **Mandatory (Read Once)** | `independent-review/agent-learning-path.md` | Link right inside Section 2 (*Progressive Disclosure Routing*) so domain agents know which topic-specific files to skip vs. load. |
| **Mandatory (Pre-Review Check)** | `independent-review/educational-anti-patterns.md` | Link in Section 6/7 (*Quality Review*) as the 20-item concrete anti-pattern self-check before invoking `$educational-content-reviewer`. |
| **Topic-Specific (On Demand)** | `independent-review/advanced-explanation-strategies.md` | Link alongside `references/explanation-patterns.md` when choosing among all 22 nuanced strategies (e.g., *Shared-Scenario*, *Scope & Containment*, *Accumulation*, *Decision Flow*). |
| **Topic-Specific (On Demand)** | `independent-review/visual-grammar-and-composition.md` & `adaptive-typography-examples.md` | Link from `references/visual-patterns.md` when designing non-box SVGs (`Containment`, `Accumulation`, `Bidirectional Timeline`, `Layered Stack`) or tuning rendered text scale. |
| **Topic-Specific (On Demand)** | `independent-review/advanced-technical-representation.md` | Link from `references/technical-representation.md` for topics needing the concrete 5-part breakdown across all 18 cybersecurity artifact families. |
| **Topic-Specific (Targeted Lookup)** | `independent-review/editorial-transformation-examples.md` & `golden-reference-candidates.md` | Link from `golden-reference-library.md` for concrete *Before → After* label compression and all 26 Domain 1–5 candidate mappings. |
| **Archival / Audit Evidence** | `independent-review/advanced-reference-library-report.md` & `generalization-evaluation.md` | Keep in background reference index; agents do NOT need to load these during normal topic authoring. |

---

## 2. Overlap, Conflict Audit & Recommended Deduplication

1. **Zero Contradictions Found:** All 11 new Advanced Reference Library files align 100% with the existing `MASTER-AUTHORING-GUIDE.md` (`768px`, `16px / 1.8` body, `--re-viz-*` SVG tokens, `<details class="re-self-check">`, parser SVG tag allowlist, `Pending Human Approval` labeling).
2. **Helpful Minor Rule Addition Surfaced by Generalization Test:** Add one explicit line to `visual-patterns.md` / `MASTER-AUTHORING-GUIDE.md`: *"Always use `class="reading-diagram-svg"` on inline SVGs rather than inline `style="..."` attributes so CSP stays strict without `unsafe-inline`."* (Caught in our `D5 5.3.4` fresh-agent draft!)
3. **Avoid Duplicating Explanations Between Skill Refs & Library:** Keep `.agents/skills/educational-visual-explainer/references/` concise (`<100` lines each for fast activation) and point to `independent-review/*` strictly for deep worked examples and visual labs (`reference-demos.html`, `advanced-reference-lab.html`).

---

## 3. Strongest Candidate Examples to Promote After Human Approval

1. **Plain Prose & Restraint:** `Demo 01` (Due Care vs Due Diligence) & `Demo 10` (ISC2 Code of Ethics + `<details>`).
2. **Scope & Containment:** `Lab A` (`BC vs DR` nested containment SVG — zero arrows).
3. **Accumulation:** `Lab B` (`Privilege Creep` stepped JML accumulation SVG).
4. **Bidirectional Time Axis:** `Lab C` (`RPO ← | T₀ | → RTO + WRT ≤ MTD`).
5. **Layered Protection:** `Lab D` (`Defense in Depth` vertical tapered stack).
6. **2D Orthogonal Matrix + Disclosure:** Hardened Domain 1 `1.4.3` (`d1-overlapping-controls-matrix` + `<details>`).
7. **Worked Math + Proportional ROI:** Hardened Domain 1 `1.2.2` (`d1-ale-safeguard-roi`) + `Lab E` (`Adaptive Typography`).
8. **Network Topology + Ordered Policy:** `Demo 06` (`DMZ` with distinct glyphs + Top-Down First-Match table) contrasted with `Lab F3` (Longest-Prefix-Match Routing).
9. **5-Part Technical Evidence:** `Demo 04` (`RFC 5424 Syslog`), `Demo 05A/B` (`Terminal + HTTP 403`), and `Lab F1–F3` (`Windows 4625`, `Suricata IPS`, `OCSF SIEM`, `DNS`, `PowerShell SHA-256`, `X.509 Public-Only`).

---

## 4. Preventing Rigid Template Imitation & Verifying Actual Learning Transfer

- **Never mandate a visual component count per topic:** Require agents to write a 1-line *Visual Justification* before adding any SVG or card; if prose communicates the relationship faster, omit the visual.
- **Enforce `agent-learning-path.md` progressive disclosure:** As proven in `generalization-evaluation.md`, skipping visual HTML labs during initial planning prevents agents from copying box coordinates mechanically and encourages fresh, domain-fitted visual grammar.
- **Verify learning transfer via Blind-Reader & Self-Check Tests:** Every independent `$educational-content-reviewer` pass must attempt the topic's `<details class="re-self-check">` scenario using *only* the lesson's taught scope and confirm zero undefined prerequisite jargon.
