# Domain 3 Vocabulary 200 — Deduplication, Expansion & Bilingual Review

Date: 2026-12-14 (Asia/Bangkok)

Reviewed all **200** vocabulary items from `ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_Vocabulary_200.md` against published vocabulary across all five domains (`domain-1.json` through `domain-5.json`). Added **103** missing supplemental terms (`VOC-CC26-D3-103`–`VOC-CC26-D3-205`), reused **97** existing equivalent entries (enriching **18** with search aliases), and applied **21** targeted bilingual/academic refinements across Domains 1–4.

Domain 3 now contains **205** vocabulary cards (up from 102); the combined five-domain vocabulary contains **757** cards (Domain 1: 150, Domain 2: 101, Domain 3: 205, Domain 4: 266, Domain 5: 35). Counts derive dynamically via `data/vocabulary-count.js`.

Source SHA-256: `2c7a780d8e3bbc36f482798b4efaae1f3eb626f4784de3bc059746d8b986f6db`.

## Coverage & Deduplication Summary

| Disposition | Count | Details |
| --- | ---: | --- |
| **Added (New Domain 3 Cards)** | **103** | Published as `VOC-CC26-D3-103`–`VOC-CC26-D3-205` in `content/isc2-cc-2026/vocabulary/domain-3.json` and listed in `content/isc2-cc-2026/vocabulary/supplemental-candidates.md` (`supplemental` status; not claimed as an official ISC2 glossary). |
| **Reused Existing Equivalents** | **97** | Matched across Domain 3 (75), Domain 1 (12), Domain 4 (6), and Domain 2 (4). Preserved conceptual disambiguation (e.g., `MAC` Mandatory Access Control vs. `MAC Address` kept separate). |
| **Search Alias Enrichments** | **18** | Added search keywords to existing cards (e.g., `Dormant Account`, `Unique Identifier`, `Identity Provider (IdP)`, `Least Privilege (PoLP)`, `Separation of Duties (SoD)`, `Implicit Deny`, `Behavioral Analysis`, `Non-human Identity Lifecycle`) so every source term is directly searchable. |
| **Targeted Existing Corrections** | **21** | Refined EN/TH definitions, Thai naturalness, or exam-relevance boundaries across 19 Domain 3 entries plus `VOC-CC26-D1-121` (`Token`) and `VOC-CC26-D2-101` (`LEAST / NOT / EXCEPT`). Examples: distinguished `Atypical Travel` from `Impossible Travel`, clarified NIST SP 800-63B credential vs. authenticator terminology, and clarified `Inactive Account` vs. `Orphaned Account` ownership boundaries. |

The complete 200-row machine-readable traceability mapping, alias list, before/after correction diffs, and protected-file hashes are recorded in [domain3-vocabulary200-coverage.json](domain3-vocabulary200-coverage.json).

## Preservation & Protected Scope

- All pre-existing vocabulary IDs, entry order, and unrelated content remain intact.
- Question banks (`data/certs/`), quiz engine, and vocabulary UI code (`js/ui/screen-vocabulary.js`, `css/vocabulary.css`, `js/core/vocabulary-loader.js`) were not modified by this task (verified by byte-level hash assertions in `tools/verify-domain3-vocabulary200.mjs`).

## Verification

- `node --test tools/verify-domain3-vocabulary200.mjs`: **6/6 tests passed** — verified all 200 source items resolved (`103` new + `97` reused), MAC disambiguation, preservation of existing IDs/order, complete bilingual fields on all new cards, boundary preservation on all 21 corrections, untouched question banks/UI hashes, and `205` Domain 3 / `757` combined counts.
- `node tools/verify-domain3-vocabulary200-ui.mjs`: **PASS** — verified all 200 source terms searchable in the rendered Vocabulary screen, `757` / `205` live counts, objective & category filters, `122` full bilingual detail modals (103 added + 19 Domain 3 corrected), and `205` flashcards with flip, shuffle, and reset.
- **Real Chrome verification (`1440×960` Dark & Light, `390×844` Light):** Verified `757 Terms` on the Certification Selection card, `757` combined / `205` Domain 3 cards, search for newly added (`Managed Device` → `VOC-CC26-D3-122`) and aliased (`Dormant Account` → `VOC-CC26-D3-022`) terms, full bilingual modal rendering, `205`-card flashcard flip, `0` console/page errors, and `0` horizontal overflow. Screenshots visually inspected under `artifacts/qa/domain3-vocabulary200/`.
- `git diff --check`: passed with no whitespace errors.

## Changed & Added Files (Domain 3 Vocabulary 200 Scope)

| File | Change |
| --- | --- |
| `content/isc2-cc-2026/vocabulary/domain-3.json` | Added 103 new entries (`VOC-CC26-D3-103`–`205`), search aliases, and 19 targeted corrections. |
| `content/isc2-cc-2026/vocabulary/domain-1.json`, `domain-2.json`, `domain-4.json` | Applied targeted corrections (`VOC-CC26-D1-121`, `VOC-CC26-D2-101`) and cross-domain search aliases (`domain-4.json`). |
| `content/isc2-cc-2026/vocabulary/supplemental-candidates.md` | Documented all 103 supplemental Domain 3 additions. |
| `tools/domain3-vocabulary200-plan.mjs`, `domain3-vocabulary200-definitions.mjs`, `domain3-vocabulary200-corrections.mjs`, `import-domain3-vocabulary200.mjs` | Deterministic mapping, bilingual definitions, reviewed corrections, and guarded importer. |
| `tools/verify-domain3-vocabulary200.mjs`, `tools/verify-domain3-vocabulary200-ui.mjs` | Automated content, preservation, and interactive UI verification suites. |
| `docs/reviews/domain3-vocabulary200-coverage.json`, `docs/reviews/domain3-vocabulary200-import.md` | Machine-readable 200-item coverage register and this summary report. |
| `docs/plans/task.md` | Updated task status to `Completed`. |

*Note:* Production `dist/` has not yet been rebuilt and no Git commit/push was performed.
