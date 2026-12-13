# Domain 3 Easy 29 — import and mixing

Date: 2026-12-14 (Asia/Bangkok)

Added all **29 Easy** questions from `ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_29_Easy_Questions.md` (D3-091–119) as IDs **1435–1463**. Domain 3 now contains **150** questions; Current (`next-bank`) contains **580**. Counts derive automatically from bank lengths.

## Content

Added **116 English per-option explanations**, with the correct choice and three incorrect choices explained for every question, including the final NOT question. Used the existing structured explanations for EN, TH and EN+TH. Source options, option order, answer keys, Thai option reasons, vocabulary/pronunciation, Thinking Guide and Memory Tip are retained. Source difficulty remains Easy.

One source English stem was identical to an existing item: **D3-108**, published as **ID 1452**, repeated the stem of existing **ID 1371**. Only the new published item was adapted into a short scenario in both languages:

> A newly configured application has no access grants. Under a default-deny policy, which statement describes access to its resources?

Thai: แอปพลิเคชันที่เพิ่งตั้งค่ายังไม่มีการมอบสิทธิ์ ภายใต้นโยบายปฏิเสธโดยค่าเริ่มต้น (Default deny) ข้อความใดอธิบายการเข้าถึงทรัพยากรของแอปพลิเคชันนี้?

This preserves the default-deny principle, all options and keyed answer **D**. The original EN/TH stems and editorial change are recorded in that item's metadata. The source file and existing ID 1371 were not edited. Concepts intentionally overlap with earlier introductory practice; exact normalized EN and TH stems are unique across the published bank.

Source SHA-256: `066dcff2d826a6af662c0fb1c8c6074b16a5b15c62b2e167a6da66ce5b8cd37c`.

## Sequence and preservation

The previous **first 25 items** remain in place. After them, the new Easy cohort follows **Easy 3 → prior 1 → Easy 2 → prior 1**, five complete rounds followed by **Easy 3 → prior 1 → Easy 1 → prior 1**. Positions 26–66 contain 29 new Easy and 12 prior questions; the remaining **84** prior questions follow.

All **121** pre-task Domain 3 records retain their full content, raw formatting and relative order. Their existing Keyword sequence remains in relative order when viewed without the newly inserted Easy items. Prior metadata and other bank files remain unchanged. Random, scoring, Exam selection, shared UI, storage and resume code are unchanged. Sequential Practice and Study use the updated order; existing saved sessions retain their saved question-ID order.

The source file was already untracked at task start and remains unedited. The guarded importer rejects an unexpected/already-imported baseline, checks collisions, and asserts preservation of all prior records before writing.

## Verification

`node --test tools/verify-domain1-easy30.mjs tools/verify-domain3-update60.mjs tools/verify-domain4-easy29.mjs tools/verify-domain3-keyword30.mjs tools/verify-domain3-easy29.mjs`: **30/30 tests passed**.

Tests reconstruct the complete starting 121-item bank from the retained raw blocks and verify its captured SHA-256, `14118ad8fb2f7b236687e1327150f404a326b1a6b4f8bc997a40c532d8856420`. They verify the previous 551 metadata records against their fingerprint, all 29 source keys/options/Thai reasons/learning aids, the exact documented bilingual stem adaptation, Easy distribution and sequence, earlier cohorts, unique IDs and stems across 580 questions, bilingual rendering, Current counts, sequential Practice/Study, controlled Random behavior and 125-question Exam creation.

`node tools/verify-domain3-easy29-browser.mjs`: **82 checks passed** across **54** view/width/theme/language states. All 29 full cards and explanations rendered in EN, TH and EN+TH (**87 cases** each). Verified Current count **580**, Domain 3 count **150**, the preserved sequential opening, hidden answers during active Exam, post-exam Review and legacy explanation behavior. Zero application exceptions, console errors or horizontal overflow in tested states.

Widths: 390/1440/1920; themes: light/dark; views: Study/Practice/Review. The mobile bilingual Practice screenshot was visually inspected. Evidence is local and Git-ignored under `artifacts/qa/domain3-easy29/`, including `browser-results.json`, `current-card-580.png` and screenshots. Chrome ran outside the sandbox due to its crash-handler startup restriction. `git diff --check` passed.

## Changed files for this addition

| File | Change |
| --- | --- |
| `data/certs/isc2/cc/versions/next-bank/questions/domain-3.js` | Added 29 records, sequence and count comment. |
| `data/certs/isc2/cc/versions/next-bank/question-metadata.json` | Appended 29 source records, including one explicit stem adaptation. |
| `tools/domain3-easy29-explanations.mjs` | 116 English option reasons. |
| `tools/import-domain3-easy29.mjs` | Guarded import, new-stem adaptation and stored-order mixing. |
| `tools/verify-domain3-easy29.mjs`, `tools/verify-domain3-easy29-browser.mjs` | Source, preservation, ordering, language and Chrome checks. |
| `tools/verify-domain1-easy30.mjs`, `tools/verify-domain3-update60.mjs`, `tools/verify-domain3-keyword30.mjs`, `tools/verify-domain4-easy29.mjs` | Updated counts and projected earlier cohorts through the authorized insertion; retained prior preservation checks. |
| `tools/verify-domain1-easy30-browser.mjs` | Added the new cohort and current bank counts. |
| `docs/plans/task.md`, `docs/reviews/domain3-easy29-import.md` | Tracking and this report. |

Technical desk review follows the IAM definitions checked in the preceding Domain 3 reports. The MAC explanation distinguishes the named mandatory classification model from the ability of ABAC to implement classification attributes. No source answer key required correction. Independent qualified human academic acceptance and calibrated difficulty are not claimed. No commit, push or deployment was performed.
