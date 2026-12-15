# Domain 2 — Refined 50-question review copy

15 December 2026. Original practice aligned with the September 2026 outline; not official ISC2 exam questions. Difficulty is an editorial estimate. The first 40 IDs retain their previous relative order; IDs 1464–1473 are new.

Easy 15 / Medium 28 / Hard 7. GRC 13 / BC–DR 13 / Awareness 12 / Effectiveness 12.

| ID | Objective | Difficulty | Topic | Qualifier |
| --- | --- | --- | --- | --- |
| 608 | 2.1 | medium | Integrated GRC | BEST |
| 609 | 2.1 | medium | AI tools and governance accountability | PRIMARY |
| 610 | 2.1 | medium | Compliance scope versus security | BEST |
| 611 | 2.1 | easy | ISMS standard | Which |
| 612 | 2.1 | medium | Risk ownership and business impact | BEST |
| 613 | 2.1 | easy | Risk avoidance | Which |
| 614 | 2.1 | hard | Ordinal risk scores | MOST |
| 615 | 2.2 | easy | BC versus DR | PRIMARY |
| 616 | 2.2 | easy | BIA and recovery priorities | FIRST |
| 617 | 2.2 | medium | RTO and RPO outcome | CORRECT |
| 618 | 2.2 | medium | Backup fault domains | PRIMARY |
| 619 | 2.2 | easy | Cold recovery site | Which |
| 620 | 2.2 | medium | Restore validation and plan testing | BEST |
| 621 | 2.3 | medium | Leadership and security culture | BEST |
| 622 | 2.3 | easy | Authority and urgency | Which |
| 623 | 2.3 | easy | Whaling | MOST |
| 624 | 2.3 | easy | Vishing | Which |
| 625 | 2.3 | medium | MFA and credential stuffing | BEST |
| 626 | 2.3 | medium | AI-assisted recognition and reporting | FIRST |
| 627 | 2.4 | medium | Activity versus actionable effectiveness | PRIMARY |
| 628 | 2.4 | medium | Time to detect boundary | Which |
| 629 | 2.4 | hard | MTTR definition and measurement boundary | MUST |
| 630 | 2.4 | easy | State versus timeliness metrics | CORRECT |
| 631 | 2.4 | medium | Training completion versus behavior | BEST |
| 632 | 2.4 | medium | KPI versus KRI | BEST |
| 633 | 2.4 | medium | Executive reporting audience | MOST |
| 634 | 2.1 | easy | NIST CSF Govern | Which |
| 635 | 2.1 | easy | Risk transfer and sharing | PRIMARY |
| 636 | 2.1 | medium | Residual risk acceptance | REQUIRED |
| 637 | 2.2 | hard | Recovery architecture tradeoffs | BEST |
| 638 | 2.2 | easy | Tabletop exercise | MOST |
| 639 | 2.2 | medium | Recovery priority and dependencies | FIRST |
| 640 | 2.3 | easy | Smishing | Which |
| 641 | 2.3 | medium | Spear phishing targeting | PRIMARY |
| 642 | 2.3 | easy | Pretexting | Which |
| 643 | 2.3 | medium | Unique passwords and password managers | BEST |
| 644 | 2.4 | medium | AI-specific KRI | BEST |
| 645 | 2.4 | easy | Dashboard versus scorecard | MOST |
| 646 | 2.4 | medium | Behavioral reporting metric | BEST |
| 1065 | 2.4 | hard | Comparable denominators | FIRST |
| 1464 | 2.1 | medium | GRC tool capabilities | BEST |
| 1465 | 2.1 | medium | Risk register lifecycle | NEXT |
| 1466 | 2.1 | medium | Governance versus management and COBIT | MOST |
| 1467 | 2.2 | hard | Shared supplier dependency | BEST |
| 1468 | 2.2 | medium | BCP people communication and workarounds | MOST |
| 1469 | 2.2 | medium | AI service recovery assets | REQUIRED |
| 1470 | 2.2 | medium | Model drift and continuity | SHOULD |
| 1471 | 2.3 | medium | Stored credentials and phishing resistance | MOST |
| 1472 | 2.3 | hard | Deepfake and trusted verification | NEXT |
| 1473 | 2.4 | hard | Evidence-qualified reporting and action | BEST |

## Q608 — Integrated GRC

Objective 2.1; medium; refined-existing; source sections 2, 2.2, 2.3.

Separate security and compliance reviews repeatedly delay a product launch. Which action BEST demonstrates an integrated governance, risk, and compliance (GRC) approach?

การทบทวนความปลอดภัยและ Compliance ที่แยกกันทำให้เปิดตัวผลิตภัณฑ์ล่าช้าซ้ำ ๆ การกระทำใดแสดงแนวทาง Governance, Risk, and Compliance (GRC) แบบบูรณาการได้เหมาะสมที่สุด?

A. Schedule separate security and compliance approvals after development — แยกการอนุมัติความปลอดภัยและ Compliance ไว้หลังพัฒนาเสร็จ
B. Use the compliance checklist as the complete security risk assessment — ใช้รายการตรวจ Compliance แทนการประเมินความเสี่ยงด้านความปลอดภัยทั้งหมด
C. Agree on business goals, applicable obligations, and risk decisions together — ตกลงเป้าหมายธุรกิจ ข้อกำหนดที่ใช้ และการตัดสินใจด้านความเสี่ยงร่วมกัน
D. Prioritize the launch date and assess compliance after release — ให้วันเปิดตัวเป็นหลักแล้วประเมิน Compliance หลังเผยแพร่

**Answer: C**

- A: Separate late approvals retain the coordination problem. / การอนุมัติแยกกันช่วงท้ายยังคงปัญหาการประสานงานเดิม
- B: Compliance evidence does not replace assessment of business-specific risks. / หลักฐาน Compliance ไม่ทดแทนการประเมินความเสี่ยงเฉพาะธุรกิจ
- C: Integrated GRC coordinates business objectives, risk management, and applicable requirements. / GRC แบบบูรณาการเชื่อมเป้าหมายธุรกิจ การบริหารความเสี่ยง และข้อกำหนดที่ใช้เข้าด้วยกัน
- D: Delaying applicable requirements can create avoidable obligations and risk gaps. / การเลื่อนประเมินข้อกำหนดที่ใช้ทำให้เกิดช่องว่างและความเสี่ยงที่หลีกเลี่ยงได้

**Tip:** Look for coordinated decisions across business, risk, and compliance. / มองหาการตัดสินใจที่ประสานธุรกิจ ความเสี่ยง และ Compliance

## Q609 — AI tools and governance accountability

Objective 2.1; medium; refined-existing; source sections 2, 4.

An AI-enabled GRC tool recommends accepting a supplier risk. Organizational policy assigns acceptance authority to a business risk owner. What is the PRIMARY governance responsibility?

เครื่องมือ GRC ที่ใช้ AI แนะนำให้ยอมรับความเสี่ยงของคู่ค้า นโยบายองค์กรกำหนดให้เจ้าของความเสี่ยงทางธุรกิจมีอำนาจยอมรับความเสี่ยง หน้าที่หลักด้านการกำกับดูแลคือข้อใด?

A. Treat a high model confidence score as the approval — ถือว่าคะแนนความเชื่อมั่นสูงของโมเดลเป็นการอนุมัติ
B. Ensure the designated owner reviews and authorizes the decision — ให้เจ้าของความเสี่ยงที่กำหนดทบทวนและอนุมัติการตัดสินใจ
C. Use the software purchase approval as risk acceptance — ใช้การอนุมัติซื้อซอฟต์แวร์แทนการยอมรับความเสี่ยง
D. Ask the supplier to approve its own risk rating — ให้คู่ค้าอนุมัติระดับความเสี่ยงของตนเอง

**Answer: B**

- A: Model confidence does not establish the approval authority required by policy. / ความเชื่อมั่นของโมเดลไม่ใช่อำนาจอนุมัติที่นโยบายกำหนด
- B: The tool supports analysis; the designated owner retains the acceptance decision under policy. / เครื่องมือสนับสนุนการวิเคราะห์ ส่วนเจ้าของที่กำหนดยังคงตัดสินใจยอมรับตามนโยบาย
- C: Procurement approval concerns buying the tool, not accepting this supplier risk. / การอนุมัติจัดซื้อเป็นเรื่องซื้อเครื่องมือ ไม่ใช่ยอมรับความเสี่ยงของคู่ค้ารายนี้
- D: Supplier input can inform assessment but does not replace the assigned internal authority. / ข้อมูลคู่ค้าช่วยประเมินได้แต่ไม่ทดแทนผู้มีอำนาจภายในที่กำหนด

**Tip:** Automation supports governance; it does not silently change decision authority. / ระบบอัตโนมัติสนับสนุนการกำกับดูแล ไม่ได้เปลี่ยนอำนาจตัดสินใจโดยตัวมันเอง

## Q610 — Compliance scope versus security

Objective 2.1; medium; refined-existing; source sections 2, 2.3.

A company passes an audit covering its payment systems. Later, an attacker steals designs from an engineering server outside that audit scope. Which statement BEST explains the result?

บริษัทผ่านการตรวจประเมินระบบชำระเงิน ต่อมาผู้โจมตีขโมยแบบผลิตภัณฑ์จากเซิร์ฟเวอร์วิศวกรรมที่อยู่นอกขอบเขตตรวจ ข้อใดอธิบายผลนี้ได้เหมาะสมที่สุด?

A. The engineering server was covered because both systems have the same owner — เซิร์ฟเวอร์วิศวกรรมอยู่ในขอบเขตด้วยเพราะทั้งสองระบบมีเจ้าของเดียวกัน
B. The audit result no longer provides evidence about the payment systems — ผลตรวจไม่ให้หลักฐานเกี่ยวกับระบบชำระเงินอีกต่อไป
C. Risk assessment should be limited to systems selected for compliance audits — ควรจำกัดการประเมินความเสี่ยงไว้เฉพาะระบบที่เลือกตรวจ Compliance
D. An audit within one scope does not establish security across other systems — การตรวจในขอบเขตหนึ่งไม่ได้ยืนยันความปลอดภัยของระบบอื่น

**Answer: D**

- A: Common ownership does not automatically expand a defined audit scope. / เจ้าของเดียวกันไม่ได้ขยายขอบเขตตรวจที่กำหนดโดยอัตโนมัติ
- B: The breach elsewhere does not by itself invalidate evidence within the original scope. / เหตุรั่วไหลที่อื่นไม่ได้ลบล้างหลักฐานในขอบเขตเดิมด้วยตัวมันเอง
- C: Business risks can exist beyond the systems selected for a particular audit. / ความเสี่ยงธุรกิจมีได้ในระบบนอกขอบเขตของการตรวจครั้งหนึ่ง
- D: Compliance evidence is bounded by its scope and time; other assets still require risk management. / หลักฐาน Compliance มีขอบเขตและช่วงเวลา ทรัพย์สินอื่นยังต้องได้รับการบริหารความเสี่ยง

**Tip:** Check what an assessment actually covered before extending its conclusion. / ตรวจขอบเขตที่ประเมินจริงก่อนขยายข้อสรุปไปยังระบบอื่น

## Q611 — ISMS standard

Objective 2.1; easy; refined-existing; source sections 3.

An organization wants a requirements standard for an information security management system (ISMS) that can be independently certified. Which standard fits this goal?

องค์กรต้องการมาตรฐานข้อกำหนดสำหรับระบบบริหารความมั่นคงปลอดภัยสารสนเทศ (ISMS) ที่สามารถรับการรับรองโดยหน่วยงานอิสระได้ ควรเลือกข้อใด?

A. ISO/IEC 27001 — ISO/IEC 27001
B. NIST Cybersecurity Framework — NIST Cybersecurity Framework
C. COBIT — COBIT
D. NIST SP 800-30 — NIST SP 800-30

**Answer: A**

- A: ISO/IEC 27001 specifies ISMS requirements and supports certification within a defined scope. / ISO/IEC 27001 กำหนดข้อกำหนด ISMS และรองรับการรับรองภายในขอบเขตที่กำหนด
- B: NIST CSF structures cybersecurity risk outcomes rather than providing this ISMS certification standard. / NIST CSF จัดกรอบผลลัพธ์ด้านความเสี่ยงไซเบอร์ ไม่ใช่มาตรฐานรับรอง ISMS ที่ถาม
- C: COBIT addresses governance and management of enterprise information and technology. / COBIT เน้นการกำกับดูแลและการบริหารสารสนเทศและเทคโนโลยีขององค์กร
- D: SP 800-30 guides risk assessment rather than ISMS certification. / SP 800-30 ให้แนวทางประเมินความเสี่ยง ไม่ใช่การรับรอง ISMS

**Tip:** Distinguish a certifiable management-system standard from a risk framework. / แยกมาตรฐานระบบบริหารที่รับรองได้ออกจากกรอบบริหารความเสี่ยง

## Q612 — Risk ownership and business impact

Objective 2.1; medium; refined-existing; source sections 5.2.

A payroll patch requires an outage during salary processing. Policy assigns payroll risk decisions to the payroll business owner. Who is BEST placed to accept the temporary risk or authorize the outage?

การลงแพตช์ระบบเงินเดือนต้องหยุดบริการระหว่างประมวลผลเงินเดือน นโยบายมอบอำนาจตัดสินใจความเสี่ยงนี้ให้เจ้าของงานเงินเดือนทางธุรกิจ ใครเหมาะสมที่สุดที่จะยอมรับความเสี่ยงชั่วคราวหรืออนุมัติการหยุดบริการ?

A. The analyst who discovered the vulnerability — นักวิเคราะห์ที่พบช่องโหว่
B. The administrator who installs payroll patches — ผู้ดูแลระบบที่ติดตั้งแพตช์เงินเดือน
C. The designated payroll business owner — เจ้าของงานเงินเดือนทางธุรกิจที่กำหนด
D. The auditor who reviews the patch records — ผู้ตรวจสอบที่ทบทวนบันทึกแพตช์

**Answer: C**

- A: The analyst supplies technical evidence but is not the assigned acceptance authority. / นักวิเคราะห์ให้หลักฐานทางเทคนิคแต่ไม่ได้รับอำนาจยอมรับตามโจทย์
- B: Implementing a patch does not confer the specified business decision authority. / หน้าที่ติดตั้งแพตช์ไม่ได้ให้อำนาจตัดสินใจทางธุรกิจที่กำหนด
- C: The designated owner weighs business impact and decides within the authority granted by policy. / เจ้าของที่กำหนดชั่งน้ำหนักผลกระทบธุรกิจและตัดสินใจภายในอำนาจตามนโยบาย
- D: Audit review checks evidence and does not replace the assigned risk owner. / การตรวจสอบหลักฐานไม่ทดแทนเจ้าของความเสี่ยงที่ได้รับมอบหมาย

**Tip:** Security advises; acceptance follows the organization’s designated authority. / ทีมความปลอดภัยให้คำแนะนำ ส่วนการยอมรับต้องเป็นไปตามผู้มีอำนาจที่องค์กรกำหนด

## Q613 — Risk avoidance

Objective 2.1; easy; refined-existing; source sections 5.2.

A hospital decides that the risk of operating an obsolete device is unacceptable. It retires the device and permanently stops the associated service. Which risk treatment does this illustrate?

โรงพยาบาลเห็นว่าความเสี่ยงจากอุปกรณ์ล้าสมัยยอมรับไม่ได้ จึงเลิกใช้อุปกรณ์และยุติบริการที่เกี่ยวข้องอย่างถาวร การจัดการความเสี่ยงนี้คือข้อใด?

A. Mitigation — การลดความเสี่ยง
B. Avoidance — การหลีกเลี่ยงความเสี่ยง
C. Transfer — การถ่ายโอนความเสี่ยง
D. Acceptance — การยอมรับความเสี่ยง

**Answer: B**

- A: Mitigation reduces risk while the relevant activity continues. / การลดความเสี่ยงลดโอกาสหรือผลกระทบขณะที่กิจกรรมที่เกี่ยวข้องยังดำเนินอยู่
- B: Stopping the risk-producing activity illustrates avoidance. / การยุติกิจกรรมที่ก่อความเสี่ยงเป็นการหลีกเลี่ยงความเสี่ยง
- C: Transfer allocates specified consequences to another party rather than stopping the activity. / การถ่ายโอนจัดสรรผลกระทบที่กำหนดให้ผู้อื่น ไม่ใช่ยุติกิจกรรม
- D: Acceptance retains an identified risk within authorized limits. / การยอมรับคงความเสี่ยงที่ระบุไว้ภายในขอบเขตอำนาจอนุมัติ

**Tip:** Identify what happened to the activity, not just whether risk decreased. / ดูว่าองค์กรทำอะไรกับกิจกรรม ไม่ใช่ดูเพียงว่าความเสี่ยงลดลง

## Q614 — Ordinal risk scores

Objective 2.1; hard; refined-existing; source sections 5.2.

A risk matrix multiplies likelihood and impact ranks from 1 to 5. A manager calls the resulting score an expected financial loss. Which interpretation is MOST accurate?

ตารางความเสี่ยงคูณอันดับโอกาสเกิดและผลกระทบที่ให้ค่าตั้งแต่ 1 ถึง 5 ผู้จัดการเรียกคะแนนที่ได้ว่ามูลค่าความเสียหายคาดหมายทางการเงิน การตีความใดถูกต้องที่สุด?

A. The score estimates annual loss if the matrix is reviewed each year — คะแนนประมาณความเสียหายรายปีได้หากทบทวนตารางทุกปี
B. Multiplying ranks converts them into measured financial quantities — การคูณอันดับเปลี่ยนค่าให้เป็นปริมาณการเงินที่วัดได้
C. The score is unusable because risk assessments cannot use numbers — คะแนนใช้ไม่ได้เพราะการประเมินความเสี่ยงใช้ตัวเลขไม่ได้
D. The score is a relative prioritization aid, not a financial loss estimate — คะแนนช่วยจัดลำดับเชิงเปรียบเทียบ ไม่ใช่ประมาณการความเสียหายทางการเงิน

**Answer: D**

- A: An annual review does not supply loss amounts or event frequencies needed for annual loss estimation. / การทบทวนรายปีไม่ได้ให้มูลค่าความเสียหายหรือความถี่เหตุที่ต้องใช้ประมาณความเสียหายรายปี
- B: Arithmetic does not change ordinal ranks into money or measured probabilities. / การคำนวณไม่ได้เปลี่ยนอันดับเป็นเงินหรือความน่าจะเป็นที่วัดได้
- C: Numerical ranking can support prioritization when its assumptions and limits are understood. / อันดับตัวเลขช่วยจัดลำดับได้เมื่อเข้าใจสมมติฐานและข้อจำกัด
- D: Multiplying ordinal ratings provides a semi-quantitative ranking, not an expected loss in currency. / การคูณระดับแบบอันดับให้คะแนนเชิงกึ่งปริมาณ ไม่ใช่ความเสียหายคาดหมายในหน่วยเงิน

**Tip:** Numbers need meaningful units and assumptions before they support financial conclusions. / ตัวเลขต้องมีหน่วยและสมมติฐานที่เหมาะสมก่อนนำไปสรุปผลทางการเงิน

## Q615 — BC versus DR

Objective 2.2; easy; refined-existing; source sections 6, 7, 8, 10.

After an office outage, staff use an alternate location and manual order forms while IT restores servers. What is the PRIMARY purpose of the business continuity arrangements?

เมื่อสำนักงานใช้งานไม่ได้ พนักงานย้ายไปสถานที่สำรองและใช้แบบฟอร์มรับคำสั่งซื้อด้วยมือระหว่างที่ IT กู้เซิร์ฟเวอร์ การเตรียมความต่อเนื่องทางธุรกิจนี้มีจุดประสงค์หลักอะไร?

A. Identify the technical cause of the server outage — ระบุสาเหตุทางเทคนิคที่ทำให้เซิร์ฟเวอร์หยุด
B. Restore database files to replacement servers — กู้ไฟล์ฐานข้อมูลลงเซิร์ฟเวอร์ทดแทน
C. Maintain critical business services during disruption — รักษาบริการธุรกิจสำคัญระหว่างการหยุดชะงัก
D. Assess compliance with the normal office attendance policy — ประเมินการทำตามนโยบายเข้าสำนักงานปกติ

**Answer: C**

- A: Cause investigation can help recovery but does not directly keep customer orders flowing. / การหาสาเหตุช่วยการฟื้นฟูได้แต่ไม่ได้รักษาการรับคำสั่งซื้อโดยตรง
- B: Restoring IT data is a disaster recovery activity within the wider continuity effort. / การกู้ข้อมูล IT เป็นงาน Disaster recovery ภายในความต่อเนื่องที่กว้างกว่า
- C: Business continuity sustains critical operations using suitable alternatives while recovery proceeds. / Business continuity รักษางานสำคัญด้วยทางเลือกที่เหมาะสมระหว่างดำเนินการกู้คืน
- D: Normal attendance compliance does not address the immediate continuity objective. / การตรวจการเข้าสำนักงานตามปกติไม่ตอบเป้าหมายความต่อเนื่องขณะเกิดเหตุ

**Tip:** BC covers continued business operations; DR focuses on restoring IT capabilities. / BC ครอบคลุมการดำเนินธุรกิจต่อ ส่วน DR เน้นกู้ความสามารถด้าน IT

## Q616 — BIA and recovery priorities

Objective 2.2; easy; refined-existing; source sections 7, 10.

Departments disagree about which services need the fastest recovery. Before choosing recovery technology, what should the organization do FIRST to establish business-based priorities?

แต่ละแผนกเห็นต่างว่าบริการใดต้องฟื้นก่อน ก่อนเลือกเทคโนโลยีกู้คืน องค์กรควรทำอะไรเป็นอันดับแรกเพื่อจัดลำดับตามความต้องการธุรกิจ?

A. Select a recovery site using the lowest quoted price — เลือกสถานที่กู้คืนจากราคาที่ต่ำที่สุด
B. Conduct a business impact analysis — ทำ Business impact analysis
C. Run a full-interruption recovery exercise — ซ้อมกู้คืนโดยหยุดระบบจริงทั้งหมด
D. Purchase the same backup package for each department — ซื้อชุดสำรองข้อมูลแบบเดียวให้ทุกแผนก

**Answer: B**

- A: Price alone does not establish which services are critical or how quickly they must recover. / ราคาเพียงอย่างเดียวไม่บอกว่าบริการใดสำคัญหรือต้องฟื้นเร็วเท่าใด
- B: A BIA examines disruption impacts and dependencies to support recovery priorities and requirements. / BIA ประเมินผลกระทบและการพึ่งพาเพื่อกำหนดลำดับและความต้องการกู้คืน
- C: A disruptive exercise should not substitute for first establishing business recovery requirements. / การซ้อมที่กระทบบริการไม่ทดแทนการกำหนดความต้องการกู้คืนทางธุรกิจก่อน
- D: Uniform technology may not meet different business impacts and recovery needs. / เทคโนโลยีเดียวกันอาจไม่ตรงผลกระทบและความต้องการกู้คืนที่ต่างกัน

**Tip:** Determine business needs before selecting the recovery solution. / กำหนดความต้องการธุรกิจก่อนเลือกวิธีกู้คืน

## Q617 — RTO and RPO outcome

Objective 2.2; medium; refined-existing; source sections 9.1, 9.2, 9.3.

A service has a four-hour recovery time objective (RTO) and a two-hour recovery point objective (RPO). It returns after 2.5 hours, but twelve hours of transactions are lost. Which statement is CORRECT?

บริการกำหนด Recovery time objective (RTO) 4 ชั่วโมง และ Recovery point objective (RPO) 2 ชั่วโมง ระบบกลับมาใน 2 ชั่วโมงครึ่ง แต่ธุรกรรมย้อนหลัง 12 ชั่วโมงสูญหาย ข้อใดถูกต้อง?

A. RTO was met; RPO was not met — ผ่าน RTO แต่ไม่ผ่าน RPO
B. RPO was met; RTO was not met — ผ่าน RPO แต่ไม่ผ่าน RTO
C. Both objectives were missed — ไม่ผ่านทั้งสองเป้าหมาย
D. Both objectives were met — ผ่านทั้งสองเป้าหมาย

**Answer: A**

- A: Recovery took less than four hours, but the twelve-hour data loss exceeded the two-hour limit. / กู้คืนใช้เวลาน้อยกว่า 4 ชั่วโมง แต่สูญเสียข้อมูล 12 ชั่วโมงซึ่งเกินเกณฑ์ 2 ชั่วโมง
- B: This reverses the downtime and data-loss outcomes. / ตัวเลือกนี้สลับผลด้านเวลาหยุดระบบกับข้อมูลสูญหาย
- C: The data-loss target was missed, but the 2.5-hour recovery met the four-hour RTO. / ข้อมูลสูญหายเกินเป้า แต่เวลากู้คืน 2 ชั่วโมงครึ่งผ่าน RTO 4 ชั่วโมง
- D: Timely restoration does not compensate for data loss beyond the RPO. / การฟื้นระบบทันเวลาไม่ชดเชยข้อมูลสูญหายที่เกิน RPO

**Tip:** Evaluate recovery duration and the lost-data window separately. / ประเมินระยะเวลากู้คืนกับช่วงข้อมูลที่สูญหายแยกกัน

## Q618 — Backup fault domains

Objective 2.2; medium; refined-existing; source sections 9.4.

Hourly backups are stored in the same rack as production servers. A water leak destroys both. What is the PRIMARY weakness demonstrated by this backup arrangement?

ข้อมูลสำรองรายชั่วโมงอยู่ในตู้เดียวกับเซิร์ฟเวอร์หลัก น้ำรั่วครั้งเดียวทำลายทั้งสองส่วน การจัดวางนี้แสดงจุดอ่อนหลักอะไร?

A. The backup interval was longer than the RTO — ช่วงห่างสำรองข้อมูลยาวกว่า RTO
B. The team used disk storage instead of tape — ทีมใช้ดิสก์แทนเทป
C. The team automated backups instead of performing them manually — ทีมสำรองข้อมูลอัตโนมัติแทนการทำด้วยมือ
D. Production and backup copies shared a physical failure domain — ระบบหลักและข้อมูลสำรองอยู่ในขอบเขตความเสียหายทางกายภาพเดียวกัน

**Answer: D**

- A: The scenario does not state an RTO, and backup intervals primarily relate to potential data loss. / โจทย์ไม่ได้ระบุ RTO และช่วงห่างสำรองข้อมูลเกี่ยวข้องกับข้อมูลที่อาจสูญหายเป็นหลัก
- B: Changing media without separating the copies would retain the shared physical exposure. / เปลี่ยนสื่อโดยไม่แยกสำเนายังคงเสี่ยงต่อเหตุทางกายภาพร่วมกัน
- C: Automation is not the cause of both copies being destroyed by the same leak. / ระบบอัตโนมัติไม่ใช่สาเหตุที่สำเนาทั้งสองถูกน้ำรั่วครั้งเดียวทำลาย
- D: A single local event could destroy both copies; separation should match the threats being addressed. / เหตุเฉพาะจุดครั้งเดียวทำลายได้ทั้งสองสำเนา จึงควรแยกให้เหมาะกับภัยที่ต้องรองรับ

**Tip:** A backup must survive the event that makes the production copy unavailable. / ข้อมูลสำรองต้องรอดจากเหตุที่ทำให้ข้อมูลหลักใช้ไม่ได้

## Q619 — Cold recovery site

Objective 2.2; easy; refined-existing; source sections 9.5.

A recovery facility has power, cooling, and network connectivity but no installed servers. The organization will bring equipment after a disaster. Which recovery site type is described?

สถานที่กู้คืนมีไฟฟ้า ระบบทำความเย็น และการเชื่อมต่อเครือข่าย แต่ไม่มีเซิร์ฟเวอร์ติดตั้ง องค์กรจะนำอุปกรณ์มาเมื่อเกิดภัยพิบัติ สถานที่นี้เป็นประเภทใด?

A. Warm site — Warm site
B. Hot site — Hot site
C. Cold site — Cold site
D. Mirrored processing site — สถานที่ประมวลผลแบบ Mirrored

**Answer: C**

- A: A warm site typically has some computing equipment ready but needs additional preparation. / Warm site โดยทั่วไปมีอุปกรณ์ประมวลผลบางส่วนพร้อมแต่ยังต้องเตรียมเพิ่ม
- B: A hot site has substantially prepared systems for rapid recovery. / Hot site มีระบบเตรียมพร้อมในระดับสูงเพื่อกู้คืนรวดเร็ว
- C: A cold site provides basic facilities while equipment and system setup remain to be supplied. / Cold site มีสาธารณูปโภคพื้นฐาน แต่ยังต้องนำอุปกรณ์มาและตั้งระบบ
- D: A mirrored site would include running or ready computing capability and data synchronization. / สถานที่แบบ Mirrored ต้องมีความสามารถประมวลผลพร้อมหรือทำงานอยู่และการซิงก์ข้อมูล

**Tip:** Classify a recovery site by readiness, not by its physical distance. / จำแนกสถานที่กู้คืนตามความพร้อม ไม่ใช่ระยะทาง

## Q620 — Restore validation and plan testing

Objective 2.2; medium; refined-existing; source sections 9.4, 9.6.

Daily backup jobs report success, but no restore has been attempted and the recovery plan has not been exercised. Which finding is BEST supported by this evidence?

งานสำรองข้อมูลรายวันรายงานว่าสำเร็จ แต่ยังไม่เคยทดลองกู้คืนหรือซ้อมแผนกู้คืน ข้อค้นพบใดมีหลักฐานรองรับเหมาะสมที่สุด?

A. The backups are unusable and must be replaced — ข้อมูลสำรองใช้ไม่ได้และต้องสร้างใหม่
B. Restorability and recovery-plan effectiveness remain unverified — ยังไม่ได้ยืนยันว่ากู้ข้อมูลได้และแผนกู้คืนมีประสิทธิผล
C. The organization has demonstrated that its RTO can be met — องค์กรพิสูจน์แล้วว่าสามารถทำตาม RTO ได้
D. A signed plan provides the same assurance as a recovery exercise — แผนที่ลงนามให้ความมั่นใจเท่ากับการซ้อมกู้คืน

**Answer: B**

- A: Lack of testing leaves usability uncertain; it does not prove every backup is unusable. / การไม่ทดสอบทำให้ยังไม่ทราบว่าใช้ได้ ไม่ได้พิสูจน์ว่าสำเนาทั้งหมดใช้ไม่ได้
- B: Successful backup jobs alone do not demonstrate successful restoration or workable recovery procedures. / งานสำรองสำเร็จเพียงอย่างเดียวไม่แสดงว่ากู้คืนได้หรือขั้นตอนแผนใช้ได้จริง
- C: Backup completion logs do not measure end-to-end service recovery time. / บันทึกการสำรองสำเร็จไม่ได้วัดเวลากู้บริการตั้งแต่ต้นจนจบ
- D: Approval establishes authorization, while exercises test whether people and procedures work. / การอนุมัติแสดงอำนาจรับรอง ส่วนการซ้อมทดสอบคนและขั้นตอนว่าใช้ได้จริง

**Tip:** Separate evidence that a copy was made from evidence that a service can recover. / แยกหลักฐานว่าสร้างสำเนาแล้วออกจากหลักฐานว่ากู้บริการได้

## Q621 — Leadership and security culture

Objective 2.3; medium; refined-existing; source sections 11, 12, 13.

Staff complete security training but routinely bypass policy. Managers publicly request exemptions for themselves. Which action BEST addresses the leadership problem behind this weak security culture?

พนักงานอบรมครบแต่ยังเลี่ยงนโยบาย ผู้จัดการขอยกเว้นให้ตนเองต่อหน้าพนักงาน การกระทำใดแก้ปัญหาภาวะผู้นำที่ทำให้วัฒนธรรมความปลอดภัยอ่อนแอได้เหมาะสมที่สุด?

A. Require leaders to model policy compliance and justify exceptions through the approved process — ให้ผู้นำทำตามนโยบายเป็นแบบอย่างและขอยกเว้นผ่านกระบวนการที่อนุมัติ
B. Increase the number of reminder emails sent to staff — เพิ่มจำนวนอีเมลเตือนพนักงาน
C. Repeat the same annual training module each month — ให้เรียนหลักสูตรประจำปีเดิมซ้ำทุกเดือน
D. Report training completion separately for each department — รายงานการอบรมครบแยกตามแผนก

**Answer: A**

- A: Visible leadership behavior and consistent exception handling directly address the conflicting example staff observe. / พฤติกรรมผู้นำที่เห็นได้และการจัดการข้อยกเว้นอย่างสม่ำเสมอแก้แบบอย่างที่ขัดกับนโยบายโดยตรง
- B: Reminders do not resolve the conflicting behavior modeled by managers. / การเตือนไม่แก้พฤติกรรมผู้จัดการที่เป็นแบบอย่างขัดกัน
- C: More repetition alone leaves the leadership inconsistency in place. / การเรียนซ้ำเพิ่มเพียงอย่างเดียวยังคงความไม่สอดคล้องของผู้นำ
- D: More detailed completion reporting does not change the leadership behavior causing the problem. / รายงานการเรียนครบที่ละเอียดขึ้นไม่เปลี่ยนพฤติกรรมผู้นำที่ก่อปัญหา

**Tip:** A security culture depends on everyday behavior, including leaders’ behavior. / วัฒนธรรมความปลอดภัยขึ้นกับพฤติกรรมทุกวัน รวมทั้งพฤติกรรมผู้นำ

## Q622 — Authority and urgency

Objective 2.3; easy; refined-existing; source sections 14.

An email claims to be from the CEO and demands a payment within ten minutes. It tells the employee to skip normal approval. Which pair of persuasion cues is MOST evident?

อีเมลอ้างว่าเป็น CEO สั่งโอนเงินภายใน 10 นาทีและให้ข้ามการอนุมัติปกติ สัญญาณการโน้มน้าวคู่ใดเด่นชัดที่สุด?

A. Reciprocity and familiarity — การตอบแทนและความคุ้นเคย
B. Curiosity and reward — ความอยากรู้และรางวัล
C. Consensus and sympathy — การทำตามคนส่วนใหญ่และความเห็นใจ
D. Authority and urgency — อำนาจและความเร่งด่วน

**Answer: D**

- A: The message offers no prior favor and does not rely on a familiar personal relationship. / ข้อความไม่ได้ให้ความช่วยเหลือก่อนหรือใช้ความสัมพันธ์ส่วนตัวที่คุ้นเคย
- B: The request pressures obedience rather than offering an intriguing discovery or personal reward. / คำขอกดดันให้ทำตาม ไม่ได้เสนอสิ่งชวนสงสัยหรือรางวัลส่วนตัว
- C: The scenario does not cite peer behavior or ask for compassionate help. / โจทย์ไม่ได้อ้างพฤติกรรมคนส่วนใหญ่หรือขอความช่วยเหลือจากความเห็นใจ
- D: The claimed CEO identity invokes authority, and the short deadline creates urgency. / การอ้างตัวเป็น CEO ใช้อำนาจ ส่วนกำหนดเวลาสั้นสร้างความเร่งด่วน

**Tip:** A senior title and a deadline are reasons to verify, not reasons to skip controls. / ตำแหน่งสูงและเส้นตายเป็นเหตุให้ตรวจสอบ ไม่ใช่เหตุให้ข้าม Controls

## Q623 — Whaling

Objective 2.3; easy; refined-existing; source sections 15.

An attacker sends a tailored fraudulent email to a chief financial officer, using details of the executive’s current project. Which phishing category MOST specifically describes the target?

ผู้โจมตีส่งอีเมลหลอกลวงที่ปรับเฉพาะถึง CFO โดยใช้รายละเอียดโครงการที่ผู้บริหารกำลังทำ ประเภท Phishing ใดอธิบายกลุ่มเป้าหมายได้เฉพาะเจาะจงที่สุด?

A. Bulk phishing — Bulk phishing
B. Spear phishing — Spear phishing
C. Whaling — Whaling
D. Vishing — Vishing

**Answer: C**

- A: Bulk phishing broadly distributes lures rather than selecting this executive with tailored details. / Bulk phishing ส่งข้อความหลอกเป็นวงกว้าง ไม่ได้เลือกผู้บริหารคนนี้พร้อมปรับรายละเอียด
- B: Spear phishing is the broader targeted category; whaling more specifically describes a senior executive target. / Spear phishing เป็นกลุ่มการโจมตีเจาะจงที่กว้างกว่า ส่วน Whaling ระบุการมุ่งเป้าผู้บริหารระดับสูงได้เฉพาะกว่า
- C: Whaling is targeted phishing directed at senior or high-profile individuals such as the CFO. / Whaling คือ Phishing แบบเจาะจงบุคคลระดับสูงหรือสำคัญ เช่น CFO
- D: Vishing uses a voice channel, whereas the scenario uses email. / Vishing ใช้ช่องทางเสียง แต่โจทย์ใช้อีเมล

**Tip:** Whaling is a specialized form of targeted phishing, so read “MOST specifically.” / Whaling เป็นการเจาะจงรูปแบบหนึ่ง จึงต้องอ่านคำว่าเฉพาะเจาะจงที่สุด

## Q624 — Vishing

Objective 2.3; easy; refined-existing; source sections 15.

A caller impersonates IT support and asks an employee to read out a one-time login code. Which term describes the phishing communication channel?

ผู้โทรแอบอ้างฝ่าย IT และขอให้พนักงานอ่านรหัสเข้าสู่ระบบแบบใช้ครั้งเดียว คำใดอธิบายช่องทางสื่อสารของ Phishing นี้?

A. Smishing — Smishing
B. Vishing — Vishing
C. Whaling — Whaling
D. Spear phishing — Spear phishing

**Answer: B**

- A: Smishing uses SMS messages rather than a voice call. / Smishing ใช้ข้อความ SMS ไม่ใช่การโทรด้วยเสียง
- B: Vishing is phishing conducted through voice communication, including impersonated support calls. / Vishing คือ Phishing ผ่านเสียง รวมถึงสายที่แอบอ้างฝ่ายสนับสนุน
- C: Whaling classifies a senior target; the question asks about the communication channel. / Whaling จำแนกจากเป้าหมายระดับสูง แต่โจทย์ถามช่องทางสื่อสาร
- D: Targeting alone does not identify the voice channel requested in the question. / การเจาะจงเป้าหมายเพียงอย่างเดียวไม่ระบุช่องทางเสียงที่โจทย์ถาม

**Tip:** Separate the communication channel from the attacker’s impersonation technique. / แยกช่องทางสื่อสารออกจากเทคนิคแอบอ้างของผู้โจมตี

## Q625 — MFA and credential stuffing

Objective 2.3; medium; refined-existing; source sections 16.

Attackers use passwords leaked from another service to access employee accounts. Which control BEST reduces account takeover when the reused password is already known to the attacker?

ผู้โจมตีใช้รหัสผ่านที่รั่วจากบริการอื่นเข้าใช้บัญชีพนักงาน มาตรการใดลดการยึดบัญชีได้เหมาะสมที่สุดเมื่อผู้โจมตีรู้รหัสผ่านที่ใช้ซ้ำแล้ว?

A. Require an independent second authentication factor — กำหนดให้ใช้ปัจจัยยืนยันตัวตนที่สองที่เป็นอิสระ
B. Increase the minimum password length — เพิ่มความยาวรหัสผ่านขั้นต่ำ
C. Add more required password character types — เพิ่มชนิดอักขระที่รหัสผ่านต้องมี
D. Display the last successful login after authentication — แสดงการเข้าสู่ระบบสำเร็จครั้งก่อนหลังยืนยันตัวตน

**Answer: A**

- A: A stolen password alone is insufficient when a separate factor is required, although MFA methods differ in phishing resistance. / รหัสผ่านที่ขโมยมาอย่างเดียวไม่พอเมื่อมีปัจจัยแยกอีกชั้น แต่วิธี MFA มีความต้านทาน Phishing ต่างกัน
- B: Length does not stop reuse of a valid password already known to the attacker. / ความยาวไม่หยุดการใช้รหัสผ่านที่ถูกต้องและผู้โจมตีรู้อยู่แล้ว
- C: Composition requirements do not invalidate the already exposed password. / ข้อกำหนดชนิดอักขระไม่ทำให้รหัสผ่านที่รั่วไปแล้วใช้ไม่ได้
- D: A login display can aid detection but does not add a barrier to the current takeover. / การแสดงประวัติช่วยตรวจพบได้แต่ไม่เพิ่มสิ่งกีดขวางการยึดบัญชีครั้งนี้

**Tip:** Ask whether a control still helps when the password itself is compromised. / พิจารณาว่ามาตรการยังช่วยหรือไม่เมื่อรหัสผ่านถูกเปิดเผยแล้ว

## Q626 — AI-assisted recognition and reporting

Objective 2.3; medium; refined-existing; source sections 11, 12.

After an employee opens an attachment, an AI-assisted monitoring tool displays a suspected ransomware alert. The playbook directs employees to contact the incident helpdesk immediately. What should the employee do FIRST?

หลังพนักงานเปิดไฟล์แนบ เครื่องมือเฝ้าระวังที่ใช้ AI แจ้งเตือนว่าสงสัย Ransomware คู่มือกำหนดให้พนักงานติดต่อ Helpdesk รับเหตุทันที พนักงานควรทำอะไรเป็นอันดับแรก?

A. Try an online decryption utility before contacting support — ลองเครื่องมือถอดรหัสออนไลน์ก่อนติดต่อฝ่ายสนับสนุน
B. Contact the sender to confirm whether payment is necessary — ติดต่อผู้ส่งเพื่อยืนยันว่าต้องจ่ายหรือไม่
C. Restart the computer to check whether the message returns — รีสตาร์ตเครื่องเพื่อดูว่าข้อความกลับมาหรือไม่
D. Contact the designated incident helpdesk and follow the playbook — ติดต่อ Helpdesk รับเหตุที่กำหนดและทำตามคู่มือ

**Answer: D**

- A: Unapproved tools can alter evidence or add risk and conflict with the stated playbook. / เครื่องมือที่ไม่อนุมัติอาจเปลี่ยนหลักฐานหรือเพิ่มความเสี่ยง และขัดกับคู่มือที่กำหนด
- B: The sender is not a trusted incident-response channel. / ผู้ส่งไม่ใช่ช่องทางตอบสนองเหตุที่เชื่อถือได้
- C: Uninstructed restarting can change system state and does not follow the required reporting step. / การรีสตาร์ตเองอาจเปลี่ยนสถานะระบบและไม่ทำตามขั้นรายงานที่กำหนด
- D: Prompt reporting follows the stated procedure and enables coordinated assessment. An AI alert alone does not prove an incident. / การรายงานทันทีทำตามขั้นตอนที่ระบุและช่วยประเมินร่วมกัน การแจ้งเตือนจาก AI เพียงอย่างเดียวไม่พิสูจน์ว่าเกิดเหตุแล้ว

**Tip:** For FIRST questions, use the stated procedure rather than inventing a universal response order. / คำถาม FIRST ให้ใช้ขั้นตอนที่ระบุ ไม่สมมติว่าทุกองค์กรมีลำดับตอบสนองเหมือนกัน

## Q627 — Activity versus actionable effectiveness

Objective 2.4; medium; refined-existing; source sections 17, 18.

A board report shows only the number of firewall connections blocked. What is the PRIMARY limitation of using this count alone to judge the security program’s effectiveness?

รายงานคณะกรรมการแสดงเฉพาะจำนวนการเชื่อมต่อที่ Firewall บล็อก ข้อจำกัดหลักของการใช้จำนวนนี้อย่างเดียวตัดสินประสิทธิผลของโครงการความปลอดภัยคืออะไร?

A. The count cannot be compared with earlier months — จำนวนนี้เปรียบเทียบกับเดือนก่อนไม่ได้
B. The count measures response speed rather than preventive activity — จำนวนนี้วัดความเร็วตอบสนองแทนกิจกรรมป้องกัน
C. It lacks context about threats, exposure, and business outcomes — ขาดบริบทภัย การเปิดรับความเสี่ยง และผลลัพธ์ธุรกิจ
D. It belongs in a scorecard rather than a dashboard — ควรอยู่ใน Scorecard แทน Dashboard

**Answer: C**

- A: Comparable definitions may permit trend analysis, but that alone does not establish control effectiveness. / นิยามที่เทียบกันได้อาจใช้ดูแนวโน้ม แต่ยังไม่ยืนยันประสิทธิผลของ Controls เพียงอย่างเดียว
- B: A connection count has no time-to-response interval. / จำนวนการเชื่อมต่อไม่มีช่วงเวลาที่ใช้วัดความเร็วตอบสนอง
- C: A raw activity count needs context and related evidence before it can support an effectiveness judgment. / จำนวนกิจกรรมดิบต้องมีบริบทและหลักฐานประกอบก่อนใช้ตัดสินประสิทธิผล
- D: Changing the display format does not supply the missing interpretation and context. / เปลี่ยนรูปแบบแสดงผลไม่ได้เพิ่มบริบทและการตีความที่ขาดไป

**Tip:** A large activity count is not automatically a good or bad security outcome. / จำนวนกิจกรรมมากไม่ได้หมายถึงผลความปลอดภัยดีหรือไม่ดีโดยอัตโนมัติ

## Q628 — Time to detect boundary

Objective 2.4; medium; refined-existing; source sections 18.1.

An attack begins at 08:00, an alert detects it at 10:00, triage ends at 10:45, and containment occurs at 11:30. Define time to detect as attack start to detection. Which interval is correct?

การโจมตีเริ่ม 08:00 แจ้งเตือนตรวจพบ 10:00 คัดกรองเสร็จ 10:45 และจำกัดเหตุ 11:30 กำหนด Time to detect ว่าเริ่มโจมตีจนตรวจพบ ช่วงเวลาใดถูกต้อง?

A. 3.5 hours, from 08:00 to 11:30 — 3 ชั่วโมงครึ่ง จาก 08:00 ถึง 11:30
B. 2 hours, from 08:00 to 10:00 — 2 ชั่วโมง จาก 08:00 ถึง 10:00
C. 45 minutes, from 10:00 to 10:45 — 45 นาที จาก 10:00 ถึง 10:45
D. 1.5 hours, from 10:00 to 11:30 — 1 ชั่วโมงครึ่ง จาก 10:00 ถึง 11:30

**Answer: B**

- A: That interval includes containment after detection. / ช่วงนี้รวมการจำกัดเหตุหลังจากตรวจพบแล้ว
- B: The specified detection interval runs from attack start at 08:00 to detection at 10:00. / ช่วงตรวจพบตามนิยามเริ่มโจมตี 08:00 จนตรวจพบ 10:00
- C: That measures post-detection triage rather than attack-to-detection time. / ช่วงนี้วัดการคัดกรองหลังตรวจพบ ไม่ใช่เริ่มโจมตีจนตรวจพบ
- D: That measures detection to containment rather than time to detect. / ช่วงนี้วัดตรวจพบจนจำกัดเหตุ ไม่ใช่เวลาจนตรวจพบ

**Tip:** A single incident gives a detection duration; MTTD averages comparable incident durations. / เหตุเดียวให้ระยะเวลาตรวจพบ ส่วน MTTD เฉลี่ยระยะเวลาจากเหตุที่เทียบกันได้

## Q629 — MTTR definition and measurement boundary

Objective 2.4; hard; refined-existing; source sections 18.1, 18.3.

Two teams report “MTTR.” One measures alert-to-containment; the other measures alert-to-full-restoration. Before comparing their performance, what MUST the analyst establish for a valid comparison?

สองทีมรายงาน “MTTR” ทีมหนึ่งวัดตั้งแต่แจ้งเตือนจนจำกัดเหตุ อีกทีมวัดจนฟื้นบริการครบ ก่อนเปรียบเทียบผลงาน นักวิเคราะห์ต้องกำหนดอะไรเพื่อให้เปรียบเทียบได้อย่างถูกต้อง?

A. A common metric definition, start and end events, and comparable incident scope — นิยามตัวชี้วัด จุดเริ่ม จุดจบเดียวกัน และขอบเขตเหตุที่เทียบกันได้
B. A shared chart scale while retaining each team’s definition — สเกลกราฟเดียวกันโดยคงนิยามของแต่ละทีม
C. An average of the two reported MTTR values — ค่าเฉลี่ยของ MTTR ที่ทั้งสองทีมรายงาน
D. The same target value for both teams before changing definitions — ค่าเป้าหมายเดียวกันสำหรับทั้งสองทีมก่อนปรับนิยาม

**Answer: A**

- A: The acronym alone is ambiguous; comparable boundaries and incident scope are needed before comparing averages. / ตัวย่ออย่างเดียวกำกวม ต้องมีขอบเขตเวลาตรงกันและเหตุที่เทียบกันได้ก่อนเปรียบเทียบค่าเฉลี่ย
- B: A common display scale does not reconcile different measured events. / สเกลแสดงผลเดียวกันไม่แก้การวัดคนละเหตุการณ์
- C: Averaging incompatible durations hides rather than fixes the definition mismatch. / การเฉลี่ยระยะเวลาที่ไม่ตรงกันซ่อนปัญหานิยามแทนที่จะแก้
- D: An identical target does not make different response and restoration intervals comparable. / เป้าหมายเท่ากันไม่ได้ทำให้ช่วงตอบสนองกับฟื้นบริการที่ต่างกันเทียบกันได้

**Tip:** Expand ambiguous acronyms and define measurement boundaries before interpreting results. / ขยายความตัวย่อที่กำกวมและกำหนดขอบเขตวัดก่อนตีความผล

## Q630 — State versus timeliness metrics

Objective 2.4; easy; refined-existing; source sections 18.2.

Metric X is the percentage of devices currently patched. Metric Y is the percentage of critical findings fixed within fifteen days. Which statement is CORRECT?

Metric X คือร้อยละอุปกรณ์ที่ลงแพตช์ครบในปัจจุบัน Metric Y คือร้อยละข้อค้นพบวิกฤตที่แก้ภายใน 15 วัน ข้อใดถูกต้อง?

A. Both measure the average time needed to apply a patch — ทั้งสองวัดเวลาเฉลี่ยที่ใช้ลงแพตช์
B. X measures financial impact; Y measures attack likelihood — X วัดผลกระทบทางการเงิน ส่วน Y วัดโอกาสโจมตี
C. X and Y are interchangeable because both are percentages — X และ Y ใช้แทนกันได้เพราะเป็นร้อยละเหมือนกัน
D. X measures current device state; Y measures remediation timeliness — X วัดสถานะอุปกรณ์ปัจจุบัน ส่วน Y วัดความทันเวลาในการแก้ไข

**Answer: D**

- A: Neither percentage is itself an average elapsed time. / ไม่มีร้อยละใดเป็นเวลาเฉลี่ยที่ผ่านไปโดยตัวมันเอง
- B: The definitions measure device state and remediation timeliness, not money or probability. / นิยามวัดสถานะอุปกรณ์และความทันเวลาในการแก้ ไม่ใช่เงินหรือความน่าจะเป็น
- C: A shared unit does not make different populations and purposes interchangeable. / หน่วยเดียวกันไม่ได้ทำให้ประชากรที่วัดและจุดประสงค์ที่ต่างกันใช้แทนกันได้
- D: The first metric describes a fleet state, while the second evaluates completion against a time target. / ตัวแรกอธิบายสถานะกลุ่มอุปกรณ์ ส่วนตัวที่สองประเมินการทำงานทันเป้าหมายเวลา

**Tip:** Read what is counted and what the denominator represents. / อ่านว่านับอะไรและตัวส่วนหมายถึงประชากรใด

## Q631 — Training completion versus behavior

Objective 2.4; medium; refined-existing; source sections 17, 18.2.

Training completion exceeds its target, but many employees enter credentials during a phishing simulation. Which conclusion is BEST supported?

การอบรมครบสูงกว่าเป้าหมาย แต่พนักงานจำนวนมากกรอกข้อมูลรับรองระหว่างจำลอง Phishing ข้อสรุปใดมีหลักฐานรองรับเหมาะสมที่สุด?

A. Training attendance records are necessarily incorrect — บันทึกการเข้าอบรมต้องผิดแน่นอน
B. The simulation proves the training caused unsafe behavior — การจำลองพิสูจน์ว่าการอบรมทำให้เกิดพฤติกรรมไม่ปลอดภัย
C. Meeting a participation target does not establish safe behavior — ผ่านเป้าหมายการเข้าร่วมไม่ได้ยืนยันพฤติกรรมปลอดภัย
D. The participation target should be lowered to match the simulation result — ควรลดเป้าหมายเข้าร่วมให้ตรงผลจำลอง

**Answer: C**

- A: Participation and simulated behavior can differ without either dataset being false. / การเข้าร่วมกับพฤติกรรมจำลองต่างกันได้โดยไม่จำเป็นว่าข้อมูลชุดใดเท็จ
- B: The observation does not establish that training caused the behavior. / สิ่งที่สังเกตไม่พิสูจน์ว่าการอบรมเป็นสาเหตุของพฤติกรรม
- C: Completion measures participation, while the simulation provides different evidence about behavior in that test. / การเรียนครบวัดการเข้าร่วม ส่วนการจำลองให้หลักฐานอีกด้านเกี่ยวกับพฤติกรรมในการทดสอบนั้น
- D: Changing a participation target does not address the observed behavioral gap. / การเปลี่ยนเป้าหมายการเข้าร่วมไม่แก้ช่องว่างพฤติกรรมที่พบ

**Tip:** Use participation and behavior measures together; neither alone proves lasting risk reduction. / ใช้ตัววัดการเข้าร่วมและพฤติกรรมร่วมกัน ไม่มีตัวใดพิสูจน์การลดความเสี่ยงระยะยาวเพียงอย่างเดียว

## Q632 — KPI versus KRI

Objective 2.4; medium; refined-existing; source sections 19, 20.

Metric 1 tracks patching completed within the approved deadline against a target. Metric 2 tracks unsupported internet-facing systems as an exposure warning. Which classification BEST matches their stated purposes?

Metric 1 ติดตามการลงแพตช์ทันกำหนดเทียบเป้าหมาย Metric 2 ติดตามระบบเปิดสู่อินเทอร์เน็ตที่หมดการสนับสนุนเพื่อเตือนความเสี่ยง การจัดประเภทใดตรงจุดประสงค์ที่ระบุที่สุด?

A. Metric 1 is a KRI; Metric 2 is a KPI — Metric 1 เป็น KRI ส่วน Metric 2 เป็น KPI
B. Metric 1 is a KPI; Metric 2 is a KRI — Metric 1 เป็น KPI ส่วน Metric 2 เป็น KRI
C. Both are financial loss indicators — ทั้งสองเป็นตัวชี้วัดความเสียหายทางการเงิน
D. Neither is a metric because neither reports incident counts — ไม่มีข้อใดเป็น Metric เพราะไม่ได้นับ Incident

**Answer: B**

- A: This reverses the stated performance-target and risk-warning roles. / ตัวเลือกนี้สลับบทบาทเป้าหมายผลงานกับการเตือนความเสี่ยงที่โจทย์กำหนด
- B: The first evaluates performance against a target; the second signals exposure requiring risk attention. / ตัวแรกประเมินผลงานเทียบเป้า ตัวที่สองส่งสัญญาณการเปิดรับความเสี่ยงที่ต้องพิจารณา
- C: Neither definition reports a financial loss amount. / ไม่มีนิยามใดรายงานมูลค่าความเสียหายทางการเงิน
- D: Security metrics can measure controls and exposure as well as incidents. / ตัวชี้วัดความปลอดภัยวัด Controls และการเปิดรับความเสี่ยงได้ ไม่จำกัดการนับ Incident

**Tip:** Classify an indicator by its decision purpose; the same underlying data can support different roles. / จำแนกตัวชี้วัดตามจุดประสงค์การตัดสินใจ ข้อมูลชุดเดียวรองรับบทบาทต่างกันได้

## Q633 — Executive reporting audience

Objective 2.4; medium; refined-existing; source sections 21, 22, 23.

The board needs quarterly risk trends, compliance findings, and funding recommendations with business impact. Which format is MOST appropriate for this decision?

คณะกรรมการต้องการแนวโน้มความเสี่ยงรายไตรมาส ข้อค้นพบ Compliance และข้อเสนองบประมาณพร้อมผลกระทบธุรกิจ รูปแบบใดเหมาะสมที่สุดกับการตัดสินใจนี้?

A. An executive report linking evidence, business impact, and recommended actions — รายงานผู้บริหารที่เชื่อมหลักฐาน ผลกระทบธุรกิจ และข้อเสนอการดำเนินการ
B. A live feed of individual endpoint alerts — ข้อมูลแจ้งเตือนอุปกรณ์แต่ละเครื่องแบบสด
C. A scorecard listing grades without supporting analysis — Scorecard ที่แสดงระดับคะแนนโดยไม่มีการวิเคราะห์ประกอบ
D. A technical recovery runbook for system administrators — คู่มือกู้คืนทางเทคนิคสำหรับผู้ดูแลระบบ

**Answer: A**

- A: A decision-focused report can explain trends, findings, and funding choices with their business implications. / รายงานที่เน้นการตัดสินใจอธิบายแนวโน้ม ข้อค้นพบ และทางเลือกงบประมาณพร้อมผลทางธุรกิจ
- B: A raw operational feed lacks the requested quarterly synthesis and funding rationale. / ข้อมูลปฏิบัติการดิบขาดการสรุปรายไตรมาสและเหตุผลของบประมาณที่ต้องการ
- C: Grades alone omit the requested context and recommendations, though a scorecard may accompany the report. / คะแนนอย่างเดียวขาดบริบทและข้อเสนอที่ขอ แต่แนบ Scorecard ประกอบรายงานได้
- D: A runbook directs technical actions rather than supporting quarterly strategic funding decisions. / คู่มือระบุการปฏิบัติทางเทคนิค ไม่ใช่สนับสนุนการตัดสินใจงบประมาณเชิงกลยุทธ์รายไตรมาส

**Tip:** Choose communication detail by the decision the audience needs to make. / เลือกระดับรายละเอียดตามการตัดสินใจที่ผู้รับต้องทำ

## Q634 — NIST CSF Govern

Objective 2.1; easy; refined-existing; source sections 3.

An organization uses NIST CSF 2.0 to set cybersecurity policy, assign responsibilities, and oversee risk decisions. Which Function MOST directly addresses these activities?

องค์กรใช้ NIST CSF 2.0 กำหนดนโยบายไซเบอร์ มอบหมายความรับผิดชอบ และกำกับการตัดสินใจด้านความเสี่ยง ฟังก์ชันใดเกี่ยวข้องกับกิจกรรมเหล่านี้โดยตรงที่สุด?

A. Govern — Govern
B. Identify — Identify
C. Protect — Protect
D. Respond — Respond

**Answer: A**

- A: Govern establishes and oversees organizational cybersecurity risk direction and expectations. / Govern กำหนดและกำกับทิศทางกับความคาดหวังด้านความเสี่ยงไซเบอร์ขององค์กร
- B: Identify supports understanding current risks and assets rather than setting the overarching governance direction. / Identify สนับสนุนความเข้าใจความเสี่ยงและทรัพย์สินปัจจุบัน ไม่ใช่กำหนดทิศทางกำกับดูแลโดยรวม
- C: Protect concerns safeguards that manage risk within the established direction. / Protect เน้นมาตรการป้องกันเพื่อจัดการความเสี่ยงตามทิศทางที่กำหนด
- D: Respond concerns actions regarding detected cybersecurity incidents. / Respond เน้นการดำเนินการต่อเหตุการณ์ไซเบอร์ที่ตรวจพบ

**Tip:** CSF Functions describe related outcomes; they are not a rigid step-by-step sequence. / ฟังก์ชัน CSF อธิบายผลลัพธ์ที่สัมพันธ์กัน ไม่ใช่ลำดับขั้นตายตัว

## Q635 — Risk transfer and sharing

Objective 2.1; easy; refined-existing; source sections 5.2.

A company buys cyber insurance covering specified financial losses from service disruption. Which risk treatment is the PRIMARY purpose of this purchase?

บริษัทซื้อประกันไซเบอร์ที่คุ้มครองความเสียหายทางการเงินบางประเภทจากบริการหยุดชะงัก การซื้อนี้มีเป้าหมายหลักเป็นการจัดการความเสี่ยงแบบใด?

A. Avoidance — การหลีกเลี่ยง
B. Transfer or sharing — การถ่ายโอนหรือแบ่งปัน
C. Technical mitigation — การลดความเสี่ยงทางเทคนิค
D. Unfunded acceptance — การยอมรับโดยไม่จัดเงินรองรับ

**Answer: B**

- A: Buying insurance does not stop the insured business activity. / การซื้อประกันไม่ได้ยุติกิจกรรมธุรกิจที่เอาประกัน
- B: Insurance shares specified financial consequences subject to coverage terms, limits, and exclusions. / ประกันแบ่งปันผลกระทบทางการเงินตามความคุ้มครอง วงเงิน และข้อยกเว้น
- C: The policy does not itself patch systems or reduce attack likelihood. / กรมธรรม์ไม่ได้ลงแพตช์หรือลดโอกาสถูกโจมตีด้วยตัวมันเอง
- D: Insurance adds an external financial arrangement rather than simply retaining the entire loss. / ประกันเพิ่มข้อตกลงทางการเงินภายนอก ไม่ใช่คงความเสียหายทั้งหมดไว้เอง

**Tip:** Insurance can share financial impact without removing operational risk or accountability. / ประกันแบ่งปันผลกระทบทางการเงินได้ แต่ไม่ลบความเสี่ยงปฏิบัติการหรือความรับผิดชอบ

## Q636 — Residual risk acceptance

Objective 2.1; medium; refined-existing; source sections 5.2, 5.3.

Controls reduce a system’s remaining risk below the approved threshold. Policy requires documented business-owner acceptance before release. Which action is still REQUIRED?

มาตรการควบคุมลดความเสี่ยงคงเหลือของระบบต่ำกว่าเกณฑ์ที่อนุมัติแล้ว นโยบายกำหนดให้เจ้าของงานทางธุรกิจยอมรับเป็นลายลักษณ์อักษรก่อนเปิดใช้ ยังจำเป็นต้องทำสิ่งใด?

A. Repeat the assessment until no residual risk remains — ประเมินซ้ำจนไม่มีความเสี่ยงคงเหลือ
B. Use the installation ticket as the acceptance record — ใช้ใบงานติดตั้งแทนบันทึกยอมรับความเสี่ยง
C. Record the residual risk and obtain the owner’s acceptance — บันทึกความเสี่ยงคงเหลือและขอให้เจ้าของงานยอมรับ
D. Substitute the supplier’s warranty for internal approval — ใช้การรับประกันของคู่ค้าแทนการอนุมัติภายใน

**Answer: C**

- A: The policy requires authorized acceptance, not a claim of zero risk. / นโยบายกำหนดให้ยอมรับโดยผู้มีอำนาจ ไม่ได้กำหนดให้ความเสี่ยงเป็นศูนย์
- B: A completed installation ticket does not establish business-owner acceptance. / ใบงานติดตั้งที่เสร็จไม่ได้แสดงว่าเจ้าของงานทางธุรกิจยอมรับแล้ว
- C: Meeting a threshold does not replace the documented acceptance explicitly required by policy. / การผ่านเกณฑ์ไม่ทดแทนการยอมรับเป็นลายลักษณ์อักษรที่นโยบายกำหนด
- D: A supplier warranty does not satisfy the stated internal decision process. / การรับประกันของคู่ค้าไม่ทดแทนกระบวนการตัดสินใจภายในที่โจทย์กำหนด

**Tip:** Read the stated approval rule before deciding that implementation is complete. / อ่านเงื่อนไขอนุมัติที่ระบุก่อนตัดสินว่าดำเนินการครบแล้ว

## Q637 — Recovery architecture tradeoffs

Objective 2.2; hard; refined-existing; source sections 9.1, 9.2, 9.5.

A payment service requires recovery within fifteen minutes and no loss of acknowledged transactions. Which proposed design BEST supports these requirements, subject to tested failover?

บริการชำระเงินต้องฟื้นภายใน 15 นาทีและไม่สูญเสียธุรกรรมที่ยืนยันรับแล้ว แบบระบบใดรองรับเงื่อนไขเหล่านี้ได้เหมาะสมที่สุด โดยยังต้องทดสอบการสลับระบบ?

A. A cold site with replacement servers ordered after the outage — Cold site ที่สั่งเซิร์ฟเวอร์ทดแทนหลังระบบหยุด
B. A warm site restored from nightly database backups — Warm site ที่กู้จากฐานข้อมูลสำรองทุกคืน
C. A ready site using asynchronous replication with up to five minutes of lag — สถานที่พร้อมใช้ที่จำลองข้อมูลแบบ Asynchronous โดยหน่วงได้ถึง 5 นาที
D. A ready site with synchronous transaction replication and controlled failover — สถานที่พร้อมใช้ที่จำลองธุรกรรมแบบ Synchronous และควบคุมการสลับระบบ

**Answer: D**

- A: Post-event procurement and setup are unlikely to fit the fifteen-minute recovery requirement. / การจัดซื้อและตั้งระบบหลังเกิดเหตุไม่น่ารองรับการฟื้นใน 15 นาที
- B: Nightly copies can lose acknowledged transactions created after the backup. / สำเนารายคืนอาจสูญเสียธุรกรรมที่ยืนยันหลังสำรองข้อมูล
- C: Replication lag can leave acknowledged transactions absent from the recovery copy. / ความหน่วงการจำลองอาจทำให้สำเนากู้คืนขาดธุรกรรมที่ยืนยันแล้ว
- D: A ready site and synchronous committed-data replication best support the stated targets; failure handling and recovery still need testing. / สถานที่พร้อมใช้และการจำลองข้อมูลที่ยืนยันแบบ Synchronous รองรับเป้าหมายได้ตรงที่สุด แต่ยังต้องทดสอบการรับมือความขัดข้องและกู้คืน

**Tip:** A site label alone does not guarantee an RTO or RPO; examine replication and failover. / ชื่อประเภทสถานที่เพียงอย่างเดียวไม่รับประกัน RTO หรือ RPO ต้องดูการจำลองข้อมูลและสลับระบบ

## Q638 — Tabletop exercise

Objective 2.2; easy; refined-existing; source sections 9.6.

Managers want to discuss recovery roles and communication gaps without stopping production systems. Which exercise is MOST appropriate for this initial review?

ผู้จัดการต้องการหารือบทบาทกู้คืนและช่องว่างการสื่อสารโดยไม่หยุดระบบจริง การซ้อมใดเหมาะสมที่สุดสำหรับการทบทวนเริ่มต้นนี้?

A. Tabletop exercise — การซ้อมแบบ Tabletop
B. Full-interruption test — การทดสอบหยุดระบบจริงทั้งหมด
C. Parallel processing test — การทดสอบประมวลผลคู่ขนาน
D. Backup integrity scan — การสแกนความสมบูรณ์ข้อมูลสำรอง

**Answer: A**

- A: A tabletop is a discussion-based exercise suited to reviewing roles and decisions without live service interruption. / Tabletop เป็นการซ้อมผ่านการหารือ เหมาะกับทบทวนบทบาทและการตัดสินใจโดยไม่หยุดบริการจริง
- B: A full-interruption test conflicts with the explicit requirement to keep production running. / การหยุดระบบจริงขัดกับเงื่อนไขที่ต้องให้ระบบหลักทำงานต่อ
- C: A parallel test exercises technical processing rather than being the simplest discussion-based roles review. / การทดสอบคู่ขนานทดสอบการประมวลผลทางเทคนิค ไม่ใช่การหารือทบทวนบทบาทแบบเบื้องต้นที่ตรงที่สุด
- D: A backup scan does not exercise managerial roles or cross-team communications. / การสแกนข้อมูลสำรองไม่ทดสอบบทบาทผู้จัดการหรือการสื่อสารข้ามทีม

**Tip:** Match exercise scope and disruption to the learning objective. / เลือกขอบเขตและผลกระทบการซ้อมให้ตรงเป้าหมายที่ต้องการทดสอบ

## Q639 — Recovery priority and dependencies

Objective 2.2; medium; refined-existing; source sections 7, 10.

Three independent services are unavailable. Their maximum tolerable downtimes are dispatch: two hours, payroll: seventy-two hours, and marketing: one hundred twenty hours. Assuming equal recovery effort and no shared dependencies, which should be restored FIRST?

บริการอิสระ 3 ระบบหยุดทำงาน โดยทนหยุดได้สูงสุดดังนี้ งานจัดส่งฉุกเฉิน 2 ชั่วโมง เงินเดือน 72 ชั่วโมง และการตลาด 120 ชั่วโมง หากใช้แรงกู้คืนเท่ากันและไม่มีการพึ่งพาร่วม ควรฟื้นระบบใดก่อน?

A. Payroll, because it serves internal employees — เงินเดือน เพราะให้บริการพนักงานภายใน
B. Dispatch, because it has the shortest tolerable downtime — งานจัดส่งฉุกเฉิน เพราะทนหยุดได้สั้นที่สุด
C. Marketing, because it has an external audience — การตลาด เพราะมีผู้ใช้ภายนอก
D. Whichever service has the most recent backup — ระบบที่มีข้อมูลสำรองใหม่ที่สุด

**Answer: B**

- A: Internal audience alone does not outweigh the much shorter tolerable downtime stated for dispatch. / การให้บริการภายในเพียงอย่างเดียวไม่สำคัญเหนือกรอบเวลาของงานฉุกเฉินที่สั้นกว่ามาก
- B: With effort and dependencies held equal, dispatch reaches its tolerable disruption limit first. / เมื่อแรงกู้คืนและการพึ่งพาเท่ากัน งานฉุกเฉินจะถึงขีดจำกัดหยุดชะงักก่อน
- C: External visibility does not override the explicit business downtime limits. / การมองเห็นจากภายนอกไม่แทนเกณฑ์เวลาหยุดทางธุรกิจที่กำหนด
- D: Backup recency alone does not establish the business recovery priority. / ความใหม่ของข้อมูลสำรองเพียงอย่างเดียวไม่กำหนดลำดับกู้คืนทางธุรกิจ

**Tip:** Prioritize business impact while checking prerequisites and dependencies. / จัดลำดับตามผลกระทบธุรกิจพร้อมตรวจเงื่อนไขก่อนหน้าและการพึ่งพา

## Q640 — Smishing

Objective 2.3; easy; refined-existing; source sections 15.

An employee receives an SMS asking them to verify a delivery by entering corporate credentials on a fraudulent website. Which attack uses this message channel?

พนักงานได้รับ SMS ให้ยืนยันการส่งพัสดุด้วยการกรอกข้อมูลเข้าสู่ระบบองค์กรบนเว็บไซต์ปลอม การโจมตีใดใช้ช่องทางข้อความนี้?

A. Vishing — Vishing
B. Whaling — Whaling
C. Smishing — Smishing
D. Watering hole attack — Watering hole attack

**Answer: C**

- A: Vishing relies on voice communication rather than SMS. / Vishing ใช้การสื่อสารด้วยเสียง ไม่ใช่ SMS
- B: Whaling describes targeting senior individuals, which is not specified here. / Whaling ระบุการมุ่งเป้าบุคคลระดับสูง ซึ่งโจทย์ไม่ได้ระบุ
- C: Smishing is phishing delivered through SMS text messages. / Smishing คือ Phishing ที่ส่งผ่านข้อความ SMS
- D: A watering hole compromises a site the target is expected to visit; this scenario describes a direct SMS lure. / Watering hole ทำให้เว็บไซต์ที่เป้าหมายมักเข้าใช้ติดอันตราย แต่โจทย์เป็นข้อความ SMS หลอกโดยตรง

**Tip:** Classify the delivery channel separately from what the fraudulent site asks for. / จำแนกช่องทางส่งแยกจากข้อมูลที่เว็บไซต์ปลอมร้องขอ

## Q641 — Spear phishing targeting

Objective 2.3; medium; refined-existing; source sections 15.

A fraudulent email addresses a procurement employee by name and refers to a genuine bid they are handling. What is the PRIMARY feature distinguishing spear phishing from bulk phishing?

อีเมลหลอกระบุชื่อพนักงานจัดซื้อและอ้างงานเสนอราคาจริงที่กำลังดูแล ลักษณะหลักใดแยก Spear phishing ออกจาก Bulk phishing?

A. It must include a malicious attachment — ต้องมีไฟล์แนบอันตราย
B. It must impersonate a senior executive — ต้องแอบอ้างผู้บริหารระดับสูง
C. It uses a different email transport protocol — ใช้โพรโทคอลรับส่งอีเมลต่างออกไป
D. It tailors the lure to a particular person or organization — ปรับข้อความหลอกให้ตรงบุคคลหรือองค์กรเฉพาะ

**Answer: D**

- A: Targeted phishing can use links, attachments, or requests without either. / Phishing เจาะจงใช้ลิงก์ ไฟล์แนบ หรือคำขอที่ไม่มีทั้งสองอย่างก็ได้
- B: The impersonated identity need not be an executive for an attack to be targeted. / ตัวตนที่แอบอ้างไม่จำเป็นต้องเป็นผู้บริหารจึงจะเป็นการเจาะจง
- C: The distinction concerns targeting and context, not a separate email protocol. / ความต่างอยู่ที่เป้าหมายและบริบท ไม่ใช่โพรโทคอลอีเมลต่างชนิด
- D: Spear phishing uses target-specific context instead of a broadly generic lure. / Spear phishing ใช้บริบทเฉพาะเป้าหมายแทนข้อความหลอกทั่วไปที่ส่งเป็นวงกว้าง

**Tip:** Personalized context increases credibility but does not establish authenticity. / บริบทเฉพาะตัวเพิ่มความน่าเชื่อแต่ไม่ได้ยืนยันว่าเป็นของจริง

## Q642 — Pretexting

Objective 2.3; easy; refined-existing; source sections 14, 15.

An intruder presents a fake maintenance order and claims an urgent inspection requires access to a restricted room. Which technique is the fabricated maintenance story?

ผู้บุกรุกแสดงใบงานซ่อมปลอมและอ้างว่าต้องตรวจเร่งด่วนในห้องจำกัดสิทธิ์ เรื่องแต่งเกี่ยวกับการซ่อมบำรุงนี้เป็นเทคนิคใด?

A. Pretexting — Pretexting
B. Tailgating — Tailgating
C. Baiting — Baiting
D. Shoulder surfing — Shoulder surfing

**Answer: A**

- A: Pretexting creates a false situation or identity to make the request appear legitimate. / Pretexting สร้างสถานการณ์หรือตัวตนปลอมให้คำขอดูชอบธรรม
- B: Tailgating involves following an authorized person through an access point; that behavior is not described. / Tailgating คือการตามผู้มีสิทธิ์ผ่านจุดเข้าออก ซึ่งโจทย์ไม่ได้บรรยาย
- C: Baiting offers an enticing item or benefit; the stated mechanism is a fabricated inspection story. / Baiting ใช้สิ่งล่อใจหรือผลประโยชน์ แต่กลไกที่ระบุคือเรื่องตรวจงานที่แต่งขึ้น
- D: Shoulder surfing observes someone’s information or input rather than inventing an access justification. / Shoulder surfing แอบดูข้อมูลหรือสิ่งที่ผู้อื่นกรอก ไม่ใช่แต่งเหตุผลขอเข้าพื้นที่

**Tip:** Identify the deception mechanism, not only the location where it happens. / ระบุกลไกหลอกลวง ไม่ดูเพียงสถานที่ที่เกิดเหตุ

## Q643 — Unique passwords and password managers

Objective 2.3; medium; refined-existing; source sections 16.

An employee reuses a password for a personal service and the corporate VPN. The personal service leaks it. Which practice BEST prevents that leaked password from also unlocking the VPN?

พนักงานใช้รหัสผ่านเดียวกันกับบริการส่วนตัวและ VPN องค์กร บริการส่วนตัวทำรหัสผ่านรั่ว แนวปฏิบัติใดป้องกันรหัสที่รั่วไปเปิด VPN ได้เหมาะสมที่สุด?

A. Use a longer version of the same password on both accounts — ใช้รหัสผ่านเดิมที่ยาวขึ้นเหมือนกันทั้งสองบัญชี
B. Use unique passwords stored in an approved password manager — ใช้รหัสผ่านไม่ซ้ำกันและเก็บใน Password manager ที่อนุมัติ
C. Change both accounts to the same new password every month — เปลี่ยนทั้งสองบัญชีเป็นรหัสใหม่เดียวกันทุกเดือน
D. Save the shared password in a private browser bookmark — เก็บรหัสผ่านร่วมไว้ในบุ๊กมาร์กส่วนตัว

**Answer: B**

- A: A longer reused password still exposes both accounts if one service leaks it. / รหัสผ่านที่ยาวขึ้นแต่ใช้ซ้ำยังทำให้ทั้งสองบัญชีเสี่ยงเมื่อบริการหนึ่งรั่ว
- B: Unique credentials prevent a password leaked by one service from being the valid password at the other. / ข้อมูลรับรองไม่ซ้ำทำให้รหัสที่รั่วจากบริการหนึ่งไม่ใช่รหัสที่ใช้ได้กับอีกบริการ
- C: Scheduled changes do not remove the risk created by reuse between changes. / การเปลี่ยนตามรอบไม่ขจัดความเสี่ยงจากการใช้ซ้ำระหว่างรอบ
- D: Changing storage location does not make the two account passwords independent. / การเปลี่ยนที่เก็บไม่ทำให้รหัสผ่านสองบัญชีเป็นอิสระ

**Tip:** Password length and password uniqueness solve different problems. / ความยาวรหัสผ่านกับการไม่ใช้ซ้ำแก้ปัญหาคนละด้าน

## Q644 — AI-specific KRI

Objective 2.4; medium; refined-existing; source sections 19.

A critical AI service depends on approved datasets and configurations. Management wants early warning of recovery exposure before an outage. Which metric BEST serves this risk-monitoring purpose?

บริการ AI สำคัญพึ่งพาชุดข้อมูลและค่าตั้งที่อนุมัติ ผู้บริหารต้องการสัญญาณเตือนความเสี่ยงกู้คืนก่อนเกิดระบบหยุด ตัวชี้วัดใดตรงจุดประสงค์เฝ้าระวังความเสี่ยงนี้ที่สุด?

A. Number of AI user requests completed last month — จำนวนคำขอผู้ใช้ AI ที่สำเร็จเดือนก่อน
B. Total hours spent writing AI governance reports — ชั่วโมงรวมที่ใช้เขียนรายงานกำกับดูแล AI
C. Percentage of critical AI services without a current successful restore test — ร้อยละบริการ AI สำคัญที่ไม่มีผลทดสอบกู้คืนสำเร็จที่ยังเป็นปัจจุบัน
D. Total AI-related outage costs paid last year — ค่าใช้จ่ายจาก AI หยุดบริการที่จ่ายในปีก่อน

**Answer: C**

- A: Usage volume does not directly reveal gaps in recovery readiness. / ปริมาณใช้งานไม่แสดงช่องว่างความพร้อมกู้คืนโดยตรง
- B: Reporting effort is an activity count rather than evidence of recovery exposure. / เวลาทำรายงานเป็นจำนวนกิจกรรม ไม่ใช่หลักฐานการเปิดรับความเสี่ยงกู้คืน
- C: Missing tested recovery capability signals exposure before an outage; it does not by itself predict a specific failure. / การไม่มีความสามารถกู้คืนที่ผ่านทดสอบเป็นสัญญาณเสี่ยงก่อนระบบหยุด แต่ไม่ได้ทำนายเหตุเสียหายเฉพาะด้วยตัวมันเอง
- D: Historical losses describe realized impact rather than the requested current recovery exposure. / ความเสียหายย้อนหลังบอกผลที่เกิดแล้ว ไม่ใช่การเปิดรับความเสี่ยงกู้คืนปัจจุบันที่ถาม

**Tip:** Tie an AI indicator to a concrete business risk rather than treating AI activity as effectiveness. / ผูกตัวชี้วัด AI กับความเสี่ยงธุรกิจที่ชัด ไม่ถือกิจกรรม AI ว่าเป็นประสิทธิผล

## Q645 — Dashboard versus scorecard

Objective 2.4; easy; refined-existing; source sections 21, 22.

One team needs a live view of active alerts. Another needs monthly results compared with agreed targets. Which pair of formats is MOST appropriate, respectively?

ทีมหนึ่งต้องการภาพแจ้งเตือนที่กำลังเกิดแบบสด อีกทีมต้องการผลรายเดือนเทียบเป้าหมายที่ตกลงไว้ รูปแบบคู่ใดเหมาะสมที่สุดตามลำดับ?

A. Annual report; incident timeline — รายงานประจำปี; ลำดับเวลาเหตุการณ์
B. Policy register; recovery runbook — ทะเบียนนโยบาย; คู่มือกู้คืน
C. Monthly scorecard; live dashboard — Scorecard รายเดือน; Dashboard แบบสด
D. Live dashboard; monthly scorecard — Dashboard แบบสด; Scorecard รายเดือน

**Answer: D**

- A: An annual report is not a live alert view, and an incident timeline is not monthly target comparison. / รายงานประจำปีไม่ใช่ภาพแจ้งเตือนสด ส่วนลำดับเหตุไม่ใช่ผลรายเดือนเทียบเป้า
- B: These support policy administration and recovery procedures rather than the two requested views. / สิ่งเหล่านี้สนับสนุนงานนโยบายและขั้นตอนกู้คืน ไม่ใช่ภาพข้อมูลสองแบบที่ขอ
- C: This reverses the requested live monitoring and periodic target comparison. / ตัวเลือกนี้สลับความต้องการเฝ้าระวังสดกับเปรียบเทียบเป้าหมายเป็นรอบ
- D: A live dashboard supports current monitoring; a scorecard summarizes results against agreed targets. / Dashboard แบบสดช่วยเฝ้าระวังปัจจุบัน ส่วน Scorecard สรุปผลเทียบเป้าหมายที่ตกลง

**Tip:** Formats can overlap; select them for the information and timing explicitly requested. / รูปแบบอาจทับซ้อนกันได้ ให้เลือกตามข้อมูลและจังหวะเวลาที่ระบุ

## Q646 — Behavioral reporting metric

Objective 2.4; medium; refined-existing; source sections 17, 18.

A security team wants to observe whether employees report suspicious messages during phishing simulations. Which metric BEST measures that behavior?

ทีมความปลอดภัยต้องการสังเกตว่าพนักงานรายงานข้อความน่าสงสัยระหว่างจำลอง Phishing หรือไม่ ตัวชี้วัดใดวัดพฤติกรรมนี้ได้เหมาะสมที่สุด?

A. The proportion of delivered simulation messages reported, with reporting time — สัดส่วนข้อความจำลองที่ส่งถึงและถูกรายงาน พร้อมเวลาที่ใช้รายงาน
B. The percentage completing the annual awareness module — ร้อยละผู้เรียนหลักสูตร Awareness ประจำปีครบ
C. The number of malicious messages blocked by the email gateway — จำนวนข้อความอันตรายที่ Email gateway บล็อก
D. The average score on a quiz about phishing definitions — คะแนนเฉลี่ยแบบทดสอบคำจำกัดความ Phishing

**Answer: A**

- A: Reporting rate and time directly observe the requested response during the simulation; repeated comparable tests are needed to assess a trend. / อัตราและเวลารายงานสังเกตการตอบสนองที่ถามระหว่างจำลองโดยตรง ต้องทดสอบซ้ำที่เทียบกันได้จึงประเมินแนวโน้ม
- B: Completion measures participation, not the requested reporting behavior. / การเรียนครบวัดการเข้าร่วม ไม่ใช่พฤติกรรมรายงานที่ถาม
- C: Gateway blocks measure filtering activity, not employee reporting. / การบล็อกของ Gateway วัดกิจกรรมกรอง ไม่ใช่การรายงานของพนักงาน
- D: A knowledge score does not directly observe reporting behavior in the simulation. / คะแนนความรู้ไม่ได้สังเกตพฤติกรรมรายงานในการจำลองโดยตรง

**Tip:** Define the observed behavior and its population before choosing a measure. / กำหนดพฤติกรรมที่สังเกตและประชากรที่วัดก่อนเลือกตัวชี้วัด

## Q1065 — Comparable denominators

Objective 2.4; hard; refined-existing; source sections 18.3.

On-time remediation rises from 80% to 95%. June counted all findings due that month; July counted only closed findings, excluding overdue open items. What should the analyst do FIRST before concluding that performance improved?

การแก้ไขทันกำหนดเพิ่มจาก 80% เป็น 95% มิถุนายนรวมข้อค้นพบทั้งหมดที่ครบกำหนดในเดือนนั้น แต่กรกฎาคมนับเฉพาะที่ปิดแล้วโดยตัดรายการเปิดเกินกำหนด ก่อนสรุปว่าผลงานดีขึ้น นักวิเคราะห์ควรทำอะไรเป็นอันดับแรก?

A. Compare the number of closed findings in each month — เปรียบเทียบจำนวนข้อค้นพบที่ปิดในแต่ละเดือน
B. Check whether both months used the same performance target — ตรวจว่าทั้งสองเดือนใช้เป้าหมายผลงานเดียวกันหรือไม่
C. Recalculate both months using the same due-in-month inclusion rule — คำนวณทั้งสองเดือนใหม่ด้วยเกณฑ์เดียวกันคือรวมรายการที่ครบกำหนดในเดือนนั้น
D. Add another month of results using July’s method — เพิ่มผลอีกเดือนโดยใช้วิธีของกรกฎาคม

**Answer: C**

- A: Closed counts still omit the due population and unresolved overdue items. / จำนวนที่ปิดยังไม่รวมประชากรที่ครบกำหนดและรายการค้างเกินกำหนด
- B: Targets matter, but matching them does not fix the changed inclusion rule. / เป้าหมายมีความสำคัญ แต่ทำให้ตรงกันไม่ได้แก้เกณฑ์รวมรายการที่เปลี่ยน
- C: Comparable inclusion rules are needed because July excluded overdue open findings that count as missed deadlines. / ต้องใช้เกณฑ์รวมที่เทียบกันได้ เพราะกรกฎาคมตัดรายการเปิดที่เกินกำหนดซึ่งถือว่าไม่ทันเวลาออก
- D: More observations do not repair the inconsistent June-to-July comparison. / ข้อมูลเพิ่มไม่แก้การเปรียบเทียบมิถุนายนกับกรกฎาคมที่ใช้เกณฑ์ต่างกัน

**Tip:** Check definitions and denominators before celebrating an apparent improvement. / ตรวจนิยามและตัวส่วนก่อนสรุปว่าตัวเลขที่ดีขึ้นหมายถึงผลงานดีขึ้น

## Q1464 — GRC tool capabilities

Objective 2.1; medium; new-coverage; source sections 4.

Teams keep separate policy versions, control evidence, and audit findings. Which GRC tool capability would BEST reduce inconsistent records and repeated evidence requests?

แต่ละทีมเก็บรุ่นนโยบาย หลักฐานมาตรการควบคุม และข้อค้นพบ Audit แยกกัน ความสามารถใดของเครื่องมือ GRC ช่วยลดข้อมูลไม่ตรงกันและการขอหลักฐานซ้ำได้เหมาะสมที่สุด?

A. Link approved policies, controls, evidence, and findings in a shared workflow — เชื่อมนโยบายที่อนุมัติ Controls หลักฐาน และข้อค้นพบในกระบวนงานร่วมกัน
B. Create a separate evidence repository for each audit team — สร้างคลังหลักฐานแยกสำหรับแต่ละทีม Audit
C. Automate reminder emails without changing record ownership — ส่งอีเมลเตือนอัตโนมัติโดยไม่ปรับเจ้าของข้อมูล
D. Collect policy acknowledgments without linking controls or evidence — เก็บการรับทราบนโยบายโดยไม่เชื่อม Controls หรือหลักฐาน

**Answer: A**

- A: A shared linked workflow supports policy, control, compliance, and audit tracking with reusable evidence. / กระบวนงานที่เชื่อมข้อมูลร่วมกันช่วยติดตามนโยบาย Controls Compliance และ Audit พร้อมนำหลักฐานกลับมาใช้ได้
- B: Separate repositories can preserve conflicting versions and duplicate requests. / คลังแยกอาจคงปัญหารุ่นข้อมูลขัดกันและการขอซ้ำ
- C: Reminders may improve timeliness but do not reconcile conflicting records. / การเตือนช่วยเรื่องเวลาแต่ไม่แก้ข้อมูลที่ขัดกัน
- D: Acknowledgments cover only part of the policy process and leave the evidence gaps. / การรับทราบครอบคลุมเพียงบางส่วนของงานนโยบายและยังมีช่องว่างหลักฐาน

**Tip:** Choose the capability that addresses the stated coordination problem. / เลือกความสามารถที่แก้ปัญหาการประสานข้อมูลตามโจทย์

## Q1465 — Risk register lifecycle

Objective 2.1; medium; new-coverage; source sections 5.1, 5.2.

A supplier outage risk has been assessed and assigned an owner. The owner approves mitigation with a due date. What should the analyst do NEXT to keep the risk register useful?

ความเสี่ยงคู่ค้าหยุดบริการได้รับการประเมินและมอบหมายเจ้าของแล้ว เจ้าของอนุมัติการลดความเสี่ยงพร้อมวันครบกำหนด นักวิเคราะห์ควรทำอะไรต่อไปเพื่อให้ Risk register ใช้งานได้จริง?

A. Close the entry because a treatment has been approved — ปิดรายการเพราะอนุมัติแนวทางจัดการแล้ว
B. Record the treatment, due date, and status, then schedule follow-up — บันทึกแนวทางจัดการ วันครบกำหนด และสถานะ แล้วนัดติดตามผล
C. Replace the risk description with the supplier’s contract number — แทนคำอธิบายความเสี่ยงด้วยเลขสัญญาคู่ค้า
D. Lower the recorded impact before any mitigation is implemented — ลดผลกระทบที่บันทึกก่อนดำเนินมาตรการ

**Answer: B**

- A: Approval is not evidence that mitigation has been implemented or has worked. / การอนุมัติไม่ใช่หลักฐานว่าดำเนินมาตรการแล้วหรือได้ผล
- B: The register should track the decision through implementation and later reassessment of remaining risk. / ทะเบียนควรติดตามการตัดสินใจจนดำเนินการและประเมินความเสี่ยงคงเหลือภายหลัง
- C: A contract reference can be added but should not remove the description needed to understand the risk. / เพิ่มเลขสัญญาอ้างอิงได้แต่ไม่ควรลบคำอธิบายที่ใช้เข้าใจความเสี่ยง
- D: Planned treatment alone does not demonstrate that current impact has decreased. / แผนจัดการเพียงอย่างเดียวไม่ได้ยืนยันว่าผลกระทบปัจจุบันลดลง

**Tip:** A risk register tracks ownership, treatment, status, and review; it is not a one-time list. / Risk register ติดตามเจ้าของ การจัดการ สถานะ และการทบทวน ไม่ใช่รายการที่ทำครั้งเดียว

## Q1466 — Governance versus management and COBIT

Objective 2.1; medium; new-coverage; source sections 2, 3.

A board sets technology risk expectations; managers implement processes and report results. The organization wants a framework covering both enterprise technology governance and management. Which is MOST directly aligned?

คณะกรรมการกำหนดความคาดหวังด้านความเสี่ยงเทคโนโลยี ผู้จัดการนำกระบวนการไปใช้และรายงานผล องค์กรต้องการกรอบที่ครอบคลุมทั้งการกำกับดูแลและการบริหารเทคโนโลยีองค์กร ข้อใดตรงที่สุด?

A. NIST SP 800-30 — NIST SP 800-30
B. ISO/IEC 27001 — ISO/IEC 27001
C. COBIT — COBIT
D. NIST SP 800-34 — NIST SP 800-34

**Answer: C**

- A: Risk assessment guidance is narrower than enterprise technology governance and management. / แนวทางประเมินความเสี่ยงมีขอบเขตแคบกว่าการกำกับดูแลและบริหารเทคโนโลยีองค์กร
- B: An ISMS standard is useful for information security but is not the most direct match for this broader enterprise technology framework request. / มาตรฐาน ISMS มีประโยชน์ด้านความปลอดภัยสารสนเทศ แต่ไม่ตรงที่สุดกับคำขอกรอบเทคโนโลยีองค์กรที่กว้างกว่านี้
- C: COBIT addresses governance and management of enterprise information and technology, matching both roles in the scenario. / COBIT ครอบคลุมการกำกับดูแลและการบริหารสารสนเทศและเทคโนโลยีองค์กร ตรงกับทั้งสองบทบาทในโจทย์
- D: Contingency planning guidance covers a narrower resilience concern. / แนวทางวางแผนฉุกเฉินครอบคลุมด้านความพร้อมต่อการหยุดชะงักที่แคบกว่า

**Tip:** Match the requested scope to the framework’s purpose, not just its familiarity. / จับคู่ขอบเขตที่ต้องการกับจุดประสงค์ของกรอบ ไม่เลือกเพียงเพราะชื่อคุ้นเคย

## Q1467 — Shared supplier dependency

Objective 2.2; hard; new-coverage; source sections 6, 7.

Two network providers use the same cable duct into the office. A construction cut disconnects both links. Which change would BEST address this specific continuity weakness?

ผู้ให้บริการเครือข่ายสองรายใช้ท่อสายเดียวกันเข้าสำนักงาน งานก่อสร้างตัดสายจนทั้งสองลิงก์ใช้ไม่ได้ การเปลี่ยนใดแก้จุดอ่อนความต่อเนื่องนี้ได้เหมาะสมที่สุด?

A. Enable automatic switching between the existing two links — เปิดสลับอัตโนมัติระหว่างสองลิงก์เดิม
B. Negotiate a higher contractual availability commitment from each provider — เจรจาข้อผูกพันความพร้อมให้บริการที่สูงขึ้นกับผู้ให้บริการแต่ละราย
C. Install an additional router on the same incoming links — เพิ่มเราเตอร์บนลิงก์ขาเข้าเดิม
D. Verify and test an alternate link using an independent physical route — ตรวจยืนยันและทดสอบลิงก์สำรองที่ใช้เส้นทางกายภาพอิสระ

**Answer: D**

- A: Automatic switching cannot restore connectivity when both routes are cut in the same duct. / การสลับอัตโนมัติไม่คืนการเชื่อมต่อเมื่อทั้งสองเส้นทางถูกตัดในท่อเดียวกัน
- B: A stronger contract may support remedies but does not itself remove the shared physical route. / สัญญาที่เข้มขึ้นอาจช่วยเรื่องการเยียวยา แต่ไม่ขจัดเส้นทางกายภาพร่วมด้วยตัวมันเอง
- C: A spare router does not restore links cut in the common duct. / เราเตอร์สำรองไม่ทำให้ลิงก์ที่ถูกตัดในท่อร่วมกลับมา
- D: Independent routing addresses the common-cause failure demonstrated by the shared duct. / เส้นทางอิสระแก้การเสียหายจากสาเหตุร่วมที่ท่อเดียวแสดงให้เห็น

**Tip:** Two suppliers do not provide independent resilience if they share a critical dependency. / คู่ค้าสองรายไม่ได้ให้ความทนทานอิสระหากยังพึ่งพาจุดสำคัญร่วมกัน

## Q1468 — BCP people communication and workarounds

Objective 2.2; medium; new-coverage; source sections 6, 7.

An evacuation leaves customer-service staff unable to enter their office. IT systems remain available. Which documented arrangement would MOST directly help continue customer service?

การอพยพทำให้พนักงานบริการลูกค้าเข้าสำนักงานไม่ได้ แต่ระบบ IT ยังใช้ได้ ข้อตกลงที่บันทึกไว้แบบใดช่วยให้บริการลูกค้าต่อได้ตรงที่สุด?

A. A BCP with activation authority, contacts, alternate staff and work locations — BCP ที่ระบุผู้มีอำนาจเปิดใช้ ผู้ติดต่อ บุคลากรและสถานที่ทำงานสำรอง
B. A server restoration runbook with database recovery commands — คู่มือกู้เซิร์ฟเวอร์พร้อมคำสั่งกู้ฐานข้อมูล
C. An asset inventory listing office equipment serial numbers — ทะเบียนทรัพย์สินที่ระบุเลขเครื่องอุปกรณ์สำนักงาน
D. An annual audit schedule for customer-service controls — ตารางตรวจ Audit ประจำปีของ Controls ฝ่ายบริการลูกค้า

**Answer: A**

- A: The problem is operational access and staffing, so the continuity plan needs coordinated people, communication, and location alternatives. / ปัญหาคือการเข้าถึงที่ทำงานและบุคลากร แผนจึงต้องประสานคน การสื่อสาร และสถานที่ทางเลือก
- B: The scenario says IT systems remain available; rebuilding them does not resolve displaced staff. / โจทย์ระบุว่าระบบ IT ยังใช้ได้ การสร้างระบบใหม่ไม่แก้พนักงานเข้าอาคารไม่ได้
- C: Inventory supports planning but does not itself direct the service continuity response. / ทะเบียนช่วยวางแผนแต่ไม่ได้สั่งการตอบสนองให้บริการต่อด้วยตัวมันเอง
- D: A future audit schedule does not provide an immediate operating arrangement. / ตาราง Audit ในอนาคตไม่ให้วิธีดำเนินงานทันที

**Tip:** Continuity can require people and communication alternatives even when IT is healthy. / ความต่อเนื่องอาจต้องมีคนและช่องทางสื่อสารสำรองแม้ IT ยังปกติ

## Q1469 — AI service recovery assets

Objective 2.2; medium; new-coverage; source sections 9.4.

An AI service needs its approved model configuration and business dataset to operate. The recovery plan backs up application code only. What addition is REQUIRED to address the stated recovery gap?

บริการ AI ต้องใช้ค่าตั้งโมเดลที่อนุมัติและชุดข้อมูลธุรกิจจึงทำงานได้ แต่แผนกู้คืนสำรองเฉพาะโค้ดแอปพลิเคชัน จำเป็นต้องเพิ่มอะไรเพื่อแก้ช่องว่างกู้คืนที่ระบุ?

A. More frequent copies of the same application code — สำรองโค้ดแอปพลิเคชันเดิมให้ถี่ขึ้น
B. Protected, version-matched backups of the configuration and dataset, with restore tests — ข้อมูลสำรองค่าตั้งและชุดข้อมูลที่ป้องกันและจับคู่รุ่นถูกต้อง พร้อมทดสอบกู้คืน
C. A screenshot of the AI service’s current dashboard — ภาพหน้าจอ Dashboard ปัจจุบันของบริการ AI
D. A list of successful user requests from the previous month — รายการคำขอผู้ใช้ที่สำเร็จในเดือนก่อน

**Answer: B**

- A: More copies of code still omit the required configuration and dataset. / สำเนาโค้ดที่เพิ่มยังขาดค่าตั้งและชุดข้อมูลที่ต้องใช้
- B: Recovery must cover the dependent assets needed to operate the service, and restoration should be tested. / การกู้คืนต้องครอบคลุมทรัพย์สินที่บริการพึ่งพาเพื่อทำงาน และควรทดสอบการกู้คืน
- C: A screenshot documents appearance but cannot reconstruct the operating assets. / ภาพหน้าจอบันทึกหน้าตาแต่ไม่สร้างทรัพย์สินที่ใช้ทำงานกลับมา
- D: A request list does not substitute for the model configuration and business dataset. / รายการคำขอไม่ทดแทนค่าตั้งโมเดลและชุดข้อมูลธุรกิจ

**Tip:** Back up the service’s required assets and dependencies, not only its application files. / สำรองทรัพย์สินและสิ่งที่บริการต้องพึ่งพา ไม่ใช่เฉพาะไฟล์แอปพลิเคชัน

## Q1470 — Model drift and continuity

Objective 2.2; medium; new-coverage; source sections 6, 7, 8.

An AI routing service remains online, but changing operating conditions reduce its accuracy below the approved threshold. Delays threaten critical deliveries. What SHOULD the continuity team do?

บริการ AI จัดเส้นทางยังออนไลน์ แต่สภาพการทำงานที่เปลี่ยนทำให้ความแม่นยำต่ำกว่าเกณฑ์ที่อนุมัติ ความล่าช้ากำลังกระทบการส่งของสำคัญ ทีมความต่อเนื่องควรทำอะไร?

A. Wait for the service to become completely unavailable — รอจนบริการใช้ไม่ได้ทั้งหมด
B. Report only the uptime percentage as proof of continuity — รายงานเฉพาะร้อยละ Uptime เพื่อยืนยันความต่อเนื่อง
C. Use the approved routing fallback and coordinate investigation of the degradation — ใช้วิธีจัดเส้นทางสำรองที่อนุมัติและประสานตรวจหาสาเหตุผลลัพธ์ด้อยลง
D. Restore application code without checking configuration or data changes — กู้โค้ดแอปพลิเคชันโดยไม่ตรวจการเปลี่ยนค่าตั้งหรือข้อมูล

**Answer: C**

- A: Critical operations can be disrupted by poor outputs even when a service is online. / งานสำคัญหยุดชะงักจากผลลัพธ์ที่ด้อยลงได้แม้บริการยังออนไลน์
- B: Uptime does not capture the degraded accuracy that is harming deliveries. / Uptime ไม่ครอบคลุมความแม่นยำที่ลดลงจนกระทบการส่งของ
- C: A fallback sustains the business process while the team investigates possible drift and other causes; uptime alone is insufficient. / วิธีสำรองรักษากระบวนงานระหว่างตรวจ Model drift หรือสาเหตุอื่น ความพร้อมออนไลน์อย่างเดียวไม่เพียงพอ
- D: Code restoration alone may not address the cause of degraded model performance. / กู้โค้ดอย่างเดียวอาจไม่แก้สาเหตุที่ประสิทธิภาพโมเดลด้อยลง

**Tip:** Business continuity concerns usable service outcomes as well as technical availability. / ความต่อเนื่องคำนึงถึงผลบริการที่ใช้งานได้จริงควบคู่กับความพร้อมทางเทคนิค

## Q1471 — Stored credentials and phishing resistance

Objective 2.3; medium; new-coverage; source sections 16.

An organization wants to reduce both damage from a stolen password database and phishing-based account takeover. Which combination MOST directly addresses these two concerns?

องค์กรต้องการลดทั้งความเสียหายจากฐานข้อมูลรหัสผ่านถูกขโมยและการยึดบัญชีผ่าน Phishing มาตรการคู่ใดตอบสองปัญหานี้ได้ตรงที่สุด?

A. Encrypt network traffic and require longer passwords — เข้ารหัสการรับส่งข้อมูลและกำหนดรหัสผ่านยาวขึ้น
B. Hide usernames and send login codes by SMS — ซ่อนชื่อผู้ใช้และส่งรหัสเข้าสู่ระบบทาง SMS
C. Store salted password hashes and offer phishing-resistant authentication — เก็บแฮชรหัสผ่านที่ใส่ Salt และใช้การยืนยันตัวตนที่ต้าน Phishing
D. Restrict login hours and require quarterly password changes — จำกัดเวลาเข้าสู่ระบบและบังคับเปลี่ยนรหัสผ่านรายไตรมาส

**Answer: C**

- A: These measures help other threats but do not directly specify protected password verification storage or phishing-resistant authentication. / มาตรการเหล่านี้ช่วยภัยอื่นแต่ไม่ได้ระบุการเก็บข้อมูลตรวจรหัสผ่านที่ป้องกันหรือการยืนยันตัวตนต้าน Phishing โดยตรง
- B: Hidden usernames do not protect stolen password verifiers, and SMS codes can be phished. / การซ่อนชื่อผู้ใช้ไม่ป้องกันข้อมูลตรวจรหัสผ่านที่ถูกขโมย และรหัส SMS ถูกหลอกขอได้
- C: Proper password hashing with salts reduces exposure from verifier theft; phishing-resistant authentication addresses fraudulent login sites. / การแฮชรหัสผ่านพร้อม Salt อย่างเหมาะสมลดความเสียหายจากข้อมูลตรวจสอบถูกขโมย ส่วนการยืนยันตัวตนต้าน Phishing รับมือเว็บไซต์เข้าสู่ระบบปลอม
- D: These measures do not directly resolve the two specified weaknesses. / มาตรการเหล่านี้ไม่ได้แก้จุดอ่อนสองอย่างที่ระบุโดยตรง

**Tip:** Not every MFA method is phishing resistant; protect stored password verifiers as well. / MFA ไม่ได้ต้าน Phishing ทุกวิธี และต้องปกป้องข้อมูลที่ใช้ตรวจรหัสผ่านด้วย

## Q1472 — Deepfake and trusted verification

Objective 2.3; hard; new-coverage; source sections 14, 15.

A video caller resembling the CFO requests an urgent payment to a new account. Policy requires independent callback verification and finance approval. The employee pauses payment. What should happen NEXT, given possible AI impersonation?

ผู้โทรวิดีโอหน้าตาคล้าย CFO ขอให้โอนเงินด่วนไปบัญชีใหม่ นโยบายกำหนดให้โทรกลับตรวจสอบอย่างอิสระและขออนุมัติการเงิน พนักงานพักการโอนแล้ว เมื่ออาจเป็นการแอบอ้างด้วย AI ควรทำอะไรต่อ?

A. Ask the caller to send a photograph of their employee badge — ให้ผู้โทรส่งภาพบัตรพนักงาน
B. Call the number supplied in the video chat to confirm — โทรยืนยันตามหมายเลขที่ให้มาในวิดีโอแชต
C. Send a small test payment before requesting finance approval — ทดลองโอนเงินเล็กน้อยก่อนขออนุมัติการเงิน
D. Use a known directory number to verify, then follow finance approval and reporting rules — ใช้หมายเลขจากทะเบียนที่เชื่อถือได้ตรวจสอบ แล้วทำตามกฎอนุมัติการเงินและรายงาน

**Answer: D**

- A: Evidence supplied through the same unverified contact can also be fabricated or stolen. / หลักฐานจากผู้ติดต่อที่ยังไม่ยืนยันคนเดิมอาจถูกสร้างหรือขโมยมาได้
- B: An attacker-provided number is not an independent trusted verification channel. / หมายเลขที่ผู้โจมตีให้ไม่ใช่ช่องทางอิสระที่เชื่อถือได้
- C: A test transfer still bypasses the stated verification and approval requirements. / การทดลองโอนยังข้ามข้อกำหนดตรวจสอบและอนุมัติที่ระบุ
- D: Independent verification through a trusted contact route addresses possible synthetic identity; policy approvals still apply. / การตรวจผ่านช่องทางติดต่อที่เชื่อถือได้อย่างอิสระรับมือการปลอมตัวด้วยสื่อสังเคราะห์ และยังต้องอนุมัติตามนโยบาย

**Tip:** Realistic voice or video is not a substitute for an independently trusted channel. / เสียงหรือวิดีโอที่เหมือนจริงไม่ทดแทนช่องทางที่ตรวจสอบความน่าเชื่อถืออย่างอิสระ

## Q1473 — Evidence-qualified reporting and action

Objective 2.4; hard; new-coverage; source sections 19, 23.

Phishing reports double after a new reporting button is introduced. A draft executive report says attacks doubled. Which revision BEST supports a justified decision?

จำนวนรายงาน Phishing เพิ่มสองเท่าหลังเพิ่มปุ่มรายงาน ร่างรายงานผู้บริหารระบุว่าการโจมตีเพิ่มสองเท่า การแก้ไขใดสนับสนุนการตัดสินใจที่มีเหตุผลรองรับได้เหมาะสมที่สุด?

A. Keep the conclusion and add the report count as supporting evidence — คงข้อสรุปและเพิ่มจำนวนรายงานเป็นหลักฐาน
B. State the observed increase, note the reporting change, and recommend checking validated threat data — ระบุจำนวนที่เพิ่มจริง ชี้แจงการเปลี่ยนวิธีรายงาน และเสนอให้ตรวจข้อมูลภัยที่ยืนยันแล้ว
C. Conclude that employee awareness has doubled instead — สรุปว่าความตระหนักของพนักงานเพิ่มสองเท่าแทน
D. Remove the metric because reporting behavior changed — ลบตัวชี้วัดเพราะพฤติกรรมรายงานเปลี่ยน

**Answer: B**

- A: The count alone cannot separate increased attacks from easier or more frequent reporting. / จำนวนเพียงอย่างเดียวแยกการโจมตีเพิ่มออกจากการรายงานง่ายขึ้นหรือบ่อยขึ้นไม่ได้
- B: A qualified report separates observation from inference and proposes evidence collection before claiming attacks increased. / รายงานที่ระบุข้อจำกัดแยกสิ่งที่สังเกตจากข้ออนุมานและเสนอเก็บหลักฐานก่อนอ้างว่าการโจมตีเพิ่ม
- C: The observation also does not quantify a doubling in awareness. / สิ่งที่สังเกตไม่ได้วัดว่าความตระหนักเพิ่มเป็นสองเท่าเช่นกัน
- D: The metric can still be useful when its changed context and limitations are explained. / ตัวชี้วัดยังมีประโยชน์เมื่ออธิบายบริบทที่เปลี่ยนและข้อจำกัด

**Tip:** A useful report connects evidence, limitations, business implications, and next actions. / รายงานที่มีประโยชน์เชื่อมหลักฐาน ข้อจำกัด ผลทางธุรกิจ และสิ่งที่ควรทำต่อ
