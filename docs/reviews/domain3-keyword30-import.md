# Domain 3 keyword 30 — import and integration

Date: 2026-12-14 (Asia/Bangkok)

Added all 30 questions from `ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_30_Keyword_Questions.md` (source D3-061–090) to Current (`next-bank`) Domain 3 with IDs **1405–1434**. Domain 3 now contains **121** questions and Current contains **551**. Counts update automatically from bank lengths.

## Content and sequence

- Retained the source difficulty distribution: **21 Easy–Medium and 9 Medium**. No items were relabeled Easy.
- Preserved all source EN/TH stems, options and order, answer keys, Thai per-option reasons, vocabulary/pronunciation, Thinking Guides and Memory Tips.
- Added **120 English per-option reasons**. NOT/EXCEPT answers are explained as the requested exception or inappropriate practice, rather than implying the selected action is advisable. FIRST/NEXT explanations respect steps already completed in the question.
- Added 30 metadata records with source line ranges, hash, source question ID, objective, topic and difficulty. All prior 521 metadata records are unchanged.
- Preserved the complete **first 25-item Easy opening**. After that opening, inserted one new keyword question after each two prior questions, 30 times; the last six prior items follow. All prior **91** Domain 3 records and their relative order remain unchanged.
- Source and other bank files were not edited. Random, scoring, Exam allocation, storage/resume, shared UI and language-rendering code remain unchanged. Sequential Practice and Study use the new stored order; saved sessions retain their saved IDs/order.

Source SHA-256: `e6d602b7bc60cd24834f8f73f1615713d78897805a74cfce64e6c9d400658a6c`.

The source file was already untracked at task start. The importer refuses an unexpected or already-imported baseline and checks IDs and normalized stems before writing.

## Verification

`node --test tools/verify-domain1-easy30.mjs tools/verify-domain3-update60.mjs tools/verify-domain4-easy29.mjs tools/verify-domain3-keyword30.mjs`: **25/25 tests passed**.

The new preservation check reconstructs the full pre-task 91-question file from its original raw blocks and confirms its captured SHA-256 (`36957866aa98f38b0f2d82b1e6bc090b5066135cb075f3c8ab3b4cc82492cfc5`), proving content, formatting and relative order were retained. The previous 521 metadata records match their starting fingerprint. Tests also verify source text/keys/Thai reasons/learning aids/difficulty, keyword polarity, bilingual rendering in both renderers, insertion order, unchanged Domain 1/4 files and runtime modules, unique IDs and normalized stems across 551 questions, sequential Practice/Study, controlled Random behavior and 125-question Exam creation.

`node tools/verify-domain3-keyword30-browser.mjs`: **82 checks passed** across **54** view/width/theme/language states. All 30 complete cards and explanations rendered in EN, TH and EN+TH (**90 cases** each). Verified Current count 551, Domain 3 count 121, preserved opening, hidden answers during active Exam, post-exam Review and legacy explanation behavior. Zero application exceptions, console errors or horizontal overflow in tested states.

Widths 390/1440/1920; light/dark themes; Study/Practice/Review views. The mobile bilingual Study screenshot, including the NOT question and per-option explanations, was visually inspected. Local Git-ignored evidence is under `artifacts/qa/domain3-keyword30/`, including `browser-results.json`, `current-card-551.png` and screenshots. Chrome ran outside the sandbox due to its crash-handler startup restriction. `git diff --check` passed.

## Files changed for this addition

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-3.js` | Added 30 questions, insertion order and count comment. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | Appended 30 provenance records. |
| `tools/domain3-keyword30-explanations.mjs` | English reasoning for all 120 options. |
| `tools/import-domain3-keyword30.mjs` | Guarded importer and stored-order mixing. |
| `tools/import-domain3-update60.mjs` | Exposed the existing source parser for reuse with source count/ID parameters. Its original 60-question builder remains available. |
| `tools/verify-domain3-keyword30.mjs`, `tools/verify-domain3-keyword30-browser.mjs` | New source/preservation/keyword/integration and Chrome checks. |
| `tools/verify-domain1-easy30.mjs`, `tools/verify-domain3-update60.mjs`, `tools/verify-domain4-easy29.mjs` | Updated expected counts and permitted new cohort while retaining prior preservation tests. |
| `tools/verify-domain1-easy30-browser.mjs` | Added keyword-cohort parameters and updated Current count. |
| `docs/plans/task.md`, `docs/reviews/domain3-keyword30-import.md` | Tracking and this report. |

Technical desk review follows the identity/access distinctions checked in the previous Domain 3 report. No original answer key required correction. For D3-087, the English explanation explicitly distinguishes independent authorized people from two usernames owned by the same person. For D3-088, upload-only permissions must be supported and enforced by the target system.

Independent qualified human academic acceptance and calibrated difficulty are not claimed. No commit, push or deployment was performed.
