/**
 * ISC2 CC 2026 Outline - Domain 3: Identity and Access Management Concepts.
 * 200 practice items: 150 prior items plus 50 Mixed Practice V2 items.
 * Independent human academic and bilingual approval: pending.
 * Provenance: content/isc2-cc-2026/questions/domain-3-draft.mjs
 * Review: ISC2 Update 2026/Domain 3/question-bank-review.md
 */

const questions = [
  {
    "id": 1345,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which term means claiming a username before verification?",
    "options": [
      "Authorization",
      "Identification",
      "Accounting",
      "Authentication"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Authorization decides permitted actions after identity is established, rather than claiming a username.\nB. Correct: Identification is the claim of an identity, such as supplying a username, before that claim is verified.\nC. Incorrect: Accounting records activities for audit and attribution; it does not state the claimed identity.\nD. Incorrect: Authentication verifies a claimed identity; merely supplying a username has not performed that verification.",
    "short_explanation_en": "Identification is the claim of an identity, such as supplying a username, before that claim is verified.",
    "question_th": "คำใดหมายถึงการระบุชื่อผู้ใช้ก่อนตรวจสอบ?",
    "options_th": [
      "การอนุญาต",
      "การระบุตัวตน",
      "การบันทึกกิจกรรม",
      "การยืนยันตัวตน"
    ],
    "explanation_th": "A. ผิด: การอนุญาต ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์\nB. ถูก: การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์\nC. ผิด: การบันทึกกิจกรรม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์\nD. ผิด: การยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Identification is the claim of an identity, such as supplying a username, before that claim is verified.",
        "th": "การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authorization decides permitted actions after identity is established, rather than claiming a username.",
          "text_th": "การอนุญาต ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Accounting records activities for audit and attribution; it does not state the claimed identity.",
          "text_th": "การบันทึกกิจกรรม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "Authentication verifies a claimed identity; merely supplying a username has not performed that verification.",
          "text_th": "การยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Identification is the claim of an identity, such as supplying a username, before that claim is verified.",
        "th": "Identification — การระบุชื่อเป็นการกล่าวอ้างตัวตน ยังไม่ได้พิสูจน์หรือให้สิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Claim",
        "pronunciation_th": "เคลม",
        "th": "กล่าวอ้าง"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Identity Fundamentals โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1346,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which process checks a new employee's government ID before creating an account?",
    "options": [
      "Identity proofing",
      "Access review",
      "Role assignment",
      "Session termination"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Identity proofing checks evidence to link the real person to the identity being enrolled.\nB. Incorrect: Access review checks whether assigned permissions remain appropriate, rather than proving the identity of a new hire.\nC. Incorrect: Role assignment grants a job-related set of permissions after the necessary identity and approval steps.\nD. Incorrect: Session termination ends an existing session; it does not validate identity evidence before enrollment.",
    "short_explanation_en": "Identity proofing checks evidence to link the real person to the identity being enrolled.",
    "question_th": "กระบวนการใดตรวจบัตรประชาชนพนักงานใหม่ก่อนสร้างบัญชี?",
    "options_th": [
      "การพิสูจน์ตัวตนจริง",
      "การทบทวนสิทธิ์",
      "การมอบบทบาท",
      "การยุติเซสชัน"
    ],
    "explanation_th": "A. ถูก: การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี\nB. ผิด: การทบทวนสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี\nC. ผิด: การมอบบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี\nD. ผิด: การยุติเซสชัน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Identity proofing checks evidence to link the real person to the identity being enrolled.",
        "th": "การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Access review checks whether assigned permissions remain appropriate, rather than proving the identity of a new hire.",
          "text_th": "การทบทวนสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี"
        },
        {
          "letter": "C",
          "text_en": "Role assignment grants a job-related set of permissions after the necessary identity and approval steps.",
          "text_th": "การมอบบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี"
        },
        {
          "letter": "D",
          "text_en": "Session termination ends an existing session; it does not validate identity evidence before enrollment.",
          "text_th": "การยุติเซสชัน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี"
        }
      ],
      "exam_tip": {
        "en": "Identity proofing checks evidence to link the real person to the identity being enrolled.",
        "th": "Identity proofing — การตรวจหลักฐานเชื่อมตัวตนจริงกับบัญชี"
      }
    },
    "vocabulary": [
      {
        "en": "Proofing",
        "pronunciation_th": "พรูฟฟิง",
        "th": "การพิสูจน์"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Identity Fundamentals โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1348,
    "dom": 3,
    "difficulty": "easy",
    "question": "What identifies an account without relying on a changeable display name?",
    "options": [
      "Shared password",
      "Unique identifier",
      "Job title",
      "Access schedule"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A shared password neither uniquely identifies an account nor provides reliable individual attribution.\nB. Correct: A unique account identifier distinguishes the account independently of a display name that may change.\nC. Incorrect: Many employees can share a job title, and titles can change.\nD. Incorrect: An access schedule describes when access is permitted, rather than uniquely identifying an account.",
    "short_explanation_en": "A unique account identifier distinguishes the account independently of a display name that may change.",
    "question_th": "อะไรระบุบัญชีได้โดยไม่พึ่งชื่อแสดงผลที่เปลี่ยนได้?",
    "options_th": [
      "รหัสผ่านร่วม",
      "ตัวระบุเฉพาะ",
      "ตำแหน่งงาน",
      "ตารางเวลาเข้าถึง"
    ],
    "explanation_th": "A. ผิด: รหัสผ่านร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน\nB. ถูก: ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน\nC. ผิด: ตำแหน่งงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน\nD. ผิด: ตารางเวลาเข้าถึง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน",
    "explanation_detail": {
      "correct": {
        "en": "A unique account identifier distinguishes the account independently of a display name that may change.",
        "th": "ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A shared password neither uniquely identifies an account nor provides reliable individual attribution.",
          "text_th": "รหัสผ่านร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน"
        },
        {
          "letter": "C",
          "text_en": "Many employees can share a job title, and titles can change.",
          "text_th": "ตำแหน่งงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน"
        },
        {
          "letter": "D",
          "text_en": "An access schedule describes when access is permitted, rather than uniquely identifying an account.",
          "text_th": "ตารางเวลาเข้าถึง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน"
        }
      ],
      "exam_tip": {
        "en": "A unique account identifier distinguishes the account independently of a display name that may change.",
        "th": "Unique identifier — ตัวระบุเฉพาะแยกบัญชีได้แม้ชื่อแสดงผลเปลี่ยน"
      }
    },
    "vocabulary": [
      {
        "en": "Identifier",
        "pronunciation_th": "ไอเดนทิไฟเออร์",
        "th": "ตัวระบุ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Identity Fundamentals โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 647,
    "dom": 3,
    "question": "A new procurement employee needs access today. The access policy requires the application owner to approve the purchasing role before the service desk assigns it. The employee submits a valid account request, but the role approval is missing. What should the service desk do FIRST?",
    "options": [
      "Assign the standard purchasing role and request retrospective approval",
      "Obtain the application owner's approval for the requested role",
      "Copy an experienced buyer's permissions to provide a working baseline",
      "Schedule the role assignment for the next periodic access review"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The request is valid, but the stated prerequisite for assigning access is missing. Obtaining approval respects the defined authority and workflow. Option A is incorrect: A standard role still requires the approval explicitly required before assignment. Option C is incorrect: Another employee may have additional rights, and copying them bypasses the required approval. Option D is incorrect: A periodic review evaluates existing access; it is not a substitute for processing the initial approval now.",
    "short_explanation_en": "A valid account request does not replace the required approval for access.",
    "question_th": "พนักงานจัดซื้อคนใหม่ต้องใช้ระบบวันนี้ นโยบายกำหนดให้เจ้าของแอปพลิเคชันอนุมัติบทบาทจัดซื้อก่อนที่ฝ่ายบริการไอทีจะกำหนดบทบาทนั้น พนักงานส่งคำขอสร้างบัญชีที่ถูกต้อง แต่ยังไม่มีการอนุมัติบทบาท ฝ่ายบริการไอทีควรทำอะไรเป็นอันดับแรก?",
    "options_th": [
      "กำหนดบทบาทจัดซื้อมาตรฐาน แล้วขออนุมัติย้อนหลัง",
      "ขออนุมัติบทบาทที่ร้องขอจากเจ้าของแอปพลิเคชัน",
      "คัดลอกสิทธิ์ของเจ้าหน้าที่จัดซื้อที่มีประสบการณ์มาเป็นชุดเริ่มต้น",
      "เลื่อนการกำหนดบทบาทไปยังการทบทวนสิทธิ์ตามรอบครั้งหน้า"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: คำขอถูกต้อง แต่ยังขาดเงื่อนไขก่อนให้สิทธิ์ การขออนุมัติเป็นไปตามอำนาจและขั้นตอนที่กำหนด\n- ข้อ A ไม่ถูกต้อง: แม้เป็นบทบาทมาตรฐาน ก็ยังต้องได้รับการอนุมัติก่อนกำหนดตามนโยบาย\n- ข้อ C ไม่ถูกต้อง: พนักงานอีกคนอาจมีสิทธิ์เพิ่มเติม และการคัดลอกยังข้ามการอนุมัติที่กำหนด\n- ข้อ D ไม่ถูกต้อง: การทบทวนตามรอบประเมินสิทธิ์ที่มีอยู่ ไม่ใช่สิ่งทดแทนการขออนุมัติเริ่มต้นในขณะนี้",
    "explanation_detail": {
      "correct": {
        "en": "The request is valid, but the stated prerequisite for assigning access is missing. Obtaining approval respects the defined authority and workflow.",
        "th": "คำขอถูกต้อง แต่ยังขาดเงื่อนไขก่อนให้สิทธิ์ การขออนุมัติเป็นไปตามอำนาจและขั้นตอนที่กำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A standard role still requires the approval explicitly required before assignment.",
          "text_th": "แม้เป็นบทบาทมาตรฐาน ก็ยังต้องได้รับการอนุมัติก่อนกำหนดตามนโยบาย"
        },
        {
          "letter": "C",
          "text_en": "Another employee may have additional rights, and copying them bypasses the required approval.",
          "text_th": "พนักงานอีกคนอาจมีสิทธิ์เพิ่มเติม และการคัดลอกยังข้ามการอนุมัติที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "A periodic review evaluates existing access; it is not a substitute for processing the initial approval now.",
          "text_th": "การทบทวนตามรอบประเมินสิทธิ์ที่มีอยู่ ไม่ใช่สิ่งทดแทนการขออนุมัติเริ่มต้นในขณะนี้"
        }
      ]
    }
  },
  {
    "id": 1349,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which pair uses two different authentication factors?",
    "options": [
      "Password and PIN",
      "Password and security key",
      "Fingerprint and face",
      "Two passwords"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A password and PIN are both knowledge factors, so they do not provide two different factor types.\nB. Correct: A password is something the user knows and a security key is something the user possesses, giving two different factor types.\nC. Incorrect: Fingerprint and face are both biometric inherence factors, rather than two different factor types.\nD. Incorrect: Two passwords are two secrets of the same knowledge factor type.",
    "short_explanation_en": "A password is something the user knows and a security key is something the user possesses, giving two different factor types.",
    "question_th": "คู่ใดใช้ปัจจัยยืนยันตัวตนต่างกันสองประเภท?",
    "options_th": [
      "รหัสผ่านและ PIN",
      "รหัสผ่านและกุญแจความปลอดภัย",
      "ลายนิ้วมือและใบหน้า",
      "รหัสผ่านสองชุด"
    ],
    "explanation_th": "A. ผิด: รหัสผ่านและ PIN ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง\nB. ถูก: รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง\nC. ผิด: ลายนิ้วมือและใบหน้า ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง\nD. ผิด: รหัสผ่านสองชุด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง",
    "explanation_detail": {
      "correct": {
        "en": "A password is something the user knows and a security key is something the user possesses, giving two different factor types.",
        "th": "รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A password and PIN are both knowledge factors, so they do not provide two different factor types.",
          "text_th": "รหัสผ่านและ PIN ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง"
        },
        {
          "letter": "C",
          "text_en": "Fingerprint and face are both biometric inherence factors, rather than two different factor types.",
          "text_th": "ลายนิ้วมือและใบหน้า ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง"
        },
        {
          "letter": "D",
          "text_en": "Two passwords are two secrets of the same knowledge factor type.",
          "text_th": "รหัสผ่านสองชุด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง"
        }
      ],
      "exam_tip": {
        "en": "A password is something the user knows and a security key is something the user possesses, giving two different factor types.",
        "th": "Password and security key — รหัสผ่านคือความรู้ กุญแจคือสิ่งที่ครอบครอง"
      }
    },
    "vocabulary": [
      {
        "en": "Possession",
        "pronunciation_th": "โพเซสชัน",
        "th": "การครอบครอง"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Authentication & Credentials โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1351,
    "dom": 3,
    "difficulty": "easy",
    "question": "After login, a system checks whether a user may edit a file. What is this?",
    "options": [
      "Identification",
      "Authorization",
      "Authentication",
      "Identity proofing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Identification claims an identity, whereas this user has already logged in and is requesting an action.\nB. Correct: Authorization checks whether the authenticated user is permitted to edit the file.\nC. Incorrect: Authentication verifies identity; it does not by itself decide whether editing a particular file is allowed.\nD. Incorrect: Identity proofing checks evidence linking a person to an identity, rather than checking file-edit permissions.",
    "short_explanation_en": "Authorization checks whether the authenticated user is permitted to edit the file.",
    "question_th": "หลังเข้าสู่ระบบ ระบบตรวจว่าผู้ใช้แก้ไฟล์ได้หรือไม่ คืออะไร?",
    "options_th": [
      "การระบุตัวตน",
      "การอนุญาต",
      "การยืนยันตัวตน",
      "การพิสูจน์ตัวตนจริง"
    ],
    "explanation_th": "A. ผิด: การระบุตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน\nB. ถูก: การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน\nC. ผิด: การยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน\nD. ผิด: การพิสูจน์ตัวตนจริง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน",
    "explanation_detail": {
      "correct": {
        "en": "Authorization checks whether the authenticated user is permitted to edit the file.",
        "th": "การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identification claims an identity, whereas this user has already logged in and is requesting an action.",
          "text_th": "การระบุตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน"
        },
        {
          "letter": "C",
          "text_en": "Authentication verifies identity; it does not by itself decide whether editing a particular file is allowed.",
          "text_th": "การยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน"
        },
        {
          "letter": "D",
          "text_en": "Identity proofing checks evidence linking a person to an identity, rather than checking file-edit permissions.",
          "text_th": "การพิสูจน์ตัวตนจริง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน"
        }
      ],
      "exam_tip": {
        "en": "Authorization checks whether the authenticated user is permitted to edit the file.",
        "th": "Authorization — การตรวจสิทธิ์ทำงานเป็น authorization ไม่ใช่ตรวจตัวตน"
      }
    },
    "vocabulary": [
      {
        "en": "Edit",
        "pronunciation_th": "เอดิต",
        "th": "แก้ไข"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Authentication & Credentials โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 648,
    "dom": 3,
    "question": "An employee moves from inventory purchasing to customer support. The new role has been approved, and both managers confirm that the employee no longer handles purchase orders. A review shows that the account still permits purchase-order approval. Which action BEST addresses the finding?",
    "options": [
      "Keep the old permissions until the employee stops using them",
      "Disable the entire account until the next scheduled review",
      "Ask the employee to avoid purchase orders while leaving permissions unchanged",
      "Revoke purchase-order approval and retain the approved support permissions"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The confirmed role change removes the justification for the old right. Targeted revocation corrects privilege accumulation without disrupting authorized new duties. Option A is incorrect: Continued use does not establish a legitimate current business need after the managers have confirmed the duty ended. Option B is incorrect: This unnecessarily removes approved customer-support access instead of correcting the obsolete entitlement. Option C is incorrect: An instruction alone leaves the obsolete authorization available for misuse or account compromise.",
    "short_explanation_en": "A role change requires removing obsolete rights as well as adding new ones.",
    "question_th": "พนักงานย้ายจากงานจัดซื้อสินค้าคงคลังไปยังงานบริการลูกค้า บทบาทใหม่ได้รับอนุมัติแล้ว และผู้จัดการทั้งสองฝ่ายยืนยันว่าพนักงานไม่เกี่ยวข้องกับใบสั่งซื้ออีกต่อไป การทบทวนพบว่าบัญชียังอนุมัติใบสั่งซื้อได้ การดำเนินการใดเหมาะสมที่สุด?",
    "options_th": [
      "คงสิทธิ์เดิมจนกว่าพนักงานจะหยุดใช้งาน",
      "ระงับบัญชีทั้งหมดจนถึงการทบทวนตามรอบครั้งหน้า",
      "ขอให้พนักงานงดใช้ระบบใบสั่งซื้อโดยคงสิทธิ์ไว้เหมือนเดิม",
      "ถอนสิทธิ์อนุมัติใบสั่งซื้อ และคงสิทธิ์บริการลูกค้าที่ได้รับอนุมัติ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การเปลี่ยนหน้าที่ที่ยืนยันแล้วทำให้สิทธิ์เดิมไม่มีเหตุผลรองรับ การถอนเฉพาะสิทธิ์นั้นแก้การสะสมสิทธิ์โดยไม่กระทบงานใหม่ที่ได้รับอนุญาต\n- ข้อ A ไม่ถูกต้อง: การยังใช้งานอยู่ไม่ได้แสดงความจำเป็นทางธุรกิจปัจจุบัน เมื่อผู้จัดการยืนยันว่าหน้าที่สิ้นสุดแล้ว\n- ข้อ B ไม่ถูกต้อง: วิธีนี้ถอนสิทธิ์งานบริการลูกค้าที่อนุมัติแล้วโดยไม่จำเป็น แทนที่จะแก้ไขสิทธิ์ที่หมดความจำเป็น\n- ข้อ C ไม่ถูกต้อง: คำสั่งเพียงอย่างเดียวยังคงสิทธิ์เก่าไว้ให้ถูกใช้ผิดวัตถุประสงค์หรือถูกใช้เมื่อบัญชีถูกยึด",
    "explanation_detail": {
      "correct": {
        "en": "The confirmed role change removes the justification for the old right. Targeted revocation corrects privilege accumulation without disrupting authorized new duties.",
        "th": "การเปลี่ยนหน้าที่ที่ยืนยันแล้วทำให้สิทธิ์เดิมไม่มีเหตุผลรองรับ การถอนเฉพาะสิทธิ์นั้นแก้การสะสมสิทธิ์โดยไม่กระทบงานใหม่ที่ได้รับอนุญาต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Continued use does not establish a legitimate current business need after the managers have confirmed the duty ended.",
          "text_th": "การยังใช้งานอยู่ไม่ได้แสดงความจำเป็นทางธุรกิจปัจจุบัน เมื่อผู้จัดการยืนยันว่าหน้าที่สิ้นสุดแล้ว"
        },
        {
          "letter": "B",
          "text_en": "This unnecessarily removes approved customer-support access instead of correcting the obsolete entitlement.",
          "text_th": "วิธีนี้ถอนสิทธิ์งานบริการลูกค้าที่อนุมัติแล้วโดยไม่จำเป็น แทนที่จะแก้ไขสิทธิ์ที่หมดความจำเป็น"
        },
        {
          "letter": "C",
          "text_en": "An instruction alone leaves the obsolete authorization available for misuse or account compromise.",
          "text_th": "คำสั่งเพียงอย่างเดียวยังคงสิทธิ์เก่าไว้ให้ถูกใช้ผิดวัตถุประสงค์หรือถูกใช้เมื่อบัญชีถูกยึด"
        }
      ]
    }
  },
  {
    "id": 1352,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which item is an authenticator used to prove control of an account?",
    "options": [
      "Registered security key",
      "Access review report",
      "Role description",
      "Employee directory listing"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A registered security key can serve as an authenticator by proving possession and control of its cryptographic key.\nB. Incorrect: An access review report documents permission decisions; it is not a credential used to authenticate.\nC. Incorrect: A role description specifies duties or permissions, rather than proving control of an account.\nD. Incorrect: A directory listing provides identity information, but viewing an entry does not prove control of its account.",
    "short_explanation_en": "A registered security key can serve as an authenticator by proving possession and control of its cryptographic key.",
    "question_th": "สิ่งใดเป็นเครื่องมือยืนยันตัวตนเพื่อพิสูจน์การควบคุมบัญชี?",
    "options_th": [
      "กุญแจความปลอดภัยที่ลงทะเบียน",
      "รายงานทบทวนสิทธิ์",
      "คำอธิบายบทบาท",
      "รายการพนักงาน"
    ],
    "explanation_th": "A. ถูก: กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน\nB. ผิด: รายงานทบทวนสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน\nC. ผิด: คำอธิบายบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน\nD. ผิด: รายการพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน",
    "explanation_detail": {
      "correct": {
        "en": "A registered security key can serve as an authenticator by proving possession and control of its cryptographic key.",
        "th": "กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An access review report documents permission decisions; it is not a credential used to authenticate.",
          "text_th": "รายงานทบทวนสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน"
        },
        {
          "letter": "C",
          "text_en": "A role description specifies duties or permissions, rather than proving control of an account.",
          "text_th": "คำอธิบายบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน"
        },
        {
          "letter": "D",
          "text_en": "A directory listing provides identity information, but viewing an entry does not prove control of its account.",
          "text_th": "รายการพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน"
        }
      ],
      "exam_tip": {
        "en": "A registered security key can serve as an authenticator by proving possession and control of its cryptographic key.",
        "th": "Registered security key — กุญแจใช้พิสูจน์การครอบครอง ส่วนรายการอื่นไม่ใช่เครื่องมือยืนยัน"
      }
    },
    "vocabulary": [
      {
        "en": "Authenticator",
        "pronunciation_th": "ออเธนทิเคเตอร์",
        "th": "เครื่องมือยืนยันตัวตน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Authentication & Credentials โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1353,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which method can authenticate without a password?",
    "options": [
      "Username alone",
      "Role name",
      "Registered passkey",
      "Access log"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A username is an identity claim, not proof that the claimant controls the account.\nB. Incorrect: A role name describes an access grouping and is not an authenticator.\nC. Correct: A registered passkey authenticates using public-key cryptography instead of an account password; local user verification may still use a PIN or biometric.\nD. Incorrect: An access log records previous activity and is not a method for proving account control during login.",
    "short_explanation_en": "A registered passkey authenticates using public-key cryptography instead of an account password; local user verification may still use a PIN or biometric.",
    "question_th": "วิธีใดยืนยันตัวตนได้โดยไม่ใช้รหัสผ่าน?",
    "options_th": [
      "ชื่อผู้ใช้เท่านั้น",
      "ชื่อบทบาท",
      "พาสคีย์ที่ลงทะเบียน",
      "บันทึกการเข้าถึง"
    ],
    "explanation_th": "A. ผิด: ชื่อผู้ใช้เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน\nB. ผิด: ชื่อบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน\nC. ถูก: พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน\nD. ผิด: บันทึกการเข้าถึง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน",
    "explanation_detail": {
      "correct": {
        "en": "A registered passkey authenticates using public-key cryptography instead of an account password; local user verification may still use a PIN or biometric.",
        "th": "พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A username is an identity claim, not proof that the claimant controls the account.",
          "text_th": "ชื่อผู้ใช้เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน"
        },
        {
          "letter": "B",
          "text_en": "A role name describes an access grouping and is not an authenticator.",
          "text_th": "ชื่อบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน"
        },
        {
          "letter": "D",
          "text_en": "An access log records previous activity and is not a method for proving account control during login.",
          "text_th": "บันทึกการเข้าถึง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน"
        }
      ],
      "exam_tip": {
        "en": "A registered passkey authenticates using public-key cryptography instead of an account password; local user verification may still use a PIN or biometric.",
        "th": "Registered passkey — พาสคีย์ใช้การพิสูจน์ด้วยกุญแจเข้ารหัสแทนรหัสผ่าน"
      }
    },
    "vocabulary": [
      {
        "en": "Passkey",
        "pronunciation_th": "พาสคีย์",
        "th": "กุญแจยืนยันตัวตน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Authentication & Credentials โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1355,
    "dom": 3,
    "difficulty": "easy",
    "question": "An employee takes a second role. What should be checked before assignment?",
    "options": [
      "Only the new role name",
      "Only password age",
      "Combined permissions and role conflicts",
      "Only account creation date"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The role name alone does not reveal the total permissions or conflicts created by combining roles.\nB. Incorrect: Password age does not determine whether the new permissions conflict with existing duties.\nC. Correct: Review the combined permissions and possible role conflicts so the additional role does not create excessive access or undermine separation of duties.\nD. Incorrect: Account creation time does not establish whether the combined access is appropriate.",
    "short_explanation_en": "Review the combined permissions and possible role conflicts so the additional role does not create excessive access or undermine separation of duties.",
    "question_th": "พนักงานรับบทบาทที่สอง ควรตรวจอะไรก่อนมอบบทบาท?",
    "options_th": [
      "ชื่อบทบาทใหม่เท่านั้น",
      "อายุรหัสผ่านเท่านั้น",
      "สิทธิ์รวมและความขัดแย้งของบทบาท",
      "วันที่สร้างบัญชีเท่านั้น"
    ],
    "explanation_th": "A. ผิด: ชื่อบทบาทใหม่เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD\nB. ผิด: อายุรหัสผ่านเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD\nC. ถูก: สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD\nD. ผิด: วันที่สร้างบัญชีเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD",
    "explanation_detail": {
      "correct": {
        "en": "Review the combined permissions and possible role conflicts so the additional role does not create excessive access or undermine separation of duties.",
        "th": "สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The role name alone does not reveal the total permissions or conflicts created by combining roles.",
          "text_th": "ชื่อบทบาทใหม่เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD"
        },
        {
          "letter": "B",
          "text_en": "Password age does not determine whether the new permissions conflict with existing duties.",
          "text_th": "อายุรหัสผ่านเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD"
        },
        {
          "letter": "D",
          "text_en": "Account creation time does not establish whether the combined access is appropriate.",
          "text_th": "วันที่สร้างบัญชีเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD"
        }
      ],
      "exam_tip": {
        "en": "Review the combined permissions and possible role conflicts so the additional role does not create excessive access or undermine separation of duties.",
        "th": "Combined permissions and role conflicts — สิทธิ์รวมอาจเกินจำเป็นหรือขัดหลัก SoD"
      }
    },
    "vocabulary": [
      {
        "en": "Conflict",
        "pronunciation_th": "คอนฟลิกต์",
        "th": "ความขัดแย้ง"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Roles Definition โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 649,
    "dom": 3,
    "question": "An application owner finishes an access review and marks several contractor permissions for removal. The review tool records the decisions but does not apply them automatically. The contractors can still use those permissions. Which action MOST directly completes this review's security purpose?",
    "options": [
      "Apply the approved removals and verify the effective permissions",
      "Archive the signed review report as evidence that the review is complete",
      "Bring forward the next access review to identify the permissions again",
      "Reset the contractors' authentication credentials without changing permissions"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Recording a decision is not enforcement. Applying and checking the removals ensures access reflects the review outcome. Option B is incorrect: The report preserves the decision but leaves the rejected permissions active. Option C is incorrect: The current decisions are already known; another review does not implement them. Option D is incorrect: A credential reset changes authentication material, not the entitlements rejected by the review.",
    "short_explanation_en": "Access review findings must be applied and verified, not merely documented.",
    "question_th": "เจ้าของแอปพลิเคชันทบทวนสิทธิ์เสร็จและระบุให้ถอนสิทธิ์บางรายการของผู้รับเหมา เครื่องมือบันทึกผลแต่ไม่ได้ดำเนินการให้อัตโนมัติ ผู้รับเหมายังใช้สิทธิ์เหล่านั้นได้ การกระทำใดทำให้บรรลุวัตถุประสงค์ด้านความปลอดภัยของการทบทวนได้ตรงที่สุด?",
    "options_th": [
      "ดำเนินการถอนสิทธิ์ตามผลอนุมัติ และตรวจสอบสิทธิ์ที่มีผลจริง",
      "เก็บรายงานทบทวนที่ลงนามแล้วเป็นหลักฐานว่าทบทวนเสร็จ",
      "เลื่อนการทบทวนครั้งถัดไปให้เร็วขึ้นเพื่อระบุสิทธิ์เดิมอีกครั้ง",
      "เปลี่ยนสิ่งที่ใช้ยืนยันตัวตนของผู้รับเหมาโดยไม่แก้ไขสิทธิ์"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การบันทึกผลไม่ใช่การบังคับใช้ การถอนและตรวจสอบทำให้สิทธิ์ตรงกับผลทบทวน\n- ข้อ B ไม่ถูกต้อง: รายงานเก็บหลักฐานการตัดสินใจ แต่สิทธิ์ที่ควรถอนยังคงใช้งานได้\n- ข้อ C ไม่ถูกต้อง: ทราบผลตัดสินใจแล้ว การทบทวนอีกรอบไม่ได้ทำให้ผลนั้นมีผลจริง\n- ข้อ D ไม่ถูกต้อง: การเปลี่ยนสิ่งที่ใช้ยืนยันตัวตนไม่ได้ถอนสิทธิ์ที่ถูกปฏิเสธจากการทบทวน",
    "explanation_detail": {
      "correct": {
        "en": "Recording a decision is not enforcement. Applying and checking the removals ensures access reflects the review outcome.",
        "th": "การบันทึกผลไม่ใช่การบังคับใช้ การถอนและตรวจสอบทำให้สิทธิ์ตรงกับผลทบทวน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The report preserves the decision but leaves the rejected permissions active.",
          "text_th": "รายงานเก็บหลักฐานการตัดสินใจ แต่สิทธิ์ที่ควรถอนยังคงใช้งานได้"
        },
        {
          "letter": "C",
          "text_en": "The current decisions are already known; another review does not implement them.",
          "text_th": "ทราบผลตัดสินใจแล้ว การทบทวนอีกรอบไม่ได้ทำให้ผลนั้นมีผลจริง"
        },
        {
          "letter": "D",
          "text_en": "A credential reset changes authentication material, not the entitlements rejected by the review.",
          "text_th": "การเปลี่ยนสิ่งที่ใช้ยืนยันตัวตนไม่ได้ถอนสิทธิ์ที่ถูกปฏิเสธจากการทบทวน"
        }
      ]
    }
  },
  {
    "id": 1356,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which role is appropriate for routine email use by an administrator?",
    "options": [
      "Global administrator",
      "Emergency administrator",
      "Database owner",
      "Standard user role"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Global administrator privileges exceed what routine email use requires.\nB. Incorrect: Emergency administrator access is for controlled emergency use, not routine email.\nC. Incorrect: Database ownership does not match the stated email task and grants unrelated authority.\nD. Correct: A standard user role provides appropriate access for routine email without unnecessary administrative privileges.",
    "short_explanation_en": "A standard user role provides appropriate access for routine email without unnecessary administrative privileges.",
    "question_th": "บทบาทใดเหมาะกับการใช้อีเมลทั่วไปของผู้ดูแลระบบ?",
    "options_th": [
      "ผู้ดูแลระบบสูงสุด",
      "ผู้ดูแลฉุกเฉิน",
      "เจ้าของฐานข้อมูล",
      "บทบาทผู้ใช้ทั่วไป"
    ],
    "explanation_th": "A. ผิด: ผู้ดูแลระบบสูงสุด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — งานทั่วไปไม่ต้องใช้สิทธิ์สูง\nB. ผิด: ผู้ดูแลฉุกเฉิน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — งานทั่วไปไม่ต้องใช้สิทธิ์สูง\nC. ผิด: เจ้าของฐานข้อมูล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — งานทั่วไปไม่ต้องใช้สิทธิ์สูง\nD. ถูก: งานทั่วไปไม่ต้องใช้สิทธิ์สูง",
    "explanation_detail": {
      "correct": {
        "en": "A standard user role provides appropriate access for routine email without unnecessary administrative privileges.",
        "th": "งานทั่วไปไม่ต้องใช้สิทธิ์สูง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Global administrator privileges exceed what routine email use requires.",
          "text_th": "ผู้ดูแลระบบสูงสุด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — งานทั่วไปไม่ต้องใช้สิทธิ์สูง"
        },
        {
          "letter": "B",
          "text_en": "Emergency administrator access is for controlled emergency use, not routine email.",
          "text_th": "ผู้ดูแลฉุกเฉิน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — งานทั่วไปไม่ต้องใช้สิทธิ์สูง"
        },
        {
          "letter": "C",
          "text_en": "Database ownership does not match the stated email task and grants unrelated authority.",
          "text_th": "เจ้าของฐานข้อมูล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — งานทั่วไปไม่ต้องใช้สิทธิ์สูง"
        }
      ],
      "exam_tip": {
        "en": "A standard user role provides appropriate access for routine email without unnecessary administrative privileges.",
        "th": "Standard user role — งานทั่วไปไม่ต้องใช้สิทธิ์สูง"
      }
    },
    "vocabulary": [
      {
        "en": "Routine",
        "pronunciation_th": "รูทีน",
        "th": "งานประจำ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Roles Definition โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1357,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which lifecycle stage applies when a new employee joins?",
    "options": [
      "Mover",
      "Leaver",
      "Joiner",
      "Access recertification"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A mover is an existing worker changing duties, rather than a new employee joining.\nB. Incorrect: A leaver is someone whose access must be removed as their relationship ends.\nC. Correct: The joiner stage establishes the new employee identity and provisions approved initial access.\nD. Incorrect: Access recertification reassesses existing permissions rather than naming the lifecycle stage of joining.",
    "short_explanation_en": "The joiner stage establishes the new employee identity and provisions approved initial access.",
    "question_th": "ขั้นตอนวงจรชีวิตใดใช้เมื่อพนักงานใหม่เข้าทำงาน?",
    "options_th": [
      "ผู้เปลี่ยนหน้าที่",
      "ผู้ลาออก",
      "ผู้เข้าทำงาน",
      "การรับรองสิทธิ์ซ้ำ"
    ],
    "explanation_th": "A. ผิด: ผู้เปลี่ยนหน้าที่ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่\nB. ผิด: ผู้ลาออก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่\nC. ถูก: Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่\nD. ผิด: การรับรองสิทธิ์ซ้ำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่",
    "explanation_detail": {
      "correct": {
        "en": "The joiner stage establishes the new employee identity and provisions approved initial access.",
        "th": "Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A mover is an existing worker changing duties, rather than a new employee joining.",
          "text_th": "ผู้เปลี่ยนหน้าที่ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่"
        },
        {
          "letter": "B",
          "text_en": "A leaver is someone whose access must be removed as their relationship ends.",
          "text_th": "ผู้ลาออก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่"
        },
        {
          "letter": "D",
          "text_en": "Access recertification reassesses existing permissions rather than naming the lifecycle stage of joining.",
          "text_th": "การรับรองสิทธิ์ซ้ำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่"
        }
      ],
      "exam_tip": {
        "en": "The joiner stage establishes the new employee identity and provisions approved initial access.",
        "th": "Joiner — Joiner เริ่มสร้างตัวตนและสิทธิ์ตามหน้าที่"
      }
    },
    "vocabulary": [
      {
        "en": "Lifecycle",
        "pronunciation_th": "ไลฟ์ไซเคิล",
        "th": "วงจรชีวิต"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Lifecycle & Provisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 650,
    "dom": 3,
    "question": "An account inventory finds two accounts. Account X has not been used recently, but has an assigned owner and an approved recovery purpose. Account Y is used daily by a scheduled job, but has no current owner or responsible team. Which assessment is MOST accurate?",
    "options": [
      "Both accounts are orphaned because neither represents an interactive employee",
      "X is orphaned because it is inactive; Y is governed because it is active",
      "X shows inactivity to assess; Y has an ownership gap despite active use",
      "Neither needs review because recovery accounts and scheduled jobs are operational exceptions"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The evidence concerns different dimensions: recent use and accountable ownership. X needs context-aware assessment; Y has an orphan-account governance problem. Option A is incorrect: Non-interactive use does not itself establish orphaning; X has a documented owner and purpose. Option B is incorrect: This confuses activity with ownership. An actively used account can lack accountable management. Option D is incorrect: Operational purpose does not remove the need to verify ownership, permissions and continuing justification.",
    "short_explanation_en": "Account activity and responsible ownership are separate review criteria.",
    "question_th": "การสำรวจบัญชีพบว่า บัญชี X ไม่มีการใช้งานเมื่อเร็วๆ นี้ แต่มีผู้รับผิดชอบและมีวัตถุประสงค์เพื่อกู้คืนระบบที่ได้รับอนุมัติ ส่วนบัญชี Y ถูกใช้งานทุกวันโดยงานตามกำหนดเวลา แต่ไม่มีเจ้าของหรือทีมรับผิดชอบปัจจุบัน การประเมินใดถูกต้องที่สุด?",
    "options_th": [
      "ทั้งสองเป็นบัญชีที่ขาดผู้รับผิดชอบ เพราะไม่ใช่บัญชีพนักงานที่เข้าใช้แบบโต้ตอบ",
      "X ขาดผู้รับผิดชอบเพราะไม่ได้ใช้งาน ส่วน Y มีการกำกับดูแลเพราะยังใช้งานอยู่",
      "X มีการไม่เคลื่อนไหวที่ต้องประเมิน ส่วน Y ขาดผู้รับผิดชอบแม้ยังถูกใช้งาน",
      "ไม่ต้องทบทวนทั้งคู่ เพราะบัญชีกู้คืนและงานตามกำหนดเวลาเป็นข้อยกเว้นด้านปฏิบัติการ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: หลักฐานแสดงคนละด้าน คือการใช้งานล่าสุดกับผู้รับผิดชอบ X ต้องประเมินตามบริบท ส่วน Y มีปัญหาการกำกับบัญชีที่ขาดผู้รับผิดชอบ\n- ข้อ A ไม่ถูกต้อง: การใช้งานแบบไม่โต้ตอบไม่ได้แปลว่าขาดผู้รับผิดชอบ บัญชี X มีเจ้าของและวัตถุประสงค์ที่บันทึกไว้\n- ข้อ B ไม่ถูกต้อง: วิธีนี้สับสนระหว่างการใช้งานกับเจ้าของ บัญชีที่ยังถูกใช้อาจขาดการจัดการที่มีผู้รับผิดชอบได้\n- ข้อ D ไม่ถูกต้อง: วัตถุประสงค์ด้านปฏิบัติการไม่ได้ยกเว้นการตรวจสอบผู้รับผิดชอบ สิทธิ์ และความจำเป็นต่อเนื่อง",
    "explanation_detail": {
      "correct": {
        "en": "The evidence concerns different dimensions: recent use and accountable ownership. X needs context-aware assessment; Y has an orphan-account governance problem.",
        "th": "หลักฐานแสดงคนละด้าน คือการใช้งานล่าสุดกับผู้รับผิดชอบ X ต้องประเมินตามบริบท ส่วน Y มีปัญหาการกำกับบัญชีที่ขาดผู้รับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Non-interactive use does not itself establish orphaning; X has a documented owner and purpose.",
          "text_th": "การใช้งานแบบไม่โต้ตอบไม่ได้แปลว่าขาดผู้รับผิดชอบ บัญชี X มีเจ้าของและวัตถุประสงค์ที่บันทึกไว้"
        },
        {
          "letter": "B",
          "text_en": "This confuses activity with ownership. An actively used account can lack accountable management.",
          "text_th": "วิธีนี้สับสนระหว่างการใช้งานกับเจ้าของ บัญชีที่ยังถูกใช้อาจขาดการจัดการที่มีผู้รับผิดชอบได้"
        },
        {
          "letter": "D",
          "text_en": "Operational purpose does not remove the need to verify ownership, permissions and continuing justification.",
          "text_th": "วัตถุประสงค์ด้านปฏิบัติการไม่ได้ยกเว้นการตรวจสอบผู้รับผิดชอบ สิทธิ์ และความจำเป็นต่อเนื่อง"
        }
      ]
    }
  },
  {
    "id": 1361,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is the purpose of periodic access reviews?",
    "options": [
      "Increase every user's access",
      "Confirm access remains necessary",
      "Replace authentication",
      "Disable all logging"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Increasing everyone's access is unrelated to validating the continuing need for existing permissions.\nB. Correct: Periodic access reviews confirm that access remains necessary and appropriate for current responsibilities.\nC. Incorrect: Reviews reassess permission decisions and do not replace identity authentication.\nD. Incorrect: Disabling logging removes evidence needed for oversight rather than supporting an access review.",
    "short_explanation_en": "Periodic access reviews confirm that access remains necessary and appropriate for current responsibilities.",
    "question_th": "การทบทวนสิทธิ์เป็นระยะมีจุดประสงค์อะไร?",
    "options_th": [
      "เพิ่มสิทธิ์ทุกคน",
      "ยืนยันว่าสิทธิ์ยังจำเป็น",
      "แทนการยืนยันตัวตน",
      "ปิดการบันทึกทั้งหมด"
    ],
    "explanation_th": "A. ผิด: เพิ่มสิทธิ์ทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน\nB. ถูก: การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน\nC. ผิด: แทนการยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน\nD. ผิด: ปิดการบันทึกทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน",
    "explanation_detail": {
      "correct": {
        "en": "Periodic access reviews confirm that access remains necessary and appropriate for current responsibilities.",
        "th": "การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Increasing everyone's access is unrelated to validating the continuing need for existing permissions.",
          "text_th": "เพิ่มสิทธิ์ทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
        },
        {
          "letter": "C",
          "text_en": "Reviews reassess permission decisions and do not replace identity authentication.",
          "text_th": "แทนการยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
        },
        {
          "letter": "D",
          "text_en": "Disabling logging removes evidence needed for oversight rather than supporting an access review.",
          "text_th": "ปิดการบันทึกทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
        }
      ],
      "exam_tip": {
        "en": "Periodic access reviews confirm that access remains necessary and appropriate for current responsibilities.",
        "th": "Confirm access remains necessary — การทบทวนตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
      }
    },
    "vocabulary": [
      {
        "en": "Periodic",
        "pronunciation_th": "พีเรียดิก",
        "th": "เป็นระยะ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Review โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1363,
    "dom": 3,
    "difficulty": "easy",
    "question": "An employee accumulates unnecessary access after several transfers. What is this?",
    "options": [
      "Identity proofing",
      "Privilege creep",
      "Federation",
      "Passwordless login"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Identity proofing validates identity evidence rather than describing accumulated unnecessary permissions.\nB. Correct: Privilege creep is the accumulation of unnecessary access, often when old permissions are not removed after transfers.\nC. Incorrect: Federation establishes trust in identity information across systems rather than describing excess accumulated access.\nD. Incorrect: Passwordless login changes how authentication is performed, not whether permissions have accumulated unnecessarily.",
    "short_explanation_en": "Privilege creep is the accumulation of unnecessary access, often when old permissions are not removed after transfers.",
    "question_th": "พนักงานสะสมสิทธิ์ไม่จำเป็นหลังย้ายงานหลายครั้ง เรียกว่าอะไร?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การสะสมสิทธิ์เกินจำเป็น",
      "การเชื่อมความเชื่อถือ",
      "การเข้าระบบไร้รหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: การพิสูจน์ตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา\nB. ถูก: สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา\nC. ผิด: การเชื่อมความเชื่อถือ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา\nD. ผิด: การเข้าระบบไร้รหัสผ่าน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา",
    "explanation_detail": {
      "correct": {
        "en": "Privilege creep is the accumulation of unnecessary access, often when old permissions are not removed after transfers.",
        "th": "สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identity proofing validates identity evidence rather than describing accumulated unnecessary permissions.",
          "text_th": "การพิสูจน์ตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา"
        },
        {
          "letter": "C",
          "text_en": "Federation establishes trust in identity information across systems rather than describing excess accumulated access.",
          "text_th": "การเชื่อมความเชื่อถือ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา"
        },
        {
          "letter": "D",
          "text_en": "Passwordless login changes how authentication is performed, not whether permissions have accumulated unnecessarily.",
          "text_th": "การเข้าระบบไร้รหัสผ่าน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา"
        }
      ],
      "exam_tip": {
        "en": "Privilege creep is the accumulation of unnecessary access, often when old permissions are not removed after transfers.",
        "th": "Privilege creep — สิทธิ์เก่าที่ไม่ถูกถอนสะสมขึ้นตามเวลา"
      }
    },
    "vocabulary": [
      {
        "en": "Accumulate",
        "pronunciation_th": "อะคิวมิวเลต",
        "th": "สะสม"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Review โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1365,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is an orphaned account?",
    "options": [
      "An approved new account",
      "An account with MFA",
      "An account without a valid responsible owner",
      "A reviewed standard account"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A newly approved account with a responsible owner is not orphaned merely because it is new.\nB. Incorrect: MFA is an authentication control and does not establish whether an account has an accountable owner.\nC. Correct: An orphaned account lacks a valid responsible owner and may retain access without accountable oversight.\nD. Incorrect: A reviewed standard account is not orphaned if it still has a valid responsible owner.",
    "short_explanation_en": "An orphaned account lacks a valid responsible owner and may retain access without accountable oversight.",
    "question_th": "บัญชีกำพร้าคืออะไร?",
    "options_th": [
      "บัญชีใหม่ที่อนุมัติ",
      "บัญชีที่มี MFA",
      "บัญชีที่ไม่มีเจ้าของรับผิดชอบที่ถูกต้อง",
      "บัญชีทั่วไปที่ทบทวนแล้ว"
    ],
    "explanation_th": "A. ผิด: บัญชีใหม่ที่อนุมัติ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ\nB. ผิด: บัญชีที่มี MFA ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ\nC. ถูก: บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ\nD. ผิด: บัญชีทั่วไปที่ทบทวนแล้ว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "An orphaned account lacks a valid responsible owner and may retain access without accountable oversight.",
        "th": "บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A newly approved account with a responsible owner is not orphaned merely because it is new.",
          "text_th": "บัญชีใหม่ที่อนุมัติ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ"
        },
        {
          "letter": "B",
          "text_en": "MFA is an authentication control and does not establish whether an account has an accountable owner.",
          "text_th": "บัญชีที่มี MFA ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ"
        },
        {
          "letter": "D",
          "text_en": "A reviewed standard account is not orphaned if it still has a valid responsible owner.",
          "text_th": "บัญชีทั่วไปที่ทบทวนแล้ว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ"
        }
      ],
      "exam_tip": {
        "en": "An orphaned account lacks a valid responsible owner and may retain access without accountable oversight.",
        "th": "An account without a valid responsible owner — บัญชีไร้เจ้าของอาจคงสิทธิ์โดยไม่มีผู้รับผิดชอบ"
      }
    },
    "vocabulary": [
      {
        "en": "Orphaned",
        "pronunciation_th": "ออร์เฟินด์",
        "th": "ไร้เจ้าของ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Deprovisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 651,
    "dom": 3,
    "question": "At a confirmed contract end, an administrator disables the contractor's central identity account. A connected document application maintains its own sessions, and its audit log shows the contractor's existing session is still active. The offboarding procedure requires ending all access. What is the BEST next action?",
    "options": [
      "Revoke the remaining application access and session, then verify termination",
      "Record the central disablement as completion and let the session expire normally",
      "Reset only the central account password to invalidate every application session",
      "Remove the contractor from the staff directory listing without changing the application"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The application session is independent of the central account. Its supported revocation controls must be used and the result verified to meet the stated offboarding requirement. Option B is incorrect: The observed active session contradicts the requirement to end all access at offboarding. Option C is incorrect: A central password change is not evidence that independently managed application sessions are revoked. Option D is incorrect: Removing a directory listing does not enforce termination of the active application session.",
    "short_explanation_en": "Central account disablement does not prove that every application session has ended.",
    "question_th": "เมื่อสัญญาสิ้นสุดตามที่ยืนยันแล้ว ผู้ดูแลระบบระงับบัญชีอัตลักษณ์กลางของผู้รับเหมา แอปพลิเคชันเอกสารที่เชื่อมต่อดูแลเซสชันของตนเอง และบันทึกตรวจสอบแสดงว่าเซสชันเดิมของผู้รับเหมายังทำงานอยู่ ขั้นตอนออกจากงานกำหนดให้ยุติการเข้าถึงทั้งหมด ควรทำอะไรต่อไปจึงเหมาะสมที่สุด?",
    "options_th": [
      "เพิกถอนสิทธิ์และเซสชันแอปพลิเคชันที่เหลือ แล้วตรวจสอบว่ายุติแล้ว",
      "บันทึกว่าการระงับบัญชีกลางเป็นการดำเนินการครบแล้ว และรอเซสชันหมดอายุตามปกติ",
      "เปลี่ยนเฉพาะรหัสผ่านบัญชีกลางเพื่อทำให้ทุกเซสชันแอปพลิเคชันใช้ไม่ได้",
      "นำชื่อผู้รับเหมาออกจากรายชื่อบุคลากรโดยไม่แก้ไขแอปพลิเคชัน"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: เซสชันแอปพลิเคชันเป็นอิสระจากบัญชีกลาง ต้องใช้กลไกเพิกถอนที่รองรับและตรวจสอบผลเพื่อให้ตรงตามข้อกำหนดออกจากงาน\n- ข้อ B ไม่ถูกต้อง: เซสชันที่ยังทำงานอยู่ขัดกับข้อกำหนดให้ยุติการเข้าถึงทั้งหมดเมื่อออกจากงาน\n- ข้อ C ไม่ถูกต้อง: การเปลี่ยนรหัสผ่านกลางไม่ได้พิสูจน์ว่าเซสชันแอปพลิเคชันที่จัดการแยกกันถูกเพิกถอน\n- ข้อ D ไม่ถูกต้อง: การนำชื่อออกจากรายชื่อไม่ได้บังคับให้เซสชันแอปพลิเคชันที่ทำงานอยู่สิ้นสุด",
    "explanation_detail": {
      "correct": {
        "en": "The application session is independent of the central account. Its supported revocation controls must be used and the result verified to meet the stated offboarding requirement.",
        "th": "เซสชันแอปพลิเคชันเป็นอิสระจากบัญชีกลาง ต้องใช้กลไกเพิกถอนที่รองรับและตรวจสอบผลเพื่อให้ตรงตามข้อกำหนดออกจากงาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The observed active session contradicts the requirement to end all access at offboarding.",
          "text_th": "เซสชันที่ยังทำงานอยู่ขัดกับข้อกำหนดให้ยุติการเข้าถึงทั้งหมดเมื่อออกจากงาน"
        },
        {
          "letter": "C",
          "text_en": "A central password change is not evidence that independently managed application sessions are revoked.",
          "text_th": "การเปลี่ยนรหัสผ่านกลางไม่ได้พิสูจน์ว่าเซสชันแอปพลิเคชันที่จัดการแยกกันถูกเพิกถอน"
        },
        {
          "letter": "D",
          "text_en": "Removing a directory listing does not enforce termination of the active application session.",
          "text_th": "การนำชื่อออกจากรายชื่อไม่ได้บังคับให้เซสชันแอปพลิเคชันที่ทำงานอยู่สิ้นสุด"
        }
      ]
    }
  },
  {
    "id": 1367,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which tool lets users sign in once to access multiple connected applications?",
    "options": [
      "Single sign-on",
      "Access control list",
      "Disk encryption",
      "Network firewall"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Single sign-on lets users authenticate once and access connected applications without repeating a separate login for each supported application.\nB. Incorrect: An ACL lists access permissions; it does not provide a shared authentication session across applications.\nC. Incorrect: Disk encryption protects stored data rather than providing a sign-in experience across applications.\nD. Incorrect: A network firewall controls network traffic, not single sign-on to connected applications.",
    "short_explanation_en": "Single sign-on lets users authenticate once and access connected applications without repeating a separate login for each supported application.",
    "question_th": "เครื่องมือใดให้ผู้ใช้เข้าสู่ระบบครั้งเดียวเพื่อใช้หลายแอปที่เชื่อมกัน?",
    "options_th": [
      "การเข้าสู่ระบบครั้งเดียว",
      "รายการควบคุมสิทธิ์",
      "การเข้ารหัสดิสก์",
      "ไฟร์วอลล์เครือข่าย"
    ],
    "explanation_th": "A. ถูก: SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ\nB. ผิด: รายการควบคุมสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ\nC. ผิด: การเข้ารหัสดิสก์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ\nD. ผิด: ไฟร์วอลล์เครือข่าย ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ",
    "explanation_detail": {
      "correct": {
        "en": "Single sign-on lets users authenticate once and access connected applications without repeating a separate login for each supported application.",
        "th": "SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An ACL lists access permissions; it does not provide a shared authentication session across applications.",
          "text_th": "รายการควบคุมสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ"
        },
        {
          "letter": "C",
          "text_en": "Disk encryption protects stored data rather than providing a sign-in experience across applications.",
          "text_th": "การเข้ารหัสดิสก์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ"
        },
        {
          "letter": "D",
          "text_en": "A network firewall controls network traffic, not single sign-on to connected applications.",
          "text_th": "ไฟร์วอลล์เครือข่าย ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ"
        }
      ],
      "exam_tip": {
        "en": "Single sign-on lets users authenticate once and access connected applications without repeating a separate login for each supported application.",
        "th": "Single sign-on — SSO ลดการยืนยันตัวตนซ้ำในระบบที่รองรับ"
      }
    },
    "vocabulary": [
      {
        "en": "Sign-on",
        "pronunciation_th": "ไซน์ออน",
        "th": "เข้าสู่ระบบ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ IAM Frameworks & Tools โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1370,
    "dom": 3,
    "difficulty": "easy",
    "question": "An employee only needs to read reports. Which permission is appropriate?",
    "options": [
      "Full control",
      "Write",
      "Read-only",
      "Delete"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Full control grants modification and administrative capabilities beyond the requirement to read reports.\nB. Incorrect: Write permission allows changes that the employee does not need.\nC. Correct: Read-only access satisfies the report-reading duty while following least privilege.\nD. Incorrect: Delete permission allows removal of information and is unnecessary for reading reports.",
    "short_explanation_en": "Read-only access satisfies the report-reading duty while following least privilege.",
    "question_th": "พนักงานต้องอ่านรายงานเท่านั้น ควรให้สิทธิ์ใด?",
    "options_th": [
      "ควบคุมทั้งหมด",
      "เขียน",
      "อ่านอย่างเดียว",
      "ลบ"
    ],
    "explanation_th": "A. ผิด: ควบคุมทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์อ่านเพียงพอต่อหน้าที่\nB. ผิด: เขียน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์อ่านเพียงพอต่อหน้าที่\nC. ถูก: สิทธิ์อ่านเพียงพอต่อหน้าที่\nD. ผิด: ลบ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์อ่านเพียงพอต่อหน้าที่",
    "explanation_detail": {
      "correct": {
        "en": "Read-only access satisfies the report-reading duty while following least privilege.",
        "th": "สิทธิ์อ่านเพียงพอต่อหน้าที่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Full control grants modification and administrative capabilities beyond the requirement to read reports.",
          "text_th": "ควบคุมทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์อ่านเพียงพอต่อหน้าที่"
        },
        {
          "letter": "B",
          "text_en": "Write permission allows changes that the employee does not need.",
          "text_th": "เขียน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์อ่านเพียงพอต่อหน้าที่"
        },
        {
          "letter": "D",
          "text_en": "Delete permission allows removal of information and is unnecessary for reading reports.",
          "text_th": "ลบ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์อ่านเพียงพอต่อหน้าที่"
        }
      ],
      "exam_tip": {
        "en": "Read-only access satisfies the report-reading duty while following least privilege.",
        "th": "Read-only — สิทธิ์อ่านเพียงพอต่อหน้าที่"
      }
    },
    "vocabulary": [
      {
        "en": "Required",
        "pronunciation_th": "รีไควเอิร์ด",
        "th": "ที่จำเป็น"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Least Privilege โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 652,
    "dom": 3,
    "question": "An employee has left the organization. The approved procedure requires immediate withdrawal of access and retention of the account's approval and activity records for an ongoing audit. Which action BEST satisfies both requirements?",
    "options": [
      "Keep the account enabled and ask the former employee not to sign in",
      "Remove the audit records and keep a disabled account with no history",
      "Delay deprovisioning until the auditors have completed their review",
      "Disable access and preserve the required records under the retention procedure"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Access withdrawal and record disposal are different decisions. Disabling access while preserving required evidence meets both stated requirements. Option A is incorrect: A request not to sign in leaves access available and fails the withdrawal requirement. Option B is incorrect: This preserves a disabled account but destroys records explicitly required for the audit. Option C is incorrect: Auditors need retained records, not continuing login rights for the former employee.",
    "short_explanation_en": "Deprovisioning can end access without destroying records that must be retained.",
    "question_th": "พนักงานออกจากองค์กรแล้ว ขั้นตอนที่อนุมัติกำหนดให้ถอนสิทธิ์ทันที และเก็บระเบียนการอนุมัติกับกิจกรรมของบัญชีไว้เพื่อการตรวจสอบที่กำลังดำเนินอยู่ การกระทำใดตอบสนองทั้งสองข้อกำหนดได้เหมาะสมที่สุด?",
    "options_th": [
      "เปิดใช้บัญชีต่อไป และขอให้อดีตพนักงานไม่ลงชื่อเข้าใช้",
      "ลบระเบียนตรวจสอบ และเก็บบัญชีที่ระงับไว้โดยไม่มีประวัติ",
      "ชะลอการถอนสิทธิ์จนกว่าผู้ตรวจสอบจะทบทวนเสร็จ",
      "ระงับสิทธิ์เข้าถึงและรักษาระเบียนที่ต้องเก็บตามขั้นตอนการเก็บรักษา"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การถอนสิทธิ์กับการทำลายระเบียนเป็นคนละการตัดสินใจ การระงับสิทธิ์พร้อมเก็บหลักฐานที่กำหนดทำให้ตรงตามข้อกำหนดทั้งสอง\n- ข้อ A ไม่ถูกต้อง: การขอไม่ให้เข้าใช้ยังเปิดทางให้เข้าถึงและไม่เป็นไปตามข้อกำหนดถอนสิทธิ์\n- ข้อ B ไม่ถูกต้อง: วิธีนี้เก็บบัญชีที่ระงับไว้แต่ทำลายระเบียนที่กำหนดชัดเจนว่าต้องเก็บเพื่อตรวจสอบ\n- ข้อ C ไม่ถูกต้อง: ผู้ตรวจสอบต้องใช้ระเบียนที่เก็บไว้ ไม่ใช่สิทธิ์เข้าใช้ต่อเนื่องของอดีตพนักงาน",
    "explanation_detail": {
      "correct": {
        "en": "Access withdrawal and record disposal are different decisions. Disabling access while preserving required evidence meets both stated requirements.",
        "th": "การถอนสิทธิ์กับการทำลายระเบียนเป็นคนละการตัดสินใจ การระงับสิทธิ์พร้อมเก็บหลักฐานที่กำหนดทำให้ตรงตามข้อกำหนดทั้งสอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A request not to sign in leaves access available and fails the withdrawal requirement.",
          "text_th": "การขอไม่ให้เข้าใช้ยังเปิดทางให้เข้าถึงและไม่เป็นไปตามข้อกำหนดถอนสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "This preserves a disabled account but destroys records explicitly required for the audit.",
          "text_th": "วิธีนี้เก็บบัญชีที่ระงับไว้แต่ทำลายระเบียนที่กำหนดชัดเจนว่าต้องเก็บเพื่อตรวจสอบ"
        },
        {
          "letter": "C",
          "text_en": "Auditors need retained records, not continuing login rights for the former employee.",
          "text_th": "ผู้ตรวจสอบต้องใช้ระเบียนที่เก็บไว้ ไม่ใช่สิทธิ์เข้าใช้ต่อเนื่องของอดีตพนักงาน"
        }
      ]
    }
  },
  {
    "id": 1371,
    "dom": 3,
    "difficulty": "easy",
    "question": "What does default deny mean?",
    "options": [
      "Allow all authenticated users",
      "Deny access unless explicitly allowed",
      "Allow all internal users",
      "Deny only after an incident"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Successful authentication does not automatically authorize every resource or operation.\nB. Correct: Default deny rejects access unless an applicable policy explicitly permits it.\nC. Incorrect: An internal network location does not by itself provide an explicit access grant.\nD. Incorrect: Default deny applies before access is granted, rather than only after an incident occurs.",
    "short_explanation_en": "Default deny rejects access unless an applicable policy explicitly permits it.",
    "question_th": "Default deny หมายถึงอะไร?",
    "options_th": [
      "อนุญาตทุกคนที่ยืนยันตัวตน",
      "ปฏิเสธเว้นแต่ได้รับอนุญาตชัดเจน",
      "อนุญาตผู้ใช้ภายในทั้งหมด",
      "ปฏิเสธหลังเกิดเหตุเท่านั้น"
    ],
    "explanation_th": "A. ผิด: อนุญาตทุกคนที่ยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ต้องมีการอนุญาตก่อน\nB. ถูก: สิทธิ์ต้องมีการอนุญาตก่อน\nC. ผิด: อนุญาตผู้ใช้ภายในทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ต้องมีการอนุญาตก่อน\nD. ผิด: ปฏิเสธหลังเกิดเหตุเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ต้องมีการอนุญาตก่อน",
    "explanation_detail": {
      "correct": {
        "en": "Default deny rejects access unless an applicable policy explicitly permits it.",
        "th": "สิทธิ์ต้องมีการอนุญาตก่อน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Successful authentication does not automatically authorize every resource or operation.",
          "text_th": "อนุญาตทุกคนที่ยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ต้องมีการอนุญาตก่อน"
        },
        {
          "letter": "C",
          "text_en": "An internal network location does not by itself provide an explicit access grant.",
          "text_th": "อนุญาตผู้ใช้ภายในทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ต้องมีการอนุญาตก่อน"
        },
        {
          "letter": "D",
          "text_en": "Default deny applies before access is granted, rather than only after an incident occurs.",
          "text_th": "ปฏิเสธหลังเกิดเหตุเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ต้องมีการอนุญาตก่อน"
        }
      ],
      "exam_tip": {
        "en": "Default deny rejects access unless an applicable policy explicitly permits it.",
        "th": "Deny access unless explicitly allowed — สิทธิ์ต้องมีการอนุญาตก่อน"
      }
    },
    "vocabulary": [
      {
        "en": "Explicitly",
        "pronunciation_th": "เอ็กซ์พลิซิตลี",
        "th": "อย่างชัดเจน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Least Privilege โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1374,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which principle separates payment creation from payment approval?",
    "options": [
      "Separation of duties",
      "Single sign-on",
      "Identity proofing",
      "Federation"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Separation of duties divides payment creation and approval so one person does not independently control both steps.\nB. Incorrect: Single sign-on reduces repeated authentication and does not separate transaction authorities.\nC. Incorrect: Identity proofing establishes who a person is rather than dividing payment responsibilities.\nD. Incorrect: Federation establishes identity trust between systems rather than requiring independent payment approval.",
    "short_explanation_en": "Separation of duties divides payment creation and approval so one person does not independently control both steps.",
    "question_th": "หลักการใดแยกการสร้างรายการจ่ายเงินจากการอนุมัติ?",
    "options_th": [
      "การแบ่งแยกหน้าที่",
      "เข้าสู่ระบบครั้งเดียว",
      "พิสูจน์ตัวตน",
      "เชื่อมความเชื่อถือ"
    ],
    "explanation_th": "A. ถูก: แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ\nB. ผิด: เข้าสู่ระบบครั้งเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ\nC. ผิด: พิสูจน์ตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ\nD. ผิด: เชื่อมความเชื่อถือ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ",
    "explanation_detail": {
      "correct": {
        "en": "Separation of duties divides payment creation and approval so one person does not independently control both steps.",
        "th": "แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Single sign-on reduces repeated authentication and does not separate transaction authorities.",
          "text_th": "เข้าสู่ระบบครั้งเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ"
        },
        {
          "letter": "C",
          "text_en": "Identity proofing establishes who a person is rather than dividing payment responsibilities.",
          "text_th": "พิสูจน์ตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ"
        },
        {
          "letter": "D",
          "text_en": "Federation establishes identity trust between systems rather than requiring independent payment approval.",
          "text_th": "เชื่อมความเชื่อถือ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ"
        }
      ],
      "exam_tip": {
        "en": "Separation of duties divides payment creation and approval so one person does not independently control both steps.",
        "th": "Separation of duties — แยกอำนาจเพื่อป้องกันบุคคลเดียวควบคุมทั้งกระบวนการ"
      }
    },
    "vocabulary": [
      {
        "en": "Approval",
        "pronunciation_th": "อะพรูวัล",
        "th": "การอนุมัติ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Separation of Duties โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1379,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which model lets a file owner decide who may access the file?",
    "options": [
      "MAC",
      "RBAC",
      "ABAC",
      "DAC"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Mandatory access control uses centrally enforced policy rather than leaving sharing decisions to the owner.\nB. Incorrect: Role-based access control assigns permissions through job roles rather than defining owner discretion.\nC. Incorrect: Attribute-based access control evaluates policy against attributes rather than specifically granting owners discretionary sharing authority.\nD. Correct: Discretionary access control (DAC) allows a resource owner to decide access within the limits of applicable policy.",
    "short_explanation_en": "Discretionary access control (DAC) allows a resource owner to decide access within the limits of applicable policy.",
    "question_th": "โมเดลใดให้เจ้าของไฟล์กำหนดผู้เข้าถึง?",
    "options_th": [
      "การควบคุมแบบบังคับ",
      "การควบคุมตามบทบาท",
      "การควบคุมตามคุณลักษณะ",
      "การควบคุมตามดุลยพินิจ"
    ],
    "explanation_th": "A. ผิด: การควบคุมแบบบังคับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย\nB. ผิด: การควบคุมตามบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย\nC. ผิด: การควบคุมตามคุณลักษณะ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย\nD. ถูก: DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย",
    "explanation_detail": {
      "correct": {
        "en": "Discretionary access control (DAC) allows a resource owner to decide access within the limits of applicable policy.",
        "th": "DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Mandatory access control uses centrally enforced policy rather than leaving sharing decisions to the owner.",
          "text_th": "การควบคุมแบบบังคับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย"
        },
        {
          "letter": "B",
          "text_en": "Role-based access control assigns permissions through job roles rather than defining owner discretion.",
          "text_th": "การควบคุมตามบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย"
        },
        {
          "letter": "C",
          "text_en": "Attribute-based access control evaluates policy against attributes rather than specifically granting owners discretionary sharing authority.",
          "text_th": "การควบคุมตามคุณลักษณะ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย"
        }
      ],
      "exam_tip": {
        "en": "Discretionary access control (DAC) allows a resource owner to decide access within the limits of applicable policy.",
        "th": "DAC — DAC ให้อำนาจเจ้าของทรัพยากรตามขอบเขตนโยบาย"
      }
    },
    "vocabulary": [
      {
        "en": "Discretionary",
        "pronunciation_th": "ดิสเครชันนารี",
        "th": "ตามดุลยพินิจ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 653,
    "dom": 3,
    "question": "Several internal applications need a consistent place to look up employee account attributes and group membership. The immediate requirement is to store and retrieve those structured records, rather than run access-review approvals or issue federated login assertions. Which IAM component BEST fits this requirement?",
    "options": [
      "An identity governance workflow for approving entitlement reviews",
      "An access enforcement component that allows or denies resource requests",
      "A directory service holding account attributes and group records",
      "An identity provider function that supplies authentication assertions"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. A directory service provides structured identity and object data for authorized lookup. Platforms may combine functions, but this requirement concerns directory records. Option A is incorrect: Review workflows govern access decisions but are not the directory data-store responsibility described. Option B is incorrect: Enforcement evaluates access requests; the immediate need is structured identity-data storage and lookup. Option D is incorrect: Supplying a federated authentication assertion is distinct from the requested storage-and-lookup function.",
    "short_explanation_en": "Directory services provide structured identity and group data; related IAM functions may be combined in a platform.",
    "question_th": "แอปพลิเคชันภายในหลายระบบต้องมีแหล่งค้นหาคุณลักษณะบัญชีพนักงานและสมาชิกกลุ่มที่สอดคล้องกัน ความต้องการขณะนี้คือจัดเก็บและเรียกใช้ระเบียนที่เป็นโครงสร้าง ไม่ใช่ดำเนินการอนุมัติทบทวนสิทธิ์หรือออกข้อความยืนยันการเข้าสู่ระบบระหว่างระบบ องค์ประกอบ IAM ใดเหมาะสมที่สุด?",
    "options_th": [
      "กระบวนงานกำกับอัตลักษณ์เพื่ออนุมัติการทบทวนสิทธิ์",
      "องค์ประกอบบังคับใช้สิทธิ์ที่อนุญาตหรือปฏิเสธคำขอทรัพยากร",
      "บริการไดเรกทอรีที่เก็บคุณลักษณะบัญชีและระเบียนกลุ่ม",
      "หน้าที่ของ IdP ที่ส่งข้อความยืนยันการยืนยันตัวตน"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: บริการไดเรกทอรีให้ข้อมูลอัตลักษณ์และวัตถุที่มีโครงสร้างเพื่อการค้นหาที่ได้รับอนุญาต แม้แพลตฟอร์มอาจรวมหลายหน้าที่ แต่ความต้องการนี้เกี่ยวกับระเบียนไดเรกทอรี\n- ข้อ A ไม่ถูกต้อง: กระบวนงานทบทวนกำกับการตัดสินใจเรื่องสิทธิ์ แต่ไม่ใช่หน้าที่จัดเก็บข้อมูลไดเรกทอรีตามที่ระบุ\n- ข้อ B ไม่ถูกต้อง: การบังคับใช้ประเมินคำขอเข้าถึง แต่ความต้องการขณะนี้คือการจัดเก็บและค้นหาข้อมูลอัตลักษณ์อย่างเป็นโครงสร้าง\n- ข้อ D ไม่ถูกต้อง: การส่งข้อความยืนยันการยืนยันตัวตนระหว่างระบบเป็นคนละหน้าที่กับการจัดเก็บและค้นหาที่ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "A directory service provides structured identity and object data for authorized lookup. Platforms may combine functions, but this requirement concerns directory records.",
        "th": "บริการไดเรกทอรีให้ข้อมูลอัตลักษณ์และวัตถุที่มีโครงสร้างเพื่อการค้นหาที่ได้รับอนุญาต แม้แพลตฟอร์มอาจรวมหลายหน้าที่ แต่ความต้องการนี้เกี่ยวกับระเบียนไดเรกทอรี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Review workflows govern access decisions but are not the directory data-store responsibility described.",
          "text_th": "กระบวนงานทบทวนกำกับการตัดสินใจเรื่องสิทธิ์ แต่ไม่ใช่หน้าที่จัดเก็บข้อมูลไดเรกทอรีตามที่ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Enforcement evaluates access requests; the immediate need is structured identity-data storage and lookup.",
          "text_th": "การบังคับใช้ประเมินคำขอเข้าถึง แต่ความต้องการขณะนี้คือการจัดเก็บและค้นหาข้อมูลอัตลักษณ์อย่างเป็นโครงสร้าง"
        },
        {
          "letter": "D",
          "text_en": "Supplying a federated authentication assertion is distinct from the requested storage-and-lookup function.",
          "text_th": "การส่งข้อความยืนยันการยืนยันตัวตนระหว่างระบบเป็นคนละหน้าที่กับการจัดเก็บและค้นหาที่ต้องการ"
        }
      ]
    }
  },
  {
    "id": 1435,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is a digital identity?",
    "options": [
      "A firewall rule",
      "A network cable",
      "A representation of an entity in a system",
      "A backup file"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A firewall rule controls network traffic rather than representing a person or system identity.\nB. Incorrect: A network cable is a physical connection medium, not an identity representation.\nC. Correct: A digital identity represents an entity, such as a person, device or service, within a system.\nD. Incorrect: A backup file supports data recovery rather than defining the digital representation of an entity.",
    "short_explanation_en": "A digital identity represents an entity, such as a person, device or service, within a system.",
    "question_th": "ตัวตนดิจิทัลคืออะไร?",
    "options_th": [
      "กฎไฟร์วอลล์",
      "สายเครือข่าย",
      "ตัวแทนของตัวตนในระบบ",
      "ไฟล์สำรอง"
    ],
    "explanation_th": "A. ผิด: ใช้ควบคุมทราฟฟิก\nB. ผิด: เป็นอุปกรณ์เชื่อมต่อ\nC. ถูก: ใช้ระบุบุคคลหรือระบบ\nD. ผิด: ใช้กู้คืนข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "A digital identity represents an entity, such as a person, device or service, within a system.",
        "th": "ใช้ระบุบุคคลหรือระบบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A firewall rule controls network traffic rather than representing a person or system identity.",
          "text_th": "ใช้ควบคุมทราฟฟิก"
        },
        {
          "letter": "B",
          "text_en": "A network cable is a physical connection medium, not an identity representation.",
          "text_th": "เป็นอุปกรณ์เชื่อมต่อ"
        },
        {
          "letter": "D",
          "text_en": "A backup file supports data recovery rather than defining the digital representation of an entity.",
          "text_th": "ใช้กู้คืนข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "A digital identity represents an entity, such as a person, device or service, within a system.",
        "th": "Identity = ตัวตน"
      }
    },
    "vocabulary": [
      {
        "en": "Entity",
        "pronunciation_th": "เอนทิตี",
        "th": "บุคคลหรือสิ่งที่มีตัวตน"
      },
      {
        "en": "Representation",
        "pronunciation_th": "เรพริเซนเทชัน",
        "th": "ตัวแทน"
      }
    ],
    "thinking_guide_th": "คิดถึงสิ่งที่ระบบใช้แทนบุคคล"
  },
  {
    "id": 1436,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which action is an example of identification?",
    "options": [
      "Entering a username",
      "Granting file access",
      "Checking a fingerprint",
      "Recording login activity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Entering a username claims an identity, which is identification before the claim is verified.\nB. Incorrect: Granting file access is authorization rather than claiming an identity.\nC. Incorrect: Checking a fingerprint verifies the claimed identity and is authentication.\nD. Incorrect: Recording login activity is accounting or logging rather than identification.",
    "short_explanation_en": "Entering a username claims an identity, which is identification before the claim is verified.",
    "question_th": "การกระทำใดเป็นตัวอย่างของการระบุตัวตน?",
    "options_th": [
      "กรอกชื่อผู้ใช้",
      "มอบสิทธิ์ไฟล์",
      "ตรวจลายนิ้วมือ",
      "บันทึกกิจกรรมเข้าสู่ระบบ"
    ],
    "explanation_th": "A. ถูก: เป็นการกล่าวอ้างตัวตน\nB. ผิด: เป็นการอนุญาต\nC. ผิด: เป็นการยืนยันตัวตน\nD. ผิด: เป็นการบันทึกกิจกรรม",
    "explanation_detail": {
      "correct": {
        "en": "Entering a username claims an identity, which is identification before the claim is verified.",
        "th": "เป็นการกล่าวอ้างตัวตน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Granting file access is authorization rather than claiming an identity.",
          "text_th": "เป็นการอนุญาต"
        },
        {
          "letter": "C",
          "text_en": "Checking a fingerprint verifies the claimed identity and is authentication.",
          "text_th": "เป็นการยืนยันตัวตน"
        },
        {
          "letter": "D",
          "text_en": "Recording login activity is accounting or logging rather than identification.",
          "text_th": "เป็นการบันทึกกิจกรรม"
        }
      ],
      "exam_tip": {
        "en": "Entering a username claims an identity, which is identification before the claim is verified.",
        "th": "Identify before authenticate"
      }
    },
    "vocabulary": [
      {
        "en": "Entering",
        "pronunciation_th": "เอนเทอริง",
        "th": "การกรอก"
      },
      {
        "en": "Username",
        "pronunciation_th": "ยูเซอร์เนม",
        "th": "ชื่อผู้ใช้"
      }
    ],
    "thinking_guide_th": "แยกการบอกว่าเป็นใครกับการพิสูจน์"
  },
  {
    "id": 1437,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is the PRIMARY purpose of identity proofing?",
    "options": [
      "Encrypt a disk",
      "Assign file permissions",
      "Delete old logs",
      "Verify a person's claimed real-world identity"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Disk encryption protects stored data; it does not establish a person's identity.\nB. Incorrect: Assigning file permissions is authorization rather than proving a real-world identity.\nC. Incorrect: Deleting logs manages records and does not verify identity evidence.\nD. Correct: Identity proofing primarily verifies evidence linking a person to their claimed real-world identity.",
    "short_explanation_en": "Identity proofing primarily verifies evidence linking a person to their claimed real-world identity.",
    "question_th": "วัตถุประสงค์หลักของการตรวจสอบตัวตนจริงคืออะไร?",
    "options_th": [
      "เข้ารหัสดิสก์",
      "กำหนดสิทธิ์ไฟล์",
      "ลบบันทึกเก่า",
      "ตรวจสอบตัวตนจริงที่บุคคลกล่าวอ้าง"
    ],
    "explanation_th": "A. ผิด: ปกป้องข้อมูล\nB. ผิด: เป็นการอนุญาต\nC. ผิด: เป็นการจัดการบันทึก\nD. ถูก: ตรวจหลักฐานว่าบุคคลเป็นใคร",
    "explanation_detail": {
      "correct": {
        "en": "Identity proofing primarily verifies evidence linking a person to their claimed real-world identity.",
        "th": "ตรวจหลักฐานว่าบุคคลเป็นใคร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disk encryption protects stored data; it does not establish a person's identity.",
          "text_th": "ปกป้องข้อมูล"
        },
        {
          "letter": "B",
          "text_en": "Assigning file permissions is authorization rather than proving a real-world identity.",
          "text_th": "เป็นการอนุญาต"
        },
        {
          "letter": "C",
          "text_en": "Deleting logs manages records and does not verify identity evidence.",
          "text_th": "เป็นการจัดการบันทึก"
        }
      ],
      "exam_tip": {
        "en": "Identity proofing primarily verifies evidence linking a person to their claimed real-world identity.",
        "th": "Proofing = ตรวจตัวตนจริง"
      }
    },
    "vocabulary": [
      {
        "en": "Proofing",
        "pronunciation_th": "พรูฟฟิง",
        "th": "การตรวจสอบหลักฐาน"
      },
      {
        "en": "Claimed",
        "pronunciation_th": "เคลมด์",
        "th": "ที่กล่าวอ้าง"
      }
    ],
    "thinking_guide_th": "คิดถึงการตรวจหลักฐานก่อนสร้างตัวตน"
  },
  {
    "id": 654,
    "dom": 3,
    "question": "A company is connecting three applications to a central sign-in service. Each application will validate a trusted assertion about the employee's authentication instead of checking the employee's password itself. Which component is responsible for creating that assertion?",
    "options": [
      "The application owner approving the employee's business permissions",
      "The identity provider serving the federated applications",
      "The access-review process recertifying existing entitlements",
      "The directory lookup function returning employee contact attributes"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The IdP creates a verifiable assertion representing the authentication event. Each relying application validates it and applies its own access rules. Option A is incorrect: The owner authorizes business access; that approval is not the IdP's authentication assertion. Option C is incorrect: Recertification addresses continuing access need, not creation of a login assertion. Option D is incorrect: Directory attributes may support the IdP, but returning contact records alone does not create an authentication assertion.",
    "short_explanation_en": "In federation, the IdP supplies authentication assertions for relying applications to validate.",
    "question_th": "บริษัทกำลังเชื่อมสามแอปพลิเคชันกับบริการลงชื่อเข้าใช้กลาง แต่ละแอปพลิเคชันจะตรวจสอบข้อความยืนยันจากแหล่งที่เชื่อถือได้เกี่ยวกับการยืนยันตัวตนของพนักงาน แทนที่จะตรวจรหัสผ่านเอง องค์ประกอบใดรับผิดชอบสร้างข้อความยืนยันนั้น?",
    "options_th": [
      "เจ้าของแอปพลิเคชันที่อนุมัติสิทธิ์ตามความจำเป็นทางธุรกิจ",
      "ผู้ให้บริการอัตลักษณ์หรือ IdP ที่ให้บริการแก่แอปพลิเคชันที่เชื่อมโยงกัน",
      "กระบวนการทบทวนสิทธิ์ที่รับรองสิทธิ์เดิมซ้ำ",
      "หน้าที่ค้นหาไดเรกทอรีที่ส่งคืนคุณลักษณะข้อมูลติดต่อพนักงาน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: IdP สร้างข้อความยืนยันที่ตรวจสอบได้เพื่อแทนเหตุการณ์ยืนยันตัวตน แต่ละแอปพลิเคชันที่อาศัยข้อมูลนั้นตรวจสอบข้อความและใช้กฎสิทธิ์ของตน\n- ข้อ A ไม่ถูกต้อง: เจ้าของอนุมัติสิทธิ์ทางธุรกิจ การอนุมัตินั้นไม่ใช่ข้อความยืนยันการยืนยันตัวตนจาก IdP\n- ข้อ C ไม่ถูกต้อง: การรับรองสิทธิ์ซ้ำพิจารณาความจำเป็นต่อเนื่อง ไม่ใช่การสร้างข้อความยืนยันการลงชื่อเข้าใช้\n- ข้อ D ไม่ถูกต้อง: คุณลักษณะในไดเรกทอรีอาจสนับสนุน IdP แต่การส่งระเบียนข้อมูลติดต่อเพียงอย่างเดียวไม่ได้สร้างข้อความยืนยันการยืนยันตัวตน",
    "explanation_detail": {
      "correct": {
        "en": "The IdP creates a verifiable assertion representing the authentication event. Each relying application validates it and applies its own access rules.",
        "th": "IdP สร้างข้อความยืนยันที่ตรวจสอบได้เพื่อแทนเหตุการณ์ยืนยันตัวตน แต่ละแอปพลิเคชันที่อาศัยข้อมูลนั้นตรวจสอบข้อความและใช้กฎสิทธิ์ของตน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The owner authorizes business access; that approval is not the IdP's authentication assertion.",
          "text_th": "เจ้าของอนุมัติสิทธิ์ทางธุรกิจ การอนุมัตินั้นไม่ใช่ข้อความยืนยันการยืนยันตัวตนจาก IdP"
        },
        {
          "letter": "C",
          "text_en": "Recertification addresses continuing access need, not creation of a login assertion.",
          "text_th": "การรับรองสิทธิ์ซ้ำพิจารณาความจำเป็นต่อเนื่อง ไม่ใช่การสร้างข้อความยืนยันการลงชื่อเข้าใช้"
        },
        {
          "letter": "D",
          "text_en": "Directory attributes may support the IdP, but returning contact records alone does not create an authentication assertion.",
          "text_th": "คุณลักษณะในไดเรกทอรีอาจสนับสนุน IdP แต่การส่งระเบียนข้อมูลติดต่อเพียงอย่างเดียวไม่ได้สร้างข้อความยืนยันการยืนยันตัวตน"
        }
      ]
    }
  },
  {
    "id": 1438,
    "dom": 3,
    "difficulty": "easy",
    "question": "What does authentication verify?",
    "options": [
      "The user's job permissions",
      "The file size",
      "The backup schedule",
      "The claimed identity"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Job permissions concern authorization rather than verifying identity.\nB. Incorrect: A file's size does not establish who is claiming access.\nC. Incorrect: A backup schedule concerns recovery planning rather than identity verification.\nD. Correct: Authentication verifies the claimed identity by checking control of an appropriate authenticator.",
    "short_explanation_en": "Authentication verifies the claimed identity by checking control of an appropriate authenticator.",
    "question_th": "การยืนยันตัวตนตรวจสอบอะไร?",
    "options_th": [
      "สิทธิ์ตามงานของผู้ใช้",
      "ขนาดไฟล์",
      "ตารางสำรองข้อมูล",
      "ตัวตนที่กล่าวอ้าง"
    ],
    "explanation_th": "A. ผิด: เป็นเรื่องการอนุญาต\nB. ผิด: ไม่เกี่ยวกับตัวตน\nC. ผิด: เป็นแผนสำรอง\nD. ถูก: ตรวจว่าผู้ใช้เป็นตัวตนที่อ้าง",
    "explanation_detail": {
      "correct": {
        "en": "Authentication verifies the claimed identity by checking control of an appropriate authenticator.",
        "th": "ตรวจว่าผู้ใช้เป็นตัวตนที่อ้าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Job permissions concern authorization rather than verifying identity.",
          "text_th": "เป็นเรื่องการอนุญาต"
        },
        {
          "letter": "B",
          "text_en": "A file's size does not establish who is claiming access.",
          "text_th": "ไม่เกี่ยวกับตัวตน"
        },
        {
          "letter": "C",
          "text_en": "A backup schedule concerns recovery planning rather than identity verification.",
          "text_th": "เป็นแผนสำรอง"
        }
      ],
      "exam_tip": {
        "en": "Authentication verifies the claimed identity by checking control of an appropriate authenticator.",
        "th": "Authentication = Who are you?"
      }
    },
    "vocabulary": [
      {
        "en": "Verify",
        "pronunciation_th": "เวริไฟ",
        "th": "ตรวจสอบ"
      },
      {
        "en": "Claimed identity",
        "pronunciation_th": "เคลมด์ ไอเดนทิตี",
        "th": "ตัวตนที่กล่าวอ้าง"
      }
    ],
    "thinking_guide_th": "แยกตัวตนกับสิทธิ์"
  },
  {
    "id": 1439,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which combination uses two different authentication factors?",
    "options": [
      "Password and PIN",
      "Password and fingerprint",
      "PIN and security question",
      "Two passwords"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A password and PIN are both knowledge factors, not two different factor types.\nB. Correct: A password is knowledge and a fingerprint is inherence, so these are two different authentication factor types.\nC. Incorrect: A PIN and a security-question answer are both knowledge factors.\nD. Incorrect: Two passwords remain two secrets of the same knowledge factor type.",
    "short_explanation_en": "A password is knowledge and a fingerprint is inherence, so these are two different authentication factor types.",
    "question_th": "คู่ใดใช้ปัจจัยยืนยันตัวตนต่างประเภทกันสองปัจจัย?",
    "options_th": [
      "รหัสผ่านและพิน",
      "รหัสผ่านและลายนิ้วมือ",
      "พินและคำถามความปลอดภัย",
      "รหัสผ่านสองชุด"
    ],
    "explanation_th": "A. ผิด: เป็นความรู้ทั้งคู่\nB. ถูก: ความรู้และชีวมิติ\nC. ผิด: เป็นความรู้ทั้งคู่\nD. ผิด: เป็นความรู้ทั้งคู่",
    "explanation_detail": {
      "correct": {
        "en": "A password is knowledge and a fingerprint is inherence, so these are two different authentication factor types.",
        "th": "ความรู้และชีวมิติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A password and PIN are both knowledge factors, not two different factor types.",
          "text_th": "เป็นความรู้ทั้งคู่"
        },
        {
          "letter": "C",
          "text_en": "A PIN and a security-question answer are both knowledge factors.",
          "text_th": "เป็นความรู้ทั้งคู่"
        },
        {
          "letter": "D",
          "text_en": "Two passwords remain two secrets of the same knowledge factor type.",
          "text_th": "เป็นความรู้ทั้งคู่"
        }
      ],
      "exam_tip": {
        "en": "A password is knowledge and a fingerprint is inherence, so these are two different authentication factor types.",
        "th": "MFA = ต่างประเภท"
      }
    },
    "vocabulary": [
      {
        "en": "Combination",
        "pronunciation_th": "คอมบิเนชัน",
        "th": "การรวมกัน"
      },
      {
        "en": "Factor",
        "pronunciation_th": "แฟกเตอร์",
        "th": "ปัจจัย"
      }
    ],
    "thinking_guide_th": "นับประเภทไม่ใช่จำนวนขั้นตอน"
  },
  {
    "id": 655,
    "dom": 3,
    "question": "An IAM team already has an enterprise risk framework. It now needs NIST guidance specifically addressing identity proofing, authentication and federation for an online service. Which reference MOST directly addresses that combined scope?",
    "options": [
      "The NIST Cybersecurity Framework, organizing enterprise cybersecurity outcomes",
      "NIST role-based access control material, defining role assignments and constraints",
      "The NIST SP 800-63 Digital Identity Guidelines series",
      "NIST SP 800-162, explaining attribute-based authorization decisions"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The SP 800-63 series directly covers identity proofing, authentication and federation. It guides digital identity services rather than supplying an IAM software implementation. Option A is incorrect: CSF includes identity-related outcomes, but it is broader than the dedicated digital identity guidance requested. Option B is incorrect: RBAC material addresses role-based authorization, not the combined proofing, authentication and federation scope. Option D is incorrect: SP 800-162 focuses on ABAC; it is not the dedicated series for all three requested digital identity functions.",
    "short_explanation_en": "SP 800-63 addresses proofing, authentication and federation; frameworks and tools have different purposes.",
    "question_th": "ทีม IAM มีกรอบบริหารความเสี่ยงระดับองค์กรอยู่แล้ว ขณะนี้ต้องการแนวทาง NIST ที่มุ่งเรื่องการพิสูจน์อัตลักษณ์ การยืนยันตัวตน และการเชื่อมโยงอัตลักษณ์ระหว่างระบบสำหรับบริการออนไลน์ เอกสารอ้างอิงใดตรงกับขอบเขตรวมนี้มากที่สุด?",
    "options_th": [
      "NIST Cybersecurity Framework ซึ่งจัดหมวดผลลัพธ์ความมั่นคงปลอดภัยระดับองค์กร",
      "เอกสาร RBAC ของ NIST ที่กำหนดการมอบหมายบทบาทและข้อจำกัด",
      "ชุดแนวทางอัตลักษณ์ดิจิทัล NIST SP 800-63",
      "NIST SP 800-162 ซึ่งอธิบายการตัดสินสิทธิ์ตามคุณลักษณะ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: ชุด SP 800-63 ครอบคลุมการพิสูจน์อัตลักษณ์ การยืนยันตัวตน และ federation โดยตรง เป็นแนวทางบริการอัตลักษณ์ดิจิทัล ไม่ใช่ซอฟต์แวร์ IAM ที่พร้อมใช้งาน\n- ข้อ A ไม่ถูกต้อง: CSF มีผลลัพธ์ที่เกี่ยวกับอัตลักษณ์ แต่กว้างกว่าแนวทางเฉพาะด้านอัตลักษณ์ดิจิทัลที่ต้องการ\n- ข้อ B ไม่ถูกต้อง: เอกสาร RBAC เน้นการอนุญาตตามบทบาท ไม่ครอบคลุมขอบเขตรวมด้านพิสูจน์อัตลักษณ์ ยืนยันตัวตน และ federation ที่ระบุ\n- ข้อ D ไม่ถูกต้อง: SP 800-162 มุ่ง ABAC ไม่ใช่ชุดแนวทางเฉพาะสำหรับหน้าที่อัตลักษณ์ดิจิทัลทั้งสามที่ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "The SP 800-63 series directly covers identity proofing, authentication and federation. It guides digital identity services rather than supplying an IAM software implementation.",
        "th": "ชุด SP 800-63 ครอบคลุมการพิสูจน์อัตลักษณ์ การยืนยันตัวตน และ federation โดยตรง เป็นแนวทางบริการอัตลักษณ์ดิจิทัล ไม่ใช่ซอฟต์แวร์ IAM ที่พร้อมใช้งาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "CSF includes identity-related outcomes, but it is broader than the dedicated digital identity guidance requested.",
          "text_th": "CSF มีผลลัพธ์ที่เกี่ยวกับอัตลักษณ์ แต่กว้างกว่าแนวทางเฉพาะด้านอัตลักษณ์ดิจิทัลที่ต้องการ"
        },
        {
          "letter": "B",
          "text_en": "RBAC material addresses role-based authorization, not the combined proofing, authentication and federation scope.",
          "text_th": "เอกสาร RBAC เน้นการอนุญาตตามบทบาท ไม่ครอบคลุมขอบเขตรวมด้านพิสูจน์อัตลักษณ์ ยืนยันตัวตน และ federation ที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "SP 800-162 focuses on ABAC; it is not the dedicated series for all three requested digital identity functions.",
          "text_th": "SP 800-162 มุ่ง ABAC ไม่ใช่ชุดแนวทางเฉพาะสำหรับหน้าที่อัตลักษณ์ดิจิทัลทั้งสามที่ต้องการ"
        }
      ]
    }
  },
  {
    "id": 1440,
    "dom": 3,
    "difficulty": "easy",
    "question": "A physical security key is an example of which factor?",
    "options": [
      "Something you have",
      "Something you do for work",
      "Something you know",
      "Something you are"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A physical security key is something the user possesses, making it a possession factor: something you have.\nB. Incorrect: A work duty is not one of the traditional knowledge, possession or inherence factors in this context.\nC. Incorrect: Something you know is a secret such as a password or PIN rather than the physical key itself.\nD. Incorrect: Something you are is a biometric characteristic, such as a fingerprint, rather than a physical key.",
    "short_explanation_en": "A physical security key is something the user possesses, making it a possession factor: something you have.",
    "question_th": "กุญแจความปลอดภัยแบบอุปกรณ์เป็นตัวอย่างของปัจจัยใด?",
    "options_th": [
      "สิ่งที่คุณมี",
      "สิ่งที่คุณทำในงาน",
      "สิ่งที่คุณรู้",
      "สิ่งที่คุณเป็น"
    ],
    "explanation_th": "A. ถูก: ต้องครอบครองอุปกรณ์\nB. ผิด: ไม่ใช่ปัจจัยมาตรฐานในบริบทนี้\nC. ผิด: เช่นรหัสผ่าน\nD. ผิด: เช่นลายนิ้วมือ",
    "explanation_detail": {
      "correct": {
        "en": "A physical security key is something the user possesses, making it a possession factor: something you have.",
        "th": "ต้องครอบครองอุปกรณ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A work duty is not one of the traditional knowledge, possession or inherence factors in this context.",
          "text_th": "ไม่ใช่ปัจจัยมาตรฐานในบริบทนี้"
        },
        {
          "letter": "C",
          "text_en": "Something you know is a secret such as a password or PIN rather than the physical key itself.",
          "text_th": "เช่นรหัสผ่าน"
        },
        {
          "letter": "D",
          "text_en": "Something you are is a biometric characteristic, such as a fingerprint, rather than a physical key.",
          "text_th": "เช่นลายนิ้วมือ"
        }
      ],
      "exam_tip": {
        "en": "A physical security key is something the user possesses, making it a possession factor: something you have.",
        "th": "Have = possession"
      }
    },
    "vocabulary": [
      {
        "en": "Physical",
        "pronunciation_th": "ฟิซิคัล",
        "th": "ทางกายภาพ"
      },
      {
        "en": "Security key",
        "pronunciation_th": "ซีเคียวริตี คีย์",
        "th": "กุญแจความปลอดภัย"
      }
    ],
    "thinking_guide_th": "ดูว่าต้องครอบครองหรือจดจำ"
  },
  {
    "id": 1441,
    "dom": 3,
    "difficulty": "easy",
    "question": "What does authorization determine?",
    "options": [
      "The network speed",
      "Whether a password is correct",
      "What a user is allowed to access",
      "The user's real-world identity"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Network speed is a performance measure, not an access entitlement.\nB. Incorrect: Verifying a password is authentication rather than deciding permissions.\nC. Correct: Authorization determines which resources and operations the user is allowed to access.\nD. Incorrect: Establishing a real-world identity is identity proofing rather than deciding resource permissions.",
    "short_explanation_en": "Authorization determines which resources and operations the user is allowed to access.",
    "question_th": "การอนุญาตกำหนดอะไร?",
    "options_th": [
      "ความเร็วเครือข่าย",
      "รหัสผ่านถูกต้องหรือไม่",
      "สิ่งที่ผู้ใช้ได้รับอนุญาตให้เข้าถึง",
      "ตัวตนจริงของผู้ใช้"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่สิทธิ์\nB. ผิด: เป็นการยืนยันตัวตน\nC. ถูก: กำหนดสิทธิ์\nD. ผิด: เป็นการตรวจตัวตน",
    "explanation_detail": {
      "correct": {
        "en": "Authorization determines which resources and operations the user is allowed to access.",
        "th": "กำหนดสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Network speed is a performance measure, not an access entitlement.",
          "text_th": "ไม่ใช่สิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "Verifying a password is authentication rather than deciding permissions.",
          "text_th": "เป็นการยืนยันตัวตน"
        },
        {
          "letter": "D",
          "text_en": "Establishing a real-world identity is identity proofing rather than deciding resource permissions.",
          "text_th": "เป็นการตรวจตัวตน"
        }
      ],
      "exam_tip": {
        "en": "Authorization determines which resources and operations the user is allowed to access.",
        "th": "Authorization = What can you do?"
      }
    },
    "vocabulary": [
      {
        "en": "Allowed",
        "pronunciation_th": "อะเลาด์",
        "th": "ได้รับอนุญาต"
      },
      {
        "en": "Determine",
        "pronunciation_th": "ดิเทอร์มิน",
        "th": "กำหนด"
      }
    ],
    "thinking_guide_th": "ถามว่าทำอะไรได้"
  },
  {
    "id": 1442,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is a role in IAM?",
    "options": [
      "A defined set of permissions for a function",
      "A physical door",
      "A user's password",
      "A log timestamp"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: An IAM role groups a defined set of permissions associated with a job or function.\nB. Incorrect: A physical door is an access barrier rather than a set of IAM permissions.\nC. Incorrect: A password is an authentication secret rather than a role definition.\nD. Incorrect: A timestamp records when an event occurred rather than defining permissions for a function.",
    "short_explanation_en": "An IAM role groups a defined set of permissions associated with a job or function.",
    "question_th": "บทบาทใน IAM คืออะไร?",
    "options_th": [
      "ชุดสิทธิ์ที่กำหนดสำหรับหน้าที่หนึ่ง",
      "ประตูจริง",
      "รหัสผ่านผู้ใช้",
      "เวลาที่บันทึก"
    ],
    "explanation_th": "A. ถูก: รวมสิทธิ์ตามหน้าที่\nB. ผิด: เป็นสิ่งกีดขวาง\nC. ผิด: ใช้ยืนยันตัวตน\nD. ผิด: ใช้ระบุเวลา",
    "explanation_detail": {
      "correct": {
        "en": "An IAM role groups a defined set of permissions associated with a job or function.",
        "th": "รวมสิทธิ์ตามหน้าที่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A physical door is an access barrier rather than a set of IAM permissions.",
          "text_th": "เป็นสิ่งกีดขวาง"
        },
        {
          "letter": "C",
          "text_en": "A password is an authentication secret rather than a role definition.",
          "text_th": "ใช้ยืนยันตัวตน"
        },
        {
          "letter": "D",
          "text_en": "A timestamp records when an event occurred rather than defining permissions for a function.",
          "text_th": "ใช้ระบุเวลา"
        }
      ],
      "exam_tip": {
        "en": "An IAM role groups a defined set of permissions associated with a job or function.",
        "th": "Role = ชุดสิทธิ์ตามหน้าที่"
      }
    },
    "vocabulary": [
      {
        "en": "Defined",
        "pronunciation_th": "ดิไฟนด์",
        "th": "ที่กำหนด"
      },
      {
        "en": "Function",
        "pronunciation_th": "ฟังก์ชัน",
        "th": "หน้าที่"
      }
    ],
    "thinking_guide_th": "คิดถึงชุดสิทธิ์ตามงาน"
  },
  {
    "id": 1405,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which practice is NOT appropriate for a service account?",
    "options": [
      "Assign an accountable owner",
      "Grant unrestricted access without business need",
      "Review permissions periodically",
      "Remove access when the service is retired"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An accountable owner supports governance, so this is appropriate and is not the NOT answer.\nB. Correct: Unrestricted access without a business need violates least privilege and is the inappropriate practice the NOT question asks for.\nC. Incorrect: Periodic permission reviews help detect excess access and are an appropriate service-account control.\nD. Incorrect: Removing access when a service is retired is appropriate lifecycle management.",
    "short_explanation_en": "Unrestricted access without a business need violates least privilege and is the inappropriate practice the NOT question asks for.",
    "question_th": "แนวปฏิบัติใดไม่เหมาะสมสำหรับบัญชีบริการ?",
    "options_th": [
      "กำหนดเจ้าของที่รับผิดชอบ",
      "ให้สิทธิ์ไม่จำกัดโดยไม่มีความจำเป็นทางงาน",
      "ทบทวนสิทธิ์เป็นระยะ",
      "ยกเลิกสิทธิ์เมื่อเลิกใช้บริการ"
    ],
    "explanation_th": "A. ผิด: ช่วยกำกับดูแล\nB. ถูก: ละเมิดหลักสิทธิ์เท่าที่จำเป็น\nC. ผิด: ช่วยตรวจสิทธิ์ส่วนเกิน\nD. ผิด: เป็นส่วนของวงจรชีวิต",
    "explanation_detail": {
      "correct": {
        "en": "Unrestricted access without a business need violates least privilege and is the inappropriate practice the NOT question asks for.",
        "th": "ละเมิดหลักสิทธิ์เท่าที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An accountable owner supports governance, so this is appropriate and is not the NOT answer.",
          "text_th": "ช่วยกำกับดูแล"
        },
        {
          "letter": "C",
          "text_en": "Periodic permission reviews help detect excess access and are an appropriate service-account control.",
          "text_th": "ช่วยตรวจสิทธิ์ส่วนเกิน"
        },
        {
          "letter": "D",
          "text_en": "Removing access when a service is retired is appropriate lifecycle management.",
          "text_th": "เป็นส่วนของวงจรชีวิต"
        }
      ],
      "exam_tip": {
        "en": "Unrestricted access without a business need violates least privilege and is the inappropriate practice the NOT question asks for.",
        "th": "ละเมิดหลักสิทธิ์เท่าที่จำเป็น"
      }
    },
    "vocabulary": [
      {
        "en": "NOT",
        "pronunciation_th": "น็อต",
        "th": "ไม่"
      },
      {
        "en": "Unrestricted",
        "pronunciation_th": "อันรีสตริกเต็ด",
        "th": "ไม่จำกัด"
      },
      {
        "en": "Retired",
        "pronunciation_th": "รีไทร์ด",
        "th": "เลิกใช้งาน"
      }
    ],
    "thinking_guide_th": "NOT = ไม่ — เลือกแนวปฏิบัติที่ขัดกับการจัดการตัวตน"
  },
  {
    "id": 1443,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is access provisioning?",
    "options": [
      "Reviewing old logs",
      "Encrypting messages",
      "Granting approved access",
      "Removing all access"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Reviewing logs examines past events rather than provisioning access.\nB. Incorrect: Encrypting messages protects information rather than assigning access rights.\nC. Correct: Access provisioning grants approved access, such as assigning an authorized role or permission set.\nD. Incorrect: Removing access is deprovisioning rather than granting approved access.",
    "short_explanation_en": "Access provisioning grants approved access, such as assigning an authorized role or permission set.",
    "question_th": "การจัดสรรสิทธิ์คืออะไร?",
    "options_th": [
      "ทบทวนบันทึกเก่า",
      "เข้ารหัสข้อความ",
      "มอบสิทธิ์ที่ได้รับอนุมัติ",
      "ยกเลิกสิทธิ์ทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การมอบสิทธิ์\nB. ผิด: ปกป้องข้อมูล\nC. ถูก: จัดเตรียมสิทธิ์ให้ใช้งาน\nD. ผิด: เป็นการถอนสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Access provisioning grants approved access, such as assigning an authorized role or permission set.",
        "th": "จัดเตรียมสิทธิ์ให้ใช้งาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reviewing logs examines past events rather than provisioning access.",
          "text_th": "ไม่ใช่การมอบสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "Encrypting messages protects information rather than assigning access rights.",
          "text_th": "ปกป้องข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Removing access is deprovisioning rather than granting approved access.",
          "text_th": "เป็นการถอนสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Access provisioning grants approved access, such as assigning an authorized role or permission set.",
        "th": "Provision = ให้สิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Granting",
        "pronunciation_th": "แกรนทิง",
        "th": "การมอบ"
      },
      {
        "en": "Approved",
        "pronunciation_th": "อะพรูฟด์",
        "th": "ได้รับอนุมัติ"
      }
    ],
    "thinking_guide_th": "คิดถึงการจัดเตรียมสิทธิ์"
  },
  {
    "id": 1444,
    "dom": 3,
    "difficulty": "easy",
    "question": "A new employee joins a company. Which lifecycle stage applies?",
    "options": [
      "Joiner",
      "Leaver",
      "Reviewer",
      "Mover"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A new employee enters the joiner stage, when an identity and approved initial access are established.\nB. Incorrect: The leaver stage applies when a person leaves the organization or their access relationship ends.\nC. Incorrect: Reviewer describes an oversight responsibility rather than the new-hire lifecycle stage.\nD. Incorrect: The mover stage applies to an existing employee changing responsibilities within the organization.",
    "short_explanation_en": "A new employee enters the joiner stage, when an identity and approved initial access are established.",
    "question_th": "พนักงานใหม่เข้าบริษัท เป็นช่วงใดของวงจรชีวิต?",
    "options_th": [
      "ผู้เข้าร่วม",
      "ผู้ลาออก",
      "ผู้ทบทวน",
      "ผู้เปลี่ยนหน้าที่"
    ],
    "explanation_th": "A. ถูก: เป็นช่วงเริ่มงาน\nB. ผิด: ใช้เมื่อออกจากองค์กร\nC. ผิด: เป็นหน้าที่ตรวจสอบ\nD. ผิด: ใช้เมื่อย้ายงานภายใน",
    "explanation_detail": {
      "correct": {
        "en": "A new employee enters the joiner stage, when an identity and approved initial access are established.",
        "th": "เป็นช่วงเริ่มงาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The leaver stage applies when a person leaves the organization or their access relationship ends.",
          "text_th": "ใช้เมื่อออกจากองค์กร"
        },
        {
          "letter": "C",
          "text_en": "Reviewer describes an oversight responsibility rather than the new-hire lifecycle stage.",
          "text_th": "เป็นหน้าที่ตรวจสอบ"
        },
        {
          "letter": "D",
          "text_en": "The mover stage applies to an existing employee changing responsibilities within the organization.",
          "text_th": "ใช้เมื่อย้ายงานภายใน"
        }
      ],
      "exam_tip": {
        "en": "A new employee enters the joiner stage, when an identity and approved initial access are established.",
        "th": "Joiner = เริ่มงาน"
      }
    },
    "vocabulary": [
      {
        "en": "Joins",
        "pronunciation_th": "จอยน์ส",
        "th": "เข้าร่วม"
      },
      {
        "en": "Stage",
        "pronunciation_th": "สเตจ",
        "th": "ช่วง"
      }
    ],
    "thinking_guide_th": "ดูเหตุการณ์ของพนักงาน"
  },
  {
    "id": 656,
    "dom": 3,
    "question": "A team will deploy a nightly bot that reads a shipping database and writes a summary report. It must continue operating when individual employees change jobs. Which provisioning approach BEST supports secure operation and lifecycle management?",
    "options": [
      "Use a dedicated workload identity with a responsible owner, task-scoped permissions and review arrangements",
      "Use the developer's personal account and transfer its password whenever the developer changes roles",
      "Use a shared administrator account and record the bot name in the reporting schedule",
      "Use a dedicated identity with broad database rights and review it only if report generation fails"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. A dedicated, owned identity separates automation from personal accounts and supports permission review and retirement. Its authentication method must suit an unattended workload. Option B is incorrect: This couples automation to a personal identity and obscures accountability and lifecycle control. Option C is incorrect: A schedule entry does not justify administrative permissions or distinguish the bot's activity from other users of the shared account. Option D is incorrect: Broad rights exceed the stated task, and application failure is not a substitute for continuing access review.",
    "short_explanation_en": "Automated workloads need their own accountable, appropriately scoped identity lifecycle.",
    "question_th": "ทีมจะติดตั้งบอตทำงานทุกคืนเพื่ออ่านฐานข้อมูลการจัดส่งและเขียนรายงานสรุป บอตต้องทำงานต่อได้เมื่อพนักงานแต่ละคนเปลี่ยนงาน แนวทางจัดเตรียมสิทธิ์ใดสนับสนุนการทำงานที่ปลอดภัยและการจัดการวงจรชีวิตได้เหมาะสมที่สุด?",
    "options_th": [
      "ใช้ตัวตนสำหรับภาระงานโดยเฉพาะ กำหนดผู้รับผิดชอบ สิทธิ์ตามงาน และแนวทางทบทวน",
      "ใช้บัญชีส่วนตัวของผู้พัฒนาและโอนรหัสผ่านเมื่อผู้พัฒนาเปลี่ยนบทบาท",
      "ใช้บัญชีผู้ดูแลร่วมกัน และบันทึกชื่อบอตในตารางรายงาน",
      "ใช้ตัวตนเฉพาะที่มีสิทธิ์ฐานข้อมูลกว้าง และทบทวนเมื่อสร้างรายงานล้มเหลวเท่านั้น"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: ตัวตนเฉพาะที่มีผู้รับผิดชอบแยกงานอัตโนมัติจากบัญชีบุคคล และสนับสนุนการทบทวนสิทธิ์กับเลิกใช้งาน วิธียืนยันตัวตนต้องเหมาะกับงานที่ไม่มีคนคอยตอบ\n- ข้อ B ไม่ถูกต้อง: วิธีนี้ผูกงานอัตโนมัติกับตัวตนส่วนบุคคล และทำให้ความรับผิดชอบกับการควบคุมวงจรชีวิตไม่ชัดเจน\n- ข้อ C ไม่ถูกต้อง: การบันทึกในตารางไม่ได้เป็นเหตุผลให้สิทธิ์ผู้ดูแล หรือแยกกิจกรรมบอตจากผู้ใช้อื่นของบัญชีร่วม\n- ข้อ D ไม่ถูกต้อง: สิทธิ์กว้างเกินงานที่ระบุ และการรอระบบล้มเหลวไม่ใช่สิ่งทดแทนการทบทวนความจำเป็นของสิทธิ์อย่างต่อเนื่อง",
    "explanation_detail": {
      "correct": {
        "en": "A dedicated, owned identity separates automation from personal accounts and supports permission review and retirement. Its authentication method must suit an unattended workload.",
        "th": "ตัวตนเฉพาะที่มีผู้รับผิดชอบแยกงานอัตโนมัติจากบัญชีบุคคล และสนับสนุนการทบทวนสิทธิ์กับเลิกใช้งาน วิธียืนยันตัวตนต้องเหมาะกับงานที่ไม่มีคนคอยตอบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "This couples automation to a personal identity and obscures accountability and lifecycle control.",
          "text_th": "วิธีนี้ผูกงานอัตโนมัติกับตัวตนส่วนบุคคล และทำให้ความรับผิดชอบกับการควบคุมวงจรชีวิตไม่ชัดเจน"
        },
        {
          "letter": "C",
          "text_en": "A schedule entry does not justify administrative permissions or distinguish the bot's activity from other users of the shared account.",
          "text_th": "การบันทึกในตารางไม่ได้เป็นเหตุผลให้สิทธิ์ผู้ดูแล หรือแยกกิจกรรมบอตจากผู้ใช้อื่นของบัญชีร่วม"
        },
        {
          "letter": "D",
          "text_en": "Broad rights exceed the stated task, and application failure is not a substitute for continuing access review.",
          "text_th": "สิทธิ์กว้างเกินงานที่ระบุ และการรอระบบล้มเหลวไม่ใช่สิ่งทดแทนการทบทวนความจำเป็นของสิทธิ์อย่างต่อเนื่อง"
        }
      ]
    }
  },
  {
    "id": 1445,
    "dom": 3,
    "difficulty": "easy",
    "question": "An employee changes departments. What SHOULD happen to access?",
    "options": [
      "Adjust access to match the new job",
      "Share another employee's account",
      "Keep all old permissions forever",
      "Grant full administrator access"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Review and adjust access to match the new duties, removing unnecessary old access and granting approved new permissions.\nB. Incorrect: Sharing a colleague's account weakens individual accountability and does not provide appropriate personal access.\nC. Incorrect: Keeping all prior permissions indefinitely encourages privilege creep.\nD. Incorrect: Full administrator access is not justified merely by changing departments.",
    "short_explanation_en": "Review and adjust access to match the new duties, removing unnecessary old access and granting approved new permissions.",
    "question_th": "พนักงานย้ายแผนก ควรทำอย่างไรกับสิทธิ์?",
    "options_th": [
      "ปรับสิทธิ์ให้ตรงกับงานใหม่",
      "ใช้บัญชีพนักงานคนอื่นร่วมกัน",
      "เก็บสิทธิ์เดิมทั้งหมดตลอดไป",
      "ให้สิทธิ์ผู้ดูแลเต็มรูปแบบ"
    ],
    "explanation_th": "A. ถูก: ลดสิทธิ์เก่าและเพิ่มสิทธิ์ที่จำเป็น\nB. ผิด: เสียความรับผิดชอบรายบุคคล\nC. ผิด: เสี่ยงสะสมสิทธิ์\nD. ผิด: เกินความจำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Review and adjust access to match the new duties, removing unnecessary old access and granting approved new permissions.",
        "th": "ลดสิทธิ์เก่าและเพิ่มสิทธิ์ที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Sharing a colleague's account weakens individual accountability and does not provide appropriate personal access.",
          "text_th": "เสียความรับผิดชอบรายบุคคล"
        },
        {
          "letter": "C",
          "text_en": "Keeping all prior permissions indefinitely encourages privilege creep.",
          "text_th": "เสี่ยงสะสมสิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "Full administrator access is not justified merely by changing departments.",
          "text_th": "เกินความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Review and adjust access to match the new duties, removing unnecessary old access and granting approved new permissions.",
        "th": "Mover = ปรับสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Adjust",
        "pronunciation_th": "อะจัสต์",
        "th": "ปรับ"
      },
      {
        "en": "Department",
        "pronunciation_th": "ดิพาร์ตเมนต์",
        "th": "แผนก"
      }
    ],
    "thinking_guide_th": "คิดถึงความจำเป็นของงานใหม่"
  },
  {
    "id": 1446,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is the PRIMARY purpose of an access review?",
    "options": [
      "Create passwords for everyone",
      "Replace network cables",
      "Increase every user's access",
      "Check whether existing permissions are still appropriate"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Creating passwords does not assess whether existing permissions remain necessary.\nB. Incorrect: Replacing cables is network maintenance rather than an access review.\nC. Incorrect: Increasing all users' access may create unnecessary privileges and is not the purpose of a review.\nD. Correct: An access review checks whether current permissions remain appropriate for the user's responsibilities and identifies unnecessary access.",
    "short_explanation_en": "An access review checks whether current permissions remain appropriate for the user's responsibilities and identifies unnecessary access.",
    "question_th": "วัตถุประสงค์หลักของการทบทวนสิทธิ์คืออะไร?",
    "options_th": [
      "สร้างรหัสผ่านให้ทุกคน",
      "เปลี่ยนสายเครือข่าย",
      "เพิ่มสิทธิ์ทุกคน",
      "ตรวจว่าสิทธิ์ปัจจุบันยังเหมาะสมหรือไม่"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่เป้าหมายหลัก\nB. ผิด: ไม่เกี่ยวกับสิทธิ์\nC. ผิด: อาจสร้างสิทธิ์เกินจำเป็น\nD. ถูก: ช่วยค้นหาสิทธิ์ไม่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "An access review checks whether current permissions remain appropriate for the user's responsibilities and identifies unnecessary access.",
        "th": "ช่วยค้นหาสิทธิ์ไม่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Creating passwords does not assess whether existing permissions remain necessary.",
          "text_th": "ไม่ใช่เป้าหมายหลัก"
        },
        {
          "letter": "B",
          "text_en": "Replacing cables is network maintenance rather than an access review.",
          "text_th": "ไม่เกี่ยวกับสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Increasing all users' access may create unnecessary privileges and is not the purpose of a review.",
          "text_th": "อาจสร้างสิทธิ์เกินจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "An access review checks whether current permissions remain appropriate for the user's responsibilities and identifies unnecessary access.",
        "th": "Review = ตรวจสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Existing",
        "pronunciation_th": "อิกซิสทิง",
        "th": "ที่มีอยู่"
      },
      {
        "en": "Appropriate",
        "pronunciation_th": "อะโพรพรีเอต",
        "th": "เหมาะสม"
      }
    ],
    "thinking_guide_th": "พิจารณาสิทธิ์ที่มีอยู่"
  },
  {
    "id": 1447,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is privilege creep?",
    "options": [
      "Accumulation of unnecessary permissions over time",
      "Automatic password reset",
      "Encryption of files",
      "Loss of network connection"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Privilege creep is the accumulation of unnecessary permissions over time, often because old access is not removed.\nB. Incorrect: An automatic password reset changes a credential rather than describing accumulated access.\nC. Incorrect: File encryption protects data and does not describe permissions accumulating over time.\nD. Incorrect: Losing a network connection is an availability issue rather than excessive accumulated privileges.",
    "short_explanation_en": "Privilege creep is the accumulation of unnecessary permissions over time, often because old access is not removed.",
    "question_th": "การสะสมสิทธิ์เกินจำเป็นคืออะไร?",
    "options_th": [
      "การสะสมสิทธิ์ไม่จำเป็นเมื่อเวลาผ่านไป",
      "การรีเซ็ตรหัสผ่านอัตโนมัติ",
      "การเข้ารหัสไฟล์",
      "การขาดการเชื่อมต่อ"
    ],
    "explanation_th": "A. ถูก: เกิดเมื่อสิทธิ์เก่าไม่ถูกถอน\nB. ผิด: เป็นการจัดการรหัสผ่าน\nC. ผิด: เป็นการปกป้องข้อมูล\nD. ผิด: เป็นปัญหาเครือข่าย",
    "explanation_detail": {
      "correct": {
        "en": "Privilege creep is the accumulation of unnecessary permissions over time, often because old access is not removed.",
        "th": "เกิดเมื่อสิทธิ์เก่าไม่ถูกถอน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An automatic password reset changes a credential rather than describing accumulated access.",
          "text_th": "เป็นการจัดการรหัสผ่าน"
        },
        {
          "letter": "C",
          "text_en": "File encryption protects data and does not describe permissions accumulating over time.",
          "text_th": "เป็นการปกป้องข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Losing a network connection is an availability issue rather than excessive accumulated privileges.",
          "text_th": "เป็นปัญหาเครือข่าย"
        }
      ],
      "exam_tip": {
        "en": "Privilege creep is the accumulation of unnecessary permissions over time, often because old access is not removed.",
        "th": "Creep = สะสม"
      }
    },
    "vocabulary": [
      {
        "en": "Accumulation",
        "pronunciation_th": "อะคิวมิวเลชัน",
        "th": "การสะสม"
      },
      {
        "en": "Unnecessary",
        "pronunciation_th": "อันเนสเซสเซอรี",
        "th": "ไม่จำเป็น"
      }
    ],
    "thinking_guide_th": "คิดถึงสิทธิ์ที่เพิ่มขึ้นเรื่อย ๆ"
  },
  {
    "id": 657,
    "dom": 3,
    "question": "A remote onboarding service lets an applicant choose a username and password. Before issuing an employee account, organizational policy requires checking that the applicant is the person named in the approved hiring record. Which additional activity addresses this requirement?",
    "options": [
      "Assign a standard role and use its permissions as evidence of the applicant's identity",
      "Ask the applicant to enter the newly chosen password a second time",
      "Enable an access review after the account has received its initial permissions",
      "Perform identity proofing using the organization's approved evidence-checking process"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Identity proofing establishes the required relationship between the applicant and the claimed person. Authenticating a chosen password alone cannot establish that relationship. Option A is incorrect: Role assignment establishes access scope, not a verified link to the person in the hiring record. Option B is incorrect: Repeating a self-selected secret shows control of that secret, not the claimed real-life identity. Option C is incorrect: Reviewing entitlements later does not perform the required identity check before issuance.",
    "short_explanation_en": "Identity proofing establishes who an applicant is; later authentication demonstrates control of an authenticator.",
    "question_th": "บริการรับพนักงานทางไกลให้ผู้สมัครเลือกชื่อผู้ใช้และรหัสผ่าน ก่อนออกบัญชีพนักงาน นโยบายกำหนดให้ตรวจสอบว่าผู้สมัครเป็นบุคคลที่มีชื่อในระเบียนการจ้างที่อนุมัติ กิจกรรมเพิ่มเติมใดตอบสนองข้อกำหนดนี้?",
    "options_th": [
      "กำหนดบทบาทมาตรฐานและใช้สิทธิ์ของบทบาทเป็นหลักฐานตัวตนผู้สมัคร",
      "ให้ผู้สมัครกรอกรหัสผ่านที่เพิ่งเลือกอีกครั้ง",
      "เปิดการทบทวนสิทธิ์หลังบัญชีได้รับสิทธิ์เริ่มต้นแล้ว",
      "ดำเนินการพิสูจน์อัตลักษณ์ด้วยกระบวนการตรวจหลักฐานที่องค์กรอนุมัติ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การพิสูจน์อัตลักษณ์สร้างความเชื่อมโยงที่ต้องการระหว่างผู้สมัครกับบุคคลที่อ้าง การตรวจรหัสผ่านที่เลือกไว้เพียงอย่างเดียวทำเช่นนั้นไม่ได้\n- ข้อ A ไม่ถูกต้อง: การกำหนดบทบาทกำหนดขอบเขตสิทธิ์ ไม่ได้ตรวจสอบความเชื่อมโยงกับบุคคลในระเบียนการจ้าง\n- ข้อ B ไม่ถูกต้อง: การกรอกความลับที่เลือกเองซ้ำแสดงการควบคุมความลับนั้น ไม่ใช่พิสูจน์ตัวตนจริงที่อ้าง\n- ข้อ C ไม่ถูกต้อง: การทบทวนสิทธิ์ภายหลังไม่ได้ตรวจตัวตนตามที่กำหนดก่อนออกบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Identity proofing establishes the required relationship between the applicant and the claimed person. Authenticating a chosen password alone cannot establish that relationship.",
        "th": "การพิสูจน์อัตลักษณ์สร้างความเชื่อมโยงที่ต้องการระหว่างผู้สมัครกับบุคคลที่อ้าง การตรวจรหัสผ่านที่เลือกไว้เพียงอย่างเดียวทำเช่นนั้นไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Role assignment establishes access scope, not a verified link to the person in the hiring record.",
          "text_th": "การกำหนดบทบาทกำหนดขอบเขตสิทธิ์ ไม่ได้ตรวจสอบความเชื่อมโยงกับบุคคลในระเบียนการจ้าง"
        },
        {
          "letter": "B",
          "text_en": "Repeating a self-selected secret shows control of that secret, not the claimed real-life identity.",
          "text_th": "การกรอกความลับที่เลือกเองซ้ำแสดงการควบคุมความลับนั้น ไม่ใช่พิสูจน์ตัวตนจริงที่อ้าง"
        },
        {
          "letter": "C",
          "text_en": "Reviewing entitlements later does not perform the required identity check before issuance.",
          "text_th": "การทบทวนสิทธิ์ภายหลังไม่ได้ตรวจตัวตนตามที่กำหนดก่อนออกบัญชี"
        }
      ]
    }
  },
  {
    "id": 1448,
    "dom": 3,
    "difficulty": "easy",
    "question": "An employee leaves the company. Which action is BEST?",
    "options": [
      "Grant more permissions",
      "Keep the account active indefinitely",
      "Revoke the employee's access promptly",
      "Give the password to a colleague"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Adding permissions after departure increases access without a business need.\nB. Incorrect: Keeping the account active indefinitely leaves unnecessary access available after departure.\nC. Correct: Promptly revoke the departing employee's access according to policy to prevent continued access after they leave.\nD. Incorrect: Giving the password to a colleague preserves a shared access path and weakens individual accountability.",
    "short_explanation_en": "Promptly revoke the departing employee's access according to policy to prevent continued access after they leave.",
    "question_th": "พนักงานออกจากบริษัท การดำเนินการใดดีที่สุด?",
    "options_th": [
      "เพิ่มสิทธิ์",
      "เปิดบัญชีไว้ไม่มีกำหนด",
      "เพิกถอนสิทธิ์พนักงานโดยเร็ว",
      "ให้รหัสผ่านแก่เพื่อนร่วมงาน"
    ],
    "explanation_th": "A. ผิด: ไม่จำเป็น\nB. ผิด: เสี่ยงเข้าถึงโดยไม่ได้รับอนุญาต\nC. ถูก: ป้องกันการเข้าถึงหลังออกงาน\nD. ผิด: ทำลายความรับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "Promptly revoke the departing employee's access according to policy to prevent continued access after they leave.",
        "th": "ป้องกันการเข้าถึงหลังออกงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Adding permissions after departure increases access without a business need.",
          "text_th": "ไม่จำเป็น"
        },
        {
          "letter": "B",
          "text_en": "Keeping the account active indefinitely leaves unnecessary access available after departure.",
          "text_th": "เสี่ยงเข้าถึงโดยไม่ได้รับอนุญาต"
        },
        {
          "letter": "D",
          "text_en": "Giving the password to a colleague preserves a shared access path and weakens individual accountability.",
          "text_th": "ทำลายความรับผิดชอบ"
        }
      ],
      "exam_tip": {
        "en": "Promptly revoke the departing employee's access according to policy to prevent continued access after they leave.",
        "th": "Leaver = ถอนสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Revoke",
        "pronunciation_th": "รีโวค",
        "th": "เพิกถอน"
      },
      {
        "en": "Promptly",
        "pronunciation_th": "พรอมต์ลี",
        "th": "โดยเร็ว"
      }
    ],
    "thinking_guide_th": "คิดถึงสิทธิ์หลังสิ้นสุดงาน"
  },
  {
    "id": 1449,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is a benefit of single sign-on (SSO)?",
    "options": [
      "Remove all security controls",
      "Access multiple authorized applications after one sign-in",
      "Access every application without permission",
      "Create a separate password for every application"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: SSO does not remove security controls; applications still enforce appropriate access policies.\nB. Correct: SSO reduces repeated sign-ins by allowing access to multiple authorized integrated applications after one authentication session.\nC. Incorrect: SSO does not override authorization or grant access to every application.\nD. Incorrect: Creating a separate password for every application is not the main SSO benefit of reducing repeated authentication.",
    "short_explanation_en": "SSO reduces repeated sign-ins by allowing access to multiple authorized integrated applications after one authentication session.",
    "question_th": "ประโยชน์ของ SSO คืออะไร?",
    "options_th": [
      "ยกเลิกการควบคุมทั้งหมด",
      "เข้าถึงหลายแอปที่ได้รับอนุญาตหลังเข้าสู่ระบบครั้งเดียว",
      "เข้าถึงทุกแอปโดยไม่ต้องมีสิทธิ์",
      "สร้างรหัสผ่านแยกทุกแอป"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่หน้าที่ SSO\nB. ถูก: ลดการเข้าสู่ระบบซ้ำ\nC. ผิด: SSO ไม่ยกเลิกการอนุญาต\nD. ผิด: ตรงข้ามกับประโยชน์หลัก",
    "explanation_detail": {
      "correct": {
        "en": "SSO reduces repeated sign-ins by allowing access to multiple authorized integrated applications after one authentication session.",
        "th": "ลดการเข้าสู่ระบบซ้ำ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SSO does not remove security controls; applications still enforce appropriate access policies.",
          "text_th": "ไม่ใช่หน้าที่ SSO"
        },
        {
          "letter": "C",
          "text_en": "SSO does not override authorization or grant access to every application.",
          "text_th": "SSO ไม่ยกเลิกการอนุญาต"
        },
        {
          "letter": "D",
          "text_en": "Creating a separate password for every application is not the main SSO benefit of reducing repeated authentication.",
          "text_th": "ตรงข้ามกับประโยชน์หลัก"
        }
      ],
      "exam_tip": {
        "en": "SSO reduces repeated sign-ins by allowing access to multiple authorized integrated applications after one authentication session.",
        "th": "SSO = one sign-in"
      }
    },
    "vocabulary": [
      {
        "en": "Single sign-on",
        "pronunciation_th": "ซิงเกิล ไซน์ออน",
        "th": "เข้าสู่ระบบครั้งเดียว"
      },
      {
        "en": "Multiple",
        "pronunciation_th": "มัลทิเพิล",
        "th": "หลาย"
      }
    ],
    "thinking_guide_th": "คิดถึงจำนวนครั้งที่เข้าสู่ระบบ"
  },
  {
    "id": 1406,
    "dom": 3,
    "difficulty": "medium",
    "question": "Policy requires both sufficient clearance and need-to-know. What MUST a user have to read a Secret file?",
    "options": [
      "Need-to-know alone",
      "Clearance alone",
      "File owner consent alone",
      "Both required clearance and need-to-know"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Need-to-know alone fails the separate clearance requirement explicitly stated by the policy.\nB. Incorrect: Clearance alone fails the separate need-to-know requirement explicitly stated by the policy.\nC. Incorrect: Owner consent does not replace the mandatory clearance and need-to-know requirements.\nD. Correct: The policy requires both sufficient clearance and need-to-know; the user must satisfy both before reading the Secret file.",
    "short_explanation_en": "The policy requires both sufficient clearance and need-to-know; the user must satisfy both before reading the Secret file.",
    "question_th": "นโยบายกำหนดทั้งระดับอนุญาตเพียงพอและความจำเป็นต้องรู้ ผู้ใช้ต้องมีอะไรเพื่ออ่านไฟล์ Secret?",
    "options_th": [
      "ความจำเป็นต้องรู้อย่างเดียว",
      "ระดับอนุญาตอย่างเดียว",
      "ความยินยอมเจ้าของไฟล์อย่างเดียว",
      "ทั้งระดับอนุญาตที่กำหนดและความจำเป็นต้องรู้"
    ],
    "explanation_th": "A. ผิด: ขาดระดับอนุญาต\nB. ผิด: ขาดความจำเป็นต้องรู้\nC. ผิด: ไม่แทนนโยบายบังคับ\nD. ถูก: ครบสองเงื่อนไขบังคับ",
    "explanation_detail": {
      "correct": {
        "en": "The policy requires both sufficient clearance and need-to-know; the user must satisfy both before reading the Secret file.",
        "th": "ครบสองเงื่อนไขบังคับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Need-to-know alone fails the separate clearance requirement explicitly stated by the policy.",
          "text_th": "ขาดระดับอนุญาต"
        },
        {
          "letter": "B",
          "text_en": "Clearance alone fails the separate need-to-know requirement explicitly stated by the policy.",
          "text_th": "ขาดความจำเป็นต้องรู้"
        },
        {
          "letter": "C",
          "text_en": "Owner consent does not replace the mandatory clearance and need-to-know requirements.",
          "text_th": "ไม่แทนนโยบายบังคับ"
        }
      ],
      "exam_tip": {
        "en": "The policy requires both sufficient clearance and need-to-know; the user must satisfy both before reading the Secret file.",
        "th": "ครบสองเงื่อนไขบังคับ"
      }
    },
    "vocabulary": [
      {
        "en": "MUST",
        "pronunciation_th": "มัสต์",
        "th": "ต้อง"
      },
      {
        "en": "Sufficient",
        "pronunciation_th": "ซะฟิชเชินต์",
        "th": "เพียงพอ"
      },
      {
        "en": "Clearance",
        "pronunciation_th": "เคลียแรนซ์",
        "th": "ระดับอนุญาต"
      }
    ],
    "thinking_guide_th": "MUST = ต้อง — ตรวจคำเชื่อม both และเงื่อนไขบังคับ"
  },
  {
    "id": 1450,
    "dom": 3,
    "difficulty": "easy",
    "question": "What does an identity provider (IdP) do?",
    "options": [
      "Repairs computer screens",
      "Blocks every network connection",
      "Authenticates users and provides identity information to applications",
      "Stores only backup files"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Repairing displays is hardware support rather than an identity-provider function.\nB. Incorrect: An IdP is not a network control that blocks every connection.\nC. Correct: An identity provider authenticates users and supplies trusted identity information or assertions to applications.\nD. Incorrect: Backup storage alone does not perform the authentication and identity-information role of an IdP.",
    "short_explanation_en": "An identity provider authenticates users and supplies trusted identity information or assertions to applications.",
    "question_th": "ผู้ให้บริการตัวตนทำหน้าที่อะไร?",
    "options_th": [
      "ซ่อมหน้าจอ",
      "ปิดทุกการเชื่อมต่อ",
      "ยืนยันตัวตนและส่งข้อมูลตัวตนให้แอป",
      "เก็บเฉพาะไฟล์สำรอง"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับตัวตน\nB. ผิด: ไม่ใช่หน้าที่ IdP\nC. ถูก: เป็นหน้าที่หลักของ IdP\nD. ผิด: เป็นงานสำรองข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "An identity provider authenticates users and supplies trusted identity information or assertions to applications.",
        "th": "เป็นหน้าที่หลักของ IdP"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Repairing displays is hardware support rather than an identity-provider function.",
          "text_th": "ไม่เกี่ยวกับตัวตน"
        },
        {
          "letter": "B",
          "text_en": "An IdP is not a network control that blocks every connection.",
          "text_th": "ไม่ใช่หน้าที่ IdP"
        },
        {
          "letter": "D",
          "text_en": "Backup storage alone does not perform the authentication and identity-information role of an IdP.",
          "text_th": "เป็นงานสำรองข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "An identity provider authenticates users and supplies trusted identity information or assertions to applications.",
        "th": "IdP = ผู้ให้บริการตัวตน"
      }
    },
    "vocabulary": [
      {
        "en": "Provider",
        "pronunciation_th": "โพรไวเดอร์",
        "th": "ผู้ให้บริการ"
      },
      {
        "en": "Application",
        "pronunciation_th": "แอปพลิเคชัน",
        "th": "โปรแกรม"
      }
    ],
    "thinking_guide_th": "คิดถึงบริการที่แอปเชื่อถือเรื่องตัวตน"
  },
  {
    "id": 1451,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which permission is BEST for a user who only reads reports?",
    "options": [
      "Write access",
      "Read-only access",
      "Full administrator access",
      "Delete access"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Write access permits changes that are unnecessary for reading reports.\nB. Correct: Read-only access satisfies the report-reading task without granting unnecessary changes or administrative power.\nC. Incorrect: Full administrative access greatly exceeds the stated read-only duty.\nD. Incorrect: Delete access permits removal of information, which the user does not need for reading.",
    "short_explanation_en": "Read-only access satisfies the report-reading task without granting unnecessary changes or administrative power.",
    "question_th": "สิทธิ์ใดเหมาะที่สุดสำหรับผู้ใช้ที่อ่านรายงานเท่านั้น?",
    "options_th": [
      "สิทธิ์เขียน",
      "สิทธิ์อ่านอย่างเดียว",
      "สิทธิ์ผู้ดูแลเต็มรูปแบบ",
      "สิทธิ์ลบ"
    ],
    "explanation_th": "A. ผิด: ไม่จำเป็นต่อการอ่าน\nB. ถูก: เพียงพอต่อหน้าที่\nC. ผิด: เกินความจำเป็น\nD. ผิด: เกินหน้าที่",
    "explanation_detail": {
      "correct": {
        "en": "Read-only access satisfies the report-reading task without granting unnecessary changes or administrative power.",
        "th": "เพียงพอต่อหน้าที่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Write access permits changes that are unnecessary for reading reports.",
          "text_th": "ไม่จำเป็นต่อการอ่าน"
        },
        {
          "letter": "C",
          "text_en": "Full administrative access greatly exceeds the stated read-only duty.",
          "text_th": "เกินความจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Delete access permits removal of information, which the user does not need for reading.",
          "text_th": "เกินหน้าที่"
        }
      ],
      "exam_tip": {
        "en": "Read-only access satisfies the report-reading task without granting unnecessary changes or administrative power.",
        "th": "Minimum necessary access"
      }
    },
    "vocabulary": [
      {
        "en": "Read-only",
        "pronunciation_th": "รีดโอนลี",
        "th": "อ่านอย่างเดียว"
      },
      {
        "en": "Reports",
        "pronunciation_th": "รีพอร์ตส์",
        "th": "รายงาน"
      }
    ],
    "thinking_guide_th": "ดูว่าหน้าที่ต้องใช้สิทธิ์อะไร"
  },
  {
    "id": 1452,
    "dom": 3,
    "difficulty": "easy",
    "question": "A newly configured application has no access grants. Under a default-deny policy, which statement describes access to its resources?",
    "options": [
      "All users share one account",
      "Everyone receives full access",
      "Passwords are optional",
      "Access is denied unless explicitly allowed"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Sharing one account is unrelated to the default-deny decision rule and weakens accountability.\nB. Incorrect: Giving everyone full access is the opposite of requiring explicit permission.\nC. Incorrect: Whether a password is required is an authentication-policy issue rather than the default access decision.\nD. Correct: Default deny rejects access unless an applicable rule explicitly permits it; without an access grant, the request is denied.",
    "short_explanation_en": "Default deny rejects access unless an applicable rule explicitly permits it; without an access grant, the request is denied.",
    "question_th": "แอปพลิเคชันที่เพิ่งตั้งค่ายังไม่มีการมอบสิทธิ์ ภายใต้นโยบายปฏิเสธโดยค่าเริ่มต้น (Default deny) ข้อความใดอธิบายการเข้าถึงทรัพยากรของแอปพลิเคชันนี้?",
    "options_th": [
      "ทุกคนใช้บัญชีเดียว",
      "ทุกคนได้สิทธิ์เต็ม",
      "รหัสผ่านเป็นทางเลือก",
      "ปฏิเสธการเข้าถึงเว้นแต่ได้รับอนุญาตอย่างชัดเจน"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับหลักการ\nB. ผิด: ตรงข้ามกับหลักการ\nC. ผิด: ไม่ใช่นโยบายสิทธิ์\nD. ถูก: เป็นหลักปฏิเสธเริ่มต้น",
    "explanation_detail": {
      "correct": {
        "en": "Default deny rejects access unless an applicable rule explicitly permits it; without an access grant, the request is denied.",
        "th": "เป็นหลักปฏิเสธเริ่มต้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Sharing one account is unrelated to the default-deny decision rule and weakens accountability.",
          "text_th": "ไม่เกี่ยวกับหลักการ"
        },
        {
          "letter": "B",
          "text_en": "Giving everyone full access is the opposite of requiring explicit permission.",
          "text_th": "ตรงข้ามกับหลักการ"
        },
        {
          "letter": "C",
          "text_en": "Whether a password is required is an authentication-policy issue rather than the default access decision.",
          "text_th": "ไม่ใช่นโยบายสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Default deny rejects access unless an applicable rule explicitly permits it; without an access grant, the request is denied.",
        "th": "Deny unless allowed"
      }
    },
    "vocabulary": [
      {
        "en": "Unless",
        "pronunciation_th": "อันเลส",
        "th": "เว้นแต่"
      },
      {
        "en": "Explicitly",
        "pronunciation_th": "เอ็กซ์พลิซิตลี",
        "th": "อย่างชัดเจน"
      }
    ],
    "thinking_guide_th": "ดูสถานะเมื่อยังไม่มีการอนุญาต"
  },
  {
    "id": 658,
    "dom": 3,
    "question": "A support analyst must read current equipment records to answer customer inquiries. The approved job description does not include changing records, creating accounts or maintaining the application. Which permission set BEST applies least privilege?",
    "options": [
      "Read and modify equipment records, with no account-management permission",
      "Read the required equipment records, without modification or administrative rights",
      "Administer the application using a separate account while handling inquiries",
      "Use an older exported report with no access to the current records"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. These permissions satisfy the confirmed task while excluding unnecessary actions. Least privilege is based on required work, not the broadest convenient role. Option A is incorrect: Removing account administration is useful, but write access still exceeds the stated read-only duty. Option C is incorrect: A separate account does not justify granting administration to someone whose job does not require it. Option D is incorrect: This avoids granting access but fails the legitimate requirement for current equipment information.",
    "short_explanation_en": "Least privilege grants enough access for the actual task while excluding unnecessary actions.",
    "question_th": "นักวิเคราะห์ฝ่ายสนับสนุนต้องอ่านระเบียนอุปกรณ์ปัจจุบันเพื่อตอบลูกค้า หน้าที่ที่อนุมัติไม่รวมการแก้ไขระเบียน สร้างบัญชี หรือดูแลแอปพลิเคชัน ชุดสิทธิ์ใดใช้หลักให้สิทธิ์เท่าที่จำเป็นได้เหมาะสมที่สุด?",
    "options_th": [
      "อ่านและแก้ไขระเบียนอุปกรณ์ได้ แต่ไม่มีสิทธิ์จัดการบัญชี",
      "อ่านระเบียนอุปกรณ์ที่จำเป็นได้ โดยไม่มีสิทธิ์แก้ไขหรือดูแลระบบ",
      "ดูแลแอปพลิเคชันด้วยบัญชีแยกขณะตอบคำถามลูกค้า",
      "ใช้รายงานส่งออกเก่าโดยไม่มีสิทธิ์เข้าถึงระเบียนปัจจุบัน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: สิทธิ์นี้รองรับงานที่ยืนยันแล้วและไม่รวมการกระทำที่ไม่จำเป็น หลักสิทธิ์เท่าที่จำเป็นอิงงานที่ต้องทำ ไม่ใช่บทบาทกว้างที่สุดที่สะดวก\n- ข้อ A ไม่ถูกต้อง: การไม่มีสิทธิ์จัดการบัญชีเป็นประโยชน์ แต่สิทธิ์แก้ไขยังเกินหน้าที่ที่ต้องอ่านเท่านั้น\n- ข้อ C ไม่ถูกต้อง: การใช้บัญชีแยกไม่ได้เป็นเหตุผลให้สิทธิ์ดูแลระบบแก่ผู้ที่ไม่ต้องใช้ตามหน้าที่\n- ข้อ D ไม่ถูกต้อง: วิธีนี้ไม่ให้สิทธิ์เข้าถึง แต่ไม่ตอบสนองความต้องการข้อมูลอุปกรณ์ปัจจุบันที่ชอบด้วยหน้าที่",
    "explanation_detail": {
      "correct": {
        "en": "These permissions satisfy the confirmed task while excluding unnecessary actions. Least privilege is based on required work, not the broadest convenient role.",
        "th": "สิทธิ์นี้รองรับงานที่ยืนยันแล้วและไม่รวมการกระทำที่ไม่จำเป็น หลักสิทธิ์เท่าที่จำเป็นอิงงานที่ต้องทำ ไม่ใช่บทบาทกว้างที่สุดที่สะดวก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing account administration is useful, but write access still exceeds the stated read-only duty.",
          "text_th": "การไม่มีสิทธิ์จัดการบัญชีเป็นประโยชน์ แต่สิทธิ์แก้ไขยังเกินหน้าที่ที่ต้องอ่านเท่านั้น"
        },
        {
          "letter": "C",
          "text_en": "A separate account does not justify granting administration to someone whose job does not require it.",
          "text_th": "การใช้บัญชีแยกไม่ได้เป็นเหตุผลให้สิทธิ์ดูแลระบบแก่ผู้ที่ไม่ต้องใช้ตามหน้าที่"
        },
        {
          "letter": "D",
          "text_en": "This avoids granting access but fails the legitimate requirement for current equipment information.",
          "text_th": "วิธีนี้ไม่ให้สิทธิ์เข้าถึง แต่ไม่ตอบสนองความต้องการข้อมูลอุปกรณ์ปัจจุบันที่ชอบด้วยหน้าที่"
        }
      ]
    }
  },
  {
    "id": 1453,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which action BEST demonstrates separation of duties?",
    "options": [
      "All employees receive administrator rights",
      "Everyone uses one account",
      "One employee requests and approves payment",
      "One employee requests payment and another approves it"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Giving all employees administrative rights grants excess authority rather than separating sensitive duties.\nB. Incorrect: One shared account obscures individual accountability and does not enforce independent approval.\nC. Incorrect: Letting one person request and approve a payment combines the conflicting authorities.\nD. Correct: Having one employee request payment and another authorized person approve it separates sensitive responsibilities.",
    "short_explanation_en": "Having one employee request payment and another authorized person approve it separates sensitive responsibilities.",
    "question_th": "การกระทำใดแสดงหลักแบ่งแยกหน้าที่ได้ดีที่สุด?",
    "options_th": [
      "ทุกคนได้สิทธิ์ผู้ดูแล",
      "ทุกคนใช้บัญชีเดียว",
      "คนเดียวร้องขอและอนุมัติ",
      "คนหนึ่งร้องขอการจ่ายเงิน อีกคนอนุมัติ"
    ],
    "explanation_th": "A. ผิด: ให้สิทธิ์เกินจำเป็น\nB. ผิด: ตรวจสอบผู้กระทำไม่ได้\nC. ผิด: รวมอำนาจไว้คนเดียว\nD. ถูก: แยกอำนาจสำคัญ",
    "explanation_detail": {
      "correct": {
        "en": "Having one employee request payment and another authorized person approve it separates sensitive responsibilities.",
        "th": "แยกอำนาจสำคัญ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Giving all employees administrative rights grants excess authority rather than separating sensitive duties.",
          "text_th": "ให้สิทธิ์เกินจำเป็น"
        },
        {
          "letter": "B",
          "text_en": "One shared account obscures individual accountability and does not enforce independent approval.",
          "text_th": "ตรวจสอบผู้กระทำไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Letting one person request and approve a payment combines the conflicting authorities.",
          "text_th": "รวมอำนาจไว้คนเดียว"
        }
      ],
      "exam_tip": {
        "en": "Having one employee request payment and another authorized person approve it separates sensitive responsibilities.",
        "th": "SoD = แยกอำนาจ"
      }
    },
    "vocabulary": [
      {
        "en": "Payment",
        "pronunciation_th": "เพย์เมนต์",
        "th": "การจ่ายเงิน"
      },
      {
        "en": "Approve",
        "pronunciation_th": "อะพรูฟ",
        "th": "อนุมัติ"
      }
    ],
    "thinking_guide_th": "ดูว่าใครมีอำนาจในแต่ละขั้นตอน"
  },
  {
    "id": 1454,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is collusion?",
    "options": [
      "A system creates a backup",
      "A user changes a password",
      "A manager reviews access",
      "Two or more people cooperate to commit wrongdoing"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Creating a backup is a recovery activity rather than cooperation to commit wrongdoing.\nB. Incorrect: Changing a password is an ordinary credential-management action, not collusion by itself.\nC. Incorrect: A manager reviewing access performs oversight rather than collusion.\nD. Correct: Collusion is cooperation by two or more people to commit wrongdoing, potentially bypassing controls such as independent approval.",
    "short_explanation_en": "Collusion is cooperation by two or more people to commit wrongdoing, potentially bypassing controls such as independent approval.",
    "question_th": "การสมรู้ร่วมคิดคืออะไร?",
    "options_th": [
      "ระบบสร้างข้อมูลสำรอง",
      "ผู้ใช้เปลี่ยนรหัสผ่าน",
      "ผู้จัดการทบทวนสิทธิ์",
      "คนสองคนขึ้นไปร่วมกันกระทำผิด"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การสมรู้ร่วมคิด\nB. ผิด: เป็นกิจกรรมปกติ\nC. ผิด: เป็นมาตรการควบคุม\nD. ถูก: เป็นการร่วมมือเพื่อทำผิด",
    "explanation_detail": {
      "correct": {
        "en": "Collusion is cooperation by two or more people to commit wrongdoing, potentially bypassing controls such as independent approval.",
        "th": "เป็นการร่วมมือเพื่อทำผิด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Creating a backup is a recovery activity rather than cooperation to commit wrongdoing.",
          "text_th": "ไม่ใช่การสมรู้ร่วมคิด"
        },
        {
          "letter": "B",
          "text_en": "Changing a password is an ordinary credential-management action, not collusion by itself.",
          "text_th": "เป็นกิจกรรมปกติ"
        },
        {
          "letter": "C",
          "text_en": "A manager reviewing access performs oversight rather than collusion.",
          "text_th": "เป็นมาตรการควบคุม"
        }
      ],
      "exam_tip": {
        "en": "Collusion is cooperation by two or more people to commit wrongdoing, potentially bypassing controls such as independent approval.",
        "th": "Collusion = สมรู้ร่วมคิด"
      }
    },
    "vocabulary": [
      {
        "en": "Cooperate",
        "pronunciation_th": "โคออพเพอเรต",
        "th": "ร่วมมือ"
      },
      {
        "en": "Wrongdoing",
        "pronunciation_th": "รองดูอิง",
        "th": "การกระทำผิด"
      }
    ],
    "thinking_guide_th": "คิดถึงการร่วมมือที่มีเจตนาผิด"
  },
  {
    "id": 659,
    "dom": 3,
    "question": "A purchasing bot creates supplier-account change requests. Its identity can also approve those same requests, so a faulty bot action could change payment details without another decision maker. Policy requires independent approval of each change. Which adjustment BEST enforces that requirement?",
    "options": [
      "Keep both permissions and send the bot's daily activity report to its owner",
      "Require two credentials for the bot while keeping both request and approval permissions",
      "Remove the bot's approval right, retain its request right, and assign approval outside its control",
      "Put request and approval in separate roles but assign both roles to the bot"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Removing the bot's approval right and separating approval from its control enforces independence. A second identity that the bot can control would not establish this separation. Option A is incorrect: Logging supports oversight after actions, but does not require an independent approval before the change. Option B is incorrect: Changing authentication does not separate the conflicting authorizations held by the same identity. Option D is incorrect: Two role names do not enforce independence when the same identity retains both effective permissions.",
    "short_explanation_en": "SoD separates conflicting effective permissions, including those granted to bots.",
    "question_th": "บอตจัดซื้อสร้างคำขอเปลี่ยนบัญชีผู้ขาย ตัวตนของบอตยังอนุมัติคำขอเดียวกันได้ จึงอาจเปลี่ยนรายละเอียดชำระเงินจากการทำงานผิดพลาดโดยไม่มีผู้ตัดสินใจอื่น นโยบายกำหนดให้ทุกการเปลี่ยนแปลงได้รับการอนุมัติอย่างอิสระ การปรับใดบังคับใช้ข้อกำหนดนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "คงสิทธิ์ทั้งสอง และส่งรายงานกิจกรรมรายวันให้ผู้รับผิดชอบบอต",
      "ให้บอตใช้สิ่งรับรองสองรายการ โดยคงสิทธิ์ร้องขอและอนุมัติทั้งคู่",
      "ถอนสิทธิ์อนุมัติของบอต คงสิทธิ์ร้องขอ และกำหนดผู้อนุมัติที่มีอำนาจนอกการควบคุมของบอต",
      "แยกสิทธิ์ร้องขอกับอนุมัติเป็นคนละบทบาท แต่กำหนดทั้งสองให้บอต"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การถอนสิทธิ์อนุมัติของบอตและแยกการอนุมัติออกจากการควบคุมของบอตบังคับให้เป็นอิสระ ตัวตนที่สองที่บอตควบคุมได้ไม่สร้างการแยกดังกล่าว\n- ข้อ A ไม่ถูกต้อง: การบันทึกช่วยกำกับภายหลัง แต่ไม่ได้บังคับให้มีการอนุมัติอิสระก่อนเปลี่ยนแปลง\n- ข้อ B ไม่ถูกต้อง: การเปลี่ยนการยืนยันตัวตนไม่ได้แยกสิทธิ์ที่ขัดกันซึ่งอยู่ในตัวตนเดียว\n- ข้อ D ไม่ถูกต้อง: ชื่อบทบาทสองชื่อไม่ได้สร้างความเป็นอิสระ เมื่อตัวตนเดียวยังมีสิทธิ์ทั้งสองจริง",
    "explanation_detail": {
      "correct": {
        "en": "Removing the bot's approval right and separating approval from its control enforces independence. A second identity that the bot can control would not establish this separation.",
        "th": "การถอนสิทธิ์อนุมัติของบอตและแยกการอนุมัติออกจากการควบคุมของบอตบังคับให้เป็นอิสระ ตัวตนที่สองที่บอตควบคุมได้ไม่สร้างการแยกดังกล่าว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Logging supports oversight after actions, but does not require an independent approval before the change.",
          "text_th": "การบันทึกช่วยกำกับภายหลัง แต่ไม่ได้บังคับให้มีการอนุมัติอิสระก่อนเปลี่ยนแปลง"
        },
        {
          "letter": "B",
          "text_en": "Changing authentication does not separate the conflicting authorizations held by the same identity.",
          "text_th": "การเปลี่ยนการยืนยันตัวตนไม่ได้แยกสิทธิ์ที่ขัดกันซึ่งอยู่ในตัวตนเดียว"
        },
        {
          "letter": "D",
          "text_en": "Two role names do not enforce independence when the same identity retains both effective permissions.",
          "text_th": "ชื่อบทบาทสองชื่อไม่ได้สร้างความเป็นอิสระ เมื่อตัวตนเดียวยังมีสิทธิ์ทั้งสองจริง"
        }
      ]
    }
  },
  {
    "id": 1455,
    "dom": 3,
    "difficulty": "easy",
    "question": "In DAC, who typically decides access to a resource?",
    "options": [
      "Every visitor",
      "A security label alone",
      "The network cable vendor",
      "The resource owner"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Visitors do not automatically have authority to decide resource permissions.\nB. Incorrect: Centrally enforced security labels characterize mandatory policy rather than owner discretion in DAC.\nC. Incorrect: A cable vendor has no inherent authority over access to an unrelated resource.\nD. Correct: In discretionary access control, the resource owner typically decides sharing and permissions within applicable policy limits.",
    "short_explanation_en": "In discretionary access control, the resource owner typically decides sharing and permissions within applicable policy limits.",
    "question_th": "ใน DAC ใครมักเป็นผู้กำหนดสิทธิ์ทรัพยากร?",
    "options_th": [
      "ผู้มาติดต่อทุกคน",
      "ป้ายกำกับความปลอดภัยเพียงอย่างเดียว",
      "ผู้ขายสายเครือข่าย",
      "เจ้าของทรัพยากร"
    ],
    "explanation_th": "A. ผิด: ไม่ได้มีอำนาจโดยอัตโนมัติ\nB. ผิด: เป็นแนวคิดที่เกี่ยวกับ MAC\nC. ผิด: ไม่เกี่ยวกับสิทธิ์\nD. ถูก: เจ้าของใช้ดุลยพินิจมอบสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "In discretionary access control, the resource owner typically decides sharing and permissions within applicable policy limits.",
        "th": "เจ้าของใช้ดุลยพินิจมอบสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Visitors do not automatically have authority to decide resource permissions.",
          "text_th": "ไม่ได้มีอำนาจโดยอัตโนมัติ"
        },
        {
          "letter": "B",
          "text_en": "Centrally enforced security labels characterize mandatory policy rather than owner discretion in DAC.",
          "text_th": "เป็นแนวคิดที่เกี่ยวกับ MAC"
        },
        {
          "letter": "C",
          "text_en": "A cable vendor has no inherent authority over access to an unrelated resource.",
          "text_th": "ไม่เกี่ยวกับสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "In discretionary access control, the resource owner typically decides sharing and permissions within applicable policy limits.",
        "th": "DAC = owner decides"
      }
    },
    "vocabulary": [
      {
        "en": "Resource",
        "pronunciation_th": "รีซอร์ส",
        "th": "ทรัพยากร"
      },
      {
        "en": "Owner",
        "pronunciation_th": "โอนเนอร์",
        "th": "เจ้าของ"
      }
    ],
    "thinking_guide_th": "คิดถึงผู้มีอำนาจตัดสินใจ"
  },
  {
    "id": 1456,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which model uses centrally enforced security classifications and clearances?",
    "options": [
      "ABAC",
      "MAC",
      "RBAC",
      "DAC"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: ABAC broadly evaluates policy attributes and can implement classification rules, but MAC specifically names the mandatory classification-and-clearance model asked about.\nB. Correct: Mandatory access control (MAC) uses centrally enforced policy with security classifications and clearances that owners cannot freely override.\nC. Incorrect: RBAC assigns permissions through job roles rather than the stated classification-and-clearance model.\nD. Incorrect: DAC emphasizes owner discretion rather than mandatory central classification policy.",
    "short_explanation_en": "Mandatory access control (MAC) uses centrally enforced policy with security classifications and clearances that owners cannot freely override.",
    "question_th": "โมเดลใดใช้ระดับชั้นความลับและระดับอนุญาตที่บังคับจากส่วนกลาง?",
    "options_th": [
      "การควบคุมตามคุณลักษณะ",
      "การควบคุมแบบบังคับ",
      "การควบคุมตามบทบาท",
      "การควบคุมตามดุลยพินิจ"
    ],
    "explanation_th": "A. ผิด: อิงคุณลักษณะทั่วไป\nB. ถูก: ใช้นโยบายบังคับตามระดับ\nC. ผิด: อิงหน้าที่งาน\nD. ผิด: เจ้าของกำหนดสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Mandatory access control (MAC) uses centrally enforced policy with security classifications and clearances that owners cannot freely override.",
        "th": "ใช้นโยบายบังคับตามระดับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ABAC broadly evaluates policy attributes and can implement classification rules, but MAC specifically names the mandatory classification-and-clearance model asked about.",
          "text_th": "อิงคุณลักษณะทั่วไป"
        },
        {
          "letter": "C",
          "text_en": "RBAC assigns permissions through job roles rather than the stated classification-and-clearance model.",
          "text_th": "อิงหน้าที่งาน"
        },
        {
          "letter": "D",
          "text_en": "DAC emphasizes owner discretion rather than mandatory central classification policy.",
          "text_th": "เจ้าของกำหนดสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Mandatory access control (MAC) uses centrally enforced policy with security classifications and clearances that owners cannot freely override.",
        "th": "MAC = mandatory labels"
      }
    },
    "vocabulary": [
      {
        "en": "Clearance",
        "pronunciation_th": "เคลียแรนซ์",
        "th": "ระดับอนุญาต"
      },
      {
        "en": "Classification",
        "pronunciation_th": "คลาสซิฟิเคชัน",
        "th": "ระดับชั้นความลับ"
      }
    ],
    "thinking_guide_th": "มองหาการบังคับจากส่วนกลาง"
  },
  {
    "id": 1457,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which model assigns permissions based on job roles?",
    "options": [
      "RBAC",
      "ABAC",
      "MAC",
      "DAC"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Role-based access control (RBAC) assigns permissions through roles associated with job functions.\nB. Incorrect: ABAC evaluates attributes and conditions rather than specifically naming the job-role model.\nC. Incorrect: MAC focuses on mandatory classification policy rather than grouping permissions by job role.\nD. Incorrect: DAC gives owners discretion over sharing rather than defining job-role permission assignments.",
    "short_explanation_en": "Role-based access control (RBAC) assigns permissions through roles associated with job functions.",
    "question_th": "โมเดลใดกำหนดสิทธิ์ตามบทบาทงาน?",
    "options_th": [
      "การควบคุมตามบทบาท",
      "การควบคุมตามคุณลักษณะ",
      "การควบคุมแบบบังคับ",
      "การควบคุมตามดุลยพินิจ"
    ],
    "explanation_th": "A. ถูก: ใช้บทบาทเป็นฐานกำหนดสิทธิ์\nB. ผิด: ประเมินคุณลักษณะตามนโยบาย\nC. ผิด: อิงนโยบายบังคับและระดับชั้น\nD. ผิด: อิงเจ้าของ",
    "explanation_detail": {
      "correct": {
        "en": "Role-based access control (RBAC) assigns permissions through roles associated with job functions.",
        "th": "ใช้บทบาทเป็นฐานกำหนดสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "ABAC evaluates attributes and conditions rather than specifically naming the job-role model.",
          "text_th": "ประเมินคุณลักษณะตามนโยบาย"
        },
        {
          "letter": "C",
          "text_en": "MAC focuses on mandatory classification policy rather than grouping permissions by job role.",
          "text_th": "อิงนโยบายบังคับและระดับชั้น"
        },
        {
          "letter": "D",
          "text_en": "DAC gives owners discretion over sharing rather than defining job-role permission assignments.",
          "text_th": "อิงเจ้าของ"
        }
      ],
      "exam_tip": {
        "en": "Role-based access control (RBAC) assigns permissions through roles associated with job functions.",
        "th": "RBAC = role"
      }
    },
    "vocabulary": [
      {
        "en": "Assigns",
        "pronunciation_th": "อะไซน์ส",
        "th": "กำหนด"
      },
      {
        "en": "Job role",
        "pronunciation_th": "จ็อบ โรล",
        "th": "บทบาทงาน"
      }
    ],
    "thinking_guide_th": "สังเกตฐานที่ใช้กำหนดสิทธิ์"
  },
  {
    "id": 1407,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Before issuing credentials to a new external user, what is the INITIAL identity assurance step?",
    "options": [
      "Review access logs next month",
      "Verify the claimed identity using approved evidence",
      "Assign administrator permissions",
      "Revoke an unrelated account"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A review next month is retrospective and does not verify identity before credentials are issued.\nB. Correct: Verify the claimed identity with approved evidence as the initial identity-assurance step before issuing credentials.\nC. Incorrect: Administrator permissions are an access grant, not identity proofing, and are not justified here.\nD. Incorrect: Revoking an unrelated account does not verify the new external user's identity.",
    "short_explanation_en": "Verify the claimed identity with approved evidence as the initial identity-assurance step before issuing credentials.",
    "question_th": "ก่อนออกข้อมูลรับรองให้ผู้ใช้ภายนอกใหม่ ขั้นตอนเริ่มต้นเพื่อสร้างความเชื่อมั่นในตัวตนคืออะไร?",
    "options_th": [
      "ทบทวนบันทึกเดือนหน้า",
      "ตรวจสอบตัวตนที่กล่าวอ้างด้วยหลักฐานที่อนุมัติ",
      "มอบสิทธิ์ผู้ดูแล",
      "เพิกถอนบัญชีที่ไม่เกี่ยวข้อง"
    ],
    "explanation_th": "A. ผิด: เป็นการตรวจย้อนหลัง\nB. ถูก: พิสูจน์ตัวตนก่อนออกข้อมูลรับรอง\nC. ผิด: ไม่ใช่การพิสูจน์ตัวตน\nD. ผิด: ไม่เกี่ยวข้องกับผู้ใช้ใหม่",
    "explanation_detail": {
      "correct": {
        "en": "Verify the claimed identity with approved evidence as the initial identity-assurance step before issuing credentials.",
        "th": "พิสูจน์ตัวตนก่อนออกข้อมูลรับรอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A review next month is retrospective and does not verify identity before credentials are issued.",
          "text_th": "เป็นการตรวจย้อนหลัง"
        },
        {
          "letter": "C",
          "text_en": "Administrator permissions are an access grant, not identity proofing, and are not justified here.",
          "text_th": "ไม่ใช่การพิสูจน์ตัวตน"
        },
        {
          "letter": "D",
          "text_en": "Revoking an unrelated account does not verify the new external user's identity.",
          "text_th": "ไม่เกี่ยวข้องกับผู้ใช้ใหม่"
        }
      ],
      "exam_tip": {
        "en": "Verify the claimed identity with approved evidence as the initial identity-assurance step before issuing credentials.",
        "th": "พิสูจน์ตัวตนก่อนออกข้อมูลรับรอง"
      }
    },
    "vocabulary": [
      {
        "en": "INITIAL",
        "pronunciation_th": "อินิชเชิล",
        "th": "เริ่มต้น"
      },
      {
        "en": "Assurance",
        "pronunciation_th": "อะชัวแรนซ์",
        "th": "ความเชื่อมั่น"
      },
      {
        "en": "Evidence",
        "pronunciation_th": "เอวิเดนซ์",
        "th": "หลักฐาน"
      }
    ],
    "thinking_guide_th": "INITIAL = เริ่มต้น — แยกการพิสูจน์ตัวตนออกจากการให้สิทธิ์"
  },
  {
    "id": 1458,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which model evaluates user, device and time attributes?",
    "options": [
      "RBAC based only on job roles",
      "MAC based only on security labels",
      "ABAC",
      "DAC"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A role-only RBAC decision does not directly express all the stated device and time attributes.\nB. Incorrect: A label-only MAC decision does not express the full combination of user, device and time attributes specified.\nC. Correct: ABAC evaluates attributes of users, resources and context, including device status and access time.\nD. Incorrect: Owner discretion alone does not describe evaluating all of the stated policy attributes.",
    "short_explanation_en": "ABAC evaluates attributes of users, resources and context, including device status and access time.",
    "question_th": "โมเดลใดประเมินคุณลักษณะผู้ใช้ อุปกรณ์ และเวลา?",
    "options_th": [
      "การควบคุมตามบทบาทงานเท่านั้น",
      "การควบคุมแบบบังคับตามป้ายกำกับเท่านั้น",
      "การควบคุมตามคุณลักษณะ",
      "การควบคุมตามดุลยพินิจ"
    ],
    "explanation_th": "A. ผิด: ไม่ครอบคลุมเงื่อนไขทั้งหมด\nB. ผิด: ไม่ครอบคลุมคุณลักษณะที่ระบุ\nC. ถูก: ประเมินคุณลักษณะหลายประเภท\nD. ผิด: อิงเจ้าของ",
    "explanation_detail": {
      "correct": {
        "en": "ABAC evaluates attributes of users, resources and context, including device status and access time.",
        "th": "ประเมินคุณลักษณะหลายประเภท"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A role-only RBAC decision does not directly express all the stated device and time attributes.",
          "text_th": "ไม่ครอบคลุมเงื่อนไขทั้งหมด"
        },
        {
          "letter": "B",
          "text_en": "A label-only MAC decision does not express the full combination of user, device and time attributes specified.",
          "text_th": "ไม่ครอบคลุมคุณลักษณะที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Owner discretion alone does not describe evaluating all of the stated policy attributes.",
          "text_th": "อิงเจ้าของ"
        }
      ],
      "exam_tip": {
        "en": "ABAC evaluates attributes of users, resources and context, including device status and access time.",
        "th": "ABAC = attributes"
      }
    },
    "vocabulary": [
      {
        "en": "Evaluate",
        "pronunciation_th": "อิแวลยูเอต",
        "th": "ประเมิน"
      },
      {
        "en": "Attribute",
        "pronunciation_th": "แอตทริบิวต์",
        "th": "คุณลักษณะ"
      }
    ],
    "thinking_guide_th": "ดูเงื่อนไขที่ระบบประเมิน"
  },
  {
    "id": 1459,
    "dom": 3,
    "difficulty": "easy",
    "question": "What does an access control list (ACL) specify?",
    "options": [
      "The employee's salary",
      "Who or what has specified access permissions",
      "The price of a computer",
      "The backup file size"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An employee salary is business data rather than an access permission entry.\nB. Correct: An ACL specifies which subjects, such as users or groups, have particular allowed or denied operations on a resource.\nC. Incorrect: A computer's price is procurement information rather than access-control data.\nD. Incorrect: A backup file's size is a storage property rather than a list of access permissions.",
    "short_explanation_en": "An ACL specifies which subjects, such as users or groups, have particular allowed or denied operations on a resource.",
    "question_th": "รายการควบคุมการเข้าถึงระบุอะไร?",
    "options_th": [
      "เงินเดือนพนักงาน",
      "ใครหรือสิ่งใดมีสิทธิ์ที่ระบุ",
      "ราคาคอมพิวเตอร์",
      "ขนาดไฟล์สำรอง"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่หน้าที่ ACL\nB. ถูก: รายการกำหนดการอนุญาตหรือปฏิเสธ\nC. ผิด: ไม่เกี่ยวกับสิทธิ์\nD. ผิด: ไม่ใช่ข้อมูลสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "An ACL specifies which subjects, such as users or groups, have particular allowed or denied operations on a resource.",
        "th": "รายการกำหนดการอนุญาตหรือปฏิเสธ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An employee salary is business data rather than an access permission entry.",
          "text_th": "ไม่ใช่หน้าที่ ACL"
        },
        {
          "letter": "C",
          "text_en": "A computer's price is procurement information rather than access-control data.",
          "text_th": "ไม่เกี่ยวกับสิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "A backup file's size is a storage property rather than a list of access permissions.",
          "text_th": "ไม่ใช่ข้อมูลสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "An ACL specifies which subjects, such as users or groups, have particular allowed or denied operations on a resource.",
        "th": "ACL = รายการควบคุมสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Specify",
        "pronunciation_th": "สเปซิไฟ",
        "th": "ระบุ"
      },
      {
        "en": "List",
        "pronunciation_th": "ลิสต์",
        "th": "รายการ"
      }
    ],
    "thinking_guide_th": "คิดถึงรายการสิทธิ์"
  },
  {
    "id": 660,
    "dom": 3,
    "question": "A software team requires one person to submit a release and a different authorized person to approve it. Permissions prevent either person from completing both steps alone. A manager states that this design makes a malicious release impossible. Which response is MOST accurate?",
    "options": [
      "It reduces unilateral abuse, but collusion or other control failures can still permit harm",
      "It removes malicious-release risk because two different people must participate",
      "It only counts as separation of duties when a third person performs another approval",
      "It adds no security value because authorized users can still make mistakes"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. SoD limits a single person's control over sensitive steps. It does not guarantee that participants cannot collude or that every supporting control will work. Option B is incorrect: Different participants reduce unilateral abuse, but the number of people is not a guarantee against collusion. Option C is incorrect: There is no universal three-person requirement; the relevant issue is separation of incompatible duties in the stated workflow. Option D is incorrect: Residual risk does not mean the control has no value; preventing one person from controlling both steps is a meaningful reduction.",
    "short_explanation_en": "SoD reduces unilateral abuse; it does not eliminate collusion or all other risks.",
    "question_th": "ทีมซอฟต์แวร์กำหนดให้คนหนึ่งส่งคำขอเผยแพร่ และอีกคนที่ได้รับอนุญาตเป็นผู้อนุมัติ สิทธิ์ป้องกันไม่ให้คนใดทำครบสองขั้นตอนโดยลำพัง ผู้จัดการกล่าวว่าการออกแบบนี้ทำให้การเผยแพร่ที่ประสงค์ร้ายเป็นไปไม่ได้ คำตอบใดถูกต้องที่สุด?",
    "options_th": [
      "ช่วยลดการกระทำมิชอบโดยลำพัง แต่การสมรู้ร่วมคิดหรือมาตรการอื่นล้มเหลวยังอาจก่อความเสียหาย",
      "กำจัดความเสี่ยงการเผยแพร่ที่ประสงค์ร้าย เพราะต้องมีคนสองคน",
      "จะถือเป็นการแบ่งแยกหน้าที่ได้ก็ต่อเมื่อมีคนที่สามอนุมัติอีกครั้ง",
      "ไม่เพิ่มประโยชน์ด้านความปลอดภัย เพราะผู้มีสิทธิ์ยังทำผิดพลาดได้"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: SoD จำกัดการควบคุมขั้นตอนสำคัญโดยคนเดียว แต่ไม่ได้รับประกันว่าผู้เกี่ยวข้องจะไม่สมรู้ร่วมคิด หรือมาตรการสนับสนุนทุกอย่างจะทำงานสำเร็จ\n- ข้อ B ไม่ถูกต้อง: ผู้เกี่ยวข้องต่างคนช่วยลดการกระทำโดยลำพัง แต่จำนวนคนไม่ได้รับประกันการป้องกันการสมรู้ร่วมคิด\n- ข้อ C ไม่ถูกต้อง: ไม่มีข้อกำหนดสากลว่าต้องมีสามคน ประเด็นคือการแยกหน้าที่ที่ขัดกันในกระบวนการที่ระบุ\n- ข้อ D ไม่ถูกต้อง: การมีความเสี่ยงหลงเหลือไม่ได้แปลว่ามาตรการไร้ประโยชน์ การป้องกันคนเดียวควบคุมสองขั้นตอนลดความเสี่ยงได้จริง",
    "explanation_detail": {
      "correct": {
        "en": "SoD limits a single person's control over sensitive steps. It does not guarantee that participants cannot collude or that every supporting control will work.",
        "th": "SoD จำกัดการควบคุมขั้นตอนสำคัญโดยคนเดียว แต่ไม่ได้รับประกันว่าผู้เกี่ยวข้องจะไม่สมรู้ร่วมคิด หรือมาตรการสนับสนุนทุกอย่างจะทำงานสำเร็จ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Different participants reduce unilateral abuse, but the number of people is not a guarantee against collusion.",
          "text_th": "ผู้เกี่ยวข้องต่างคนช่วยลดการกระทำโดยลำพัง แต่จำนวนคนไม่ได้รับประกันการป้องกันการสมรู้ร่วมคิด"
        },
        {
          "letter": "C",
          "text_en": "There is no universal three-person requirement; the relevant issue is separation of incompatible duties in the stated workflow.",
          "text_th": "ไม่มีข้อกำหนดสากลว่าต้องมีสามคน ประเด็นคือการแยกหน้าที่ที่ขัดกันในกระบวนการที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Residual risk does not mean the control has no value; preventing one person from controlling both steps is a meaningful reduction.",
          "text_th": "การมีความเสี่ยงหลงเหลือไม่ได้แปลว่ามาตรการไร้ประโยชน์ การป้องกันคนเดียวควบคุมสองขั้นตอนลดความเสี่ยงได้จริง"
        }
      ]
    }
  },
  {
    "id": 1460,
    "dom": 3,
    "difficulty": "easy",
    "question": "A user receives read access only through Group A. What happens when the user is removed from Group A?",
    "options": [
      "The user becomes an administrator",
      "The user loses that read access",
      "All other members lose access",
      "The user gains write access"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Removing group membership does not grant administrative privileges.\nB. Correct: Because Group A is the only source of the read grant, removing this user from it removes that read access.\nC. Incorrect: Removing one member does not remove the group's permissions from other members.\nD. Incorrect: No write permission is granted by removing the user from a read-granting group.",
    "short_explanation_en": "Because Group A is the only source of the read grant, removing this user from it removes that read access.",
    "question_th": "ผู้ใช้ได้สิทธิ์อ่านผ่านกลุ่ม A เท่านั้น จะเกิดอะไรขึ้นเมื่อถูกนำออกจากกลุ่ม A?",
    "options_th": [
      "ผู้ใช้กลายเป็นผู้ดูแล",
      "ผู้ใช้สูญเสียสิทธิ์อ่านนั้น",
      "สมาชิกคนอื่นทั้งหมดสูญเสียสิทธิ์",
      "ผู้ใช้ได้สิทธิ์เขียน"
    ],
    "explanation_th": "A. ผิด: ไม่มีการยกระดับสิทธิ์\nB. ถูก: ไม่มีแหล่งสิทธิ์อื่น\nC. ผิด: การนำผู้ใช้คนเดียวออกไม่เปลี่ยนสิทธิ์คนอื่น\nD. ผิด: ไม่มีการมอบสิทธิ์ใหม่",
    "explanation_detail": {
      "correct": {
        "en": "Because Group A is the only source of the read grant, removing this user from it removes that read access.",
        "th": "ไม่มีแหล่งสิทธิ์อื่น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing group membership does not grant administrative privileges.",
          "text_th": "ไม่มีการยกระดับสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Removing one member does not remove the group's permissions from other members.",
          "text_th": "การนำผู้ใช้คนเดียวออกไม่เปลี่ยนสิทธิ์คนอื่น"
        },
        {
          "letter": "D",
          "text_en": "No write permission is granted by removing the user from a read-granting group.",
          "text_th": "ไม่มีการมอบสิทธิ์ใหม่"
        }
      ],
      "exam_tip": {
        "en": "Because Group A is the only source of the read grant, removing this user from it removes that read access.",
        "th": "Group membership affects access"
      }
    },
    "vocabulary": [
      {
        "en": "Removed",
        "pronunciation_th": "รีมูฟด์",
        "th": "ถูกนำออก"
      },
      {
        "en": "Loses",
        "pronunciation_th": "ลูซิส",
        "th": "สูญเสีย"
      }
    ],
    "thinking_guide_th": "ดูแหล่งที่มาของสิทธิ์"
  },
  {
    "id": 1461,
    "dom": 3,
    "difficulty": "easy",
    "question": "What is just-in-time (JIT) access?",
    "options": [
      "Access without approval or policy",
      "A shared password",
      "Access granted for a limited period when needed",
      "Permanent administrator access for everyone"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: JIT access still operates under appropriate policy and authorization; it does not mean access without approval.\nB. Incorrect: A shared password does not itself limit access duration or make it just-in-time.\nC. Correct: JIT access grants needed privileges for a limited period, reducing standing access when those privileges are not needed.\nD. Incorrect: Permanent administrator access for everyone is the opposite of time-limited, need-based access.",
    "short_explanation_en": "JIT access grants needed privileges for a limited period, reducing standing access when those privileges are not needed.",
    "question_th": "การให้สิทธิ์เมื่อจำเป็นคืออะไร?",
    "options_th": [
      "สิทธิ์โดยไม่มีการอนุมัติหรือนโยบาย",
      "รหัสผ่านร่วมกัน",
      "สิทธิ์ที่มอบในเวลาจำกัดเมื่อจำเป็น",
      "สิทธิ์ผู้ดูแลถาวรสำหรับทุกคน"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่หลัก JIT\nB. ผิด: ไม่ใช่การจำกัดเวลา\nC. ถูก: ลดสิทธิ์ที่คงอยู่ตลอดเวลา\nD. ผิด: ตรงข้ามกับ JIT",
    "explanation_detail": {
      "correct": {
        "en": "JIT access grants needed privileges for a limited period, reducing standing access when those privileges are not needed.",
        "th": "ลดสิทธิ์ที่คงอยู่ตลอดเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "JIT access still operates under appropriate policy and authorization; it does not mean access without approval.",
          "text_th": "ไม่ใช่หลัก JIT"
        },
        {
          "letter": "B",
          "text_en": "A shared password does not itself limit access duration or make it just-in-time.",
          "text_th": "ไม่ใช่การจำกัดเวลา"
        },
        {
          "letter": "D",
          "text_en": "Permanent administrator access for everyone is the opposite of time-limited, need-based access.",
          "text_th": "ตรงข้ามกับ JIT"
        }
      ],
      "exam_tip": {
        "en": "JIT access grants needed privileges for a limited period, reducing standing access when those privileges are not needed.",
        "th": "JIT = needed time only"
      }
    },
    "vocabulary": [
      {
        "en": "Limited",
        "pronunciation_th": "ลิมิเต็ด",
        "th": "จำกัด"
      },
      {
        "en": "Period",
        "pronunciation_th": "พีเรียด",
        "th": "ช่วงเวลา"
      }
    ],
    "thinking_guide_th": "คิดถึงระยะเวลาที่จำเป็น"
  },
  {
    "id": 1462,
    "dom": 3,
    "difficulty": "easy",
    "question": "A policy allows only compliant devices. Which device MUST be denied?",
    "options": [
      "A non-compliant device",
      "A compliant tablet",
      "A compliant laptop",
      "A compliant phone"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A noncompliant device fails the explicit compliant-devices-only requirement and must be denied.\nB. Incorrect: A compliant tablet meets the stated device requirement, so its device type alone is not a mandatory reason to deny it.\nC. Incorrect: A compliant laptop meets the stated device requirement, so the policy does not require its denial on that basis.\nD. Incorrect: A compliant phone meets the stated device requirement; being a phone alone does not violate it.",
    "short_explanation_en": "A noncompliant device fails the explicit compliant-devices-only requirement and must be denied.",
    "question_th": "นโยบายอนุญาตเฉพาะอุปกรณ์ที่ผ่านข้อกำหนด อุปกรณ์ใดต้องถูกปฏิเสธ?",
    "options_th": [
      "อุปกรณ์ที่ไม่ผ่านข้อกำหนด",
      "แท็บเล็ตที่ผ่านข้อกำหนด",
      "แล็ปท็อปที่ผ่านข้อกำหนด",
      "โทรศัพท์ที่ผ่านข้อกำหนด"
    ],
    "explanation_th": "A. ถูก: ไม่ตรงเงื่อนไข\nB. ผิด: ตรงเงื่อนไข\nC. ผิด: ตรงเงื่อนไข\nD. ผิด: ตรงเงื่อนไข",
    "explanation_detail": {
      "correct": {
        "en": "A noncompliant device fails the explicit compliant-devices-only requirement and must be denied.",
        "th": "ไม่ตรงเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A compliant tablet meets the stated device requirement, so its device type alone is not a mandatory reason to deny it.",
          "text_th": "ตรงเงื่อนไข"
        },
        {
          "letter": "C",
          "text_en": "A compliant laptop meets the stated device requirement, so the policy does not require its denial on that basis.",
          "text_th": "ตรงเงื่อนไข"
        },
        {
          "letter": "D",
          "text_en": "A compliant phone meets the stated device requirement; being a phone alone does not violate it.",
          "text_th": "ตรงเงื่อนไข"
        }
      ],
      "exam_tip": {
        "en": "A noncompliant device fails the explicit compliant-devices-only requirement and must be denied.",
        "th": "Policy conditions matter"
      }
    },
    "vocabulary": [
      {
        "en": "Compliant",
        "pronunciation_th": "คอมพลายแอนต์",
        "th": "ผ่านข้อกำหนด"
      },
      {
        "en": "Denied",
        "pronunciation_th": "ดิไนด์",
        "th": "ถูกปฏิเสธ"
      }
    ],
    "thinking_guide_th": "ตรวจเงื่อนไขที่โจทย์กำหนด"
  },
  {
    "id": 661,
    "dom": 3,
    "question": "An engineering file service lets each file owner choose which colleagues may read or edit that file. The service enforces the permissions chosen by the owner, and no mandatory classification policy overrides that choice in this scenario. Which access control model is illustrated?",
    "options": [
      "Role-Based Access Control (RBAC)",
      "Attribute-Based Access Control (ABAC)",
      "Mandatory Access Control (MAC)",
      "Discretionary Access Control (DAC)"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. DAC delegates access choices to the owner or another authorized controller. System enforcement of those choices is fully consistent with DAC. Option A is incorrect: The deciding fact is the individual owner's discretion, not permission assignment through predefined job roles. Option B is incorrect: The scenario does not describe a policy evaluating subject, resource and contextual attributes; it specifies owner-directed grants. Option C is incorrect: MAC limits an ordinary owner's ability to override centrally established policy, unlike the discretion specified here.",
    "short_explanation_en": "DAC concerns delegated permission-setting authority, not an absence of system enforcement.",
    "question_th": "บริการไฟล์ฝ่ายวิศวกรรมให้เจ้าของไฟล์แต่ละรายเลือกได้ว่าเพื่อนร่วมงานคนใดอ่านหรือแก้ไขไฟล์นั้นได้ บริการบังคับใช้สิทธิ์ที่เจ้าของเลือก และในกรณีนี้ไม่มีนโยบายจำแนกข้อมูลแบบบังคับที่อยู่เหนือการเลือกนั้น กรณีนี้แสดงแบบจำลองควบคุมการเข้าถึงใด?",
    "options_th": [
      "การควบคุมการเข้าถึงตามบทบาท (RBAC)",
      "การควบคุมการเข้าถึงตามคุณลักษณะ (ABAC)",
      "การควบคุมการเข้าถึงแบบบังคับ (MAC)",
      "การควบคุมการเข้าถึงตามดุลยพินิจ (DAC)"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: DAC ให้อำนาจเลือกสิทธิ์แก่เจ้าของหรือผู้ควบคุมที่ได้รับอนุญาต การที่ระบบบังคับใช้สิทธิ์เหล่านั้นสอดคล้องกับ DAC\n- ข้อ A ไม่ถูกต้อง: ข้อเท็จจริงสำคัญคือดุลยพินิจเจ้าของแต่ละราย ไม่ใช่การให้สิทธิ์ผ่านบทบาทงานที่กำหนดไว้\n- ข้อ B ไม่ถูกต้อง: กรณีนี้ไม่ได้ระบุนโยบายประเมินคุณลักษณะผู้ร้องขอ ทรัพยากร และบริบท แต่ระบุการให้สิทธิ์โดยเจ้าของ\n- ข้อ C ไม่ถูกต้อง: MAC จำกัดการที่เจ้าของทั่วไปจะข้ามนโยบายส่วนกลาง ต่างจากดุลยพินิจที่ระบุในกรณีนี้",
    "explanation_detail": {
      "correct": {
        "en": "DAC delegates access choices to the owner or another authorized controller. System enforcement of those choices is fully consistent with DAC.",
        "th": "DAC ให้อำนาจเลือกสิทธิ์แก่เจ้าของหรือผู้ควบคุมที่ได้รับอนุญาต การที่ระบบบังคับใช้สิทธิ์เหล่านั้นสอดคล้องกับ DAC"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The deciding fact is the individual owner's discretion, not permission assignment through predefined job roles.",
          "text_th": "ข้อเท็จจริงสำคัญคือดุลยพินิจเจ้าของแต่ละราย ไม่ใช่การให้สิทธิ์ผ่านบทบาทงานที่กำหนดไว้"
        },
        {
          "letter": "B",
          "text_en": "The scenario does not describe a policy evaluating subject, resource and contextual attributes; it specifies owner-directed grants.",
          "text_th": "กรณีนี้ไม่ได้ระบุนโยบายประเมินคุณลักษณะผู้ร้องขอ ทรัพยากร และบริบท แต่ระบุการให้สิทธิ์โดยเจ้าของ"
        },
        {
          "letter": "C",
          "text_en": "MAC limits an ordinary owner's ability to override centrally established policy, unlike the discretion specified here.",
          "text_th": "MAC จำกัดการที่เจ้าของทั่วไปจะข้ามนโยบายส่วนกลาง ต่างจากดุลยพินิจที่ระบุในกรณีนี้"
        }
      ]
    }
  },
  {
    "id": 1463,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which practice is NOT appropriate for an AI service account?",
    "options": [
      "Review its permissions",
      "Grant unlimited permissions without need",
      "Revoke access when retired",
      "Assign a responsible owner"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Reviewing permissions is appropriate governance and is not the inappropriate practice requested by NOT.\nB. Correct: Unlimited permissions without a business need violate least privilege, making this the NOT-appropriate answer.\nC. Incorrect: Revoking access when the AI service is retired is appropriate non-human identity lifecycle management.\nD. Incorrect: An accountable owner supports governance of the service account and is an appropriate practice.",
    "short_explanation_en": "Unlimited permissions without a business need violate least privilege, making this the NOT-appropriate answer.",
    "question_th": "แนวปฏิบัติใดไม่เหมาะสมสำหรับบัญชีบริการ AI?",
    "options_th": [
      "ทบทวนสิทธิ์ของบัญชี",
      "ให้สิทธิ์ไม่จำกัดโดยไม่จำเป็น",
      "ถอนสิทธิ์เมื่อเลิกใช้งาน",
      "กำหนดเจ้าของที่รับผิดชอบ"
    ],
    "explanation_th": "A. ผิด: ช่วยลดสิทธิ์ส่วนเกิน\nB. ถูก: ขัดหลักสิทธิ์เท่าที่จำเป็น\nC. ผิด: เป็นการจัดการวงจรชีวิต\nD. ผิด: ช่วยกำกับดูแล",
    "explanation_detail": {
      "correct": {
        "en": "Unlimited permissions without a business need violate least privilege, making this the NOT-appropriate answer.",
        "th": "ขัดหลักสิทธิ์เท่าที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reviewing permissions is appropriate governance and is not the inappropriate practice requested by NOT.",
          "text_th": "ช่วยลดสิทธิ์ส่วนเกิน"
        },
        {
          "letter": "C",
          "text_en": "Revoking access when the AI service is retired is appropriate non-human identity lifecycle management.",
          "text_th": "เป็นการจัดการวงจรชีวิต"
        },
        {
          "letter": "D",
          "text_en": "An accountable owner supports governance of the service account and is an appropriate practice.",
          "text_th": "ช่วยกำกับดูแล"
        }
      ],
      "exam_tip": {
        "en": "Unlimited permissions without a business need violate least privilege, making this the NOT-appropriate answer.",
        "th": "AI identities need governance"
      }
    },
    "vocabulary": [
      {
        "en": "Unlimited",
        "pronunciation_th": "อันลิมิเต็ด",
        "th": "ไม่จำกัด"
      },
      {
        "en": "Responsible",
        "pronunciation_th": "รีสปอนซิเบิล",
        "th": "รับผิดชอบ"
      }
    ],
    "thinking_guide_th": "ระวัง NOT ให้เลือกแนวปฏิบัติที่ไม่เหมาะสม"
  },
  {
    "id": 1408,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "What is the MAIN objective of periodic access recertification?",
    "options": [
      "Replace authentication factors",
      "Confirm existing access remains justified",
      "Create duplicate identities",
      "Increase permissions for all users"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Changing authentication factors does not confirm whether existing permissions remain justified.\nB. Correct: Access recertification primarily confirms that current permissions remain appropriate and justified by business need.\nC. Incorrect: Creating duplicate identities complicates identity management rather than validating necessary access.\nD. Incorrect: Increasing everyone's permissions contradicts the purpose of identifying and removing unnecessary access.",
    "short_explanation_en": "Access recertification primarily confirms that current permissions remain appropriate and justified by business need.",
    "question_th": "เป้าหมายหลักของการรับรองสิทธิ์ซ้ำเป็นระยะคืออะไร?",
    "options_th": [
      "แทนที่ปัจจัยยืนยันตัวตน",
      "ยืนยันว่าสิทธิ์ที่มีอยู่ยังมีเหตุผลรองรับ",
      "สร้างตัวตนซ้ำ",
      "เพิ่มสิทธิ์แก่ทุกคน"
    ],
    "explanation_th": "A. ผิด: เป็นเรื่องการยืนยันตัวตน\nB. ถูก: ตรวจความเหมาะสมของสิทธิ์ปัจจุบัน\nC. ผิด: เพิ่มความสับสนของตัวตน\nD. ผิด: ขัดกับการลดสิทธิ์เกินจำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Access recertification primarily confirms that current permissions remain appropriate and justified by business need.",
        "th": "ตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Changing authentication factors does not confirm whether existing permissions remain justified.",
          "text_th": "เป็นเรื่องการยืนยันตัวตน"
        },
        {
          "letter": "C",
          "text_en": "Creating duplicate identities complicates identity management rather than validating necessary access.",
          "text_th": "เพิ่มความสับสนของตัวตน"
        },
        {
          "letter": "D",
          "text_en": "Increasing everyone's permissions contradicts the purpose of identifying and removing unnecessary access.",
          "text_th": "ขัดกับการลดสิทธิ์เกินจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Access recertification primarily confirms that current permissions remain appropriate and justified by business need.",
        "th": "ตรวจความเหมาะสมของสิทธิ์ปัจจุบัน"
      }
    },
    "vocabulary": [
      {
        "en": "MAIN",
        "pronunciation_th": "เมน",
        "th": "หลัก"
      },
      {
        "en": "Recertification",
        "pronunciation_th": "รีเซอร์ทิฟิเคชัน",
        "th": "การรับรองซ้ำ"
      },
      {
        "en": "Justified",
        "pronunciation_th": "จัสทิไฟด์",
        "th": "มีเหตุผลรองรับ"
      }
    ],
    "thinking_guide_th": "MAIN = หลัก — แยกการทบทวนสิทธิ์จากการยืนยันตัวตน"
  },
  {
    "id": 662,
    "dom": 3,
    "question": "A classified research system enforces centrally assigned labels. Policy requires both suitable clearance and a documented project need before a user may read a document. A researcher has the required clearance but is not assigned to the project. How should the access request be handled?",
    "options": [
      "Grant read access because the clearance satisfies the document's classification level",
      "Deny access unless the required project need is established through the authorized process",
      "Let the document owner bypass the project condition by adding the researcher to a sharing list",
      "Grant temporary read access and review the project need after the researcher finishes"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Mandatory policy must enforce both conditions. Appropriate clearance alone does not establish need-to-know or authorize this project resource. Option A is incorrect: Clearance satisfies only one of the two explicit policy conditions; the project need is still absent. Option C is incorrect: An ordinary owner cannot use discretionary sharing to override the mandatory condition in the scenario. Option D is incorrect: Temporary access still violates the requirement to establish project need before reading.",
    "short_explanation_en": "Clearance and need-to-know are separate access conditions when required by mandatory policy.",
    "question_th": "ระบบวิจัยข้อมูลลับบังคับใช้ป้ายกำกับที่กำหนดจากส่วนกลาง นโยบายกำหนดว่าก่อนอ่านเอกสาร ผู้ใช้ต้องมีทั้งระดับอนุญาตด้านความลับที่เหมาะสมและความจำเป็นต่องานโครงการที่บันทึกไว้ นักวิจัยมีระดับอนุญาตตามที่ต้องการ แต่ไม่ได้รับมอบหมายให้ทำโครงการ ควรจัดการคำขอเข้าถึงอย่างไร?",
    "options_th": [
      "ให้สิทธิ์อ่าน เพราะระดับอนุญาตตรงกับชั้นความลับของเอกสาร",
      "ปฏิเสธสิทธิ์จนกว่าความจำเป็นต่องานโครงการจะได้รับการยืนยันผ่านกระบวนการที่มีอำนาจ",
      "ให้เจ้าของเอกสารข้ามเงื่อนไขโครงการโดยเพิ่มนักวิจัยในรายการแบ่งปัน",
      "ให้สิทธิ์อ่านชั่วคราว และทบทวนความจำเป็นหลังนักวิจัยอ่านเสร็จ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: นโยบายแบบบังคับต้องใช้ทั้งสองเงื่อนไข ระดับอนุญาตที่เหมาะสมเพียงอย่างเดียวไม่ได้สร้างความจำเป็นต้องรู้หรือให้สิทธิ์ทรัพยากรโครงการนี้\n- ข้อ A ไม่ถูกต้อง: ระดับอนุญาตตรงตามเงื่อนไขเพียงข้อเดียวจากสองข้อ ยังไม่มีความจำเป็นต่องานโครงการ\n- ข้อ C ไม่ถูกต้อง: เจ้าของทั่วไปใช้การแบ่งปันตามดุลยพินิจข้ามเงื่อนไขแบบบังคับในกรณีนี้ไม่ได้\n- ข้อ D ไม่ถูกต้อง: การให้สิทธิ์ชั่วคราวยังละเมิดข้อกำหนดให้ยืนยันความจำเป็นต่อโครงการก่อนอ่าน",
    "explanation_detail": {
      "correct": {
        "en": "Mandatory policy must enforce both conditions. Appropriate clearance alone does not establish need-to-know or authorize this project resource.",
        "th": "นโยบายแบบบังคับต้องใช้ทั้งสองเงื่อนไข ระดับอนุญาตที่เหมาะสมเพียงอย่างเดียวไม่ได้สร้างความจำเป็นต้องรู้หรือให้สิทธิ์ทรัพยากรโครงการนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Clearance satisfies only one of the two explicit policy conditions; the project need is still absent.",
          "text_th": "ระดับอนุญาตตรงตามเงื่อนไขเพียงข้อเดียวจากสองข้อ ยังไม่มีความจำเป็นต่องานโครงการ"
        },
        {
          "letter": "C",
          "text_en": "An ordinary owner cannot use discretionary sharing to override the mandatory condition in the scenario.",
          "text_th": "เจ้าของทั่วไปใช้การแบ่งปันตามดุลยพินิจข้ามเงื่อนไขแบบบังคับในกรณีนี้ไม่ได้"
        },
        {
          "letter": "D",
          "text_en": "Temporary access still violates the requirement to establish project need before reading.",
          "text_th": "การให้สิทธิ์ชั่วคราวยังละเมิดข้อกำหนดให้ยืนยันความจำเป็นต่อโครงการก่อนอ่าน"
        }
      ]
    }
  },
  {
    "id": 1524,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An enabled account has not been used for a year. What should a reviewer do FIRST?",
    "options": [
      "Assume it is safe because it is unused",
      "Increase its permissions",
      "Verify whether a legitimate business need remains",
      "Reset every user's password"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An unused enabled account can still be misused; inactivity does not establish that keeping access is safe.\nB. Incorrect: Increasing permissions before confirming a need would increase unnecessary exposure.\nC. Correct: First verify whether a legitimate need remains, such as an approved recovery account, before deciding what access should be retained or removed.\nD. Incorrect: Resetting every user's password is disproportionate and does not establish whether this account is still needed.",
    "short_explanation_en": "First verify whether a legitimate need remains, such as an approved recovery account, before deciding what access should be retained or removed.",
    "question_th": "บัญชีที่ยังเปิดอยู่ไม่ได้ใช้งานหนึ่งปี ผู้ทบทวนควรทำอะไรก่อน?",
    "options_th": [
      "ถือว่าปลอดภัยเพราะไม่ได้ใช้",
      "เพิ่มสิทธิ์บัญชี",
      "ตรวจว่ายังมีความจำเป็นทางธุรกิจหรือไม่",
      "รีเซ็ตรหัสผ่านทุกคน"
    ],
    "explanation_th": "A. ผิด: บัญชีอาจถูกนำไปใช้โดยมิชอบ\nB. ผิด: เพิ่มความเสี่ยง\nC. ถูก: บัญชีอาจไม่จำเป็นหรือเป็นบัญชีสำรองที่ได้รับอนุมัติ\nD. ผิด: ไม่ตรงกับปัญหา",
    "explanation_detail": {
      "correct": {
        "en": "First verify whether a legitimate need remains, such as an approved recovery account, before deciding what access should be retained or removed.",
        "th": "บัญชีอาจไม่จำเป็นหรือเป็นบัญชีสำรองที่ได้รับอนุมัติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An unused enabled account can still be misused; inactivity does not establish that keeping access is safe.",
          "text_th": "บัญชีอาจถูกนำไปใช้โดยมิชอบ"
        },
        {
          "letter": "B",
          "text_en": "Increasing permissions before confirming a need would increase unnecessary exposure.",
          "text_th": "เพิ่มความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Resetting every user's password is disproportionate and does not establish whether this account is still needed.",
          "text_th": "ไม่ตรงกับปัญหา"
        }
      ],
      "exam_tip": {
        "en": "First verify whether a legitimate need remains, such as an approved recovery account, before deciding what access should be retained or removed.",
        "th": "บัญชีอาจไม่จำเป็นหรือเป็นบัญชีสำรองที่ได้รับอนุมัติ"
      }
    },
    "vocabulary": [
      {
        "en": "Dormant",
        "pronunciation_th": "ดอร์แมนต์",
        "th": "ไม่ได้ใช้งาน"
      }
    ],
    "thinking_guide_th": "การไม่ใช้งานเป็นสัญญาณให้ตรวจสอบ"
  },
  {
    "id": 663,
    "dom": 3,
    "question": "A service company has hundreds of dispatchers. Management wants one approved set of permissions for the dispatcher job, with employees assigned to that set when they join the function. Changes to the job's permissions should be managed through the defined role rather than individual grants. Which model MOST directly supports this design?",
    "options": [
      "Role-Based Access Control (RBAC)",
      "Discretionary Access Control (DAC)",
      "Mandatory Access Control (MAC)",
      "Attribute-Based Access Control (ABAC)"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. RBAC associates permissions with a role and assigns users to that role. This supports consistent administration for the defined job function. Option B is incorrect: Owner-directed individual sharing does not most directly express the requested reusable job-role design. Option C is incorrect: The scenario specifies job-role permission assignment, not mandatory sensitivity labels and subject authorizations. Option D is incorrect: ABAC can use job attributes, but the design explicitly calls for permissions assigned to reusable roles, which is RBAC's direct organizing mechanism.",
    "short_explanation_en": "RBAC organizes permission assignment through defined roles and authorized role membership.",
    "question_th": "บริษัทบริการมีเจ้าหน้าที่จัดส่งหลายร้อยคน ผู้บริหารต้องการชุดสิทธิ์ที่อนุมัติหนึ่งชุดสำหรับงานจัดส่ง โดยกำหนดพนักงานให้ใช้ชุดนั้นเมื่อเข้าทำหน้าที่ การเปลี่ยนสิทธิ์ของงานควรจัดการผ่านบทบาทที่กำหนด แทนการให้สิทธิ์รายคน แบบจำลองใดสนับสนุนการออกแบบนี้ได้ตรงที่สุด?",
    "options_th": [
      "การควบคุมการเข้าถึงตามบทบาท (RBAC)",
      "การควบคุมการเข้าถึงตามดุลยพินิจ (DAC)",
      "การควบคุมการเข้าถึงแบบบังคับ (MAC)",
      "การควบคุมการเข้าถึงตามคุณลักษณะ (ABAC)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: RBAC ผูกสิทธิ์กับบทบาทและกำหนดผู้ใช้ให้มีบทบาทนั้น จึงสนับสนุนการบริหารที่สอดคล้องกันสำหรับหน้าที่งานที่กำหนด\n- ข้อ B ไม่ถูกต้อง: การแบ่งปันรายคนตามดุลยพินิจเจ้าของไม่ได้แสดงการออกแบบที่นำบทบาทงานกลับมาใช้ซ้ำได้ตรงที่สุด\n- ข้อ C ไม่ถูกต้อง: กรณีนี้ระบุการให้สิทธิ์ตามบทบาทงาน ไม่ใช่ป้ายกำกับความอ่อนไหวแบบบังคับและการอนุญาตผู้เข้าถึง\n- ข้อ D ไม่ถูกต้อง: ABAC ใช้คุณลักษณะงานได้ แต่การออกแบบระบุชัดให้ผูกสิทธิ์กับบทบาทที่ใช้ซ้ำ ซึ่งเป็นกลไกจัดระเบียบโดยตรงของ RBAC",
    "explanation_detail": {
      "correct": {
        "en": "RBAC associates permissions with a role and assigns users to that role. This supports consistent administration for the defined job function.",
        "th": "RBAC ผูกสิทธิ์กับบทบาทและกำหนดผู้ใช้ให้มีบทบาทนั้น จึงสนับสนุนการบริหารที่สอดคล้องกันสำหรับหน้าที่งานที่กำหนด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Owner-directed individual sharing does not most directly express the requested reusable job-role design.",
          "text_th": "การแบ่งปันรายคนตามดุลยพินิจเจ้าของไม่ได้แสดงการออกแบบที่นำบทบาทงานกลับมาใช้ซ้ำได้ตรงที่สุด"
        },
        {
          "letter": "C",
          "text_en": "The scenario specifies job-role permission assignment, not mandatory sensitivity labels and subject authorizations.",
          "text_th": "กรณีนี้ระบุการให้สิทธิ์ตามบทบาทงาน ไม่ใช่ป้ายกำกับความอ่อนไหวแบบบังคับและการอนุญาตผู้เข้าถึง"
        },
        {
          "letter": "D",
          "text_en": "ABAC can use job attributes, but the design explicitly calls for permissions assigned to reusable roles, which is RBAC's direct organizing mechanism.",
          "text_th": "ABAC ใช้คุณลักษณะงานได้ แต่การออกแบบระบุชัดให้ผูกสิทธิ์กับบทบาทที่ใช้ซ้ำ ซึ่งเป็นกลไกจัดระเบียบโดยตรงของ RBAC"
        }
      ]
    }
  },
  {
    "id": 1409,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which model is LEAST appropriate when file owners must never override centrally enforced classification rules?",
    "options": [
      "Centrally enforced rule-based access",
      "MAC enforcing security labels",
      "DAC controlled by file owners",
      "ABAC enforcing mandatory classification attributes"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The option explicitly makes the rules centrally enforced, so owners cannot override them as described.\nB. Incorrect: MAC with security labels directly supports the required centrally enforced classification policy.\nC. Correct: Owner-controlled DAC is the least appropriate choice for permissions that owners must never be allowed to override; mandatory central enforcement is required.\nD. Incorrect: ABAC can enforce mandatory classification attributes through centrally controlled policy, so the stated design can meet the requirement.",
    "short_explanation_en": "Owner-controlled DAC is the least appropriate choice for permissions that owners must never be allowed to override; mandatory central enforcement is required.",
    "question_th": "โมเดลใดเหมาะสมน้อยที่สุดเมื่อเจ้าของไฟล์ต้องไม่สามารถข้ามกฎชั้นความลับที่บังคับจากส่วนกลาง?",
    "options_th": [
      "การเข้าถึงตามกฎที่บังคับจากส่วนกลาง",
      "MAC ที่บังคับป้ายกำกับความปลอดภัย",
      "DAC ที่เจ้าของไฟล์ควบคุม",
      "ABAC ที่บังคับคุณลักษณะชั้นความลับ"
    ],
    "explanation_th": "A. ผิด: เจ้าของไม่สามารถข้ามกฎส่วนกลางได้ตามที่ระบุ\nB. ผิด: บังคับชั้นความลับได้\nC. ถูก: ให้อำนาจเจ้าของซึ่งขัดเงื่อนไข\nD. ผิด: บังคับคุณลักษณะตามนโยบายได้",
    "explanation_detail": {
      "correct": {
        "en": "Owner-controlled DAC is the least appropriate choice for permissions that owners must never be allowed to override; mandatory central enforcement is required.",
        "th": "ให้อำนาจเจ้าของซึ่งขัดเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The option explicitly makes the rules centrally enforced, so owners cannot override them as described.",
          "text_th": "เจ้าของไม่สามารถข้ามกฎส่วนกลางได้ตามที่ระบุ"
        },
        {
          "letter": "B",
          "text_en": "MAC with security labels directly supports the required centrally enforced classification policy.",
          "text_th": "บังคับชั้นความลับได้"
        },
        {
          "letter": "D",
          "text_en": "ABAC can enforce mandatory classification attributes through centrally controlled policy, so the stated design can meet the requirement.",
          "text_th": "บังคับคุณลักษณะตามนโยบายได้"
        }
      ],
      "exam_tip": {
        "en": "Owner-controlled DAC is the least appropriate choice for permissions that owners must never be allowed to override; mandatory central enforcement is required.",
        "th": "ให้อำนาจเจ้าของซึ่งขัดเงื่อนไข"
      }
    },
    "vocabulary": [
      {
        "en": "LEAST",
        "pronunciation_th": "ลีสต์",
        "th": "น้อยที่สุด"
      },
      {
        "en": "Override",
        "pronunciation_th": "โอเวอร์ไรด์",
        "th": "ข้ามหรือแทนที่กฎ"
      },
      {
        "en": "Classification",
        "pronunciation_th": "แคลสซิฟิเคชัน",
        "th": "ชั้นความลับ"
      }
    ],
    "thinking_guide_th": "LEAST = น้อยที่สุด — โจทย์ให้เลือกโมเดลที่ไม่เหมาะที่สุด"
  },
  {
    "id": 1525,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A policy requires a verified department attribute. The attribute is missing and policy denies incomplete requests. What happens?",
    "options": [
      "Access is granted by default",
      "The resource becomes public",
      "Access is denied",
      "The user becomes an administrator"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Default access would contradict the policy that rejects incomplete requests.\nB. Incorrect: A missing attribute does not change the resource into a public resource.\nC. Correct: Deny access because the required verified department attribute is absent and the stated policy rejects incomplete requests.\nD. Incorrect: Missing policy evidence does not justify granting administrative authority.",
    "short_explanation_en": "Deny access because the required verified department attribute is absent and the stated policy rejects incomplete requests.",
    "question_th": "นโยบายต้องการคุณลักษณะแผนกที่ตรวจสอบแล้ว แต่ข้อมูลขาดและนโยบายปฏิเสธคำขอไม่ครบ ผลคืออะไร?",
    "options_th": [
      "อนุญาตโดยปริยาย",
      "ทรัพยากรกลายเป็นสาธารณะ",
      "ปฏิเสธการเข้าถึง",
      "ผู้ใช้กลายเป็นผู้ดูแล"
    ],
    "explanation_th": "A. ผิด: ขัดนโยบายที่ระบุ\nB. ผิด: ไม่ใช่ผลของข้อมูลขาด\nC. ถูก: ไม่สามารถยืนยันเงื่อนไขบังคับได้\nD. ผิด: ไม่มีเหตุให้เพิ่มสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Deny access because the required verified department attribute is absent and the stated policy rejects incomplete requests.",
        "th": "ไม่สามารถยืนยันเงื่อนไขบังคับได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Default access would contradict the policy that rejects incomplete requests.",
          "text_th": "ขัดนโยบายที่ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A missing attribute does not change the resource into a public resource.",
          "text_th": "ไม่ใช่ผลของข้อมูลขาด"
        },
        {
          "letter": "D",
          "text_en": "Missing policy evidence does not justify granting administrative authority.",
          "text_th": "ไม่มีเหตุให้เพิ่มสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Deny access because the required verified department attribute is absent and the stated policy rejects incomplete requests.",
        "th": "ไม่สามารถยืนยันเงื่อนไขบังคับได้"
      }
    },
    "vocabulary": [
      {
        "en": "Missing",
        "pronunciation_th": "มิสซิง",
        "th": "ขาดหาย"
      }
    ],
    "thinking_guide_th": "ใช้เงื่อนไขที่โจทย์ระบุโดยไม่สมมติข้อมูลเพิ่ม"
  },
  {
    "id": 664,
    "dom": 3,
    "question": "A document service evaluates each read request using the employee's project assignment, the document's project tag, the device's approval status and the permitted access hours. Access is allowed only when the required attribute conditions match policy. Which model BEST describes this decision process?",
    "options": [
      "Discretionary Access Control (DAC)",
      "Role-Based Access Control (RBAC) based only on the employee's job role",
      "Attribute-Based Access Control (ABAC)",
      "Mandatory Access Control (MAC) based only on clearance and classification level"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. ABAC evaluates subject and resource attributes, the requested operation and relevant environment conditions against policy. The combined project, device and time criteria fit that approach. Option A is incorrect: The decision evaluates policy conditions for each request rather than an owner choosing an individual sharing list. Option B is incorrect: A job role alone does not express the required resource, device and access-hour conditions. Option D is incorrect: A classification-only comparison would not evaluate the additional contextual conditions explicitly required here.",
    "short_explanation_en": "ABAC evaluates policy conditions using attributes of subjects, resources, operations and relevant context.",
    "question_th": "บริการเอกสารประเมินคำขออ่านแต่ละครั้งจากโครงการที่พนักงานได้รับมอบหมาย ป้ายโครงการของเอกสาร สถานะอนุมัติอุปกรณ์ และช่วงเวลาที่อนุญาตให้เข้าถึง ระบบให้สิทธิ์เมื่อเงื่อนไขคุณลักษณะที่กำหนดตรงกับนโยบายเท่านั้น แบบจำลองใดอธิบายกระบวนการตัดสินใจนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "การควบคุมการเข้าถึงตามดุลยพินิจ (DAC)",
      "การควบคุมตามบทบาท (RBAC) โดยอาศัยบทบาทงานของพนักงานเพียงอย่างเดียว",
      "การควบคุมการเข้าถึงตามคุณลักษณะ (ABAC)",
      "การควบคุมแบบบังคับ (MAC) โดยอาศัยระดับอนุญาตและชั้นความลับเพียงอย่างเดียว"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: ABAC ประเมินคุณลักษณะผู้ร้องขอและทรัพยากร การกระทำที่ขอ และสภาพแวดล้อมที่เกี่ยวข้องเทียบกับนโยบาย เกณฑ์โครงการ อุปกรณ์ และเวลาร่วมกันตรงกับแนวทางนี้\n- ข้อ A ไม่ถูกต้อง: การตัดสินใจประเมินเงื่อนไขนโยบายต่อคำขอ ไม่ใช่เจ้าของเลือกรายการแบ่งปันรายคน\n- ข้อ B ไม่ถูกต้อง: บทบาทงานเพียงอย่างเดียวไม่แสดงเงื่อนไขทรัพยากร อุปกรณ์ และช่วงเวลาที่กำหนด\n- ข้อ D ไม่ถูกต้อง: การเทียบชั้นความลับเพียงอย่างเดียวไม่ได้ประเมินเงื่อนไขตามบริบทเพิ่มเติมที่กำหนดชัดเจน",
    "explanation_detail": {
      "correct": {
        "en": "ABAC evaluates subject and resource attributes, the requested operation and relevant environment conditions against policy. The combined project, device and time criteria fit that approach.",
        "th": "ABAC ประเมินคุณลักษณะผู้ร้องขอและทรัพยากร การกระทำที่ขอ และสภาพแวดล้อมที่เกี่ยวข้องเทียบกับนโยบาย เกณฑ์โครงการ อุปกรณ์ และเวลาร่วมกันตรงกับแนวทางนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The decision evaluates policy conditions for each request rather than an owner choosing an individual sharing list.",
          "text_th": "การตัดสินใจประเมินเงื่อนไขนโยบายต่อคำขอ ไม่ใช่เจ้าของเลือกรายการแบ่งปันรายคน"
        },
        {
          "letter": "B",
          "text_en": "A job role alone does not express the required resource, device and access-hour conditions.",
          "text_th": "บทบาทงานเพียงอย่างเดียวไม่แสดงเงื่อนไขทรัพยากร อุปกรณ์ และช่วงเวลาที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "A classification-only comparison would not evaluate the additional contextual conditions explicitly required here.",
          "text_th": "การเทียบชั้นความลับเพียงอย่างเดียวไม่ได้ประเมินเงื่อนไขตามบริบทเพิ่มเติมที่กำหนดชัดเจน"
        }
      ]
    }
  },
  {
    "id": 665,
    "dom": 3,
    "question": "Two employees have the same approved analyst role. One also has a separately approved maintenance role. A review finds that only the second employee can change system settings, as intended by the maintenance role. Which conclusion is BEST supported?",
    "options": [
      "RBAC has failed because a shared role must produce identical total access",
      "The additional role can explain the difference; assess the combined rights against current need",
      "Both employees should receive the maintenance role to restore consistent analyst access",
      "The additional role proves that least privilege is satisfied without any further review"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. RBAC permits multiple authorized role assignments. The observed difference is consistent with the additional role, while least privilege still requires checking the combined permissions. Option A is incorrect: A shared role provides its associated permissions, but additional authorized roles can change total effective access. Option C is incorrect: Consistency does not justify granting a role that the first employee has no stated need or approval to hold. Option D is incorrect: Role assignment is a mechanism, not proof that the combined permissions remain minimal and appropriate.",
    "short_explanation_en": "Evaluate all authorized role assignments and constraints when assessing effective access.",
    "question_th": "พนักงานสองคนมีบทบาทนักวิเคราะห์ที่ได้รับอนุมัติเหมือนกัน คนหนึ่งมีบทบาทบำรุงรักษาที่ได้รับอนุมัติแยกเพิ่มเติมด้วย การทบทวนพบว่าเฉพาะคนที่สองเปลี่ยนการตั้งค่าระบบได้ตามสิทธิ์ของบทบาทบำรุงรักษา ข้อสรุปใดมีหลักฐานรองรับเหมาะสมที่สุด?",
    "options_th": [
      "RBAC ล้มเหลว เพราะการมีบทบาทเดียวกันต้องทำให้สิทธิ์รวมเหมือนกัน",
      "บทบาทเพิ่มเติมอธิบายความต่างได้ และควรประเมินสิทธิ์รวมเทียบกับความจำเป็นปัจจุบัน",
      "ควรให้บทบาทบำรุงรักษาแก่ทั้งสองคนเพื่อให้สิทธิ์นักวิเคราะห์สอดคล้องกัน",
      "บทบาทเพิ่มเติมพิสูจน์ว่าเป็นไปตามสิทธิ์เท่าที่จำเป็นแล้วโดยไม่ต้องทบทวนต่อ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: RBAC อนุญาตให้มีหลายบทบาทที่ได้รับอนุญาต ความต่างที่พบสอดคล้องกับบทบาทเพิ่มเติม แต่หลักสิทธิ์เท่าที่จำเป็นยังต้องประเมินสิทธิ์รวม\n- ข้อ A ไม่ถูกต้อง: บทบาทที่มีร่วมกันให้สิทธิ์ของบทบาทนั้น แต่บทบาทอื่นที่ได้รับอนุญาตอาจเปลี่ยนสิทธิ์รวมที่มีผลจริง\n- ข้อ C ไม่ถูกต้อง: ความสอดคล้องไม่ได้เป็นเหตุผลให้บทบาทที่พนักงานคนแรกไม่มีความจำเป็นหรือการอนุมัติตามที่ระบุ\n- ข้อ D ไม่ถูกต้อง: การกำหนดบทบาทเป็นกลไก ไม่ใช่หลักฐานว่าสิทธิ์รวมยังน้อยที่สุดและเหมาะสม",
    "explanation_detail": {
      "correct": {
        "en": "RBAC permits multiple authorized role assignments. The observed difference is consistent with the additional role, while least privilege still requires checking the combined permissions.",
        "th": "RBAC อนุญาตให้มีหลายบทบาทที่ได้รับอนุญาต ความต่างที่พบสอดคล้องกับบทบาทเพิ่มเติม แต่หลักสิทธิ์เท่าที่จำเป็นยังต้องประเมินสิทธิ์รวม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A shared role provides its associated permissions, but additional authorized roles can change total effective access.",
          "text_th": "บทบาทที่มีร่วมกันให้สิทธิ์ของบทบาทนั้น แต่บทบาทอื่นที่ได้รับอนุญาตอาจเปลี่ยนสิทธิ์รวมที่มีผลจริง"
        },
        {
          "letter": "C",
          "text_en": "Consistency does not justify granting a role that the first employee has no stated need or approval to hold.",
          "text_th": "ความสอดคล้องไม่ได้เป็นเหตุผลให้บทบาทที่พนักงานคนแรกไม่มีความจำเป็นหรือการอนุมัติตามที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Role assignment is a mechanism, not proof that the combined permissions remain minimal and appropriate.",
          "text_th": "การกำหนดบทบาทเป็นกลไก ไม่ใช่หลักฐานว่าสิทธิ์รวมยังน้อยที่สุดและเหมาะสม"
        }
      ]
    }
  },
  {
    "id": 1526,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A policy prohibits assigning both auditor and system administrator roles to one identity. What type of SoD is this?",
    "options": [
      "Dynamic separation of duties",
      "Identity federation",
      "Static separation of duties",
      "Password rotation"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Dynamic separation of duties constrains role activation or use, whereas this policy prohibits the role assignments themselves.\nB. Incorrect: Federation transfers trusted identity assertions and does not describe conflicting-role assignment restrictions.\nC. Correct: Static separation of duties restricts the assignment of incompatible roles to the same identity.\nD. Incorrect: Password rotation changes authentication secrets rather than controlling incompatible role assignments.",
    "short_explanation_en": "Static separation of duties restricts the assignment of incompatible roles to the same identity.",
    "question_th": "นโยบายห้ามมอบบทบาทผู้ตรวจสอบและผู้ดูแลระบบให้ตัวตนเดียวกัน เป็น SoD ประเภทใด?",
    "options_th": [
      "การแบ่งหน้าที่แบบไดนามิก",
      "การเชื่อมโยงตัวตน",
      "การแบ่งหน้าที่แบบคงที่",
      "การเปลี่ยนรหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: จำกัดการเปิดใช้บทบาทหรือการกระทำในบริบท\nB. ผิด: เกี่ยวกับความเชื่อถือข้ามระบบ\nC. ถูก: ห้ามถือบทบาทขัดแย้งพร้อมกันตั้งแต่การมอบหมาย\nD. ผิด: จัดการข้อมูลรับรอง",
    "explanation_detail": {
      "correct": {
        "en": "Static separation of duties restricts the assignment of incompatible roles to the same identity.",
        "th": "ห้ามถือบทบาทขัดแย้งพร้อมกันตั้งแต่การมอบหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Dynamic separation of duties constrains role activation or use, whereas this policy prohibits the role assignments themselves.",
          "text_th": "จำกัดการเปิดใช้บทบาทหรือการกระทำในบริบท"
        },
        {
          "letter": "B",
          "text_en": "Federation transfers trusted identity assertions and does not describe conflicting-role assignment restrictions.",
          "text_th": "เกี่ยวกับความเชื่อถือข้ามระบบ"
        },
        {
          "letter": "D",
          "text_en": "Password rotation changes authentication secrets rather than controlling incompatible role assignments.",
          "text_th": "จัดการข้อมูลรับรอง"
        }
      ],
      "exam_tip": {
        "en": "Static separation of duties restricts the assignment of incompatible roles to the same identity.",
        "th": "ห้ามถือบทบาทขัดแย้งพร้อมกันตั้งแต่การมอบหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "Static",
        "pronunciation_th": "สแตติก",
        "th": "คงที่"
      }
    ],
    "thinking_guide_th": "ดูว่าข้อห้ามเกิดตอนมอบบทบาทหรือตอนใช้งาน"
  },
  {
    "id": 1410,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which account is MOST likely to require frequent access reviews?",
    "options": [
      "Training portal learner",
      "Read-only cafeteria menu viewer",
      "Production administrator",
      "Public catalog reader"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A learner role generally has limited scope and lower impact than production administration.\nB. Incorrect: A read-only viewer of a general cafeteria menu ordinarily has low-impact access.\nC. Correct: A production administrator has high-impact privileges and is most likely to require frequent risk-based access reviews among these options.\nD. Incorrect: Reading a public catalog ordinarily poses less access risk than production administrative privileges.",
    "short_explanation_en": "A production administrator has high-impact privileges and is most likely to require frequent risk-based access reviews among these options.",
    "question_th": "บัญชีใดมีแนวโน้มต้องทบทวนสิทธิ์บ่อยที่สุด?",
    "options_th": [
      "ผู้เรียนในระบบฝึกอบรม",
      "ผู้อ่านเมนูโรงอาหาร",
      "ผู้ดูแลระบบจริง",
      "ผู้อ่านแค็ตตาล็อกสาธารณะ"
    ],
    "explanation_th": "A. ผิด: ขอบเขตการเรียนจำกัด\nB. ผิด: ข้อมูลทั่วไปความเสี่ยงต่ำ\nC. ถูก: สิทธิ์สูงและผลกระทบสูง\nD. ผิด: ข้อมูลสาธารณะความเสี่ยงต่ำ",
    "explanation_detail": {
      "correct": {
        "en": "A production administrator has high-impact privileges and is most likely to require frequent risk-based access reviews among these options.",
        "th": "สิทธิ์สูงและผลกระทบสูง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A learner role generally has limited scope and lower impact than production administration.",
          "text_th": "ขอบเขตการเรียนจำกัด"
        },
        {
          "letter": "B",
          "text_en": "A read-only viewer of a general cafeteria menu ordinarily has low-impact access.",
          "text_th": "ข้อมูลทั่วไปความเสี่ยงต่ำ"
        },
        {
          "letter": "D",
          "text_en": "Reading a public catalog ordinarily poses less access risk than production administrative privileges.",
          "text_th": "ข้อมูลสาธารณะความเสี่ยงต่ำ"
        }
      ],
      "exam_tip": {
        "en": "A production administrator has high-impact privileges and is most likely to require frequent risk-based access reviews among these options.",
        "th": "สิทธิ์สูงและผลกระทบสูง"
      }
    },
    "vocabulary": [
      {
        "en": "MOST",
        "pronunciation_th": "โมสต์",
        "th": "มากที่สุด"
      },
      {
        "en": "Frequent",
        "pronunciation_th": "ฟรีเควนต์",
        "th": "บ่อย"
      },
      {
        "en": "Production",
        "pronunciation_th": "โพรดักชัน",
        "th": "ระบบใช้งานจริง"
      }
    ],
    "thinking_guide_th": "MOST = มากที่สุด — เปรียบเทียบผลกระทบหากสิทธิ์ถูกใช้ผิด"
  },
  {
    "id": 1527,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which access is an example of birthright access for a new employee?",
    "options": [
      "Access to every payroll record",
      "Emergency recovery credentials",
      "Database administrator rights",
      "Standard employee email under an approved baseline"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: All payroll records exceed the basic access normally justified by merely joining the organization.\nB. Incorrect: Emergency recovery credentials are exceptional privileges, not a normal new-hire entitlement.\nC. Incorrect: Database administration is a privileged duty requiring its own business need and approval.\nD. Correct: An approved standard employee email entitlement is an example of birthright access based on employee status; the baseline must still be governed by policy.",
    "short_explanation_en": "An approved standard employee email entitlement is an example of birthright access based on employee status; the baseline must still be governed by policy.",
    "question_th": "สิทธิ์ใดเป็นตัวอย่างสิทธิ์พื้นฐานที่ได้รับตามสถานะพนักงานใหม่?",
    "options_th": [
      "สิทธิ์ดูเงินเดือนทุกคน",
      "ข้อมูลรับรองกู้คืนฉุกเฉิน",
      "สิทธิ์ผู้ดูแลฐานข้อมูล",
      "อีเมลพนักงานมาตรฐานตามชุดสิทธิ์ที่อนุมัติ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่สิทธิ์พื้นฐานทั่วไป\nB. ผิด: เป็นสิทธิ์พิเศษ\nC. ผิด: เป็นสิทธิ์เฉพาะหน้าที่\nD. ถูก: เป็นสิทธิ์พื้นฐานตามสถานะ",
    "explanation_detail": {
      "correct": {
        "en": "An approved standard employee email entitlement is an example of birthright access based on employee status; the baseline must still be governed by policy.",
        "th": "เป็นสิทธิ์พื้นฐานตามสถานะ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "All payroll records exceed the basic access normally justified by merely joining the organization.",
          "text_th": "ไม่ใช่สิทธิ์พื้นฐานทั่วไป"
        },
        {
          "letter": "B",
          "text_en": "Emergency recovery credentials are exceptional privileges, not a normal new-hire entitlement.",
          "text_th": "เป็นสิทธิ์พิเศษ"
        },
        {
          "letter": "C",
          "text_en": "Database administration is a privileged duty requiring its own business need and approval.",
          "text_th": "เป็นสิทธิ์เฉพาะหน้าที่"
        }
      ],
      "exam_tip": {
        "en": "An approved standard employee email entitlement is an example of birthright access based on employee status; the baseline must still be governed by policy.",
        "th": "เป็นสิทธิ์พื้นฐานตามสถานะ"
      }
    },
    "vocabulary": [
      {
        "en": "Baseline",
        "pronunciation_th": "เบสไลน์",
        "th": "ค่าหรือชุดมาตรฐาน"
      }
    ],
    "thinking_guide_th": "แยกสิทธิ์พื้นฐานจากสิทธิ์พิเศษ"
  },
  {
    "id": 666,
    "dom": 3,
    "question": "A project-sharing service uses owner-managed permissions with system enforcement. A consultant recommends replacing it with MAC solely because \"MAC is always more secure than DAC.\" No classification or access-policy requirement has yet been identified for the change. Which response is MOST appropriate?",
    "options": [
      "Approve the change because centrally defined policy removes the need to evaluate permissions",
      "Reject the change because DAC is always safer when users need to share files",
      "Approve the change because enforcing permissions in software makes a system MAC",
      "Compare the required access policy and risks with each model's authority and enforcement arrangements"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Neither model is universally most secure. A defensible choice depends on the required policy, delegated authority and effective implementation. Option A is incorrect: Central policy still requires appropriate design, administration and enforcement; the model label is not a substitute for evaluation. Option B is incorrect: This reverses the unsupported universal ranking instead of examining the actual policy and risk requirements. Option C is incorrect: DAC permissions can also be enforced by software. The distinction concerns policy authority and discretion, not whether software is used.",
    "short_explanation_en": "Choose access models for policy and risk requirements, not an unconditional DAC-versus-MAC ranking.",
    "question_th": "บริการแบ่งปันงานโครงการใช้สิทธิ์ที่เจ้าของจัดการและระบบบังคับใช้ ที่ปรึกษาเสนอให้เปลี่ยนเป็น MAC เพียงเพราะว่า \"MAC ปลอดภัยกว่า DAC เสมอ\" แต่ยังไม่ได้ระบุข้อกำหนดชั้นความลับหรือนโยบายเข้าถึงที่ต้องเปลี่ยน ควรตอบสนองอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "อนุมัติการเปลี่ยน เพราะนโยบายส่วนกลางทำให้ไม่ต้องประเมินสิทธิ์",
      "ปฏิเสธการเปลี่ยน เพราะ DAC ปลอดภัยกว่าเสมอเมื่อผู้ใช้ต้องแบ่งปันไฟล์",
      "อนุมัติการเปลี่ยน เพราะการบังคับสิทธิ์ด้วยซอฟต์แวร์ทำให้ระบบเป็น MAC",
      "เปรียบเทียบนโยบายเข้าถึงและความเสี่ยงที่ต้องรองรับกับอำนาจกำหนดสิทธิ์และการบังคับใช้ของแต่ละแบบ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ไม่มีแบบใดปลอดภัยที่สุดในทุกกรณี การเลือกที่อธิบายได้ต้องอิงนโยบายที่ต้องการ อำนาจที่มอบหมาย และการนำไปบังคับใช้จริง\n- ข้อ A ไม่ถูกต้อง: นโยบายส่วนกลางยังต้องออกแบบ บริหาร และบังคับใช้อย่างเหมาะสม ชื่อแบบจำลองไม่ได้ทดแทนการประเมิน\n- ข้อ B ไม่ถูกต้อง: วิธีนี้กลับด้านคำกล่าวเหมารวมที่ไม่มีหลักฐาน แทนที่จะตรวจข้อกำหนดนโยบายและความเสี่ยงจริง\n- ข้อ C ไม่ถูกต้อง: สิทธิ์ DAC บังคับใช้ด้วยซอฟต์แวร์ได้เช่นกัน ความต่างคืออำนาจนโยบายและดุลยพินิจ ไม่ใช่การมีซอฟต์แวร์",
    "explanation_detail": {
      "correct": {
        "en": "Neither model is universally most secure. A defensible choice depends on the required policy, delegated authority and effective implementation.",
        "th": "ไม่มีแบบใดปลอดภัยที่สุดในทุกกรณี การเลือกที่อธิบายได้ต้องอิงนโยบายที่ต้องการ อำนาจที่มอบหมาย และการนำไปบังคับใช้จริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Central policy still requires appropriate design, administration and enforcement; the model label is not a substitute for evaluation.",
          "text_th": "นโยบายส่วนกลางยังต้องออกแบบ บริหาร และบังคับใช้อย่างเหมาะสม ชื่อแบบจำลองไม่ได้ทดแทนการประเมิน"
        },
        {
          "letter": "B",
          "text_en": "This reverses the unsupported universal ranking instead of examining the actual policy and risk requirements.",
          "text_th": "วิธีนี้กลับด้านคำกล่าวเหมารวมที่ไม่มีหลักฐาน แทนที่จะตรวจข้อกำหนดนโยบายและความเสี่ยงจริง"
        },
        {
          "letter": "C",
          "text_en": "DAC permissions can also be enforced by software. The distinction concerns policy authority and discretion, not whether software is used.",
          "text_th": "สิทธิ์ DAC บังคับใช้ด้วยซอฟต์แวร์ได้เช่นกัน ความต่างคืออำนาจนโยบายและดุลยพินิจ ไม่ใช่การมีซอฟต์แวร์"
        }
      ]
    }
  },
  {
    "id": 667,
    "dom": 3,
    "question": "An employee signs in using a cryptographic security key. The key proves possession only after it verifies a local PIN known to the employee; the key and PIN are both required for each authentication. No separate account password is entered. Which assessment is MOST accurate?",
    "options": [
      "It uses possession and knowledge factors even though one physical authenticator is involved",
      "It is single-factor authentication because only one physical device is used",
      "It is single-factor authentication because a local PIN cannot contribute a knowledge factor",
      "It uses three factors because the device, its cryptographic key and the PIN count separately"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. MFA requires different factor types, not separate physical devices. The stated key proves possession and requires a knowledge factor to activate authentication. Option B is incorrect: A single authenticator can implement more than one factor when each required factor is verified as described. Option C is incorrect: A locally verified activation PIN can provide the knowledge factor for a multi-factor cryptographic authenticator. Option D is incorrect: The device and its protected key support possession in this scenario; counting components does not create another independent factor type.",
    "short_explanation_en": "MFA counts distinct factor types, not the number of devices, screens or authentication components.",
    "question_th": "พนักงานลงชื่อเข้าใช้ด้วยกุญแจความปลอดภัยแบบเข้ารหัส กุญแจจะพิสูจน์การครอบครองได้หลังตรวจ PIN ภายในอุปกรณ์ซึ่งพนักงานทราบเท่านั้น และต้องใช้ทั้งกุญแจและ PIN ในการยืนยันตัวตนแต่ละครั้ง โดยไม่กรอกรหัสผ่านบัญชีแยก การประเมินใดถูกต้องที่สุด?",
    "options_th": [
      "ใช้ปัจจัยการครอบครองและความรู้ แม้ใช้อุปกรณ์ยืนยันตัวตนทางกายภาพเพียงชิ้นเดียว",
      "เป็นการยืนยันตัวตนปัจจัยเดียว เพราะใช้อุปกรณ์ทางกายภาพเพียงชิ้นเดียว",
      "เป็นการยืนยันตัวตนปัจจัยเดียว เพราะ PIN ภายในอุปกรณ์ไม่อาจเป็นปัจจัยความรู้",
      "ใช้สามปัจจัย เพราะอุปกรณ์ กุญแจเข้ารหัส และ PIN นับแยกกัน"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: MFA ต้องใช้ปัจจัยต่างประเภท ไม่ใช่อุปกรณ์ทางกายภาพคนละชิ้น กุญแจตามที่ระบุพิสูจน์การครอบครองและต้องใช้ปัจจัยความรู้เพื่อเปิดใช้งานการยืนยันตัวตน\n- ข้อ B ไม่ถูกต้อง: อุปกรณ์ยืนยันตัวตนหนึ่งชิ้นรองรับหลายปัจจัยได้ เมื่อมีการตรวจแต่ละปัจจัยที่จำเป็นตามที่ระบุ\n- ข้อ C ไม่ถูกต้อง: PIN เปิดใช้งานที่ตรวจภายในอุปกรณ์เป็นปัจจัยความรู้ของอุปกรณ์ยืนยันตัวตนแบบเข้ารหัสหลายปัจจัยได้\n- ข้อ D ไม่ถูกต้อง: ในกรณีนี้อุปกรณ์กับกุญแจที่ปกป้องอยู่รองรับการครอบครอง การนับชิ้นส่วนไม่ได้เพิ่มประเภทปัจจัยที่เป็นอิสระ",
    "explanation_detail": {
      "correct": {
        "en": "MFA requires different factor types, not separate physical devices. The stated key proves possession and requires a knowledge factor to activate authentication.",
        "th": "MFA ต้องใช้ปัจจัยต่างประเภท ไม่ใช่อุปกรณ์ทางกายภาพคนละชิ้น กุญแจตามที่ระบุพิสูจน์การครอบครองและต้องใช้ปัจจัยความรู้เพื่อเปิดใช้งานการยืนยันตัวตน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A single authenticator can implement more than one factor when each required factor is verified as described.",
          "text_th": "อุปกรณ์ยืนยันตัวตนหนึ่งชิ้นรองรับหลายปัจจัยได้ เมื่อมีการตรวจแต่ละปัจจัยที่จำเป็นตามที่ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A locally verified activation PIN can provide the knowledge factor for a multi-factor cryptographic authenticator.",
          "text_th": "PIN เปิดใช้งานที่ตรวจภายในอุปกรณ์เป็นปัจจัยความรู้ของอุปกรณ์ยืนยันตัวตนแบบเข้ารหัสหลายปัจจัยได้"
        },
        {
          "letter": "D",
          "text_en": "The device and its protected key support possession in this scenario; counting components does not create another independent factor type.",
          "text_th": "ในกรณีนี้อุปกรณ์กับกุญแจที่ปกป้องอยู่รองรับการครอบครอง การนับชิ้นส่วนไม่ได้เพิ่มประเภทปัจจัยที่เป็นอิสระ"
        }
      ]
    }
  },
  {
    "id": 1528,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which is an example of a resource attribute in ABAC?",
    "options": [
      "The sensitivity of a requested document",
      "The current time",
      "The user's department",
      "The user's employee status"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Document sensitivity describes the target resource and is therefore a resource attribute.\nB. Incorrect: The current time is an environmental attribute.\nC. Incorrect: The user's department is a subject attribute rather than a property of the document.\nD. Incorrect: Employee status is a subject attribute rather than a property of the requested resource.",
    "short_explanation_en": "Document sensitivity describes the target resource and is therefore a resource attribute.",
    "question_th": "ข้อใดเป็นตัวอย่างคุณลักษณะของทรัพยากรใน ABAC?",
    "options_th": [
      "ระดับความอ่อนไหวของเอกสารที่ร้องขอ",
      "เวลาปัจจุบัน",
      "แผนกผู้ใช้",
      "สถานะพนักงานของผู้ใช้"
    ],
    "explanation_th": "A. ถูก: เป็นคุณสมบัติของทรัพยากร\nB. ผิด: เป็นคุณลักษณะสภาพแวดล้อม\nC. ผิด: เป็นคุณลักษณะผู้ร้องขอ\nD. ผิด: เป็นคุณลักษณะผู้ร้องขอ",
    "explanation_detail": {
      "correct": {
        "en": "Document sensitivity describes the target resource and is therefore a resource attribute.",
        "th": "เป็นคุณสมบัติของทรัพยากร"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The current time is an environmental attribute.",
          "text_th": "เป็นคุณลักษณะสภาพแวดล้อม"
        },
        {
          "letter": "C",
          "text_en": "The user's department is a subject attribute rather than a property of the document.",
          "text_th": "เป็นคุณลักษณะผู้ร้องขอ"
        },
        {
          "letter": "D",
          "text_en": "Employee status is a subject attribute rather than a property of the requested resource.",
          "text_th": "เป็นคุณลักษณะผู้ร้องขอ"
        }
      ],
      "exam_tip": {
        "en": "Document sensitivity describes the target resource and is therefore a resource attribute.",
        "th": "เป็นคุณสมบัติของทรัพยากร"
      }
    },
    "vocabulary": [
      {
        "en": "Sensitivity",
        "pronunciation_th": "เซนซิทิวิตี",
        "th": "ความอ่อนไหว"
      }
    ],
    "thinking_guide_th": "แยกผู้ร้องขอ ทรัพยากร และสภาพแวดล้อม"
  },
  {
    "id": 1411,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A hospital assigns permissions by job function. Which model is MOST appropriate?",
    "options": [
      "DAC",
      "ABAC based on device status",
      "RBAC",
      "MAC"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: DAC relies on resource-owner discretion rather than assigning a standard permission set by job function.\nB. Incorrect: Device-status-based ABAC addresses an attribute not specified as the basis for this job-function assignment.\nC. Correct: RBAC associates permissions with job roles, matching the hospital's stated job-function requirement.\nD. Incorrect: MAC emphasizes mandatory policy and classification labels rather than the stated job-function mapping.",
    "short_explanation_en": "RBAC associates permissions with job roles, matching the hospital's stated job-function requirement.",
    "question_th": "โรงพยาบาลกำหนดสิทธิ์ตามหน้าที่งาน โมเดลใดเหมาะสมที่สุด?",
    "options_th": [
      "ตามดุลยพินิจ",
      "ตามคุณลักษณะสถานะอุปกรณ์",
      "ตามบทบาท",
      "แบบบังคับ"
    ],
    "explanation_th": "A. ผิด: เจ้าของกำหนดสิทธิ์\nB. ผิด: เงื่อนไขอุปกรณ์ไม่ใช่เกณฑ์ที่ถาม\nC. ถูก: ตรงกับหน้าที่งาน\nD. ผิด: เน้นนโยบายบังคับและป้ายกำกับ",
    "explanation_detail": {
      "correct": {
        "en": "RBAC associates permissions with job roles, matching the hospital's stated job-function requirement.",
        "th": "ตรงกับหน้าที่งาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DAC relies on resource-owner discretion rather than assigning a standard permission set by job function.",
          "text_th": "เจ้าของกำหนดสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "Device-status-based ABAC addresses an attribute not specified as the basis for this job-function assignment.",
          "text_th": "เงื่อนไขอุปกรณ์ไม่ใช่เกณฑ์ที่ถาม"
        },
        {
          "letter": "D",
          "text_en": "MAC emphasizes mandatory policy and classification labels rather than the stated job-function mapping.",
          "text_th": "เน้นนโยบายบังคับและป้ายกำกับ"
        }
      ],
      "exam_tip": {
        "en": "RBAC associates permissions with job roles, matching the hospital's stated job-function requirement.",
        "th": "ตรงกับหน้าที่งาน"
      }
    },
    "vocabulary": [
      {
        "en": "MOST",
        "pronunciation_th": "โมสต์",
        "th": "มากที่สุด"
      },
      {
        "en": "Job function",
        "pronunciation_th": "จ็อบฟังก์ชัน",
        "th": "หน้าที่งาน"
      },
      {
        "en": "Appropriate",
        "pronunciation_th": "อะโพรพริเอท",
        "th": "เหมาะสม"
      }
    ],
    "thinking_guide_th": "MOST = มากที่สุด — ระบุเกณฑ์หลักที่ใช้มอบสิทธิ์"
  },
  {
    "id": 668,
    "dom": 3,
    "question": "An AI-assisted identity tool flags two sign-ins from distant locations within a few minutes. The alert has low confidence, there are no corroborating indicators, and the analyst's procedure calls for validating sign-in context before choosing a response. Which action is MOST appropriate?",
    "options": [
      "Require a password reset and close the alert without reviewing the flagged sign-ins",
      "Wait for another alert before recording or investigating this event",
      "Review the timestamps, network context and related logs, then follow the authorized response process",
      "Close the alert solely on the employee's confirmation that the sign-ins are familiar"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Behavioral analytics supplies evidence to assess, not a conclusive verdict. Validating context supports a proportionate response under the stated procedure. Option A is incorrect: A reset alone does not validate what triggered the alert or satisfy the stated investigation procedure. It may be part of a response after assessment. Option B is incorrect: Lack of corroboration limits certainty but does not justify ignoring the prescribed validation of the current alert. Option D is incorrect: The employee's account is useful context, but the procedure still requires validating sign-in evidence rather than treating the reply alone as verification.",
    "short_explanation_en": "AI-assisted risk signals require contextual assessment and do not themselves constitute an MFA factor.",
    "question_th": "เครื่องมืออัตลักษณ์ที่ใช้ AI ช่วยแจ้งเตือนการลงชื่อเข้าใช้สองครั้งจากสถานที่ห่างกันในเวลาไม่กี่นาที การแจ้งเตือนมีความเชื่อมั่นต่ำ ไม่มีตัวบ่งชี้อื่นสนับสนุน และขั้นตอนของนักวิเคราะห์กำหนดให้ตรวจสอบบริบทการเข้าใช้ก่อนเลือกวิธีตอบสนอง การกระทำใดเหมาะสมที่สุด?",
    "options_th": [
      "บังคับเปลี่ยนรหัสผ่าน และปิดการแจ้งเตือนโดยไม่ตรวจเหตุการณ์ลงชื่อเข้าใช้ที่ถูกแจ้ง",
      "รอการแจ้งเตือนอีกครั้งก่อนบันทึกหรือตรวจสอบเหตุการณ์นี้",
      "ทบทวนเวลา บริบทเครือข่าย และบันทึกที่เกี่ยวข้อง แล้วดำเนินการตอบสนองตามอำนาจที่กำหนด",
      "ปิดการแจ้งเตือนโดยอาศัยเพียงคำยืนยันของพนักงานว่าคุ้นเคยกับการลงชื่อเข้าใช้เหล่านั้น"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การวิเคราะห์พฤติกรรมให้หลักฐานเพื่อประเมิน ไม่ใช่ข้อสรุปเด็ดขาด การตรวจบริบทช่วยเลือกการตอบสนองที่เหมาะสมตามขั้นตอนที่ระบุ\n- ข้อ A ไม่ถูกต้อง: การเปลี่ยนรหัสผ่านเพียงอย่างเดียวไม่ได้ตรวจสอบสาเหตุการแจ้งเตือนหรือทำตามขั้นตอนสืบหาที่ระบุ แต่อาจเป็นส่วนหนึ่งของการตอบสนองหลังประเมิน\n- ข้อ B ไม่ถูกต้อง: การไม่มีหลักฐานอื่นสนับสนุนจำกัดความแน่นอน แต่ไม่ได้เป็นเหตุให้งดตรวจสอบการแจ้งเตือนปัจจุบันตามขั้นตอน\n- ข้อ D ไม่ถูกต้อง: คำชี้แจงของพนักงานเป็นบริบทที่มีประโยชน์ แต่ขั้นตอนยังต้องตรวจหลักฐานการเข้าใช้ ไม่ใช่ถือคำตอบเพียงอย่างเดียวว่าเป็นการตรวจสอบแล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Behavioral analytics supplies evidence to assess, not a conclusive verdict. Validating context supports a proportionate response under the stated procedure.",
        "th": "การวิเคราะห์พฤติกรรมให้หลักฐานเพื่อประเมิน ไม่ใช่ข้อสรุปเด็ดขาด การตรวจบริบทช่วยเลือกการตอบสนองที่เหมาะสมตามขั้นตอนที่ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A reset alone does not validate what triggered the alert or satisfy the stated investigation procedure. It may be part of a response after assessment.",
          "text_th": "การเปลี่ยนรหัสผ่านเพียงอย่างเดียวไม่ได้ตรวจสอบสาเหตุการแจ้งเตือนหรือทำตามขั้นตอนสืบหาที่ระบุ แต่อาจเป็นส่วนหนึ่งของการตอบสนองหลังประเมิน"
        },
        {
          "letter": "B",
          "text_en": "Lack of corroboration limits certainty but does not justify ignoring the prescribed validation of the current alert.",
          "text_th": "การไม่มีหลักฐานอื่นสนับสนุนจำกัดความแน่นอน แต่ไม่ได้เป็นเหตุให้งดตรวจสอบการแจ้งเตือนปัจจุบันตามขั้นตอน"
        },
        {
          "letter": "D",
          "text_en": "The employee's account is useful context, but the procedure still requires validating sign-in evidence rather than treating the reply alone as verification.",
          "text_th": "คำชี้แจงของพนักงานเป็นบริบทที่มีประโยชน์ แต่ขั้นตอนยังต้องตรวจหลักฐานการเข้าใช้ ไม่ใช่ถือคำตอบเพียงอย่างเดียวว่าเป็นการตรวจสอบแล้ว"
        }
      ]
    }
  },
  {
    "id": 1529,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An employee starts next Monday. An account is prepared today. Which control BEST prevents early access?",
    "options": [
      "Delete the approved role",
      "Grant administrator access temporarily",
      "Keep the account disabled until the approved start date",
      "Send the password today and enable access"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Deleting the approved role does not provide the required delayed account activation and may remove legitimate future access.\nB. Incorrect: Temporary administrative access before the start date would increase early access risk.\nC. Correct: Prepare the account but keep access disabled until the approved start date so it cannot be used early.\nD. Incorrect: Sending credentials and enabling access today permits the early access the control must prevent.",
    "short_explanation_en": "Prepare the account but keep access disabled until the approved start date so it cannot be used early.",
    "question_th": "พนักงานเริ่มงานวันจันทร์หน้า บัญชีถูกเตรียมวันนี้ การควบคุมใดป้องกันการเข้าถึงก่อนเวลาได้ดีที่สุด?",
    "options_th": [
      "ลบบทบาทที่อนุมัติ",
      "ให้สิทธิ์ผู้ดูแลชั่วคราว",
      "ปิดบัญชีไว้จนถึงวันเริ่มงานที่อนุมัติ",
      "ส่งรหัสผ่านและเปิดสิทธิ์วันนี้"
    ],
    "explanation_th": "A. ผิด: ไม่จำเป็นต่อการควบคุมเวลา\nB. ผิด: เพิ่มความเสี่ยงโดยไม่จำเป็น\nC. ถูก: ป้องกันการใช้ก่อนกำหนด\nD. ผิด: เปิดช่องให้เข้าถึงก่อนเวลา",
    "explanation_detail": {
      "correct": {
        "en": "Prepare the account but keep access disabled until the approved start date so it cannot be used early.",
        "th": "ป้องกันการใช้ก่อนกำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Deleting the approved role does not provide the required delayed account activation and may remove legitimate future access.",
          "text_th": "ไม่จำเป็นต่อการควบคุมเวลา"
        },
        {
          "letter": "B",
          "text_en": "Temporary administrative access before the start date would increase early access risk.",
          "text_th": "เพิ่มความเสี่ยงโดยไม่จำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Sending credentials and enabling access today permits the early access the control must prevent.",
          "text_th": "เปิดช่องให้เข้าถึงก่อนเวลา"
        }
      ],
      "exam_tip": {
        "en": "Prepare the account but keep access disabled until the approved start date so it cannot be used early.",
        "th": "ป้องกันการใช้ก่อนกำหนด"
      }
    },
    "vocabulary": [
      {
        "en": "Start date",
        "pronunciation_th": "สตาร์ต เดต",
        "th": "วันเริ่มงาน"
      }
    ],
    "thinking_guide_th": "แยกการเตรียมบัญชีจากการเปิดใช้งาน"
  },
  {
    "id": 669,
    "dom": 3,
    "question": "An administrator has approved ordinary-user and privileged accounts in the same management system. The IAM team needs to keep the accounts distinct while showing that both belong to the same employee. Which record design BEST supports this requirement?",
    "options": [
      "Combine the two accounts into one privileged account used for all work",
      "Maintain the accounts as unrelated identities with no employee linkage",
      "Replace the privileged account with a team account shared by all administrators",
      "Give each account a distinct identifier and link both records to the employee's verified identity"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. An identity, an account and its identifier are distinct concepts. Separate account identifiers with a verified employee linkage preserve both separation and accountability. Option A is incorrect: Combining them removes the required distinction between ordinary and privileged accounts. Option B is incorrect: This preserves distinct records but fails to establish the required common responsible employee. Option C is incorrect: A shared team identity obscures the individual linkage the requirement is trying to preserve.",
    "short_explanation_en": "Distinct accounts can link to one responsible identity without sharing an account identifier.",
    "question_th": "ผู้ดูแลระบบได้รับอนุมัติให้มีบัญชีผู้ใช้ทั่วไปและบัญชีสิทธิ์สูงในระบบจัดการเดียวกัน ทีม IAM ต้องแยกสองบัญชีให้ชัด แต่แสดงว่าทั้งคู่เป็นของพนักงานคนเดียว การออกแบบระเบียนใดเหมาะสมที่สุด?",
    "options_th": [
      "รวมสองบัญชีเป็นบัญชีสิทธิ์สูงบัญชีเดียวเพื่อใช้ทุกงาน",
      "เก็บสองบัญชีเป็นอัตลักษณ์ที่ไม่เกี่ยวข้องกันโดยไม่เชื่อมกับพนักงาน",
      "แทนบัญชีสิทธิ์สูงด้วยบัญชีทีมที่ผู้ดูแลทุกคนใช้ร่วมกัน",
      "กำหนดตัวระบุแยกให้แต่ละบัญชี และเชื่อมทั้งสองระเบียนกับอัตลักษณ์พนักงานที่ตรวจสอบแล้ว"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: อัตลักษณ์ บัญชี และตัวระบุเป็นคนละแนวคิด การแยกตัวระบุบัญชีพร้อมเชื่อมกับพนักงานที่ตรวจสอบแล้วรักษาทั้งการแยกบัญชีและความรับผิดชอบ\n- ข้อ A ไม่ถูกต้อง: การรวมบัญชีทำให้ไม่สามารถแยกบัญชีทั่วไปกับบัญชีสิทธิ์สูงได้ตามที่ต้องการ\n- ข้อ B ไม่ถูกต้อง: วิธีนี้แยกระเบียนได้ แต่ไม่แสดงพนักงานผู้รับผิดชอบร่วมกันตามที่ต้องการ\n- ข้อ C ไม่ถูกต้อง: ตัวตนทีมร่วมทำให้ความเชื่อมโยงถึงบุคคลที่ต้องการรักษาไม่ชัดเจน",
    "explanation_detail": {
      "correct": {
        "en": "An identity, an account and its identifier are distinct concepts. Separate account identifiers with a verified employee linkage preserve both separation and accountability.",
        "th": "อัตลักษณ์ บัญชี และตัวระบุเป็นคนละแนวคิด การแยกตัวระบุบัญชีพร้อมเชื่อมกับพนักงานที่ตรวจสอบแล้วรักษาทั้งการแยกบัญชีและความรับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Combining them removes the required distinction between ordinary and privileged accounts.",
          "text_th": "การรวมบัญชีทำให้ไม่สามารถแยกบัญชีทั่วไปกับบัญชีสิทธิ์สูงได้ตามที่ต้องการ"
        },
        {
          "letter": "B",
          "text_en": "This preserves distinct records but fails to establish the required common responsible employee.",
          "text_th": "วิธีนี้แยกระเบียนได้ แต่ไม่แสดงพนักงานผู้รับผิดชอบร่วมกันตามที่ต้องการ"
        },
        {
          "letter": "C",
          "text_en": "A shared team identity obscures the individual linkage the requirement is trying to preserve.",
          "text_th": "ตัวตนทีมร่วมทำให้ความเชื่อมโยงถึงบุคคลที่ต้องการรักษาไม่ชัดเจน"
        }
      ]
    }
  },
  {
    "id": 1530,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which standard is designed to automate user account provisioning between systems?",
    "options": [
      "SCIM",
      "DNS",
      "SAML",
      "SMTP"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: SCIM standardizes provisioning and management of identity resources such as users and groups across systems.\nB. Incorrect: DNS provides name resolution rather than user-account lifecycle provisioning.\nC. Incorrect: SAML communicates security assertions; account creation may be integrated by a product, but SCIM is the listed standard specifically designed for provisioning and identity-resource management.\nD. Incorrect: SMTP transports email rather than standardizing user and group provisioning.",
    "short_explanation_en": "SCIM standardizes provisioning and management of identity resources such as users and groups across systems.",
    "question_th": "มาตรฐานใดออกแบบเพื่อสร้างและจัดการบัญชีระหว่างระบบโดยอัตโนมัติ?",
    "options_th": [
      "มาตรฐาน SCIM",
      "ระบบ DNS",
      "มาตรฐาน SAML",
      "โปรโตคอล SMTP"
    ],
    "explanation_th": "A. ถูก: ใช้แลกเปลี่ยนและจัดการข้อมูลผู้ใช้และกลุ่ม\nB. ผิด: แปลงชื่อโดเมน\nC. ผิด: เน้นแลกเปลี่ยน assertion ด้านตัวตน\nD. ผิด: ส่งอีเมล",
    "explanation_detail": {
      "correct": {
        "en": "SCIM standardizes provisioning and management of identity resources such as users and groups across systems.",
        "th": "ใช้แลกเปลี่ยนและจัดการข้อมูลผู้ใช้และกลุ่ม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "DNS provides name resolution rather than user-account lifecycle provisioning.",
          "text_th": "แปลงชื่อโดเมน"
        },
        {
          "letter": "C",
          "text_en": "SAML communicates security assertions; account creation may be integrated by a product, but SCIM is the listed standard specifically designed for provisioning and identity-resource management.",
          "text_th": "เน้นแลกเปลี่ยน assertion ด้านตัวตน"
        },
        {
          "letter": "D",
          "text_en": "SMTP transports email rather than standardizing user and group provisioning.",
          "text_th": "ส่งอีเมล"
        }
      ],
      "exam_tip": {
        "en": "SCIM standardizes provisioning and management of identity resources such as users and groups across systems.",
        "th": "ใช้แลกเปลี่ยนและจัดการข้อมูลผู้ใช้และกลุ่ม"
      }
    },
    "vocabulary": [
      {
        "en": "Provisioning",
        "pronunciation_th": "โพรวิชันนิง",
        "th": "การจัดเตรียมบัญชีและสิทธิ์"
      }
    ],
    "thinking_guide_th": "แยกการจัดการบัญชีจากการเข้าสู่ระบบ"
  },
  {
    "id": 1412,
    "dom": 3,
    "difficulty": "medium",
    "question": "A transfer to Finance has been approved and the old role is no longer needed. The new role is assigned. What should happen NEXT?",
    "options": [
      "Remove obsolete role permissions",
      "Add all HR permissions",
      "Keep old permissions indefinitely",
      "Create a shared account"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The new Finance role is already assigned and the old role is unnecessary, so remove obsolete permissions next to prevent privilege creep.\nB. Incorrect: HR permissions are unrelated to the approved Finance transfer and would add unnecessary access.\nC. Incorrect: Keeping unneeded old permissions indefinitely causes privilege creep.\nD. Incorrect: A shared account weakens individual accountability and does not remove obsolete role permissions.",
    "short_explanation_en": "The new Finance role is already assigned and the old role is unnecessary, so remove obsolete permissions next to prevent privilege creep.",
    "question_th": "อนุมัติการย้ายไปฝ่ายการเงินแล้วและไม่ต้องใช้บทบาทเดิมอีก มอบบทบาทใหม่แล้ว ควรทำอะไรต่อ?",
    "options_th": [
      "นำสิทธิ์บทบาทเดิมที่ไม่จำเป็นออก",
      "เพิ่มสิทธิ์ HR ทั้งหมด",
      "เก็บสิทธิ์เดิมไม่มีกำหนด",
      "สร้างบัญชีร่วม"
    ],
    "explanation_th": "A. ถูก: ป้องกันการสะสมสิทธิ์\nB. ผิด: ไม่เกี่ยวกับบทบาทใหม่\nC. ผิด: ทำให้สิทธิ์เกินจำเป็น\nD. ผิด: ลดความรับผิดชอบรายบุคคล",
    "explanation_detail": {
      "correct": {
        "en": "The new Finance role is already assigned and the old role is unnecessary, so remove obsolete permissions next to prevent privilege creep.",
        "th": "ป้องกันการสะสมสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "HR permissions are unrelated to the approved Finance transfer and would add unnecessary access.",
          "text_th": "ไม่เกี่ยวกับบทบาทใหม่"
        },
        {
          "letter": "C",
          "text_en": "Keeping unneeded old permissions indefinitely causes privilege creep.",
          "text_th": "ทำให้สิทธิ์เกินจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "A shared account weakens individual accountability and does not remove obsolete role permissions.",
          "text_th": "ลดความรับผิดชอบรายบุคคล"
        }
      ],
      "exam_tip": {
        "en": "The new Finance role is already assigned and the old role is unnecessary, so remove obsolete permissions next to prevent privilege creep.",
        "th": "ป้องกันการสะสมสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "NEXT",
        "pronunciation_th": "เน็กซ์ต์",
        "th": "ถัดไป"
      },
      {
        "en": "Obsolete",
        "pronunciation_th": "ออบซะลีต",
        "th": "ล้าสมัยหรือไม่จำเป็นแล้ว"
      },
      {
        "en": "Transfer",
        "pronunciation_th": "แทรนส์เฟอร์",
        "th": "ย้าย"
      }
    ],
    "thinking_guide_th": "NEXT = ถัดไป — ดูว่าส่วนใดของการเปลี่ยนบทบาทยังไม่เสร็จ"
  },
  {
    "id": 1066,
    "dom": 3,
    "question": "Two unrelated organizations each have a local account displayed as 'rlee'. Their directories use independent namespaces, and no verified account-linking evidence is available. Which conclusion is justified?",
    "options": [
      "The accounts represent the same person because usernames are globally unique",
      "The matching names alone do not establish that the accounts represent the same person",
      "One account must be fraudulent because duplicate names cannot be legitimate",
      "Permissions can be copied between the accounts because their identifiers match"
    ],
    "correct_idx": 1,
    "explanation": "An identifier has meaning within a scope. Equal display strings across independent namespaces do not establish entity linkage.\n\nA: Local usernames are not stated to be globally unique.\nC: Independent namespaces can legitimately contain the same identifier string.\nD: A name match establishes neither common ownership nor an approved permission assignment.",
    "short_explanation_en": "An identifier has meaning within a scope. Equal display strings across independent namespaces do not establish entity linkage.",
    "question_th": "องค์กรสองแห่งที่ไม่เกี่ยวข้องกันต่างมีบัญชีภายในแสดงชื่อว่า rlee ไดเรกทอรีใช้เนมสเปซแยกกัน และยังไม่มีหลักฐานเชื่อมโยงบัญชีที่ตรวจสอบแล้ว ข้อสรุปใดมีเหตุผลรองรับ?",
    "options_th": [
      "บัญชีแทนบุคคลเดียวกันเพราะชื่อผู้ใช้ไม่ซ้ำกันทั่วโลก",
      "ชื่อที่ตรงกันเพียงอย่างเดียวไม่ได้ยืนยันว่าบัญชีแทนบุคคลเดียวกัน",
      "บัญชีหนึ่งต้องปลอมเพราะชื่อซ้ำไม่อาจถูกต้องได้",
      "คัดลอกสิทธิ์ระหว่างบัญชีได้เพราะตัวระบุตรงกัน"
    ],
    "explanation_th": "ตัวระบุมีความหมายภายในขอบเขตหนึ่ง ข้อความชื่อที่เท่ากันข้ามเนมสเปซอิสระไม่ได้ยืนยันการเชื่อมโยงบุคคล\n\nA: โจทย์ไม่ได้ระบุว่าชื่อผู้ใช้ภายในต้องไม่ซ้ำกันทั่วโลก\nC: เนมสเปซแยกกันอาจมีข้อความตัวระบุเดียวกันโดยถูกต้องได้\nD: ชื่อที่ตรงกันไม่ได้ยืนยันเจ้าของร่วมกันหรือการอนุมัติให้สิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "An identifier has meaning within a scope. Equal display strings across independent namespaces do not establish entity linkage.",
        "th": "ตัวระบุมีความหมายภายในขอบเขตหนึ่ง ข้อความชื่อที่เท่ากันข้ามเนมสเปซอิสระไม่ได้ยืนยันการเชื่อมโยงบุคคล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Local usernames are not stated to be globally unique.",
          "text_th": "โจทย์ไม่ได้ระบุว่าชื่อผู้ใช้ภายในต้องไม่ซ้ำกันทั่วโลก"
        },
        {
          "letter": "C",
          "text_en": "Independent namespaces can legitimately contain the same identifier string.",
          "text_th": "เนมสเปซแยกกันอาจมีข้อความตัวระบุเดียวกันโดยถูกต้องได้"
        },
        {
          "letter": "D",
          "text_en": "A name match establishes neither common ownership nor an approved permission assignment.",
          "text_th": "ชื่อที่ตรงกันไม่ได้ยืนยันเจ้าของร่วมกันหรือการอนุมัติให้สิทธิ์"
        }
      ]
    }
  },
  {
    "id": 1531,
    "dom": 3,
    "difficulty": "easy",
    "question": "What should an access reviewer compare with actual permissions?",
    "options": [
      "The oldest password only",
      "The user's preferred wallpaper",
      "The number of monitors",
      "Current approved business requirements"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Password age alone does not establish whether assigned permissions remain appropriate.\nB. Incorrect: A wallpaper preference has no bearing on approved business access needs.\nC. Incorrect: Monitor count does not determine the user's authorized permissions.\nD. Correct: Compare actual permissions with current approved business requirements to identify access that is missing or no longer justified.",
    "short_explanation_en": "Compare actual permissions with current approved business requirements to identify access that is missing or no longer justified.",
    "question_th": "ผู้ทบทวนสิทธิ์ควรเปรียบเทียบสิทธิ์จริงกับอะไร?",
    "options_th": [
      "เฉพาะรหัสผ่านที่เก่าที่สุด",
      "ภาพพื้นหลังที่ผู้ใช้ชอบ",
      "จำนวนจอภาพ",
      "ความต้องการทางธุรกิจปัจจุบันที่อนุมัติ"
    ],
    "explanation_th": "A. ผิด: ไม่แสดงความเหมาะสมของสิทธิ์\nB. ผิด: ไม่เกี่ยวกับสิทธิ์\nC. ผิด: ไม่แสดงความจำเป็น\nD. ถูก: ใช้ตัดสินว่าสิทธิ์ยังจำเป็นหรือไม่",
    "explanation_detail": {
      "correct": {
        "en": "Compare actual permissions with current approved business requirements to identify access that is missing or no longer justified.",
        "th": "ใช้ตัดสินว่าสิทธิ์ยังจำเป็นหรือไม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Password age alone does not establish whether assigned permissions remain appropriate.",
          "text_th": "ไม่แสดงความเหมาะสมของสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "A wallpaper preference has no bearing on approved business access needs.",
          "text_th": "ไม่เกี่ยวกับสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Monitor count does not determine the user's authorized permissions.",
          "text_th": "ไม่แสดงความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Compare actual permissions with current approved business requirements to identify access that is missing or no longer justified.",
        "th": "ใช้ตัดสินว่าสิทธิ์ยังจำเป็นหรือไม่"
      }
    },
    "vocabulary": [
      {
        "en": "Actual",
        "pronunciation_th": "แอ็กชวล",
        "th": "ที่มีอยู่จริง"
      }
    ],
    "thinking_guide_th": "ตรวจความสอดคล้องกับหน้าที่ปัจจุบัน"
  },
  {
    "id": 1067,
    "dom": 3,
    "question": "In NIST digital-identity terminology, a service records a binding between a subscriber's identity, an identifier and an issued authenticator. The subscriber controls the authenticator to demonstrate authentication. What is the recorded binding called?",
    "options": [
      "A credential",
      "An authenticator",
      "An authorization policy",
      "An audit event"
    ],
    "correct_idx": 0,
    "explanation": "NIST distinguishes the credential binding from the authenticator used to demonstrate control. It is not universally just a username/password pair.\n\nB: The authenticator is the controlled secret or device, not the binding described here.\nC: An authorization policy governs permitted resource actions, not this identity-to-authenticator binding.\nD: An audit event records an action; it is not the identity binding being defined.",
    "short_explanation_en": "NIST distinguishes the credential binding from the authenticator used to demonstrate control. It is not universally just a username/password pair.",
    "question_th": "ตามศัพท์อัตลักษณ์ดิจิทัลของ NIST บริการบันทึกการผูกอัตลักษณ์ของผู้ใช้บริการผ่านตัวระบุเข้ากับสิ่งที่ใช้พิสูจน์ตัวตนที่ออกให้ ผู้ใช้ควบคุมสิ่งนั้นเพื่อแสดงการพิสูจน์ตัวตน การผูกที่บันทึกไว้นี้เรียกว่าอะไร?",
    "options_th": [
      "Credential",
      "Authenticator",
      "นโยบายกำหนดสิทธิ์เข้าถึง",
      "เหตุการณ์ในบันทึกตรวจสอบ"
    ],
    "explanation_th": "NIST แยกการผูกที่เรียกว่า Credential ออกจาก Authenticator ที่ใช้แสดงการควบคุม จึงไม่ได้หมายถึงคู่ชื่อผู้ใช้กับรหัสผ่านในทุกกรณี\n\nB: Authenticator คือความลับหรืออุปกรณ์ที่ควบคุม ไม่ใช่การผูกที่อธิบายนี้\nC: นโยบายกำหนดสิทธิ์ควบคุมการกระทำกับทรัพยากร ไม่ใช่การผูกอัตลักษณ์กับสิ่งที่ใช้พิสูจน์ตัวตน\nD: เหตุการณ์ในบันทึกแสดงการกระทำ ไม่ใช่การผูกอัตลักษณ์ที่กำลังนิยาม",
    "explanation_detail": {
      "correct": {
        "en": "NIST distinguishes the credential binding from the authenticator used to demonstrate control. It is not universally just a username/password pair.",
        "th": "NIST แยกการผูกที่เรียกว่า Credential ออกจาก Authenticator ที่ใช้แสดงการควบคุม จึงไม่ได้หมายถึงคู่ชื่อผู้ใช้กับรหัสผ่านในทุกกรณี"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The authenticator is the controlled secret or device, not the binding described here.",
          "text_th": "Authenticator คือความลับหรืออุปกรณ์ที่ควบคุม ไม่ใช่การผูกที่อธิบายนี้"
        },
        {
          "letter": "C",
          "text_en": "An authorization policy governs permitted resource actions, not this identity-to-authenticator binding.",
          "text_th": "นโยบายกำหนดสิทธิ์ควบคุมการกระทำกับทรัพยากร ไม่ใช่การผูกอัตลักษณ์กับสิ่งที่ใช้พิสูจน์ตัวตน"
        },
        {
          "letter": "D",
          "text_en": "An audit event records an action; it is not the identity binding being defined.",
          "text_th": "เหตุการณ์ในบันทึกแสดงการกระทำ ไม่ใช่การผูกอัตลักษณ์ที่กำลังนิยาม"
        }
      ]
    }
  },
  {
    "id": 1413,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "HR confirms an employee has left and policy requires immediate access removal. What should IT do FIRST?",
    "options": [
      "Delete audit logs",
      "Transfer all permissions to a colleague",
      "Wait for the annual review",
      "Disable the employee’s access"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Deleting audit logs destroys evidence and does not revoke the employee's access.\nB. Incorrect: Transferring every permission to a colleague does not disable the departed employee and may grant excess access.\nC. Incorrect: Waiting for an annual review violates the stated immediate-removal requirement.\nD. Correct: Disable the departed employee's access first in accordance with the immediate-removal policy, including applicable active access paths.",
    "short_explanation_en": "Disable the departed employee's access first in accordance with the immediate-removal policy, including applicable active access paths.",
    "question_th": "HR ยืนยันว่าพนักงานออกแล้วและนโยบายกำหนดให้ยกเลิกสิทธิ์ทันที IT ควรทำอะไรเป็นอันดับแรก?",
    "options_th": [
      "ลบบันทึกตรวจสอบ",
      "โอนสิทธิ์ทั้งหมดให้เพื่อนร่วมงาน",
      "รอทบทวนประจำปี",
      "ปิดการเข้าถึงของพนักงาน"
    ],
    "explanation_th": "A. ผิด: ทำลายหลักฐานโดยไม่หยุดสิทธิ์\nB. ผิด: อาจให้สิทธิ์เกินจำเป็น\nC. ผิด: ล่าช้าขัดนโยบาย\nD. ถูก: หยุดการเข้าถึงตามนโยบายทันที",
    "explanation_detail": {
      "correct": {
        "en": "Disable the departed employee's access first in accordance with the immediate-removal policy, including applicable active access paths.",
        "th": "หยุดการเข้าถึงตามนโยบายทันที"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Deleting audit logs destroys evidence and does not revoke the employee's access.",
          "text_th": "ทำลายหลักฐานโดยไม่หยุดสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "Transferring every permission to a colleague does not disable the departed employee and may grant excess access.",
          "text_th": "อาจให้สิทธิ์เกินจำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Waiting for an annual review violates the stated immediate-removal requirement.",
          "text_th": "ล่าช้าขัดนโยบาย"
        }
      ],
      "exam_tip": {
        "en": "Disable the departed employee's access first in accordance with the immediate-removal policy, including applicable active access paths.",
        "th": "หยุดการเข้าถึงตามนโยบายทันที"
      }
    },
    "vocabulary": [
      {
        "en": "FIRST",
        "pronunciation_th": "เฟิร์สต์",
        "th": "อันดับแรก"
      },
      {
        "en": "Immediate",
        "pronunciation_th": "อิมีเดียต",
        "th": "ทันที"
      },
      {
        "en": "Disable",
        "pronunciation_th": "ดิสเอเบิล",
        "th": "ปิดใช้งาน"
      }
    ],
    "thinking_guide_th": "FIRST = อันดับแรก — ยึดเงื่อนไขเวลาในนโยบาย"
  },
  {
    "id": 1532,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which information is MOST useful when provisioning a temporary contractor account?",
    "options": [
      "Office wall color",
      "Favorite browser",
      "Personal social media followers",
      "Approved sponsor and contract end date"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Wall color does not identify the accountable sponsor or permitted duration of access.\nB. Incorrect: A preferred browser does not establish who authorizes the account or when it should expire.\nC. Incorrect: Social-media follower counts do not justify contractor access.\nD. Correct: An approved sponsor establishes accountability, and the contract end date supports appropriate time limits and offboarding.",
    "short_explanation_en": "An approved sponsor establishes accountability, and the contract end date supports appropriate time limits and offboarding.",
    "question_th": "ข้อมูลใดมีประโยชน์ที่สุดเมื่อสร้างบัญชีผู้รับเหมาชั่วคราว?",
    "options_th": [
      "สีผนังสำนักงาน",
      "เบราว์เซอร์ที่ชอบ",
      "ผู้ติดตามโซเชียลส่วนตัว",
      "ผู้รับผิดชอบที่อนุมัติและวันสิ้นสุดสัญญา"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวข้อง\nB. ผิด: ไม่กำหนดสิทธิ์\nC. ผิด: ไม่ใช่ข้อมูลอนุมัติสิทธิ์\nD. ถูก: ช่วยกำหนดความรับผิดชอบและอายุสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "An approved sponsor establishes accountability, and the contract end date supports appropriate time limits and offboarding.",
        "th": "ช่วยกำหนดความรับผิดชอบและอายุสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Wall color does not identify the accountable sponsor or permitted duration of access.",
          "text_th": "ไม่เกี่ยวข้อง"
        },
        {
          "letter": "B",
          "text_en": "A preferred browser does not establish who authorizes the account or when it should expire.",
          "text_th": "ไม่กำหนดสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Social-media follower counts do not justify contractor access.",
          "text_th": "ไม่ใช่ข้อมูลอนุมัติสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "An approved sponsor establishes accountability, and the contract end date supports appropriate time limits and offboarding.",
        "th": "ช่วยกำหนดความรับผิดชอบและอายุสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Sponsor",
        "pronunciation_th": "สปอนเซอร์",
        "th": "ผู้รับผิดชอบสนับสนุน"
      }
    ],
    "thinking_guide_th": "คิดถึงผู้รับผิดชอบและระยะเวลาการเข้าถึง"
  },
  {
    "id": 1068,
    "dom": 3,
    "question": "A new analyst's approved access consists of the standard reporting role. A peer has that role plus a separately approved payment-release exception for another duty. The new analyst does not perform that duty. Which initial provisioning choice best follows the approved scope?",
    "options": [
      "Copy all of the peer's rights to ensure identical starting access",
      "Copy the exception temporarily and remove it at the next review",
      "Ask the new analyst to use the peer's account for reports",
      "Assign the standard reporting role without copying the peer's exception"
    ],
    "correct_idx": 3,
    "explanation": "The initial grant should implement the new analyst's approved needs. A peer's legitimate additional duty does not extend this authorization.\n\nA: This would include an exception outside the new analyst's approved duties.\nB: A later review does not authorize an unnecessary initial grant.\nC: Account sharing would not implement the approved individual provisioning.",
    "short_explanation_en": "The initial grant should implement the new analyst's approved needs. A peer's legitimate additional duty does not extend this authorization.",
    "question_th": "สิทธิ์ที่อนุมัติให้นักวิเคราะห์ใหม่มีเพียงบทบาทรายงานมาตรฐาน เพื่อนร่วมงานมีบทบาทนี้และข้อยกเว้นปล่อยการชำระเงินที่อนุมัติแยกสำหรับอีกหน้าที่ นักวิเคราะห์ใหม่ไม่ได้ทำหน้าที่นั้น การจัดเตรียมสิทธิ์เริ่มต้นแบบใดเป็นไปตามขอบเขตที่อนุมัติได้ดีที่สุด?",
    "options_th": [
      "คัดลอกสิทธิ์ทั้งหมดของเพื่อนเพื่อให้เริ่มต้นเหมือนกัน",
      "คัดลอกข้อยกเว้นไว้ชั่วคราวแล้วถอนเมื่อทบทวนรอบหน้า",
      "ให้นักวิเคราะห์ใหม่ใช้บัญชีเพื่อนเพื่อทำรายงาน",
      "กำหนดบทบาทรายงานมาตรฐานโดยไม่คัดลอกข้อยกเว้นของเพื่อน"
    ],
    "explanation_th": "สิทธิ์เริ่มต้นควรตรงความจำเป็นที่อนุมัติให้นักวิเคราะห์ใหม่ หน้าที่เพิ่มเติมที่ถูกต้องของเพื่อนไม่ได้ขยายอำนาจอนุมัตินี้\n\nA: จะรวมข้อยกเว้นนอกหน้าที่ที่อนุมัติให้นักวิเคราะห์ใหม่ด้วย\nB: การทบทวนภายหลังไม่ได้อนุมัติการให้สิทธิ์เริ่มต้นที่ไม่จำเป็น\nC: การใช้บัญชีร่วมไม่ได้จัดเตรียมสิทธิ์รายบุคคลตามที่อนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "The initial grant should implement the new analyst's approved needs. A peer's legitimate additional duty does not extend this authorization.",
        "th": "สิทธิ์เริ่มต้นควรตรงความจำเป็นที่อนุมัติให้นักวิเคราะห์ใหม่ หน้าที่เพิ่มเติมที่ถูกต้องของเพื่อนไม่ได้ขยายอำนาจอนุมัตินี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This would include an exception outside the new analyst's approved duties.",
          "text_th": "จะรวมข้อยกเว้นนอกหน้าที่ที่อนุมัติให้นักวิเคราะห์ใหม่ด้วย"
        },
        {
          "letter": "B",
          "text_en": "A later review does not authorize an unnecessary initial grant.",
          "text_th": "การทบทวนภายหลังไม่ได้อนุมัติการให้สิทธิ์เริ่มต้นที่ไม่จำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Account sharing would not implement the approved individual provisioning.",
          "text_th": "การใช้บัญชีร่วมไม่ได้จัดเตรียมสิทธิ์รายบุคคลตามที่อนุมัติ"
        }
      ]
    }
  },
  {
    "id": 1533,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which technology adds an identity authentication layer on top of OAuth 2.0?",
    "options": [
      "SMTP",
      "OpenID Connect",
      "SCIM",
      "SSH"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: SMTP is an email transport protocol rather than an authentication layer over OAuth.\nB. Correct: OpenID Connect adds an identity and authentication layer to OAuth 2.0, including ID tokens for the relying application.\nC. Incorrect: SCIM manages identity resources and provisioning rather than defining this authentication layer.\nD. Incorrect: SSH secures remote access and related functions; it is not the identity layer specified on top of OAuth 2.0.",
    "short_explanation_en": "OpenID Connect adds an identity and authentication layer to OAuth 2.0, including ID tokens for the relying application.",
    "question_th": "เทคโนโลยีใดเพิ่มชั้นการยืนยันตัวตนบน OAuth 2.0?",
    "options_th": [
      "โปรโตคอล SMTP",
      "โอเพนไอดี คอนเน็กต์",
      "มาตรฐาน SCIM",
      "โปรโตคอล SSH"
    ],
    "explanation_th": "A. ผิด: ส่งอีเมล\nB. ถูก: เพิ่มข้อมูลยืนยันตัวตนบน OAuth 2.0\nC. ผิด: จัดการบัญชี\nD. ผิด: เชื่อมต่อระยะไกลอย่างปลอดภัย",
    "explanation_detail": {
      "correct": {
        "en": "OpenID Connect adds an identity and authentication layer to OAuth 2.0, including ID tokens for the relying application.",
        "th": "เพิ่มข้อมูลยืนยันตัวตนบน OAuth 2.0"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SMTP is an email transport protocol rather than an authentication layer over OAuth.",
          "text_th": "ส่งอีเมล"
        },
        {
          "letter": "C",
          "text_en": "SCIM manages identity resources and provisioning rather than defining this authentication layer.",
          "text_th": "จัดการบัญชี"
        },
        {
          "letter": "D",
          "text_en": "SSH secures remote access and related functions; it is not the identity layer specified on top of OAuth 2.0.",
          "text_th": "เชื่อมต่อระยะไกลอย่างปลอดภัย"
        }
      ],
      "exam_tip": {
        "en": "OpenID Connect adds an identity and authentication layer to OAuth 2.0, including ID tokens for the relying application.",
        "th": "เพิ่มข้อมูลยืนยันตัวตนบน OAuth 2.0"
      }
    },
    "vocabulary": [
      {
        "en": "Layer",
        "pronunciation_th": "เลเยอร์",
        "th": "ชั้น"
      }
    ],
    "thinking_guide_th": "แยกมาตรฐานยืนยันตัวตนจากการมอบอำนาจ"
  },
  {
    "id": 1069,
    "dom": 3,
    "question": "An organization's access-review policy requires high-risk administrative roles to be reviewed monthly and ordinary reporting roles quarterly. Role classification has been verified, and event-driven reviews remain available when duties change. Which routine schedule follows this policy?",
    "options": [
      "Review the administrative roles monthly and reporting roles quarterly",
      "Review every role quarterly because it is a common audit interval",
      "Review every role annually unless an incident occurs",
      "Review each role once at provisioning and rely solely on duty-change notices"
    ],
    "correct_idx": 0,
    "explanation": "The supplied risk classifications determine the routine cadence. Event-driven review complements rather than cancels that schedule.\n\nB: A familiar interval does not override the explicit monthly requirement for high-risk roles.\nC: This ignores both stated routine review intervals.\nD: Initial approval and event-driven updates do not replace required recurring reviews.",
    "short_explanation_en": "The supplied risk classifications determine the routine cadence. Event-driven review complements rather than cancels that schedule.",
    "question_th": "นโยบายทบทวนสิทธิ์ขององค์กรกำหนดให้ทบทวนบทบาทผู้ดูแลที่เสี่ยงสูงทุกเดือน และบทบาทรายงานทั่วไปทุกไตรมาส ตรวจสอบการจัดประเภทบทบาทแล้ว และยังทบทวนตามเหตุการณ์ได้เมื่อหน้าที่เปลี่ยน กำหนดการตามรอบใดตรงนโยบายนี้?",
    "options_th": [
      "ทบทวนบทบาทผู้ดูแลทุกเดือนและบทบาทรายงานทุกไตรมาส",
      "ทบทวนทุกบทบาททุกไตรมาสเพราะเป็นช่วงตรวจสอบที่ใช้กันทั่วไป",
      "ทบทวนทุกบทบาททุกปีเว้นแต่เกิดเหตุการณ์ความปลอดภัย",
      "ทบทวนแต่ละบทบาทครั้งเดียวตอนให้สิทธิ์แล้วพึ่งการแจ้งเปลี่ยนหน้าที่เท่านั้น"
    ],
    "explanation_th": "การจัดประเภทความเสี่ยงที่ให้มากำหนดรอบทบทวน การทบทวนตามเหตุการณ์เสริมกำหนดการ ไม่ได้ยกเลิกกำหนดการ\n\nB: ช่วงเวลาที่คุ้นเคยไม่ได้ยกเลิกข้อกำหนดรายเดือนสำหรับบทบาทเสี่ยงสูง\nC: เป็นการละเลยช่วงเวลาตามรอบทั้งสองแบบที่ระบุ\nD: การอนุมัติเริ่มต้นและการปรับตามเหตุการณ์ไม่ได้แทนการทบทวนซ้ำตามที่กำหนด",
    "explanation_detail": {
      "correct": {
        "en": "The supplied risk classifications determine the routine cadence. Event-driven review complements rather than cancels that schedule.",
        "th": "การจัดประเภทความเสี่ยงที่ให้มากำหนดรอบทบทวน การทบทวนตามเหตุการณ์เสริมกำหนดการ ไม่ได้ยกเลิกกำหนดการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A familiar interval does not override the explicit monthly requirement for high-risk roles.",
          "text_th": "ช่วงเวลาที่คุ้นเคยไม่ได้ยกเลิกข้อกำหนดรายเดือนสำหรับบทบาทเสี่ยงสูง"
        },
        {
          "letter": "C",
          "text_en": "This ignores both stated routine review intervals.",
          "text_th": "เป็นการละเลยช่วงเวลาตามรอบทั้งสองแบบที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Initial approval and event-driven updates do not replace required recurring reviews.",
          "text_th": "การอนุมัติเริ่มต้นและการปรับตามเหตุการณ์ไม่ได้แทนการทบทวนซ้ำตามที่กำหนด"
        }
      ]
    }
  },
  {
    "id": 1414,
    "dom": 3,
    "difficulty": "medium",
    "question": "A policy allows access only if a user is in Research AND uses a managed device. What MUST be true?",
    "options": [
      "The user is in Research regardless of device",
      "Either condition is satisfied",
      "Both conditions are satisfied",
      "The device is managed regardless of department"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Research membership alone does not meet the managed-device condition.\nB. Incorrect: Either condition is OR logic, whereas the policy explicitly requires AND.\nC. Correct: Both Research membership and a managed device must be true because the policy combines them with AND.\nD. Incorrect: A managed device alone does not meet the Research-membership condition.",
    "short_explanation_en": "Both Research membership and a managed device must be true because the policy combines them with AND.",
    "question_th": "นโยบายอนุญาตเฉพาะผู้ใช้ฝ่ายวิจัยและใช้อุปกรณ์ที่จัดการโดยองค์กร สิ่งใดต้องเป็นจริง?",
    "options_th": [
      "ผู้ใช้อยู่ฝ่ายวิจัยโดยไม่สนอุปกรณ์",
      "เงื่อนไขใดเงื่อนไขหนึ่งเป็นจริง",
      "ทั้งสองเงื่อนไขเป็นจริง",
      "อุปกรณ์ถูกจัดการโดยไม่สนแผนก"
    ],
    "explanation_th": "A. ผิด: ละเลยอุปกรณ์\nB. ผิด: เป็นตรรกะ OR\nC. ถูก: AND ต้องครบทุกเงื่อนไข\nD. ผิด: ละเลยแผนก",
    "explanation_detail": {
      "correct": {
        "en": "Both Research membership and a managed device must be true because the policy combines them with AND.",
        "th": "AND ต้องครบทุกเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Research membership alone does not meet the managed-device condition.",
          "text_th": "ละเลยอุปกรณ์"
        },
        {
          "letter": "B",
          "text_en": "Either condition is OR logic, whereas the policy explicitly requires AND.",
          "text_th": "เป็นตรรกะ OR"
        },
        {
          "letter": "D",
          "text_en": "A managed device alone does not meet the Research-membership condition.",
          "text_th": "ละเลยแผนก"
        }
      ],
      "exam_tip": {
        "en": "Both Research membership and a managed device must be true because the policy combines them with AND.",
        "th": "AND ต้องครบทุกเงื่อนไข"
      }
    },
    "vocabulary": [
      {
        "en": "MUST",
        "pronunciation_th": "มัสต์",
        "th": "ต้อง"
      },
      {
        "en": "Condition",
        "pronunciation_th": "คอนดิชัน",
        "th": "เงื่อนไข"
      },
      {
        "en": "Regardless",
        "pronunciation_th": "ริการ์ดเลส",
        "th": "โดยไม่คำนึงถึง"
      }
    ],
    "thinking_guide_th": "MUST = ต้อง — อ่านตัวเชื่อมตรรกะให้ชัด"
  },
  {
    "id": 1534,
    "dom": 3,
    "difficulty": "easy",
    "question": "A help desk receives a request to reset an MFA device. What should it do FIRST?",
    "options": [
      "Disable MFA permanently",
      "Trust the caller's name alone",
      "Send recovery codes to an unverified address",
      "Verify the requester using the approved recovery procedure"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Permanently disabling MFA weakens the account and bypasses controlled recovery.\nB. Incorrect: A caller's name is an identity claim, not sufficient proof that they control the account.\nC. Incorrect: Sending recovery codes to an unverified destination risks giving access to an attacker.\nD. Correct: Verify the requester using the approved recovery procedure before changing MFA enrollment or supplying recovery access.",
    "short_explanation_en": "Verify the requester using the approved recovery procedure before changing MFA enrollment or supplying recovery access.",
    "question_th": "ฝ่ายช่วยเหลือได้รับคำขอรีเซ็ตอุปกรณ์ MFA ควรทำอะไรก่อน?",
    "options_th": [
      "ปิด MFA ถาวร",
      "เชื่อชื่อผู้โทรอย่างเดียว",
      "ส่งรหัสกู้คืนไปที่อยู่ที่ไม่ตรวจสอบ",
      "ตรวจสอบผู้ร้องขอตามขั้นตอนกู้คืนที่อนุมัติ"
    ],
    "explanation_th": "A. ผิด: ลดการป้องกัน\nB. ผิด: ชื่อไม่ใช่หลักฐานเพียงพอ\nC. ผิด: เสี่ยงเปิดเผยข้อมูลรับรอง\nD. ถูก: ป้องกันการยึดบัญชีผ่านช่องทางกู้คืน",
    "explanation_detail": {
      "correct": {
        "en": "Verify the requester using the approved recovery procedure before changing MFA enrollment or supplying recovery access.",
        "th": "ป้องกันการยึดบัญชีผ่านช่องทางกู้คืน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Permanently disabling MFA weakens the account and bypasses controlled recovery.",
          "text_th": "ลดการป้องกัน"
        },
        {
          "letter": "B",
          "text_en": "A caller's name is an identity claim, not sufficient proof that they control the account.",
          "text_th": "ชื่อไม่ใช่หลักฐานเพียงพอ"
        },
        {
          "letter": "C",
          "text_en": "Sending recovery codes to an unverified destination risks giving access to an attacker.",
          "text_th": "เสี่ยงเปิดเผยข้อมูลรับรอง"
        }
      ],
      "exam_tip": {
        "en": "Verify the requester using the approved recovery procedure before changing MFA enrollment or supplying recovery access.",
        "th": "ป้องกันการยึดบัญชีผ่านช่องทางกู้คืน"
      }
    },
    "vocabulary": [
      {
        "en": "Recovery",
        "pronunciation_th": "รีคัฟเวอรี",
        "th": "การกู้คืน"
      }
    ],
    "thinking_guide_th": "ช่องทางกู้คืนต้องมีการตรวจสอบผู้ร้องขอ"
  },
  {
    "id": 1070,
    "dom": 3,
    "question": "A file service uses a list of subjects, files and permitted operations to enforce centrally approved access decisions. An assessor sees this list but has no evidence that file owners may change permissions. Which conclusion is best supported?",
    "options": [
      "The list proves the service uses discretionary access control",
      "The list proves the service uses mandatory classification labels",
      "The list proves the service bases access on organizational job roles",
      "The list is an access-control mechanism; it alone does not establish a discretionary model"
    ],
    "correct_idx": 3,
    "explanation": "An ACL can implement policy decisions. Determining the decision model requires evidence of who may grant rights and under what rules.\n\nA: A list of permissions does not by itself prove owner discretion over grants.\nB: No mandatory classification or clearance rule is supplied.\nC: The representation alone does not show that a job-role assignment policy generated it.",
    "short_explanation_en": "An ACL can implement policy decisions. Determining the decision model requires evidence of who may grant rights and under what rules.",
    "question_th": "บริการไฟล์ใช้รายการผู้กระทำ ไฟล์ และการกระทำที่อนุญาตเพื่อบังคับตามการตัดสินสิทธิ์ที่อนุมัติจากส่วนกลาง ผู้ประเมินเห็นรายการนี้แต่ไม่มีหลักฐานว่าเจ้าของไฟล์เปลี่ยนสิทธิ์เองได้ ข้อสรุปใดมีหลักฐานรองรับดีที่สุด?",
    "options_th": [
      "รายการนี้ยืนยันว่าบริการใช้ Discretionary Access Control",
      "รายการนี้ยืนยันว่าบริการใช้ป้ายระดับชั้นบังคับ",
      "รายการนี้ยืนยันว่าบริการตัดสินสิทธิ์ตามบทบาทงานในองค์กร",
      "รายการนี้เป็นกลไกควบคุมสิทธิ์ แต่เพียงอย่างเดียวยังไม่ยืนยันว่าเป็นโมเดลแบบใช้ดุลยพินิจ"
    ],
    "explanation_th": "ACL ใช้บังคับการตัดสินตามนโยบายได้ การระบุโมเดลต้องมีหลักฐานว่าใครให้สิทธิ์ได้และอยู่ภายใต้กฎใด\n\nA: รายการสิทธิ์เพียงอย่างเดียวไม่ได้ยืนยันว่าเจ้าของมีดุลยพินิจให้สิทธิ์\nB: โจทย์ไม่ได้ให้กฎจัดชั้นหรือระดับการเข้าถึงแบบบังคับ\nC: รูปแบบรายการเพียงอย่างเดียวไม่ได้แสดงว่านโยบายบทบาทงานเป็นตัวสร้างรายการ",
    "explanation_detail": {
      "correct": {
        "en": "An ACL can implement policy decisions. Determining the decision model requires evidence of who may grant rights and under what rules.",
        "th": "ACL ใช้บังคับการตัดสินตามนโยบายได้ การระบุโมเดลต้องมีหลักฐานว่าใครให้สิทธิ์ได้และอยู่ภายใต้กฎใด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A list of permissions does not by itself prove owner discretion over grants.",
          "text_th": "รายการสิทธิ์เพียงอย่างเดียวไม่ได้ยืนยันว่าเจ้าของมีดุลยพินิจให้สิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "No mandatory classification or clearance rule is supplied.",
          "text_th": "โจทย์ไม่ได้ให้กฎจัดชั้นหรือระดับการเข้าถึงแบบบังคับ"
        },
        {
          "letter": "C",
          "text_en": "The representation alone does not show that a job-role assignment policy generated it.",
          "text_th": "รูปแบบรายการเพียงอย่างเดียวไม่ได้แสดงว่านโยบายบทบาทงานเป็นตัวสร้างรายการ"
        }
      ]
    }
  },
  {
    "id": 1071,
    "dom": 3,
    "question": "A folder grants read-only access through one flat group with 12 members. Membership will remain unchanged. There are no individual grants, nested groups or other applicable rules. An administrator proposes adding write permission to that group. Whose effective folder access would change under this model?",
    "options": [
      "All 12 current group members would gain write access",
      "Only the group member who requested the change",
      "Only people who join the group after the change",
      "Only the administrator who edits the group permission"
    ],
    "correct_idx": 0,
    "explanation": "The grant is made to the shared group and applies to every member under the explicitly limited model. It is not an individual exception.\n\nB: The proposed grant targets the group, not the requester alone.\nC: Existing members also receive the group's changed permission.\nD: Editing a grant does not make the administrator its sole beneficiary.",
    "short_explanation_en": "The grant is made to the shared group and applies to every member under the explicitly limited model. It is not an individual exception.",
    "question_th": "โฟลเดอร์ให้สิทธิ์อ่านอย่างเดียวผ่านกลุ่มแบบชั้นเดียวที่มีสมาชิก 12 คน โดยสมาชิกจะไม่เปลี่ยน ไม่มีสิทธิ์รายบุคคล กลุ่มซ้อน หรือกฎอื่นที่ใช้ร่วม ผู้ดูแลเสนอเพิ่มสิทธิ์เขียนให้กลุ่มนี้ ภายใต้โมเดลนี้ สิทธิ์ใช้งานจริงของใครจะเปลี่ยน?",
    "options_th": [
      "สมาชิกปัจจุบันทั้ง 12 คนจะได้สิทธิ์เขียน",
      "เฉพาะสมาชิกกลุ่มที่ร้องขอการเปลี่ยนแปลง",
      "เฉพาะผู้ที่เข้ากลุ่มหลังเปลี่ยนสิทธิ์",
      "เฉพาะผู้ดูแลที่แก้สิทธิ์ของกลุ่ม"
    ],
    "explanation_th": "เป็นการให้สิทธิ์แก่กลุ่มร่วม จึงมีผลกับสมาชิกทุกคนภายใต้โมเดลที่จำกัดไว้ชัดเจน ไม่ใช่ข้อยกเว้นรายบุคคล\n\nB: ข้อเสนอให้สิทธิ์แก่กลุ่ม ไม่ใช่เฉพาะผู้ร้องขอ\nC: สมาชิกเดิมก็ได้รับสิทธิ์ของกลุ่มที่เปลี่ยนไปด้วย\nD: การแก้รายการสิทธิ์ไม่ได้ทำให้ผู้ดูแลเป็นผู้ได้รับประโยชน์เพียงคนเดียว",
    "explanation_detail": {
      "correct": {
        "en": "The grant is made to the shared group and applies to every member under the explicitly limited model. It is not an individual exception.",
        "th": "เป็นการให้สิทธิ์แก่กลุ่มร่วม จึงมีผลกับสมาชิกทุกคนภายใต้โมเดลที่จำกัดไว้ชัดเจน ไม่ใช่ข้อยกเว้นรายบุคคล"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The proposed grant targets the group, not the requester alone.",
          "text_th": "ข้อเสนอให้สิทธิ์แก่กลุ่ม ไม่ใช่เฉพาะผู้ร้องขอ"
        },
        {
          "letter": "C",
          "text_en": "Existing members also receive the group's changed permission.",
          "text_th": "สมาชิกเดิมก็ได้รับสิทธิ์ของกลุ่มที่เปลี่ยนไปด้วย"
        },
        {
          "letter": "D",
          "text_en": "Editing a grant does not make the administrator its sole beneficiary.",
          "text_th": "การแก้รายการสิทธิ์ไม่ได้ทำให้ผู้ดูแลเป็นผู้ได้รับประโยชน์เพียงคนเดียว"
        }
      ]
    }
  },
  {
    "id": 1535,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "In a MAC system, who should be allowed to change a document's security classification?",
    "options": [
      "Any guest user",
      "Any user who can read it",
      "Any file owner automatically",
      "An authority designated by the central security policy"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Guests have no inherent authority to alter mandatory classifications.\nB. Incorrect: Read access does not itself confer classification-change authority.\nC. Incorrect: In MAC, ownership alone does not override centrally governed classification rules.\nD. Correct: Only an authority designated by the central policy should change classification under the approved process.",
    "short_explanation_en": "Only an authority designated by the central policy should change classification under the approved process.",
    "question_th": "ในระบบ MAC ใครควรได้รับอนุญาตให้เปลี่ยนชั้นความลับของเอกสาร?",
    "options_th": [
      "ผู้ใช้แขกทุกคน",
      "ผู้ใช้ทุกคนที่อ่านได้",
      "เจ้าของไฟล์ทุกคนโดยอัตโนมัติ",
      "ผู้มีอำนาจที่นโยบายความปลอดภัยส่วนกลางกำหนด"
    ],
    "explanation_th": "A. ผิด: ไม่มีอำนาจตามนโยบาย\nB. ผิด: สิทธิ์อ่านไม่ใช่อำนาจเปลี่ยนชั้น\nC. ผิด: เจ้าของไม่สามารถข้ามนโยบายบังคับ\nD. ถูก: การเปลี่ยนป้ายกำกับต้องอยู่ภายใต้นโยบายบังคับ",
    "explanation_detail": {
      "correct": {
        "en": "Only an authority designated by the central policy should change classification under the approved process.",
        "th": "การเปลี่ยนป้ายกำกับต้องอยู่ภายใต้นโยบายบังคับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Guests have no inherent authority to alter mandatory classifications.",
          "text_th": "ไม่มีอำนาจตามนโยบาย"
        },
        {
          "letter": "B",
          "text_en": "Read access does not itself confer classification-change authority.",
          "text_th": "สิทธิ์อ่านไม่ใช่อำนาจเปลี่ยนชั้น"
        },
        {
          "letter": "C",
          "text_en": "In MAC, ownership alone does not override centrally governed classification rules.",
          "text_th": "เจ้าของไม่สามารถข้ามนโยบายบังคับ"
        }
      ],
      "exam_tip": {
        "en": "Only an authority designated by the central policy should change classification under the approved process.",
        "th": "การเปลี่ยนป้ายกำกับต้องอยู่ภายใต้นโยบายบังคับ"
      }
    },
    "vocabulary": [
      {
        "en": "Classification",
        "pronunciation_th": "แคลสซิฟิเคชัน",
        "th": "การจัดชั้น"
      }
    ],
    "thinking_guide_th": "แยกสิทธิ์อ่านจากอำนาจกำหนดป้าย"
  },
  {
    "id": 1415,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A new employee requests access to payroll data. What should the administrator do FIRST before granting access?",
    "options": [
      "Grant full access",
      "Verify business need and required approval",
      "Copy a manager account",
      "Schedule a review after granting access"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Full access before validation skips business-need and approval checks.\nB. Correct: Verify the business need and required approval before granting payroll access; this establishes whether and what access is authorized.\nC. Incorrect: Copying a manager's account can copy unrelated privileges and does not validate the employee's request.\nD. Incorrect: A later review cannot replace the authorization checks required before initial access is granted.",
    "short_explanation_en": "Verify the business need and required approval before granting payroll access; this establishes whether and what access is authorized.",
    "question_th": "พนักงานใหม่ขอเข้าถึงข้อมูลเงินเดือน ผู้ดูแลควรทำอะไรเป็นอันดับแรกก่อนให้สิทธิ์?",
    "options_th": [
      "ให้สิทธิ์เต็ม",
      "ตรวจสอบความจำเป็นทางงานและการอนุมัติ",
      "คัดลอกบัญชีผู้จัดการ",
      "นัดทบทวนหลังให้สิทธิ์"
    ],
    "explanation_th": "A. ผิด: ให้สิทธิ์ก่อนตรวจสอบ\nB. ถูก: ตรวจเงื่อนไขก่อนมอบสิทธิ์\nC. ผิด: อาจคัดลอกสิทธิ์เกินจำเป็น\nD. ผิด: เป็นขั้นตอนภายหลัง",
    "explanation_detail": {
      "correct": {
        "en": "Verify the business need and required approval before granting payroll access; this establishes whether and what access is authorized.",
        "th": "ตรวจเงื่อนไขก่อนมอบสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Full access before validation skips business-need and approval checks.",
          "text_th": "ให้สิทธิ์ก่อนตรวจสอบ"
        },
        {
          "letter": "C",
          "text_en": "Copying a manager's account can copy unrelated privileges and does not validate the employee's request.",
          "text_th": "อาจคัดลอกสิทธิ์เกินจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "A later review cannot replace the authorization checks required before initial access is granted.",
          "text_th": "เป็นขั้นตอนภายหลัง"
        }
      ],
      "exam_tip": {
        "en": "Verify the business need and required approval before granting payroll access; this establishes whether and what access is authorized.",
        "th": "ตรวจเงื่อนไขก่อนมอบสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "FIRST",
        "pronunciation_th": "เฟิร์สต์",
        "th": "อันดับแรก"
      },
      {
        "en": "Payroll",
        "pronunciation_th": "เพย์โรล",
        "th": "เงินเดือน"
      },
      {
        "en": "Approval",
        "pronunciation_th": "อะพรูวัล",
        "th": "การอนุมัติ"
      }
    ],
    "thinking_guide_th": "FIRST = อันดับแรก — มองหาขั้นตอนที่ต้องเสร็จก่อนเปลี่ยนสิทธิ์"
  },
  {
    "id": 1536,
    "dom": 3,
    "difficulty": "medium",
    "question": "A small team cannot fully separate deployment and approval duties. Which compensating control BEST reduces risk?",
    "options": [
      "Independent review of protected deployment logs",
      "Allow staff to erase their logs",
      "Share one administrator identity",
      "Remove all approval records"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Independent review of protected deployment logs provides a compensating detective control when full separation is infeasible; it reduces risk but is not equivalent to preventing unauthorized deployment.\nB. Incorrect: Allowing staff to erase their own logs destroys the evidence needed for independent oversight.\nC. Incorrect: A shared administrator identity weakens attribution and does not compensate for the duty conflict.\nD. Incorrect: Deleting approval records removes accountability rather than reducing the conflict.",
    "short_explanation_en": "Independent review of protected deployment logs provides a compensating detective control when full separation is infeasible; it reduces risk but is not equivalent to preventing unauthorized deployment.",
    "question_th": "ทีมเล็กไม่สามารถแยกหน้าที่นำระบบขึ้นใช้งานกับอนุมัติได้เต็มที่ มาตรการชดเชยใดลดความเสี่ยงได้ดีที่สุด?",
    "options_th": [
      "ให้ผู้ตรวจอิสระตรวจบันทึกการนำระบบขึ้นใช้งานที่ได้รับการปกป้อง",
      "ให้พนักงานลบบันทึกตนเอง",
      "ใช้ตัวตนผู้ดูแลร่วมกัน",
      "ลบระเบียนอนุมัติทั้งหมด"
    ],
    "explanation_th": "A. ถูก: ช่วยตรวจจับการใช้หน้าที่โดยมิชอบแม้ไม่เทียบเท่าการป้องกันล่วงหน้า\nB. ผิด: ลดความสามารถตรวจสอบ\nC. ผิด: ลดความรับผิดชอบรายบุคคล\nD. ผิด: ทำลายหลักฐาน",
    "explanation_detail": {
      "correct": {
        "en": "Independent review of protected deployment logs provides a compensating detective control when full separation is infeasible; it reduces risk but is not equivalent to preventing unauthorized deployment.",
        "th": "ช่วยตรวจจับการใช้หน้าที่โดยมิชอบแม้ไม่เทียบเท่าการป้องกันล่วงหน้า"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Allowing staff to erase their own logs destroys the evidence needed for independent oversight.",
          "text_th": "ลดความสามารถตรวจสอบ"
        },
        {
          "letter": "C",
          "text_en": "A shared administrator identity weakens attribution and does not compensate for the duty conflict.",
          "text_th": "ลดความรับผิดชอบรายบุคคล"
        },
        {
          "letter": "D",
          "text_en": "Deleting approval records removes accountability rather than reducing the conflict.",
          "text_th": "ทำลายหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Independent review of protected deployment logs provides a compensating detective control when full separation is infeasible; it reduces risk but is not equivalent to preventing unauthorized deployment.",
        "th": "ช่วยตรวจจับการใช้หน้าที่โดยมิชอบแม้ไม่เทียบเท่าการป้องกันล่วงหน้า"
      }
    },
    "vocabulary": [
      {
        "en": "Compensating",
        "pronunciation_th": "คอมเพนเซทิง",
        "th": "ที่ชดเชย"
      }
    ],
    "thinking_guide_th": "หาวิธีลดความเสี่ยงเมื่อมาตรการหลักทำไม่ได้เต็มที่"
  },
  {
    "id": 1072,
    "dom": 3,
    "question": "A service team approves a 30-minute privileged maintenance task. Policy requires elevated permissions to end when the approved window closes; ordinary access must remain. Which arrangement most directly implements that requirement?",
    "options": [
      "Grant the approved elevation with enforced expiry and retain the ordinary role",
      "Keep the elevation until the next quarterly access review",
      "Delete the person's entire account when the window ends",
      "Grant permanent elevation and rely on a reminder to stop using it"
    ],
    "correct_idx": 0,
    "explanation": "Time-bounded elevation constrains the duration of privilege while preserving ordinary work. It implements the stated policy without treating all access as temporary.\n\nB: A quarterly review cannot enforce the specified 30-minute end time.\nC: This would remove ordinary access that the scenario says must remain.\nD: Stopping voluntary use does not end the elevated permission as required.",
    "short_explanation_en": "Time-bounded elevation constrains the duration of privilege while preserving ordinary work. It implements the stated policy without treating all access as temporary.",
    "question_th": "ทีมบริการอนุมัติงานบำรุงรักษาที่ใช้สิทธิ์พิเศษ 30 นาที นโยบายกำหนดให้สิทธิ์ยกระดับสิ้นสุดเมื่อปิดช่วงเวลาที่อนุมัติ แต่ต้องคงสิทธิ์งานทั่วไป การจัดการใดนำข้อกำหนดนี้ไปใช้ได้ตรงที่สุด?",
    "options_th": [
      "ให้สิทธิ์ยกระดับที่อนุมัติพร้อมบังคับหมดอายุและคงบทบาททั่วไป",
      "คงสิทธิ์ยกระดับจนถึงการทบทวนสิทธิ์รายไตรมาสถัดไป",
      "ลบบัญชีของบุคคลทั้งหมดเมื่อหมดช่วงเวลา",
      "ให้สิทธิ์ยกระดับถาวรและใช้การเตือนให้หยุดใช้งาน"
    ],
    "explanation_th": "สิทธิ์ยกระดับที่มีเวลาสิ้นสุดจำกัดระยะเวลาใช้สิทธิ์พิเศษพร้อมรักษางานทั่วไป ตรงนโยบายโดยไม่ถือว่าสิทธิ์ทั้งหมดต้องเป็นชั่วคราว\n\nB: การทบทวนรายไตรมาสบังคับเวลาสิ้นสุด 30 นาทีที่ระบุไม่ได้\nC: จะลบสิทธิ์งานทั่วไปที่โจทย์กำหนดให้คงไว้ด้วย\nD: การหยุดใช้โดยสมัครใจไม่ได้ทำให้สิทธิ์ยกระดับสิ้นสุดตามที่กำหนด",
    "explanation_detail": {
      "correct": {
        "en": "Time-bounded elevation constrains the duration of privilege while preserving ordinary work. It implements the stated policy without treating all access as temporary.",
        "th": "สิทธิ์ยกระดับที่มีเวลาสิ้นสุดจำกัดระยะเวลาใช้สิทธิ์พิเศษพร้อมรักษางานทั่วไป ตรงนโยบายโดยไม่ถือว่าสิทธิ์ทั้งหมดต้องเป็นชั่วคราว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A quarterly review cannot enforce the specified 30-minute end time.",
          "text_th": "การทบทวนรายไตรมาสบังคับเวลาสิ้นสุด 30 นาทีที่ระบุไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "This would remove ordinary access that the scenario says must remain.",
          "text_th": "จะลบสิทธิ์งานทั่วไปที่โจทย์กำหนดให้คงไว้ด้วย"
        },
        {
          "letter": "D",
          "text_en": "Stopping voluntary use does not end the elevated permission as required.",
          "text_th": "การหยุดใช้โดยสมัครใจไม่ได้ทำให้สิทธิ์ยกระดับสิ้นสุดตามที่กำหนด"
        }
      ]
    }
  },
  {
    "id": 1073,
    "dom": 3,
    "question": "A resource policy permits access only when the requester is in the Research role, uses a compliant managed device and connects during the approved hours. Otherwise it denies access. Which request satisfies the policy?",
    "options": [
      "A Research user on a compliant managed device during approved hours",
      "A Research user on an unmanaged device during approved hours",
      "A Finance user on a compliant managed device during approved hours",
      "A Research user on a compliant managed device outside approved hours"
    ],
    "correct_idx": 0,
    "explanation": "All three required conditions are true. Satisfying only some conditions is insufficient under the supplied conjunction.\n\nB: The managed/compliant-device condition is not satisfied.\nC: The required Research-role condition is not satisfied.\nD: The approved-hours condition is not satisfied.",
    "short_explanation_en": "All three required conditions are true. Satisfying only some conditions is insufficient under the supplied conjunction.",
    "question_th": "นโยบายทรัพยากรอนุญาตเฉพาะเมื่อผู้ร้องขออยู่ในบทบาท Research ใช้อุปกรณ์ที่องค์กรจัดการและผ่านข้อกำหนด และเชื่อมต่อในเวลาที่อนุมัติ มิฉะนั้นปฏิเสธ คำขอใดผ่านนโยบาย?",
    "options_th": [
      "ผู้ใช้ Research บนอุปกรณ์ที่จัดการและผ่านข้อกำหนดในเวลาที่อนุมัติ",
      "ผู้ใช้ Research บนอุปกรณ์ที่ไม่ได้จัดการในเวลาที่อนุมัติ",
      "ผู้ใช้ Finance บนอุปกรณ์ที่จัดการและผ่านข้อกำหนดในเวลาที่อนุมัติ",
      "ผู้ใช้ Research บนอุปกรณ์ที่จัดการและผ่านข้อกำหนดนอกเวลาที่อนุมัติ"
    ],
    "explanation_th": "เงื่อนไขที่ต้องมีทั้งสามข้อเป็นจริง การผ่านเพียงบางข้อไม่พอตามกฎที่ต้องครบทุกข้อ\n\nB: ไม่ผ่านเงื่อนไขอุปกรณ์ที่จัดการและผ่านข้อกำหนด\nC: ไม่ผ่านเงื่อนไขบทบาท Research\nD: ไม่ผ่านเงื่อนไขเวลาที่อนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "All three required conditions are true. Satisfying only some conditions is insufficient under the supplied conjunction.",
        "th": "เงื่อนไขที่ต้องมีทั้งสามข้อเป็นจริง การผ่านเพียงบางข้อไม่พอตามกฎที่ต้องครบทุกข้อ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The managed/compliant-device condition is not satisfied.",
          "text_th": "ไม่ผ่านเงื่อนไขอุปกรณ์ที่จัดการและผ่านข้อกำหนด"
        },
        {
          "letter": "C",
          "text_en": "The required Research-role condition is not satisfied.",
          "text_th": "ไม่ผ่านเงื่อนไขบทบาท Research"
        },
        {
          "letter": "D",
          "text_en": "The approved-hours condition is not satisfied.",
          "text_th": "ไม่ผ่านเงื่อนไขเวลาที่อนุมัติ"
        }
      ]
    }
  },
  {
    "id": 1537,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A company relies on one IdP for many applications. What is a PRIMARY availability concern?",
    "options": [
      "Every file becomes public",
      "Passwords become longer automatically",
      "An IdP outage may prevent new sign-ins to multiple applications",
      "All role definitions are deleted"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An IdP outage does not automatically change file permissions to public.\nB. Incorrect: An outage does not automatically modify password length.\nC. Correct: A common IdP can be an availability dependency: its outage may prevent new sign-ins to several applications. Existing session behavior depends on their design and policy.\nD. Incorrect: An IdP outage does not necessarily delete application role definitions.",
    "short_explanation_en": "A common IdP can be an availability dependency: its outage may prevent new sign-ins to several applications. Existing session behavior depends on their design and policy.",
    "question_th": "บริษัทพึ่ง IdP เดียวสำหรับหลายแอป ความกังวลหลักด้านความพร้อมใช้คืออะไร?",
    "options_th": [
      "ทุกไฟล์กลายเป็นสาธารณะ",
      "รหัสผ่านยาวขึ้นอัตโนมัติ",
      "IdP ขัดข้องอาจทำให้เข้าสู่หลายแอปใหม่ไม่ได้",
      "นิยามบทบาททั้งหมดถูกลบ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่ผลจำเป็นของการขัดข้อง\nB. ผิด: ไม่เกี่ยวกับความพร้อมใช้\nC. ถูก: บริการหลายระบบพึ่งจุดเดียว\nD. ผิด: ไม่ใช่ผลโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "A common IdP can be an availability dependency: its outage may prevent new sign-ins to several applications. Existing session behavior depends on their design and policy.",
        "th": "บริการหลายระบบพึ่งจุดเดียว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An IdP outage does not automatically change file permissions to public.",
          "text_th": "ไม่ใช่ผลจำเป็นของการขัดข้อง"
        },
        {
          "letter": "B",
          "text_en": "An outage does not automatically modify password length.",
          "text_th": "ไม่เกี่ยวกับความพร้อมใช้"
        },
        {
          "letter": "D",
          "text_en": "An IdP outage does not necessarily delete application role definitions.",
          "text_th": "ไม่ใช่ผลโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A common IdP can be an availability dependency: its outage may prevent new sign-ins to several applications. Existing session behavior depends on their design and policy.",
        "th": "บริการหลายระบบพึ่งจุดเดียว"
      }
    },
    "vocabulary": [
      {
        "en": "Outage",
        "pronunciation_th": "เอาติจ",
        "th": "การหยุดให้บริการ"
      }
    ],
    "thinking_guide_th": "พิจารณาการพึ่งพาบริการส่วนกลาง"
  },
  {
    "id": 1416,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "What is the PRIMARY purpose of identity federation between organizations?",
    "options": [
      "Remove all local authorization decisions",
      "Enable trusted identity assertions across domains",
      "Share one password among all users",
      "Merge every user into one account"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Federation does not eliminate the relying application's responsibility for local authorization.\nB. Correct: Identity federation primarily enables trusted identity assertions across organizational or identity-domain boundaries.\nC. Incorrect: Federation exchanges trusted assertions rather than sharing one password among all users.\nD. Incorrect: Federation can preserve distinct user identities; it does not require merging everyone into one account.",
    "short_explanation_en": "Identity federation primarily enables trusted identity assertions across organizational or identity-domain boundaries.",
    "question_th": "วัตถุประสงค์หลักของการเชื่อมโยงตัวตนระหว่างองค์กรคืออะไร?",
    "options_th": [
      "ยกเลิกการตัดสินใจอนุญาตในระบบปลายทางทั้งหมด",
      "ให้ระบบต่างโดเมนเชื่อถือข้อมูลยืนยันตัวตน",
      "ใช้รหัสผ่านเดียวร่วมกันทุกคน",
      "รวมผู้ใช้ทุกคนเป็นบัญชีเดียว"
    ],
    "explanation_th": "A. ผิด: ระบบปลายทางยังควบคุมสิทธิ์ได้\nB. ถูก: สร้างความเชื่อถือข้ามขอบเขต\nC. ผิด: ไม่ใช่การแชร์รหัสผ่าน\nD. ผิด: ตัวตนยังแยกกัน",
    "explanation_detail": {
      "correct": {
        "en": "Identity federation primarily enables trusted identity assertions across organizational or identity-domain boundaries.",
        "th": "สร้างความเชื่อถือข้ามขอบเขต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Federation does not eliminate the relying application's responsibility for local authorization.",
          "text_th": "ระบบปลายทางยังควบคุมสิทธิ์ได้"
        },
        {
          "letter": "C",
          "text_en": "Federation exchanges trusted assertions rather than sharing one password among all users.",
          "text_th": "ไม่ใช่การแชร์รหัสผ่าน"
        },
        {
          "letter": "D",
          "text_en": "Federation can preserve distinct user identities; it does not require merging everyone into one account.",
          "text_th": "ตัวตนยังแยกกัน"
        }
      ],
      "exam_tip": {
        "en": "Identity federation primarily enables trusted identity assertions across organizational or identity-domain boundaries.",
        "th": "สร้างความเชื่อถือข้ามขอบเขต"
      }
    },
    "vocabulary": [
      {
        "en": "PRIMARY",
        "pronunciation_th": "ไพรมารี",
        "th": "หลัก"
      },
      {
        "en": "Federation",
        "pronunciation_th": "เฟเดอเรชัน",
        "th": "การเชื่อมโยงความเชื่อถือ"
      },
      {
        "en": "Assertion",
        "pronunciation_th": "อะเซอร์ชัน",
        "th": "ข้อมูลยืนยัน"
      }
    ],
    "thinking_guide_th": "PRIMARY = หลัก — พิจารณาความเชื่อถือระหว่างระบบ"
  },
  {
    "id": 1347,
    "dom": 3,
    "difficulty": "medium",
    "question": "Two directories contain the username alex. What should an administrator check before linking them?",
    "options": [
      "Matching username alone",
      "Verified identity and unique identifiers",
      "Matching role alone",
      "Account creation date alone"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: The same username can exist in different namespaces and does not prove the accounts belong to one person.\nB. Correct: Verified identity evidence and unique identifiers should be checked before linking accounts; a repeated username alone is insufficient.\nC. Incorrect: People with the same role are not necessarily the same individual.\nD. Incorrect: A matching creation date does not establish that the accounts identify the same person.",
    "short_explanation_en": "Verified identity evidence and unique identifiers should be checked before linking accounts; a repeated username alone is insufficient.",
    "question_th": "สองไดเรกทอรีมีชื่อ alex ผู้ดูแลควรตรวจอะไร ก่อนเชื่อมบัญชี?",
    "options_th": [
      "ชื่อผู้ใช้ตรงกันเท่านั้น",
      "ตัวตนที่ตรวจสอบแล้วและตัวระบุเฉพาะ",
      "บทบาทตรงกันเท่านั้น",
      "วันที่สร้างบัญชีเท่านั้น"
    ],
    "explanation_th": "A. ผิด: ชื่อผู้ใช้ตรงกันเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน\nB. ถูก: ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน\nC. ผิด: บทบาทตรงกันเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน\nD. ผิด: วันที่สร้างบัญชีเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน",
    "explanation_detail": {
      "correct": {
        "en": "Verified identity evidence and unique identifiers should be checked before linking accounts; a repeated username alone is insufficient.",
        "th": "ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The same username can exist in different namespaces and does not prove the accounts belong to one person.",
          "text_th": "ชื่อผู้ใช้ตรงกันเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน"
        },
        {
          "letter": "C",
          "text_en": "People with the same role are not necessarily the same individual.",
          "text_th": "บทบาทตรงกันเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน"
        },
        {
          "letter": "D",
          "text_en": "A matching creation date does not establish that the accounts identify the same person.",
          "text_th": "วันที่สร้างบัญชีเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน"
        }
      ],
      "exam_tip": {
        "en": "Verified identity evidence and unique identifiers should be checked before linking accounts; a repeated username alone is insufficient.",
        "th": "Verified identity and unique identifiers — ชื่อซ้ำข้าม namespace ไม่ยืนยันว่าเป็นบุคคลเดียวกัน"
      }
    },
    "vocabulary": [
      {
        "en": "Namespace",
        "pronunciation_th": "เนมสเปซ",
        "th": "ขอบเขตชื่อ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Identity Fundamentals โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1538,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which PAM feature protects privileged passwords from being stored in personal notes?",
    "options": [
      "Central credential vault",
      "Unrestricted account export",
      "Public document sharing",
      "Permanent guest access"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A controlled central credential vault protects storage and access to privileged credentials, reducing the need for personal notes; appropriate access controls and processes are still required.\nB. Incorrect: Unrestricted export increases exposure of accounts or credentials.\nC. Incorrect: Public document sharing would disclose sensitive credentials.\nD. Incorrect: Permanent guest access does not protect administrator passwords.",
    "short_explanation_en": "A controlled central credential vault protects storage and access to privileged credentials, reducing the need for personal notes; appropriate access controls and processes are still required.",
    "question_th": "คุณสมบัติ PAM ใดป้องกันการเก็บรหัสผ่านสิทธิ์สูงในบันทึกส่วนตัว?",
    "options_th": [
      "คลังข้อมูลรับรองส่วนกลาง",
      "ส่งออกบัญชีไม่จำกัด",
      "แชร์เอกสารสาธารณะ",
      "สิทธิ์แขกถาวร"
    ],
    "explanation_th": "A. ถูก: เก็บข้อมูลรับรองภายใต้การควบคุม\nB. ผิด: เพิ่มการเปิดเผย\nC. ผิด: เปิดเผยข้อมูลลับ\nD. ผิด: ไม่ปกป้องรหัสผ่าน",
    "explanation_detail": {
      "correct": {
        "en": "A controlled central credential vault protects storage and access to privileged credentials, reducing the need for personal notes; appropriate access controls and processes are still required.",
        "th": "เก็บข้อมูลรับรองภายใต้การควบคุม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Unrestricted export increases exposure of accounts or credentials.",
          "text_th": "เพิ่มการเปิดเผย"
        },
        {
          "letter": "C",
          "text_en": "Public document sharing would disclose sensitive credentials.",
          "text_th": "เปิดเผยข้อมูลลับ"
        },
        {
          "letter": "D",
          "text_en": "Permanent guest access does not protect administrator passwords.",
          "text_th": "ไม่ปกป้องรหัสผ่าน"
        }
      ],
      "exam_tip": {
        "en": "A controlled central credential vault protects storage and access to privileged credentials, reducing the need for personal notes; appropriate access controls and processes are still required.",
        "th": "เก็บข้อมูลรับรองภายใต้การควบคุม"
      }
    },
    "vocabulary": [
      {
        "en": "Vault",
        "pronunciation_th": "วอลต์",
        "th": "คลังนิรภัย"
      }
    ],
    "thinking_guide_th": "คิดถึงการเก็บข้อมูลลับอย่างควบคุม"
  },
  {
    "id": 1350,
    "dom": 3,
    "difficulty": "medium",
    "question": "A security key requires a PIN to authenticate. Which factors are used?",
    "options": [
      "Knowledge only",
      "Inherence and knowledge",
      "Possession and inherence",
      "Possession and knowledge"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Knowledge alone omits possession of the security key required by the scenario.\nB. Incorrect: Inherence would require a biometric characteristic; the scenario specifies a key and PIN instead.\nC. Incorrect: The scenario includes a PIN, which is knowledge, and does not specify a biometric factor.\nD. Correct: The security key provides possession and its required PIN provides knowledge; a PIN can locally activate a multifactor cryptographic authenticator.",
    "short_explanation_en": "The security key provides possession and its required PIN provides knowledge; a PIN can locally activate a multifactor cryptographic authenticator.",
    "question_th": "กุญแจความปลอดภัยต้องใช้ PIN เพื่อยืนยันตัวตน ใช้ปัจจัยใด?",
    "options_th": [
      "ความรู้เท่านั้น",
      "ชีวมิติและความรู้",
      "การครอบครองและชีวมิติ",
      "การครอบครองและความรู้"
    ],
    "explanation_th": "A. ผิด: ความรู้เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้\nB. ผิด: ชีวมิติและความรู้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้\nC. ผิด: การครอบครองและชีวมิติ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้\nD. ถูก: กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้",
    "explanation_detail": {
      "correct": {
        "en": "The security key provides possession and its required PIN provides knowledge; a PIN can locally activate a multifactor cryptographic authenticator.",
        "th": "กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Knowledge alone omits possession of the security key required by the scenario.",
          "text_th": "ความรู้เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้"
        },
        {
          "letter": "B",
          "text_en": "Inherence would require a biometric characteristic; the scenario specifies a key and PIN instead.",
          "text_th": "ชีวมิติและความรู้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้"
        },
        {
          "letter": "C",
          "text_en": "The scenario includes a PIN, which is knowledge, and does not specify a biometric factor.",
          "text_th": "การครอบครองและชีวมิติ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้"
        }
      ],
      "exam_tip": {
        "en": "The security key provides possession and its required PIN provides knowledge; a PIN can locally activate a multifactor cryptographic authenticator.",
        "th": "Possession and knowledge — กุญแจเป็นสิ่งที่มี PIN เป็นสิ่งที่รู้"
      }
    },
    "vocabulary": [
      {
        "en": "Factor",
        "pronunciation_th": "แฟกเตอร์",
        "th": "ปัจจัย"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Authentication & Credentials โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1539,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A senior support role inherits the permissions of a junior support role. What concept is illustrated?",
    "options": [
      "Identity proofing",
      "Identity federation",
      "Account lockout",
      "Role hierarchy"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Identity proofing checks evidence of a real-world identity rather than permission inheritance between roles.\nB. Incorrect: Federation establishes trust in identity assertions across systems rather than inheriting permissions from a junior role.\nC. Incorrect: Account lockout restricts authentication attempts and is unrelated to role inheritance.\nD. Correct: A role hierarchy allows a senior role to inherit permissions from a junior role under the defined role model.",
    "short_explanation_en": "A role hierarchy allows a senior role to inherit permissions from a junior role under the defined role model.",
    "question_th": "บทบาทฝ่ายสนับสนุนอาวุโสได้รับสิทธิ์สืบทอดจากบทบาทระดับต้น เป็นแนวคิดใด?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การเชื่อมโยงตัวตน",
      "การล็อกบัญชี",
      "ลำดับชั้นบทบาท"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบตัวตนจริง\nB. ผิด: เกี่ยวกับความเชื่อถือข้ามระบบ\nC. ผิด: จำกัดการเข้าสู่ระบบ\nD. ถูก: บทบาทระดับสูงสืบทอดสิทธิ์จากระดับล่าง",
    "explanation_detail": {
      "correct": {
        "en": "A role hierarchy allows a senior role to inherit permissions from a junior role under the defined role model.",
        "th": "บทบาทระดับสูงสืบทอดสิทธิ์จากระดับล่าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identity proofing checks evidence of a real-world identity rather than permission inheritance between roles.",
          "text_th": "ตรวจสอบตัวตนจริง"
        },
        {
          "letter": "B",
          "text_en": "Federation establishes trust in identity assertions across systems rather than inheriting permissions from a junior role.",
          "text_th": "เกี่ยวกับความเชื่อถือข้ามระบบ"
        },
        {
          "letter": "C",
          "text_en": "Account lockout restricts authentication attempts and is unrelated to role inheritance.",
          "text_th": "จำกัดการเข้าสู่ระบบ"
        }
      ],
      "exam_tip": {
        "en": "A role hierarchy allows a senior role to inherit permissions from a junior role under the defined role model.",
        "th": "บทบาทระดับสูงสืบทอดสิทธิ์จากระดับล่าง"
      }
    },
    "vocabulary": [
      {
        "en": "Inherit",
        "pronunciation_th": "อินเฮอริต",
        "th": "สืบทอด"
      }
    ],
    "thinking_guide_th": "พิจารณาความสัมพันธ์ระหว่างบทบาท"
  },
  {
    "id": 1417,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An analyst must read and update existing records but must not create or delete records. What is the MINIMUM required permission set?",
    "options": [
      "Read, update and create",
      "Read only",
      "Full control",
      "Read and update"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Create permission is explicitly forbidden, so this set exceeds the requirement.\nB. Incorrect: Read-only access omits the required ability to update existing records.\nC. Incorrect: Full control includes unnecessary powers such as creation or deletion.\nD. Correct: Grant read and update only: these satisfy the work requirements without granting the explicitly forbidden create and delete operations.",
    "short_explanation_en": "Grant read and update only: these satisfy the work requirements without granting the explicitly forbidden create and delete operations.",
    "question_th": "นักวิเคราะห์ต้องอ่านและแก้ไขระเบียนเดิม แต่ห้ามสร้างหรือลบระเบียน ชุดสิทธิ์ขั้นต่ำที่จำเป็นคืออะไร?",
    "options_th": [
      "อ่าน แก้ไข และสร้าง",
      "อ่านเท่านั้น",
      "ควบคุมทั้งหมด",
      "อ่านและแก้ไข"
    ],
    "explanation_th": "A. ผิด: เพิ่มสิทธิ์สร้างที่ห้าม\nB. ผิด: แก้ไขไม่ได้\nC. ผิด: รวมสิทธิ์ที่ไม่จำเป็น\nD. ถูก: ครบงานที่จำเป็นและไม่เกินขอบเขต",
    "explanation_detail": {
      "correct": {
        "en": "Grant read and update only: these satisfy the work requirements without granting the explicitly forbidden create and delete operations.",
        "th": "ครบงานที่จำเป็นและไม่เกินขอบเขต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Create permission is explicitly forbidden, so this set exceeds the requirement.",
          "text_th": "เพิ่มสิทธิ์สร้างที่ห้าม"
        },
        {
          "letter": "B",
          "text_en": "Read-only access omits the required ability to update existing records.",
          "text_th": "แก้ไขไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Full control includes unnecessary powers such as creation or deletion.",
          "text_th": "รวมสิทธิ์ที่ไม่จำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Grant read and update only: these satisfy the work requirements without granting the explicitly forbidden create and delete operations.",
        "th": "ครบงานที่จำเป็นและไม่เกินขอบเขต"
      }
    },
    "vocabulary": [
      {
        "en": "MINIMUM",
        "pronunciation_th": "มินิมัม",
        "th": "ขั้นต่ำ"
      },
      {
        "en": "Minimum",
        "pronunciation_th": "มินิมัม",
        "th": "ขั้นต่ำ"
      },
      {
        "en": "Existing",
        "pronunciation_th": "เอ็กซิสติง",
        "th": "ที่มีอยู่"
      }
    ],
    "thinking_guide_th": "MINIMUM = ขั้นต่ำ — เลือกชุดสิทธิ์ที่ครบงานโดยไม่มีสิทธิ์ส่วนเกิน"
  },
  {
    "id": 1354,
    "dom": 3,
    "difficulty": "medium",
    "question": "What should a role definition describe?",
    "options": [
      "Job duties and required permissions",
      "Employee passwords",
      "All available permissions",
      "Login history only"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A role definition should map job duties to the permissions needed to perform them.\nB. Incorrect: Passwords are authentication secrets and do not belong in a role definition.\nC. Incorrect: Giving a role every available permission would disregard its actual job requirements and least privilege.\nD. Incorrect: Login history records past authentication activity rather than defining job duties and permissions.",
    "short_explanation_en": "A role definition should map job duties to the permissions needed to perform them.",
    "question_th": "คำจำกัดความบทบาทควรอธิบายอะไร?",
    "options_th": [
      "หน้าที่และสิทธิ์ที่จำเป็น",
      "รหัสผ่านพนักงาน",
      "สิทธิ์ทั้งหมดที่มี",
      "ประวัติเข้าระบบเท่านั้น"
    ],
    "explanation_th": "A. ถูก: บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น\nB. ผิด: รหัสผ่านพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น\nC. ผิด: สิทธิ์ทั้งหมดที่มี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น\nD. ผิด: ประวัติเข้าระบบเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "A role definition should map job duties to the permissions needed to perform them.",
        "th": "บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Passwords are authentication secrets and do not belong in a role definition.",
          "text_th": "รหัสผ่านพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Giving a role every available permission would disregard its actual job requirements and least privilege.",
          "text_th": "สิทธิ์ทั้งหมดที่มี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Login history records past authentication activity rather than defining job duties and permissions.",
          "text_th": "ประวัติเข้าระบบเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น"
        }
      ],
      "exam_tip": {
        "en": "A role definition should map job duties to the permissions needed to perform them.",
        "th": "Job duties and required permissions — บทบาทผูกหน้าที่กับสิทธิ์ที่จำเป็น"
      }
    },
    "vocabulary": [
      {
        "en": "Duty",
        "pronunciation_th": "ดิวที",
        "th": "หน้าที่"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Roles Definition โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1540,
    "dom": 3,
    "difficulty": "medium",
    "question": "A reviewer rejects an entitlement. Which evidence BEST confirms the review was effective?",
    "options": [
      "A meeting invitation",
      "Verified removal in the target system",
      "A new login screen",
      "An unsigned draft"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A meeting invitation does not show that the rejected access was actually removed.\nB. Correct: Verified removal in the target system demonstrates that the review decision was implemented rather than remaining a paper decision.\nC. Incorrect: A new login screen does not establish that the entitlement was revoked.\nD. Incorrect: An unsigned draft does not demonstrate a completed and enforced permission change.",
    "short_explanation_en": "Verified removal in the target system demonstrates that the review decision was implemented rather than remaining a paper decision.",
    "question_th": "ผู้ทบทวนปฏิเสธสิทธิ์หนึ่ง หลักฐานใดยืนยันผลการทบทวนได้ดีที่สุด?",
    "options_th": [
      "คำเชิญประชุม",
      "ผลตรวจยืนยันว่าสิทธิ์ถูกลบในระบบปลายทาง",
      "หน้าจอเข้าสู่ระบบใหม่",
      "ร่างที่ไม่ลงนาม"
    ],
    "explanation_th": "A. ผิด: ไม่ยืนยันการแก้ไข\nB. ถูก: ยืนยันว่าการตัดสินถูกบังคับใช้จริง\nC. ผิด: ไม่แสดงการถอนสิทธิ์\nD. ผิด: ไม่ยืนยันผล",
    "explanation_detail": {
      "correct": {
        "en": "Verified removal in the target system demonstrates that the review decision was implemented rather than remaining a paper decision.",
        "th": "ยืนยันว่าการตัดสินถูกบังคับใช้จริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A meeting invitation does not show that the rejected access was actually removed.",
          "text_th": "ไม่ยืนยันการแก้ไข"
        },
        {
          "letter": "C",
          "text_en": "A new login screen does not establish that the entitlement was revoked.",
          "text_th": "ไม่แสดงการถอนสิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "An unsigned draft does not demonstrate a completed and enforced permission change.",
          "text_th": "ไม่ยืนยันผล"
        }
      ],
      "exam_tip": {
        "en": "Verified removal in the target system demonstrates that the review decision was implemented rather than remaining a paper decision.",
        "th": "ยืนยันว่าการตัดสินถูกบังคับใช้จริง"
      }
    },
    "vocabulary": [
      {
        "en": "Verified",
        "pronunciation_th": "เวริไฟด์",
        "th": "ตรวจยืนยันแล้ว"
      }
    ],
    "thinking_guide_th": "แยกการตัดสินออกจากผลการดำเนินการ"
  },
  {
    "id": 1358,
    "dom": 3,
    "difficulty": "medium",
    "question": "A worker moves from sales to finance. What should IAM do?",
    "options": [
      "Keep all old access indefinitely",
      "Delete every company account",
      "Grant all finance privileges",
      "Review old access and grant approved new access"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Keeping all prior permissions indefinitely promotes privilege creep after a transfer.\nB. Incorrect: Deleting every account is disproportionate when the employee remains employed and still needs approved access.\nC. Incorrect: All finance privileges would exceed the specific permissions approved for the new duties.\nD. Correct: A mover requires review and removal of unnecessary old access and provisioning of approved access for the new duties.",
    "short_explanation_en": "A mover requires review and removal of unnecessary old access and provisioning of approved access for the new duties.",
    "question_th": "พนักงานย้ายจากฝ่ายขายไปการเงิน IAM ควรทำอะไร?",
    "options_th": [
      "คงสิทธิ์เดิมตลอดไป",
      "ลบทุกบัญชีบริษัท",
      "ให้สิทธิ์การเงินทั้งหมด",
      "ทบทวนสิทธิ์เดิมและมอบสิทธิ์ใหม่ที่อนุมัติ"
    ],
    "explanation_th": "A. ผิด: คงสิทธิ์เดิมตลอดไป ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก\nB. ผิด: ลบทุกบัญชีบริษัท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก\nC. ผิด: ให้สิทธิ์การเงินทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก\nD. ถูก: Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก",
    "explanation_detail": {
      "correct": {
        "en": "A mover requires review and removal of unnecessary old access and provisioning of approved access for the new duties.",
        "th": "Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Keeping all prior permissions indefinitely promotes privilege creep after a transfer.",
          "text_th": "คงสิทธิ์เดิมตลอดไป ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก"
        },
        {
          "letter": "B",
          "text_en": "Deleting every account is disproportionate when the employee remains employed and still needs approved access.",
          "text_th": "ลบทุกบัญชีบริษัท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก"
        },
        {
          "letter": "C",
          "text_en": "All finance privileges would exceed the specific permissions approved for the new duties.",
          "text_th": "ให้สิทธิ์การเงินทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก"
        }
      ],
      "exam_tip": {
        "en": "A mover requires review and removal of unnecessary old access and provisioning of approved access for the new duties.",
        "th": "Review old access and grant approved new access — Mover ต้องปรับสิทธิ์ตามหน้าที่ใหม่และนำสิทธิ์ไม่จำเป็นออก"
      }
    },
    "vocabulary": [
      {
        "en": "Mover",
        "pronunciation_th": "มูฟเวอร์",
        "th": "ผู้เปลี่ยนหน้าที่"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Lifecycle & Provisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1418,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "All of the following support least privilege EXCEPT:",
    "options": [
      "Granting all users administrative access for convenience",
      "Removing unused privileges",
      "Limiting access to required files",
      "Limiting elevated access duration"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Giving every user admin access for convenience violates least privilege and is the exception the EXCEPT question asks for.\nB. Incorrect: Removing unused permissions supports least privilege, so it is not the exception.\nC. Incorrect: Restricting access to required files limits scope and supports least privilege.\nD. Incorrect: Limiting the duration of elevated access reduces exposure and supports least privilege.",
    "short_explanation_en": "Giving every user admin access for convenience violates least privilege and is the exception the EXCEPT question asks for.",
    "question_th": "ทุกข้อต่อไปนี้สนับสนุนหลักสิทธิ์เท่าที่จำเป็น ยกเว้นข้อใด?",
    "options_th": [
      "ให้สิทธิ์ผู้ดูแลแก่ทุกคนเพื่อความสะดวก",
      "นำสิทธิ์ที่ไม่ได้ใช้ออก",
      "จำกัดสิทธิ์เฉพาะไฟล์ที่จำเป็น",
      "จำกัดระยะเวลาสิทธิ์สูง"
    ],
    "explanation_th": "A. ถูก: ให้สิทธิ์เกินความจำเป็น\nB. ผิด: ลดสิทธิ์ส่วนเกิน\nC. ผิด: จำกัดขอบเขต\nD. ผิด: จำกัดเวลา",
    "explanation_detail": {
      "correct": {
        "en": "Giving every user admin access for convenience violates least privilege and is the exception the EXCEPT question asks for.",
        "th": "ให้สิทธิ์เกินความจำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Removing unused permissions supports least privilege, so it is not the exception.",
          "text_th": "ลดสิทธิ์ส่วนเกิน"
        },
        {
          "letter": "C",
          "text_en": "Restricting access to required files limits scope and supports least privilege.",
          "text_th": "จำกัดขอบเขต"
        },
        {
          "letter": "D",
          "text_en": "Limiting the duration of elevated access reduces exposure and supports least privilege.",
          "text_th": "จำกัดเวลา"
        }
      ],
      "exam_tip": {
        "en": "Giving every user admin access for convenience violates least privilege and is the exception the EXCEPT question asks for.",
        "th": "ให้สิทธิ์เกินความจำเป็น"
      }
    },
    "vocabulary": [
      {
        "en": "EXCEPT",
        "pronunciation_th": "เอ็กเซ็ปต์",
        "th": "ยกเว้น"
      },
      {
        "en": "Convenience",
        "pronunciation_th": "คอนวีเนียนซ์",
        "th": "ความสะดวก"
      },
      {
        "en": "Duration",
        "pronunciation_th": "ดูเรชัน",
        "th": "ระยะเวลา"
      }
    ],
    "thinking_guide_th": "EXCEPT = ยกเว้น — เลือกข้อที่เพิ่มสิทธิ์โดยไม่มีเหตุผลทางงาน"
  },
  {
    "id": 1541,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Why should ordinary applications avoid running with administrator privileges?",
    "options": [
      "To guarantee faster internet",
      "To remove the need for authentication",
      "To limit damage if the application is compromised",
      "To eliminate all software bugs"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Reducing application privilege does not guarantee faster internet service.\nB. Incorrect: Least privilege does not remove the need for authentication.\nC. Correct: Running with only required privileges limits what a compromised application can affect; it reduces potential damage without eliminating all risk.\nD. Incorrect: Lower privilege does not eliminate the application's software defects.",
    "short_explanation_en": "Running with only required privileges limits what a compromised application can affect; it reduces potential damage without eliminating all risk.",
    "question_th": "เหตุใดแอปทั่วไปจึงควรหลีกเลี่ยงการทำงานด้วยสิทธิ์ผู้ดูแล?",
    "options_th": [
      "เพื่อรับประกันอินเทอร์เน็ตเร็วขึ้น",
      "เพื่อไม่ต้องยืนยันตัวตน",
      "เพื่อจำกัดความเสียหายหากแอปถูกเจาะ",
      "เพื่อกำจัดบั๊กทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวข้อง\nB. ผิด: ยังต้องตรวจตัวตนตามนโยบาย\nC. ถูก: สิทธิ์ต่ำจำกัดผลกระทบที่ผู้โจมตีทำได้\nD. ผิด: สิทธิ์ต่ำไม่กำจัดบั๊ก",
    "explanation_detail": {
      "correct": {
        "en": "Running with only required privileges limits what a compromised application can affect; it reduces potential damage without eliminating all risk.",
        "th": "สิทธิ์ต่ำจำกัดผลกระทบที่ผู้โจมตีทำได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reducing application privilege does not guarantee faster internet service.",
          "text_th": "ไม่เกี่ยวข้อง"
        },
        {
          "letter": "B",
          "text_en": "Least privilege does not remove the need for authentication.",
          "text_th": "ยังต้องตรวจตัวตนตามนโยบาย"
        },
        {
          "letter": "D",
          "text_en": "Lower privilege does not eliminate the application's software defects.",
          "text_th": "สิทธิ์ต่ำไม่กำจัดบั๊ก"
        }
      ],
      "exam_tip": {
        "en": "Running with only required privileges limits what a compromised application can affect; it reduces potential damage without eliminating all risk.",
        "th": "สิทธิ์ต่ำจำกัดผลกระทบที่ผู้โจมตีทำได้"
      }
    },
    "vocabulary": [
      {
        "en": "Compromised",
        "pronunciation_th": "คอมโพรไมซ์ด",
        "th": "ถูกเจาะหรือควบคุม"
      }
    ],
    "thinking_guide_th": "คิดถึงผลกระทบเมื่อโปรแกรมถูกใช้ผิดวัตถุประสงค์"
  },
  {
    "id": 1359,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A new hire needs the same basic duties as a colleague with extra admin access. What should be provisioned?",
    "options": [
      "Approved basic role only",
      "All colleague permissions",
      "Permanent admin access",
      "Shared colleague account"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Provision only the approved basic role; a colleague's exceptional admin access is not automatically appropriate for the new hire.\nB. Incorrect: Copying all permissions would also copy unapproved exceptions unrelated to the new hire's needs.\nC. Incorrect: Permanent administrative access is not justified by the stated basic duties.\nD. Incorrect: Sharing the colleague's account weakens individual accountability and does not establish approved individual access.",
    "short_explanation_en": "Provision only the approved basic role; a colleague's exceptional admin access is not automatically appropriate for the new hire.",
    "question_th": "พนักงานใหม่มีหน้าที่พื้นฐานเหมือนเพื่อนที่มีสิทธิ์แอดมินเพิ่ม ควรมอบอะไร?",
    "options_th": [
      "บทบาทพื้นฐานที่อนุมัติเท่านั้น",
      "สิทธิ์ทั้งหมดของเพื่อน",
      "สิทธิ์แอดมินถาวร",
      "บัญชีร่วมกับเพื่อน"
    ],
    "explanation_th": "A. ถูก: ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ\nB. ผิด: สิทธิ์ทั้งหมดของเพื่อน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ\nC. ผิด: สิทธิ์แอดมินถาวร ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ\nD. ผิด: บัญชีร่วมกับเพื่อน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Provision only the approved basic role; a colleague's exceptional admin access is not automatically appropriate for the new hire.",
        "th": "ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Copying all permissions would also copy unapproved exceptions unrelated to the new hire's needs.",
          "text_th": "สิทธิ์ทั้งหมดของเพื่อน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "Permanent administrative access is not justified by the stated basic duties.",
          "text_th": "สิทธิ์แอดมินถาวร ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "Sharing the colleague's account weakens individual accountability and does not establish approved individual access.",
          "text_th": "บัญชีร่วมกับเพื่อน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Provision only the approved basic role; a colleague's exceptional admin access is not automatically appropriate for the new hire.",
        "th": "Approved basic role only — ไม่คัดลอกข้อยกเว้นที่ไม่ได้อนุมัติ"
      }
    },
    "vocabulary": [
      {
        "en": "Provision",
        "pronunciation_th": "โพรวิชัน",
        "th": "จัดเตรียมสิทธิ์"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Lifecycle & Provisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1542,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A policy permits reading a document but denies exporting it for the same user and device. Which attribute differs?",
    "options": [
      "Resource identity",
      "Device identity",
      "User identity",
      "Requested action"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The same document is requested, so its identity is not the stated difference.\nB. Incorrect: The device is explicitly unchanged.\nC. Incorrect: The user is explicitly unchanged.\nD. Correct: Reading and exporting are different requested actions, which the policy can authorize differently.",
    "short_explanation_en": "Reading and exporting are different requested actions, which the policy can authorize differently.",
    "question_th": "นโยบายอนุญาตอ่านเอกสารแต่ปฏิเสธการส่งออกสำหรับผู้ใช้และอุปกรณ์เดิม คุณลักษณะใดแตกต่าง?",
    "options_th": [
      "ตัวตนทรัพยากร",
      "ตัวตนอุปกรณ์",
      "ตัวตนผู้ใช้",
      "การกระทำที่ร้องขอ"
    ],
    "explanation_th": "A. ผิด: เป็นเอกสารเดิม\nB. ผิด: โจทย์ระบุอุปกรณ์เดิม\nC. ผิด: โจทย์ระบุผู้ใช้เดิม\nD. ถูก: อ่านกับส่งออกเป็นการกระทำต่างกัน",
    "explanation_detail": {
      "correct": {
        "en": "Reading and exporting are different requested actions, which the policy can authorize differently.",
        "th": "อ่านกับส่งออกเป็นการกระทำต่างกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The same document is requested, so its identity is not the stated difference.",
          "text_th": "เป็นเอกสารเดิม"
        },
        {
          "letter": "B",
          "text_en": "The device is explicitly unchanged.",
          "text_th": "โจทย์ระบุอุปกรณ์เดิม"
        },
        {
          "letter": "C",
          "text_en": "The user is explicitly unchanged.",
          "text_th": "โจทย์ระบุผู้ใช้เดิม"
        }
      ],
      "exam_tip": {
        "en": "Reading and exporting are different requested actions, which the policy can authorize differently.",
        "th": "อ่านกับส่งออกเป็นการกระทำต่างกัน"
      }
    },
    "vocabulary": [
      {
        "en": "Action",
        "pronunciation_th": "แอ็กชัน",
        "th": "การกระทำ"
      }
    ],
    "thinking_guide_th": "หาสิ่งเดียวที่เปลี่ยนในคำขอ"
  },
  {
    "id": 1360,
    "dom": 3,
    "difficulty": "medium",
    "question": "Who should approve a business access request?",
    "options": [
      "Authorized resource owner or approver",
      "Any coworker",
      "Requester alone",
      "Unknown external user"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The resource owner or another authorized approver should confirm the business need according to the access policy.\nB. Incorrect: A coworker can approve only if formally authorized; being any coworker is insufficient.\nC. Incorrect: Self-approval alone bypasses the required independent authorization of the request.\nD. Incorrect: An unknown external user has no established authority to approve the organization's business access.",
    "short_explanation_en": "The resource owner or another authorized approver should confirm the business need according to the access policy.",
    "question_th": "ใครควรอนุมัติคำขอสิทธิ์ทางธุรกิจ?",
    "options_th": [
      "เจ้าของทรัพยากรหรือผู้อนุมัติที่มีอำนาจ",
      "เพื่อนร่วมงานคนใดก็ได้",
      "ผู้ขอเพียงคนเดียว",
      "ผู้ใช้ภายนอกที่ไม่รู้จัก"
    ],
    "explanation_th": "A. ถูก: ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น\nB. ผิด: เพื่อนร่วมงานคนใดก็ได้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น\nC. ผิด: ผู้ขอเพียงคนเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น\nD. ผิด: ผู้ใช้ภายนอกที่ไม่รู้จัก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "The resource owner or another authorized approver should confirm the business need according to the access policy.",
        "th": "ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A coworker can approve only if formally authorized; being any coworker is insufficient.",
          "text_th": "เพื่อนร่วมงานคนใดก็ได้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Self-approval alone bypasses the required independent authorization of the request.",
          "text_th": "ผู้ขอเพียงคนเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "An unknown external user has no established authority to approve the organization's business access.",
          "text_th": "ผู้ใช้ภายนอกที่ไม่รู้จัก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "The resource owner or another authorized approver should confirm the business need according to the access policy.",
        "th": "Authorized resource owner or approver — ผู้มีอำนาจตามนโยบายต้องยืนยันความจำเป็น"
      }
    },
    "vocabulary": [
      {
        "en": "Approve",
        "pronunciation_th": "อะพรูฟ",
        "th": "อนุมัติ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Lifecycle & Provisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1419,
    "dom": 3,
    "difficulty": "medium",
    "question": "Policy prohibits self-approval of access requests. Which control is REQUIRED?",
    "options": [
      "An optional approval field",
      "A longer request form",
      "Two usernames owned by the requester",
      "Approval by a different authorized person"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Optional approval can be skipped and therefore does not enforce the prohibition on self-approval.\nB. Incorrect: A longer form does not enforce independent approval.\nC. Incorrect: Two usernames owned by the same requester still leave both authorities with one person.\nD. Correct: Approval must come from a different authorized person to enforce the policy against self-approval.",
    "short_explanation_en": "Approval must come from a different authorized person to enforce the policy against self-approval.",
    "question_th": "นโยบายห้ามอนุมัติคำขอสิทธิ์ของตนเอง ต้องมีการควบคุมใด?",
    "options_th": [
      "ช่องอนุมัติที่ไม่บังคับ",
      "แบบคำขอที่ยาวขึ้น",
      "ชื่อผู้ใช้สองชื่อของผู้ร้องขอ",
      "การอนุมัติโดยบุคคลอื่นที่มีอำนาจ"
    ],
    "explanation_th": "A. ผิด: ยังข้ามการอนุมัติได้\nB. ผิด: ไม่บังคับการแยกอำนาจ\nC. ผิด: ยังเป็นบุคคลเดียวกัน\nD. ถูก: แยกผู้ร้องขอและผู้อนุมัติจริง",
    "explanation_detail": {
      "correct": {
        "en": "Approval must come from a different authorized person to enforce the policy against self-approval.",
        "th": "แยกผู้ร้องขอและผู้อนุมัติจริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Optional approval can be skipped and therefore does not enforce the prohibition on self-approval.",
          "text_th": "ยังข้ามการอนุมัติได้"
        },
        {
          "letter": "B",
          "text_en": "A longer form does not enforce independent approval.",
          "text_th": "ไม่บังคับการแยกอำนาจ"
        },
        {
          "letter": "C",
          "text_en": "Two usernames owned by the same requester still leave both authorities with one person.",
          "text_th": "ยังเป็นบุคคลเดียวกัน"
        }
      ],
      "exam_tip": {
        "en": "Approval must come from a different authorized person to enforce the policy against self-approval.",
        "th": "แยกผู้ร้องขอและผู้อนุมัติจริง"
      }
    },
    "vocabulary": [
      {
        "en": "REQUIRED",
        "pronunciation_th": "รีไควเอิร์ด",
        "th": "จำเป็น"
      },
      {
        "en": "Prohibit",
        "pronunciation_th": "โพรฮิบิต",
        "th": "ห้าม"
      },
      {
        "en": "Requester",
        "pronunciation_th": "รีเควสเตอร์",
        "th": "ผู้ร้องขอ"
      }
    ],
    "thinking_guide_th": "REQUIRED = จำเป็น — พิจารณาตัวบุคคลจริง ไม่ใช่จำนวนบัญชี"
  },
  {
    "id": 1543,
    "dom": 3,
    "difficulty": "medium",
    "question": "A former employee's central account is disabled, but a SaaS application allows local login. What else is required?",
    "options": [
      "Keep local access for convenience",
      "Disable the local SaaS account",
      "Remove only the desktop shortcut",
      "Change the office Wi-Fi name"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Keeping a local login active leaves an access path available after departure.\nB. Correct: Disable the local SaaS account and any applicable active access paths because central disablement does not control this independent local login.\nC. Incorrect: Removing a shortcut does not revoke the account or application permissions.\nD. Incorrect: Renaming Wi-Fi does not disable independent SaaS credentials.",
    "short_explanation_en": "Disable the local SaaS account and any applicable active access paths because central disablement does not control this independent local login.",
    "question_th": "บัญชีกลางอดีตพนักงานถูกปิด แต่แอป SaaS เข้าสู่ระบบแบบบัญชีท้องถิ่นได้ ต้องทำอะไรเพิ่ม?",
    "options_th": [
      "คงสิทธิ์ท้องถิ่นเพื่อความสะดวก",
      "ปิดบัญชีท้องถิ่นใน SaaS",
      "ลบเฉพาะทางลัดบนเดสก์ท็อป",
      "เปลี่ยนชื่อไวไฟสำนักงาน"
    ],
    "explanation_th": "A. ผิด: อดีตพนักงานยังเข้าถึงได้\nB. ถูก: ตัดช่องทางเข้าสู่ระบบที่ไม่พึ่งบัญชีกลาง\nC. ผิด: ไม่ถอนสิทธิ์จริง\nD. ผิด: ไม่ปิดบัญชี SaaS",
    "explanation_detail": {
      "correct": {
        "en": "Disable the local SaaS account and any applicable active access paths because central disablement does not control this independent local login.",
        "th": "ตัดช่องทางเข้าสู่ระบบที่ไม่พึ่งบัญชีกลาง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Keeping a local login active leaves an access path available after departure.",
          "text_th": "อดีตพนักงานยังเข้าถึงได้"
        },
        {
          "letter": "C",
          "text_en": "Removing a shortcut does not revoke the account or application permissions.",
          "text_th": "ไม่ถอนสิทธิ์จริง"
        },
        {
          "letter": "D",
          "text_en": "Renaming Wi-Fi does not disable independent SaaS credentials.",
          "text_th": "ไม่ปิดบัญชี SaaS"
        }
      ],
      "exam_tip": {
        "en": "Disable the local SaaS account and any applicable active access paths because central disablement does not control this independent local login.",
        "th": "ตัดช่องทางเข้าสู่ระบบที่ไม่พึ่งบัญชีกลาง"
      }
    },
    "vocabulary": [
      {
        "en": "Local account",
        "pronunciation_th": "โลคัล แอ็กเคานต์",
        "th": "บัญชีเฉพาะระบบ"
      }
    ],
    "thinking_guide_th": "ตรวจทุกเส้นทางการเข้าสู่ระบบ"
  },
  {
    "id": 1362,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which accounts generally deserve more frequent risk-based review?",
    "options": [
      "Privileged accounts",
      "Low-risk read-only accounts",
      "Public anonymous visitors",
      "All accounts only after termination"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Privileged accounts can cause greater harm if misused and therefore generally merit more frequent risk-based review.\nB. Incorrect: Low-risk read-only accounts generally have less potential impact than privileged accounts, although they still require appropriate review.\nC. Incorrect: Public anonymous visitors do not normally hold the high-impact assigned privileges described here.\nD. Incorrect: Waiting until termination misses inappropriate access or role changes that arise during employment.",
    "short_explanation_en": "Privileged accounts can cause greater harm if misused and therefore generally merit more frequent risk-based review.",
    "question_th": "บัญชีใดโดยทั่วไปควรทบทวนตามความเสี่ยงบ่อยกว่า?",
    "options_th": [
      "บัญชีสิทธิ์สูง",
      "บัญชีอ่านอย่างเดียวความเสี่ยงต่ำ",
      "ผู้เยี่ยมชมสาธารณะไม่ระบุตัวตน",
      "ทุกบัญชีเฉพาะหลังลาออก"
    ],
    "explanation_th": "A. ถูก: สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง\nB. ผิด: บัญชีอ่านอย่างเดียวความเสี่ยงต่ำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง\nC. ผิด: ผู้เยี่ยมชมสาธารณะไม่ระบุตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง\nD. ผิด: ทุกบัญชีเฉพาะหลังลาออก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Privileged accounts can cause greater harm if misused and therefore generally merit more frequent risk-based review.",
        "th": "สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Low-risk read-only accounts generally have less potential impact than privileged accounts, although they still require appropriate review.",
          "text_th": "บัญชีอ่านอย่างเดียวความเสี่ยงต่ำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "Public anonymous visitors do not normally hold the high-impact assigned privileges described here.",
          "text_th": "ผู้เยี่ยมชมสาธารณะไม่ระบุตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Waiting until termination misses inappropriate access or role changes that arise during employment.",
          "text_th": "ทุกบัญชีเฉพาะหลังลาออก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Privileged accounts can cause greater harm if misused and therefore generally merit more frequent risk-based review.",
        "th": "Privileged accounts — สิทธิ์สูงมีผลกระทบมากจึงควรทบทวนตามความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "Frequent",
        "pronunciation_th": "ฟรีเควนต์",
        "th": "บ่อย"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Review โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1364,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An employee leaves the company. What is the best IAM action?",
    "options": [
      "Wait for the next annual review",
      "Revoke access promptly according to policy",
      "Keep remote access active",
      "Change only the display name"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Waiting for an annual review leaves an unnecessary access window after departure.\nB. Correct: Promptly revoke the departing employee's access according to policy, including applicable accounts, credentials, sessions and tokens.\nC. Incorrect: Keeping remote access active allows continued entry after the employee leaves.\nD. Incorrect: Changing a display name does not revoke permissions, credentials or active sessions.",
    "short_explanation_en": "Promptly revoke the departing employee's access according to policy, including applicable accounts, credentials, sessions and tokens.",
    "question_th": "พนักงานออกจากบริษัท IAM ควรทำอะไร?",
    "options_th": [
      "รอทบทวนประจำปี",
      "เพิกถอนสิทธิ์ทันทีตามนโยบาย",
      "คงสิทธิ์ระยะไกล",
      "เปลี่ยนเพียงชื่อแสดงผล"
    ],
    "explanation_th": "A. ผิด: รอทบทวนประจำปี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย\nB. ถูก: Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย\nC. ผิด: คงสิทธิ์ระยะไกล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย\nD. ผิด: เปลี่ยนเพียงชื่อแสดงผล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย",
    "explanation_detail": {
      "correct": {
        "en": "Promptly revoke the departing employee's access according to policy, including applicable accounts, credentials, sessions and tokens.",
        "th": "Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Waiting for an annual review leaves an unnecessary access window after departure.",
          "text_th": "รอทบทวนประจำปี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย"
        },
        {
          "letter": "C",
          "text_en": "Keeping remote access active allows continued entry after the employee leaves.",
          "text_th": "คงสิทธิ์ระยะไกล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย"
        },
        {
          "letter": "D",
          "text_en": "Changing a display name does not revoke permissions, credentials or active sessions.",
          "text_th": "เปลี่ยนเพียงชื่อแสดงผล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย"
        }
      ],
      "exam_tip": {
        "en": "Promptly revoke the departing employee's access according to policy, including applicable accounts, credentials, sessions and tokens.",
        "th": "Revoke access promptly according to policy — Leaver ต้องยกเลิกสิทธิ์และบัญชีตามนโยบาย"
      }
    },
    "vocabulary": [
      {
        "en": "Revoke",
        "pronunciation_th": "รีโวค",
        "th": "เพิกถอน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Deprovisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1544,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A child folder inherits read permission from its parent. There are no other permissions. What happens when that inherited permission is removed at the parent?",
    "options": [
      "Write access is granted",
      "The user's password expires",
      "The child folder is deleted",
      "The inherited read access is lost"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Removing a read grant does not create a new write grant.\nB. Incorrect: Permission inheritance does not determine password expiry.\nC. Incorrect: Revoking access does not delete the child folder itself.\nD. Correct: Under the stated inheritance and absence of other grants, removing the parent read permission removes the child's inherited read access.",
    "short_explanation_en": "Under the stated inheritance and absence of other grants, removing the parent read permission removes the child's inherited read access.",
    "question_th": "โฟลเดอร์ลูกสืบทอดสิทธิ์อ่านจากโฟลเดอร์แม่ ไม่มีสิทธิ์อื่น เมื่อถอนสิทธิ์ต้นทางที่โฟลเดอร์แม่จะเกิดอะไร?",
    "options_th": [
      "ได้รับสิทธิ์เขียน",
      "รหัสผ่านผู้ใช้หมดอายุ",
      "โฟลเดอร์ลูกถูกลบ",
      "สิทธิ์อ่านที่สืบทอดหายไป"
    ],
    "explanation_th": "A. ผิด: การถอนอ่านไม่สร้างสิทธิ์เขียน\nB. ผิด: ไม่เกี่ยวกับการสืบทอดสิทธิ์\nC. ผิด: การถอนสิทธิ์ไม่ลบทรัพยากร\nD. ถูก: ไม่มีแหล่งสิทธิ์อื่นเหลือ",
    "explanation_detail": {
      "correct": {
        "en": "Under the stated inheritance and absence of other grants, removing the parent read permission removes the child's inherited read access.",
        "th": "ไม่มีแหล่งสิทธิ์อื่นเหลือ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing a read grant does not create a new write grant.",
          "text_th": "การถอนอ่านไม่สร้างสิทธิ์เขียน"
        },
        {
          "letter": "B",
          "text_en": "Permission inheritance does not determine password expiry.",
          "text_th": "ไม่เกี่ยวกับการสืบทอดสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Revoking access does not delete the child folder itself.",
          "text_th": "การถอนสิทธิ์ไม่ลบทรัพยากร"
        }
      ],
      "exam_tip": {
        "en": "Under the stated inheritance and absence of other grants, removing the parent read permission removes the child's inherited read access.",
        "th": "ไม่มีแหล่งสิทธิ์อื่นเหลือ"
      }
    },
    "vocabulary": [
      {
        "en": "Inheritance",
        "pronunciation_th": "อินเฮอริแทนซ์",
        "th": "การสืบทอด"
      }
    ],
    "thinking_guide_th": "ติดตามแหล่งที่มาของสิทธิ์"
  },
  {
    "id": 1420,
    "dom": 3,
    "difficulty": "medium",
    "question": "A user receives read access through Group A and write access through Group B. Only read access is needed. What SHOULD the administrator do if Group B membership is not needed for any other task?",
    "options": [
      "Remove the user from Group B",
      "Remove read access from Group A for everyone",
      "Grant the user full control",
      "Delete both groups"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Remove this user from the unneeded write-granting Group B, retaining the required read access through Group A.\nB. Incorrect: Removing Group A read access affects other users and does not remove the write permission from Group B.\nC. Incorrect: Full control would increase excess privileges rather than remove them.\nD. Incorrect: Deleting both groups is disproportionate and affects other users' access unnecessarily.",
    "short_explanation_en": "Remove this user from the unneeded write-granting Group B, retaining the required read access through Group A.",
    "question_th": "ผู้ใช้ได้สิทธิ์อ่านจากกลุ่ม A และเขียนจากกลุ่ม B ต้องการเพียงอ่าน ผู้ดูแลควรทำอะไรหากไม่ต้องเป็นสมาชิกกลุ่ม B สำหรับงานอื่น?",
    "options_th": [
      "นำผู้ใช้ออกจากกลุ่ม B",
      "นำสิทธิ์อ่านของกลุ่ม A ออกจากทุกคน",
      "ให้ผู้ใช้ควบคุมเต็มรูปแบบ",
      "ลบทั้งสองกลุ่ม"
    ],
    "explanation_th": "A. ถูก: นำสิทธิ์ส่วนเกินออกเฉพาะผู้ใช้\nB. ผิด: กระทบคนอื่นและไม่แก้สิทธิ์เขียน\nC. ผิด: เพิ่มสิทธิ์ส่วนเกิน\nD. ผิด: กระทบเกินขอบเขต",
    "explanation_detail": {
      "correct": {
        "en": "Remove this user from the unneeded write-granting Group B, retaining the required read access through Group A.",
        "th": "นำสิทธิ์ส่วนเกินออกเฉพาะผู้ใช้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Removing Group A read access affects other users and does not remove the write permission from Group B.",
          "text_th": "กระทบคนอื่นและไม่แก้สิทธิ์เขียน"
        },
        {
          "letter": "C",
          "text_en": "Full control would increase excess privileges rather than remove them.",
          "text_th": "เพิ่มสิทธิ์ส่วนเกิน"
        },
        {
          "letter": "D",
          "text_en": "Deleting both groups is disproportionate and affects other users' access unnecessarily.",
          "text_th": "กระทบเกินขอบเขต"
        }
      ],
      "exam_tip": {
        "en": "Remove this user from the unneeded write-granting Group B, retaining the required read access through Group A.",
        "th": "นำสิทธิ์ส่วนเกินออกเฉพาะผู้ใช้"
      }
    },
    "vocabulary": [
      {
        "en": "SHOULD",
        "pronunciation_th": "ชูด",
        "th": "ควร"
      },
      {
        "en": "Membership",
        "pronunciation_th": "เมมเบอร์ชิป",
        "th": "การเป็นสมาชิก"
      },
      {
        "en": "Needed",
        "pronunciation_th": "นีดิด",
        "th": "จำเป็น"
      }
    ],
    "thinking_guide_th": "SHOULD = ควร — พิจารณาผลกระทบต่อผู้ใช้รายอื่น"
  },
  {
    "id": 1545,
    "dom": 3,
    "difficulty": "medium",
    "question": "A document owner shares a file with a colleague, who is allowed to share it further under the system policy. Which model is MOST consistent?",
    "options": [
      "RBAC",
      "DAC",
      "ABAC",
      "MAC"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: RBAC bases grants on roles, whereas this scenario emphasizes owner-authorized discretionary sharing.\nB. Correct: DAC is the most consistent model because an owner or authorized recipient can share within the permissions and delegation allowed by system policy.\nC. Incorrect: ABAC can enforce attributes, but owner-discretionary sharing is the more direct description given.\nD. Incorrect: Mandatory central policy in MAC does not normally permit owners to override classification controls through discretionary onward sharing.",
    "short_explanation_en": "DAC is the most consistent model because an owner or authorized recipient can share within the permissions and delegation allowed by system policy.",
    "question_th": "เจ้าของเอกสารแชร์ไฟล์ให้เพื่อนร่วมงานที่ได้รับอนุญาตให้แชร์ต่อได้ตามนโยบาย โมเดลใดสอดคล้องที่สุด?",
    "options_th": [
      "การควบคุมสิทธิ์ตามบทบาท",
      "การควบคุมสิทธิ์ตามดุลยพินิจ",
      "การควบคุมสิทธิ์ตามคุณลักษณะ",
      "การควบคุมสิทธิ์แบบบังคับ"
    ],
    "explanation_th": "A. ผิด: เน้นสิทธิ์ที่สัมพันธ์กับบทบาท\nB. ถูก: การมอบสิทธิ์ตามดุลยพินิจของผู้มีอำนาจเหนือทรัพยากร\nC. ผิด: เน้นการประเมินคุณลักษณะตามนโยบาย\nD. ผิด: การตัดสินใจขึ้นกับนโยบายบังคับส่วนกลาง",
    "explanation_detail": {
      "correct": {
        "en": "DAC is the most consistent model because an owner or authorized recipient can share within the permissions and delegation allowed by system policy.",
        "th": "การมอบสิทธิ์ตามดุลยพินิจของผู้มีอำนาจเหนือทรัพยากร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "RBAC bases grants on roles, whereas this scenario emphasizes owner-authorized discretionary sharing.",
          "text_th": "เน้นสิทธิ์ที่สัมพันธ์กับบทบาท"
        },
        {
          "letter": "C",
          "text_en": "ABAC can enforce attributes, but owner-discretionary sharing is the more direct description given.",
          "text_th": "เน้นการประเมินคุณลักษณะตามนโยบาย"
        },
        {
          "letter": "D",
          "text_en": "Mandatory central policy in MAC does not normally permit owners to override classification controls through discretionary onward sharing.",
          "text_th": "การตัดสินใจขึ้นกับนโยบายบังคับส่วนกลาง"
        }
      ],
      "exam_tip": {
        "en": "DAC is the most consistent model because an owner or authorized recipient can share within the permissions and delegation allowed by system policy.",
        "th": "การมอบสิทธิ์ตามดุลยพินิจของผู้มีอำนาจเหนือทรัพยากร"
      }
    },
    "vocabulary": [
      {
        "en": "Discretion",
        "pronunciation_th": "ดิสเครชัน",
        "th": "ดุลยพินิจ"
      }
    ],
    "thinking_guide_th": "ดูว่าใครมีอำนาจมอบสิทธิ์ต่อ"
  },
  {
    "id": 1366,
    "dom": 3,
    "difficulty": "medium",
    "question": "A terminated user's active sessions remain valid after account disablement. What should be done?",
    "options": [
      "Rename the account",
      "Grant a new role",
      "Revoke active sessions and tokens",
      "Wait for annual review"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Renaming the account does not invalidate sessions or tokens that remain usable.\nB. Incorrect: Granting another role adds access rather than closing the remaining access paths.\nC. Correct: Revoke the still-valid sessions and tokens so disabling the account also closes those remaining access paths.\nD. Incorrect: Waiting for a later review leaves known active access available to a terminated user.",
    "short_explanation_en": "Revoke the still-valid sessions and tokens so disabling the account also closes those remaining access paths.",
    "question_th": "เซสชันของผู้ลาออกยังใช้ได้หลังปิดบัญชี ควรทำอะไร?",
    "options_th": [
      "เปลี่ยนชื่อบัญชี",
      "มอบบทบาทใหม่",
      "เพิกถอนเซสชันและโทเคนที่ยังใช้ได้",
      "รอทบทวนประจำปี"
    ],
    "explanation_th": "A. ผิด: เปลี่ยนชื่อบัญชี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย\nB. ผิด: มอบบทบาทใหม่ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย\nC. ถูก: ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย\nD. ผิด: รอทบทวนประจำปี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย",
    "explanation_detail": {
      "correct": {
        "en": "Revoke the still-valid sessions and tokens so disabling the account also closes those remaining access paths.",
        "th": "ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Renaming the account does not invalidate sessions or tokens that remain usable.",
          "text_th": "เปลี่ยนชื่อบัญชี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย"
        },
        {
          "letter": "B",
          "text_en": "Granting another role adds access rather than closing the remaining access paths.",
          "text_th": "มอบบทบาทใหม่ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย"
        },
        {
          "letter": "D",
          "text_en": "Waiting for a later review leaves known active access available to a terminated user.",
          "text_th": "รอทบทวนประจำปี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย"
        }
      ],
      "exam_tip": {
        "en": "Revoke the still-valid sessions and tokens so disabling the account also closes those remaining access paths.",
        "th": "Revoke active sessions and tokens — ต้องปิดช่องทางเข้าถึงที่ยังมีผลด้วย"
      }
    },
    "vocabulary": [
      {
        "en": "Session",
        "pronunciation_th": "เซสชัน",
        "th": "ช่วงการใช้งาน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Deprovisioning โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1368,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "What enables an application to trust authentication performed by another organization?",
    "options": [
      "Identity federation",
      "Local shared account",
      "File ownership",
      "Password reuse"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Identity federation establishes a trust relationship through which an application accepts identity assertions from another organization's identity provider.\nB. Incorrect: A local shared account does not establish trust in authentication performed by another organization.\nC. Incorrect: File ownership concerns resource access decisions, not cross-organization identity assertions.\nD. Incorrect: Reusing a password across systems is not federation and exposes the reused secret to additional risk.",
    "short_explanation_en": "Identity federation establishes a trust relationship through which an application accepts identity assertions from another organization's identity provider.",
    "question_th": "อะไรทำให้แอปเชื่อถือการยืนยันตัวตนจากอีกองค์กรได้?",
    "options_th": [
      "การเชื่อมความเชื่อถือของตัวตน",
      "บัญชีท้องถิ่นร่วม",
      "ความเป็นเจ้าของไฟล์",
      "การใช้รหัสผ่านซ้ำ"
    ],
    "explanation_th": "A. ถูก: Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ\nB. ผิด: บัญชีท้องถิ่นร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ\nC. ผิด: ความเป็นเจ้าของไฟล์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ\nD. ผิด: การใช้รหัสผ่านซ้ำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ",
    "explanation_detail": {
      "correct": {
        "en": "Identity federation establishes a trust relationship through which an application accepts identity assertions from another organization's identity provider.",
        "th": "Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A local shared account does not establish trust in authentication performed by another organization.",
          "text_th": "บัญชีท้องถิ่นร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ"
        },
        {
          "letter": "C",
          "text_en": "File ownership concerns resource access decisions, not cross-organization identity assertions.",
          "text_th": "ความเป็นเจ้าของไฟล์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ"
        },
        {
          "letter": "D",
          "text_en": "Reusing a password across systems is not federation and exposes the reused secret to additional risk.",
          "text_th": "การใช้รหัสผ่านซ้ำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ"
        }
      ],
      "exam_tip": {
        "en": "Identity federation establishes a trust relationship through which an application accepts identity assertions from another organization's identity provider.",
        "th": "Identity federation — Federation ใช้ความสัมพันธ์ความเชื่อถือระหว่างระบบ"
      }
    },
    "vocabulary": [
      {
        "en": "Federation",
        "pronunciation_th": "เฟเดอเรชัน",
        "th": "การเชื่อมความเชื่อถือ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ IAM Frameworks & Tools โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1546,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which tool centrally stores user and group information for applications to query?",
    "options": [
      "Directory service",
      "File compressor",
      "Packet sniffer",
      "Load balancer"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A directory service centrally stores structured identity and group records and supports queries by applications.\nB. Incorrect: A file compressor changes file representation or size rather than providing an identity directory.\nC. Incorrect: A packet sniffer captures network traffic rather than serving user and group records.\nD. Incorrect: A load balancer distributes traffic rather than acting as the identity record store.",
    "short_explanation_en": "A directory service centrally stores structured identity and group records and supports queries by applications.",
    "question_th": "เครื่องมือใดเก็บข้อมูลผู้ใช้และกลุ่มจากส่วนกลางเพื่อให้แอปค้นหา?",
    "options_th": [
      "บริการไดเรกทอรี",
      "เครื่องมือบีบอัดไฟล์",
      "เครื่องมือดักจับแพ็กเก็ต",
      "ตัวกระจายโหลด"
    ],
    "explanation_th": "A. ถูก: จัดเก็บและให้ค้นข้อมูลตัวตน\nB. ผิด: ลดขนาดไฟล์\nC. ผิด: ตรวจทราฟฟิก\nD. ผิด: กระจายคำขอ",
    "explanation_detail": {
      "correct": {
        "en": "A directory service centrally stores structured identity and group records and supports queries by applications.",
        "th": "จัดเก็บและให้ค้นข้อมูลตัวตน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A file compressor changes file representation or size rather than providing an identity directory.",
          "text_th": "ลดขนาดไฟล์"
        },
        {
          "letter": "C",
          "text_en": "A packet sniffer captures network traffic rather than serving user and group records.",
          "text_th": "ตรวจทราฟฟิก"
        },
        {
          "letter": "D",
          "text_en": "A load balancer distributes traffic rather than acting as the identity record store.",
          "text_th": "กระจายคำขอ"
        }
      ],
      "exam_tip": {
        "en": "A directory service centrally stores structured identity and group records and supports queries by applications.",
        "th": "จัดเก็บและให้ค้นข้อมูลตัวตน"
      }
    },
    "vocabulary": [
      {
        "en": "Directory",
        "pronunciation_th": "ไดเรกทอรี",
        "th": "สารบบ"
      }
    ],
    "thinking_guide_th": "คิดถึงแหล่งข้อมูลผู้ใช้และกลุ่ม"
  },
  {
    "id": 1421,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Two partner companies use the same username for different people. Which approach BEST prevents identity confusion?",
    "options": [
      "Use an identifier that includes the issuing organization",
      "Use display names only",
      "Merge accounts by username",
      "Assign the same password"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Use an issuer-qualified identifier, combining the issuing organization with a unique subject identifier, so identical usernames in different domains remain distinguishable.\nB. Incorrect: Display names may be duplicated or changed and are insufficient as unique cross-organization identity keys.\nC. Incorrect: Merging by username could combine accounts belonging to different people.\nD. Incorrect: A shared password is not a unique identity identifier and introduces additional security risk.",
    "short_explanation_en": "Use an issuer-qualified identifier, combining the issuing organization with a unique subject identifier, so identical usernames in different domains remain distinguishable.",
    "question_th": "บริษัทคู่ค้าสองแห่งใช้ชื่อผู้ใช้เดียวกันสำหรับคนละคน วิธีใดป้องกันความสับสนของตัวตนได้ดีที่สุด?",
    "options_th": [
      "ใช้ตัวระบุที่รวมองค์กรผู้ออก",
      "ใช้ชื่อแสดงผลเท่านั้น",
      "รวมบัญชีตามชื่อผู้ใช้",
      "กำหนดรหัสผ่านเดียวกัน"
    ],
    "explanation_th": "A. ถูก: แยกขอบเขตตัวตนได้\nB. ผิด: ชื่อแสดงผลซ้ำได้\nC. ผิด: รวมคนละคนผิดพลาด\nD. ผิด: รหัสผ่านไม่ใช่ตัวระบุเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "Use an issuer-qualified identifier, combining the issuing organization with a unique subject identifier, so identical usernames in different domains remain distinguishable.",
        "th": "แยกขอบเขตตัวตนได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Display names may be duplicated or changed and are insufficient as unique cross-organization identity keys.",
          "text_th": "ชื่อแสดงผลซ้ำได้"
        },
        {
          "letter": "C",
          "text_en": "Merging by username could combine accounts belonging to different people.",
          "text_th": "รวมคนละคนผิดพลาด"
        },
        {
          "letter": "D",
          "text_en": "A shared password is not a unique identity identifier and introduces additional security risk.",
          "text_th": "รหัสผ่านไม่ใช่ตัวระบุเฉพาะ"
        }
      ],
      "exam_tip": {
        "en": "Use an issuer-qualified identifier, combining the issuing organization with a unique subject identifier, so identical usernames in different domains remain distinguishable.",
        "th": "แยกขอบเขตตัวตนได้"
      }
    },
    "vocabulary": [
      {
        "en": "BEST",
        "pronunciation_th": "เบสต์",
        "th": "ดีที่สุด"
      },
      {
        "en": "Issuing",
        "pronunciation_th": "อิชชูอิง",
        "th": "ผู้ออก"
      },
      {
        "en": "Confusion",
        "pronunciation_th": "คอนฟิวชัน",
        "th": "ความสับสน"
      }
    ],
    "thinking_guide_th": "BEST = ดีที่สุด — พิจารณาว่าข้อมูลใดแยกตัวตนข้ามองค์กรได้"
  },
  {
    "id": 1369,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which tool best supports centralized access certification and lifecycle governance?",
    "options": [
      "Packet analyzer",
      "Antivirus scanner",
      "Backup utility",
      "Identity governance and administration"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A packet analyzer examines network traffic rather than managing access certification and identity lifecycle governance.\nB. Incorrect: An antivirus scanner detects malicious software rather than governing access approvals and recertification.\nC. Incorrect: A backup utility preserves data and does not centrally govern access certifications.\nD. Correct: Identity governance and administration (IGA) supports centralized access certification, approvals and lifecycle governance, often integrating directories and identity providers.",
    "short_explanation_en": "Identity governance and administration (IGA) supports centralized access certification, approvals and lifecycle governance, often integrating directories and identity providers.",
    "question_th": "เครื่องมือใดสนับสนุนการรับรองสิทธิ์และกำกับวงจรชีวิตแบบรวมศูนย์?",
    "options_th": [
      "เครื่องวิเคราะห์แพ็กเก็ต",
      "เครื่องสแกนไวรัส",
      "เครื่องมือสำรองข้อมูล",
      "การกำกับและบริหารตัวตน"
    ],
    "explanation_th": "A. ผิด: เครื่องวิเคราะห์แพ็กเก็ต ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ\nB. ผิด: เครื่องสแกนไวรัส ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ\nC. ผิด: เครื่องมือสำรองข้อมูล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ\nD. ถูก: IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ",
    "explanation_detail": {
      "correct": {
        "en": "Identity governance and administration (IGA) supports centralized access certification, approvals and lifecycle governance, often integrating directories and identity providers.",
        "th": "IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A packet analyzer examines network traffic rather than managing access certification and identity lifecycle governance.",
          "text_th": "เครื่องวิเคราะห์แพ็กเก็ต ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ"
        },
        {
          "letter": "B",
          "text_en": "An antivirus scanner detects malicious software rather than governing access approvals and recertification.",
          "text_th": "เครื่องสแกนไวรัส ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ"
        },
        {
          "letter": "C",
          "text_en": "A backup utility preserves data and does not centrally govern access certifications.",
          "text_th": "เครื่องมือสำรองข้อมูล ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ"
        }
      ],
      "exam_tip": {
        "en": "Identity governance and administration (IGA) supports centralized access certification, approvals and lifecycle governance, often integrating directories and identity providers.",
        "th": "Identity governance and administration — IGA สนับสนุนการกำกับสิทธิ์และทบทวนบัญชี โดย directory และ IdP อาจเป็นระบบประกอบ"
      }
    },
    "vocabulary": [
      {
        "en": "Governance",
        "pronunciation_th": "กัฟเวอร์แนนซ์",
        "th": "การกำกับดูแล"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ IAM Frameworks & Tools โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1547,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which action BEST verifies that offboarding is complete?",
    "options": [
      "Check all in-scope systems for remaining access",
      "Check only the HR departure notice",
      "Assume automation always succeeds",
      "Count the user's old emails"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Check all in-scope systems for residual access to verify that offboarding actions actually took effect.\nB. Incorrect: An HR notice establishes departure information but does not prove technical revocation across applications.\nC. Incorrect: Automation can fail or omit systems; assuming success is not verification.\nD. Incorrect: Counting old email messages does not establish whether the user can still access systems.",
    "short_explanation_en": "Check all in-scope systems for residual access to verify that offboarding actions actually took effect.",
    "question_th": "การกระทำใดยืนยันได้ดีที่สุดว่าการยุติสิทธิ์เสร็จสมบูรณ์?",
    "options_th": [
      "ตรวจทุกระบบในขอบเขตว่ามีสิทธิ์ค้างหรือไม่",
      "ตรวจเพียงประกาศลาออกจาก HR",
      "สมมติว่าระบบอัตโนมัติสำเร็จเสมอ",
      "นับอีเมลเก่า"
    ],
    "explanation_th": "A. ถูก: ยืนยันผลจริงข้ามระบบ\nB. ผิด: ไม่ยืนยันการถอนสิทธิ์\nC. ผิด: อาจมีการดำเนินการล้มเหลว\nD. ผิด: ไม่แสดงสิทธิ์คงเหลือ",
    "explanation_detail": {
      "correct": {
        "en": "Check all in-scope systems for residual access to verify that offboarding actions actually took effect.",
        "th": "ยืนยันผลจริงข้ามระบบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An HR notice establishes departure information but does not prove technical revocation across applications.",
          "text_th": "ไม่ยืนยันการถอนสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Automation can fail or omit systems; assuming success is not verification.",
          "text_th": "อาจมีการดำเนินการล้มเหลว"
        },
        {
          "letter": "D",
          "text_en": "Counting old email messages does not establish whether the user can still access systems.",
          "text_th": "ไม่แสดงสิทธิ์คงเหลือ"
        }
      ],
      "exam_tip": {
        "en": "Check all in-scope systems for residual access to verify that offboarding actions actually took effect.",
        "th": "ยืนยันผลจริงข้ามระบบ"
      }
    },
    "vocabulary": [
      {
        "en": "Remaining",
        "pronunciation_th": "รีเมนนิง",
        "th": "ที่เหลืออยู่"
      }
    ],
    "thinking_guide_th": "ตรวจผลปลายทางไม่ใช่แค่คำสั่ง"
  },
  {
    "id": 1372,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A group of 30 can read records. Only two need approved write access. What is best?",
    "options": [
      "Grant write to all",
      "Grant full admin to two",
      "Share an admin account",
      "Grant separate write access to the two"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Giving all 30 members write access grants 28 people permissions they do not need.\nB. Incorrect: Full administrative access exceeds the two employees' approved need to write records.\nC. Incorrect: A shared admin account exceeds the required permissions and weakens individual accountability.\nD. Correct: Grant separate approved write access only to the two employees who need it, retaining read access for the others.",
    "short_explanation_en": "Grant separate approved write access only to the two employees who need it, retaining read access for the others.",
    "question_th": "กลุ่ม 30 คนอ่านข้อมูลได้ มีสองคนที่ได้รับอนุมัติให้เขียน ควรทำอย่างไร?",
    "options_th": [
      "ให้สิทธิ์เขียนทุกคน",
      "ให้แอดมินเต็มแก่สองคน",
      "ใช้บัญชีแอดมินร่วม",
      "ให้สิทธิ์เขียนแยกแก่สองคน"
    ],
    "explanation_th": "A. ผิด: ให้สิทธิ์เขียนทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น\nB. ผิด: ให้แอดมินเต็มแก่สองคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น\nC. ผิด: ใช้บัญชีแอดมินร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น\nD. ถูก: จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Grant separate approved write access only to the two employees who need it, retaining read access for the others.",
        "th": "จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Giving all 30 members write access grants 28 people permissions they do not need.",
          "text_th": "ให้สิทธิ์เขียนทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น"
        },
        {
          "letter": "B",
          "text_en": "Full administrative access exceeds the two employees' approved need to write records.",
          "text_th": "ให้แอดมินเต็มแก่สองคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น"
        },
        {
          "letter": "C",
          "text_en": "A shared admin account exceeds the required permissions and weakens individual accountability.",
          "text_th": "ใช้บัญชีแอดมินร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Grant separate approved write access only to the two employees who need it, retaining read access for the others.",
        "th": "Grant separate write access to the two — จำกัดสิทธิ์เพิ่มเฉพาะผู้จำเป็น"
      }
    },
    "vocabulary": [
      {
        "en": "Separate",
        "pronunciation_th": "เซพะเรต",
        "th": "แยก"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Least Privilege โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1422,
    "dom": 3,
    "difficulty": "medium",
    "question": "An access review confirms an unnecessary write permission and its removal is approved. What should the administrator do NEXT?",
    "options": [
      "Request the same approval again without reason",
      "Grant additional write permissions",
      "Remove the approved permission and record the change",
      "Close the review without action"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The required removal approval is already complete; repeating it without reason delays remediation.\nB. Incorrect: Additional write permissions contradict the approved finding that write access is unnecessary.\nC. Correct: Remove the approved unnecessary permission and record the change as the next implementation step.\nD. Incorrect: Closing the review without making the approved change leaves the unnecessary permission in place.",
    "short_explanation_en": "Remove the approved unnecessary permission and record the change as the next implementation step.",
    "question_th": "การทบทวนพบสิทธิ์เขียนที่ไม่จำเป็นและอนุมัติให้นำออกแล้ว ผู้ดูแลควรทำอะไรต่อ?",
    "options_th": [
      "ขออนุมัติซ้ำโดยไม่มีเหตุผล",
      "เพิ่มสิทธิ์เขียน",
      "นำสิทธิ์ที่อนุมัติให้นำออกออกและบันทึกการเปลี่ยนแปลง",
      "ปิดการทบทวนโดยไม่ดำเนินการ"
    ],
    "explanation_th": "A. ผิด: ซ้ำขั้นตอนที่เสร็จแล้ว\nB. ผิด: เพิ่มความเสี่ยง\nC. ถูก: ดำเนินการตามผลอนุมัติและมีหลักฐาน\nD. ผิด: ไม่แก้ปัญหาที่พบ",
    "explanation_detail": {
      "correct": {
        "en": "Remove the approved unnecessary permission and record the change as the next implementation step.",
        "th": "ดำเนินการตามผลอนุมัติและมีหลักฐาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The required removal approval is already complete; repeating it without reason delays remediation.",
          "text_th": "ซ้ำขั้นตอนที่เสร็จแล้ว"
        },
        {
          "letter": "B",
          "text_en": "Additional write permissions contradict the approved finding that write access is unnecessary.",
          "text_th": "เพิ่มความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Closing the review without making the approved change leaves the unnecessary permission in place.",
          "text_th": "ไม่แก้ปัญหาที่พบ"
        }
      ],
      "exam_tip": {
        "en": "Remove the approved unnecessary permission and record the change as the next implementation step.",
        "th": "ดำเนินการตามผลอนุมัติและมีหลักฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "NEXT",
        "pronunciation_th": "เน็กซ์ต์",
        "th": "ถัดไป"
      },
      {
        "en": "Unnecessary",
        "pronunciation_th": "อันเนสเซสซารี",
        "th": "ไม่จำเป็น"
      },
      {
        "en": "Record",
        "pronunciation_th": "เรคคอร์ด",
        "th": "บันทึก"
      }
    ],
    "thinking_guide_th": "NEXT = ถัดไป — แยกขั้นตอนอนุมัติที่เสร็จแล้วจากขั้นตอนดำเนินการ"
  },
  {
    "id": 1548,
    "dom": 3,
    "difficulty": "medium",
    "question": "A rule engine evaluates rules from top to bottom and stops at the first match. A general allow rule appears before a specific deny rule. Both match. What happens?",
    "options": [
      "The user must change roles",
      "Access is allowed",
      "Both rules are deleted",
      "Access is denied"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Rule matching does not itself change the user's role assignment.\nB. Correct: The general allow is the first matching rule, so this explicitly stated first-match engine allows the request; deny rules do not universally override allow rules on every system.\nC. Incorrect: Matching rules are not automatically deleted during evaluation.\nD. Incorrect: The later deny is not reached because this engine stops at the earlier matching allow rule.",
    "short_explanation_en": "The general allow is the first matching rule, so this explicitly stated first-match engine allows the request; deny rules do not universally override allow rules on every system.",
    "question_th": "ระบบประเมินกฎจากบนลงล่างและหยุดที่กฎแรกที่ตรง กฎอนุญาตทั่วไปอยู่ก่อนกฎปฏิเสธเฉพาะ ทั้งคู่ตรง ผลคืออะไร?",
    "options_th": [
      "ผู้ใช้ต้องเปลี่ยนบทบาท",
      "อนุญาตการเข้าถึง",
      "ลบทั้งสองกฎ",
      "ปฏิเสธการเข้าถึง"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับลำดับกฎ\nB. ถูก: กฎแรกที่ตรงเป็นกฎอนุญาตตามวิธีประเมินที่กำหนด\nC. ผิด: ไม่ใช่ผลการประเมิน\nD. ผิด: กฎปฏิเสธไม่ได้ถูกประเมินต่อ",
    "explanation_detail": {
      "correct": {
        "en": "The general allow is the first matching rule, so this explicitly stated first-match engine allows the request; deny rules do not universally override allow rules on every system.",
        "th": "กฎแรกที่ตรงเป็นกฎอนุญาตตามวิธีประเมินที่กำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Rule matching does not itself change the user's role assignment.",
          "text_th": "ไม่เกี่ยวกับลำดับกฎ"
        },
        {
          "letter": "C",
          "text_en": "Matching rules are not automatically deleted during evaluation.",
          "text_th": "ไม่ใช่ผลการประเมิน"
        },
        {
          "letter": "D",
          "text_en": "The later deny is not reached because this engine stops at the earlier matching allow rule.",
          "text_th": "กฎปฏิเสธไม่ได้ถูกประเมินต่อ"
        }
      ],
      "exam_tip": {
        "en": "The general allow is the first matching rule, so this explicitly stated first-match engine allows the request; deny rules do not universally override allow rules on every system.",
        "th": "กฎแรกที่ตรงเป็นกฎอนุญาตตามวิธีประเมินที่กำหนด"
      }
    },
    "vocabulary": [
      {
        "en": "First match",
        "pronunciation_th": "เฟิร์สต์ แมตช์",
        "th": "กฎแรกที่ตรง"
      }
    ],
    "thinking_guide_th": "ยึดวิธีประเมินที่ระบุ ไม่ใช้กฎทั่วไปแทน"
  },
  {
    "id": 1373,
    "dom": 3,
    "difficulty": "medium",
    "question": "A cleared employee has no business need for a classified file. What should happen?",
    "options": [
      "Allow because clearance is sufficient",
      "Allow because employee is internal",
      "Grant ownership",
      "Deny access based on need-to-know"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Clearance alone does not establish a business need for a particular classified file.\nB. Incorrect: Being an internal employee does not satisfy the need-to-know requirement.\nC. Incorrect: Granting ownership would create unnecessary authority rather than justify access to this file.\nD. Correct: Deny access when the employee lacks a business need; an adequate clearance does not replace need-to-know.",
    "short_explanation_en": "Deny access when the employee lacks a business need; an adequate clearance does not replace need-to-know.",
    "question_th": "พนักงานมีระดับอนุญาตแต่ไม่จำเป็นต้องใช้ไฟล์ลับ ควรทำอย่างไร?",
    "options_th": [
      "อนุญาตเพราะระดับเพียงพอ",
      "อนุญาตเพราะเป็นคนภายใน",
      "มอบความเป็นเจ้าของ",
      "ปฏิเสธตามหลักจำเป็นต้องรู้"
    ],
    "explanation_th": "A. ผิด: อนุญาตเพราะระดับเพียงพอ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้\nB. ผิด: อนุญาตเพราะเป็นคนภายใน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้\nC. ผิด: มอบความเป็นเจ้าของ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้\nD. ถูก: ระดับอนุญาตไม่แทนความจำเป็นต้องรู้",
    "explanation_detail": {
      "correct": {
        "en": "Deny access when the employee lacks a business need; an adequate clearance does not replace need-to-know.",
        "th": "ระดับอนุญาตไม่แทนความจำเป็นต้องรู้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Clearance alone does not establish a business need for a particular classified file.",
          "text_th": "อนุญาตเพราะระดับเพียงพอ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้"
        },
        {
          "letter": "B",
          "text_en": "Being an internal employee does not satisfy the need-to-know requirement.",
          "text_th": "อนุญาตเพราะเป็นคนภายใน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้"
        },
        {
          "letter": "C",
          "text_en": "Granting ownership would create unnecessary authority rather than justify access to this file.",
          "text_th": "มอบความเป็นเจ้าของ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้"
        }
      ],
      "exam_tip": {
        "en": "Deny access when the employee lacks a business need; an adequate clearance does not replace need-to-know.",
        "th": "Deny access based on need-to-know — ระดับอนุญาตไม่แทนความจำเป็นต้องรู้"
      }
    },
    "vocabulary": [
      {
        "en": "Clearance",
        "pronunciation_th": "เคลียแรนซ์",
        "th": "ระดับการอนุญาต"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Least Privilege โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1549,
    "dom": 3,
    "difficulty": "easy",
    "question": "An integration only needs to read calendar events. Which token scope is BEST?",
    "options": [
      "No calendar access",
      "Calendar read scope",
      "Email and contacts write",
      "Calendar full control"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: No calendar scope would prevent the required reading task.\nB. Correct: Calendar read scope supplies the required read operation without unrelated or broader access.\nC. Incorrect: Writing email and contacts grants unrelated authority and does not match the calendar-reading requirement.\nD. Incorrect: Full calendar control exceeds the integration's read-only need.",
    "short_explanation_en": "Calendar read scope supplies the required read operation without unrelated or broader access.",
    "question_th": "ระบบเชื่อมต่อจำเป็นต้องอ่านกิจกรรมปฏิทินเท่านั้น ขอบเขตโทเคนใดดีที่สุด?",
    "options_th": [
      "ไม่มีสิทธิ์ปฏิทิน",
      "ขอบเขตอ่านปฏิทิน",
      "เขียนอีเมลและรายชื่อ",
      "ควบคุมปฏิทินทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ทำงานไม่ได้\nB. ถูก: เพียงพอต่อภารกิจ\nC. ผิด: ไม่ตรงงาน\nD. ผิด: เพิ่มสิทธิ์แก้ไขโดยไม่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Calendar read scope supplies the required read operation without unrelated or broader access.",
        "th": "เพียงพอต่อภารกิจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "No calendar scope would prevent the required reading task.",
          "text_th": "ทำงานไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Writing email and contacts grants unrelated authority and does not match the calendar-reading requirement.",
          "text_th": "ไม่ตรงงาน"
        },
        {
          "letter": "D",
          "text_en": "Full calendar control exceeds the integration's read-only need.",
          "text_th": "เพิ่มสิทธิ์แก้ไขโดยไม่จำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Calendar read scope supplies the required read operation without unrelated or broader access.",
        "th": "เพียงพอต่อภารกิจ"
      }
    },
    "vocabulary": [
      {
        "en": "Token",
        "pronunciation_th": "โทเคน",
        "th": "ข้อมูลแทนสิทธิ์หรือการยืนยัน"
      }
    ],
    "thinking_guide_th": "เลือกขอบเขตที่ทำงานได้โดยไม่เกินจำเป็น"
  },
  {
    "id": 1375,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A user holds both requester and approver roles and can approve their own requests. What is the main issue?",
    "options": [
      "Ineffective separation of duties",
      "Insufficient authentication factors",
      "Missing federation",
      "Excessive password length"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Separation of duties is ineffective if the same person can use requester and approver roles to approve their own request.\nB. Incorrect: More authentication factors would verify identity more strongly but would not resolve the conflict between duties.\nC. Incorrect: Federation is not required to solve a self-approval conflict within the access process.\nD. Incorrect: Password length does not determine whether one person controls both request and approval authority.",
    "short_explanation_en": "Separation of duties is ineffective if the same person can use requester and approver roles to approve their own request.",
    "question_th": "ผู้ใช้มีบทบาทผู้ขอและผู้อนุมัติและอนุมัติคำขอตนเองได้ ปัญหาหลักคืออะไร?",
    "options_th": [
      "การแบ่งหน้าที่ไม่มีประสิทธิผล",
      "ปัจจัยยืนยันตัวตนไม่พอ",
      "ขาด federation",
      "รหัสผ่านยาวเกินไป"
    ],
    "explanation_th": "A. ถูก: ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้\nB. ผิด: ปัจจัยยืนยันตัวตนไม่พอ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้\nC. ผิด: ขาด federation ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้\nD. ผิด: รหัสผ่านยาวเกินไป ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้",
    "explanation_detail": {
      "correct": {
        "en": "Separation of duties is ineffective if the same person can use requester and approver roles to approve their own request.",
        "th": "ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "More authentication factors would verify identity more strongly but would not resolve the conflict between duties.",
          "text_th": "ปัจจัยยืนยันตัวตนไม่พอ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้"
        },
        {
          "letter": "C",
          "text_en": "Federation is not required to solve a self-approval conflict within the access process.",
          "text_th": "ขาด federation ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้"
        },
        {
          "letter": "D",
          "text_en": "Password length does not determine whether one person controls both request and approval authority.",
          "text_th": "รหัสผ่านยาวเกินไป ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้"
        }
      ],
      "exam_tip": {
        "en": "Separation of duties is ineffective if the same person can use requester and approver roles to approve their own request.",
        "th": "Ineffective separation of duties — ชื่อบทบาทแยกกันแต่บุคคลเดียวใช้อำนาจทั้งสองได้"
      }
    },
    "vocabulary": [
      {
        "en": "Requester",
        "pronunciation_th": "รีเควสเตอร์",
        "th": "ผู้ขอ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Separation of Duties โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1423,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which statement about an ACL is NOT correct?",
    "options": [
      "An ACL always proves that the system uses DAC",
      "An ACL can specify access rights",
      "An ACL can be used to enforce access decisions",
      "An ACL can list permitted users"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: This statement is NOT correct: an ACL is an access-control mechanism, and its presence alone does not prove that owners govern policy through DAC.\nB. Incorrect: An ACL can specify access rights, so this statement is correct and is not the NOT answer.\nC. Incorrect: An ACL can enforce access decisions, so this statement is correct.\nD. Incorrect: An ACL can list permitted users or other subjects, so this statement is correct.",
    "short_explanation_en": "This statement is NOT correct: an ACL is an access-control mechanism, and its presence alone does not prove that owners govern policy through DAC.",
    "question_th": "ข้อความใดเกี่ยวกับ ACL ไม่ถูกต้อง?",
    "options_th": [
      "ACL พิสูจน์เสมอว่าระบบใช้ DAC",
      "ACL สามารถระบุสิทธิ์เข้าถึง",
      "ACL สามารถใช้บังคับการตัดสินใจเข้าถึง",
      "ACL สามารถระบุผู้ใช้ที่ได้รับอนุญาต"
    ],
    "explanation_th": "A. ถูก: ACL เป็นกลไก ไม่ได้พิสูจน์โมเดลเสมอ\nB. ผิด: เป็นข้อมูลที่ ACL ระบุได้\nC. ผิด: เป็นการใช้งานที่ถูกต้อง\nD. ผิด: เป็นหน้าที่ที่ทำได้",
    "explanation_detail": {
      "correct": {
        "en": "This statement is NOT correct: an ACL is an access-control mechanism, and its presence alone does not prove that owners govern policy through DAC.",
        "th": "ACL เป็นกลไก ไม่ได้พิสูจน์โมเดลเสมอ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An ACL can specify access rights, so this statement is correct and is not the NOT answer.",
          "text_th": "เป็นข้อมูลที่ ACL ระบุได้"
        },
        {
          "letter": "C",
          "text_en": "An ACL can enforce access decisions, so this statement is correct.",
          "text_th": "เป็นการใช้งานที่ถูกต้อง"
        },
        {
          "letter": "D",
          "text_en": "An ACL can list permitted users or other subjects, so this statement is correct.",
          "text_th": "เป็นหน้าที่ที่ทำได้"
        }
      ],
      "exam_tip": {
        "en": "This statement is NOT correct: an ACL is an access-control mechanism, and its presence alone does not prove that owners govern policy through DAC.",
        "th": "ACL เป็นกลไก ไม่ได้พิสูจน์โมเดลเสมอ"
      }
    },
    "vocabulary": [
      {
        "en": "NOT",
        "pronunciation_th": "น็อต",
        "th": "ไม่"
      },
      {
        "en": "Statement",
        "pronunciation_th": "สเตตเมนต์",
        "th": "ข้อความ"
      },
      {
        "en": "Enforce",
        "pronunciation_th": "เอนฟอร์ซ",
        "th": "บังคับใช้"
      }
    ],
    "thinking_guide_th": "NOT = ไม่ — ระวังคำว่า always และแยกกลไกจากโมเดล"
  },
  {
    "id": 1550,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A provisioning request arrives for a worker who already has an account. What should happen FIRST?",
    "options": [
      "Check the existing identity record and account linkage",
      "Share another worker's account",
      "Delete both records",
      "Create a second account immediately"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Check the existing identity and account linkage first to avoid duplicate provisioning or linking the request to the wrong person.\nB. Incorrect: Sharing another worker's account undermines individual attribution and does not resolve the existing identity record.\nC. Incorrect: Deleting records before investigation can remove legitimate access and evidence.\nD. Incorrect: Creating a second account immediately can introduce duplication and inconsistent lifecycle control.",
    "short_explanation_en": "Check the existing identity and account linkage first to avoid duplicate provisioning or linking the request to the wrong person.",
    "question_th": "มีคำขอสร้างบัญชีสำหรับพนักงานที่มีบัญชีอยู่แล้ว ควรทำอะไรก่อน?",
    "options_th": [
      "ตรวจระเบียนตัวตนเดิมและการเชื่อมบัญชี",
      "ใช้บัญชีพนักงานคนอื่นร่วมกัน",
      "ลบทั้งสองระเบียน",
      "สร้างบัญชีที่สองทันที"
    ],
    "explanation_th": "A. ถูก: ป้องกันบัญชีซ้ำและเชื่อมผิดคน\nB. ผิด: ทำลายความรับผิดชอบรายบุคคล\nC. ผิด: อาจทำลายบัญชีที่ถูกต้อง\nD. ผิด: อาจสร้างบัญชีซ้ำ",
    "explanation_detail": {
      "correct": {
        "en": "Check the existing identity and account linkage first to avoid duplicate provisioning or linking the request to the wrong person.",
        "th": "ป้องกันบัญชีซ้ำและเชื่อมผิดคน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Sharing another worker's account undermines individual attribution and does not resolve the existing identity record.",
          "text_th": "ทำลายความรับผิดชอบรายบุคคล"
        },
        {
          "letter": "C",
          "text_en": "Deleting records before investigation can remove legitimate access and evidence.",
          "text_th": "อาจทำลายบัญชีที่ถูกต้อง"
        },
        {
          "letter": "D",
          "text_en": "Creating a second account immediately can introduce duplication and inconsistent lifecycle control.",
          "text_th": "อาจสร้างบัญชีซ้ำ"
        }
      ],
      "exam_tip": {
        "en": "Check the existing identity and account linkage first to avoid duplicate provisioning or linking the request to the wrong person.",
        "th": "ป้องกันบัญชีซ้ำและเชื่อมผิดคน"
      }
    },
    "vocabulary": [
      {
        "en": "Duplicate",
        "pronunciation_th": "ดูพลิเคต",
        "th": "ซ้ำ"
      }
    ],
    "thinking_guide_th": "ตรวจข้อมูลที่มีอยู่ก่อนสร้างใหม่"
  },
  {
    "id": 1376,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Two authorized employees cooperate to bypass independent approval. What risk is illustrated?",
    "options": [
      "Privilege expiry",
      "Collusion",
      "Identity federation",
      "Account provisioning"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Privilege expiry ends temporary access rather than describing employees cooperating to bypass controls.\nB. Correct: Collusion occurs when people cooperate to bypass a control, including an otherwise independent approval process.\nC. Incorrect: Identity federation enables trusted identity assertions across systems and does not describe coordinated wrongdoing.\nD. Incorrect: Account provisioning creates or grants accounts and access, rather than describing cooperation to bypass approval.",
    "short_explanation_en": "Collusion occurs when people cooperate to bypass a control, including an otherwise independent approval process.",
    "question_th": "พนักงานที่ได้รับอนุญาตสองคนร่วมมือหลบการอนุมัติอิสระ เป็นความเสี่ยงใด?",
    "options_th": [
      "สิทธิ์หมดอายุ",
      "การสมรู้ร่วมคิด",
      "การเชื่อมตัวตน",
      "การสร้างบัญชี"
    ],
    "explanation_th": "A. ผิด: สิทธิ์หมดอายุ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การร่วมมือทุจริตอาจหลบ SoD ได้\nB. ถูก: การร่วมมือทุจริตอาจหลบ SoD ได้\nC. ผิด: การเชื่อมตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การร่วมมือทุจริตอาจหลบ SoD ได้\nD. ผิด: การสร้างบัญชี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การร่วมมือทุจริตอาจหลบ SoD ได้",
    "explanation_detail": {
      "correct": {
        "en": "Collusion occurs when people cooperate to bypass a control, including an otherwise independent approval process.",
        "th": "การร่วมมือทุจริตอาจหลบ SoD ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Privilege expiry ends temporary access rather than describing employees cooperating to bypass controls.",
          "text_th": "สิทธิ์หมดอายุ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การร่วมมือทุจริตอาจหลบ SoD ได้"
        },
        {
          "letter": "C",
          "text_en": "Identity federation enables trusted identity assertions across systems and does not describe coordinated wrongdoing.",
          "text_th": "การเชื่อมตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การร่วมมือทุจริตอาจหลบ SoD ได้"
        },
        {
          "letter": "D",
          "text_en": "Account provisioning creates or grants accounts and access, rather than describing cooperation to bypass approval.",
          "text_th": "การสร้างบัญชี ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — การร่วมมือทุจริตอาจหลบ SoD ได้"
        }
      ],
      "exam_tip": {
        "en": "Collusion occurs when people cooperate to bypass a control, including an otherwise independent approval process.",
        "th": "Collusion — การร่วมมือทุจริตอาจหลบ SoD ได้"
      }
    },
    "vocabulary": [
      {
        "en": "Collusion",
        "pronunciation_th": "คะลูชัน",
        "th": "การสมรู้ร่วมคิด"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Separation of Duties โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1377,
    "dom": 3,
    "difficulty": "medium",
    "question": "After implementing SoD, what remains possible?",
    "options": [
      "Guaranteed elimination of fraud",
      "Automatic removal of all accounts",
      "Residual risk from collusion",
      "No need for monitoring"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Separation of duties reduces fraud risk but cannot guarantee that every form of fraud is eliminated.\nB. Incorrect: Implementing separation of duties does not automatically remove all accounts.\nC. Correct: Collusion can leave residual risk even when responsibilities are assigned to different authorized people.\nD. Incorrect: Monitoring is still needed because separation of duties does not eliminate all misuse or collusion.",
    "short_explanation_en": "Collusion can leave residual risk even when responsibilities are assigned to different authorized people.",
    "question_th": "หลังใช้ SoD สิ่งใดยังเกิดขึ้นได้?",
    "options_th": [
      "การกำจัดทุจริตแน่นอน",
      "ลบบัญชีทั้งหมดอัตโนมัติ",
      "ความเสี่ยงคงเหลือจากการสมรู้ร่วมคิด",
      "ไม่ต้องเฝ้าระวัง"
    ],
    "explanation_th": "A. ผิด: การกำจัดทุจริตแน่นอน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด\nB. ผิด: ลบบัญชีทั้งหมดอัตโนมัติ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด\nC. ถูก: มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด\nD. ผิด: ไม่ต้องเฝ้าระวัง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด",
    "explanation_detail": {
      "correct": {
        "en": "Collusion can leave residual risk even when responsibilities are assigned to different authorized people.",
        "th": "มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Separation of duties reduces fraud risk but cannot guarantee that every form of fraud is eliminated.",
          "text_th": "การกำจัดทุจริตแน่นอน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด"
        },
        {
          "letter": "B",
          "text_en": "Implementing separation of duties does not automatically remove all accounts.",
          "text_th": "ลบบัญชีทั้งหมดอัตโนมัติ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด"
        },
        {
          "letter": "D",
          "text_en": "Monitoring is still needed because separation of duties does not eliminate all misuse or collusion.",
          "text_th": "ไม่ต้องเฝ้าระวัง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด"
        }
      ],
      "exam_tip": {
        "en": "Collusion can leave residual risk even when responsibilities are assigned to different authorized people.",
        "th": "Residual risk from collusion — มาตรการลดความเสี่ยงแต่ไม่กำจัดทั้งหมด"
      }
    },
    "vocabulary": [
      {
        "en": "Residual",
        "pronunciation_th": "ริซิดจูอัล",
        "th": "ที่เหลืออยู่"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Separation of Duties โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1551,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A support agent needs to verify the last four digits of a customer ID. Which interface BEST follows least privilege?",
    "options": [
      "Display only the required four digits",
      "Hide all digits",
      "Allow export of all customer IDs",
      "Display the full ID and all financial records"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Displaying only the required four digits limits accessible information to what the support task needs.\nB. Incorrect: Hiding every digit prevents the authorized verification task.\nC. Incorrect: Exporting every customer ID exceeds the limited verification need.\nD. Incorrect: The full identifier and financial records expose information unrelated to the stated task.",
    "short_explanation_en": "Displaying only the required four digits limits accessible information to what the support task needs.",
    "question_th": "เจ้าหน้าที่ต้องตรวจเลขท้ายสี่หลักของรหัสลูกค้า หน้าจอใดสอดคล้องกับสิทธิ์ขั้นต่ำที่สุด?",
    "options_th": [
      "แสดงเฉพาะสี่หลักที่จำเป็น",
      "ซ่อนทุกหลัก",
      "อนุญาตส่งออกรหัสลูกค้าทั้งหมด",
      "แสดงรหัสเต็มและข้อมูลการเงินทั้งหมด"
    ],
    "explanation_th": "A. ถูก: จำกัดข้อมูลที่เข้าถึงได้\nB. ผิด: ทำหน้าที่ไม่ได้\nC. ผิด: เกินความจำเป็น\nD. ผิด: เปิดเผยเกินงาน",
    "explanation_detail": {
      "correct": {
        "en": "Displaying only the required four digits limits accessible information to what the support task needs.",
        "th": "จำกัดข้อมูลที่เข้าถึงได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Hiding every digit prevents the authorized verification task.",
          "text_th": "ทำหน้าที่ไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Exporting every customer ID exceeds the limited verification need.",
          "text_th": "เกินความจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "The full identifier and financial records expose information unrelated to the stated task.",
          "text_th": "เปิดเผยเกินงาน"
        }
      ],
      "exam_tip": {
        "en": "Displaying only the required four digits limits accessible information to what the support task needs.",
        "th": "จำกัดข้อมูลที่เข้าถึงได้"
      }
    },
    "vocabulary": [
      {
        "en": "Display",
        "pronunciation_th": "ดิสเพลย์",
        "th": "แสดง"
      }
    ],
    "thinking_guide_th": "สิทธิ์ขั้นต่ำรวมถึงขอบเขตข้อมูลที่มองเห็น"
  },
  {
    "id": 1424,
    "dom": 3,
    "difficulty": "medium",
    "question": "A purchasing clerk can create vendors and approve payments. Which change BEST reduces fraud risk?",
    "options": [
      "Require an independent approver for payments",
      "Review payments annually only",
      "Increase password length",
      "Rename the clerk role"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Independent payment approval separates conflicting authorities and directly reduces the risk of one clerk controlling the sensitive transaction.\nB. Incorrect: An annual review is retrospective and does not prevent self-approval when payments occur.\nC. Incorrect: A longer password strengthens authentication but does not separate conflicting duties.\nD. Incorrect: Renaming the role does not change the clerk's actual permissions or approval authority.",
    "short_explanation_en": "Independent payment approval separates conflicting authorities and directly reduces the risk of one clerk controlling the sensitive transaction.",
    "question_th": "เจ้าหน้าที่จัดซื้อสร้างผู้ขายและอนุมัติการจ่ายเงินได้ การเปลี่ยนแปลงใดลดความเสี่ยงทุจริตได้ดีที่สุด?",
    "options_th": [
      "กำหนดผู้อนุมัติการจ่ายเงินที่เป็นอิสระ",
      "ทบทวนการจ่ายเงินปีละครั้งเท่านั้น",
      "เพิ่มความยาวรหัสผ่าน",
      "เปลี่ยนชื่อบทบาท"
    ],
    "explanation_th": "A. ถูก: แยกอำนาจที่ขัดแย้งกัน\nB. ผิด: ตรวจย้อนหลังช้าและไม่ป้องกันการอนุมัติเอง\nC. ผิด: ไม่แก้ความขัดแย้งของหน้าที่\nD. ผิด: ไม่เปลี่ยนอำนาจจริง",
    "explanation_detail": {
      "correct": {
        "en": "Independent payment approval separates conflicting authorities and directly reduces the risk of one clerk controlling the sensitive transaction.",
        "th": "แยกอำนาจที่ขัดแย้งกัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An annual review is retrospective and does not prevent self-approval when payments occur.",
          "text_th": "ตรวจย้อนหลังช้าและไม่ป้องกันการอนุมัติเอง"
        },
        {
          "letter": "C",
          "text_en": "A longer password strengthens authentication but does not separate conflicting duties.",
          "text_th": "ไม่แก้ความขัดแย้งของหน้าที่"
        },
        {
          "letter": "D",
          "text_en": "Renaming the role does not change the clerk's actual permissions or approval authority.",
          "text_th": "ไม่เปลี่ยนอำนาจจริง"
        }
      ],
      "exam_tip": {
        "en": "Independent payment approval separates conflicting authorities and directly reduces the risk of one clerk controlling the sensitive transaction.",
        "th": "แยกอำนาจที่ขัดแย้งกัน"
      }
    },
    "vocabulary": [
      {
        "en": "BEST",
        "pronunciation_th": "เบสต์",
        "th": "ดีที่สุด"
      },
      {
        "en": "Fraud",
        "pronunciation_th": "ฟรอด",
        "th": "ทุจริต"
      },
      {
        "en": "Independent",
        "pronunciation_th": "อินดิเพนเดนต์",
        "th": "เป็นอิสระ"
      }
    ],
    "thinking_guide_th": "BEST = ดีที่สุด — มองหาการควบคุมอำนาจก่อนจ่ายเงิน"
  },
  {
    "id": 1552,
    "dom": 3,
    "difficulty": "easy",
    "question": "An IAM team analyzes existing permissions to identify common job-based permission sets. What is this called?",
    "options": [
      "Identity proofing",
      "Role mining",
      "Session revocation",
      "Password hashing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Identity proofing validates who a person is rather than analyzing entitlement patterns.\nB. Correct: Role mining analyzes existing permissions to suggest common role patterns; proposed roles still require business validation and approval.\nC. Incorrect: Session revocation invalidates active sessions rather than discovering role patterns.\nD. Incorrect: Password hashing protects password representations rather than deriving roles from permissions.",
    "short_explanation_en": "Role mining analyzes existing permissions to suggest common role patterns; proposed roles still require business validation and approval.",
    "question_th": "ทีม IAM วิเคราะห์สิทธิ์ที่มีอยู่เพื่อค้นหาชุดสิทธิ์ร่วมตามงาน เรียกว่าอะไร?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การค้นหารูปแบบบทบาท",
      "การเพิกถอนเซสชัน",
      "การแฮชรหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบตัวตนบุคคล\nB. ถูก: วิเคราะห์สิทธิ์เพื่อเสนอรูปแบบบทบาทที่ต้องตรวจสอบต่อ\nC. ผิด: ยุติการเข้าถึงที่กำลังใช้งาน\nD. ผิด: ปกป้องข้อมูลรับรอง",
    "explanation_detail": {
      "correct": {
        "en": "Role mining analyzes existing permissions to suggest common role patterns; proposed roles still require business validation and approval.",
        "th": "วิเคราะห์สิทธิ์เพื่อเสนอรูปแบบบทบาทที่ต้องตรวจสอบต่อ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identity proofing validates who a person is rather than analyzing entitlement patterns.",
          "text_th": "ตรวจสอบตัวตนบุคคล"
        },
        {
          "letter": "C",
          "text_en": "Session revocation invalidates active sessions rather than discovering role patterns.",
          "text_th": "ยุติการเข้าถึงที่กำลังใช้งาน"
        },
        {
          "letter": "D",
          "text_en": "Password hashing protects password representations rather than deriving roles from permissions.",
          "text_th": "ปกป้องข้อมูลรับรอง"
        }
      ],
      "exam_tip": {
        "en": "Role mining analyzes existing permissions to suggest common role patterns; proposed roles still require business validation and approval.",
        "th": "วิเคราะห์สิทธิ์เพื่อเสนอรูปแบบบทบาทที่ต้องตรวจสอบต่อ"
      }
    },
    "vocabulary": [
      {
        "en": "Mining",
        "pronunciation_th": "ไมนิง",
        "th": "การค้นหารูปแบบ"
      }
    ],
    "thinking_guide_th": "แยกการออกแบบบทบาทจากการยืนยันตัวตน"
  },
  {
    "id": 1378,
    "dom": 3,
    "difficulty": "medium-plus",
    "question": "Which control best prevents one employee from completing a sensitive transaction alone?",
    "options": [
      "Use two accounts owned by the same employee",
      "Require independent approval by another authorized person",
      "Require a longer password only",
      "Review transactions annually only"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Two accounts controlled by one employee do not provide independent approval by a second person.\nB. Correct: Require another authorized person to approve the transaction so one employee cannot complete the sensitive workflow alone.\nC. Incorrect: A longer password strengthens a credential but does not separate the transaction authorities.\nD. Incorrect: An annual review may detect issues later but does not prevent one employee from completing the transaction alone.",
    "short_explanation_en": "Require another authorized person to approve the transaction so one employee cannot complete the sensitive workflow alone.",
    "question_th": "มาตรการใดป้องกันพนักงานคนเดียวทำธุรกรรมสำคัญจนจบได้ดีที่สุด?",
    "options_th": [
      "ใช้สองบัญชีของคนเดียว",
      "กำหนดให้บุคคลอื่นที่มีอำนาจอนุมัติอย่างอิสระ",
      "กำหนดรหัสผ่านยาวขึ้นเท่านั้น",
      "ทบทวนธุรกรรมปีละครั้งเท่านั้น"
    ],
    "explanation_th": "A. ผิด: ใช้สองบัญชีของคนเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี\nB. ถูก: ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี\nC. ผิด: กำหนดรหัสผ่านยาวขึ้นเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี\nD. ผิด: ทบทวนธุรกรรมปีละครั้งเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Require another authorized person to approve the transaction so one employee cannot complete the sensitive workflow alone.",
        "th": "ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Two accounts controlled by one employee do not provide independent approval by a second person.",
          "text_th": "ใช้สองบัญชีของคนเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี"
        },
        {
          "letter": "C",
          "text_en": "A longer password strengthens a credential but does not separate the transaction authorities.",
          "text_th": "กำหนดรหัสผ่านยาวขึ้นเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี"
        },
        {
          "letter": "D",
          "text_en": "An annual review may detect issues later but does not prevent one employee from completing the transaction alone.",
          "text_th": "ทบทวนธุรกรรมปีละครั้งเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี"
        }
      ],
      "exam_tip": {
        "en": "Require another authorized person to approve the transaction so one employee cannot complete the sensitive workflow alone.",
        "th": "Require independent approval by another authorized person — ต้องแยกอำนาจจริง ไม่ใช่เพียงแยกบัญชี"
      }
    },
    "vocabulary": [
      {
        "en": "Independent",
        "pronunciation_th": "อินดิเพนเดนต์",
        "th": "เป็นอิสระ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Separation of Duties โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1380,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which model uses centrally enforced classification labels and clearance?",
    "options": [
      "DAC",
      "RBAC",
      "Owner-managed sharing",
      "MAC"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: DAC relies on owner discretion rather than mandatory central classification rules.\nB. Incorrect: RBAC assigns access through roles and does not specifically describe centrally enforced clearance and classification labels.\nC. Incorrect: Owner-managed sharing contradicts a policy that owners cannot override.\nD. Correct: Mandatory access control (MAC) enforces central policy using classification labels and clearance; owners cannot freely override those rules.",
    "short_explanation_en": "Mandatory access control (MAC) enforces central policy using classification labels and clearance; owners cannot freely override those rules.",
    "question_th": "โมเดลใดใช้ป้ายชั้นความลับและระดับอนุญาตที่บังคับจากส่วนกลาง?",
    "options_th": [
      "การควบคุมตามดุลยพินิจ",
      "การควบคุมตามบทบาท",
      "การแชร์โดยเจ้าของ",
      "การควบคุมแบบบังคับ"
    ],
    "explanation_th": "A. ผิด: การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้\nB. ผิด: การควบคุมตามบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้\nC. ผิด: การแชร์โดยเจ้าของ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้\nD. ถูก: MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "Mandatory access control (MAC) enforces central policy using classification labels and clearance; owners cannot freely override those rules.",
        "th": "MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DAC relies on owner discretion rather than mandatory central classification rules.",
          "text_th": "การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้"
        },
        {
          "letter": "B",
          "text_en": "RBAC assigns access through roles and does not specifically describe centrally enforced clearance and classification labels.",
          "text_th": "การควบคุมตามบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Owner-managed sharing contradicts a policy that owners cannot override.",
          "text_th": "การแชร์โดยเจ้าของ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้"
        }
      ],
      "exam_tip": {
        "en": "Mandatory access control (MAC) enforces central policy using classification labels and clearance; owners cannot freely override those rules.",
        "th": "MAC — MAC ใช้นโยบายบังคับที่เจ้าของเปลี่ยนเองไม่ได้"
      }
    },
    "vocabulary": [
      {
        "en": "Mandatory",
        "pronunciation_th": "แมนดะทอรี",
        "th": "บังคับ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1553,
    "dom": 3,
    "difficulty": "medium",
    "question": "A role definition is changed to include export access. What should be assessed before publishing it?",
    "options": [
      "Only the newest member",
      "Only password length",
      "Only application uptime",
      "Impact on all existing role members"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Checking only the newest member ignores other identities that inherit the changed role.\nB. Incorrect: Password length does not determine the scope of a role-permission change.\nC. Incorrect: Application uptime does not show which existing members will gain export authority.\nD. Correct: Assess the impact on all existing role members because publishing the new role definition may extend export access to each of them.",
    "short_explanation_en": "Assess the impact on all existing role members because publishing the new role definition may extend export access to each of them.",
    "question_th": "นิยามบทบาทถูกแก้ให้ส่งออกข้อมูลได้ ควรประเมินอะไรก่อนเผยแพร่?",
    "options_th": [
      "เฉพาะสมาชิกใหม่ล่าสุด",
      "เฉพาะความยาวรหัสผ่าน",
      "เฉพาะเวลาที่ระบบพร้อมใช้",
      "ผลกระทบต่อสมาชิกบทบาทเดิมทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ละเลยสมาชิกเดิม\nB. ผิด: ไม่ประเมินสิทธิ์ที่เพิ่ม\nC. ผิด: ไม่ครอบคลุมผลต่อสิทธิ์\nD. ถูก: การเปลี่ยนบทบาทอาจเพิ่มสิทธิ์ให้สมาชิกทุกคน",
    "explanation_detail": {
      "correct": {
        "en": "Assess the impact on all existing role members because publishing the new role definition may extend export access to each of them.",
        "th": "การเปลี่ยนบทบาทอาจเพิ่มสิทธิ์ให้สมาชิกทุกคน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Checking only the newest member ignores other identities that inherit the changed role.",
          "text_th": "ละเลยสมาชิกเดิม"
        },
        {
          "letter": "B",
          "text_en": "Password length does not determine the scope of a role-permission change.",
          "text_th": "ไม่ประเมินสิทธิ์ที่เพิ่ม"
        },
        {
          "letter": "C",
          "text_en": "Application uptime does not show which existing members will gain export authority.",
          "text_th": "ไม่ครอบคลุมผลต่อสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Assess the impact on all existing role members because publishing the new role definition may extend export access to each of them.",
        "th": "การเปลี่ยนบทบาทอาจเพิ่มสิทธิ์ให้สมาชิกทุกคน"
      }
    },
    "vocabulary": [
      {
        "en": "Impact",
        "pronunciation_th": "อิมแพ็กต์",
        "th": "ผลกระทบ"
      }
    ],
    "thinking_guide_th": "พิจารณาขอบเขตผู้ได้รับผลจากการแก้บทบาท"
  },
  {
    "id": 1425,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which pair does NOT provide two different authentication factors?",
    "options": [
      "Password and hardware token",
      "PIN and fingerprint",
      "Fingerprint and hardware token",
      "Password and PIN"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A password is knowledge and a hardware token is possession, so they are different factor types.\nB. Incorrect: A PIN is knowledge and a fingerprint is inherence, so they are different factor types.\nC. Incorrect: A fingerprint is inherence and a hardware token is possession, so they are different factor types.\nD. Correct: A password and PIN are both knowledge factors; this pair does NOT provide two different factor types.",
    "short_explanation_en": "A password and PIN are both knowledge factors; this pair does NOT provide two different factor types.",
    "question_th": "คู่ใดไม่ได้ให้ปัจจัยยืนยันตัวตนสองประเภทต่างกัน?",
    "options_th": [
      "รหัสผ่านและโทเคนฮาร์ดแวร์",
      "PIN และลายนิ้วมือ",
      "ลายนิ้วมือและโทเคนฮาร์ดแวร์",
      "รหัสผ่านและ PIN"
    ],
    "explanation_th": "A. ผิด: ความรู้และสิ่งที่มี\nB. ผิด: ความรู้และชีวมิติ\nC. ผิด: ชีวมิติและสิ่งที่มี\nD. ถูก: ทั้งคู่เป็นปัจจัยความรู้",
    "explanation_detail": {
      "correct": {
        "en": "A password and PIN are both knowledge factors; this pair does NOT provide two different factor types.",
        "th": "ทั้งคู่เป็นปัจจัยความรู้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A password is knowledge and a hardware token is possession, so they are different factor types.",
          "text_th": "ความรู้และสิ่งที่มี"
        },
        {
          "letter": "B",
          "text_en": "A PIN is knowledge and a fingerprint is inherence, so they are different factor types.",
          "text_th": "ความรู้และชีวมิติ"
        },
        {
          "letter": "C",
          "text_en": "A fingerprint is inherence and a hardware token is possession, so they are different factor types.",
          "text_th": "ชีวมิติและสิ่งที่มี"
        }
      ],
      "exam_tip": {
        "en": "A password and PIN are both knowledge factors; this pair does NOT provide two different factor types.",
        "th": "ทั้งคู่เป็นปัจจัยความรู้"
      }
    },
    "vocabulary": [
      {
        "en": "NOT",
        "pronunciation_th": "น็อต",
        "th": "ไม่"
      },
      {
        "en": "Pair",
        "pronunciation_th": "แพร์",
        "th": "คู่"
      },
      {
        "en": "Different",
        "pronunciation_th": "ดิฟเฟอเรนต์",
        "th": "แตกต่าง"
      }
    ],
    "thinking_guide_th": "NOT = ไม่ — โจทย์ถามข้อที่ไม่เข้าเงื่อนไข"
  },
  {
    "id": 1381,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which model assigns permissions based on job functions?",
    "options": [
      "DAC",
      "MAC",
      "RBAC",
      "Passwordless"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: DAC bases sharing authority on owner discretion rather than job-function roles.\nB. Incorrect: MAC applies mandatory classification policy rather than grouping permissions by job function.\nC. Correct: Role-based access control (RBAC) assigns permissions to roles associated with job functions.\nD. Incorrect: Passwordless describes authentication without an account password, not a permissions model based on job function.",
    "short_explanation_en": "Role-based access control (RBAC) assigns permissions to roles associated with job functions.",
    "question_th": "โมเดลใดมอบสิทธิ์ตามหน้าที่งาน?",
    "options_th": [
      "การควบคุมตามดุลยพินิจ",
      "การควบคุมแบบบังคับ",
      "การควบคุมตามบทบาท",
      "การยืนยันไร้รหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — RBAC ผูกสิทธิ์กับบทบาทงาน\nB. ผิด: การควบคุมแบบบังคับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — RBAC ผูกสิทธิ์กับบทบาทงาน\nC. ถูก: RBAC ผูกสิทธิ์กับบทบาทงาน\nD. ผิด: การยืนยันไร้รหัสผ่าน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — RBAC ผูกสิทธิ์กับบทบาทงาน",
    "explanation_detail": {
      "correct": {
        "en": "Role-based access control (RBAC) assigns permissions to roles associated with job functions.",
        "th": "RBAC ผูกสิทธิ์กับบทบาทงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DAC bases sharing authority on owner discretion rather than job-function roles.",
          "text_th": "การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — RBAC ผูกสิทธิ์กับบทบาทงาน"
        },
        {
          "letter": "B",
          "text_en": "MAC applies mandatory classification policy rather than grouping permissions by job function.",
          "text_th": "การควบคุมแบบบังคับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — RBAC ผูกสิทธิ์กับบทบาทงาน"
        },
        {
          "letter": "D",
          "text_en": "Passwordless describes authentication without an account password, not a permissions model based on job function.",
          "text_th": "การยืนยันไร้รหัสผ่าน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — RBAC ผูกสิทธิ์กับบทบาทงาน"
        }
      ],
      "exam_tip": {
        "en": "Role-based access control (RBAC) assigns permissions to roles associated with job functions.",
        "th": "RBAC — RBAC ผูกสิทธิ์กับบทบาทงาน"
      }
    },
    "vocabulary": [
      {
        "en": "Function",
        "pronunciation_th": "ฟังก์ชัน",
        "th": "หน้าที่"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1554,
    "dom": 3,
    "difficulty": "medium",
    "question": "A service account has an unusual permission that is required for a documented critical task. What should the reviewer do?",
    "options": [
      "Document and approve a justified exception with a review date",
      "Make the exception permanent without review",
      "Grant the same permission to all accounts",
      "Remove it without checking dependencies"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Document the necessary exception, obtain approval through the authorized process and set a review date; the reviewer should not bypass their delegated authority.\nB. Incorrect: A permanent unreviewed exception can retain excessive access after the need changes.\nC. Incorrect: A task-specific exception does not justify giving the permission to every account.\nD. Incorrect: Removing access without checking critical dependencies can disrupt the documented necessary task.",
    "short_explanation_en": "Document the necessary exception, obtain approval through the authorized process and set a review date; the reviewer should not bypass their delegated authority.",
    "question_th": "บัญชีบริการมีสิทธิ์ผิดจากมาตรฐานแต่จำเป็นต่อภารกิจสำคัญที่มีเอกสาร ผู้ทบทวนควรทำอย่างไร?",
    "options_th": [
      "บันทึกและอนุมัติข้อยกเว้นที่มีเหตุผลพร้อมวันทบทวน",
      "ให้ข้อยกเว้นถาวรโดยไม่ทบทวน",
      "ให้สิทธิ์เดียวกันทุกบัญชี",
      "ลบโดยไม่ตรวจการพึ่งพา"
    ],
    "explanation_th": "A. ถูก: รักษางานที่จำเป็นและควบคุมข้อยกเว้น\nB. ผิด: ความจำเป็นอาจเปลี่ยน\nC. ผิด: ขยายสิทธิ์เกินจำเป็น\nD. ผิด: อาจกระทบงานสำคัญ",
    "explanation_detail": {
      "correct": {
        "en": "Document the necessary exception, obtain approval through the authorized process and set a review date; the reviewer should not bypass their delegated authority.",
        "th": "รักษางานที่จำเป็นและควบคุมข้อยกเว้น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A permanent unreviewed exception can retain excessive access after the need changes.",
          "text_th": "ความจำเป็นอาจเปลี่ยน"
        },
        {
          "letter": "C",
          "text_en": "A task-specific exception does not justify giving the permission to every account.",
          "text_th": "ขยายสิทธิ์เกินจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Removing access without checking critical dependencies can disrupt the documented necessary task.",
          "text_th": "อาจกระทบงานสำคัญ"
        }
      ],
      "exam_tip": {
        "en": "Document the necessary exception, obtain approval through the authorized process and set a review date; the reviewer should not bypass their delegated authority.",
        "th": "รักษางานที่จำเป็นและควบคุมข้อยกเว้น"
      }
    },
    "vocabulary": [
      {
        "en": "Exception",
        "pronunciation_th": "เอ็กเซปชัน",
        "th": "ข้อยกเว้น"
      }
    ],
    "thinking_guide_th": "พิจารณาความจำเป็นและการกำกับข้อยกเว้น"
  },
  {
    "id": 1382,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A policy evaluates department, device compliance and time. Which model fits best?",
    "options": [
      "DAC",
      "RBAC based only on roles",
      "ABAC",
      "MAC based only on labels"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Owner discretion alone does not express the combined department, device and time conditions in this policy.\nB. Incorrect: A role-only decision does not incorporate the stated device-compliance and time attributes.\nC. Correct: ABAC evaluates attributes of subjects, resources and context, so it can combine department, device compliance and time in an access decision.\nD. Incorrect: A label-only mandatory policy does not express all the device and environmental conditions given.",
    "short_explanation_en": "ABAC evaluates attributes of subjects, resources and context, so it can combine department, device compliance and time in an access decision.",
    "question_th": "นโยบายประเมินแผนก การปฏิบัติตามข้อกำหนดของอุปกรณ์ และเวลา โมเดลใดเหมาะที่สุด?",
    "options_th": [
      "การควบคุมตามดุลยพินิจ",
      "การควบคุมตามบทบาทเท่านั้น",
      "การควบคุมตามคุณลักษณะ",
      "การควบคุมตามป้ายความลับเท่านั้น"
    ],
    "explanation_th": "A. ผิด: การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะหลายประเภท\nB. ผิด: การควบคุมตามบทบาทเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะหลายประเภท\nC. ถูก: ABAC ประเมินคุณลักษณะหลายประเภท\nD. ผิด: การควบคุมตามป้ายความลับเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะหลายประเภท",
    "explanation_detail": {
      "correct": {
        "en": "ABAC evaluates attributes of subjects, resources and context, so it can combine department, device compliance and time in an access decision.",
        "th": "ABAC ประเมินคุณลักษณะหลายประเภท"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Owner discretion alone does not express the combined department, device and time conditions in this policy.",
          "text_th": "การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะหลายประเภท"
        },
        {
          "letter": "B",
          "text_en": "A role-only decision does not incorporate the stated device-compliance and time attributes.",
          "text_th": "การควบคุมตามบทบาทเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะหลายประเภท"
        },
        {
          "letter": "D",
          "text_en": "A label-only mandatory policy does not express all the device and environmental conditions given.",
          "text_th": "การควบคุมตามป้ายความลับเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะหลายประเภท"
        }
      ],
      "exam_tip": {
        "en": "ABAC evaluates attributes of subjects, resources and context, so it can combine department, device compliance and time in an access decision.",
        "th": "ABAC — ABAC ประเมินคุณลักษณะหลายประเภท"
      }
    },
    "vocabulary": [
      {
        "en": "Attribute",
        "pronunciation_th": "แอตทริบิวต์",
        "th": "คุณลักษณะ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1555,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A company creates a separate role for every minor variation of a job. What problem is MOST likely?",
    "options": [
      "Password reuse",
      "Account lockout",
      "Session timeout",
      "Role explosion"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Password reuse concerns credentials rather than an excessive number of role variants.\nB. Incorrect: Account lockout concerns authentication restrictions rather than role design complexity.\nC. Incorrect: Session timeout concerns session duration rather than role proliferation.\nD. Correct: Role explosion is the proliferation of narrowly varied roles that makes permission administration and review harder.",
    "short_explanation_en": "Role explosion is the proliferation of narrowly varied roles that makes permission administration and review harder.",
    "question_th": "บริษัทสร้างบทบาทแยกสำหรับความแตกต่างเล็กน้อยของทุกงาน ปัญหาใดมีแนวโน้มมากที่สุด?",
    "options_th": [
      "การใช้รหัสผ่านซ้ำ",
      "การล็อกบัญชี",
      "เซสชันหมดเวลา",
      "จำนวนบทบาทเพิ่มมากเกินไป"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับการออกแบบบทบาท\nB. ผิด: ไม่ใช่ผลโดยตรงของจำนวนบทบาท\nC. ผิด: เป็นการควบคุมเซสชัน\nD. ถูก: บทบาทจำนวนมากทำให้บริหารยาก",
    "explanation_detail": {
      "correct": {
        "en": "Role explosion is the proliferation of narrowly varied roles that makes permission administration and review harder.",
        "th": "บทบาทจำนวนมากทำให้บริหารยาก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Password reuse concerns credentials rather than an excessive number of role variants.",
          "text_th": "ไม่เกี่ยวกับการออกแบบบทบาท"
        },
        {
          "letter": "B",
          "text_en": "Account lockout concerns authentication restrictions rather than role design complexity.",
          "text_th": "ไม่ใช่ผลโดยตรงของจำนวนบทบาท"
        },
        {
          "letter": "C",
          "text_en": "Session timeout concerns session duration rather than role proliferation.",
          "text_th": "เป็นการควบคุมเซสชัน"
        }
      ],
      "exam_tip": {
        "en": "Role explosion is the proliferation of narrowly varied roles that makes permission administration and review harder.",
        "th": "บทบาทจำนวนมากทำให้บริหารยาก"
      }
    },
    "vocabulary": [
      {
        "en": "Variation",
        "pronunciation_th": "แวริเอชัน",
        "th": "ความแตกต่าง"
      }
    ],
    "thinking_guide_th": "คิดถึงภาระการจัดการเมื่อจำนวนบทบาทเพิ่ม"
  },
  {
    "id": 1426,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An automated bot is retired after a project ends. What SHOULD the identity team do?",
    "options": [
      "Assign its permissions to every new bot",
      "Revoke its credentials and access according to policy",
      "Remove its audit history instead of access",
      "Keep its credentials active for convenience"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Assigning the old bot's privileges to every new bot bypasses validation of each bot's needs.\nB. Correct: Revoke the retired bot's credentials and access according to policy, ending the unnecessary non-human identity access.\nC. Incorrect: Removing audit history leaves the access path active and destroys useful evidence.\nD. Incorrect: Keeping credentials active after retirement preserves an unnecessary access path.",
    "short_explanation_en": "Revoke the retired bot's credentials and access according to policy, ending the unnecessary non-human identity access.",
    "question_th": "บอตอัตโนมัติเลิกใช้งานหลังโครงการจบ ทีมจัดการตัวตนควรทำอะไร?",
    "options_th": [
      "มอบสิทธิ์เดิมแก่บอตใหม่ทุกตัว",
      "เพิกถอนข้อมูลรับรองและสิทธิ์ตามนโยบาย",
      "ลบประวัติตรวจสอบแทนการยกเลิกสิทธิ์",
      "คงข้อมูลรับรองให้ใช้งานเพื่อความสะดวก"
    ],
    "explanation_th": "A. ผิด: ให้สิทธิ์โดยไม่ตรวจความจำเป็น\nB. ถูก: ยุติวงจรชีวิตตัวตนที่ไม่ใช่มนุษย์\nC. ผิด: ไม่หยุดการเข้าถึงและเสียหลักฐาน\nD. ผิด: คงช่องทางเข้าถึงที่ไม่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Revoke the retired bot's credentials and access according to policy, ending the unnecessary non-human identity access.",
        "th": "ยุติวงจรชีวิตตัวตนที่ไม่ใช่มนุษย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Assigning the old bot's privileges to every new bot bypasses validation of each bot's needs.",
          "text_th": "ให้สิทธิ์โดยไม่ตรวจความจำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Removing audit history leaves the access path active and destroys useful evidence.",
          "text_th": "ไม่หยุดการเข้าถึงและเสียหลักฐาน"
        },
        {
          "letter": "D",
          "text_en": "Keeping credentials active after retirement preserves an unnecessary access path.",
          "text_th": "คงช่องทางเข้าถึงที่ไม่จำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Revoke the retired bot's credentials and access according to policy, ending the unnecessary non-human identity access.",
        "th": "ยุติวงจรชีวิตตัวตนที่ไม่ใช่มนุษย์"
      }
    },
    "vocabulary": [
      {
        "en": "SHOULD",
        "pronunciation_th": "ชูด",
        "th": "ควร"
      },
      {
        "en": "Automated",
        "pronunciation_th": "ออโตเมเต็ด",
        "th": "อัตโนมัติ"
      },
      {
        "en": "Revoke",
        "pronunciation_th": "รีโวค",
        "th": "เพิกถอน"
      }
    ],
    "thinking_guide_th": "SHOULD = ควร — ใช้หลักวงจรชีวิตกับตัวตนที่ไม่ใช่มนุษย์ด้วย"
  },
  {
    "id": 1383,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A file owner cannot override centrally enforced secret labels. Which model is most likely?",
    "options": [
      "DAC",
      "SSO",
      "MFA",
      "MAC"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: DAC would allow owner discretion within policy; an unoverrideable central classification rule is characteristic of MAC.\nB. Incorrect: SSO concerns reusing an authentication session and does not define mandatory classification rules.\nC. Incorrect: MFA combines authentication factors rather than controlling owners' ability to change classification policy.\nD. Correct: MAC fits centrally enforced classification labels that a file owner cannot override.",
    "short_explanation_en": "MAC fits centrally enforced classification labels that a file owner cannot override.",
    "question_th": "เจ้าของไฟล์ไม่สามารถข้ามป้ายความลับที่บังคับจากส่วนกลาง โมเดลใดน่าจะใช้?",
    "options_th": [
      "การควบคุมตามดุลยพินิจ",
      "เข้าสู่ระบบครั้งเดียว",
      "ยืนยันหลายปัจจัย",
      "การควบคุมแบบบังคับ"
    ],
    "explanation_th": "A. ผิด: การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง\nB. ผิด: เข้าสู่ระบบครั้งเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง\nC. ผิด: ยืนยันหลายปัจจัย ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง\nD. ถูก: อำนาจบังคับอยู่ที่นโยบายส่วนกลาง",
    "explanation_detail": {
      "correct": {
        "en": "MAC fits centrally enforced classification labels that a file owner cannot override.",
        "th": "อำนาจบังคับอยู่ที่นโยบายส่วนกลาง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DAC would allow owner discretion within policy; an unoverrideable central classification rule is characteristic of MAC.",
          "text_th": "การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง"
        },
        {
          "letter": "B",
          "text_en": "SSO concerns reusing an authentication session and does not define mandatory classification rules.",
          "text_th": "เข้าสู่ระบบครั้งเดียว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง"
        },
        {
          "letter": "C",
          "text_en": "MFA combines authentication factors rather than controlling owners' ability to change classification policy.",
          "text_th": "ยืนยันหลายปัจจัย ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง"
        }
      ],
      "exam_tip": {
        "en": "MAC fits centrally enforced classification labels that a file owner cannot override.",
        "th": "MAC — อำนาจบังคับอยู่ที่นโยบายส่วนกลาง"
      }
    },
    "vocabulary": [
      {
        "en": "Override",
        "pronunciation_th": "โอเวอร์ไรด์",
        "th": "ข้ามข้อกำหนด"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1556,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A manager is asked to certify their own privileged access. Which approach is BEST?",
    "options": [
      "Ask an unrelated customer",
      "Use an independent authorized reviewer",
      "Allow self-certification without oversight",
      "Skip privileged accounts"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An unrelated customer has no established authority or context to certify these privileges.\nB. Correct: An independent authorized reviewer can evaluate the manager's privileges without the conflict inherent in unchecked self-certification.\nC. Incorrect: Unsupervised self-certification does not address the conflict of interest.\nD. Incorrect: Privileged accounts require oversight rather than exclusion from reviews.",
    "short_explanation_en": "An independent authorized reviewer can evaluate the manager's privileges without the conflict inherent in unchecked self-certification.",
    "question_th": "ผู้จัดการถูกขอให้รับรองสิทธิ์ระดับสูงของตนเอง วิธีใดดีที่สุด?",
    "options_th": [
      "ถามลูกค้าที่ไม่เกี่ยวข้อง",
      "ใช้ผู้ทบทวนอิสระที่มีอำนาจ",
      "ให้รับรองตนเองโดยไม่มีการกำกับ",
      "ข้ามบัญชีสิทธิ์สูง"
    ],
    "explanation_th": "A. ผิด: ไม่มีอำนาจหรือบริบท\nB. ถูก: ลดผลประโยชน์ทับซ้อน\nC. ผิด: ขาดความเป็นอิสระ\nD. ผิด: ละเลยความเสี่ยงสำคัญ",
    "explanation_detail": {
      "correct": {
        "en": "An independent authorized reviewer can evaluate the manager's privileges without the conflict inherent in unchecked self-certification.",
        "th": "ลดผลประโยชน์ทับซ้อน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An unrelated customer has no established authority or context to certify these privileges.",
          "text_th": "ไม่มีอำนาจหรือบริบท"
        },
        {
          "letter": "C",
          "text_en": "Unsupervised self-certification does not address the conflict of interest.",
          "text_th": "ขาดความเป็นอิสระ"
        },
        {
          "letter": "D",
          "text_en": "Privileged accounts require oversight rather than exclusion from reviews.",
          "text_th": "ละเลยความเสี่ยงสำคัญ"
        }
      ],
      "exam_tip": {
        "en": "An independent authorized reviewer can evaluate the manager's privileges without the conflict inherent in unchecked self-certification.",
        "th": "ลดผลประโยชน์ทับซ้อน"
      }
    },
    "vocabulary": [
      {
        "en": "Certify",
        "pronunciation_th": "เซอร์ทิไฟ",
        "th": "รับรอง"
      }
    ],
    "thinking_guide_th": "พิจารณาความเป็นอิสระของผู้ตัดสิน"
  },
  {
    "id": 1384,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A company wants all nurses to receive the same approved permissions by job title. Which model fits?",
    "options": [
      "DAC",
      "RBAC",
      "MAC",
      "Individual ad hoc grants"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: DAC permits owner-based sharing decisions rather than consistently assigning access by job role.\nB. Correct: RBAC gives a common approved permission set to the nurse role, supporting consistent access by job function.\nC. Incorrect: MAC relies on mandatory classification rules rather than the stated job-title assignment.\nD. Incorrect: Individual ad hoc grants are harder to standardize and do not implement the requested role-based approach.",
    "short_explanation_en": "RBAC gives a common approved permission set to the nurse role, supporting consistent access by job function.",
    "question_th": "บริษัทต้องการให้พยาบาลทุกคนได้รับสิทธิ์ที่อนุมัติเหมือนกันตามตำแหน่ง โมเดลใดเหมาะ?",
    "options_th": [
      "การควบคุมตามดุลยพินิจ",
      "การควบคุมตามบทบาท",
      "การควบคุมแบบบังคับ",
      "การให้สิทธิ์เฉพาะกิจรายคน"
    ],
    "explanation_th": "A. ผิด: การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน\nB. ถูก: บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน\nC. ผิด: การควบคุมแบบบังคับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน\nD. ผิด: การให้สิทธิ์เฉพาะกิจรายคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน",
    "explanation_detail": {
      "correct": {
        "en": "RBAC gives a common approved permission set to the nurse role, supporting consistent access by job function.",
        "th": "บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DAC permits owner-based sharing decisions rather than consistently assigning access by job role.",
          "text_th": "การควบคุมตามดุลยพินิจ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน"
        },
        {
          "letter": "C",
          "text_en": "MAC relies on mandatory classification rules rather than the stated job-title assignment.",
          "text_th": "การควบคุมแบบบังคับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน"
        },
        {
          "letter": "D",
          "text_en": "Individual ad hoc grants are harder to standardize and do not implement the requested role-based approach.",
          "text_th": "การให้สิทธิ์เฉพาะกิจรายคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน"
        }
      ],
      "exam_tip": {
        "en": "RBAC gives a common approved permission set to the nurse role, supporting consistent access by job function.",
        "th": "RBAC — บทบาทช่วยจัดสิทธิ์มาตรฐานตามงาน"
      }
    },
    "vocabulary": [
      {
        "en": "Assign",
        "pronunciation_th": "อะไซน์",
        "th": "มอบหมาย"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1427,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An AI tool flags a normal employee login as suspicious. Which response BEST supports reliable access decisions?",
    "options": [
      "Delete all login records",
      "Validate the alert against login evidence and policy",
      "Disable all employee accounts permanently",
      "Ignore every future AI alert"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Deleting login evidence prevents validation of the alert.\nB. Correct: Validate the alert using login evidence and policy before making an access decision; automated suspicion alone does not establish compromise.\nC. Incorrect: Permanently disabling all employee accounts is disproportionate to the specific alert.\nD. Incorrect: Ignoring every future alert discards signals that could identify a real attack.",
    "short_explanation_en": "Validate the alert using login evidence and policy before making an access decision; automated suspicion alone does not establish compromise.",
    "question_th": "เครื่องมือ AI แจ้งว่าการเข้าสู่ระบบปกติของพนักงานน่าสงสัย การตอบสนองใดสนับสนุนการตัดสินใจที่น่าเชื่อถือที่สุด?",
    "options_th": [
      "ลบบันทึกทั้งหมด",
      "ตรวจสอบการแจ้งเตือนกับหลักฐานและนโยบาย",
      "ปิดบัญชีพนักงานทั้งหมดถาวร",
      "เพิกเฉยต่อการแจ้งเตือน AI ทั้งหมดในอนาคต"
    ],
    "explanation_th": "A. ผิด: ทำลายหลักฐาน\nB. ถูก: ตรวจสอบความถูกต้องก่อนตัดสินใจ\nC. ผิด: ตอบสนองเกินขอบเขต\nD. ผิด: ละเลยสัญญาณที่อาจเป็นจริง",
    "explanation_detail": {
      "correct": {
        "en": "Validate the alert using login evidence and policy before making an access decision; automated suspicion alone does not establish compromise.",
        "th": "ตรวจสอบความถูกต้องก่อนตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Deleting login evidence prevents validation of the alert.",
          "text_th": "ทำลายหลักฐาน"
        },
        {
          "letter": "C",
          "text_en": "Permanently disabling all employee accounts is disproportionate to the specific alert.",
          "text_th": "ตอบสนองเกินขอบเขต"
        },
        {
          "letter": "D",
          "text_en": "Ignoring every future alert discards signals that could identify a real attack.",
          "text_th": "ละเลยสัญญาณที่อาจเป็นจริง"
        }
      ],
      "exam_tip": {
        "en": "Validate the alert using login evidence and policy before making an access decision; automated suspicion alone does not establish compromise.",
        "th": "ตรวจสอบความถูกต้องก่อนตัดสินใจ"
      }
    },
    "vocabulary": [
      {
        "en": "BEST",
        "pronunciation_th": "เบสต์",
        "th": "ดีที่สุด"
      },
      {
        "en": "Suspicious",
        "pronunciation_th": "ซัสพิชเชิส",
        "th": "น่าสงสัย"
      },
      {
        "en": "Validate",
        "pronunciation_th": "แวลิเดต",
        "th": "ตรวจสอบความถูกต้อง"
      }
    ],
    "thinking_guide_th": "BEST = ดีที่สุด — แยกสัญญาณแจ้งเตือนออกจากหลักฐานยืนยัน"
  },
  {
    "id": 1557,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An enterprise application accepts a signed authentication assertion from a trusted IdP. Which standard commonly supports this?",
    "options": [
      "SAML",
      "SCIM",
      "DHCP",
      "FTP"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: SAML commonly carries authentication assertions from an IdP to a relying application; the application must validate the issuer, protection and protocol conditions.\nB. Incorrect: SCIM is designed for identity-resource provisioning rather than serving as the listed authentication assertion standard.\nC. Incorrect: DHCP provides network configuration, not federated authentication assertions.\nD. Incorrect: FTP transfers files rather than defining federation authentication assertions.",
    "short_explanation_en": "SAML commonly carries authentication assertions from an IdP to a relying application; the application must validate the issuer, protection and protocol conditions.",
    "question_th": "แอปองค์กรยอมรับ assertion การยืนยันตัวตนที่ลงลายมือชื่อจาก IdP ที่เชื่อถือ มาตรฐานใดมักรองรับ?",
    "options_th": [
      "มาตรฐาน SAML",
      "มาตรฐาน SCIM",
      "โปรโตคอล DHCP",
      "โปรโตคอล FTP"
    ],
    "explanation_th": "A. ถูก: แลกเปลี่ยน assertion สำหรับการเชื่อมโยงตัวตน\nB. ผิด: เน้นจัดการบัญชี\nC. ผิด: แจกค่าการตั้งค่าเครือข่าย\nD. ผิด: ถ่ายโอนไฟล์",
    "explanation_detail": {
      "correct": {
        "en": "SAML commonly carries authentication assertions from an IdP to a relying application; the application must validate the issuer, protection and protocol conditions.",
        "th": "แลกเปลี่ยน assertion สำหรับการเชื่อมโยงตัวตน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SCIM is designed for identity-resource provisioning rather than serving as the listed authentication assertion standard.",
          "text_th": "เน้นจัดการบัญชี"
        },
        {
          "letter": "C",
          "text_en": "DHCP provides network configuration, not federated authentication assertions.",
          "text_th": "แจกค่าการตั้งค่าเครือข่าย"
        },
        {
          "letter": "D",
          "text_en": "FTP transfers files rather than defining federation authentication assertions.",
          "text_th": "ถ่ายโอนไฟล์"
        }
      ],
      "exam_tip": {
        "en": "SAML commonly carries authentication assertions from an IdP to a relying application; the application must validate the issuer, protection and protocol conditions.",
        "th": "แลกเปลี่ยน assertion สำหรับการเชื่อมโยงตัวตน"
      }
    },
    "vocabulary": [
      {
        "en": "Assertion",
        "pronunciation_th": "อะเซอร์ชัน",
        "th": "ข้อความยืนยันข้อมูล"
      }
    ],
    "thinking_guide_th": "คิดถึงการส่งข้อความยืนยันตัวตนข้ามระบบ"
  },
  {
    "id": 1385,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which approach uses a predefined rule that blocks all access after business hours regardless of user role?",
    "options": [
      "Owner-discretion sharing",
      "Role-only access",
      "Identity proofing",
      "Rule-based access control"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Owner-discretion sharing does not describe a centrally applied rule that blocks access after business hours.\nB. Incorrect: A role-only decision cannot express a time restriction that applies regardless of role.\nC. Incorrect: Identity proofing verifies identity evidence rather than enforcing permitted access times.\nD. Correct: Rule-based access control can enforce a time-of-day restriction across roles. Such a rule can also be expressed using environmental attributes in ABAC.",
    "short_explanation_en": "Rule-based access control can enforce a time-of-day restriction across roles. Such a rule can also be expressed using environmental attributes in ABAC.",
    "question_th": "แนวทางใดใช้กฎที่กำหนดไว้ล่วงหน้าปิดการเข้าถึงหลังเวลางานโดยไม่สนบทบาท?",
    "options_th": [
      "การแชร์ตามดุลยพินิจเจ้าของ",
      "การเข้าถึงตามบทบาทเท่านั้น",
      "การพิสูจน์ตัวตน",
      "การควบคุมตามกฎ"
    ],
    "explanation_th": "A. ผิด: การแชร์ตามดุลยพินิจเจ้าของ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้\nB. ผิด: การเข้าถึงตามบทบาทเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้\nC. ผิด: การพิสูจน์ตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้\nD. ถูก: กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้",
    "explanation_detail": {
      "correct": {
        "en": "Rule-based access control can enforce a time-of-day restriction across roles. Such a rule can also be expressed using environmental attributes in ABAC.",
        "th": "กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Owner-discretion sharing does not describe a centrally applied rule that blocks access after business hours.",
          "text_th": "การแชร์ตามดุลยพินิจเจ้าของ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้"
        },
        {
          "letter": "B",
          "text_en": "A role-only decision cannot express a time restriction that applies regardless of role.",
          "text_th": "การเข้าถึงตามบทบาทเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้"
        },
        {
          "letter": "C",
          "text_en": "Identity proofing verifies identity evidence rather than enforcing permitted access times.",
          "text_th": "การพิสูจน์ตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้"
        }
      ],
      "exam_tip": {
        "en": "Rule-based access control can enforce a time-of-day restriction across roles. Such a rule can also be expressed using environmental attributes in ABAC.",
        "th": "Rule-based access control — กฎเวลาที่ใช้กับทุกคนเป็นตัวอย่างการควบคุมตามกฎ และอาจนำไปใช้ใน ABAC ได้"
      }
    },
    "vocabulary": [
      {
        "en": "Predefined",
        "pronunciation_th": "พรีดิไฟนด์",
        "th": "กำหนดล่วงหน้า"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1558,
    "dom": 3,
    "difficulty": "medium",
    "question": "An approved request creates an account in one application but fails in another. What should IAM do?",
    "options": [
      "Grant access to every application",
      "Ignore the successful account",
      "Reconcile the actual state and retry the failed approved action",
      "Mark the entire request complete"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Granting every application exceeds the approved request and does not reconcile the partial failure.\nB. Incorrect: Ignoring the successful account leaves the overall state unexamined.\nC. Correct: Reconcile actual versus approved state, then retry or remediate the failed approved step without duplicating successful actions or granting unapproved access.\nD. Incorrect: Marking the entire request complete hides the known provisioning failure.",
    "short_explanation_en": "Reconcile actual versus approved state, then retry or remediate the failed approved step without duplicating successful actions or granting unapproved access.",
    "question_th": "คำขอที่อนุมัติสร้างบัญชีในแอปหนึ่งสำเร็จแต่อีกแอปล้มเหลว IAM ควรทำอย่างไร?",
    "options_th": [
      "ให้สิทธิ์ทุกแอป",
      "ละเลยบัญชีที่สร้างสำเร็จ",
      "ตรวจเทียบสถานะจริงและลองดำเนินการที่อนุมัติแต่ล้มเหลวอีกครั้ง",
      "ระบุว่าคำขอเสร็จทั้งหมด"
    ],
    "explanation_th": "A. ผิด: เกินขอบเขตอนุมัติ\nB. ผิด: ไม่ตรวจสถานะรวม\nC. ถูก: แก้ความไม่สอดคล้องโดยไม่เพิ่มสิทธิ์นอกขอบเขต\nD. ผิด: ซ่อนความล้มเหลว",
    "explanation_detail": {
      "correct": {
        "en": "Reconcile actual versus approved state, then retry or remediate the failed approved step without duplicating successful actions or granting unapproved access.",
        "th": "แก้ความไม่สอดคล้องโดยไม่เพิ่มสิทธิ์นอกขอบเขต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Granting every application exceeds the approved request and does not reconcile the partial failure.",
          "text_th": "เกินขอบเขตอนุมัติ"
        },
        {
          "letter": "B",
          "text_en": "Ignoring the successful account leaves the overall state unexamined.",
          "text_th": "ไม่ตรวจสถานะรวม"
        },
        {
          "letter": "D",
          "text_en": "Marking the entire request complete hides the known provisioning failure.",
          "text_th": "ซ่อนความล้มเหลว"
        }
      ],
      "exam_tip": {
        "en": "Reconcile actual versus approved state, then retry or remediate the failed approved step without duplicating successful actions or granting unapproved access.",
        "th": "แก้ความไม่สอดคล้องโดยไม่เพิ่มสิทธิ์นอกขอบเขต"
      }
    },
    "vocabulary": [
      {
        "en": "Reconcile",
        "pronunciation_th": "เรคคอนไซล์",
        "th": "ตรวจเทียบให้ตรงกัน"
      }
    ],
    "thinking_guide_th": "ตรวจผลจริงเทียบกับคำขอ"
  },
  {
    "id": 1386,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which model is best when access must depend on resource sensitivity and device health dynamically?",
    "options": [
      "ABAC",
      "Static role-only RBAC",
      "Owner-only DAC",
      "Password authentication"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: ABAC can dynamically evaluate resource sensitivity and device health along with other policy attributes.\nB. Incorrect: Static role-only RBAC does not directly capture the changing device-health and resource-sensitivity conditions stated.\nC. Incorrect: Owner-only DAC does not provide the stated dynamic evaluation of multiple policy attributes.\nD. Incorrect: Password authentication proves account control and does not decide access using resource and device attributes.",
    "short_explanation_en": "ABAC can dynamically evaluate resource sensitivity and device health along with other policy attributes.",
    "question_th": "โมเดลใดเหมาะเมื่อสิทธิ์ต้องขึ้นกับความอ่อนไหวของทรัพยากรและสถานะอุปกรณ์แบบเปลี่ยนแปลงได้?",
    "options_th": [
      "การควบคุมตามคุณลักษณะ",
      "RBAC ตามบทบาทคงที่เท่านั้น",
      "DAC ตามเจ้าของเท่านั้น",
      "ยืนยันด้วยรหัสผ่าน"
    ],
    "explanation_th": "A. ถูก: ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท\nB. ผิด: RBAC ตามบทบาทคงที่เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท\nC. ผิด: DAC ตามเจ้าของเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท\nD. ผิด: ยืนยันด้วยรหัสผ่าน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท",
    "explanation_detail": {
      "correct": {
        "en": "ABAC can dynamically evaluate resource sensitivity and device health along with other policy attributes.",
        "th": "ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Static role-only RBAC does not directly capture the changing device-health and resource-sensitivity conditions stated.",
          "text_th": "RBAC ตามบทบาทคงที่เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท"
        },
        {
          "letter": "C",
          "text_en": "Owner-only DAC does not provide the stated dynamic evaluation of multiple policy attributes.",
          "text_th": "DAC ตามเจ้าของเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท"
        },
        {
          "letter": "D",
          "text_en": "Password authentication proves account control and does not decide access using resource and device attributes.",
          "text_th": "ยืนยันด้วยรหัสผ่าน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท"
        }
      ],
      "exam_tip": {
        "en": "ABAC can dynamically evaluate resource sensitivity and device health along with other policy attributes.",
        "th": "ABAC — ABAC ประเมินคุณลักษณะทรัพยากรและอุปกรณ์ตามบริบท"
      }
    },
    "vocabulary": [
      {
        "en": "Sensitivity",
        "pronunciation_th": "เซนซิทิวิที",
        "th": "ความอ่อนไหว"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1428,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "What is the PRIMARY purpose of single sign-on (SSO)?",
    "options": [
      "Replace authorization policies",
      "Eliminate all access reviews",
      "Use one authentication session to access multiple integrated applications",
      "Give every user administrator access"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: SSO authenticates users across integrated applications and does not replace their authorization policies.\nB. Incorrect: SSO does not remove the need to reassess whether permissions remain necessary.\nC. Correct: SSO primarily lets one authentication session be used to access multiple integrated applications, reducing repeated sign-ins.\nD. Incorrect: SSO does not inherently grant administrative access or determine the user's privilege level.",
    "short_explanation_en": "SSO primarily lets one authentication session be used to access multiple integrated applications, reducing repeated sign-ins.",
    "question_th": "วัตถุประสงค์หลักของ SSO คืออะไร?",
    "options_th": [
      "แทนที่นโยบายอนุญาตสิทธิ์",
      "ยกเลิกการทบทวนสิทธิ์ทั้งหมด",
      "ใช้เซสชันยืนยันตัวตนเดียวเข้าถึงหลายแอปที่เชื่อมกัน",
      "ให้สิทธิ์ผู้ดูแลแก่ทุกคน"
    ],
    "explanation_th": "A. ผิด: การยืนยันตัวตนไม่แทนการอนุญาต\nB. ผิด: ยังต้องทบทวนสิทธิ์\nC. ถูก: เป็นหน้าที่หลักของ SSO\nD. ผิด: ไม่เกี่ยวกับระดับสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "SSO primarily lets one authentication session be used to access multiple integrated applications, reducing repeated sign-ins.",
        "th": "เป็นหน้าที่หลักของ SSO"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SSO authenticates users across integrated applications and does not replace their authorization policies.",
          "text_th": "การยืนยันตัวตนไม่แทนการอนุญาต"
        },
        {
          "letter": "B",
          "text_en": "SSO does not remove the need to reassess whether permissions remain necessary.",
          "text_th": "ยังต้องทบทวนสิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "SSO does not inherently grant administrative access or determine the user's privilege level.",
          "text_th": "ไม่เกี่ยวกับระดับสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "SSO primarily lets one authentication session be used to access multiple integrated applications, reducing repeated sign-ins.",
        "th": "เป็นหน้าที่หลักของ SSO"
      }
    },
    "vocabulary": [
      {
        "en": "PRIMARY",
        "pronunciation_th": "ไพรมารี",
        "th": "หลัก"
      },
      {
        "en": "Integrated",
        "pronunciation_th": "อินทิเกรเต็ด",
        "th": "เชื่อมรวม"
      },
      {
        "en": "Session",
        "pronunciation_th": "เซสชัน",
        "th": "ช่วงการใช้งาน"
      }
    ],
    "thinking_guide_th": "PRIMARY = หลัก — มองหาหน้าที่หลัก ไม่ใช่ผลที่กล่าวเกินจริง"
  },
  {
    "id": 1559,
    "dom": 3,
    "difficulty": "easy",
    "question": "A user needs to create draft records but not publish them. What is the BEST design?",
    "options": [
      "Separate draft creation and publishing permissions",
      "Deny all record creation",
      "Use one full-control permission",
      "Allow publishing and rely on reminders"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Separate draft creation from publication so the user receives the required creation capability without publishing authority.\nB. Incorrect: Denying all creation prevents the legitimate drafting task.\nC. Incorrect: A combined full-control permission grants publication and other unnecessary powers.\nD. Incorrect: Reminders do not enforce the required restriction when publishing remains allowed.",
    "short_explanation_en": "Separate draft creation from publication so the user receives the required creation capability without publishing authority.",
    "question_th": "ผู้ใช้ต้องสร้างระเบียนฉบับร่างแต่ไม่ต้องเผยแพร่ การออกแบบใดดีที่สุด?",
    "options_th": [
      "แยกสิทธิ์สร้างร่างกับเผยแพร่",
      "ปฏิเสธการสร้างระเบียนทั้งหมด",
      "ใช้สิทธิ์ควบคุมทั้งหมดแบบเดียว",
      "อนุญาตเผยแพร่แล้วใช้การเตือน"
    ],
    "explanation_th": "A. ถูก: ให้สิทธิ์ตรงกับหน้าที่โดยไม่รวมการเผยแพร่\nB. ผิด: ขัดความต้องการงาน\nC. ผิด: ไม่สามารถจำกัดงานได้\nD. ผิด: ไม่บังคับข้อจำกัด",
    "explanation_detail": {
      "correct": {
        "en": "Separate draft creation from publication so the user receives the required creation capability without publishing authority.",
        "th": "ให้สิทธิ์ตรงกับหน้าที่โดยไม่รวมการเผยแพร่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Denying all creation prevents the legitimate drafting task.",
          "text_th": "ขัดความต้องการงาน"
        },
        {
          "letter": "C",
          "text_en": "A combined full-control permission grants publication and other unnecessary powers.",
          "text_th": "ไม่สามารถจำกัดงานได้"
        },
        {
          "letter": "D",
          "text_en": "Reminders do not enforce the required restriction when publishing remains allowed.",
          "text_th": "ไม่บังคับข้อจำกัด"
        }
      ],
      "exam_tip": {
        "en": "Separate draft creation from publication so the user receives the required creation capability without publishing authority.",
        "th": "ให้สิทธิ์ตรงกับหน้าที่โดยไม่รวมการเผยแพร่"
      }
    },
    "vocabulary": [
      {
        "en": "Granularity",
        "pronunciation_th": "แกรนูลาริตี",
        "th": "ความละเอียดในการแบ่งสิทธิ์"
      }
    ],
    "thinking_guide_th": "พิจารณาว่าสามารถแยกการกระทำออกจากกันได้หรือไม่"
  },
  {
    "id": 1387,
    "dom": 3,
    "difficulty": "medium-plus",
    "question": "A team needs owners to share ordinary documents but classified files must follow central labels. Which combination fits?",
    "options": [
      "MAC for ordinary files and DAC for classified files",
      "DAC for both without restrictions",
      "SSO for both as the access model",
      "DAC for ordinary files and MAC for classified files"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: This reverses the requirement: owner sharing belongs with ordinary files and mandatory central labels with classified files.\nB. Incorrect: Unrestricted DAC for classified files would allow discretion contrary to the required central label policy.\nC. Incorrect: SSO is an authentication convenience and does not specify who has authority to set file access policy.\nD. Correct: Use DAC for owner-managed sharing of ordinary documents and MAC for files governed by mandatory central classification rules.",
    "short_explanation_en": "Use DAC for owner-managed sharing of ordinary documents and MAC for files governed by mandatory central classification rules.",
    "question_th": "ทีมต้องให้เจ้าของแชร์เอกสารทั่วไป แต่ไฟล์ลับต้องตามป้ายส่วนกลาง คู่ใดเหมาะ?",
    "options_th": [
      "MAC สำหรับไฟล์ทั่วไปและ DAC สำหรับไฟล์ลับ",
      "DAC ทั้งสองแบบไร้ข้อจำกัด",
      "SSO ทั้งสองเป็นโมเดลสิทธิ์",
      "DAC สำหรับไฟล์ทั่วไปและ MAC สำหรับไฟล์ลับ"
    ],
    "explanation_th": "A. ผิด: MAC สำหรับไฟล์ทั่วไปและ DAC สำหรับไฟล์ลับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง\nB. ผิด: DAC ทั้งสองแบบไร้ข้อจำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง\nC. ผิด: SSO ทั้งสองเป็นโมเดลสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง\nD. ถูก: เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Use DAC for owner-managed sharing of ordinary documents and MAC for files governed by mandatory central classification rules.",
        "th": "เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This reverses the requirement: owner sharing belongs with ordinary files and mandatory central labels with classified files.",
          "text_th": "MAC สำหรับไฟล์ทั่วไปและ DAC สำหรับไฟล์ลับ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Unrestricted DAC for classified files would allow discretion contrary to the required central label policy.",
          "text_th": "DAC ทั้งสองแบบไร้ข้อจำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "SSO is an authentication convenience and does not specify who has authority to set file access policy.",
          "text_th": "SSO ทั้งสองเป็นโมเดลสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Use DAC for owner-managed sharing of ordinary documents and MAC for files governed by mandatory central classification rules.",
        "th": "DAC for ordinary files and MAC for classified files — เลือกโมเดลตามอำนาจกำหนดสิทธิ์และความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "Classified",
        "pronunciation_th": "แคลสซิไฟด์",
        "th": "มีชั้นความลับ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Access Control Models โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1388,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "What does an ACL typically list?",
    "options": [
      "Subjects and their permissions on a resource",
      "User passwords",
      "Encryption keys only",
      "Employee salaries"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: An ACL typically identifies subjects, such as users or groups, and their allowed or denied operations on a resource.\nB. Incorrect: Passwords are authentication secrets and should not be listed as access permissions.\nC. Incorrect: Encryption keys alone do not identify which subjects have which resource permissions.\nD. Incorrect: Employee salaries are business data, rather than the access permissions an ACL specifies.",
    "short_explanation_en": "An ACL typically identifies subjects, such as users or groups, and their allowed or denied operations on a resource.",
    "question_th": "ACL โดยทั่วไปแสดงรายการอะไร?",
    "options_th": [
      "ผู้เข้าถึงและสิทธิ์ต่อทรัพยากร",
      "รหัสผ่านผู้ใช้",
      "กุญแจเข้ารหัสเท่านั้น",
      "เงินเดือนพนักงาน"
    ],
    "explanation_th": "A. ถูก: ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง\nB. ผิด: รหัสผ่านผู้ใช้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง\nC. ผิด: กุญแจเข้ารหัสเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง\nD. ผิด: เงินเดือนพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง",
    "explanation_detail": {
      "correct": {
        "en": "An ACL typically identifies subjects, such as users or groups, and their allowed or denied operations on a resource.",
        "th": "ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Passwords are authentication secrets and should not be listed as access permissions.",
          "text_th": "รหัสผ่านผู้ใช้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง"
        },
        {
          "letter": "C",
          "text_en": "Encryption keys alone do not identify which subjects have which resource permissions.",
          "text_th": "กุญแจเข้ารหัสเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง"
        },
        {
          "letter": "D",
          "text_en": "Employee salaries are business data, rather than the access permissions an ACL specifies.",
          "text_th": "เงินเดือนพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง"
        }
      ],
      "exam_tip": {
        "en": "An ACL typically identifies subjects, such as users or groups, and their allowed or denied operations on a resource.",
        "th": "Subjects and their permissions on a resource — ACL ระบุสิทธิ์ต่อทรัพยากร ไม่ได้บอกโมเดลโดยลำพัง"
      }
    },
    "vocabulary": [
      {
        "en": "List",
        "pronunciation_th": "ลิสต์",
        "th": "รายการ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ ACL & Effective Permissions โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1560,
    "dom": 3,
    "difficulty": "easy",
    "question": "Who should maintain the business definition of a payroll role?",
    "options": [
      "Role owner",
      "External customer",
      "All employees",
      "Network vendor"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The designated role owner maintains the business purpose and permission definition under the organization's role-governance process.\nB. Incorrect: An external customer has no established ownership of the internal payroll role.\nC. Incorrect: Every employee is not automatically authorized to maintain the payroll role definition.\nD. Incorrect: A network vendor does not normally own the business definition of the customer's payroll role.",
    "short_explanation_en": "The designated role owner maintains the business purpose and permission definition under the organization's role-governance process.",
    "question_th": "ใครควรดูแลนิยามทางธุรกิจของบทบาทงานเงินเดือน?",
    "options_th": [
      "เจ้าของบทบาท",
      "ลูกค้าภายนอก",
      "พนักงานทุกคน",
      "ผู้ขายอุปกรณ์เครือข่าย"
    ],
    "explanation_th": "A. ถูก: รับผิดชอบความเหมาะสมของบทบาท\nB. ผิด: ไม่ใช่ผู้กำหนดหน้าที่ภายใน\nC. ผิด: ไม่มีเจ้าของที่รับผิดชอบชัดเจน\nD. ผิด: ไม่ได้รับผิดชอบหน้าที่งานเงินเดือน",
    "explanation_detail": {
      "correct": {
        "en": "The designated role owner maintains the business purpose and permission definition under the organization's role-governance process.",
        "th": "รับผิดชอบความเหมาะสมของบทบาท"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An external customer has no established ownership of the internal payroll role.",
          "text_th": "ไม่ใช่ผู้กำหนดหน้าที่ภายใน"
        },
        {
          "letter": "C",
          "text_en": "Every employee is not automatically authorized to maintain the payroll role definition.",
          "text_th": "ไม่มีเจ้าของที่รับผิดชอบชัดเจน"
        },
        {
          "letter": "D",
          "text_en": "A network vendor does not normally own the business definition of the customer's payroll role.",
          "text_th": "ไม่ได้รับผิดชอบหน้าที่งานเงินเดือน"
        }
      ],
      "exam_tip": {
        "en": "The designated role owner maintains the business purpose and permission definition under the organization's role-governance process.",
        "th": "รับผิดชอบความเหมาะสมของบทบาท"
      }
    },
    "vocabulary": [
      {
        "en": "Owner",
        "pronunciation_th": "โอนเนอร์",
        "th": "เจ้าของ"
      }
    ],
    "thinking_guide_th": "คิดถึงผู้รับผิดชอบความหมายทางธุรกิจ"
  },
  {
    "id": 1429,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which combination MOST clearly uses two different authentication factors?",
    "options": [
      "Password and fingerprint",
      "Password and PIN",
      "Fingerprint and face scan",
      "PIN and security question"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A password uses knowledge and a fingerprint uses inherence, so this pair clearly uses two different factor types.\nB. Incorrect: A password and PIN are both knowledge factors.\nC. Incorrect: Fingerprint and face scan are both biometric inherence factors.\nD. Incorrect: A PIN and security-question answer are both knowledge factors.",
    "short_explanation_en": "A password uses knowledge and a fingerprint uses inherence, so this pair clearly uses two different factor types.",
    "question_th": "ชุดใดใช้ปัจจัยยืนยันตัวตนสองประเภทต่างกันอย่างชัดเจนที่สุด?",
    "options_th": [
      "รหัสผ่านและลายนิ้วมือ",
      "รหัสผ่านและ PIN",
      "ลายนิ้วมือและสแกนใบหน้า",
      "PIN และคำถามความปลอดภัย"
    ],
    "explanation_th": "A. ถูก: ความรู้และชีวมิติ\nB. ผิด: ทั้งคู่เป็นความรู้\nC. ผิด: ทั้งคู่เป็นชีวมิติ\nD. ผิด: ทั้งคู่เป็นความรู้",
    "explanation_detail": {
      "correct": {
        "en": "A password uses knowledge and a fingerprint uses inherence, so this pair clearly uses two different factor types.",
        "th": "ความรู้และชีวมิติ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A password and PIN are both knowledge factors.",
          "text_th": "ทั้งคู่เป็นความรู้"
        },
        {
          "letter": "C",
          "text_en": "Fingerprint and face scan are both biometric inherence factors.",
          "text_th": "ทั้งคู่เป็นชีวมิติ"
        },
        {
          "letter": "D",
          "text_en": "A PIN and security-question answer are both knowledge factors.",
          "text_th": "ทั้งคู่เป็นความรู้"
        }
      ],
      "exam_tip": {
        "en": "A password uses knowledge and a fingerprint uses inherence, so this pair clearly uses two different factor types.",
        "th": "ความรู้และชีวมิติ"
      }
    },
    "vocabulary": [
      {
        "en": "MOST",
        "pronunciation_th": "โมสต์",
        "th": "มากที่สุด"
      },
      {
        "en": "Combination",
        "pronunciation_th": "คอมบิเนชัน",
        "th": "การรวมกัน"
      },
      {
        "en": "Factor",
        "pronunciation_th": "แฟกเตอร์",
        "th": "ปัจจัย"
      }
    ],
    "thinking_guide_th": "MOST = มากที่สุด — นับประเภทปัจจัย ไม่ใช่จำนวนขั้นตอน"
  },
  {
    "id": 1561,
    "dom": 3,
    "difficulty": "easy",
    "question": "In RBAC, what is normally assigned to a user to obtain a defined set of permissions?",
    "options": [
      "A random session identifier",
      "A security classification label on a file",
      "A role",
      "A network cable"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A random session identifier tracks a session rather than assigning job-related permissions.\nB. Incorrect: A resource classification label does not itself assign the user an RBAC permission set.\nC. Correct: In RBAC, the user is assigned a role associated with the approved permission set.\nD. Incorrect: A network cable provides connectivity rather than an authorization-role assignment.",
    "short_explanation_en": "In RBAC, the user is assigned a role associated with the approved permission set.",
    "question_th": "ใน RBAC ปกติมอบอะไรให้ผู้ใช้เพื่อให้ได้รับชุดสิทธิ์ที่กำหนด?",
    "options_th": [
      "รหัสเซสชันแบบสุ่ม",
      "ป้ายชั้นความลับบนไฟล์",
      "บทบาท",
      "สายเครือข่าย"
    ],
    "explanation_th": "A. ผิด: ระบุเซสชันไม่ใช่ชุดสิทธิ์\nB. ผิด: เกี่ยวกับทรัพยากรและการจัดชั้น\nC. ถูก: บทบาทเชื่อมผู้ใช้กับชุดสิทธิ์\nD. ผิด: ไม่กำหนดสิทธิ์งาน",
    "explanation_detail": {
      "correct": {
        "en": "In RBAC, the user is assigned a role associated with the approved permission set.",
        "th": "บทบาทเชื่อมผู้ใช้กับชุดสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A random session identifier tracks a session rather than assigning job-related permissions.",
          "text_th": "ระบุเซสชันไม่ใช่ชุดสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "A resource classification label does not itself assign the user an RBAC permission set.",
          "text_th": "เกี่ยวกับทรัพยากรและการจัดชั้น"
        },
        {
          "letter": "D",
          "text_en": "A network cable provides connectivity rather than an authorization-role assignment.",
          "text_th": "ไม่กำหนดสิทธิ์งาน"
        }
      ],
      "exam_tip": {
        "en": "In RBAC, the user is assigned a role associated with the approved permission set.",
        "th": "บทบาทเชื่อมผู้ใช้กับชุดสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Assignment",
        "pronunciation_th": "อะไซน์เมนต์",
        "th": "การมอบหมาย"
      }
    ],
    "thinking_guide_th": "ดูความสัมพันธ์ระหว่างผู้ใช้กับชุดสิทธิ์"
  },
  {
    "id": 1389,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A group of 20 receives read access only through that group. Its read permission is removed. Who loses access?",
    "options": [
      "Only the owner",
      "All 20 members",
      "Only inactive members",
      "Only new members"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: The question states all 20 members rely on this group grant; the effect is not restricted to the owner.\nB. Correct: All 20 members lose the read access supplied solely through that group when the grant is removed.\nC. Incorrect: The removed grant affects all dependent members, not just those who are inactive.\nD. Incorrect: The removed grant affects existing members as well as new members who depend on it.",
    "short_explanation_en": "All 20 members lose the read access supplied solely through that group when the grant is removed.",
    "question_th": "กลุ่ม 20 คนได้สิทธิ์อ่านผ่านกลุ่มนี้เท่านั้น เมื่อถอนสิทธิ์อ่าน ใครเสียสิทธิ์?",
    "options_th": [
      "เจ้าของเท่านั้น",
      "สมาชิกทั้ง 20 คน",
      "สมาชิกไม่ใช้งานเท่านั้น",
      "สมาชิกใหม่เท่านั้น"
    ],
    "explanation_th": "A. ผิด: เจ้าของเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว\nB. ถูก: ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว\nC. ผิด: สมาชิกไม่ใช้งานเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว\nD. ผิด: สมาชิกใหม่เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว",
    "explanation_detail": {
      "correct": {
        "en": "All 20 members lose the read access supplied solely through that group when the grant is removed.",
        "th": "ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The question states all 20 members rely on this group grant; the effect is not restricted to the owner.",
          "text_th": "เจ้าของเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว"
        },
        {
          "letter": "C",
          "text_en": "The removed grant affects all dependent members, not just those who are inactive.",
          "text_th": "สมาชิกไม่ใช้งานเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว"
        },
        {
          "letter": "D",
          "text_en": "The removed grant affects existing members as well as new members who depend on it.",
          "text_th": "สมาชิกใหม่เท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว"
        }
      ],
      "exam_tip": {
        "en": "All 20 members lose the read access supplied solely through that group when the grant is removed.",
        "th": "All 20 members — ทุกคนพึ่งสิทธิ์จากกลุ่มเดียว"
      }
    },
    "vocabulary": [
      {
        "en": "Remove",
        "pronunciation_th": "รีมูฟ",
        "th": "นำออก"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ ACL & Effective Permissions โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1390,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Group A grants read and group B grants write. Permissions are additive with no deny rules. What does a member of both receive?",
    "options": [
      "Read only",
      "Write only",
      "No access",
      "Read and write"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Read only omits the write grant that is added through group B.\nB. Incorrect: Write only omits the read grant that is added through group A.\nC. Incorrect: With additive grants and no deny rules, membership in both groups does not remove all access.\nD. Correct: Under the stated additive rules and absence of denies, the member receives both read and write permissions.",
    "short_explanation_en": "Under the stated additive rules and absence of denies, the member receives both read and write permissions.",
    "question_th": "กลุ่ม A ให้อ่าน กลุ่ม B ให้เขียน สิทธิ์รวมกันและไม่มีกฎปฏิเสธ สมาชิกทั้งสองกลุ่มได้อะไร?",
    "options_th": [
      "อ่านเท่านั้น",
      "เขียนเท่านั้น",
      "ไม่มีสิทธิ์",
      "อ่านและเขียน"
    ],
    "explanation_th": "A. ผิด: อ่านเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม\nB. ผิด: เขียนเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม\nC. ผิด: ไม่มีสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม\nD. ถูก: ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม",
    "explanation_detail": {
      "correct": {
        "en": "Under the stated additive rules and absence of denies, the member receives both read and write permissions.",
        "th": "ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Read only omits the write grant that is added through group B.",
          "text_th": "อ่านเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม"
        },
        {
          "letter": "B",
          "text_en": "Write only omits the read grant that is added through group A.",
          "text_th": "เขียนเท่านั้น ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม"
        },
        {
          "letter": "C",
          "text_en": "With additive grants and no deny rules, membership in both groups does not remove all access.",
          "text_th": "ไม่มีสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม"
        }
      ],
      "exam_tip": {
        "en": "Under the stated additive rules and absence of denies, the member receives both read and write permissions.",
        "th": "Read and write — ตามเงื่อนไขสิทธิ์รวมกันทั้งสองกลุ่ม"
      }
    },
    "vocabulary": [
      {
        "en": "Additive",
        "pronunciation_th": "แอดดิทิฟ",
        "th": "รวมเพิ่ม"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ ACL & Effective Permissions โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1562,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which duty is LEAST appropriate for an auditor reviewing access controls?",
    "options": [
      "Reporting control weaknesses",
      "Checking approved access records",
      "Collecting access evidence",
      "Changing the permissions that they independently audit"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Reporting weaknesses is an appropriate independent audit activity.\nB. Incorrect: Checking approved access records is an appropriate audit evidence activity.\nC. Incorrect: Collecting evidence supports an access-control audit.\nD. Correct: Changing the permissions the auditor must independently assess creates a self-review conflict, making it the least appropriate duty in this scenario.",
    "short_explanation_en": "Changing the permissions the auditor must independently assess creates a self-review conflict, making it the least appropriate duty in this scenario.",
    "question_th": "หน้าที่ใดเหมาะสมน้อยที่สุดสำหรับผู้ตรวจสอบการควบคุมสิทธิ์?",
    "options_th": [
      "รายงานจุดอ่อนการควบคุม",
      "ตรวจระเบียนสิทธิ์ที่อนุมัติ",
      "รวบรวมหลักฐานสิทธิ์",
      "แก้สิทธิ์ที่ตนต้องตรวจสอบอย่างอิสระ"
    ],
    "explanation_th": "A. ผิด: เป็นหน้าที่ตรวจสอบ\nB. ผิด: เป็นหน้าที่ตรวจสอบ\nC. ผิด: เป็นหน้าที่ตรวจสอบ\nD. ถูก: ทำให้ตรวจงานของตนเองและเกิดผลประโยชน์ทับซ้อน",
    "explanation_detail": {
      "correct": {
        "en": "Changing the permissions the auditor must independently assess creates a self-review conflict, making it the least appropriate duty in this scenario.",
        "th": "ทำให้ตรวจงานของตนเองและเกิดผลประโยชน์ทับซ้อน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reporting weaknesses is an appropriate independent audit activity.",
          "text_th": "เป็นหน้าที่ตรวจสอบ"
        },
        {
          "letter": "B",
          "text_en": "Checking approved access records is an appropriate audit evidence activity.",
          "text_th": "เป็นหน้าที่ตรวจสอบ"
        },
        {
          "letter": "C",
          "text_en": "Collecting evidence supports an access-control audit.",
          "text_th": "เป็นหน้าที่ตรวจสอบ"
        }
      ],
      "exam_tip": {
        "en": "Changing the permissions the auditor must independently assess creates a self-review conflict, making it the least appropriate duty in this scenario.",
        "th": "ทำให้ตรวจงานของตนเองและเกิดผลประโยชน์ทับซ้อน"
      }
    },
    "vocabulary": [
      {
        "en": "Auditor",
        "pronunciation_th": "ออดิเตอร์",
        "th": "ผู้ตรวจสอบ"
      }
    ],
    "thinking_guide_th": "มองหาหน้าที่ที่ขัดกับความเป็นอิสระ"
  },
  {
    "id": 1430,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which control is MOST effective at blocking access from noncompliant devices while allowing compliant devices?",
    "options": [
      "Require a username only",
      "Review device inventory annually",
      "Assign roles by department only",
      "Evaluate device compliance at access time"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A username alone neither verifies account control nor evaluates device compliance.\nB. Incorrect: An annual inventory review does not enforce compliance when the access request occurs.\nC. Incorrect: Department-only roles do not distinguish compliant from noncompliant devices.\nD. Correct: Evaluate and enforce device compliance at access time to directly allow compliant devices and block noncompliant ones under the policy.",
    "short_explanation_en": "Evaluate and enforce device compliance at access time to directly allow compliant devices and block noncompliant ones under the policy.",
    "question_th": "การควบคุมใดมีประสิทธิผลที่สุดในการปิดกั้นอุปกรณ์ไม่ผ่านข้อกำหนด แต่อนุญาตอุปกรณ์ที่ผ่าน?",
    "options_th": [
      "กำหนดเพียงชื่อผู้ใช้",
      "ทบทวนทะเบียนอุปกรณ์ปีละครั้ง",
      "กำหนดบทบาทตามแผนกเท่านั้น",
      "ประเมินการปฏิบัติตามข้อกำหนดของอุปกรณ์ขณะเข้าถึง"
    ],
    "explanation_th": "A. ผิด: ไม่ตรวจอุปกรณ์หรือยืนยันตัวตน\nB. ผิด: ไม่บังคับเงื่อนไขขณะเข้าถึง\nC. ผิด: ไม่ตรวจสถานะอุปกรณ์\nD. ถูก: บังคับเงื่อนไขอุปกรณ์โดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Evaluate and enforce device compliance at access time to directly allow compliant devices and block noncompliant ones under the policy.",
        "th": "บังคับเงื่อนไขอุปกรณ์โดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A username alone neither verifies account control nor evaluates device compliance.",
          "text_th": "ไม่ตรวจอุปกรณ์หรือยืนยันตัวตน"
        },
        {
          "letter": "B",
          "text_en": "An annual inventory review does not enforce compliance when the access request occurs.",
          "text_th": "ไม่บังคับเงื่อนไขขณะเข้าถึง"
        },
        {
          "letter": "C",
          "text_en": "Department-only roles do not distinguish compliant from noncompliant devices.",
          "text_th": "ไม่ตรวจสถานะอุปกรณ์"
        }
      ],
      "exam_tip": {
        "en": "Evaluate and enforce device compliance at access time to directly allow compliant devices and block noncompliant ones under the policy.",
        "th": "บังคับเงื่อนไขอุปกรณ์โดยตรง"
      }
    },
    "vocabulary": [
      {
        "en": "MOST",
        "pronunciation_th": "โมสต์",
        "th": "มากที่สุด"
      },
      {
        "en": "Compliant",
        "pronunciation_th": "คอมพลายแอนต์",
        "th": "ผ่านข้อกำหนด"
      },
      {
        "en": "Evaluate",
        "pronunciation_th": "อิแวลยูเอต",
        "th": "ประเมิน"
      }
    ],
    "thinking_guide_th": "MOST = มากที่สุด — เลือกกลไกที่บังคับเงื่อนไขได้ขณะร้องขอ"
  },
  {
    "id": 1391,
    "dom": 3,
    "difficulty": "medium",
    "question": "A folder has an ACL. Can you conclude that it uses DAC solely from this fact?",
    "options": [
      "Yes, every ACL is DAC",
      "Yes, every ACL is MAC",
      "No, check who controls the policy",
      "No, ACLs never control access"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An ACL is an enforcement mechanism; its presence alone does not prove that owners have discretionary control.\nB. Incorrect: An ACL does not by itself prove mandatory access control either.\nC. Correct: Check who controls the access policy and whether owners can change it; an ACL alone does not identify the governing access model.\nD. Incorrect: ACLs do control access; the missing information is which policy model governs their permissions.",
    "short_explanation_en": "Check who controls the access policy and whether owners can change it; an ACL alone does not identify the governing access model.",
    "question_th": "โฟลเดอร์มี ACL สรุปว่าใช้ DAC จากข้อมูลนี้เพียงอย่างเดียวได้หรือไม่?",
    "options_th": [
      "ได้ ACL ทุกแบบคือ DAC",
      "ได้ ACL ทุกแบบคือ MAC",
      "ไม่ได้ ต้องตรวจว่าใครควบคุมนโยบาย",
      "ไม่ได้ ACL ไม่เคยควบคุมสิทธิ์"
    ],
    "explanation_th": "A. ผิด: ได้ ACL ทุกแบบคือ DAC ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล\nB. ผิด: ได้ ACL ทุกแบบคือ MAC ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล\nC. ถูก: ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล\nD. ผิด: ไม่ได้ ACL ไม่เคยควบคุมสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล",
    "explanation_detail": {
      "correct": {
        "en": "Check who controls the access policy and whether owners can change it; an ACL alone does not identify the governing access model.",
        "th": "ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An ACL is an enforcement mechanism; its presence alone does not prove that owners have discretionary control.",
          "text_th": "ได้ ACL ทุกแบบคือ DAC ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล"
        },
        {
          "letter": "B",
          "text_en": "An ACL does not by itself prove mandatory access control either.",
          "text_th": "ได้ ACL ทุกแบบคือ MAC ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล"
        },
        {
          "letter": "D",
          "text_en": "ACLs do control access; the missing information is which policy model governs their permissions.",
          "text_th": "ไม่ได้ ACL ไม่เคยควบคุมสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล"
        }
      ],
      "exam_tip": {
        "en": "Check who controls the access policy and whether owners can change it; an ACL alone does not identify the governing access model.",
        "th": "No, check who controls the policy — ACL เป็นกลไกที่ใช้ได้กับหลายโมเดล"
      }
    },
    "vocabulary": [
      {
        "en": "Conclude",
        "pronunciation_th": "คอนคลูด",
        "th": "สรุป"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ ACL & Effective Permissions โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1563,
    "dom": 3,
    "difficulty": "easy",
    "question": "An employee leaves and policy requires account records for an investigation. What is BEST?",
    "options": [
      "Delete all records immediately",
      "Disable access and preserve required records",
      "Keep login enabled",
      "Transfer the password to a colleague"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Immediate record deletion conflicts with the stated investigation retention requirement.\nB. Correct: Disable the employee's access while preserving the required account and audit records for the investigation.\nC. Incorrect: Record retention does not require leaving login access enabled.\nD. Incorrect: Sharing the password preserves an access path and undermines accountability.",
    "short_explanation_en": "Disable the employee's access while preserving the required account and audit records for the investigation.",
    "question_th": "พนักงานลาออกและนโยบายกำหนดให้เก็บระเบียนบัญชีเพื่อสอบสวน ควรทำอย่างไรดีที่สุด?",
    "options_th": [
      "ลบระเบียนทั้งหมดทันที",
      "ปิดการเข้าถึงและเก็บระเบียนที่กำหนด",
      "เปิดการเข้าสู่ระบบไว้",
      "ส่งรหัสผ่านให้เพื่อนร่วมงาน"
    ],
    "explanation_th": "A. ผิด: ขัดข้อกำหนดเก็บหลักฐาน\nB. ถูก: หยุดการใช้งานโดยรักษาหลักฐาน\nC. ผิด: เสี่ยงต่อการเข้าถึงหลังออกงาน\nD. ผิด: ทำลายความรับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "Disable the employee's access while preserving the required account and audit records for the investigation.",
        "th": "หยุดการใช้งานโดยรักษาหลักฐาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Immediate record deletion conflicts with the stated investigation retention requirement.",
          "text_th": "ขัดข้อกำหนดเก็บหลักฐาน"
        },
        {
          "letter": "C",
          "text_en": "Record retention does not require leaving login access enabled.",
          "text_th": "เสี่ยงต่อการเข้าถึงหลังออกงาน"
        },
        {
          "letter": "D",
          "text_en": "Sharing the password preserves an access path and undermines accountability.",
          "text_th": "ทำลายความรับผิดชอบ"
        }
      ],
      "exam_tip": {
        "en": "Disable the employee's access while preserving the required account and audit records for the investigation.",
        "th": "หยุดการใช้งานโดยรักษาหลักฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "Preserve",
        "pronunciation_th": "พรีเซิร์ฟ",
        "th": "เก็บรักษา"
      }
    ],
    "thinking_guide_th": "แยกการหยุดสิทธิ์จากการเก็บข้อมูล"
  },
  {
    "id": 1392,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "What is the main purpose of PAM?",
    "options": [
      "Replace all backups",
      "Publish public files",
      "Manage and protect privileged access",
      "Assign every user admin access"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: PAM governs privileged access rather than replacing data backup and recovery.\nB. Incorrect: Publishing public files is not the main purpose of privileged access management.\nC. Correct: Privileged access management (PAM) manages and protects elevated access through controls such as approval, credential protection and session oversight.\nD. Incorrect: Giving every user administrative access conflicts with controlled privilege management and least privilege.",
    "short_explanation_en": "Privileged access management (PAM) manages and protects elevated access through controls such as approval, credential protection and session oversight.",
    "question_th": "จุดประสงค์หลักของ PAM คืออะไร?",
    "options_th": [
      "แทนการสำรองทั้งหมด",
      "เผยแพร่ไฟล์สาธารณะ",
      "จัดการและปกป้องสิทธิ์สูง",
      "ให้แอดมินทุกคน"
    ],
    "explanation_th": "A. ผิด: แทนการสำรองทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง\nB. ผิด: เผยแพร่ไฟล์สาธารณะ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง\nC. ถูก: PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง\nD. ผิด: ให้แอดมินทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง",
    "explanation_detail": {
      "correct": {
        "en": "Privileged access management (PAM) manages and protects elevated access through controls such as approval, credential protection and session oversight.",
        "th": "PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "PAM governs privileged access rather than replacing data backup and recovery.",
          "text_th": "แทนการสำรองทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง"
        },
        {
          "letter": "B",
          "text_en": "Publishing public files is not the main purpose of privileged access management.",
          "text_th": "เผยแพร่ไฟล์สาธารณะ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง"
        },
        {
          "letter": "D",
          "text_en": "Giving every user administrative access conflicts with controlled privilege management and least privilege.",
          "text_th": "ให้แอดมินทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง"
        }
      ],
      "exam_tip": {
        "en": "Privileged access management (PAM) manages and protects elevated access through controls such as approval, credential protection and session oversight.",
        "th": "Manage and protect privileged access — PAM ควบคุมสิทธิ์ที่มีผลกระทบสูง"
      }
    },
    "vocabulary": [
      {
        "en": "Privileged",
        "pronunciation_th": "พริวิลิจด์",
        "th": "มีสิทธิ์สูง"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ PAM & JIT โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1564,
    "dom": 3,
    "difficulty": "medium",
    "question": "Group A allows write and Group B explicitly denies write. The system gives explicit deny precedence. A user belongs to both. What is the result?",
    "options": [
      "The account is deleted",
      "Write is denied",
      "The user is removed from both groups",
      "Write is allowed"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A permission conflict does not by itself delete the account.\nB. Correct: Write is denied because this system explicitly gives the matching deny precedence over the allow.\nC. Incorrect: The policy decision does not automatically remove group memberships.\nD. Incorrect: Allowing write would contradict the deny precedence expressly specified in the question.",
    "short_explanation_en": "Write is denied because this system explicitly gives the matching deny precedence over the allow.",
    "question_th": "กลุ่ม A อนุญาตเขียน กลุ่ม B ปฏิเสธเขียนอย่างชัดเจน ระบบให้การปฏิเสธมีลำดับเหนือกว่า ผู้ใช้อยู่ทั้งสองกลุ่ม ผลคืออะไร?",
    "options_th": [
      "บัญชีถูกลบ",
      "ปฏิเสธการเขียน",
      "ผู้ใช้ถูกนำออกจากทั้งสองกลุ่ม",
      "อนุญาตการเขียน"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่ผลของการปฏิเสธสิทธิ์\nB. ถูก: การปฏิเสธมีลำดับเหนือกว่าตามโจทย์\nC. ผิด: การประเมินสิทธิ์ไม่เปลี่ยนสมาชิก\nD. ผิด: ละเลยลำดับที่กำหนด",
    "explanation_detail": {
      "correct": {
        "en": "Write is denied because this system explicitly gives the matching deny precedence over the allow.",
        "th": "การปฏิเสธมีลำดับเหนือกว่าตามโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A permission conflict does not by itself delete the account.",
          "text_th": "ไม่ใช่ผลของการปฏิเสธสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "The policy decision does not automatically remove group memberships.",
          "text_th": "การประเมินสิทธิ์ไม่เปลี่ยนสมาชิก"
        },
        {
          "letter": "D",
          "text_en": "Allowing write would contradict the deny precedence expressly specified in the question.",
          "text_th": "ละเลยลำดับที่กำหนด"
        }
      ],
      "exam_tip": {
        "en": "Write is denied because this system explicitly gives the matching deny precedence over the allow.",
        "th": "การปฏิเสธมีลำดับเหนือกว่าตามโจทย์"
      }
    },
    "vocabulary": [
      {
        "en": "Precedence",
        "pronunciation_th": "เพรสซิเดนซ์",
        "th": "ลำดับความสำคัญเหนือกว่า"
      }
    ],
    "thinking_guide_th": "ตรวจวิธีแก้ข้อขัดแย้งที่โจทย์กำหนด"
  },
  {
    "id": 1431,
    "dom": 3,
    "difficulty": "medium",
    "question": "Which action is LEAST effective at preventing a single person from requesting and approving their own access?",
    "options": [
      "Rename the approval button",
      "Block self-approval in the workflow",
      "Require independent approval before provisioning",
      "Enforce separate requester and approver identities"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Renaming a button changes presentation without preventing self-approval, making it the least effective action listed.\nB. Incorrect: Blocking self-approval directly enforces the relevant workflow restriction.\nC. Incorrect: Independent approval before provisioning prevents the requester from granting their own request.\nD. Incorrect: Distinct requester and approver identities support the separation workflow; genuine independence still requires different authorized people, not two accounts owned by one person.",
    "short_explanation_en": "Renaming a button changes presentation without preventing self-approval, making it the least effective action listed.",
    "question_th": "การดำเนินการใดมีประสิทธิผลน้อยที่สุดในการป้องกันคนเดียวร้องขอและอนุมัติสิทธิ์ตนเอง?",
    "options_th": [
      "เปลี่ยนชื่อปุ่มอนุมัติ",
      "ปิดกั้นการอนุมัติตนเองในกระบวนการ",
      "กำหนดการอนุมัติอิสระก่อนมอบสิทธิ์",
      "บังคับแยกตัวตนผู้ร้องขอและผู้อนุมัติ"
    ],
    "explanation_th": "A. ถูก: เปลี่ยนชื่อแต่ไม่เปลี่ยนการควบคุม\nB. ผิด: ป้องกันการอนุมัติตนเองโดยตรง\nC. ผิด: บังคับแยกอำนาจก่อนให้สิทธิ์\nD. ผิด: แยกตัวตนผู้ดำเนินการ",
    "explanation_detail": {
      "correct": {
        "en": "Renaming a button changes presentation without preventing self-approval, making it the least effective action listed.",
        "th": "เปลี่ยนชื่อแต่ไม่เปลี่ยนการควบคุม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Blocking self-approval directly enforces the relevant workflow restriction.",
          "text_th": "ป้องกันการอนุมัติตนเองโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Independent approval before provisioning prevents the requester from granting their own request.",
          "text_th": "บังคับแยกอำนาจก่อนให้สิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "Distinct requester and approver identities support the separation workflow; genuine independence still requires different authorized people, not two accounts owned by one person.",
          "text_th": "แยกตัวตนผู้ดำเนินการ"
        }
      ],
      "exam_tip": {
        "en": "Renaming a button changes presentation without preventing self-approval, making it the least effective action listed.",
        "th": "เปลี่ยนชื่อแต่ไม่เปลี่ยนการควบคุม"
      }
    },
    "vocabulary": [
      {
        "en": "LEAST",
        "pronunciation_th": "ลีสต์",
        "th": "น้อยที่สุด"
      },
      {
        "en": "Prevent",
        "pronunciation_th": "พรีเวนต์",
        "th": "ป้องกัน"
      },
      {
        "en": "Workflow",
        "pronunciation_th": "เวิร์กโฟลว์",
        "th": "กระบวนการทำงาน"
      }
    ],
    "thinking_guide_th": "LEAST = น้อยที่สุด — แยกการเปลี่ยนหน้าตาออกจากการบังคับใช้จริง"
  },
  {
    "id": 1393,
    "dom": 3,
    "difficulty": "medium",
    "question": "A technician needs admin access for one approved task. What is best?",
    "options": [
      "Grant time-limited elevated access",
      "Grant permanent admin",
      "Share an admin password",
      "Grant admin to the entire team"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Grant approved elevated access only for the time and scope needed for the task, then remove the elevation.\nB. Incorrect: Permanent admin access remains available beyond the one approved task.\nC. Incorrect: Sharing an admin password weakens accountability and does not constrain individual elevation to the approved task.\nD. Incorrect: Granting the entire team admin access expands privileges beyond the one technician's approved need.",
    "short_explanation_en": "Grant approved elevated access only for the time and scope needed for the task, then remove the elevation.",
    "question_th": "ช่างต้องใช้แอดมินสำหรับงานที่อนุมัติหนึ่งงาน วิธีใดดีที่สุด?",
    "options_th": [
      "ให้สิทธิ์สูงแบบจำกัดเวลา",
      "ให้แอดมินถาวร",
      "แชร์รหัสผ่านแอดมิน",
      "ให้แอดมินทั้งทีม"
    ],
    "explanation_th": "A. ถูก: JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง\nB. ผิด: ให้แอดมินถาวร ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง\nC. ผิด: แชร์รหัสผ่านแอดมิน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง\nD. ผิด: ให้แอดมินทั้งทีม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง",
    "explanation_detail": {
      "correct": {
        "en": "Grant approved elevated access only for the time and scope needed for the task, then remove the elevation.",
        "th": "JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Permanent admin access remains available beyond the one approved task.",
          "text_th": "ให้แอดมินถาวร ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง"
        },
        {
          "letter": "C",
          "text_en": "Sharing an admin password weakens accountability and does not constrain individual elevation to the approved task.",
          "text_th": "แชร์รหัสผ่านแอดมิน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง"
        },
        {
          "letter": "D",
          "text_en": "Granting the entire team admin access expands privileges beyond the one technician's approved need.",
          "text_th": "ให้แอดมินทั้งทีม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง"
        }
      ],
      "exam_tip": {
        "en": "Grant approved elevated access only for the time and scope needed for the task, then remove the elevation.",
        "th": "Grant time-limited elevated access — JIT จำกัดช่วงเวลาที่มีสิทธิ์สูง"
      }
    },
    "vocabulary": [
      {
        "en": "Elevated",
        "pronunciation_th": "เอลิเวเต็ด",
        "th": "ที่ยกระดับ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ PAM & JIT โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1565,
    "dom": 3,
    "difficulty": "medium",
    "question": "A technician must restart one application but does not need to change its configuration. Which access is BEST?",
    "options": [
      "Permission to delete the application",
      "Permission to restart only that application",
      "Read-only logs",
      "Full server administration"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Deletion authority is unrelated to restarting the application and introduces unnecessary risk.\nB. Correct: Permission to restart only the specified application limits both the action and resource to the approved task.\nC. Incorrect: Read-only log access does not permit the required restart operation.\nD. Incorrect: Full server administration grants substantially more authority than this single restart requires.",
    "short_explanation_en": "Permission to restart only the specified application limits both the action and resource to the approved task.",
    "question_th": "ช่างต้องเริ่มแอปหนึ่งใหม่แต่ไม่ต้องแก้การตั้งค่า สิทธิ์ใดดีที่สุด?",
    "options_th": [
      "สิทธิ์ลบแอป",
      "สิทธิ์เริ่มใหม่เฉพาะแอปนั้น",
      "อ่านบันทึกอย่างเดียว",
      "สิทธิ์ดูแลเซิร์ฟเวอร์ทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ไม่ตรงหน้าที่\nB. ถูก: จำกัดทั้งการกระทำและทรัพยากร\nC. ผิด: ไม่สามารถเริ่มแอปใหม่\nD. ผิด: เกินความจำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Permission to restart only the specified application limits both the action and resource to the approved task.",
        "th": "จำกัดทั้งการกระทำและทรัพยากร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Deletion authority is unrelated to restarting the application and introduces unnecessary risk.",
          "text_th": "ไม่ตรงหน้าที่"
        },
        {
          "letter": "C",
          "text_en": "Read-only log access does not permit the required restart operation.",
          "text_th": "ไม่สามารถเริ่มแอปใหม่"
        },
        {
          "letter": "D",
          "text_en": "Full server administration grants substantially more authority than this single restart requires.",
          "text_th": "เกินความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Permission to restart only the specified application limits both the action and resource to the approved task.",
        "th": "จำกัดทั้งการกระทำและทรัพยากร"
      }
    },
    "vocabulary": [
      {
        "en": "Scope",
        "pronunciation_th": "สโคป",
        "th": "ขอบเขต"
      }
    ],
    "thinking_guide_th": "ตรวจทั้งสิ่งที่ทำได้และทรัพยากรที่เกี่ยวข้อง"
  },
  {
    "id": 1394,
    "dom": 3,
    "difficulty": "medium",
    "question": "Temporary admin access expires. The employee still needs normal access. What should happen?",
    "options": [
      "Disable all access",
      "Keep admin until requested",
      "Automatically remove elevated access and retain normal access",
      "Extend admin indefinitely"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Disabling all access would remove the normal access the employee still requires.\nB. Incorrect: Keeping admin until someone asks for removal fails to enforce the approved expiry.\nC. Correct: Automatically remove the temporary elevated permissions at expiry while retaining the normal access the employee still needs.\nD. Incorrect: An indefinite extension contradicts the time-limited authorization.",
    "short_explanation_en": "Automatically remove the temporary elevated permissions at expiry while retaining the normal access the employee still needs.",
    "question_th": "สิทธิ์แอดมินชั่วคราวหมดอายุ พนักงานยังต้องใช้สิทธิ์ปกติ ควรทำอะไร?",
    "options_th": [
      "ปิดสิทธิ์ทั้งหมด",
      "คงแอดมินจนมีคำขอ",
      "ถอนสิทธิ์สูงอัตโนมัติและคงสิทธิ์ปกติ",
      "ขยายแอดมินไม่จำกัด"
    ],
    "explanation_th": "A. ผิด: ปิดสิทธิ์ทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว\nB. ผิด: คงแอดมินจนมีคำขอ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว\nC. ถูก: บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว\nD. ผิด: ขยายแอดมินไม่จำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว",
    "explanation_detail": {
      "correct": {
        "en": "Automatically remove the temporary elevated permissions at expiry while retaining the normal access the employee still needs.",
        "th": "บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling all access would remove the normal access the employee still requires.",
          "text_th": "ปิดสิทธิ์ทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว"
        },
        {
          "letter": "B",
          "text_en": "Keeping admin until someone asks for removal fails to enforce the approved expiry.",
          "text_th": "คงแอดมินจนมีคำขอ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว"
        },
        {
          "letter": "D",
          "text_en": "An indefinite extension contradicts the time-limited authorization.",
          "text_th": "ขยายแอดมินไม่จำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว"
        }
      ],
      "exam_tip": {
        "en": "Automatically remove the temporary elevated permissions at expiry while retaining the normal access the employee still needs.",
        "th": "Automatically remove elevated access and retain normal access — บังคับหมดอายุเฉพาะสิทธิ์ที่เพิ่มชั่วคราว"
      }
    },
    "vocabulary": [
      {
        "en": "Retain",
        "pronunciation_th": "รีเทน",
        "th": "คงไว้"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ PAM & JIT โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1432,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A contractor needs to upload invoices but must not view existing invoices. Which permission set BEST meets this requirement?",
    "options": [
      "Read and upload",
      "Read only",
      "Full folder control",
      "Upload only"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Read and upload would allow viewing existing invoices, which the requirement prohibits.\nB. Incorrect: Read-only permits viewing but not the required upload.\nC. Incorrect: Full control grants unnecessary viewing and management capabilities.\nD. Correct: Upload-only access meets the permitted action while withholding the forbidden ability to read existing invoices, provided the target system supports and enforces this permission separation.",
    "short_explanation_en": "Upload-only access meets the permitted action while withholding the forbidden ability to read existing invoices, provided the target system supports and enforces this permission separation.",
    "question_th": "ผู้รับเหมาต้องอัปโหลดใบแจ้งหนี้ แต่ห้ามดูใบแจ้งหนี้เดิม ชุดสิทธิ์ใดตรงข้อกำหนดที่สุด?",
    "options_th": [
      "อ่านและอัปโหลด",
      "อ่านเท่านั้น",
      "ควบคุมโฟลเดอร์ทั้งหมด",
      "อัปโหลดเท่านั้น"
    ],
    "explanation_th": "A. ผิด: เปิดเผยข้อมูลเดิม\nB. ผิด: อัปโหลดไม่ได้\nC. ผิด: สิทธิ์เกินจำเป็น\nD. ถูก: ตรงทั้งสองเงื่อนไข",
    "explanation_detail": {
      "correct": {
        "en": "Upload-only access meets the permitted action while withholding the forbidden ability to read existing invoices, provided the target system supports and enforces this permission separation.",
        "th": "ตรงทั้งสองเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Read and upload would allow viewing existing invoices, which the requirement prohibits.",
          "text_th": "เปิดเผยข้อมูลเดิม"
        },
        {
          "letter": "B",
          "text_en": "Read-only permits viewing but not the required upload.",
          "text_th": "อัปโหลดไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Full control grants unnecessary viewing and management capabilities.",
          "text_th": "สิทธิ์เกินจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Upload-only access meets the permitted action while withholding the forbidden ability to read existing invoices, provided the target system supports and enforces this permission separation.",
        "th": "ตรงทั้งสองเงื่อนไข"
      }
    },
    "vocabulary": [
      {
        "en": "BEST",
        "pronunciation_th": "เบสต์",
        "th": "ดีที่สุด"
      },
      {
        "en": "Contractor",
        "pronunciation_th": "คอนแทรกเตอร์",
        "th": "ผู้รับเหมา"
      },
      {
        "en": "Upload",
        "pronunciation_th": "อัปโหลด",
        "th": "ส่งไฟล์ขึ้นระบบ"
      }
    ],
    "thinking_guide_th": "BEST = ดีที่สุด — แยกสิ่งที่ต้องทำออกจากสิ่งที่ห้ามทำ"
  },
  {
    "id": 1566,
    "dom": 3,
    "difficulty": "easy",
    "question": "A user permits a calendar application to read selected data without sharing a password. Which framework supports delegated authorization?",
    "options": [
      "NTP",
      "DNS",
      "OAuth 2.0",
      "SCIM"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: NTP synchronizes clocks rather than providing delegated application authorization.\nB. Incorrect: DNS resolves names and records rather than delegating application access.\nC. Correct: OAuth 2.0 supports delegated authorization, enabling scoped application access without giving that application the user's password; it is not by itself an identity-authentication protocol.\nD. Incorrect: SCIM provisions identity resources rather than providing the delegated authorization flow described.",
    "short_explanation_en": "OAuth 2.0 supports delegated authorization, enabling scoped application access without giving that application the user's password; it is not by itself an identity-authentication protocol.",
    "question_th": "ผู้ใช้อนุญาตให้แอปปฏิทินอ่านข้อมูลบางส่วนโดยไม่แชร์รหัสผ่าน กรอบงานใดรองรับการมอบอำนาจเข้าถึง?",
    "options_th": [
      "โปรโตคอล NTP",
      "ระบบ DNS",
      "โอออธ 2.0",
      "มาตรฐาน SCIM"
    ],
    "explanation_th": "A. ผิด: ปรับเวลา\nB. ผิด: ค้นชื่อโดเมน\nC. ถูก: รองรับการมอบอำนาจเข้าถึงแบบจำกัด\nD. ผิด: จัดการวงจรบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "OAuth 2.0 supports delegated authorization, enabling scoped application access without giving that application the user's password; it is not by itself an identity-authentication protocol.",
        "th": "รองรับการมอบอำนาจเข้าถึงแบบจำกัด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NTP synchronizes clocks rather than providing delegated application authorization.",
          "text_th": "ปรับเวลา"
        },
        {
          "letter": "B",
          "text_en": "DNS resolves names and records rather than delegating application access.",
          "text_th": "ค้นชื่อโดเมน"
        },
        {
          "letter": "D",
          "text_en": "SCIM provisions identity resources rather than providing the delegated authorization flow described.",
          "text_th": "จัดการวงจรบัญชี"
        }
      ],
      "exam_tip": {
        "en": "OAuth 2.0 supports delegated authorization, enabling scoped application access without giving that application the user's password; it is not by itself an identity-authentication protocol.",
        "th": "รองรับการมอบอำนาจเข้าถึงแบบจำกัด"
      }
    },
    "vocabulary": [
      {
        "en": "Delegated",
        "pronunciation_th": "เดลิเกทิด",
        "th": "ที่มอบหมาย"
      }
    ],
    "thinking_guide_th": "แยกการมอบสิทธิ์จากการพิสูจน์ตัวตน"
  },
  {
    "id": 1395,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which practice best governs emergency break-glass access?",
    "options": [
      "Share credentials publicly",
      "Disable monitoring",
      "Use emergency access for routine work",
      "Restrict, log and review emergency use"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Publicly sharing emergency credentials removes access restriction and weakens accountability.\nB. Incorrect: Disabling monitoring removes the evidence needed to investigate emergency privilege use.\nC. Incorrect: Using emergency access for routine work bypasses the exceptional purpose of break-glass arrangements.\nD. Correct: Restrict break-glass access, log its use and review the activity so emergency authority remains accountable.",
    "short_explanation_en": "Restrict break-glass access, log its use and review the activity so emergency authority remains accountable.",
    "question_th": "แนวทางใดกำกับสิทธิ์ฉุกเฉินได้ดีที่สุด?",
    "options_th": [
      "เผยแพร่ข้อมูลยืนยันตัวตน",
      "ปิดการเฝ้าระวัง",
      "ใช้สิทธิ์ฉุกเฉินกับงานประจำ",
      "จำกัด บันทึก และทบทวนการใช้ฉุกเฉิน"
    ],
    "explanation_th": "A. ผิด: เผยแพร่ข้อมูลยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้\nB. ผิด: ปิดการเฝ้าระวัง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้\nC. ผิด: ใช้สิทธิ์ฉุกเฉินกับงานประจำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้\nD. ถูก: สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้",
    "explanation_detail": {
      "correct": {
        "en": "Restrict break-glass access, log its use and review the activity so emergency authority remains accountable.",
        "th": "สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Publicly sharing emergency credentials removes access restriction and weakens accountability.",
          "text_th": "เผยแพร่ข้อมูลยืนยันตัวตน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้"
        },
        {
          "letter": "B",
          "text_en": "Disabling monitoring removes the evidence needed to investigate emergency privilege use.",
          "text_th": "ปิดการเฝ้าระวัง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้"
        },
        {
          "letter": "C",
          "text_en": "Using emergency access for routine work bypasses the exceptional purpose of break-glass arrangements.",
          "text_th": "ใช้สิทธิ์ฉุกเฉินกับงานประจำ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้"
        }
      ],
      "exam_tip": {
        "en": "Restrict break-glass access, log its use and review the activity so emergency authority remains accountable.",
        "th": "Restrict, log and review emergency use — สิทธิ์ฉุกเฉินต้องควบคุมและตรวจสอบได้"
      }
    },
    "vocabulary": [
      {
        "en": "Emergency",
        "pronunciation_th": "อิเมอร์เจนซี",
        "th": "ฉุกเฉิน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ PAM & JIT โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1567,
    "dom": 3,
    "difficulty": "medium",
    "question": "A hospital grants baseline access by job role but permits patient record access only when the patient is assigned to that worker. Which combination BEST describes the design?",
    "options": [
      "MAC based only on clearance",
      "RBAC without additional conditions",
      "RBAC with attribute-based conditions",
      "DAC alone"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A clearance-only policy does not describe the job-role baseline plus patient assignment condition.\nB. Incorrect: Role-only RBAC omits the stated additional condition on which patient record may be accessed.\nC. Correct: The design combines a role-based baseline with attribute or relationship conditions linking the worker to the patient.\nD. Incorrect: Owner-only DAC does not describe this role-and-condition policy.",
    "short_explanation_en": "The design combines a role-based baseline with attribute or relationship conditions linking the worker to the patient.",
    "question_th": "โรงพยาบาลให้สิทธิ์พื้นฐานตามบทบาทงาน แต่อนุญาตเวชระเบียนเฉพาะเมื่อผู้ป่วยได้รับมอบหมายให้พนักงานคนนั้น การผสมใดอธิบายได้ดีที่สุด?",
    "options_th": [
      "MAC ตามระดับการอนุญาตเท่านั้น",
      "RBAC โดยไม่มีเงื่อนไขเพิ่ม",
      "RBAC ร่วมกับเงื่อนไขตามคุณลักษณะ",
      "DAC เพียงอย่างเดียว"
    ],
    "explanation_th": "A. ผิด: ไม่อธิบายการมอบหมายผู้ป่วย\nB. ผิด: ละเลยข้อจำกัดตามผู้ป่วย\nC. ถูก: ใช้บทบาทพื้นฐานและประเมินความสัมพันธ์กับผู้ป่วยเพิ่มเติม\nD. ผิด: ไม่อธิบายบทบาทและเงื่อนไขที่ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "The design combines a role-based baseline with attribute or relationship conditions linking the worker to the patient.",
        "th": "ใช้บทบาทพื้นฐานและประเมินความสัมพันธ์กับผู้ป่วยเพิ่มเติม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A clearance-only policy does not describe the job-role baseline plus patient assignment condition.",
          "text_th": "ไม่อธิบายการมอบหมายผู้ป่วย"
        },
        {
          "letter": "B",
          "text_en": "Role-only RBAC omits the stated additional condition on which patient record may be accessed.",
          "text_th": "ละเลยข้อจำกัดตามผู้ป่วย"
        },
        {
          "letter": "D",
          "text_en": "Owner-only DAC does not describe this role-and-condition policy.",
          "text_th": "ไม่อธิบายบทบาทและเงื่อนไขที่ระบุ"
        }
      ],
      "exam_tip": {
        "en": "The design combines a role-based baseline with attribute or relationship conditions linking the worker to the patient.",
        "th": "ใช้บทบาทพื้นฐานและประเมินความสัมพันธ์กับผู้ป่วยเพิ่มเติม"
      }
    },
    "vocabulary": [
      {
        "en": "Assigned",
        "pronunciation_th": "อะไซนด์",
        "th": "ได้รับมอบหมาย"
      }
    ],
    "thinking_guide_th": "แยกสิทธิ์พื้นฐานจากเงื่อนไขรายทรัพยากร"
  },
  {
    "id": 1396,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A policy requires a Research role AND a compliant device. A researcher uses a noncompliant device. What happens?",
    "options": [
      "Access is granted based on role",
      "Admin access is granted",
      "Device compliance is ignored",
      "Access is denied"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The Research role satisfies only one requirement; the policy also requires a compliant device.\nB. Incorrect: Neither the role nor a failed compliance condition authorizes administrative elevation.\nC. Incorrect: Ignoring compliance would bypass an explicit mandatory condition of the access policy.\nD. Correct: Deny access because an AND policy requires both the Research role and device compliance; the device fails one required condition.",
    "short_explanation_en": "Deny access because an AND policy requires both the Research role and device compliance; the device fails one required condition.",
    "question_th": "นโยบายต้องมีบทบาท Research และอุปกรณ์ผ่านข้อกำหนด นักวิจัยใช้อุปกรณ์ไม่ผ่าน จะเกิดอะไร?",
    "options_th": [
      "อนุญาตตามบทบาท",
      "ให้สิทธิ์แอดมิน",
      "ละเลยสถานะอุปกรณ์",
      "ถูกปฏิเสธ"
    ],
    "explanation_th": "A. ผิด: อนุญาตตามบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — AND ต้องผ่านทุกเงื่อนไข\nB. ผิด: ให้สิทธิ์แอดมิน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — AND ต้องผ่านทุกเงื่อนไข\nC. ผิด: ละเลยสถานะอุปกรณ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — AND ต้องผ่านทุกเงื่อนไข\nD. ถูก: AND ต้องผ่านทุกเงื่อนไข",
    "explanation_detail": {
      "correct": {
        "en": "Deny access because an AND policy requires both the Research role and device compliance; the device fails one required condition.",
        "th": "AND ต้องผ่านทุกเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The Research role satisfies only one requirement; the policy also requires a compliant device.",
          "text_th": "อนุญาตตามบทบาท ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — AND ต้องผ่านทุกเงื่อนไข"
        },
        {
          "letter": "B",
          "text_en": "Neither the role nor a failed compliance condition authorizes administrative elevation.",
          "text_th": "ให้สิทธิ์แอดมิน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — AND ต้องผ่านทุกเงื่อนไข"
        },
        {
          "letter": "C",
          "text_en": "Ignoring compliance would bypass an explicit mandatory condition of the access policy.",
          "text_th": "ละเลยสถานะอุปกรณ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — AND ต้องผ่านทุกเงื่อนไข"
        }
      ],
      "exam_tip": {
        "en": "Deny access because an AND policy requires both the Research role and device compliance; the device fails one required condition.",
        "th": "Access is denied — AND ต้องผ่านทุกเงื่อนไข"
      }
    },
    "vocabulary": [
      {
        "en": "Compliant",
        "pronunciation_th": "คอมพลายแอนต์",
        "th": "ผ่านข้อกำหนด"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Conditional Access โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1433,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An engineer needs elevated access for one approved repair. Which approach BEST limits exposure?",
    "options": [
      "Permanent administrator role",
      "Task-scoped access with automatic expiry",
      "Shared administrator account",
      "Monthly review of permanent access"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Permanent administrative access remains available beyond the one approved repair.\nB. Correct: Task-scoped access with automatic expiry limits both the authority granted and how long it remains usable.\nC. Incorrect: A shared admin account weakens attribution and does not inherently constrain the access to this task.\nD. Incorrect: A monthly review still leaves permanent privilege available between reviews rather than enforcing task completion or expiry.",
    "short_explanation_en": "Task-scoped access with automatic expiry limits both the authority granted and how long it remains usable.",
    "question_th": "วิศวกรต้องใช้สิทธิ์สูงสำหรับงานซ่อมที่อนุมัติหนึ่งงาน วิธีใดจำกัดความเสี่ยงได้ดีที่สุด?",
    "options_th": [
      "บทบาทผู้ดูแลถาวร",
      "สิทธิ์เฉพาะงานพร้อมหมดอายุอัตโนมัติ",
      "บัญชีผู้ดูแลร่วมกัน",
      "ทบทวนสิทธิ์ถาวรรายเดือน"
    ],
    "explanation_th": "A. ผิด: คงสิทธิ์เกินช่วงงาน\nB. ถูก: จำกัดทั้งขอบเขตและเวลา\nC. ผิด: ลดความสามารถระบุผู้กระทำ\nD. ผิด: ยังคงสิทธิ์ระหว่างรอบทบทวน",
    "explanation_detail": {
      "correct": {
        "en": "Task-scoped access with automatic expiry limits both the authority granted and how long it remains usable.",
        "th": "จำกัดทั้งขอบเขตและเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Permanent administrative access remains available beyond the one approved repair.",
          "text_th": "คงสิทธิ์เกินช่วงงาน"
        },
        {
          "letter": "C",
          "text_en": "A shared admin account weakens attribution and does not inherently constrain the access to this task.",
          "text_th": "ลดความสามารถระบุผู้กระทำ"
        },
        {
          "letter": "D",
          "text_en": "A monthly review still leaves permanent privilege available between reviews rather than enforcing task completion or expiry.",
          "text_th": "ยังคงสิทธิ์ระหว่างรอบทบทวน"
        }
      ],
      "exam_tip": {
        "en": "Task-scoped access with automatic expiry limits both the authority granted and how long it remains usable.",
        "th": "จำกัดทั้งขอบเขตและเวลา"
      }
    },
    "vocabulary": [
      {
        "en": "BEST",
        "pronunciation_th": "เบสต์",
        "th": "ดีที่สุด"
      },
      {
        "en": "Elevated",
        "pronunciation_th": "เอลิเวเทด",
        "th": "ยกระดับ"
      },
      {
        "en": "Expiry",
        "pronunciation_th": "เอ็กซ์ไพรี",
        "th": "หมดอายุ"
      }
    ],
    "thinking_guide_th": "BEST = ดีที่สุด — พิจารณาขอบเขตและระยะเวลาของงาน"
  },
  {
    "id": 1568,
    "dom": 3,
    "difficulty": "easy",
    "question": "Which record BEST demonstrates that a newly granted permission was authorized?",
    "options": [
      "A successful login alone",
      "A list of installed applications",
      "Approved request linked to the provisioning event",
      "A network speed report"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Successful authentication alone does not show approval of this permission grant.\nB. Incorrect: Installed software does not establish access-approval authority or scope.\nC. Correct: An approved request linked to the provisioning event demonstrates both authorization and implementation of the specific access.\nD. Incorrect: Network performance evidence is unrelated to approval of the permission.",
    "short_explanation_en": "An approved request linked to the provisioning event demonstrates both authorization and implementation of the specific access.",
    "question_th": "บันทึกใดแสดงได้ดีที่สุดว่าสิทธิ์ที่เพิ่งมอบได้รับอนุมัติ?",
    "options_th": [
      "การเข้าสู่ระบบสำเร็จอย่างเดียว",
      "รายการแอปที่ติดตั้ง",
      "คำขอที่อนุมัติเชื่อมกับเหตุการณ์มอบสิทธิ์",
      "รายงานความเร็วเครือข่าย"
    ],
    "explanation_th": "A. ผิด: ไม่พิสูจน์การอนุมัติสิทธิ์\nB. ผิด: ไม่แสดงผู้อนุมัติ\nC. ถูก: แสดงทั้งการอนุมัติและการดำเนินการ\nD. ผิด: ไม่เกี่ยวกับสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "An approved request linked to the provisioning event demonstrates both authorization and implementation of the specific access.",
        "th": "แสดงทั้งการอนุมัติและการดำเนินการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Successful authentication alone does not show approval of this permission grant.",
          "text_th": "ไม่พิสูจน์การอนุมัติสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "Installed software does not establish access-approval authority or scope.",
          "text_th": "ไม่แสดงผู้อนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "Network performance evidence is unrelated to approval of the permission.",
          "text_th": "ไม่เกี่ยวกับสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "An approved request linked to the provisioning event demonstrates both authorization and implementation of the specific access.",
        "th": "แสดงทั้งการอนุมัติและการดำเนินการ"
      }
    },
    "vocabulary": [
      {
        "en": "Audit trail",
        "pronunciation_th": "ออดิท เทรล",
        "th": "ร่องรอยตรวจสอบ"
      }
    ],
    "thinking_guide_th": "แยกหลักฐานการอนุมัติจากหลักฐานการใช้งาน"
  },
  {
    "id": 1397,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which is an environmental attribute in an access policy?",
    "options": [
      "Employee department",
      "File classification",
      "Current access time",
      "User identifier"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An employee department is a subject attribute, not the current environmental context.\nB. Incorrect: File classification is an attribute of the resource or object.\nC. Correct: Current access time is an environmental attribute used to evaluate the context of the request.\nD. Incorrect: A user identifier is a subject attribute rather than an environmental attribute.",
    "short_explanation_en": "Current access time is an environmental attribute used to evaluate the context of the request.",
    "question_th": "อะไรเป็นคุณลักษณะสภาพแวดล้อมในนโยบายสิทธิ์?",
    "options_th": [
      "แผนกพนักงาน",
      "ชั้นความลับไฟล์",
      "เวลาที่เข้าถึงปัจจุบัน",
      "ตัวระบุผู้ใช้"
    ],
    "explanation_th": "A. ผิด: แผนกพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource\nB. ผิด: ชั้นความลับไฟล์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource\nC. ถูก: เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource\nD. ผิด: ตัวระบุผู้ใช้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource",
    "explanation_detail": {
      "correct": {
        "en": "Current access time is an environmental attribute used to evaluate the context of the request.",
        "th": "เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An employee department is a subject attribute, not the current environmental context.",
          "text_th": "แผนกพนักงาน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource"
        },
        {
          "letter": "B",
          "text_en": "File classification is an attribute of the resource or object.",
          "text_th": "ชั้นความลับไฟล์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource"
        },
        {
          "letter": "D",
          "text_en": "A user identifier is a subject attribute rather than an environmental attribute.",
          "text_th": "ตัวระบุผู้ใช้ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource"
        }
      ],
      "exam_tip": {
        "en": "Current access time is an environmental attribute used to evaluate the context of the request.",
        "th": "Current access time — เวลาเป็นบริบท ส่วนแผนกและตัวระบุเป็น subject และชั้นความลับเป็น resource"
      }
    },
    "vocabulary": [
      {
        "en": "Environmental",
        "pronunciation_th": "เอนไวรอนเมนทัล",
        "th": "ด้านสภาพแวดล้อม"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Conditional Access โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1398,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Access requires a managed device and approved hours. A managed device connects outside approved hours. What is the result?",
    "options": [
      "Allow because device is managed",
      "Grant temporary admin",
      "Deny access",
      "Ignore time for all users"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A managed device satisfies only one of the two required conditions.\nB. Incorrect: Temporary admin is unrelated to meeting the approved-hours condition and adds unjustified privilege.\nC. Correct: Deny access because the request is outside approved hours, even though the device meets the management requirement.\nD. Incorrect: Ignoring time would override an explicit policy requirement for all users.",
    "short_explanation_en": "Deny access because the request is outside approved hours, even though the device meets the management requirement.",
    "question_th": "ต้องใช้อุปกรณ์ที่จัดการและอยู่ในเวลาที่อนุมัติ อุปกรณ์ที่จัดการเชื่อมต่อนอกเวลา ผลคืออะไร?",
    "options_th": [
      "อนุญาตเพราะอุปกรณ์ถูกจัดการ",
      "ให้แอดมินชั่วคราว",
      "ปฏิเสธสิทธิ์",
      "ละเลยเวลาสำหรับทุกคน"
    ],
    "explanation_th": "A. ผิด: อนุญาตเพราะอุปกรณ์ถูกจัดการ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผ่านเพียงเงื่อนไขเดียวไม่พอ\nB. ผิด: ให้แอดมินชั่วคราว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผ่านเพียงเงื่อนไขเดียวไม่พอ\nC. ถูก: ผ่านเพียงเงื่อนไขเดียวไม่พอ\nD. ผิด: ละเลยเวลาสำหรับทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผ่านเพียงเงื่อนไขเดียวไม่พอ",
    "explanation_detail": {
      "correct": {
        "en": "Deny access because the request is outside approved hours, even though the device meets the management requirement.",
        "th": "ผ่านเพียงเงื่อนไขเดียวไม่พอ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A managed device satisfies only one of the two required conditions.",
          "text_th": "อนุญาตเพราะอุปกรณ์ถูกจัดการ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผ่านเพียงเงื่อนไขเดียวไม่พอ"
        },
        {
          "letter": "B",
          "text_en": "Temporary admin is unrelated to meeting the approved-hours condition and adds unjustified privilege.",
          "text_th": "ให้แอดมินชั่วคราว ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผ่านเพียงเงื่อนไขเดียวไม่พอ"
        },
        {
          "letter": "D",
          "text_en": "Ignoring time would override an explicit policy requirement for all users.",
          "text_th": "ละเลยเวลาสำหรับทุกคน ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ผ่านเพียงเงื่อนไขเดียวไม่พอ"
        }
      ],
      "exam_tip": {
        "en": "Deny access because the request is outside approved hours, even though the device meets the management requirement.",
        "th": "Deny access — ผ่านเพียงเงื่อนไขเดียวไม่พอ"
      }
    },
    "vocabulary": [
      {
        "en": "Outside",
        "pronunciation_th": "เอาต์ไซด์",
        "th": "นอกขอบเขต"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Conditional Access โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1569,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A department is reorganized before the next scheduled review. What is the BEST response?",
    "options": [
      "Disable review notifications",
      "Wait regardless of the change",
      "Approve every existing permission",
      "Trigger an access review for affected users"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Disabling reminders reduces oversight instead of responding to the reorganization.\nB. Incorrect: Waiting regardless of the change can leave permissions inconsistent with new duties.\nC. Incorrect: Approving every permission without review assumes the previous access still fits.\nD. Correct: Trigger a review for affected users because a reorganization is a relevant event that may change legitimate access needs before the scheduled review.",
    "short_explanation_en": "Trigger a review for affected users because a reorganization is a relevant event that may change legitimate access needs before the scheduled review.",
    "question_th": "แผนกปรับโครงสร้างก่อนรอบทบทวนสิทธิ์ครั้งถัดไป ควรตอบสนองอย่างไรดีที่สุด?",
    "options_th": [
      "ปิดการแจ้งเตือนทบทวน",
      "รอรอบเดิมไม่ว่ามีการเปลี่ยนแปลงใด",
      "อนุมัติสิทธิ์เดิมทั้งหมด",
      "เริ่มทบทวนสิทธิ์ผู้ได้รับผลกระทบ"
    ],
    "explanation_th": "A. ผิด: ลดการกำกับดูแล\nB. ผิด: ปล่อยความเสี่ยงค้าง\nC. ผิด: ไม่ตรวจความจำเป็น\nD. ถูก: การเปลี่ยนหน้าที่อาจทำให้สิทธิ์เดิมไม่เหมาะสม",
    "explanation_detail": {
      "correct": {
        "en": "Trigger a review for affected users because a reorganization is a relevant event that may change legitimate access needs before the scheduled review.",
        "th": "การเปลี่ยนหน้าที่อาจทำให้สิทธิ์เดิมไม่เหมาะสม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling reminders reduces oversight instead of responding to the reorganization.",
          "text_th": "ลดการกำกับดูแล"
        },
        {
          "letter": "B",
          "text_en": "Waiting regardless of the change can leave permissions inconsistent with new duties.",
          "text_th": "ปล่อยความเสี่ยงค้าง"
        },
        {
          "letter": "C",
          "text_en": "Approving every permission without review assumes the previous access still fits.",
          "text_th": "ไม่ตรวจความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Trigger a review for affected users because a reorganization is a relevant event that may change legitimate access needs before the scheduled review.",
        "th": "การเปลี่ยนหน้าที่อาจทำให้สิทธิ์เดิมไม่เหมาะสม"
      }
    },
    "vocabulary": [
      {
        "en": "Trigger",
        "pronunciation_th": "ทริกเกอร์",
        "th": "กระตุ้นให้เริ่ม"
      }
    ],
    "thinking_guide_th": "คิดถึงเหตุการณ์ที่เปลี่ยนความจำเป็นของสิทธิ์"
  },
  {
    "id": 1434,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "All of the following support identity lifecycle management EXCEPT:",
    "options": [
      "Creating approved accounts",
      "Updating roles after transfers",
      "Keeping former employees’ accounts active indefinitely",
      "Reviewing existing permissions"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Creating approved accounts is a joiner/provisioning activity and supports identity lifecycle management.\nB. Incorrect: Updating roles after transfers is a mover activity and supports identity lifecycle management.\nC. Correct: Keeping former employees' accounts active indefinitely contradicts deprovisioning and is the EXCEPT answer.\nD. Incorrect: Reviewing permissions checks continuing need and supports identity lifecycle governance.",
    "short_explanation_en": "Keeping former employees' accounts active indefinitely contradicts deprovisioning and is the EXCEPT answer.",
    "question_th": "ทุกข้อต่อไปนี้สนับสนุนการจัดการวงจรชีวิตตัวตน ยกเว้นข้อใด?",
    "options_th": [
      "สร้างบัญชีที่อนุมัติ",
      "ปรับบทบาทหลังย้ายงาน",
      "คงบัญชีอดีตพนักงานให้ใช้งานได้ไม่มีกำหนด",
      "ทบทวนสิทธิ์ที่มีอยู่"
    ],
    "explanation_th": "A. ผิด: เป็นขั้นตอนเริ่มต้น\nB. ผิด: เป็นขั้นตอนเปลี่ยนบทบาท\nC. ถูก: ขัดกับการยกเลิกสิทธิ์เมื่อหมดความจำเป็น\nD. ผิด: เป็นขั้นตอนกำกับดูแล",
    "explanation_detail": {
      "correct": {
        "en": "Keeping former employees' accounts active indefinitely contradicts deprovisioning and is the EXCEPT answer.",
        "th": "ขัดกับการยกเลิกสิทธิ์เมื่อหมดความจำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Creating approved accounts is a joiner/provisioning activity and supports identity lifecycle management.",
          "text_th": "เป็นขั้นตอนเริ่มต้น"
        },
        {
          "letter": "B",
          "text_en": "Updating roles after transfers is a mover activity and supports identity lifecycle management.",
          "text_th": "เป็นขั้นตอนเปลี่ยนบทบาท"
        },
        {
          "letter": "D",
          "text_en": "Reviewing permissions checks continuing need and supports identity lifecycle governance.",
          "text_th": "เป็นขั้นตอนกำกับดูแล"
        }
      ],
      "exam_tip": {
        "en": "Keeping former employees' accounts active indefinitely contradicts deprovisioning and is the EXCEPT answer.",
        "th": "ขัดกับการยกเลิกสิทธิ์เมื่อหมดความจำเป็น"
      }
    },
    "vocabulary": [
      {
        "en": "EXCEPT",
        "pronunciation_th": "เอ็กเซ็ปต์",
        "th": "ยกเว้น"
      },
      {
        "en": "Former",
        "pronunciation_th": "ฟอร์เมอร์",
        "th": "อดีต"
      },
      {
        "en": "Indefinitely",
        "pronunciation_th": "อินเดฟฟินิตลี",
        "th": "ไม่มีกำหนด"
      }
    ],
    "thinking_guide_th": "EXCEPT = ยกเว้น — หาแนวทางที่ไม่สอดคล้องกับวงจรชีวิต"
  },
  {
    "id": 1570,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "Which arrangement BEST separates software development from production release?",
    "options": [
      "Developers submit changes and an independent release team authorizes deployment",
      "Release approval is optional for developers",
      "All developers share a release account",
      "Developers approve their own releases"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Independent release authorization separates the creation of changes from the authority to deploy them into production.\nB. Incorrect: Optional approval leaves developers able to bypass the separation requirement.\nC. Incorrect: A shared release account weakens accountability and does not establish independent approval.\nD. Incorrect: Self-approval combines development and release authority in the same party.",
    "short_explanation_en": "Independent release authorization separates the creation of changes from the authority to deploy them into production.",
    "question_th": "การจัดหน้าที่ใดแยกการพัฒนาซอฟต์แวร์จากการเผยแพร่สู่ระบบจริงได้ดีที่สุด?",
    "options_th": [
      "นักพัฒนาส่งการเปลี่ยนแปลงและทีมเผยแพร่อิสระอนุมัติการนำขึ้นระบบ",
      "นักพัฒนาเลือกข้ามการอนุมัติได้",
      "นักพัฒนาทุกคนใช้บัญชีเผยแพร่ร่วมกัน",
      "นักพัฒนาอนุมัติการเผยแพร่ของตน"
    ],
    "explanation_th": "A. ถูก: แยกการสร้างจากการอนุมัติใช้งานจริง\nB. ผิด: ไม่บังคับแยกหน้าที่\nC. ผิด: ไม่แยกความรับผิดชอบ\nD. ผิด: ไม่มีการตรวจอิสระ",
    "explanation_detail": {
      "correct": {
        "en": "Independent release authorization separates the creation of changes from the authority to deploy them into production.",
        "th": "แยกการสร้างจากการอนุมัติใช้งานจริง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Optional approval leaves developers able to bypass the separation requirement.",
          "text_th": "ไม่บังคับแยกหน้าที่"
        },
        {
          "letter": "C",
          "text_en": "A shared release account weakens accountability and does not establish independent approval.",
          "text_th": "ไม่แยกความรับผิดชอบ"
        },
        {
          "letter": "D",
          "text_en": "Self-approval combines development and release authority in the same party.",
          "text_th": "ไม่มีการตรวจอิสระ"
        }
      ],
      "exam_tip": {
        "en": "Independent release authorization separates the creation of changes from the authority to deploy them into production.",
        "th": "แยกการสร้างจากการอนุมัติใช้งานจริง"
      }
    },
    "vocabulary": [
      {
        "en": "Deployment",
        "pronunciation_th": "ดีพลอยเมนต์",
        "th": "การนำระบบขึ้นใช้งาน"
      }
    ],
    "thinking_guide_th": "คิดถึงผู้สร้างและผู้อนุมัติการเปลี่ยนแปลง"
  },
  {
    "id": 1399,
    "dom": 3,
    "difficulty": "medium-plus",
    "question": "A policy allows access from an approved location OR through an approved VPN, provided MFA succeeds. MFA succeeds and only the VPN condition is met. What happens?",
    "options": [
      "Deny because both location and VPN are required",
      "Deny because MFA is irrelevant",
      "Allow access",
      "Grant unrestricted admin"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The policy uses OR between location and VPN, so it does not require both of those conditions.\nB. Incorrect: MFA is explicitly required and succeeds; treating it as irrelevant misreads the policy.\nC. Correct: Allow access because MFA succeeds and the approved VPN satisfies one branch of the location-OR-VPN condition.\nD. Incorrect: Meeting access conditions authorizes the requested access, not unrestricted administrative privilege.",
    "short_explanation_en": "Allow access because MFA succeeds and the approved VPN satisfies one branch of the location-OR-VPN condition.",
    "question_th": "นโยบายอนุญาตจากสถานที่อนุมัติหรือผ่าน VPN อนุมัติ โดยต้องผ่าน MFA ผู้ใช้ผ่าน MFA และผ่านเฉพาะเงื่อนไข VPN ผลคืออะไร?",
    "options_th": [
      "ปฏิเสธเพราะต้องผ่านทั้งสถานที่และ VPN",
      "ปฏิเสธเพราะ MFA ไม่เกี่ยวข้อง",
      "อนุญาต",
      "ให้แอดมินไม่จำกัด"
    ],
    "explanation_th": "A. ผิด: ปฏิเสธเพราะต้องผ่านทั้งสถานที่และ VPN ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด\nB. ผิด: ปฏิเสธเพราะ MFA ไม่เกี่ยวข้อง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด\nC. ถูก: เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด\nD. ผิด: ให้แอดมินไม่จำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด",
    "explanation_detail": {
      "correct": {
        "en": "Allow access because MFA succeeds and the approved VPN satisfies one branch of the location-OR-VPN condition.",
        "th": "เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The policy uses OR between location and VPN, so it does not require both of those conditions.",
          "text_th": "ปฏิเสธเพราะต้องผ่านทั้งสถานที่และ VPN ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด"
        },
        {
          "letter": "B",
          "text_en": "MFA is explicitly required and succeeds; treating it as irrelevant misreads the policy.",
          "text_th": "ปฏิเสธเพราะ MFA ไม่เกี่ยวข้อง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด"
        },
        {
          "letter": "D",
          "text_en": "Meeting access conditions authorizes the requested access, not unrestricted administrative privilege.",
          "text_th": "ให้แอดมินไม่จำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด"
        }
      ],
      "exam_tip": {
        "en": "Allow access because MFA succeeds and the approved VPN satisfies one branch of the location-OR-VPN condition.",
        "th": "Allow access — เงื่อนไข OR ผ่านหนึ่งข้อและ MFA ผ่านตามข้อกำหนด"
      }
    },
    "vocabulary": [
      {
        "en": "Provided",
        "pronunciation_th": "โพรไวเด็ด",
        "th": "โดยมีเงื่อนไขว่า"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ Conditional Access โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1400,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An automated bot only reads inventory. Which access is best?",
    "options": [
      "Shared global admin",
      "Dedicated identity with read-only access",
      "All database write access",
      "No identity with unrestricted access"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A shared global administrator identity grants excessive power and weakens attribution for a read-only bot.\nB. Correct: Use a dedicated non-human identity with only the read permissions needed for inventory, supporting least privilege and attribution.\nC. Incorrect: Database write access exceeds the stated read-only inventory task.\nD. Incorrect: Unrestricted access without an identity prevents meaningful access control and attribution.",
    "short_explanation_en": "Use a dedicated non-human identity with only the read permissions needed for inventory, supporting least privilege and attribution.",
    "question_th": "บอตอัตโนมัติอ่านสินค้าคงคลังเท่านั้น ควรให้สิทธิ์ใด?",
    "options_th": [
      "แอดมินสูงสุดร่วม",
      "ตัวตนเฉพาะพร้อมสิทธิ์อ่านเท่านั้น",
      "สิทธิ์เขียนฐานข้อมูลทั้งหมด",
      "ไม่มีตัวตนและเข้าถึงไม่จำกัด"
    ],
    "explanation_th": "A. ผิด: แอดมินสูงสุดร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้\nB. ถูก: ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้\nC. ผิด: สิทธิ์เขียนฐานข้อมูลทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้\nD. ผิด: ไม่มีตัวตนและเข้าถึงไม่จำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้",
    "explanation_detail": {
      "correct": {
        "en": "Use a dedicated non-human identity with only the read permissions needed for inventory, supporting least privilege and attribution.",
        "th": "ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A shared global administrator identity grants excessive power and weakens attribution for a read-only bot.",
          "text_th": "แอดมินสูงสุดร่วม ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้"
        },
        {
          "letter": "C",
          "text_en": "Database write access exceeds the stated read-only inventory task.",
          "text_th": "สิทธิ์เขียนฐานข้อมูลทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้"
        },
        {
          "letter": "D",
          "text_en": "Unrestricted access without an identity prevents meaningful access control and attribution.",
          "text_th": "ไม่มีตัวตนและเข้าถึงไม่จำกัด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้"
        }
      ],
      "exam_tip": {
        "en": "Use a dedicated non-human identity with only the read permissions needed for inventory, supporting least privilege and attribution.",
        "th": "Dedicated identity with read-only access — ตัวตนระบบอัตโนมัติต้องมีสิทธิ์เท่าที่จำเป็นและตรวจสอบได้"
      }
    },
    "vocabulary": [
      {
        "en": "Bot",
        "pronunciation_th": "บอต",
        "th": "ระบบอัตโนมัติ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ AI-assisted IAM โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1571,
    "dom": 3,
    "difficulty": "easy",
    "question": "A departing administrator knew a shared recovery secret. What additional action BEST reduces risk?",
    "options": [
      "Hide the secret from the inventory",
      "Rotate the shared secret and update authorized dependencies",
      "Rename the administrator account only",
      "Extend the secret lifetime"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Hiding inventory information does not invalidate the secret already known by the departed administrator.\nB. Correct: Rotate the shared secret, invalidate the previous value and update authorized dependencies so the old knowledge cannot be used for continued access.\nC. Incorrect: Renaming the administrator account does not change the independently shared recovery secret.\nD. Incorrect: Extending the secret's lifetime prolongs the opportunity to use the known value.",
    "short_explanation_en": "Rotate the shared secret, invalidate the previous value and update authorized dependencies so the old knowledge cannot be used for continued access.",
    "question_th": "ผู้ดูแลที่ลาออกรู้ข้อมูลลับกู้คืนที่ใช้ร่วมกัน การกระทำเพิ่มเติมใดลดความเสี่ยงได้ดีที่สุด?",
    "options_th": [
      "ซ่อนข้อมูลลับจากทะเบียน",
      "เปลี่ยนข้อมูลลับและอัปเดตระบบที่ได้รับอนุญาตซึ่งพึ่งพาข้อมูลนั้น",
      "เปลี่ยนชื่อบัญชีผู้ดูแลเท่านั้น",
      "ยืดอายุข้อมูลลับ"
    ],
    "explanation_th": "A. ผิด: ไม่เพิกถอนข้อมูลที่รู้แล้ว\nB. ถูก: ทำให้ข้อมูลลับเดิมใช้ไม่ได้\nC. ผิด: ข้อมูลลับเดิมยังใช้ได้\nD. ผิด: เพิ่มระยะเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Rotate the shared secret, invalidate the previous value and update authorized dependencies so the old knowledge cannot be used for continued access.",
        "th": "ทำให้ข้อมูลลับเดิมใช้ไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Hiding inventory information does not invalidate the secret already known by the departed administrator.",
          "text_th": "ไม่เพิกถอนข้อมูลที่รู้แล้ว"
        },
        {
          "letter": "C",
          "text_en": "Renaming the administrator account does not change the independently shared recovery secret.",
          "text_th": "ข้อมูลลับเดิมยังใช้ได้"
        },
        {
          "letter": "D",
          "text_en": "Extending the secret's lifetime prolongs the opportunity to use the known value.",
          "text_th": "เพิ่มระยะเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Rotate the shared secret, invalidate the previous value and update authorized dependencies so the old knowledge cannot be used for continued access.",
        "th": "ทำให้ข้อมูลลับเดิมใช้ไม่ได้"
      }
    },
    "vocabulary": [
      {
        "en": "Rotate",
        "pronunciation_th": "โรเทต",
        "th": "หมุนเปลี่ยนข้อมูลรับรอง"
      }
    ],
    "thinking_guide_th": "คิดถึงข้อมูลรับรองที่บุคคลยังจำได้"
  },
  {
    "id": 1401,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An AI service is retired. What should happen to its service account?",
    "options": [
      "Keep credentials indefinitely",
      "Revoke its access and retire credentials",
      "Transfer access to all bots",
      "Disable audit logs"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Keeping credentials indefinitely leaves an unnecessary access path after service retirement.\nB. Correct: Revoke the retired service's account access and retire its credentials, applying lifecycle controls to non-human identities too.\nC. Incorrect: Transferring access to all bots expands privileges without validating each bot's business need.\nD. Incorrect: Disabling audit logs removes oversight rather than retiring the unused service access.",
    "short_explanation_en": "Revoke the retired service's account access and retire its credentials, applying lifecycle controls to non-human identities too.",
    "question_th": "บริการ AI เลิกใช้งาน ควรทำอย่างไรกับบัญชีบริการ?",
    "options_th": [
      "คงข้อมูลรับรองตลอดไป",
      "เพิกถอนสิทธิ์และยกเลิกข้อมูลรับรอง",
      "โอนสิทธิ์ให้บอตทั้งหมด",
      "ปิดบันทึกตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: คงข้อมูลรับรองตลอดไป ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย\nB. ถูก: วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย\nC. ผิด: โอนสิทธิ์ให้บอตทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย\nD. ผิด: ปิดบันทึกตรวจสอบ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย",
    "explanation_detail": {
      "correct": {
        "en": "Revoke the retired service's account access and retire its credentials, applying lifecycle controls to non-human identities too.",
        "th": "วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Keeping credentials indefinitely leaves an unnecessary access path after service retirement.",
          "text_th": "คงข้อมูลรับรองตลอดไป ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย"
        },
        {
          "letter": "C",
          "text_en": "Transferring access to all bots expands privileges without validating each bot's business need.",
          "text_th": "โอนสิทธิ์ให้บอตทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย"
        },
        {
          "letter": "D",
          "text_en": "Disabling audit logs removes oversight rather than retiring the unused service access.",
          "text_th": "ปิดบันทึกตรวจสอบ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย"
        }
      ],
      "exam_tip": {
        "en": "Revoke the retired service's account access and retire its credentials, applying lifecycle controls to non-human identities too.",
        "th": "Revoke its access and retire credentials — วงจรชีวิตใช้กับตัวตนที่ไม่ใช่มนุษย์ด้วย"
      }
    },
    "vocabulary": [
      {
        "en": "Retire",
        "pronunciation_th": "รีไทร์",
        "th": "เลิกใช้งาน"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ AI-assisted IAM โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1402,
    "dom": 3,
    "difficulty": "medium",
    "question": "An AI tool flags impossible travel. What should an analyst do first under the investigation procedure?",
    "options": [
      "Validate the alert using sign-in evidence",
      "Assume every alert proves compromise",
      "Ignore all AI alerts",
      "Delete all user accounts"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Validate the alert against sign-in evidence and context, including legitimate VPN use, before concluding there is a compromise under the stated investigation procedure.\nB. Incorrect: An automated alert is a signal to investigate, not proof that every flagged event is a compromise.\nC. Incorrect: Ignoring every AI alert would discard potentially valuable evidence of a real attack.\nD. Incorrect: Deleting all accounts is disproportionate and does not validate the specific alert.",
    "short_explanation_en": "Validate the alert against sign-in evidence and context, including legitimate VPN use, before concluding there is a compromise under the stated investigation procedure.",
    "question_th": "AI แจ้งการเดินทางที่เป็นไปไม่ได้ นักวิเคราะห์ควรทำอะไรแรกตามขั้นตอนตรวจสอบ?",
    "options_th": [
      "ตรวจสอบแจ้งเตือนด้วยหลักฐานเข้าสู่ระบบ",
      "ถือว่าทุกแจ้งเตือนพิสูจน์การถูกบุกรุก",
      "ละเลยทุกแจ้งเตือน AI",
      "ลบบัญชีผู้ใช้ทั้งหมด"
    ],
    "explanation_th": "A. ถูก: ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง\nB. ผิด: ถือว่าทุกแจ้งเตือนพิสูจน์การถูกบุกรุก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง\nC. ผิด: ละเลยทุกแจ้งเตือน AI ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง\nD. ผิด: ลบบัญชีผู้ใช้ทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง",
    "explanation_detail": {
      "correct": {
        "en": "Validate the alert against sign-in evidence and context, including legitimate VPN use, before concluding there is a compromise under the stated investigation procedure.",
        "th": "ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An automated alert is a signal to investigate, not proof that every flagged event is a compromise.",
          "text_th": "ถือว่าทุกแจ้งเตือนพิสูจน์การถูกบุกรุก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง"
        },
        {
          "letter": "C",
          "text_en": "Ignoring every AI alert would discard potentially valuable evidence of a real attack.",
          "text_th": "ละเลยทุกแจ้งเตือน AI ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง"
        },
        {
          "letter": "D",
          "text_en": "Deleting all accounts is disproportionate and does not validate the specific alert.",
          "text_th": "ลบบัญชีผู้ใช้ทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง"
        }
      ],
      "exam_tip": {
        "en": "Validate the alert against sign-in evidence and context, including legitimate VPN use, before concluding there is a compromise under the stated investigation procedure.",
        "th": "Validate the alert using sign-in evidence — ตรวจหลักฐานและบริบท เช่น VPN ก่อนสรุปตามขั้นตอนตอบสนอง"
      }
    },
    "vocabulary": [
      {
        "en": "Anomaly",
        "pronunciation_th": "อะนอมะลี",
        "th": "ความผิดปกติ"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ AI-assisted IAM โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1572,
    "dom": 3,
    "difficulty": "medium",
    "question": "A worker may hold two roles but cannot activate both in the same session. What control is illustrated?",
    "options": [
      "Identity proofing",
      "Single sign-on",
      "Dynamic separation of duties",
      "Static separation of duties"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Identity proofing validates identity evidence rather than constraining simultaneous role activation.\nB. Incorrect: SSO reuses authentication across applications rather than limiting conflicting active roles.\nC. Correct: Dynamic separation of duties permits role assignment but constrains activating conflicting roles in the same session.\nD. Incorrect: Static separation of duties restricts incompatible role assignments themselves, unlike the session-activation limit stated here.",
    "short_explanation_en": "Dynamic separation of duties permits role assignment but constrains activating conflicting roles in the same session.",
    "question_th": "พนักงานถือสองบทบาทได้แต่เปิดใช้พร้อมกันในเซสชันเดียวไม่ได้ เป็นการควบคุมใด?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การเข้าสู่ระบบครั้งเดียว",
      "การแบ่งหน้าที่แบบไดนามิก",
      "การแบ่งหน้าที่แบบคงที่"
    ],
    "explanation_th": "A. ผิด: ตรวจตัวตนจริง\nB. ผิด: ไม่กำหนดข้อขัดแย้งบทบาท\nC. ถูก: จำกัดการใช้บทบาทในบริบทการทำงาน\nD. ผิด: ห้ามมอบบทบาทขัดแย้งตั้งแต่ต้น",
    "explanation_detail": {
      "correct": {
        "en": "Dynamic separation of duties permits role assignment but constrains activating conflicting roles in the same session.",
        "th": "จำกัดการใช้บทบาทในบริบทการทำงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identity proofing validates identity evidence rather than constraining simultaneous role activation.",
          "text_th": "ตรวจตัวตนจริง"
        },
        {
          "letter": "B",
          "text_en": "SSO reuses authentication across applications rather than limiting conflicting active roles.",
          "text_th": "ไม่กำหนดข้อขัดแย้งบทบาท"
        },
        {
          "letter": "D",
          "text_en": "Static separation of duties restricts incompatible role assignments themselves, unlike the session-activation limit stated here.",
          "text_th": "ห้ามมอบบทบาทขัดแย้งตั้งแต่ต้น"
        }
      ],
      "exam_tip": {
        "en": "Dynamic separation of duties permits role assignment but constrains activating conflicting roles in the same session.",
        "th": "จำกัดการใช้บทบาทในบริบทการทำงาน"
      }
    },
    "vocabulary": [
      {
        "en": "Activate",
        "pronunciation_th": "แอ็กทิเวต",
        "th": "เปิดใช้งาน"
      }
    ],
    "thinking_guide_th": "แยกการถือบทบาทออกจากการเปิดใช้"
  },
  {
    "id": 1403,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "An AI alert is triggered by legitimate VPN use. What is this if no malicious activity occurred?",
    "options": [
      "False positive",
      "True positive",
      "False negative",
      "Access provisioning"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A false positive is an alert on activity that proves benign, such as legitimate VPN use in this scenario.\nB. Incorrect: A true positive would correctly identify malicious activity, which the question explicitly excludes.\nC. Incorrect: A false negative would miss malicious activity instead of raising a benign alert.\nD. Incorrect: Access provisioning creates or assigns access and is unrelated to classifying detection results.",
    "short_explanation_en": "A false positive is an alert on activity that proves benign, such as legitimate VPN use in this scenario.",
    "question_th": "AI แจ้งเตือนจากการใช้ VPN ที่ถูกต้อง หากไม่มีกิจกรรมอันตราย เรียกว่าอะไร?",
    "options_th": [
      "ผลบวกลวง",
      "ผลบวกจริง",
      "ผลลบลวง",
      "การมอบสิทธิ์"
    ],
    "explanation_th": "A. ถูก: ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย\nB. ผิด: ผลบวกจริง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย\nC. ผิด: ผลลบลวง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย\nD. ผิด: การมอบสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย",
    "explanation_detail": {
      "correct": {
        "en": "A false positive is an alert on activity that proves benign, such as legitimate VPN use in this scenario.",
        "th": "ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A true positive would correctly identify malicious activity, which the question explicitly excludes.",
          "text_th": "ผลบวกจริง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย"
        },
        {
          "letter": "C",
          "text_en": "A false negative would miss malicious activity instead of raising a benign alert.",
          "text_th": "ผลลบลวง ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย"
        },
        {
          "letter": "D",
          "text_en": "Access provisioning creates or assigns access and is unrelated to classifying detection results.",
          "text_th": "การมอบสิทธิ์ ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย"
        }
      ],
      "exam_tip": {
        "en": "A false positive is an alert on activity that proves benign, such as legitimate VPN use in this scenario.",
        "th": "False positive — ระบบแจ้งว่าผิดปกติแต่เหตุการณ์จริงไม่เป็นภัย"
      }
    },
    "vocabulary": [
      {
        "en": "Legitimate",
        "pronunciation_th": "ลิจิทิเมต",
        "th": "ถูกต้องตามสิทธิ์"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ AI-assisted IAM โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1404,
    "dom": 3,
    "difficulty": "medium",
    "question": "An AI agent requests and approves its own privileged access. Which improvement is best?",
    "options": [
      "Give the agent permanent admin",
      "Allow self-approval without logs",
      "Remove all approval requirements",
      "Require independent authorized approval and audit"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Permanent admin access would expand the agent's privilege rather than fix the self-approval conflict.\nB. Incorrect: Allowing unlogged self-approval retains the conflict and removes accountability.\nC. Incorrect: Removing all approvals abandons the independent control needed for privileged access.\nD. Correct: Require independent authorized approval and audit so the AI agent cannot both request and approve its own privileged access; separation of duties applies to non-human identities as well.",
    "short_explanation_en": "Require independent authorized approval and audit so the AI agent cannot both request and approve its own privileged access; separation of duties applies to non-human identities as well.",
    "question_th": "เอเจนต์ AI ขอและอนุมัติสิทธิ์สูงของตนเอง ควรปรับปรุงอย่างไร?",
    "options_th": [
      "ให้เอเจนต์เป็นแอดมินถาวร",
      "อนุญาตตนเองโดยไม่บันทึก",
      "ยกเลิกข้อกำหนดอนุมัติทั้งหมด",
      "กำหนดการอนุมัติอิสระโดยผู้มีอำนาจและการตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: ให้เอเจนต์เป็นแอดมินถาวร ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์\nB. ผิด: อนุญาตตนเองโดยไม่บันทึก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์\nC. ผิด: ยกเลิกข้อกำหนดอนุมัติทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์\nD. ถูก: SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์",
    "explanation_detail": {
      "correct": {
        "en": "Require independent authorized approval and audit so the AI agent cannot both request and approve its own privileged access; separation of duties applies to non-human identities as well.",
        "th": "SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Permanent admin access would expand the agent's privilege rather than fix the self-approval conflict.",
          "text_th": "ให้เอเจนต์เป็นแอดมินถาวร ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์"
        },
        {
          "letter": "B",
          "text_en": "Allowing unlogged self-approval retains the conflict and removes accountability.",
          "text_th": "อนุญาตตนเองโดยไม่บันทึก ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์"
        },
        {
          "letter": "C",
          "text_en": "Removing all approvals abandons the independent control needed for privileged access.",
          "text_th": "ยกเลิกข้อกำหนดอนุมัติทั้งหมด ไม่ตรงกับเงื่อนไขหรือหลักการที่โจทย์ถาม — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์"
        }
      ],
      "exam_tip": {
        "en": "Require independent authorized approval and audit so the AI agent cannot both request and approve its own privileged access; separation of duties applies to non-human identities as well.",
        "th": "Require independent authorized approval and audit — SoD และการกำกับดูแลต้องใช้กับ AI เช่นเดียวกับมนุษย์"
      }
    },
    "vocabulary": [
      {
        "en": "Oversight",
        "pronunciation_th": "โอเวอร์ไซต์",
        "th": "การกำกับดูแล"
      }
    ],
    "thinking_guide_th": "พิจารณาคำสำคัญในโจทย์และเงื่อนไขที่ระบุ แล้วเปรียบเทียบตัวเลือกตามหัวข้อ AI-assisted IAM โดยไม่เพิ่มสมมติฐานเอง"
  },
  {
    "id": 1573,
    "dom": 3,
    "difficulty": "easy-medium",
    "question": "A departing employee owns shared business documents. What should be done to preserve authorized team access?",
    "options": [
      "Share the departing user's password",
      "Transfer ownership to an authorized custodian",
      "Make documents public",
      "Delete all shared documents"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Password sharing preserves use of the departed employee's identity and weakens attribution.\nB. Correct: Transfer ownership through the authorized process to a suitable custodian so approved team access can continue without keeping the former user's access active.\nC. Incorrect: Making documents public expands access beyond the authorized team.\nD. Incorrect: Deleting all shared documents destroys needed business information rather than preserving controlled access.",
    "short_explanation_en": "Transfer ownership through the authorized process to a suitable custodian so approved team access can continue without keeping the former user's access active.",
    "question_th": "พนักงานที่กำลังออกเป็นเจ้าของเอกสารธุรกิจที่แชร์ ควรทำอะไรเพื่อรักษาสิทธิ์ทีมที่ได้รับอนุญาต?",
    "options_th": [
      "แชร์รหัสผ่านผู้ลาออก",
      "โอนความเป็นเจ้าของให้ผู้ดูแลที่ได้รับอนุญาต",
      "เปิดเอกสารสาธารณะ",
      "ลบเอกสารที่แชร์ทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ทำลายการตรวจสอบรายบุคคล\nB. ถูก: รักษาการบริหารเอกสารโดยไม่ต้องคงบัญชีเดิม\nC. ผิด: ขยายสิทธิ์เกินจำเป็น\nD. ผิด: ทำให้ทีมสูญเสียข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Transfer ownership through the authorized process to a suitable custodian so approved team access can continue without keeping the former user's access active.",
        "th": "รักษาการบริหารเอกสารโดยไม่ต้องคงบัญชีเดิม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Password sharing preserves use of the departed employee's identity and weakens attribution.",
          "text_th": "ทำลายการตรวจสอบรายบุคคล"
        },
        {
          "letter": "C",
          "text_en": "Making documents public expands access beyond the authorized team.",
          "text_th": "ขยายสิทธิ์เกินจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Deleting all shared documents destroys needed business information rather than preserving controlled access.",
          "text_th": "ทำให้ทีมสูญเสียข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Transfer ownership through the authorized process to a suitable custodian so approved team access can continue without keeping the former user's access active.",
        "th": "รักษาการบริหารเอกสารโดยไม่ต้องคงบัญชีเดิม"
      }
    },
    "vocabulary": [
      {
        "en": "Custodian",
        "pronunciation_th": "คัสโทเดียน",
        "th": "ผู้ดูแล"
      }
    ],
    "thinking_guide_th": "แยกความเป็นเจ้าของทรัพยากรจากบัญชีผู้ลาออก"
  }
];

export default questions;
