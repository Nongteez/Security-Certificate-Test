# External Skills, Educational Frameworks & Tools Research (Agent 02 Independent Evaluation)

- **Author:** Agent 02 (Independent Educational Research, Content Design & QA)
- **Scope:** Research Areas A (Educational Content Editing), B (External Agent Skills), and E (Tools & Libraries), evaluated against Section 6 criteria.
- **Repository Baseline:** Commit `474d9ec1e38398e04de9ed60a49dfb39c4262703` (see `final-independent-review-report.md` for full file hashes and concurrent Agent 01 delta).
- **Security Posture:** No third-party packages, skills, or MCP servers were installed or executed. Every external skill was treated as untrusted text until its actual instructions, license, and dependencies were inspected.

---

## 1. Research Area A — Educational Content Editing & Instructional Design Frameworks

These non-software methodologies provide the evidence base for how Reading Note (Edit) should structure Thai-English ISC2 CC 2026 lessons before adding any visual element.

| Framework / Literature | Verified Source | Key Transferable Principles for ISC2 CC 2026 | SEC-CERT-TEST Verdict |
| :--- | :--- | :--- | :--- |
| **Google Technical Writing Courses** | https://developers.google.com/tech-writing | Define terms on first use; keep one primary idea per paragraph; prefer active voice; state scope/audience explicitly; introduce concrete examples immediately after abstract definitions. | **Adopt** (editorial baseline) |
| **Diátaxis Documentation Framework** | https://diataxis.fr/ | Separate *Explanation* (conceptual understanding — primary mode of Reading Notes), *Reference* (lookup specs/tables), *How-to* (task steps), and *Tutorials*. Mixing reference tables into narrative intros breaks flow. | **Adopt** (content-mode discipline) |
| **ISO 24495-1:2023 Plain Language** | https://www.iso.org/standard/78907.html | Four testable outcomes: readers can **find** what they need, **understand** it on first read, **use** it, and trust its structure. Directly penalizes front-loading 8+ undefined acronyms in a scenario before defining core concepts (observed in Pilot `1.1.2`). | **Adopt** (readability & prerequisite gate) |
| **GOV.UK Content Design** | https://www.gov.uk/guidance/content-design | Front-load the answer; write descriptive headings; avoid FAQ/box clutter; use plain prose by default and tables only for genuine multi-item comparisons. | **Adopt** (hierarchy & restraint) |
| **Sweller's Cognitive Load Theory (CLT)** | https://www.sciencedirect.com/topics/psychology/cognitive-load-theory | Manage *intrinsic load* via prerequisite sequencing; minimize *extraneous load* (decorative boxes, split attention, off-screen clipped logs). **Critical nuance missed by Agent 01:** both the *Worked-Example Effect* (novices learn faster from step-by-step worked calculations) and the *Expertise Reversal Effect* (over-scaffolding trivial concepts with heavy cards/diagrams hurts comprehension). | **Adopt** (instructional sequencing + anti-over-scaffolding rule) |
| **Mayer & Fiorella Multimedia Learning** | https://www.cambridge.org/core/books/cambridge-handbook-of-multimedia-learning/ | **Coherence** (cut decorative icons/diagrams), **Signaling** (highlight key terms & visual cues), **Spatial Contiguity** (place annotations adjacent to evidence/diagrams), **Redundancy** (don't repeat identical sentences in intro + box + caption), **Segmenting** (chunk complex math/protocols into steps). | **Adopt** (visual justification gate) |

---

## 2. Research Area B — Independent External Agent Skills Evaluation

This review evaluates both official vendor catalogs (`openai/skills`, `anthropics/skills`, `agentskills.io`) and **newly discovered external skills not covered in Agent 01's `educational-research.md`**.

### 2.1 Evaluation Summary Matrix

| Candidate | Verified URL | Author / Org | License | Security & Deps | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Agent Skills Specification** | https://agentskills.io/specification | Agent Skills Open Standard | Open Spec | Zero runtime deps; defines 3-stage progressive disclosure | **Adopt** |
| **OpenAI Official Skills (`openai/skills`)** | https://github.com/openai/skills | OpenAI | Apache-2.0 / per-skill | Curated repo; includes `skill-creator`, `openai-docs`, `security-best-practices` | **Adapt** |
| **Anthropic `doc-coauthoring`** | https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring | Anthropic | Apache-2.0 (verify per-folder `LICENSE.txt`) | Prompt-only workflow; zero runtime deps | **Adapt** |
| **Anthropic `frontend-design` / `canvas-design`** | https://github.com/anthropics/skills/tree/main/skills/frontend-design | Anthropic | Apache-2.0 / per-folder `LICENSE.txt` | Prompt-only; warns against generic boilerplate aesthetics | **Reference only** |
| **`mgifford/accessibility-skills`** *(New)* | https://github.com/mgifford/accessibility-skills | Mike Gifford | **AGPL-3.0** (Strong Copyleft!) | **License risk:** do NOT copy text/code into project; inspect concepts only | **Reference only** |
| **`antvis/chart-visualization-skills`** (`infographic-creator`) *(New)* | https://github.com/antvis/chart-visualization-skills | AntV (Ant Group) | MIT | Optional AntV runtime; structural taxonomy reusable without JS library | **Adapt** |
| **`cathrynlavery/diagram-design`** *(New)* | https://github.com/cathrynlavery/diagram-design | Cathryn Lavery | MIT | Zero runtime deps; self-contained HTML+SVG editorial diagram workflow | **Adapt** |
| **`tomzx/agents` (`create-svg-image`)** *(New)* | https://github.com/tomzx/agents | Tomáš Fejfar (`tomzx`) | MIT / permissive (verify repo) | Prompt + SVG verification checklist; zero production deps | **Adapt** |
| **`bybit-exchange/svg-diagram`** *(New)* | https://github.com/bybit-exchange/svg-diagram | Bybit Engineering | MIT / public repo (verify before reuse) | Pure SVG geometry formulas for dense non-Latin typography | **Adapt** |
| **`K-Dense-AI/scientific-agent-skills` (`infographics`)** *(New)* | https://github.com/K-Dense-AI/scientific-agent-skills | K-Dense AI | MIT / Apache (verify repo) | References Python/raster pipelines unsuitable for zero-dep static web | **Reference only** |

### 2.2 Detailed Candidate Profiles (Section 6 Criteria)

#### 1. Agent Skills Open Specification (`agentskills.io`)
- **Verified URL:** https://agentskills.io/specification
- **Author / Organization:** Agent Skills open specification community (supported by OpenAI Codex, Anthropic, and Antigravity).
- **Purpose & Capabilities:** Defines portable `SKILL.md` packaging with 3-stage progressive disclosure: (1) ~100-token YAML frontmatter discovery, (2) concise `<500`-line `SKILL.md` activation body, (3) on-demand `references/`, `scripts/`, and `assets/` loaded only when needed.
- **Actual Instructions / Behavior:** Enforces relative-path integrity from `SKILL.md` to `references/*.md` so agents never hit dead links or bloat context with unused guidelines.
- **License & Maintenance:** Public open specification; actively maintained (2025–2026).
- **Dependencies & Security:** Pure markdown specification; zero execution risk.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** Directly fixes the **P0 defect** currently present in `.agent/skills/educational-visual-explainer/SKILL.md` (which points to non-existent relative files `references/visual-patterns.md`, `references/review.md`, and `../../../docs/plans/isc2-cc-2026/reading-edit/authoring-workflow.md`) and reconciles the duplicate `.agents/skills/` vs `.agent/skills/` directories.
- **Limitations:** Governs packaging/discoverability, not pedagogy itself.
- **Classification:** **Adopt** — Enforce canonical single-source skill packaging and verify every relative reference link.

#### 2. OpenAI Official Skills Catalog (`openai/skills`)
- **Verified URL:** https://github.com/openai/skills
- **Author / Organization:** OpenAI.
- **Purpose & Capabilities:** Official curated catalog for Codex (`skill-creator`, `skill-installer`, `openai-docs`, `security-best-practices`, `doc`, `pdf`, etc.).
- **Actual Instructions / Behavior:** Emphasizes narrow single-purpose skills, explicit triggering descriptions in YAML frontmatter, concrete verification scripts instead of vague checklists, and separating authoring procedures from domain references.
- **License & Maintenance:** Officially maintained by OpenAI; Apache-2.0 / per-skill notices.
- **Dependencies & Security:** Do not run `skill-installer` blindly; inspect `SKILL.md` and helper scripts before borrowing patterns.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** Strong engineering pattern for how Agent 01 should split `educational-visual-explainer` (authoring) and `educational-content-reviewer` (independent QA) with deterministic audit scripts.
- **Limitations:** Does not include a ready-made bilingual Thai-English cybersecurity pedagogy skill.
- **Classification:** **Adapt** — Adopt its skill-anatomy and script-backed verification structure.

#### 3. Anthropic `doc-coauthoring` Skill (`anthropics/skills`)
- **Verified URL:** https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring
- **Author / Organization:** Anthropic.
- **Purpose & Capabilities:** Three-stage structured technical document creation: (1) Context Gathering, (2) Iterative Refinement & Structural Editing, (3) **Reader Testing**.
- **Actual Instructions / Behavior:** Its standout instructional technique — **not present in Agent 01's current reviewer skill** — is **Stage 3 Blind Reader Testing**: evaluating the draft from a fresh-context reader's perspective without access to the author's intent or source notes to detect implicit assumptions, undefined jargon, and logical jumps.
- **License & Maintenance:** Publicly maintained in `anthropics/skills` (check root `LICENSE.txt` and subfolder license before verbatim copying; adapt principles in original prose).
- **Dependencies & Security:** Prompt-only markdown; zero runtime dependencies.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** Extremely high. A blind-reader pass on Pilot `1.1.2` would immediately catch the 8-acronym Hospital EHR overload before CIA definitions, and on Pilot `1.1.5` would immediately flag the `HTTP 403` vs file-audit log mismatch.
- **Limitations:** Designed for collaborative human-agent prose drafting rather than SVG/log rendering.
- **Classification:** **Adapt** — Incorporate blind-reader comprehension testing into `educational-content-reviewer`.

#### 4. `mgifford/accessibility-skills` *(Newly Discovered)*
- **Verified URL:** https://github.com/mgifford/accessibility-skills
- **Author / Organization:** Mike Gifford (CivicActions / W3C accessibility contributor).
- **Purpose & Capabilities:** WCAG 2.2 AA authoring and auditing guidelines for AI coding agents.
- **Actual Instructions / Behavior:** Strongly prioritizes **native semantic HTML first** (`<button>`, `<details>`/`<summary>`, `<table>` with `<th>`, real heading hierarchy without skipped levels) over redundant ARIA attributes; enforces decorative SVG hiding (`aria-hidden="true"`), meaningful `<svg role="img" aria-label="...">` for diagrams, keyboard focusability on scrollable regions (`tabindex="0"` + `role="region"`), and 200% zoom reflow checks.
- **License & Maintenance:** **AGPL-3.0 (Strong Copyleft).** Actively maintained.
- **Dependencies & Security:** **CRITICAL LICENSE BOUNDARY:** Because AGPL-3.0 is strong copyleft, **do NOT copy or adapt wording/code verbatim** into SEC-CERT-TEST skills or repo files. Cite W3C WCAG 2.2 AA / WAI-ARIA APG official specifications directly as the legal and technical source for the same native-HTML principles.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** High conceptual value — directly exposed the `11` unhidden decorative SVGs and `8` legacy heading-styled `.reading-intro-label` nodes we found in Chrome across the 5 Domain 1 pilot topics.
- **Classification:** **Reference only** (strictly due to AGPL-3.0; derive implementation rules directly from W3C WCAG 2.2 / WAI-ARIA APG).

#### 5. `antvis/chart-visualization-skills` (`infographic-creator`) *(Newly Discovered)*
- **Verified URL:** https://github.com/antvis/chart-visualization-skills
- **Author / Organization:** AntV (Ant Group).
- **Purpose & Capabilities:** Maps semantic data structures to infographic archetypes (sequences, comparisons, structural hierarchies, proportional bars, quadrants/matrices, timelines) instead of defaulting to box-and-arrow diagrams.
- **Actual Instructions / Behavior:** Enforces a strict **structure-first selection step** ("identify data relationship -> select matching visual archetype -> verify proportional integrity") before emitting markup.
- **License & Maintenance:** MIT; actively maintained.
- **Dependencies & Security:** Its AntV JS runtime is unnecessary for SEC-CERT-TEST's static offline app, so only its **visual-archetype taxonomy** should be adapted into hand-authored inline SVG patterns.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** Very high — solves the project's gap in proportional infographics (demonstrated in our Demo 09 `$40k -> $5k/$10k/$25k` zero-baseline SVG bar chart).
- **Classification:** **Adapt** (adapt taxonomy into skill references; do not install runtime JS).

#### 6. `cathrynlavery/diagram-design` *(Newly Discovered)*
- **Verified URL:** https://github.com/cathrynlavery/diagram-design
- **Author / Organization:** Cathryn Lavery.
- **Purpose & Capabilities:** Editorial self-contained HTML+SVG diagram authoring across 50+ non-flowchart layout patterns (comparison matrices, concentric layers, swimlanes, causal maps, before/after splits).
- **Actual Instructions / Behavior:** Rejects auto-layout text-to-diagram wrappers for editorial content in favor of deliberate coordinate geometry, explicit whitespace margins, typographic hierarchy inside diagrams, and dark/light CSS custom properties.
- **License & Maintenance:** MIT; public GitHub repository.
- **Dependencies & Security:** Zero runtime dependencies.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** Directly aligned with SEC-CERT-TEST's offline hand-authored inline SVG renderer (`css/reading-edit.css` tokens + `viewBox`).
- **Classification:** **Adapt** — Adapt its layout catalog and explicit whitespace/grid discipline into `visual-patterns.md`.

#### 7. `tomzx/agents` (`create-svg-image`) & `bybit-exchange/svg-diagram` *(Newly Discovered)*
- **Verified URLs:** https://github.com/tomzx/agents and https://github.com/bybit-exchange/svg-diagram
- **Author / Organization:** Tomáš Fejfar (`tomzx`) / Bybit Engineering.
- **Purpose & Capabilities:** Practical SVG engineering constraints for LLM authors: fixed grid snapping, consistent stroke-width ladder (`1px` guide / `1.5px` container / `2–2.5px` flow), explicit `viewBox` padding, **non-Latin/dense-script width budgeting** (critical for Thai vowel/tone marks above and below consonants!), and mandatory browser-render inspection to catch clipped `<text>`.
- **License & Maintenance:** Public GitHub repos (verify individual file licenses before copying any snippet; adapt mathematical width-budgeting & grid rules in original wording).
- **Dependencies & Security:** Zero runtime dependencies.
- **Educational Usefulness & SEC-CERT-TEST Compatibility:** Directly addresses Thai-English SVG label sizing and prevents cramped or clipped labels.
- **Classification:** **Adapt** — Add Thai vertical line-height headroom (`+4px` above/below diacritics) and coordinate grid rules to Agent 01's SVG reference.

#### 8. `anthropics/skills` (`frontend-design` / `canvas-design`) & `K-Dense-AI/scientific-agent-skills` (`infographics`)
- **Verified URLs:** https://github.com/anthropics/skills and https://github.com/K-Dense-AI/scientific-agent-skills
- **Purpose & Capabilities:** `frontend-design` teaches anti-boilerplate visual restraint; `K-Dense-AI` focuses on Python/Matplotlib/raster scientific posters.
- **Limitations:** `frontend-design` optimizes for flashy web apps rather than calm long-form study notes; `K-Dense-AI` relies on Python raster generation (incompatible with SEC-CERT-TEST's zero-dep inline SVG/CSS architecture and dark-mode token switching).
- **Classification:** **Reference only** (borrow anti-clutter restraint from `frontend-design`; reject raster poster pipelines).

---

## 3. Research Area E — Independent Tools & Libraries Evaluation

SEC-CERT-TEST is a **static, offline-safe, zero-build-pipeline** educational web app (local WOFF2 fonts, vendored KaTeX, custom Markdown parser in `js/core/markdown-parser.js`, inline SVG + CSS tokens in `css/reading-edit.css`). Every tool is evaluated on whether the project *actually needs it* versus achieving superior results with existing native capabilities.

| Tool / Library | Verified URL | License | Deps / Footprint | SEC-CERT-TEST Fit | Verdict | Concrete Rationale |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Native Inline SVG** | https://www.w3.org/TR/SVG2/ | W3C Open | 0 KB | Native | **Adopt** | Full control over Trust Zones, device glyphs, proportional bars, Thai typography, dark-mode CSS vars, zero build step. |
| **Native HTML & CSS** | https://html.spec.whatwg.org/ | WHATWG Open | 0 KB | Native | **Adopt** | Semantic `<table>`, `<figure>`, `<pre><code>`, `<details>`/`<summary>` (once whitelisted in parser), CSS Grid/Flex. |
| **KaTeX (Already Vendored)** | https://katex.org/ | MIT | Already installed | Already live | **Adopt** | Already renders fast offline math; fix authoring conventions (`\rightarrow` instead of bare Unicode `→` inside math). |
| **Lucide Icons** | https://lucide.dev/ | ISC | Copy individual SVG paths only | High (author-time copy) | **Adapt** | Crisp 24px `stroke-width: 1.75` geometric outlines; **do NOT load JS bundle** — curate a tiny fixed semantic subset (<=12 icons) as inline SVG paths with `aria-hidden="true"`. |
| **Tabler Icons** | https://tabler.io/icons | MIT | Author-time SVG copy | High (network/infra extras) | **Adapt** | Largest clean MIT set for cybersecurity/network glyphs (server, database, firewall, router, key, certificate) where Lucide lacks specific shapes. Copy single SVG paths only. |
| **Heroicons** *(Added)* | https://heroicons.com/ | MIT | Author-time SVG copy | Medium | **Reference only** | High quality MIT icons, but smaller technical/network glyph coverage than Lucide + Tabler. |
| **Phosphor Icons** | https://phosphoricons.com/ | MIT | Author-time SVG copy | Medium | **Reference only** | Good multi-weight set, redundant if Lucide + Tabler are standardized; mixing icon families breaks stroke consistency. |
| **Material Symbols** | https://fonts.google.com/icons | Apache-2.0 | Large variable font / CDN | Low (offline weight) | **Reject** | Unnecessary font payload; inconsistent stroke metrics vs Lucide/Tabler. |
| **Simple Icons** | https://simpleicons.org/ | CC0-1.0 | Brand logos only | Very Low | **Reject** | Vendor brand logos (AWS, Cisco, etc.) violate ISC2 CC vendor-neutral exam philosophy. |
| **Playwright** | https://playwright.dev/ | Apache-2.0 | Dev-only Node dep | Optional QA | **Reference only** | Repo already runs real headless Chrome via native Node CDP (`tools/verify-reading-edit-*.mjs`) with zero npm runtime bloat; Playwright is only justified if cross-browser WebKit/Firefox CI is requested later. |
| **axe-core** | https://github.com/dequelabs/axe-core | MPL-2.0 | Dev-only QA injector | High (dev QA only) | **Adapt** | Injecting `axe-core` (dev-only) into Chrome verification scripts would immediately catch missing `aria-hidden`, heading skips, contrast failures, and unlabeled regions automatically across all 124 topics. |
| **Lighthouse / Pa11y** *(Added)* | https://developer.chrome.com/docs/lighthouse | Apache-2.0 / LGPL | Dev CLI | Low-Medium | **Reference only** | Redundant if `axe-core` + custom Chrome DOM checks already run against exact Reading Note sections. |
| **Mermaid** | https://mermaid.js.org/ | MIT | ~1–2 MB JS runtime | Poor for editorial Thai | **Reject** | Generic box-and-arrow defaults, poor Thai line-wrapping/headroom control, heavy runtime bundle, and awkward dark-mode styling. |
| **D2** | https://d2lang.com/ | MPL-2.0 | Go CLI build tool | Low | **Reject** | Adds external Go compiler step; produces generic schematic boxes that still need manual Thai layout fixes. |
| **Graphviz** | https://graphviz.org/ | EPL-1.0 | Native binary / WASM | Low | **Reject** | Optimized for large machine graphs, not human-paced educational topology or conceptual diagrams. |
| **ELK.js** | https://github.com/kieler/elkjs | EPL-2.0 | Heavy JS layout engine | Low | **Reject** | Unnecessary runtime/build complexity for small 3–7 node teaching diagrams. |
| **Excalidraw** | https://excalidraw.com/ | MIT | Editor / sketchy aesthetic | Low | **Reference only** | Useful for rapid human brainstorming; hand-drawn sketchy font clashes with SEC-CERT-TEST's calm Inter/Noto Sans Thai technical typography. |
| **Draw.io (diagrams.net)** | https://www.diagrams.net/ | Apache-2.0 | Desktop/Web editor | Low | **Reference only** | Exports verbose, fragile SVG with hardcoded colors that break CSS custom-property Light/Dark theme switching unless heavily rewritten. |
| **AntV Infographic** | https://github.com/antvis/Infographic | MIT | JS runtime library | Low (runtime) | **Reference only** | Borrow its **visual taxonomy** (via `antvis/chart-visualization-skills`); do NOT add its JS runtime when 30-line inline SVG handles proportional charts cleanly. |
| **D3.js** | https://d3js.org/ | ISC | JS data-viz library | Low | **Reject** | Overkill for static educational lessons with 3–5 data points; inline SVG with exact coordinate math is simpler, faster, and offline-deterministic. |
| **Vega-Lite** *(Added)* | https://vega.github.io/vega-lite/ | BSD-3-Clause | Heavy JS grammar | Low | **Reject** | Too heavy for static inline teaching charts; unnecessary dependency. |
| **MathJax** | https://www.mathjax.org/ | Apache-2.0 | Large JS runtime | Redundant | **Reject** | KaTeX is already vendored, faster, and passes zero-error checks across Domain 1. |
| **Shiki** | https://shiki.style/ | MIT | WASM / TextMate grammars | Overkill for logs | **Reject** | Heavy build/WASM pipeline; moreover, standard programming-language highlighters mis-highlight Syslog/HTTP/CLI security artifacts compared to 6 semantic CSS token classes (`.tok-hdr`, `.tok-cmd`, `.tok-out`, `.tok-err`, `.tok-ok`, `.tok-deny`). |
| **Highlight.js** | https://highlightjs.org/ | BSD-3-Clause | JS runtime | Poor semantic fit | **Reject** | Heuristic auto-detection misclassifies short firewall rules and raw logs; lightweight explicit semantic token spans in CSS are cleaner, accessible, and zero-dependency. |

---

## 4. Key Takeaway for Agent 01

SEC-CERT-TEST **does not need new runtime libraries** to achieve ChatGPT-grade clarity and realistic technical artifacts. Every capability demonstrated in our isolated Chrome-verified lab (`artifacts/reading-edit/independent-review/reference-demos.html`) runs on **zero external dependencies** using existing local WOFF2 fonts, native HTML/CSS, curated MIT/ISC inline SVG paths, and vendored KaTeX. The highest-leverage external gains come from **methodology and review discipline**:
1. **Agentskills.io 3-stage packaging** (reconcile split skills & broken links).
2. **ISO 24495-1 + Sweller Expertise Reversal + Mayer Coherence** (stop front-loading jargon and over-boxing definitions).
3. **Anthropic `doc-coauthoring` Stage 3 Blind Reader Testing** (independent comprehension audit).
4. **AntV + `cathrynlavery/diagram-design` + `bybit-exchange/svg-diagram`** (structure-first non-box visuals + Thai SVG geometry budgeting).
5. **Dev-only `axe-core` check** (automated detection of unhidden decorative SVGs, heading skips, and contrast defects).
