# Domain 4 Easy 29 — import and encouraging opening order

Date: 2026-12-13 (Asia/Bangkok)

Added all 29 user-supplied questions from `ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_Easy_29.md` to the Current (`next-bank`) Domain 4 bank, with IDs **1316–1344** and `difficulty: easy`. Domain 4 is now **200** questions; the Current bank is **461**. Counts derive automatically from the published banks.

## New content and preservation

- Retained all source EN/TH stems, option names and Thai descriptions, answer keys, Thai per-option reasons, keywords and memory tips.
- Added English reasoning for the correct and all three incorrect options, plus an English memory tip, using the existing bilingual explanation structure. Thai options retain both the technical term and the source description.
- Added 29 provenance records containing source line ranges, source question IDs, topics, objectives, difficulty and the source hash. Older metadata records were retained.
- Preserved all 171 original Domain 4 records verbatim, including their relative order. Only whole record positions moved. Other banks and runtime behavior were not changed. The prior Domain 1 work remains in place.

Source SHA-256: `782f56a6bd70dcf30419e9d550e3640e91b9f0c3e5147fdbda7f7f26ce79d427`.

The source was already untracked at task start and was not edited. The importer refuses an already-imported or unexpected baseline.

## Sequential opening

Applied the owner's Domain 1 pattern: **Easy 3 → existing 1 → Easy 2 → existing 1**. Five complete rounds consume 25 Easy and 10 existing items. The final round is **Easy 3 → existing 1 → Easy 1 → existing 1**.

The first **41** questions therefore contain 29 Easy and 12 existing items; the remaining **159** existing questions follow. No claim is made that every existing item is calibrated as difficult.

Sequential Practice and Study Answers read this stored order. Random continues to shuffle the selected question pool. Exam selection, scoring, content UI, storage and resume code remain unchanged. Existing saved sessions keep their saved question-ID order.

## Verification

`node --test tools/verify-domain1-easy30.mjs tools/verify-domain4-easy29.mjs`: **14/14 tests passed**. Coverage includes:

- All original Domain 4 records and raw blocks against Git HEAD, with their relative order retained.
- Source fidelity of all 29 new bilingual questions, option order, keys, Thai per-option reasons and tips; full bilingual explanations in both renderers.
- Approved opening, tail length, unique IDs and normalized EN/TH stems across all 461 questions.
- Domain 1 content fingerprint and approved opening retained; other banks and runtime modules unchanged.
- Updated card/config counts, sequential Practice and Study loading, Random behavior with controlled draws, and 125-question mock Exam creation.

`node tools/verify-domain4-easy29-browser.mjs`: **82 checks passed**, covering **54** view/width/theme/language combinations. All 29 question cards and explanations were rendered in EN, TH and EN+TH (**87 cases** each). Chrome verified the Current card's 461 count, Domain 4's 200 count, the sequential opening, hidden answers during active Exam, post-exam Review and legacy explanation behavior. There were zero application exceptions, console errors or horizontal overflows in the tested states.

Tested widths: 390, 1440 and 1920; themes: light/dark; views: Study/Practice/Review. The mobile bilingual Practice screenshot was visually inspected. Browser evidence is local and Git-ignored under `artifacts/qa/domain4-easy29/`, including `browser-results.json`, `current-card-461.png`, and representative screenshots. Chrome ran outside the sandbox because the sandbox blocks its crash-handler startup. `git diff --check` passed.

## Changed files

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-4.js` | 29 new records, opening order, count comment. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | 29 new provenance records. |
| `tools/import-domain4-easy29.mjs` | Guarded importer, English explanations and stored-order arrangement. |
| `tools/verify-domain4-easy29.mjs` | Import, preservation, order, language and integration checks. |
| `tools/verify-domain4-easy29-browser.mjs` | Domain 4 entry point for the shared browser checks. |
| `tools/verify-domain1-easy30-browser.mjs` | Parameterized the existing harness for either Easy cohort and the updated Current count. |
| `tools/verify-domain1-easy30.mjs` | Updated integration expectations for the authorized Domain 4 addition; retains Domain 1 preservation tests. |
| `docs/plans/task.md` | Completion and evidence tracking. |
| `docs/reviews/domain4-easy29-import.md` | This report. |

## Technical desk-check references

The cloud definitions were checked against [NIST SP 800-145](https://csrc.nist.gov/pubs/sp/800/145/final); the Zero Trust explanation against [NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final); and the temporary OT mitigation distinction against [NIST SP 800-82 Rev. 3](https://csrc.nist.gov/pubs/sp/800/82/r3/final). WPA3's role as a current Wi-Fi protection option is supported by [Apple's platform security documentation](https://support.apple.com/en-ie/guide/security/sec8a67fa93d/web). The original answer keys were retained.

This is a model-assisted technical/bilingual desk review and application verification. Independent qualified human academic acceptance and calibrated item difficulty are not claimed. No commit, push or deployment was performed.
