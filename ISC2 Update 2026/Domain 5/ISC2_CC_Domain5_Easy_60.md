# ISC2 CC — Domain 5: Security Operations and Incident Response (17.3%)
## Easy Practice Set — 60 Questions
ข้อสอบฝึกแต่งใหม่ ไม่ใช่ข้อสอบจริง ISC2 | ขอบเขต 5.1–5.5 ตามที่ผู้เรียนให้ พร้อมความรู้ย่อยเสริม
รูปแบบ EN/TH, เฉลย, อธิบายทุกตัวเลือก, คำศัพท์, เทคนิคจำ

## Question 01
**Topic:** 5.1 — Destroy
**Difficulty:** Easy

**Question (EN):** Which sanitization method makes a storage device physically unusable?
**Question (TH):** วิธีทำให้ข้อมูลกู้คืนไม่ได้แบบใดทำให้อุปกรณ์จัดเก็บใช้ไม่ได้ทางกายภาพ?

### Choices
- **A.** Cryptographic erase
  - TH: การลบกุญแจเข้ารหัส
- **B.** Purge
  - TH: การล้างข้อมูลระดับสูง
- **C.** Destroy
  - TH: การทำลายสื่อ
- **D.** Clear
  - TH: การล้างข้อมูล

**Correct Answer:** C. Destroy

### Explanation
- **A — ผิด:** ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ทำให้การกู้ข้อมูลด้วยเทคนิคห้องปฏิบัติการไม่สามารถทำได้ในทางปฏิบัติ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ทำให้สื่อใช้ไม่ได้และข้อมูลกู้คืนไม่ได้ในทางปฏิบัติ จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ป้องกันการกู้ข้อมูลด้วยวิธีทั่วไปโดยใช้เทคนิคเชิงตรรกะ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| unusable | ใช้ไม่ได้ |
| Destroy | การทำลายสื่อ |

**Memory Tip:** Destroy = ทำลายสื่อ

---

## Question 02
**Topic:** 5.2 — Prioritization
**Difficulty:** Easy–Medium

**Question (EN):** An analyst ranks alerts by business impact and urgency. What is this called?
**Question (TH):** นักวิเคราะห์จัดอันดับการแจ้งเตือนตามผลกระทบธุรกิจและความเร่งด่วน เรียกว่าอะไร?

### Choices
- **A.** Event correlation
  - TH: การเชื่อมโยงเหตุการณ์
- **B.** Prioritization
  - TH: การจัดลำดับความสำคัญ
- **C.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **D.** Evidence preservation
  - TH: การรักษาหลักฐาน

**Correct Answer:** B. Prioritization

### Explanation
- **A — ผิด:** เชื่อมเหตุการณ์ที่เกี่ยวข้องจากแหล่งต่าง ๆ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** จัดลำดับการตอบสนองตามผลกระทบและความเร่งด่วน จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ป้องกันหลักฐานสูญหายหรือเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| urgency | ความเร่งด่วน |
| Prioritization | การจัดลำดับความสำคัญ |

**Memory Tip:** Priority = อะไรก่อน

---

## Question 03
**Topic:** 5.2 — False negative
**Difficulty:** Easy

**Question (EN):** Malware runs without triggering a detector. What is this?
**Question (TH):** มัลแวร์ทำงานโดยระบบตรวจจับไม่แจ้งเตือน เรียกว่าอะไร?

### Choices
- **A.** False negative
  - TH: การพลาดตรวจจับภัย
- **B.** True negative
  - TH: การระบุว่าไม่ใช่ภัยอย่างถูกต้อง
- **C.** True positive
  - TH: การตรวจพบภัยจริง
- **D.** False positive
  - TH: การแจ้งเตือนผิดว่าเป็นภัย

**Correct Answer:** A. False negative

### Explanation
- **A — ถูก:** ภัยจริงไม่ถูกตรวจพบ จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** กิจกรรมปกติไม่ถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ภัยจริงถูกตรวจพบอย่างถูกต้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** กิจกรรมปกติถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| trigger | กระตุ้น |
| False negative | การพลาดตรวจจับภัย |

**Memory Tip:** False negative = ภัยหลุด

---

## Question 04
**Topic:** 5.2 — IOC
**Difficulty:** Easy

**Question (EN):** A known malware hash is shared with analysts. What is it an example of?
**Question (TH):** ค่าแฮชมัลแวร์ที่รู้จักถูกแชร์ให้นักวิเคราะห์ เป็นตัวอย่างของอะไร?

### Choices
- **A.** Asset inventory
  - TH: ทะเบียนสินทรัพย์
- **B.** TTPs
  - TH: ยุทธวิธี เทคนิค และขั้นตอน
- **C.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **D.** IOC
  - TH: ตัวบ่งชี้การถูกบุกรุก

**Correct Answer:** D. IOC

### Explanation
- **A — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** อธิบายพฤติกรรมและวิธีดำเนินการของผู้โจมตี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** หลักฐานที่อาจบ่งชี้การบุกรุก เช่น ค่าแฮชมัลแวร์ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| known | ที่รู้จัก |
| IOC | ตัวบ่งชี้การถูกบุกรุก |

**Memory Tip:** IOC = ร่องรอยภัย

---

## Question 05
**Topic:** 5.2 — Cybercriminal
**Difficulty:** Easy

**Question (EN):** Which actor typically seeks financial gain through cybercrime?
**Question (TH):** ผู้ก่อภัยใดมักแสวงหาผลประโยชน์ทางการเงินจากอาชญากรรมไซเบอร์?

### Choices
- **A.** Nation-state actor
  - TH: ผู้โจมตีที่รัฐสนับสนุน
- **B.** Cybercriminal
  - TH: อาชญากรไซเบอร์
- **C.** Hacktivist
  - TH: นักโจมตีเพื่ออุดมการณ์
- **D.** Negligent insider
  - TH: บุคคลภายในที่ประมาท

**Correct Answer:** B. Cybercriminal

### Explanation
- **A — ผิด:** ดำเนินการเพื่อผลประโยชน์ของรัฐ เช่น การจารกรรม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** มักโจมตีเพื่อผลประโยชน์ทางการเงิน จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** มักมีแรงจูงใจทางการเมืองหรือสังคม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| financial gain | ผลประโยชน์ทางการเงิน |
| Cybercriminal | อาชญากรไซเบอร์ |

**Memory Tip:** Crime = เงินเป็นแรงจูงใจทั่วไป

---

## Question 06
**Topic:** 5.1 — Private key
**Difficulty:** Easy–Medium

**Question (EN):** Alice signs a report. Which key does she use to create the signature?
**Question (TH):** Alice ลงนามรายงาน เธอใช้กุญแจใดสร้างลายมือชื่อ?

### Choices
- **A.** Shared secret key
  - TH: กุญแจลับร่วม
- **B.** Public key
  - TH: กุญแจสาธารณะ
- **C.** Private key
  - TH: กุญแจส่วนตัว
- **D.** Salt
  - TH: ค่าเกลือ

**Correct Answer:** C. Private key

### Explanation
- **A — ผิด:** กุญแจที่คู่สื่อสารใช้ร่วมกันในระบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** กุญแจที่เจ้าของต้องเก็บเป็นความลับ จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| sign | ลงนาม |
| Private key | กุญแจส่วนตัว |

**Memory Tip:** Sign = ผู้ส่งใช้ Private

---

## Question 07
**Topic:** 5.1 — Cryptographic erase
**Difficulty:** Easy–Medium

**Question (EN):** An encrypted drive is retired. Its only decryption keys are securely destroyed. Which technique is used?
**Question (TH):** ไดรฟ์เข้ารหัสถูกเลิกใช้และกุญแจถอดรหัสทั้งหมดถูกทำลายอย่างปลอดภัย ใช้เทคนิคใด?

### Choices
- **A.** Cryptographic erase
  - TH: การลบกุญแจเข้ารหัส
- **B.** Tokenization
  - TH: การแทนข้อมูลด้วยโทเคน
- **C.** Masking
  - TH: การปกปิดข้อมูล
- **D.** Labeling
  - TH: การติดป้ายข้อมูล

**Correct Answer:** A. Cryptographic erase

### Explanation
- **A — ถูก:** ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| decryption | การถอดรหัส |
| Cryptographic erase | การลบกุญแจเข้ารหัส |

**Memory Tip:** ลบกุญแจ ไม่ใช่ซ่อนไฟล์

---

## Question 08
**Topic:** 5.2 — Event correlation
**Difficulty:** Easy–Medium

**Question (EN):** An analyst links a failed login alert with a related endpoint alert. What is this activity?
**Question (TH):** นักวิเคราะห์เชื่อมการแจ้งเตือนเข้าสู่ระบบล้มเหลวกับการแจ้งเตือนปลายทางที่เกี่ยวข้อง กิจกรรมนี้คืออะไร?

### Choices
- **A.** Evidence preservation
  - TH: การรักษาหลักฐาน
- **B.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **C.** Prioritization
  - TH: การจัดลำดับความสำคัญ
- **D.** Event correlation
  - TH: การเชื่อมโยงเหตุการณ์

**Correct Answer:** D. Event correlation

### Explanation
- **A — ผิด:** ป้องกันหลักฐานสูญหายหรือเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** จัดลำดับการตอบสนองตามผลกระทบและความเร่งด่วน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** เชื่อมเหตุการณ์ที่เกี่ยวข้องจากแหล่งต่าง ๆ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| link | เชื่อมโยง |
| Event correlation | การเชื่อมโยงเหตุการณ์ |

**Memory Tip:** Correlation = เชื่อมเหตุ

---

## Question 09
**Topic:** 5.4 — Asset inventory
**Difficulty:** Easy

**Question (EN):** Which record lists company laptops and servers?
**Question (TH):** บันทึกใดแสดงรายการแล็ปท็อปและเซิร์ฟเวอร์ของบริษัท?

### Choices
- **A.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **B.** Asset inventory
  - TH: ทะเบียนสินทรัพย์
- **C.** Audit log
  - TH: บันทึกการตรวจสอบ
- **D.** Threat feed
  - TH: แหล่งข้อมูลภัยคุกคาม

**Correct Answer:** B. Asset inventory

### Explanation
- **A — ผิด:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| list | รายการ |
| Asset inventory | ทะเบียนสินทรัพย์ |

**Memory Tip:** Inventory = ทะเบียน

---

## Question 10
**Topic:** 5.1 — Hash collision
**Difficulty:** Easy

**Question (EN):** What is it called when different inputs produce the same hash?
**Question (TH):** เมื่อข้อมูลนำเข้าต่างกันให้แฮชเดียวกันเรียกว่าอะไร?

### Choices
- **A.** Hash collision
  - TH: การชนกันของแฮช
- **B.** Cryptographic erase
  - TH: การลบกุญแจเข้ารหัส
- **C.** Masking
  - TH: การปกปิดข้อมูล
- **D.** Tokenization
  - TH: การแทนข้อมูลด้วยโทเคน

**Correct Answer:** A. Hash collision

### Explanation
- **A — ถูก:** ข้อมูลต่างกันให้ค่าแฮชเดียวกัน จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| input | ข้อมูลนำเข้า |
| Hash collision | การชนกันของแฮช |

**Memory Tip:** Collision = ชนกัน

---

## Question 11
**Topic:** 5.5 — Blue Team
**Difficulty:** Easy

**Question (EN):** Which team focuses on defensive monitoring and response?
**Question (TH):** ทีมใดเน้นเฝ้าระวังและตอบสนองเชิงป้องกัน?

### Choices
- **A.** Red Team
  - TH: ทีมแดง
- **B.** Purple Team
  - TH: ทีมม่วง
- **C.** Asset owner
  - TH: เจ้าของสินทรัพย์
- **D.** Blue Team
  - TH: ทีมน้ำเงิน

**Correct Answer:** D. Blue Team

### Explanation
- **A — ผิด:** จำลองการโจมตีที่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ป้องกัน ตรวจจับ และตอบสนองต่อภัย จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| defensive | เชิงป้องกัน |
| Blue Team | ทีมน้ำเงิน |

**Memory Tip:** Blue = ป้องกัน

---

## Question 12
**Topic:** 5.1 — Salt
**Difficulty:** Easy

**Question (EN):** What is added to a password before hashing to reduce precomputed attacks?
**Question (TH):** อะไรถูกเพิ่มให้รหัสผ่านก่อนแฮชเพื่อลดการโจมตีด้วยค่าที่คำนวณไว้ล่วงหน้า?

### Choices
- **A.** Private key
  - TH: กุญแจส่วนตัว
- **B.** Digital signature
  - TH: ลายมือชื่อดิจิทัล
- **C.** Public key
  - TH: กุญแจสาธารณะ
- **D.** Salt
  - TH: ค่าเกลือ

**Correct Answer:** D. Salt

### Explanation
- **A — ผิด:** กุญแจที่เจ้าของต้องเก็บเป็นความลับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ใช้กุญแจส่วนตัวลงนามและกุญแจสาธารณะตรวจสอบความแท้จริงและความครบถ้วน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| precomputed | คำนวณล่วงหน้า |
| Salt | ค่าเกลือ |

**Memory Tip:** Salt ทำให้แฮชแตกต่าง

---

## Question 13
**Topic:** 5.2 — False positive
**Difficulty:** Easy

**Question (EN):** A normal login is incorrectly flagged as malicious. What is this?
**Question (TH):** การเข้าสู่ระบบปกติถูกแจ้งเตือนผิดว่าเป็นภัย เรียกว่าอะไร?

### Choices
- **A.** False positive
  - TH: การแจ้งเตือนผิดว่าเป็นภัย
- **B.** True negative
  - TH: การระบุว่าไม่ใช่ภัยอย่างถูกต้อง
- **C.** False negative
  - TH: การพลาดตรวจจับภัย
- **D.** True positive
  - TH: การตรวจพบภัยจริง

**Correct Answer:** A. False positive

### Explanation
- **A — ถูก:** กิจกรรมปกติถูกระบุว่าเป็นภัย จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** กิจกรรมปกติไม่ถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ภัยจริงไม่ถูกตรวจพบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ภัยจริงถูกตรวจพบอย่างถูกต้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| flagged | ถูกระบุ |
| False positive | การแจ้งเตือนผิดว่าเป็นภัย |

**Memory Tip:** Positive คือระบบแจ้งภัย

---

## Question 14
**Topic:** 5.2 — Negligent insider
**Difficulty:** Easy

**Question (EN):** An employee accidentally exposes confidential files. Which actor type fits?
**Question (TH):** พนักงานเปิดเผยไฟล์ลับโดยไม่ตั้งใจ ผู้ก่อภัยประเภทใดตรงที่สุด?

### Choices
- **A.** Hacktivist
  - TH: นักโจมตีเพื่ออุดมการณ์
- **B.** Negligent insider
  - TH: บุคคลภายในที่ประมาท
- **C.** Malicious insider
  - TH: บุคคลภายในที่ประสงค์ร้าย
- **D.** Nation-state actor
  - TH: ผู้โจมตีที่รัฐสนับสนุน

**Correct Answer:** B. Negligent insider

### Explanation
- **A — ผิด:** มักมีแรงจูงใจทางการเมืองหรือสังคม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** จงใจใช้สิทธิ์หรือความรู้ภายในก่อความเสียหาย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ดำเนินการเพื่อผลประโยชน์ของรัฐ เช่น การจารกรรม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| accidentally | โดยไม่ตั้งใจ |
| Negligent insider | บุคคลภายในที่ประมาท |

**Memory Tip:** Negligent = ประมาท

---

## Question 15
**Topic:** 5.5 — Purple Team
**Difficulty:** Easy

**Question (EN):** Which team improves collaboration between attackers and defenders during testing?
**Question (TH):** ทีมใดปรับปรุงความร่วมมือระหว่างฝ่ายโจมตีและฝ่ายป้องกันในการทดสอบ?

### Choices
- **A.** Asset owner
  - TH: เจ้าของสินทรัพย์
- **B.** Purple Team
  - TH: ทีมม่วง
- **C.** Blue Team
  - TH: ทีมน้ำเงิน
- **D.** Red Team
  - TH: ทีมแดง

**Correct Answer:** B. Purple Team

### Explanation
- **A — ผิด:** รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ป้องกัน ตรวจจับ และตอบสนองต่อภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** จำลองการโจมตีที่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| collaboration | ความร่วมมือ |
| Purple Team | ทีมม่วง |

**Memory Tip:** Red + Blue = Purple

---

## Question 16
**Topic:** 5.5 — Spear phishing
**Difficulty:** Easy

**Question (EN):** Which phishing type targets a specific employee with a personalized email?
**Question (TH):** ฟิชชิงประเภทใดเจาะจงพนักงานด้วยอีเมลเฉพาะบุคคล?

### Choices
- **A.** Vishing
  - TH: ฟิชชิงทางเสียง
- **B.** Quishing
  - TH: ฟิชชิงทาง QR
- **C.** Smishing
  - TH: ฟิชชิงทาง SMS
- **D.** Spear phishing
  - TH: ฟิชชิงเจาะจงเป้าหมาย

**Correct Answer:** D. Spear phishing

### Explanation
- **A — ผิด:** หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ปรับข้อความหลอกลวงให้เหมาะกับบุคคลหรือกลุ่มเฉพาะ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| personalized | เฉพาะบุคคล |
| Spear phishing | ฟิชชิงเจาะจงเป้าหมาย |

**Memory Tip:** Spear = หอกเจาะเป้า

---

## Question 17
**Topic:** 5.1 — Classification
**Difficulty:** Easy

**Question (EN):** Which process assigns sensitivity levels to files?
**Question (TH):** กระบวนการใดกำหนดระดับความอ่อนไหวให้ไฟล์?

### Choices
- **A.** Masking
  - TH: การปกปิดข้อมูล
- **B.** Classification
  - TH: การจัดชั้นข้อมูล
- **C.** Tokenization
  - TH: การแทนข้อมูลด้วยโทเคน
- **D.** Labeling
  - TH: การติดป้ายข้อมูล

**Correct Answer:** B. Classification

### Explanation
- **A — ผิด:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** กำหนดระดับความอ่อนไหวของข้อมูล จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| sensitivity | ความอ่อนไหว |
| Classification | การจัดชั้นข้อมูล |

**Memory Tip:** Classify ก่อน Label

---

## Question 18
**Topic:** 5.2 — Data exfiltration
**Difficulty:** Easy–Medium

**Question (EN):** An alert shows unauthorized transfer of customer files outside the company. Which incident use case fits?
**Question (TH):** การแจ้งเตือนแสดงการส่งไฟล์ลูกค้าออกนอกบริษัทโดยไม่ได้รับอนุญาต ตรงกับกรณีเหตุใด?

### Choices
- **A.** Brute force
  - TH: การเดารหัสซ้ำ ๆ
- **B.** Configuration drift
  - TH: การเบี่ยงเบนค่ากำหนด
- **C.** Tailgating
  - TH: การเดินตามเข้าพื้นที่
- **D.** Data exfiltration
  - TH: การนำข้อมูลออกโดยมิชอบ

**Correct Answer:** D. Data exfiltration

### Explanation
- **A — ผิด:** พยายามเดาข้อมูลรับรองหลายครั้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ตามผู้มีสิทธิ์เข้าพื้นที่โดยไม่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ส่งข้อมูลออกจากระบบโดยไม่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| transfer | ส่งต่อ |
| Data exfiltration | การนำข้อมูลออกโดยมิชอบ |

**Memory Tip:** Exfiltration = ข้อมูลไหลออก

---

## Question 19
**Topic:** 5.5 — Pretexting
**Difficulty:** Easy–Medium

**Question (EN):** A caller invents a story about an urgent audit to obtain confidential records. Which technique focuses on the fabricated story?
**Question (TH):** ผู้โทรสร้างเรื่องการตรวจสอบเร่งด่วนเพื่อขอบันทึกลับ เทคนิคใดเน้นเรื่องราวที่แต่งขึ้น?

### Choices
- **A.** Shoulder surfing
  - TH: การแอบมองข้อมูล
- **B.** Pretexting
  - TH: การสร้างเรื่องหลอก
- **C.** Dumpster diving
  - TH: การค้นข้อมูลจากขยะ
- **D.** Baiting
  - TH: การใช้สิ่งล่อใจ

**Correct Answer:** B. Pretexting

### Explanation
- **A — ผิด:** สังเกตหน้าจอหรือการป้อนข้อมูลของผู้อื่น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** สร้างเรื่องราวเท็จเพื่อให้เหยื่อเชื่อและทำตาม จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ค้นหาข้อมูลจากสิ่งที่ถูกทิ้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ใช้สิ่งที่น่าสนใจล่อให้เหยื่อดำเนินการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| fabricated | แต่งขึ้น |
| Pretexting | การสร้างเรื่องหลอก |

**Memory Tip:** Pretext = เรื่องอ้าง

---

## Question 20
**Topic:** 5.3 — Tabletop exercise
**Difficulty:** Easy

**Question (EN):** Which exercise involves discussing a simulated incident around a table?
**Question (TH):** การฝึกใดอภิปรายเหตุการณ์จำลองร่วมกันโดยไม่ลงมือปฏิบัติ?

### Choices
- **A.** DAST
  - TH: การทดสอบแบบไดนามิก
- **B.** Tabletop exercise
  - TH: การซ้อมอภิปราย
- **C.** Functional exercise
  - TH: การซ้อมปฏิบัติหน้าที่
- **D.** Vulnerability scanning
  - TH: การสแกนช่องโหว่

**Correct Answer:** B. Tabletop exercise

### Explanation
- **A — ผิด:** ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ฝึกการดำเนินกระบวนการตอบสนองจริงในสภาพควบคุม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ค้นหาช่องโหว่ที่อาจมีอยู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| simulated | จำลอง |
| Tabletop exercise | การซ้อมอภิปราย |

**Memory Tip:** Tabletop = คุยแผน

---

## Question 21
**Topic:** 5.1 — Data at rest
**Difficulty:** Easy

**Question (EN):** What describes data stored on a hard drive?
**Question (TH):** คำใดอธิบายข้อมูลที่จัดเก็บบนฮาร์ดไดรฟ์?

### Choices
- **A.** Data in transit
  - TH: ข้อมูลระหว่างส่ง
- **B.** Hash collision
  - TH: การชนกันของแฮช
- **C.** Data in use
  - TH: ข้อมูลขณะใช้งาน
- **D.** Data at rest
  - TH: ข้อมูลขณะจัดเก็บ

**Correct Answer:** D. Data at rest

### Explanation
- **A — ผิด:** ข้อมูลที่กำลังเดินทางระหว่างระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ข้อมูลต่างกันให้ค่าแฮชเดียวกัน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ข้อมูลที่กำลังประมวลผล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ข้อมูลที่อยู่บนสื่อจัดเก็บ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| stored | ถูกจัดเก็บ |
| Data at rest | ข้อมูลขณะจัดเก็บ |

**Memory Tip:** Rest = พักอยู่

---

## Question 22
**Topic:** 5.3 — Recovery
**Difficulty:** Easy–Medium

**Question (EN):** A clean system is restored and checked before returning to service. Which phase is this?
**Question (TH):** ระบบสะอาดถูกกู้คืนและตรวจสอบก่อนกลับมาให้บริการ เป็นขั้นตอนใด?

### Choices
- **A.** Recovery
  - TH: การกู้คืน
- **B.** Eradication
  - TH: การกำจัดภัย
- **C.** Detection and analysis
  - TH: การตรวจจับและวิเคราะห์
- **D.** Containment
  - TH: การจำกัดวง

**Correct Answer:** A. Recovery

### Explanation
- **A — ถูก:** นำระบบกลับมาใช้งานอย่างปลอดภัย จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ตรวจสอบและประเมินเหตุที่สงสัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| restore | กู้คืน |
| Recovery | การกู้คืน |

**Memory Tip:** Recovery = กลับมาใช้งาน

---

## Question 23
**Topic:** 5.4 — Rollback
**Difficulty:** Easy–Medium

**Question (EN):** An approved update fails and the team restores the previous version. What is this action?
**Question (TH):** การอัปเดตที่อนุมัติล้มเหลว ทีมคืนเวอร์ชันก่อนหน้า การกระทำนี้คืออะไร?

### Choices
- **A.** Patch testing
  - TH: การทดสอบแพตช์
- **B.** Hardening
  - TH: การเสริมความปลอดภัยระบบ
- **C.** Rollback
  - TH: การย้อนกลับ
- **D.** Change approval
  - TH: การอนุมัติการเปลี่ยนแปลง

**Correct Answer:** C. Rollback

### Explanation
- **A — ผิด:** ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| previous | ก่อนหน้า |
| Rollback | การย้อนกลับ |

**Memory Tip:** Roll back = ย้อนกลับ

---

## Question 24
**Topic:** 5.2 — MITRE ATT&CK
**Difficulty:** Easy

**Question (EN):** Which framework catalogs adversary tactics and techniques?
**Question (TH):** กรอบใดรวบรวมยุทธวิธีและเทคนิคของฝ่ายโจมตี?

### Choices
- **A.** MITRE ATT&CK
  - TH: กรอบไมเทอร์แอทแท็ก
- **B.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **C.** Cyber Kill Chain
  - TH: ห่วงโซ่การโจมตีไซเบอร์
- **D.** STRIDE
  - TH: กรอบสไตรด์

**Correct Answer:** A. MITRE ATT&CK

### Explanation
- **A — ถูก:** ฐานความรู้ยุทธวิธีและเทคนิคของผู้โจมตี จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** อธิบายการโจมตีเป็นลำดับขั้น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** จัดหมวดภัยคุกคามหกประเภทในการสร้างแบบจำลองภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| catalog | รวบรวมเป็นหมวด |
| MITRE ATT&CK | กรอบไมเทอร์แอทแท็ก |

**Memory Tip:** ATT&CK = พฤติกรรมผู้โจมตี

---

## Question 25
**Topic:** 5.1 — Private key
**Difficulty:** Easy–Medium

**Question (EN):** Bob receives an encrypted message made with his RSA public key. Which key decrypts it?
**Question (TH):** Bob ได้รับข้อความที่เข้ารหัสด้วยกุญแจสาธารณะ RSA ของเขา กุญแจใดถอดรหัส?

### Choices
- **A.** Public key
  - TH: กุญแจสาธารณะ
- **B.** Shared secret key
  - TH: กุญแจลับร่วม
- **C.** Private key
  - TH: กุญแจส่วนตัว
- **D.** Salt
  - TH: ค่าเกลือ

**Correct Answer:** C. Private key

### Explanation
- **A — ผิด:** กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** กุญแจที่คู่สื่อสารใช้ร่วมกันในระบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** กุญแจที่เจ้าของต้องเก็บเป็นความลับ จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| decrypt | ถอดรหัส |
| Private key | กุญแจส่วนตัว |

**Memory Tip:** Encrypt Public ผู้รับ / Decrypt Private ผู้รับ

---

## Question 26
**Topic:** 5.4 — Network isolation
**Difficulty:** Easy–Medium

**Question (EN):** An unsupported server must remain temporarily. Which control limits its network exposure?
**Question (TH):** เซิร์ฟเวอร์ที่หมดการสนับสนุนต้องใช้งานชั่วคราว มาตรการใดจำกัดการเปิดรับภัยจากเครือข่าย?

### Choices
- **A.** Network isolation
  - TH: การแยกเครือข่าย
- **B.** Audit log
  - TH: บันทึกการตรวจสอบ
- **C.** Change approval
  - TH: การอนุมัติการเปลี่ยนแปลง
- **D.** Asset inventory
  - TH: ทะเบียนสินทรัพย์

**Correct Answer:** A. Network isolation

### Explanation
- **A — ถูก:** จำกัดการเชื่อมต่อเพื่อควบคุมความเสี่ยง จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| exposure | การเปิดรับความเสี่ยง |
| Network isolation | การแยกเครือข่าย |

**Memory Tip:** แยกเครือข่ายเพื่อลดการเข้าถึง

---

## Question 27
**Topic:** 5.2 — Hacktivist
**Difficulty:** Easy

**Question (EN):** Which actor is typically motivated by political activism?
**Question (TH):** ผู้ก่อภัยใดมักมีแรงจูงใจจากการเคลื่อนไหวทางการเมือง?

### Choices
- **A.** Hacktivist
  - TH: นักโจมตีเพื่ออุดมการณ์
- **B.** Malicious insider
  - TH: บุคคลภายในที่ประสงค์ร้าย
- **C.** Negligent insider
  - TH: บุคคลภายในที่ประมาท
- **D.** Cybercriminal
  - TH: อาชญากรไซเบอร์

**Correct Answer:** A. Hacktivist

### Explanation
- **A — ถูก:** มักมีแรงจูงใจทางการเมืองหรือสังคม จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** จงใจใช้สิทธิ์หรือความรู้ภายในก่อความเสียหาย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** มักโจมตีเพื่อผลประโยชน์ทางการเงิน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| activism | การเคลื่อนไหว |
| Hacktivist | นักโจมตีเพื่ออุดมการณ์ |

**Memory Tip:** Hack + Activist

---

## Question 28
**Topic:** 5.5 — Vulnerability scanning
**Difficulty:** Easy

**Question (EN):** Which method finds potential known weaknesses in systems?
**Question (TH):** วิธีใดค้นหาช่องโหว่ที่รู้จักซึ่งอาจมีในระบบ?

### Choices
- **A.** Tabletop exercise
  - TH: การซ้อมอภิปราย
- **B.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **C.** Vulnerability scanning
  - TH: การสแกนช่องโหว่
- **D.** Chain of custody
  - TH: ลำดับการครอบครองหลักฐาน

**Correct Answer:** C. Vulnerability scanning

### Explanation
- **A — ผิด:** อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ค้นหาช่องโหว่ที่อาจมีอยู่ จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** บันทึกผู้ครอบครองและการส่งต่อหลักฐาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| weakness | จุดอ่อน |
| Vulnerability scanning | การสแกนช่องโหว่ |

**Memory Tip:** Scan = ค้นช่องโหว่

---

## Question 29
**Topic:** 5.5 — SAST
**Difficulty:** Easy

**Question (EN):** Which method analyzes source code without executing it?
**Question (TH):** วิธีใดวิเคราะห์ซอร์สโค้ดโดยไม่รัน?

### Choices
- **A.** DAST
  - TH: การทดสอบแบบไดนามิก
- **B.** SAST
  - TH: การทดสอบแบบสถิต
- **C.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **D.** Tabletop exercise
  - TH: การซ้อมอภิปราย

**Correct Answer:** B. SAST

### Explanation
- **A — ผิด:** ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** วิเคราะห์โค้ดโดยไม่ต้องรันแอปพลิเคชัน จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| execute | รัน |
| SAST | การทดสอบแบบสถิต |

**Memory Tip:** Static = ไม่รัน

---

## Question 30
**Topic:** 5.5 — DAST
**Difficulty:** Easy

**Question (EN):** Which application testing method sends test requests to a running web application?
**Question (TH):** การทดสอบแอปพลิเคชันใดส่งคำขอทดสอบไปยังเว็บที่กำลังทำงาน?

### Choices
- **A.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **B.** Tabletop exercise
  - TH: การซ้อมอภิปราย
- **C.** DAST
  - TH: การทดสอบแบบไดนามิก
- **D.** SAST
  - TH: การทดสอบแบบสถิต

**Correct Answer:** C. DAST

### Explanation
- **A — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ทดสอบแอปพลิเคชันที่กำลังทำงาน จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** วิเคราะห์โค้ดโดยไม่ต้องรันแอปพลิเคชัน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| request | คำขอ |
| DAST | การทดสอบแบบไดนามิก |

**Memory Tip:** Dynamic = กำลังรัน

---

## Question 31
**Topic:** 5.1 — SHA-256
**Difficulty:** Easy

**Question (EN):** Which algorithm produces a 256-bit hash?
**Question (TH):** อัลกอริทึมใดสร้างแฮชขนาด 256 บิต?

### Choices
- **A.** RSA
  - TH: อาร์เอสเอ
- **B.** AES
  - TH: เออีเอส
- **C.** SHA-256
  - TH: เอสเอชเอ 256
- **D.** ECC
  - TH: การเข้ารหัสด้วยเส้นโค้งวงรี

**Correct Answer:** C. SHA-256

### Explanation
- **A — ผิด:** อัลกอริทึมกุญแจสาธารณะซึ่งใช้ได้กับการเข้ารหัสหรือลายมือชื่อ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** อัลกอริทึมเข้ารหัสแบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ฟังก์ชันแฮชที่ให้ผลลัพธ์ 256 บิต จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** กลุ่มวิธีการเข้ารหัสแบบกุญแจสาธารณะที่อาศัยเส้นโค้งวงรี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| produce | สร้าง |
| SHA-256 | เอสเอชเอ 256 |

**Memory Tip:** SHA = Hash

---

## Question 32
**Topic:** 5.1 — Post-quantum cryptography
**Difficulty:** Easy

**Question (EN):** Which technology is designed to resist quantum computer attacks?
**Question (TH):** เทคโนโลยีใดออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม?

### Choices
- **A.** Tokenization
  - TH: การแทนข้อมูลด้วยโทเคน
- **B.** Data masking
  - TH: การปกปิดข้อมูล
- **C.** Labeling
  - TH: การติดป้ายข้อมูล
- **D.** Post-quantum cryptography
  - TH: วิทยาการเข้ารหัสหลังยุคควอนตัม

**Correct Answer:** D. Post-quantum cryptography

### Explanation
- **A — ผิด:** แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัมตามความรู้ปัจจุบัน จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| resist | ต้านทาน |
| Post-quantum cryptography | วิทยาการเข้ารหัสหลังยุคควอนตัม |

**Memory Tip:** PQC = เตรียมรับควอนตัม

---

## Question 33
**Topic:** 5.5 — Whaling
**Difficulty:** Easy

**Question (EN):** Which phishing type targets senior executives?
**Question (TH):** ฟิชชิงประเภทใดมุ่งเป้าผู้บริหารระดับสูง?

### Choices
- **A.** Smishing
  - TH: ฟิชชิงทาง SMS
- **B.** Whaling
  - TH: ฟิชชิงผู้บริหาร
- **C.** Vishing
  - TH: ฟิชชิงทางเสียง
- **D.** Clone phishing
  - TH: ฟิชชิงเลียนแบบข้อความ

**Correct Answer:** B. Whaling

### Explanation
- **A — ผิด:** หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** มุ่งเป้าไปยังผู้บริหารระดับสูง จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| executive | ผู้บริหาร |
| Whaling | ฟิชชิงผู้บริหาร |

**Memory Tip:** Whale = เป้าหมายใหญ่

---

## Question 34
**Topic:** 5.4 — End of Support
**Difficulty:** Easy

**Question (EN):** Which term describes the end of vendor security support?
**Question (TH):** คำใดหมายถึงการสิ้นสุดการสนับสนุนความปลอดภัยจากผู้ผลิต?

### Choices
- **A.** Patch testing
  - TH: การทดสอบแพตช์
- **B.** End of Support
  - TH: สิ้นสุดการสนับสนุน
- **C.** Recovery
  - TH: การกู้คืน
- **D.** Change approval
  - TH: การอนุมัติการเปลี่ยนแปลง

**Correct Answer:** B. End of Support

### Explanation
- **A — ผิด:** ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** ผู้ผลิตยุติการสนับสนุนตามขอบเขตที่กำหนด จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| vendor | ผู้ผลิตหรือผู้ขาย |
| End of Support | สิ้นสุดการสนับสนุน |

**Memory Tip:** EOS = หยุดสนับสนุน

---

## Question 35
**Topic:** 5.4 — Patch testing
**Difficulty:** Easy

**Question (EN):** What should validate a patch before production deployment?
**Question (TH):** อะไรใช้ตรวจสอบแพตช์ก่อนติดตั้งในระบบจริง?

### Choices
- **A.** Patch verification
  - TH: การตรวจยืนยันแพตช์
- **B.** Rollback
  - TH: การย้อนกลับ
- **C.** Patch testing
  - TH: การทดสอบแพตช์
- **D.** Asset inventory
  - TH: ทะเบียนสินทรัพย์

**Correct Answer:** C. Patch testing

### Explanation
- **A — ผิด:** ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| deployment | การนำไปใช้งาน |
| Patch testing | การทดสอบแพตช์ |

**Memory Tip:** Test ก่อน Deploy

---

## Question 36
**Topic:** 5.5 — Smishing
**Difficulty:** Easy

**Question (EN):** Which attack uses fraudulent SMS messages?
**Question (TH):** การโจมตีใดใช้ข้อความ SMS หลอกลวง?

### Choices
- **A.** Quishing
  - TH: ฟิชชิงทาง QR
- **B.** Vishing
  - TH: ฟิชชิงทางเสียง
- **C.** Smishing
  - TH: ฟิชชิงทาง SMS
- **D.** Whaling
  - TH: ฟิชชิงผู้บริหาร

**Correct Answer:** C. Smishing

### Explanation
- **A — ผิด:** ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** หลอกลวงผ่านข้อความ SMS จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** มุ่งเป้าไปยังผู้บริหารระดับสูง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| fraudulent | ฉ้อโกง |
| Smishing | ฟิชชิงทาง SMS |

**Memory Tip:** SMS + Phishing

---

## Question 37
**Topic:** 5.5 — Tailgating
**Difficulty:** Easy

**Question (EN):** An unauthorized visitor secretly follows an employee through a secure door. What is this?
**Question (TH):** ผู้มาเยือนที่ไม่มีสิทธิ์แอบเดินตามพนักงานผ่านประตูควบคุม เรียกว่าอะไร?

### Choices
- **A.** Baiting
  - TH: การใช้สิ่งล่อใจ
- **B.** Shoulder surfing
  - TH: การแอบมองข้อมูล
- **C.** Tailgating
  - TH: การเดินตามเข้าพื้นที่
- **D.** Dumpster diving
  - TH: การค้นข้อมูลจากขยะ

**Correct Answer:** C. Tailgating

### Explanation
- **A — ผิด:** ใช้สิ่งที่น่าสนใจล่อให้เหยื่อดำเนินการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** สังเกตหน้าจอหรือการป้อนข้อมูลของผู้อื่น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ตามผู้มีสิทธิ์เข้าพื้นที่โดยไม่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ค้นหาข้อมูลจากสิ่งที่ถูกทิ้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| follows | เดินตาม |
| Tailgating | การเดินตามเข้าพื้นที่ |

**Memory Tip:** Tail = ตามหลัง

---

## Question 38
**Topic:** 5.4 — Change approval
**Difficulty:** Easy

**Question (EN):** Which process authorizes a proposed system modification?
**Question (TH):** กระบวนการใดอนุมัติการแก้ไขระบบที่เสนอ?

### Choices
- **A.** Change approval
  - TH: การอนุมัติการเปลี่ยนแปลง
- **B.** Configuration drift
  - TH: การเบี่ยงเบนค่ากำหนด
- **C.** Patch verification
  - TH: การตรวจยืนยันแพตช์
- **D.** Rollback
  - TH: การย้อนกลับ

**Correct Answer:** A. Change approval

### Explanation
- **A — ถูก:** ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| modification | การแก้ไข |
| Change approval | การอนุมัติการเปลี่ยนแปลง |

**Memory Tip:** Approval = อนุมัติ

---

## Question 39
**Topic:** 5.1 — Masking
**Difficulty:** Easy

**Question (EN):** Which technique displays only the last four digits of a card number?
**Question (TH):** เทคนิคใดแสดงเฉพาะสี่หลักท้ายของหมายเลขบัตร?

### Choices
- **A.** Masking
  - TH: การปกปิดข้อมูล
- **B.** Classification
  - TH: การจัดชั้นข้อมูล
- **C.** Labeling
  - TH: การติดป้ายข้อมูล
- **D.** Cryptographic erase
  - TH: การลบกุญแจเข้ารหัส

**Correct Answer:** A. Masking

### Explanation
- **A — ถูก:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| digit | ตัวเลขหนึ่งหลัก |
| Masking | การปกปิดข้อมูล |

**Memory Tip:** Mask = หน้ากาก

---

## Question 40
**Topic:** 5.5 — Quishing
**Difficulty:** Easy

**Question (EN):** Which attack uses a deceptive QR code?
**Question (TH):** การโจมตีใดใช้ QR code หลอกลวง?

### Choices
- **A.** Smishing
  - TH: ฟิชชิงทาง SMS
- **B.** Clone phishing
  - TH: ฟิชชิงเลียนแบบข้อความ
- **C.** Vishing
  - TH: ฟิชชิงทางเสียง
- **D.** Quishing
  - TH: ฟิชชิงทาง QR

**Correct Answer:** D. Quishing

### Explanation
- **A — ผิด:** หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| deceptive | หลอกลวง |
| Quishing | ฟิชชิงทาง QR |

**Memory Tip:** QR + Phishing

---

## Question 41
**Topic:** 5.3 — Containment
**Difficulty:** Easy

**Question (EN):** Which phase limits the spread of malware?
**Question (TH):** ขั้นตอนใดจำกัดการแพร่กระจายของมัลแวร์?

### Choices
- **A.** Recovery
  - TH: การกู้คืน
- **B.** Eradication
  - TH: การกำจัดภัย
- **C.** Lessons learned
  - TH: บทเรียนหลังเหตุการณ์
- **D.** Containment
  - TH: การจำกัดวง

**Correct Answer:** D. Containment

### Explanation
- **A — ผิด:** นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ทบทวนเหตุและปรับปรุงการตอบสนอง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** จำกัดการแพร่กระจายหรือผลกระทบของเหตุ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| spread | แพร่กระจาย |
| Containment | การจำกัดวง |

**Memory Tip:** Contain = จำกัดวง

---

## Question 42
**Topic:** 5.3 — Functional exercise
**Difficulty:** Easy–Medium

**Question (EN):** A team practices actual response procedures in a controlled environment. Which exercise fits?
**Question (TH):** ทีมฝึกปฏิบัติกระบวนการตอบสนองจริงในสภาพควบคุม การฝึกใดเหมาะ?

### Choices
- **A.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **B.** Tabletop exercise
  - TH: การซ้อมอภิปราย
- **C.** Functional exercise
  - TH: การซ้อมปฏิบัติหน้าที่
- **D.** Audit log
  - TH: บันทึกการตรวจสอบ

**Correct Answer:** C. Functional exercise

### Explanation
- **A — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ฝึกการดำเนินกระบวนการตอบสนองจริงในสภาพควบคุม จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| controlled | ควบคุม |
| Functional exercise | การซ้อมปฏิบัติหน้าที่ |

**Memory Tip:** Functional = ลงมือฝึก

---

## Question 43
**Topic:** 5.2 — Cyber Kill Chain
**Difficulty:** Easy

**Question (EN):** Which framework describes an attack as a sequence of stages?
**Question (TH):** กรอบใดอธิบายการโจมตีเป็นลำดับขั้น?

### Choices
- **A.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **B.** STRIDE
  - TH: กรอบสไตรด์
- **C.** MITRE ATT&CK
  - TH: กรอบไมเทอร์แอทแท็ก
- **D.** Cyber Kill Chain
  - TH: ห่วงโซ่การโจมตีไซเบอร์

**Correct Answer:** D. Cyber Kill Chain

### Explanation
- **A — ผิด:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** จัดหมวดภัยคุกคามหกประเภทในการสร้างแบบจำลองภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ฐานความรู้ยุทธวิธีและเทคนิคของผู้โจมตี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** อธิบายการโจมตีเป็นลำดับขั้น จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| sequence | ลำดับ |
| Cyber Kill Chain | ห่วงโซ่การโจมตีไซเบอร์ |

**Memory Tip:** Chain = ห่วงโซ่

---

## Question 44
**Topic:** 5.2 — Audit log
**Difficulty:** Easy

**Question (EN):** Which record helps identify who changed a system setting?
**Question (TH):** บันทึกใดช่วยระบุว่าใครเปลี่ยนค่าระบบ?

### Choices
- **A.** Asset inventory
  - TH: ทะเบียนสินทรัพย์
- **B.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **C.** Audit log
  - TH: บันทึกการตรวจสอบ
- **D.** Threat feed
  - TH: แหล่งข้อมูลภัยคุกคาม

**Correct Answer:** C. Audit log

### Explanation
- **A — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| record | บันทึก |
| Audit log | บันทึกการตรวจสอบ |

**Memory Tip:** Audit = ตรวจย้อนหลัง

---

## Question 45
**Topic:** 5.1 — Labeling
**Difficulty:** Easy

**Question (EN):** Which process adds a Confidential tag to a document?
**Question (TH):** กระบวนการใดเพิ่มป้าย Confidential ให้เอกสาร?

### Choices
- **A.** Classification
  - TH: การจัดชั้นข้อมูล
- **B.** Labeling
  - TH: การติดป้ายข้อมูล
- **C.** Masking
  - TH: การปกปิดข้อมูล
- **D.** Tokenization
  - TH: การแทนข้อมูลด้วยโทเคน

**Correct Answer:** B. Labeling

### Explanation
- **A — ผิด:** กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| tag | ป้าย |
| Labeling | การติดป้ายข้อมูล |

**Memory Tip:** Label = ป้าย

---

## Question 46
**Topic:** 5.1 — AES
**Difficulty:** Easy

**Question (EN):** Which algorithm is used for symmetric encryption?
**Question (TH):** อัลกอริทึมใดใช้เข้ารหัสแบบสมมาตร?

### Choices
- **A.** AES
  - TH: เออีเอส
- **B.** SHA-256
  - TH: เอสเอชเอ 256
- **C.** RSA
  - TH: อาร์เอสเอ
- **D.** ECC
  - TH: การเข้ารหัสด้วยเส้นโค้งวงรี

**Correct Answer:** A. AES

### Explanation
- **A — ถูก:** อัลกอริทึมเข้ารหัสแบบสมมาตร จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ฟังก์ชันแฮชที่ให้ผลลัพธ์ 256 บิต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** อัลกอริทึมกุญแจสาธารณะซึ่งใช้ได้กับการเข้ารหัสหรือลายมือชื่อ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** กลุ่มวิธีการเข้ารหัสแบบกุญแจสาธารณะที่อาศัยเส้นโค้งวงรี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| symmetric | สมมาตร |
| AES | เออีเอส |

**Memory Tip:** AES = กุญแจร่วม

---

## Question 47
**Topic:** 5.4 — Configuration drift
**Difficulty:** Easy

**Question (EN):** What occurs when system settings move away from an approved baseline?
**Question (TH):** เกิดอะไรขึ้นเมื่อค่าระบบเบี่ยงเบนจากมาตรฐานที่อนุมัติ?

### Choices
- **A.** Configuration drift
  - TH: การเบี่ยงเบนค่ากำหนด
- **B.** Change approval
  - TH: การอนุมัติการเปลี่ยนแปลง
- **C.** Patch testing
  - TH: การทดสอบแพตช์
- **D.** Hardening
  - TH: การเสริมความปลอดภัยระบบ

**Correct Answer:** A. Configuration drift

### Explanation
- **A — ถูก:** ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| move away | เบี่ยงออก |
| Configuration drift | การเบี่ยงเบนค่ากำหนด |

**Memory Tip:** Drift = เบี่ยงเบน

---

## Question 48
**Topic:** 5.3 — Preparation
**Difficulty:** Easy

**Question (EN):** Which phase establishes response roles before an incident?
**Question (TH):** ขั้นตอนใดกำหนดบทบาทตอบสนองก่อนเกิดเหตุ?

### Choices
- **A.** Containment
  - TH: การจำกัดวง
- **B.** Eradication
  - TH: การกำจัดภัย
- **C.** Recovery
  - TH: การกู้คืน
- **D.** Preparation
  - TH: การเตรียมพร้อม

**Correct Answer:** D. Preparation

### Explanation
- **A — ผิด:** จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| establish | กำหนด |
| Preparation | การเตรียมพร้อม |

**Memory Tip:** Prepare ก่อนเกิดเหตุ

---

## Question 49
**Topic:** 5.5 — CEO fraud
**Difficulty:** Easy–Medium

**Question (EN):** A fake CEO email orders a finance clerk to pay a supplier. Which specific fraud fits?
**Question (TH):** อีเมลปลอมจาก CEO สั่งพนักงานการเงินให้จ่ายเงินผู้ขาย การฉ้อโกงประเภทใดตรงที่สุด?

### Choices
- **A.** Vishing
  - TH: ฟิชชิงทางเสียง
- **B.** Smishing
  - TH: ฟิชชิงทาง SMS
- **C.** Whaling
  - TH: ฟิชชิงผู้บริหาร
- **D.** CEO fraud
  - TH: การแอบอ้างผู้บริหาร

**Correct Answer:** D. CEO fraud

### Explanation
- **A — ผิด:** หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** มุ่งเป้าไปยังผู้บริหารระดับสูง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** แอบอ้างผู้บริหารเพื่อหลอกให้ผู้อื่นดำเนินการ จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| supplier | ผู้ขาย |
| CEO fraud | การแอบอ้างผู้บริหาร |

**Memory Tip:** CEO Fraud = แอบอ้าง CEO

---

## Question 50
**Topic:** 5.5 — Threat modeling
**Difficulty:** Easy–Medium

**Question (EN):** A designer identifies trust boundaries and possible attacks before coding. Which activity fits?
**Question (TH):** ผู้ออกแบบระบุขอบเขตความเชื่อถือและการโจมตีที่เป็นไปได้ก่อนเขียนโค้ด กิจกรรมใดเหมาะ?

### Choices
- **A.** Patch verification
  - TH: การตรวจยืนยันแพตช์
- **B.** DAST
  - TH: การทดสอบแบบไดนามิก
- **C.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **D.** Vulnerability scanning
  - TH: การสแกนช่องโหว่

**Correct Answer:** C. Threat modeling

### Explanation
- **A — ผิด:** ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ค้นหาช่องโหว่ที่อาจมีอยู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| trust boundary | ขอบเขตความเชื่อถือ |
| Threat modeling | การสร้างแบบจำลองภัย |

**Memory Tip:** Model ก่อน Build

---

## Question 51
**Topic:** 5.4 — Secure baseline
**Difficulty:** Easy

**Question (EN):** What defines approved security settings for new systems?
**Question (TH):** อะไรระบุค่าความปลอดภัยที่อนุมัติสำหรับระบบใหม่?

### Choices
- **A.** Threat feed
  - TH: แหล่งข้อมูลภัยคุกคาม
- **B.** Configuration drift
  - TH: การเบี่ยงเบนค่ากำหนด
- **C.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **D.** Audit log
  - TH: บันทึกการตรวจสอบ

**Correct Answer:** C. Secure baseline

### Explanation
- **A — ผิด:** ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| approved | ได้รับอนุมัติ |
| Secure baseline | ค่ามาตรฐานความปลอดภัย |

**Memory Tip:** Baseline = ค่ามาตรฐาน

---

## Question 52
**Topic:** 5.3 — Detection and analysis
**Difficulty:** Easy

**Question (EN):** Which phase confirms whether a suspicious alert is an incident?
**Question (TH):** ขั้นตอนใดยืนยันว่าการแจ้งเตือนที่น่าสงสัยเป็นเหตุการณ์จริงหรือไม่?

### Choices
- **A.** Preparation
  - TH: การเตรียมพร้อม
- **B.** Recovery
  - TH: การกู้คืน
- **C.** Detection and analysis
  - TH: การตรวจจับและวิเคราะห์
- **D.** Lessons learned
  - TH: บทเรียนหลังเหตุการณ์

**Correct Answer:** C. Detection and analysis

### Explanation
- **A — ผิด:** จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ถูก:** ตรวจสอบและประเมินเหตุที่สงสัย จึงตรงกับสิ่งที่โจทย์ถาม
- **D — ผิด:** ทบทวนเหตุและปรับปรุงการตอบสนอง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| confirm | ยืนยัน |
| Detection and analysis | การตรวจจับและวิเคราะห์ |

**Memory Tip:** Detect แล้ว Analyze

---

## Question 53
**Topic:** 5.3 — Eradication
**Difficulty:** Easy

**Question (EN):** Which phase removes malware from affected systems?
**Question (TH):** ขั้นตอนใดกำจัดมัลแวร์จากระบบที่ได้รับผลกระทบ?

### Choices
- **A.** Eradication
  - TH: การกำจัดภัย
- **B.** Preparation
  - TH: การเตรียมพร้อม
- **C.** Recovery
  - TH: การกู้คืน
- **D.** Containment
  - TH: การจำกัดวง

**Correct Answer:** A. Eradication

### Explanation
- **A — ถูก:** กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| remove | กำจัด |
| Eradication | การกำจัดภัย |

**Memory Tip:** Eradicate = ถอนภัย

---

## Question 54
**Topic:** 5.1 — Tokenization
**Difficulty:** Easy

**Question (EN):** Which technique replaces a card number with a substitute identifier?
**Question (TH):** เทคนิคใดแทนหมายเลขบัตรด้วยรหัสตัวแทน?

### Choices
- **A.** Classification
  - TH: การจัดชั้นข้อมูล
- **B.** Masking
  - TH: การปกปิดข้อมูล
- **C.** Labeling
  - TH: การติดป้ายข้อมูล
- **D.** Tokenization
  - TH: การแทนข้อมูลด้วยโทเคน

**Correct Answer:** D. Tokenization

### Explanation
- **A — ผิด:** กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| substitute | ตัวแทน |
| Tokenization | การแทนข้อมูลด้วยโทเคน |

**Memory Tip:** Token = ตัวแทน

---

## Question 55
**Topic:** 5.5 — Red Team
**Difficulty:** Easy

**Question (EN):** Which team simulates authorized attacks?
**Question (TH):** ทีมใดจำลองการโจมตีที่ได้รับอนุญาต?

### Choices
- **A.** Blue Team
  - TH: ทีมน้ำเงิน
- **B.** Purple Team
  - TH: ทีมม่วง
- **C.** Asset owner
  - TH: เจ้าของสินทรัพย์
- **D.** Red Team
  - TH: ทีมแดง

**Correct Answer:** D. Red Team

### Explanation
- **A — ผิด:** ป้องกัน ตรวจจับ และตอบสนองต่อภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ผิด:** ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ถูก:** จำลองการโจมตีที่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม

### Vocabulary
| English | Thai |
|---|---|
| simulate | จำลอง |
| Red Team | ทีมแดง |

**Memory Tip:** Red = โจมตี

---

## Question 56
**Topic:** 5.4 — Hardening
**Difficulty:** Easy

**Question (EN):** What is disabling unnecessary services to reduce attack surface called?
**Question (TH):** การปิดบริการที่ไม่จำเป็นเพื่อลดพื้นผิวการโจมตีเรียกว่าอะไร?

### Choices
- **A.** Rollback
  - TH: การย้อนกลับ
- **B.** Hardening
  - TH: การเสริมความปลอดภัยระบบ
- **C.** Configuration drift
  - TH: การเบี่ยงเบนค่ากำหนด
- **D.** Asset inventory
  - TH: ทะเบียนสินทรัพย์

**Correct Answer:** B. Hardening

### Explanation
- **A — ผิด:** คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| unnecessary | ไม่จำเป็น |
| Hardening | การเสริมความปลอดภัยระบบ |

**Memory Tip:** Hardening = ทำระบบแข็งแรง

---

## Question 57
**Topic:** 5.2 — TTPs
**Difficulty:** Easy

**Question (EN):** What describes an attacker's tactics, techniques and procedures?
**Question (TH):** คำใดอธิบายยุทธวิธี เทคนิค และขั้นตอนของผู้โจมตี?

### Choices
- **A.** Audit log
  - TH: บันทึกการตรวจสอบ
- **B.** TTPs
  - TH: ยุทธวิธี เทคนิค และขั้นตอน
- **C.** IOC
  - TH: ตัวบ่งชี้การถูกบุกรุก
- **D.** SIEM
  - TH: ระบบจัดการข้อมูลและเหตุการณ์ความปลอดภัย

**Correct Answer:** B. TTPs

### Explanation
- **A — ผิด:** บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** อธิบายพฤติกรรมและวิธีดำเนินการของผู้โจมตี จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** หลักฐานที่อาจบ่งชี้การบุกรุก เช่น ค่าแฮชมัลแวร์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** รวมและวิเคราะห์บันทึกเหตุการณ์จากหลายแหล่ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| procedure | ขั้นตอน |
| TTPs | ยุทธวิธี เทคนิค และขั้นตอน |

**Memory Tip:** TTP = วิธีที่ผู้โจมตีทำ

---

## Question 58
**Topic:** 5.2 — SIEM
**Difficulty:** Easy

**Question (EN):** Which tool centralizes security logs?
**Question (TH):** เครื่องมือใดรวมบันทึกความปลอดภัยไว้ส่วนกลาง?

### Choices
- **A.** SIEM
  - TH: ระบบจัดการข้อมูลและเหตุการณ์ความปลอดภัย
- **B.** Secure baseline
  - TH: ค่ามาตรฐานความปลอดภัย
- **C.** Asset inventory
  - TH: ทะเบียนสินทรัพย์
- **D.** Threat feed
  - TH: แหล่งข้อมูลภัยคุกคาม

**Correct Answer:** A. SIEM

### Explanation
- **A — ถูก:** รวมและวิเคราะห์บันทึกเหตุการณ์จากหลายแหล่ง จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| centralize | รวมศูนย์ |
| SIEM | ระบบจัดการข้อมูลและเหตุการณ์ความปลอดภัย |

**Memory Tip:** SIEM = รวม log

---

## Question 59
**Topic:** 5.3 — Chain of custody
**Difficulty:** Easy–Medium

**Question (EN):** The evidence policy requires recording each person who receives a disk. What does this maintain?
**Question (TH):** นโยบายหลักฐานกำหนดให้บันทึกทุกคนที่รับดิสก์ สิ่งนี้รักษาอะไร?

### Choices
- **A.** Asset inventory
  - TH: ทะเบียนสินทรัพย์
- **B.** Chain of custody
  - TH: ลำดับการครอบครองหลักฐาน
- **C.** Threat modeling
  - TH: การสร้างแบบจำลองภัย
- **D.** Change approval
  - TH: การอนุมัติการเปลี่ยนแปลง

**Correct Answer:** B. Chain of custody

### Explanation
- **A — ผิด:** บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **B — ถูก:** บันทึกผู้ครอบครองและการส่งต่อหลักฐาน จึงตรงกับสิ่งที่โจทย์ถาม
- **C — ผิด:** ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| receives | ได้รับ |
| Chain of custody | ลำดับการครอบครองหลักฐาน |

**Memory Tip:** Custody = ใครถือหลักฐาน

---

## Question 60
**Topic:** 5.5 — Vishing
**Difficulty:** Easy

**Question (EN):** Which attack uses a phone call to trick a victim?
**Question (TH):** การโจมตีใดใช้โทรศัพท์หลอกเหยื่อ?

### Choices
- **A.** Vishing
  - TH: ฟิชชิงทางเสียง
- **B.** Quishing
  - TH: ฟิชชิงทาง QR
- **C.** Smishing
  - TH: ฟิชชิงทาง SMS
- **D.** Clone phishing
  - TH: ฟิชชิงเลียนแบบข้อความ

**Correct Answer:** A. Vishing

### Explanation
- **A — ถูก:** หลอกลวงผ่านเสียงหรือโทรศัพท์ จึงตรงกับสิ่งที่โจทย์ถาม
- **B — ผิด:** ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **C — ผิด:** หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ
- **D — ผิด:** เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ

### Vocabulary
| English | Thai |
|---|---|
| victim | เหยื่อ |
| Vishing | ฟิชชิงทางเสียง |

**Memory Tip:** Voice + Phishing

---
