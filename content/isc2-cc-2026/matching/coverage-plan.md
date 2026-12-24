# ISC2 CC 2026 Matching Question Bank — Coverage Plan

**Workspace:** `content/isc2-cc-2026/matching/`  
**Target Blueprint:** Mixed-domain standalone assessment aligned to the ISC2 CC 2026 Exam Outline (effective September 1, 2026).

---

## 1. Domain Weight Alignment Strategy

| Domain | Official 2026 Weight | Target Share (per 25 pairs) | Batch 01 Planned Pairs | Batch 01 Share |
| :--- | :---: | :---: | :---: | :---: |
| **Domain 1:** Security Principles | 24.0% | 6 | **6** | 24.0% |
| **Domain 2:** Security Governance | 17.3% | 4–5 | **4** | 16.0% |
| **Domain 3:** Identity and Access Management (IAM) Concepts | 20.0% | 5 | **5** | 20.0% |
| **Domain 4:** Networking and Cloud Security Concepts | 21.3% | 5 | **5** | 20.0% |
| **Domain 5:** Security Operations and Incident Response | 17.3% | 4–5 | **5** | 20.0% |
| **Total** | **100%** *(99.9% rounded)* | **25** | **25** | **100%** |

---

## 2. Mixed-Domain Composition Rules

- **No single-domain matching sets:** Every question blends concepts across 3 to 5 domains naturally.
- **No forced rigid 1-1-1-1-1 formula:** Batch 01 includes both 4-domain and 5-domain mixes (`5, 4, 4, 5, 4` domains across Sets 1–5).
- **Zero intra-question ambiguity:** When two concepts in a question come from the same domain (e.g., `1.2 Risk Transference` and `1.3 Security Policy` in Set 2; `3.1 Access Review` and `3.2 Separation of Duties` in Set 3; `4.1 IDS` and `4.3 Shared Responsibility Model` in Set 5), they belong to distinct objectives and distinct conceptual categories so no description could plausibly match more than one answer term.
- **Zero prototype overlap:** None of the 10 terms from `data/matching/isc2-cc-2026-samples.js` (`ACL`, `Stateful Firewall`, `Spear Phishing`, `Data Owner`, `RPO`, `RBAC`, `IPS`, `Whaling`, `Hashing`, `RTO`) are repeated in Batch 01.

---

## 3. Batch 01 Concept Allocation (5 Questions / 25 Pairs — 19/19 Objectives Covered)

| Question ID | Difficulty | Domains Mixed | Pair 1 | Pair 2 | Pair 3 | Pair 4 | Pair 5 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **MATCH-CC26-003** | Easy | D1, D2, D3, D4, D5 (5) | Non-repudiation (`1.1`) | Business Impact Analysis (BIA) (`2.2`) | Deprovisioning (`3.1`) | Virtual Private Network (VPN) (`4.1`) | Data Masking (`5.1`) |
| **MATCH-CC26-004** | Easy | D1×2, D3, D4, D5 (4) | Risk Transference (`1.2`) | Security Policy (`1.3`) | Principle of Least Privilege (PoLP) (`3.2`) | Demilitarized Zone (DMZ) (`4.2`) | Security Information and Event Management (SIEM) (`5.2`) |
| **MATCH-CC26-005** | Moderate | D1, D2, D3×2, D5 (4) | Compensating Control (`1.4`) | Pretexting (`2.3`) | Access Review (`3.1`) | Separation of Duties (SoD) (`3.2`) | Chain of Custody (`5.3`) |
| **MATCH-CC26-006** | Moderate | D1, D2, D3, D4, D5 (5) | Due Diligence (`1.5`) | Key Risk Indicator (KRI) (`2.4`) | Mandatory Access Control (MAC) (`3.2`) | Micro-segmentation (`4.2`) | Purple Teaming (`5.5`) |
| **MATCH-CC26-007** | Moderate | D1, D2, D4×2, D5 (4) | Multi-Factor Authentication (MFA) (`1.1`) | Risk Register (`2.1`) | Intrusion Detection System (IDS) (`4.1`) | Shared Responsibility Model (`4.3`) | Change Management (`5.4`) |

---

## 4. Pedagogical Variety Plan Across Batch 01

- **Core definitions & properties:** Non-repudiation, Business Impact Analysis (BIA), Security Policy, Mandatory Access Control (MAC), Multi-Factor Authentication (MFA).
- **Technical functions & architecture:** Virtual Private Network (VPN), Data Masking, Demilitarized Zone (DMZ), SIEM, Micro-segmentation, Intrusion Detection System (IDS).
- **Governance, processes & operational workflows:** Deprovisioning, Risk Transference, Access Review, Chain of Custody, Risk Register, Change Management.
- **Principles, controls & accountability boundaries:** Principle of Least Privilege (PoLP), Compensating Control, Separation of Duties (SoD), Due Diligence, Shared Responsibility Model.
- **Threats, metrics & collaborative testing:** Pretexting, Key Risk Indicator (KRI), Purple Teaming.
- **High-confusion boundary pairs explicitly distinguished in explanations:**
  - `Risk Transference` vs. Avoidance / Mitigation & legal accountability
  - `Security Policy` vs. Standard / Procedure / Guideline
  - `PoLP` vs. `SoD`
  - `Compensating Control` vs. Preventive / Detective / Corrective controls
  - `Due Diligence` vs. `Due Care`
  - `KRI` vs. `KPI`
  - `MAC` vs. `DAC` / `RBAC`
  - `Micro-segmentation` vs. Perimeter Firewalls / VLANs
  - `Purple Teaming` vs. Red / Blue Teaming
  - `IDS` vs. `IPS`
  - `MFA` vs. Multi-step / Single-factor authentication
  - `Data Masking` vs. Encryption / Sanitization

---

## 5. Planned Future Batches (Pending Batch 01 Human Approval)

Do not author until Batch 01 is approved. Recommended Batch 02 candidates (15 questions / 75 pairs to reach a 20-question initial bank):
- **Domain 1:** Confidentiality, Integrity, Availability, Authentication vs. Authorization vs. Accounting, Defense in Depth, Zero Trust, Risk Avoidance / Mitigation / Acceptance, Residual Risk, Administrative / Physical Controls, Due Care, ISC2 Code of Ethics Canons.
- **Domain 2:** Business Continuity Plan (BCP), Disaster Recovery Plan (DRP), Hot/Warm/Cold Sites, Tabletop Exercise, Vishing, Smishing, Baiting, Security Scorecard, MTTD / MTTR.
- **Domain 3:** Identity Provisioning, Identity Provider (IdP), Single Sign-On (SSO), Privileged Access Management (PAM), Discretionary Access Control (DAC), Attribute-Based Access Control (ABAC), Physical Access Controls.
- **Domain 4:** OSI / TCP-IP Layers, NAT, VLAN, TCP vs. UDP, Stateless Packet Filter, Public / Private / Hybrid / Multi-Cloud, IaaS / PaaS / SaaS, IoT / ICS Security.
- **Domain 5:** Data Classification, Data Sanitization (Clear / Purge / Destroy), Symmetric vs. Asymmetric Encryption, Digital Signature, Hardware Security Module (HSM), Data Loss Prevention (DLP), EDR, MITRE ATT&CK, End of Life (EOL), Configuration Baseline, SAST vs. DAST, Vulnerability Scanning vs. Penetration Testing, Tailgating, plus verified 2026 AI Security concepts (`AI-assisted SIEM`, `Model Drift`, `AI Service Accounts`).
