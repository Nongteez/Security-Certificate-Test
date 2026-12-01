# Domain 4 V2 editorial review

This directory is the reproducible editorial source for D4-V2-001–130 (runtime IDs 1134–1263). It combines the user's original 100 questions and 30-question supplement for the updated `next-bank` outline.

The supplied Markdown files in `ISC2 Update 2026/Domain 4/` remain the original source records. The reviewed JSON may revise their English wording, Thai translation and explanations. Each record retains the source question identifier and includes a per-question review ledger: original key, final key, specific changes, and primary-source URLs with supporting claims.

The review covers English/Thai meaning and qualifiers, the keyed answer, reasoning for the actual three distractors, and an accurate bilingual teaching takeaway. It is a model-assisted technical and bilingual desk review; it does not represent qualified human acceptance, official ISC2 endorsement, or calibrated exam difficulty.

To reproduce and verify from the repository root:

```powershell
node tools/publish-domain4-v2-reviewed.mjs
node --test tools/verify-domain4-v2-130.mjs tools/verify-domain1-import-50.mjs
node tools/verify-domain4-import-browser.mjs
```

The publisher retains unrelated questions and source metadata, publishes the reviewed flat and structured explanations after checking their consistency, and records source file hashes and line locations in `question-metadata.json`. Counts are derived by the existing exam configuration. No UI changes are required.
