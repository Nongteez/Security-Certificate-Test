# Final Domain 1 audit — Security Principles

**DOMAIN 1 — FINAL AUDIT COMPLETE · READY FOR HUMAN ACCEPTANCE**

ตรวจทั้ง 5 Objectives และ 24 Topics ใน Reading Note (Edit) เทียบ Original Reading Notes, `D1 sum.md`, `Domain 1.md`, บทบรรยาย Domain 1 และรายงานที่อ้างในแผนที่สาระ ตรวจคำศัพท์หมวดควบคุมกับโครงร่างสอบ 2026 และถ้อยคำจริยธรรมกับ ISC2 โดยตรง การปรับรอบนี้จำกัดที่จุดบกพร่องที่ตรวจพบ [แผนที่สาระ Domain 1](domain-1-coverage.md) · [ISC2 CC Exam Outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline) · [ISC2 Code of Ethics](https://www.isc2.org/Ethics)

## ผลตรวจ 24 หัวข้อ

| หัวข้อ | สาระที่ยืนยัน | คุณภาพการอธิบายและการแสดงผล | Chrome |
|---|---|---|---|
| 1.1.1 | InfoSec, Asset, Threat, Threat Actor, Vulnerability, Exploit, Impact, Risk, Control | ฐานข้อมูลลูกค้าเชื่อมภัย ช่องโหว่ ผลกระทบ และมาตรการ ภัยธรรมชาติไม่จำเป็นต้องมีผู้โจมตี | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-core-concepts-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-core-concepts-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-core-concepts-390-dark.png) |
| 1.1.2 | Confidentiality, Integrity, Availability และกรณี EHR | ผังสามเป้าหมายเท่าเทียมและ Load Balancer แยก Active/Standby ส่วน MFA ลดความเสี่ยงจากการสวมรอย | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-cia-triad-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-cia-triad-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-cia-triad-390-dark.png) |
| 1.1.3 | การกล่าวอ้างตัวตน การพิสูจน์ การกำหนดสิทธิ์และการบันทึก | ผังแสดงการบันทึกตลอดกระบวนการ ขยาย ACL/RBAC ที่จุดใช้ครั้งแรก | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-identification-authentication-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-identification-authentication-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-identification-authentication-390-dark.png) |
| 1.1.4 | Knowledge, Possession, Inherence, บริบท และตัวอย่างอุปกรณ์ | ตัวอย่าง Password/PIN ตรวจความเข้าใจว่าเป็นปัจจัยชนิดเดียวกัน รักษาภาพและเครดิตเดิม | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-mfa-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-mfa-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-mfa-390-dark.png) |
| 1.1.5 | นโยบาย สิทธิ์ บทบาท สองคำขอ และหลักฐาน | Alice/Bob มีผลแยกกัน แยกผล HTTP จาก Audit Log และระบุว่าเป็นตัวอย่างบางส่วน | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-authorization-accounting-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-authorization-accounting-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-authorization-accounting-390-dark.png) |
| 1.1.6 | Non-repudiation, Privacy, บทบาทข้อมูล และ Masking | แยกความลับจากความเป็นส่วนตัว เก็บบริบทข้อยกเว้น การเก็บรักษา และกรณี Call Center | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-privacy-data-protection-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-privacy-data-protection-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-privacy-data-protection-390-dark.png) |
| 1.1.7 | การตัดสินตามบริบท ประเมินต่อเนื่อง และการป้องกันหลายชั้น | แยกนโยบายอนุญาต/ปฏิเสธออกจากแนวทางหลายชั้น รักษาตารางมาตรการ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-zero-trust-defense-in-depth-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-zero-trust-defense-in-depth-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-zero-trust-defense-in-depth-390-dark.png) |
| 1.2.1 | Likelihood, Impact และเมทริกซ์ตัวอย่าง | ตรวจผลทั้ง 25 ช่อง มีระดับกำกับด้วยตัวอักษร และเกณฑ์แบ่งระดับเป็นสมมติฐาน | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-components-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-components-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-components-390-dark.png) |
| 1.2.2 | AV, EF, SLE, ARO, ALE, ค่าใช้จ่ายและประโยชน์สุทธิ | ตรวจหน่วย สูตร ผลลัพธ์ติดลบ กรณีสำรอง Snapshot และสัดส่วนกราฟ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-quantitative-risk-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-quantitative-risk-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-quantitative-risk-390-dark.png) |
| 1.2.3 | Identify, Assess, Treat, Monitor และรายงาน | ผังวนกลับจากติดตามผล ส่วนการสื่อสารเกิดตลอดรอบ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-lifecycle-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-lifecycle-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-lifecycle-390-dark.png) |
| 1.2.4 | Avoid, Mitigate, Transfer/Share, Accept | แยกสัญญาที่จัดสรรภาระจริงกับการลดความเสี่ยง การรับความเสี่ยงมีการอนุมัติ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-treatment-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-treatment-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-risk-treatment-390-dark.png) |
| 1.2.5 | Inherent/Residual Risk, Appetite และ Tolerance | แก้ฐานเทียบรหัสผ่าน/MFA และคงตัวอย่างเกณฑ์บริการ การเลือกวิธีจัดการและการทบทวน | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-inherent-residual-risk-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-inherent-residual-risk-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-inherent-residual-risk-390-dark.png) |
| 1.3.1 | Direction, Oversight, Accountability และกฎ Firewall | ผังบทบาทแยกทิศทางลงกับรายงานผลขึ้น ตารางกฎแสดงเงื่อนไขที่มีผลต่อการตัดสิน | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-governance-fundamentals-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-governance-fundamentals-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-governance-fundamentals-390-dark.png) |
| 1.3.2 | GDPR, HIPAA, PCI DSS และเงื่อนไขการใช้ | แยกกฎหมาย ระเบียบ และมาตรฐานตามสัญญา แบบเปิดคำอธิบายรักษาข้อเท็จจริงที่ต้องถามเพิ่ม | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-laws-regulations-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-laws-regulations-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-laws-regulations-390-dark.png) |
| 1.3.3 | NIST CSF, ISO/IEC 27001 และ CIS Controls | ผังแยกหกหน้าที่ออกจากวงจรระบบจัดการ และเทียบผลที่ทีมใช้ต่อของแต่ละแนวทาง | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-security-frameworks-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-security-frameworks-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-security-frameworks-390-dark.png) |
| 1.3.4 | Policy, Standard, Procedure, Guideline | เทียบข้อบังคับกับข้อแนะนำ ขั้นตอน Password Reset มีการลงมือก่อนบันทึกผล | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-document-hierarchy-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-document-hierarchy-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-document-hierarchy-390-dark.png) |
| 1.3.5 | Governance, Risk Management, Compliance | ผังเชื่อมหน้าที่กับเป้าหมายธุรกิจ การผ่านข้อประเมินยังต้องติดตามความเสี่ยงที่เหลือ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-grc-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-grc-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-grc-390-dark.png) |
| 1.4.1 | Technical, Administrative, Physical และงาน Managerial/Operational | ผังแยกหมวดทางการจากการแจกแจงในบทเรียน คงภาพประตู จุดควบคุมสถานที่ และเครดิต | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-control-categories-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-control-categories-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-control-categories-390-dark.png) |
| 1.4.2 | หน้าที่ควบคุม 7 แบบและเงื่อนไขทดแทน | ผังหน้าที่ไม่เรียงเป็นเหตุการณ์ Passive IDS รับสำเนา สิทธิ์ผ่าน VPN กับการส่ง Log แยกเส้นทาง | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-control-types-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-control-types-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-control-types-390-dark.png) |
| 1.4.3 | หมวด/หน้าที่แยกมิติ CCTV, ACL, Firewall และ IDS | เมทริกซ์และหลักฐานสมมติแยกการปฏิเสธจากการตรวจพบ คงการจำแนกปลายเปิดและแบบฝึกหกข้อ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-overlapping-controls-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-overlapping-controls-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-4-overlapping-controls-390-dark.png) |
| 1.5.1 | Integrity, Trustworthiness, Accountability และขอบเขตอำนาจ | บัญชีเปิดข้อมูลได้ทางเทคนิค แต่ใบงานของผู้ดูแลอนุมัติเฉพาะการบำรุงรักษา | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-code-of-conduct-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-code-of-conduct-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-code-of-conduct-390-dark.png) |
| 1.5.2 | DO / CHECK, ขั้นตอน และขอบเขตหลักฐาน | บันทึกสแกนและยืนยันผลเป็นตัวอย่างสมมติ ผลไม่พบระบุเฉพาะข้อค้นพบเดิมในขอบเขตที่ตรวจ | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-due-care-due-diligence-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-due-care-due-diligence-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-due-care-due-diligence-390-dark.png) |
| 1.5.3 | Preamble, Four Canons, SAPP และขอบเขตหน้าที่ | ถ้อยคำตรงกับ Code กรณีสมชาย มินตรา และน้ำประปาใช้ข้อเท็จจริงร่วมกับหน้าที่ ไม่ตัดสินจากลำดับเลข | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-isc2-ethics-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-isc2-ethics-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-isc2-ethics-390-dark.png) |
| 1.5.4 | 12 คู่คำ, 8 ข้อ, 23 คำใบ้ | ทบทวนทีละข้อจากความเข้าใจ คะแนนคำตอบแรก กรองคำใบ้สองภาษา และคงอยู่ใน Objective 1.5 | [สว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-distinctions-scenarios-light.png) · [มืด](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-distinctions-scenarios-dark.png) · [390](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-5-distinctions-scenarios-390-dark.png) |

## การแก้ที่มีหลักฐาน

- **1.1.2 และ 1.1.3** ลดถ้อยคำที่ฟังเหมือนรับประกันผลของ MFA และขยาย ACL/RBAC ก่อนนำไปใช้ในคำอธิบายสิทธิ์
- **1.1.5** ระบุว่า HTTP/1.1 403 เป็นข้อความบางส่วนเพื่อแสดงสถานะและเนื้อหา คง log และ HTTP ดิบทุกไบต์ในรั้วโค้ด อ้างข้อกำหนดการกำหนดขอบเขตข้อความเมื่อใช้เป็นตัวอย่างเต็ม [RFC 9112 Message Body Length](https://www.rfc-editor.org/rfc/rfc9112.html#section-6.3)
- **1.2.5** แยกสามจุดประเมิน ได้แก่ Inherent ก่อนพิจารณามาตรการ, Residual ขณะใช้รหัสผ่านอย่างเดียว และ Residual หลังเพิ่ม MFA การคุมด้วยรหัสผ่านอยู่ในฐานก่อนเพิ่ม MFA แต่เป็นมาตรการที่มีอยู่แล้ว [ก่อน](../../../../artifacts/reading-edit/domain-1/final-audit/before/topic-1-2-inherent-residual-risk-light.png) · [หลัง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-2-inherent-residual-risk-light.png)
- **1.3.4** เติมการตั้งรหัสผ่านใหม่เมื่อผ่านการยืนยัน ก่อนบันทึกผลในตัวอย่าง Password Reset คงการยืนยันตามขั้นตอนองค์กร [ก่อน](../../../../artifacts/reading-edit/domain-1/final-audit/before/topic-1-3-document-hierarchy-light.png) · [หลัง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-document-hierarchy-light.png)
- **จอแคบ** ข้อความ SVG ลดเหลือประมาณ 6.7–7.7px ที่ 320px และราว 8.9–11.5px ที่ 390px จึงใช้รูปแบบข้อความตาม breakpoint เดิมกับภาพที่วัดได้ต่ำกว่าเกณฑ์ใน 1.1–1.4 โดยคงความสัมพันธ์ หน่วย และเงื่อนไขสำคัญ ภาพและป้ายเดสก์ท็อปคงเดิม รูปแบบมือถือของ 1.5 ใช้แนวทางเดียวกันอยู่แล้ว [ก่อน](../../../../artifacts/reading-edit/domain-1/final-audit/before/topic-1-1-identification-authentication-390-dark.png) · [หลัง](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-1-identification-authentication-390-dark.png)
- **CLS** วัดพบการขยับของบทอ่านก่อน stylesheet พร้อม โดยมีการขยับจากบทความ 0.084 และแถบหัวข้อ/แอป 0.044 ในตัวอย่าง reload หนึ่งรอบ ตัวอ่านจึงรอ stylesheet ของตัวอ่านและแบบทบทวนพร้อมก่อนวาดหน้า พร้อมตรวจว่าเส้นทางเดิมยังเป็นเส้นทางที่ใช้งานอยู่ เพื่อไม่แสดงหน้าที่ถูกเปลี่ยนไปแล้ว รักษาการเปิด stylesheet เฉพาะ Reading Note (Edit)

## แบบฝึกและการคำนวณ

| กิจกรรม | สิ่งที่ตรวจ |
|---|---|
| 1.1.4 MFA · 1.3.4 ประเภทเอกสาร | แบบฝึกไทย 1 และ 4 ข้อ ไม่มีปุ่มแปลภาษาเกินความจำเป็น |
| 1.2.1 เมทริกซ์ · 1.2.2 ผลคำนวณ | เมทริกซ์เป็นตารางอ้างอิง 25 ช่องที่เลื่อนได้เมื่อจำเป็น ไม่มีตัวเลือกเปลี่ยนค่าหรือเครื่องคิดเลขแยกใน Domain 1 ตรวจคำนวณจากสูตรและใช้การเปิดผลเฉลยของโจทย์ ALE |
| 1.3.2 ขอบเขตข้อกำหนด · 1.4.3 กรณีประเภทมาตรการ | รักษาการเปิดคำอธิบายกรณีปลายเปิด รวมทั้งกรณีที่มีหลายหน้าที่ |
| 1.4.3 ตัวเลือกหกข้อ · 1.5.1 และ 1.5.3 กรณีจริยธรรม | ทดสอบอังกฤษและไทย เหตุผล คำตอบที่คงอยู่หลังเปลี่ยนภาษา และคืนค่าเริ่มต้นเมื่อ Reset |
| 1.5.4 Knowledge Review และ Cheat Sheet | คะแนนแรก ล็อกคำตอบ ทบทวนข้อผิด เริ่มใหม่ ค้นและกรองร่วมกันทั้ง 23 รายการ ปุ่มเปลี่ยนข้ออยู่ในแบบทบทวน |

ตรวจ SLE = AV × EF และ ALE = SLE × ARO จากตัวเลขที่ใช้จริงในบท ตัวอย่าง 10,000 × 0.50 = 5,000 USD/ครั้ง นำไปคูณ 2, 0.2 และ 0.5 ได้ 10,000, 1,000 และ 2,500 USD/ปี กรณี EF = 0 ให้ SLE = 0 และ EF = 100% ให้ SLE = AV ตราบใดที่ใช้โมเดลนี้ หาก ARO = 0 ผลตามแบบจำลองเป็นศูนย์ ส่วนกรณีร้านค้า 40,000 − 5,000 − 10,000 ได้ประโยชน์สุทธิ 25,000 USD/ปี กรณีต้นทุน 5,000 แต่ลดความเสียหายได้ 1,000 ให้ผลสุทธิ −4,000 USD/ปี เมทริกซ์อยู่ระหว่าง 1–25 โดยทดสอบทุกเซลล์ [ผลตรวจคำแปลและเมทริกซ์](../../../../artifacts/reading-edit/domain-1/final-audit/interaction/interaction.json) · [เฉลย ALE ใน Chrome](../../../../artifacts/reading-edit/domain-1/final-audit/interaction/ale-solution.png)

## วิธีตรวจภาพและการเข้าถึง

จับภาพต้นหัวข้อครบ 24 ในสองธีม แยกจับทุกภาพทางเทคนิคที่แสดง รวมคำบรรยายในระดับหัวข้อ ตรวจตัวอย่างพร้อมภาพจาก Chrome จริงในสภาวะอ่านปกติ ใช้เมทริกซ์จาก 1920, 1440, 1024, 768, 520, 430, 390, 375 และ 320 CSS px รวม desktop 1440 แบบเปิดและปิด sidebar ใช้คำถามและคำตอบพร้อมกันทั้งอังกฤษและไทย ตรวจ AX tree, ภาษาของตัวเลือก คำอธิบายเมื่อย้ายโฟกัส การแสดงสถานะด้วยข้อความร่วมกับสี การใช้ Escape และโฟกัสกลับจาก drawer ภาพหัวข้อด้านบนใช้ครอปเฉพาะช่วงเปิดและหลักฐานสำคัญ จึงมีภาพผังและบันทึกแยกสำหรับหัวข้อยาว

ไม่ทดสอบซูมจริง 200% ผ่านเมนูเบราว์เซอร์ เสียงโปรแกรมอ่านหน้าจอ หรือการสัมผัสบนอุปกรณ์จริง ผลที่รายงานเป็นการจำลองความกว้างและการสัมผัสด้วย Chrome การตรวจแบบทบทวนยังคงสถานะในรอบเปิดตัวอ่านตามที่ออกแบบไว้

## CLS และผลทดสอบซ้ำ

วัดด้วย PerformanceObserver ใน Chrome เก็บ layout shift จากต้นเอกสารจนหลังตัวอ่านพร้อมและฟอนต์พร้อมอีก 2 วินาที ใช้ session windows ตามเกณฑ์ CLS และตัดเฉพาะเหตุที่เบราว์เซอร์ทำเครื่องหมาย `hadRecentInput` เก็บเหตุทั้งหมดใน JSON ก่อนปรับพบค่าสูงสุด **0.13789** รอบสุดท้ายทั้ง 48 ตัวอย่างต่ำกว่า **0.1** ค่าสูงสุด **0.04905** และมัธยฐานรวม **0.01326** การวัด warm หลังปรับเปิด cache สำหรับทรัพยากรคงที่และ prime หน้าอ่านก่อนวัด ส่วนชุดวินิจฉัยก่อนปรับใช้เซิร์ฟเวอร์เดิมแบบ no-store ดังนั้นใช้ตัวเลขก่อนปรับเพื่อชี้อาการและแหล่งการขยับ [ชุดวินิจฉัยก่อนแก้](../../../../artifacts/reading-edit/domain-1/final-audit/performance-baseline/cls-samples.json) · [ชุดวัดหลังแก้](../../../../artifacts/reading-edit/domain-1/final-audit/performance-final/cls-samples.json)

| Theme | Width | Entry | Run 1 / 2 / 3 | Median | Worst |
|---|---:|---|---|---:|---:|
| light | 1440 | cold | 0.04886 / 0.04886 / 0.04886 | 0.04886 | 0.04886 |
| light | 1440 | warm | 0.02447 / 0.04873 / 0.04873 | 0.04873 | 0.04873 |
| light | 1440 | deep | 0.04886 / 0.04886 / 0.04886 | 0.04886 | 0.04886 |
| light | 1440 | reload | 0.04873 / 0.04873 / 0.04873 | 0.04873 | 0.04873 |
| light | 390 | cold | 0.00194 / 0.00188 / 0.00194 | 0.00194 | 0.00194 |
| light | 390 | warm | 0.00000 / 0.00000 / 0.00000 | 0.00000 | 0.00000 |
| light | 390 | deep | 0.00199 / 0.00188 / 0.00205 | 0.00199 | 0.00205 |
| light | 390 | reload | 0.00000 / 0.00000 / 0.00000 | 0.00000 | 0.00000 |
| dark | 1440 | cold | 0.04905 / 0.04897 / 0.04892 | 0.04897 | 0.04905 |
| dark | 1440 | warm | 0.04883 / 0.04883 / 0.04883 | 0.04883 | 0.04883 |
| dark | 1440 | deep | 0.04905 / 0.04900 / 0.04892 | 0.04900 | 0.04905 |
| dark | 1440 | reload | 0.04883 / 0.04883 / 0.04883 | 0.04883 | 0.04883 |
| dark | 390 | cold | 0.00194 / 0.00194 / 0.00205 | 0.00194 | 0.00205 |
| dark | 390 | warm | 0.00000 / 0.00000 / 0.00000 | 0.00000 | 0.00000 |
| dark | 390 | deep | 0.00194 / 0.00199 / 0.00188 | 0.00194 | 0.00199 |
| dark | 390 | reload | 0.00000 / 0.00000 / 0.00000 | 0.00000 | 0.00000 |

Chrome ตรวจผ่าน **100 สภาวะการจัดวางระดับ Objective** ครบ 24 หัวข้อ ไม่มีหน้าเลื่อนล้นแนวนอนหรือป้าย SVG ออกนอก viewBox ป้าย SVG ที่ยังแสดงจริงต่ำสุด 18.33px รูปแบบข้อความมือถือวัดได้อย่างน้อย 14px ครบ 36 ผัง ดู [ผังธีมสว่าง](../../../../artifacts/reading-edit/domain-1/final-audit/inspection-diagrams-light.png), [ผังธีมมืด](../../../../artifacts/reading-edit/domain-1/final-audit/inspection-diagrams-dark.png) และ [ผลวัดตัวอย่าง 1.1](../../../../artifacts/reading-edit/domain-1/final-audit/after/layout-1.1.json) คำบรรยายภาพ NIST CSF 2.0 ที่แสดง Markdown ดิบถูกเปลี่ยนเป็นลิงก์ที่อ่านและกดได้ [ภาพจอแคบหลังปรับ](../../../../artifacts/reading-edit/domain-1/final-audit/after/topic-1-3-security-frameworks-390-dark.png)

- แบบทบทวนผ่านครบ 32 ตัวเลือกและคะแนน 0, 1, 4, 7 และ 8 จาก 8 ตรวจการย้อนดูข้อผิด รีเซ็ต คำตอบเดิม และกรองคำใบ้ทั้งฉบับอังกฤษและไทย ผ่านคีย์บอร์ดและการสัมผัสจำลอง [ผลตรวจแบบทบทวน](../../../../artifacts/reading-edit/domain-1/final-audit/quiz/verification.json) · [เปิดคำแปลไทย](../../../../artifacts/reading-edit/domain-1/final-audit/interaction/review-thai-1440.png)
- แบบฝึกอังกฤษผ่าน 16 ข้อและคำแปล 64 ตัวเลือก คงลำดับและสถานะเมื่อเปิด/ปิดคำแปลทั้งก่อนและหลังตอบ แบบฝึกไทย 5 ข้อไม่มีปุ่มแปล Drawer เปิดและปิดพร้อมกลับไปยังปุ่มเดิมที่ 768, 520, 430, 390, 375 และ 320px
- การทดสอบรวมจาก working tree ผ่าน 23 มุมมอง, 128 หัวข้อ, 44 ทิศทาง และ 8 ทิศทางข้าม Domain รวมไปกลับระหว่าง Objective 1.5 กับ 2.1 การโหลดซ้ำ ลิงก์ตรง และ progress ฟอนต์ท้องถิ่นใช้ได้ในทั้งห้า Domain
- ชุด parser, loader, packaging และชุดตัวแทน Original Reading Notes ของ Domain 2/5 ผ่าน 33 รายการ ชุด persistence ผ่าน 20 รายการ ตรวจสัญญาและ hash ต้นฉบับทั้งห้า Domain และยืนยัน production build 252 ไฟล์ รหัสนำทาง Domain 1 ทั้ง 29 จุดและรั้วหลักฐานดิบ 5 ชุดตรงกับสำเนาก่อนเริ่มตรวจ
- [ผลตรวจอิสระ](domain-1-final-independent-review.md) ใช้หลักฐาน Chrome รอบปัจจุบันร่วมกับการเทียบสาระต้นฉบับ

## ไฟล์และการรักษางานร่วม

- `content/isc2-cc-2026/reading-edit/domain-1.md` ปรับความชัดเจนทางวิชาการ แก้ลิงก์ NIST ในคำบรรยายภาพ และเพิ่มรูปแบบมือถือใน 1.1–1.4
- `js/ui/renderer.js` รอ stylesheet เฉพาะการเข้าหน้า Edit เพื่อแก้ CLS ที่วัดซ้ำได้
- `tools/verify-reading-edit-browser.mjs`, `tools/fixtures/domain-1-final-audit.mjs` เส้นทางตรวจภาพ ความพร้อมก่อนแสดง และกิจกรรมแบบโต้ตอบ
- `docs/plans/isc2-cc-2026/reading-edit/domain-1-final-audit.md`, `domain-1-final-independent-review.md`, `domain-1-coverage.md`, `implementation-tracker.md`, `docs/plans/task.md`
- `artifacts/reading-edit/domain-1/final-audit/` สำเนา Domain 1 ก่อนแก้ ภาพ Chrome ก่อน/หลัง ผลตรวจการโต้ตอบ คะแนน CLS ดิบ และหลักฐานการตรวจ

งานนี้รักษา Domain 2–5, ไฟล์วิชาการเดิม, Original Reading Notes, คลังข้อสอบ, standalone Quiz, Vocabulary, Learning Slides, โปรแกรมจำลองของ Domain อื่น และ schema ของ progress ตาม working tree ร่วม ไม่ย้ายการทบทวนออกจาก Objective 1.5.4

## ข้อจำกัดที่เหลือ

- ผู้ตรวจอิสระไม่พบ P0 หรือ P1 ที่ค้างอยู่ รายการ P3 คือคำบรรยายจอแคบบางจุดยังกล่าวถึงลูกศรหรือเส้นประ ข้อความทดแทนที่อยู่ติดกันอธิบายความสัมพันธ์ไว้ครบ [ผลตรวจอิสระ](domain-1-final-independent-review.md)
- ตรวจผ่านคีย์บอร์ดและ accessibility tree ใน Chrome รวมถึงการจำลอง viewport และการสัมผัส ยังไม่ได้ตรวจ native zoom 200%, เครื่องจริง หรือเสียงจากโปรแกรมอ่านหน้าจอ

## รายการสำหรับเจ้าของตรวจรับ

- [ ] เปิดตัวอย่างหน้าจอกว้างและจอแคบ แล้วตรวจว่าอ่านต่อเนื่องและลำดับสายตาเหมาะสม
- [ ] ตรวจสาระ Inherent/Residual Risk, ข้อจำกัด MFA และ Password Reset ที่แก้
- [ ] ทดลองตอบ ทบทวนข้อผิด ค้นคำไทย และตรวจเส้นทาง Objective 1.5 → Domain 2 Objective 2.1
- [ ] ยืนยันการตรวจรับ Domain 1 ด้วยตนเองก่อนการเผยแพร่
