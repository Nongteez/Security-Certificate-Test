# ISC2 CC — Domain 5: Security Operations and Incident Response
## Practice Set — 50 Questions
ข้อสอบฝึกแต่งใหม่ ไม่ใช่ข้อสอบจริง ISC2 | Easy–Medium / Medium
รูปแบบ: โจทย์และตัวเลือก EN/TH, เฉลย, เหตุผลทุกตัวเลือก, คำศัพท์, เทคนิคจำ
อ้างอิงขอบเขตหัวข้อ: เอกสาร What’s New for Entry-Level Cybersecurity (ISC2, 6 August 2026) และหัวข้อที่ฝึกในโครงการ; ไม่ใช่การรับรองความครอบคลุมทุก learning objective.

## Question 01
**Topic:** Baseline
**Difficulty:** Easy–Medium

**Question (EN):** A team wants all new servers to start with approved security settings. What should it use?
**Question (TH):** ทีมต้องการให้เซิร์ฟเวอร์ใหม่เริ่มด้วยค่าความปลอดภัยที่อนุมัติ ควรใช้อะไร?

### Choices
- **A.** Secure configuration baseline
  - TH: ค่ากำหนดมาตรฐานความปลอดภัย
- **B.** Incident contact list
  - TH: รายชื่อผู้ติดต่อเมื่อเกิดเหตุ
- **C.** Data disposal certificate
  - TH: ใบรับรองกำจัดข้อมูล
- **D.** Threat intelligence feed
  - TH: แหล่งข่าวกรองภัย

**Correct Answer:** A. Secure configuration baseline

### Explanation
- **A — ถูก:** เป็นจุดอ้างอิงการตั้งค่า
- **B — ผิด:** ไม่กำหนดค่าระบบ
- **C — ผิด:** ใช้ยืนยันการกำจัด
- **D — ผิด:** ให้ข้อมูลภัยไม่ใช่ค่ามาตรฐาน

### Vocabulary
| English | Thai |
|---|---|
| setting | การตั้งค่า |
| baseline | ค่ามาตรฐานอ้างอิง |

**Memory Tip:** Secure configuration baseline = ค่ากำหนดมาตรฐานความปลอดภัย — เป็นจุดอ้างอิงการตั้งค่า

---

## Question 02
**Topic:** Penetration testing
**Difficulty:** Easy–Medium

**Question (EN):** A company wants authorized testers to demonstrate whether a reported weakness can be exploited. Which activity fits?
**Question (TH):** บริษัทต้องการให้ผู้ทดสอบที่ได้รับอนุญาตแสดงว่าช่องโหว่ที่รายงานใช้โจมตีได้หรือไม่ กิจกรรมใดเหมาะ?

### Choices
- **A.** Asset inventory review
  - TH: ทบทวนทะเบียนสินทรัพย์
- **B.** Penetration testing
  - TH: การทดสอบเจาะระบบ
- **C.** Backup restoration testing
  - TH: ทดสอบกู้คืนข้อมูลสำรอง
- **D.** Data classification review
  - TH: ทบทวนการจัดชั้นข้อมูล

**Correct Answer:** B. Penetration testing

### Explanation
- **A — ผิด:** ไม่ทดสอบการใช้ช่องโหว่
- **B — ถูก:** ตรวจสอบความเป็นไปได้ของการโจมตีภายใต้ขอบเขต
- **C — ผิด:** ไม่ตรวจการใช้ช่องโหว่
- **D — ผิด:** ไม่ทดสอบช่องโหว่

### Vocabulary
| English | Thai |
|---|---|
| demonstrate | แสดงให้เห็น |
| exploit | ใช้ประโยชน์จากช่องโหว่ |

**Memory Tip:** Penetration testing = การทดสอบเจาะระบบ — ตรวจสอบความเป็นไปได้ของการโจมตีภายใต้ขอบเขต

---

## Question 03
**Topic:** IR containment
**Difficulty:** Medium

**Question (EN):** A compromised account is actively accessing files. Which authorized action best limits immediate damage?
**Question (TH):** บัญชีที่ถูกยึดกำลังเข้าถึงไฟล์ การกระทำที่ได้รับอนุญาตใดจำกัดความเสียหายทันทีได้ดีที่สุด?

### Choices
- **A.** Schedule annual awareness training
  - TH: กำหนดอบรมประจำปี
- **B.** Revoke its active sessions
  - TH: เพิกถอนเซสชันที่ใช้งานอยู่
- **C.** Restore yesterday's file backup
  - TH: กู้ไฟล์สำรองเมื่อวาน
- **D.** Review last month's access report
  - TH: ทบทวนรายงานการเข้าถึงเดือนก่อน

**Correct Answer:** B. Revoke its active sessions

### Explanation
- **A — ผิด:** ไม่แก้เหตุปัจจุบัน
- **B — ถูก:** หยุดการเข้าถึงที่กำลังเกิดขึ้น
- **C — ผิด:** ไม่หยุดบัญชีที่ถูกยึด
- **D — ผิด:** ไม่หยุดเหตุทันที

### Vocabulary
| English | Thai |
|---|---|
| compromised | ถูกยึด |
| revoke | เพิกถอน |

**Memory Tip:** Revoke its active sessions = เพิกถอนเซสชันที่ใช้งานอยู่ — หยุดการเข้าถึงที่กำลังเกิดขึ้น

---

## Question 04
**Topic:** EOL
**Difficulty:** Medium

**Question (EN):** A device no longer receives vendor security updates. What is the main concern?
**Question (TH):** อุปกรณ์ไม่ได้รับอัปเดตความปลอดภัยจากผู้ขายแล้ว ข้อกังวลหลักคืออะไร?

### Choices
- **A.** Existing accounts automatically expire
  - TH: บัญชีเดิมหมดอายุอัตโนมัติ
- **B.** Unpatched vulnerabilities may accumulate
  - TH: ช่องโหว่ที่ไม่ได้แก้อาจสะสม
- **C.** Network performance always declines
  - TH: ประสิทธิภาพเครือข่ายลดลงเสมอ
- **D.** All stored data becomes unreadable
  - TH: ข้อมูลทั้งหมดอ่านไม่ได้

**Correct Answer:** B. Unpatched vulnerabilities may accumulate

### Explanation
- **A — ผิด:** ไม่จำเป็นต้องเกิดขึ้น
- **B — ถูก:** ไม่มีแพตช์จากผู้ขายสำหรับช่องโหว่ใหม่
- **C — ผิด:** ไม่ใช่ผลที่รับประกัน
- **D — ผิด:** ไม่ใช่ผลโดยตรงของหมดการสนับสนุน

### Vocabulary
| English | Thai |
|---|---|
| accumulate | สะสม |
| vendor | ผู้ขาย |

**Memory Tip:** Unpatched vulnerabilities may accumulate = ช่องโหว่ที่ไม่ได้แก้อาจสะสม — ไม่มีแพตช์จากผู้ขายสำหรับช่องโหว่ใหม่

---

## Question 05
**Topic:** Blue team
**Difficulty:** Easy–Medium

**Question (EN):** During a readiness test, analysts investigate alerts and contain simulated threats. Which role are they performing?
**Question (TH):** ระหว่างทดสอบความพร้อม นักวิเคราะห์ตรวจสอบการแจ้งเตือนและจำกัดภัยจำลอง กำลังทำบทบาทใด?

### Choices
- **A.** Red team
  - TH: ทีมแดง
- **B.** Compliance audit team
  - TH: ทีมตรวจการปฏิบัติตาม
- **C.** Procurement team
  - TH: ทีมจัดซื้อ
- **D.** Blue team
  - TH: ทีมน้ำเงิน

**Correct Answer:** D. Blue team

### Explanation
- **A — ผิด:** จำลองการโจมตี
- **B — ผิด:** เน้นประเมินข้อกำหนด
- **C — ผิด:** จัดซื้อทรัพยากร
- **D — ถูก:** ทำหน้าที่ตรวจจับและป้องกัน

### Vocabulary
| English | Thai |
|---|---|
| readiness | ความพร้อม |
| contain | จำกัดวง |

**Memory Tip:** Blue team = ทีมน้ำเงิน — ทำหน้าที่ตรวจจับและป้องกัน

---

## Question 06
**Topic:** Threat actors
**Difficulty:** Easy–Medium

**Question (EN):** An employee steals customer records to sell them. Which motivation best fits?
**Question (TH):** พนักงานขโมยข้อมูลลูกค้าเพื่อขาย แรงจูงใจใดตรงที่สุด?

### Choices
- **A.** Financial gain
  - TH: ผลประโยชน์ทางการเงิน
- **B.** Competitive research
  - TH: การวิจัยเพื่อการแข่งขัน
- **C.** Political activism
  - TH: การเคลื่อนไหวทางการเมือง
- **D.** Personal revenge
  - TH: การแก้แค้นส่วนตัว

**Correct Answer:** A. Financial gain

### Explanation
- **A — ถูก:** การขายมีเป้าหมายเป็นเงิน
- **B — ผิด:** ไม่ได้ระบุคู่แข่ง
- **C — ผิด:** ไม่มีหลักฐานเป้าหมายทางการเมือง
- **D — ผิด:** ไม่มีหลักฐานการแก้แค้น

### Vocabulary
| English | Thai |
|---|---|
| steal | ขโมย |
| gain | ผลประโยชน์ |

**Memory Tip:** Financial gain = ผลประโยชน์ทางการเงิน — การขายมีเป้าหมายเป็นเงิน

---

## Question 07
**Topic:** Asset lifecycle
**Difficulty:** Easy–Medium

**Question (EN):** A company receives new laptops. What helps track them throughout their lifecycle?
**Question (TH):** บริษัทได้รับแล็ปท็อปใหม่ สิ่งใดช่วยติดตามตลอดวงจรชีวิต?

### Choices
- **A.** Create one shared login
  - TH: สร้างบัญชีร่วมหนึ่งบัญชี
- **B.** Record only the purchase price
  - TH: บันทึกเฉพาะราคาซื้อ
- **C.** Wait until devices are retired
  - TH: รอจนเลิกใช้อุปกรณ์
- **D.** Record unique identifiers and owners
  - TH: บันทึกรหัสเฉพาะและเจ้าของ

**Correct Answer:** D. Record unique identifiers and owners

### Explanation
- **A — ผิด:** ไม่ช่วยติดตามสินทรัพย์
- **B — ผิด:** ไม่พอระบุแต่ละเครื่อง
- **C — ผิด:** ขาดข้อมูลระหว่างใช้งาน
- **D — ถูก:** ทำให้ติดตามความรับผิดชอบได้

### Vocabulary
| English | Thai |
|---|---|
| throughout | ตลอด |
| identifier | ตัวระบุ |

**Memory Tip:** Record unique identifiers and owners = บันทึกรหัสเฉพาะและเจ้าของ — ทำให้ติดตามความรับผิดชอบได้

---

## Question 08
**Topic:** Rollback
**Difficulty:** Medium

**Question (EN):** A change causes a service failure and meets the approved rollback condition. What should the team do?
**Question (TH):** การเปลี่ยนทำให้บริการล้มเหลวและตรงเงื่อนไขย้อนกลับที่อนุมัติ ทีมควรทำอะไร?

### Choices
- **A.** Extend the failed change window
  - TH: ขยายช่วงเวลาการเปลี่ยนที่ล้มเหลว
- **B.** Approve the change retrospectively
  - TH: อนุมัติการเปลี่ยนย้อนหลัง
- **C.** Replace the monitoring threshold
  - TH: เปลี่ยนเกณฑ์เฝ้าระวัง
- **D.** Restore the previous configuration
  - TH: คืนค่ากำหนดเดิม

**Correct Answer:** D. Restore the previous configuration

### Explanation
- **A — ผิด:** ไม่ทำตามเงื่อนไข
- **B — ผิด:** ไม่แก้บริการล้มเหลว
- **C — ผิด:** ไม่คืนค่าระบบ
- **D — ถูก:** ปฏิบัติตามแผนย้อนกลับ

### Vocabulary
| English | Thai |
|---|---|
| condition | เงื่อนไข |
| previous | ก่อนหน้า |

**Memory Tip:** Restore the previous configuration = คืนค่ากำหนดเดิม — ปฏิบัติตามแผนย้อนกลับ

---

## Question 09
**Topic:** Awareness
**Difficulty:** Medium

**Question (EN):** A phishing simulation shows many employees fail to report suspicious emails. What should the organization improve?
**Question (TH):** การจำลอง phishing พบพนักงานจำนวนมากไม่รายงานอีเมลน่าสงสัย องค์กรควรปรับปรุงอะไร?

### Choices
- **A.** Targeted reporting awareness training
  - TH: อบรมการรายงานภัยแบบเจาะจง
- **B.** Physical asset labeling process
  - TH: กระบวนการติดป้ายสินทรัพย์
- **C.** Server storage capacity planning
  - TH: วางแผนความจุเซิร์ฟเวอร์
- **D.** Database encryption key length
  - TH: ความยาวกุญแจเข้ารหัสฐานข้อมูล

**Correct Answer:** A. Targeted reporting awareness training

### Explanation
- **A — ถูก:** แก้จุดอ่อนที่พบโดยตรง
- **B — ผิด:** ไม่เกี่ยวกับอีเมล
- **C — ผิด:** ไม่แก้พฤติกรรมรายงาน
- **D — ผิด:** ไม่ช่วยให้พนักงานรายงาน

### Vocabulary
| English | Thai |
|---|---|
| simulation | การจำลอง |
| targeted | เจาะจง |

**Memory Tip:** Targeted reporting awareness training = อบรมการรายงานภัยแบบเจาะจง — แก้จุดอ่อนที่พบโดยตรง

---

## Question 10
**Topic:** Physical testing
**Difficulty:** Easy–Medium

**Question (EN):** During an authorized test, a person follows an employee through a secure door without presenting a badge. What is this?
**Question (TH):** ระหว่างทดสอบที่อนุญาต บุคคลเดินตามพนักงานผ่านประตูควบคุมโดยไม่แสดงบัตร เป็นอะไร?

### Choices
- **A.** Phishing
  - TH: การหลอกผ่านข้อความ
- **B.** Shoulder surfing
  - TH: การแอบมองข้อมูล
- **C.** Dumpster diving
  - TH: การค้นข้อมูลจากขยะ
- **D.** Tailgating
  - TH: การเดินตามเข้าพื้นที่ควบคุม

**Correct Answer:** D. Tailgating

### Explanation
- **A — ผิด:** ไม่ใช่การเดินตามเข้าประตู
- **B — ผิด:** ไม่ได้ระบุการแอบมอง
- **C — ผิด:** ไม่เกี่ยวกับประตู
- **D — ถูก:** อาศัยการเข้าของผู้มีสิทธิ์

### Vocabulary
| English | Thai |
|---|---|
| badge | บัตรประจำตัว |
| present | แสดง |

**Memory Tip:** Tailgating = การเดินตามเข้าพื้นที่ควบคุม — อาศัยการเข้าของผู้มีสิทธิ์

---

## Question 11
**Topic:** Digital signature
**Difficulty:** Medium

**Question (EN):** A software company signs its release. Which key creates the signature?
**Question (TH):** บริษัทซอฟต์แวร์ลงลายมือชื่อรุ่นเผยแพร่ กุญแจใดใช้สร้างลายมือชื่อ?

### Choices
- **A.** The company's private key
  - TH: กุญแจส่วนตัวของบริษัท
- **B.** The company's public key
  - TH: กุญแจสาธารณะของบริษัท
- **C.** The customer's private key
  - TH: กุญแจส่วนตัวของลูกค้า
- **D.** The customer's public key
  - TH: กุญแจสาธารณะของลูกค้า

**Correct Answer:** A. The company's private key

### Explanation
- **A — ถูก:** ผู้ลงลายมือชื่อใช้กุญแจส่วนตัว
- **B — ผิด:** ใช้ตรวจสอบลายมือชื่อ
- **C — ผิด:** ไม่ใช่กุญแจของผู้ลงนาม
- **D — ผิด:** ใช้เข้ารหัสให้ลูกค้าได้แต่ไม่ใช่ลงนามของบริษัท

### Vocabulary
| English | Thai |
|---|---|
| create | สร้าง |
| sign | ลงลายมือชื่อ |

**Memory Tip:** The company's private key = กุญแจส่วนตัวของบริษัท — ผู้ลงลายมือชื่อใช้กุญแจส่วนตัว

---

## Question 12
**Topic:** Data masking
**Difficulty:** Easy–Medium

**Question (EN):** A support screen should show only the last four digits of a customer's card number. Which technique fits?
**Question (TH):** หน้าจอฝ่ายสนับสนุนควรแสดงเฉพาะเลขบัตรสี่ตัวท้าย เทคนิคใดเหมาะ?

### Choices
- **A.** Full disk encryption
  - TH: การเข้ารหัสทั้งดิสก์
- **B.** Digital signing
  - TH: การลงลายมือชื่อดิจิทัล
- **C.** Data masking
  - TH: การปกปิดข้อมูล
- **D.** Data compression
  - TH: การบีบอัดข้อมูล

**Correct Answer:** C. Data masking

### Explanation
- **A — ผิด:** ไม่จำกัดตัวเลขที่แสดงหลังปลดล็อก
- **B — ผิด:** ตรวจความถูกต้องไม่ใช่ซ่อนข้อมูล
- **C — ถูก:** ซ่อนส่วนที่ไม่จำเป็นต่อการใช้งาน
- **D — ผิด:** ลดขนาดไม่ซ่อนข้อมูล

### Vocabulary
| English | Thai |
|---|---|
| digit | ตัวเลข |
| masking | การปกปิด |

**Memory Tip:** Data masking = การปกปิดข้อมูล — ซ่อนส่วนที่ไม่จำเป็นต่อการใช้งาน

---

## Question 13
**Topic:** Logging
**Difficulty:** Easy–Medium

**Question (EN):** An analyst needs to reconstruct the order of events across several servers. Which control helps most?
**Question (TH):** นักวิเคราะห์ต้องเรียงลำดับเหตุการณ์จากหลายเซิร์ฟเวอร์ มาตรการใดช่วยมากที่สุด?

### Choices
- **A.** Encrypted backup archives
  - TH: คลังสำรองที่เข้ารหัส
- **B.** Longer password requirements
  - TH: ข้อกำหนดรหัสผ่านที่ยาวขึ้น
- **C.** Separate administrator accounts
  - TH: บัญชีผู้ดูแลแยกกัน
- **D.** Synchronized system clocks
  - TH: นาฬิการะบบที่ตรงกัน

**Correct Answer:** D. Synchronized system clocks

### Explanation
- **A — ผิด:** ปกป้องข้อมูลแต่ไม่จัดเวลา
- **B — ผิด:** ไม่ช่วยเรียงเหตุการณ์
- **C — ผิด:** ช่วยระบุตัวบุคคลไม่ใช่เวลา
- **D — ถูก:** ทำให้เปรียบเทียบเวลาได้

### Vocabulary
| English | Thai |
|---|---|
| reconstruct | สร้างลำดับย้อนหลัง |
| synchronized | ตรงกัน |

**Memory Tip:** Synchronized system clocks = นาฬิการะบบที่ตรงกัน — ทำให้เปรียบเทียบเวลาได้

---

## Question 14
**Topic:** IR eradication
**Difficulty:** Easy–Medium

**Question (EN):** A malicious service remains on an isolated host. Which action addresses eradication?
**Question (TH):** บริการอันตรายยังอยู่บนเครื่องที่แยกแล้ว การกระทำใดเป็นการกำจัดภัย?

### Choices
- **A.** Review the incident timeline
  - TH: ทบทวนลำดับเหตุการณ์
- **B.** Return the host to production
  - TH: นำเครื่องกลับระบบจริง
- **C.** Block the host's network access
  - TH: ปิดการเข้าถึงเครือข่ายของเครื่อง
- **D.** Remove the malicious service
  - TH: กำจัดบริการอันตราย

**Correct Answer:** D. Remove the malicious service

### Explanation
- **A — ผิด:** เป็นการวิเคราะห์หรือทบทวน
- **B — ผิด:** เป็น recovery และยังไม่ปลอดภัย
- **C — ผิด:** เป็น containment
- **D — ถูก:** กำจัดองค์ประกอบภัย

### Vocabulary
| English | Thai |
|---|---|
| remain | ยังคงอยู่ |
| remove | กำจัด |

**Memory Tip:** Remove the malicious service = กำจัดบริการอันตราย — กำจัดองค์ประกอบภัย

---

## Question 15
**Topic:** CTI
**Difficulty:** Medium

**Question (EN):** A threat report is old and its indicators may no longer be valid. What should the analyst check?
**Question (TH):** รายงานภัยเก่าและตัวบ่งชี้อาจใช้ไม่ได้แล้ว นักวิเคราะห์ควรตรวจอะไร?

### Choices
- **A.** Size of the security team
  - TH: ขนาดทีมความปลอดภัย
- **B.** Timeliness and relevance
  - TH: ความทันเวลาและความเกี่ยวข้อง
- **C.** Number of report pages
  - TH: จำนวนหน้ารายงาน
- **D.** Report length and layout
  - TH: ความยาวและรูปแบบรายงาน

**Correct Answer:** B. Timeliness and relevance

### Explanation
- **A — ผิด:** ไม่บอกความสดใหม่
- **B — ถูก:** ประเมินความเหมาะสมก่อนใช้
- **C — ผิด:** ไม่บอกความน่าเชื่อถือ
- **D — ผิด:** ไม่บอกคุณภาพข้อมูล

### Vocabulary
| English | Thai |
|---|---|
| valid | ใช้ได้ |
| timeliness | ความทันเวลา |

**Memory Tip:** Timeliness and relevance = ความทันเวลาและความเกี่ยวข้อง — ประเมินความเหมาะสมก่อนใช้

---

## Question 16
**Topic:** Data retention
**Difficulty:** Easy–Medium

**Question (EN):** Records have reached their retention deadline and no hold applies. What should the team follow?
**Question (TH):** ข้อมูลครบกำหนดเก็บและไม่มีคำสั่งระงับการลบ ทีมควรปฏิบัติตามอะไร?

### Choices
- **A.** Employee personal preference
  - TH: ความชอบส่วนตัวพนักงาน
- **B.** Original file creation tool
  - TH: เครื่องมือที่สร้างไฟล์เดิม
- **C.** Approved disposal procedure
  - TH: ขั้นตอนกำจัดข้อมูลที่อนุมัติ
- **D.** Available storage capacity
  - TH: พื้นที่เก็บที่เหลือ

**Correct Answer:** C. Approved disposal procedure

### Explanation
- **A — ผิด:** ไม่ใช่ข้อกำหนดองค์กร
- **B — ผิด:** ไม่กำหนดการกำจัด
- **C — ถูก:** จัดการข้อมูลตามวงจรชีวิต
- **D — ผิด:** ไม่ใช่เกณฑ์หลักของการเก็บ

### Vocabulary
| English | Thai |
|---|---|
| deadline | กำหนดสิ้นสุด |
| hold | คำสั่งระงับ |

**Memory Tip:** Approved disposal procedure = ขั้นตอนกำจัดข้อมูลที่อนุมัติ — จัดการข้อมูลตามวงจรชีวิต

---

## Question 17
**Topic:** CTI
**Difficulty:** Medium

**Question (EN):** A threat feed lists malicious domains. How can a SOC use this information directly?
**Question (TH):** แหล่งข่าวกรองระบุโดเมนอันตราย SOC ใช้ข้อมูลนี้โดยตรงอย่างไร?

### Choices
- **A.** Compare domains with DNS logs
  - TH: เปรียบเทียบโดเมนกับบันทึก DNS
- **B.** Measure backup recovery time
  - TH: วัดเวลากู้คืนข้อมูล
- **C.** Update asset purchase dates
  - TH: อัปเดตวันที่ซื้อสินทรัพย์
- **D.** Review employee job roles
  - TH: ทบทวนบทบาทพนักงาน

**Correct Answer:** A. Compare domains with DNS logs

### Explanation
- **A — ถูก:** ค้นหาการติดต่อที่น่าสงสัย
- **B — ผิด:** ไม่เกี่ยวกับโดเมน
- **C — ผิด:** ไม่ใช้ตัวบ่งชี้ภัย
- **D — ผิด:** ไม่ตรวจการติดต่อ

### Vocabulary
| English | Thai |
|---|---|
| feed | แหล่งข้อมูลต่อเนื่อง |
| malicious | อันตราย |

**Memory Tip:** Compare domains with DNS logs = เปรียบเทียบโดเมนกับบันทึก DNS — ค้นหาการติดต่อที่น่าสงสัย

---

## Question 18
**Topic:** DAST
**Difficulty:** Easy–Medium

**Question (EN):** A tester sends inputs to a running web application and observes its responses. Which method fits?
**Question (TH):** ผู้ทดสอบส่งข้อมูลเข้าเว็บแอปที่กำลังทำงานและสังเกตการตอบสนอง วิธีใดเหมาะ?

### Choices
- **A.** Dynamic application security testing
  - TH: การทดสอบความปลอดภัยแอปแบบไดนามิก
- **B.** Static application security testing
  - TH: การทดสอบความปลอดภัยแอปแบบสถิต
- **C.** Security policy review
  - TH: การทบทวนนโยบายความปลอดภัย
- **D.** Asset lifecycle assessment
  - TH: การประเมินวงจรชีวิตสินทรัพย์

**Correct Answer:** A. Dynamic application security testing

### Explanation
- **A — ถูก:** ตรวจพฤติกรรมขณะทำงาน
- **B — ผิด:** ตรวจโค้ดโดยไม่ต้องรัน
- **C — ผิด:** ตรวจเอกสารไม่ใช่พฤติกรรมแอป
- **D — ผิด:** ไม่ทดสอบการตอบสนองแอป

### Vocabulary
| English | Thai |
|---|---|
| input | ข้อมูลนำเข้า |
| response | การตอบสนอง |

**Memory Tip:** Dynamic application security testing = การทดสอบความปลอดภัยแอปแบบไดนามิก — ตรวจพฤติกรรมขณะทำงาน

---

## Question 19
**Topic:** Red team
**Difficulty:** Easy–Medium

**Question (EN):** An authorized group simulates adversary behavior to assess defenses. Which role best fits?
**Question (TH):** กลุ่มที่ได้รับอนุญาตจำลองพฤติกรรมฝ่ายตรงข้ามเพื่อประเมินการป้องกัน บทบาทใดเหมาะ?

### Choices
- **A.** Blue team
  - TH: ทีมน้ำเงิน
- **B.** Asset management team
  - TH: ทีมจัดการสินทรัพย์
- **C.** Red team
  - TH: ทีมแดง
- **D.** Disaster recovery team
  - TH: ทีมกู้คืนภัยพิบัติ

**Correct Answer:** C. Red team

### Explanation
- **A — ผิด:** เน้นป้องกันและตรวจจับ
- **B — ผิด:** ดูแลวงจรชีวิตสินทรัพย์
- **C — ถูก:** จำลองฝ่ายโจมตี
- **D — ผิด:** เน้นฟื้นฟูบริการ

### Vocabulary
| English | Thai |
|---|---|
| adversary | ฝ่ายตรงข้าม |
| assess | ประเมิน |

**Memory Tip:** Red team = ทีมแดง — จำลองฝ่ายโจมตี

---

## Question 20
**Topic:** Threat frameworks
**Difficulty:** Medium

**Question (EN):** A team uses the Cyber Kill Chain to study an intrusion. What is its main purpose?
**Question (TH):** ทีมใช้ Cyber Kill Chain ศึกษาการบุกรุก จุดประสงค์หลักคืออะไร?

### Choices
- **A.** Calculate the cost of downtime
  - TH: คำนวณต้นทุนระบบหยุด
- **B.** Classify records by sensitivity
  - TH: จัดชั้นข้อมูลตามความอ่อนไหว
- **C.** Understand stages of an attack
  - TH: เข้าใจขั้นตอนของการโจมตี
- **D.** Assign employee access rights
  - TH: กำหนดสิทธิ์พนักงาน

**Correct Answer:** C. Understand stages of an attack

### Explanation
- **A — ผิด:** เป็นการวิเคราะห์ผลกระทบ
- **B — ผิด:** เป็นงานจัดการข้อมูล
- **C — ถูก:** ช่วยระบุโอกาสขัดขวางภัย
- **D — ผิด:** เป็นงาน IAM

### Vocabulary
| English | Thai |
|---|---|
| intrusion | การบุกรุก |
| stage | ขั้นตอน |

**Memory Tip:** Understand stages of an attack = เข้าใจขั้นตอนของการโจมตี — ช่วยระบุโอกาสขัดขวางภัย

---

## Question 21
**Topic:** Asset lifecycle
**Difficulty:** Easy–Medium

**Question (EN):** An inventory lists a server that no team claims to own. What should happen first?
**Question (TH):** ทะเบียนมีเซิร์ฟเวอร์ที่ไม่มีทีมใดอ้างเป็นเจ้าของ ควรทำอะไรก่อน?

### Choices
- **A.** Identify the responsible asset owner
  - TH: ระบุเจ้าของสินทรัพย์ที่รับผิดชอบ
- **B.** Move it to public access
  - TH: ย้ายให้เข้าถึงสาธารณะ
- **C.** Remove its inventory entry
  - TH: ลบรายการจากทะเบียน
- **D.** Renew every installed license
  - TH: ต่ออายุทุกลิขสิทธิ์

**Correct Answer:** A. Identify the responsible asset owner

### Explanation
- **A — ถูก:** ช่วยตัดสินใจเรื่องการจัดการอย่างถูกต้อง
- **B — ผิด:** เพิ่มความเสี่ยง
- **C — ผิด:** ทำให้สูญเสียการติดตาม
- **D — ผิด:** ยังไม่ทราบความจำเป็น

### Vocabulary
| English | Thai |
|---|---|
| claim | อ้าง |
| responsible | รับผิดชอบ |

**Memory Tip:** Identify the responsible asset owner = ระบุเจ้าของสินทรัพย์ที่รับผิดชอบ — ช่วยตัดสินใจเรื่องการจัดการอย่างถูกต้อง

---

## Question 22
**Topic:** IR detection
**Difficulty:** Medium

**Question (EN):** A monitoring alert suggests unusual traffic. The analyst checks logs to determine whether an incident occurred. Which activity is this?
**Question (TH):** การแจ้งเตือนพบทราฟฟิกผิดปกติ นักวิเคราะห์ตรวจบันทึกเพื่อยืนยันเหตุ เป็นกิจกรรมใด?

### Choices
- **A.** Eradication and cleanup
  - TH: การกำจัดและทำความสะอาด
- **B.** Detection and analysis
  - TH: การตรวจจับและวิเคราะห์
- **C.** Recovery and restoration
  - TH: การกู้คืนและคืนสภาพ
- **D.** Containment and isolation
  - TH: การจำกัดวงและแยกเครื่อง

**Correct Answer:** B. Detection and analysis

### Explanation
- **A — ผิด:** กำจัดภัยที่ยืนยันแล้ว
- **B — ถูก:** ตรวจสอบว่าเป็นเหตุจริงหรือไม่
- **C — ผิด:** คืนระบบหลังจัดการภัย
- **D — ผิด:** ลดการแพร่กระจาย

### Vocabulary
| English | Thai |
|---|---|
| unusual | ผิดปกติ |
| determine | พิจารณา |

**Memory Tip:** Detection and analysis = การตรวจจับและวิเคราะห์ — ตรวจสอบว่าเป็นเหตุจริงหรือไม่

---

## Question 23
**Topic:** Threat actors
**Difficulty:** Easy–Medium

**Question (EN):** A group disrupts a website to promote a political cause. What type of actor best fits?
**Question (TH):** กลุ่มหนึ่งรบกวนเว็บไซต์เพื่อสนับสนุนประเด็นการเมือง ผู้คุกคามประเภทใดตรงที่สุด?

### Choices
- **A.** Accidental insider
  - TH: บุคคลภายในที่ทำผิดโดยไม่ตั้งใจ
- **B.** Cybercriminal
  - TH: อาชญากรไซเบอร์
- **C.** Hacktivist
  - TH: นักเคลื่อนไหวผ่านการแฮ็ก
- **D.** Security auditor
  - TH: ผู้ตรวจสอบความปลอดภัย

**Correct Answer:** C. Hacktivist

### Explanation
- **A — ผิด:** โจทย์เป็นการกระทำโดยเจตนา
- **B — ผิด:** มักมุ่งผลประโยชน์ทางการเงิน
- **C — ถูก:** มีแรงจูงใจทางอุดมการณ์
- **D — ผิด:** ทำงานตามขอบเขตที่อนุญาต

### Vocabulary
| English | Thai |
|---|---|
| disrupt | รบกวน |
| cause | ประเด็นที่สนับสนุน |

**Memory Tip:** Hacktivist = นักเคลื่อนไหวผ่านการแฮ็ก — มีแรงจูงใจทางอุดมการณ์

---

## Question 24
**Topic:** Asymmetric encryption
**Difficulty:** Easy–Medium

**Question (EN):** Maya encrypts a message for Leo using Leo's public key. Which key decrypts it?
**Question (TH):** Maya เข้ารหัสข้อความให้ Leo ด้วยกุญแจสาธารณะของ Leo กุญแจใดถอดรหัส?

### Choices
- **A.** Leo's private key
  - TH: กุญแจส่วนตัวของ Leo
- **B.** Maya's private key
  - TH: กุญแจส่วนตัวของ Maya
- **C.** Maya's public key
  - TH: กุญแจสาธารณะของ Maya
- **D.** Leo's public key
  - TH: กุญแจสาธารณะของ Leo

**Correct Answer:** A. Leo's private key

### Explanation
- **A — ถูก:** เป็นคู่กับกุญแจที่ใช้เข้ารหัส
- **B — ผิด:** ไม่ใช่คู่กุญแจผู้รับ
- **C — ผิด:** ไม่ใช่คู่กุญแจผู้รับ
- **D — ผิด:** ใช้เข้ารหัสในสถานการณ์นี้

### Vocabulary
| English | Thai |
|---|---|
| decrypt | ถอดรหัส |
| message | ข้อความ |

**Memory Tip:** Leo's private key = กุญแจส่วนตัวของ Leo — เป็นคู่กับกุญแจที่ใช้เข้ารหัส

---

## Question 25
**Topic:** Threat modeling
**Difficulty:** Medium

**Question (EN):** A proposed application will send customer data to a new external service. What helps identify risks before implementation?
**Question (TH):** แอปที่เสนอจะส่งข้อมูลลูกค้าไปบริการภายนอกใหม่ อะไรช่วยระบุความเสี่ยงก่อนนำไปใช้?

### Choices
- **A.** Review last year's incident count
  - TH: ทบทวนจำนวนเหตุปีที่แล้ว
- **B.** Model data flows and trust boundaries
  - TH: สร้างแบบจำลองการไหลข้อมูลและขอบเขตความเชื่อถือ
- **C.** Restore the current database backup
  - TH: กู้ฐานข้อมูลสำรองปัจจุบัน
- **D.** Scan the existing office printers
  - TH: สแกนเครื่องพิมพ์สำนักงานเดิม

**Correct Answer:** B. Model data flows and trust boundaries

### Explanation
- **A — ผิด:** ไม่วิเคราะห์เส้นทางข้อมูลใหม่
- **B — ถูก:** ช่วยค้นหาภัยในขั้นออกแบบ
- **C — ผิด:** ไม่ระบุภัยจากการเชื่อมต่อใหม่
- **D — ผิด:** ไม่เกี่ยวกับการออกแบบใหม่

### Vocabulary
| English | Thai |
|---|---|
| proposed | ที่เสนอ |
| boundary | ขอบเขต |

**Memory Tip:** Model data flows and trust boundaries = สร้างแบบจำลองการไหลข้อมูลและขอบเขตความเชื่อถือ — ช่วยค้นหาภัยในขั้นออกแบบ

---

## Question 26
**Topic:** Triage
**Difficulty:** Medium

**Question (EN):** Two alerts describe the same failed login event. What should an analyst do during triage?
**Question (TH):** สองการแจ้งเตือนอธิบายเหตุเข้าสู่ระบบล้มเหลวเดียวกัน ควรทำอะไรระหว่างคัดกรอง?

### Choices
- **A.** Declare two separate incidents
  - TH: ประกาศเป็นสองเหตุการณ์แยกกัน
- **B.** Reset every user password
  - TH: รีเซ็ตรหัสผ่านทุกคน
- **C.** Correlate the related alerts
  - TH: เชื่อมโยงการแจ้งเตือนที่เกี่ยวข้อง
- **D.** Archive both without review
  - TH: เก็บทั้งสองโดยไม่ตรวจสอบ

**Correct Answer:** C. Correlate the related alerts

### Explanation
- **A — ผิด:** อาจนับเหตุซ้ำ
- **B — ผิด:** เกินหลักฐานที่มี
- **C — ถูก:** ช่วยลดเหตุซ้ำและเข้าใจบริบท
- **D — ผิด:** อาจพลาดภัยจริง

### Vocabulary
| English | Thai |
|---|---|
| correlate | เชื่อมโยง |
| failed | ล้มเหลว |

**Memory Tip:** Correlate the related alerts = เชื่อมโยงการแจ้งเตือนที่เกี่ยวข้อง — ช่วยลดเหตุซ้ำและเข้าใจบริบท

---

## Question 27
**Topic:** Threat frameworks
**Difficulty:** Medium

**Question (EN):** A defender wants to map observed attacker behaviors to known tactics and techniques. Which resource fits?
**Question (TH):** ผู้ป้องกันต้องการจับคู่พฤติกรรมผู้โจมตีกับกลยุทธ์และเทคนิคที่รู้จัก ทรัพยากรใดเหมาะ?

### Choices
- **A.** Service recovery plan
  - TH: แผนกู้คืนบริการ
- **B.** MITRE ATT&CK
  - TH: กรอบ MITRE ATT&CK
- **C.** Data retention schedule
  - TH: ตารางระยะเวลาเก็บข้อมูล
- **D.** Asset disposal register
  - TH: ทะเบียนกำจัดสินทรัพย์

**Correct Answer:** B. MITRE ATT&CK

### Explanation
- **A — ผิด:** เน้นฟื้นฟูบริการ
- **B — ถูก:** จัดหมวดพฤติกรรมผู้โจมตี
- **C — ผิด:** กำหนดอายุข้อมูล
- **D — ผิด:** บันทึกการเลิกใช้

### Vocabulary
| English | Thai |
|---|---|
| observed | ที่สังเกตพบ |
| tactics | กลยุทธ์ |

**Memory Tip:** MITRE ATT&CK = กรอบ MITRE ATT&CK — จัดหมวดพฤติกรรมผู้โจมตี

---

## Question 28
**Topic:** Quantum-resistant cryptography
**Difficulty:** Medium

**Question (EN):** An organization plans to protect sensitive information for decades. Why consider post-quantum cryptography?
**Question (TH):** องค์กรวางแผนปกป้องข้อมูลอ่อนไหวหลายสิบปี ทำไมควรพิจารณาการเข้ารหัสหลังยุคควอนตัม?

### Choices
- **A.** Replace all access control policies
  - TH: แทนที่นโยบายควบคุมการเข้าถึงทั้งหมด
- **B.** Reduce future quantum-related cryptographic risk
  - TH: ลดความเสี่ยงการเข้ารหัสจากควอนตัมในอนาคต
- **C.** Prevent every type of malware
  - TH: ป้องกันมัลแวร์ทุกประเภท
- **D.** Eliminate the need for key management
  - TH: กำจัดความจำเป็นในการจัดการกุญแจ

**Correct Answer:** B. Reduce future quantum-related cryptographic risk

### Explanation
- **A — ผิด:** ยังต้องมีการควบคุมสิทธิ์
- **B — ถูก:** ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม
- **C — ผิด:** ไม่ใช่หน้าที่ของการเข้ารหัส
- **D — ผิด:** ยังต้องจัดการกุญแจ

### Vocabulary
| English | Thai |
|---|---|
| decade | สิบปี |
| quantum | ควอนตัม |

**Memory Tip:** Reduce future quantum-related cryptographic risk = ลดความเสี่ยงการเข้ารหัสจากควอนตัมในอนาคต — ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม

---

## Question 29
**Topic:** Sanitization
**Difficulty:** Medium

**Question (EN):** A working SSD will be reused outside the organization. What should occur before release?
**Question (TH):** SSD ที่ยังใช้งานได้จะนำไปใช้ภายนอกองค์กร ควรทำอะไรก่อนส่งมอบ?

### Choices
- **A.** Remove the inventory label
  - TH: แกะป้ายทะเบียน
- **B.** Rename the storage volume
  - TH: เปลี่ยนชื่อโวลุ่ม
- **C.** Verify approved media sanitization
  - TH: ตรวจยืนยันการล้างข้อมูลตามวิธีที่อนุมัติ
- **D.** Delete visible user folders
  - TH: ลบโฟลเดอร์ผู้ใช้ที่มองเห็น

**Correct Answer:** C. Verify approved media sanitization

### Explanation
- **A — ผิด:** ไม่กำจัดข้อมูล
- **B — ผิด:** ไม่กำจัดข้อมูล
- **C — ถูก:** ลดโอกาสกู้ข้อมูลเดิม
- **D — ผิด:** ข้อมูลอาจกู้คืนได้

### Vocabulary
| English | Thai |
|---|---|
| reuse | ใช้ซ้ำ |
| release | ส่งมอบ |

**Memory Tip:** Verify approved media sanitization = ตรวจยืนยันการล้างข้อมูลตามวิธีที่อนุมัติ — ลดโอกาสกู้ข้อมูลเดิม

---

## Question 30
**Topic:** SIEM
**Difficulty:** Easy–Medium

**Question (EN):** A team wants to detect related suspicious events from firewalls and endpoints in one place. Which tool fits?
**Question (TH):** ทีมต้องการตรวจจับเหตุผิดปกติที่เกี่ยวข้องจากไฟร์วอลล์และเครื่องปลายทางในที่เดียว เครื่องมือใดเหมาะ?

### Choices
- **A.** Asset inventory
  - TH: ทะเบียนสินทรัพย์
- **B.** SIEM platform
  - TH: แพลตฟอร์ม SIEM
- **C.** Backup platform
  - TH: แพลตฟอร์มสำรองข้อมูล
- **D.** Password manager
  - TH: ตัวจัดการรหัสผ่าน

**Correct Answer:** B. SIEM platform

### Explanation
- **A — ผิด:** เน้นข้อมูลสินทรัพย์
- **B — ถูก:** รวบรวมและเชื่อมโยงบันทึก
- **C — ผิด:** เน้นกู้คืนข้อมูล
- **D — ผิด:** เน้นจัดเก็บรหัสผ่าน

### Vocabulary
| English | Thai |
|---|---|
| related | เกี่ยวข้อง |
| endpoint | เครื่องปลายทาง |

**Memory Tip:** SIEM platform = แพลตฟอร์ม SIEM — รวบรวมและเชื่อมโยงบันทึก

---

## Question 31
**Topic:** Data classification
**Difficulty:** Easy–Medium

**Question (EN):** A company labels payroll records as restricted. What should the label primarily guide?
**Question (TH):** บริษัทจัดชั้นข้อมูลเงินเดือนเป็น restricted ป้ายนี้ควรชี้นำเรื่องใดเป็นหลัก?

### Choices
- **A.** Required handling and protection
  - TH: การจัดการและการปกป้องที่จำเป็น
- **B.** The physical size of files
  - TH: ขนาดไฟล์จริง
- **C.** The speed of network links
  - TH: ความเร็วเครือข่าย
- **D.** The age of storage devices
  - TH: อายุอุปกรณ์จัดเก็บ

**Correct Answer:** A. Required handling and protection

### Explanation
- **A — ถูก:** ระดับชั้นกำหนดมาตรการที่เหมาะสม
- **B — ผิด:** ไม่เกี่ยวกับความอ่อนไหว
- **C — ผิด:** ไม่ใช่หน้าที่ของป้าย
- **D — ผิด:** ไม่กำหนดโดยชั้นข้อมูล

### Vocabulary
| English | Thai |
|---|---|
| payroll | เงินเดือน |
| restricted | จำกัด |

**Memory Tip:** Required handling and protection = การจัดการและการปกป้องที่จำเป็น — ระดับชั้นกำหนดมาตรการที่เหมาะสม

---

## Question 32
**Topic:** Triage
**Difficulty:** Medium

**Question (EN):** An alert shows ransomware activity on a file server. Which factor should most influence its priority?
**Question (TH):** มีการแจ้งเตือน ransomware บนไฟล์เซิร์ฟเวอร์ ปัจจัยใดควรมีผลต่อการจัดลำดับมากที่สุด?

### Choices
- **A.** Number of assigned analysts
  - TH: จำนวนผู้วิเคราะห์ที่ได้รับมอบหมาย
- **B.** Time the alert was created
  - TH: เวลาที่สร้างการแจ้งเตือน
- **C.** Business impact and active spread
  - TH: ผลกระทบต่อธุรกิจและการแพร่กระจาย
- **D.** Name of the affected server
  - TH: ชื่อเซิร์ฟเวอร์ที่ได้รับผลกระทบ

**Correct Answer:** C. Business impact and active spread

### Explanation
- **A — ผิด:** เป็นทรัพยากรไม่ใช่ความรุนแรง
- **B — ผิด:** เวลาอย่างเดียวไม่บอกผลกระทบ
- **C — ถูก:** สะท้อนความรุนแรงและความเร่งด่วน
- **D — ผิด:** ชื่อไม่บอกความสำคัญ

### Vocabulary
| English | Thai |
|---|---|
| impact | ผลกระทบ |
| spread | แพร่กระจาย |

**Memory Tip:** Business impact and active spread = ผลกระทบต่อธุรกิจและการแพร่กระจาย — สะท้อนความรุนแรงและความเร่งด่วน

---

## Question 33
**Topic:** Vulnerability scanning
**Difficulty:** Medium

**Question (EN):** A scan reports a known vulnerable software version. What does this finding establish?
**Question (TH):** การสแกนรายงานเวอร์ชันซอฟต์แวร์ที่มีช่องโหว่ที่รู้จัก ผลนี้บ่งชี้อะไร?

### Choices
- **A.** An attacker has stolen data
  - TH: ผู้โจมตีขโมยข้อมูลแล้ว
- **B.** The server must be retired
  - TH: ต้องเลิกใช้เซิร์ฟเวอร์
- **C.** A potential weakness needs validation
  - TH: จุดอ่อนที่เป็นไปได้ต้องตรวจยืนยัน
- **D.** Every application function is unsafe
  - TH: ทุกฟังก์ชันไม่ปลอดภัย

**Correct Answer:** C. A potential weakness needs validation

### Explanation
- **A — ผิด:** ไม่ยืนยันการโจมตีจริง
- **B — ผิด:** ยังต้องประเมินวิธีแก้ไข
- **C — ถูก:** ผลสแกนเป็นข้อมูลเพื่อประเมินต่อ
- **D — ผิด:** สรุปเกินขอบเขต

### Vocabulary
| English | Thai |
|---|---|
| weakness | จุดอ่อน |
| establish | ยืนยัน |

**Memory Tip:** A potential weakness needs validation = จุดอ่อนที่เป็นไปได้ต้องตรวจยืนยัน — ผลสแกนเป็นข้อมูลเพื่อประเมินต่อ

---

## Question 34
**Topic:** Evidence
**Difficulty:** Medium

**Question (EN):** An investigator transfers a drive to another authorized examiner. What should be recorded?
**Question (TH):** ผู้สอบสวนส่งไดรฟ์ให้ผู้ตรวจสอบที่ได้รับอนุญาตอีกคน ควรบันทึกอะไร?

### Choices
- **A.** Software license renewal date
  - TH: วันต่ออายุลิขสิทธิ์
- **B.** Annual training attendance
  - TH: การเข้าร่วมอบรมประจำปี
- **C.** Chain of custody details
  - TH: รายละเอียดการครอบครองหลักฐาน
- **D.** New password complexity rules
  - TH: กฎความซับซ้อนรหัสผ่านใหม่

**Correct Answer:** C. Chain of custody details

### Explanation
- **A — ผิด:** ไม่เกี่ยวกับหลักฐาน
- **B — ผิด:** ไม่บันทึกการครอบครอง
- **C — ถูก:** ติดตามผู้รับส่งและเวลา
- **D — ผิด:** ไม่เกี่ยวกับการส่งหลักฐาน

### Vocabulary
| English | Thai |
|---|---|
| transfer | ส่งมอบ |
| custody | การครอบครอง |

**Memory Tip:** Chain of custody details = รายละเอียดการครอบครองหลักฐาน — ติดตามผู้รับส่งและเวลา

---

## Question 35
**Topic:** Patch verification
**Difficulty:** Easy–Medium

**Question (EN):** After installing a patch, which evidence best confirms that the intended update is present?
**Question (TH):** หลังติดตั้งแพตช์ หลักฐานใดยืนยันได้ดีที่สุดว่าอัปเดตที่ต้องการอยู่ในระบบ?

### Choices
- **A.** The approved maintenance date
  - TH: วันบำรุงรักษาที่อนุมัติ
- **B.** The downloaded patch filename
  - TH: ชื่อไฟล์แพตช์ที่ดาวน์โหลด
- **C.** The vendor's release announcement
  - TH: ประกาศออกรุ่นของผู้ขาย
- **D.** The verified installed version
  - TH: เวอร์ชันที่ติดตั้งและตรวจสอบแล้ว

**Correct Answer:** D. The verified installed version

### Explanation
- **A — ผิด:** ไม่ยืนยันผล
- **B — ผิด:** ไม่ยืนยันการติดตั้ง
- **C — ผิด:** ยืนยันเพียงว่ามีแพตช์
- **D — ถูก:** ตรวจผลจริงบนระบบ

### Vocabulary
| English | Thai |
|---|---|
| intended | ที่ตั้งใจ |
| present | มีอยู่ |

**Memory Tip:** The verified installed version = เวอร์ชันที่ติดตั้งและตรวจสอบแล้ว — ตรวจผลจริงบนระบบ

---

## Question 36
**Topic:** Patch management
**Difficulty:** Medium

**Question (EN):** A patch is available for an internet-facing server with a critical vulnerability. What should guide its scheduling?
**Question (TH):** มีแพตช์สำหรับเซิร์ฟเวอร์ที่เปิดสู่อินเทอร์เน็ตและมีช่องโหว่ร้ายแรง ควรใช้สิ่งใดกำหนดเวลา?

### Choices
- **A.** Risk and exposure assessment
  - TH: การประเมินความเสี่ยงและการเปิดรับภัย
- **B.** Size of the patch file
  - TH: ขนาดไฟล์แพตช์
- **C.** Age of the administrator account
  - TH: อายุบัญชีผู้ดูแล
- **D.** Alphabetical order of servers
  - TH: ลำดับตัวอักษรชื่อเซิร์ฟเวอร์

**Correct Answer:** A. Risk and exposure assessment

### Explanation
- **A — ถูก:** ช่วยจัดลำดับตามความเร่งด่วน
- **B — ผิด:** ไม่ใช่ตัวชี้หลักของความเสี่ยง
- **C — ผิด:** ไม่เกี่ยวกับความรุนแรง
- **D — ผิด:** ไม่สะท้อนความเสี่ยง

### Vocabulary
| English | Thai |
|---|---|
| exposure | การเปิดรับภัย |
| scheduling | การกำหนดเวลา |

**Memory Tip:** Risk and exposure assessment = การประเมินความเสี่ยงและการเปิดรับภัย — ช่วยจัดลำดับตามความเร่งด่วน

---

## Question 37
**Topic:** Hardening
**Difficulty:** Easy–Medium

**Question (EN):** A new server runs several services that the business does not need. What should the administrator do?
**Question (TH):** เซิร์ฟเวอร์ใหม่เปิดบริการหลายอย่างที่ธุรกิจไม่ต้องใช้ ผู้ดูแลควรทำอะไร?

### Choices
- **A.** Disable unnecessary services
  - TH: ปิดบริการที่ไม่จำเป็น
- **B.** Extend log retention only
  - TH: เพิ่มเวลาเก็บบันทึกเท่านั้น
- **C.** Create additional user accounts
  - TH: สร้างบัญชีเพิ่มเติม
- **D.** Increase storage capacity
  - TH: เพิ่มความจุพื้นที่เก็บข้อมูล

**Correct Answer:** A. Disable unnecessary services

### Explanation
- **A — ถูก:** ลดพื้นผิวการโจมตี
- **B — ผิด:** ไม่ลดพื้นผิวโดยตรง
- **C — ผิด:** อาจเพิ่มความเสี่ยง
- **D — ผิด:** ไม่ลดบริการที่เปิด

### Vocabulary
| English | Thai |
|---|---|
| unnecessary | ไม่จำเป็น |
| disable | ปิดใช้งาน |

**Memory Tip:** Disable unnecessary services = ปิดบริการที่ไม่จำเป็น — ลดพื้นผิวการโจมตี

---

## Question 38
**Topic:** Hashing
**Difficulty:** Easy–Medium

**Question (EN):** A technician compares a file digest with a trusted reference digest. What is being checked?
**Question (TH):** ช่างเปรียบเทียบค่าไดเจสต์ไฟล์กับค่าอ้างอิงที่เชื่อถือได้ กำลังตรวจอะไร?

### Choices
- **A.** Service availability
  - TH: ความพร้อมใช้งานบริการ
- **B.** Data integrity
  - TH: ความถูกต้องครบถ้วนของข้อมูล
- **C.** Data confidentiality
  - TH: การรักษาความลับ
- **D.** User authorization
  - TH: การอนุญาตสิทธิ์ผู้ใช้

**Correct Answer:** B. Data integrity

### Explanation
- **A — ผิด:** ไม่ตรวจความพร้อมบริการ
- **B — ถูก:** ช่วยตรวจว่าข้อมูลเปลี่ยนหรือไม่
- **C — ผิด:** แฮชไม่ได้ซ่อนเนื้อหาไฟล์
- **D — ผิด:** ไม่กำหนดสิทธิ์

### Vocabulary
| English | Thai |
|---|---|
| digest | ค่าแฮช |
| reference | ค่าอ้างอิง |

**Memory Tip:** Data integrity = ความถูกต้องครบถ้วนของข้อมูล — ช่วยตรวจว่าข้อมูลเปลี่ยนหรือไม่

---

## Question 39
**Topic:** Purple team
**Difficulty:** Easy–Medium

**Question (EN):** Attack simulators and defenders share findings and retest improved detection rules. Which approach is this?
**Question (TH):** ผู้จำลองโจมตีและผู้ป้องกันแชร์ผลและทดสอบกฎตรวจจับที่ปรับปรุงแล้ว เป็นแนวทางใด?

### Choices
- **A.** Routine asset auditing
  - TH: การตรวจสินทรัพย์ตามรอบ
- **B.** Independent red teaming
  - TH: การทำงานทีมแดงแบบอิสระ
- **C.** Purple teaming
  - TH: การทำงานแบบทีมม่วง
- **D.** Disaster recovery testing
  - TH: การทดสอบกู้คืนภัยพิบัติ

**Correct Answer:** C. Purple teaming

### Explanation
- **A — ผิด:** ไม่ใช่การทดสอบโจมตีร่วมกัน
- **B — ผิด:** ไม่เน้นร่วมมือโดยตรง
- **C — ถูก:** ร่วมมือปรับปรุงการตรวจจับ
- **D — ผิด:** เน้นคืนบริการ

### Vocabulary
| English | Thai |
|---|---|
| finding | สิ่งที่พบ |
| retest | ทดสอบซ้ำ |

**Memory Tip:** Purple teaming = การทำงานแบบทีมม่วง — ร่วมมือปรับปรุงการตรวจจับ

---

## Question 40
**Topic:** Preservation
**Difficulty:** Medium

**Question (EN):** An investigation requires records beyond their normal retention period. What should the custodian do under an active hold?
**Question (TH):** การสอบสวนต้องใช้ข้อมูลเกินระยะเก็บปกติ ผู้ดูแลควรทำอะไรเมื่อมีคำสั่งระงับการลบ?

### Choices
- **A.** Delete records on schedule
  - TH: ลบข้อมูลตามกำหนด
- **B.** Preserve the covered records
  - TH: เก็บรักษาข้อมูลที่อยู่ในขอบเขต
- **C.** Change the original timestamps
  - TH: เปลี่ยนเวลาเดิมของข้อมูล
- **D.** Publish the records internally
  - TH: เผยแพร่ข้อมูลภายใน

**Correct Answer:** B. Preserve the covered records

### Explanation
- **A — ผิด:** ขัดกับคำสั่งระงับ
- **B — ถูก:** ปฏิบัติตามคำสั่งระงับ
- **C — ผิด:** อาจทำลายความน่าเชื่อถือ
- **D — ผิด:** ไม่จำเป็นและอาจละเมิดสิทธิ์

### Vocabulary
| English | Thai |
|---|---|
| preserve | เก็บรักษา |
| covered | อยู่ในขอบเขต |

**Memory Tip:** Preserve the covered records = เก็บรักษาข้อมูลที่อยู่ในขอบเขต — ปฏิบัติตามคำสั่งระงับ

---

## Question 41
**Topic:** SAST
**Difficulty:** Easy–Medium

**Question (EN):** Developers inspect application code for security flaws before running it. Which testing method fits?
**Question (TH):** นักพัฒนาตรวจโค้ดหาข้อบกพร่องด้านความปลอดภัยก่อนรัน วิธีใดเหมาะ?

### Choices
- **A.** Static application security testing
  - TH: การทดสอบความปลอดภัยแอปแบบสถิต
- **B.** Physical penetration testing
  - TH: การทดสอบเจาะระบบทางกายภาพ
- **C.** Dynamic application security testing
  - TH: การทดสอบความปลอดภัยแอปแบบไดนามิก
- **D.** Network availability testing
  - TH: การทดสอบความพร้อมเครือข่าย

**Correct Answer:** A. Static application security testing

### Explanation
- **A — ถูก:** วิเคราะห์โค้ดโดยไม่ต้องรัน
- **B — ผิด:** ตรวจการควบคุมทางกายภาพ
- **C — ผิด:** ทดสอบแอปที่กำลังทำงาน
- **D — ผิด:** ไม่ตรวจโค้ด

### Vocabulary
| English | Thai |
|---|---|
| inspect | ตรวจสอบ |
| flaw | ข้อบกพร่อง |

**Memory Tip:** Static application security testing = การทดสอบความปลอดภัยแอปแบบสถิต — วิเคราะห์โค้ดโดยไม่ต้องรัน

---

## Question 42
**Topic:** Change management
**Difficulty:** Medium

**Question (EN):** An administrator proposes a firewall rule change. What should be documented before approval?
**Question (TH):** ผู้ดูแลเสนอเปลี่ยนกฎไฟร์วอลล์ ควรบันทึกอะไรก่อนอนุมัติ?

### Choices
- **A.** The next annual audit date
  - TH: วันตรวจสอบประจำปีครั้งถัดไป
- **B.** Only the final test result
  - TH: เฉพาะผลทดสอบสุดท้าย
- **C.** Expected impact and rollback plan
  - TH: ผลกระทบที่คาดและแผนย้อนกลับ
- **D.** Only the administrator's name
  - TH: เฉพาะชื่อผู้ดูแล

**Correct Answer:** C. Expected impact and rollback plan

### Explanation
- **A — ผิด:** ไม่ใช่ข้อมูลหลักของการเปลี่ยน
- **B — ผิด:** ไม่ครอบคลุมแผนก่อนเปลี่ยน
- **C — ถูก:** ช่วยประเมินและจัดการความเสี่ยง
- **D — ผิด:** ไม่พอประเมินผลกระทบ

### Vocabulary
| English | Thai |
|---|---|
| propose | เสนอ |
| rollback | ย้อนกลับ |

**Memory Tip:** Expected impact and rollback plan = ผลกระทบที่คาดและแผนย้อนกลับ — ช่วยประเมินและจัดการความเสี่ยง

---

## Question 43
**Topic:** Exercises
**Difficulty:** Easy–Medium

**Question (EN):** Managers discuss a simulated breach without operating any technical tools. Which exercise is this?
**Question (TH):** ผู้จัดการอภิปรายเหตุข้อมูลรั่วจำลองโดยไม่ใช้เครื่องมือจริง เป็นการฝึกแบบใด?

### Choices
- **A.** Failover test
  - TH: การทดสอบสลับระบบ
- **B.** Tabletop exercise
  - TH: การฝึกอภิปรายสถานการณ์
- **C.** Penetration test
  - TH: การทดสอบเจาะระบบ
- **D.** Vulnerability scan
  - TH: การสแกนช่องโหว่

**Correct Answer:** B. Tabletop exercise

### Explanation
- **A — ผิด:** ทดสอบระบบสำรอง
- **B — ถูก:** เน้นบทบาทและการตัดสินใจ
- **C — ผิด:** ทดสอบทางเทคนิคจริงตามขอบเขต
- **D — ผิด:** ตรวจหาช่องโหว่

### Vocabulary
| English | Thai |
|---|---|
| simulated | จำลอง |
| discuss | อภิปราย |

**Memory Tip:** Tabletop exercise = การฝึกอภิปรายสถานการณ์ — เน้นบทบาทและการตัดสินใจ

---

## Question 44
**Topic:** Social engineering
**Difficulty:** Easy–Medium

**Question (EN):** A caller claims to be from IT and requests an employee's password. What should the employee do?
**Question (TH):** ผู้โทรอ้างว่าเป็นฝ่าย IT และขอรหัสผ่านพนักงาน พนักงานควรทำอะไร?

### Choices
- **A.** Send the password by email instead
  - TH: ส่งรหัสผ่านทางอีเมลแทน
- **B.** Share a temporary account password
  - TH: แชร์รหัสผ่านบัญชีชั่วคราว
- **C.** Ask the caller to promise confidentiality
  - TH: ขอให้ผู้โทรสัญญาว่าจะเก็บเป็นความลับ
- **D.** Refuse and report through approved channels
  - TH: ปฏิเสธและรายงานผ่านช่องทางที่อนุมัติ

**Correct Answer:** D. Refuse and report through approved channels

### Explanation
- **A — ผิด:** ยังเปิดเผยข้อมูลลับ
- **B — ผิด:** ยังเป็นการเปิดเผยข้อมูลลับ
- **C — ผิด:** ไม่ยืนยันตัวตนและไม่ปลอดภัย
- **D — ถูก:** ป้องกันการเปิดเผยรหัสผ่านและแจ้งภัย

### Vocabulary
| English | Thai |
|---|---|
| caller | ผู้โทร |
| refuse | ปฏิเสธ |

**Memory Tip:** Refuse and report through approved channels = ปฏิเสธและรายงานผ่านช่องทางที่อนุมัติ — ป้องกันการเปิดเผยรหัสผ่านและแจ้งภัย

---

## Question 45
**Topic:** IR recovery
**Difficulty:** Medium

**Question (EN):** A clean server has been rebuilt after an incident. What should occur before normal use resumes?
**Question (TH):** เซิร์ฟเวอร์สะอาดถูกสร้างใหม่หลังเหตุ ควรทำอะไรก่อนกลับใช้งานปกติ?

### Choices
- **A.** Close the case without testing
  - TH: ปิดเคสโดยไม่ทดสอบ
- **B.** Disable monitoring on the server
  - TH: ปิดการเฝ้าระวังเซิร์ฟเวอร์
- **C.** Delete all incident records
  - TH: ลบบันทึกเหตุทั้งหมด
- **D.** Validate security and service functions
  - TH: ตรวจสอบความปลอดภัยและการทำงาน

**Correct Answer:** D. Validate security and service functions

### Explanation
- **A — ผิด:** ยังไม่ยืนยันความพร้อม
- **B — ผิด:** ลดความสามารถตรวจเหตุซ้ำ
- **C — ผิด:** อาจทำลายหลักฐาน
- **D — ถูก:** ยืนยันความพร้อมก่อนคืนบริการ

### Vocabulary
| English | Thai |
|---|---|
| rebuilt | สร้างใหม่ |
| resume | กลับมาดำเนินต่อ |

**Memory Tip:** Validate security and service functions = ตรวจสอบความปลอดภัยและการทำงาน — ยืนยันความพร้อมก่อนคืนบริการ

---

## Question 46
**Topic:** Security policies
**Difficulty:** Easy–Medium

**Question (EN):** An employee wants to install personal software on a company laptop. Which policy should guide this decision?
**Question (TH):** พนักงานต้องการติดตั้งซอฟต์แวร์ส่วนตัวบนแล็ปท็อปบริษัท นโยบายใดควรชี้นำการตัดสินใจ?

### Choices
- **A.** Media disposal procedure
  - TH: ขั้นตอนกำจัดสื่อ
- **B.** Data retention policy
  - TH: นโยบายระยะเวลาเก็บข้อมูล
- **C.** Incident communication plan
  - TH: แผนสื่อสารเมื่อเกิดเหตุ
- **D.** Acceptable use policy
  - TH: นโยบายการใช้งานที่ยอมรับได้

**Correct Answer:** D. Acceptable use policy

### Explanation
- **A — ผิด:** กำหนดการเลิกใช้สื่อ
- **B — ผิด:** กำหนดการเก็บข้อมูล
- **C — ผิด:** กำหนดการสื่อสารระหว่างเหตุ
- **D — ถูก:** กำหนดการใช้ทรัพยากรองค์กรที่อนุญาต

### Vocabulary
| English | Thai |
|---|---|
| personal | ส่วนตัว |
| acceptable | ยอมรับได้ |

**Memory Tip:** Acceptable use policy = นโยบายการใช้งานที่ยอมรับได้ — กำหนดการใช้ทรัพยากรองค์กรที่อนุญาต

---

## Question 47
**Topic:** IR preparation
**Difficulty:** Easy–Medium

**Question (EN):** Before any incident occurs, a manager assigns response roles and contact details. Which phase is this?
**Question (TH):** ก่อนเกิดเหตุ ผู้จัดการกำหนดบทบาทและข้อมูลติดต่อของทีม อยู่ในขั้นใด?

### Choices
- **A.** Eradication
  - TH: การกำจัด
- **B.** Containment
  - TH: การจำกัดวง
- **C.** Recovery
  - TH: การกู้คืน
- **D.** Preparation
  - TH: การเตรียมพร้อม

**Correct Answer:** D. Preparation

### Explanation
- **A — ผิด:** กำจัดสาเหตุภัย
- **B — ผิด:** ลดการแพร่หลังพบเหตุ
- **C — ผิด:** คืนบริการอย่างปลอดภัย
- **D — ถูก:** กำหนดความพร้อมก่อนเกิดเหตุ

### Vocabulary
| English | Thai |
|---|---|
| assign | มอบหมาย |
| occur | เกิดขึ้น |

**Memory Tip:** Preparation = การเตรียมพร้อม — กำหนดความพร้อมก่อนเกิดเหตุ

---

## Question 48
**Topic:** Digital signature
**Difficulty:** Medium

**Question (EN):** A signed public notice can be read by anyone. What does a valid signature primarily support?
**Question (TH):** ประกาศสาธารณะที่ลงนามอ่านได้ทุกคน ลายมือชื่อที่ตรวจสอบผ่านสนับสนุนอะไรเป็นหลัก?

### Choices
- **A.** Authorization and account provisioning
  - TH: การอนุญาตสิทธิ์และสร้างบัญชี
- **B.** Availability and service recovery
  - TH: ความพร้อมใช้งานและกู้คืนบริการ
- **C.** Confidentiality and user privacy
  - TH: ความลับและความเป็นส่วนตัว
- **D.** Integrity and signer authenticity
  - TH: ความถูกต้องครบถ้วนและความแท้จริงของผู้ลงนาม

**Correct Answer:** D. Integrity and signer authenticity

### Explanation
- **A — ผิด:** ไม่กำหนดสิทธิ์
- **B — ผิด:** ไม่เกี่ยวกับการลงนาม
- **C — ผิด:** เนื้อหายังอ่านได้
- **D — ถูก:** เมื่อกุญแจตรวจสอบเชื่อถือได้ จะยืนยันแหล่งที่มาและข้อมูล

### Vocabulary
| English | Thai |
|---|---|
| notice | ประกาศ |
| signer | ผู้ลงนาม |

**Memory Tip:** Integrity and signer authenticity = ความถูกต้องครบถ้วนและความแท้จริงของผู้ลงนาม — เมื่อกุญแจตรวจสอบเชื่อถือได้ จะยืนยันแหล่งที่มาและข้อมูล

---

## Question 49
**Topic:** Symmetric encryption
**Difficulty:** Easy–Medium

**Question (EN):** Two systems already share a protected secret key. Which mechanism efficiently protects a large data transfer?
**Question (TH):** สองระบบมีกุญแจลับร่วมที่ได้รับการปกป้อง กลไกใดเหมาะกับการปกป้องข้อมูลปริมาณมากระหว่างส่ง?

### Choices
- **A.** AES encryption
  - TH: การเข้ารหัส AES
- **B.** RSA digital signature
  - TH: ลายมือชื่อดิจิทัล RSA
- **C.** SHA-256 hashing
  - TH: การแฮช SHA-256
- **D.** File compression
  - TH: การบีบอัดไฟล์

**Correct Answer:** A. AES encryption

### Explanation
- **A — ถูก:** เข้ารหัสแบบสมมาตรเหมาะกับข้อมูลจำนวนมาก
- **B — ผิด:** ใช้ตรวจความถูกต้องและแหล่งที่มา
- **C — ผิด:** ไม่รักษาความลับของเนื้อหา
- **D — ผิด:** ไม่ใช่การเข้ารหัส

### Vocabulary
| English | Thai |
|---|---|
| efficiently | อย่างมีประสิทธิภาพ |
| transfer | การส่ง |

**Memory Tip:** AES encryption = การเข้ารหัส AES — เข้ารหัสแบบสมมาตรเหมาะกับข้อมูลจำนวนมาก

---

## Question 50
**Topic:** IR review
**Difficulty:** Easy–Medium

**Question (EN):** After normal operations resume, responders discuss delays and update their procedures. What is this activity?
**Question (TH):** หลังระบบกลับปกติ ทีมอภิปรายความล่าช้าและปรับขั้นตอน เป็นกิจกรรมใด?

### Choices
- **A.** Threat containment
  - TH: การจำกัดวงภัย
- **B.** Initial detection
  - TH: การตรวจจับเบื้องต้น
- **C.** Lessons learned
  - TH: การสรุปบทเรียน
- **D.** Malware eradication
  - TH: การกำจัดมัลแวร์

**Correct Answer:** C. Lessons learned

### Explanation
- **A — ผิด:** หยุดการแพร่
- **B — ผิด:** เกิดก่อนยืนยันเหตุ
- **C — ถูก:** ปรับปรุงการตอบสนองในอนาคต
- **D — ผิด:** กำจัดภัยจากระบบ

### Vocabulary
| English | Thai |
|---|---|
| delay | ความล่าช้า |
| procedure | ขั้นตอน |

**Memory Tip:** Lessons learned = การสรุปบทเรียน — ปรับปรุงการตอบสนองในอนาคต

---

## Answer Key
| Question | Answer |
|---|---|
| 1 | A |
| 2 | B |
| 3 | B |
| 4 | B |
| 5 | D |
| 6 | A |
| 7 | D |
| 8 | D |
| 9 | A |
| 10 | D |
| 11 | A |
| 12 | C |
| 13 | D |
| 14 | D |
| 15 | B |
| 16 | C |
| 17 | A |
| 18 | A |
| 19 | C |
| 20 | C |
| 21 | A |
| 22 | B |
| 23 | C |
| 24 | A |
| 25 | B |
| 26 | C |
| 27 | B |
| 28 | B |
| 29 | C |
| 30 | B |
| 31 | A |
| 32 | C |
| 33 | C |
| 34 | C |
| 35 | D |
| 36 | A |
| 37 | A |
| 38 | B |
| 39 | C |
| 40 | B |
| 41 | A |
| 42 | C |
| 43 | B |
| 44 | D |
| 45 | D |
| 46 | D |
| 47 | D |
| 48 | D |
| 49 | A |
| 50 | C |