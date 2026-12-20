# Domain 1 Mixed Set 2 — 50 questions

Date: 2026-12-20 (Asia/Bangkok)

Added all 50 questions from `ISC2 Update 2026/Domain 1/ISC2_CC_Domain1_Mixed_50_Bilingual_Set2.md` as **IDs 1474–1523** to Current (`next-bank`). Domain 1 now contains **200** questions; Current contains **640** across Domain counts **200 / 50 / 150 / 200 / 40**. The existing configuration derives counts automatically.

The source difficulty distribution is retained: **14 Easy, 25 Medium and 11 Medium+**. These are author estimates rather than calibrated difficulty measurements. Supplemental detail such as CIS Benchmarks, ISO/IEC 27002 and CSF 2.0 is retained as teaching context without claiming it predicts official exam items.

## Academic and bilingual review

All 50 source keys were checked against the question wording, option meanings and requested FIRST/BEST/MOST distinction. **All keyed answers were retained.** English and Thai stems, options, option order, vocabulary and memory tips remain as supplied. Added **200 English per-option explanations** with specific reasons for the correct and three incorrect choices. EN, TH and EN+TH use the existing structured explanation components.

One Thai reason was clarified in the new item **Question 09 / ID 1482**: a controlled restore test supplies evidence about recoverability under the tested conditions, rather than an assurance covering every future recovery. Its original and revised wording are recorded in metadata and the coverage register. English reasoning makes the same limitation explicit. No original source file was edited.

Important distinctions reviewed:

- Risk direction/tolerance belongs within authorized enterprise governance; risk treatment above approved tolerance must be escalated. Checked against [NIST IR 8286](https://csrc.nist.gov/pubs/ir/8286/r1/final) and [8286A](https://csrc.nist.gov/pubs/ir/8286/a/r1/final).
- CIS Controls supply prioritized safeguards; CIS Benchmarks supply technology-specific configuration guidance. Checked against the [CIS Controls list](https://www.cisecurity.org/controls/cis-controls-list) and [CIS assessment/configuration guidance](https://www.cisecurity.org/controls/cis-controls-assessment-specification).
- ISO/IEC 27001 specifies ISMS requirements; ISO/IEC 27002 provides control guidance. Checked against [ISO/IEC 27001](https://www.iso.org/standard/27001) and [ISO/IEC 27002](https://www.iso.org/standard/27002).
- The CSF 2.0 strategy/expectations/policy function is Govern. Checked against [NIST CSF 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf).
- Canon 1 concerns society/public trust, Canon 2 honest and lawful conduct, Canon 3 diligent competent service, and Canon 4 the profession. Checked against the [ISC2 Code of Ethics](https://www.isc2.org/ethics).
- Hash mismatch does not by itself prove theft or malicious cause. A digital signature supports attribution under appropriate key binding/control rather than guaranteeing human intent. Least privilege and layered controls reduce risk rather than eliminating it. Insurance transfers only the covered consequences. These limits are explicit in the new English reasons.

No exact normalized English or Thai stem duplicates were found across all **640** published questions. Introductory concepts can intentionally overlap with earlier practice. Independent qualified human academic acceptance is not claimed.

Source SHA-256: `625dee34512366db7df0b10d8cef69d74b50a6c253bdd26358134e51e4d223b4`.

## Sequence and preservation

Preserved the previous **first 42-item encouraging opening**. After it, inserted one new Set 2 item after every two prior items, 50 times; the last **8** prior items follow. New questions retain their source-relative order. All **150** pre-task Domain 1 records retain their full content, raw formatting and relative order.

Other Current domains, all Legacy banks, Vocabulary, quiz/scoring/randomization logic, Exam allocation, storage, Study flow and the raw source are unchanged. Their pre-task hashes are recorded and verified. Random continues to shuffle the selected question pool. Saved sessions retain their saved question-ID order.

## Verification

`node --test tools/verify-domain1-set2-50.mjs`: **8/8 tests passed**. Checks reconstruct the exact pre-task Domain 1 file from retained raw records, preserve all prior 590 metadata records, verify the opening and insertion order, validate source EN/TH text/keys/vocabulary/tips and the one documented reason clarification, render all new reasons in both explanation components and all languages, check reviewed technical boundaries, verify protected-file hashes, and exercise the real loader, sequential Practice/Study, controlled Random and 125-question Exam.

`node tools/verify-domain1-set2-50-browser.mjs`: **82 checks passed**, covering **54** view/width/theme/language states. All 50 complete question cards and explanations rendered in EN, TH and EN+TH (**150 cases** each). Verified selector count **640**, Domain 1 count **200**, preserved opening, hidden answers in active Exam, post-exam Review and Legacy explanation behavior. Zero application exceptions, console errors or horizontal overflow in tested states.

Tested widths 390/1440/1920, light/dark themes and Study/Practice/Review views. The mobile bilingual Practice screenshot was visually inspected. Evidence is local and ignored by Git under `artifacts/qa/domain1-set2-50/`, including `browser-results.json`, `current-card.png` and representative screenshots. Chrome ran outside the sandbox because its crash handler cannot launch inside it.

`node tools/verify-production-output.mjs`: rebuilt the local `dist/` and verified **270 required files** against their source bytes. This is a local production build, not deployment. `git diff --check` passed.

## Changed files

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-1.js` | Added 50 new records, stored-order mixing and count comment. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | Appended 50 source/review records; earlier records unchanged. |
| `tools/domain1-set2-50-explanations.mjs` | 200 English option-specific reasons. |
| `tools/import-domain1-set2-50.mjs` | Guarded parser/importer, review/provenance and stored-order mixing. |
| `tools/verify-domain1-set2-50.mjs`, `tools/verify-domain1-set2-50-browser.mjs` | Content, preservation, order, language and browser checks. |
| `tools/verify-domain1-easy30-browser.mjs` | Shared harness supports Set 2 and updated Domain 1 count. |
| `docs/reviews/domain1-set2-50-coverage.json` | Per-question source keys, verdicts, editorial change, references and protected-file fingerprints. |
| `docs/plans/task.md`, `docs/reviews/domain1-set2-50-import.md` | Task tracking and this report. |

The user-supplied Markdown was already untracked at the start and remains unedited. No commit, push or deployment was performed.
