# ISC2 CC 2026 Matching Question Bank — Source Inventory

**Workspace:** `content/isc2-cc-2026/matching/`  
**Audit Date:** 2026-12-25  
**Scope:** Read-only preliminary source audit across all five ISC2 CC 2026 domains and existing SEC-CERT-TEST assets prior to authoring Batch 01.

---

## 1. Authoritative Source Hierarchy (Verified)

1. **Official ISC2 CC 2026 Exam Outline Reference**
   - `data/exam-version-info.js` (effective September 1, 2026; 5 domains, rounded weights `24% / 17.3% / 20% / 21.3% / 17.3%`, officially stated total `100%`; cross-domain AI security integration).
   - `data/certs/isc2/cc/versions/next-bank/exam.config.js` (domain metadata and active 2026 practice bank configuration).
2. **Primary Domain Course Materials & Study Summaries (`ISC2 Update 2026/`)**
   - **Domain 1 (`ISC2 Update 2026/Domain 1/`)**: `Domain 1.md`, `D1 sum.md`, `D1 Surm.md`, `D1 Example.md`, `Script - DOMAIN 1.txt`, `ISC2_CC_2026_Domain1_100_Vocabulary_TH.md`, `ISC2_CC_2026_Domain1_50_Practice_Questions.md`, `ISC2_CC_Domain1_Easy_30_Bilingual.md`, `ISC2_CC_Domain1_Mixed_50_Bilingual_Set2.md`, `ISC2_CC_Domain1_New_Update_22_Bilingual.md`, plus slide screenshots.
   - **Domain 2 (`ISC2 Update 2026/Domain 2/`)**: `Domain 2.md`, `D2 sum.md`, `D2 surm.md`, `D2 Example.md`, `DOMAIN 2.txt`, `ISC2_CC_Domain2_Practice_V2_50.md`, `ISC2_CC_Domain2_Scenario_V3_50.md`, `ISC2_CC_Domain2_Keyword_Scenario_V4_50.md`, plus slide screenshots.
   - **Domain 3 (`ISC2 Update 2026/Domain 3/`)**: `Domain 3.md`, `D3 sum.md`, `D3 surm.md`, `D3 Example.md`, `DOMAIN 3.txt`, `domain-3-knowledge-map.md`, `source-review-and-coverage-analysis.md`, `question-bank-review.md`, `vocabulary-review.md`, `ISC2_CC_Domain3_2026_Vocabulary_200.md`, and 4 bilingual question source sets (`29 Easy`, `30 Keyword`, `50 Mixed V2`, `60 Questions`).
   - **Domain 4 (`ISC2 Update 2026/Domain 4/`)**: `Domain 4.md`, `D4 sum.md`, `D4 surm.md`, `D4 Example.md`, `DOMAIN 4.txt`, `ISC2_CC_Domain4_Vocabulary_300.md`, `ISC2_CC_Domain4_Easy_29.md`, `ISC2_CC_Domain4_V2_100.md`, `ISC2_CC_Domain4_V2_Supplement_30.md`.
   - **Domain 5 (`ISC2 Update 2026/Domain 5/`)**: `Domain 5.md`, `D5 sum.md`, `D5 surm.md`, `D5 Example.md`, `DOMAIN 5.txt`, `ISC2_CC_Domain5_Vocabulary_300.md`, `ISC2_CC_Domain5_Easy_60.md`, `ISC2_CC_Domain5_Practice_50.md`, `ISC2_CC_Domain5_Practice_V3_50.md`.
3. **Existing ISC2 CC 2026 Reading Notes (`content/isc2-cc-2026/reading/` & `reading-edit/`)**
   - Metadata and consolidated notes for all five domains (`domain-1.js`/`.md` through `domain-5.js`/`.md`), mapping all 19 objectives (`1.1–1.5`, `2.1–2.4`, `3.1–3.2`, `4.1–4.3`, `5.1–5.5`).
   - Learning Slides catalog (`content/isc2-cc-2026/learning/published/catalog.json`): currently `0` published lessons in catalog (prototype/V3 work in progress).
4. **Existing ISC2 CC 2026 Practice Question Bank (`data/certs/isc2/cc/versions/next-bank/questions/`)**
   - **1,000** bilingual practice questions across 5 domains (`D1: 200`, `D2: 200`, `D3: 200`, `D4: 200`, `D5: 200`).
5. **Existing Vocabulary Datasets (`content/isc2-cc-2026/vocabulary/`)**
   - **972** curated bilingual terms (`D1: 150`, `D2: 101`, `D3: 205`, `D4: 266`, `D5: 250`), plus `confusing-terms.md`, `exam-language.md`, and `schema.md`.
6. **Legacy Reference Only (`data/certs/isc2/cc/versions/2026/`)**
   - **620** legacy questions (`D1: 142`, `D2: 85`, `D3: 110`, `D4: 156`, `D5: 127`) following the pre-September 2026 structure; consulted as supplementary reference only.

---

## 2. Existing Matching Prototype Inspection (Read-Only)

- **File:** `data/matching/isc2-cc-2026-samples.js` (with engine in `js/core/matching.js` and UI in `js/ui/screen-matching.js`).
- **Status:** Two prototype questions (`MATCH-CC26-001` and `MATCH-CC26-002`, 10 pairs total).
- **Prototype Concepts Already Used (Excluded from Batch 01 to Maximize Diversity):**
  1. `Access Control List (ACL)` (D3, 3.2)
  2. `Stateful Firewall` (D4, 4.1)
  3. `Spear Phishing` (D2, 2.3)
  4. `Data Owner` (D5, 5.1)
  5. `Recovery Point Objective (RPO)` (D2, 2.2)
  6. `Role-Based Access Control (RBAC)` (D3, 3.2)
  7. `Intrusion Prevention System (IPS)` (D4, 4.1)
  8. `Whaling` (D2, 2.3)
  9. `Hashing` (D5, 5.1)
  10. `Recovery Time Objective (RTO)` (D2, 2.2)
- **Runtime Compatibility Contract Observed in `js/core/matching.js` and `js/ui/screen-matching.js`:**
  - Top-level question fields used by runtime: `id`, `instruction: { en, th }`, `pairs: [...]`, optional `examTip: { en, th }`.
  - Per-pair fields used by runtime: `termId`, `targetId`, `term: { en, th }`, `description: { en, th }`, `explanation: { en, th }`, `domain` (1–5), `objective` (string e.g. `"3.2"`), `topic` (string), `sources` (string[]).
  - Scoring invariant (`pairScore` / `submitMatching`): each pair's `targetId` maps 1-to-1 to its own `termId`; all 5 terms must be placed uniquely with zero distractors.

---

## 3. Documented Source Conflicts & Terminology Conventions

| # | Conflict / Nuance | Details Across Project Sources | Authoring Resolution |
| :--- | :--- | :--- | :--- |
| 1 | **Domain 4 Objective Numbering (`4.1–4.3`)** | `data/exam-version-info.js` notes that exact official `4.x` numbering was not externally verified in the initial summary, whereas `ISC2 Update 2026/Domain 4/Domain 4.md` and `content/isc2-cc-2026/reading/domain-4.js` consistently structure Domain 4 into `4.1` (Computer Networking / Network Security), `4.2` (Network Security Architecture), and `4.3` (Cloud Security). | Use `4.1`, `4.2`, and `4.3` consistently with `Domain 4.md` and project Reading Notes; document the `exam-version-info.js` note transparently. |
| 2 | **Principle of Least Privilege (PoLP) Objective Placement (`3.1` vs `3.2`)** | Official 2026 outline (`data/exam-version-info.js`) lists `Principle of Least Privilege (PoLP)` under Objective `3.2` (Logical Access Controls), while `content/isc2-cc-2026/reading/domain-3.js` teaches it under `3.1.8`. | Follow Source Priority #1 (`3.2` per official 2026 outline) and cite both `Domain 3.md` and `reading/domain-3.md`. |
| 3 | **Separation vs. Segregation of Duties (`SoD`)** | Official 2026 outline and Vocabulary use `Separation of Duties (SoD)`; `Domain 3.md` and Reading Notes use `Segregation of Duties (SoD)`. | Use `Separation of Duties (SoD)` as primary ISC2-standard term and recognize `Segregation of Duties` as an equivalent synonym in explanations where helpful. |
| 4 | **Compensating Control Placement (`1.4` vs `5.4`)** | Control categories/types reside in Domain 1 (`1.4`), while compensating controls are also illustrated in Domain 5 (`5.4`) for End-of-Life (EOL) systems. | Map the foundational control definition to Domain 1 (`1.4`) and mention practical EOL usage in the explanation. |
| 5 | **AI Security Concepts Depth in Primary Markdowns** | `data/exam-version-info.js` lists cross-domain AI security topics (e.g., Model Poisoning, Model Drift, AI Service Accounts), while some specific terms have limited dedicated passages in Domain 1 base markdowns (`Domain 1.md`). | Ground every Batch 01 pair strictly in concepts with verified primary source coverage in `ISC2 Update 2026/` and `content/isc2-cc-2026/reading/`; stage AI-specific pairs in Batch 02 after full cross-domain AI note audit. |
| 6 | **Data Governance Roles Across Domains** | `Data Owner` / `Data Custodian` appear in Domain 1 summaries, Domain 3 summaries, and Domain 5 (`5.1` Data Handling). | Align with `MATCH-CC26-001` and the 2026 outline by mapping data handling/classification/masking concepts to Domain 5 (`5.1`). |
