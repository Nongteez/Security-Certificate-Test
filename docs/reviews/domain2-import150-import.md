# Domain 2 — Three-Batch 150-Question Import & Interleaving

Completed locally on 2026-12-25. Added the three user-supplied Domain 2 practice sets into the Current (`next-bank`) question bank and interleaved them evenly with the prior 50 Domain 2 items. Domain 2 now contains **200 questions**, and the Current (`next-bank`) bank now contains **1,000 questions** (`200` per domain across Domains 1–5). No commit, push, or `dist/` rebuild was performed.

| Source under `ISC2 Update 2026/Domain 2/` | Added | IDs | Easy | Easy–Medium | Medium |
| --- | ---: | --- | ---: | ---: | ---: |
| `ISC2_CC_Domain2_Practice_V2_50.md` | 50 | 1734–1783 | 20 | 18 | 12 |
| `ISC2_CC_Domain2_Scenario_V3_50.md` | 50 | 1784–1833 | 20 | 18 | 12 |
| `ISC2_CC_Domain2_Keyword_Scenario_V4_50.md` | 50 | 1834–1883 | 25 | 14 | 11 |
| **Total Added** | **150** | **1734–1883** | **65** | **50** | **35** |

Difficulty labels follow the source files (`Easy`, `Easy–Medium`, `Medium`). These are author difficulty estimates rather than calibrated psychometric measurements.

## Order, Interleaving & Preservation

To fulfill the user's request to interleave the new questions with the prior 50 Domain 2 questions:

- **3-new : 1-prior cadence across all 200 questions (50 cycles):** Every consecutive group of 4 questions consists of 3 newly added questions followed by 1 prior question (`[new, new, new, prior]`).
- **Encouraging Easy opening & multi-batch mixing:** Within the 150 new items, `v2-50`, `v3-50`, and `v4-50` are mixed round-robin (`Easy` queue of 65 items and `Easy–Medium`/`Medium` queue of 85 items). Slots 1–3 open with 3 Easy items (one each from V2, V3, V4), followed by prior question #1 (`id 608`) at slot 4; the remaining 61 Easy and 84 non-Easy new items are proportionally distributed across the rest of the bank.
- **Byte-for-byte preservation of prior 50 records:** All 50 original Domain 2 question objects retain their exact original JSON bytes and exact relative order (`608` through `1473`). Reconstructing the bank without the 150 new IDs reproduces the exact baseline SHA-256 recorded in [coverage JSON](domain2-import150-coverage.json).
- **Protected scope:** All other Current (`next-bank` D1, D3, D4, D5) and Legacy (`2026` D1–D5) question banks, all 5 Vocabulary JSON files, the 3 raw Domain 2 source Markdown files, and runtime quiz/loader/storage/study-answers engine files remain byte-for-byte unchanged. Sequential Practice and Study Answers follow the published interleaved order; Random mode continues to use the existing shuffle; Exam mode continues to generate 125 unique weighted questions.

## Academic & Bilingual Desk Review

Reviewed all 150 EN/TH stems, choices, arithmetic calculations, standard/framework distinctions, and answer keys across all 13 source topics:

- **Answer keys confirmed (`150/150`):** Every keyed answer—including SLE/ALE, RTO/RPO/WRT/MTD, MTTD/containment/recovery time intervals, differential backup restores, normalized infection/click/patch rate comparisons, ISO 27001/27002/22301/31000, COBIT, CIS Controls/Benchmarks, NIST CSF 2.0, NIST AI RMF, FIDO2/salting, and social engineering channel vs. target terms—was verified accurate with zero stem overrides required.
- **Duplicate check (`0` collisions):** Zero normalized English or Thai question-stem duplicates across all 1,000 Current (`next-bank`) items.
- **Bilingual completeness:** Retained all 600 source Thai per-option explanations, 150 vocabulary entries (`[{ en, th }]`), and 150 Thai exam tips; authored **600 handcrafted English per-option explanations** (`150 × 4`) and **150 English exam tips** so EN, TH, and EN+TH modes all render complete structured explanations.
- **Domain 2 Objective mapping (editorial metadata):** `2.1`: 52 items, `2.2`: 23 items (18 BCDR + 5 AI continuity/fallback), `2.3`: 30 items, `2.4`: 45 items. Review is a model-assisted desk review; independent qualified human acceptance is not claimed.

## Verification

| Check | Result |
| --- | --- |
| `node --test tools/verify-domain2-import150.mjs` | **6/6 passed**: baseline reconstruction (exact SHA-256), prior 850 metadata preservation, 150 source fidelity & metadata checks, deterministic 3:1 interleaving, all 600 EN + 600 TH option reasons in both Practice & Study renderers across EN/TH/EN+TH, protected-file SHA-256 hashes, and 1,000-question Practice/Study/Random/125-item Exam sessions. |
| `node tools/verify-domain2-import150-browser.mjs` | **82 checks passed**, **54 view/viewport/theme/language states** (`1440×900`, `1920×1080`, `390×844`; Light & Dark; Study, Practice, Exam Review; EN, TH, EN+TH), **450 full new-question cards**, legacy badge preservation, `0` console/page errors, `0` horizontal overflow. |
| Visual inspection | Visually verified `current-card.png` (`1000 Questions`), `practice-1440x900-light-both.png`, `study-1440x900-dark-both.png`, and `review-390x844-light-both.png` under `artifacts/qa/domain2-import150/`. |
| `git diff --check` | Exited `0` (no conflict markers or trailing whitespace issues). |

## Files Created / Updated

- Updated: `data/certs/isc2/cc/versions/next-bank/questions/domain-2.js` (`50 → 200` interleaved)
- Updated: `data/certs/isc2/cc/versions/next-bank/question-metadata.json` (`850 → 1,000`)
- Updated: `tools/verify-domain1-easy30-browser.mjs` (added `QA_DOMAIN=2` + `QA_BATCH=import150` cohort support)
- Created: `tools/domain2-import150-source.mjs`, `tools/domain2-import150-explanations-v2.mjs`, `tools/domain2-import150-explanations-v3.mjs`, `tools/domain2-import150-explanations-v4.mjs`, `tools/import-domain2-import150.mjs`, `tools/verify-domain2-import150.mjs`, `tools/verify-domain2-import150-browser.mjs`
- Created: `docs/reviews/domain2-import150-coverage.json`, `docs/reviews/domain2-import150-import.md`
- Local QA evidence: `artifacts/qa/domain2-import150/`
