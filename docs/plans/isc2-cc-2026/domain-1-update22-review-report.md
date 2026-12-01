# Domain 1 — New Update 22: bilingual review

Reviewed 2 December 2026. Source: `ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_New_Update_22_Bilingual.md`.

Added all 22 items to the updated `next-bank` outline, using IDs 1264–1285. Domain 1 increases from 98 to 120 questions; the updated outline increases from 380 to 402. Domain 4 retains its 171 questions, including the previously reviewed V2 set of 130. No UI changes.

All 22 source answer keys were confirmed. English and Thai stems/options were checked for equivalent meaning. Question 15 now asks what AAA stands for rather than implying a universal operational sequence. Question 22 asks for the best characterization of each action's primary emphasis; its explanations acknowledge the overlap between due care and due diligence.

Each item has bilingual correct-answer reasoning, specific explanations for the three actual distractors, and a transferable exam tip. Flat and structured reasons are synchronized. The original Markdown remains intact. The reviewed source and per-question primary references are in `content/isc2-cc-2026/questions/domain1-update22-reviewed.json`; the metadata sidecar records source hashes, line ranges, objectives and editorial notes.

This is a model-assisted technical and bilingual desk review, not independent qualified human acceptance or official ISC2 endorsement.

Reproduce and verify from the repository root:

```powershell
node tools/publish-domain1-update22.mjs
node --test tools/verify-domain1-update22.mjs tools/verify-domain1-import-50.mjs tools/verify-domain4-v2-130.mjs
node tools/verify-domain1-update22-browser.mjs
node tools/verify-production-output.mjs
```

Precommit verification against base `b4c955fa`: all 12 content/integration tests passed. The unchanged legacy bank and existing Domain 1 records were compared with Git before committing. Only question-bank sources, reviewed content, provenance, reports and verification tools belong in this release; unrelated vocabulary and social metadata work is excluded.
