---
name: educational-visual-explainer
description: Use when authoring, refining, or planning ISC2 CC 2026 Reading Note (Edit) lessons, Thai-English explanations, diagrams, infographics, worked calculations, comparison tables, or annotated technical artifacts in SEC-CERT-TEST.
---

# Educational Visual Explainer

Primary entry point: read [MASTER-AUTHORING-GUIDE.md](../../../docs/plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md) before authoring. Work only in your assigned `content/isc2-cc-2026/reading-edit/domain-N.md` and domain coverage/QA artifacts. Keep `content/isc2-cc-2026/reading/`, `ISC2 Update 2026/`, metadata modules, shared renderer/CSS/parser, and other domains untouched.

## Core Principles

1. **Preserve academic meaning, not literal wording.** You are authorized to rewrite prose, reorganize flow, cut repetition, shorten visual labels, strip unnecessary colons/parentheses/quotes/numbering from diagrams, separate English terms from Thai glosses, move supporting detail from diagrams into surrounding prose, create clearly labeled synthetic examples, and switch presentation formats. Never drop unique academic facts, qualifications, required terminology, formulas, units, or navigation IDs.
2. **Preserve authentic technical syntax.** Keep genuine field order, delimiters, prompts, streams, HTTP framing, policy rule ordering, and exact source log values. Never fabricate production data; label synthetic fixtures explicitly (`RFC 5737` / `RFC 2606`).
3. **Apply adaptive visual design freedom.** Keep approved application typography (`768px` column, `16px / 1.8` body, `Inter` / `Noto Sans Thai` / `JetBrains Mono`), while freely adapting diagram font sizes, weights, label sizes, icon sizes, SVG dimensions, spacing, orientation, grouping, and layout to fit the teaching goal. Never force prose into predefined cards or identical box-and-arrow diagrams. Verify actual rendered legibility in Chrome.
4. **Match format to cognitive task.** Default to calm, natural Thai-English prose with selective bold. Add a table, visual, or technical artifact only when spatial structure, comparison, proportion, or artifact recognition makes understanding materially clearer than prose alone.

## Scalable Per-Topic Workflow

1. Read the complete original source (`ISC2 Update 2026/` + `reading/domain-N.md`) and assigned domain plan.
2. State the one-sentence learning decision, learner prerequisites, and most likely misconception.
3. Internally classify content roles (keep internal planning out of production markup) and verify all unique facts, caveats, formulas, and units are mapped.
4. Choose reading order (define prerequisites before dense scenarios) and explanation strategy.
5. Refine natural Thai-English prose, introducing canonical English exam terms on first useful mention.
6. Select the smallest effective presentation format; design adaptive visuals or realistic technical artifacts only where justified.
7. Implement inside `reading-edit/domain-N.md` preserving all required objective/topic/review IDs and parser-supported tags.
8. Verify source preservation, run contract + browser checks in Chrome (Light/Dark, narrow/reflow), and submit to `$educational-content-reviewer` in a fresh independent context.
9. Resolve all blocking and significant findings inline in the lesson file and update the authoritative implementation tracker.

## Skill References (Load on Demand)

- [Editorial method](references/editorial-method.md) — Editorial freedom, 21-role semantic classification, prerequisite & Expertise Reversal rules, Thai-English hierarchy.
- [Explanation patterns](references/explanation-patterns.md) — 15 educational explanation strategies (when to use, when not to use, structure, visual pairing, pitfalls).
- [Visual patterns](references/visual-patterns.md) — Adaptive visual design, non-box archetypes, strict semantic iconography, Thai SVG headroom, parser tag constraints.
- [Technical representation](references/technical-representation.md) — Standards for logs, Syslog, Windows Events, SIEM, CLI, PowerShell, HTTP, DNS, topology, firewalls, IAM, crypto, and math.
- [Review and evidence](references/review.md) — Parser capabilities, contract/browser verification CLIs, golden reference pointers, and independent review handoff.

## Project Coordination

- Master entry & documentation index: [MASTER-AUTHORING-GUIDE.md](../../../docs/plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md)
- Workflow & 12-stage handoff: [authoring-workflow.md](../../../docs/plans/isc2-cc-2026/reading-edit/authoring-workflow.md)
- Golden reference library: [golden-reference-library.md](../../../docs/plans/isc2-cc-2026/reading-edit/golden-reference-library.md)
- 124-topic tracker: [implementation-tracker.md](../../../docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md)

## Three layers of a lesson

Keep the academic sources read-only. Rewrite educational prose with natural Thai and precise English terms. Author new visual labels for the job they do: name a subject, mark a distinction or explain a relation. Match the three layers by meaning, not wording. Completeness is checked across the whole lesson, with a destination for each unique concept, source example, measurement and qualification. A figure only needs the details necessary to read its relationship accurately. See [editorial method](references/editorial-method.md) for allowed changes and proof.


## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.
