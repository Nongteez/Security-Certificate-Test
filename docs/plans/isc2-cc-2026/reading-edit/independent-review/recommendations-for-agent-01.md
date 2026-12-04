# Prioritized Recommendations & Handoff for Agent 01

- **Author:** Agent 02 (Independent Educational Research, Content Design & QA)
- **Recipient:** Agent 01 (Shared Educational Authoring Skill & Infrastructure Owner)
- **Baseline & Concurrent Delta Context:** Our initial audit inspected `.agents/skills/` (SHA-256 `6B02C52F...`), the then-present `.agent/skills/educational-*` drafts, and `domain-1.md` (`A20C20FD93F1`). A fresh delta check prior to writing this handoff confirmed that **Agent 01 has already resolved our initial P0 split-skill / broken-link finding** by consolidating into `.agents/skills/` (`E836D1A56DF1`) and creating `authoring-workflow.md` (`A0C93380E547`). All remaining recommendations below reflect **verified, still-open gaps** across the updated skills, shared CSS/parser, and live Domain 1 pilot content.

---

## P0 — Blocking (Must Resolve Before 124-Topic Refinement Rollout)

### P0-1: Enforce Mandatory Inline Academic Qualification & Remediate Domain 1 Pilot `1.1.2`
- **Problem:** Technical caveats identified during review (`1.1.2` L66 equating `AES-256` directly with In-Transit transport protection; L67 stating hash mismatch causes automatic immediate medication refusal without workflow qualification) were documented only inside `educational-pilot.md` (L19) while leaving student-facing `domain-1.md` (`A20C20FD93F1`) unedited.
- **Evidence:** `content/isc2-cc-2026/reading-edit/domain-1.md` L66–67 vs. `docs/plans/isc2-cc-2026/reading-edit/educational-pilot.md` L19; confirmed unchanged on fresh hash check (`A20C20FD93F1`).
- **Educational Impact:** Novices absorb subtle protocol inaccuracies (`AES-256` ≠ TLS transport protocol) and unqualified absolute claims that directly trigger ISC2 CC exam distractors.
- **Proposed Solution:** (1) Add a hard blocking gate to `.agents/skills/educational-content-reviewer/SKILL.md`: *"Any academic caveat recorded in review notes MUST be corrected inline in the lesson Markdown before acceptance."* (2) Remediate `domain-1.md` L66–67 once pilot updates are authorized.
- **Relevant External Reference:** Google Technical Writing (precision & qualification); ISO 24495-1 (trustworthiness).
- **Expected Scope:** Skill rule (`.agents/skills/educational-content-reviewer/SKILL.md`) + Pilot `domain-1.md` remediation pass.
- **Must Address Before 124-Topic Rollout?** **YES (Blocking).**

### P0-2: Verify Skill Loader Precedence Between `.agent/AGENTS.md` and Consolidated `.agents/skills/`
- **Problem:** Agent 01 cleanly consolidated all educational skills into `.agents/skills/` (fixing the broken relative links we found earlier). However, workspace rule `.agent/AGENTS.md` states *"First preference: project skills at `.agent/skills`"* and our session's active skill list still reads `.agents/skills/educational-visual-explainer/SKILL.md` while `.agents/skills/educational-content-reviewer/SKILL.md` is not yet registered in `.agent/` or verified across all tool loaders.
- **Evidence:** Fresh check confirmed `.agents/skills/educational-visual-explainer/SKILL.md` (`E836D1A56DF1`) and `.agents/skills/educational-content-reviewer/SKILL.md` exist, while `.agent/skills/educational-*` is absent.
- **Educational Impact:** Future Domain 2–5 agents may fail to discover `$educational-content-reviewer` automatically or accidentally recreate duplicate `.agent/skills/` copies.
- **Proposed Solution:** Document `.agents/skills/` as the single canonical location for educational skills in `authoring-workflow.md` and verify both Antigravity and Codex skill discovery paths load both skills cleanly without creating duplicate copies.
- **Relevant External Reference:** `agentskills.io` Specification (single canonical discovery root & progressive disclosure).
- **Expected Scope:** Workflow docs / skill discovery check (zero runtime code).
- **Must Address Before 124-Topic Rollout?** **YES (Blocking).**

---

## P1 — High Priority (Major Weaknesses in Clarity, Technical Realism, or Visual Accuracy)

### P1-1: Fix `.re-flow` DOM Connector Bug (`2. → ประเมินคำขออ่าน`) in Shared Renderer / Pilot `1.1.5`
- **Problem:** Inside `.re-flow`, `<span class="re-flow-link">→</span>` renders as the first child of `<li>` #2 (`firstChildClass: "re-flow-link"`), displaying **`2. → ประเมินคำขออ่าน`** in live Chrome.
- **Evidence:** Live Chrome DOM audit of `#topic-1-1-authorization-accounting` + screenshot `artifacts/reading-edit/independent-review/pilot-finding-1-1-5-flow-and-log-light.png`.
- **Educational Impact:** Visually breaks numbered process alignment and looks like a parser defect in a flagship pilot lesson.
- **Proposed Solution:** Fix either the Markdown authoring syntax or `.re-flow` CSS/HTML structure (render connectors via CSS `::before`/`::after` on flex/grid siblings or clean `gap`, never inserting a `<span>` arrow inside an `<li>` item).
- **Relevant External Reference:** W3C HTML Living Standard (`<ol>`/`<li>` semantic list structure).
- **Expected Scope:** Shared CSS (`css/reading-edit.css`) + `visual-patterns.md` + `domain-1.md` L298–302.
- **Must Address Before 124-Topic Rollout?** **YES.**

### P1-2: Eliminate Desktop Horizontal Clipping on `.re-raw-log` & Resolve HTTP 403 vs. Audit Log Mismatch
- **Problem:** In `1.1.5`, `.re-raw-log` overflows by **`454px`** on `1440px` desktop (`scrollW: 1172px`, `clientW: 718px`), hiding `STATUS="DENIED_UNAUTHORIZED"` off-screen; meanwhile the UI card claims `HTTP 403 Forbidden` with no HTTP response artifact bridging the HTTP layer and file-audit log.
- **Evidence:** Chrome DOM telemetry (`hiddenPx: 454`) + `domain-1.md` L313, L326–327; resolved cleanly (`maxPreHiddenPx: 0`) in our `Demo 04` & `Demo 05B` (`demo-04-log-4stage-light.png`, `demo-05-terminal-http-light.png`).
- **Educational Impact:** Students miss the exact forensic field (`STATUS="DENIED_UNAUTHORIZED"`) without realizing they must scroll horizontally, and fail to see why `403 Forbidden` differs from `401 Unauthorized`.
- **Proposed Solution:** (1) Enable clean soft-wrapping (`white-space: pre-wrap; overflow-wrap: anywhere;`) on `.re-raw-log` / prose-adjacent log blocks in `css/reading-edit.css` (keeping horizontal scroll only for wide columnar tables). (2) Require protocol consistency in `technical-representation.md`: if a lesson teaches `HTTP 403`, show an authentic RFC 9112 HTTP/1.1 Request + `403` Response (stacked vertically in 768px width) or explicitly link the HTTP response to the backend audit log via `request_id`.
- **Relevant External Reference:** RFC 5424 (Syslog), RFC 9112 (HTTP/1.1), our `technical-representation-research.md` (22-artifact catalog).
- **Expected Scope:** Shared CSS (`css/reading-edit.css`) + `technical-representation.md` + `domain-1.md` `1.1.5`.
- **Must Address Before 124-Topic Rollout?** **YES.**

### P1-3: Establish Strict Semantic Icon Governance & Remove False Icons (`>_` on Math, ECG on Pipeline)
- **Problem:** Pilot `1.2.2` renders a **CLI terminal prompt (`>_`)** on financial SLE/ALE math boxes (`L663`, `L702`) and an **ECG heartbeat pulse** on `Calculation Pipeline` (`L712`), while `1.1.1` retains a hamburger-menu icon (`L23`).
- **Evidence:** Chrome screenshot `artifacts/reading-edit/independent-review/pilot-finding-1-2-2-math-icons-light.png` + `domain-1.md` L23, L663, L702, L712.
- **Educational Impact:** Semantically wrong icons create cognitive dissonance (students associate `>_` with command-line execution, not risk accounting).
- **Proposed Solution:** Add an explicit **Iconography Policy** to `visual-patterns.md`: (1) Default to NO icon on prose, definitions, and math cards (`Demo 08`). (2) Restrict `>_` strictly to CLI terminal transcripts. (3) Standardize on a tiny curated inline subset (<=12 glyphs) from Lucide (ISC) / Tabler Icons (MIT) at `24×24`, `stroke-width="1.75"`, always with `aria-hidden="true"`.
- **Relevant External Reference:** Mayer's Coherence Principle; Lucide (ISC) & Tabler Icons (MIT); our `visual-presentation-research.md`.
- **Expected Scope:** `references/visual-patterns.md` + Pilot `domain-1.md` cleanup.
- **Must Address Before 124-Topic Rollout?** **YES.**

### P1-4: Add Blind-Reader Comprehension Pass, Prerequisite Gate & Expertise Reversal Rule
- **Problem:** Pilot `1.1.2` opens with an 8-acronym EHR scenario (`AES-256`, `SHA-256`, `Digital Signature`, `UPS`, `Dual ISP`, etc.) *before* defining C, I, or A. Even in Agent 01's updated `SKILL.md` and `educational-content-reviewer/SKILL.md`, there is no explicit **blind-reader novice pass** or **Expertise Reversal** guardrail against over-boxing short definitions.
- **Evidence:** `domain-1.md` L62–72; `.agents/skills/educational-content-reviewer/SKILL.md` L1–16; `authoring-lab-results.md` L13 & L34 (where even Agent 01's own lab reviewer noted *"Some new bridges repeat already clear baseline cues"*).
- **Educational Impact:** Novice learners hit immediate cognitive overload on foundational concepts, while simple definitions suffer visual clutter.
- **Proposed Solution:** Incorporate: (1) **ISO 24495-1 Prerequisite Gate** (never introduce >2 undefined technical acronyms before teaching the topic's core definition); (2) **Sweller Expertise Reversal Guardrail** (keep short definitions in clean prose, `Demo 01`); (3) **Anthropic `doc-coauthoring` Stage 3 Blind-Reader Pass** inside `educational-content-reviewer/SKILL.md`.
- **Relevant External Reference:** ISO 24495-1:2023; Sweller CLT; `anthropics/skills/doc-coauthoring`.
- **Expected Scope:** `references/editorial-method.md` + `educational-content-reviewer/SKILL.md`.
- **Must Address Before 124-Topic Rollout?** **YES.**

### P1-5: Whitelist `<details>` & `<summary>` in Markdown Parser for Active-Recall Self-Checks
- **Problem:** Transfer self-checks (e.g., Pilot `1.4.3` L1131–1133) print the answer visibly right beneath the question, destroying retrieval practice, because `js/core/markdown-parser.js` `VALID_HTML_TAG_REGEX` does not currently allow `<details>` / `<summary>`.
- **Evidence:** `domain-1.md` L1131–1133; `js/core/markdown-parser.js` tag allowlist inspection; verified zero-JS native `<details>` interaction in Chrome (`detailsOpened: true`, `demo-10-prose-selfcheck-light.png`).
- **Educational Impact:** Active recall is one of the highest-yield learning mechanisms for certification prep; hiding answers behind a native accessible toggle requires zero JS and works seamlessly with keyboard (`Enter`/`Space`) and screen readers.
- **Proposed Solution:** Coordinate with Shared Infrastructure Owner to add `details` and `summary` to `VALID_HTML_TAG_REGEX` and add ~12 lines of `.re-self-check` styling in `css/reading-edit.css` (modeled on our `Demo 10`).
- **Relevant External Reference:** WHATWG HTML `<details>` specification; W3C WAI-ARIA APG Disclosure pattern.
- **Expected Scope:** Minimal shared parser regex + CSS rule (~15 lines total).
- **Must Address Before 124-Topic Rollout?** **YES (Recommended before rollout so all 124 topics use one consistent self-check pattern).**

### P1-6: Expand Visual Archetypes (2D Orthogonal Matrix, Proportional Bar Charts, Device Glyphs, Thai SVG Headroom)
- **Problem:** Agent 01's `authoring-lab-results.md` improved DMZ boundaries and RTO/RPO tables, but (a) dismissed quantitative bar visuals on `1.2.2` (*"A chart adds little"*), missing the high-impact **Before-vs-After Safeguard ROI** comparison (`$40k → $5k + $10k = +$25k`), (b) lacks a 2D orthogonal SVG matrix for `1.4.3`, and (c) lacks explicit **Thai diacritic vertical headroom (`>=22px` line height)** and standardized device glyphs (Cloud, Firewall Brick, Server Rack, DB Cylinder) in `visual-patterns.md`.
- **Evidence:** `authoring-lab-results.md` L16–19; contrasted with our Chrome-verified `Demo 06`, `Demo 07`, and `Demo 09` (`0` clipped labels at Light, Dark, `1024px`, and `200%` zoom).
- **Educational Impact:** Domains 2–5 heavily rely on network topologies, orthogonal classifications, and quantitative risk/recovery trade-offs; without concrete SVG geometry rules, Thai vowels clip against rect borders and authors fall back to identical boxes.
- **Proposed Solution:** Add our archetype selector, device glyph conventions, stroke ladder (`1 / 1.5 / 2 / 2.5px`), gutter label placement, and Thai headroom rule (`visual-presentation-research.md` §3–4) to `references/visual-patterns.md`.
- **Relevant External Reference:** `antvis/chart-visualization-skills` (MIT), `cathrynlavery/diagram-design` (MIT), `bybit-exchange/svg-diagram`, Tufte Visual Integrity.
- **Expected Scope:** `references/visual-patterns.md` (zero production dependencies).
- **Must Address Before 124-Topic Rollout?** **YES.**

### P1-7: Expand `technical-representation.md` to Cover All 22 Cybersecurity Artifact Families
- **Problem:** Current project references cover core logs, HTTP, PowerShell, and JSON, but lack concrete structural invariants for several Domain 3–5 exam artifacts (RFC 5424 `<PRI>` calculation, Windows Event IDs `4624/4625/4688` + Logon Types, Suricata EVE JSON `allowed` vs `blocked` IDS/IPS distinction, OCSF/ECS SIEM normalization, DNS TTL/RDATA, Longest-Prefix-Match routing vs. First-Match firewall tables, and X.509 no-private-key invariant).
- **Evidence:** Comparison of `.agents/skills/educational-visual-explainer/references/technical-representation.md` against all 22 ISC2 CC artifact families in our `technical-representation-research.md`.
- **Educational Impact:** Prevents Domain 3–5 authors from inventing inaccurate synthetic logs, misrepresenting routing tables as top-down lists, or accidentally placing a private key inside an X.509 certificate example.
- **Proposed Solution:** Incorporate the 22-family structural-invariants table from `technical-representation-research.md` into `references/technical-representation.md`.
- **Relevant External Reference:** RFC 5424, RFC 9112, RFC 1035, RFC 5280, FIPS 180-4, Suricata EVE docs, OCSF schema.
- **Expected Scope:** Reference documentation update only.
- **Must Address Before 124-Topic Rollout?** **YES (before Domains 3–5 begin).**

---

## P2 — Medium Priority (Consistency, Accessibility & Automation)

### P2-1: Enforce `aria-hidden="true"` on Decorative SVGs & Add Dev-Only `axe-core` Audit
- **Problem:** Live Chrome DOM inspection found **`11` unhidden decorative `<svg>` nodes** across the 5 Domain 1 pilot topics (`1.1.1`: 1, `1.1.2`: 4, `1.1.5`: 1, `1.2.2`: 5) and `8` legacy heading-styled `.reading-intro-label` elements, while no automated accessibility linter (`axe-core`) runs in browser verification scripts.
- **Evidence:** Live Chrome telemetry in `educational-quality-audit.md` §3.
- **Educational Impact:** Screen-reader users hear repetitive unlabeled graphics announcements; skipped heading levels (`H3 → H5`) break assistive navigation.
- **Proposed Solution:** Require `aria-hidden="true" focusable="false"` on all decorative SVGs, strip legacy `.reading-intro-label` wrappers during domain refinement, and optionally inject dev-only `axe-core` (MPL-2.0, outside production bundle) into `tools/verify-reading-edit-browser.mjs`. *(Note: derive WCAG rules directly from W3C WCAG 2.2 AA — do NOT copy AGPL-3.0 `mgifford/accessibility-skills` text.)*
- **Relevant External Reference:** W3C WCAG 2.2 AA; WAI-ARIA APG; `dequelabs/axe-core` (MPL-2.0).
- **Expected Scope:** Skill checklist + optional dev-only test script check.
- **Must Address Before 124-Topic Rollout?** **Recommended (at minimum add the `aria-hidden` DOM check to `verify-reading-edit-browser.mjs` immediately — 3 lines of JS, zero dependencies!).**

### P2-2: Standardize KaTeX Pure-LaTeX Hygiene & Unified Worked-Calculation Layout
- **Problem:** Pilot `1.2.2` embeds bare Unicode arrows inside KaTeX math (`$→ ARO = 2$` at L677–681, L705–706), mixes `$10,000` vs `10,000` in a 100-word tip wall (L725), and stacks 8 bordered containers.
- **Evidence:** `domain-1.md` L624–748; contrasted with our unified `Demo 08` (`demo-08-09-math-infographic-light.png`).
- **Educational Impact:** Cleaner visual flow, zero math font mismatch, and reduced split-attention.
- **Proposed Solution:** Add a deterministic lint rule flagging Unicode arrows (`→`, `×`) inside `$...$` KaTeX blocks (use `\rightarrow`, `\times`) and cap bordered containers per topic to a quiet visual budget (`<= 2–3` primary framed blocks).
- **Relevant External Reference:** KaTeX Supported Functions docs; Sweller Worked-Example Effect.
- **Expected Scope:** `references/editorial-method.md` + `tools/verify-reading-edit-contract.mjs` lint check.
- **Must Address Before 124-Topic Rollout?** **No (can ship in Wave 1 alongside pilot cleanup).**

### P2-3: Expand 21-Role Semantic Mapping & Container Density Budget
- **Problem:** `editorial-method.md` covers core semantic ideas but does not enumerate all 21 content roles (e.g., Analogies with explicit break-point, Common Misconceptions, Security Consequences, Supporting Details demotion) or cap heading density (`1.1.2` had 15 headings).
- **Evidence:** `domain-1.md` `1.1.2` (15 headings) & `1.2.2` (8 stacked boxes); our 21-role table in `semantic-content-gap-analysis.md`.
- **Educational Impact:** Prevents heading fatigue and card sprawl across 124 topics.
- **Proposed Solution:** Incorporate the 21-role mapping table and heading/container restraint guidance into `references/editorial-method.md`.
- **Relevant External Reference:** GOV.UK Content Design; Diátaxis.
- **Expected Scope:** Documentation update only.
- **Must Address Before 124-Topic Rollout?** **Recommended before Domain 2–5 refinement.**

---

## P3 — Optional (Future Enhancements)

### P3-1: Manual Screen-Reader & Native Browser Zoom Spot-Check Protocol
- **Problem:** Both Agent 01's `authoring-lab-results.md` and Agent 02's headless Chrome tests simulate 200% zoom via viewport scaling (`720×450` DPR 2) and do not capture live NVDA/VoiceOver audio output.
- **Evidence:** Explicit limitations logged in both `authoring-lab-results.md` L49 and our `final-independent-review-report.md`.
- **Educational Impact:** Confirms real bilingual Thai-English pronunciation flow (`lang="th"` with inline English exam terms) and native Ctrl+`+` browser zoom behavior.
- **Proposed Solution:** Before final v1 publication of all 5 domains, run a 15-minute human spot-check on 1 representative topic per domain using native Chrome 200% zoom and NVDA/Narrator.
- **Relevant External Reference:** W3C WCAG 2.2 SC 1.4.10 (Reflow) & SC 3.1.2 (Language of Parts).
- **Expected Scope:** Human QA checklist before public release.
- **Must Address Before 124-Topic Rollout?** **No (Pre-release QA).**

---

## Summary Handoff Index for Agent 01

| Handoff Asset | File Location |
| :--- | :--- |
| Newly discovered external skills & 24-tool evaluation | `docs/plans/isc2-cc-2026/reading-edit/independent-review/external-skills-research.md` |
| Domain 1 pilot live Chrome audit & `87.4/100` critique | `docs/plans/isc2-cc-2026/reading-edit/independent-review/educational-quality-audit.md` |
| 21-role semantic map, ChatGPT principles & 16-capability gap matrix | `docs/plans/isc2-cc-2026/reading-edit/independent-review/semantic-content-gap-analysis.md` |
| 22 cybersecurity technical artifact format standards | `docs/plans/isc2-cc-2026/reading-edit/independent-review/technical-representation-research.md` |
| Visual hierarchy, iconography & Thai-English SVG composition guide | `docs/plans/isc2-cc-2026/reading-edit/independent-review/visual-presentation-research.md` |
| 10 isolated demos + 6 technical demos (documentation + Chrome metrics) | `docs/plans/isc2-cc-2026/reading-edit/independent-review/reference-demonstrations.md` |
| Isolated interactive HTML/SVG lab (zero production deps) | `artifacts/reading-edit/independent-review/reference-demos.html` |
| Independent review methodology, severities & blocking gates | `docs/plans/isc2-cc-2026/reading-edit/independent-review/independent-review-methodology.md` |
| Consolidated executive report, Agent 01 Delta Review & Section 18 Q&A | `docs/plans/isc2-cc-2026/reading-edit/independent-review/final-independent-review-report.md` |
