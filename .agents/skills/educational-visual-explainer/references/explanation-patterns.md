# Explanation Patterns Reference (16 Pedagogical Strategies)

Use these patterns to exercise **educational judgment**, not to force every lesson into a fixed template. Before choosing a pattern, explicitly decide: *(1) what the learner needs to understand, (2) essential vs. supporting detail, (3) prerequisites, (4) likely misconceptions, (5) whether a visual materially improves clarity, (6) what belongs in prose vs. diagram, and (7) what can be stated more concisely.* A single topic may combine 2–3 patterns naturally.

---

## 1. Plain Prose
- **When to use:** Concise definitions, ethical priority rules, legal distinctions, caveats, or any concept that two clear paragraphs explain faster than a visual.
- **When NOT to use:** Multi-attribute comparisons (3+ items across 3+ axes), spatial network zones, or multi-step numerical derivations.
- **Structure:** Core answer/definition in 1–2 sentences → distinguishing boundary or short inline example → optional closing qualification.
- **Hierarchy:** One idea per paragraph (2–4 sentences); bold only the 1–2 load-bearing terms per paragraph.
- **Visual pairing:** None (Mayer's Coherence Principle & Sweller's Expertise Reversal).
- **Common mistakes:** Wrapping a 2-sentence definition inside a tall bordered card or slapping a decorative icon beside every paragraph.
- **Golden references:** `Demo 01` (Due Care vs. Due Diligence), `Demo 10` (ISC2 Code of Ethics), Domain 1 `topic-1-1-core-concepts` (after lab).

## 2. Conceptual Explanation
- **When to use:** Abstract foundational models (CIA Triad, GRC, Defense in Depth, Zero Trust) where learners must grasp *why* components coexist.
- **When NOT to use:** Step-by-step operational procedures or exact wire formats.
- **Structure:** Central question → core principle → how parts reinforce one another → boundary/limit of the concept.
- **Hierarchy:** Lead with the unifying concept; keep sub-components visually subordinate so they read as parts of one model.
- **Visual pairing:** Compact conceptual diagram or grouped `.re-rows` without sequence arrows.
- **Common mistakes:** Drawing complementary concepts (C, I, A or G, R, C) as a numbered chronological chain `1 → 2 → 3`.
- **Golden references:** Domain 1 `topic-1-1-cia-triad` (lab), Domain 2 `topic-2-2-bc-vs-dr`.

## 3. Mechanism Explanation
- **When to use:** Explaining *how* a control or protocol actually works under the hood (hashing vs. encryption, MFA factors, stateful firewall inspection, RBAC/ABAC evaluation).
- **When NOT to use:** Pure governance terminology or policy definitions without technical mechanics.
- **Structure:** Input/trigger → rule or transformation engine → concrete output/enforcement → what the mechanism *cannot* prevent.
- **Hierarchy:** Highlight the decision point or transformation boundary; keep secondary implementation trivia out of the main flow.
- **Visual pairing:** Annotated protocol frame, permission matrix, or compact state/architecture SVG.
- **Common mistakes:** Substituting hand-wavy metaphors ("encrypts the network") for accurate mechanism boundaries (`TLS` for transport vs. `AES-256` cipher).
- **Golden references:** `Demo 05B` (HTTP/1.1 403 vs. 401), Domain 5 `topic-5-1-hashing-digital-signatures` (lab).

## 4. Process Explanation
- **When to use:** Genuine chronological workflows where Step B depends on Step A (Incident Response 6 phases, Patch Management 5 steps, Change Management 7 steps, Risk Management Lifecycle).
- **When NOT to use:** Non-sequential categories (Control Categories, Code of Ethics Canons, Cloud Deployment Models).
- **Structure:** Trigger/entry condition → ordered numbered steps with verb + concrete artifact/output per step → feedback/review loop if applicable.
- **Hierarchy:** Group 5–7 steps cleanly vertically or in phases (e.g., Pre-approval / Execution / Verification) so each step stays scannable.
- **Visual pairing:** Vertical numbered `.re-steps` or clean directional SVG flow (never nest arrow spans inside `<li>` items).
- **Common mistakes:** Omitting feedback loops (making Risk Management look one-shot) or forcing non-ordered sets into numbered steps.
- **Golden references:** Domain 1 `topic-1-1-authorization-accounting` (decision flow portion), Domain 3 `topic-3-2-sod`.

## 5. Comparison
- **When to use:** Concepts learners routinely confuse (`Hashing vs. Encryption vs. Masking`, `BC vs. DR`, `Authentication vs. Authorization`, `KPI vs. KRI`, `IDS vs. IPS`, `DAC/MAC/RBAC/ABAC`).
- **When NOT to use:** Unrelated items that do not share common decision criteria.
- **Structure:** 1-sentence framing stating *why* they are confused → matched-dimension comparison → closing boundary rule.
- **Hierarchy:** Every compared item must answer the exact same column/axis criteria; keep cells concise (move long elaborations to prose).
- **Visual pairing:** Semantic `<table>` (3+ items or 3+ dimensions) or 2-column `.re-compare` (2 items).
- **Common mistakes:** Mismatched dimensions across rows, cramming 60-word paragraphs inside narrow table cells, or claiming false mutual exclusivity.
- **Golden references:** `Demo 02` (Hashing vs. Encryption vs. Masking), Domain 2 `topic-2-2-bc-vs-dr`.

## 6. Cause and Effect
- **When to use:** Risk causality (`Threat + Vulnerability → Impact`), security consequences of misconfiguration, blast-radius analysis, or privilege creep outcomes.
- **When NOT to use:** Static taxonomies or lookup tables.
- **Structure:** Initial condition/exposure → trigger event → direct technical/business consequence → intervening control that breaks the chain.
- **Hierarchy:** Put consequence directly beside the action that caused it; clearly qualify probabilistic outcomes vs. guarantees.
- **Visual pairing:** Compact causal chain or intervened-path SVG showing where controls sit.
- **Common mistakes:** Presenting a possible outcome as an automatic guarantee (e.g., claiming hash mismatch automatically blocks every workflow regardless of application logic).
- **Golden references:** Domain 1 `topic-1-1-core-concepts`, `Demo 03` (Least Privilege blast-radius).

## 7. Scenario-Based Explanation
- **When to use:** Grounding abstract rules in realistic workplace actors and decisions (Alice/Bob file access, Hospital EHR, Mover/Leaver role change, Flood BC/DR).
- **When NOT to use:** Before core prerequisite terms are defined (avoid dumping 8 undefined acronyms in a scenario before teaching the topic's basic vocabulary).
- **Structure:** `Actor & Context → Policy/Rule → Action Taken → Concrete Outcome → Scope Limit (what this case does NOT prove)`.
- **Hierarchy:** Keep all parts of one scenario unified in one cohesive flow; explicitly mark synthetic fixtures so students separate scenario instance from universal rule.
- **Visual pairing:** Unified `.re-example` block, permission rows, or paired state cards.
- **Common mistakes:** Repeating the same scenario verbatim in intro + box + table, or breaking one coherent case into unrelated numbered cards.
- **Golden references:** `Demo 03` (Call Center Least Privilege), Domain 1 `topic-1-1-authorization-accounting`.

## 8. Analogy
- **When to use:** Giving complete novices fast initial intuition for an unfamiliar abstract concept (e.g., Defense in Depth, Asymmetric key mailbox, Chain of Custody).
- **When NOT to use:** As a substitute for the technical definition, or when the technical reality is already simple enough to state directly.
- **Structure:** 1–2 sentence bridge analogy → immediate mapping back to the technical concept → explicit *"where this analogy stops"* note.
- **Hierarchy:** Subordinate helper — never visually larger than the technical explanation itself.
- **Visual pairing:** Plain prose (avoid literal cartoon drawings that reinforce inaccurate mental models).
- **Common mistakes:** Stretching an analogy past its breaking point until it teaches false technical behavior.
- **Golden references:** Apply inline within conceptual prose (see `editorial-method.md`).

## 9. Before and After
- **When to use:** Demonstrating the concrete delta of a security control, remediation, role change, masking, or safeguard investment (`Inherent → Residual Risk`, `Flat → Segmented Network`, `Privilege Creep → Revoked`, `Pre-Control → Post-Control ALE`).
- **When NOT to use:** Explaining timeless static definitions where nothing changes over time.
- **Structure:** Baseline state (risk/exposure) → specific intervention applied → resulting state → remaining residual risk or limit.
- **Hierarchy:** Align the exact changed variable visually across both states so the learner sees the delta instantly.
- **Visual pairing:** `.re-before-after` paired panels, proportional bar comparison (`Demo 09`), or side-by-side masked/unmasked data snippet.
- **Common mistakes:** Changing multiple unrelated variables between Before and After so learners cannot tell which control caused the improvement.
- **Golden references:** `Demo 09` (Proportional ALE Before/After), Domain 3 `topic-3-1-jml-lifecycle` (planned).

## 10. Evidence-Based Explanation
- **When to use:** Teaching students how to read logs, alerts, HTTP responses, CLI outputs, X.509 certificates, or forensic records.
- **When NOT to use:** High-level governance policies with no technical artifact.
- **Structure:** Context/question → authentic raw monospace artifact (explicitly labeled synthetic if illustrative) → field-by-field breakdown → bounded interpretation (*"What it proves AND what it does not prove"*).
- **Hierarchy:** Keep the raw artifact visually intact (unclipped/soft-wrapped) and place annotations immediately adjacent in prose or a clean breakdown table.
- **Visual pairing:** `.re-raw-log` / monospace technical frame + annotated breakdown table.
- **Common mistakes:** Flattening raw logs into generic rounded UI cards, clipping key status fields off-screen horizontally, or over-claiming attacker attribution from a source IP alone.
- **Golden references:** `Demo 04` (RFC 5424 Syslog 4-stage), `Demo 05A/B` (Terminal + HTTP 403), Domain 1 `topic-1-1-authorization-accounting`.

## 11. Worked Calculation
- **When to use:** Quantitative risk (`AV`, `EF`, `SLE`, `ARO`, `ALE`, Safeguard Net Benefit), availability/uptime math, MTTD/MTTR, or CIDR subnetting.
- **When NOT to use:** Qualitative High/Medium/Low rankings with no arithmetic.
- **Structure:** `1. Formula & Variables/Units → 2. Given Inputs → 3. Substitution → 4. Intermediate Result → 5. Final Result → 6. Decision Interpretation & Statistical Caveat`.
- **Hierarchy:** Keep one continuous scenario inside one unified `.re-worked-example` block so learners never jump across disconnected boxes; pair with a proportional chart when comparing Before vs. After safeguard economics.
- **Visual pairing:** Clean KaTeX display math (pure LaTeX, zero bare Unicode arrows) + aligned step rows + optional zero-baseline bar SVG (`Demo 09`). **Zero CLI/terminal (`>_`) icons.**
- **Common mistakes:** Dropping units (`$/event` vs `$/year`), conflating `ARO = 0.5` with a fixed 2-year schedule, or splitting SLE and ALE across separate scenarios.
- **Golden references:** `Demo 08` (Unified SLE/ARO/ALE), `Demo 09` (Proportional Safeguard ROI), Domain 1 `topic-1-2-quantitative-risk` (lab).

## 12. Timeline
- **When to use:** Concepts defined by time direction, sequence, or overlapping windows (`RPO` backward vs. `RTO` / `WRT` / `MTD` forward from `T₀`, `MTTD`/`MTTR`, Backup chains, Chain of Custody, Privilege Creep accumulation).
- **When NOT to use:** Priority rankings or independent categories.
- **Structure:** Explicit anchor point (`T₀ Disruption` or initial grant date) → clear time direction & units → distinct spans/markers → target vs. observed distinction.
- **Hierarchy:** Anchor everything on one shared horizontal axis so learners immediately see backward (`RPO`) vs. forward (`RTO`) spans.
- **Visual pairing:** Anchored horizontal timeline SVG or dated labeled rows.
- **Common mistakes:** Drawing a single forward arrow for both RPO and RTO, or omitting time units/UTC zones.
- **Golden references:** Domain 2 `topic-2-2-rto-rpo` (`04-rto-rpo-timeline-light-1440.png` & `recovery-metrics-after.png`), Domain 2 `05-backup-chains-light-1440.png`.

## 13. System Architecture
- **When to use:** Network zones, DMZ / Screened Subnet, Firewall placement, IDS vs. IPS inline vs. passive taps, Cloud VPC/Subnets, IAM Directory/IdP flow.
- **When NOT to use:** Pure conceptual definitions with no architectural boundaries.
- **Structure:** Trust zones & boundaries → distinct components/actors → explicitly allowed paths (with protocol/port) → blocked paths / enforcement rule → paired policy table when relevant.
- **Hierarchy:** Keep node count focused (3–6 key components); move detailed rules into prose or an adjacent ordered policy table rather than stuffing paragraphs into SVG nodes.
- **Visual pairing:** Theme-aware inline SVG using distinct semantic device glyphs (Cloud, Firewall Brick, Server Rack, DB Cylinder) + dashed Trust Zones + gutter-placed protocol labels.
- **Common mistakes:** Drawing every device as an identical rectangle, drawing continuous arrows across blocked boundaries, or crowding 12 nodes into one unreadable diagram.
- **Golden references:** `Demo 06` (DMZ Topology + Ordered Firewall Policy), Domain 4 `topic-4-2-dmz-architecture` (lab).

## 14. Layered Protection
- **When to use:** Defense in Depth, OSI 7-Layer vs. TCP/IP 4-Layer encapsulation, Cloud Shared Responsibility (IaaS/PaaS/SaaS/FaaS), Security Document Hierarchy (Policy → Standard → Procedure/Guideline).
- **When NOT to use:** Flat peer lists where no containment or layering exists.
- **Structure:** Outer-to-inner or top-to-bottom stack → clear role of each layer → how failure in one layer is contained by the next (or where ownership shifts in Cloud).
- **Hierarchy:** Keep labels ultra-short inside layers (2–4 words); place detailed examples and exceptions in adjacent prose or rows.
- **Visual pairing:** Vertical layered stack SVG or compact matched-row matrix (avoid huge full-screen concentric circles with tiny curved text).
- **Common mistakes:** Turning Policy/Standard/Procedure into an unnuanced linear arrow chain, or presenting Shared Responsibility as identical across all cloud services without exceptions.
- **Golden references:** Domain 1 `topic-1-1-zero-trust-defense-in-depth` (planned), Domain 4 `topic-4-1-osi-model` / `topic-4-3-shared-responsibility` (planned).

## 15. Misconception Correction
- **When to use:** High-frequency ISC2 CC exam traps (`401 vs. 403`, `Hashing = Encryption`, `CCTV = only Physical or only Detective`, `ARO = guaranteed interval`, `VLAN = Encryption`, `Least Privilege stops phishing`, `X.509 cert contains Private Key`).
- **When NOT to use:** Manufacturing fake strawman misconceptions that learners do not actually hold.
- **Structure:** Name the tempting misconception clearly → contrast with technical reality → give the 1-line decision test to avoid the trap on exams.
- **Hierarchy:** Place directly beside the concept, evidence, or formula that disproves it — never bury all warnings at the bottom of the page.
- **Visual pairing:** Concise inline contrast paragraph, subtle left-accent takeaway, or 2D orthogonal matrix (`Demo 07`) when the trap stems from false hierarchy/sequence.
- **Common mistakes:** Repeating the false claim loudly in bold without immediately visually anchoring the correction, or turning routine facts into dramatic red warning boxes.
- **Golden references:** `Demo 05B` (`403 vs. 401`), `Demo 07` (Overlapping Controls 2D Matrix), `Demo 08` (`ARO` caveat).

## 16. Accumulation
- **When to use:** Phenomena where risk, permissions, telemetry, or configuration drift **build up over time** rather than happening in one single step (Privilege Creep across role transfers, Configuration Drift over months, SIEM multi-event correlation, Residual Risk accumulation).
- **When NOT to use:** One-time binary decisions or static definitions.
- **Structure:** Initial clean baseline (`T₀`) → successive events/changes added without cleanup → cumulative risk state → periodic control that resets the baseline (Access Review, Deprovisioning, Baseline Audit).
- **Hierarchy:** Show both **retained legacy state** and **newly added state** visibly side-by-side so learners see *why* accumulation is dangerous.
- **Visual pairing:** Dated stacked/stepped rows (`.re-rows` / `.re-before-after`) with explicit text status badges (`RETAINED — EXCESS` vs. `ACTIVE — REQUIRED` vs. `REVOKED`), or a compact time-stepped SVG.
- **Common mistakes:** Showing only the final over-privileged account without illustrating *how* old permissions lingered across Mover events.
- **Golden references:** Domain 3 `topic-3-1-access-review` (planned) & `Demo 03` (Least Privilege blast-radius boundary).
