# Domain 5 Vocabulary 300 — Deduplication, Expansion & Bilingual Review

Date: 2026-12-21 (Asia/Bangkok)

Reviewed all **300** vocabulary items from `ISC2 Update 2026/Domain 5/ISC2_CC_Domain5_Vocabulary_300.md` against all five published vocabulary domains (`domain-1.json` through `domain-5.json`). Added **215** missing supplemental terms (`VOC-CC26-D5-036`–`VOC-CC26-D5-250`), reused **85** existing equivalent entries (enriching **4** existing Domain 5 cards with search aliases), and applied **11** targeted academic/bilingual quality refinements across reused entries in Domains 1–4.

Domain 5 now contains **250** vocabulary cards (up from 35); the combined five-domain vocabulary contains **972** cards (Domain 1: 150, Domain 2: 101, Domain 3: 205, Domain 4: 266, Domain 5: 250). Counts derive dynamically via `data/vocabulary-count.js`.

Source SHA-256: recorded in [domain5-vocabulary300-coverage.json](domain5-vocabulary300-coverage.json).

## Coverage & Deduplication Summary

| Disposition | Count | Details |
| --- | ---: | --- |
| **Added (New Domain 5 Cards)** | **215** | Published as `VOC-CC26-D5-036`–`VOC-CC26-D5-250` across Objectives `5.1` (38), `5.2` (39), `5.3` (25), `5.4` (26), `5.5` (39), and `exam_strategy` (48) in `content/isc2-cc-2026/vocabulary/domain-5.json` and documented in `content/isc2-cc-2026/vocabulary/supplemental-candidates.md`. |
| **Reused Existing Equivalents** | **85** | Reused across Domain 5 (34), Domain 1 (22), Domain 4 (12), Domain 2 (9), and Domain 3 (8). Kept distinct concepts separate (e.g., STRIDE `Elevation of privilege` vs. authorized IAM `Privilege Elevation`). |
| **Search Alias Enrichments** | **4** | Added search keywords to existing Domain 5 cards: `Insider Threat` (`VOC-CC26-D5-034`), `Legal Hold` (`VOC-CC26-D5-017`), `EOS` (`VOC-CC26-D5-022`), and `Change Management` (`VOC-CC26-D5-025`). |
| **Targeted Quality Fixes on Duplicates** | **11** | Audited all 85 reused entries and fixed inaccuracies/overclaims in 11 existing cards across Domains 1–4 (see below). |

## Summary of 11 Reviewed Fixes on Reused Duplicate Entries

1. `VOC-CC26-D1-020` (**Hashing**): Qualified that hash verification confirms integrity only when compared against a trusted reference digest.
2. `VOC-CC26-D1-022` (**Digital Signature**): Replaced the inaccurate generic "encrypting a hash digest" wording with signing-algorithm phrasing (signer's private key / public key verification) and explicitly noted that digital signatures do not inherently provide confidentiality.
3. `VOC-CC26-D1-034` (**Data Retention**): Broadened disposal beyond solely "purged" to secure disposal/sanitization unless subject to an active legal hold.
4. `VOC-CC26-D1-082` (**Compensating Control**): Fixed the contradictory `"air-gapped VLAN with strict firewalling"` example to `"dedicated isolated network segment with strict firewall rules"` and clarified compensating controls reduce exposure without removing the underlying flaw.
5. `VOC-CC26-D1-108` (**Patch Management / Patching**): Qualified automated patching example from claiming absolute prevention to reducing exposure through testing, deployment, and verification.
6. `VOC-CC26-D2-046` (**Tabletop Exercise**): Broadened scope to cover both Incident Response (IRP) and Disaster Recovery (DRP), clarifying it validates roles/decisions without proving live technical execution.
7. `VOC-CC26-D2-047` (**Simulation Exercise**): Broadened scope to cover both Incident Response and Disaster Recovery hands-on simulations.
8. `VOC-CC26-D2-056` (**Phishing**): Clarified Phishing as the umbrella electronic social engineering category (often mass/broad, with targeted variants such as spear phishing and whaling).
9. `VOC-CC26-D3-205` (**Evidence**): Generalized exam relevance beyond IAM-AI-only wording to cover reliability, integrity, context, and chain-of-custody preservation across IAM and Incident Response.
10. `VOC-CC26-D4-205` (**Denial of Service**): Broadened beyond single-source-only wording to align with STRIDE `Denial of Service` while retaining the DoS vs. DDoS contrast.
11. `VOC-CC26-D4-208` (**Spoofing**): Expanded Thai explanation to include caller ID and email sender spoofing alongside IP/MAC/DNS spoofing (matching `definition_en` and STRIDE).

## Preservation & Protected Scope

- All pre-existing vocabulary IDs, ordering, and unrelated fields remain intact.
- Question banks (`data/certs/`), `question-metadata.json`, quiz engine, and vocabulary UI code (`js/ui/screen-vocabulary.js`, `js/core/vocabulary-loader.js`) remain byte-for-byte unchanged.

## Verification

- `node --test tools/verify-domain5-vocabulary300.mjs`: **6/6 tests passed** — verified 300/300 source coverage (`215` added + `85` reused), zero duplicate terms/IDs, preservation of existing entries, complete bilingual fields, academic boundary checks on corrected duplicates, untouched question bank/UI hashes, and `250` Domain 5 / `972` combined counts.
- `node tools/verify-domain5-vocabulary300-ui.mjs`: **PASS** — verified all 300 source terms searchable, `972` / `250` live counts, all 6 Domain 5 objective filters (`5.1`–`5.5`, `exam_strategy`), category filters, all `215` new bilingual modals, and `250` flashcards with flip, shuffle, and reset.
- **Real Chrome verification (`1440×960` Dark & Light, `390×844` Light):** Verified `972 Terms` on the Certification Selection card, `972` combined / `250` Domain 5 cards, search for newly added (`Chain of custody` → `VOC-CC26-D5-128`) and aliased (`Legal hold` → `VOC-CC26-D5-017`, `EOS` → `VOC-CC26-D5-022`) terms, full bilingual modal rendering, `250`-card flashcard flip, `0` console/page errors, and `0` horizontal overflow. Screenshots inspected under `artifacts/qa/domain5-vocabulary300/`.
- `git diff --check`: passed.

*Note:* Production `dist/` has not been rebuilt and no Git commit/push was performed.
