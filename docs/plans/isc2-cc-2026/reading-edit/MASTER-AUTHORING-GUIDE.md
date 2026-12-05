# SEC-CERT-TEST — Master Reading Note (Edit) Authoring Guide

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


- **Status:** Consolidated Standard — **Pending Human Owner Acceptance** (do NOT begin the full 124-topic rollout until explicitly approved by the project owner)
- **Scope:** Authoritative entry point for all agents refining ISC2 CC 2026 **Reading Note (Edit)** lessons across Domains 1–5 (`124` core topics + `4` domain review sections).
- **Consolidates:** Agent 01 skill enhancements & authoring lab + Agent 02 independent educational research & quality audit + Reading Note (Edit) design specifications.

---

## 1. Project Objective & Educational Philosophy

Transform ISC2 CC 2026 Reading Note (Edit) into a calm, instructor-grade, ChatGPT-clarity study experience on desktop without altering original Reading Notes, academic sources, or application chrome.

Core educational philosophy:
- **Clarity before ornament:** Default to clear, progressive Thai-English prose with selective emphasis. Every table, SVG diagram, or technical frame must earn its space by communicating spatial structure, comparison, time, or proportion better than prose alone.
- **Instructor pacing:** Answer the central question early, teach prerequisites before dense technical scenarios, ground abstract concepts in bounded examples, and interpret every formula or raw log into real security judgment.
- **Academic integrity:** Preserve 100% of unique ISC2 CC 2026 academic meaning, terminology, formulas, units, and edge-case qualifications — while granting full editorial freedom over wording and visual presentation.

---

## 2. Documentation Index & Mandatory Onboarding Sequence (Progressive Disclosure)

Follow this 10-step onboarding order using **progressive disclosure** (load only the on-demand references relevant to your assigned topic rather than dumping every research file into context):

| Order | Document / Skill | Purpose |
| :---: | :--- | :--- |
| **1** | **Applicable `AGENTS.md`** (`AGENTS.md` / `.agent/AGENTS.md`) | Scoped Reading Note (Edit) entry rules and skill discovery root (`.agents/skills/`). |
| **2** | **This Guide** (`docs/plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md`) | Objectives, editorial freedom, adaptive visuals, workflow, ownership, acceptance gates. |
| **3** | **`$educational-visual-explainer`** (`.agents/skills/educational-visual-explainer/SKILL.md`) | Core authoring skill and explanation-design checklist. |
| **4** | **Editorial & Explanation References** (`references/editorial-method.md`, `references/explanation-patterns.md`) | 21-role classification, editorial freedom, and 16 explanation strategies (incl. Accumulation). |
| **5** | **Visual & Technical References** (`references/visual-patterns.md`, `references/technical-representation.md`, `references/review.md`) | Adaptive SVG/iconography, parser tag allowlist, 22 artifact standards, and CLI checks. |
| **6** | **Golden Reference Library** (`docs/plans/isc2-cc-2026/reading-edit/golden-reference-library.md`) | 14 representative examples (noting exact approval status — never treat unapproved items as mandatory templates). |
| **7** | **Assigned Domain Plan** (`docs/superpowers/plans/2026-12-03-reading-note-edit/domain-N.md`) | Domain-specific objectives, topics, challenges, batches, golden pointers, and anchors. |
| **8** | **Original Academic Sources** (`ISC2 Update 2026/Domain N/`) | Read-only ISC2 CC 2026 slides, transcripts, and knowledge maps. |
| **9** | **Existing Reading Note Content** (`content/isc2-cc-2026/reading/domain-N.md` & `reading-edit/domain-N.md`) | Read-only baseline prose, scenarios, formulas, and navigation IDs. |
| **10** | **`$educational-content-reviewer` & Tracker** (`.agents/skills/educational-content-reviewer/SKILL.md`, `implementation-tracker.md`) | 5-pass independent review protocol, blocking gates, and live 124-topic tracking. |

*Background research & consolidation logs (consult on demand):* `consolidation-and-remediation-report.md`, `fresh-agent-readiness-test.md`, `authoring-capability-audit.md`, `authoring-lab-results.md`, and `independent-review/final-independent-review-report.md`.

---

## 3. Academic Preservation & Editorial Freedom Policy

**Guiding Rule: Preserve academic meaning, NOT literal source wording.**

Review three distinct layers: read-only academic source, rewritten educational prose, and purpose-built visual communication. Assess completeness across the whole topic. A relationship figure can omit dimensions that the adjacent comparison table teaches, while the source ledger tracks exactly where each unique fact and qualification is taught. Treat the technical artifact as evidence and its annotations as editable explanation. See the [BC/DR semantic transformation and rubric](semantic-transformation-evaluation.md).

### What Agents Are Authorized to Change
- Rewrite dense prose into natural, readable Thai-English sentences and reorganize flow within a topic.
- Cut redundant wording and merge duplicated examples across intro prose, cards, and summaries.
- Shorten diagram and table labels into concise visual terms; strip unnecessary colons, parentheses, quotation marks, and arbitrary numbering from visual labels.
- Separate canonical English terminology from Thai explanations cleanly (introduce `Term (คำแปล)` on first useful mention; avoid repeating bilingual glosses on every line).
- Move supporting detail out of crowded diagrams or table cells into surrounding prose.
- Create clearly badged **Synthetic** educational examples (using `RFC 5737` / `RFC 2606` safe documentation values) when a concept lacks a concrete illustration.
- Replace ineffective legacy formats (e.g., giant SVGs, card stacks, generic log boxes) with cleaner prose, matched tables, or tailored SVGs.

### What MUST Be Preserved
- **All unique academic facts, edge cases, exceptions, formulas, numeric values, units, and exam-relevant terminology** across the complete lesson (an individual diagram need not repeat details covered in surrounding prose).
- **Inline academic qualifications:** Every nuance or caveat constraining a claim MUST appear inline where students read the claim (never solely in external review notes).
- **Authentic technical syntax** in raw logs, CLI transcripts, HTTP/DNS messages, policy tables, IAM JSON, certificates, and mathematical expressions.
- **Exact original navigation IDs** (`objective`, `topic`, `review` anchors from `source-inventory.json`).
- **Original source immutability:** Never modify `content/isc2-cc-2026/reading/` or `ISC2 Update 2026/`.

*Detailed 21-role semantic classification & cognitive load rules:* [editorial-method.md](../../../../.agents/skills/educational-visual-explainer/references/editorial-method.md).

---

## 4. Explanation Strategies, Visual Principles & Adaptive Typography

- **Explanation Patterns (16 strategies):** Select by learning task — Plain prose, Conceptual, Mechanism, Process, Comparison, Cause & effect, Scenario, Analogy, Before & after, Accumulation, Evidence-based, Worked calculation, Timeline, System architecture, Layered protection, Misconception correction. See [explanation-patterns.md](../../../../.agents/skills/educational-visual-explainer/references/explanation-patterns.md).
- **Application Typography (Fixed Shared Standard):** `max-width: 768px` centered column (sidebar open or collapsed), body `16px / 1.8`, local WOFF2 fonts (`Inter`, `Noto Sans Thai`, `JetBrains Mono`), existing Sidebar and Top Bar untouched.
- **Adaptive Visual Design Freedom (Inside Educational Content):** Agents may freely adapt diagram font sizes, weights, label sizes, annotation sizes, icon sizes, SVG `viewBox` dimensions, visual proportions, spacing, orientation, grouping, density, and layout. Never force content into predefined cards or identical box-and-arrow diagrams. Verify **actual rendered legibility in Chrome** (`>= 12px` effective text even at narrow/200% reflow; Thai diacritic headroom `>= 22px`).
- **Semantic Iconography:** Default to **no icon** on definitions, prose, and math. Use literal semantic glyphs only (never place CLI `>_` icons on financial math); mark every decorative SVG `aria-hidden="true"`.
- **Parser Safety (`js/core/markdown-parser.js`):** Native `<details class="re-self-check">` / `<summary>` are safely whitelisted (inline `on*=` handlers strictly rejected) for active-recall self-checks. Whitelisted SVG tags are `svg`, `g`, `path`, `circle`, `rect`, `line`, `polyline`, `polygon`, `text` — do **not** emit `<ellipse>`, `<defs>`, `<marker>`, `<tspan>`, `<foreignObject>`, `<style>`, or `<script>` in production Markdown.

*Full visual archetype selector, SVG geometry, and icon rules:* [visual-patterns.md](../../../../.agents/skills/educational-visual-explainer/references/visual-patterns.md).

---

## 5. Technical Representation & Example/Scenario Design

- **Authentic Artifacts:** Preserve real formats for Security logs, Syslog (`RFC 5424`), Windows Event Logs (`4624/4625/4688`), SIEM/IDS (`OCSF`/`Suricata EVE`), Terminal/CLI, PowerShell, HTTP (`RFC 9112`), DNS (`RFC 1035`), Network topology, Firewall policies (Top-Down First-Match), Routing tables (Longest-Prefix-Match), IAM policies, Permission matrices, Cryptography/X.509 (`FIPS 180-4`/`RFC 5280`), and KaTeX math (pure LaTeX, zero bare Unicode arrows inside `$...$`).
- **4-Stage Evidence Pattern:** Source/Protocol header (`SYNTHETIC FIXTURE` badge when illustrative) → unclipped/soft-wrapped raw monospace artifact → adjacent field breakdown → bounded interpretation (*what it proves and does not prove*).
- **Bounded Examples & Scenarios:** Follow `Situation → Rule/Mechanism → Outcome → Scope Limit`; never front-load 6+ undefined acronyms before teaching core definitions.

*Full format standards:* [technical-representation.md](../../../../.agents/skills/educational-visual-explainer/references/technical-representation.md).

### 5.1 Shared Bilingual Educational Quiz Contract (`[data-reading-quiz]`)

For English examination-style interactive knowledge checks rendered by `js/ui/components/reading-review.js`, preserve English as the primary default text and attach optional, reviewed offline Thai supporting translations directly to each question and option ID:

- **Stem translation:** Place `<p lang="th" data-review-stem-th hidden>Plain Thai scenario text <strong>Thai question?</strong></p>` immediately after `<p lang="en" data-review-stem>...</p>`. Keep the scenario as a single plain-text first child node (no inline tags before `<strong>`) and keep the `hidden` attribute so no-JS fallback and pre-mount paint stay shift-free.
- **Option translations:** Bind `data-review-option-th="..."` directly to every `<li data-review-option="stable-id">English Option</li>` (never match by index alone).
- **Thai-native quizzes:** Omit `data-review-stem-th` and `data-review-option-th` on quizzes whose `data-review-stem` already uses `lang="th"`; the shared component automatically hides the translation toggle.
- **Academic translation rules:** Preserve exact numbers, currency units, percentages, time limits, exam qualifiers (`most directly`, `best describes`, `primarily`, `at most`, `always`, `cautiously`), and canonical English acronyms. **Never add unstated Thai taxonomy labels or definitions to bare proper-noun options** (e.g., `ISO/IEC 27001`, `COBIT`, `Whaling`) that could leak the answer key. See [shared-quiz-thai-translation.md](shared-quiz-thai-translation.md) for the full Domain 1–2 terminology reference.

---

## 6. Per-Topic Authoring Workflow (14 Steps — Scalable by Complexity)

Scale ceremony to topic complexity (a short prose definition takes minutes; a multi-diagram topology or worked-math topic takes full visual verification), while never skipping source verification or independent review:

1. **Read the complete source** (`ISC2 Update 2026/Domain N/` + `reading/domain-N.md` + any scenario exports).
2. **Understand the academic concept** and write the one-sentence learning decision.
3. **Classify meaningful content internally** (21 semantic roles — keep internal tables in coverage docs, NEVER leak internal labels into student UI).
4. **Identify essential knowledge** (unique facts, formulas, units, caveats, exam traps, prerequisites).
5. **Plan the teaching sequence** (define prerequisites before complex scenarios; pair consequences with actions).
6. **Refine educational prose** (idiomatic Thai + canonical English on first mention; remove repetition).
7. **Select appropriate presentation formats** (prose first; table/timeline/matrix/topology/worked-math only when justified).
8. **Design necessary visual explanations** (adaptive sizing, non-box archetypes, parser-safe SVG, theme CSS variables).
9. **Implement the refined lesson** in `content/isc2-cc-2026/reading-edit/domain-N.md` preserving all required IDs.
10. **Verify source preservation** in `docs/plans/isc2-cc-2026/reading-edit/domain-N-coverage.md` and run `node tools/verify-reading-edit-contract.mjs --domain=N`.
11. **Inspect actual browser rendering** in Chrome (`node tools/build-production.mjs` + `node tools/verify-reading-edit-browser.mjs --dist --domain=N --screenshots=artifacts/reading-edit/domain-N`) across Light/Dark, desktop widths, `1024px`, and `200%` reflow.
12. **Conduct independent academic & educational review** via `$educational-content-reviewer` in a separate read-only context.
13. **Resolve all blocking (`P0`) and significant (`P1`) findings** inline in the lesson file and re-verify affected checks.
14. **Record completion evidence** in `domain-N-coverage.md` and update [implementation-tracker.md](implementation-tracker.md) to `Ready for human acceptance`.

---

## 7. Independent Review & Blocking Acceptance Criteria

Every topic is audited across **16 dimensions** by `$educational-content-reviewer`: Academic accuracy, Source completeness, Semantic preservation, Explanation quality, Teaching sequence, Information hierarchy, Editorial quality, Example quality, Visual usefulness, Visual composition, Adaptive typography, Technical realism, Thai-English consistency, Accessibility, Browser rendering, and Integration safety.

**Automatic Blockers (`P0` — Rejects Acceptance Regardless of Score):**
- Missing unique academic information or dropped navigation IDs.
- Incorrect academic claims or missing inline qualifications.
- Misleading diagrams (false chronology, false trust-boundary paths, distorted chart scales).
- Corrupted technical evidence, broken protocol framing, or leaked real credentials/IPs.
- Incorrect formulas, broken units, or unverified math substitutions.
- Materially incorrect examples contradicting the principle taught.
- Broken rendering, unreadable contrast, page overflow, or runtime/console/KaTeX errors.

*Never approve solely on automated test passes or high rubric scores. Final publication always requires human owner acceptance.*

---

## 8. Domain Ownership, Scope Protection & Handoff Requirements

- **Domain Owner Owns ONLY:** `content/isc2-cc-2026/reading-edit/domain-N.md`, `docs/plans/isc2-cc-2026/reading-edit/domain-N-coverage.md`, `artifacts/reading-edit/domain-N/`, and status rows for Domain `N` in `implementation-tracker.md`.
- **Shared Infrastructure Owner Owns ONLY:** `css/reading-edit.css`, `js/core/reading-edit-loader.js`, `js/core/markdown-parser.js`, `js/ui/screen-reading-edit.js`, `tools/verify-reading-edit-*.mjs`, `tools/production-runtime.mjs`. Domain agents MUST propose shared needs (e.g., `.re-flow` arrow fix, `.re-raw-log` soft-wrap, `<details>` parser whitelist) rather than editing shared files directly.
- **Strictly Protected (Zero Unapproved Edits):** Original `reading/domain-*.md`, `ISC2 Update 2026/`, Sidebar, Top Bar, Learning Slides, Quiz, Question banks, Vocabulary, Progress tracking, package manifests, concurrent agents' files. **No new npm dependencies; no AI image generation.**
- **Batch Handoff Package:** Updated `reading-edit/domain-N.md`, complete `domain-N-coverage.md` ledger, Chrome screenshots (`artifacts/reading-edit/domain-N/`), `$educational-content-reviewer` verdict, updated `implementation-tracker.md` rows, and explicit list of any open shared-infrastructure requests or untested checks.

---

## 9. Reusable Domain Assignment Prompt

To dispatch a future Domain 1–5 agent cleanly without repeating research history, use [reusable-domain-agent-prompt.md](reusable-domain-agent-prompt.md).
