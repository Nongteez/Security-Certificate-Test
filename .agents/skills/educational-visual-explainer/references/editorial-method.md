# Editorial Method & Semantic Preservation Reference

## 1. Editorial Freedom & Semantic Preservation Policy

**Core Principle:** Preserve **academic meaning**, not literal source wording.

Within `content/isc2-cc-2026/reading-edit/domain-N.md`, agents are explicitly authorized to:
- Rewrite dense educational prose for clarity, natural Thai-English flow, and logical rhythm.
- Improve sentence structure and reorganize explanations within a topic.
- Remove redundant wording and merge duplicated explanations (e.g., repeating the same example verbatim across intro prose and a card).
- Shorten diagram and table labels into concise visual terminology.
- Strip unnecessary colons, parentheses, quotation marks, and arbitrary numbering from visual labels.
- Separate canonical English terminology from Thai explanations cleanly.
- Move supporting detail out of crowded diagrams or table cells into surrounding prose.
- Create meaningful educational examples (explicitly labeled as **Synthetic** when not drawn from the original source, using safe `RFC 5737` / `RFC 2606` documentation values).
- Switch presentation formats (e.g., converting a verbose table into crisp prose + 2D matrix, or converting a raw card into an authentic monospace log + breakdown).

**What MUST Be Preserved Across the Complete Lesson:**
- All unique academic concepts, facts, edge cases, exceptions, and exam-relevant qualifications.
- Required canonical English terminology, formulas, numeric values, and units.
- All objective, topic, and review navigation IDs (`source-inventory.json`).
- Authentic syntax in logs, commands, protocol messages, configs, and mathematical expressions.
- **Original academic source files (`ISC2 Update 2026/`, `content/isc2-cc-2026/reading/`) MUST remain strictly read-only.**
- An individual diagram or visual does **not** need to repeat all source details — supporting details belong in surrounding prose.

---

## 2. Semantic Content Classification (21 Roles — Internal Authoring Discipline)

Classify passages **internally** during planning (`source location | role | priority | destination | verification`). **Never** stamp internal labels like `[Definition]` or `[Supporting Detail]` into production headings. Visible headings must name real concepts or learning questions.

| Semantic Role Group | Specific Roles Covered | Default Format | Anti-Patterns to Prevent |
| :--- | :--- | :--- | :--- |
| **Foundational Meaning** | Definitions, Core concepts | Clean prose with selective bold on lead term (once). | Wrapping 2-sentence definitions in tall bordered cards; repeating glossary definitions every paragraph. |
| **Elaboration & Nuance** | Supporting explanations, Supporting details, Exceptions | Subordinate paragraph or inline qualification right beside the claim it limits. | Promoting trivia to `<h4>`/`<h5>` (heading fatigue) or keeping academic caveats only in external QA logs. |
| **Distinctions & Traps** | Important distinctions, Comparisons, Common misconceptions, Warnings | Contrastive prose (`A vs. B`), matched-dimension `<table>`, or `.re-compare`; subtle left accent only for high-stakes warnings. | Mismatched comparison columns; turning routine facts into red warning banners; leaving `401 vs. 403` traps implicit. |
| **How Things Work** | Technical mechanisms, Processes, Relationships, Security consequences | Mechanism prose/diagram; numbered `.re-steps` **only** for strict chronology; 2D matrix/layered SVG **without arrows** for simultaneous relationships. | Drawing complementary concepts (CIA, Control Categories, Code of Ethics) with arrows; omitting blast-radius / scope consequences. |
| **Grounding & Illustration** | Examples, Analogies, Scenarios | Unified scenario (`Situation → Rule → Outcome → Scope Limit`); brief analogy + explicit *where-analogy-breaks* note. | Front-loading 6+ undefined technical acronyms before defining core terms; splitting one scenario into unrelated numbered cards; letting an analogy redefine technical reality. |
| **Technical & Quantitative** | Raw artifacts, Technical evidence, Mathematical formulas, Worked calculations | Authentic soft-wrapped monospace artifact + annotated breakdown + bounded inference; unified KaTeX formula → inputs/units → substitution → result → decision caveat. | Flattening raw logs into generic UI cards; horizontal clipping that hides key fields; Unicode `→` inside KaTeX; terminal `>_` icons on math. |
| **Active Recall** | Exam guidance & transfer self-checks | Concise closing decision prompt requiring reasoning from taught scope. | Printing the answer immediately beneath the question in the same eye fixation without separation/disclosure; reducing exam guidance to mechanical keyword matching. |

---

## 3. Instructional Sequencing & Cognitive Load Rules

1. **Answer the central question early:** Open each topic with 2–3 sentences establishing *what problem this concept solves* before enumerating sub-parts.
2. **Prerequisite Gate (ISO 24495-1):** Never drop more than 2 undefined technical acronyms into an opening scenario before teaching the topic's core vocabulary.
3. **Expertise Reversal & Visual Quietness (Sweller / Mayer):** Keep short definitions and priority lists in ordinary prose + clean lists. Limit distinct bordered/accented containers to a quiet budget (`<= 2–3` load-bearing visual blocks per typical topic) and keep heading hierarchy clean (avoid 10–15 micro-headings inside one topic).
4. **Thai-English Bilingual Discipline:** Write natural, idiomatic Thai prose; introduce canonical English exam terms paired with concise Thai meaning on first useful mention (`Authorization (การอนุญาตสิทธิ์)`), then reuse consistently without repeating bilingual glosses on every line. Never translate literal protocol headers, CLI commands, status codes, or raw log values.
5. **Inline Qualification Rule (Blocking):** If a source caveat or technical boundary constrains a claim (e.g., TLS protects In-Transit while AES-256 is a cipher; `ARO = 0.5` is a long-run average), write that qualification **inline where students read the claim**.

## Three-layer transformation and microcopy

Use three columns in the coverage ledger: **academic source** (read-only, with location), **educational prose** (claim, example, condition and destination) and **visual communication** (short label, meaningful relation and text equivalent). A diagram caption or nearby paragraph can carry detail, but a condition that changes the conclusion must remain close to its claim. A shorter label must still unambiguously name the relevant actor, outcome or relationship.

Draft a natural sentence before editing a label. Identify its noun or real verb, remove repeated expansions and decorative punctuation, then test the label in place with its neighbors. For BC/DR, change “Disaster Recovery (DR) — เจาะจงฝั่ง IT” to “DR” and “กู้คืน IT” in the figure. Introduce the full term in prose. Use “สนับสนุน” on the arrow and state that the teams can act in parallel. Put scope and plans in a table, BIA and options in prose, and case actions/outcomes in a narrative. Combine duplicated definitions and examples only when the destination retains each unique fact.

Exactness belongs to raw evidence, command lines, literal protocol fields, JSON/configuration, mathematical syntax, identifiers, and quotations where wording matters. Annotated summaries can explain a raw field in new words while leaving the original unmodified. Never apply visual punctuation cleanup to those artifacts. For a source discrepancy, record the source and propose the factual correction as its own decision.

See [Google self-editing](https://developers.google.com/tech-writing/two/editing), [ONS chart text](https://service-manual.ons.gov.uk/data-visualisation/guidance/chart-text) and [W3C complex images](https://www.w3.org/WAI/tutorials/images/complex/) for editing natural sentences, removing repeated labels and providing adjacent equivalents.
