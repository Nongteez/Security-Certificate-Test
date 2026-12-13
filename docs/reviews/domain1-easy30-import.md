# Domain 1 Easy 30 — append-only import

Date: 2026-12-13 (Asia/Bangkok)

Follow-up: the owner subsequently authorized the encouraging opening order described below. The append-only section records the initial import; its deferral of ordering has now been superseded.

## Delivered scope

Added all 30 questions from `ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_Easy_30_Bilingual.md` to the end of the Current (`next-bank`) Domain 1 bank. New IDs are 1286–1315, tagged `difficulty: easy`. Domain 1 now contains 150 questions; the Current bank contains 432 questions across all domains. The existing configuration derives these counts automatically.

The owner's latest instruction supersedes the earlier mixing discussion: append the questions first, report the changes, and defer ordering changes. All 120 existing Domain 1 question objects and their stored order remain unchanged. No session ordering, randomization, scoring, UI, other domain bank, or legacy bank changes were made.

## New question content

- Preserved all supplied English/Thai stems, options, answer keys, Thai per-option reasons and Thai memory tips.
- Added an English explanation for the correct answer and each of the three incorrect options, and an English tip, using the existing bilingual structured explanation format.
- Retained the three vocabulary entries per question as data. No new vocabulary UI was introduced.
- Added 30 provenance metadata records with source question numbers, source lines, topic, objective, difficulty and SHA-256. Existing metadata records remain unchanged.

Source SHA-256: `52c78adac2bad9fa07a6ca61ef38ca7f3bd15add31997945a511bfccb9515b9c`.

The original source was already untracked at the start and was not edited. The importer refuses a second import or an unexpected baseline, rather than overwriting an existing bank.

## Files

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-1.js` | Appended 30 new records; updated count comment from 120 to 150. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | Appended 30 source metadata records. |
| `tools/import-domain1-easy30.mjs` | Source parser, English explanations and guarded append-only importer. |
| `tools/verify-domain1-easy30.mjs` | Source fidelity, existing-content preservation, language rendering and loader/session verification. |
| `tools/verify-domain1-easy30-browser.mjs` | Local headless Chrome verification adapted from the existing update22 browser harness. |
| `docs/plans/task.md` | Recorded task scope and verification result. |
| `docs/reviews/domain1-easy30-import.md` | This report. |

## Verification

`node --test tools/verify-domain1-easy30.mjs`: 5/5 passed. Checks include all existing Domain 1 records and order against Git HEAD, unchanged other banks/engine/loader/study flow, source keys and text for all 30 questions, complete bilingual explanations, unique IDs and normalized stems in both languages, counts, sequential Practice/Study, Random selection and 125-question Exam creation.

`node tools/verify-domain1-easy30-browser.mjs`: 81 checks passed. Verified 54 combinations of three views (Study, Practice, post-exam Review), three language modes, two themes, and widths 390/1440/1920. All 30 full cards and explanations rendered in all three languages (90 cases each), with zero application exceptions, console errors or horizontal overflow in the tested states. The Current card shows 432 Questions, and Domain 1 configuration shows 150. Active Exam still withholds answers until review. Legacy explanation behavior also passed.

Initial browser attempts exposed sandbox Chrome launch restrictions and outdated test harness setup. The final successful run used local Chrome outside the sandbox and supplied the Study Answers version state required by the current app. No application changes were needed.

Browser evidence is local and ignored by Git under `artifacts/qa/domain1-easy30/`, including `browser-results.json`, `current-card-432.png`, and representative Study/Practice/Review screenshots. The mobile bilingual Practice screenshot was visually inspected. `git diff --check` passed.

These checks establish import fidelity and application behavior. Difficulty is the source author's Easy label, not a calibrated assessment. Concept overlap with existing questions is expected for this introductory set; exact normalized duplicate stems were not found. Independent qualified human academic review is not claimed.

## Desk-check references

Organizational, ethics and health-law descriptions were checked against [ISC2 ethics](https://www.isc2.org/ethics), [NIST's agency description](https://www.nist.gov/about-nist), and [HHS's HIPAA Privacy Rule summary](https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html). The source answer keys were retained.

## Follow-up: encouraging opening order

The owner approved this stored Domain 1 sequence: **Easy 3 → existing 1 → Easy 2 → existing 1**, repeated six times. The first 42 questions therefore contain all 30 Easy items and 12 existing questions. The remaining 108 existing questions follow. The existing cohort retains its relative order; no claim is made that every existing question is calibrated as difficult.

`tools/order-domain1-easy-start.mjs` moves complete raw question record blocks without rewriting their content. All 150 records match the content fingerprint captured before reordering: `a520cc8c4cefd1f3f3727ea889c7b0e8dd74bd16b1d0c75aa7f51c266b9496ba` (SHA-256 of JSON records sorted by ID). The source, metadata, questions, answers, bilingual explanations and counts remain unchanged by this follow-up.

Sequential Practice and Study Answers read this stored order. Random continues to shuffle the selected pool using the existing Fisher-Yates implementation; no runtime, shuffle, exam selection or persistence code was changed. Saved sessions retain their saved question-ID order.

Updated `tools/verify-domain1-easy30.mjs` to identify the added cohort by ID rather than the previous append position and verify the approved opening, the whole-bank content fingerprint, existing relative order and raw blocks, and Random behavior with controlled random draws. **8/8 tests passed**, including the original source/language/loader checks. `git diff --check` passed. The browser results above belong to the import verification; no additional browser run was needed for this stored-order-only change.

No deployment, commit or push was performed.
