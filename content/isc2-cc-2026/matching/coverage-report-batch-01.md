# ISC2 CC 2026 Matching Question Bank — Coverage Report (Batch 01)

**Report Date:** 2026-12-25  
**Dataset:** `content/isc2-cc-2026/matching/batch-01.json`  
**Status:** Staged — Pending Human Academic Acceptance

---

## 1. Batch Metrics Summary

| Metric | Value |
| :--- | :--- |
| Matching Question Sets | **5** (`MATCH-CC26-003` – `MATCH-CC26-007`) |
| Matching Pairs | **25** (exact 5×5 one-to-one per question, 0 distractors) |
| Unique Concepts Authored | **25** (0 repeats within Batch 01; 0 overlap with 10 prototype terms) |
| Domains Covered | **5 / 5** (100%) |
| Objectives Covered | **19 / 19** (100% of ISC2 CC 2026 objectives) |
| Difficulty Distribution | **2 Easy** (`40%`) · **3 Moderate** (`60%`) |
| Mixed-Domain Composition | 2 five-domain sets · 3 four-domain sets · 0 single-domain sets |
| Bilingual Completeness | **25 / 25** pairs (EN + TH terms, descriptions, explanations) + **5 / 5** bilingual Exam Tips |

---

## 2. Domain Distribution vs. Official 2026 Exam Weights

| Domain | Official Weight | Batch 01 Pairs | Batch 01 Share | Objectives Covered |
| :--- | :---: | :---: | :---: | :--- |
| **Domain 1:** Security Principles | 24.0% | **6** | 24.0% | `1.1` (×2), `1.2`, `1.3`, `1.4`, `1.5` |
| **Domain 2:** Security Governance | 17.3% | **4** | 16.0% | `2.1`, `2.2`, `2.3`, `2.4` |
| **Domain 3:** Identity and Access Management (IAM) | 20.0% | **5** | 20.0% | `3.1` (×2), `3.2` (×3) |
| **Domain 4:** Networking and Cloud Security | 21.3% | **5** | 20.0% | `4.1` (×2), `4.2` (×2), `4.3` |
| **Domain 5:** Security Operations & Incident Response | 17.3% | **5** | 20.0% | `5.1`, `5.2`, `5.3`, `5.4`, `5.5` |
| **Total** | **100%** *(99.9% rounded)* | **25** | **100%** | **19 / 19** |

---

## 3. Complete Concept & Objective Inventory (Batch 01)

| Question ID | Difficulty | Pair # | Term (EN) | Domain | Objective | Concept Category |
| :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| `MATCH-CC26-003` | Easy | 1 | Non-repudiation | 1 | `1.1` | Core security principle |
| `MATCH-CC26-003` | Easy | 2 | Business Impact Analysis (BIA) | 2 | `2.2` | Business continuity analysis |
| `MATCH-CC26-003` | Easy | 3 | Deprovisioning | 3 | `3.1` | Identity lifecycle stage |
| `MATCH-CC26-003` | Easy | 4 | Virtual Private Network (VPN) | 4 | `4.1` | Secure network communication |
| `MATCH-CC26-003` | Easy | 5 | Data Masking | 5 | `5.1` | Data protection control |
| `MATCH-CC26-004` | Easy | 1 | Risk Transfer | 1 | `1.2` | Risk treatment strategy |
| `MATCH-CC26-004` | Easy | 2 | Security Policy | 1 | `1.3` | Governance artifact |
| `MATCH-CC26-004` | Easy | 3 | Principle of Least Privilege (PoLP) | 3 | `3.2` | Access control principle |
| `MATCH-CC26-004` | Easy | 4 | Demilitarized Zone (DMZ) | 4 | `4.2` | Network security architecture |
| `MATCH-CC26-004` | Easy | 5 | Security Information and Event Management (SIEM) | 5 | `5.2` | Monitoring & log correlation |
| `MATCH-CC26-005` | Moderate | 1 | Compensating Control | 1 | `1.4` | Control function |
| `MATCH-CC26-005` | Moderate | 2 | Pretexting | 2 | `2.3` | Social engineering scenario |
| `MATCH-CC26-005` | Moderate | 3 | Access Review | 3 | `3.1` | Identity lifecycle audit |
| `MATCH-CC26-005` | Moderate | 4 | Separation of Duties (SoD) | 3 | `3.2` | Fraud-prevention access control |
| `MATCH-CC26-005` | Moderate | 5 | Chain of Custody | 5 | `5.3` | Incident response forensics |
| `MATCH-CC26-006` | Moderate | 1 | Due Diligence | 1 | `1.5` | Ethics & governance verification |
| `MATCH-CC26-006` | Moderate | 2 | Key Risk Indicator (KRI) | 2 | `2.4` | Cybersecurity risk metric |
| `MATCH-CC26-006` | Moderate | 3 | Mandatory Access Control (MAC) | 3 | `3.2` | Access control model |
| `MATCH-CC26-006` | Moderate | 4 | Micro-segmentation | 4 | `4.2` | Zero Trust network architecture |
| `MATCH-CC26-006` | Moderate | 5 | Purple Teaming | 5 | `5.5` | Collaborative security testing |
| `MATCH-CC26-007` | Moderate | 1 | Multi-Factor Authentication (MFA) | 1 | `1.1` | Authentication control |
| `MATCH-CC26-007` | Moderate | 2 | Risk Register | 2 | `2.1` | GRC tracking tool |
| `MATCH-CC26-007` | Moderate | 3 | Intrusion Detection System (IDS) | 4 | `4.1` | Network threat detection |
| `MATCH-CC26-007` | Moderate | 4 | Shared Responsibility Model | 4 | `4.3` | Cloud security accountability |
| `MATCH-CC26-007` | Moderate | 5 | Change Management | 5 | `5.4` | Asset & configuration protection |

---

## 4. Cumulative Matching Pool (Prototype + Batch 01)

- **Prototype (`data/matching/isc2-cc-2026-samples.js` — untouched):** 2 questions / 10 pairs (`ACL`, `Stateful Firewall`, `Spear Phishing`, `Data Owner`, `RPO`, `RBAC`, `IPS`, `Whaling`, `Hashing`, `RTO`).
- **Staged Batch 01 (`content/isc2-cc-2026/matching/batch-01.json`):** 5 questions / 25 pairs (all distinct).
- **Combined Unique Concepts:** **35 distinct concepts** with **0 overlaps**.

---

## 5. Recommended Next Authoring Batch (Post-Approval)

Upon human acceptance of Batch 01, author **Batch 02** (5–15 questions depending on desired review cadence) prioritizing remaining high-value concepts:
- **D1:** Confidentiality/Integrity/Availability distinctions, Authentication vs. Authorization vs. Accounting, Defense in Depth, Zero Trust, Risk Avoidance/Mitigation/Acceptance, Due Care, ISC2 Code of Ethics.
- **D2:** BCP, DRP, Hot/Warm/Cold Sites, Tabletop Exercise, Vishing, Smishing, Baiting, Scorecard, MTTD/MTTR.
- **D3:** Provisioning, IdP, SSO, PAM, DAC, ABAC.
- **D4:** VLAN, NAT, TCP vs. UDP, Cloud Service Models (IaaS/PaaS/SaaS), Cloud Deployment Models (Hybrid vs. Multi-Cloud), IoT/ICS security.
- **D5:** Data Classification, Data Sanitization (NIST SP 800-88), Symmetric vs. Asymmetric Encryption, Digital Signature, HSM, DLP, EDR, MITRE ATT&CK, End of Life (EOL), SAST vs. DAST, Tailgating, plus source-verified 2026 AI Security concepts.
