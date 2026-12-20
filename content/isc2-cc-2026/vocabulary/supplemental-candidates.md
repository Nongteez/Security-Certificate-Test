# ISC2 CC 2026 — Supplemental Vocabulary Candidates (Domain 1)

> **Status:** Candidate / Supplementary Inventory  
> **Segregation Rule:** These terms are essential for comprehensive ISC2 CC exam readiness, but are segregated here because they were not explicitly taught or fully detailed in the primary lecture/slides.  
> **Source Rule:** Do not mix supplemental terms into source-supported lecture glossaries without explicit verification.  

---

## 1. Overview & Provenance

During the Phase 2 source quality audit and Phase 3 curation planning, several important cybersecurity concepts were identified as **Coverage Gaps** or **Supplemental Candidates**:
- They appear in official ISC2 Certified in Cybersecurity (CC) exam outline domains.
- They are standard terminology in ISO/IEC 27000, NIST SP 800-30, and general cybersecurity curricula.
- However, they were either mentioned only in passing or not explicitly taught in the primary video lecture / slide deck (S01–S60).

To maintain absolute academic integrity, these terms are cataloged here with their formal external definitions, exam relevance, and staging status.

---

## 2. Supplemental Vocabulary Candidates

### 1. Non-Repudiation (การไม่สามารถปฏิเสธความรับผิดได้)
- **Objective:** 1.1 (Cybersecurity Concepts)
- **Category:** `core_term`
- **Definition (EN):** The assurance that the sender of data or the perpetrator of an action cannot subsequently deny having sent the message or performed the action, substantiated by proof such as digital signatures or cryptographic audit trails.
- **Thai Explanation:** การรับประกันว่าบุคคลผู้ส่งข้อมูลหรือผู้กระทำการใดๆ ในระบบ ไม่สามารถปฏิเสธในภายหลังได้ว่าตนเองไม่ได้เป็นผู้ส่งหรือกระทำการนั้น เนื่องจากมีหลักฐานผูกมัดทางดิจิทัลที่ไม่สามารถหักล้างได้ เช่น ลายมือชื่อดิจิทัล
- **Why It Is Supplemental:** The lecture curriculum plan targeted Non-repudiation, but the instructor transcript only covered Confidentiality, Integrity, and Availability, leaving Non-repudiation as an unaddressed topic in primary slides.
- **Exam Relevance:** High. Often presented as the 4th major security concept alongside CIA. Digital signatures provide both Integrity and Non-repudiation.
- **External Reference:** NIST SP 800-53 Rev. 5 / ISO/IEC 27000.

---

### 2. Risk Appetite (ระดับความเสี่ยงที่องค์กรเปิดรับได้)
- **Objective:** 1.2 (Risk Management Concepts)
- **Category:** `core_term`
- **Definition (EN):** The broad, high-level amount and type of risk that an enterprise is willing to accept in pursuit of its strategic business objectives and investment returns.
- **Thai Explanation:** ปริมาณและระดับความเสี่ยงในภาพรวมระดับสูงที่คณะกรรมการและผู้บริหารระดับสูงขององค์กรยินยอมที่จะเปิดรับ เพื่อให้บรรลุเป้าหมายทางยุทธศาสตร์และการเติบโตทางธุรกิจ
- **Why It Is Supplemental:** The lecture covered *Risk Tolerance* (S26), but did not formally define the broader strategic concept of *Risk Appetite* or compare appetite vs tolerance.
- **Exam Relevance:** Moderate-High. Risk Appetite is set at the Board level; Risk Tolerance is the specific variance permitted at the operational project level.
- **External Reference:** NIST SP 800-39 / ISO 31000.

---

### 3. Inherent Risk (ความเสี่ยงที่มีอยู่แต่เดิม)
- **Objective:** 1.2 (Risk Management Concepts)
- **Category:** `core_term`
- **Definition (EN):** The baseline raw level of risk that exists in an organization, system, or process before any security controls or countermeasures have been implemented.
- **Thai Explanation:** ระดับความเสี่ยงตามธรรมชาติที่มีอยู่แต่เดิมในระบบหรือกระบวนการ โดยที่ยังไม่ได้ติดตั้งมาตรการควบคุมความปลอดภัยหรือการป้องกันใดๆ
- **Why It Is Supplemental:** Primary lectures focused directly on risk assessment calculations (SLE/ALE) and treatments without explicitly contrasting inherent risk against residual risk.
- **Exam Relevance:** High. Tested in scenarios evaluating the effectiveness of controls: $\text{Residual Risk} = \text{Inherent Risk} - \text{Impact of Controls}$.
- **External Reference:** NIST SP 800-30 Rev. 1.

---

### 4. Residual Risk (ความเสี่ยงที่ยังคงเหลืออยู่)
- **Objective:** 1.2 (Risk Management Concepts)
- **Category:** `core_term`
- **Definition (EN):** The remaining level of risk that persists after all appropriate security controls, safeguards, and countermeasures have been implemented.
- **Thai Explanation:** ระดับความเสี่ยงที่ยังคงหลงเหลืออยู่หลังจากที่องค์กรได้ติดตั้งมาตรการควบคุมความปลอดภัยและการบรรเทาความเสี่ยงไปแล้ว
- **Why It Is Supplemental:** Mentioned in general curriculum requirements but not formally defined with standalone slide coverage in the raw lecture materials.
- **Exam Relevance:** Critical. Management must decide whether to *Accept* residual risk or apply further compensating controls. No system has zero residual risk.
- **External Reference:** NIST SP 800-30 Rev. 1.

---

### 5. Least Privilege (หลักการกำหนดสิทธิ์เท่าที่จำเป็น)
- **Objective:** 1.1 / 1.4 (Cybersecurity Controls)
- **Category:** `core_term`
- **Definition (EN):** The security principle that users, programs, and processes should be granted only the minimum necessary permissions, rights, and access required to perform their authorized job functions, and nothing more.
- **Thai Explanation:** หลักการความปลอดภัยพื้นฐานที่กำหนดให้ผู้ใช้และโปรแกรมได้รับสิทธิ์ในการเข้าถึงทรัพยากรเท่าที่จำเป็นอย่างยิ่งยวดต่อการปฏิบัติหน้าที่ให้สำเร็จเท่านั้น เพื่อจำกัดความเสียหายหากบัญชีถูกเจาะ
- **Why It Is Supplemental:** Taught extensively in Domain 4 (Network Security) and Domain 5 (Security Operations), but conceptually anchored in Domain 1 (Security Principles / Authorization).
- **Exam Relevance:** Extremely High. One of the most frequently tested concepts across all ISC2 examinations.
- **External Reference:** ISC2 CC Exam Outline / NIST SP 800-53.

---

### 6. Separation of Duties (SoD) (การแบ่งแยกหน้าที่ความรับผิดชอบ)
- **Objective:** 1.4 / 1.5 (Professional Conduct & Controls)
- **Category:** `core_term`
- **Definition (EN):** An administrative control that divides critical, high-risk operational tasks among multiple individuals so that no single person possesses end-to-end authority to execute and conceal fraud or unauthorized actions.
- **Thai Explanation:** มาตรการควบคุมทางการบริหารที่แบ่งขั้นตอนการปฏิบัติงานที่มีความสำคัญหรือเสี่ยงสูงออกเป็นส่วนๆ และมอบหมายให้บุคคลตั้งแต่สองคนขึ้นไปทำร่วมกัน เพื่อป้องกันการทุจริตหรือความผิดพลาด
- **Why It Is Supplemental:** Listed in slide S54 as an example of a control, but was not given a formal conceptual definition in the primary lecture.
- **Exam Relevance:** High. Essential administrative control preventing insider fraud, collusion, and unauthorized system modifications.
- **External Reference:** ISO/IEC 27002 / NIST SP 800-53.

---

### 7. Data Owner vs. Data Custodian (ผู้เป็นเจ้าของข้อมูล เทียบกับ ผู้ดูแลรักษาข้อมูล)
- **Objective:** 1.1 (Security Concepts & Governance)
- **Category:** `confusing_term`
- **Definition (EN):** The *Data Owner* is the executive/manager accountable for determining data classification and access rights; the *Data Custodian* is the technical specialist (e.g. database administrator) responsible for safe storage, daily backups, and technical maintenance.
- **Thai Explanation:** ผู้เป็นเจ้าของข้อมูล (Data Owner) คือผู้บริหารที่มีอำนาจตัดสินใจว่าข้อมูลนั้นสำคัญระดับใดและใครเข้าถึงได้ ส่วนผู้ดูแลรักษาข้อมูล (Data Custodian) คือผู้เชี่ยวชาญทางเทคนิคที่ทำหน้าที่จัดเก็บ สำรองข้อมูล และดูแลระบบให้เป็นไปตามคำสั่งของเจ้าของข้อมูล
- **Why It Is Supplemental:** The lecture defined Data Controller and Processor (privacy roles), but internal corporate data ownership roles (Owner vs Custodian) were not distinguished on slides.
- **Exam Relevance:** High. Candidates frequently confuse who is accountable for data classification (Owner) versus who actually performs nightly backups (Custodian).
- **External Reference:** ISC2 Official CC Study Guide.

---

### 8. Business Continuity Plan (BCP) vs. Disaster Recovery Plan (DRP)
- **Objective:** 1.1 / 1.2 (Availability & Risk Response)
- **Category:** `core_term`
- **Definition (EN):** A *Business Continuity Plan (BCP)* focuses on sustaining and continuing essential business operations during and immediately after a disruption; a *Disaster Recovery Plan (DRP)* focuses on restoring the technical IT infrastructure and data after a catastrophe.
- **Thai Explanation:** BCP มุ่งเน้นการดำเนินธุรกิจอย่างต่อเนื่องขององค์กรในภาพรวมระหว่างเกิดวิกฤต ส่วน DRP มุ่งเน้นการกู้คืนระบบคอมพิวเตอร์ เซิร์ฟเวอร์ และข้อมูลทางไอทีให้กลับมาใช้งานได้
- **Why It Is Supplemental:** Mentioned in slide S11 (Availability disaster recovery sites) but full lifecycle planning is formally situated across Domain 1 and Domain 5.
- **Exam Relevance:** High. BCP is business-focused; DRP is technical IT/data-focused.
- **External Reference:** NIST SP 800-34 Rev. 1.

---

### 9. Artificial Intelligence Security Risks (ความมั่นคงปลอดภัยของระบบปัญญาประดิษฐ์)
- **Objective:** Domain 1 (2026 Outline Revision Integration)
- **Category:** `core_term`
- **Definition (EN):** The discipline and practices addressing cybersecurity vulnerabilities and threats specific to artificial intelligence and machine learning models, including prompt injection, model poisoning, training data theft, and unauthorized autonomous actions.
- **Thai Explanation:** ศาสตร์และแนวปฏิบัติด้านความปลอดภัยที่มุ่งเน้นการจัดการภัยคุกคามและช่องโหว่เฉพาะตัวของระบบ AI/ML เช่น การโจมตีด้วยคำสั่งลวง (Prompt Injection) หรือการวางยาข้อมูลฝึกสอน (Data Poisoning)
- **Why It Is Supplemental:** The 2026 ISC2 CC Outline officially introduces foundational AI security concepts across all five domains; however, the historical primary lecture recording pre-dated dedicated AI security modules.
- **Exam Relevance:** Crucial for 2026 version candidates.
- **External Reference:** 2026 ISC2 CC Exam Outline Revision / NIST AI Risk Management Framework (AI RMF).

---

## 3. Recommended Action for Future Phases

1. Keep these supplemental candidates clearly labeled in this standalone document.
2. When expanding the vocabulary JSON database for full curriculum coverage in Phase 2/3, integrate these items under the `"source_status": "supplemental"` flag.
3. Include these terms in flashcards and quizzes, explicitly noting their source provenance.


## Task 58 — Integrated Domain 4 supplemental provenance (2026-10-28)

These 16 entries are integrated in [domain-4.json](domain-4.json), not unverified technical proposals. The label supplemental distinguishes teaching supplied by Task 56 from the original lecture. Definitions, bilingual examples and guidance are stored once in the JSON; [domain-4-review.md](domain-4-review.md) records assistant review and integration results. Formal/native-Thai human sign-off is not claimed. Rxx identifiers resolve in the [primary evidence catalog](../../../docs/plans/isc2-cc-2026/domain-4-findings-resolution-register.md#primary-evidence-catalog). No disputed or excluded claim supports an entry.

| Entry | Concept | Official objective | Canonical knowledge | Primary references |
| --- | --- | --- | --- | --- |
| VOC-CC26-D4-028 | Stateful Inspection | 4.1 | KNOW-D4-006,KNOW-D4-007 | R14,R08 |
| VOC-CC26-D4-029 | Application-Aware Filtering | 4.1 | KNOW-D4-006 | R14,R33 |
| VOC-CC26-D4-030 | Web Application Firewall | 4.1 | KNOW-D4-006 | R14 |
| VOC-CC26-D4-031 | Intrusion Detection System | 4.1 | KNOW-D4-006 | R32 |
| VOC-CC26-D4-032 | Intrusion Prevention System | 4.1 | KNOW-D4-006 | R32 |
| VOC-CC26-D4-033 | Signature-Based Detection | 4.1 | KNOW-D4-006,KNOW-D4-022 | R32 |
| VOC-CC26-D4-034 | Anomaly-Based Detection | 4.1 | KNOW-D4-022 | R32,R02 |
| VOC-CC26-D4-035 | False Positive | 4.1 | KNOW-D4-006 | R32 |
| VOC-CC26-D4-036 | False Negative | 4.1 | KNOW-D4-006 | R32 |
| VOC-CC26-D4-043 | Bluetooth | 4.1 | KNOW-D4-009 | R29,R30 |
| VOC-CC26-D4-044 | Bluetooth Pairing | 4.1 | KNOW-D4-009 | R29,R30 |
| VOC-CC26-D4-045 | Authenticated Pairing | 4.1 | KNOW-D4-009 | R29,R30 |
| VOC-CC26-D4-046 | Just Works Pairing | 4.1 | KNOW-D4-009 | R29 |
| VOC-CC26-D4-055 | AI-Assisted Network Monitoring | 4.1 | KNOW-D4-022 | R02,R32 |
| VOC-CC26-D4-064 | Default Deny | 4.2 | KNOW-D4-006,KNOW-D4-012 | R14 |
| VOC-CC26-D4-069 | Development/Production Isolation | 4.2 | KNOW-D4-023,KNOW-D4-024 | R02,R15,R23 |


## Domain 3 user vocabulary expansion — 2026-12-14

The following 103 entries are published as supplemental, not as an official ISC2 term list or human-approved curriculum. Source: `ISC2 Update 2026/Domain 3/ISC2_CC_Domain3_2026_Vocabulary_200.md`. The full 200-row reuse/add mapping is in `docs/reviews/domain3-vocabulary200-coverage.json`.

| Entry | Term | Source item |
| --- | --- | --- |
| VOC-CC26-D3-103 | Namespace | V006 |
| VOC-CC26-D3-104 | Account Linking | V007 |
| VOC-CC26-D3-105 | SFA | V019 |
| VOC-CC26-D3-106 | Passwordless Authentication | V021 |
| VOC-CC26-D3-107 | OTP | V022 |
| VOC-CC26-D3-108 | Security Key | V023 |
| VOC-CC26-D3-109 | Role | V025 |
| VOC-CC26-D3-110 | Role Definition | V026 |
| VOC-CC26-D3-111 | Role Assignment | V027 |
| VOC-CC26-D3-112 | Conflicting Roles | V028 |
| VOC-CC26-D3-113 | Access Revocation | V039 |
| VOC-CC26-D3-114 | Independent Approval | V050 |
| VOC-CC26-D3-115 | Rule-Based Access Control | V058 |
| VOC-CC26-D3-116 | Classification | V060 |
| VOC-CC26-D3-117 | Group Permissions | V062 |
| VOC-CC26-D3-118 | Inherited Permissions | V064 |
| VOC-CC26-D3-119 | Nested Group | V065 |
| VOC-CC26-D3-120 | Privilege Elevation | V069 |
| VOC-CC26-D3-121 | Permission Expiry | V070 |
| VOC-CC26-D3-122 | Managed Device | V073 |
| VOC-CC26-D3-123 | Compliant Device | V074 |
| VOC-CC26-D3-124 | Policy Evaluation | V075 |
| VOC-CC26-D3-125 | Non-human Identity | V076 |
| VOC-CC26-D3-126 | Bot | V079 |
| VOC-CC26-D3-127 | Impossible Travel | V081 |
| VOC-CC26-D3-128 | Human Oversight | V083 |
| VOC-CC26-D3-129 | MOST effective | V086 |
| VOC-CC26-D3-130 | NEXT | V090 |
| VOC-CC26-D3-131 | MUST | V091 |
| VOC-CC26-D3-132 | REQUIRED | V092 |
| VOC-CC26-D3-133 | SHOULD | V093 |
| VOC-CC26-D3-134 | ONLY | V099 |
| VOC-CC26-D3-135 | MINIMUM | V100 |
| VOC-CC26-D3-136 | CORRECT | V101 |
| VOC-CC26-D3-137 | Claimed Identity | V103 |
| VOC-CC26-D3-138 | Username | V104 |
| VOC-CC26-D3-139 | Entity | V105 |
| VOC-CC26-D3-140 | Enrollment | V108 |
| VOC-CC26-D3-141 | PIN | V110 |
| VOC-CC26-D3-142 | Fingerprint | V112 |
| VOC-CC26-D3-143 | Authentication Assurance | V114 |
| VOC-CC26-D3-144 | Recovery Code | V115 |
| VOC-CC26-D3-145 | Session | V116 |
| VOC-CC26-D3-146 | Reauthentication | V118 |
| VOC-CC26-D3-147 | Job Function | V120 |
| VOC-CC26-D3-148 | Role Permissions | V121 |
| VOC-CC26-D3-149 | Multiple Roles | V122 |
| VOC-CC26-D3-150 | Role Engineering | V123 |
| VOC-CC26-D3-151 | Account Creation | V126 |
| VOC-CC26-D3-152 | Access Request | V128 |
| VOC-CC26-D3-153 | Approval | V129 |
| VOC-CC26-D3-154 | Approved Access Scope | V130 |
| VOC-CC26-D3-155 | Access Modification | V131 |
| VOC-CC26-D3-156 | Permission Exception | V132 |
| VOC-CC26-D3-157 | Risk-based Review | V134 |
| VOC-CC26-D3-158 | Event-driven Review | V135 |
| VOC-CC26-D3-159 | Excessive Permissions | V136 |
| VOC-CC26-D3-160 | Termination | V137 |
| VOC-CC26-D3-161 | Disable | V138 |
| VOC-CC26-D3-162 | Retain | V140 |
| VOC-CC26-D3-163 | Grant | V141 |
| VOC-CC26-D3-164 | Assign | V142 |
| VOC-CC26-D3-165 | Remove | V143 |
| VOC-CC26-D3-166 | Centralized Identity Management | V145 |
| VOC-CC26-D3-167 | Identity Store | V149 |
| VOC-CC26-D3-168 | Access Log | V151 |
| VOC-CC26-D3-169 | Logical Access Control | V152 |
| VOC-CC26-D3-170 | Permission | V156 |
| VOC-CC26-D3-171 | Read-only Access | V157 |
| VOC-CC26-D3-172 | Write Access | V158 |
| VOC-CC26-D3-173 | Delete Permission | V159 |
| VOC-CC26-D3-174 | Explicit Deny | V161 |
| VOC-CC26-D3-175 | Permission Scope | V162 |
| VOC-CC26-D3-176 | Duty | V163 |
| VOC-CC26-D3-177 | SoD Bypass | V164 |
| VOC-CC26-D3-178 | Fraud | V165 |
| VOC-CC26-D3-179 | Resource Owner | V166 |
| VOC-CC26-D3-180 | Central Authority | V167 |
| VOC-CC26-D3-181 | Attribute | V169 |
| VOC-CC26-D3-182 | Subject Attribute | V170 |
| VOC-CC26-D3-183 | Resource Attribute | V171 |
| VOC-CC26-D3-184 | Environmental Attribute | V172 |
| VOC-CC26-D3-185 | Action Attribute | V173 |
| VOC-CC26-D3-186 | Group Membership | V174 |
| VOC-CC26-D3-187 | Individual Permission | V175 |
| VOC-CC26-D3-188 | Additive Permissions | V176 |
| VOC-CC26-D3-189 | Access Control Entry | V177 |
| VOC-CC26-D3-190 | Privileged Account | V178 |
| VOC-CC26-D3-191 | Standard Account | V179 |
| VOC-CC26-D3-192 | Shared Account | V180 |
| VOC-CC26-D3-193 | Temporary Access | V181 |
| VOC-CC26-D3-194 | Duration | V182 |
| VOC-CC26-D3-195 | Emergency Access | V183 |
| VOC-CC26-D3-196 | Unmanaged Device | V184 |
| VOC-CC26-D3-197 | Non-compliant Device | V185 |
| VOC-CC26-D3-198 | Time-based Access | V186 |
| VOC-CC26-D3-199 | Location-based Access | V187 |
| VOC-CC26-D3-200 | AND Condition | V188 |
| VOC-CC26-D3-201 | OR Condition | V189 |
| VOC-CC26-D3-202 | API Key | V192 |
| VOC-CC26-D3-203 | Secret Rotation | V193 |
| VOC-CC26-D3-204 | Alert Validation | V196 |
| VOC-CC26-D3-205 | Evidence | V197 |


## Domain 5 user vocabulary expansion — 2026-12-21

The following 215 entries are published as supplemental, not as an official ISC2 term list or human-approved curriculum. Source: `ISC2 Update 2026/Domain 5/ISC2_CC_Domain5_Vocabulary_300.md`. The full 300-row reuse/add mapping is in `docs/reviews/domain5-vocabulary300-coverage.json`.

| Entry | Term | Source item |
| --- | --- | --- |
| VOC-CC26-D5-036 | Public | V003 |
| VOC-CC26-D5-037 | Internal | V004 |
| VOC-CC26-D5-038 | Confidential | V005 |
| VOC-CC26-D5-039 | Restricted | V006 |
| VOC-CC26-D5-040 | Data owner | V007 |
| VOC-CC26-D5-041 | Data custodian | V008 |
| VOC-CC26-D5-042 | Data handling | V009 |
| VOC-CC26-D5-043 | Data disposal | V011 |
| VOC-CC26-D5-044 | Data at rest | V012 |
| VOC-CC26-D5-045 | Data in transit | V013 |
| VOC-CC26-D5-046 | Data in use | V014 |
| VOC-CC26-D5-047 | Static masking | V016 |
| VOC-CC26-D5-048 | Dynamic masking | V017 |
| VOC-CC26-D5-049 | Redaction | V018 |
| VOC-CC26-D5-050 | Tokenization | V019 |
| VOC-CC26-D5-051 | Anonymization | V020 |
| VOC-CC26-D5-052 | Pseudonymization | V021 |
| VOC-CC26-D5-053 | Clear | V023 |
| VOC-CC26-D5-054 | Purge | V024 |
| VOC-CC26-D5-055 | Destroy | V025 |
| VOC-CC26-D5-056 | Decryption | V028 |
| VOC-CC26-D5-057 | Plaintext | V029 |
| VOC-CC26-D5-058 | Ciphertext | V030 |
| VOC-CC26-D5-059 | Cipher | V031 |
| VOC-CC26-D5-060 | Shared secret | V034 |
| VOC-CC26-D5-061 | Public key | V035 |
| VOC-CC26-D5-062 | Private key | V036 |
| VOC-CC26-D5-063 | AES | V037 |
| VOC-CC26-D5-064 | RSA | V038 |
| VOC-CC26-D5-065 | ECC | V039 |
| VOC-CC26-D5-066 | Hash digest | V041 |
| VOC-CC26-D5-067 | SHA-256 | V042 |
| VOC-CC26-D5-068 | SHA-512 | V043 |
| VOC-CC26-D5-069 | Collision | V044 |
| VOC-CC26-D5-070 | Salt | V045 |
| VOC-CC26-D5-071 | HMAC | V046 |
| VOC-CC26-D5-072 | Key rotation | V048 |
| VOC-CC26-D5-073 | Cryptographic agility | V050 |
| VOC-CC26-D5-074 | Monitoring | V052 |
| VOC-CC26-D5-075 | Event | V053 |
| VOC-CC26-D5-076 | Incident | V055 |
| VOC-CC26-D5-077 | Audit log | V056 |
| VOC-CC26-D5-078 | Authentication log | V057 |
| VOC-CC26-D5-079 | System log | V058 |
| VOC-CC26-D5-080 | Application log | V059 |
| VOC-CC26-D5-081 | Log forwarding | V061 |
| VOC-CC26-D5-082 | Log retention | V062 |
| VOC-CC26-D5-083 | SOC | V066 |
| VOC-CC26-D5-084 | Use case | V068 |
| VOC-CC26-D5-085 | Prioritization | V069 |
| VOC-CC26-D5-086 | Severity | V071 |
| VOC-CC26-D5-087 | Impact | V072 |
| VOC-CC26-D5-088 | Urgency | V073 |
| VOC-CC26-D5-089 | Asset criticality | V074 |
| VOC-CC26-D5-090 | True positive | V077 |
| VOC-CC26-D5-091 | True negative | V078 |
| VOC-CC26-D5-092 | Cybercriminal | V080 |
| VOC-CC26-D5-093 | Nation-state | V081 |
| VOC-CC26-D5-094 | Hacktivist | V082 |
| VOC-CC26-D5-095 | Script kiddie | V083 |
| VOC-CC26-D5-096 | Malicious insider | V085 |
| VOC-CC26-D5-097 | Negligent insider | V086 |
| VOC-CC26-D5-098 | Financial gain | V087 |
| VOC-CC26-D5-099 | Espionage | V088 |
| VOC-CC26-D5-100 | Ideology | V089 |
| VOC-CC26-D5-101 | Revenge | V090 |
| VOC-CC26-D5-102 | IOA | V094 |
| VOC-CC26-D5-103 | TTPs | V095 |
| VOC-CC26-D5-104 | Threat feed | V096 |
| VOC-CC26-D5-105 | Strategic intelligence | V097 |
| VOC-CC26-D5-106 | Tactical intelligence | V098 |
| VOC-CC26-D5-107 | Operational intelligence | V099 |
| VOC-CC26-D5-108 | Technical intelligence | V100 |
| VOC-CC26-D5-109 | Cyber Kill Chain | V102 |
| VOC-CC26-D5-110 | Diamond Model | V103 |
| VOC-CC26-D5-111 | Brute force | V104 |
| VOC-CC26-D5-112 | Data exfiltration | V105 |
| VOC-CC26-D5-113 | Preparation | V108 |
| VOC-CC26-D5-114 | Detection | V109 |
| VOC-CC26-D5-115 | Analysis | V110 |
| VOC-CC26-D5-116 | Recovery | V113 |
| VOC-CC26-D5-117 | Post-incident activity | V114 |
| VOC-CC26-D5-118 | Lessons learned | V115 |
| VOC-CC26-D5-119 | Root cause analysis | V116 |
| VOC-CC26-D5-120 | Playbook | V117 |
| VOC-CC26-D5-121 | Runbook | V118 |
| VOC-CC26-D5-122 | Escalation | V119 |
| VOC-CC26-D5-123 | Notification | V120 |
| VOC-CC26-D5-124 | Incident reporting | V121 |
| VOC-CC26-D5-125 | Incident commander | V122 |
| VOC-CC26-D5-126 | Evidence preservation | V124 |
| VOC-CC26-D5-127 | Evidence integrity | V125 |
| VOC-CC26-D5-128 | Chain of custody | V126 |
| VOC-CC26-D5-129 | Forensic image | V127 |
| VOC-CC26-D5-130 | Volatile data | V128 |
| VOC-CC26-D5-131 | Secure storage | V130 |
| VOC-CC26-D5-132 | Authorized access | V131 |
| VOC-CC26-D5-133 | Quarantine | V133 |
| VOC-CC26-D5-134 | Remediation | V134 |
| VOC-CC26-D5-135 | Restoration | V135 |
| VOC-CC26-D5-136 | Validation | V136 |
| VOC-CC26-D5-137 | After-action report | V140 |
| VOC-CC26-D5-138 | Asset inventory | V143 |
| VOC-CC26-D5-139 | Asset owner | V144 |
| VOC-CC26-D5-140 | Asset tracking | V145 |
| VOC-CC26-D5-141 | Acquisition | V146 |
| VOC-CC26-D5-142 | Deployment | V147 |
| VOC-CC26-D5-143 | Maintenance | V148 |
| VOC-CC26-D5-144 | Retirement | V149 |
| VOC-CC26-D5-145 | Decommissioning | V150 |
| VOC-CC26-D5-146 | EOL | V151 |
| VOC-CC26-D5-147 | Legacy system | V153 |
| VOC-CC26-D5-148 | Unsupported software | V154 |
| VOC-CC26-D5-149 | Configuration | V156 |
| VOC-CC26-D5-150 | Configuration management | V157 |
| VOC-CC26-D5-151 | Hardening | V160 |
| VOC-CC26-D5-152 | Default account | V161 |
| VOC-CC26-D5-153 | Unnecessary service | V162 |
| VOC-CC26-D5-154 | Patch | V163 |
| VOC-CC26-D5-155 | Patch verification | V165 |
| VOC-CC26-D5-156 | Change request | V167 |
| VOC-CC26-D5-157 | Change approval | V168 |
| VOC-CC26-D5-158 | Impact assessment | V169 |
| VOC-CC26-D5-159 | Standard change | V170 |
| VOC-CC26-D5-160 | Normal change | V171 |
| VOC-CC26-D5-161 | Emergency change | V172 |
| VOC-CC26-D5-162 | Configuration backup | V175 |
| VOC-CC26-D5-163 | Change documentation | V176 |
| VOC-CC26-D5-164 | Security readiness | V177 |
| VOC-CC26-D5-165 | White team | V181 |
| VOC-CC26-D5-166 | Adversary simulation | V182 |
| VOC-CC26-D5-167 | Penetration testing | V183 |
| VOC-CC26-D5-168 | Scope | V184 |
| VOC-CC26-D5-169 | Rules of engagement | V185 |
| VOC-CC26-D5-170 | Black-box testing | V186 |
| VOC-CC26-D5-171 | White-box testing | V187 |
| VOC-CC26-D5-172 | Gray-box testing | V188 |
| VOC-CC26-D5-173 | Authenticated scan | V191 |
| VOC-CC26-D5-174 | Unauthenticated scan | V192 |
| VOC-CC26-D5-175 | CVE | V193 |
| VOC-CC26-D5-176 | CVSS | V194 |
| VOC-CC26-D5-177 | Source code | V198 |
| VOC-CC26-D5-178 | Runtime | V199 |
| VOC-CC26-D5-179 | Dependency scanning | V200 |
| VOC-CC26-D5-180 | Attack surface | V202 |
| VOC-CC26-D5-181 | Attack path | V203 |
| VOC-CC26-D5-182 | STRIDE | V205 |
| VOC-CC26-D5-183 | Repudiation | V208 |
| VOC-CC26-D5-184 | Information disclosure | V209 |
| VOC-CC26-D5-185 | Elevation of privilege | V211 |
| VOC-CC26-D5-186 | SQL injection | V212 |
| VOC-CC26-D5-187 | XSS | V213 |
| VOC-CC26-D5-188 | Broken access control | V214 |
| VOC-CC26-D5-189 | CEO fraud | V219 |
| VOC-CC26-D5-190 | BEC | V220 |
| VOC-CC26-D5-191 | Quishing | V223 |
| VOC-CC26-D5-192 | Clone phishing | V224 |
| VOC-CC26-D5-193 | Baiting | V226 |
| VOC-CC26-D5-194 | Quid pro quo | V227 |
| VOC-CC26-D5-195 | Piggybacking | V229 |
| VOC-CC26-D5-196 | Impersonation | V230 |
| VOC-CC26-D5-197 | Shoulder surfing | V231 |
| VOC-CC26-D5-198 | Dumpster diving | V232 |
| VOC-CC26-D5-199 | Caller ID spoofing | V233 |
| VOC-CC26-D5-200 | Email spoofing | V234 |
| VOC-CC26-D5-201 | Watering hole | V235 |
| VOC-CC26-D5-202 | Independent verification | V236 |
| VOC-CC26-D5-203 | Identify | V237 |
| VOC-CC26-D5-204 | Determine | V238 |
| VOC-CC26-D5-205 | Detect | V239 |
| VOC-CC26-D5-206 | Prevent | V240 |
| VOC-CC26-D5-207 | Verify | V244 |
| VOC-CC26-D5-208 | Validate | V245 |
| VOC-CC26-D5-209 | Restrict | V249 |
| VOC-CC26-D5-210 | Allow | V250 |
| VOC-CC26-D5-211 | Deny | V251 |
| VOC-CC26-D5-212 | Restore | V253 |
| VOC-CC26-D5-213 | Preserve | V254 |
| VOC-CC26-D5-214 | Discard | V256 |
| VOC-CC26-D5-215 | Replace | V257 |
| VOC-CC26-D5-216 | Suspend | V259 |
| VOC-CC26-D5-217 | Resume | V260 |
| VOC-CC26-D5-218 | Ensure | V261 |
| VOC-CC26-D5-219 | Maintain | V262 |
| VOC-CC26-D5-220 | Review | V263 |
| VOC-CC26-D5-221 | Investigate | V264 |
| VOC-CC26-D5-222 | Collect | V265 |
| VOC-CC26-D5-223 | Compare | V266 |
| VOC-CC26-D5-224 | Appropriate | V267 |
| VOC-CC26-D5-225 | Effective | V268 |
| VOC-CC26-D5-226 | Primarily | V269 |
| VOC-CC26-D5-227 | Immediately | V270 |
| VOC-CC26-D5-228 | Previously | V271 |
| VOC-CC26-D5-229 | Potential | V272 |
| VOC-CC26-D5-230 | Suspected | V273 |
| VOC-CC26-D5-231 | Confirmed | V274 |
| VOC-CC26-D5-232 | Affected | V275 |
| VOC-CC26-D5-233 | Unauthorized | V277 |
| VOC-CC26-D5-234 | Sensitive | V278 |
| VOC-CC26-D5-235 | Critical | V279 |
| VOC-CC26-D5-236 | Relevant | V280 |
| VOC-CC26-D5-237 | Sufficient | V281 |
| VOC-CC26-D5-238 | Necessary | V282 |
| VOC-CC26-D5-239 | Most | V284 |
| VOC-CC26-D5-240 | Before | V288 |
| VOC-CC26-D5-241 | After | V289 |
| VOC-CC26-D5-242 | During | V290 |
| VOC-CC26-D5-243 | Unless | V291 |
| VOC-CC26-D5-244 | Despite | V292 |
| VOC-CC26-D5-245 | Instead | V293 |
| VOC-CC26-D5-246 | Without | V294 |
| VOC-CC26-D5-247 | According to | V295 |
| VOC-CC26-D5-248 | Based on | V296 |
| VOC-CC26-D5-249 | Which of the following | V298 |
| VOC-CC26-D5-250 | Least likely | V300 |
