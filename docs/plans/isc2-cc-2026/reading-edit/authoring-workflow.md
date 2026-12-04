# Domain authoring and acceptance workflow

Assign one owner per Domain and one shared renderer/style owner. The Domain owner may edit their assigned `reading-edit/domain-N.md`, source ledger and review artifacts after the rollout is approved. Source `reading/`, original learning material, metadata, IDs, app shell and other agents' files are evidence or protected dependencies. Shared changes require coordination with the shared owner. An independent reviewer can invoke `$educational-content-reviewer` in a fresh repository chat and receives the source and artifacts, rather than the author's desired verdict.

| Stage and owner | Required input | Output and pass condition |
|---|---|---|
| 1. Source analysis · author | Full topic, worksheet, academic source and applicable ISC2 objective | Outcome in one sentence and list of source obligations. Record conflicts with locations. |
| 2. Semantic mapping · author | Source obligation list | Internal role and priority ledger with destination for every unique claim, example, field and caveat. |
| 3. Editorial planning · author | Ledger and prerequisites | Reading sequence and reasoning bottleneck. Place limits near claims. |
| 4. Content refinement · author | Source and sequence | Accurate Thai and canonical English terms, natural transitions, unambiguous example provenance. |
| 5. Presentation planning · author | Refined reasoning | Explain why prose, table, figure or artifact makes the decision easier. |
| 6. Visual/technical design · author | Format choice | Meaningful labels, boundaries and arrows, source bytes preserved, synthetic data labeled, equivalent text. |
| 7. Implementation · author/shared owner | Approved patterns | Scoped Edit markup retains all IDs and uses the existing parser. Coordinate any shared CSS. |
| 8. Academic review · independent reviewer | Baseline, revision, source ledger | No blocking factual, semantic, scope or evidence corruption. Separate corrections to the source for owner decision. |
| 9. Educational review · independent reviewer | Paired excerpts, rendered lesson, rubric | Findings with severity, locations, rationale and transfer question. Qualify scores and comparison scope. |
| 10. Browser review · reviewer/QA | Local build and topic checklist | Screenshots, reflow, theme/sidebar, drop-in math/log, local focus and accessibility evidence. |
| 11. Correction · author | Reviewer evidence | Fix blockers/significant findings, rerun affected tests and submit diff. |
| 12. Acceptance · owner | Final review and evidence | Record acceptance per topic/batch. Approval of the reference lab does not itself alter the original reader. |

Before rollout, read the [capability audit](authoring-capability-audit.md), then [lab results](authoring-lab-results.md). To reproduce the isolated examples, build normally and run `node tools/verify-reading-edit-browser.mjs --dist --authoring-lab --screenshots=artifacts/reading-edit/authoring-lab`. The test runner loads local production markup and temporarily replaces the article body in Chrome with pairs of Markdown excerpts. The fixture module is outside the production allowlist. No lesson source is written by the lab. Any publication of the examples is an owner decision.
