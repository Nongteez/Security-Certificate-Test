# ISC2 CC 2026 Matching Question Bank — Batch 01 Preview

> **Status:** Staged for Human Academic Review (Do not integrate into production runtime until approved)  
> **Dataset File:** `content/isc2-cc-2026/matching/batch-01.json`  
> **Scope:** 5 Mixed-Domain Matching Questions · 25 Matching Pairs · Zero Distractors · All 5 Domains & 19 Objectives Covered

---

## Question 1 — `MATCH-CC26-003`

- **Difficulty:** Easy
- **Domains Mixed:** Domain 1, Domain 2, Domain 3, Domain 4, Domain 5 (`1.1`, `2.2`, `3.1`, `4.1`, `5.1`)
- **Instruction (EN):** Match each term to its corresponding description.
- **Instruction (TH):** จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน

### Answer Bank (5 Terms — Each Used Exactly Once)
- **Non-repudiation** — การปฏิเสธความรับผิดไม่ได้ (Non-repudiation)
- **Business Impact Analysis (BIA)** — การวิเคราะห์ผลกระทบทางธุรกิจ (BIA)
- **Deprovisioning** — การเพิกถอนบัญชีและสิทธิ์ (Deprovisioning)
- **Virtual Private Network (VPN)** — เครือข่ายส่วนตัวเสมือน (VPN)
- **Data Masking** — การพรางข้อมูล (Data Masking)

### Correct Mappings & Bilingual Explanations

| # | Description (EN / TH) | Correct Answer Term | Domain / Obj |
| :---: | :--- | :--- | :---: |
| **1** | **EN:** Prevents an actor from plausibly denying having sent a message or performed a digital transaction.<br>**TH:** รับรองด้วยหลักฐานว่าผู้ส่งข้อความหรือผู้ทำธุรกรรมดิจิทัลไม่สามารถอ้างในภายหลังได้ว่าตนไม่ได้เป็นผู้กระทำ | **Non-repudiation**<br>การปฏิเสธความรับผิดไม่ได้ (Non-repudiation) | D1 · `1.1` |
| **2** | **EN:** Identifies critical organizational functions and evaluates the operational and financial consequences of a prolonged outage.<br>**TH:** ระบุหน้าที่งานสำคัญขององค์กรและประเมินผลกระทบเชิงปฏิบัติการและการเงินหากระบบหยุดชะงักเป็นเวลานาน | **Business Impact Analysis (BIA)**<br>การวิเคราะห์ผลกระทบทางธุรกิจ (BIA) | D2 · `2.2` |
| **3** | **EN:** Revokes user accounts, credentials, and access privileges when an employee leaves the organization or no longer requires them.<br>**TH:** เพิกถอนบัญชีผู้ใช้ ข้อมูลรับรอง และสิทธิ์การเข้าถึงเมื่อพนักงานลาออกหรือไม่มีความจำเป็นต้องใช้งานอีกต่อไป | **Deprovisioning**<br>การเพิกถอนบัญชีและสิทธิ์ (Deprovisioning) | D3 · `3.1` |
| **4** | **EN:** Establishes an encrypted communication tunnel across untrusted public infrastructure to protect transmitted traffic.<br>**TH:** สร้างช่องทางการสื่อสารที่เข้ารหัสผ่านโครงสร้างพื้นฐานสาธารณะที่ไม่น่าเชื่อถือเพื่อปกป้องทราฟฟิกที่รับส่ง | **Virtual Private Network (VPN)**<br>เครือข่ายส่วนตัวเสมือน (VPN) | D4 · `4.1` |
| **5** | **EN:** Obscures or replaces sensitive fields such as payment card digits so unauthorized viewers or test environments cannot see original values.<br>**TH:** ปิดบังหรือแทนที่บางส่วนของข้อมูลอ่อนไหว เช่น หมายเลขบัตรชำระเงิน เพื่อไม่ให้ผู้ไม่มีสิทธิ์หรือสภาพแวดล้อมทดสอบมองเห็นค่าจริง | **Data Masking**<br>การพรางข้อมูล (Data Masking) | D5 · `5.1` |

**Explanations:**
1. **Non-repudiation:** Non-repudiation links an action to a verified identity using cryptographic evidence such as digital signatures and audit logs. Unlike simple hashing, which only checks integrity, non-repudiation proves origin.  
   *TH:* Non-repudiation เชื่อมโยงการกระทำเข้ากับตัวตนที่ยืนยันแล้วด้วยหลักฐานเชิงวิทยาการรหัสลับ เช่น ลายเซ็นดิจิทัลและบันทึกการตรวจสอบ ต่างจากการแฮชทั่วไปที่ตรวจได้เพียงความถูกต้องครบถ้วนของข้อมูล
2. **Business Impact Analysis (BIA):** A BIA establishes recovery priorities and informs targets such as RTO and RPO before continuity and disaster recovery plans are finalized. It focuses on disruption consequences rather than technical root-cause analysis.  
   *TH:* BIA ใช้จัดลำดับความสำคัญในการกู้คืนและกำหนดเป้าหมายอย่าง RTO และ RPO ก่อนจัดทำแผนความต่อเนื่องและแผนกู้คืนภัยพิบัติ โดยมุ่งเน้นผลกระทบจากการหยุดชะงัก ไม่ใช่การสืบหาสาเหตุเชิงเทคนิค
3. **Deprovisioning:** Timely deprovisioning is the closing stage of the Joiner-Mover-Leaver (JML) identity lifecycle and prevents orphaned accounts from being abused. Provisioning creates access at onboarding, whereas deprovisioning removes it.  
   *TH:* Deprovisioning คือขั้นตอนปิดท้ายของวงจรชีวิตตัวตน (JML) เพื่อป้องกันบัญชีค้างที่อาจถูกนำไปใช้ในทางมิชอบ โดย Provisioning คือการสร้างและมอบสิทธิ์ ส่วน Deprovisioning คือการถอนสิทธิ์ออก
4. **Virtual Private Network (VPN):** A VPN protects confidentiality and integrity for data in transit across public networks such as the internet, commonly enabling secure remote access or site-to-site links.  
   *TH:* VPN ช่วยรักษาความลับและความถูกต้องครบถ้วนของข้อมูลระหว่างส่งผ่านเครือข่ายสาธารณะอย่างอินเทอร์เน็ต โดยนิยมใช้สำหรับการเข้าถึงระยะไกลหรือเชื่อมโยงระหว่างสาขาอย่างปลอดภัย
5. **Data Masking:** Data masking hides real values while keeping the format usable for display or testing (for example, showing only the last four digits). Unlike data sanitization, which permanently removes data at disposal, masking preserves record usability.  
   *TH:* การพรางข้อมูลซ่อนค่าจริงโดยยังคงรูปแบบที่ใช้งานได้สำหรับการแสดงผลหรือการทดสอบ (เช่น แสดงเฉพาะ 4 หลักสุดท้าย) ต่างจากการทำลายข้อมูล (Sanitization) ที่ลบข้อมูลอย่างถาวรเมื่อหมดอายุการใช้งาน

> **Exam Tip (EN):** Distinguish protective controls by what they safeguard: Non-repudiation proves origin, VPN protects data in transit, and Data Masking conceals sensitive fields in place.  
> **Exam Tip (TH):** แยกมาตรการตามสิ่งที่ปกป้อง: Non-repudiation พิสูจน์ผู้กระทำ, VPN ปกป้องข้อมูลระหว่างส่ง และ Data Masking ปิดบังข้อมูลอ่อนไหวในฟิลด์

---

## Question 2 — `MATCH-CC26-004`

- **Difficulty:** Easy
- **Domains Mixed:** Domain 1 (×2), Domain 3, Domain 4, Domain 5 (`1.2`, `1.3`, `3.2`, `4.2`, `5.2`)
- **Instruction (EN):** Match each term to its corresponding description.
- **Instruction (TH):** จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน

### Answer Bank (5 Terms — Each Used Exactly Once)
- **Risk Transfer** — การโอนย้ายความเสี่ยง (Risk Transfer)
- **Security Policy** — นโยบายความมั่นคงปลอดภัย (Security Policy)
- **Principle of Least Privilege (PoLP)** — หลักการให้สิทธิ์เท่าที่จำเป็น (PoLP)
- **Demilitarized Zone (DMZ)** — โซนแยกบริการภายนอก (DMZ)
- **Security Information and Event Management (SIEM)** — ระบบจัดการข้อมูลและเหตุการณ์ด้านความปลอดภัย (SIEM)

### Correct Mappings & Bilingual Explanations

| # | Description (EN / TH) | Correct Answer Term | Domain / Obj |
| :---: | :--- | :--- | :---: |
| **1** | **EN:** Shifts the financial burden of a potential security loss to a third party, such as through cyber insurance.<br>**TH:** ผลักภาระความเสียหายทางการเงินจากเหตุการณ์ด้านความปลอดภัยไปยังบุคคลที่สาม เช่น การทำประกันภัยไซเบอร์ | **Risk Transfer**<br>การโอนย้ายความเสี่ยง (Risk Transfer) | D1 · `1.2` |
| **2** | **EN:** Communicates senior leadership's high-level, mandatory direction and overarching intent for protecting organizational assets.<br>**TH:** สื่อสารทิศทางระดับสูงและเจตนารมณ์ที่มีผลบังคับจากผู้บริหารระดับสูงในการปกป้องทรัพย์สินขององค์กร | **Security Policy**<br>นโยบายความมั่นคงปลอดภัย (Security Policy) | D1 · `1.3` |
| **3** | **EN:** Restricts each user, service, or application to only the minimal permissions needed to complete authorized tasks.<br>**TH:** จำกัดสิทธิ์ของผู้ใช้ บริการ หรือแอปพลิเคชันให้มีเพียงระดับต่ำสุดที่จำเป็นต่อการปฏิบัติงานที่ได้รับอนุญาต | **Principle of Least Privilege (PoLP)**<br>หลักการให้สิทธิ์เท่าที่จำเป็น (PoLP) | D3 · `3.2` |
| **4** | **EN:** Isolates public-facing web or mail servers in a buffer subnet placed between the internet and the internal private network.<br>**TH:** แยกเซิร์ฟเวอร์ที่เปิดบริการสู่ภายนอก เช่น เว็บหรือเมลไว้ในเครือข่ายย่อยกันชนระหว่างอินเทอร์เน็ตกับเครือข่ายภายในองค์กร | **Demilitarized Zone (DMZ)**<br>โซนแยกบริการภายนอก (DMZ) | D4 · `4.2` |
| **5** | **EN:** Aggregates, normalizes, and correlates logs from multiple systems to support centralized security monitoring and alerting.<br>**TH:** รวบรวม ปรับรูปแบบ และเชื่อมโยงบันทึกเหตุการณ์จากหลายระบบเพื่อสนับสนุนการเฝ้าระวังและแจ้งเตือนจากศูนย์กลาง | **Security Information and Event Management (SIEM)**<br>ระบบจัดการข้อมูลและเหตุการณ์ด้านความปลอดภัย (SIEM) | D5 · `5.2` |

**Explanations:**
1. **Risk Transfer:** Risk transfer (also called risk sharing) reduces financial impact via contracts or insurance, whereas risk mitigation deploys controls and risk avoidance stops the risky activity entirely. Legal and reputational accountability still remain with the organization.  
   *TH:* การโอนย้ายความเสี่ยงช่วยลดภาระทางการเงินผ่านสัญญาหรือประกันภัย ต่างจากการบรรเทาความเสี่ยงที่ใช้มาตรการควบคุมและการหลีกเลี่ยงที่ยุติกิจกรรมนั้น ทั้งนี้องค์กรยังคงต้องรับผิดชอบต่อกฎหมายและชื่อเสียงเช่นเดิม
2. **Security Policy:** Policies sit at the top of the governance hierarchy to define what must be achieved. Standards specify mandatory technical baselines, procedures give step-by-step instructions, and guidelines offer optional advice.  
   *TH:* นโยบายอยู่บนสุดของลำดับชั้นเอกสารเพื่อกำหนดว่าต้องบรรลุเป้าหมายใด ส่วนมาตรฐานกำหนดเกณฑ์บังคับเชิงเทคนิค ขั้นตอนปฏิบัติบอกวิธีทำทีละขั้น และแนวทางเป็นเพียงคำแนะนำไม่บังคับ
3. **Principle of Least Privilege (PoLP):** PoLP shrinks the blast radius of compromised accounts or human errors by removing unnecessary administrative rights. Unlike Separation of Duties, which splits tasks across people, PoLP bounds what a single account can do.  
   *TH:* PoLP ช่วยลดขอบเขตความเสียหายหากบัญชีถูกยึดหรือเกิดความผิดพลาดโดยไม่ให้สิทธิ์เกินจำเป็น ต่างจาก Separation of Duties ที่แบ่งงานออกเป็นหลายคน ส่วน PoLP จำกัดขอบเขตสิทธิ์ของแต่ละบัญชี
4. **Demilitarized Zone (DMZ):** A DMZ adds a controlled perimeter layer so external visitors can reach public services without direct access to internal databases or workstations, limiting lateral movement if a public server is compromised.  
   *TH:* DMZ เพิ่มชั้นกั้นที่ควบคุมทราฟฟิกให้ผู้ใช้ภายนอกเข้าถึงบริการสาธารณะได้โดยไม่เข้าถึงระบบภายในโดยตรง ช่วยจำกัดความเสียหายหากเซิร์ฟเวอร์หน้าด่านถูกเจาะ
5. **Security Information and Event Management (SIEM):** A SIEM platform turns scattered firewall, endpoint, and identity logs into correlated security alerts for SOC triage. While individual devices generate raw logs, SIEM correlates patterns across sources.  
   *TH:* SIEM แปลงบันทึกที่กระจัดกระจายจากไฟร์วอลล์ เครื่องลูกข่าย และระบบตัวตนให้เป็นการแจ้งเตือนที่เชื่อมโยงกันสำหรับทีม SOC ช่วยเห็นภาพรวมการโจมตีข้ามหลายระบบได้ดีกว่าการดูล็อกแยกทีละเครื่อง

> **Exam Tip (EN):** Remember governance boundaries: a Security Policy states management's mandatory intent, Risk Transfer shifts financial loss without removing accountability, and PoLP limits user permissions.  
> **Exam Tip (TH):** จำขอบเขตให้แม่น: Security Policy คือทิศทางบังคับจากผู้บริหาร, Risk Transfer โอนภาระการเงินแต่ไม่ได้โอนความรับผิดชอบทางกฎหมาย และ PoLP จำกัดสิทธิ์ให้เท่าที่จำเป็น

---

## Question 3 — `MATCH-CC26-005`

- **Difficulty:** Moderate
- **Domains Mixed:** Domain 1, Domain 2, Domain 3 (×2), Domain 5 (`1.4`, `2.3`, `3.1`, `3.2`, `5.3`)
- **Instruction (EN):** Match each term to its corresponding description.
- **Instruction (TH):** จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน

### Answer Bank (5 Terms — Each Used Exactly Once)
- **Compensating Control** — มาตรการควบคุมเพื่อชดเชย (Compensating Control)
- **Pretexting** — การสร้างเรื่องอ้างเพื่อหลอกลวง (Pretexting)
- **Access Review** — การทบทวนสิทธิ์การเข้าถึง (Access Review)
- **Separation of Duties (SoD)** — การแบ่งแยกหน้าที่ (SoD)
- **Chain of Custody** — บันทึกการครอบครองและส่งมอบหลักฐาน (Chain of Custody)

### Correct Mappings & Bilingual Explanations

| # | Description (EN / TH) | Correct Answer Term | Domain / Obj |
| :---: | :--- | :--- | :---: |
| **1** | **EN:** Introduces an alternative safeguard that provides equivalent risk reduction when a primary security measure cannot be implemented.<br>**TH:** นำมาตรการป้องกันทางเลือกมาใช้เพื่อให้ได้ระดับการลดความเสี่ยงเทียบเท่ากันเมื่อไม่สามารถใช้มาตรการหลักได้ | **Compensating Control**<br>มาตรการควบคุมเพื่อชดเชย (Compensating Control) | D1 · `1.4` |
| **2** | **EN:** Occurs when an attacker fabricates a convincing persona, such as posing as IT support, to persuade a target into revealing confidential details.<br>**TH:** เกิดขึ้นเมื่อผู้โจมตีสวมบทบาทสมมติที่น่าเชื่อถือ เช่น แอบอ้างเป็นเจ้าหน้าที่ฝ่ายไอที เพื่อโน้มน้าวให้เป้าหมายเปิดเผยข้อมูลลับ | **Pretexting**<br>การสร้างเรื่องอ้างเพื่อหลอกลวง (Pretexting) | D2 · `2.3` |
| **3** | **EN:** Periodically audits existing user accounts and permissions to verify they remain appropriate for current job responsibilities.<br>**TH:** ตรวจสอบบัญชีผู้ใช้และสิทธิ์ที่มีอยู่เป็นระยะเพื่อยืนยันว่ายังคงเหมาะสมกับหน้าที่งานในปัจจุบัน | **Access Review**<br>การทบทวนสิทธิ์การเข้าถึง (Access Review) | D3 · `3.1` |
| **4** | **EN:** Requires two or more individuals to complete a sensitive workflow so no single person can both authorize and conceal a fraudulent action.<br>**TH:** กำหนดให้ต้องมีผู้ปฏิบัติงานตั้งแต่สองคนขึ้นไปในขั้นตอนสำคัญ เพื่อไม่ให้บุคคลเดียวสามารถอนุมัติและปกปิดการทุจริตได้ด้วยตนเอง | **Separation of Duties (SoD)**<br>การแบ่งแยกหน้าที่ (SoD) | D3 · `3.2` |
| **5** | **EN:** Maintains a chronological record of everyone who collected, handled, transferred, or stored digital evidence for legal admissibility.<br>**TH:** บันทึกประวัติตามลำดับเวลาของทุกคนที่จัดเก็บ เคลื่อนย้าย หรือดูแลพยานหลักฐานดิจิทัลเพื่อรักษาความน่าเชื่อถือในชั้นศาล | **Chain of Custody**<br>บันทึกการครอบครองและส่งมอบหลักฐาน (Chain of Custody) | D5 · `5.3` |

**Explanations:**
1. **Compensating Control:** Compensating controls are commonly applied when legacy or End-of-Life systems cannot receive vendor patches—for example, isolating the host on a restricted VLAN with strict firewall rules.  
   *TH:* มาตรการชดเชยมักถูกนำมาใช้กับระบบเก่าหรือระบบที่สิ้นสุดการสนับสนุน (EOL) ที่ไม่สามารถอัปเดตแพตช์ได้ เช่น การแยกเครื่องไว้ใน VLAN เฉพาะและจำกัดทราฟฟิกอย่างเข้มงวดแทน
2. **Pretexting:** Pretexting succeeds by manufacturing trust or urgency through a believable cover story, such as pretending to be an external auditor or vendor. Unlike baiting, which lures victims with physical media or downloads, pretexting relies on an invented narrative.  
   *TH:* Pretexting อาศัยการสร้างเรื่องราวหรือบทบาทสมมติที่น่าเชื่อถือ เช่น แอบอ้างเป็นผู้ตรวจสอบภายนอกหรือคู่ค้า เพื่อสร้างความไว้วางใจหรือความเร่งด่วน ต่างจาก Baiting ที่ใช้สื่อหรือสิ่งของล่อใจ
3. **Access Review:** Regular access reviews detect privilege creep, dormant accounts, and outdated entitlements after employees transfer teams. Deprovisioning removes access upon departure, whereas access reviews catch drift continuously.  
   *TH:* การทบทวนสิทธิ์เป็นระยะช่วยตรวจพบการสะสมสิทธิ์เกินจำเป็น (Privilege Creep) และบัญชีที่ไม่ได้ใช้งานเมื่อพนักงานย้ายแผนก ต่างจาก Deprovisioning ที่ทำเมื่อพนักงานลาออก
4. **Separation of Duties (SoD):** Separation of Duties (also called Segregation of Duties) prevents fraud and conflict of interest by dividing initiation, approval, and verification across different people—such as separating payment requestors from payment approvers.  
   *TH:* Separation of Duties (หรือ Segregation of Duties) ป้องกันการทุจริตและผลประโยชน์ทับซ้อนด้วยการแยกผู้สร้างรายการ ผู้อนุมัติ และผู้ตรวจสอบออกจากกัน เช่น แยกคนขอเบิกเงินออกจากคนอนุมัติจ่าย
5. **Chain of Custody:** Chain of custody proves that evidence was not altered or tampered with from collection through investigation and court presentation. Any undocumented gap can render forensic evidence inadmissible.  
   *TH:* Chain of Custody พิสูจน์ได้ว่าพยานหลักฐานไม่ถูกแก้ไขหรือปลอมแปลงตั้งแต่ขั้นตอนจัดเก็บจนถึงชั้นศาล หากมีช่วงเวลาที่ขาดบันทึกอาจทำให้หลักฐานถูกปฏิเสธในทางกฎหมายได้

> **Exam Tip (EN):** Contrast IAM governance controls carefully: Access Review audits permissions periodically over time, while Separation of Duties splits a critical workflow across multiple people.  
> **Exam Tip (TH):** แยกมาตรการ IAM ให้ชัด: Access Review คือการตรวจทบทวนสิทธิ์ตามรอบเวลา ส่วน Separation of Duties คือการแบ่งขั้นตอนงานสำคัญให้หลายคนช่วยกันทำ

---

## Question 4 — `MATCH-CC26-006`

- **Difficulty:** Moderate
- **Domains Mixed:** Domain 1, Domain 2, Domain 3, Domain 4, Domain 5 (`1.5`, `2.4`, `3.2`, `4.2`, `5.5`)
- **Instruction (EN):** Match each term to its corresponding description.
- **Instruction (TH):** จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน

### Answer Bank (5 Terms — Each Used Exactly Once)
- **Due Diligence** — การตรวจสอบและสืบค้นอย่างรอบคอบ (Due Diligence)
- **Key Risk Indicator (KRI)** — ตัวชี้วัดความเสี่ยงหลัก (KRI)
- **Mandatory Access Control (MAC)** — การควบคุมการเข้าถึงแบบบังคับ (MAC)
- **Micro-segmentation** — การแบ่งส่วนเครือข่ายแบบละเอียด (Micro-segmentation)
- **Purple Teaming** — การทดสอบร่วมระหว่างทีมโจมตีและทีมป้องกัน (Purple Teaming)

### Correct Mappings & Bilingual Explanations

| # | Description (EN / TH) | Correct Answer Term | Domain / Obj |
| :---: | :--- | :--- | :---: |
| **1** | **EN:** Requires actively researching, auditing, and verifying that security safeguards and vendor practices operate as expected.<br>**TH:** มุ่งเน้นการหาข้อมูล ประเมินผล และพิสูจน์ข้อเท็จจริงอย่างต่อเนื่องว่ามาตรการความปลอดภัยและแนวปฏิบัติของผู้ให้บริการทำงานได้ตามที่คาดหวังจริง | **Due Diligence**<br>การตรวจสอบและสืบค้นอย่างรอบคอบ (Due Diligence) | D1 · `1.5` |
| **2** | **EN:** Acts as a forward-looking metric that warns leadership when organizational risk exposure is rising toward an unacceptable tolerance threshold.<br>**TH:** ทำหน้าที่เป็นค่าชี้วัดเชิงคาดการณ์ล่วงหน้าเพื่อส่งสัญญาณเตือนผู้บริหารเมื่อระดับความเสี่ยงขององค์กรกำลังเพิ่มขึ้นใกล้เกินเกณฑ์ที่ยอมรับได้ | **Key Risk Indicator (KRI)**<br>ตัวชี้วัดความเสี่ยงหลัก (KRI) | D2 · `2.4` |
| **3** | **EN:** Makes centralized access decisions by comparing each user's security clearance against the classification label assigned to an object.<br>**TH:** ตัดสินสิทธิ์การเข้าถึงจากส่วนกลางโดยเปรียบเทียบระดับชั้นความลับที่ผู้ใช้ได้รับอนุมัติกับป้ายชั้นความลับของทรัพยากร | **Mandatory Access Control (MAC)**<br>การควบคุมการเข้าถึงแบบบังคับ (MAC) | D3 · `3.2` |
| **4** | **EN:** Enforces fine-grained traffic policies down to individual workloads or applications to contain lateral east-west movement inside a network.<br>**TH:** บังคับใช้นโยบายควบคุมทราฟฟิกระดับละเอียดถึงแต่ละเวิร์กโหลดหรือแอปพลิเคชัน เพื่อจำกัดการเคลื่อนที่แนวขวางภายในเครือข่าย | **Micro-segmentation**<br>การแบ่งส่วนเครือข่ายแบบละเอียด (Micro-segmentation) | D4 · `4.2` |
| **5** | **EN:** Brings offensive testers and defensive analysts into a collaborative exercise to expose detection blind spots and improve monitoring controls.<br>**TH:** ให้ทีมจำลองการโจมตีและทีมป้องกันทำงานประสานกันอย่างใกล้ชิดเพื่อค้นหาจุดบอดในการตรวจจับและปรับปรุงมาตรการเฝ้าระวัง | **Purple Teaming**<br>การทดสอบร่วมระหว่างทีมโจมตีและทีมป้องกัน (Purple Teaming) | D5 · `5.5` |

**Explanations:**
1. **Due Diligence:** Due diligence is the investigative and verification work—checking controls, reviewing vendor audits, and assessing risks—whereas due care refers to taking reasonable, responsible action to implement and maintain those safeguards.  
   *TH:* Due Diligence คือการตรวจสอบ สืบค้น และพิสูจน์ข้อเท็จจริง เช่น การตรวจประเมินผู้ให้บริการและการทดสอบมาตรการ ส่วน Due Care คือการลงมือปฏิบัติและดูแลรักษาความปลอดภัยอย่างเหมาะสมและรับผิดชอบ
2. **Key Risk Indicator (KRI):** KRIs highlight emerging risk trends (such as a growing backlog of unpatched critical servers) before a major incident occurs. By contrast, Key Performance Indicators (KPIs) measure how effectively a security process meets operational goals.  
   *TH:* KRI ชี้ให้เห็นแนวโน้มความเสี่ยงที่กำลังก่อตัว (เช่น จำนวนเซิร์ฟเวอร์ที่ยังไม่ได้แพตช์ช่องโหว่ร้ายแรงเพิ่มขึ้น) ก่อนเกิดเหตุรุนแรง ต่างจาก KPI ที่วัดประสิทธิภาพการทำงานว่าบรรลุเป้าหมายปฏิบัติการหรือไม่
3. **Mandatory Access Control (MAC):** In MAC, only system administrators can set classification labels and clearances, and end users cannot share files at their own discretion. This contrasts with DAC, where resource owners control permissions, and RBAC, which relies on job roles.  
   *TH:* ในระบบ MAC มีเพียงผู้ดูแลระบบส่วนกลางเท่านั้นที่กำหนดป้ายชั้นความลับและระดับสิทธิ์ ผู้ใช้ไม่สามารถแชร์ไฟล์ให้ผู้อื่นเองได้ ต่างจาก DAC ที่เจ้าของไฟล์กำหนดสิทธิ์เอง และ RBAC ที่อิงตามบทบาทงาน
4. **Micro-segmentation:** Micro-segmentation aligns closely with Zero Trust by isolating individual workloads rather than relying solely on broad perimeter firewalls or coarse VLAN boundaries, slowing attackers who breach an internal host.  
   *TH:* Micro-segmentation สอดคล้องกับแนวคิด Zero Trust โดยแยกควบคุมระดับแต่ละเวิร์กโหลดแทนการพึ่งพาไฟร์วอลล์รอบนอกหรือการแบ่ง VLAN แบบหยาบ ช่วยสกัดไม่ให้ผู้โจมตีลุกลามข้ามเครื่องภายในได้ง่าย
5. **Purple Teaming:** Purple teaming bridges Red Team (adversarial attack simulation) and Blue Team (defense and response) through open feedback loops, directly improving SIEM alerts, detection rules, and response playbooks.  
   *TH:* Purple Teaming เชื่อมการทำงานระหว่างทีมแดง (จำลองการโจมตี) กับทีมน้ำเงิน (ป้องกันและเฝ้าระวัง) ด้วยการแลกเปลี่ยนข้อมูลแบบเปิด เพื่อปรับปรุงกฎการแจ้งเตือนของ SIEM และขั้นตอนรับมือให้แม่นยำขึ้น

> **Exam Tip (EN):** Notice action verbs in ISC2 questions: 'researching and verifying' signals Due Diligence, 'early warning of rising exposure' signals KRI, and 'clearance vs. labels' signals MAC.  
> **Exam Tip (TH):** สังเกตคำสำคัญในข้อสอบ ISC2: การสืบค้นและตรวจพิสูจน์คือ Due Diligence, สัญญาณเตือนความเสี่ยงล่วงหน้าคือ KRI และระดับการเข้าถึงเทียบป้ายชั้นความลับคือ MAC

---

## Question 5 — `MATCH-CC26-007`

- **Difficulty:** Moderate
- **Domains Mixed:** Domain 1, Domain 2, Domain 4 (×2), Domain 5 (`1.1`, `2.1`, `4.1`, `4.3`, `5.4`)
- **Instruction (EN):** Match each term to its corresponding description.
- **Instruction (TH):** จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน

### Answer Bank (5 Terms — Each Used Exactly Once)
- **Multi-Factor Authentication (MFA)** — การยืนยันตัวตนหลายปัจจัย (MFA)
- **Risk Register** — ทะเบียนความเสี่ยง (Risk Register)
- **Intrusion Detection System (IDS)** — ระบบตรวจจับการบุกรุก (IDS)
- **Shared Responsibility Model** — แบบจำลองความรับผิดชอบร่วมกัน (Shared Responsibility Model)
- **Change Management** — การจัดการการเปลี่ยนแปลง (Change Management)

### Correct Mappings & Bilingual Explanations

| # | Description (EN / TH) | Correct Answer Term | Domain / Obj |
| :---: | :--- | :--- | :---: |
| **1** | **EN:** Verifies a user's identity by requiring credentials from at least two distinct categories, such as a password paired with a hardware token.<br>**TH:** ยืนยันตัวตนของผู้ใช้โดยกำหนดให้ใช้หลักฐานจากอย่างน้อยสองประเภทที่แตกต่างกัน เช่น รหัสผ่านร่วมกับโทเค็นฮาร์ดแวร์ | **Multi-Factor Authentication (MFA)**<br>การยืนยันตัวตนหลายปัจจัย (MFA) | D1 · `1.1` |
| **2** | **EN:** Serves as a centralized log tracking identified organizational risks, likelihood and impact ratings, assigned owners, and treatment status.<br>**TH:** ทำหน้าที่เป็นรายการบันทึกส่วนกลางสำหรับติดตามความเสี่ยงขององค์กรที่ระบุไว้ ระดับโอกาสและผลกระทบ ผู้รับผิดชอบ และสถานะการจัดการ | **Risk Register**<br>ทะเบียนความเสี่ยง (Risk Register) | D2 · `2.1` |
| **3** | **EN:** Monitors network packets or host activity to identify suspicious behavior and generate alerts without automatically blocking traffic.<br>**TH:** เฝ้าสังเกตทราฟฟิกเครือข่ายหรือกิจกรรมบนโฮสต์เพื่อระบุพฤติกรรมน่าสงสัยและส่งสัญญาณแจ้งเตือนโดยไม่ตัดทราฟฟิกอัตโนมัติ | **Intrusion Detection System (IDS)**<br>ระบบตรวจจับการบุกรุก (IDS) | D4 · `4.1` |
| **4** | **EN:** Defines the security boundary between controls managed by a cloud provider and obligations retained by the customer across service tiers.<br>**TH:** กำหนดขอบเขตภาระด้านความปลอดภัยระหว่างส่วนที่ผู้ให้บริการคลาวด์ดูแลกับส่วนที่ลูกค้ายังคงต้องรับผิดชอบในแต่ละรูปแบบบริการ | **Shared Responsibility Model**<br>แบบจำลองความรับผิดชอบร่วมกัน (Shared Responsibility Model) | D4 · `4.3` |
| **5** | **EN:** Establishes a formal process to request, evaluate, approve, test, and document system updates so modifications do not cause unexpected outages.<br>**TH:** กำหนดกระบวนการอย่างเป็นทางการในการยื่นคำขอ ประเมิน อนุมัติ ทดสอบ และบันทึกการปรับปรุงระบบเพื่อลดความเสี่ยงจากเหตุขัดข้องที่ไม่คาดคิด | **Change Management**<br>การจัดการการเปลี่ยนแปลง (Change Management) | D5 · `5.4` |

**Explanations:**
1. **Multi-Factor Authentication (MFA):** True MFA combines distinct factor types—something you know, something you have, or something you are. Requiring a password plus a PIN is multi-step single-factor authentication because both rely only on knowledge.  
   *TH:* MFA ที่แท้จริงต้องผสานปัจจัยต่างประเภทกัน (สิ่งที่รู้ สิ่งที่มี หรือสิ่งที่เป็น) การใช้รหัสผ่านคู่กับ PIN เป็นเพียงการยืนยันหลายขั้นตอนจากปัจจัยประเภทเดียว ไม่ใช่ MFA
2. **Risk Register:** A risk register is a core GRC artifact that gives management continuous visibility into open risks and remediation progress. Unlike a one-time audit report, it is actively updated as threats and controls evolve.  
   *TH:* Risk Register เป็นเครื่องมือสำคัญด้าน GRC ที่ช่วยให้ผู้บริหารมองเห็นภาพรวมความเสี่ยงและความคืบหน้าในการแก้ไขอย่างต่อเนื่อง ต่างจากรายงานตรวจสอบแบบครั้งเดียวเพราะต้องปรับปรุงให้เป็นปัจจุบันเสมอ
3. **Intrusion Detection System (IDS):** An IDS operates as a passive detective control that alerts analysts to potential attacks. By contrast, an Intrusion Prevention System (IPS) sits inline and can actively drop malicious packets or terminate connections.  
   *TH:* IDS เป็นมาตรการตรวจจับแบบเฝ้าสังเกต (Detective) ที่ส่งการแจ้งเตือนให้ผู้ดูแลระบบ ต่างจาก IPS ที่วางขวางเส้นทางทราฟฟิกและสามารถทิ้งแพ็กเก็ตหรือตัดการเชื่อมต่อที่เป็นอันตรายได้ทันที
4. **Shared Responsibility Model:** While the cloud provider always secures physical data centers and underlying hardware, responsibility for operating systems and applications shifts across IaaS, PaaS, and SaaS—and the customer always remains accountable for its data and user access.  
   *TH:* แม้ผู้ให้บริการคลาวด์จะดูแลศูนย์ข้อมูลและฮาร์ดแวร์พื้นฐานเสมอ แต่ภาระการดูแลระบบปฏิบัติการและแอปพลิเคชันจะต่างกันตาม IaaS, PaaS และ SaaS โดยลูกค้ายังคงต้องรับผิดชอบข้อมูลและการจัดการสิทธิ์ผู้ใช้เสมอ
5. **Change Management:** Structured change management (often overseen by a Change Advisory Board) requires risk review and rollback plans before modifying production assets, preventing configuration drift and unapproved security regressions.  
   *TH:* การจัดการการเปลี่ยนแปลงอย่างเป็นระบบ (มักมีคณะกรรมการ CAB ร่วมพิจารณา) กำหนดให้ประเมินความเสี่ยงและมีแผนย้อนกลับก่อนปรับแก้ระบบจริง เพื่อป้องกันการตั้งค่าคลาดเคลื่อนและช่องโหว่ที่ไม่ได้รับอนุญาต

> **Exam Tip (EN):** Watch for classic ISC2 distinctions: MFA requires different factor categories (not two passwords), and an IDS alerts passively rather than blocking traffic like an IPS.  
> **Exam Tip (TH):** ระวังจุดหลอกยอดนิยมในข้อสอบ ISC2: MFA ต้องใช้ปัจจัยคนละประเภทกัน (ไม่ใช่รหัสผ่านสองชุด) และ IDS เน้นตรวจจับแจ้งเตือนไม่ได้บล็อกทราฟฟิกอัตโนมัติเหมือน IPS
