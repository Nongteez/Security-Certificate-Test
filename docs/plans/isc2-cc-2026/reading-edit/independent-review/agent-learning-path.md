# Progressive-Disclosure Learning Path for Future Reading Note Agents

- **Author:** Agent 02 (Independent Educational Research & Reference Library)
- **Goal:** Prevent context bloat! Future domain agents MUST NOT load every research report into context. Read **Stage 1 (Foundation)** once per assignment, then load ONLY the specific **Stages 2–5** files relevant to the topic type you are refining.

---

## 5-Stage Modular Learning Path (Section 14)

| Stage | Module Name | Exact Files to Read | When to Load |
| :---: | :--- | :--- | :--- |
| **1** | **Foundation** *(Mandatory — Read Once)* | `AGENTS.md` → `MASTER-AUTHORING-GUIDE.md` → `.agents/skills/educational-visual-explainer/SKILL.md` → `references/editorial-method.md` | **Always** (every Domain 1–5 assignment). Establishes editorial freedom, semantic preservation, and ownership boundaries. |
| **2** | **Presentation Judgment** *(On Demand)* | `independent-review/advanced-explanation-strategies.md` · `independent-review/visual-grammar-and-composition.md` · `independent-review/adaptive-typography-examples.md` | Load when planning **non-prose explanations**, choosing visual grammar (Containment, Accumulation, Orthogonal Matrix, Timeline, Stack), or tuning SVG/KPI scale. |
| **3** | **Technical Communication** *(On Demand)* | `references/technical-representation.md` · `independent-review/advanced-technical-representation.md` | Load **only** for topics containing logs, SIEM, IDS/IPS, CLI/PowerShell, HTTP, DNS, firewalls, routing, IAM policies, X.509 certificates, cryptography, or worked calculations. |
| **4** | **Practical Examples** *(Targeted Lookup)* | `independent-review/editorial-transformation-examples.md` · `independent-review/golden-reference-candidates.md` (+ open `reference-demos.html` / `advanced-reference-lab.html` for visual reference) | Study ONLY the 1–2 rows matching your current topic's cognitive challenge — **never copy layouts mechanically**. |
| **5** | **Quality Review** *(Before Submission)* | `independent-review/educational-anti-patterns.md` · `.agents/skills/educational-content-reviewer/SKILL.md` · `references/review.md` | Run self-check against the 20 anti-patterns before submitting to an independent `$educational-content-reviewer` context. |

---

## Fast Topic-Type Routing Table (Zero Context Waste)

| Assigned Topic Type | Load ONLY These Targeted References | Primary Visual Check |
| :--- | :--- | :--- |
| **Definitions, Ethics, Governance Policies** (`1.5.2`, `1.5.3`, `2.1.2`, `2.3.1`) | Foundation + `advanced-explanation-strategies.md` (#1, #2, #22) + `Demo 01` / `Demo 10` | Confirm **zero unnecessary boxes or diagrams** (Mayer's Coherence). |
| **Confusable Siblings & Models** (`2.2.5 BC/DR`, `1.4.3 Controls`, `3.2.8 Models`, `2.4.4 KPI/KRI`) | Foundation + `visual-grammar-and-composition.md` + `Lab A` / `Demo 02` / `Demo 07` | Confirm **zero false arrows**; use Containment for subsets, 2D Matrix for orthogonal axes. |
| **Time, Recovery & Drift** (`2.2.6 RTO/RPO`, `2.4.3 MTTD/MTTR`, `3.1.4 Privilege Creep`, `5.3.4 Chain of Custody`) | Foundation + `visual-grammar-and-composition.md` + `Lab B` / `Lab C` | Confirm explicit `T₀` anchor, opposing time directions, or retained legacy highlights. |
| **Networks, Firewalls & Cloud** (`4.1.x`, `4.2.x DMZ/VLAN`, `4.3.x Shared Resp`) | Foundation + `visual-grammar-and-composition.md` + `advanced-technical-representation.md` (#4, #11–13, #15) + `Demo 06` | Confirm distinct device glyphs, Trust Zones, parser-safe SVG tags (no `<ellipse>`), First-Match vs Longest-Prefix-Match. |
| **Logs, SIEM, CLI, HTTP & Crypto** (`1.1.5`, `5.1.6–7`, `5.2.1–2`) | Foundation + `advanced-technical-representation.md` (#1–10, #16–17) + `Demo 04–05` + `Lab F` | Confirm 5-part evidence separation, soft-wrapped `0px` clipping, `SYNTHETIC FIXTURE` badge, bounded inference. |
| **Quantitative Risk & Math** (`1.2.2`, `4.1.4 Subnetting`, `2.4.3 Metrics`) | Foundation + `adaptive-typography-examples.md` + `Demo 08–09` + `Lab E` | Confirm pure LaTeX math, explicit units, zero false icons (`>_`), common zero-baseline bars when comparing before/after. |
