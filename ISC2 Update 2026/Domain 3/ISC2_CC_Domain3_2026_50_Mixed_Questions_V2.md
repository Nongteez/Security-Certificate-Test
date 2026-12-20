# ISC2 CC Domain 3 — IAM Concepts | Mixed Practice Version 2

50 newly authored practice questions (D3-120–169). ไม่ใช่ข้อสอบจริง ISC2. ขอบเขตตาม Exam Outline ที่ผู้ใช้ให้มา; หัวข้อย่อยเป็นการขยายเพื่อฝึกสอบ ไม่ใช่รายการทางการทั้งหมด.

## Question D3-120

Domain: 3
Exam Objective: 3.1
Topic: Review — Dormant account
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
An active account has not been used for a year. What should a reviewer do FIRST?

### Question (TH)
บัญชีที่ยังเปิดอยู่ไม่ได้ใช้งานหนึ่งปี ผู้ทบทวนควรทำอะไรก่อน?

### Options (EN)
A. Assume it is safe because it is unused
B. Increase its permissions
C. Verify whether a legitimate business need remains
D. Reset every user's password

### Options (TH)
A. ถือว่าปลอดภัยเพราะไม่ได้ใช้
B. เพิ่มสิทธิ์บัญชี
C. ตรวจว่ายังมีความจำเป็นทางธุรกิจหรือไม่
D. รีเซ็ตรหัสผ่านทุกคน

### Correct Answer
C
EN: Verify whether a legitimate business need remains
TH: ตรวจว่ายังมีความจำเป็นทางธุรกิจหรือไม่

### Explanation
- A. Assume it is safe because it is unused — ไม่ถูก: บัญชีอาจถูกนำไปใช้โดยมิชอบ
- B. Increase its permissions — ไม่ถูก: เพิ่มความเสี่ยง
- C. Verify whether a legitimate business need remains — ถูก: บัญชีอาจไม่จำเป็นหรือเป็นบัญชีสำรองที่ได้รับอนุมัติ
- D. Reset every user's password — ไม่ถูก: ไม่ตรงกับปัญหา

### Vocabulary
- Dormant | ดอร์แมนต์ | ไม่ได้ใช้งาน

### Thinking Guide
การไม่ใช้งานเป็นสัญญาณให้ตรวจสอบ

### Memory Tip
บัญชีอาจไม่จำเป็นหรือเป็นบัญชีสำรองที่ได้รับอนุมัติ

---

## Question D3-121

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — ABAC missing attribute
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A policy requires a verified department attribute. The attribute is missing and policy denies incomplete requests. What happens?

### Question (TH)
นโยบายต้องการคุณลักษณะแผนกที่ตรวจสอบแล้ว แต่ข้อมูลขาดและนโยบายปฏิเสธคำขอไม่ครบ ผลคืออะไร?

### Options (EN)
A. Access is granted by default
B. The resource becomes public
C. Access is denied
D. The user becomes an administrator

### Options (TH)
A. อนุญาตโดยปริยาย
B. ทรัพยากรกลายเป็นสาธารณะ
C. ปฏิเสธการเข้าถึง
D. ผู้ใช้กลายเป็นผู้ดูแล

### Correct Answer
C
EN: Access is denied
TH: ปฏิเสธการเข้าถึง

### Explanation
- A. Access is granted by default — ไม่ถูก: ขัดนโยบายที่ระบุ
- B. The resource becomes public — ไม่ถูก: ไม่ใช่ผลของข้อมูลขาด
- C. Access is denied — ถูก: ไม่สามารถยืนยันเงื่อนไขบังคับได้
- D. The user becomes an administrator — ไม่ถูก: ไม่มีเหตุให้เพิ่มสิทธิ์

### Vocabulary
- Missing | มิสซิง | ขาดหาย

### Thinking Guide
ใช้เงื่อนไขที่โจทย์ระบุโดยไม่สมมติข้อมูลเพิ่ม

### Memory Tip
ไม่สามารถยืนยันเงื่อนไขบังคับได้

---

## Question D3-122

Domain: 3
Exam Objective: 3.2
Topic: Separation of Duties — Static SoD
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A policy prohibits assigning both auditor and system administrator roles to one identity. What type of SoD is this?

### Question (TH)
นโยบายห้ามมอบบทบาทผู้ตรวจสอบและผู้ดูแลระบบให้ตัวตนเดียวกัน เป็น SoD ประเภทใด?

### Options (EN)
A. Dynamic separation of duties
B. Identity federation
C. Static separation of duties
D. Password rotation

### Options (TH)
A. การแบ่งหน้าที่แบบไดนามิก
B. การเชื่อมโยงตัวตน
C. การแบ่งหน้าที่แบบคงที่
D. การเปลี่ยนรหัสผ่าน

### Correct Answer
C
EN: Static separation of duties
TH: การแบ่งหน้าที่แบบคงที่

### Explanation
- A. Dynamic separation of duties — ไม่ถูก: จำกัดการเปิดใช้บทบาทหรือการกระทำในบริบท
- B. Identity federation — ไม่ถูก: เกี่ยวกับความเชื่อถือข้ามระบบ
- C. Static separation of duties — ถูก: ห้ามถือบทบาทขัดแย้งพร้อมกันตั้งแต่การมอบหมาย
- D. Password rotation — ไม่ถูก: จัดการข้อมูลรับรอง

### Vocabulary
- Static | สแตติก | คงที่

### Thinking Guide
ดูว่าข้อห้ามเกิดตอนมอบบทบาทหรือตอนใช้งาน

### Memory Tip
ห้ามถือบทบาทขัดแย้งพร้อมกันตั้งแต่การมอบหมาย

---

## Question D3-123

Domain: 3
Exam Objective: 3.1
Topic: Provision — Birthright access
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
Which access is an example of birthright access for a new employee?

### Question (TH)
สิทธิ์ใดเป็นตัวอย่างสิทธิ์พื้นฐานที่ได้รับตามสถานะพนักงานใหม่?

### Options (EN)
A. Access to every payroll record
B. Emergency recovery credentials
C. Database administrator rights
D. Standard employee email under an approved baseline

### Options (TH)
A. สิทธิ์ดูเงินเดือนทุกคน
B. ข้อมูลรับรองกู้คืนฉุกเฉิน
C. สิทธิ์ผู้ดูแลฐานข้อมูล
D. อีเมลพนักงานมาตรฐานตามชุดสิทธิ์ที่อนุมัติ

### Correct Answer
D
EN: Standard employee email under an approved baseline
TH: อีเมลพนักงานมาตรฐานตามชุดสิทธิ์ที่อนุมัติ

### Explanation
- A. Access to every payroll record — ไม่ถูก: ไม่ใช่สิทธิ์พื้นฐานทั่วไป
- B. Emergency recovery credentials — ไม่ถูก: เป็นสิทธิ์พิเศษ
- C. Database administrator rights — ไม่ถูก: เป็นสิทธิ์เฉพาะหน้าที่
- D. Standard employee email under an approved baseline — ถูก: เป็นสิทธิ์พื้นฐานตามสถานะ

### Vocabulary
- Baseline | เบสไลน์ | ค่าหรือชุดมาตรฐาน

### Thinking Guide
แยกสิทธิ์พื้นฐานจากสิทธิ์พิเศษ

### Memory Tip
เป็นสิทธิ์พื้นฐานตามสถานะ

---

## Question D3-124

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — ABAC resource attribute
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
Which is an example of a resource attribute in ABAC?

### Question (TH)
ข้อใดเป็นตัวอย่างคุณลักษณะของทรัพยากรใน ABAC?

### Options (EN)
A. The sensitivity of a requested document
B. The current time
C. The user's department
D. The user's employee status

### Options (TH)
A. ระดับความอ่อนไหวของเอกสารที่ร้องขอ
B. เวลาปัจจุบัน
C. แผนกผู้ใช้
D. สถานะพนักงานของผู้ใช้

### Correct Answer
A
EN: The sensitivity of a requested document
TH: ระดับความอ่อนไหวของเอกสารที่ร้องขอ

### Explanation
- A. The sensitivity of a requested document — ถูก: เป็นคุณสมบัติของทรัพยากร
- B. The current time — ไม่ถูก: เป็นคุณลักษณะสภาพแวดล้อม
- C. The user's department — ไม่ถูก: เป็นคุณลักษณะผู้ร้องขอ
- D. The user's employee status — ไม่ถูก: เป็นคุณลักษณะผู้ร้องขอ

### Vocabulary
- Sensitivity | เซนซิทิวิตี | ความอ่อนไหว

### Thinking Guide
แยกผู้ร้องขอ ทรัพยากร และสภาพแวดล้อม

### Memory Tip
เป็นคุณสมบัติของทรัพยากร

---

## Question D3-125

Domain: 3
Exam Objective: 3.1
Topic: Provision — Pre-staged account
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
An employee starts next Monday. An account is prepared today. Which control BEST prevents early access?

### Question (TH)
พนักงานเริ่มงานวันจันทร์หน้า บัญชีถูกเตรียมวันนี้ การควบคุมใดป้องกันการเข้าถึงก่อนเวลาได้ดีที่สุด?

### Options (EN)
A. Delete the approved role
B. Grant administrator access temporarily
C. Keep the account disabled until the approved start date
D. Send the password today and enable access

### Options (TH)
A. ลบบทบาทที่อนุมัติ
B. ให้สิทธิ์ผู้ดูแลชั่วคราว
C. ปิดบัญชีไว้จนถึงวันเริ่มงานที่อนุมัติ
D. ส่งรหัสผ่านและเปิดสิทธิ์วันนี้

### Correct Answer
C
EN: Keep the account disabled until the approved start date
TH: ปิดบัญชีไว้จนถึงวันเริ่มงานที่อนุมัติ

### Explanation
- A. Delete the approved role — ไม่ถูก: ไม่จำเป็นต่อการควบคุมเวลา
- B. Grant administrator access temporarily — ไม่ถูก: เพิ่มความเสี่ยงโดยไม่จำเป็น
- C. Keep the account disabled until the approved start date — ถูก: ป้องกันการใช้ก่อนกำหนด
- D. Send the password today and enable access — ไม่ถูก: เปิดช่องให้เข้าถึงก่อนเวลา

### Vocabulary
- Start date | สตาร์ต เดต | วันเริ่มงาน

### Thinking Guide
แยกการเตรียมบัญชีจากการเปิดใช้งาน

### Memory Tip
ป้องกันการใช้ก่อนกำหนด

---

## Question D3-126

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — SCIM
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
Which standard is designed to automate user account provisioning between systems?

### Question (TH)
มาตรฐานใดออกแบบเพื่อสร้างและจัดการบัญชีระหว่างระบบโดยอัตโนมัติ?

### Options (EN)
A. SCIM
B. DNS
C. SAML
D. SMTP

### Options (TH)
A. มาตรฐาน SCIM
B. ระบบ DNS
C. มาตรฐาน SAML
D. โปรโตคอล SMTP

### Correct Answer
A
EN: SCIM
TH: มาตรฐาน SCIM

### Explanation
- A. SCIM — ถูก: ใช้แลกเปลี่ยนและจัดการข้อมูลผู้ใช้และกลุ่ม
- B. DNS — ไม่ถูก: แปลงชื่อโดเมน
- C. SAML — ไม่ถูก: เน้นแลกเปลี่ยน assertion ด้านตัวตน
- D. SMTP — ไม่ถูก: ส่งอีเมล

### Vocabulary
- Provisioning | โพรวิชันนิง | การจัดเตรียมบัญชีและสิทธิ์

### Thinking Guide
แยกการจัดการบัญชีจากการเข้าสู่ระบบ

### Memory Tip
ใช้แลกเปลี่ยนและจัดการข้อมูลผู้ใช้และกลุ่ม

---

## Question D3-127

Domain: 3
Exam Objective: 3.1
Topic: Review — Review evidence
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
What should an access reviewer compare with actual permissions?

### Question (TH)
ผู้ทบทวนสิทธิ์ควรเปรียบเทียบสิทธิ์จริงกับอะไร?

### Options (EN)
A. The oldest password only
B. The user's preferred wallpaper
C. The number of monitors
D. Current approved business requirements

### Options (TH)
A. เฉพาะรหัสผ่านที่เก่าที่สุด
B. ภาพพื้นหลังที่ผู้ใช้ชอบ
C. จำนวนจอภาพ
D. ความต้องการทางธุรกิจปัจจุบันที่อนุมัติ

### Correct Answer
D
EN: Current approved business requirements
TH: ความต้องการทางธุรกิจปัจจุบันที่อนุมัติ

### Explanation
- A. The oldest password only — ไม่ถูก: ไม่แสดงความเหมาะสมของสิทธิ์
- B. The user's preferred wallpaper — ไม่ถูก: ไม่เกี่ยวกับสิทธิ์
- C. The number of monitors — ไม่ถูก: ไม่แสดงความจำเป็น
- D. Current approved business requirements — ถูก: ใช้ตัดสินว่าสิทธิ์ยังจำเป็นหรือไม่

### Vocabulary
- Actual | แอ็กชวล | ที่มีอยู่จริง

### Thinking Guide
ตรวจความสอดคล้องกับหน้าที่ปัจจุบัน

### Memory Tip
ใช้ตัดสินว่าสิทธิ์ยังจำเป็นหรือไม่

---

## Question D3-128

Domain: 3
Exam Objective: 3.1
Topic: Provision — Contractor sponsor
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
Which information is MOST useful when provisioning a temporary contractor account?

### Question (TH)
ข้อมูลใดมีประโยชน์ที่สุดเมื่อสร้างบัญชีผู้รับเหมาชั่วคราว?

### Options (EN)
A. Office wall color
B. Favorite browser
C. Personal social media followers
D. Approved sponsor and contract end date

### Options (TH)
A. สีผนังสำนักงาน
B. เบราว์เซอร์ที่ชอบ
C. ผู้ติดตามโซเชียลส่วนตัว
D. ผู้รับผิดชอบที่อนุมัติและวันสิ้นสุดสัญญา

### Correct Answer
D
EN: Approved sponsor and contract end date
TH: ผู้รับผิดชอบที่อนุมัติและวันสิ้นสุดสัญญา

### Explanation
- A. Office wall color — ไม่ถูก: ไม่เกี่ยวข้อง
- B. Favorite browser — ไม่ถูก: ไม่กำหนดสิทธิ์
- C. Personal social media followers — ไม่ถูก: ไม่ใช่ข้อมูลอนุมัติสิทธิ์
- D. Approved sponsor and contract end date — ถูก: ช่วยกำหนดความรับผิดชอบและอายุสิทธิ์

### Vocabulary
- Sponsor | สปอนเซอร์ | ผู้รับผิดชอบสนับสนุน

### Thinking Guide
คิดถึงผู้รับผิดชอบและระยะเวลาการเข้าถึง

### Memory Tip
ช่วยกำหนดความรับผิดชอบและอายุสิทธิ์

---

## Question D3-129

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — OIDC
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
Which technology adds an identity authentication layer on top of OAuth 2.0?

### Question (TH)
เทคโนโลยีใดเพิ่มชั้นการยืนยันตัวตนบน OAuth 2.0?

### Options (EN)
A. SMTP
B. OpenID Connect
C. SCIM
D. SSH

### Options (TH)
A. โปรโตคอล SMTP
B. โอเพนไอดี คอนเน็กต์
C. มาตรฐาน SCIM
D. โปรโตคอล SSH

### Correct Answer
B
EN: OpenID Connect
TH: โอเพนไอดี คอนเน็กต์

### Explanation
- A. SMTP — ไม่ถูก: ส่งอีเมล
- B. OpenID Connect — ถูก: เพิ่มข้อมูลยืนยันตัวตนบน OAuth 2.0
- C. SCIM — ไม่ถูก: จัดการบัญชี
- D. SSH — ไม่ถูก: เชื่อมต่อระยะไกลอย่างปลอดภัย

### Vocabulary
- Layer | เลเยอร์ | ชั้น

### Thinking Guide
แยกมาตรฐานยืนยันตัวตนจากการมอบอำนาจ

### Memory Tip
เพิ่มข้อมูลยืนยันตัวตนบน OAuth 2.0

---

## Question D3-130

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — Account recovery
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
A help desk receives a request to reset an MFA device. What should it do FIRST?

### Question (TH)
ฝ่ายช่วยเหลือได้รับคำขอรีเซ็ตอุปกรณ์ MFA ควรทำอะไรก่อน?

### Options (EN)
A. Disable MFA permanently
B. Trust the caller's name alone
C. Send recovery codes to an unverified address
D. Verify the requester using the approved recovery procedure

### Options (TH)
A. ปิด MFA ถาวร
B. เชื่อชื่อผู้โทรอย่างเดียว
C. ส่งรหัสกู้คืนไปที่อยู่ที่ไม่ตรวจสอบ
D. ตรวจสอบผู้ร้องขอตามขั้นตอนกู้คืนที่อนุมัติ

### Correct Answer
D
EN: Verify the requester using the approved recovery procedure
TH: ตรวจสอบผู้ร้องขอตามขั้นตอนกู้คืนที่อนุมัติ

### Explanation
- A. Disable MFA permanently — ไม่ถูก: ลดการป้องกัน
- B. Trust the caller's name alone — ไม่ถูก: ชื่อไม่ใช่หลักฐานเพียงพอ
- C. Send recovery codes to an unverified address — ไม่ถูก: เสี่ยงเปิดเผยข้อมูลรับรอง
- D. Verify the requester using the approved recovery procedure — ถูก: ป้องกันการยึดบัญชีผ่านช่องทางกู้คืน

### Vocabulary
- Recovery | รีคัฟเวอรี | การกู้คืน

### Thinking Guide
ช่องทางกู้คืนต้องมีการตรวจสอบผู้ร้องขอ

### Memory Tip
ป้องกันการยึดบัญชีผ่านช่องทางกู้คืน

---

## Question D3-131

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — MAC integrity of labels
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
In a MAC system, who should be allowed to change a document's security classification?

### Question (TH)
ในระบบ MAC ใครควรได้รับอนุญาตให้เปลี่ยนชั้นความลับของเอกสาร?

### Options (EN)
A. Any guest user
B. Any user who can read it
C. Any file owner automatically
D. An authority designated by the central security policy

### Options (TH)
A. ผู้ใช้แขกทุกคน
B. ผู้ใช้ทุกคนที่อ่านได้
C. เจ้าของไฟล์ทุกคนโดยอัตโนมัติ
D. ผู้มีอำนาจที่นโยบายความปลอดภัยส่วนกลางกำหนด

### Correct Answer
D
EN: An authority designated by the central security policy
TH: ผู้มีอำนาจที่นโยบายความปลอดภัยส่วนกลางกำหนด

### Explanation
- A. Any guest user — ไม่ถูก: ไม่มีอำนาจตามนโยบาย
- B. Any user who can read it — ไม่ถูก: สิทธิ์อ่านไม่ใช่อำนาจเปลี่ยนชั้น
- C. Any file owner automatically — ไม่ถูก: เจ้าของไม่สามารถข้ามนโยบายบังคับ
- D. An authority designated by the central security policy — ถูก: การเปลี่ยนป้ายกำกับต้องอยู่ภายใต้นโยบายบังคับ

### Vocabulary
- Classification | แคลสซิฟิเคชัน | การจัดชั้น

### Thinking Guide
แยกสิทธิ์อ่านจากอำนาจกำหนดป้าย

### Memory Tip
การเปลี่ยนป้ายกำกับต้องอยู่ภายใต้นโยบายบังคับ

---

## Question D3-132

Domain: 3
Exam Objective: 3.2
Topic: Separation of Duties — Compensating control
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A small team cannot fully separate deployment and approval duties. Which compensating control BEST reduces risk?

### Question (TH)
ทีมเล็กไม่สามารถแยกหน้าที่นำระบบขึ้นใช้งานกับอนุมัติได้เต็มที่ มาตรการชดเชยใดลดความเสี่ยงได้ดีที่สุด?

### Options (EN)
A. Independent review of protected deployment logs
B. Allow staff to erase their logs
C. Share one administrator identity
D. Remove all approval records

### Options (TH)
A. ให้ผู้ตรวจอิสระตรวจบันทึกการนำระบบขึ้นใช้งานที่ได้รับการปกป้อง
B. ให้พนักงานลบบันทึกตนเอง
C. ใช้ตัวตนผู้ดูแลร่วมกัน
D. ลบระเบียนอนุมัติทั้งหมด

### Correct Answer
A
EN: Independent review of protected deployment logs
TH: ให้ผู้ตรวจอิสระตรวจบันทึกการนำระบบขึ้นใช้งานที่ได้รับการปกป้อง

### Explanation
- A. Independent review of protected deployment logs — ถูก: ช่วยตรวจจับการใช้หน้าที่โดยมิชอบแม้ไม่เทียบเท่าการป้องกันล่วงหน้า
- B. Allow staff to erase their logs — ไม่ถูก: ลดความสามารถตรวจสอบ
- C. Share one administrator identity — ไม่ถูก: ลดความรับผิดชอบรายบุคคล
- D. Remove all approval records — ไม่ถูก: ทำลายหลักฐาน

### Vocabulary
- Compensating | คอมเพนเซทิง | ที่ชดเชย

### Thinking Guide
หาวิธีลดความเสี่ยงเมื่อมาตรการหลักทำไม่ได้เต็มที่

### Memory Tip
ช่วยตรวจจับการใช้หน้าที่โดยมิชอบแม้ไม่เทียบเท่าการป้องกันล่วงหน้า

---

## Question D3-133

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — SSO dependency
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A company relies on one IdP for many applications. What is a PRIMARY availability concern?

### Question (TH)
บริษัทพึ่ง IdP เดียวสำหรับหลายแอป ความกังวลหลักด้านความพร้อมใช้คืออะไร?

### Options (EN)
A. Every file becomes public
B. Passwords become longer automatically
C. An IdP outage may prevent new sign-ins to multiple applications
D. All role definitions are deleted

### Options (TH)
A. ทุกไฟล์กลายเป็นสาธารณะ
B. รหัสผ่านยาวขึ้นอัตโนมัติ
C. IdP ขัดข้องอาจทำให้เข้าสู่หลายแอปใหม่ไม่ได้
D. นิยามบทบาททั้งหมดถูกลบ

### Correct Answer
C
EN: An IdP outage may prevent new sign-ins to multiple applications
TH: IdP ขัดข้องอาจทำให้เข้าสู่หลายแอปใหม่ไม่ได้

### Explanation
- A. Every file becomes public — ไม่ถูก: ไม่ใช่ผลจำเป็นของการขัดข้อง
- B. Passwords become longer automatically — ไม่ถูก: ไม่เกี่ยวกับความพร้อมใช้
- C. An IdP outage may prevent new sign-ins to multiple applications — ถูก: บริการหลายระบบพึ่งจุดเดียว
- D. All role definitions are deleted — ไม่ถูก: ไม่ใช่ผลโดยตรง

### Vocabulary
- Outage | เอาติจ | การหยุดให้บริการ

### Thinking Guide
พิจารณาการพึ่งพาบริการส่วนกลาง

### Memory Tip
บริการหลายระบบพึ่งจุดเดียว

---

## Question D3-134

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — Credential vault
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
Which PAM feature protects privileged passwords from being stored in personal notes?

### Question (TH)
คุณสมบัติ PAM ใดป้องกันการเก็บรหัสผ่านสิทธิ์สูงในบันทึกส่วนตัว?

### Options (EN)
A. Central credential vault
B. Unrestricted account export
C. Public document sharing
D. Permanent guest access

### Options (TH)
A. คลังข้อมูลรับรองส่วนกลาง
B. ส่งออกบัญชีไม่จำกัด
C. แชร์เอกสารสาธารณะ
D. สิทธิ์แขกถาวร

### Correct Answer
A
EN: Central credential vault
TH: คลังข้อมูลรับรองส่วนกลาง

### Explanation
- A. Central credential vault — ถูก: เก็บข้อมูลรับรองภายใต้การควบคุม
- B. Unrestricted account export — ไม่ถูก: เพิ่มการเปิดเผย
- C. Public document sharing — ไม่ถูก: เปิดเผยข้อมูลลับ
- D. Permanent guest access — ไม่ถูก: ไม่ปกป้องรหัสผ่าน

### Vocabulary
- Vault | วอลต์ | คลังนิรภัย

### Thinking Guide
คิดถึงการเก็บข้อมูลลับอย่างควบคุม

### Memory Tip
เก็บข้อมูลรับรองภายใต้การควบคุม

---

## Question D3-135

Domain: 3
Exam Objective: 3.1
Topic: Roles Definition — Role hierarchy
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A senior support role inherits the permissions of a junior support role. What concept is illustrated?

### Question (TH)
บทบาทฝ่ายสนับสนุนอาวุโสได้รับสิทธิ์สืบทอดจากบทบาทระดับต้น เป็นแนวคิดใด?

### Options (EN)
A. Identity proofing
B. Identity federation
C. Account lockout
D. Role hierarchy

### Options (TH)
A. การพิสูจน์ตัวตน
B. การเชื่อมโยงตัวตน
C. การล็อกบัญชี
D. ลำดับชั้นบทบาท

### Correct Answer
D
EN: Role hierarchy
TH: ลำดับชั้นบทบาท

### Explanation
- A. Identity proofing — ไม่ถูก: ตรวจสอบตัวตนจริง
- B. Identity federation — ไม่ถูก: เกี่ยวกับความเชื่อถือข้ามระบบ
- C. Account lockout — ไม่ถูก: จำกัดการเข้าสู่ระบบ
- D. Role hierarchy — ถูก: บทบาทระดับสูงสืบทอดสิทธิ์จากระดับล่าง

### Vocabulary
- Inherit | อินเฮอริต | สืบทอด

### Thinking Guide
พิจารณาความสัมพันธ์ระหว่างบทบาท

### Memory Tip
บทบาทระดับสูงสืบทอดสิทธิ์จากระดับล่าง

---

## Question D3-136

Domain: 3
Exam Objective: 3.1
Topic: Review — Review completion
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A reviewer rejects an entitlement. Which evidence BEST confirms the review was effective?

### Question (TH)
ผู้ทบทวนปฏิเสธสิทธิ์หนึ่ง หลักฐานใดยืนยันผลการทบทวนได้ดีที่สุด?

### Options (EN)
A. A meeting invitation
B. Verified removal in the target system
C. A new login screen
D. An unsigned draft

### Options (TH)
A. คำเชิญประชุม
B. ผลตรวจยืนยันว่าสิทธิ์ถูกลบในระบบปลายทาง
C. หน้าจอเข้าสู่ระบบใหม่
D. ร่างที่ไม่ลงนาม

### Correct Answer
B
EN: Verified removal in the target system
TH: ผลตรวจยืนยันว่าสิทธิ์ถูกลบในระบบปลายทาง

### Explanation
- A. A meeting invitation — ไม่ถูก: ไม่ยืนยันการแก้ไข
- B. Verified removal in the target system — ถูก: ยืนยันว่าการตัดสินถูกบังคับใช้จริง
- C. A new login screen — ไม่ถูก: ไม่แสดงการถอนสิทธิ์
- D. An unsigned draft — ไม่ถูก: ไม่ยืนยันผล

### Vocabulary
- Verified | เวริไฟด์ | ตรวจยืนยันแล้ว

### Thinking Guide
แยกการตัดสินออกจากผลการดำเนินการ

### Memory Tip
ยืนยันว่าการตัดสินถูกบังคับใช้จริง

---

## Question D3-137

Domain: 3
Exam Objective: 3.2
Topic: Principle of Least Privilege — Privilege elevation
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
Why should ordinary applications avoid running with administrator privileges?

### Question (TH)
เหตุใดแอปทั่วไปจึงควรหลีกเลี่ยงการทำงานด้วยสิทธิ์ผู้ดูแล?

### Options (EN)
A. To guarantee faster internet
B. To remove the need for authentication
C. To limit damage if the application is compromised
D. To eliminate all software bugs

### Options (TH)
A. เพื่อรับประกันอินเทอร์เน็ตเร็วขึ้น
B. เพื่อไม่ต้องยืนยันตัวตน
C. เพื่อจำกัดความเสียหายหากแอปถูกเจาะ
D. เพื่อกำจัดบั๊กทั้งหมด

### Correct Answer
C
EN: To limit damage if the application is compromised
TH: เพื่อจำกัดความเสียหายหากแอปถูกเจาะ

### Explanation
- A. To guarantee faster internet — ไม่ถูก: ไม่เกี่ยวข้อง
- B. To remove the need for authentication — ไม่ถูก: ยังต้องตรวจตัวตนตามนโยบาย
- C. To limit damage if the application is compromised — ถูก: สิทธิ์ต่ำจำกัดผลกระทบที่ผู้โจมตีทำได้
- D. To eliminate all software bugs — ไม่ถูก: สิทธิ์ต่ำไม่กำจัดบั๊ก

### Vocabulary
- Compromised | คอมโพรไมซ์ด | ถูกเจาะหรือควบคุม

### Thinking Guide
คิดถึงผลกระทบเมื่อโปรแกรมถูกใช้ผิดวัตถุประสงค์

### Memory Tip
สิทธิ์ต่ำจำกัดผลกระทบที่ผู้โจมตีทำได้

---

## Question D3-138

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — ABAC action attribute
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A policy permits reading a document but denies exporting it for the same user and device. Which attribute differs?

### Question (TH)
นโยบายอนุญาตอ่านเอกสารแต่ปฏิเสธการส่งออกสำหรับผู้ใช้และอุปกรณ์เดิม คุณลักษณะใดแตกต่าง?

### Options (EN)
A. Resource identity
B. Device identity
C. User identity
D. Requested action

### Options (TH)
A. ตัวตนทรัพยากร
B. ตัวตนอุปกรณ์
C. ตัวตนผู้ใช้
D. การกระทำที่ร้องขอ

### Correct Answer
D
EN: Requested action
TH: การกระทำที่ร้องขอ

### Explanation
- A. Resource identity — ไม่ถูก: เป็นเอกสารเดิม
- B. Device identity — ไม่ถูก: โจทย์ระบุอุปกรณ์เดิม
- C. User identity — ไม่ถูก: โจทย์ระบุผู้ใช้เดิม
- D. Requested action — ถูก: อ่านกับส่งออกเป็นการกระทำต่างกัน

### Vocabulary
- Action | แอ็กชัน | การกระทำ

### Thinking Guide
หาสิ่งเดียวที่เปลี่ยนในคำขอ

### Memory Tip
อ่านกับส่งออกเป็นการกระทำต่างกัน

---

## Question D3-139

Domain: 3
Exam Objective: 3.1
Topic: Deprovision — External SaaS offboarding
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A former employee's central account is disabled, but a SaaS application allows local login. What else is required?

### Question (TH)
บัญชีกลางอดีตพนักงานถูกปิด แต่แอป SaaS เข้าสู่ระบบแบบบัญชีท้องถิ่นได้ ต้องทำอะไรเพิ่ม?

### Options (EN)
A. Keep local access for convenience
B. Disable the local SaaS account
C. Remove only the desktop shortcut
D. Change the office Wi-Fi name

### Options (TH)
A. คงสิทธิ์ท้องถิ่นเพื่อความสะดวก
B. ปิดบัญชีท้องถิ่นใน SaaS
C. ลบเฉพาะทางลัดบนเดสก์ท็อป
D. เปลี่ยนชื่อไวไฟสำนักงาน

### Correct Answer
B
EN: Disable the local SaaS account
TH: ปิดบัญชีท้องถิ่นใน SaaS

### Explanation
- A. Keep local access for convenience — ไม่ถูก: อดีตพนักงานยังเข้าถึงได้
- B. Disable the local SaaS account — ถูก: ตัดช่องทางเข้าสู่ระบบที่ไม่พึ่งบัญชีกลาง
- C. Remove only the desktop shortcut — ไม่ถูก: ไม่ถอนสิทธิ์จริง
- D. Change the office Wi-Fi name — ไม่ถูก: ไม่ปิดบัญชี SaaS

### Vocabulary
- Local account | โลคัล แอ็กเคานต์ | บัญชีเฉพาะระบบ

### Thinking Guide
ตรวจทุกเส้นทางการเข้าสู่ระบบ

### Memory Tip
ตัดช่องทางเข้าสู่ระบบที่ไม่พึ่งบัญชีกลาง

---

## Question D3-140

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — ACL inheritance
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A child folder inherits read permission from its parent. There are no other permissions. What happens when that inherited permission is removed at the parent?

### Question (TH)
โฟลเดอร์ลูกสืบทอดสิทธิ์อ่านจากโฟลเดอร์แม่ ไม่มีสิทธิ์อื่น เมื่อถอนสิทธิ์ต้นทางที่โฟลเดอร์แม่จะเกิดอะไร?

### Options (EN)
A. Write access is granted
B. The user's password expires
C. The child folder is deleted
D. The inherited read access is lost

### Options (TH)
A. ได้รับสิทธิ์เขียน
B. รหัสผ่านผู้ใช้หมดอายุ
C. โฟลเดอร์ลูกถูกลบ
D. สิทธิ์อ่านที่สืบทอดหายไป

### Correct Answer
D
EN: The inherited read access is lost
TH: สิทธิ์อ่านที่สืบทอดหายไป

### Explanation
- A. Write access is granted — ไม่ถูก: การถอนอ่านไม่สร้างสิทธิ์เขียน
- B. The user's password expires — ไม่ถูก: ไม่เกี่ยวกับการสืบทอดสิทธิ์
- C. The child folder is deleted — ไม่ถูก: การถอนสิทธิ์ไม่ลบทรัพยากร
- D. The inherited read access is lost — ถูก: ไม่มีแหล่งสิทธิ์อื่นเหลือ

### Vocabulary
- Inheritance | อินเฮอริแทนซ์ | การสืบทอด

### Thinking Guide
ติดตามแหล่งที่มาของสิทธิ์

### Memory Tip
ไม่มีแหล่งสิทธิ์อื่นเหลือ

---

## Question D3-141

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — DAC propagation
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A document owner shares a file with a colleague, who is allowed to share it further under the system policy. Which model is MOST consistent?

### Question (TH)
เจ้าของเอกสารแชร์ไฟล์ให้เพื่อนร่วมงานที่ได้รับอนุญาตให้แชร์ต่อได้ตามนโยบาย โมเดลใดสอดคล้องที่สุด?

### Options (EN)
A. RBAC
B. DAC
C. ABAC
D. MAC

### Options (TH)
A. การควบคุมสิทธิ์ตามบทบาท
B. การควบคุมสิทธิ์ตามดุลยพินิจ
C. การควบคุมสิทธิ์ตามคุณลักษณะ
D. การควบคุมสิทธิ์แบบบังคับ

### Correct Answer
B
EN: DAC
TH: การควบคุมสิทธิ์ตามดุลยพินิจ

### Explanation
- A. RBAC — ไม่ถูก: เน้นสิทธิ์ที่สัมพันธ์กับบทบาท
- B. DAC — ถูก: การมอบสิทธิ์ตามดุลยพินิจของผู้มีอำนาจเหนือทรัพยากร
- C. ABAC — ไม่ถูก: เน้นการประเมินคุณลักษณะตามนโยบาย
- D. MAC — ไม่ถูก: การตัดสินใจขึ้นกับนโยบายบังคับส่วนกลาง

### Vocabulary
- Discretion | ดิสเครชัน | ดุลยพินิจ

### Thinking Guide
ดูว่าใครมีอำนาจมอบสิทธิ์ต่อ

### Memory Tip
การมอบสิทธิ์ตามดุลยพินิจของผู้มีอำนาจเหนือทรัพยากร

---

## Question D3-142

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — Directory service
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
Which tool centrally stores user and group information for applications to query?

### Question (TH)
เครื่องมือใดเก็บข้อมูลผู้ใช้และกลุ่มจากส่วนกลางเพื่อให้แอปค้นหา?

### Options (EN)
A. Directory service
B. File compressor
C. Packet sniffer
D. Load balancer

### Options (TH)
A. บริการไดเรกทอรี
B. เครื่องมือบีบอัดไฟล์
C. เครื่องมือดักจับแพ็กเก็ต
D. ตัวกระจายโหลด

### Correct Answer
A
EN: Directory service
TH: บริการไดเรกทอรี

### Explanation
- A. Directory service — ถูก: จัดเก็บและให้ค้นข้อมูลตัวตน
- B. File compressor — ไม่ถูก: ลดขนาดไฟล์
- C. Packet sniffer — ไม่ถูก: ตรวจทราฟฟิก
- D. Load balancer — ไม่ถูก: กระจายคำขอ

### Vocabulary
- Directory | ไดเรกทอรี | สารบบ

### Thinking Guide
คิดถึงแหล่งข้อมูลผู้ใช้และกลุ่ม

### Memory Tip
จัดเก็บและให้ค้นข้อมูลตัวตน

---

## Question D3-143

Domain: 3
Exam Objective: 3.1
Topic: Deprovision — Offboarding verification
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
Which action BEST verifies that offboarding is complete?

### Question (TH)
การกระทำใดยืนยันได้ดีที่สุดว่าการยุติสิทธิ์เสร็จสมบูรณ์?

### Options (EN)
A. Check all in-scope systems for remaining access
B. Check only the HR departure notice
C. Assume automation always succeeds
D. Count the user's old emails

### Options (TH)
A. ตรวจทุกระบบในขอบเขตว่ามีสิทธิ์ค้างหรือไม่
B. ตรวจเพียงประกาศลาออกจาก HR
C. สมมติว่าระบบอัตโนมัติสำเร็จเสมอ
D. นับอีเมลเก่า

### Correct Answer
A
EN: Check all in-scope systems for remaining access
TH: ตรวจทุกระบบในขอบเขตว่ามีสิทธิ์ค้างหรือไม่

### Explanation
- A. Check all in-scope systems for remaining access — ถูก: ยืนยันผลจริงข้ามระบบ
- B. Check only the HR departure notice — ไม่ถูก: ไม่ยืนยันการถอนสิทธิ์
- C. Assume automation always succeeds — ไม่ถูก: อาจมีการดำเนินการล้มเหลว
- D. Count the user's old emails — ไม่ถูก: ไม่แสดงสิทธิ์คงเหลือ

### Vocabulary
- Remaining | รีเมนนิง | ที่เหลืออยู่

### Thinking Guide
ตรวจผลปลายทางไม่ใช่แค่คำสั่ง

### Memory Tip
ยืนยันผลจริงข้ามระบบ

---

## Question D3-144

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — Rule priority
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A rule engine evaluates rules from top to bottom and stops at the first match. A general allow rule appears before a specific deny rule. Both match. What happens?

### Question (TH)
ระบบประเมินกฎจากบนลงล่างและหยุดที่กฎแรกที่ตรง กฎอนุญาตทั่วไปอยู่ก่อนกฎปฏิเสธเฉพาะ ทั้งคู่ตรง ผลคืออะไร?

### Options (EN)
A. The user must change roles
B. Access is allowed
C. Both rules are deleted
D. Access is denied

### Options (TH)
A. ผู้ใช้ต้องเปลี่ยนบทบาท
B. อนุญาตการเข้าถึง
C. ลบทั้งสองกฎ
D. ปฏิเสธการเข้าถึง

### Correct Answer
B
EN: Access is allowed
TH: อนุญาตการเข้าถึง

### Explanation
- A. The user must change roles — ไม่ถูก: ไม่เกี่ยวกับลำดับกฎ
- B. Access is allowed — ถูก: กฎแรกที่ตรงเป็นกฎอนุญาตตามวิธีประเมินที่กำหนด
- C. Both rules are deleted — ไม่ถูก: ไม่ใช่ผลการประเมิน
- D. Access is denied — ไม่ถูก: กฎปฏิเสธไม่ได้ถูกประเมินต่อ

### Vocabulary
- First match | เฟิร์สต์ แมตช์ | กฎแรกที่ตรง

### Thinking Guide
ยึดวิธีประเมินที่ระบุ ไม่ใช้กฎทั่วไปแทน

### Memory Tip
กฎแรกที่ตรงเป็นกฎอนุญาตตามวิธีประเมินที่กำหนด

---

## Question D3-145

Domain: 3
Exam Objective: 3.2
Topic: Principle of Least Privilege — Token scope
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
An integration only needs to read calendar events. Which token scope is BEST?

### Question (TH)
ระบบเชื่อมต่อจำเป็นต้องอ่านกิจกรรมปฏิทินเท่านั้น ขอบเขตโทเคนใดดีที่สุด?

### Options (EN)
A. No calendar access
B. Calendar read scope
C. Email and contacts write
D. Calendar full control

### Options (TH)
A. ไม่มีสิทธิ์ปฏิทิน
B. ขอบเขตอ่านปฏิทิน
C. เขียนอีเมลและรายชื่อ
D. ควบคุมปฏิทินทั้งหมด

### Correct Answer
B
EN: Calendar read scope
TH: ขอบเขตอ่านปฏิทิน

### Explanation
- A. No calendar access — ไม่ถูก: ทำงานไม่ได้
- B. Calendar read scope — ถูก: เพียงพอต่อภารกิจ
- C. Email and contacts write — ไม่ถูก: ไม่ตรงงาน
- D. Calendar full control — ไม่ถูก: เพิ่มสิทธิ์แก้ไขโดยไม่จำเป็น

### Vocabulary
- Token | โทเคน | ข้อมูลแทนสิทธิ์หรือการยืนยัน

### Thinking Guide
เลือกขอบเขตที่ทำงานได้โดยไม่เกินจำเป็น

### Memory Tip
เพียงพอต่อภารกิจ

---

## Question D3-146

Domain: 3
Exam Objective: 3.1
Topic: Provision — Duplicate account
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A provisioning request arrives for a worker who already has an account. What should happen FIRST?

### Question (TH)
มีคำขอสร้างบัญชีสำหรับพนักงานที่มีบัญชีอยู่แล้ว ควรทำอะไรก่อน?

### Options (EN)
A. Check the existing identity record and account linkage
B. Share another worker's account
C. Delete both records
D. Create a second account immediately

### Options (TH)
A. ตรวจระเบียนตัวตนเดิมและการเชื่อมบัญชี
B. ใช้บัญชีพนักงานคนอื่นร่วมกัน
C. ลบทั้งสองระเบียน
D. สร้างบัญชีที่สองทันที

### Correct Answer
A
EN: Check the existing identity record and account linkage
TH: ตรวจระเบียนตัวตนเดิมและการเชื่อมบัญชี

### Explanation
- A. Check the existing identity record and account linkage — ถูก: ป้องกันบัญชีซ้ำและเชื่อมผิดคน
- B. Share another worker's account — ไม่ถูก: ทำลายความรับผิดชอบรายบุคคล
- C. Delete both records — ไม่ถูก: อาจทำลายบัญชีที่ถูกต้อง
- D. Create a second account immediately — ไม่ถูก: อาจสร้างบัญชีซ้ำ

### Vocabulary
- Duplicate | ดูพลิเคต | ซ้ำ

### Thinking Guide
ตรวจข้อมูลที่มีอยู่ก่อนสร้างใหม่

### Memory Tip
ป้องกันบัญชีซ้ำและเชื่อมผิดคน

---

## Question D3-147

Domain: 3
Exam Objective: 3.2
Topic: Principle of Least Privilege — Data minimization of access
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A support agent needs to verify the last four digits of a customer ID. Which interface BEST follows least privilege?

### Question (TH)
เจ้าหน้าที่ต้องตรวจเลขท้ายสี่หลักของรหัสลูกค้า หน้าจอใดสอดคล้องกับสิทธิ์ขั้นต่ำที่สุด?

### Options (EN)
A. Display only the required four digits
B. Hide all digits
C. Allow export of all customer IDs
D. Display the full ID and all financial records

### Options (TH)
A. แสดงเฉพาะสี่หลักที่จำเป็น
B. ซ่อนทุกหลัก
C. อนุญาตส่งออกรหัสลูกค้าทั้งหมด
D. แสดงรหัสเต็มและข้อมูลการเงินทั้งหมด

### Correct Answer
A
EN: Display only the required four digits
TH: แสดงเฉพาะสี่หลักที่จำเป็น

### Explanation
- A. Display only the required four digits — ถูก: จำกัดข้อมูลที่เข้าถึงได้
- B. Hide all digits — ไม่ถูก: ทำหน้าที่ไม่ได้
- C. Allow export of all customer IDs — ไม่ถูก: เกินความจำเป็น
- D. Display the full ID and all financial records — ไม่ถูก: เปิดเผยเกินงาน

### Vocabulary
- Display | ดิสเพลย์ | แสดง

### Thinking Guide
สิทธิ์ขั้นต่ำรวมถึงขอบเขตข้อมูลที่มองเห็น

### Memory Tip
จำกัดข้อมูลที่เข้าถึงได้

---

## Question D3-148

Domain: 3
Exam Objective: 3.1
Topic: Roles Definition — Role mining
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
An IAM team analyzes existing permissions to identify common job-based permission sets. What is this called?

### Question (TH)
ทีม IAM วิเคราะห์สิทธิ์ที่มีอยู่เพื่อค้นหาชุดสิทธิ์ร่วมตามงาน เรียกว่าอะไร?

### Options (EN)
A. Identity proofing
B. Role mining
C. Session revocation
D. Password hashing

### Options (TH)
A. การพิสูจน์ตัวตน
B. การค้นหารูปแบบบทบาท
C. การเพิกถอนเซสชัน
D. การแฮชรหัสผ่าน

### Correct Answer
B
EN: Role mining
TH: การค้นหารูปแบบบทบาท

### Explanation
- A. Identity proofing — ไม่ถูก: ตรวจสอบตัวตนบุคคล
- B. Role mining — ถูก: วิเคราะห์สิทธิ์เพื่อเสนอรูปแบบบทบาทที่ต้องตรวจสอบต่อ
- C. Session revocation — ไม่ถูก: ยุติการเข้าถึงที่กำลังใช้งาน
- D. Password hashing — ไม่ถูก: ปกป้องข้อมูลรับรอง

### Vocabulary
- Mining | ไมนิง | การค้นหารูปแบบ

### Thinking Guide
แยกการออกแบบบทบาทจากการยืนยันตัวตน

### Memory Tip
วิเคราะห์สิทธิ์เพื่อเสนอรูปแบบบทบาทที่ต้องตรวจสอบต่อ

---

## Question D3-149

Domain: 3
Exam Objective: 3.1
Topic: Roles Definition — Role change control
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A role definition is changed to include export access. What should be assessed before publishing it?

### Question (TH)
นิยามบทบาทถูกแก้ให้ส่งออกข้อมูลได้ ควรประเมินอะไรก่อนเผยแพร่?

### Options (EN)
A. Only the newest member
B. Only password length
C. Only application uptime
D. Impact on all existing role members

### Options (TH)
A. เฉพาะสมาชิกใหม่ล่าสุด
B. เฉพาะความยาวรหัสผ่าน
C. เฉพาะเวลาที่ระบบพร้อมใช้
D. ผลกระทบต่อสมาชิกบทบาทเดิมทั้งหมด

### Correct Answer
D
EN: Impact on all existing role members
TH: ผลกระทบต่อสมาชิกบทบาทเดิมทั้งหมด

### Explanation
- A. Only the newest member — ไม่ถูก: ละเลยสมาชิกเดิม
- B. Only password length — ไม่ถูก: ไม่ประเมินสิทธิ์ที่เพิ่ม
- C. Only application uptime — ไม่ถูก: ไม่ครอบคลุมผลต่อสิทธิ์
- D. Impact on all existing role members — ถูก: การเปลี่ยนบทบาทอาจเพิ่มสิทธิ์ให้สมาชิกทุกคน

### Vocabulary
- Impact | อิมแพ็กต์ | ผลกระทบ

### Thinking Guide
พิจารณาขอบเขตผู้ได้รับผลจากการแก้บทบาท

### Memory Tip
การเปลี่ยนบทบาทอาจเพิ่มสิทธิ์ให้สมาชิกทุกคน

---

## Question D3-150

Domain: 3
Exam Objective: 3.1
Topic: Review — Review exception
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A service account has an unusual permission that is required for a documented critical task. What should the reviewer do?

### Question (TH)
บัญชีบริการมีสิทธิ์ผิดจากมาตรฐานแต่จำเป็นต่อภารกิจสำคัญที่มีเอกสาร ผู้ทบทวนควรทำอย่างไร?

### Options (EN)
A. Document and approve a justified exception with a review date
B. Make the exception permanent without review
C. Grant the same permission to all accounts
D. Remove it without checking dependencies

### Options (TH)
A. บันทึกและอนุมัติข้อยกเว้นที่มีเหตุผลพร้อมวันทบทวน
B. ให้ข้อยกเว้นถาวรโดยไม่ทบทวน
C. ให้สิทธิ์เดียวกันทุกบัญชี
D. ลบโดยไม่ตรวจการพึ่งพา

### Correct Answer
A
EN: Document and approve a justified exception with a review date
TH: บันทึกและอนุมัติข้อยกเว้นที่มีเหตุผลพร้อมวันทบทวน

### Explanation
- A. Document and approve a justified exception with a review date — ถูก: รักษางานที่จำเป็นและควบคุมข้อยกเว้น
- B. Make the exception permanent without review — ไม่ถูก: ความจำเป็นอาจเปลี่ยน
- C. Grant the same permission to all accounts — ไม่ถูก: ขยายสิทธิ์เกินจำเป็น
- D. Remove it without checking dependencies — ไม่ถูก: อาจกระทบงานสำคัญ

### Vocabulary
- Exception | เอ็กเซปชัน | ข้อยกเว้น

### Thinking Guide
พิจารณาความจำเป็นและการกำกับข้อยกเว้น

### Memory Tip
รักษางานที่จำเป็นและควบคุมข้อยกเว้น

---

## Question D3-151

Domain: 3
Exam Objective: 3.1
Topic: Roles Definition — Role explosion
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A company creates a separate role for every minor variation of a job. What problem is MOST likely?

### Question (TH)
บริษัทสร้างบทบาทแยกสำหรับความแตกต่างเล็กน้อยของทุกงาน ปัญหาใดมีแนวโน้มมากที่สุด?

### Options (EN)
A. Password reuse
B. Account lockout
C. Session timeout
D. Role explosion

### Options (TH)
A. การใช้รหัสผ่านซ้ำ
B. การล็อกบัญชี
C. เซสชันหมดเวลา
D. จำนวนบทบาทเพิ่มมากเกินไป

### Correct Answer
D
EN: Role explosion
TH: จำนวนบทบาทเพิ่มมากเกินไป

### Explanation
- A. Password reuse — ไม่ถูก: ไม่เกี่ยวกับการออกแบบบทบาท
- B. Account lockout — ไม่ถูก: ไม่ใช่ผลโดยตรงของจำนวนบทบาท
- C. Session timeout — ไม่ถูก: เป็นการควบคุมเซสชัน
- D. Role explosion — ถูก: บทบาทจำนวนมากทำให้บริหารยาก

### Vocabulary
- Variation | แวริเอชัน | ความแตกต่าง

### Thinking Guide
คิดถึงภาระการจัดการเมื่อจำนวนบทบาทเพิ่ม

### Memory Tip
บทบาทจำนวนมากทำให้บริหารยาก

---

## Question D3-152

Domain: 3
Exam Objective: 3.1
Topic: Review — Review independence
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A manager is asked to certify their own privileged access. Which approach is BEST?

### Question (TH)
ผู้จัดการถูกขอให้รับรองสิทธิ์ระดับสูงของตนเอง วิธีใดดีที่สุด?

### Options (EN)
A. Ask an unrelated customer
B. Use an independent authorized reviewer
C. Allow self-certification without oversight
D. Skip privileged accounts

### Options (TH)
A. ถามลูกค้าที่ไม่เกี่ยวข้อง
B. ใช้ผู้ทบทวนอิสระที่มีอำนาจ
C. ให้รับรองตนเองโดยไม่มีการกำกับ
D. ข้ามบัญชีสิทธิ์สูง

### Correct Answer
B
EN: Use an independent authorized reviewer
TH: ใช้ผู้ทบทวนอิสระที่มีอำนาจ

### Explanation
- A. Ask an unrelated customer — ไม่ถูก: ไม่มีอำนาจหรือบริบท
- B. Use an independent authorized reviewer — ถูก: ลดผลประโยชน์ทับซ้อน
- C. Allow self-certification without oversight — ไม่ถูก: ขาดความเป็นอิสระ
- D. Skip privileged accounts — ไม่ถูก: ละเลยความเสี่ยงสำคัญ

### Vocabulary
- Certify | เซอร์ทิไฟ | รับรอง

### Thinking Guide
พิจารณาความเป็นอิสระของผู้ตัดสิน

### Memory Tip
ลดผลประโยชน์ทับซ้อน

---

## Question D3-153

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — SAML
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
An enterprise application accepts a signed authentication assertion from a trusted IdP. Which standard commonly supports this?

### Question (TH)
แอปองค์กรยอมรับ assertion การยืนยันตัวตนที่ลงลายมือชื่อจาก IdP ที่เชื่อถือ มาตรฐานใดมักรองรับ?

### Options (EN)
A. SAML
B. SCIM
C. DHCP
D. FTP

### Options (TH)
A. มาตรฐาน SAML
B. มาตรฐาน SCIM
C. โปรโตคอล DHCP
D. โปรโตคอล FTP

### Correct Answer
A
EN: SAML
TH: มาตรฐาน SAML

### Explanation
- A. SAML — ถูก: แลกเปลี่ยน assertion สำหรับการเชื่อมโยงตัวตน
- B. SCIM — ไม่ถูก: เน้นจัดการบัญชี
- C. DHCP — ไม่ถูก: แจกค่าการตั้งค่าเครือข่าย
- D. FTP — ไม่ถูก: ถ่ายโอนไฟล์

### Vocabulary
- Assertion | อะเซอร์ชัน | ข้อความยืนยันข้อมูล

### Thinking Guide
คิดถึงการส่งข้อความยืนยันตัวตนข้ามระบบ

### Memory Tip
แลกเปลี่ยน assertion สำหรับการเชื่อมโยงตัวตน

---

## Question D3-154

Domain: 3
Exam Objective: 3.1
Topic: Provision — Provisioning failure
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
An approved request creates an account in one application but fails in another. What should IAM do?

### Question (TH)
คำขอที่อนุมัติสร้างบัญชีในแอปหนึ่งสำเร็จแต่อีกแอปล้มเหลว IAM ควรทำอย่างไร?

### Options (EN)
A. Grant access to every application
B. Ignore the successful account
C. Reconcile the actual state and retry the failed approved action
D. Mark the entire request complete

### Options (TH)
A. ให้สิทธิ์ทุกแอป
B. ละเลยบัญชีที่สร้างสำเร็จ
C. ตรวจเทียบสถานะจริงและลองดำเนินการที่อนุมัติแต่ล้มเหลวอีกครั้ง
D. ระบุว่าคำขอเสร็จทั้งหมด

### Correct Answer
C
EN: Reconcile the actual state and retry the failed approved action
TH: ตรวจเทียบสถานะจริงและลองดำเนินการที่อนุมัติแต่ล้มเหลวอีกครั้ง

### Explanation
- A. Grant access to every application — ไม่ถูก: เกินขอบเขตอนุมัติ
- B. Ignore the successful account — ไม่ถูก: ไม่ตรวจสถานะรวม
- C. Reconcile the actual state and retry the failed approved action — ถูก: แก้ความไม่สอดคล้องโดยไม่เพิ่มสิทธิ์นอกขอบเขต
- D. Mark the entire request complete — ไม่ถูก: ซ่อนความล้มเหลว

### Vocabulary
- Reconcile | เรคคอนไซล์ | ตรวจเทียบให้ตรงกัน

### Thinking Guide
ตรวจผลจริงเทียบกับคำขอ

### Memory Tip
แก้ความไม่สอดคล้องโดยไม่เพิ่มสิทธิ์นอกขอบเขต

---

## Question D3-155

Domain: 3
Exam Objective: 3.2
Topic: Principle of Least Privilege — Permission granularity
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
A user needs to create draft records but not publish them. What is the BEST design?

### Question (TH)
ผู้ใช้ต้องสร้างระเบียนฉบับร่างแต่ไม่ต้องเผยแพร่ การออกแบบใดดีที่สุด?

### Options (EN)
A. Separate draft creation and publishing permissions
B. Deny all record creation
C. Use one full-control permission
D. Allow publishing and rely on reminders

### Options (TH)
A. แยกสิทธิ์สร้างร่างกับเผยแพร่
B. ปฏิเสธการสร้างระเบียนทั้งหมด
C. ใช้สิทธิ์ควบคุมทั้งหมดแบบเดียว
D. อนุญาตเผยแพร่แล้วใช้การเตือน

### Correct Answer
A
EN: Separate draft creation and publishing permissions
TH: แยกสิทธิ์สร้างร่างกับเผยแพร่

### Explanation
- A. Separate draft creation and publishing permissions — ถูก: ให้สิทธิ์ตรงกับหน้าที่โดยไม่รวมการเผยแพร่
- B. Deny all record creation — ไม่ถูก: ขัดความต้องการงาน
- C. Use one full-control permission — ไม่ถูก: ไม่สามารถจำกัดงานได้
- D. Allow publishing and rely on reminders — ไม่ถูก: ไม่บังคับข้อจำกัด

### Vocabulary
- Granularity | แกรนูลาริตี | ความละเอียดในการแบ่งสิทธิ์

### Thinking Guide
พิจารณาว่าสามารถแยกการกระทำออกจากกันได้หรือไม่

### Memory Tip
ให้สิทธิ์ตรงกับหน้าที่โดยไม่รวมการเผยแพร่

---

## Question D3-156

Domain: 3
Exam Objective: 3.1
Topic: Roles Definition — Role owner
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
Who should maintain the business definition of a payroll role?

### Question (TH)
ใครควรดูแลนิยามทางธุรกิจของบทบาทงานเงินเดือน?

### Options (EN)
A. Role owner
B. External customer
C. All employees
D. Network vendor

### Options (TH)
A. เจ้าของบทบาท
B. ลูกค้าภายนอก
C. พนักงานทุกคน
D. ผู้ขายอุปกรณ์เครือข่าย

### Correct Answer
A
EN: Role owner
TH: เจ้าของบทบาท

### Explanation
- A. Role owner — ถูก: รับผิดชอบความเหมาะสมของบทบาท
- B. External customer — ไม่ถูก: ไม่ใช่ผู้กำหนดหน้าที่ภายใน
- C. All employees — ไม่ถูก: ไม่มีเจ้าของที่รับผิดชอบชัดเจน
- D. Network vendor — ไม่ถูก: ไม่ได้รับผิดชอบหน้าที่งานเงินเดือน

### Vocabulary
- Owner | โอนเนอร์ | เจ้าของ

### Thinking Guide
คิดถึงผู้รับผิดชอบความหมายทางธุรกิจ

### Memory Tip
รับผิดชอบความเหมาะสมของบทบาท

---

## Question D3-157

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — RBAC role assignment
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
In RBAC, what is normally assigned to a user to obtain a defined set of permissions?

### Question (TH)
ใน RBAC ปกติมอบอะไรให้ผู้ใช้เพื่อให้ได้รับชุดสิทธิ์ที่กำหนด?

### Options (EN)
A. A random session identifier
B. A security classification label on a file
C. A role
D. A network cable

### Options (TH)
A. รหัสเซสชันแบบสุ่ม
B. ป้ายชั้นความลับบนไฟล์
C. บทบาท
D. สายเครือข่าย

### Correct Answer
C
EN: A role
TH: บทบาท

### Explanation
- A. A random session identifier — ไม่ถูก: ระบุเซสชันไม่ใช่ชุดสิทธิ์
- B. A security classification label on a file — ไม่ถูก: เกี่ยวกับทรัพยากรและการจัดชั้น
- C. A role — ถูก: บทบาทเชื่อมผู้ใช้กับชุดสิทธิ์
- D. A network cable — ไม่ถูก: ไม่กำหนดสิทธิ์งาน

### Vocabulary
- Assignment | อะไซน์เมนต์ | การมอบหมาย

### Thinking Guide
ดูความสัมพันธ์ระหว่างผู้ใช้กับชุดสิทธิ์

### Memory Tip
บทบาทเชื่อมผู้ใช้กับชุดสิทธิ์

---

## Question D3-158

Domain: 3
Exam Objective: 3.2
Topic: Separation of Duties — Audit independence
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
Which duty is LEAST appropriate for an auditor reviewing access controls?

### Question (TH)
หน้าที่ใดเหมาะสมน้อยที่สุดสำหรับผู้ตรวจสอบการควบคุมสิทธิ์?

### Options (EN)
A. Reporting control weaknesses
B. Checking approved access records
C. Collecting access evidence
D. Changing the permissions that they independently audit

### Options (TH)
A. รายงานจุดอ่อนการควบคุม
B. ตรวจระเบียนสิทธิ์ที่อนุมัติ
C. รวบรวมหลักฐานสิทธิ์
D. แก้สิทธิ์ที่ตนต้องตรวจสอบอย่างอิสระ

### Correct Answer
D
EN: Changing the permissions that they independently audit
TH: แก้สิทธิ์ที่ตนต้องตรวจสอบอย่างอิสระ

### Explanation
- A. Reporting control weaknesses — ไม่ถูก: เป็นหน้าที่ตรวจสอบ
- B. Checking approved access records — ไม่ถูก: เป็นหน้าที่ตรวจสอบ
- C. Collecting access evidence — ไม่ถูก: เป็นหน้าที่ตรวจสอบ
- D. Changing the permissions that they independently audit — ถูก: ทำให้ตรวจงานของตนเองและเกิดผลประโยชน์ทับซ้อน

### Vocabulary
- Auditor | ออดิเตอร์ | ผู้ตรวจสอบ

### Thinking Guide
มองหาหน้าที่ที่ขัดกับความเป็นอิสระ

### Memory Tip
ทำให้ตรวจงานของตนเองและเกิดผลประโยชน์ทับซ้อน

---

## Question D3-159

Domain: 3
Exam Objective: 3.1
Topic: Deprovision — Disable versus delete
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
An employee leaves and policy requires account records for an investigation. What is BEST?

### Question (TH)
พนักงานลาออกและนโยบายกำหนดให้เก็บระเบียนบัญชีเพื่อสอบสวน ควรทำอย่างไรดีที่สุด?

### Options (EN)
A. Delete all records immediately
B. Disable access and preserve required records
C. Keep login enabled
D. Transfer the password to a colleague

### Options (TH)
A. ลบระเบียนทั้งหมดทันที
B. ปิดการเข้าถึงและเก็บระเบียนที่กำหนด
C. เปิดการเข้าสู่ระบบไว้
D. ส่งรหัสผ่านให้เพื่อนร่วมงาน

### Correct Answer
B
EN: Disable access and preserve required records
TH: ปิดการเข้าถึงและเก็บระเบียนที่กำหนด

### Explanation
- A. Delete all records immediately — ไม่ถูก: ขัดข้อกำหนดเก็บหลักฐาน
- B. Disable access and preserve required records — ถูก: หยุดการใช้งานโดยรักษาหลักฐาน
- C. Keep login enabled — ไม่ถูก: เสี่ยงต่อการเข้าถึงหลังออกงาน
- D. Transfer the password to a colleague — ไม่ถูก: ทำลายความรับผิดชอบ

### Vocabulary
- Preserve | พรีเซิร์ฟ | เก็บรักษา

### Thinking Guide
แยกการหยุดสิทธิ์จากการเก็บข้อมูล

### Memory Tip
หยุดการใช้งานโดยรักษาหลักฐาน

---

## Question D3-160

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — ACL deny precedence
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
Group A allows write and Group B explicitly denies write. The system gives explicit deny precedence. A user belongs to both. What is the result?

### Question (TH)
กลุ่ม A อนุญาตเขียน กลุ่ม B ปฏิเสธเขียนอย่างชัดเจน ระบบให้การปฏิเสธมีลำดับเหนือกว่า ผู้ใช้อยู่ทั้งสองกลุ่ม ผลคืออะไร?

### Options (EN)
A. The account is deleted
B. Write is denied
C. The user is removed from both groups
D. Write is allowed

### Options (TH)
A. บัญชีถูกลบ
B. ปฏิเสธการเขียน
C. ผู้ใช้ถูกนำออกจากทั้งสองกลุ่ม
D. อนุญาตการเขียน

### Correct Answer
B
EN: Write is denied
TH: ปฏิเสธการเขียน

### Explanation
- A. The account is deleted — ไม่ถูก: ไม่ใช่ผลของการปฏิเสธสิทธิ์
- B. Write is denied — ถูก: การปฏิเสธมีลำดับเหนือกว่าตามโจทย์
- C. The user is removed from both groups — ไม่ถูก: การประเมินสิทธิ์ไม่เปลี่ยนสมาชิก
- D. Write is allowed — ไม่ถูก: ละเลยลำดับที่กำหนด

### Vocabulary
- Precedence | เพรสซิเดนซ์ | ลำดับความสำคัญเหนือกว่า

### Thinking Guide
ตรวจวิธีแก้ข้อขัดแย้งที่โจทย์กำหนด

### Memory Tip
การปฏิเสธมีลำดับเหนือกว่าตามโจทย์

---

## Question D3-161

Domain: 3
Exam Objective: 3.2
Topic: Principle of Least Privilege — Scoped access
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A technician must restart one application but does not need to change its configuration. Which access is BEST?

### Question (TH)
ช่างต้องเริ่มแอปหนึ่งใหม่แต่ไม่ต้องแก้การตั้งค่า สิทธิ์ใดดีที่สุด?

### Options (EN)
A. Permission to delete the application
B. Permission to restart only that application
C. Read-only logs
D. Full server administration

### Options (TH)
A. สิทธิ์ลบแอป
B. สิทธิ์เริ่มใหม่เฉพาะแอปนั้น
C. อ่านบันทึกอย่างเดียว
D. สิทธิ์ดูแลเซิร์ฟเวอร์ทั้งหมด

### Correct Answer
B
EN: Permission to restart only that application
TH: สิทธิ์เริ่มใหม่เฉพาะแอปนั้น

### Explanation
- A. Permission to delete the application — ไม่ถูก: ไม่ตรงหน้าที่
- B. Permission to restart only that application — ถูก: จำกัดทั้งการกระทำและทรัพยากร
- C. Read-only logs — ไม่ถูก: ไม่สามารถเริ่มแอปใหม่
- D. Full server administration — ไม่ถูก: เกินความจำเป็น

### Vocabulary
- Scope | สโคป | ขอบเขต

### Thinking Guide
ตรวจทั้งสิ่งที่ทำได้และทรัพยากรที่เกี่ยวข้อง

### Memory Tip
จำกัดทั้งการกระทำและทรัพยากร

---

## Question D3-162

Domain: 3
Exam Objective: 3.1
Topic: Frameworks and Tools — OAuth
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
A user permits a calendar application to read selected data without sharing a password. Which framework supports delegated authorization?

### Question (TH)
ผู้ใช้อนุญาตให้แอปปฏิทินอ่านข้อมูลบางส่วนโดยไม่แชร์รหัสผ่าน กรอบงานใดรองรับการมอบอำนาจเข้าถึง?

### Options (EN)
A. NTP
B. DNS
C. OAuth 2.0
D. SCIM

### Options (TH)
A. โปรโตคอล NTP
B. ระบบ DNS
C. โอออธ 2.0
D. มาตรฐาน SCIM

### Correct Answer
C
EN: OAuth 2.0
TH: โอออธ 2.0

### Explanation
- A. NTP — ไม่ถูก: ปรับเวลา
- B. DNS — ไม่ถูก: ค้นชื่อโดเมน
- C. OAuth 2.0 — ถูก: รองรับการมอบอำนาจเข้าถึงแบบจำกัด
- D. SCIM — ไม่ถูก: จัดการวงจรบัญชี

### Vocabulary
- Delegated | เดลิเกทิด | ที่มอบหมาย

### Thinking Guide
แยกการมอบสิทธิ์จากการพิสูจน์ตัวตน

### Memory Tip
รองรับการมอบอำนาจเข้าถึงแบบจำกัด

---

## Question D3-163

Domain: 3
Exam Objective: 3.2
Topic: Access Control Models — Hybrid access control
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A hospital grants baseline access by job role but permits patient record access only when the patient is assigned to that worker. Which combination BEST describes the design?

### Question (TH)
โรงพยาบาลให้สิทธิ์พื้นฐานตามบทบาทงาน แต่อนุญาตเวชระเบียนเฉพาะเมื่อผู้ป่วยได้รับมอบหมายให้พนักงานคนนั้น การผสมใดอธิบายได้ดีที่สุด?

### Options (EN)
A. MAC based only on clearance
B. RBAC without additional conditions
C. RBAC with attribute-based conditions
D. DAC alone

### Options (TH)
A. MAC ตามระดับการอนุญาตเท่านั้น
B. RBAC โดยไม่มีเงื่อนไขเพิ่ม
C. RBAC ร่วมกับเงื่อนไขตามคุณลักษณะ
D. DAC เพียงอย่างเดียว

### Correct Answer
C
EN: RBAC with attribute-based conditions
TH: RBAC ร่วมกับเงื่อนไขตามคุณลักษณะ

### Explanation
- A. MAC based only on clearance — ไม่ถูก: ไม่อธิบายการมอบหมายผู้ป่วย
- B. RBAC without additional conditions — ไม่ถูก: ละเลยข้อจำกัดตามผู้ป่วย
- C. RBAC with attribute-based conditions — ถูก: ใช้บทบาทพื้นฐานและประเมินความสัมพันธ์กับผู้ป่วยเพิ่มเติม
- D. DAC alone — ไม่ถูก: ไม่อธิบายบทบาทและเงื่อนไขที่ระบุ

### Vocabulary
- Assigned | อะไซนด์ | ได้รับมอบหมาย

### Thinking Guide
แยกสิทธิ์พื้นฐานจากเงื่อนไขรายทรัพยากร

### Memory Tip
ใช้บทบาทพื้นฐานและประเมินความสัมพันธ์กับผู้ป่วยเพิ่มเติม

---

## Question D3-164

Domain: 3
Exam Objective: 3.1
Topic: Provision — Provisioning audit trail
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
Which record BEST demonstrates that a newly granted permission was authorized?

### Question (TH)
บันทึกใดแสดงได้ดีที่สุดว่าสิทธิ์ที่เพิ่งมอบได้รับอนุมัติ?

### Options (EN)
A. A successful login alone
B. A list of installed applications
C. Approved request linked to the provisioning event
D. A network speed report

### Options (TH)
A. การเข้าสู่ระบบสำเร็จอย่างเดียว
B. รายการแอปที่ติดตั้ง
C. คำขอที่อนุมัติเชื่อมกับเหตุการณ์มอบสิทธิ์
D. รายงานความเร็วเครือข่าย

### Correct Answer
C
EN: Approved request linked to the provisioning event
TH: คำขอที่อนุมัติเชื่อมกับเหตุการณ์มอบสิทธิ์

### Explanation
- A. A successful login alone — ไม่ถูก: ไม่พิสูจน์การอนุมัติสิทธิ์
- B. A list of installed applications — ไม่ถูก: ไม่แสดงผู้อนุมัติ
- C. Approved request linked to the provisioning event — ถูก: แสดงทั้งการอนุมัติและการดำเนินการ
- D. A network speed report — ไม่ถูก: ไม่เกี่ยวกับสิทธิ์

### Vocabulary
- Audit trail | ออดิท เทรล | ร่องรอยตรวจสอบ

### Thinking Guide
แยกหลักฐานการอนุมัติจากหลักฐานการใช้งาน

### Memory Tip
แสดงทั้งการอนุมัติและการดำเนินการ

---

## Question D3-165

Domain: 3
Exam Objective: 3.1
Topic: Review — Event-driven review
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A department is reorganized before the next scheduled review. What is the BEST response?

### Question (TH)
แผนกปรับโครงสร้างก่อนรอบทบทวนสิทธิ์ครั้งถัดไป ควรตอบสนองอย่างไรดีที่สุด?

### Options (EN)
A. Disable review notifications
B. Wait regardless of the change
C. Approve every existing permission
D. Trigger an access review for affected users

### Options (TH)
A. ปิดการแจ้งเตือนทบทวน
B. รอรอบเดิมไม่ว่ามีการเปลี่ยนแปลงใด
C. อนุมัติสิทธิ์เดิมทั้งหมด
D. เริ่มทบทวนสิทธิ์ผู้ได้รับผลกระทบ

### Correct Answer
D
EN: Trigger an access review for affected users
TH: เริ่มทบทวนสิทธิ์ผู้ได้รับผลกระทบ

### Explanation
- A. Disable review notifications — ไม่ถูก: ลดการกำกับดูแล
- B. Wait regardless of the change — ไม่ถูก: ปล่อยความเสี่ยงค้าง
- C. Approve every existing permission — ไม่ถูก: ไม่ตรวจความจำเป็น
- D. Trigger an access review for affected users — ถูก: การเปลี่ยนหน้าที่อาจทำให้สิทธิ์เดิมไม่เหมาะสม

### Vocabulary
- Trigger | ทริกเกอร์ | กระตุ้นให้เริ่ม

### Thinking Guide
คิดถึงเหตุการณ์ที่เปลี่ยนความจำเป็นของสิทธิ์

### Memory Tip
การเปลี่ยนหน้าที่อาจทำให้สิทธิ์เดิมไม่เหมาะสม

---

## Question D3-166

Domain: 3
Exam Objective: 3.2
Topic: Separation of Duties — Development segregation
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
Which arrangement BEST separates software development from production release?

### Question (TH)
การจัดหน้าที่ใดแยกการพัฒนาซอฟต์แวร์จากการเผยแพร่สู่ระบบจริงได้ดีที่สุด?

### Options (EN)
A. Developers submit changes and an independent release team authorizes deployment
B. Release approval is optional for developers
C. All developers share a release account
D. Developers approve their own releases

### Options (TH)
A. นักพัฒนาส่งการเปลี่ยนแปลงและทีมเผยแพร่อิสระอนุมัติการนำขึ้นระบบ
B. นักพัฒนาเลือกข้ามการอนุมัติได้
C. นักพัฒนาทุกคนใช้บัญชีเผยแพร่ร่วมกัน
D. นักพัฒนาอนุมัติการเผยแพร่ของตน

### Correct Answer
A
EN: Developers submit changes and an independent release team authorizes deployment
TH: นักพัฒนาส่งการเปลี่ยนแปลงและทีมเผยแพร่อิสระอนุมัติการนำขึ้นระบบ

### Explanation
- A. Developers submit changes and an independent release team authorizes deployment — ถูก: แยกการสร้างจากการอนุมัติใช้งานจริง
- B. Release approval is optional for developers — ไม่ถูก: ไม่บังคับแยกหน้าที่
- C. All developers share a release account — ไม่ถูก: ไม่แยกความรับผิดชอบ
- D. Developers approve their own releases — ไม่ถูก: ไม่มีการตรวจอิสระ

### Vocabulary
- Deployment | ดีพลอยเมนต์ | การนำระบบขึ้นใช้งาน

### Thinking Guide
คิดถึงผู้สร้างและผู้อนุมัติการเปลี่ยนแปลง

### Memory Tip
แยกการสร้างจากการอนุมัติใช้งานจริง

---

## Question D3-167

Domain: 3
Exam Objective: 3.1
Topic: Deprovision — Shared secret exposure
Difficulty: Easy
Source: Newly authored practice question

### Question (EN)
A departing administrator knew a shared recovery secret. What additional action BEST reduces risk?

### Question (TH)
ผู้ดูแลที่ลาออกรู้ข้อมูลลับกู้คืนที่ใช้ร่วมกัน การกระทำเพิ่มเติมใดลดความเสี่ยงได้ดีที่สุด?

### Options (EN)
A. Hide the secret from the inventory
B. Rotate the shared secret and update authorized dependencies
C. Rename the administrator account only
D. Extend the secret lifetime

### Options (TH)
A. ซ่อนข้อมูลลับจากทะเบียน
B. เปลี่ยนข้อมูลลับและอัปเดตระบบที่ได้รับอนุญาตซึ่งพึ่งพาข้อมูลนั้น
C. เปลี่ยนชื่อบัญชีผู้ดูแลเท่านั้น
D. ยืดอายุข้อมูลลับ

### Correct Answer
B
EN: Rotate the shared secret and update authorized dependencies
TH: เปลี่ยนข้อมูลลับและอัปเดตระบบที่ได้รับอนุญาตซึ่งพึ่งพาข้อมูลนั้น

### Explanation
- A. Hide the secret from the inventory — ไม่ถูก: ไม่เพิกถอนข้อมูลที่รู้แล้ว
- B. Rotate the shared secret and update authorized dependencies — ถูก: ทำให้ข้อมูลลับเดิมใช้ไม่ได้
- C. Rename the administrator account only — ไม่ถูก: ข้อมูลลับเดิมยังใช้ได้
- D. Extend the secret lifetime — ไม่ถูก: เพิ่มระยะเสี่ยง

### Vocabulary
- Rotate | โรเทต | หมุนเปลี่ยนข้อมูลรับรอง

### Thinking Guide
คิดถึงข้อมูลรับรองที่บุคคลยังจำได้

### Memory Tip
ทำให้ข้อมูลลับเดิมใช้ไม่ได้

---

## Question D3-168

Domain: 3
Exam Objective: 3.2
Topic: Separation of Duties — Dynamic SoD
Difficulty: Medium
Source: Newly authored practice question

### Question (EN)
A worker may hold two roles but cannot activate both in the same session. What control is illustrated?

### Question (TH)
พนักงานถือสองบทบาทได้แต่เปิดใช้พร้อมกันในเซสชันเดียวไม่ได้ เป็นการควบคุมใด?

### Options (EN)
A. Identity proofing
B. Single sign-on
C. Dynamic separation of duties
D. Static separation of duties

### Options (TH)
A. การพิสูจน์ตัวตน
B. การเข้าสู่ระบบครั้งเดียว
C. การแบ่งหน้าที่แบบไดนามิก
D. การแบ่งหน้าที่แบบคงที่

### Correct Answer
C
EN: Dynamic separation of duties
TH: การแบ่งหน้าที่แบบไดนามิก

### Explanation
- A. Identity proofing — ไม่ถูก: ตรวจตัวตนจริง
- B. Single sign-on — ไม่ถูก: ไม่กำหนดข้อขัดแย้งบทบาท
- C. Dynamic separation of duties — ถูก: จำกัดการใช้บทบาทในบริบทการทำงาน
- D. Static separation of duties — ไม่ถูก: ห้ามมอบบทบาทขัดแย้งตั้งแต่ต้น

### Vocabulary
- Activate | แอ็กทิเวต | เปิดใช้งาน

### Thinking Guide
แยกการถือบทบาทออกจากการเปิดใช้

### Memory Tip
จำกัดการใช้บทบาทในบริบทการทำงาน

---

## Question D3-169

Domain: 3
Exam Objective: 3.1
Topic: Deprovision — Ownership transfer
Difficulty: Easy–Medium
Source: Newly authored practice question

### Question (EN)
A departing employee owns shared business documents. What should be done to preserve authorized team access?

### Question (TH)
พนักงานที่กำลังออกเป็นเจ้าของเอกสารธุรกิจที่แชร์ ควรทำอะไรเพื่อรักษาสิทธิ์ทีมที่ได้รับอนุญาต?

### Options (EN)
A. Share the departing user's password
B. Transfer ownership to an authorized custodian
C. Make documents public
D. Delete all shared documents

### Options (TH)
A. แชร์รหัสผ่านผู้ลาออก
B. โอนความเป็นเจ้าของให้ผู้ดูแลที่ได้รับอนุญาต
C. เปิดเอกสารสาธารณะ
D. ลบเอกสารที่แชร์ทั้งหมด

### Correct Answer
B
EN: Transfer ownership to an authorized custodian
TH: โอนความเป็นเจ้าของให้ผู้ดูแลที่ได้รับอนุญาต

### Explanation
- A. Share the departing user's password — ไม่ถูก: ทำลายการตรวจสอบรายบุคคล
- B. Transfer ownership to an authorized custodian — ถูก: รักษาการบริหารเอกสารโดยไม่ต้องคงบัญชีเดิม
- C. Make documents public — ไม่ถูก: ขยายสิทธิ์เกินจำเป็น
- D. Delete all shared documents — ไม่ถูก: ทำให้ทีมสูญเสียข้อมูล

### Vocabulary
- Custodian | คัสโทเดียน | ผู้ดูแล

### Thinking Guide
แยกความเป็นเจ้าของทรัพยากรจากบัญชีผู้ลาออก

### Memory Tip
รักษาการบริหารเอกสารโดยไม่ต้องคงบัญชีเดิม

---

