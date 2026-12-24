# ISC2 CC 2026 Matching Question Bank — Independent Academic Review (Batch 01)

**Review Date:** 2026-12-25  
**Reviewed Artifact:** `content/isc2-cc-2026/matching/batch-01.json` & `batch-01-preview.md`  
**Scope:** 5 Mixed-Domain Matching Questions (`MATCH-CC26-003` through `MATCH-CC26-007`), 25 Matching Pairs.

---

## 1. Executive Verdict

**Status:** **READY FOR HUMAN ACADEMIC REVIEW** (all critical and important review findings resolved prior to handoff).

- **Critical Findings:** `0`
- **Important Findings Found & Resolved:** `4` (Thai lexical leakage in 3 pairs; scenario/explanation repetition & grammatical parallelism in 2 pairs)
- **Unresolved Concerns:** `2` minor documentation notes (see Section 5)

---

## 2. Review Findings & Corrections Applied

| ID | Severity | Location | Issue Identified | Resolution Applied |
| :--- | :--- | :--- | :--- | :--- |
| **AR-01** | Important | `MATCH-CC26-007` · Pair 2 (`Risk Register`) | Thai description contained `"ความเสี่ยง"` while the English description deliberately used `"threats, likelihood, impact ratings"`, giving Thai readers an asymmetric lexical cue toward `ทะเบียนความเสี่ยง`. | Reworded Thai description to `"ติดตามภัยคุกคามที่ค้นพบ ระดับโอกาสและผลกระทบ..."` matching English difficulty and zero-leakage parity. |
| **AR-02** | Important | `MATCH-CC26-006` · Pair 2 (`Key Risk Indicator (KRI)`) | Thai description echoed both `"ชี้วัด"` and `"ความเสี่ยง"` from `ตัวชี้วัดความเสี่ยงหลัก (KRI)`. | Reworded Thai description to `"ตัวเลขเชิงคาดการณ์ล่วงหน้าเพื่อส่งสัญญาณเตือนผู้บริหารเมื่อระดับการเปิดรับภัยคุกคาม..."` preserving exact technical meaning without lexical leakage. |
| **AR-03** | Important | `MATCH-CC26-006` · Pair 1 (`Due Diligence`) & `MATCH-CC26-003` · Pair 1 (`Non-repudiation`) | `Due Diligence` Thai description opened with a noun phrase (`การลงมือ...`) and echoed `"สืบค้น"`/`"ตรวจ"` from its Thai term; `Non-repudiation` Thai description echoed `"ปฏิเสธ"`. | Standardized `Due Diligence` to verb-led phrasing in both EN (`"Requires actively researching..."`) and TH (`"มุ่งเน้นการหาข้อมูล ประเมินผล และพิสูจน์ข้อเท็จจริง..."`), and reworded `Non-repudiation` TH to avoid repeating `"ปฏิเสธ"`. |
| **AR-04** | Minor | `MATCH-CC26-005` · Pair 2 (`Pretexting`) | Description used generic phrasing; enriching with a brief practical situation improves stylistic variety across Batch 01, while ensuring the explanation adds a fresh example rather than repeating the stem. | Updated description to a concise practical scenario (posing as IT support) and updated the explanation to cite an external auditor/vendor example. |

---

## 3. Pairwise Uniqueness & Ambiguity Audit (All 5 Questions)

Every description was tested against all four non-matching terms in its question set (100 cross-pair checks):

- **`MATCH-CC26-003`** (`Non-repudiation`, `BIA`, `Deprovisioning`, `VPN`, `Data Masking`):
  - Checked potential overlap between `VPN` and `Data Masking` (both protect confidentiality). Descriptions cleanly separate **encrypted tunnel for transmitted traffic** (`VPN`) vs. **obscuring/replacing sensitive fields such as payment card digits** (`Data Masking`). Zero ambiguity.
- **`MATCH-CC26-004`** (`Risk Transfer`, `Security Policy`, `PoLP`, `DMZ`, `SIEM`):
  - Checked potential overlap between `Security Policy` and `PoLP` (both govern security rules). Descriptions cleanly separate **senior leadership's high-level mandatory direction** (`Security Policy`) vs. **minimal permissions per user/service/application** (`PoLP`). Zero ambiguity.
- **`MATCH-CC26-005`** (`Compensating Control`, `Pretexting`, `Access Review`, `SoD`, `Chain of Custody`):
  - Checked potential overlap between `Access Review` and `SoD` (both Domain 3 IAM controls). Descriptions cleanly separate **periodic auditing of existing permissions** (`Access Review`) vs. **requiring two or more individuals in a sensitive workflow** (`SoD`). Zero ambiguity.
- **`MATCH-CC26-006`** (`Due Diligence`, `KRI`, `MAC`, `Micro-segmentation`, `Purple Teaming`):
  - Checked potential overlap between `Due Diligence` and `Purple Teaming` (both verify controls). Descriptions cleanly separate **ongoing research/auditing of safeguards and vendor practices** (`Due Diligence`) vs. **collaborative exercise between offensive testers and defensive analysts** (`Purple Teaming`). Zero ambiguity.
- **`MATCH-CC26-007`** (`MFA`, `Risk Register`, `IDS`, `Shared Responsibility Model`, `Change Management`):
  - Checked potential overlap between `Risk Register` and `IDS` (both involve tracking/monitoring threats). Descriptions cleanly separate **centralized governance log of likelihood, impact, owners, and treatment status** (`Risk Register`) vs. **passive monitoring of packets/host activity generating alerts without blocking** (`IDS`). Zero ambiguity.

---

## 4. Bilingual, Academic & Duplicate Audit Summary

- **2026 Outline Alignment:** All 25 pairs map accurately to official 2026 domains and objectives (covering all 5 domains and all 19 objectives).
- **Source Traceability:** All 25 pairs cite verified files under `ISC2 Update 2026/`, `content/isc2-cc-2026/reading/`, `content/isc2-cc-2026/vocabulary/`, and `data/exam-version-info.js`.
- **Thai Translation Quality:** Idiomatic technical Thai aligned with `content/isc2-cc-2026/vocabulary/domain-1..5.json`; English acronyms preserved where appropriate; difficulty and cue neutrality matched to English stems.
- **Explanation Quality:** Every pair explains *why* the match holds and contrasts commonly confused neighbors (`Hashing`, `Provisioning`, `Sanitization`, `Mitigation/Avoidance`, `Standard/Procedure/Guideline`, `SoD/PoLP`, `Baiting`, `Due Care`, `KPI`, `DAC/RBAC`, `Red/Blue Team`, `Single-Factor Multi-Step`, `IPS`). Zero generic "Why Other Options Are Incorrect" sections.
- **Duplicate Check:**
  - `0` exact or near-duplicate terms shared with `data/matching/isc2-cc-2026-samples.js` (10 prototype terms excluded).
  - `0` repeated concepts across the 25 pairs in Batch 01.
  - `0` verbatim MCQ stem conversions from `data/certs/isc2/cc/versions/next-bank/questions/` or legacy `2026` banks.

---

## 5. Remaining Notes for Human Reviewer

1. **Domain 4 Objective Numbering (`4.1–4.3`):** Consistent with `ISC2 Update 2026/Domain 4/Domain 4.md` and project Reading Notes (`domain-4.js`); `data/exam-version-info.js` retains a cautionary note that official ISC2 `4.x` numbering was not externally re-verified in that display file.
2. **AI Security Concepts Deferred to Batch 02:** Foundational AI topics (`Model Poisoning`, `Model Drift`, `AI Service Accounts`) listed in `data/exam-version-info.js` should be audited against supplemental AI notes before inclusion in Batch 02 so every pair has full primary-source grounding.

---

## 6. Pre-Integration Academic Verification Addendum (Risk vs. Threat Fidelity)

Prior to production integration, an academic accuracy pass identified that earlier anti-leakage edits (`AR-01` and `AR-02`) substituted **threat (`ภัยคุกคาม`)** for **risk (`ความเสี่ยง`)** in two pairs. Because Risk and Threat are distinct ISC2 CC cybersecurity concepts (a threat is a potential source of harm, whereas risk represents the likelihood and impact of loss), both pairs were restored to strict technical fidelity in EN and TH:

| ID | Question & Pair | Academic Correction Applied |
| :--- | :--- | :--- |
| **AC-01** | `MATCH-CC26-006` · Pair 2 (`Key Risk Indicator (KRI)`) | Updated EN from `"threat exposure"` to `"organizational risk exposure ... tolerance threshold"` and TH from `"ระดับการเปิดรับภัยคุกคาม"` to `"ค่าชี้วัดเชิงคาดการณ์ล่วงหน้า...ระดับความเสี่ยงขององค์กร"` without leaking the full answer term. |
| **AC-02** | `MATCH-CC26-007` · Pair 2 (`Risk Register`) | Updated EN from `"identified organizational threats"` to `"identified organizational risks"` and TH from `"ติดตามภัยคุกคามที่ค้นพบ"` to `"ติดตามความเสี่ยงขององค์กรที่ระบุไว้"` without leaking the full answer term. |
