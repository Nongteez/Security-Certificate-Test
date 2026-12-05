# Domain 5 — Objective 5.1: Understand Data Security — Educational Transformation Report

- **Date:** 2026-12-05
- **Owner:** Agent 02 (Domain 5 Reading Note (Edit))
- **Scope:** All 8 topics of **Objective 5.1 (`5.1.1`–`5.1.8`)** in [`content/isc2-cc-2026/reading-edit/domain-5.md`](../../../../content/isc2-cc-2026/reading-edit/domain-5.md)
- **Independent Review Status:** **Pass 2 — `READY FOR HUMAN ACCEPTANCE`** (`99 / 100`, `0 P0 · 0 P1 · 0 P2 · 0 P3`) — see [objective-5-1-independent-review.md](objective-5-1-independent-review.md)
- **Rollout Gate:** **Stopped pending explicit human acceptance** (Objective 5.2 not started; Domain 2 untouched; `dist/` rebuild deferred pending human acceptance and concurrent Agent 01/03 coordination).

---

## 1. Eight-Topic Completion Summary

| Topic | Anchor ID | Key Visuals, Interactives & Checks | State |
| :--- | :--- | :--- | :--- |
| **5.1.1** Data Handling, Governance & Classification | `topic-5-1-data-handling-classification` | `d5-data-lifecycle` SVG (6 stages + non-mandatory path note), 3 semantic-icon rationale blocks, `d5-classification-tiers` SVG (illustrative 4-tier scheme), PII/PHI/CHD & PCI DSS/HIPAA academic corrections, 4-tier control table | `Ready for human acceptance` |
| **5.1.2** Data Labeling & Metadata Tagging | `topic-5-1-data-labeling-tagging` | 3-concept distinction (Classification vs. Labeling vs. Enforcement), Physical stamp vs. Digital MIP/AIP metadata cards, `d5-label-dlp-flow` SVG, metadata-survival & color-coding-only-as-cue caveats | `Ready for human acceptance` |
| **5.1.3** Data Masking & Obfuscation | `topic-5-1-data-masking-obfuscation` | Before/After Customer Support & Dev/QA examples, interactive `data-masking-sim` (100% synthetic RFC 2606 data across Masked/Synthetic/Pseudonymized/Anonymized), compact 3-technique comparison table | `Ready for human acceptance` |
| **5.1.4** Data Sanitization & NIST SP 800-88 | `topic-5-1-data-sanitization-destruction` | NIST SP 800-88 Rev. 2 4-col comparison (non-sequential), `d5-crypto-erase-flow` SVG + 6 CE conditions inline, HDD/SSD/NVMe/Tape media notes, `d5-sanitization-assurance` SVG + Verification vs. Validation prose, preserved Wikimedia photo (`Raysonho / CC0 1.0`), 3-group banking case study, bilingual quiz `d5-sanitization-check` (3 q / 12 opts) | `Ready for human acceptance` |
| **5.1.5** Data States & Protection Controls | `topic-5-1-data-states-controls` | `d5-data-states-arch` SVG (Storage/Network/CPU-RAM icons + multi-state coexistence), per-state threat & control boundaries (FDE/BitLocker/FileVault/SED/TDE/ACLs; TLS 1.3/HTTPS/IPsec/SSH/SFTP/WPA3-Enterprise; Enclaves/HW Memory Encryption/Homomorphic/Privacy Filters distinguished) | `Ready for human acceptance` |
| **5.1.6** Cryptography Foundations: Symmetric vs. Asymmetric | `topic-5-1-cryptography-symmetric-asymmetric` | `d5-encryption-primitives` SVG, Cryptography vs. Encryption, Symmetric (AES/ChaCha20/legacy DES/3DES) + KaTeX $K = n(n-1)/2$ + interactive `symmetric-key-calc` (SVG mesh $\le 10$, numeric scale $> 10$), Asymmetric 5 operations + RSA/ECC-schemes/DH distinction, `d5-hybrid-encryption-flow` SVG (Alice & Bob 500 MB + Key Transport vs. TLS 1.3 ECDHE distinction) | `Ready for human acceptance` |
| **5.1.7** Hashing, Integrity & Digital Signatures | `topic-5-1-hashing-digital-signatures` | 5 hash properties (computational infeasibility vs. mathematical impossibility), offline FIPS 180-4 `sha256-avalanche-sim` (`ISC2 CC 2026` vs `ISC2 CC 2026.` = `123/256 bits = 48.05%`), Hashing vs. Encryption table, Password Hashing (`Argon2id`/`scrypt` vs `bcrypt`/`PBKDF2`) + `d5-password-salting` SVG, `d5-digital-signature-flow` SVG (separate Sign/Verify), `router_fw_v4.2.bin` (120 MB) synthetic terminal evidence, bilingual quiz `d5-signature-check` (3 q / 12 opts) | `Ready for human acceptance` |
| **5.1.8** Hardware Security: TPM vs. HSM | `topic-5-1-tpm-vs-hsm` | `d5-tpm-vs-hsm-arch` SVG (Platform Trust vs. Service Key Boundary), Discrete/Integrated/Firmware TPM, Measured Boot vs. Secure Boot, BitLocker key-release nuance, HSM form factors/Root CA/Payments/Cloud, FIPS 140 module/mode caveat, model-dependent tamper/zeroization, comparison table, bilingual quiz `d5-tpm-hsm-check` (3 q / 12 opts) | `Ready for human acceptance` |

---

## 2. Documented Substantive Academic Corrections

Every correction preserved the source's educational intent while eliminating inaccurate over-generalizations (see full source mapping in [domain-5-coverage.md](domain-5-coverage.md)):

| Topic | Original Source Issue (`reading/domain-5.md`) | Corrected Educational Treatment (`reading-edit/domain-5.md`) | Rationale |
| :---: | :--- | :--- | :--- |
| **5.1.1** | Grouped PCI DSS under "กฎหมายคุ้มครองข้อมูล" (privacy laws) and listed `CVV` inside `CHD` | Clarified **PCI DSS** is an **industry security standard** (not a general privacy law); classified **CVV/CVC as Sensitive Authentication Data (SAD)**, prohibited from post-authorization retention even if encrypted under applicable PCI DSS provisions | Aligns with PCI DSS v4.0 definitions & retention prohibition |
| **5.1.1** | Treated HIPAA as applying unconditionally to all health information and treated 4 tiers as fixed labels | Clarified HIPAA applies conditionally based on covered entity/business associate, PHI, and legal context; labeled 4-tier hierarchy as an **illustrative organizational scheme** distinct from legal obligations; noted Public data still needs Integrity, Availability, and HTTPS | Prevents false exam generalizations on regulatory scope & taxonomy |
| **5.1.2** | Implied digital metadata labels always travel permanently with files and DLP automatically blocks | Separated Classification / Labeling / Enforcement; stated metadata may be lost on conversion/export/screenshot and automatic blocking depends on configured policy, platform support, and active enforcement | Reflects real-world DLP/MIP/AIP operational limits |
| **5.1.2** | Presented color coding without accessibility/sole-indicator warning | Stated color coding is a **supporting visual signal only**, never the sole classification indicator | Accessibility & monochrome-print safety |
| **5.1.3** | Stated Anonymization is "ไม่สามารถย้อนกลับได้โดยเด็ดขาด" (unconditionally irreversible) and implied Masking removes secrets | Clarified Anonymization aims at effective prevention of identification under context (not an unconditional mathematical guarantee against every future linkage attack), Dynamic Masking does not delete underlying stored data, and support staff are not authorized to unmask raw PANs | Aligns with modern privacy engineering & NIST/GDPR re-identification realities |
| **5.1.5** | Listed Data-in-Use controls side-by-side without distinguishing scope or At-Rest post-decryption limits | Distinguished Process Isolation, Secure Enclaves/HW Memory Encryption, Homomorphic Encryption, and Privacy Filters; stated At-Rest encryption does not protect data once decrypted by an authorized OS/user | Prevents treating visual privacy screens as equivalent to hardware enclaves |
| **5.1.6** | Included unsupported "1 second" 500 MB benchmark, described TLS as RSA/ECC session-key encryption, and listed ECC as generic encryption | Removed "1 second" universal claim; separated **Public-Key Key Transport** (e.g., OpenPGP) from **TLS 1.3 Ephemeral Key Agreement (`ECDHE`)**; distinguished RSA, ECC schemes (`ECDH`/`ECDSA`), and Diffie-Hellman across 5 asymmetric operations | Aligns with RFC 8446 (TLS 1.3) and NIST SP 800-56A/56B |
| **5.1.7** | Implied all password-hashing algorithms (`Argon2id`, `bcrypt`, `PBKDF2`, `scrypt`) are high-memory | Distinguished memory-hard algorithms (`Argon2id`, `scrypt`) from CPU/work-factor algorithms (`bcrypt`, `PBKDF2`, noting `PBKDF2` is not memory-hard); verified `ISC2 CC 2026` vs `ISC2 CC 2026.` = `123 / 256 bits (48.05%)` via FIPS 180-4 SHA-256 | Prevents factual inaccuracy on `PBKDF2` memory-hardness |

---

## 3. Visual, Interactive & Bilingual Quiz Inventory

- **Custom Inline SVGs (11):** `d5-data-lifecycle`, `d5-classification-tiers`, `d5-label-dlp-flow`, `d5-crypto-erase-flow`, `d5-sanitization-assurance`, `d5-data-states-arch`, `d5-encryption-primitives`, `d5-hybrid-encryption-flow`, `d5-password-salting`, `d5-digital-signature-flow`, `d5-tpm-vs-hsm-arch` (all `15/15` SVGs in `#obj-5-1` pass `role="img" + aria-label` or `aria-hidden="true"`).
- **Preserved Existing Photograph (1):** [`assets/images/reading/physically-destroyed-hard-drive.jpg`](../../../../assets/images/reading/physically-destroyed-hard-drive.jpg) (`Raysonho / Wikimedia Commons / CC0 1.0 Universal Public Domain`, verified `naturalWidth > 0`, with explicit photo ≠ proof qualification).
- **Specialized Interactive Demonstrators (3 — in `js/ui/screen-reading-edit.js` #15–#17):**
  1. `data-masking-sim` (5.1.3): 100% synthetic RFC 2606 record viewer across Support Masked / Dev Synthetic / Pseudonymized / Anonymized + educational comparison toggle.
  2. `symmetric-key-calc` (5.1.6): $K = n(n - 1)/2$ calculator (`5→10`, `10→45`, `100→4,950`, `1,000→499,500`, custom `2..1000` clamped), SVG connection graph for $n \le 10$ and numeric scale bar for $n > 10$.
  3. `sha256-avalanche-sim` (5.1.7): Pure-JS offline FIPS 180-4 SHA-256 Avalanche demonstrator verified bit-exact against Node `crypto` (`f6b25b7a...8cab` vs `ccb550aa...bb7e`, `123 / 256 bits = 48.05%`).
- **Shared Bilingual Educational Quizzes (3 — reusing `reading-review.js`, 9 EN questions / 36 options):**
  - `d5-sanitization-check` (5.1.4): 3 scenarios / 12 options with reviewed Thai translations (`data-review-stem-th` & `data-review-option-th`).
  - `d5-signature-check` (5.1.7): 3 scenarios / 12 options with reviewed Thai translations.
  - `d5-tpm-hsm-check` (5.1.8): 3 scenarios / 12 options with reviewed Thai translations.

---

## 4. Browser Verification, CLS & Screenshot Evidence

Stored under [`artifacts/reading-edit/domain-5/obj-5-1/`](../../../../artifacts/reading-edit/domain-5/obj-5-1/):
- **Before Screenshots (`before/`):** 8 baseline screenshots (`before-5-1-1-1440-light.png` through `before-5-1-8-1440-light.png`).
- **After Screenshots (`after/`):** 22 verified screenshots covering all 8 topics at `1440px` Light, Dark interactive/architecture captures (`after-5-1-3-masking-dark-1440.png`, `after-5-1-6-keycalc-dark-1440.png`, `after-5-1-6-keycalc-1000-dark-1440.png`, `after-5-1-7-sha256-dark-1440.png`, `after-5-1-8-tpm-hsm-dark-1440.png`), dedicated SVG/photo/evidence captures (`after-5-1-1-tiers-light-1440.png`, `after-5-1-2-dlp-light-1440.png`, `after-5-1-4-ce-assurance-light-1440.png`, `after-5-1-4-photo-quiz-light-1440.png`, `after-5-1-6-hybrid-light-1440.png`, `after-5-1-7-salting-light-1440.png`, `after-5-1-7-sig-evidence-light-1440.png`), and mobile captures (`after-5-1-7-sha256-390-light.png`, `after-5-1-8-quiz-320-light.png`).
- **Telemetry ([`verification-summary.json`](../../../../artifacts/reading-edit/domain-5/obj-5-1/verification-summary.json)):**
  - Direct `#/reading-edit/domain-5#obj-5-1` cold-start CLS: **`0.076391 < 0.10`** (`0` console errors, `0` network failures, `katex.errors: 0`).
  - Responsive zero-overflow sweep: `320`, `390`, `1024`, `1280`, `1440`, `1920` in Light & Dark (`12 / 12` states `overflow: false`).
  - Navigation: Previous (`#/reading-edit/domain-4#domain-4-review`), Next (`#/reading-edit/domain-5#obj-5-2`), and Reload & Resume verified.

---

## 5. Changed-File Manifest & Concurrent-Work Preservation

| File | Scope |
| :--- | :--- |
| `content/isc2-cc-2026/reading-edit/domain-5.md` | Transformed Objective 5.1 (`5.1.1`–`5.1.8`) only; Objectives `5.2`–`5.5` and Domain 5 Review untouched |
| `js/ui/screen-reading-edit.js` | Appended interactive demonstrators #15–#17 (`data-masking-sim`, `symmetric-key-calc`, `sha256-avalanche-sim`); all 14 Domain 2 simulators, mobile sidebar fix, and 23-view navigation untouched |
| `css/reading-edit.css` | Appended strictly `#obj-5-1`-scoped helper CSS at bottom of file; shared typography and CLS fix untouched |
| `docs/plans/isc2-cc-2026/reading-edit/domain-5-coverage.md` | Created Domain 5 source coverage worksheet (Objective 5.1 mapped & verified) |
| `docs/plans/isc2-cc-2026/reading-edit/objective-5-1-transformation.md` | This transformation report |
| `docs/plans/isc2-cc-2026/reading-edit/objective-5-1-independent-review.md` | Independent Pass 1 & Pass 2 audit ledger |
| `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` | Updated Objective 5.1 (`5.1.1`–`5.1.8`) rows to `Ready for human acceptance` |
| `artifacts/reading-edit/domain-5/obj-5-1/*` | 8 before screenshots, 22 after screenshots, `verification-summary.json` |

**Preserved Untouched:** `content/isc2-cc-2026/reading/domain-5.md` (hash verified), `ISC2 Update 2026/Domain 5/`, Domain 1–4 content, standalone Quiz, Learning Slides, Vocabulary, Question Banks, shared `reading-review.js` / `reading-review.css`, and `markdown-parser.js`.

---

## 6. Explicit Remaining Limitations

- Mobile layouts and touch controls were verified via Chrome DevTools emulation (`320`–`1920px`), not physical mobile hardware.
- Live screen-reader speech synthesis (NVDA/JAWS/VoiceOver) was not executed; accessibility was verified via DOM, ARIA, `lang`, inline prose parity, contrast, and keyboard/tap-target checks.
- Production `dist/` rebuild is deferred until explicit human acceptance and concurrent Agent 01/03 coordination.
