# Objective 1.4 — Understand cybersecurity controls

บทเรียนใน Reading Note (Edit) เริ่มด้วยสองคำถามเรื่องหมวดหมู่และหน้าที่ ใช้กรณีสำรองข้อมูลเพื่อเชื่อมงานบริหาร งานประจำ และเครื่องมือ จากนั้นให้ผู้อ่านดูพฤติกรรมและหลักฐานของมาตรการก่อนจำแนกเองจากโจทย์ภาษาอังกฤษ

## ภาพจาก Chrome

| หัวข้อ | ก่อนปรับ | หลังปรับ |
|---|---|---|
| 1.4.1 หมวดหมู่ | [สว่าง](../../../../artifacts/reading-edit/objective-1-4/baseline/topic-1-4-control-categories-light-1440.png) · [มืด](../../../../artifacts/reading-edit/objective-1-4/baseline/topic-1-4-control-categories-dark-1440.png) | [สว่าง](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-control-categories-light-1440.png) · [มืด](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-control-categories-dark-1440.png) · [จอแคบ](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-control-categories-light-512.png) |
| 1.4.2 หน้าที่ | [สว่าง](../../../../artifacts/reading-edit/objective-1-4/baseline/topic-1-4-control-types-light-1440.png) · [มืด](../../../../artifacts/reading-edit/objective-1-4/baseline/topic-1-4-control-types-dark-1440.png) | [สว่าง](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-control-types-light-1440.png) · [มืด](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-control-types-dark-1440.png) · [จอแคบ](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-control-types-light-512.png) |
| 1.4.3 บริบทและหน้าที่ซ้อนกัน | [สว่าง](../../../../artifacts/reading-edit/objective-1-4/baseline/topic-1-4-overlapping-controls-light-1440.png) · [มืด](../../../../artifacts/reading-edit/objective-1-4/baseline/topic-1-4-overlapping-controls-dark-1440.png) | [สว่าง](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-overlapping-controls-light-1440.png) · [มืด](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-overlapping-controls-dark-1440.png) · [จอแคบ](../../../../artifacts/reading-edit/objective-1-4/after/topic-1-4-overlapping-controls-light-512.png) |

- **1.4.1 หมวดหมู่** · [สองมิติ](../../../../artifacts/reading-edit/objective-1-4/after/category-and-function-light-detail.png) · [ผังหมวด](../../../../artifacts/reading-edit/objective-1-4/after/control-hierarchy-light-detail.png) · [กลไกเทคนิค](../../../../artifacts/reading-edit/objective-1-4/after/technical-control-examples-light-detail.png) · [กรณีสำรองข้อมูล](../../../../artifacts/reading-edit/objective-1-4/after/backup-three-aspects-light-detail.png) · [ผังสถานที่](../../../../artifacts/reading-edit/objective-1-4/after/physical-facility-light-detail.png) · [ภาพประตูและเครดิต](../../../../artifacts/reading-edit/objective-1-4/after/optical-turnstile-light-detail.png)
- **1.4.2 หน้าที่** · [เจ็ดหน้าที่](../../../../artifacts/reading-edit/objective-1-4/after/control-function-taxonomy-light-detail.png) · [ป้ายเตือน](../../../../artifacts/reading-edit/objective-1-4/after/visible-warning-light-detail.png) · [Firewall บล็อก](../../../../artifacts/reading-edit/objective-1-4/after/preventive-firewall-light-detail.png) · [เส้นทาง IDS](../../../../artifacts/reading-edit/objective-1-4/after/passive-ids-light-detail.png) · [อ่าน Log ของ IDS](../../../../artifacts/reading-edit/objective-1-4/after/ids-event-light-detail.png) · [ก่อนและหลังแก้ปัญหา](../../../../artifacts/reading-edit/objective-1-4/after/workstation-remediation-light-detail.png) · [VPN และ Log](../../../../artifacts/reading-edit/objective-1-4/after/legacy-compensating-light-detail.png) · [Directive กับ MFA](../../../../artifacts/reading-edit/objective-1-4/after/directive-examples-light-detail.png) · [กู้ข้อมูล](../../../../artifacts/reading-edit/objective-1-4/after/backup-restoration-light-detail.png) · [Corrective กับ Recovery](../../../../artifacts/reading-edit/objective-1-4/after/corrective-vs-recovery-light-detail.png)
- **1.4.3 บริบทและหน้าที่ซ้อนกัน** · [สองหน้าที่ของ CCTV](../../../../artifacts/reading-edit/objective-1-4/after/cctv-overlap-light-detail.png) · [ตารางสองมิติ](../../../../artifacts/reading-edit/objective-1-4/after/category-function-matrix-light-detail.png) · [กรณีจำแนกมาตรการ](../../../../artifacts/reading-edit/objective-1-4/after/classification-cases-light-detail.png) · [ตารางกฎ](../../../../artifacts/reading-edit/objective-1-4/after/firewall-rules-light-detail.png) · [เส้นทาง Guest ถึง Firewall](../../../../artifacts/reading-edit/objective-1-4/after/guest-firewall-architecture-light-detail.png) · [หลักฐานใน Log](../../../../artifacts/reading-edit/objective-1-4/after/firewall-event-light-detail.png) · [แบบฝึกก่อนเปิด](../../../../artifacts/reading-edit/objective-1-4/after/controls-knowledge-check-light-detail.png) · [ขั้นวิเคราะห์โจทย์](../../../../artifacts/reading-edit/objective-1-4/after/exam-reasoning-light-detail.png)

## การเปลี่ยนจากต้นฉบับและผลตรวจภาพรอบแรก

| หัวข้อ | สาระและการออกแบบ | ผลตรวจภาพและการปรับ |
|---|---|---|
| 1.4.1 | ยืนยัน 3 หมวดตาม ISC2 แล้วจัด Managerial และ Operational ไว้เป็นคำอธิบายใต้ Administrative กรณีสำรองข้อมูลแสดงสามมุมของเป้าหมายเดียวกัน ผังพื้นที่แสดงตำแหน่งรั้ว ป้อม กล้อง และประตูคู่ พร้อมภาพจริงของประตูออปติคัลและเครดิต | พื้นเข้มในผังรอบแรกกลืนกับชื่อพื้นที่และสัญลักษณ์กุญแจ จึงเปลี่ยนเป็นพื้นอ่อนตามธีมและคงเส้นขอบตามความหมาย ย้ายป้ายมุมกล้องให้พ้นพื้นที่แสดงแนวตรวจ |
| 1.4.2 | รวม 7 หน้าที่ในผังสัมพันธ์ที่ไม่มีลูกศร ใช้เส้นทางจริงเฉพาะการส่งแพ็กเก็ต สำเนาทราฟฟิก การส่งบันทึก และขั้นตอนกู้คืน เหตุการณ์ IDS ให้ภาพรวมก่อน Log | ข้อต่อของ Recovery รอบแรกพาดหลังกล่อง Corrective จึงย้าย Recovery กับ Compensating ไปคนละด้านและเดินเส้นจากด้านล่างของกล่องกลาง ปรับพื้นเรื่องหลักให้กลมกลืนทั้งสองธีม และใช้เส้นสีแดงตามธีมกับจุดตัดแพ็กเก็ต |
| 1.4.3 | ผูกพฤติกรรมของกล้องกับสองหน้าที่และใช้เมทริกซ์ HTML แยกแกนหมวด/หน้าที่ กิ่ง Log ของ Firewall แยกจากเส้นทางแพ็กเก็ต จากนั้นให้ลองอธิบายสี่กรณีและตอบโจทย์หกข้อ | ภาพจริงยืนยันว่าตารางอ่านด้วยข้อความได้และตัวเลือกก่อนเปิดยังไม่เผยคำตอบ จุดหยุดของแพ็กเก็ตและเส้นส่งบันทึกใช้ทั้งลักษณะเส้นและตำแหน่งต่างกัน |

## ความถูกต้องทางวิชาการ

[ISC2 CC Exam Outline](https://www.isc2.org/certifications/cc/cc-certification-exam-outline) หัวข้อ 1.4 ระบุ Technical, Administrative และ Physical ตั้งแต่ 1 กันยายน 2026 การแยกงานย่อยของ Administrative และรายการเจ็ดหน้าที่ใช้ช่วยเรียนตามแหล่งวิชาการในโปรเจกต์ ดู [แผนที่สาระต้นฉบับ](domain-1-coverage.md#objective-14--cybersecurity-controls)

- การจัดลำดับของต้นฉบับบางช่วงเปลี่ยนเป็นผังความสัมพันธ์ 7 หน้าที่ และคงคำจำ กลัว กัน เจอ แก้ คำใบ้เรื่องเวลากลับมาใช้เป็นบริบทในขั้นวิเคราะห์ข้อสอบ
- การกู้จาก Backup อธิบายได้ทั้ง Corrective และ Recovery ตามผลที่เน้น การลง Patch ก่อนเกิดเหตุอาจเป็น Preventive ส่วนหลังพบปัญหาอาจเป็น Corrective
- ประตูออปติคัลเดิมมีผลตามการออกแบบและการตั้งค่า ตัวอย่าง VPN และการเฝ้าระวังใช้ชดเชยเมื่อมาตรการหลักทำไม่ได้และต้องประเมินก่อนอนุมัติ
- เฉพาะเครื่องมือและกิจกรรมในบทเป็นกรณีสอน หลักฐานทั้งสองชุดเป็น Log สมมติรักษารูปแบบดิบ และโจทย์ทั้งหกเป็นแบบฝึกที่แต่งขึ้นเพื่อบทเรียน

## ผลตรวจและการรวมงาน

- ภาพก่อนและหลังมาจาก Chrome อย่างละ 24 สถานะ ครบสามหัวข้อ สองธีม เปิด/ปิด sidebar ที่ 1440 พิกเซล และที่ 1024/512 พิกเซล ตรวจผังจากภาพจริงควบคู่กับขนาดตัวอักษร ขอบเขต SVG และการล้นของหน้า ป้าย SVG ที่เล็กที่สุดจากประมาณ 7.2 พิกเซลในภาพเดิมเป็น 12.7 พิกเซลหลังปรับ ไม่มีหน้าเลื่อนล้นแนวนอน
- ตรวจคำตอบที่ซ่อนตั้งแต่เริ่ม การเปิดและปิดด้วย Enter และกรอบโฟกัสของ 11 แบบเปิดดูในทั้งสองธีม รวม 22 สถานะ ภาพหลังเปิดของทั้ง 11 รายการแยกตามธีมในโฟลเดอร์ `after` ชื่อไฟล์ลงท้าย `-revealed.png`
- ตรวจข้อความใน Log สมมติทั้งสองชุดตามฟิลด์และบรรทัด รวมถึง JetBrains Mono, ขอบเขตที่มีชื่อและโฟกัสได้ ภาพ Turnstile โหลดที่ 960×720 และมีเครดิตสองลิงก์ หน้าต่าง Domain Info เปิดและปิดด้วย Escape โดยคืนโฟกัสได้ URL ตรงไปยังหัวข้อและโหลดซ้ำโดยยังซ่อนคำตอบ
- ตารางที่ 512 พิกเซลใช้ Tab และลูกศรขวาเลื่อนได้ ตรวจขอบขวาถึงคอลัมน์สุดท้าย [Detective](../../../../artifacts/reading-edit/objective-1-4/after/category-function-matrix-512-right-edge.png) และ [Logging](../../../../artifacts/reading-edit/objective-1-4/after/firewall-rules-512-right-edge.png) · [ค่าที่วัดจาก Chrome](../../../../artifacts/reading-edit/objective-1-4/after/controls-interaction.json)
- ชุด parser/loader 12 รายการและ persistence 20 รายการผ่าน สัญญารหัสนำทางห้า Domain และ hash ต้นฉบับผ่าน ตรวจ production 250 ไฟล์ตรงกับต้นทาง
- ช่วงแรกพบ `parseMarkdown` ค้างเมื่ออ่าน `topic-2-2-drp-sites` ของ Domain 2 ภายในเวลา 4.5 วินาที และใช้ไฟล์ `HEAD` ในสำเนาชั่วคราวเพื่อแยกสาเหตุ ระหว่างทำงานผู้รับผิดชอบ parser แก้การอ่านหัวเรื่อง H5 แล้ว ตาม [รายงานการแก้ parser](domain-2-freeze-remediation.md) ตรวจซ้ำกับ production build จาก working tree ปัจจุบันโดยใช้ Domain 2 รุ่นปัจจุบันได้
- Chrome ชุดรวมผ่าน 19 Objectives, 124 Topics, 36 ทิศทางรวม 8 ทิศทางข้าม Domain, Back/Forward, URL ตรงและ reload, หน้าทบทวน 4 หน้า, การใช้ sidebar และ progress รวมถึงการแยก Original Reading Notes ตรวจความกว้างคอลัมน์ 768 พิกเซลและตัวบท 16 พิกเซลที่ 1280/1440/1920 ในทั้งสองธีมและสถานะ sidebar ใช้ Inter, Noto Sans Thai และ JetBrains Mono จากไฟล์ในโปรเจกต์ได้
- เทียบไบต์กับสำเนาก่อนปรับแล้ว ทั้งส่วนก่อน Objective 1.4 และตั้งแต่ Objective 1.5 เป็นต้นไปตรงกันทุกไบต์
- [ผลตรวจอิสระ](objective-1-4-independent-review.md) ครอบคลุมความครบของเนื้อหา ผังเทคนิค ตัวอักษรใน Chrome และการแก้ Log กับป้ายผังพื้นที่

## ข้อจำกัดการตรวจ

เมทริกซ์ HTML ใช้คู่กับกรณีศึกษาแบบเปิดดูเหตุผลด้วย `details/summary` ตัวอ่านยังไม่มีระบบให้เลือกแล้วไฮไลต์เซลล์หรือเก็บคะแนนจาก Markdown จึงใช้คำถามให้เลือกในใจก่อนกดดูคำตอบ ปิดเพื่อกลับมาคิดใหม่ได้ ตรวจจอแคบด้วยการจำลอง viewport ใน Chrome ส่วน native browser zoom, physical touch และเสียง screen reader ยังไม่ได้ทดสอบ

## ภาพหลังเปิดกรณีและเฉลย

- กรณีจำแนกมาตรการ · [CCTV](../../../../artifacts/reading-edit/objective-1-4/after/control-case-cctv-light-revealed.png) · [Firewall](../../../../artifacts/reading-edit/objective-1-4/after/control-case-firewall-light-revealed.png) · [Door Lock](../../../../artifacts/reading-edit/objective-1-4/after/control-case-lock-light-revealed.png) · [IDS](../../../../artifacts/reading-edit/objective-1-4/after/control-case-ids-light-revealed.png)
- [เฉลย CCTV จากต้นฉบับ](../../../../artifacts/reading-edit/objective-1-4/after/control-original-cctv-dark-revealed.png) · แบบฝึก [1](../../../../artifacts/reading-edit/objective-1-4/after/control-question-1-dark-revealed.png), [2](../../../../artifacts/reading-edit/objective-1-4/after/control-question-2-dark-revealed.png), [3](../../../../artifacts/reading-edit/objective-1-4/after/control-question-3-dark-revealed.png), [4](../../../../artifacts/reading-edit/objective-1-4/after/control-question-4-dark-revealed.png), [5](../../../../artifacts/reading-edit/objective-1-4/after/control-question-5-dark-revealed.png), [6](../../../../artifacts/reading-edit/objective-1-4/after/control-question-6-dark-revealed.png)

## รายการไฟล์

- `content/isc2-cc-2026/reading-edit/domain-1.md` เฉพาะ Objective 1.4
- `docs/plans/isc2-cc-2026/reading-edit/domain-1-coverage.md` และ `implementation-tracker.md` เฉพาะข้อมูล Objective 1.4
- `docs/plans/isc2-cc-2026/reading-edit/objective-1-4-transformation.md` และ `objective-1-4-independent-review.md`
- `docs/plans/task.md` เพิ่มแถว Objective 1.4
- `artifacts/reading-edit/objective-1-4/before-domain-1.md` สำเนาตรวจขอบเขต · `baseline/` ภาพก่อนพร้อมค่าที่วัด · `after/` ภาพหลัง ภาพเจาะ และผลตรวจ Chrome · `browser-interaction-snippet.txt` ตัวตรวจเฉพาะบทที่นำไปแทรกในสำเนาชั่วคราวของ browser verifier
