# Domain 3 mixed-level 60 — import and encouraging opening

Date: 2026-12-14 (Asia/Bangkok)

Added all 60 questions from `ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_60_Questions.md` to Current (`next-bank`) Domain 3 as IDs **1345–1404**. Domain 3 now contains **91** questions (31 existing plus 60 added), and the Current bank contains **521** questions. The existing configuration derives the new counts automatically.

## Scope and preserved content

The source contains mixed difficulty: **18 Easy, 24 Easy–Medium, 15 Medium and 3 Medium+**. Those labels are retained as `easy`, `easy-medium`, `medium` and `medium-plus`; the whole file was not relabeled Easy. Difficulty remains an instructional estimate supplied by the author.

All source English/Thai stems, options and their order, answer keys, Thai per-option reasons, vocabulary including pronunciation, Thinking Guide and Memory Tip were retained. Added 240 English per-option reasons, including specific distinctions for all three incorrect choices, and bilingual structured explanations compatible with Practice, Study Answers and Review. Vocabulary and Thinking Guide remain stored data; no new UI was introduced for them.

All 31 original Domain 3 question records retain their full content and relative order. Raw record blocks were moved, with Git comparisons normalizing Windows line endings. Domain 1 and Domain 4 bank files are byte-for-byte unchanged from this task's starting state. Existing metadata was retained and 60 source-traceability records appended. No runtime, scoring, shuffle, Exam allocation, storage, resume or shared UI code changed.

Source SHA-256: `f07498d490d24a936d3cf25d2d2afffe998c792773e8f90c555fb683439cf734`.

The source file was already untracked when this task started and was not edited. Its caveat that historical wording has not been verified is retained in provenance. The importer rejects an unexpected/already-imported baseline and checks ID and normalized stem collisions before writing.

## Sequential opening

Used only the 18 source-labeled Easy items for the earlier approved pattern: **Easy 3 → existing 1 → Easy 2 → existing 1**. Three complete rounds are followed by **Easy 3 → existing 1**. The first **25** questions contain 18 Easy items and 7 existing items. The remaining 24 existing questions follow in their previous relative order, then the 42 other new items in source order.

Sequential Practice and Study Answers use this stored order. Random still shuffles the entire selected pool. Existing saved sessions retain their saved question-ID order.

## Verification

`node --test tools/verify-domain1-easy30.mjs tools/verify-domain3-update60.mjs tools/verify-domain4-easy29.mjs`: **20/20 tests passed**. Checks cover all existing Domain 3 content/raw blocks and relative order, all 60 new source stems/options/keys/Thai reasons/learning aids, source difficulty distribution, the Easy opening and remaining records, complete bilingual rendering in both explanation renderers, unchanged Domain 1/4 files and previous metadata fingerprints, unchanged other banks/runtime, unique IDs and normalized stems across 521 questions, Current counts, sequential Practice/Study, controlled Random behavior and 125-question Exam creation.

`node tools/verify-domain3-update60-browser.mjs`: **82 checks passed**, covering **54** view/width/theme/language combinations. All 60 full question cards and explanations rendered in EN, TH and EN+TH (**180 cases** each). Verified Current card **521**, Domain 3 configuration **91**, approved sequential opening, withheld answers in active Exam, post-exam Review and existing legacy explanation behavior. Zero application exceptions, console errors or horizontal overflow in tested states.

Widths: 390, 1440, 1920. Themes: light/dark. Views: Study/Practice/Review. The mobile bilingual Practice screenshot was visually inspected. Browser evidence is local and ignored by Git under `artifacts/qa/domain3-update60/`, including `browser-results.json`, `current-card-521.png`, and representative screenshots. Chrome ran outside the sandbox because its crash handler cannot start inside it.

An initial raw-block comparison failed because Git HEAD and the Windows working tree used different line endings. Normalizing CRLF/LF in that test resolved the mismatch; full question-object preservation already passed. `git diff --check` passed.

## Changed files for this task

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-3.js` | Added 60 records, encouraging Easy opening, updated count comment. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | Appended 60 provenance records with source lines/hash, objective and original difficulty. |
| `tools/import-domain3-update60.mjs` | Guarded parser/importer and stored-order construction. |
| `tools/domain3-update60-explanations.mjs` | 240 English per-option explanations for the new cohort only. |
| `tools/verify-domain3-update60.mjs` | Preservation, source fidelity, difficulty/order, language and integration checks. |
| `tools/verify-domain3-update60-browser.mjs` | Domain 3 entry point for shared browser checks. |
| `tools/verify-domain1-easy30-browser.mjs` | Added Domain 3 cohort parameters and Current count 521. |
| `tools/verify-domain1-easy30.mjs`, `tools/verify-domain4-easy29.mjs` | Updated integration expectations to allow this authorized Domain 3 addition while retaining their original preservation checks. |
| `docs/plans/task.md` | Scope, status and validation. |
| `docs/reviews/domain3-update60-import.md` | This report. |

## Technical desk-check references

Reviewed identity/authenticator distinctions against [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), including possession plus a PIN activation factor. Reviewed subject/resource/environment attribute distinctions against [NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final). The expanded IAM/lifecycle scope is described in [ISC2's updated CC exam article](https://www.isc2.org/Insights/2026/08/inside-the-updated-isc2-cc-exam) and [CC outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline). Source answer keys were retained.

This delivery is model-assisted technical and bilingual desk review plus application verification. Independent qualified human academic acceptance and calibrated item difficulty are not claimed. No commit, push or deployment was performed.
