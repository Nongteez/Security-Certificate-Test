/** 200 practice items: 40 prior plus 160 user-supplied Domain 5 items. Review/source metadata is kept in content/isc2-cc-2026/sources/domain-5/production. */
const questions = [
  {
    "id": 1624,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which sanitization method makes a storage device physically unusable?",
    "options": [
      "Cryptographic erase",
      "Purge",
      "Destroy",
      "Clear"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification. This does not match the specific task or property in the question.\nB. Incorrect: Purge is a media-sanitization method intended to make target data recovery infeasible using state-of-the-art laboratory techniques while potentially allowing media reuse. This does not match the specific task or property in the question.\nC. Correct: Destroy physically renders the media unusable and target data recovery infeasible under the applicable sanitization process.\nD. Incorrect: Clear uses logical sanitization against ordinary recovery through the normal device interface; its suitability depends on the media and reuse policy. This does not match the specific task or property in the question.",
    "short_explanation_en": "Destroy physically renders the media unusable and target data recovery infeasible under the applicable sanitization process.",
    "question_th": "วิธีทำให้ข้อมูลกู้คืนไม่ได้แบบใดทำให้อุปกรณ์จัดเก็บใช้ไม่ได้ทางกายภาพ?",
    "options_th": [
      "การลบกุญแจเข้ารหัส",
      "การล้างข้อมูลระดับสูง",
      "การทำลายสื่อ",
      "การล้างข้อมูล"
    ],
    "explanation_th": "A. ผิด: ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ทำให้การกู้ข้อมูลด้วยเทคนิคห้องปฏิบัติการไม่สามารถทำได้ในทางปฏิบัติ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ทำให้สื่อใช้ไม่ได้และข้อมูลกู้คืนไม่ได้ในทางปฏิบัติ จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ป้องกันการกู้ข้อมูลด้วยวิธีทั่วไปโดยใช้เทคนิคเชิงตรรกะ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Destroy physically renders the media unusable and target data recovery infeasible under the applicable sanitization process.",
        "th": "ทำให้สื่อใช้ไม่ได้และข้อมูลกู้คืนไม่ได้ในทางปฏิบัติ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification. This does not match the specific task or property in the question.",
          "text_th": "ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Purge is a media-sanitization method intended to make target data recovery infeasible using state-of-the-art laboratory techniques while potentially allowing media reuse. This does not match the specific task or property in the question.",
          "text_th": "ทำให้การกู้ข้อมูลด้วยเทคนิคห้องปฏิบัติการไม่สามารถทำได้ในทางปฏิบัติ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Clear uses logical sanitization against ordinary recovery through the normal device interface; its suitability depends on the media and reuse policy. This does not match the specific task or property in the question.",
          "text_th": "ป้องกันการกู้ข้อมูลด้วยวิธีทั่วไปโดยใช้เทคนิคเชิงตรรกะ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Destroy physically renders the media unusable and target data recovery infeasible under the applicable sanitization process.",
        "th": "Destroy = ทำลายสื่อ"
      }
    },
    "vocabulary": [
      {
        "en": "unusable",
        "th": "ใช้ไม่ได้"
      },
      {
        "en": "Destroy",
        "th": "การทำลายสื่อ"
      }
    ]
  },
  {
    "id": 1684,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which intelligence type focuses on attacker tactics and techniques?",
    "options": [
      "Tactical intelligence",
      "Technical intelligence",
      "Strategic intelligence",
      "Operational intelligence"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Tactical intelligence describes adversary tactics and techniques to support defensive understanding of how attacks are carried out.\nB. Incorrect: Technical intelligence includes specific technical indicators and artifacts such as malicious addresses or hashes. This does not match the specific task or property in the question.\nC. Incorrect: Strategic intelligence addresses longer-term threat trends and implications for organizational decision-makers. This does not match the specific task or property in the question.\nD. Incorrect: Operational intelligence concerns the context and conduct of particular threat operations or campaigns. This does not match the specific task or property in the question.",
    "short_explanation_en": "Tactical intelligence describes adversary tactics and techniques to support defensive understanding of how attacks are carried out.",
    "question_th": "ข่าวกรองประเภทใดเน้นยุทธวิธีและเทคนิคผู้โจมตี?",
    "options_th": [
      "ข่าวกรองเชิงยุทธวิธี",
      "ข่าวกรองเชิงเทคนิค",
      "ข่าวกรองเชิงกลยุทธ์",
      "ข่าวกรองเชิงปฏิบัติการ"
    ],
    "explanation_th": "A. ถูก: อธิบายวิธีปฏิบัติของผู้โจมตี จึงตรงกับโจทย์\nB. ผิด: เน้นตัวบ่งชี้เฉพาะ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: เน้นภาพรวมระยะยาว ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: เน้นแคมเปญเฉพาะ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Tactical intelligence describes adversary tactics and techniques to support defensive understanding of how attacks are carried out.",
        "th": "อธิบายวิธีปฏิบัติของผู้โจมตี จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Technical intelligence includes specific technical indicators and artifacts such as malicious addresses or hashes. This does not match the specific task or property in the question.",
          "text_th": "เน้นตัวบ่งชี้เฉพาะ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Strategic intelligence addresses longer-term threat trends and implications for organizational decision-makers. This does not match the specific task or property in the question.",
          "text_th": "เน้นภาพรวมระยะยาว ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Operational intelligence concerns the context and conduct of particular threat operations or campaigns. This does not match the specific task or property in the question.",
          "text_th": "เน้นแคมเปญเฉพาะ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Tactical intelligence describes adversary tactics and techniques to support defensive understanding of how attacks are carried out.",
        "th": "Tactical intelligence → อธิบายวิธีปฏิบัติของผู้โจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "Tactical intelligence",
        "th": "ข่าวกรองเชิงยุทธวิธี"
      },
      {
        "en": "Technical intelligence",
        "th": "ข่าวกรองเชิงเทคนิค"
      },
      {
        "en": "Strategic intelligence",
        "th": "ข่าวกรองเชิงกลยุทธ์"
      },
      {
        "en": "Operational intelligence",
        "th": "ข่าวกรองเชิงปฏิบัติการ"
      }
    ]
  },
  {
    "id": 1626,
    "dom": 5,
    "difficulty": "easy",
    "question": "Malware runs without triggering a detector. What is this?",
    "options": [
      "False negative",
      "True negative",
      "True positive",
      "False positive"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A false negative occurs when malicious activity is present but the detector does not identify it.\nB. Incorrect: A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert. This does not match the specific task or property in the question.\nC. Incorrect: A true positive correctly identifies a real malicious condition. This does not match the specific task or property in the question.\nD. Incorrect: A false positive incorrectly flags benign activity as malicious. This does not match the specific task or property in the question.",
    "short_explanation_en": "A false negative occurs when malicious activity is present but the detector does not identify it.",
    "question_th": "มัลแวร์ทำงานโดยระบบตรวจจับไม่แจ้งเตือน เรียกว่าอะไร?",
    "options_th": [
      "การพลาดตรวจจับภัย",
      "การระบุว่าไม่ใช่ภัยอย่างถูกต้อง",
      "การตรวจพบภัยจริง",
      "การแจ้งเตือนผิดว่าเป็นภัย"
    ],
    "explanation_th": "A. ถูก: ภัยจริงไม่ถูกตรวจพบ จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: กิจกรรมปกติไม่ถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ภัยจริงถูกตรวจพบอย่างถูกต้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: กิจกรรมปกติถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A false negative occurs when malicious activity is present but the detector does not identify it.",
        "th": "ภัยจริงไม่ถูกตรวจพบ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert. This does not match the specific task or property in the question.",
          "text_th": "กิจกรรมปกติไม่ถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A true positive correctly identifies a real malicious condition. This does not match the specific task or property in the question.",
          "text_th": "ภัยจริงถูกตรวจพบอย่างถูกต้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A false positive incorrectly flags benign activity as malicious. This does not match the specific task or property in the question.",
          "text_th": "กิจกรรมปกติถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A false negative occurs when malicious activity is present but the detector does not identify it.",
        "th": "False negative = ภัยหลุด"
      }
    },
    "vocabulary": [
      {
        "en": "trigger",
        "th": "กระตุ้น"
      },
      {
        "en": "False negative",
        "th": "การพลาดตรวจจับภัย"
      }
    ]
  },
  {
    "id": 1001,
    "dom": 5,
    "question": "A data owner assigns a report to the Restricted category. An analyst then adds a Restricted metadata tag to the file. Which statement correctly distinguishes these actions?",
    "options": [
      "The owner labels the data; the analyst classifies it",
      "Both actions enforce the file’s access permissions",
      "Both actions classify the report at different levels of detail",
      "The owner classifies the data; the analyst labels it"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Classification determines the category; labeling communicates the category already assigned. Option A is incorrect: This reverses assignment of the category and attachment of its indicator. Option B is incorrect: A category or tag can guide enforcement, but neither described action establishes permissions by itself. Option C is incorrect: The analyst applies the existing category indicator rather than making a second category decision.",
    "short_explanation_en": "Classification determines the category; labeling communicates the category already assigned.",
    "question_th": "เจ้าของข้อมูลจัดรายงานเป็นประเภท Restricted จากนั้นนักวิเคราะห์เพิ่มป้าย Metadata ว่า Restricted ให้ไฟล์ ข้อใดแยกสองการกระทำนี้ได้ถูกต้อง?",
    "options_th": [
      "เจ้าของติดป้าย ส่วนนักวิเคราะห์จัดประเภท",
      "ทั้งสองการกระทำบังคับสิทธิ์เข้าถึงไฟล์",
      "ทั้งสองการกระทำจัดประเภทรายงานด้วยระดับรายละเอียดต่างกัน",
      "เจ้าของจัดประเภทข้อมูล ส่วนนักวิเคราะห์ติดป้าย"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: Classification กำหนดประเภท ส่วน Labeling แสดงประเภทที่กำหนดไว้แล้ว\n- ข้อ A ไม่ถูกต้อง: ข้อนี้สลับการกำหนดประเภทกับการติดตัวบ่งชี้ประเภท\n- ข้อ B ไม่ถูกต้อง: ประเภทและป้ายอาจช่วยกำหนดการควบคุม แต่การกระทำที่ระบุไม่ได้ตั้งสิทธิ์โดยตัวมันเอง\n- ข้อ C ไม่ถูกต้อง: นักวิเคราะห์ติดตัวบ่งชี้ประเภทที่กำหนดแล้ว ไม่ได้ตัดสินประเภทอีกครั้ง",
    "explanation_detail": {
      "correct": {
        "en": "Classification determines the category; labeling communicates the category already assigned.",
        "th": "Classification กำหนดประเภท ส่วน Labeling แสดงประเภทที่กำหนดไว้แล้ว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This reverses assignment of the category and attachment of its indicator.",
          "text_th": "ข้อนี้สลับการกำหนดประเภทกับการติดตัวบ่งชี้ประเภท"
        },
        {
          "letter": "B",
          "text_en": "A category or tag can guide enforcement, but neither described action establishes permissions by itself.",
          "text_th": "ประเภทและป้ายอาจช่วยกำหนดการควบคุม แต่การกระทำที่ระบุไม่ได้ตั้งสิทธิ์โดยตัวมันเอง"
        },
        {
          "letter": "C",
          "text_en": "The analyst applies the existing category indicator rather than making a second category decision.",
          "text_th": "นักวิเคราะห์ติดตัวบ่งชี้ประเภทที่กำหนดแล้ว ไม่ได้ตัดสินประเภทอีกครั้ง"
        }
      ]
    }
  },
  {
    "id": 1689,
    "dom": 5,
    "difficulty": "easy",
    "question": "What describes an alert that correctly identifies a real attack?",
    "options": [
      "False negative",
      "True negative",
      "False positive",
      "True positive"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A false negative occurs when malicious activity is present but the detector does not identify it. This does not match the specific task or property in the question.\nB. Incorrect: A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert. This does not match the specific task or property in the question.\nC. Incorrect: A false positive incorrectly flags benign activity as malicious. This does not match the specific task or property in the question.\nD. Correct: A true positive correctly identifies a real malicious condition.",
    "short_explanation_en": "A true positive correctly identifies a real malicious condition.",
    "question_th": "การแจ้งเตือนที่ตรวจพบการโจมตีจริงเรียกว่าอะไร?",
    "options_th": [
      "ผลลบเทียม",
      "ผลลบจริง",
      "ผลบวกเทียม",
      "ผลบวกจริง"
    ],
    "explanation_th": "A. ผิด: ไม่แจ้งเตือนทั้งที่มีภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ไม่แจ้งเตือนเมื่อไม่มีภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: แจ้งเตือนทั้งที่ไม่มีภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: แจ้งเตือนเมื่อมีภัยจริง จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "A true positive correctly identifies a real malicious condition.",
        "th": "แจ้งเตือนเมื่อมีภัยจริง จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A false negative occurs when malicious activity is present but the detector does not identify it. This does not match the specific task or property in the question.",
          "text_th": "ไม่แจ้งเตือนทั้งที่มีภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert. This does not match the specific task or property in the question.",
          "text_th": "ไม่แจ้งเตือนเมื่อไม่มีภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A false positive incorrectly flags benign activity as malicious. This does not match the specific task or property in the question.",
          "text_th": "แจ้งเตือนทั้งที่ไม่มีภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A true positive correctly identifies a real malicious condition.",
        "th": "True positive → แจ้งเตือนเมื่อมีภัยจริง"
      }
    },
    "vocabulary": [
      {
        "en": "False negative",
        "th": "ผลลบเทียม"
      },
      {
        "en": "True negative",
        "th": "ผลลบจริง"
      },
      {
        "en": "False positive",
        "th": "ผลบวกเทียม"
      },
      {
        "en": "True positive",
        "th": "ผลบวกจริง"
      }
    ]
  },
  {
    "id": 1627,
    "dom": 5,
    "difficulty": "easy",
    "question": "A known malware hash is shared with analysts. What is it an example of?",
    "options": [
      "Asset inventory",
      "TTPs",
      "Secure baseline",
      "IOC"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.\nB. Incorrect: Tactics, techniques and procedures describe adversary objectives, methods and operational practices. This does not match the specific task or property in the question.\nC. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nD. Correct: An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated.",
    "short_explanation_en": "An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated.",
    "question_th": "ค่าแฮชมัลแวร์ที่รู้จักถูกแชร์ให้นักวิเคราะห์ เป็นตัวอย่างของอะไร?",
    "options_th": [
      "ทะเบียนสินทรัพย์",
      "ยุทธวิธี เทคนิค และขั้นตอน",
      "ค่ามาตรฐานความปลอดภัย",
      "ตัวบ่งชี้การถูกบุกรุก"
    ],
    "explanation_th": "A. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: อธิบายพฤติกรรมและวิธีดำเนินการของผู้โจมตี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: หลักฐานที่อาจบ่งชี้การบุกรุก เช่น ค่าแฮชมัลแวร์ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated.",
        "th": "หลักฐานที่อาจบ่งชี้การบุกรุก เช่น ค่าแฮชมัลแวร์ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Tactics, techniques and procedures describe adversary objectives, methods and operational practices. This does not match the specific task or property in the question.",
          "text_th": "อธิบายพฤติกรรมและวิธีดำเนินการของผู้โจมตี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated.",
        "th": "IOC = ร่องรอยภัย"
      }
    },
    "vocabulary": [
      {
        "en": "known",
        "th": "ที่รู้จัก"
      },
      {
        "en": "IOC",
        "th": "ตัวบ่งชี้การถูกบุกรุก"
      }
    ]
  },
  {
    "id": 1574,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A team wants all new servers to start with approved security settings. What should it use?",
    "options": [
      "Secure configuration baseline",
      "Incident contact list",
      "Data disposal certificate",
      "Threat intelligence feed"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A secure configuration baseline defines the approved initial settings for consistent server deployment.\nB. Incorrect: A contact list supports incident communication rather than defining server settings.\nC. Incorrect: A disposal certificate records a disposal action, not the configuration of new servers.\nD. Incorrect: A threat feed supplies threat information rather than an approved configuration template.",
    "short_explanation_en": "A secure configuration baseline defines the approved initial settings for consistent server deployment.",
    "question_th": "ทีมต้องการให้เซิร์ฟเวอร์ใหม่เริ่มด้วยค่าความปลอดภัยที่อนุมัติ ควรใช้อะไร?",
    "options_th": [
      "ค่ากำหนดมาตรฐานความปลอดภัย",
      "รายชื่อผู้ติดต่อเมื่อเกิดเหตุ",
      "ใบรับรองกำจัดข้อมูล",
      "แหล่งข่าวกรองภัย"
    ],
    "explanation_th": "A. ถูก: เป็นจุดอ้างอิงการตั้งค่า\nB. ผิด: ไม่กำหนดค่าระบบ\nC. ผิด: ใช้ยืนยันการกำจัด\nD. ผิด: ให้ข้อมูลภัยไม่ใช่ค่ามาตรฐาน",
    "explanation_detail": {
      "correct": {
        "en": "A secure configuration baseline defines the approved initial settings for consistent server deployment.",
        "th": "เป็นจุดอ้างอิงการตั้งค่า"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A contact list supports incident communication rather than defining server settings.",
          "text_th": "ไม่กำหนดค่าระบบ"
        },
        {
          "letter": "C",
          "text_en": "A disposal certificate records a disposal action, not the configuration of new servers.",
          "text_th": "ใช้ยืนยันการกำจัด"
        },
        {
          "letter": "D",
          "text_en": "A threat feed supplies threat information rather than an approved configuration template.",
          "text_th": "ให้ข้อมูลภัยไม่ใช่ค่ามาตรฐาน"
        }
      ],
      "exam_tip": {
        "en": "A secure configuration baseline defines the approved initial settings for consistent server deployment.",
        "th": "Secure configuration baseline = ค่ากำหนดมาตรฐานความปลอดภัย — เป็นจุดอ้างอิงการตั้งค่า"
      }
    },
    "vocabulary": [
      {
        "en": "setting",
        "th": "การตั้งค่า"
      },
      {
        "en": "baseline",
        "th": "ค่ามาตรฐานอ้างอิง"
      }
    ]
  },
  {
    "id": 1625,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An analyst ranks alerts by business impact and urgency. What is this called?",
    "options": [
      "Event correlation",
      "Prioritization",
      "Threat modeling",
      "Evidence preservation"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Correlation connects related events from multiple records or sources to understand their context. This does not match the specific task or property in the question.\nB. Correct: Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria.\nC. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nD. Incorrect: Evidence preservation protects relevant material from loss or alteration while maintaining accountable handling. This does not match the specific task or property in the question.",
    "short_explanation_en": "Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria.",
    "question_th": "นักวิเคราะห์จัดอันดับการแจ้งเตือนตามผลกระทบธุรกิจและความเร่งด่วน เรียกว่าอะไร?",
    "options_th": [
      "การเชื่อมโยงเหตุการณ์",
      "การจัดลำดับความสำคัญ",
      "การสร้างแบบจำลองภัย",
      "การรักษาหลักฐาน"
    ],
    "explanation_th": "A. ผิด: เชื่อมเหตุการณ์ที่เกี่ยวข้องจากแหล่งต่าง ๆ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: จัดลำดับการตอบสนองตามผลกระทบและความเร่งด่วน จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ป้องกันหลักฐานสูญหายหรือเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria.",
        "th": "จัดลำดับการตอบสนองตามผลกระทบและความเร่งด่วน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Correlation connects related events from multiple records or sources to understand their context. This does not match the specific task or property in the question.",
          "text_th": "เชื่อมเหตุการณ์ที่เกี่ยวข้องจากแหล่งต่าง ๆ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Evidence preservation protects relevant material from loss or alteration while maintaining accountable handling. This does not match the specific task or property in the question.",
          "text_th": "ป้องกันหลักฐานสูญหายหรือเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria.",
        "th": "Priority = อะไรก่อน"
      }
    },
    "vocabulary": [
      {
        "en": "urgency",
        "th": "ความเร่งด่วน"
      },
      {
        "en": "Prioritization",
        "th": "การจัดลำดับความสำคัญ"
      }
    ]
  },
  {
    "id": 1691,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which testing approach provides partial internal knowledge?",
    "options": [
      "White-box testing",
      "Gray-box testing",
      "Dynamic analysis",
      "Black-box testing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: White-box testing gives the authorized tester detailed internal knowledge according to the engagement. This does not match the specific task or property in the question.\nB. Correct: Gray-box testing supplies partial internal knowledge to the authorized tester.\nC. Incorrect: Dynamic analysis studies behavior while the target software executes. This does not match the specific task or property in the question.\nD. Incorrect: Black-box testing provides no internal system knowledge as specified by the assessment arrangement. This does not match the specific task or property in the question.",
    "short_explanation_en": "Gray-box testing supplies partial internal knowledge to the authorized tester.",
    "question_th": "แนวทางทดสอบใดให้ข้อมูลภายในบางส่วน?",
    "options_th": [
      "การทดสอบกล่องขาว",
      "การทดสอบกล่องเทา",
      "การวิเคราะห์แบบไดนามิก",
      "การทดสอบกล่องดำ"
    ],
    "explanation_th": "A. ผิด: ให้ข้อมูลภายในเต็มที่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ให้ข้อมูลภายในบางส่วน จึงตรงกับโจทย์\nC. ผิด: ตรวจโปรแกรมขณะทำงาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ไม่ให้ข้อมูลภายใน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Gray-box testing supplies partial internal knowledge to the authorized tester.",
        "th": "ให้ข้อมูลภายในบางส่วน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "White-box testing gives the authorized tester detailed internal knowledge according to the engagement. This does not match the specific task or property in the question.",
          "text_th": "ให้ข้อมูลภายในเต็มที่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Dynamic analysis studies behavior while the target software executes. This does not match the specific task or property in the question.",
          "text_th": "ตรวจโปรแกรมขณะทำงาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Black-box testing provides no internal system knowledge as specified by the assessment arrangement. This does not match the specific task or property in the question.",
          "text_th": "ไม่ให้ข้อมูลภายใน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Gray-box testing supplies partial internal knowledge to the authorized tester.",
        "th": "Gray-box testing → ให้ข้อมูลภายในบางส่วน"
      }
    },
    "vocabulary": [
      {
        "en": "White-box testing",
        "th": "การทดสอบกล่องขาว"
      },
      {
        "en": "Gray-box testing",
        "th": "การทดสอบกล่องเทา"
      },
      {
        "en": "Dynamic analysis",
        "th": "การวิเคราะห์แบบไดนามิก"
      },
      {
        "en": "Black-box testing",
        "th": "การทดสอบกล่องดำ"
      }
    ]
  },
  {
    "id": 1685,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which method replaces sensitive values with non-sensitive substitutes in a test database?",
    "options": [
      "Dynamic data masking",
      "Static data masking",
      "Data classification",
      "Data labeling"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Dynamic data masking changes the sensitive values shown in query results according to privileges while the stored underlying values can remain unchanged. This does not match the specific task or property in the question.\nB. Correct: Static data masking creates a persistently modified copy of data with sensitive values replaced, such as for a test database.\nC. Incorrect: Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.\nD. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
    "short_explanation_en": "Static data masking creates a persistently modified copy of data with sensitive values replaced, such as for a test database.",
    "question_th": "วิธีใดแทนค่าข้อมูลละเอียดอ่อนด้วยค่าทดแทนในฐานข้อมูลทดสอบ?",
    "options_th": [
      "การปกปิดข้อมูลแบบไดนามิก",
      "การปกปิดข้อมูลแบบคงที่",
      "การจัดชั้นข้อมูล",
      "การติดป้ายข้อมูล"
    ],
    "explanation_th": "A. ผิด: ปกปิดค่าขณะเรียกดู ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: สร้างชุดข้อมูลที่ปกปิดค่าไว้ จึงตรงกับโจทย์\nC. ผิด: กำหนดระดับความละเอียดอ่อน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ระบุระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Static data masking creates a persistently modified copy of data with sensitive values replaced, such as for a test database.",
        "th": "สร้างชุดข้อมูลที่ปกปิดค่าไว้ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Dynamic data masking changes the sensitive values shown in query results according to privileges while the stored underlying values can remain unchanged. This does not match the specific task or property in the question.",
          "text_th": "ปกปิดค่าขณะเรียกดู ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระดับความละเอียดอ่อน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "ระบุระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Static data masking creates a persistently modified copy of data with sensitive values replaced, such as for a test database.",
        "th": "Static data masking → สร้างชุดข้อมูลที่ปกปิดค่าไว้"
      }
    },
    "vocabulary": [
      {
        "en": "Dynamic data masking",
        "th": "การปกปิดข้อมูลแบบไดนามิก"
      },
      {
        "en": "Static data masking",
        "th": "การปกปิดข้อมูลแบบคงที่"
      },
      {
        "en": "Data classification",
        "th": "การจัดชั้นข้อมูล"
      },
      {
        "en": "Data labeling",
        "th": "การติดป้ายข้อมูล"
      }
    ]
  },
  {
    "id": 1002,
    "dom": 5,
    "question": "Policy defines Internal data as employee-only and Restricted data as accessible only to named project members. A draft contains both types, and policy requires mixed documents to follow the more restrictive category. How should the analyst handle the draft?",
    "options": [
      "Apply separate labels while leaving the whole file employee-accessible",
      "Apply the category covering the larger portion of the draft",
      "Apply Restricted handling to the complete draft",
      "Apply Internal handling because both parts are corporate data"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The supplied mixed-document rule requires the more restrictive category for this draft. Option A is incorrect: Labels alone do not satisfy the document-wide handling rule or limit access. Option B is incorrect: The stated rule is based on the more restrictive content, not its proportion. Option D is incorrect: Employee-wide access would exceed the named-project restriction on part of the document.",
    "short_explanation_en": "The supplied mixed-document rule requires the more restrictive category for this draft.",
    "question_th": "นโยบายกำหนดว่า Internal ใช้ได้เฉพาะพนักงาน ส่วน Restricted ใช้ได้เฉพาะสมาชิกโครงการที่ระบุชื่อ ร่างเอกสารมีทั้งสองประเภทและนโยบายให้ใช้ประเภทที่เข้มงวดกว่า นักวิเคราะห์ควรจัดการอย่างไร?",
    "options_th": [
      "ติดป้ายแต่ละส่วนโดยให้พนักงานทั้งหมดเข้าถึงไฟล์ได้",
      "ใช้ประเภทของข้อมูลที่มีสัดส่วนมากกว่าในร่าง",
      "ใช้ข้อกำหนด Restricted กับร่างทั้งหมด",
      "ใช้ข้อกำหนด Internal เพราะทั้งสองส่วนเป็นข้อมูลบริษัท"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: กฎสำหรับเอกสารผสมที่ระบุให้ใช้ประเภทที่เข้มงวดกว่าสำหรับร่างนี้\n- ข้อ A ไม่ถูกต้อง: ป้ายเพียงอย่างเดียวไม่ทำให้เป็นไปตามกฎจัดการทั้งเอกสารหรือจำกัดการเข้าถึง\n- ข้อ B ไม่ถูกต้อง: กฎที่ระบุพิจารณาเนื้อหาที่จำกัดกว่า ไม่ใช่สัดส่วนของเนื้อหา\n- ข้อ D ไม่ถูกต้อง: การให้พนักงานทั่วไปเข้าถึงเกินขอบเขตสมาชิกโครงการที่กำหนดไว้ในข้อมูลบางส่วน",
    "explanation_detail": {
      "correct": {
        "en": "The supplied mixed-document rule requires the more restrictive category for this draft.",
        "th": "กฎสำหรับเอกสารผสมที่ระบุให้ใช้ประเภทที่เข้มงวดกว่าสำหรับร่างนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Labels alone do not satisfy the document-wide handling rule or limit access.",
          "text_th": "ป้ายเพียงอย่างเดียวไม่ทำให้เป็นไปตามกฎจัดการทั้งเอกสารหรือจำกัดการเข้าถึง"
        },
        {
          "letter": "B",
          "text_en": "The stated rule is based on the more restrictive content, not its proportion.",
          "text_th": "กฎที่ระบุพิจารณาเนื้อหาที่จำกัดกว่า ไม่ใช่สัดส่วนของเนื้อหา"
        },
        {
          "letter": "D",
          "text_en": "Employee-wide access would exceed the named-project restriction on part of the document.",
          "text_th": "การให้พนักงานทั่วไปเข้าถึงเกินขอบเขตสมาชิกโครงการที่กำหนดไว้ในข้อมูลบางส่วน"
        }
      ]
    }
  },
  {
    "id": 1628,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which actor typically seeks financial gain through cybercrime?",
    "options": [
      "Nation-state actor",
      "Cybercriminal",
      "Hacktivist",
      "Negligent insider"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government. This does not match the specific task or property in the question.\nB. Correct: A cybercriminal conducts illegal cyber activity, commonly for financial benefit.\nC. Incorrect: A hacktivist conducts cyber activity motivated by a political or ideological cause. This does not match the specific task or property in the question.\nD. Incorrect: A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.",
    "short_explanation_en": "A cybercriminal conducts illegal cyber activity, commonly for financial benefit.",
    "question_th": "ผู้ก่อภัยใดมักแสวงหาผลประโยชน์ทางการเงินจากอาชญากรรมไซเบอร์?",
    "options_th": [
      "ผู้โจมตีที่รัฐสนับสนุน",
      "อาชญากรไซเบอร์",
      "นักโจมตีเพื่ออุดมการณ์",
      "บุคคลภายในที่ประมาท"
    ],
    "explanation_th": "A. ผิด: ดำเนินการเพื่อผลประโยชน์ของรัฐ เช่น การจารกรรม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: มักโจมตีเพื่อผลประโยชน์ทางการเงิน จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: มักมีแรงจูงใจทางการเมืองหรือสังคม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A cybercriminal conducts illegal cyber activity, commonly for financial benefit.",
        "th": "มักโจมตีเพื่อผลประโยชน์ทางการเงิน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government. This does not match the specific task or property in the question.",
          "text_th": "ดำเนินการเพื่อผลประโยชน์ของรัฐ เช่น การจารกรรม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A hacktivist conducts cyber activity motivated by a political or ideological cause. This does not match the specific task or property in the question.",
          "text_th": "มักมีแรงจูงใจทางการเมืองหรือสังคม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.",
          "text_th": "ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A cybercriminal conducts illegal cyber activity, commonly for financial benefit.",
        "th": "Crime = เงินเป็นแรงจูงใจทั่วไป"
      }
    },
    "vocabulary": [
      {
        "en": "financial gain",
        "th": "ผลประโยชน์ทางการเงิน"
      },
      {
        "en": "Cybercriminal",
        "th": "อาชญากรไซเบอร์"
      }
    ]
  },
  {
    "id": 1575,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A company wants authorized testers to demonstrate whether a reported weakness can be exploited. Which activity fits?",
    "options": [
      "Asset inventory review",
      "Penetration testing",
      "Backup restoration testing",
      "Data classification review"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An inventory review identifies assets and records, rather than demonstrating exploitability.\nB. Correct: Authorized penetration testing can validate whether a weakness is exploitable within the agreed scope and rules.\nC. Incorrect: Restoration testing assesses backup recovery rather than exploiting a reported weakness.\nD. Incorrect: Classification review assesses sensitivity and handling rather than exploitability.",
    "short_explanation_en": "Authorized penetration testing can validate whether a weakness is exploitable within the agreed scope and rules.",
    "question_th": "บริษัทต้องการให้ผู้ทดสอบที่ได้รับอนุญาตแสดงว่าช่องโหว่ที่รายงานใช้โจมตีได้หรือไม่ กิจกรรมใดเหมาะ?",
    "options_th": [
      "ทบทวนทะเบียนสินทรัพย์",
      "การทดสอบเจาะระบบ",
      "ทดสอบกู้คืนข้อมูลสำรอง",
      "ทบทวนการจัดชั้นข้อมูล"
    ],
    "explanation_th": "A. ผิด: ไม่ทดสอบการใช้ช่องโหว่\nB. ถูก: ตรวจสอบความเป็นไปได้ของการโจมตีภายใต้ขอบเขต\nC. ผิด: ไม่ตรวจการใช้ช่องโหว่\nD. ผิด: ไม่ทดสอบช่องโหว่",
    "explanation_detail": {
      "correct": {
        "en": "Authorized penetration testing can validate whether a weakness is exploitable within the agreed scope and rules.",
        "th": "ตรวจสอบความเป็นไปได้ของการโจมตีภายใต้ขอบเขต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An inventory review identifies assets and records, rather than demonstrating exploitability.",
          "text_th": "ไม่ทดสอบการใช้ช่องโหว่"
        },
        {
          "letter": "C",
          "text_en": "Restoration testing assesses backup recovery rather than exploiting a reported weakness.",
          "text_th": "ไม่ตรวจการใช้ช่องโหว่"
        },
        {
          "letter": "D",
          "text_en": "Classification review assesses sensitivity and handling rather than exploitability.",
          "text_th": "ไม่ทดสอบช่องโหว่"
        }
      ],
      "exam_tip": {
        "en": "Authorized penetration testing can validate whether a weakness is exploitable within the agreed scope and rules.",
        "th": "Penetration testing = การทดสอบเจาะระบบ — ตรวจสอบความเป็นไปได้ของการโจมตีภายใต้ขอบเขต"
      }
    },
    "vocabulary": [
      {
        "en": "demonstrate",
        "th": "แสดงให้เห็น"
      },
      {
        "en": "exploit",
        "th": "ใช้ประโยชน์จากช่องโหว่"
      }
    ]
  },
  {
    "id": 1629,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Alice signs a report. Which key does she use to create the signature?",
    "options": [
      "Shared secret key",
      "Public key",
      "Private key",
      "Salt"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A shared secret key is held by the authorized parties in a symmetric cryptographic scheme. This does not match the specific task or property in the question.\nB. Incorrect: A public key is the distributable member of a cryptographic key pair, used for the operations defined by its scheme. This does not match the specific task or property in the question.\nC. Correct: The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.\nD. Incorrect: A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key. This does not match the specific task or property in the question.",
    "short_explanation_en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.",
    "question_th": "Alice ลงนามรายงาน เธอใช้กุญแจใดสร้างลายมือชื่อ?",
    "options_th": [
      "กุญแจลับร่วม",
      "กุญแจสาธารณะ",
      "กุญแจส่วนตัว",
      "ค่าเกลือ"
    ],
    "explanation_th": "A. ผิด: กุญแจที่คู่สื่อสารใช้ร่วมกันในระบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: กุญแจที่เจ้าของต้องเก็บเป็นความลับ จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.",
        "th": "กุญแจที่เจ้าของต้องเก็บเป็นความลับ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A shared secret key is held by the authorized parties in a symmetric cryptographic scheme. This does not match the specific task or property in the question.",
          "text_th": "กุญแจที่คู่สื่อสารใช้ร่วมกันในระบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A public key is the distributable member of a cryptographic key pair, used for the operations defined by its scheme. This does not match the specific task or property in the question.",
          "text_th": "กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key. This does not match the specific task or property in the question.",
          "text_th": "ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.",
        "th": "Sign = ผู้ส่งใช้ Private"
      }
    },
    "vocabulary": [
      {
        "en": "sign",
        "th": "ลงนาม"
      },
      {
        "en": "Private key",
        "th": "กุญแจส่วนตัว"
      }
    ]
  },
  {
    "id": 1692,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which policy specifies how long security logs must be kept?",
    "options": [
      "Log retention policy",
      "Change management policy",
      "Alert escalation policy",
      "Access control policy"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A log retention policy defines required log-preservation periods and relevant exceptions or holds.\nB. Incorrect: A change policy governs how modifications are assessed, approved, implemented and reviewed. This does not match the specific task or property in the question.\nC. Incorrect: An escalation policy specifies when and how to notify higher or designated response authorities. This does not match the specific task or property in the question.\nD. Incorrect: An access policy defines who may perform which operations under specified conditions. This does not match the specific task or property in the question.",
    "short_explanation_en": "A log retention policy defines required log-preservation periods and relevant exceptions or holds.",
    "question_th": "นโยบายใดกำหนดระยะเวลาเก็บบันทึกความปลอดภัย?",
    "options_th": [
      "นโยบายเก็บบันทึก",
      "นโยบายจัดการการเปลี่ยนแปลง",
      "นโยบายยกระดับแจ้งเตือน",
      "นโยบายควบคุมสิทธิ์"
    ],
    "explanation_th": "A. ถูก: กำหนดระยะเวลาจัดเก็บ จึงตรงกับโจทย์\nB. ผิด: กำหนดขั้นตอนเปลี่ยนระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: กำหนดการส่งต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: กำหนดผู้เข้าถึง ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A log retention policy defines required log-preservation periods and relevant exceptions or holds.",
        "th": "กำหนดระยะเวลาจัดเก็บ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A change policy governs how modifications are assessed, approved, implemented and reviewed. This does not match the specific task or property in the question.",
          "text_th": "กำหนดขั้นตอนเปลี่ยนระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "An escalation policy specifies when and how to notify higher or designated response authorities. This does not match the specific task or property in the question.",
          "text_th": "กำหนดการส่งต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An access policy defines who may perform which operations under specified conditions. This does not match the specific task or property in the question.",
          "text_th": "กำหนดผู้เข้าถึง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A log retention policy defines required log-preservation periods and relevant exceptions or holds.",
        "th": "Log retention policy → กำหนดระยะเวลาจัดเก็บ"
      }
    },
    "vocabulary": [
      {
        "en": "Log retention policy",
        "th": "นโยบายเก็บบันทึก"
      },
      {
        "en": "Change management policy",
        "th": "นโยบายจัดการการเปลี่ยนแปลง"
      },
      {
        "en": "Alert escalation policy",
        "th": "นโยบายยกระดับแจ้งเตือน"
      },
      {
        "en": "Access control policy",
        "th": "นโยบายควบคุมสิทธิ์"
      }
    ]
  },
  {
    "id": 1686,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An attacker offers technical help in exchange for a password. What is this technique?",
    "options": [
      "Shoulder surfing",
      "Tailgating",
      "Dumpster diving",
      "Quid pro quo"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.\nB. Incorrect: Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.\nC. Incorrect: Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.\nD. Correct: Quid pro quo social engineering offers a service or benefit in exchange for information or an unsafe action.",
    "short_explanation_en": "Quid pro quo social engineering offers a service or benefit in exchange for information or an unsafe action.",
    "question_th": "ผู้โจมตีเสนอความช่วยเหลือด้านเทคนิคแลกกับรหัสผ่าน เรียกว่าอะไร?",
    "options_th": [
      "การแอบมอง",
      "การเดินตามเข้าพื้นที่",
      "การค้นถังขยะ",
      "การแลกเปลี่ยนผลประโยชน์"
    ],
    "explanation_th": "A. ผิด: สังเกตข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: เข้าพื้นที่โดยอาศัยผู้มีสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ค้นข้อมูลที่ถูกทิ้ง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: เสนอสิ่งตอบแทนแลกข้อมูลหรือการกระทำ จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Quid pro quo social engineering offers a service or benefit in exchange for information or an unsafe action.",
        "th": "เสนอสิ่งตอบแทนแลกข้อมูลหรือการกระทำ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.",
          "text_th": "สังเกตข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.",
          "text_th": "เข้าพื้นที่โดยอาศัยผู้มีสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.",
          "text_th": "ค้นข้อมูลที่ถูกทิ้ง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Quid pro quo social engineering offers a service or benefit in exchange for information or an unsafe action.",
        "th": "Quid pro quo → เสนอสิ่งตอบแทนแลกข้อมูลหรือการกระทำ"
      }
    },
    "vocabulary": [
      {
        "en": "Shoulder surfing",
        "th": "การแอบมอง"
      },
      {
        "en": "Tailgating",
        "th": "การเดินตามเข้าพื้นที่"
      },
      {
        "en": "Dumpster diving",
        "th": "การค้นถังขยะ"
      },
      {
        "en": "Quid pro quo",
        "th": "การแลกเปลี่ยนผลประโยชน์"
      }
    ]
  },
  {
    "id": 1632,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which record lists company laptops and servers?",
    "options": [
      "Secure baseline",
      "Asset inventory",
      "Audit log",
      "Threat feed"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nB. Correct: An asset inventory records organizational assets and their relevant identifying and ownership details.\nC. Incorrect: An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.\nD. Incorrect: A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
    "short_explanation_en": "An asset inventory records organizational assets and their relevant identifying and ownership details.",
    "question_th": "บันทึกใดแสดงรายการแล็ปท็อปและเซิร์ฟเวอร์ของบริษัท?",
    "options_th": [
      "ค่ามาตรฐานความปลอดภัย",
      "ทะเบียนสินทรัพย์",
      "บันทึกการตรวจสอบ",
      "แหล่งข้อมูลภัยคุกคาม"
    ],
    "explanation_th": "A. ผิด: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "An asset inventory records organizational assets and their relevant identifying and ownership details.",
        "th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
          "text_th": "บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
          "text_th": "ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "An asset inventory records organizational assets and their relevant identifying and ownership details.",
        "th": "Inventory = ทะเบียน"
      }
    },
    "vocabulary": [
      {
        "en": "list",
        "th": "รายการ"
      },
      {
        "en": "Asset inventory",
        "th": "ทะเบียนสินทรัพย์"
      }
    ]
  },
  {
    "id": 1004,
    "dom": 5,
    "question": "An approved AI service may receive support examples only after all customer identifiers are removed. An analyst masks the customer-number column, but names remain in free-text comments. What should the analyst do before submission?",
    "options": [
      "Encrypt the upload and leave the comments unchanged",
      "Submit because the structured identifier column is masked",
      "Replace the customer numbers with stable codes and submit",
      "Review the comments and remove the remaining identifiers"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The rule covers all identifiers, including free text; masking one column does not meet it. Option A is incorrect: Transport protection does not remove identifiers that the receiving service can read. Option B is incorrect: Names in comments still violate the stated condition for submitting examples. Option C is incorrect: Changing the identifier column again does not address the remaining names in free text.",
    "short_explanation_en": "The rule covers all identifiers, including free text; masking one column does not meet it.",
    "question_th": "บริการ AI ที่อนุมัติรับตัวอย่างงานสนับสนุนได้หลังลบข้อมูลระบุตัวลูกค้าทั้งหมดแล้ว นักวิเคราะห์ปกปิดคอลัมน์เลขลูกค้า แต่ยังมีชื่อในความคิดเห็นแบบ Free text ควรทำอะไรก่อนส่ง?",
    "options_th": [
      "เข้ารหัสการส่งโดยคงความคิดเห็นเดิม",
      "ส่งได้เพราะคอลัมน์ระบุตัวแบบมีโครงสร้างถูกปกปิดแล้ว",
      "แทนเลขลูกค้าด้วยรหัสคงที่แล้วส่ง",
      "ตรวจความคิดเห็นและลบข้อมูลระบุตัวที่ยังเหลือ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: กฎครอบคลุมข้อมูลระบุตัวทั้งหมดรวม Free text การปกปิดคอลัมน์เดียวจึงยังไม่พอ\n- ข้อ A ไม่ถูกต้อง: การป้องกันระหว่างส่งไม่ได้ลบข้อมูลระบุตัวที่บริการปลายทางอ่านได้\n- ข้อ B ไม่ถูกต้อง: ชื่อในความคิดเห็นยังละเมิดเงื่อนไขการส่งตัวอย่างที่ระบุ\n- ข้อ C ไม่ถูกต้อง: การแก้คอลัมน์เลขลูกค้าอีกครั้งไม่จัดการชื่อที่เหลือใน Free text",
    "explanation_detail": {
      "correct": {
        "en": "The rule covers all identifiers, including free text; masking one column does not meet it.",
        "th": "กฎครอบคลุมข้อมูลระบุตัวทั้งหมดรวม Free text การปกปิดคอลัมน์เดียวจึงยังไม่พอ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Transport protection does not remove identifiers that the receiving service can read.",
          "text_th": "การป้องกันระหว่างส่งไม่ได้ลบข้อมูลระบุตัวที่บริการปลายทางอ่านได้"
        },
        {
          "letter": "B",
          "text_en": "Names in comments still violate the stated condition for submitting examples.",
          "text_th": "ชื่อในความคิดเห็นยังละเมิดเงื่อนไขการส่งตัวอย่างที่ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Changing the identifier column again does not address the remaining names in free text.",
          "text_th": "การแก้คอลัมน์เลขลูกค้าอีกครั้งไม่จัดการชื่อที่เหลือใน Free text"
        }
      ]
    }
  },
  {
    "id": 1576,
    "dom": 5,
    "difficulty": "medium",
    "question": "A compromised account is actively accessing files. Which authorized action best limits immediate damage?",
    "options": [
      "Schedule annual awareness training",
      "Revoke its active sessions",
      "Restore yesterday's file backup",
      "Review last month's access report"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Annual training does not stop an account that is actively accessing files now.\nB. Correct: Revoking the compromised account's active sessions is an authorized containment action that limits immediate continued access; other access paths may also need revocation.\nC. Incorrect: Restoring files does not itself stop the attacker's currently active session.\nD. Incorrect: Last month's report is not an immediate control on the ongoing access.",
    "short_explanation_en": "Revoking the compromised account's active sessions is an authorized containment action that limits immediate continued access; other access paths may also need revocation.",
    "question_th": "บัญชีที่ถูกยึดกำลังเข้าถึงไฟล์ การกระทำที่ได้รับอนุญาตใดจำกัดความเสียหายทันทีได้ดีที่สุด?",
    "options_th": [
      "กำหนดอบรมประจำปี",
      "เพิกถอนเซสชันที่ใช้งานอยู่",
      "กู้ไฟล์สำรองเมื่อวาน",
      "ทบทวนรายงานการเข้าถึงเดือนก่อน"
    ],
    "explanation_th": "A. ผิด: ไม่แก้เหตุปัจจุบัน\nB. ถูก: หยุดการเข้าถึงที่กำลังเกิดขึ้น\nC. ผิด: ไม่หยุดบัญชีที่ถูกยึด\nD. ผิด: ไม่หยุดเหตุทันที",
    "explanation_detail": {
      "correct": {
        "en": "Revoking the compromised account's active sessions is an authorized containment action that limits immediate continued access; other access paths may also need revocation.",
        "th": "หยุดการเข้าถึงที่กำลังเกิดขึ้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Annual training does not stop an account that is actively accessing files now.",
          "text_th": "ไม่แก้เหตุปัจจุบัน"
        },
        {
          "letter": "C",
          "text_en": "Restoring files does not itself stop the attacker's currently active session.",
          "text_th": "ไม่หยุดบัญชีที่ถูกยึด"
        },
        {
          "letter": "D",
          "text_en": "Last month's report is not an immediate control on the ongoing access.",
          "text_th": "ไม่หยุดเหตุทันที"
        }
      ],
      "exam_tip": {
        "en": "Revoking the compromised account's active sessions is an authorized containment action that limits immediate continued access; other access paths may also need revocation.",
        "th": "Revoke its active sessions = เพิกถอนเซสชันที่ใช้งานอยู่ — หยุดการเข้าถึงที่กำลังเกิดขึ้น"
      }
    },
    "vocabulary": [
      {
        "en": "compromised",
        "th": "ถูกยึด"
      },
      {
        "en": "revoke",
        "th": "เพิกถอน"
      }
    ]
  },
  {
    "id": 1693,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which document gives step-by-step response actions for a specific incident type?",
    "options": [
      "Incident playbook",
      "Data classification policy",
      "Threat feed",
      "Asset inventory"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: An incident playbook provides detailed response guidance for a particular incident type.\nB. Incorrect: A classification policy defines how data sensitivity or handling categories are assigned. This does not match the specific task or property in the question.\nC. Incorrect: A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.\nD. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
    "short_explanation_en": "An incident playbook provides detailed response guidance for a particular incident type.",
    "question_th": "เอกสารใดให้ขั้นตอนตอบสนองต่อเหตุการณ์ประเภทเฉพาะ?",
    "options_th": [
      "คู่มือรับมือเหตุการณ์",
      "นโยบายจัดชั้นข้อมูล",
      "แหล่งข้อมูลภัย",
      "บัญชีทรัพย์สิน"
    ],
    "explanation_th": "A. ถูก: กำหนดขั้นตอนสำหรับสถานการณ์เฉพาะ จึงตรงกับโจทย์\nB. ผิด: กำหนดระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ส่งข้อมูลภัยล่าสุด ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ระบุทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "An incident playbook provides detailed response guidance for a particular incident type.",
        "th": "กำหนดขั้นตอนสำหรับสถานการณ์เฉพาะ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A classification policy defines how data sensitivity or handling categories are assigned. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
          "text_th": "ส่งข้อมูลภัยล่าสุด ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "ระบุทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "An incident playbook provides detailed response guidance for a particular incident type.",
        "th": "Incident playbook → กำหนดขั้นตอนสำหรับสถานการณ์เฉพาะ"
      }
    },
    "vocabulary": [
      {
        "en": "Incident playbook",
        "th": "คู่มือรับมือเหตุการณ์"
      },
      {
        "en": "Data classification policy",
        "th": "นโยบายจัดชั้นข้อมูล"
      },
      {
        "en": "Threat feed",
        "th": "แหล่งข้อมูลภัย"
      },
      {
        "en": "Asset inventory",
        "th": "บัญชีทรัพย์สิน"
      }
    ]
  },
  {
    "id": 1630,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An encrypted drive is retired. Its only decryption keys are securely destroyed. Which technique is used?",
    "options": [
      "Cryptographic erase",
      "Tokenization",
      "Masking",
      "Labeling"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification.\nB. Incorrect: Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.\nC. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nD. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
    "short_explanation_en": "Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification.",
    "question_th": "ไดรฟ์เข้ารหัสถูกเลิกใช้และกุญแจถอดรหัสทั้งหมดถูกทำลายอย่างปลอดภัย ใช้เทคนิคใด?",
    "options_th": [
      "การลบกุญแจเข้ารหัส",
      "การแทนข้อมูลด้วยโทเคน",
      "การปกปิดข้อมูล",
      "การติดป้ายข้อมูล"
    ],
    "explanation_th": "A. ถูก: ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification.",
        "th": "ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
          "text_th": "แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification.",
        "th": "ลบกุญแจ ไม่ใช่ซ่อนไฟล์"
      }
    },
    "vocabulary": [
      {
        "en": "decryption",
        "th": "การถอดรหัส"
      },
      {
        "en": "Cryptographic erase",
        "th": "การลบกุญแจเข้ารหัส"
      }
    ]
  },
  {
    "id": 1687,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Two servers record the same incident with different clock times. What should be improved?",
    "options": [
      "Log compression",
      "Log filtering",
      "Log retention",
      "Time synchronization"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Log compression reduces storage representation size, not clock differences or retention requirements by itself. This does not match the specific task or property in the question.\nB. Incorrect: Log filtering selects which events are displayed or processed according to criteria. This does not match the specific task or property in the question.\nC. Incorrect: Log retention governs preservation of logs for defined periods and applicable holds. This does not match the specific task or property in the question.\nD. Correct: Time synchronization aligns device clocks so event timestamps can be compared across systems.",
    "short_explanation_en": "Time synchronization aligns device clocks so event timestamps can be compared across systems.",
    "question_th": "เซิร์ฟเวอร์สองเครื่องบันทึกเหตุการณ์เดียวกันด้วยเวลานาฬิกาต่างกัน ควรปรับปรุงอะไร?",
    "options_th": [
      "การบีบอัดบันทึก",
      "การกรองบันทึก",
      "ระยะเก็บบันทึก",
      "การซิงโครไนซ์เวลา"
    ],
    "explanation_th": "A. ผิด: ลดพื้นที่จัดเก็บ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: คัดเลือกเหตุการณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: กำหนดเวลาที่เก็บบันทึก ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: ทำให้เวลาในบันทึกเทียบกันได้ จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Time synchronization aligns device clocks so event timestamps can be compared across systems.",
        "th": "ทำให้เวลาในบันทึกเทียบกันได้ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Log compression reduces storage representation size, not clock differences or retention requirements by itself. This does not match the specific task or property in the question.",
          "text_th": "ลดพื้นที่จัดเก็บ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Log filtering selects which events are displayed or processed according to criteria. This does not match the specific task or property in the question.",
          "text_th": "คัดเลือกเหตุการณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Log retention governs preservation of logs for defined periods and applicable holds. This does not match the specific task or property in the question.",
          "text_th": "กำหนดเวลาที่เก็บบันทึก ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Time synchronization aligns device clocks so event timestamps can be compared across systems.",
        "th": "Time synchronization → ทำให้เวลาในบันทึกเทียบกันได้"
      }
    },
    "vocabulary": [
      {
        "en": "Log compression",
        "th": "การบีบอัดบันทึก"
      },
      {
        "en": "Log filtering",
        "th": "การกรองบันทึก"
      },
      {
        "en": "Log retention",
        "th": "ระยะเก็บบันทึก"
      },
      {
        "en": "Time synchronization",
        "th": "การซิงโครไนซ์เวลา"
      }
    ]
  },
  {
    "id": 1633,
    "dom": 5,
    "difficulty": "easy",
    "question": "What is it called when different inputs produce the same hash?",
    "options": [
      "Hash collision",
      "Cryptographic erase",
      "Masking",
      "Tokenization"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A hash collision is the term for different inputs producing the same hash value.\nB. Incorrect: Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification. This does not match the specific task or property in the question.\nC. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nD. Incorrect: Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
    "short_explanation_en": "A hash collision is the term for different inputs producing the same hash value.",
    "question_th": "เมื่อข้อมูลนำเข้าต่างกันให้แฮชเดียวกันเรียกว่าอะไร?",
    "options_th": [
      "การชนกันของแฮช",
      "การลบกุญแจเข้ารหัส",
      "การปกปิดข้อมูล",
      "การแทนข้อมูลด้วยโทเคน"
    ],
    "explanation_th": "A. ถูก: ข้อมูลต่างกันให้ค่าแฮชเดียวกัน จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A hash collision is the term for different inputs producing the same hash value.",
        "th": "ข้อมูลต่างกันให้ค่าแฮชเดียวกัน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification. This does not match the specific task or property in the question.",
          "text_th": "ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
          "text_th": "แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A hash collision is the term for different inputs producing the same hash value.",
        "th": "Collision = ชนกัน"
      }
    },
    "vocabulary": [
      {
        "en": "input",
        "th": "ข้อมูลนำเข้า"
      },
      {
        "en": "Hash collision",
        "th": "การชนกันของแฮช"
      }
    ]
  },
  {
    "id": 1005,
    "dom": 5,
    "question": "An SSD containing confidential files will be reused internally. Policy requires a validated purge method that preserves reuse. The device supports an approved sanitize operation. Which handling plan meets the requirement?",
    "options": [
      "Delete the confidential files and perform a normal file search",
      "Run the approved operation and validate its recorded outcome",
      "Physically destroy the storage chips and document destruction",
      "Quick-format the drive and confirm the old folders are hidden"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The supported purge operation and outcome validation address both sanitization and reuse requirements. Option A is incorrect: Ordinary deletion and search do not demonstrate that the required sanitization method completed. Option C is incorrect: Destruction prevents the intended reuse, so it fails one of the stated requirements. Option D is incorrect: A missing directory listing does not establish the required purge of recoverable data.",
    "short_explanation_en": "The supported purge operation and outcome validation address both sanitization and reuse requirements.",
    "question_th": "SSD ที่มีไฟล์ลับจะนำกลับมาใช้ภายใน นโยบายกำหนดให้ใช้วิธี Purge ที่ตรวจยืนยันประสิทธิผลและยังใช้สื่อซ้ำได้ อุปกรณ์รองรับคำสั่ง Sanitize ที่อนุมัติแล้ว แผนใดตรงข้อกำหนด?",
    "options_th": [
      "ลบไฟล์ลับแล้วค้นหาไฟล์ตามปกติ",
      "เรียกคำสั่งที่อนุมัติและตรวจยืนยันประสิทธิผลจากผลที่บันทึก",
      "ทำลายชิปเก็บข้อมูลและบันทึกการทำลาย",
      "Quick format แล้วตรวจว่าไม่เห็นโฟลเดอร์เดิม"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: คำสั่ง Purge ที่รองรับพร้อมการตรวจผลตอบทั้งข้อกำหนด Sanitization และการใช้ซ้ำ\n- ข้อ A ไม่ถูกต้อง: การลบและค้นหาปกติไม่ได้พิสูจน์ว่าวิธี Sanitization ที่กำหนดเสร็จสมบูรณ์\n- ข้อ C ไม่ถูกต้อง: การทำลายทำให้ใช้สื่อซ้ำตามแผนไม่ได้ จึงไม่ตรงข้อกำหนดหนึ่งของโจทย์\n- ข้อ D ไม่ถูกต้อง: การไม่เห็นรายการโฟลเดอร์ไม่ได้ยืนยันว่า Purge ข้อมูลที่กู้คืนได้ตามที่ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "The supported purge operation and outcome validation address both sanitization and reuse requirements.",
        "th": "คำสั่ง Purge ที่รองรับพร้อมการตรวจผลตอบทั้งข้อกำหนด Sanitization และการใช้ซ้ำ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Ordinary deletion and search do not demonstrate that the required sanitization method completed.",
          "text_th": "การลบและค้นหาปกติไม่ได้พิสูจน์ว่าวิธี Sanitization ที่กำหนดเสร็จสมบูรณ์"
        },
        {
          "letter": "C",
          "text_en": "Destruction prevents the intended reuse, so it fails one of the stated requirements.",
          "text_th": "การทำลายทำให้ใช้สื่อซ้ำตามแผนไม่ได้ จึงไม่ตรงข้อกำหนดหนึ่งของโจทย์"
        },
        {
          "letter": "D",
          "text_en": "A missing directory listing does not establish the required purge of recoverable data.",
          "text_th": "การไม่เห็นรายการโฟลเดอร์ไม่ได้ยืนยันว่า Purge ข้อมูลที่กู้คืนได้ตามที่ต้องการ"
        }
      ]
    }
  },
  {
    "id": 1694,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which activity investigates why an incident occurred rather than only its symptoms?",
    "options": [
      "Alert prioritization",
      "Evidence labeling",
      "Service restoration",
      "Root cause analysis"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria. This does not match the specific task or property in the question.\nB. Incorrect: Evidence labeling identifies evidence items for controlled handling rather than investigating the underlying cause of an incident. This does not match the specific task or property in the question.\nC. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nD. Correct: Root cause analysis investigates underlying causes rather than addressing only observed symptoms.",
    "short_explanation_en": "Root cause analysis investigates underlying causes rather than addressing only observed symptoms.",
    "question_th": "กิจกรรมใดค้นหาสาเหตุที่เหตุการณ์เกิดขึ้นแทนการดูเพียงอาการ?",
    "options_th": [
      "การจัดลำดับแจ้งเตือน",
      "การติดป้ายหลักฐาน",
      "การคืนบริการ",
      "การวิเคราะห์สาเหตุราก"
    ],
    "explanation_th": "A. ผิด: จัดอันดับความเร่งด่วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ระบุข้อมูลหลักฐาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ทำให้บริการกลับมาใช้งาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: ค้นหาปัจจัยต้นเหตุ จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Root cause analysis investigates underlying causes rather than addressing only observed symptoms.",
        "th": "ค้นหาปัจจัยต้นเหตุ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria. This does not match the specific task or property in the question.",
          "text_th": "จัดอันดับความเร่งด่วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Evidence labeling identifies evidence items for controlled handling rather than investigating the underlying cause of an incident. This does not match the specific task or property in the question.",
          "text_th": "ระบุข้อมูลหลักฐาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "ทำให้บริการกลับมาใช้งาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Root cause analysis investigates underlying causes rather than addressing only observed symptoms.",
        "th": "Root cause analysis → ค้นหาปัจจัยต้นเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "Alert prioritization",
        "th": "การจัดลำดับแจ้งเตือน"
      },
      {
        "en": "Evidence labeling",
        "th": "การติดป้ายหลักฐาน"
      },
      {
        "en": "Service restoration",
        "th": "การคืนบริการ"
      },
      {
        "en": "Root cause analysis",
        "th": "การวิเคราะห์สาเหตุราก"
      }
    ]
  },
  {
    "id": 1577,
    "dom": 5,
    "difficulty": "medium",
    "question": "A device no longer receives vendor security updates. What is the main concern?",
    "options": [
      "Existing accounts automatically expire",
      "Unpatched vulnerabilities may accumulate",
      "Network performance always declines",
      "All stored data becomes unreadable"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: End of vendor support does not automatically expire existing accounts.\nB. Correct: Without vendor security updates, vulnerabilities may remain unpatched and accumulate; the actual exposure still requires assessment.\nC. Incorrect: Unsupported status does not guarantee that network performance always declines.\nD. Incorrect: End of support does not automatically make stored data unreadable.",
    "short_explanation_en": "Without vendor security updates, vulnerabilities may remain unpatched and accumulate; the actual exposure still requires assessment.",
    "question_th": "อุปกรณ์ไม่ได้รับอัปเดตความปลอดภัยจากผู้ขายแล้ว ข้อกังวลหลักคืออะไร?",
    "options_th": [
      "บัญชีเดิมหมดอายุอัตโนมัติ",
      "ช่องโหว่ที่ไม่ได้แก้อาจสะสม",
      "ประสิทธิภาพเครือข่ายลดลงเสมอ",
      "ข้อมูลทั้งหมดอ่านไม่ได้"
    ],
    "explanation_th": "A. ผิด: ไม่จำเป็นต้องเกิดขึ้น\nB. ถูก: ไม่มีแพตช์จากผู้ขายสำหรับช่องโหว่ใหม่\nC. ผิด: ไม่ใช่ผลที่รับประกัน\nD. ผิด: ไม่ใช่ผลโดยตรงของหมดการสนับสนุน",
    "explanation_detail": {
      "correct": {
        "en": "Without vendor security updates, vulnerabilities may remain unpatched and accumulate; the actual exposure still requires assessment.",
        "th": "ไม่มีแพตช์จากผู้ขายสำหรับช่องโหว่ใหม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "End of vendor support does not automatically expire existing accounts.",
          "text_th": "ไม่จำเป็นต้องเกิดขึ้น"
        },
        {
          "letter": "C",
          "text_en": "Unsupported status does not guarantee that network performance always declines.",
          "text_th": "ไม่ใช่ผลที่รับประกัน"
        },
        {
          "letter": "D",
          "text_en": "End of support does not automatically make stored data unreadable.",
          "text_th": "ไม่ใช่ผลโดยตรงของหมดการสนับสนุน"
        }
      ],
      "exam_tip": {
        "en": "Without vendor security updates, vulnerabilities may remain unpatched and accumulate; the actual exposure still requires assessment.",
        "th": "Unpatched vulnerabilities may accumulate = ช่องโหว่ที่ไม่ได้แก้อาจสะสม — ไม่มีแพตช์จากผู้ขายสำหรับช่องโหว่ใหม่"
      }
    },
    "vocabulary": [
      {
        "en": "accumulate",
        "th": "สะสม"
      },
      {
        "en": "vendor",
        "th": "ผู้ขาย"
      }
    ]
  },
  {
    "id": 1631,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An analyst links a failed login alert with a related endpoint alert. What is this activity?",
    "options": [
      "Evidence preservation",
      "Threat modeling",
      "Prioritization",
      "Event correlation"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Evidence preservation protects relevant material from loss or alteration while maintaining accountable handling. This does not match the specific task or property in the question.\nB. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nC. Incorrect: Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria. This does not match the specific task or property in the question.\nD. Correct: Correlation connects related events from multiple records or sources to understand their context.",
    "short_explanation_en": "Correlation connects related events from multiple records or sources to understand their context.",
    "question_th": "นักวิเคราะห์เชื่อมการแจ้งเตือนเข้าสู่ระบบล้มเหลวกับการแจ้งเตือนปลายทางที่เกี่ยวข้อง กิจกรรมนี้คืออะไร?",
    "options_th": [
      "การรักษาหลักฐาน",
      "การสร้างแบบจำลองภัย",
      "การจัดลำดับความสำคัญ",
      "การเชื่อมโยงเหตุการณ์"
    ],
    "explanation_th": "A. ผิด: ป้องกันหลักฐานสูญหายหรือเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: จัดลำดับการตอบสนองตามผลกระทบและความเร่งด่วน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: เชื่อมเหตุการณ์ที่เกี่ยวข้องจากแหล่งต่าง ๆ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Correlation connects related events from multiple records or sources to understand their context.",
        "th": "เชื่อมเหตุการณ์ที่เกี่ยวข้องจากแหล่งต่าง ๆ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Evidence preservation protects relevant material from loss or alteration while maintaining accountable handling. This does not match the specific task or property in the question.",
          "text_th": "ป้องกันหลักฐานสูญหายหรือเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Prioritization ranks alerts or incidents by relevant urgency, impact and response criteria. This does not match the specific task or property in the question.",
          "text_th": "จัดลำดับการตอบสนองตามผลกระทบและความเร่งด่วน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Correlation connects related events from multiple records or sources to understand their context.",
        "th": "Correlation = เชื่อมเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "link",
        "th": "เชื่อมโยง"
      },
      {
        "en": "Event correlation",
        "th": "การเชื่อมโยงเหตุการณ์"
      }
    ]
  },
  {
    "id": 1634,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which team focuses on defensive monitoring and response?",
    "options": [
      "Red Team",
      "Purple Team",
      "Asset owner",
      "Blue Team"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A red team simulates adversary behavior under explicit authorization and agreed scope. This does not match the specific task or property in the question.\nB. Incorrect: Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections. This does not match the specific task or property in the question.\nC. Incorrect: An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset. This does not match the specific task or property in the question.\nD. Correct: A blue team performs defensive monitoring, detection and response.",
    "short_explanation_en": "A blue team performs defensive monitoring, detection and response.",
    "question_th": "ทีมใดเน้นเฝ้าระวังและตอบสนองเชิงป้องกัน?",
    "options_th": [
      "ทีมแดง",
      "ทีมม่วง",
      "เจ้าของสินทรัพย์",
      "ทีมน้ำเงิน"
    ],
    "explanation_th": "A. ผิด: จำลองการโจมตีที่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ป้องกัน ตรวจจับ และตอบสนองต่อภัย จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A blue team performs defensive monitoring, detection and response.",
        "th": "ป้องกัน ตรวจจับ และตอบสนองต่อภัย จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A red team simulates adversary behavior under explicit authorization and agreed scope. This does not match the specific task or property in the question.",
          "text_th": "จำลองการโจมตีที่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections. This does not match the specific task or property in the question.",
          "text_th": "ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset. This does not match the specific task or property in the question.",
          "text_th": "รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A blue team performs defensive monitoring, detection and response.",
        "th": "Blue = ป้องกัน"
      }
    },
    "vocabulary": [
      {
        "en": "defensive",
        "th": "เชิงป้องกัน"
      },
      {
        "en": "Blue Team",
        "th": "ทีมน้ำเงิน"
      }
    ]
  },
  {
    "id": 1688,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "What should an administrator save before changing a firewall configuration to support rollback?",
    "options": [
      "Current configuration backup",
      "Asset purchase invoice",
      "Threat intelligence report",
      "User training record"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A protected backup of the current configuration provides a reference for an approved rollback if the proposed change fails.\nB. Incorrect: An invoice documents acquisition and cost rather than providing a recoverable system configuration. This does not match the specific task or property in the question.\nC. Incorrect: A threat intelligence report provides analyzed threat information rather than a backup of operational settings. This does not match the specific task or property in the question.\nD. Incorrect: A training record documents participation or completion rather than the current system configuration. This does not match the specific task or property in the question.",
    "short_explanation_en": "A protected backup of the current configuration provides a reference for an approved rollback if the proposed change fails.",
    "question_th": "ผู้ดูแลควรบันทึกอะไรก่อนเปลี่ยนค่าของไฟร์วอลล์เพื่อรองรับการย้อนกลับ?",
    "options_th": [
      "สำรองค่าปัจจุบัน",
      "ใบซื้อทรัพย์สิน",
      "รายงานข่าวกรอง",
      "บันทึกอบรม"
    ],
    "explanation_th": "A. ถูก: ใช้คืนค่าที่ใช้งานก่อนเปลี่ยน จึงตรงกับโจทย์\nB. ผิด: ระบุการซื้อไม่ใช่ค่าระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ให้ข้อมูลภัยไม่ใช่ค่าระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ระบุการอบรมไม่ใช่ค่าระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A protected backup of the current configuration provides a reference for an approved rollback if the proposed change fails.",
        "th": "ใช้คืนค่าที่ใช้งานก่อนเปลี่ยน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An invoice documents acquisition and cost rather than providing a recoverable system configuration. This does not match the specific task or property in the question.",
          "text_th": "ระบุการซื้อไม่ใช่ค่าระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A threat intelligence report provides analyzed threat information rather than a backup of operational settings. This does not match the specific task or property in the question.",
          "text_th": "ให้ข้อมูลภัยไม่ใช่ค่าระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A training record documents participation or completion rather than the current system configuration. This does not match the specific task or property in the question.",
          "text_th": "ระบุการอบรมไม่ใช่ค่าระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A protected backup of the current configuration provides a reference for an approved rollback if the proposed change fails.",
        "th": "Current configuration backup → ใช้คืนค่าที่ใช้งานก่อนเปลี่ยน"
      }
    },
    "vocabulary": [
      {
        "en": "Current configuration backup",
        "th": "สำรองค่าปัจจุบัน"
      },
      {
        "en": "Asset purchase invoice",
        "th": "ใบซื้อทรัพย์สิน"
      },
      {
        "en": "Threat intelligence report",
        "th": "รายงานข่าวกรอง"
      },
      {
        "en": "User training record",
        "th": "บันทึกอบรม"
      }
    ]
  },
  {
    "id": 1006,
    "dom": 5,
    "question": "A drive was encrypted before sensitive data was stored. Its data-encryption key is removed from the drive, but a recoverable copy remains in an escrow system. Has cryptographic erase been established?",
    "options": [
      "No; the retained key copy can still enable decryption",
      "No; cryptographic erase requires destruction of the drive itself",
      "Yes; removing the local key is sufficient for encrypted media",
      "Yes; encryption before storage makes later key retention irrelevant"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Cryptographic erase must address recoverable copies of relevant keys; the escrow copy preserves a decryption path. Option B is incorrect: Cryptographic erase depends on key sanitization, not a universal requirement to physically destroy the drive. Option C is incorrect: Local removal alone does not eliminate the recoverable escrowed copy. Option D is incorrect: Prior encryption is necessary context, but a surviving usable key can still recover plaintext.",
    "short_explanation_en": "Cryptographic erase must address recoverable copies of relevant keys; the escrow copy preserves a decryption path.",
    "question_th": "ไดรฟ์ถูกเข้ารหัสก่อนเก็บข้อมูลสำคัญ กุญแจเข้ารหัสข้อมูลถูกลบออกจากไดรฟ์ แต่ยังมีสำเนาที่กู้คืนได้ในระบบ Escrow ยืนยันว่าเกิด Cryptographic erase แล้วได้หรือไม่?",
    "options_th": [
      "ยังไม่ได้ เพราะสำเนากุญแจที่เก็บไว้ยังอาจถอดรหัสได้",
      "ยังไม่ได้ เพราะ Cryptographic erase ต้องทำลายไดรฟ์ด้วย",
      "ได้ เพราะลบกุญแจในสื่อที่เข้ารหัสแล้วก็พอ",
      "ได้ เพราะเข้ารหัสก่อนเก็บแล้วจึงไม่ต้องสนใจกุญแจที่เก็บไว้"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Cryptographic erase ต้องจัดการสำเนากุญแจที่เกี่ยวข้องซึ่งกู้คืนได้ สำเนา Escrow ยังเป็นช่องทางถอดรหัส\n- ข้อ B ไม่ถูกต้อง: Cryptographic erase อาศัยการ Sanitization กุญแจ ไม่ได้บังคับให้ทำลายไดรฟ์ทางกายภาพเสมอ\n- ข้อ C ไม่ถูกต้อง: การลบเฉพาะในไดรฟ์ไม่ได้กำจัดสำเนา Escrow ที่กู้คืนได้\n- ข้อ D ไม่ถูกต้อง: การเข้ารหัสก่อนเก็บเป็นเงื่อนไขสำคัญ แต่กุญแจที่ยังใช้ได้อาจกู้ Plaintext ได้",
    "explanation_detail": {
      "correct": {
        "en": "Cryptographic erase must address recoverable copies of relevant keys; the escrow copy preserves a decryption path.",
        "th": "Cryptographic erase ต้องจัดการสำเนากุญแจที่เกี่ยวข้องซึ่งกู้คืนได้ สำเนา Escrow ยังเป็นช่องทางถอดรหัส"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Cryptographic erase depends on key sanitization, not a universal requirement to physically destroy the drive.",
          "text_th": "Cryptographic erase อาศัยการ Sanitization กุญแจ ไม่ได้บังคับให้ทำลายไดรฟ์ทางกายภาพเสมอ"
        },
        {
          "letter": "C",
          "text_en": "Local removal alone does not eliminate the recoverable escrowed copy.",
          "text_th": "การลบเฉพาะในไดรฟ์ไม่ได้กำจัดสำเนา Escrow ที่กู้คืนได้"
        },
        {
          "letter": "D",
          "text_en": "Prior encryption is necessary context, but a surviving usable key can still recover plaintext.",
          "text_th": "การเข้ารหัสก่อนเก็บเป็นเงื่อนไขสำคัญ แต่กุญแจที่ยังใช้ได้อาจกู้ Plaintext ได้"
        }
      ]
    }
  },
  {
    "id": 1695,
    "dom": 5,
    "difficulty": "easy",
    "question": "What is the state of data being processed in memory?",
    "options": [
      "Archived data",
      "Data at rest",
      "Data in use",
      "Data in transit"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Archived data is information retained for later reference rather than a description of active processing in memory. This does not match the specific task or property in the question.\nB. Incorrect: Data at rest is information stored on media rather than actively moving across a connection. This does not match the specific task or property in the question.\nC. Correct: Data in use is information actively being processed, such as values being handled in memory.\nD. Incorrect: Data in transit is information moving between locations or systems. This does not match the specific task or property in the question.",
    "short_explanation_en": "Data in use is information actively being processed, such as values being handled in memory.",
    "question_th": "ข้อมูลที่กำลังประมวลผลในหน่วยความจำอยู่ในสถานะใด?",
    "options_th": [
      "ข้อมูลเก็บถาวร",
      "ข้อมูลขณะจัดเก็บ",
      "ข้อมูลขณะใช้งาน",
      "ข้อมูลขณะส่งผ่าน"
    ],
    "explanation_th": "A. ผิด: ข้อมูลที่เก็บเพื่ออ้างอิง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ข้อมูลที่เก็บอยู่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: ข้อมูลที่กำลังถูกประมวลผล จึงตรงกับโจทย์\nD. ผิด: ข้อมูลที่กำลังส่ง ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Data in use is information actively being processed, such as values being handled in memory.",
        "th": "ข้อมูลที่กำลังถูกประมวลผล จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Archived data is information retained for later reference rather than a description of active processing in memory. This does not match the specific task or property in the question.",
          "text_th": "ข้อมูลที่เก็บเพื่ออ้างอิง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Data at rest is information stored on media rather than actively moving across a connection. This does not match the specific task or property in the question.",
          "text_th": "ข้อมูลที่เก็บอยู่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Data in transit is information moving between locations or systems. This does not match the specific task or property in the question.",
          "text_th": "ข้อมูลที่กำลังส่ง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Data in use is information actively being processed, such as values being handled in memory.",
        "th": "Data in use → ข้อมูลที่กำลังถูกประมวลผล"
      }
    },
    "vocabulary": [
      {
        "en": "Archived data",
        "th": "ข้อมูลเก็บถาวร"
      },
      {
        "en": "Data at rest",
        "th": "ข้อมูลขณะจัดเก็บ"
      },
      {
        "en": "Data in use",
        "th": "ข้อมูลขณะใช้งาน"
      },
      {
        "en": "Data in transit",
        "th": "ข้อมูลขณะส่งผ่าน"
      }
    ]
  },
  {
    "id": 1578,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "During a readiness test, analysts investigate alerts and contain simulated threats. Which role are they performing?",
    "options": [
      "Red team",
      "Compliance audit team",
      "Procurement team",
      "Blue team"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The red team simulates adversary behavior rather than performing the described defensive monitoring and containment.\nB. Incorrect: Compliance auditors assess conformity rather than serving as the described response analysts.\nC. Incorrect: Procurement obtains goods and services rather than investigating simulated threats.\nD. Correct: Investigating alerts and containing threats are defensive blue-team activities.",
    "short_explanation_en": "Investigating alerts and containing threats are defensive blue-team activities.",
    "question_th": "ระหว่างทดสอบความพร้อม นักวิเคราะห์ตรวจสอบการแจ้งเตือนและจำกัดภัยจำลอง กำลังทำบทบาทใด?",
    "options_th": [
      "ทีมแดง",
      "ทีมตรวจการปฏิบัติตาม",
      "ทีมจัดซื้อ",
      "ทีมน้ำเงิน"
    ],
    "explanation_th": "A. ผิด: จำลองการโจมตี\nB. ผิด: เน้นประเมินข้อกำหนด\nC. ผิด: จัดซื้อทรัพยากร\nD. ถูก: ทำหน้าที่ตรวจจับและป้องกัน",
    "explanation_detail": {
      "correct": {
        "en": "Investigating alerts and containing threats are defensive blue-team activities.",
        "th": "ทำหน้าที่ตรวจจับและป้องกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The red team simulates adversary behavior rather than performing the described defensive monitoring and containment.",
          "text_th": "จำลองการโจมตี"
        },
        {
          "letter": "B",
          "text_en": "Compliance auditors assess conformity rather than serving as the described response analysts.",
          "text_th": "เน้นประเมินข้อกำหนด"
        },
        {
          "letter": "C",
          "text_en": "Procurement obtains goods and services rather than investigating simulated threats.",
          "text_th": "จัดซื้อทรัพยากร"
        }
      ],
      "exam_tip": {
        "en": "Investigating alerts and containing threats are defensive blue-team activities.",
        "th": "Blue team = ทีมน้ำเงิน — ทำหน้าที่ตรวจจับและป้องกัน"
      }
    },
    "vocabulary": [
      {
        "en": "readiness",
        "th": "ความพร้อม"
      },
      {
        "en": "contain",
        "th": "จำกัดวง"
      }
    ]
  },
  {
    "id": 1635,
    "dom": 5,
    "difficulty": "easy",
    "question": "What is added to a password before hashing to reduce precomputed attacks?",
    "options": [
      "Private key",
      "Digital signature",
      "Public key",
      "Salt"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption. This does not match the specific task or property in the question.\nB. Incorrect: A digital signature supports content integrity and signer authenticity through the applicable private-key signing and public-key verification process. This does not match the specific task or property in the question.\nC. Incorrect: A public key is the distributable member of a cryptographic key pair, used for the operations defined by its scheme. This does not match the specific task or property in the question.\nD. Correct: A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key.",
    "short_explanation_en": "A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key.",
    "question_th": "อะไรถูกเพิ่มให้รหัสผ่านก่อนแฮชเพื่อลดการโจมตีด้วยค่าที่คำนวณไว้ล่วงหน้า?",
    "options_th": [
      "กุญแจส่วนตัว",
      "ลายมือชื่อดิจิทัล",
      "กุญแจสาธารณะ",
      "ค่าเกลือ"
    ],
    "explanation_th": "A. ผิด: กุญแจที่เจ้าของต้องเก็บเป็นความลับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ใช้กุญแจส่วนตัวลงนามและกุญแจสาธารณะตรวจสอบความแท้จริงและความครบถ้วน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key.",
        "th": "ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption. This does not match the specific task or property in the question.",
          "text_th": "กุญแจที่เจ้าของต้องเก็บเป็นความลับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A digital signature supports content integrity and signer authenticity through the applicable private-key signing and public-key verification process. This does not match the specific task or property in the question.",
          "text_th": "ใช้กุญแจส่วนตัวลงนามและกุญแจสาธารณะตรวจสอบความแท้จริงและความครบถ้วน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A public key is the distributable member of a cryptographic key pair, used for the operations defined by its scheme. This does not match the specific task or property in the question.",
          "text_th": "กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key.",
        "th": "Salt ทำให้แฮชแตกต่าง"
      }
    },
    "vocabulary": [
      {
        "en": "precomputed",
        "th": "คำนวณล่วงหน้า"
      },
      {
        "en": "Salt",
        "th": "ค่าเกลือ"
      }
    ]
  },
  {
    "id": 1641,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An alert shows unauthorized transfer of customer files outside the company. Which incident use case fits?",
    "options": [
      "Brute force",
      "Configuration drift",
      "Tailgating",
      "Data exfiltration"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Brute force denotes exhaustive guessing, rather than assigning data classifications or managing asset settings. This does not match the specific task or property in the question.\nB. Incorrect: Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.\nC. Incorrect: Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.\nD. Correct: Data exfiltration is the unauthorized transfer of information outside its permitted boundary.",
    "short_explanation_en": "Data exfiltration is the unauthorized transfer of information outside its permitted boundary.",
    "question_th": "การแจ้งเตือนแสดงการส่งไฟล์ลูกค้าออกนอกบริษัทโดยไม่ได้รับอนุญาต ตรงกับกรณีเหตุใด?",
    "options_th": [
      "การเดารหัสซ้ำ ๆ",
      "การเบี่ยงเบนค่ากำหนด",
      "การเดินตามเข้าพื้นที่",
      "การนำข้อมูลออกโดยมิชอบ"
    ],
    "explanation_th": "A. ผิด: พยายามเดาข้อมูลรับรองหลายครั้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ตามผู้มีสิทธิ์เข้าพื้นที่โดยไม่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ส่งข้อมูลออกจากระบบโดยไม่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Data exfiltration is the unauthorized transfer of information outside its permitted boundary.",
        "th": "ส่งข้อมูลออกจากระบบโดยไม่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Brute force denotes exhaustive guessing, rather than assigning data classifications or managing asset settings. This does not match the specific task or property in the question.",
          "text_th": "พยายามเดาข้อมูลรับรองหลายครั้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.",
          "text_th": "ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.",
          "text_th": "ตามผู้มีสิทธิ์เข้าพื้นที่โดยไม่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Data exfiltration is the unauthorized transfer of information outside its permitted boundary.",
        "th": "Exfiltration = ข้อมูลไหลออก"
      }
    },
    "vocabulary": [
      {
        "en": "transfer",
        "th": "ส่งต่อ"
      },
      {
        "en": "Data exfiltration",
        "th": "การนำข้อมูลออกโดยมิชอบ"
      }
    ]
  },
  {
    "id": 1690,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "What should be recorded when a laptop is transferred to another department?",
    "options": [
      "New custodian and location",
      "New encryption algorithm",
      "New incident severity",
      "New threat framework"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Recording the new custodian and location maintains accountability and asset tracking after a transfer.\nB. Incorrect: Selecting a different algorithm is a cryptographic design decision rather than the custody record required for a laptop transfer. This does not match the specific task or property in the question.\nC. Incorrect: Incident severity describes response impact or urgency, not the routine transfer of an asset. This does not match the specific task or property in the question.\nD. Incorrect: A threat framework supports threat analysis rather than documenting a specific asset transfer. This does not match the specific task or property in the question.",
    "short_explanation_en": "Recording the new custodian and location maintains accountability and asset tracking after a transfer.",
    "question_th": "ควรบันทึกอะไรเมื่อย้ายแล็ปท็อปไปอีกแผนก?",
    "options_th": [
      "ผู้ดูแลและตำแหน่งใหม่",
      "อัลกอริทึมใหม่",
      "ระดับเหตุการณ์ใหม่",
      "กรอบภัยใหม่"
    ],
    "explanation_th": "A. ถูก: ทำให้ทะเบียนทรัพย์สินตรงกับความจริง จึงตรงกับโจทย์\nB. ผิด: ไม่จำเป็นเพียงเพราะย้ายแผนก ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: การโอนไม่ใช่เหตุการณ์ความปลอดภัยโดยตัวมันเอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ไม่เกี่ยวกับการโอนทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Recording the new custodian and location maintains accountability and asset tracking after a transfer.",
        "th": "ทำให้ทะเบียนทรัพย์สินตรงกับความจริง จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Selecting a different algorithm is a cryptographic design decision rather than the custody record required for a laptop transfer. This does not match the specific task or property in the question.",
          "text_th": "ไม่จำเป็นเพียงเพราะย้ายแผนก ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Incident severity describes response impact or urgency, not the routine transfer of an asset. This does not match the specific task or property in the question.",
          "text_th": "การโอนไม่ใช่เหตุการณ์ความปลอดภัยโดยตัวมันเอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A threat framework supports threat analysis rather than documenting a specific asset transfer. This does not match the specific task or property in the question.",
          "text_th": "ไม่เกี่ยวกับการโอนทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Recording the new custodian and location maintains accountability and asset tracking after a transfer.",
        "th": "New custodian and location → ทำให้ทะเบียนทรัพย์สินตรงกับความจริง"
      }
    },
    "vocabulary": [
      {
        "en": "New custodian and location",
        "th": "ผู้ดูแลและตำแหน่งใหม่"
      },
      {
        "en": "New encryption algorithm",
        "th": "อัลกอริทึมใหม่"
      },
      {
        "en": "New incident severity",
        "th": "ระดับเหตุการณ์ใหม่"
      },
      {
        "en": "New threat framework",
        "th": "กรอบภัยใหม่"
      }
    ]
  },
  {
    "id": 1697,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which system provides a standardized vulnerability severity score?",
    "options": [
      "STRIDE",
      "SIEM",
      "CVE",
      "CVSS"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.\nB. Incorrect: A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review. This does not match the specific task or property in the question.\nC. Incorrect: A CVE identifier names a publicly cataloged vulnerability; it is not a severity score or proof of exploitation. This does not match the specific task or property in the question.\nD. Correct: CVSS provides standardized vulnerability severity assessments; it does not by itself determine the organization's overall risk.",
    "short_explanation_en": "CVSS provides standardized vulnerability severity assessments; it does not by itself determine the organization's overall risk.",
    "question_th": "ระบบใดให้คะแนนความรุนแรงช่องโหว่แบบมาตรฐาน?",
    "options_th": [
      "กรอบจัดประเภทภัย",
      "ระบบจัดการเหตุการณ์",
      "รหัสช่องโหว่",
      "ระบบคะแนนช่องโหว่"
    ],
    "explanation_th": "A. ผิด: จำแนกประเภทภัยในการออกแบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: รวบรวมและวิเคราะห์บันทึก ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ระบุช่องโหว่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: ให้คะแนนความรุนแรงตามเกณฑ์ จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "CVSS provides standardized vulnerability severity assessments; it does not by itself determine the organization's overall risk.",
        "th": "ให้คะแนนความรุนแรงตามเกณฑ์ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.",
          "text_th": "จำแนกประเภทภัยในการออกแบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review. This does not match the specific task or property in the question.",
          "text_th": "รวบรวมและวิเคราะห์บันทึก ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A CVE identifier names a publicly cataloged vulnerability; it is not a severity score or proof of exploitation. This does not match the specific task or property in the question.",
          "text_th": "ระบุช่องโหว่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "CVSS provides standardized vulnerability severity assessments; it does not by itself determine the organization's overall risk.",
        "th": "CVSS → ให้คะแนนความรุนแรงตามเกณฑ์"
      }
    },
    "vocabulary": [
      {
        "en": "STRIDE",
        "th": "กรอบจัดประเภทภัย"
      },
      {
        "en": "SIEM",
        "th": "ระบบจัดการเหตุการณ์"
      },
      {
        "en": "CVE",
        "th": "รหัสช่องโหว่"
      },
      {
        "en": "CVSS",
        "th": "ระบบคะแนนช่องโหว่"
      }
    ]
  },
  {
    "id": 1007,
    "dom": 5,
    "question": "A sender must encrypt a short message so only the intended recipient can decrypt it using a public-key encryption scheme. Which key should the sender use to encrypt the message?",
    "options": [
      "The recipient’s private decryption key",
      "The recipient’s public encryption key",
      "The sender’s private signing key",
      "The sender’s public encryption key"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The matching recipient private key performs decryption and remains protected by the recipient. Option A is incorrect: The sender should not obtain the recipient’s secret private key to encrypt this message. Option C is incorrect: Signing supports verification of origin and integrity; it does not provide recipient-only message confidentiality. Option D is incorrect: That key would protect content for the sender’s private key, rather than the intended recipient’s key.",
    "short_explanation_en": "The matching recipient private key performs decryption and remains protected by the recipient.",
    "question_th": "ผู้ส่งต้องเข้ารหัสข้อความสั้นด้วย Public-key encryption เพื่อให้ผู้รับที่ตั้งใจไว้เท่านั้นถอดรหัสได้ ผู้ส่งควรใช้กุญแจใดเข้ารหัส?",
    "options_th": [
      "Private decryption key ของผู้รับ",
      "Public encryption key ของผู้รับ",
      "Private signing key ของผู้ส่ง",
      "Public encryption key ของผู้ส่ง"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Private Key ที่สอดคล้องกันของผู้รับใช้ถอดรหัสและต้องได้รับการป้องกันโดยผู้รับ\n- ข้อ A ไม่ถูกต้อง: ผู้ส่งไม่ควรขอ Private Key ลับของผู้รับเพื่อเข้ารหัสข้อความนี้\n- ข้อ C ไม่ถูกต้อง: การลงนามช่วยตรวจที่มาและ Integrity ไม่ได้ทำให้มีเพียงผู้รับเท่านั้นที่อ่านข้อความได้\n- ข้อ D ไม่ถูกต้อง: กุญแจนี้ปกป้องข้อความสำหรับ Private Key ของผู้ส่ง แทนที่จะเป็นของผู้รับที่ตั้งใจไว้",
    "explanation_detail": {
      "correct": {
        "en": "The matching recipient private key performs decryption and remains protected by the recipient.",
        "th": "Private Key ที่สอดคล้องกันของผู้รับใช้ถอดรหัสและต้องได้รับการป้องกันโดยผู้รับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The sender should not obtain the recipient’s secret private key to encrypt this message.",
          "text_th": "ผู้ส่งไม่ควรขอ Private Key ลับของผู้รับเพื่อเข้ารหัสข้อความนี้"
        },
        {
          "letter": "C",
          "text_en": "Signing supports verification of origin and integrity; it does not provide recipient-only message confidentiality.",
          "text_th": "การลงนามช่วยตรวจที่มาและ Integrity ไม่ได้ทำให้มีเพียงผู้รับเท่านั้นที่อ่านข้อความได้"
        },
        {
          "letter": "D",
          "text_en": "That key would protect content for the sender’s private key, rather than the intended recipient’s key.",
          "text_th": "กุญแจนี้ปกป้องข้อความสำหรับ Private Key ของผู้ส่ง แทนที่จะเป็นของผู้รับที่ตั้งใจไว้"
        }
      ]
    }
  },
  {
    "id": 1579,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An employee steals customer records to sell them. Which motivation best fits?",
    "options": [
      "Financial gain",
      "Competitive research",
      "Political activism",
      "Personal revenge"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Selling stolen records indicates a financial-gain motivation.\nB. Incorrect: The stated purpose is selling data, not gathering information primarily for competitive research.\nC. Incorrect: No political cause is stated in the scenario.\nD. Incorrect: No revenge motive is stated; the question explicitly describes selling records.",
    "short_explanation_en": "Selling stolen records indicates a financial-gain motivation.",
    "question_th": "พนักงานขโมยข้อมูลลูกค้าเพื่อขาย แรงจูงใจใดตรงที่สุด?",
    "options_th": [
      "ผลประโยชน์ทางการเงิน",
      "การวิจัยเพื่อการแข่งขัน",
      "การเคลื่อนไหวทางการเมือง",
      "การแก้แค้นส่วนตัว"
    ],
    "explanation_th": "A. ถูก: การขายมีเป้าหมายเป็นเงิน\nB. ผิด: ไม่ได้ระบุคู่แข่ง\nC. ผิด: ไม่มีหลักฐานเป้าหมายทางการเมือง\nD. ผิด: ไม่มีหลักฐานการแก้แค้น",
    "explanation_detail": {
      "correct": {
        "en": "Selling stolen records indicates a financial-gain motivation.",
        "th": "การขายมีเป้าหมายเป็นเงิน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The stated purpose is selling data, not gathering information primarily for competitive research.",
          "text_th": "ไม่ได้ระบุคู่แข่ง"
        },
        {
          "letter": "C",
          "text_en": "No political cause is stated in the scenario.",
          "text_th": "ไม่มีหลักฐานเป้าหมายทางการเมือง"
        },
        {
          "letter": "D",
          "text_en": "No revenge motive is stated; the question explicitly describes selling records.",
          "text_th": "ไม่มีหลักฐานการแก้แค้น"
        }
      ],
      "exam_tip": {
        "en": "Selling stolen records indicates a financial-gain motivation.",
        "th": "Financial gain = ผลประโยชน์ทางการเงิน — การขายมีเป้าหมายเป็นเงิน"
      }
    },
    "vocabulary": [
      {
        "en": "steal",
        "th": "ขโมย"
      },
      {
        "en": "gain",
        "th": "ผลประโยชน์"
      }
    ]
  },
  {
    "id": 1636,
    "dom": 5,
    "difficulty": "easy",
    "question": "A normal login is incorrectly flagged as malicious. What is this?",
    "options": [
      "False positive",
      "True negative",
      "False negative",
      "True positive"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A false positive incorrectly flags benign activity as malicious.\nB. Incorrect: A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert. This does not match the specific task or property in the question.\nC. Incorrect: A false negative occurs when malicious activity is present but the detector does not identify it. This does not match the specific task or property in the question.\nD. Incorrect: A true positive correctly identifies a real malicious condition. This does not match the specific task or property in the question.",
    "short_explanation_en": "A false positive incorrectly flags benign activity as malicious.",
    "question_th": "การเข้าสู่ระบบปกติถูกแจ้งเตือนผิดว่าเป็นภัย เรียกว่าอะไร?",
    "options_th": [
      "การแจ้งเตือนผิดว่าเป็นภัย",
      "การระบุว่าไม่ใช่ภัยอย่างถูกต้อง",
      "การพลาดตรวจจับภัย",
      "การตรวจพบภัยจริง"
    ],
    "explanation_th": "A. ถูก: กิจกรรมปกติถูกระบุว่าเป็นภัย จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: กิจกรรมปกติไม่ถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ภัยจริงไม่ถูกตรวจพบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ภัยจริงถูกตรวจพบอย่างถูกต้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A false positive incorrectly flags benign activity as malicious.",
        "th": "กิจกรรมปกติถูกระบุว่าเป็นภัย จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert. This does not match the specific task or property in the question.",
          "text_th": "กิจกรรมปกติไม่ถูกระบุว่าเป็นภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A false negative occurs when malicious activity is present but the detector does not identify it. This does not match the specific task or property in the question.",
          "text_th": "ภัยจริงไม่ถูกตรวจพบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A true positive correctly identifies a real malicious condition. This does not match the specific task or property in the question.",
          "text_th": "ภัยจริงถูกตรวจพบอย่างถูกต้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A false positive incorrectly flags benign activity as malicious.",
        "th": "Positive คือระบบแจ้งภัย"
      }
    },
    "vocabulary": [
      {
        "en": "flagged",
        "th": "ถูกระบุ"
      },
      {
        "en": "False positive",
        "th": "การแจ้งเตือนผิดว่าเป็นภัย"
      }
    ]
  },
  {
    "id": 1642,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A caller invents a story about an urgent audit to obtain confidential records. Which technique focuses on the fabricated story?",
    "options": [
      "Shoulder surfing",
      "Pretexting",
      "Dumpster diving",
      "Baiting"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.\nB. Correct: Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action.\nC. Incorrect: Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.\nD. Incorrect: Baiting offers an enticing item or reward to induce an unsafe interaction. This does not match the specific task or property in the question.",
    "short_explanation_en": "Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action.",
    "question_th": "ผู้โทรสร้างเรื่องการตรวจสอบเร่งด่วนเพื่อขอบันทึกลับ เทคนิคใดเน้นเรื่องราวที่แต่งขึ้น?",
    "options_th": [
      "การแอบมองข้อมูล",
      "การสร้างเรื่องหลอก",
      "การค้นข้อมูลจากขยะ",
      "การใช้สิ่งล่อใจ"
    ],
    "explanation_th": "A. ผิด: สังเกตหน้าจอหรือการป้อนข้อมูลของผู้อื่น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: สร้างเรื่องราวเท็จเพื่อให้เหยื่อเชื่อและทำตาม จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ค้นหาข้อมูลจากสิ่งที่ถูกทิ้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ใช้สิ่งที่น่าสนใจล่อให้เหยื่อดำเนินการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action.",
        "th": "สร้างเรื่องราวเท็จเพื่อให้เหยื่อเชื่อและทำตาม จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.",
          "text_th": "สังเกตหน้าจอหรือการป้อนข้อมูลของผู้อื่น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.",
          "text_th": "ค้นหาข้อมูลจากสิ่งที่ถูกทิ้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Baiting offers an enticing item or reward to induce an unsafe interaction. This does not match the specific task or property in the question.",
          "text_th": "ใช้สิ่งที่น่าสนใจล่อให้เหยื่อดำเนินการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action.",
        "th": "Pretext = เรื่องอ้าง"
      }
    },
    "vocabulary": [
      {
        "en": "fabricated",
        "th": "แต่งขึ้น"
      },
      {
        "en": "Pretexting",
        "th": "การสร้างเรื่องหลอก"
      }
    ]
  },
  {
    "id": 1698,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which technique searches discarded documents for sensitive information?",
    "options": [
      "Shoulder surfing",
      "Impersonation",
      "Vishing",
      "Dumpster diving"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.\nB. Incorrect: Impersonation presents a false identity to obtain trust or access. This does not match the specific task or property in the question.\nC. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.\nD. Correct: Dumpster diving seeks sensitive information in discarded material.",
    "short_explanation_en": "Dumpster diving seeks sensitive information in discarded material.",
    "question_th": "เทคนิคใดค้นเอกสารที่ถูกทิ้งเพื่อหาข้อมูลละเอียดอ่อน?",
    "options_th": [
      "การแอบมอง",
      "การแอบอ้างตัวตน",
      "ฟิชชิงทางเสียง",
      "การค้นถังขยะ"
    ],
    "explanation_th": "A. ผิด: สังเกตข้อมูลที่ผู้อื่นใช้งาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: แสดงตนเป็นผู้อื่น ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: หลอกผ่านเสียง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: ค้นข้อมูลจากสิ่งที่ถูกทิ้ง จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Dumpster diving seeks sensitive information in discarded material.",
        "th": "ค้นข้อมูลจากสิ่งที่ถูกทิ้ง จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.",
          "text_th": "สังเกตข้อมูลที่ผู้อื่นใช้งาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Impersonation presents a false identity to obtain trust or access. This does not match the specific task or property in the question.",
          "text_th": "แสดงตนเป็นผู้อื่น ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกผ่านเสียง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Dumpster diving seeks sensitive information in discarded material.",
        "th": "Dumpster diving → ค้นข้อมูลจากสิ่งที่ถูกทิ้ง"
      }
    },
    "vocabulary": [
      {
        "en": "Shoulder surfing",
        "th": "การแอบมอง"
      },
      {
        "en": "Impersonation",
        "th": "การแอบอ้างตัวตน"
      },
      {
        "en": "Vishing",
        "th": "ฟิชชิงทางเสียง"
      },
      {
        "en": "Dumpster diving",
        "th": "การค้นถังขยะ"
      }
    ]
  },
  {
    "id": 1696,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which device protects a private key by keeping it in dedicated tamper-resistant cryptographic hardware?",
    "options": [
      "Password hashing",
      "Hardware security module",
      "Data masking",
      "Certificate revocation"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Password hashing stores a derived representation for password verification rather than storing the plaintext password. This does not match the specific task or property in the question.\nB. Correct: A hardware security module provides dedicated protected cryptographic processing and key storage; it does not eliminate all operational risks.\nC. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nD. Incorrect: Certificate revocation withdraws reliance on a certificate before its normal expiry under the applicable validation process. This does not match the specific task or property in the question.",
    "short_explanation_en": "A hardware security module provides dedicated protected cryptographic processing and key storage; it does not eliminate all operational risks.",
    "question_th": "อุปกรณ์ใดปกป้องกุญแจส่วนตัวโดยเก็บไว้ในฮาร์ดแวร์เข้ารหัสเฉพาะทางที่ทนต่อการงัดแงะ?",
    "options_th": [
      "การแฮชรหัสผ่าน",
      "โมดูลความปลอดภัยฮาร์ดแวร์",
      "การปกปิดข้อมูล",
      "การเพิกถอนใบรับรอง"
    ],
    "explanation_th": "A. ผิด: สร้างค่าตรวจสอบรหัสผ่าน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: จัดเก็บและใช้งานกุญแจในขอบเขตฮาร์ดแวร์ที่ได้รับการป้องกัน จึงตรงกับโจทย์\nC. ผิด: ซ่อนค่าข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ยกเลิกความน่าเชื่อถือของใบรับรอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A hardware security module provides dedicated protected cryptographic processing and key storage; it does not eliminate all operational risks.",
        "th": "จัดเก็บและใช้งานกุญแจในขอบเขตฮาร์ดแวร์ที่ได้รับการป้องกัน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Password hashing stores a derived representation for password verification rather than storing the plaintext password. This does not match the specific task or property in the question.",
          "text_th": "สร้างค่าตรวจสอบรหัสผ่าน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Certificate revocation withdraws reliance on a certificate before its normal expiry under the applicable validation process. This does not match the specific task or property in the question.",
          "text_th": "ยกเลิกความน่าเชื่อถือของใบรับรอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A hardware security module provides dedicated protected cryptographic processing and key storage; it does not eliminate all operational risks.",
        "th": "Hardware security module → จัดเก็บและใช้งานกุญแจในขอบเขตฮาร์ดแวร์ที่ได้รับการป้องกัน"
      }
    },
    "vocabulary": [
      {
        "en": "Password hashing",
        "th": "การแฮชรหัสผ่าน"
      },
      {
        "en": "Hardware security module",
        "th": "โมดูลความปลอดภัยฮาร์ดแวร์"
      },
      {
        "en": "Data masking",
        "th": "การปกปิดข้อมูล"
      },
      {
        "en": "Certificate revocation",
        "th": "การเพิกถอนใบรับรอง"
      }
    ]
  },
  {
    "id": 1008,
    "dom": 5,
    "question": "An analyst compares a downloaded file with a SHA-256 digest obtained through the publisher’s authenticated channel. The digests differ. Which conclusion is supported by this evidence alone?",
    "options": [
      "SHA-256 has produced a collision for these two files",
      "The downloaded file does not match the referenced content",
      "The publisher’s private signing key has been compromised",
      "The file was deliberately modified by an external attacker"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. A trusted-reference mismatch establishes a content difference, but not its cause or the actor responsible. Option A is incorrect: A collision would involve equal digests for different inputs; this observation is unequal digests. Option C is incorrect: The comparison does not establish any compromise of a signing key. Option D is incorrect: Mismatch alone does not distinguish malicious modification from corruption or a different version.",
    "short_explanation_en": "A trusted-reference mismatch establishes a content difference, but not its cause or the actor responsible.",
    "question_th": "นักวิเคราะห์เปรียบเทียบไฟล์ที่ดาวน์โหลดกับ SHA-256 digest ที่ได้รับผ่านช่องทางยืนยันตัวตนของผู้เผยแพร่ ค่า Digest ไม่ตรงกัน หลักฐานนี้เพียงอย่างเดียวสนับสนุนข้อสรุปใด?",
    "options_th": [
      "SHA-256 เกิด Collision สำหรับไฟล์สองชุดนี้",
      "ไฟล์ที่ดาวน์โหลดไม่ตรงกับเนื้อหาที่ใช้อ้างอิง",
      "Private signing key ของผู้เผยแพร่ถูกยึดครองแล้ว",
      "ผู้โจมตีภายนอกจงใจแก้ไขไฟล์"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ค่าที่ไม่ตรงกับแหล่งอ้างอิงที่เชื่อถือได้บอกว่าเนื้อหาต่างกัน แต่ยังไม่บอกสาเหตุหรือผู้กระทำ\n- ข้อ A ไม่ถูกต้อง: Collision คือข้อมูลต่างกันให้ Digest เท่ากัน แต่สิ่งที่พบคือ Digest ไม่เท่ากัน\n- ข้อ C ไม่ถูกต้อง: การเปรียบเทียบนี้ไม่ได้พิสูจน์ว่า Signing Key ถูกยึดครอง\n- ข้อ D ไม่ถูกต้อง: ค่าไม่ตรงกันอย่างเดียวแยกการแก้ไขโดยเจตนาร้ายออกจากความเสียหายหรือคนละเวอร์ชันไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "A trusted-reference mismatch establishes a content difference, but not its cause or the actor responsible.",
        "th": "ค่าที่ไม่ตรงกับแหล่งอ้างอิงที่เชื่อถือได้บอกว่าเนื้อหาต่างกัน แต่ยังไม่บอกสาเหตุหรือผู้กระทำ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A collision would involve equal digests for different inputs; this observation is unequal digests.",
          "text_th": "Collision คือข้อมูลต่างกันให้ Digest เท่ากัน แต่สิ่งที่พบคือ Digest ไม่เท่ากัน"
        },
        {
          "letter": "C",
          "text_en": "The comparison does not establish any compromise of a signing key.",
          "text_th": "การเปรียบเทียบนี้ไม่ได้พิสูจน์ว่า Signing Key ถูกยึดครอง"
        },
        {
          "letter": "D",
          "text_en": "Mismatch alone does not distinguish malicious modification from corruption or a different version.",
          "text_th": "ค่าไม่ตรงกันอย่างเดียวแยกการแก้ไขโดยเจตนาร้ายออกจากความเสียหายหรือคนละเวอร์ชันไม่ได้"
        }
      ]
    }
  },
  {
    "id": 1637,
    "dom": 5,
    "difficulty": "easy",
    "question": "An employee accidentally exposes confidential files. Which actor type fits?",
    "options": [
      "Hacktivist",
      "Negligent insider",
      "Malicious insider",
      "Nation-state actor"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A hacktivist conducts cyber activity motivated by a political or ideological cause. This does not match the specific task or property in the question.\nB. Correct: A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent.\nC. Incorrect: A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit. This does not match the specific task or property in the question.\nD. Incorrect: A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government. This does not match the specific task or property in the question.",
    "short_explanation_en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent.",
    "question_th": "พนักงานเปิดเผยไฟล์ลับโดยไม่ตั้งใจ ผู้ก่อภัยประเภทใดตรงที่สุด?",
    "options_th": [
      "นักโจมตีเพื่ออุดมการณ์",
      "บุคคลภายในที่ประมาท",
      "บุคคลภายในที่ประสงค์ร้าย",
      "ผู้โจมตีที่รัฐสนับสนุน"
    ],
    "explanation_th": "A. ผิด: มักมีแรงจูงใจทางการเมืองหรือสังคม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: จงใจใช้สิทธิ์หรือความรู้ภายในก่อความเสียหาย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ดำเนินการเพื่อผลประโยชน์ของรัฐ เช่น การจารกรรม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent.",
        "th": "ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A hacktivist conducts cyber activity motivated by a political or ideological cause. This does not match the specific task or property in the question.",
          "text_th": "มักมีแรงจูงใจทางการเมืองหรือสังคม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit. This does not match the specific task or property in the question.",
          "text_th": "จงใจใช้สิทธิ์หรือความรู้ภายในก่อความเสียหาย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government. This does not match the specific task or property in the question.",
          "text_th": "ดำเนินการเพื่อผลประโยชน์ของรัฐ เช่น การจารกรรม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent.",
        "th": "Negligent = ประมาท"
      }
    },
    "vocabulary": [
      {
        "en": "accidentally",
        "th": "โดยไม่ตั้งใจ"
      },
      {
        "en": "Negligent insider",
        "th": "บุคคลภายในที่ประมาท"
      }
    ]
  },
  {
    "id": 1580,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A company receives new laptops. What helps track them throughout their lifecycle?",
    "options": [
      "Create one shared login",
      "Record only the purchase price",
      "Wait until devices are retired",
      "Record unique identifiers and owners"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: One shared login does not uniquely identify each device or assign its accountable owner.\nB. Incorrect: Purchase price alone is insufficient to track a device's identity, custody and lifecycle.\nC. Incorrect: Waiting until retirement loses the opportunity to track ownership and movement during use.\nD. Correct: Record unique asset identifiers and accountable owners so the laptops can be tracked throughout their lifecycle.",
    "short_explanation_en": "Record unique asset identifiers and accountable owners so the laptops can be tracked throughout their lifecycle.",
    "question_th": "บริษัทได้รับแล็ปท็อปใหม่ สิ่งใดช่วยติดตามตลอดวงจรชีวิต?",
    "options_th": [
      "สร้างบัญชีร่วมหนึ่งบัญชี",
      "บันทึกเฉพาะราคาซื้อ",
      "รอจนเลิกใช้อุปกรณ์",
      "บันทึกรหัสเฉพาะและเจ้าของ"
    ],
    "explanation_th": "A. ผิด: ไม่ช่วยติดตามสินทรัพย์\nB. ผิด: ไม่พอระบุแต่ละเครื่อง\nC. ผิด: ขาดข้อมูลระหว่างใช้งาน\nD. ถูก: ทำให้ติดตามความรับผิดชอบได้",
    "explanation_detail": {
      "correct": {
        "en": "Record unique asset identifiers and accountable owners so the laptops can be tracked throughout their lifecycle.",
        "th": "ทำให้ติดตามความรับผิดชอบได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "One shared login does not uniquely identify each device or assign its accountable owner.",
          "text_th": "ไม่ช่วยติดตามสินทรัพย์"
        },
        {
          "letter": "B",
          "text_en": "Purchase price alone is insufficient to track a device's identity, custody and lifecycle.",
          "text_th": "ไม่พอระบุแต่ละเครื่อง"
        },
        {
          "letter": "C",
          "text_en": "Waiting until retirement loses the opportunity to track ownership and movement during use.",
          "text_th": "ขาดข้อมูลระหว่างใช้งาน"
        }
      ],
      "exam_tip": {
        "en": "Record unique asset identifiers and accountable owners so the laptops can be tracked throughout their lifecycle.",
        "th": "Record unique identifiers and owners = บันทึกรหัสเฉพาะและเจ้าของ — ทำให้ติดตามความรับผิดชอบได้"
      }
    },
    "vocabulary": [
      {
        "en": "throughout",
        "th": "ตลอด"
      },
      {
        "en": "identifier",
        "th": "ตัวระบุ"
      }
    ]
  },
  {
    "id": 1645,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A clean system is restored and checked before returning to service. Which phase is this?",
    "options": [
      "Recovery",
      "Eradication",
      "Detection and analysis",
      "Containment"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Recovery restores and validates services or systems for an appropriate return to operation.\nB. Incorrect: Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.\nC. Incorrect: Detection and analysis identifies suspicious activity and evaluates evidence to determine whether an incident has occurred. This does not match the specific task or property in the question.\nD. Incorrect: Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
    "short_explanation_en": "Recovery restores and validates services or systems for an appropriate return to operation.",
    "question_th": "ระบบสะอาดถูกกู้คืนและตรวจสอบก่อนกลับมาให้บริการ เป็นขั้นตอนใด?",
    "options_th": [
      "การกู้คืน",
      "การกำจัดภัย",
      "การตรวจจับและวิเคราะห์",
      "การจำกัดวง"
    ],
    "explanation_th": "A. ถูก: นำระบบกลับมาใช้งานอย่างปลอดภัย จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ตรวจสอบและประเมินเหตุที่สงสัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Recovery restores and validates services or systems for an appropriate return to operation.",
        "th": "นำระบบกลับมาใช้งานอย่างปลอดภัย จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.",
          "text_th": "กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Detection and analysis identifies suspicious activity and evaluates evidence to determine whether an incident has occurred. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบและประเมินเหตุที่สงสัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
          "text_th": "จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Recovery restores and validates services or systems for an appropriate return to operation.",
        "th": "Recovery = กลับมาใช้งาน"
      }
    },
    "vocabulary": [
      {
        "en": "restore",
        "th": "กู้คืน"
      },
      {
        "en": "Recovery",
        "th": "การกู้คืน"
      }
    ]
  },
  {
    "id": 1700,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which activity identifies improvements after an incident has ended?",
    "options": [
      "Lessons learned review",
      "Initial triage",
      "Detection",
      "Containment"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A lessons-learned review examines completed response work to identify improvements and update practices.\nB. Incorrect: Initial triage validates and categorizes incoming information to guide the response. This does not match the specific task or property in the question.\nC. Incorrect: Detection identifies suspicious or relevant activity rather than conducting the post-incident improvement review. This does not match the specific task or property in the question.\nD. Incorrect: Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
    "short_explanation_en": "A lessons-learned review examines completed response work to identify improvements and update practices.",
    "question_th": "กิจกรรมใดระบุสิ่งที่ต้องปรับปรุงหลังเหตุการณ์สิ้นสุด?",
    "options_th": [
      "การทบทวนบทเรียน",
      "การคัดกรองเบื้องต้น",
      "การตรวจจับ",
      "การจำกัดวง"
    ],
    "explanation_th": "A. ถูก: สรุปสิ่งที่ทำได้ดีและสิ่งที่ต้องแก้ จึงตรงกับโจทย์\nB. ผิด: ประเมินเหตุช่วงเริ่มต้น ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ค้นหาเหตุผิดปกติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: จำกัดผลกระทบระหว่างเหตุ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A lessons-learned review examines completed response work to identify improvements and update practices.",
        "th": "สรุปสิ่งที่ทำได้ดีและสิ่งที่ต้องแก้ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Initial triage validates and categorizes incoming information to guide the response. This does not match the specific task or property in the question.",
          "text_th": "ประเมินเหตุช่วงเริ่มต้น ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Detection identifies suspicious or relevant activity rather than conducting the post-incident improvement review. This does not match the specific task or property in the question.",
          "text_th": "ค้นหาเหตุผิดปกติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
          "text_th": "จำกัดผลกระทบระหว่างเหตุ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A lessons-learned review examines completed response work to identify improvements and update practices.",
        "th": "Lessons learned review → สรุปสิ่งที่ทำได้ดีและสิ่งที่ต้องแก้"
      }
    },
    "vocabulary": [
      {
        "en": "Lessons learned review",
        "th": "การทบทวนบทเรียน"
      },
      {
        "en": "Initial triage",
        "th": "การคัดกรองเบื้องต้น"
      },
      {
        "en": "Detection",
        "th": "การตรวจจับ"
      },
      {
        "en": "Containment",
        "th": "การจำกัดวง"
      }
    ]
  },
  {
    "id": 1699,
    "dom": 5,
    "difficulty": "medium",
    "question": "A tester discovers a vulnerable system outside the approved scope. What should the tester do?",
    "options": [
      "Add the system to the scope independently",
      "Perform a limited exploit immediately",
      "Report the finding and request authorization before testing",
      "Ask another tester to exploit it"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A tester cannot unilaterally expand agreed authorization to an out-of-scope system. This does not match the specific task or property in the question.\nB. Incorrect: Even a limited test of an out-of-scope system requires prior authorization; limited activity does not create permission. This does not match the specific task or property in the question.\nC. Correct: Report the out-of-scope finding and obtain the necessary authorization before any further testing.\nD. Incorrect: Passing an unauthorized target to another tester does not resolve the scope or authorization requirement. This does not match the specific task or property in the question.",
    "short_explanation_en": "Report the out-of-scope finding and obtain the necessary authorization before any further testing.",
    "question_th": "ผู้ทดสอบพบระบบมีช่องโหว่นอกขอบเขตที่อนุมัติ ควรทำอะไร?",
    "options_th": [
      "เพิ่มระบบเข้าขอบเขตเอง",
      "ทดลองใช้ช่องโหว่ทันที",
      "รายงานและขออนุญาตก่อนทดสอบ",
      "ให้ผู้ทดสอบคนอื่นทดลอง"
    ],
    "explanation_th": "A. ผิด: ผู้ทดสอบไม่มีอำนาจอนุมัติเอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ยังเป็นการทดสอบนอกขอบเขต ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: รักษาขอบเขตและอำนาจอนุญาต จึงตรงกับโจทย์\nD. ผิด: ไม่ทำให้การทดสอบได้รับอนุญาต ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Report the out-of-scope finding and obtain the necessary authorization before any further testing.",
        "th": "รักษาขอบเขตและอำนาจอนุญาต จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A tester cannot unilaterally expand agreed authorization to an out-of-scope system. This does not match the specific task or property in the question.",
          "text_th": "ผู้ทดสอบไม่มีอำนาจอนุมัติเอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Even a limited test of an out-of-scope system requires prior authorization; limited activity does not create permission. This does not match the specific task or property in the question.",
          "text_th": "ยังเป็นการทดสอบนอกขอบเขต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Passing an unauthorized target to another tester does not resolve the scope or authorization requirement. This does not match the specific task or property in the question.",
          "text_th": "ไม่ทำให้การทดสอบได้รับอนุญาต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Report the out-of-scope finding and obtain the necessary authorization before any further testing.",
        "th": "Report the finding and request authorization before testing → รักษาขอบเขตและอำนาจอนุญาต"
      }
    },
    "vocabulary": [
      {
        "en": "Add the system to the scope independently",
        "th": "เพิ่มระบบเข้าขอบเขตเอง"
      },
      {
        "en": "Perform a limited exploit immediately",
        "th": "ทดลองใช้ช่องโหว่ทันที"
      },
      {
        "en": "Report the finding and request authorization before testing",
        "th": "รายงานและขออนุญาตก่อนทดสอบ"
      },
      {
        "en": "Ask another tester to exploit it",
        "th": "ให้ผู้ทดสอบคนอื่นทดลอง"
      }
    ]
  },
  {
    "id": 1638,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which team improves collaboration between attackers and defenders during testing?",
    "options": [
      "Asset owner",
      "Purple Team",
      "Blue Team",
      "Red Team"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset. This does not match the specific task or property in the question.\nB. Correct: Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections.\nC. Incorrect: A blue team performs defensive monitoring, detection and response. This does not match the specific task or property in the question.\nD. Incorrect: A red team simulates adversary behavior under explicit authorization and agreed scope. This does not match the specific task or property in the question.",
    "short_explanation_en": "Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections.",
    "question_th": "ทีมใดปรับปรุงความร่วมมือระหว่างฝ่ายโจมตีและฝ่ายป้องกันในการทดสอบ?",
    "options_th": [
      "เจ้าของสินทรัพย์",
      "ทีมม่วง",
      "ทีมน้ำเงิน",
      "ทีมแดง"
    ],
    "explanation_th": "A. ผิด: รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ป้องกัน ตรวจจับ และตอบสนองต่อภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: จำลองการโจมตีที่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections.",
        "th": "ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset. This does not match the specific task or property in the question.",
          "text_th": "รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A blue team performs defensive monitoring, detection and response. This does not match the specific task or property in the question.",
          "text_th": "ป้องกัน ตรวจจับ และตอบสนองต่อภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A red team simulates adversary behavior under explicit authorization and agreed scope. This does not match the specific task or property in the question.",
          "text_th": "จำลองการโจมตีที่ได้รับอนุญาต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections.",
        "th": "Red + Blue = Purple"
      }
    },
    "vocabulary": [
      {
        "en": "collaboration",
        "th": "ความร่วมมือ"
      },
      {
        "en": "Purple Team",
        "th": "ทีมม่วง"
      }
    ]
  },
  {
    "id": 1009,
    "dom": 5,
    "question": "What is the purpose of post-quantum cryptography in protecting organizational systems?",
    "options": [
      "Distribute keys over quantum channels to reveal interception",
      "Increase the length of existing RSA keys as the long-term quantum defense",
      "Use stronger password hashing to protect public-key exchanges from quantum attacks",
      "Use cryptographic methods designed to resist quantum-capable attacks"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. PQC addresses quantum threats through resistant cryptographic schemes, including key establishment and signatures. Option A is incorrect: This describes a quantum key distribution goal, not the purpose of post-quantum cryptographic algorithms. Option B is incorrect: Larger RSA keys do not remove the underlying vulnerability to a sufficiently capable quantum computer. Option C is incorrect: Password hashing addresses stored password protection; it does not replace quantum-vulnerable public-key algorithms.",
    "short_explanation_en": "PQC addresses quantum threats through resistant cryptographic schemes, including key establishment and signatures.",
    "question_th": "Post-quantum cryptography มีวัตถุประสงค์ใดในการปกป้องระบบขององค์กร?",
    "options_th": [
      "แจกจ่ายกุญแจผ่านช่องทางควอนตัมเพื่อตรวจพบการดักรับ",
      "เพิ่มความยาวกุญแจ RSA เดิมเพื่อเป็นการป้องกันควอนตัมระยะยาว",
      "ใช้การแฮชรหัสผ่านที่แข็งแกร่งขึ้นเพื่อป้องกันการแลกเปลี่ยนกุญแจสาธารณะจากควอนตัม",
      "ใช้วิธี Cryptography ที่ออกแบบให้ต้านทานการโจมตีด้วยคอมพิวเตอร์ควอนตัม"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: PQC รับมือภัยควอนตัมด้วยกลไกที่ต้านทาน เช่น การสร้างกุญแจร่วมและลายเซ็น\n- ข้อ A ไม่ถูกต้อง: ข้อนี้อธิบายเป้าหมายของ Quantum key distribution ไม่ใช่จุดประสงค์ของอัลกอริทึม Post-quantum\n- ข้อ B ไม่ถูกต้อง: กุญแจ RSA ที่ยาวขึ้นไม่ได้ขจัดจุดอ่อนพื้นฐานต่อคอมพิวเตอร์ควอนตัมที่มีความสามารถเพียงพอ\n- ข้อ C ไม่ถูกต้อง: การแฮชรหัสผ่านปกป้องรหัสผ่านที่จัดเก็บ ไม่ได้ทดแทนอัลกอริทึมกุญแจสาธารณะที่เสี่ยงต่อควอนตัม",
    "explanation_detail": {
      "correct": {
        "en": "PQC addresses quantum threats through resistant cryptographic schemes, including key establishment and signatures.",
        "th": "PQC รับมือภัยควอนตัมด้วยกลไกที่ต้านทาน เช่น การสร้างกุญแจร่วมและลายเซ็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This describes a quantum key distribution goal, not the purpose of post-quantum cryptographic algorithms.",
          "text_th": "ข้อนี้อธิบายเป้าหมายของ Quantum key distribution ไม่ใช่จุดประสงค์ของอัลกอริทึม Post-quantum"
        },
        {
          "letter": "B",
          "text_en": "Larger RSA keys do not remove the underlying vulnerability to a sufficiently capable quantum computer.",
          "text_th": "กุญแจ RSA ที่ยาวขึ้นไม่ได้ขจัดจุดอ่อนพื้นฐานต่อคอมพิวเตอร์ควอนตัมที่มีความสามารถเพียงพอ"
        },
        {
          "letter": "C",
          "text_en": "Password hashing addresses stored password protection; it does not replace quantum-vulnerable public-key algorithms.",
          "text_th": "การแฮชรหัสผ่านปกป้องรหัสผ่านที่จัดเก็บ ไม่ได้ทดแทนอัลกอริทึมกุญแจสาธารณะที่เสี่ยงต่อควอนตัม"
        }
      ]
    }
  },
  {
    "id": 1581,
    "dom": 5,
    "difficulty": "medium",
    "question": "A change causes a service failure and meets the approved rollback condition. What should the team do?",
    "options": [
      "Extend the failed change window",
      "Approve the change retrospectively",
      "Replace the monitoring threshold",
      "Restore the previous configuration"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Extending a failed change does not implement the approved rollback condition.\nB. Incorrect: Retrospective approval does not restore the failed service.\nC. Incorrect: Changing monitoring thresholds can obscure symptoms rather than reverse the failed change.\nD. Correct: Restore the previous configuration when the approved rollback condition is met, then verify the restored state.",
    "short_explanation_en": "Restore the previous configuration when the approved rollback condition is met, then verify the restored state.",
    "question_th": "การเปลี่ยนทำให้บริการล้มเหลวและตรงเงื่อนไขย้อนกลับที่อนุมัติ ทีมควรทำอะไร?",
    "options_th": [
      "ขยายช่วงเวลาการเปลี่ยนที่ล้มเหลว",
      "อนุมัติการเปลี่ยนย้อนหลัง",
      "เปลี่ยนเกณฑ์เฝ้าระวัง",
      "คืนค่ากำหนดเดิม"
    ],
    "explanation_th": "A. ผิด: ไม่ทำตามเงื่อนไข\nB. ผิด: ไม่แก้บริการล้มเหลว\nC. ผิด: ไม่คืนค่าระบบ\nD. ถูก: ปฏิบัติตามแผนย้อนกลับ",
    "explanation_detail": {
      "correct": {
        "en": "Restore the previous configuration when the approved rollback condition is met, then verify the restored state.",
        "th": "ปฏิบัติตามแผนย้อนกลับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Extending a failed change does not implement the approved rollback condition.",
          "text_th": "ไม่ทำตามเงื่อนไข"
        },
        {
          "letter": "B",
          "text_en": "Retrospective approval does not restore the failed service.",
          "text_th": "ไม่แก้บริการล้มเหลว"
        },
        {
          "letter": "C",
          "text_en": "Changing monitoring thresholds can obscure symptoms rather than reverse the failed change.",
          "text_th": "ไม่คืนค่าระบบ"
        }
      ],
      "exam_tip": {
        "en": "Restore the previous configuration when the approved rollback condition is met, then verify the restored state.",
        "th": "Restore the previous configuration = คืนค่ากำหนดเดิม — ปฏิบัติตามแผนย้อนกลับ"
      }
    },
    "vocabulary": [
      {
        "en": "condition",
        "th": "เงื่อนไข"
      },
      {
        "en": "previous",
        "th": "ก่อนหน้า"
      }
    ]
  },
  {
    "id": 1701,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which framework links adversary, capability, infrastructure and victim?",
    "options": [
      "MITRE ATT&CK",
      "Cyber Kill Chain",
      "STRIDE",
      "Diamond Model"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis. This does not match the specific task or property in the question.\nB. Incorrect: The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention. This does not match the specific task or property in the question.\nC. Incorrect: STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.\nD. Correct: The Diamond Model analyzes intrusion events through the relationships among adversary, capability, infrastructure and victim.",
    "short_explanation_en": "The Diamond Model analyzes intrusion events through the relationships among adversary, capability, infrastructure and victim.",
    "question_th": "กรอบใดเชื่อมผู้โจมตี ความสามารถ โครงสร้างพื้นฐาน และเหยื่อ?",
    "options_th": [
      "ไมเทอร์แอทแท็ก",
      "ห่วงโซ่การโจมตี",
      "สไตรด์",
      "แบบจำลองเพชร"
    ],
    "explanation_th": "A. ผิด: จัดหมวดเทคนิคและยุทธวิธี ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: อธิบายขั้นตอนการโจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: จัดประเภทภัยในการออกแบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: ใช้สี่องค์ประกอบวิเคราะห์เหตุบุกรุก จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "The Diamond Model analyzes intrusion events through the relationships among adversary, capability, infrastructure and victim.",
        "th": "ใช้สี่องค์ประกอบวิเคราะห์เหตุบุกรุก จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis. This does not match the specific task or property in the question.",
          "text_th": "จัดหมวดเทคนิคและยุทธวิธี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention. This does not match the specific task or property in the question.",
          "text_th": "อธิบายขั้นตอนการโจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.",
          "text_th": "จัดประเภทภัยในการออกแบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "The Diamond Model analyzes intrusion events through the relationships among adversary, capability, infrastructure and victim.",
        "th": "Diamond Model → ใช้สี่องค์ประกอบวิเคราะห์เหตุบุกรุก"
      }
    },
    "vocabulary": [
      {
        "en": "MITRE ATT&CK",
        "th": "ไมเทอร์แอทแท็ก"
      },
      {
        "en": "Cyber Kill Chain",
        "th": "ห่วงโซ่การโจมตี"
      },
      {
        "en": "STRIDE",
        "th": "สไตรด์"
      },
      {
        "en": "Diamond Model",
        "th": "แบบจำลองเพชร"
      }
    ]
  },
  {
    "id": 1646,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An approved update fails and the team restores the previous version. What is this action?",
    "options": [
      "Patch testing",
      "Hardening",
      "Rollback",
      "Change approval"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.\nB. Incorrect: Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality. This does not match the specific task or property in the question.\nC. Correct: Rollback returns a system to an approved earlier state when the defined conditions require it.\nD. Incorrect: Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
    "short_explanation_en": "Rollback returns a system to an approved earlier state when the defined conditions require it.",
    "question_th": "การอัปเดตที่อนุมัติล้มเหลว ทีมคืนเวอร์ชันก่อนหน้า การกระทำนี้คืออะไร?",
    "options_th": [
      "การทดสอบแพตช์",
      "การเสริมความปลอดภัยระบบ",
      "การย้อนกลับ",
      "การอนุมัติการเปลี่ยนแปลง"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Rollback returns a system to an approved earlier state when the defined conditions require it.",
        "th": "คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality. This does not match the specific task or property in the question.",
          "text_th": "ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
          "text_th": "ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Rollback returns a system to an approved earlier state when the defined conditions require it.",
        "th": "Roll back = ย้อนกลับ"
      }
    },
    "vocabulary": [
      {
        "en": "previous",
        "th": "ก่อนหน้า"
      },
      {
        "en": "Rollback",
        "th": "การย้อนกลับ"
      }
    ]
  },
  {
    "id": 1703,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which log is most useful for investigating repeated failed user sign-ins?",
    "options": [
      "Authentication log",
      "Backup log",
      "Inventory log",
      "Patch log"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Authentication logs record sign-in attempts and results useful for investigating repeated failures.\nB. Incorrect: Backup logs describe backup activity rather than serving as the primary sign-in evidence. This does not match the specific task or property in the question.\nC. Incorrect: An inventory record concerns asset information rather than authentication attempts. This does not match the specific task or property in the question.\nD. Incorrect: A patch log concerns updates and installation activity rather than user sign-in attempts. This does not match the specific task or property in the question.",
    "short_explanation_en": "Authentication logs record sign-in attempts and results useful for investigating repeated failures.",
    "question_th": "บันทึกใดเหมาะที่สุดสำหรับตรวจสอบการเข้าสู่ระบบของผู้ใช้ที่ล้มเหลวซ้ำ ๆ?",
    "options_th": [
      "บันทึกการยืนยันตัวตน",
      "บันทึกสำรองข้อมูล",
      "บันทึกทรัพย์สิน",
      "บันทึกแพตช์"
    ],
    "explanation_th": "A. ถูก: บันทึกผลการเข้าสู่ระบบ จึงตรงกับโจทย์\nB. ผิด: บันทึกงานสำรอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: บันทึกการเปลี่ยนรายการทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: บันทึกการอัปเดต ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Authentication logs record sign-in attempts and results useful for investigating repeated failures.",
        "th": "บันทึกผลการเข้าสู่ระบบ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Backup logs describe backup activity rather than serving as the primary sign-in evidence. This does not match the specific task or property in the question.",
          "text_th": "บันทึกงานสำรอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "An inventory record concerns asset information rather than authentication attempts. This does not match the specific task or property in the question.",
          "text_th": "บันทึกการเปลี่ยนรายการทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A patch log concerns updates and installation activity rather than user sign-in attempts. This does not match the specific task or property in the question.",
          "text_th": "บันทึกการอัปเดต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Authentication logs record sign-in attempts and results useful for investigating repeated failures.",
        "th": "Authentication log → บันทึกผลการเข้าสู่ระบบ"
      }
    },
    "vocabulary": [
      {
        "en": "Authentication log",
        "th": "บันทึกการยืนยันตัวตน"
      },
      {
        "en": "Backup log",
        "th": "บันทึกสำรองข้อมูล"
      },
      {
        "en": "Inventory log",
        "th": "บันทึกทรัพย์สิน"
      },
      {
        "en": "Patch log",
        "th": "บันทึกแพตช์"
      }
    ]
  },
  {
    "id": 1639,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which phishing type targets a specific employee with a personalized email?",
    "options": [
      "Vishing",
      "Quishing",
      "Smishing",
      "Spear phishing"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.\nB. Incorrect: Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.\nC. Incorrect: Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.\nD. Correct: Spear phishing targets a particular person or group with tailored deceptive messages.",
    "short_explanation_en": "Spear phishing targets a particular person or group with tailored deceptive messages.",
    "question_th": "ฟิชชิงประเภทใดเจาะจงพนักงานด้วยอีเมลเฉพาะบุคคล?",
    "options_th": [
      "ฟิชชิงทางเสียง",
      "ฟิชชิงทาง QR",
      "ฟิชชิงทาง SMS",
      "ฟิชชิงเจาะจงเป้าหมาย"
    ],
    "explanation_th": "A. ผิด: หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ปรับข้อความหลอกลวงให้เหมาะกับบุคคลหรือกลุ่มเฉพาะ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Spear phishing targets a particular person or group with tailored deceptive messages.",
        "th": "ปรับข้อความหลอกลวงให้เหมาะกับบุคคลหรือกลุ่มเฉพาะ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.",
          "text_th": "ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Spear phishing targets a particular person or group with tailored deceptive messages.",
        "th": "Spear = หอกเจาะเป้า"
      }
    },
    "vocabulary": [
      {
        "en": "personalized",
        "th": "เฉพาะบุคคล"
      },
      {
        "en": "Spear phishing",
        "th": "ฟิชชิงเจาะจงเป้าหมาย"
      }
    ]
  },
  {
    "id": 1010,
    "dom": 5,
    "question": "A company stores records that must remain confidential for many years. Its bulk encryption uses AES, but its key-establishment process uses a quantum-vulnerable public-key scheme. What should its migration assessment include?",
    "options": [
      "Identify the vulnerable key-establishment dependency and assess approved replacements",
      "Limit the review to whether the existing keys are stored securely",
      "Replace the bulk cipher while keeping the vulnerable public-key process",
      "Treat the use of AES as evidence that the whole system is quantum-resistant"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The public-key dependency remains relevant even when bulk data uses a symmetric cipher. Option B is incorrect: Secure storage matters, but does not remove the algorithmic quantum vulnerability described. Option C is incorrect: Changing only bulk encryption leaves the identified vulnerable dependency unaddressed. Option D is incorrect: The bulk cipher does not establish resistance of the separate key-establishment mechanism.",
    "short_explanation_en": "The public-key dependency remains relevant even when bulk data uses a symmetric cipher.",
    "question_th": "บริษัทเก็บบันทึกที่ต้องเป็นความลับอีกหลายปี โดยเข้ารหัสข้อมูลจำนวนมากด้วย AES แต่กระบวนการสร้างหรือจัดตั้งกุญแจร่วมใช้ Public-key scheme ที่เสี่ยงต่อควอนตัม การประเมินการย้ายระบบควรรวมอะไร?",
    "options_th": [
      "ระบุส่วนจัดตั้งกุญแจร่วมที่มีความเสี่ยงและประเมินวิธีทดแทนที่อนุมัติ",
      "จำกัดการทบทวนเฉพาะการเก็บกุญแจเดิมว่าปลอดภัยหรือไม่",
      "เปลี่ยนตัวเข้ารหัสข้อมูลโดยคงกระบวนการ Public-key ที่มีความเสี่ยง",
      "ถือว่าการใช้ AES พิสูจน์ว่าระบบทั้งหมดต้านทานควอนตัมแล้ว"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: ส่วน Public-key ยังต้องได้รับการประเมินแม้ข้อมูลจำนวนมากใช้ Symmetric cipher\n- ข้อ B ไม่ถูกต้อง: การเก็บอย่างปลอดภัยสำคัญ แต่ไม่ลบความเสี่ยงควอนตัมของอัลกอริทึมที่โจทย์ระบุ\n- ข้อ C ไม่ถูกต้อง: การเปลี่ยนเฉพาะการเข้ารหัสข้อมูลยังไม่จัดการส่วนที่ระบุว่ามีความเสี่ยง\n- ข้อ D ไม่ถูกต้อง: อัลกอริทึมเข้ารหัสข้อมูลไม่ได้พิสูจน์ความต้านทานของกลไกจัดตั้งกุญแจร่วมที่แยกกัน",
    "explanation_detail": {
      "correct": {
        "en": "The public-key dependency remains relevant even when bulk data uses a symmetric cipher.",
        "th": "ส่วน Public-key ยังต้องได้รับการประเมินแม้ข้อมูลจำนวนมากใช้ Symmetric cipher"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Secure storage matters, but does not remove the algorithmic quantum vulnerability described.",
          "text_th": "การเก็บอย่างปลอดภัยสำคัญ แต่ไม่ลบความเสี่ยงควอนตัมของอัลกอริทึมที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Changing only bulk encryption leaves the identified vulnerable dependency unaddressed.",
          "text_th": "การเปลี่ยนเฉพาะการเข้ารหัสข้อมูลยังไม่จัดการส่วนที่ระบุว่ามีความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "The bulk cipher does not establish resistance of the separate key-establishment mechanism.",
          "text_th": "อัลกอริทึมเข้ารหัสข้อมูลไม่ได้พิสูจน์ความต้านทานของกลไกจัดตั้งกุญแจร่วมที่แยกกัน"
        }
      ]
    }
  },
  {
    "id": 1702,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which social engineering technique offers a reward to attract a victim?",
    "options": [
      "Shoulder surfing",
      "Baiting",
      "Pretexting",
      "Tailgating"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.\nB. Correct: Baiting offers an enticing item or reward to induce an unsafe interaction.\nC. Incorrect: Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action. This does not match the specific task or property in the question.\nD. Incorrect: Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.",
    "short_explanation_en": "Baiting offers an enticing item or reward to induce an unsafe interaction.",
    "question_th": "เทคนิควิศวกรรมสังคมใดใช้รางวัลล่อเหยื่อ?",
    "options_th": [
      "การแอบมอง",
      "การใช้เหยื่อล่อ",
      "การสร้างเรื่องอ้าง",
      "การเดินตามเข้าพื้นที่"
    ],
    "explanation_th": "A. ผิด: สังเกตข้อมูลของผู้อื่น ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ใช้สิ่งล่อใจให้เหยื่อทำบางอย่าง จึงตรงกับโจทย์\nC. ผิด: สร้างเรื่องเพื่อให้เหยื่อเชื่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: อาศัยการเข้าของผู้มีสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Baiting offers an enticing item or reward to induce an unsafe interaction.",
        "th": "ใช้สิ่งล่อใจให้เหยื่อทำบางอย่าง จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.",
          "text_th": "สังเกตข้อมูลของผู้อื่น ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action. This does not match the specific task or property in the question.",
          "text_th": "สร้างเรื่องเพื่อให้เหยื่อเชื่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.",
          "text_th": "อาศัยการเข้าของผู้มีสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Baiting offers an enticing item or reward to induce an unsafe interaction.",
        "th": "Baiting → ใช้สิ่งล่อใจให้เหยื่อทำบางอย่าง"
      }
    },
    "vocabulary": [
      {
        "en": "Shoulder surfing",
        "th": "การแอบมอง"
      },
      {
        "en": "Baiting",
        "th": "การใช้เหยื่อล่อ"
      },
      {
        "en": "Pretexting",
        "th": "การสร้างเรื่องอ้าง"
      },
      {
        "en": "Tailgating",
        "th": "การเดินตามเข้าพื้นที่"
      }
    ]
  },
  {
    "id": 1582,
    "dom": 5,
    "difficulty": "medium",
    "question": "A phishing simulation shows many employees fail to report suspicious emails. What should the organization improve?",
    "options": [
      "Targeted reporting awareness training",
      "Physical asset labeling process",
      "Server storage capacity planning",
      "Database encryption key length"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Targeted reporting training addresses the observed failure to report suspicious messages.\nB. Incorrect: Physical labels do not teach employees how to report phishing.\nC. Incorrect: Storage planning does not address the behavior identified by the simulation.\nD. Incorrect: Changing encryption-key length does not address phishing reporting behavior.",
    "short_explanation_en": "Targeted reporting training addresses the observed failure to report suspicious messages.",
    "question_th": "การจำลอง phishing พบพนักงานจำนวนมากไม่รายงานอีเมลน่าสงสัย องค์กรควรปรับปรุงอะไร?",
    "options_th": [
      "อบรมการรายงานภัยแบบเจาะจง",
      "กระบวนการติดป้ายสินทรัพย์",
      "วางแผนความจุเซิร์ฟเวอร์",
      "ความยาวกุญแจเข้ารหัสฐานข้อมูล"
    ],
    "explanation_th": "A. ถูก: แก้จุดอ่อนที่พบโดยตรง\nB. ผิด: ไม่เกี่ยวกับอีเมล\nC. ผิด: ไม่แก้พฤติกรรมรายงาน\nD. ผิด: ไม่ช่วยให้พนักงานรายงาน",
    "explanation_detail": {
      "correct": {
        "en": "Targeted reporting training addresses the observed failure to report suspicious messages.",
        "th": "แก้จุดอ่อนที่พบโดยตรง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Physical labels do not teach employees how to report phishing.",
          "text_th": "ไม่เกี่ยวกับอีเมล"
        },
        {
          "letter": "C",
          "text_en": "Storage planning does not address the behavior identified by the simulation.",
          "text_th": "ไม่แก้พฤติกรรมรายงาน"
        },
        {
          "letter": "D",
          "text_en": "Changing encryption-key length does not address phishing reporting behavior.",
          "text_th": "ไม่ช่วยให้พนักงานรายงาน"
        }
      ],
      "exam_tip": {
        "en": "Targeted reporting training addresses the observed failure to report suspicious messages.",
        "th": "Targeted reporting awareness training = อบรมการรายงานภัยแบบเจาะจง — แก้จุดอ่อนที่พบโดยตรง"
      }
    },
    "vocabulary": [
      {
        "en": "simulation",
        "th": "การจำลอง"
      },
      {
        "en": "targeted",
        "th": "เจาะจง"
      }
    ]
  },
  {
    "id": 1648,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Bob receives an encrypted message made with his RSA public key. Which key decrypts it?",
    "options": [
      "Public key",
      "Shared secret key",
      "Private key",
      "Salt"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A public key is the distributable member of a cryptographic key pair, used for the operations defined by its scheme. This does not match the specific task or property in the question.\nB. Incorrect: A shared secret key is held by the authorized parties in a symmetric cryptographic scheme. This does not match the specific task or property in the question.\nC. Correct: The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.\nD. Incorrect: A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key. This does not match the specific task or property in the question.",
    "short_explanation_en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.",
    "question_th": "Bob ได้รับข้อความที่เข้ารหัสด้วยกุญแจสาธารณะ RSA ของเขา กุญแจใดถอดรหัส?",
    "options_th": [
      "กุญแจสาธารณะ",
      "กุญแจลับร่วม",
      "กุญแจส่วนตัว",
      "ค่าเกลือ"
    ],
    "explanation_th": "A. ผิด: กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: กุญแจที่คู่สื่อสารใช้ร่วมกันในระบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: กุญแจที่เจ้าของต้องเก็บเป็นความลับ จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.",
        "th": "กุญแจที่เจ้าของต้องเก็บเป็นความลับ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A public key is the distributable member of a cryptographic key pair, used for the operations defined by its scheme. This does not match the specific task or property in the question.",
          "text_th": "กุญแจที่เผยแพร่ได้ในระบบกุญแจคู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A shared secret key is held by the authorized parties in a symmetric cryptographic scheme. This does not match the specific task or property in the question.",
          "text_th": "กุญแจที่คู่สื่อสารใช้ร่วมกันในระบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A salt is a distinct value incorporated into password hashing to avoid reusable precomputed results across passwords; it is not a signing or encryption key. This does not match the specific task or property in the question.",
          "text_th": "ค่าสุ่มเฉพาะที่เพิ่มในการแฮชรหัสผ่านเพื่อลดประโยชน์ของตารางแฮชที่คำนวณล่วงหน้า ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "The key-pair owner protects the private key and uses it for the scheme's private-key operations, such as signing or recipient decryption.",
        "th": "Encrypt Public ผู้รับ / Decrypt Private ผู้รับ"
      }
    },
    "vocabulary": [
      {
        "en": "decrypt",
        "th": "ถอดรหัส"
      },
      {
        "en": "Private key",
        "th": "กุญแจส่วนตัว"
      }
    ]
  },
  {
    "id": 1640,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which process assigns sensitivity levels to files?",
    "options": [
      "Masking",
      "Classification",
      "Tokenization",
      "Labeling"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nB. Correct: Classification assigns sensitivity or handling categories to information under policy.\nC. Incorrect: Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.\nD. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
    "short_explanation_en": "Classification assigns sensitivity or handling categories to information under policy.",
    "question_th": "กระบวนการใดกำหนดระดับความอ่อนไหวให้ไฟล์?",
    "options_th": [
      "การปกปิดข้อมูล",
      "การจัดชั้นข้อมูล",
      "การแทนข้อมูลด้วยโทเคน",
      "การติดป้ายข้อมูล"
    ],
    "explanation_th": "A. ผิด: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: กำหนดระดับความอ่อนไหวของข้อมูล จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Classification assigns sensitivity or handling categories to information under policy.",
        "th": "กำหนดระดับความอ่อนไหวของข้อมูล จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
          "text_th": "แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Classification assigns sensitivity or handling categories to information under policy.",
        "th": "Classify ก่อน Label"
      }
    },
    "vocabulary": [
      {
        "en": "sensitivity",
        "th": "ความอ่อนไหว"
      },
      {
        "en": "Classification",
        "th": "การจัดชั้นข้อมูล"
      }
    ]
  },
  {
    "id": 1705,
    "dom": 5,
    "difficulty": "medium",
    "question": "A company wants to replace cryptographic algorithms without a complete application redesign. Which capability helps most?",
    "options": [
      "Key escrow",
      "Data masking",
      "Cryptographic agility",
      "Data retention"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Key escrow places recoverable key material under a controlled third-party or organizational arrangement. This does not match the specific task or property in the question.\nB. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nC. Correct: Cryptographic agility is the ability to replace approved cryptographic algorithms or parameters with limited system redesign under a managed migration process.\nD. Incorrect: Data retention specifies how long records must be maintained, subject to applicable requirements and holds. This does not match the specific task or property in the question.",
    "short_explanation_en": "Cryptographic agility is the ability to replace approved cryptographic algorithms or parameters with limited system redesign under a managed migration process.",
    "question_th": "บริษัทต้องการเปลี่ยนอัลกอริทึมการเข้ารหัสโดยไม่ต้องออกแบบแอปพลิเคชันทั้งหมดใหม่ ความสามารถใดช่วยได้มากที่สุด?",
    "options_th": [
      "การฝากกุญแจ",
      "การปกปิดข้อมูล",
      "ความยืดหยุ่นด้านการเข้ารหัส",
      "การเก็บรักษาข้อมูล"
    ],
    "explanation_th": "A. ผิด: ช่วยให้กู้กุญแจตามเงื่อนไข ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ซ่อนค่าละเอียดอ่อน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: รองรับการเปลี่ยนอัลกอริทึมและพารามิเตอร์ จึงตรงกับโจทย์\nD. ผิด: กำหนดระยะเวลาจัดเก็บ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Cryptographic agility is the ability to replace approved cryptographic algorithms or parameters with limited system redesign under a managed migration process.",
        "th": "รองรับการเปลี่ยนอัลกอริทึมและพารามิเตอร์ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Key escrow places recoverable key material under a controlled third-party or organizational arrangement. This does not match the specific task or property in the question.",
          "text_th": "ช่วยให้กู้กุญแจตามเงื่อนไข ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าละเอียดอ่อน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Data retention specifies how long records must be maintained, subject to applicable requirements and holds. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระยะเวลาจัดเก็บ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Cryptographic agility is the ability to replace approved cryptographic algorithms or parameters with limited system redesign under a managed migration process.",
        "th": "Cryptographic agility → รองรับการเปลี่ยนอัลกอริทึมและพารามิเตอร์"
      }
    },
    "vocabulary": [
      {
        "en": "Key escrow",
        "th": "การฝากกุญแจ"
      },
      {
        "en": "Data masking",
        "th": "การปกปิดข้อมูล"
      },
      {
        "en": "Cryptographic agility",
        "th": "ความยืดหยุ่นด้านการเข้ารหัส"
      },
      {
        "en": "Data retention",
        "th": "การเก็บรักษาข้อมูล"
      }
    ]
  },
  {
    "id": 1011,
    "dom": 5,
    "question": "Which activity is monitoring rather than simply logging security events?",
    "options": [
      "Copying application records into central storage",
      "Keeping archived records for the required retention period",
      "Evaluating recorded activity for patterns requiring attention",
      "Writing authentication outcomes to a system record"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Monitoring evaluates observations; recording events alone does not establish that evaluation occurred. Option A is incorrect: Central collection supports monitoring, but collection alone is not analysis. Option B is incorrect: Retention preserves records for later use; it does not establish active evaluation. Option D is incorrect: This creates log records, but does not by itself evaluate their security meaning.",
    "short_explanation_en": "Monitoring evaluates observations; recording events alone does not establish that evaluation occurred.",
    "question_th": "กิจกรรมใดเป็น Monitoring ไม่ใช่เพียง Logging เหตุการณ์ความปลอดภัย?",
    "options_th": [
      "คัดลอกบันทึกแอปไปเก็บส่วนกลาง",
      "เก็บบันทึกใน Archive ตามระยะเวลาที่กำหนด",
      "ประเมินกิจกรรมที่บันทึกไว้เพื่อหารูปแบบที่ต้องตรวจสอบ",
      "เขียนผลการยืนยันตัวตนลงบันทึกระบบ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: Monitoring ประเมินสิ่งที่สังเกตได้ การบันทึกอย่างเดียวไม่ได้ยืนยันว่ามีการประเมิน\n- ข้อ A ไม่ถูกต้อง: การรวมบันทึกช่วย Monitoring แต่การรวบรวมอย่างเดียวยังไม่ใช่การวิเคราะห์\n- ข้อ B ไม่ถูกต้อง: Retention เก็บบันทึกไว้ใช้ภายหลัง ไม่ได้แสดงว่ามีการประเมินอยู่\n- ข้อ D ไม่ถูกต้อง: การกระทำนี้สร้าง Log แต่ยังไม่ได้ประเมินความหมายด้านความปลอดภัย",
    "explanation_detail": {
      "correct": {
        "en": "Monitoring evaluates observations; recording events alone does not establish that evaluation occurred.",
        "th": "Monitoring ประเมินสิ่งที่สังเกตได้ การบันทึกอย่างเดียวไม่ได้ยืนยันว่ามีการประเมิน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Central collection supports monitoring, but collection alone is not analysis.",
          "text_th": "การรวมบันทึกช่วย Monitoring แต่การรวบรวมอย่างเดียวยังไม่ใช่การวิเคราะห์"
        },
        {
          "letter": "B",
          "text_en": "Retention preserves records for later use; it does not establish active evaluation.",
          "text_th": "Retention เก็บบันทึกไว้ใช้ภายหลัง ไม่ได้แสดงว่ามีการประเมินอยู่"
        },
        {
          "letter": "D",
          "text_en": "This creates log records, but does not by itself evaluate their security meaning.",
          "text_th": "การกระทำนี้สร้าง Log แต่ยังไม่ได้ประเมินความหมายด้านความปลอดภัย"
        }
      ]
    }
  },
  {
    "id": 1704,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which identifier uniquely names a publicly cataloged vulnerability?",
    "options": [
      "TTP",
      "CVSS",
      "CVE",
      "IOC"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Tactics, techniques and procedures describe adversary objectives, methods and operational practices. This does not match the specific task or property in the question.\nB. Incorrect: CVSS provides standardized vulnerability severity assessments; it does not by itself determine the organization's overall risk. This does not match the specific task or property in the question.\nC. Correct: A CVE identifier names a publicly cataloged vulnerability; it is not a severity score or proof of exploitation.\nD. Incorrect: An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated. This does not match the specific task or property in the question.",
    "short_explanation_en": "A CVE identifier names a publicly cataloged vulnerability; it is not a severity score or proof of exploitation.",
    "question_th": "ตัวระบุใดใช้ระบุช่องโหว่ที่มีการจัดทำรายการสาธารณะ?",
    "options_th": [
      "ยุทธวิธี เทคนิค ขั้นตอน",
      "ระบบคะแนนช่องโหว่",
      "รหัสช่องโหว่",
      "ตัวบ่งชี้การบุกรุก"
    ],
    "explanation_th": "A. ผิด: อธิบายวิธีผู้โจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ประเมินความรุนแรง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: ใช้ระบุช่องโหว่เฉพาะรายการ จึงตรงกับโจทย์\nD. ผิด: ระบุร่องรอยภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A CVE identifier names a publicly cataloged vulnerability; it is not a severity score or proof of exploitation.",
        "th": "ใช้ระบุช่องโหว่เฉพาะรายการ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Tactics, techniques and procedures describe adversary objectives, methods and operational practices. This does not match the specific task or property in the question.",
          "text_th": "อธิบายวิธีผู้โจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "CVSS provides standardized vulnerability severity assessments; it does not by itself determine the organization's overall risk. This does not match the specific task or property in the question.",
          "text_th": "ประเมินความรุนแรง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated. This does not match the specific task or property in the question.",
          "text_th": "ระบุร่องรอยภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A CVE identifier names a publicly cataloged vulnerability; it is not a severity score or proof of exploitation.",
        "th": "CVE → ใช้ระบุช่องโหว่เฉพาะรายการ"
      }
    },
    "vocabulary": [
      {
        "en": "TTP",
        "th": "ยุทธวิธี เทคนิค ขั้นตอน"
      },
      {
        "en": "CVSS",
        "th": "ระบบคะแนนช่องโหว่"
      },
      {
        "en": "CVE",
        "th": "รหัสช่องโหว่"
      },
      {
        "en": "IOC",
        "th": "ตัวบ่งชี้การบุกรุก"
      }
    ]
  },
  {
    "id": 1583,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "During an authorized test, a person follows an employee through a secure door without presenting a badge. What is this?",
    "options": [
      "Phishing",
      "Shoulder surfing",
      "Dumpster diving",
      "Tailgating"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Phishing uses deceptive messages rather than following someone through a physical doorway.\nB. Incorrect: Shoulder surfing observes sensitive information rather than entering through a door behind another person.\nC. Incorrect: Dumpster diving searches discarded material rather than bypassing a door check.\nD. Correct: Tailgating is unauthorized entry by following an authorized person without completing the required access check.",
    "short_explanation_en": "Tailgating is unauthorized entry by following an authorized person without completing the required access check.",
    "question_th": "ระหว่างทดสอบที่อนุญาต บุคคลเดินตามพนักงานผ่านประตูควบคุมโดยไม่แสดงบัตร เป็นอะไร?",
    "options_th": [
      "การหลอกผ่านข้อความ",
      "การแอบมองข้อมูล",
      "การค้นข้อมูลจากขยะ",
      "การเดินตามเข้าพื้นที่ควบคุม"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การเดินตามเข้าประตู\nB. ผิด: ไม่ได้ระบุการแอบมอง\nC. ผิด: ไม่เกี่ยวกับประตู\nD. ถูก: อาศัยการเข้าของผู้มีสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Tailgating is unauthorized entry by following an authorized person without completing the required access check.",
        "th": "อาศัยการเข้าของผู้มีสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Phishing uses deceptive messages rather than following someone through a physical doorway.",
          "text_th": "ไม่ใช่การเดินตามเข้าประตู"
        },
        {
          "letter": "B",
          "text_en": "Shoulder surfing observes sensitive information rather than entering through a door behind another person.",
          "text_th": "ไม่ได้ระบุการแอบมอง"
        },
        {
          "letter": "C",
          "text_en": "Dumpster diving searches discarded material rather than bypassing a door check.",
          "text_th": "ไม่เกี่ยวกับประตู"
        }
      ],
      "exam_tip": {
        "en": "Tailgating is unauthorized entry by following an authorized person without completing the required access check.",
        "th": "Tailgating = การเดินตามเข้าพื้นที่ควบคุม — อาศัยการเข้าของผู้มีสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "badge",
        "th": "บัตรประจำตัว"
      },
      {
        "en": "present",
        "th": "แสดง"
      }
    ]
  },
  {
    "id": 1643,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which exercise involves discussing a simulated incident around a table?",
    "options": [
      "DAST",
      "Tabletop exercise",
      "Functional exercise",
      "Vulnerability scanning"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Dynamic application security testing assesses a running application through authorized interactions and observed responses. This does not match the specific task or property in the question.\nB. Correct: A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems.\nC. Incorrect: A functional exercise practices selected operational response functions in a controlled scenario rather than merely discussing them. This does not match the specific task or property in the question.\nD. Incorrect: Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation. This does not match the specific task or property in the question.",
    "short_explanation_en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems.",
    "question_th": "การฝึกใดอภิปรายเหตุการณ์จำลองร่วมกันโดยไม่ลงมือปฏิบัติ?",
    "options_th": [
      "การทดสอบแบบไดนามิก",
      "การซ้อมอภิปราย",
      "การซ้อมปฏิบัติหน้าที่",
      "การสแกนช่องโหว่"
    ],
    "explanation_th": "A. ผิด: ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ฝึกการดำเนินกระบวนการตอบสนองจริงในสภาพควบคุม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ค้นหาช่องโหว่ที่อาจมีอยู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems.",
        "th": "อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Dynamic application security testing assesses a running application through authorized interactions and observed responses. This does not match the specific task or property in the question.",
          "text_th": "ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A functional exercise practices selected operational response functions in a controlled scenario rather than merely discussing them. This does not match the specific task or property in the question.",
          "text_th": "ฝึกการดำเนินกระบวนการตอบสนองจริงในสภาพควบคุม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation. This does not match the specific task or property in the question.",
          "text_th": "ค้นหาช่องโหว่ที่อาจมีอยู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems.",
        "th": "Tabletop = คุยแผน"
      }
    },
    "vocabulary": [
      {
        "en": "simulated",
        "th": "จำลอง"
      },
      {
        "en": "Tabletop exercise",
        "th": "การซ้อมอภิปราย"
      }
    ]
  },
  {
    "id": 1649,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An unsupported server must remain temporarily. Which control limits its network exposure?",
    "options": [
      "Network isolation",
      "Audit log",
      "Change approval",
      "Asset inventory"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Network isolation restricts connectivity to reduce exposure or limit propagation; permitted paths and dependencies must still be managed.\nB. Incorrect: An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.\nC. Incorrect: Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.\nD. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
    "short_explanation_en": "Network isolation restricts connectivity to reduce exposure or limit propagation; permitted paths and dependencies must still be managed.",
    "question_th": "เซิร์ฟเวอร์ที่หมดการสนับสนุนต้องใช้งานชั่วคราว มาตรการใดจำกัดการเปิดรับภัยจากเครือข่าย?",
    "options_th": [
      "การแยกเครือข่าย",
      "บันทึกการตรวจสอบ",
      "การอนุมัติการเปลี่ยนแปลง",
      "ทะเบียนสินทรัพย์"
    ],
    "explanation_th": "A. ถูก: จำกัดการเชื่อมต่อเพื่อควบคุมความเสี่ยง จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Network isolation restricts connectivity to reduce exposure or limit propagation; permitted paths and dependencies must still be managed.",
        "th": "จำกัดการเชื่อมต่อเพื่อควบคุมความเสี่ยง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
          "text_th": "บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
          "text_th": "ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Network isolation restricts connectivity to reduce exposure or limit propagation; permitted paths and dependencies must still be managed.",
        "th": "แยกเครือข่ายเพื่อลดการเข้าถึง"
      }
    },
    "vocabulary": [
      {
        "en": "exposure",
        "th": "การเปิดรับความเสี่ยง"
      },
      {
        "en": "Network isolation",
        "th": "การแยกเครือข่าย"
      }
    ]
  },
  {
    "id": 1707,
    "dom": 5,
    "difficulty": "medium",
    "question": "A legacy device cannot support MFA. Which measure can reduce unauthorized access as an alternative control?",
    "options": [
      "Extend log retention",
      "Update asset purchase records",
      "Increase backup frequency",
      "Require access through an MFA-protected gateway"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Longer log retention preserves evidence for longer but does not directly enforce MFA on an access path or validate a threat indicator. This does not match the specific task or property in the question.\nB. Incorrect: Updating acquisition records does not add authentication protection to the legacy device. This does not match the specific task or property in the question.\nC. Incorrect: More frequent backups can improve recovery options but do not directly authenticate access to a legacy device. This does not match the specific task or property in the question.\nD. Correct: An enforced MFA-protected gateway can compensate for a legacy device's missing native MFA if direct bypass paths are blocked and the design is validated.",
    "short_explanation_en": "An enforced MFA-protected gateway can compensate for a legacy device's missing native MFA if direct bypass paths are blocked and the design is validated.",
    "question_th": "อุปกรณ์เก่าไม่รองรับ MFA มาตรการใดลดการเข้าถึงโดยไม่ได้รับอนุญาตเป็นมาตรการทดแทน?",
    "options_th": [
      "เพิ่มระยะเก็บบันทึก",
      "ปรับบันทึกการซื้อ",
      "เพิ่มความถี่สำรอง",
      "บังคับเข้าผ่านเกตเวย์ที่ใช้ MFA"
    ],
    "explanation_th": "A. ผิด: ช่วยตรวจย้อนหลังไม่ป้องกันการเข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ไม่จำกัดการเข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ช่วยกู้คืนไม่ควบคุมการเข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: เพิ่มการยืนยันตัวตนก่อนเข้าถึงอุปกรณ์ จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "An enforced MFA-protected gateway can compensate for a legacy device's missing native MFA if direct bypass paths are blocked and the design is validated.",
        "th": "เพิ่มการยืนยันตัวตนก่อนเข้าถึงอุปกรณ์ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Longer log retention preserves evidence for longer but does not directly enforce MFA on an access path or validate a threat indicator. This does not match the specific task or property in the question.",
          "text_th": "ช่วยตรวจย้อนหลังไม่ป้องกันการเข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Updating acquisition records does not add authentication protection to the legacy device. This does not match the specific task or property in the question.",
          "text_th": "ไม่จำกัดการเข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "More frequent backups can improve recovery options but do not directly authenticate access to a legacy device. This does not match the specific task or property in the question.",
          "text_th": "ช่วยกู้คืนไม่ควบคุมการเข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "An enforced MFA-protected gateway can compensate for a legacy device's missing native MFA if direct bypass paths are blocked and the design is validated.",
        "th": "Require access through an MFA-protected gateway → เพิ่มการยืนยันตัวตนก่อนเข้าถึงอุปกรณ์"
      }
    },
    "vocabulary": [
      {
        "en": "Extend log retention",
        "th": "เพิ่มระยะเก็บบันทึก"
      },
      {
        "en": "Update asset purchase records",
        "th": "ปรับบันทึกการซื้อ"
      },
      {
        "en": "Increase backup frequency",
        "th": "เพิ่มความถี่สำรอง"
      },
      {
        "en": "Require access through an MFA-protected gateway",
        "th": "บังคับเข้าผ่านเกตเวย์ที่ใช้ MFA"
      }
    ]
  },
  {
    "id": 1706,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which STRIDE category describes unauthorized modification of data?",
    "options": [
      "Information disclosure",
      "Spoofing",
      "Tampering",
      "Repudiation"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Information disclosure is unauthorized exposure of information. This does not match the specific task or property in the question.\nB. Incorrect: Spoofing presents a false identity or origin. This does not match the specific task or property in the question.\nC. Correct: Tampering is unauthorized alteration of information or system state.\nD. Incorrect: Repudiation concerns denying an action where adequate evidence or accountability is absent. This does not match the specific task or property in the question.",
    "short_explanation_en": "Tampering is unauthorized alteration of information or system state.",
    "question_th": "หมวด STRIDE ใดหมายถึงการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต?",
    "options_th": [
      "การเปิดเผยข้อมูล",
      "การปลอมตัว",
      "การแก้ไขโดยมิชอบ",
      "การปฏิเสธการกระทำ"
    ],
    "explanation_th": "A. ผิด: เปิดเผยข้อมูลแก่ผู้ไม่มีสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: แอบอ้างตัวตน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: เปลี่ยนข้อมูลหรือระบบโดยไม่ได้รับอนุญาต จึงตรงกับโจทย์\nD. ผิด: ปฏิเสธว่าเคยทำรายการ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Tampering is unauthorized alteration of information or system state.",
        "th": "เปลี่ยนข้อมูลหรือระบบโดยไม่ได้รับอนุญาต จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Information disclosure is unauthorized exposure of information. This does not match the specific task or property in the question.",
          "text_th": "เปิดเผยข้อมูลแก่ผู้ไม่มีสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Spoofing presents a false identity or origin. This does not match the specific task or property in the question.",
          "text_th": "แอบอ้างตัวตน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Repudiation concerns denying an action where adequate evidence or accountability is absent. This does not match the specific task or property in the question.",
          "text_th": "ปฏิเสธว่าเคยทำรายการ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Tampering is unauthorized alteration of information or system state.",
        "th": "Tampering → เปลี่ยนข้อมูลหรือระบบโดยไม่ได้รับอนุญาต"
      }
    },
    "vocabulary": [
      {
        "en": "Information disclosure",
        "th": "การเปิดเผยข้อมูล"
      },
      {
        "en": "Spoofing",
        "th": "การปลอมตัว"
      },
      {
        "en": "Tampering",
        "th": "การแก้ไขโดยมิชอบ"
      },
      {
        "en": "Repudiation",
        "th": "การปฏิเสธการกระทำ"
      }
    ]
  },
  {
    "id": 1012,
    "dom": 5,
    "question": "A detection rule must relate application exports to the accounts that requested them. Authentication logs reach the SIEM, but the application’s export audit records are not collected. Which change MOST directly addresses the visibility gap?",
    "options": [
      "Increase retention of the existing authentication records",
      "Correlate the existing sign-in records by account and source address",
      "Collect export records with account identifiers and timestamps",
      "Lower the threshold for failed-authentication alerts"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The missing source provides the export activity and context needed to relate it to authentication records. Option A is incorrect: Longer retention does not add the missing export activity. Option B is incorrect: This relates sign-ins but cannot identify export requests that the collected records do not contain. Option D is incorrect: A more sensitive login rule does not reveal which accounts exported application data.",
    "short_explanation_en": "The missing source provides the export activity and context needed to relate it to authentication records.",
    "question_th": "กฎตรวจจับต้องเชื่อมการส่งออกข้อมูลจากแอปกับบัญชีที่สั่งงาน มี Authentication logs เข้า SIEM แล้ว แต่ยังไม่เก็บ Export audit records ของแอป การเปลี่ยนแปลงใดแก้ช่องว่างการมองเห็นได้ตรงที่สุด?",
    "options_th": [
      "เพิ่มระยะเวลาเก็บ Authentication records ที่มีอยู่",
      "เชื่อมโยงบันทึกลงชื่อเข้าใช้เดิมตามบัญชีและที่อยู่ต้นทาง",
      "เก็บบันทึกการส่งออกพร้อมรหัสบัญชีและเวลา",
      "ลดเกณฑ์แจ้งเตือนการยืนยันตัวตนล้มเหลว"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: แหล่งข้อมูลที่ขาดให้กิจกรรมส่งออกและบริบทที่จำเป็นต่อการเชื่อมกับบันทึกยืนยันตัวตน\n- ข้อ A ไม่ถูกต้อง: การเก็บนานขึ้นไม่ได้เพิ่มข้อมูลกิจกรรมส่งออกที่ขาดอยู่\n- ข้อ B ไม่ถูกต้อง: ข้อนี้เชื่อมโยงการลงชื่อเข้าใช้ แต่ไม่ระบุคำขอส่งออกที่ไม่มีในบันทึกที่เก็บ\n- ข้อ D ไม่ถูกต้อง: กฎ Login ที่ไวขึ้นไม่ได้บอกว่าบัญชีใดส่งออกข้อมูลแอป",
    "explanation_detail": {
      "correct": {
        "en": "The missing source provides the export activity and context needed to relate it to authentication records.",
        "th": "แหล่งข้อมูลที่ขาดให้กิจกรรมส่งออกและบริบทที่จำเป็นต่อการเชื่อมกับบันทึกยืนยันตัวตน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Longer retention does not add the missing export activity.",
          "text_th": "การเก็บนานขึ้นไม่ได้เพิ่มข้อมูลกิจกรรมส่งออกที่ขาดอยู่"
        },
        {
          "letter": "B",
          "text_en": "This relates sign-ins but cannot identify export requests that the collected records do not contain.",
          "text_th": "ข้อนี้เชื่อมโยงการลงชื่อเข้าใช้ แต่ไม่ระบุคำขอส่งออกที่ไม่มีในบันทึกที่เก็บ"
        },
        {
          "letter": "D",
          "text_en": "A more sensitive login rule does not reveal which accounts exported application data.",
          "text_th": "กฎ Login ที่ไวขึ้นไม่ได้บอกว่าบัญชีใดส่งออกข้อมูลแอป"
        }
      ]
    }
  },
  {
    "id": 1584,
    "dom": 5,
    "difficulty": "medium",
    "question": "A software company signs its release. Which key creates the signature?",
    "options": [
      "The company's private key",
      "The company's public key",
      "The customer's private key",
      "The customer's public key"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The company uses its private signing key to create a digital signature under the applicable signature scheme.\nB. Incorrect: The public key verifies the signature rather than creating the company's private-key signature.\nC. Incorrect: The customer's private key would sign as that customer, not as the software publisher.\nD. Incorrect: The customer's public key does not create the publisher's signature.",
    "short_explanation_en": "The company uses its private signing key to create a digital signature under the applicable signature scheme.",
    "question_th": "บริษัทซอฟต์แวร์ลงลายมือชื่อรุ่นเผยแพร่ กุญแจใดใช้สร้างลายมือชื่อ?",
    "options_th": [
      "กุญแจส่วนตัวของบริษัท",
      "กุญแจสาธารณะของบริษัท",
      "กุญแจส่วนตัวของลูกค้า",
      "กุญแจสาธารณะของลูกค้า"
    ],
    "explanation_th": "A. ถูก: ผู้ลงลายมือชื่อใช้กุญแจส่วนตัว\nB. ผิด: ใช้ตรวจสอบลายมือชื่อ\nC. ผิด: ไม่ใช่กุญแจของผู้ลงนาม\nD. ผิด: ใช้เข้ารหัสให้ลูกค้าได้แต่ไม่ใช่ลงนามของบริษัท",
    "explanation_detail": {
      "correct": {
        "en": "The company uses its private signing key to create a digital signature under the applicable signature scheme.",
        "th": "ผู้ลงลายมือชื่อใช้กุญแจส่วนตัว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The public key verifies the signature rather than creating the company's private-key signature.",
          "text_th": "ใช้ตรวจสอบลายมือชื่อ"
        },
        {
          "letter": "C",
          "text_en": "The customer's private key would sign as that customer, not as the software publisher.",
          "text_th": "ไม่ใช่กุญแจของผู้ลงนาม"
        },
        {
          "letter": "D",
          "text_en": "The customer's public key does not create the publisher's signature.",
          "text_th": "ใช้เข้ารหัสให้ลูกค้าได้แต่ไม่ใช่ลงนามของบริษัท"
        }
      ],
      "exam_tip": {
        "en": "The company uses its private signing key to create a digital signature under the applicable signature scheme.",
        "th": "The company's private key = กุญแจส่วนตัวของบริษัท — ผู้ลงลายมือชื่อใช้กุญแจส่วนตัว"
      }
    },
    "vocabulary": [
      {
        "en": "create",
        "th": "สร้าง"
      },
      {
        "en": "sign",
        "th": "ลงลายมือชื่อ"
      }
    ]
  },
  {
    "id": 1644,
    "dom": 5,
    "difficulty": "easy",
    "question": "What describes data stored on a hard drive?",
    "options": [
      "Data in transit",
      "Hash collision",
      "Data in use",
      "Data at rest"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Data in transit is information moving between locations or systems. This does not match the specific task or property in the question.\nB. Incorrect: A hash collision is the term for different inputs producing the same hash value. This does not match the specific task or property in the question.\nC. Incorrect: Data in use is information actively being processed, such as values being handled in memory. This does not match the specific task or property in the question.\nD. Correct: Data at rest is information stored on media rather than actively moving across a connection.",
    "short_explanation_en": "Data at rest is information stored on media rather than actively moving across a connection.",
    "question_th": "คำใดอธิบายข้อมูลที่จัดเก็บบนฮาร์ดไดรฟ์?",
    "options_th": [
      "ข้อมูลระหว่างส่ง",
      "การชนกันของแฮช",
      "ข้อมูลขณะใช้งาน",
      "ข้อมูลขณะจัดเก็บ"
    ],
    "explanation_th": "A. ผิด: ข้อมูลที่กำลังเดินทางระหว่างระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ข้อมูลต่างกันให้ค่าแฮชเดียวกัน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ข้อมูลที่กำลังประมวลผล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ข้อมูลที่อยู่บนสื่อจัดเก็บ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Data at rest is information stored on media rather than actively moving across a connection.",
        "th": "ข้อมูลที่อยู่บนสื่อจัดเก็บ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Data in transit is information moving between locations or systems. This does not match the specific task or property in the question.",
          "text_th": "ข้อมูลที่กำลังเดินทางระหว่างระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A hash collision is the term for different inputs producing the same hash value. This does not match the specific task or property in the question.",
          "text_th": "ข้อมูลต่างกันให้ค่าแฮชเดียวกัน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Data in use is information actively being processed, such as values being handled in memory. This does not match the specific task or property in the question.",
          "text_th": "ข้อมูลที่กำลังประมวลผล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Data at rest is information stored on media rather than actively moving across a connection.",
        "th": "Rest = พักอยู่"
      }
    },
    "vocabulary": [
      {
        "en": "stored",
        "th": "ถูกจัดเก็บ"
      },
      {
        "en": "Data at rest",
        "th": "ข้อมูลขณะจัดเก็บ"
      }
    ]
  },
  {
    "id": 1665,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A team practices actual response procedures in a controlled environment. Which exercise fits?",
    "options": [
      "Threat modeling",
      "Tabletop exercise",
      "Functional exercise",
      "Audit log"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nB. Incorrect: A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.\nC. Correct: A functional exercise practices selected operational response functions in a controlled scenario rather than merely discussing them.\nD. Incorrect: An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
    "short_explanation_en": "A functional exercise practices selected operational response functions in a controlled scenario rather than merely discussing them.",
    "question_th": "ทีมฝึกปฏิบัติกระบวนการตอบสนองจริงในสภาพควบคุม การฝึกใดเหมาะ?",
    "options_th": [
      "การสร้างแบบจำลองภัย",
      "การซ้อมอภิปราย",
      "การซ้อมปฏิบัติหน้าที่",
      "บันทึกการตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ฝึกการดำเนินกระบวนการตอบสนองจริงในสภาพควบคุม จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A functional exercise practices selected operational response functions in a controlled scenario rather than merely discussing them.",
        "th": "ฝึกการดำเนินกระบวนการตอบสนองจริงในสภาพควบคุม จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.",
          "text_th": "อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
          "text_th": "บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A functional exercise practices selected operational response functions in a controlled scenario rather than merely discussing them.",
        "th": "Functional = ลงมือฝึก"
      }
    },
    "vocabulary": [
      {
        "en": "controlled",
        "th": "ควบคุม"
      },
      {
        "en": "Functional exercise",
        "th": "การซ้อมปฏิบัติหน้าที่"
      }
    ]
  },
  {
    "id": 1709,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which method helps verify that a collected evidence file has not changed?",
    "options": [
      "Change the file label",
      "Rename the evidence file",
      "Compare trusted hash values",
      "Compress the evidence file"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Changing a label changes metadata, not the evidence needed to establish unchanged file content. This does not match the specific task or property in the question.\nB. Incorrect: A name change does not verify the content of the evidence file. This does not match the specific task or property in the question.\nC. Correct: Comparing a collected file's hash with a trusted recorded reference supports detection of content changes when collection and preservation are controlled.\nD. Incorrect: Compression changes representation and size rather than proving that original evidence content is unchanged. This does not match the specific task or property in the question.",
    "short_explanation_en": "Comparing a collected file's hash with a trusted recorded reference supports detection of content changes when collection and preservation are controlled.",
    "question_th": "วิธีใดช่วยยืนยันว่าไฟล์หลักฐานไม่ถูกเปลี่ยน?",
    "options_th": [
      "เปลี่ยนป้ายไฟล์",
      "เปลี่ยนชื่อไฟล์หลักฐาน",
      "เปรียบเทียบค่าแฮชที่เชื่อถือได้",
      "บีบอัดไฟล์หลักฐาน"
    ],
    "explanation_th": "A. ผิด: ระบุประเภทไม่ตรวจเนื้อหา ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: เปลี่ยนชื่อไม่ตรวจเนื้อหา ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: ตรวจความเปลี่ยนแปลงของเนื้อหา จึงตรงกับโจทย์\nD. ผิด: ลดขนาดไม่ยืนยันความครบถ้วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Comparing a collected file's hash with a trusted recorded reference supports detection of content changes when collection and preservation are controlled.",
        "th": "ตรวจความเปลี่ยนแปลงของเนื้อหา จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Changing a label changes metadata, not the evidence needed to establish unchanged file content. This does not match the specific task or property in the question.",
          "text_th": "ระบุประเภทไม่ตรวจเนื้อหา ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "A name change does not verify the content of the evidence file. This does not match the specific task or property in the question.",
          "text_th": "เปลี่ยนชื่อไม่ตรวจเนื้อหา ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Compression changes representation and size rather than proving that original evidence content is unchanged. This does not match the specific task or property in the question.",
          "text_th": "ลดขนาดไม่ยืนยันความครบถ้วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Comparing a collected file's hash with a trusted recorded reference supports detection of content changes when collection and preservation are controlled.",
        "th": "Compare trusted hash values → ตรวจความเปลี่ยนแปลงของเนื้อหา"
      }
    },
    "vocabulary": [
      {
        "en": "Change the file label",
        "th": "เปลี่ยนป้ายไฟล์"
      },
      {
        "en": "Rename the evidence file",
        "th": "เปลี่ยนชื่อไฟล์หลักฐาน"
      },
      {
        "en": "Compare trusted hash values",
        "th": "เปรียบเทียบค่าแฮชที่เชื่อถือได้"
      },
      {
        "en": "Compress the evidence file",
        "th": "บีบอัดไฟล์หลักฐาน"
      }
    ]
  },
  {
    "id": 1708,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which testing approach provides no internal system knowledge to the tester?",
    "options": [
      "White-box testing",
      "Static analysis",
      "Gray-box testing",
      "Black-box testing"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: White-box testing gives the authorized tester detailed internal knowledge according to the engagement. This does not match the specific task or property in the question.\nB. Incorrect: Static analysis examines software artifacts without executing them rather than describing how much internal information an assessment provides. This does not match the specific task or property in the question.\nC. Incorrect: Gray-box testing supplies partial internal knowledge to the authorized tester. This does not match the specific task or property in the question.\nD. Correct: Black-box testing provides no internal system knowledge as specified by the assessment arrangement.",
    "short_explanation_en": "Black-box testing provides no internal system knowledge as specified by the assessment arrangement.",
    "question_th": "แนวทางทดสอบใดไม่ให้ข้อมูลภายในระบบแก่ผู้ทดสอบ?",
    "options_th": [
      "การทดสอบกล่องขาว",
      "การวิเคราะห์แบบสถิต",
      "การทดสอบกล่องเทา",
      "การทดสอบกล่องดำ"
    ],
    "explanation_th": "A. ผิด: ให้ข้อมูลภายในเต็มที่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ตรวจโค้ดโดยไม่รัน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ให้ข้อมูลภายในบางส่วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: ทดสอบโดยไม่มีความรู้ภายใน จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Black-box testing provides no internal system knowledge as specified by the assessment arrangement.",
        "th": "ทดสอบโดยไม่มีความรู้ภายใน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "White-box testing gives the authorized tester detailed internal knowledge according to the engagement. This does not match the specific task or property in the question.",
          "text_th": "ให้ข้อมูลภายในเต็มที่ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Static analysis examines software artifacts without executing them rather than describing how much internal information an assessment provides. This does not match the specific task or property in the question.",
          "text_th": "ตรวจโค้ดโดยไม่รัน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Gray-box testing supplies partial internal knowledge to the authorized tester. This does not match the specific task or property in the question.",
          "text_th": "ให้ข้อมูลภายในบางส่วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Black-box testing provides no internal system knowledge as specified by the assessment arrangement.",
        "th": "Black-box testing → ทดสอบโดยไม่มีความรู้ภายใน"
      }
    },
    "vocabulary": [
      {
        "en": "White-box testing",
        "th": "การทดสอบกล่องขาว"
      },
      {
        "en": "Static analysis",
        "th": "การวิเคราะห์แบบสถิต"
      },
      {
        "en": "Gray-box testing",
        "th": "การทดสอบกล่องเทา"
      },
      {
        "en": "Black-box testing",
        "th": "การทดสอบกล่องดำ"
      }
    ]
  },
  {
    "id": 1013,
    "dom": 5,
    "question": "Two validated alerts await triage. One shows ongoing unauthorized changes to a critical payment service. The other records many blocked probes against an isolated training host, with no signs of access. Policy prioritizes active business impact. Which alert has the higher priority?",
    "options": [
      "The training-host alert because it contains more attempts",
      "Both alerts equally because both involve unauthorized activity",
      "The payment-service alert because harmful activity is ongoing",
      "The training-host alert because repeated probes may precede a compromise"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Active unauthorized changes to a critical service meet the stated priority criterion more strongly than blocked probes. Option A is incorrect: Attempt volume does not outweigh the supplied evidence of active critical-service impact under this policy. Option B is incorrect: The policy requires differentiating actual business impact rather than treating all unauthorized activity alike. Option D is incorrect: Possible later compromise merits investigation, but the stated rule gives ongoing critical business harm higher priority.",
    "short_explanation_en": "Active unauthorized changes to a critical service meet the stated priority criterion more strongly than blocked probes.",
    "question_th": "มี Alert ที่ตรวจสอบแล้วสองรายการ รายการแรกพบการแก้ไขโดยไม่มีสิทธิ์ที่กำลังเกิดกับบริการชำระเงินสำคัญ อีกอันเป็นการ Probe จำนวนมากที่ถูกบล็อกบนเครื่องฝึกแยกส่วนโดยไม่พบการเข้าถึง นโยบายให้ความสำคัญกับผลกระทบต่อธุรกิจที่เกิดอยู่ ควรจัดลำดับใดสูงกว่า?",
    "options_th": [
      "Alert เครื่องฝึก เพราะมีความพยายามจำนวนมากกว่า",
      "ให้เท่ากัน เพราะทั้งคู่เกี่ยวข้องกับกิจกรรมที่ไม่มีสิทธิ์",
      "Alert บริการชำระเงิน เพราะกำลังเกิดกิจกรรมที่เป็นอันตราย",
      "แจ้งเตือนเครื่องฝึกอบรม เพราะการสแกนซ้ำอาจนำไปสู่การบุกรุก"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การแก้ไขที่ไม่มีสิทธิ์บนบริการสำคัญตรงเกณฑ์ผลกระทบที่เกิดอยู่มากกว่า Probe ที่ถูกบล็อก\n- ข้อ A ไม่ถูกต้อง: จำนวนครั้งไม่ได้เหนือกว่าหลักฐานผลกระทบที่กำลังเกิดกับบริการสำคัญตามนโยบายนี้\n- ข้อ B ไม่ถูกต้อง: นโยบายต้องแยกผลกระทบจริงต่อธุรกิจ ไม่ใช่จัดกิจกรรมที่ไม่มีสิทธิ์ทุกอย่างเท่ากัน\n- ข้อ D ไม่ถูกต้อง: โอกาสถูกบุกรุกภายหลังควรตรวจสอบ แต่กฎที่ระบุให้ความเสียหายต่อธุรกิจสำคัญที่กำลังเกิดมีลำดับสูงกว่า",
    "explanation_detail": {
      "correct": {
        "en": "Active unauthorized changes to a critical service meet the stated priority criterion more strongly than blocked probes.",
        "th": "การแก้ไขที่ไม่มีสิทธิ์บนบริการสำคัญตรงเกณฑ์ผลกระทบที่เกิดอยู่มากกว่า Probe ที่ถูกบล็อก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Attempt volume does not outweigh the supplied evidence of active critical-service impact under this policy.",
          "text_th": "จำนวนครั้งไม่ได้เหนือกว่าหลักฐานผลกระทบที่กำลังเกิดกับบริการสำคัญตามนโยบายนี้"
        },
        {
          "letter": "B",
          "text_en": "The policy requires differentiating actual business impact rather than treating all unauthorized activity alike.",
          "text_th": "นโยบายต้องแยกผลกระทบจริงต่อธุรกิจ ไม่ใช่จัดกิจกรรมที่ไม่มีสิทธิ์ทุกอย่างเท่ากัน"
        },
        {
          "letter": "D",
          "text_en": "Possible later compromise merits investigation, but the stated rule gives ongoing critical business harm higher priority.",
          "text_th": "โอกาสถูกบุกรุกภายหลังควรตรวจสอบ แต่กฎที่ระบุให้ความเสียหายต่อธุรกิจสำคัญที่กำลังเกิดมีลำดับสูงกว่า"
        }
      ]
    }
  },
  {
    "id": 1647,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which framework catalogs adversary tactics and techniques?",
    "options": [
      "MITRE ATT&CK",
      "Secure baseline",
      "Cyber Kill Chain",
      "STRIDE"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis.\nB. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nC. Incorrect: The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention. This does not match the specific task or property in the question.\nD. Incorrect: STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.",
    "short_explanation_en": "MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis.",
    "question_th": "กรอบใดรวบรวมยุทธวิธีและเทคนิคของฝ่ายโจมตี?",
    "options_th": [
      "กรอบไมเทอร์แอทแท็ก",
      "ค่ามาตรฐานความปลอดภัย",
      "ห่วงโซ่การโจมตีไซเบอร์",
      "กรอบสไตรด์"
    ],
    "explanation_th": "A. ถูก: ฐานความรู้ยุทธวิธีและเทคนิคของผู้โจมตี จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: อธิบายการโจมตีเป็นลำดับขั้น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: จัดหมวดภัยคุกคามหกประเภทในการสร้างแบบจำลองภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis.",
        "th": "ฐานความรู้ยุทธวิธีและเทคนิคของผู้โจมตี จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention. This does not match the specific task or property in the question.",
          "text_th": "อธิบายการโจมตีเป็นลำดับขั้น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.",
          "text_th": "จัดหมวดภัยคุกคามหกประเภทในการสร้างแบบจำลองภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis.",
        "th": "ATT&CK = พฤติกรรมผู้โจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "catalog",
        "th": "รวบรวมเป็นหมวด"
      },
      {
        "en": "MITRE ATT&CK",
        "th": "กรอบไมเทอร์แอทแท็ก"
      }
    ]
  },
  {
    "id": 1585,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A support screen should show only the last four digits of a customer's card number. Which technique fits?",
    "options": [
      "Full disk encryption",
      "Digital signing",
      "Data masking",
      "Data compression"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Full-disk encryption protects stored media rather than controlling which digits an authorized screen displays.\nB. Incorrect: Signing supports integrity and signer attribution rather than hiding selected digits.\nC. Correct: Data masking limits the displayed sensitive value, such as showing only the last four digits.\nD. Incorrect: Compression reduces representation size and does not selectively hide sensitive digits.",
    "short_explanation_en": "Data masking limits the displayed sensitive value, such as showing only the last four digits.",
    "question_th": "หน้าจอฝ่ายสนับสนุนควรแสดงเฉพาะเลขบัตรสี่ตัวท้าย เทคนิคใดเหมาะ?",
    "options_th": [
      "การเข้ารหัสทั้งดิสก์",
      "การลงลายมือชื่อดิจิทัล",
      "การปกปิดข้อมูล",
      "การบีบอัดข้อมูล"
    ],
    "explanation_th": "A. ผิด: ไม่จำกัดตัวเลขที่แสดงหลังปลดล็อก\nB. ผิด: ตรวจความถูกต้องไม่ใช่ซ่อนข้อมูล\nC. ถูก: ซ่อนส่วนที่ไม่จำเป็นต่อการใช้งาน\nD. ผิด: ลดขนาดไม่ซ่อนข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Data masking limits the displayed sensitive value, such as showing only the last four digits.",
        "th": "ซ่อนส่วนที่ไม่จำเป็นต่อการใช้งาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Full-disk encryption protects stored media rather than controlling which digits an authorized screen displays.",
          "text_th": "ไม่จำกัดตัวเลขที่แสดงหลังปลดล็อก"
        },
        {
          "letter": "B",
          "text_en": "Signing supports integrity and signer attribution rather than hiding selected digits.",
          "text_th": "ตรวจความถูกต้องไม่ใช่ซ่อนข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Compression reduces representation size and does not selectively hide sensitive digits.",
          "text_th": "ลดขนาดไม่ซ่อนข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Data masking limits the displayed sensitive value, such as showing only the last four digits.",
        "th": "Data masking = การปกปิดข้อมูล — ซ่อนส่วนที่ไม่จำเป็นต่อการใช้งาน"
      }
    },
    "vocabulary": [
      {
        "en": "digit",
        "th": "ตัวเลข"
      },
      {
        "en": "masking",
        "th": "การปกปิด"
      }
    ]
  },
  {
    "id": 1672,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A fake CEO email orders a finance clerk to pay a supplier. Which specific fraud fits?",
    "options": [
      "Vishing",
      "Smishing",
      "Whaling",
      "CEO fraud"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.\nB. Incorrect: Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.\nC. Incorrect: Whaling is phishing directed at senior executives or other high-value organizational targets. This does not match the specific task or property in the question.\nD. Correct: CEO fraud impersonates an executive to induce an unauthorized financial or other sensitive action.",
    "short_explanation_en": "CEO fraud impersonates an executive to induce an unauthorized financial or other sensitive action.",
    "question_th": "อีเมลปลอมจาก CEO สั่งพนักงานการเงินให้จ่ายเงินผู้ขาย การฉ้อโกงประเภทใดตรงที่สุด?",
    "options_th": [
      "ฟิชชิงทางเสียง",
      "ฟิชชิงทาง SMS",
      "ฟิชชิงผู้บริหาร",
      "การแอบอ้างผู้บริหาร"
    ],
    "explanation_th": "A. ผิด: หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: มุ่งเป้าไปยังผู้บริหารระดับสูง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: แอบอ้างผู้บริหารเพื่อหลอกให้ผู้อื่นดำเนินการ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "CEO fraud impersonates an executive to induce an unauthorized financial or other sensitive action.",
        "th": "แอบอ้างผู้บริหารเพื่อหลอกให้ผู้อื่นดำเนินการ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Whaling is phishing directed at senior executives or other high-value organizational targets. This does not match the specific task or property in the question.",
          "text_th": "มุ่งเป้าไปยังผู้บริหารระดับสูง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "CEO fraud impersonates an executive to induce an unauthorized financial or other sensitive action.",
        "th": "CEO Fraud = แอบอ้าง CEO"
      }
    },
    "vocabulary": [
      {
        "en": "supplier",
        "th": "ผู้ขาย"
      },
      {
        "en": "CEO fraud",
        "th": "การแอบอ้างผู้บริหาร"
      }
    ]
  },
  {
    "id": 1711,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which threat actor is sponsored by a government?",
    "options": [
      "Nation-state actor",
      "Negligent insider",
      "Hacktivist",
      "Cybercriminal"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government.\nB. Incorrect: A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.\nC. Incorrect: A hacktivist conducts cyber activity motivated by a political or ideological cause. This does not match the specific task or property in the question.\nD. Incorrect: A cybercriminal conducts illegal cyber activity, commonly for financial benefit. This does not match the specific task or property in the question.",
    "short_explanation_en": "A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government.",
    "question_th": "ผู้ก่อภัยประเภทใดได้รับการสนับสนุนจากรัฐบาล?",
    "options_th": [
      "ผู้ก่อภัยที่รัฐสนับสนุน",
      "บุคคลภายในที่ประมาท",
      "นักโจมตีเพื่ออุดมการณ์",
      "อาชญากรไซเบอร์"
    ],
    "explanation_th": "A. ถูก: ดำเนินการเพื่อผลประโยชน์ของรัฐ จึงตรงกับโจทย์\nB. ผิด: ก่อความเสี่ยงโดยไม่ตั้งใจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ขับเคลื่อนด้วยอุดมการณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: มักมุ่งผลประโยชน์ทางการเงิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government.",
        "th": "ดำเนินการเพื่อผลประโยชน์ของรัฐ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.",
          "text_th": "ก่อความเสี่ยงโดยไม่ตั้งใจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A hacktivist conducts cyber activity motivated by a political or ideological cause. This does not match the specific task or property in the question.",
          "text_th": "ขับเคลื่อนด้วยอุดมการณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A cybercriminal conducts illegal cyber activity, commonly for financial benefit. This does not match the specific task or property in the question.",
          "text_th": "มักมุ่งผลประโยชน์ทางการเงิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A nation-state actor conducts cyber activity on behalf of or with sponsorship from a government.",
        "th": "Nation-state actor → ดำเนินการเพื่อผลประโยชน์ของรัฐ"
      }
    },
    "vocabulary": [
      {
        "en": "Nation-state actor",
        "th": "ผู้ก่อภัยที่รัฐสนับสนุน"
      },
      {
        "en": "Negligent insider",
        "th": "บุคคลภายในที่ประมาท"
      },
      {
        "en": "Hacktivist",
        "th": "นักโจมตีเพื่ออุดมการณ์"
      },
      {
        "en": "Cybercriminal",
        "th": "อาชญากรไซเบอร์"
      }
    ]
  },
  {
    "id": 1710,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which term describes behavior suggesting an attack is underway rather than a known malicious file hash?",
    "options": [
      "Security baseline",
      "Indicator of compromise",
      "Indicator of attack",
      "Asset inventory"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nB. Incorrect: An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated. This does not match the specific task or property in the question.\nC. Correct: An indicator of attack highlights behavior suggesting an attack or its progression; the term is not proof of malicious intent on its own.\nD. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
    "short_explanation_en": "An indicator of attack highlights behavior suggesting an attack or its progression; the term is not proof of malicious intent on its own.",
    "question_th": "คำใดหมายถึงพฤติกรรมที่บ่งชี้ว่าการโจมตีกำลังเกิดขึ้น แทนค่าแฮชไฟล์อันตรายที่ทราบแล้ว?",
    "options_th": [
      "ค่ามาตรฐานความปลอดภัย",
      "ตัวบ่งชี้การบุกรุก",
      "ตัวบ่งชี้การโจมตี",
      "บัญชีทรัพย์สิน"
    ],
    "explanation_th": "A. ผิด: ค่ากำหนดที่อนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: มักเป็นร่องรอยการบุกรุก เช่น ค่าแฮช ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: เน้นพฤติกรรมและเจตนาการโจมตี จึงตรงกับโจทย์\nD. ผิด: รายการทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "An indicator of attack highlights behavior suggesting an attack or its progression; the term is not proof of malicious intent on its own.",
        "th": "เน้นพฤติกรรมและเจตนาการโจมตี จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่ากำหนดที่อนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated. This does not match the specific task or property in the question.",
          "text_th": "มักเป็นร่องรอยการบุกรุก เช่น ค่าแฮช ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "รายการทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "An indicator of attack highlights behavior suggesting an attack or its progression; the term is not proof of malicious intent on its own.",
        "th": "Indicator of attack → เน้นพฤติกรรมและเจตนาการโจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "Security baseline",
        "th": "ค่ามาตรฐานความปลอดภัย"
      },
      {
        "en": "Indicator of compromise",
        "th": "ตัวบ่งชี้การบุกรุก"
      },
      {
        "en": "Indicator of attack",
        "th": "ตัวบ่งชี้การโจมตี"
      },
      {
        "en": "Asset inventory",
        "th": "บัญชีทรัพย์สิน"
      }
    ]
  },
  {
    "id": 1014,
    "dom": 5,
    "question": "A junior analyst validates suspicious activity involving a privileged account. The playbook requires the incident lead to approve any account restriction; the analyst may collect records and escalate. No approval has been issued. What is the MOST appropriate next action?",
    "options": [
      "Collect another day of account activity before notifying the incident lead",
      "Escalate the evidence to the incident lead for a response decision",
      "Restrict the account and request retrospective approval",
      "Ask the account owner to approve restricting their own account"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Escalation follows the stated authority boundary and supplies the decision maker with validated evidence. Option A is incorrect: More evidence can be collected, but validated privileged-account activity should already be escalated to the decision-maker. Option C is incorrect: The stated playbook requires approval before this action; no emergency exception is provided. Option D is incorrect: The playbook assigns restriction approval to the incident lead, not to the account owner.",
    "short_explanation_en": "Escalation follows the stated authority boundary and supplies the decision maker with validated evidence.",
    "question_th": "นักวิเคราะห์ระดับเริ่มต้นตรวจสอบกิจกรรมน่าสงสัยของบัญชีสิทธิ์สูงแล้ว Playbook กำหนดให้ Incident lead อนุมัติก่อนจำกัดบัญชี โดยนักวิเคราะห์เก็บบันทึกและ Escalate ได้ ขณะนี้ยังไม่มีการอนุมัติ ควรทำอะไรต่ออย่างเหมาะสมที่สุด?",
    "options_th": [
      "เก็บกิจกรรมบัญชีเพิ่มอีกหนึ่งวันก่อนแจ้งหัวหน้าเหตุการณ์",
      "ส่งหลักฐานให้ Incident lead เพื่อพิจารณาการตอบสนอง",
      "จำกัดบัญชีก่อนแล้วขออนุมัติย้อนหลัง",
      "ขอให้เจ้าของบัญชีอนุมัติการจำกัดบัญชีของตน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การ Escalate เป็นไปตามขอบเขตอำนาจและให้หลักฐานที่ตรวจสอบแล้วแก่ผู้ตัดสินใจ\n- ข้อ A ไม่ถูกต้อง: เก็บหลักฐานเพิ่มได้ แต่ควรยกระดับกิจกรรมบัญชีสิทธิ์สูงที่ตรวจสอบแล้วให้ผู้มีอำนาจตัดสินใจ\n- ข้อ C ไม่ถูกต้อง: Playbook ที่ระบุต้องอนุมัติก่อน และโจทย์ไม่ได้ให้ข้อยกเว้นฉุกเฉิน\n- ข้อ D ไม่ถูกต้อง: คู่มือกำหนดให้หัวหน้าเหตุการณ์อนุมัติการจำกัด ไม่ใช่เจ้าของบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Escalation follows the stated authority boundary and supplies the decision maker with validated evidence.",
        "th": "การ Escalate เป็นไปตามขอบเขตอำนาจและให้หลักฐานที่ตรวจสอบแล้วแก่ผู้ตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More evidence can be collected, but validated privileged-account activity should already be escalated to the decision-maker.",
          "text_th": "เก็บหลักฐานเพิ่มได้ แต่ควรยกระดับกิจกรรมบัญชีสิทธิ์สูงที่ตรวจสอบแล้วให้ผู้มีอำนาจตัดสินใจ"
        },
        {
          "letter": "C",
          "text_en": "The stated playbook requires approval before this action; no emergency exception is provided.",
          "text_th": "Playbook ที่ระบุต้องอนุมัติก่อน และโจทย์ไม่ได้ให้ข้อยกเว้นฉุกเฉิน"
        },
        {
          "letter": "D",
          "text_en": "The playbook assigns restriction approval to the incident lead, not to the account owner.",
          "text_th": "คู่มือกำหนดให้หัวหน้าเหตุการณ์อนุมัติการจำกัด ไม่ใช่เจ้าของบัญชี"
        }
      ]
    }
  },
  {
    "id": 1650,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which actor is typically motivated by political activism?",
    "options": [
      "Hacktivist",
      "Malicious insider",
      "Negligent insider",
      "Cybercriminal"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A hacktivist conducts cyber activity motivated by a political or ideological cause.\nB. Incorrect: A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit. This does not match the specific task or property in the question.\nC. Incorrect: A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.\nD. Incorrect: A cybercriminal conducts illegal cyber activity, commonly for financial benefit. This does not match the specific task or property in the question.",
    "short_explanation_en": "A hacktivist conducts cyber activity motivated by a political or ideological cause.",
    "question_th": "ผู้ก่อภัยใดมักมีแรงจูงใจจากการเคลื่อนไหวทางการเมือง?",
    "options_th": [
      "นักโจมตีเพื่ออุดมการณ์",
      "บุคคลภายในที่ประสงค์ร้าย",
      "บุคคลภายในที่ประมาท",
      "อาชญากรไซเบอร์"
    ],
    "explanation_th": "A. ถูก: มักมีแรงจูงใจทางการเมืองหรือสังคม จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: จงใจใช้สิทธิ์หรือความรู้ภายในก่อความเสียหาย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: มักโจมตีเพื่อผลประโยชน์ทางการเงิน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A hacktivist conducts cyber activity motivated by a political or ideological cause.",
        "th": "มักมีแรงจูงใจทางการเมืองหรือสังคม จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit. This does not match the specific task or property in the question.",
          "text_th": "จงใจใช้สิทธิ์หรือความรู้ภายในก่อความเสียหาย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.",
          "text_th": "ก่อความเสี่ยงโดยไม่ตั้งใจจากความประมาท ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A cybercriminal conducts illegal cyber activity, commonly for financial benefit. This does not match the specific task or property in the question.",
          "text_th": "มักโจมตีเพื่อผลประโยชน์ทางการเงิน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A hacktivist conducts cyber activity motivated by a political or ideological cause.",
        "th": "Hack + Activist"
      }
    },
    "vocabulary": [
      {
        "en": "activism",
        "th": "การเคลื่อนไหว"
      },
      {
        "en": "Hacktivist",
        "th": "นักโจมตีเพื่ออุดมการณ์"
      }
    ]
  },
  {
    "id": 1586,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An analyst needs to reconstruct the order of events across several servers. Which control helps most?",
    "options": [
      "Encrypted backup archives",
      "Longer password requirements",
      "Separate administrator accounts",
      "Synchronized system clocks"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Backup archives preserve copies but do not align timestamps across live systems.\nB. Incorrect: Password length does not synchronize event timestamps.\nC. Incorrect: Separate accounts improve attribution but do not correct inconsistent clocks.\nD. Correct: Synchronized clocks make timestamps from different servers comparable when reconstructing the event sequence.",
    "short_explanation_en": "Synchronized clocks make timestamps from different servers comparable when reconstructing the event sequence.",
    "question_th": "นักวิเคราะห์ต้องเรียงลำดับเหตุการณ์จากหลายเซิร์ฟเวอร์ มาตรการใดช่วยมากที่สุด?",
    "options_th": [
      "คลังสำรองที่เข้ารหัส",
      "ข้อกำหนดรหัสผ่านที่ยาวขึ้น",
      "บัญชีผู้ดูแลแยกกัน",
      "นาฬิการะบบที่ตรงกัน"
    ],
    "explanation_th": "A. ผิด: ปกป้องข้อมูลแต่ไม่จัดเวลา\nB. ผิด: ไม่ช่วยเรียงเหตุการณ์\nC. ผิด: ช่วยระบุตัวบุคคลไม่ใช่เวลา\nD. ถูก: ทำให้เปรียบเทียบเวลาได้",
    "explanation_detail": {
      "correct": {
        "en": "Synchronized clocks make timestamps from different servers comparable when reconstructing the event sequence.",
        "th": "ทำให้เปรียบเทียบเวลาได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Backup archives preserve copies but do not align timestamps across live systems.",
          "text_th": "ปกป้องข้อมูลแต่ไม่จัดเวลา"
        },
        {
          "letter": "B",
          "text_en": "Password length does not synchronize event timestamps.",
          "text_th": "ไม่ช่วยเรียงเหตุการณ์"
        },
        {
          "letter": "C",
          "text_en": "Separate accounts improve attribution but do not correct inconsistent clocks.",
          "text_th": "ช่วยระบุตัวบุคคลไม่ใช่เวลา"
        }
      ],
      "exam_tip": {
        "en": "Synchronized clocks make timestamps from different servers comparable when reconstructing the event sequence.",
        "th": "Synchronized system clocks = นาฬิการะบบที่ตรงกัน — ทำให้เปรียบเทียบเวลาได้"
      }
    },
    "vocabulary": [
      {
        "en": "reconstruct",
        "th": "สร้างลำดับย้อนหลัง"
      },
      {
        "en": "synchronized",
        "th": "ตรงกัน"
      }
    ]
  },
  {
    "id": 1713,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which activity records the location and movement of company laptops?",
    "options": [
      "Patch testing",
      "Asset tracking",
      "Threat modeling",
      "Log correlation"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.\nB. Correct: Asset tracking records where assets are and how their custody or location changes.\nC. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nD. Incorrect: Correlation connects related events from multiple records or sources to understand their context. This does not match the specific task or property in the question.",
    "short_explanation_en": "Asset tracking records where assets are and how their custody or location changes.",
    "question_th": "กิจกรรมใดบันทึกตำแหน่งและการเคลื่อนย้ายแล็ปท็อปบริษัท?",
    "options_th": [
      "การทดสอบแพตช์",
      "การติดตามทรัพย์สิน",
      "การจำลองภัย",
      "การเชื่อมโยงบันทึก"
    ],
    "explanation_th": "A. ผิด: ตรวจผลการอัปเดต ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ติดตามตำแหน่งและการเคลื่อนย้าย จึงตรงกับโจทย์\nC. ผิด: วิเคราะห์ภัยที่เป็นไปได้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: เชื่อมเหตุการณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Asset tracking records where assets are and how their custody or location changes.",
        "th": "ติดตามตำแหน่งและการเคลื่อนย้าย จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.",
          "text_th": "ตรวจผลการอัปเดต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "วิเคราะห์ภัยที่เป็นไปได้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Correlation connects related events from multiple records or sources to understand their context. This does not match the specific task or property in the question.",
          "text_th": "เชื่อมเหตุการณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Asset tracking records where assets are and how their custody or location changes.",
        "th": "Asset tracking → ติดตามตำแหน่งและการเคลื่อนย้าย"
      }
    },
    "vocabulary": [
      {
        "en": "Patch testing",
        "th": "การทดสอบแพตช์"
      },
      {
        "en": "Asset tracking",
        "th": "การติดตามทรัพย์สิน"
      },
      {
        "en": "Threat modeling",
        "th": "การจำลองภัย"
      },
      {
        "en": "Log correlation",
        "th": "การเชื่อมโยงบันทึก"
      }
    ]
  },
  {
    "id": 1673,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A designer identifies trust boundaries and possible attacks before coding. Which activity fits?",
    "options": [
      "Patch verification",
      "DAST",
      "Threat modeling",
      "Vulnerability scanning"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Patch verification checks the target system to establish that the intended update is actually installed. This does not match the specific task or property in the question.\nB. Incorrect: Dynamic application security testing assesses a running application through authorized interactions and observed responses. This does not match the specific task or property in the question.\nC. Correct: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation.\nD. Incorrect: Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation. This does not match the specific task or property in the question.",
    "short_explanation_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation.",
    "question_th": "ผู้ออกแบบระบุขอบเขตความเชื่อถือและการโจมตีที่เป็นไปได้ก่อนเขียนโค้ด กิจกรรมใดเหมาะ?",
    "options_th": [
      "การตรวจยืนยันแพตช์",
      "การทดสอบแบบไดนามิก",
      "การสร้างแบบจำลองภัย",
      "การสแกนช่องโหว่"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ค้นหาช่องโหว่ที่อาจมีอยู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation.",
        "th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Patch verification checks the target system to establish that the intended update is actually installed. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Dynamic application security testing assesses a running application through authorized interactions and observed responses. This does not match the specific task or property in the question.",
          "text_th": "ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation. This does not match the specific task or property in the question.",
          "text_th": "ค้นหาช่องโหว่ที่อาจมีอยู่ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation.",
        "th": "Model ก่อน Build"
      }
    },
    "vocabulary": [
      {
        "en": "trust boundary",
        "th": "ขอบเขตความเชื่อถือ"
      },
      {
        "en": "Threat modeling",
        "th": "การสร้างแบบจำลองภัย"
      }
    ]
  },
  {
    "id": 1712,
    "dom": 5,
    "difficulty": "medium",
    "question": "An analyst receives a threat feed containing old malicious IP addresses. What should happen before blocking them?",
    "options": [
      "Run a tabletop exercise",
      "Increase log retention",
      "Validate relevance and freshness",
      "Change asset labels"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A tabletop exercise practices incident decisions rather than validating whether a particular stale indicator should be blocked. This does not match the specific task or property in the question.\nB. Incorrect: Longer log retention preserves evidence for longer but does not directly enforce MFA on an access path or validate a threat indicator. This does not match the specific task or property in the question.\nC. Correct: Check whether the indicator is current and applicable before acting, since ownership, use and threat context can change.\nD. Incorrect: Changing labels does not validate the current threat status of an IP address. This does not match the specific task or property in the question.",
    "short_explanation_en": "Check whether the indicator is current and applicable before acting, since ownership, use and threat context can change.",
    "question_th": "นักวิเคราะห์ได้รับรายการไอพีอันตรายเก่า ควรทำอะไรก่อนบล็อก?",
    "options_th": [
      "ฝึกอภิปรายสถานการณ์",
      "เพิ่มระยะเก็บบันทึก",
      "ตรวจสอบความเกี่ยวข้องและความสดใหม่",
      "เปลี่ยนป้ายทรัพย์สิน"
    ],
    "explanation_th": "A. ผิด: ทดสอบแผนตอบสนอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ช่วยเก็บหลักฐานแต่ไม่ยืนยันไอพี ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: ลดความเสี่ยงจากตัวบ่งชี้ล้าสมัย จึงตรงกับโจทย์\nD. ผิด: เปลี่ยนการระบุประเภท ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Check whether the indicator is current and applicable before acting, since ownership, use and threat context can change.",
        "th": "ลดความเสี่ยงจากตัวบ่งชี้ล้าสมัย จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A tabletop exercise practices incident decisions rather than validating whether a particular stale indicator should be blocked. This does not match the specific task or property in the question.",
          "text_th": "ทดสอบแผนตอบสนอง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Longer log retention preserves evidence for longer but does not directly enforce MFA on an access path or validate a threat indicator. This does not match the specific task or property in the question.",
          "text_th": "ช่วยเก็บหลักฐานแต่ไม่ยืนยันไอพี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Changing labels does not validate the current threat status of an IP address. This does not match the specific task or property in the question.",
          "text_th": "เปลี่ยนการระบุประเภท ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Check whether the indicator is current and applicable before acting, since ownership, use and threat context can change.",
        "th": "Validate relevance and freshness → ลดความเสี่ยงจากตัวบ่งชี้ล้าสมัย"
      }
    },
    "vocabulary": [
      {
        "en": "Run a tabletop exercise",
        "th": "ฝึกอภิปรายสถานการณ์"
      },
      {
        "en": "Increase log retention",
        "th": "เพิ่มระยะเก็บบันทึก"
      },
      {
        "en": "Validate relevance and freshness",
        "th": "ตรวจสอบความเกี่ยวข้องและความสดใหม่"
      },
      {
        "en": "Change asset labels",
        "th": "เปลี่ยนป้ายทรัพย์สิน"
      }
    ]
  },
  {
    "id": 1651,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which method finds potential known weaknesses in systems?",
    "options": [
      "Tabletop exercise",
      "Threat modeling",
      "Vulnerability scanning",
      "Chain of custody"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.\nB. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nC. Correct: Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation.\nD. Incorrect: Chain of custody records possession, transfers and handling of evidence in an accountable sequence. This does not match the specific task or property in the question.",
    "short_explanation_en": "Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation.",
    "question_th": "วิธีใดค้นหาช่องโหว่ที่รู้จักซึ่งอาจมีในระบบ?",
    "options_th": [
      "การซ้อมอภิปราย",
      "การสร้างแบบจำลองภัย",
      "การสแกนช่องโหว่",
      "ลำดับการครอบครองหลักฐาน"
    ],
    "explanation_th": "A. ผิด: อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ค้นหาช่องโหว่ที่อาจมีอยู่ จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: บันทึกผู้ครอบครองและการส่งต่อหลักฐาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation.",
        "th": "ค้นหาช่องโหว่ที่อาจมีอยู่ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.",
          "text_th": "อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Chain of custody records possession, transfers and handling of evidence in an accountable sequence. This does not match the specific task or property in the question.",
          "text_th": "บันทึกผู้ครอบครองและการส่งต่อหลักฐาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Vulnerability scanning identifies potential weaknesses or known vulnerable conditions that require contextual validation.",
        "th": "Scan = ค้นช่องโหว่"
      }
    },
    "vocabulary": [
      {
        "en": "weakness",
        "th": "จุดอ่อน"
      },
      {
        "en": "Vulnerability scanning",
        "th": "การสแกนช่องโหว่"
      }
    ]
  },
  {
    "id": 1015,
    "dom": 5,
    "question": "A rule is intended to detect unauthorized privileged scans. It flags a scan outside its usual window. Investigation confirms the scan was approved under a documented exception and no unauthorized activity occurred. Relative to the intended detection purpose, how is this alert classified?",
    "options": [
      "False negative",
      "True negative",
      "True positive",
      "False positive"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The detector signaled suspicious activity, but investigation established an authorized benign exception. Option A is incorrect: A false negative requires a relevant harmful condition that the detector missed; this detector did alert. Option B is incorrect: A true negative would involve no alert for the benign activity; an alert was produced here. Option C is incorrect: The investigation did not establish the unauthorized condition the rule was intended to detect.",
    "short_explanation_en": "The detector signaled suspicious activity, but investigation established an authorized benign exception.",
    "question_th": "กฎมีเป้าหมายตรวจจับ Privileged scan ที่ไม่ได้รับอนุญาต และแจ้ง Scan นอกช่วงปกติ การตรวจสอบยืนยันว่า Scan อนุมัติตามข้อยกเว้นที่บันทึกไว้และไม่มีกิจกรรมที่ไม่มีสิทธิ์ เมื่อเทียบกับเป้าหมายตรวจจับ Alert นี้จัดเป็นประเภทใด?",
    "options_th": [
      "ผลลบลวง (False negative)",
      "ผลลบจริง (True negative)",
      "ผลบวกจริง (True positive)",
      "ผลบวกลวง (False positive)"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ระบบแจ้งกิจกรรมน่าสงสัย แต่การตรวจยืนยันว่าเป็นข้อยกเว้นที่อนุมัติและไม่เป็นอันตราย\n- ข้อ A ไม่ถูกต้อง: False negative ต้องมีภาวะอันตรายที่ระบบพลาด แต่กรณีนี้ระบบแจ้งเตือน\n- ข้อ B ไม่ถูกต้อง: True negative คือไม่แจ้งสำหรับกิจกรรมที่ไม่เป็นภัย แต่กรณีนี้มี Alert\n- ข้อ C ไม่ถูกต้อง: การตรวจสอบไม่ได้พบเงื่อนไขที่ไม่มีสิทธิ์ซึ่งกฎตั้งใจตรวจจับ",
    "explanation_detail": {
      "correct": {
        "en": "The detector signaled suspicious activity, but investigation established an authorized benign exception.",
        "th": "ระบบแจ้งกิจกรรมน่าสงสัย แต่การตรวจยืนยันว่าเป็นข้อยกเว้นที่อนุมัติและไม่เป็นอันตราย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A false negative requires a relevant harmful condition that the detector missed; this detector did alert.",
          "text_th": "False negative ต้องมีภาวะอันตรายที่ระบบพลาด แต่กรณีนี้ระบบแจ้งเตือน"
        },
        {
          "letter": "B",
          "text_en": "A true negative would involve no alert for the benign activity; an alert was produced here.",
          "text_th": "True negative คือไม่แจ้งสำหรับกิจกรรมที่ไม่เป็นภัย แต่กรณีนี้มี Alert"
        },
        {
          "letter": "C",
          "text_en": "The investigation did not establish the unauthorized condition the rule was intended to detect.",
          "text_th": "การตรวจสอบไม่ได้พบเงื่อนไขที่ไม่มีสิทธิ์ซึ่งกฎตั้งใจตรวจจับ"
        }
      ]
    }
  },
  {
    "id": 1587,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A malicious service remains on an isolated host. Which action addresses eradication?",
    "options": [
      "Review the incident timeline",
      "Return the host to production",
      "Block the host's network access",
      "Remove the malicious service"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Timeline review supports analysis but does not remove the persistent malicious service.\nB. Incorrect: Returning the host before removing the service leaves the known threat in place.\nC. Incorrect: Network blocking supports containment but does not remove malware already on the host.\nD. Correct: Removing the malicious service addresses eradication after appropriate evidence preservation and authorization.",
    "short_explanation_en": "Removing the malicious service addresses eradication after appropriate evidence preservation and authorization.",
    "question_th": "บริการอันตรายยังอยู่บนเครื่องที่แยกแล้ว การกระทำใดเป็นการกำจัดภัย?",
    "options_th": [
      "ทบทวนลำดับเหตุการณ์",
      "นำเครื่องกลับระบบจริง",
      "ปิดการเข้าถึงเครือข่ายของเครื่อง",
      "กำจัดบริการอันตราย"
    ],
    "explanation_th": "A. ผิด: เป็นการวิเคราะห์หรือทบทวน\nB. ผิด: เป็น recovery และยังไม่ปลอดภัย\nC. ผิด: เป็น containment\nD. ถูก: กำจัดองค์ประกอบภัย",
    "explanation_detail": {
      "correct": {
        "en": "Removing the malicious service addresses eradication after appropriate evidence preservation and authorization.",
        "th": "กำจัดองค์ประกอบภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Timeline review supports analysis but does not remove the persistent malicious service.",
          "text_th": "เป็นการวิเคราะห์หรือทบทวน"
        },
        {
          "letter": "B",
          "text_en": "Returning the host before removing the service leaves the known threat in place.",
          "text_th": "เป็น recovery และยังไม่ปลอดภัย"
        },
        {
          "letter": "C",
          "text_en": "Network blocking supports containment but does not remove malware already on the host.",
          "text_th": "เป็น containment"
        }
      ],
      "exam_tip": {
        "en": "Removing the malicious service addresses eradication after appropriate evidence preservation and authorization.",
        "th": "Remove the malicious service = กำจัดบริการอันตราย — กำจัดองค์ประกอบภัย"
      }
    },
    "vocabulary": [
      {
        "en": "remain",
        "th": "ยังคงอยู่"
      },
      {
        "en": "remove",
        "th": "กำจัด"
      }
    ]
  },
  {
    "id": 1714,
    "dom": 5,
    "difficulty": "easy",
    "question": "What describes normal activity that correctly generates no security alert?",
    "options": [
      "True negative",
      "False positive",
      "True positive",
      "False negative"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert.\nB. Incorrect: A false positive incorrectly flags benign activity as malicious. This does not match the specific task or property in the question.\nC. Incorrect: A true positive correctly identifies a real malicious condition. This does not match the specific task or property in the question.\nD. Incorrect: A false negative occurs when malicious activity is present but the detector does not identify it. This does not match the specific task or property in the question.",
    "short_explanation_en": "A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert.",
    "question_th": "กิจกรรมปกติที่ระบบไม่แจ้งเตือนอย่างถูกต้องเรียกว่าอะไร?",
    "options_th": [
      "ผลลบจริง",
      "ผลบวกเทียม",
      "ผลบวกจริง",
      "ผลลบเทียม"
    ],
    "explanation_th": "A. ถูก: ไม่แจ้งเตือนเมื่อไม่มีภัย จึงตรงกับโจทย์\nB. ผิด: แจ้งเตือนกิจกรรมปกติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: แจ้งเตือนภัยจริง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: พลาดภัยจริง ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert.",
        "th": "ไม่แจ้งเตือนเมื่อไม่มีภัย จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A false positive incorrectly flags benign activity as malicious. This does not match the specific task or property in the question.",
          "text_th": "แจ้งเตือนกิจกรรมปกติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A true positive correctly identifies a real malicious condition. This does not match the specific task or property in the question.",
          "text_th": "แจ้งเตือนภัยจริง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A false negative occurs when malicious activity is present but the detector does not identify it. This does not match the specific task or property in the question.",
          "text_th": "พลาดภัยจริง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A true negative correctly identifies normal or non-malicious activity as not requiring an attack alert.",
        "th": "True negative → ไม่แจ้งเตือนเมื่อไม่มีภัย"
      }
    },
    "vocabulary": [
      {
        "en": "True negative",
        "th": "ผลลบจริง"
      },
      {
        "en": "False positive",
        "th": "ผลบวกเทียม"
      },
      {
        "en": "True positive",
        "th": "ผลบวกจริง"
      },
      {
        "en": "False negative",
        "th": "ผลลบเทียม"
      }
    ]
  },
  {
    "id": 1682,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "The evidence policy requires recording each person who receives a disk. What does this maintain?",
    "options": [
      "Asset inventory",
      "Chain of custody",
      "Threat modeling",
      "Change approval"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.\nB. Correct: Chain of custody records possession, transfers and handling of evidence in an accountable sequence.\nC. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nD. Incorrect: Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
    "short_explanation_en": "Chain of custody records possession, transfers and handling of evidence in an accountable sequence.",
    "question_th": "นโยบายหลักฐานกำหนดให้บันทึกทุกคนที่รับดิสก์ สิ่งนี้รักษาอะไร?",
    "options_th": [
      "ทะเบียนสินทรัพย์",
      "ลำดับการครอบครองหลักฐาน",
      "การสร้างแบบจำลองภัย",
      "การอนุมัติการเปลี่ยนแปลง"
    ],
    "explanation_th": "A. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: บันทึกผู้ครอบครองและการส่งต่อหลักฐาน จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Chain of custody records possession, transfers and handling of evidence in an accountable sequence.",
        "th": "บันทึกผู้ครอบครองและการส่งต่อหลักฐาน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
          "text_th": "ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Chain of custody records possession, transfers and handling of evidence in an accountable sequence.",
        "th": "Custody = ใครถือหลักฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "receives",
        "th": "ได้รับ"
      },
      {
        "en": "Chain of custody",
        "th": "ลำดับการครอบครองหลักฐาน"
      }
    ]
  },
  {
    "id": 1652,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which method analyzes source code without executing it?",
    "options": [
      "DAST",
      "SAST",
      "Threat modeling",
      "Tabletop exercise"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Dynamic application security testing assesses a running application through authorized interactions and observed responses. This does not match the specific task or property in the question.\nB. Correct: Static application security testing examines code or related artifacts without executing the target application.\nC. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nD. Incorrect: A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.",
    "short_explanation_en": "Static application security testing examines code or related artifacts without executing the target application.",
    "question_th": "วิธีใดวิเคราะห์ซอร์สโค้ดโดยไม่รัน?",
    "options_th": [
      "การทดสอบแบบไดนามิก",
      "การทดสอบแบบสถิต",
      "การสร้างแบบจำลองภัย",
      "การซ้อมอภิปราย"
    ],
    "explanation_th": "A. ผิด: ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: วิเคราะห์โค้ดโดยไม่ต้องรันแอปพลิเคชัน จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Static application security testing examines code or related artifacts without executing the target application.",
        "th": "วิเคราะห์โค้ดโดยไม่ต้องรันแอปพลิเคชัน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Dynamic application security testing assesses a running application through authorized interactions and observed responses. This does not match the specific task or property in the question.",
          "text_th": "ทดสอบแอปพลิเคชันที่กำลังทำงาน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.",
          "text_th": "อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Static application security testing examines code or related artifacts without executing the target application.",
        "th": "Static = ไม่รัน"
      }
    },
    "vocabulary": [
      {
        "en": "execute",
        "th": "รัน"
      },
      {
        "en": "SAST",
        "th": "การทดสอบแบบสถิต"
      }
    ]
  },
  {
    "id": 1716,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which attack copies a legitimate email and replaces its attachment with a malicious one?",
    "options": [
      "Smishing",
      "Clone phishing",
      "Quishing",
      "Vishing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.\nB. Correct: Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment.\nC. Incorrect: Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.\nD. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
    "short_explanation_en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment.",
    "question_th": "การโจมตีใดเลียนแบบอีเมลจริงแล้วแทนไฟล์แนบด้วยไฟล์อันตราย?",
    "options_th": [
      "ฟิชชิงทาง SMS",
      "ฟิชชิงเลียนแบบ",
      "ฟิชชิงผ่าน QR",
      "ฟิชชิงทางเสียง"
    ],
    "explanation_th": "A. ผิด: หลอกผ่านข้อความโทรศัพท์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: คัดลอกข้อความที่น่าเชื่อถือและเปลี่ยนส่วนอันตราย จึงตรงกับโจทย์\nC. ผิด: หลอกผ่านคิวอาร์โค้ด ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: หลอกผ่านเสียง ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment.",
        "th": "คัดลอกข้อความที่น่าเชื่อถือและเปลี่ยนส่วนอันตราย จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกผ่านข้อความโทรศัพท์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.",
          "text_th": "หลอกผ่านคิวอาร์โค้ด ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกผ่านเสียง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment.",
        "th": "Clone phishing → คัดลอกข้อความที่น่าเชื่อถือและเปลี่ยนส่วนอันตราย"
      }
    },
    "vocabulary": [
      {
        "en": "Smishing",
        "th": "ฟิชชิงทาง SMS"
      },
      {
        "en": "Clone phishing",
        "th": "ฟิชชิงเลียนแบบ"
      },
      {
        "en": "Quishing",
        "th": "ฟิชชิงผ่าน QR"
      },
      {
        "en": "Vishing",
        "th": "ฟิชชิงทางเสียง"
      }
    ]
  },
  {
    "id": 1016,
    "dom": 5,
    "question": "An AI-assisted SIEM summary links a suspicious sign-in to a later data export. The source records show different accounts, and the summary provides no host or session link. Which conclusion is MOST justified?",
    "options": [
      "Different account names prove the activities are unrelated",
      "The later export confirms that the suspicious sign-in succeeded",
      "The proposed link needs corroboration before treating the events as one attack",
      "The AI-generated narrative is sufficient evidence of account compromise"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Temporal proximity and an automated narrative do not establish a shared actor or session. Option A is incorrect: Different accounts weaken this link but do not prove that a broader attack could not involve both. Option B is incorrect: The records lack the connection needed to attribute the export to that sign-in. Option D is incorrect: An automated explanation must be assessed against its source evidence, especially when linking context is missing.",
    "short_explanation_en": "Temporal proximity and an automated narrative do not establish a shared actor or session.",
    "question_th": "สรุปจาก SIEM ที่ใช้ AI เชื่อม Sign-in น่าสงสัยกับการส่งออกข้อมูลภายหลัง แต่ Source records แสดงคนละบัญชีและสรุปไม่ระบุความเชื่อมโยงของ Host หรือ Session ข้อสรุปใดมีเหตุผลรองรับมากที่สุด?",
    "options_th": [
      "ชื่อบัญชีต่างกันพิสูจน์ว่าสองกิจกรรมไม่เกี่ยวกัน",
      "การส่งออกภายหลังยืนยันว่า Sign-in น่าสงสัยสำเร็จ",
      "ต้องหาหลักฐานสนับสนุนก่อนถือว่าสองเหตุการณ์เป็นการโจมตีเดียวกัน",
      "เรื่องราวที่ AI สร้างเป็นหลักฐานเพียงพอว่าบัญชีถูกยึดครอง"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: เวลาใกล้กันและเรื่องราวจากระบบอัตโนมัติไม่ได้ยืนยันผู้กระทำหรือ Session ร่วมกัน\n- ข้อ A ไม่ถูกต้อง: บัญชีต่างกันทำให้ข้อเชื่อมโยงนี้อ่อนลง แต่ไม่พิสูจน์ว่าการโจมตีวงกว้างจะไม่เกี่ยวกับทั้งสอง\n- ข้อ B ไม่ถูกต้อง: บันทึกยังขาดความเชื่อมโยงที่จะระบุว่าการส่งออกมาจาก Sign-in นั้น\n- ข้อ D ไม่ถูกต้อง: ต้องประเมินคำอธิบายอัตโนมัติเทียบหลักฐานต้นทาง โดยเฉพาะเมื่อขาดบริบทเชื่อมโยง",
    "explanation_detail": {
      "correct": {
        "en": "Temporal proximity and an automated narrative do not establish a shared actor or session.",
        "th": "เวลาใกล้กันและเรื่องราวจากระบบอัตโนมัติไม่ได้ยืนยันผู้กระทำหรือ Session ร่วมกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Different accounts weaken this link but do not prove that a broader attack could not involve both.",
          "text_th": "บัญชีต่างกันทำให้ข้อเชื่อมโยงนี้อ่อนลง แต่ไม่พิสูจน์ว่าการโจมตีวงกว้างจะไม่เกี่ยวกับทั้งสอง"
        },
        {
          "letter": "B",
          "text_en": "The records lack the connection needed to attribute the export to that sign-in.",
          "text_th": "บันทึกยังขาดความเชื่อมโยงที่จะระบุว่าการส่งออกมาจาก Sign-in นั้น"
        },
        {
          "letter": "D",
          "text_en": "An automated explanation must be assessed against its source evidence, especially when linking context is missing.",
          "text_th": "ต้องประเมินคำอธิบายอัตโนมัติเทียบหลักฐานต้นทาง โดยเฉพาะเมื่อขาดบริบทเชื่อมโยง"
        }
      ]
    }
  },
  {
    "id": 1715,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which change type is used for urgent remediation under an expedited approval process?",
    "options": [
      "Standard change",
      "Emergency change",
      "Normal change",
      "Unauthorized change"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A standard change is a defined low-risk repeatable change that is pre-authorized under the change process. This does not match the specific task or property in the question.\nB. Correct: An emergency change uses the approved expedited process for urgent work; urgency does not remove authorization or documentation requirements.\nC. Incorrect: A normal change follows the ordinary assessment and approval process rather than a pre-authorized standard or expedited emergency path. This does not match the specific task or property in the question.\nD. Incorrect: An unauthorized change bypasses the required authorization rather than representing an approved emergency process. This does not match the specific task or property in the question.",
    "short_explanation_en": "An emergency change uses the approved expedited process for urgent work; urgency does not remove authorization or documentation requirements.",
    "question_th": "การเปลี่ยนแปลงประเภทใดใช้แก้ไขเร่งด่วนภายใต้การอนุมัติแบบเร่งรัด?",
    "options_th": [
      "การเปลี่ยนแปลงมาตรฐาน",
      "การเปลี่ยนแปลงฉุกเฉิน",
      "การเปลี่ยนแปลงปกติ",
      "การเปลี่ยนแปลงไม่ได้รับอนุญาต"
    ],
    "explanation_th": "A. ผิด: งานความเสี่ยงต่ำที่อนุมัติล่วงหน้า ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ใช้ขั้นตอนเร่งรัดที่กำหนด จึงตรงกับโจทย์\nC. ผิด: ผ่านการประเมินและอนุมัติปกติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ข้ามอำนาจอนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "An emergency change uses the approved expedited process for urgent work; urgency does not remove authorization or documentation requirements.",
        "th": "ใช้ขั้นตอนเร่งรัดที่กำหนด จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A standard change is a defined low-risk repeatable change that is pre-authorized under the change process. This does not match the specific task or property in the question.",
          "text_th": "งานความเสี่ยงต่ำที่อนุมัติล่วงหน้า ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A normal change follows the ordinary assessment and approval process rather than a pre-authorized standard or expedited emergency path. This does not match the specific task or property in the question.",
          "text_th": "ผ่านการประเมินและอนุมัติปกติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An unauthorized change bypasses the required authorization rather than representing an approved emergency process. This does not match the specific task or property in the question.",
          "text_th": "ข้ามอำนาจอนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "An emergency change uses the approved expedited process for urgent work; urgency does not remove authorization or documentation requirements.",
        "th": "Emergency change → ใช้ขั้นตอนเร่งรัดที่กำหนด"
      }
    },
    "vocabulary": [
      {
        "en": "Standard change",
        "th": "การเปลี่ยนแปลงมาตรฐาน"
      },
      {
        "en": "Emergency change",
        "th": "การเปลี่ยนแปลงฉุกเฉิน"
      },
      {
        "en": "Normal change",
        "th": "การเปลี่ยนแปลงปกติ"
      },
      {
        "en": "Unauthorized change",
        "th": "การเปลี่ยนแปลงไม่ได้รับอนุญาต"
      }
    ]
  },
  {
    "id": 1588,
    "dom": 5,
    "difficulty": "medium",
    "question": "A threat report is old and its indicators may no longer be valid. What should the analyst check?",
    "options": [
      "Size of the security team",
      "Timeliness and relevance",
      "Number of report pages",
      "Report length and layout"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Team size does not establish whether the threat indicators are still applicable.\nB. Correct: Check timeliness and relevance before acting on potentially stale indicators.\nC. Incorrect: Page count is not evidence that the indicators are current.\nD. Incorrect: Layout does not determine the validity or applicability of the threat report.",
    "short_explanation_en": "Check timeliness and relevance before acting on potentially stale indicators.",
    "question_th": "รายงานภัยเก่าและตัวบ่งชี้อาจใช้ไม่ได้แล้ว นักวิเคราะห์ควรตรวจอะไร?",
    "options_th": [
      "ขนาดทีมความปลอดภัย",
      "ความทันเวลาและความเกี่ยวข้อง",
      "จำนวนหน้ารายงาน",
      "ความยาวและรูปแบบรายงาน"
    ],
    "explanation_th": "A. ผิด: ไม่บอกความสดใหม่\nB. ถูก: ประเมินความเหมาะสมก่อนใช้\nC. ผิด: ไม่บอกความน่าเชื่อถือ\nD. ผิด: ไม่บอกคุณภาพข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Check timeliness and relevance before acting on potentially stale indicators.",
        "th": "ประเมินความเหมาะสมก่อนใช้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Team size does not establish whether the threat indicators are still applicable.",
          "text_th": "ไม่บอกความสดใหม่"
        },
        {
          "letter": "C",
          "text_en": "Page count is not evidence that the indicators are current.",
          "text_th": "ไม่บอกความน่าเชื่อถือ"
        },
        {
          "letter": "D",
          "text_en": "Layout does not determine the validity or applicability of the threat report.",
          "text_th": "ไม่บอกคุณภาพข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Check timeliness and relevance before acting on potentially stale indicators.",
        "th": "Timeliness and relevance = ความทันเวลาและความเกี่ยวข้อง — ประเมินความเหมาะสมก่อนใช้"
      }
    },
    "vocabulary": [
      {
        "en": "valid",
        "th": "ใช้ได้"
      },
      {
        "en": "timeliness",
        "th": "ความทันเวลา"
      }
    ]
  },
  {
    "id": 1717,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "In threat modeling, what marks a change in trust between system components?",
    "options": [
      "Security baseline",
      "Trust boundary",
      "Asset inventory",
      "Attack surface"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nB. Correct: A trust boundary marks a change in trust assumptions, authority or protection between components or contexts.\nC. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.\nD. Incorrect: An attack surface is the collection of exposed interfaces or entry opportunities, not specifically a boundary between trust levels. This does not match the specific task or property in the question.",
    "short_explanation_en": "A trust boundary marks a change in trust assumptions, authority or protection between components or contexts.",
    "question_th": "ในการจำลองภัย สิ่งใดระบุจุดเปลี่ยนระดับความเชื่อถือระหว่างส่วนประกอบ?",
    "options_th": [
      "ค่ามาตรฐานความปลอดภัย",
      "ขอบเขตความเชื่อถือ",
      "บัญชีทรัพย์สิน",
      "พื้นผิวการโจมตี"
    ],
    "explanation_th": "A. ผิด: ค่ากำหนดที่อนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: แสดงจุดที่ระดับความเชื่อถือเปลี่ยน จึงตรงกับโจทย์\nC. ผิด: รายการทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: รวมจุดที่อาจถูกโจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A trust boundary marks a change in trust assumptions, authority or protection between components or contexts.",
        "th": "แสดงจุดที่ระดับความเชื่อถือเปลี่ยน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่ากำหนดที่อนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "รายการทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An attack surface is the collection of exposed interfaces or entry opportunities, not specifically a boundary between trust levels. This does not match the specific task or property in the question.",
          "text_th": "รวมจุดที่อาจถูกโจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A trust boundary marks a change in trust assumptions, authority or protection between components or contexts.",
        "th": "Trust boundary → แสดงจุดที่ระดับความเชื่อถือเปลี่ยน"
      }
    },
    "vocabulary": [
      {
        "en": "Security baseline",
        "th": "ค่ามาตรฐานความปลอดภัย"
      },
      {
        "en": "Trust boundary",
        "th": "ขอบเขตความเชื่อถือ"
      },
      {
        "en": "Asset inventory",
        "th": "บัญชีทรัพย์สิน"
      },
      {
        "en": "Attack surface",
        "th": "พื้นผิวการโจมตี"
      }
    ]
  },
  {
    "id": 1653,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which application testing method sends test requests to a running web application?",
    "options": [
      "Threat modeling",
      "Tabletop exercise",
      "DAST",
      "SAST"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.\nB. Incorrect: A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.\nC. Correct: Dynamic application security testing assesses a running application through authorized interactions and observed responses.\nD. Incorrect: Static application security testing examines code or related artifacts without executing the target application. This does not match the specific task or property in the question.",
    "short_explanation_en": "Dynamic application security testing assesses a running application through authorized interactions and observed responses.",
    "question_th": "การทดสอบแอปพลิเคชันใดส่งคำขอทดสอบไปยังเว็บที่กำลังทำงาน?",
    "options_th": [
      "การสร้างแบบจำลองภัย",
      "การซ้อมอภิปราย",
      "การทดสอบแบบไดนามิก",
      "การทดสอบแบบสถิต"
    ],
    "explanation_th": "A. ผิด: ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ทดสอบแอปพลิเคชันที่กำลังทำงาน จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: วิเคราะห์โค้ดโดยไม่ต้องรันแอปพลิเคชัน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Dynamic application security testing assesses a running application through authorized interactions and observed responses.",
        "th": "ทดสอบแอปพลิเคชันที่กำลังทำงาน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Threat modeling examines a design, assets, data flows and possible threats to identify security needs before implementation. This does not match the specific task or property in the question.",
          "text_th": "ระบุภัยและเส้นทางโจมตีที่เป็นไปได้ในการออกแบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A tabletop exercise discusses a simulated incident and decisions without operating the technical response systems. This does not match the specific task or property in the question.",
          "text_th": "อภิปรายสถานการณ์จำลองโดยไม่ลงมือปฏิบัติจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Static application security testing examines code or related artifacts without executing the target application. This does not match the specific task or property in the question.",
          "text_th": "วิเคราะห์โค้ดโดยไม่ต้องรันแอปพลิเคชัน ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Dynamic application security testing assesses a running application through authorized interactions and observed responses.",
        "th": "Dynamic = กำลังรัน"
      }
    },
    "vocabulary": [
      {
        "en": "request",
        "th": "คำขอ"
      },
      {
        "en": "DAST",
        "th": "การทดสอบแบบไดนามิก"
      }
    ]
  },
  {
    "id": 1017,
    "dom": 5,
    "question": "One employee deliberately sells customer records for personal profit. Another accidentally sends a report to the wrong recipient. Which assessment correctly describes these insider situations?",
    "options": [
      "Only the first is an insider situation; the second is an external disclosure because the recipient is outside",
      "Both are malicious insider actions because protected data was disclosed",
      "Only the first creates insider risk because the second was accidental",
      "Both create insider risk, but only the first action is deliberately malicious"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Insider threats include intentional and unintentional harm; the supplied intent distinguishes these cases. Option A is incorrect: The employee’s internal access is the source of both situations; an outside recipient does not turn the accidental insider action into an externally originated event. Option B is incorrect: Disclosure establishes possible harm, not malicious intent in the accidental case. Option C is incorrect: Accidental misuse of authorized access can also create insider risk.",
    "short_explanation_en": "Insider threats include intentional and unintentional harm; the supplied intent distinguishes these cases.",
    "question_th": "พนักงานคนหนึ่งจงใจขายข้อมูลลูกค้าเพื่อประโยชน์ส่วนตัว อีกคนส่งรายงานผิดผู้รับโดยไม่ตั้งใจ ข้อใดอธิบายเหตุจากบุคคลภายในสองกรณีนี้ได้ถูกต้อง?",
    "options_th": [
      "เฉพาะกรณีแรกเป็นเหตุจากบุคคลภายใน กรณีที่สองเป็นเหตุจากภายนอกเพราะผู้รับอยู่นอกองค์กร",
      "ทั้งสองเป็นการกระทำมุ่งร้าย เพราะมีการเปิดเผยข้อมูลที่ต้องปกป้อง",
      "มีเพียงกรณีแรกเป็น Insider risk เพราะกรณีที่สองไม่ตั้งใจ",
      "ทั้งสองสร้าง Insider risk แต่มีเพียงการกระทำแรกที่จงใจมุ่งร้าย"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: Insider threats รวมความเสียหายทั้งที่ตั้งใจและไม่ตั้งใจ เจตนาที่โจทย์ให้แยกสองกรณีนี้\n- ข้อ A ไม่ถูกต้อง: ทั้งสองกรณีมีต้นทางจากสิทธิ์ภายในของพนักงาน ผู้รับภายนอกไม่ได้ทำให้การกระทำโดยพลาดของคนในกลายเป็นเหตุที่มีต้นทางภายนอก\n- ข้อ B ไม่ถูกต้อง: การเปิดเผยบอกถึงความเสียหายที่อาจเกิด ไม่ได้ยืนยันเจตนาร้ายในกรณีผิดพลาด\n- ข้อ C ไม่ถูกต้อง: การใช้สิทธิ์ที่มีอยู่ผิดพลาดโดยไม่ตั้งใจก็สร้าง Insider risk ได้",
    "explanation_detail": {
      "correct": {
        "en": "Insider threats include intentional and unintentional harm; the supplied intent distinguishes these cases.",
        "th": "Insider threats รวมความเสียหายทั้งที่ตั้งใจและไม่ตั้งใจ เจตนาที่โจทย์ให้แยกสองกรณีนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The employee’s internal access is the source of both situations; an outside recipient does not turn the accidental insider action into an externally originated event.",
          "text_th": "ทั้งสองกรณีมีต้นทางจากสิทธิ์ภายในของพนักงาน ผู้รับภายนอกไม่ได้ทำให้การกระทำโดยพลาดของคนในกลายเป็นเหตุที่มีต้นทางภายนอก"
        },
        {
          "letter": "B",
          "text_en": "Disclosure establishes possible harm, not malicious intent in the accidental case.",
          "text_th": "การเปิดเผยบอกถึงความเสียหายที่อาจเกิด ไม่ได้ยืนยันเจตนาร้ายในกรณีผิดพลาด"
        },
        {
          "letter": "C",
          "text_en": "Accidental misuse of authorized access can also create insider risk.",
          "text_th": "การใช้สิทธิ์ที่มีอยู่ผิดพลาดโดยไม่ตั้งใจก็สร้าง Insider risk ได้"
        }
      ]
    }
  },
  {
    "id": 1719,
    "dom": 5,
    "difficulty": "easy",
    "question": "Who is accountable for decisions about an assigned information asset?",
    "options": [
      "Asset user",
      "Asset owner",
      "External auditor",
      "Service desk agent"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An asset user operates or accesses an asset but is not automatically its accountable decision owner. This does not match the specific task or property in the question.\nB. Correct: An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset.\nC. Incorrect: An external auditor independently assesses evidence rather than automatically owning internal asset decisions. This does not match the specific task or property in the question.\nD. Incorrect: A service desk agent provides support under delegated authority and is not automatically the business owner of every asset. This does not match the specific task or property in the question.",
    "short_explanation_en": "An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset.",
    "question_th": "ใครรับผิดชอบการตัดสินใจเกี่ยวกับทรัพย์สินสารสนเทศที่ได้รับมอบหมาย?",
    "options_th": [
      "ผู้ใช้ทรัพย์สิน",
      "เจ้าของทรัพย์สิน",
      "ผู้ตรวจสอบภายนอก",
      "เจ้าหน้าที่บริการ"
    ],
    "explanation_th": "A. ผิด: ใช้งานตามสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: รับผิดชอบการตัดสินใจเกี่ยวกับทรัพย์สิน จึงตรงกับโจทย์\nC. ผิด: ประเมินการควบคุม ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ช่วยแก้ปัญหาผู้ใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset.",
        "th": "รับผิดชอบการตัดสินใจเกี่ยวกับทรัพย์สิน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset user operates or accesses an asset but is not automatically its accountable decision owner. This does not match the specific task or property in the question.",
          "text_th": "ใช้งานตามสิทธิ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "An external auditor independently assesses evidence rather than automatically owning internal asset decisions. This does not match the specific task or property in the question.",
          "text_th": "ประเมินการควบคุม ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A service desk agent provides support under delegated authority and is not automatically the business owner of every asset. This does not match the specific task or property in the question.",
          "text_th": "ช่วยแก้ปัญหาผู้ใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset.",
        "th": "Asset owner → รับผิดชอบการตัดสินใจเกี่ยวกับทรัพย์สิน"
      }
    },
    "vocabulary": [
      {
        "en": "Asset user",
        "th": "ผู้ใช้ทรัพย์สิน"
      },
      {
        "en": "Asset owner",
        "th": "เจ้าของทรัพย์สิน"
      },
      {
        "en": "External auditor",
        "th": "ผู้ตรวจสอบภายนอก"
      },
      {
        "en": "Service desk agent",
        "th": "เจ้าหน้าที่บริการ"
      }
    ]
  },
  {
    "id": 1589,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Records have reached their retention deadline and no hold applies. What should the team follow?",
    "options": [
      "Employee personal preference",
      "Original file creation tool",
      "Approved disposal procedure",
      "Available storage capacity"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Personal preference cannot override approved retention and disposal requirements.\nB. Incorrect: The original authoring tool does not decide lawful or approved disposal.\nC. Correct: Use the approved disposal procedure after retention expiry when no applicable hold or other requirement prevents disposal.\nD. Incorrect: Available storage capacity does not by itself authorize retention or destruction.",
    "short_explanation_en": "Use the approved disposal procedure after retention expiry when no applicable hold or other requirement prevents disposal.",
    "question_th": "ข้อมูลครบกำหนดเก็บและไม่มีคำสั่งระงับการลบ ทีมควรปฏิบัติตามอะไร?",
    "options_th": [
      "ความชอบส่วนตัวพนักงาน",
      "เครื่องมือที่สร้างไฟล์เดิม",
      "ขั้นตอนกำจัดข้อมูลที่อนุมัติ",
      "พื้นที่เก็บที่เหลือ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่ข้อกำหนดองค์กร\nB. ผิด: ไม่กำหนดการกำจัด\nC. ถูก: จัดการข้อมูลตามวงจรชีวิต\nD. ผิด: ไม่ใช่เกณฑ์หลักของการเก็บ",
    "explanation_detail": {
      "correct": {
        "en": "Use the approved disposal procedure after retention expiry when no applicable hold or other requirement prevents disposal.",
        "th": "จัดการข้อมูลตามวงจรชีวิต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Personal preference cannot override approved retention and disposal requirements.",
          "text_th": "ไม่ใช่ข้อกำหนดองค์กร"
        },
        {
          "letter": "B",
          "text_en": "The original authoring tool does not decide lawful or approved disposal.",
          "text_th": "ไม่กำหนดการกำจัด"
        },
        {
          "letter": "D",
          "text_en": "Available storage capacity does not by itself authorize retention or destruction.",
          "text_th": "ไม่ใช่เกณฑ์หลักของการเก็บ"
        }
      ],
      "exam_tip": {
        "en": "Use the approved disposal procedure after retention expiry when no applicable hold or other requirement prevents disposal.",
        "th": "Approved disposal procedure = ขั้นตอนกำจัดข้อมูลที่อนุมัติ — จัดการข้อมูลตามวงจรชีวิต"
      }
    },
    "vocabulary": [
      {
        "en": "deadline",
        "th": "กำหนดสิ้นสุด"
      },
      {
        "en": "hold",
        "th": "คำสั่งระงับ"
      }
    ]
  },
  {
    "id": 1718,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which intelligence type helps executives understand long-term threat trends?",
    "options": [
      "Operational intelligence",
      "Tactical intelligence",
      "Technical intelligence",
      "Strategic intelligence"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Operational intelligence concerns the context and conduct of particular threat operations or campaigns. This does not match the specific task or property in the question.\nB. Incorrect: Tactical intelligence describes adversary tactics and techniques to support defensive understanding of how attacks are carried out. This does not match the specific task or property in the question.\nC. Incorrect: Technical intelligence includes specific technical indicators and artifacts such as malicious addresses or hashes. This does not match the specific task or property in the question.\nD. Correct: Strategic intelligence addresses longer-term threat trends and implications for organizational decision-makers.",
    "short_explanation_en": "Strategic intelligence addresses longer-term threat trends and implications for organizational decision-makers.",
    "question_th": "ข่าวกรองประเภทใดช่วยผู้บริหารเข้าใจแนวโน้มภัยระยะยาว?",
    "options_th": [
      "ข่าวกรองเชิงปฏิบัติการ",
      "ข่าวกรองเชิงยุทธวิธี",
      "ข่าวกรองเชิงเทคนิค",
      "ข่าวกรองเชิงกลยุทธ์"
    ],
    "explanation_th": "A. ผิด: เน้นรายละเอียดแคมเปญโจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: เน้นวิธีการของผู้โจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: เน้นตัวบ่งชี้ทางเทคนิค ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: สนับสนุนการตัดสินใจระดับองค์กร จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Strategic intelligence addresses longer-term threat trends and implications for organizational decision-makers.",
        "th": "สนับสนุนการตัดสินใจระดับองค์กร จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Operational intelligence concerns the context and conduct of particular threat operations or campaigns. This does not match the specific task or property in the question.",
          "text_th": "เน้นรายละเอียดแคมเปญโจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Tactical intelligence describes adversary tactics and techniques to support defensive understanding of how attacks are carried out. This does not match the specific task or property in the question.",
          "text_th": "เน้นวิธีการของผู้โจมตี ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Technical intelligence includes specific technical indicators and artifacts such as malicious addresses or hashes. This does not match the specific task or property in the question.",
          "text_th": "เน้นตัวบ่งชี้ทางเทคนิค ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Strategic intelligence addresses longer-term threat trends and implications for organizational decision-makers.",
        "th": "Strategic intelligence → สนับสนุนการตัดสินใจระดับองค์กร"
      }
    },
    "vocabulary": [
      {
        "en": "Operational intelligence",
        "th": "ข่าวกรองเชิงปฏิบัติการ"
      },
      {
        "en": "Tactical intelligence",
        "th": "ข่าวกรองเชิงยุทธวิธี"
      },
      {
        "en": "Technical intelligence",
        "th": "ข่าวกรองเชิงเทคนิค"
      },
      {
        "en": "Strategic intelligence",
        "th": "ข่าวกรองเชิงกลยุทธ์"
      }
    ]
  },
  {
    "id": 1654,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which algorithm produces a 256-bit hash?",
    "options": [
      "RSA",
      "AES",
      "SHA-256",
      "ECC"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: RSA is a public-key cryptographic system used within appropriate encryption or signature schemes, rather than a symmetric bulk cipher or hash function. This does not match the specific task or property in the question.\nB. Incorrect: AES is a symmetric block cipher used with suitable modes and key management to protect data. This does not match the specific task or property in the question.\nC. Correct: SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input.\nD. Incorrect: Elliptic-curve cryptography is a family of public-key techniques, rather than a symmetric block cipher or a hash function. This does not match the specific task or property in the question.",
    "short_explanation_en": "SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input.",
    "question_th": "อัลกอริทึมใดสร้างแฮชขนาด 256 บิต?",
    "options_th": [
      "อาร์เอสเอ",
      "เออีเอส",
      "เอสเอชเอ 256",
      "การเข้ารหัสด้วยเส้นโค้งวงรี"
    ],
    "explanation_th": "A. ผิด: อัลกอริทึมกุญแจสาธารณะซึ่งใช้ได้กับการเข้ารหัสหรือลายมือชื่อ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: อัลกอริทึมเข้ารหัสแบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ฟังก์ชันแฮชที่ให้ผลลัพธ์ 256 บิต จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: กลุ่มวิธีการเข้ารหัสแบบกุญแจสาธารณะที่อาศัยเส้นโค้งวงรี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input.",
        "th": "ฟังก์ชันแฮชที่ให้ผลลัพธ์ 256 บิต จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "RSA is a public-key cryptographic system used within appropriate encryption or signature schemes, rather than a symmetric bulk cipher or hash function. This does not match the specific task or property in the question.",
          "text_th": "อัลกอริทึมกุญแจสาธารณะซึ่งใช้ได้กับการเข้ารหัสหรือลายมือชื่อ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "AES is a symmetric block cipher used with suitable modes and key management to protect data. This does not match the specific task or property in the question.",
          "text_th": "อัลกอริทึมเข้ารหัสแบบสมมาตร ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Elliptic-curve cryptography is a family of public-key techniques, rather than a symmetric block cipher or a hash function. This does not match the specific task or property in the question.",
          "text_th": "กลุ่มวิธีการเข้ารหัสแบบกุญแจสาธารณะที่อาศัยเส้นโค้งวงรี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input.",
        "th": "SHA = Hash"
      }
    },
    "vocabulary": [
      {
        "en": "produce",
        "th": "สร้าง"
      },
      {
        "en": "SHA-256",
        "th": "เอสเอชเอ 256"
      }
    ]
  },
  {
    "id": 1018,
    "dom": 5,
    "question": "A trusted threat report identifies a malicious file hash and the period when a campaign was active. An analyst wants to determine whether relevant endpoints encountered that file. Which use of the report is MOST appropriate?",
    "options": [
      "Treat a missing hash match as proof that no related activity occurred",
      "Search relevant endpoint records for the hash during the stated period",
      "Search current login failures instead of the reported file evidence",
      "Classify every endpoint as compromised before checking its records"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The indicator and time context support a focused retrospective search; matching evidence can then be investigated. Option A is incorrect: Record coverage and retention may be incomplete; absence of a match is not complete proof of absence. Option C is incorrect: That search does not directly answer whether endpoints encountered the specified file. Option D is incorrect: A report about a campaign does not establish that every endpoint encountered the file.",
    "short_explanation_en": "The indicator and time context support a focused retrospective search; matching evidence can then be investigated.",
    "question_th": "รายงานภัยคุกคามที่เชื่อถือได้ระบุ Hash ไฟล์อันตรายและช่วงที่ Campaign ทำงาน นักวิเคราะห์ต้องการทราบว่า Endpoint ที่เกี่ยวข้องเคยพบไฟล์นั้นหรือไม่ การใช้รายงานในข้อใดเหมาะสมที่สุด?",
    "options_th": [
      "ถือว่าการไม่พบ Hash พิสูจน์ว่าไม่มีกิจกรรมที่เกี่ยวข้อง",
      "ค้นบันทึก Endpoint ที่เกี่ยวข้องตาม Hash ในช่วงเวลาที่ระบุ",
      "ค้นการ Login ล้มเหลวปัจจุบันแทนหลักฐานไฟล์ที่รายงาน",
      "จัด Endpoint ทุกเครื่องว่าถูกยึดครองก่อนตรวจบันทึก"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Indicator และช่วงเวลาช่วยค้นย้อนหลังอย่างมีเป้าหมาย แล้วจึงตรวจหลักฐานที่พบต่อ\n- ข้อ A ไม่ถูกต้อง: ขอบเขตและระยะเวลาเก็บบันทึกอาจไม่ครบ การไม่พบจึงไม่พิสูจน์ว่าไม่มีทั้งหมด\n- ข้อ C ไม่ถูกต้อง: การค้นเช่นนั้นไม่ตอบตรงว่า Endpoint พบไฟล์ที่ระบุหรือไม่\n- ข้อ D ไม่ถูกต้อง: รายงาน Campaign ไม่ได้ยืนยันว่า Endpoint ทุกเครื่องพบไฟล์",
    "explanation_detail": {
      "correct": {
        "en": "The indicator and time context support a focused retrospective search; matching evidence can then be investigated.",
        "th": "Indicator และช่วงเวลาช่วยค้นย้อนหลังอย่างมีเป้าหมาย แล้วจึงตรวจหลักฐานที่พบต่อ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Record coverage and retention may be incomplete; absence of a match is not complete proof of absence.",
          "text_th": "ขอบเขตและระยะเวลาเก็บบันทึกอาจไม่ครบ การไม่พบจึงไม่พิสูจน์ว่าไม่มีทั้งหมด"
        },
        {
          "letter": "C",
          "text_en": "That search does not directly answer whether endpoints encountered the specified file.",
          "text_th": "การค้นเช่นนั้นไม่ตอบตรงว่า Endpoint พบไฟล์ที่ระบุหรือไม่"
        },
        {
          "letter": "D",
          "text_en": "A report about a campaign does not establish that every endpoint encountered the file.",
          "text_th": "รายงาน Campaign ไม่ได้ยืนยันว่า Endpoint ทุกเครื่องพบไฟล์"
        }
      ]
    }
  },
  {
    "id": 1590,
    "dom": 5,
    "difficulty": "medium",
    "question": "A threat feed lists malicious domains. How can a SOC use this information directly?",
    "options": [
      "Compare domains with DNS logs",
      "Measure backup recovery time",
      "Update asset purchase dates",
      "Review employee job roles"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Compare the malicious domains with relevant DNS logs to identify possible contact, then validate context before concluding compromise.\nB. Incorrect: Backup timing does not directly apply the domain indicators to observed activity.\nC. Incorrect: Purchase dates do not reveal whether endpoints contacted the listed domains.\nD. Incorrect: Job-role review does not directly use the feed's domain indicators.",
    "short_explanation_en": "Compare the malicious domains with relevant DNS logs to identify possible contact, then validate context before concluding compromise.",
    "question_th": "แหล่งข่าวกรองระบุโดเมนอันตราย SOC ใช้ข้อมูลนี้โดยตรงอย่างไร?",
    "options_th": [
      "เปรียบเทียบโดเมนกับบันทึก DNS",
      "วัดเวลากู้คืนข้อมูล",
      "อัปเดตวันที่ซื้อสินทรัพย์",
      "ทบทวนบทบาทพนักงาน"
    ],
    "explanation_th": "A. ถูก: ค้นหาการติดต่อที่น่าสงสัย\nB. ผิด: ไม่เกี่ยวกับโดเมน\nC. ผิด: ไม่ใช้ตัวบ่งชี้ภัย\nD. ผิด: ไม่ตรวจการติดต่อ",
    "explanation_detail": {
      "correct": {
        "en": "Compare the malicious domains with relevant DNS logs to identify possible contact, then validate context before concluding compromise.",
        "th": "ค้นหาการติดต่อที่น่าสงสัย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Backup timing does not directly apply the domain indicators to observed activity.",
          "text_th": "ไม่เกี่ยวกับโดเมน"
        },
        {
          "letter": "C",
          "text_en": "Purchase dates do not reveal whether endpoints contacted the listed domains.",
          "text_th": "ไม่ใช้ตัวบ่งชี้ภัย"
        },
        {
          "letter": "D",
          "text_en": "Job-role review does not directly use the feed's domain indicators.",
          "text_th": "ไม่ตรวจการติดต่อ"
        }
      ],
      "exam_tip": {
        "en": "Compare the malicious domains with relevant DNS logs to identify possible contact, then validate context before concluding compromise.",
        "th": "Compare domains with DNS logs = เปรียบเทียบโดเมนกับบันทึก DNS — ค้นหาการติดต่อที่น่าสงสัย"
      }
    },
    "vocabulary": [
      {
        "en": "feed",
        "th": "แหล่งข้อมูลต่อเนื่อง"
      },
      {
        "en": "malicious",
        "th": "อันตราย"
      }
    ]
  },
  {
    "id": 1720,
    "dom": 5,
    "difficulty": "easy",
    "question": "What is the process of replacing an encryption key periodically called?",
    "options": [
      "Key generation",
      "Key revocation",
      "Key rotation",
      "Key escrow"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Key generation creates new cryptographic key material under an approved process. This does not match the specific task or property in the question.\nB. Incorrect: Key revocation withdraws authorization to rely on a key or associated credential; it is distinct from scheduled replacement. This does not match the specific task or property in the question.\nC. Correct: Key rotation replaces a key under policy while managing transitions and any need to access previously protected data.\nD. Incorrect: Key escrow places recoverable key material under a controlled third-party or organizational arrangement. This does not match the specific task or property in the question.",
    "short_explanation_en": "Key rotation replaces a key under policy while managing transitions and any need to access previously protected data.",
    "question_th": "การเปลี่ยนกุญแจเข้ารหัสเป็นระยะเรียกว่าอะไร?",
    "options_th": [
      "การสร้างกุญแจ",
      "การเพิกถอนกุญแจ",
      "การหมุนเวียนกุญแจ",
      "การฝากกุญแจ"
    ],
    "explanation_th": "A. ผิด: สร้างกุญแจใหม่โดยไม่จำเป็นต้องแทนกุญแจเดิม ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ยกเลิกความน่าเชื่อถือหรือสิทธิ์ใช้กุญแจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: เปลี่ยนกุญแจตามรอบหรือเหตุการณ์ จึงตรงกับโจทย์\nD. ผิด: เก็บกุญแจไว้กับผู้ดูแลที่ได้รับอนุญาต ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Key rotation replaces a key under policy while managing transitions and any need to access previously protected data.",
        "th": "เปลี่ยนกุญแจตามรอบหรือเหตุการณ์ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Key generation creates new cryptographic key material under an approved process. This does not match the specific task or property in the question.",
          "text_th": "สร้างกุญแจใหม่โดยไม่จำเป็นต้องแทนกุญแจเดิม ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Key revocation withdraws authorization to rely on a key or associated credential; it is distinct from scheduled replacement. This does not match the specific task or property in the question.",
          "text_th": "ยกเลิกความน่าเชื่อถือหรือสิทธิ์ใช้กุญแจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Key escrow places recoverable key material under a controlled third-party or organizational arrangement. This does not match the specific task or property in the question.",
          "text_th": "เก็บกุญแจไว้กับผู้ดูแลที่ได้รับอนุญาต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Key rotation replaces a key under policy while managing transitions and any need to access previously protected data.",
        "th": "Key rotation → เปลี่ยนกุญแจตามรอบหรือเหตุการณ์"
      }
    },
    "vocabulary": [
      {
        "en": "Key generation",
        "th": "การสร้างกุญแจ"
      },
      {
        "en": "Key revocation",
        "th": "การเพิกถอนกุญแจ"
      },
      {
        "en": "Key rotation",
        "th": "การหมุนเวียนกุญแจ"
      },
      {
        "en": "Key escrow",
        "th": "การฝากกุญแจ"
      }
    ]
  },
  {
    "id": 1723,
    "dom": 5,
    "difficulty": "medium",
    "question": "A response exercise reveals that the emergency contact list is outdated. What should the team do?",
    "options": [
      "Update the plan and retest contact procedures",
      "Replace the threat intelligence feed",
      "Change the data classification levels",
      "Increase the log storage capacity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Correct the outdated contact information in the response plan and test the revised contact procedure to verify the issue is resolved.\nB. Incorrect: A different feed does not correct an outdated emergency contact list. This does not match the specific task or property in the question.\nC. Incorrect: Changing sensitivity categories does not update response contact details. This does not match the specific task or property in the question.\nD. Incorrect: Additional log capacity does not correct incident contact procedures. This does not match the specific task or property in the question.",
    "short_explanation_en": "Correct the outdated contact information in the response plan and test the revised contact procedure to verify the issue is resolved.",
    "question_th": "การฝึกพบว่ารายชื่อผู้ติดต่อฉุกเฉินล้าสมัย ทีมควรทำอะไร?",
    "options_th": [
      "ปรับแผนและทดสอบการติดต่อซ้ำ",
      "เปลี่ยนแหล่งข่าวกรอง",
      "เปลี่ยนระดับข้อมูล",
      "เพิ่มพื้นที่เก็บบันทึก"
    ],
    "explanation_th": "A. ถูก: แก้ช่องว่างและยืนยันผล จึงตรงกับโจทย์\nB. ผิด: ไม่แก้ช่องว่างการติดต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ไม่แก้ขั้นตอนติดต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ไม่แก้รายชื่อติดต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Correct the outdated contact information in the response plan and test the revised contact procedure to verify the issue is resolved.",
        "th": "แก้ช่องว่างและยืนยันผล จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A different feed does not correct an outdated emergency contact list. This does not match the specific task or property in the question.",
          "text_th": "ไม่แก้ช่องว่างการติดต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Changing sensitivity categories does not update response contact details. This does not match the specific task or property in the question.",
          "text_th": "ไม่แก้ขั้นตอนติดต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Additional log capacity does not correct incident contact procedures. This does not match the specific task or property in the question.",
          "text_th": "ไม่แก้รายชื่อติดต่อ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Correct the outdated contact information in the response plan and test the revised contact procedure to verify the issue is resolved.",
        "th": "Update the plan and retest contact procedures → แก้ช่องว่างและยืนยันผล"
      }
    },
    "vocabulary": [
      {
        "en": "Update the plan and retest contact procedures",
        "th": "ปรับแผนและทดสอบการติดต่อซ้ำ"
      },
      {
        "en": "Replace the threat intelligence feed",
        "th": "เปลี่ยนแหล่งข่าวกรอง"
      },
      {
        "en": "Change the data classification levels",
        "th": "เปลี่ยนระดับข้อมูล"
      },
      {
        "en": "Increase the log storage capacity",
        "th": "เพิ่มพื้นที่เก็บบันทึก"
      }
    ]
  },
  {
    "id": 1655,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which technology is designed to resist quantum computer attacks?",
    "options": [
      "Tokenization",
      "Data masking",
      "Labeling",
      "Post-quantum cryptography"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.\nB. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nC. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.\nD. Correct: Post-quantum cryptography refers to schemes designed for use in the presence of quantum computing capabilities; deployment still requires approved implementations and key management.",
    "short_explanation_en": "Post-quantum cryptography refers to schemes designed for use in the presence of quantum computing capabilities; deployment still requires approved implementations and key management.",
    "question_th": "เทคโนโลยีใดออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม?",
    "options_th": [
      "การแทนข้อมูลด้วยโทเคน",
      "การปกปิดข้อมูล",
      "การติดป้ายข้อมูล",
      "วิทยาการเข้ารหัสหลังยุคควอนตัม"
    ],
    "explanation_th": "A. ผิด: แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัมตามความรู้ปัจจุบัน จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Post-quantum cryptography refers to schemes designed for use in the presence of quantum computing capabilities; deployment still requires approved implementations and key management.",
        "th": "ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัมตามความรู้ปัจจุบัน จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
          "text_th": "แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Post-quantum cryptography refers to schemes designed for use in the presence of quantum computing capabilities; deployment still requires approved implementations and key management.",
        "th": "PQC = เตรียมรับควอนตัม"
      }
    },
    "vocabulary": [
      {
        "en": "resist",
        "th": "ต้านทาน"
      },
      {
        "en": "Post-quantum cryptography",
        "th": "วิทยาการเข้ารหัสหลังยุคควอนตัม"
      }
    ]
  },
  {
    "id": 1019,
    "dom": 5,
    "question": "An old feed labels an IP address as malicious. Current provider information shows the address now belongs to a shared business service, and internal logs show only recent connections. What does the feed entry establish about those recent connections?",
    "options": [
      "It requires blocking the address regardless of operational context",
      "It is a lead to validate, not sufficient proof of current malicious activity",
      "It proves that the shared business service is fully trustworthy",
      "It confirms that the recent connections are part of the old campaign"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The indicator’s age and changed/shared use limit what can be inferred about current traffic. Option A is incorrect: The feed alone supplies no such authority or rule and may affect legitimate shared-service traffic. Option C is incorrect: A changed context weakens an old indicator; it does not prove the entire service is safe. Option D is incorrect: A historical address association does not establish continuity of ownership or malicious use.",
    "short_explanation_en": "The indicator’s age and changed/shared use limit what can be inferred about current traffic.",
    "question_th": "Feed เก่าระบุว่า IP หนึ่งเป็นอันตราย ข้อมูลผู้ให้บริการปัจจุบันแสดงว่า IP นี้เป็นบริการธุรกิจที่ใช้ร่วมกัน และ Log ภายในพบเฉพาะการเชื่อมต่อไม่นานมานี้ Feed ดังกล่าวยืนยันอะไรเกี่ยวกับการเชื่อมต่อล่าสุด?",
    "options_th": [
      "กำหนดให้ต้องบล็อก IP โดยไม่พิจารณาบริบทการใช้งาน",
      "เป็นข้อมูลนำให้ตรวจต่อ ยังไม่พอพิสูจน์กิจกรรมอันตรายในปัจจุบัน",
      "พิสูจน์ว่าบริการธุรกิจที่ใช้ร่วมกันน่าเชื่อถือทั้งหมด",
      "ยืนยันว่าการเชื่อมต่อล่าสุดเป็นส่วนหนึ่งของ Campaign เก่า"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: อายุ Indicator และการใช้งานที่เปลี่ยนหรือใช้ร่วมกันจำกัดข้อสรุปเกี่ยวกับ Traffic ปัจจุบัน\n- ข้อ A ไม่ถูกต้อง: Feed เพียงอย่างเดียวไม่ได้ให้อำนาจหรือกฎดังกล่าว และอาจกระทบการใช้บริการที่ถูกต้อง\n- ข้อ C ไม่ถูกต้อง: บริบทที่เปลี่ยนทำให้ Indicator เก่าอ่อนลง แต่ไม่พิสูจน์ว่าบริการทั้งหมดปลอดภัย\n- ข้อ D ไม่ถูกต้อง: ความเกี่ยวข้องกับ IP ในอดีตไม่ยืนยันว่าเจ้าของหรือการใช้อันตรายยังต่อเนื่อง",
    "explanation_detail": {
      "correct": {
        "en": "The indicator’s age and changed/shared use limit what can be inferred about current traffic.",
        "th": "อายุ Indicator และการใช้งานที่เปลี่ยนหรือใช้ร่วมกันจำกัดข้อสรุปเกี่ยวกับ Traffic ปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The feed alone supplies no such authority or rule and may affect legitimate shared-service traffic.",
          "text_th": "Feed เพียงอย่างเดียวไม่ได้ให้อำนาจหรือกฎดังกล่าว และอาจกระทบการใช้บริการที่ถูกต้อง"
        },
        {
          "letter": "C",
          "text_en": "A changed context weakens an old indicator; it does not prove the entire service is safe.",
          "text_th": "บริบทที่เปลี่ยนทำให้ Indicator เก่าอ่อนลง แต่ไม่พิสูจน์ว่าบริการทั้งหมดปลอดภัย"
        },
        {
          "letter": "D",
          "text_en": "A historical address association does not establish continuity of ownership or malicious use.",
          "text_th": "ความเกี่ยวข้องกับ IP ในอดีตไม่ยืนยันว่าเจ้าของหรือการใช้อันตรายยังต่อเนื่อง"
        }
      ]
    }
  },
  {
    "id": 1591,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A tester sends inputs to a running web application and observes its responses. Which method fits?",
    "options": [
      "Dynamic application security testing",
      "Static application security testing",
      "Security policy review",
      "Asset lifecycle assessment"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: DAST tests a running application by sending inputs and observing its behavior.\nB. Incorrect: SAST examines source or related code artifacts without executing the application as described here.\nC. Incorrect: Policy review assesses documentation rather than application responses to test inputs.\nD. Incorrect: Asset lifecycle assessment concerns ownership and stages of asset use rather than the application test method.",
    "short_explanation_en": "DAST tests a running application by sending inputs and observing its behavior.",
    "question_th": "ผู้ทดสอบส่งข้อมูลเข้าเว็บแอปที่กำลังทำงานและสังเกตการตอบสนอง วิธีใดเหมาะ?",
    "options_th": [
      "การทดสอบความปลอดภัยแอปแบบไดนามิก",
      "การทดสอบความปลอดภัยแอปแบบสถิต",
      "การทบทวนนโยบายความปลอดภัย",
      "การประเมินวงจรชีวิตสินทรัพย์"
    ],
    "explanation_th": "A. ถูก: ตรวจพฤติกรรมขณะทำงาน\nB. ผิด: ตรวจโค้ดโดยไม่ต้องรัน\nC. ผิด: ตรวจเอกสารไม่ใช่พฤติกรรมแอป\nD. ผิด: ไม่ทดสอบการตอบสนองแอป",
    "explanation_detail": {
      "correct": {
        "en": "DAST tests a running application by sending inputs and observing its behavior.",
        "th": "ตรวจพฤติกรรมขณะทำงาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SAST examines source or related code artifacts without executing the application as described here.",
          "text_th": "ตรวจโค้ดโดยไม่ต้องรัน"
        },
        {
          "letter": "C",
          "text_en": "Policy review assesses documentation rather than application responses to test inputs.",
          "text_th": "ตรวจเอกสารไม่ใช่พฤติกรรมแอป"
        },
        {
          "letter": "D",
          "text_en": "Asset lifecycle assessment concerns ownership and stages of asset use rather than the application test method.",
          "text_th": "ไม่ทดสอบการตอบสนองแอป"
        }
      ],
      "exam_tip": {
        "en": "DAST tests a running application by sending inputs and observing its behavior.",
        "th": "Dynamic application security testing = การทดสอบความปลอดภัยแอปแบบไดนามิก — ตรวจพฤติกรรมขณะทำงาน"
      }
    },
    "vocabulary": [
      {
        "en": "input",
        "th": "ข้อมูลนำเข้า"
      },
      {
        "en": "response",
        "th": "การตอบสนอง"
      }
    ]
  },
  {
    "id": 1721,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which technique removes sensitive passages from a document before release?",
    "options": [
      "Archiving",
      "Classification",
      "Redaction",
      "Labeling"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Archiving preserves information for later reference rather than removing sensitive content for a release. This does not match the specific task or property in the question.\nB. Incorrect: Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.\nC. Correct: Redaction removes sensitive content from a released document or copy, including hidden content that could otherwise remain accessible.\nD. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
    "short_explanation_en": "Redaction removes sensitive content from a released document or copy, including hidden content that could otherwise remain accessible.",
    "question_th": "เทคนิคใดลบส่วนละเอียดอ่อนออกจากเอกสารก่อนเผยแพร่?",
    "options_th": [
      "การเก็บถาวร",
      "การจัดชั้น",
      "การปิดทับหรือลบข้อความ",
      "การติดป้าย"
    ],
    "explanation_th": "A. ผิด: เก็บข้อมูลระยะยาว ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: กำหนดระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: นำเนื้อหาละเอียดอ่อนออกจากฉบับเผยแพร่ จึงตรงกับโจทย์\nD. ผิด: แสดงระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Redaction removes sensitive content from a released document or copy, including hidden content that could otherwise remain accessible.",
        "th": "นำเนื้อหาละเอียดอ่อนออกจากฉบับเผยแพร่ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Archiving preserves information for later reference rather than removing sensitive content for a release. This does not match the specific task or property in the question.",
          "text_th": "เก็บข้อมูลระยะยาว ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "แสดงระดับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Redaction removes sensitive content from a released document or copy, including hidden content that could otherwise remain accessible.",
        "th": "Redaction → นำเนื้อหาละเอียดอ่อนออกจากฉบับเผยแพร่"
      }
    },
    "vocabulary": [
      {
        "en": "Archiving",
        "th": "การเก็บถาวร"
      },
      {
        "en": "Classification",
        "th": "การจัดชั้น"
      },
      {
        "en": "Redaction",
        "th": "การปิดทับหรือลบข้อความ"
      },
      {
        "en": "Labeling",
        "th": "การติดป้าย"
      }
    ]
  },
  {
    "id": 1724,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Who should receive sensitive incident details during a response?",
    "options": [
      "All external vendors",
      "Authorized personnel with a need to know",
      "All company employees",
      "All system users"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Vendor status alone does not authorize receipt of every sensitive incident detail. This does not match the specific task or property in the question.\nB. Correct: Share sensitive incident details only with authorized recipients who need the information for their response responsibilities.\nC. Incorrect: Employment alone does not establish a need to know sensitive incident details. This does not match the specific task or property in the question.\nD. Incorrect: System access alone does not authorize receipt of all sensitive incident information. This does not match the specific task or property in the question.",
    "short_explanation_en": "Share sensitive incident details only with authorized recipients who need the information for their response responsibilities.",
    "question_th": "ใครควรได้รับรายละเอียดเหตุการณ์ที่ละเอียดอ่อนระหว่างการตอบสนอง?",
    "options_th": [
      "ผู้ขายภายนอกทั้งหมด",
      "ผู้ได้รับอนุญาตที่จำเป็นต้องรู้",
      "พนักงานทุกคน",
      "ผู้ใช้ระบบทั้งหมด"
    ],
    "explanation_th": "A. ผิด: อาจไม่มีสิทธิ์รับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: จำกัดการเปิดเผยตามหน้าที่ จึงตรงกับโจทย์\nC. ผิด: อาจไม่มีความจำเป็นต้องรู้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ไม่ได้มีหน้าที่ตอบสนองทุกคน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Share sensitive incident details only with authorized recipients who need the information for their response responsibilities.",
        "th": "จำกัดการเปิดเผยตามหน้าที่ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Vendor status alone does not authorize receipt of every sensitive incident detail. This does not match the specific task or property in the question.",
          "text_th": "อาจไม่มีสิทธิ์รับข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Employment alone does not establish a need to know sensitive incident details. This does not match the specific task or property in the question.",
          "text_th": "อาจไม่มีความจำเป็นต้องรู้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "System access alone does not authorize receipt of all sensitive incident information. This does not match the specific task or property in the question.",
          "text_th": "ไม่ได้มีหน้าที่ตอบสนองทุกคน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Share sensitive incident details only with authorized recipients who need the information for their response responsibilities.",
        "th": "Authorized personnel with a need to know → จำกัดการเปิดเผยตามหน้าที่"
      }
    },
    "vocabulary": [
      {
        "en": "All external vendors",
        "th": "ผู้ขายภายนอกทั้งหมด"
      },
      {
        "en": "Authorized personnel with a need to know",
        "th": "ผู้ได้รับอนุญาตที่จำเป็นต้องรู้"
      },
      {
        "en": "All company employees",
        "th": "พนักงานทุกคน"
      },
      {
        "en": "All system users",
        "th": "ผู้ใช้ระบบทั้งหมด"
      }
    ]
  },
  {
    "id": 1020,
    "dom": 5,
    "question": "In MITRE ATT&CK, what does a tactic describe?",
    "options": [
      "The specific method used to achieve the adversary’s goal",
      "The exact implementation observed in one intrusion",
      "The adversary’s tactical goal for performing an action",
      "The defensive rule that automatically blocks the behavior"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. A tactic expresses why an adversary acts; a technique describes how the goal is pursued. Option A is incorrect: This describes a technique rather than the tactic’s goal. Option B is incorrect: A particular implementation is a procedure example, not the general tactical goal. Option D is incorrect: ATT&CK describes adversary behavior; its tactics are not automatic enforcement rules.",
    "short_explanation_en": "A tactic expresses why an adversary acts; a technique describes how the goal is pursued.",
    "question_th": "ใน MITRE ATT&CK คำว่า Tactic อธิบายอะไร?",
    "options_th": [
      "วิธีเฉพาะที่ใช้บรรลุเป้าหมายของผู้โจมตี",
      "วิธีลงมือเฉพาะที่สังเกตพบในการบุกรุกครั้งหนึ่ง",
      "เป้าหมายเชิงยุทธวิธีของผู้โจมตีในการกระทำหนึ่ง",
      "กฎป้องกันที่บล็อกพฤติกรรมโดยอัตโนมัติ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: Tactic อธิบายว่าทำไปเพื่ออะไร ส่วน Technique อธิบายวิธีบรรลุเป้าหมายนั้น\n- ข้อ A ไม่ถูกต้อง: นี่อธิบาย Technique แทนที่จะเป็นเป้าหมายของ Tactic\n- ข้อ B ไม่ถูกต้อง: การลงมือในกรณีเฉพาะเป็นตัวอย่าง Procedure ไม่ใช่เป้าหมายเชิงยุทธวิธีทั่วไป\n- ข้อ D ไม่ถูกต้อง: ATT&CK อธิบายพฤติกรรมผู้โจมตี Tactic ไม่ใช่กฎบังคับใช้ที่ทำงานอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "A tactic expresses why an adversary acts; a technique describes how the goal is pursued.",
        "th": "Tactic อธิบายว่าทำไปเพื่ออะไร ส่วน Technique อธิบายวิธีบรรลุเป้าหมายนั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This describes a technique rather than the tactic’s goal.",
          "text_th": "นี่อธิบาย Technique แทนที่จะเป็นเป้าหมายของ Tactic"
        },
        {
          "letter": "B",
          "text_en": "A particular implementation is a procedure example, not the general tactical goal.",
          "text_th": "การลงมือในกรณีเฉพาะเป็นตัวอย่าง Procedure ไม่ใช่เป้าหมายเชิงยุทธวิธีทั่วไป"
        },
        {
          "letter": "D",
          "text_en": "ATT&CK describes adversary behavior; its tactics are not automatic enforcement rules.",
          "text_th": "ATT&CK อธิบายพฤติกรรมผู้โจมตี Tactic ไม่ใช่กฎบังคับใช้ที่ทำงานอัตโนมัติ"
        }
      ]
    }
  },
  {
    "id": 1656,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which phishing type targets senior executives?",
    "options": [
      "Smishing",
      "Whaling",
      "Vishing",
      "Clone phishing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.\nB. Correct: Whaling is phishing directed at senior executives or other high-value organizational targets.\nC. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.\nD. Incorrect: Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.",
    "short_explanation_en": "Whaling is phishing directed at senior executives or other high-value organizational targets.",
    "question_th": "ฟิชชิงประเภทใดมุ่งเป้าผู้บริหารระดับสูง?",
    "options_th": [
      "ฟิชชิงทาง SMS",
      "ฟิชชิงผู้บริหาร",
      "ฟิชชิงทางเสียง",
      "ฟิชชิงเลียนแบบข้อความ"
    ],
    "explanation_th": "A. ผิด: หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: มุ่งเป้าไปยังผู้บริหารระดับสูง จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Whaling is phishing directed at senior executives or other high-value organizational targets.",
        "th": "มุ่งเป้าไปยังผู้บริหารระดับสูง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.",
          "text_th": "เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Whaling is phishing directed at senior executives or other high-value organizational targets.",
        "th": "Whale = เป้าหมายใหญ่"
      }
    },
    "vocabulary": [
      {
        "en": "executive",
        "th": "ผู้บริหาร"
      },
      {
        "en": "Whaling",
        "th": "ฟิชชิงผู้บริหาร"
      }
    ]
  },
  {
    "id": 1592,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An authorized group simulates adversary behavior to assess defenses. Which role best fits?",
    "options": [
      "Blue team",
      "Asset management team",
      "Red team",
      "Disaster recovery team"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Asset managers maintain assets and lifecycle records rather than simulating adversaries.\nB. Incorrect: Recovery teams restore operations rather than performing the stated adversary simulation.\nC. Correct: A red team simulates authorized adversary behavior to assess defenses under agreed rules.\nD. Incorrect: A blue team performs defense and response rather than the adversary role described.",
    "short_explanation_en": "A red team simulates authorized adversary behavior to assess defenses under agreed rules.",
    "question_th": "กลุ่มที่ได้รับอนุญาตจำลองพฤติกรรมฝ่ายตรงข้ามเพื่อประเมินการป้องกัน บทบาทใดเหมาะ?",
    "options_th": [
      "ทีมน้ำเงิน",
      "ทีมจัดการสินทรัพย์",
      "ทีมแดง",
      "ทีมกู้คืนภัยพิบัติ"
    ],
    "explanation_th": "A. ผิด: เน้นป้องกันและตรวจจับ\nB. ผิด: ดูแลวงจรชีวิตสินทรัพย์\nC. ถูก: จำลองฝ่ายโจมตี\nD. ผิด: เน้นฟื้นฟูบริการ",
    "explanation_detail": {
      "correct": {
        "en": "A red team simulates authorized adversary behavior to assess defenses under agreed rules.",
        "th": "จำลองฝ่ายโจมตี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Asset managers maintain assets and lifecycle records rather than simulating adversaries.",
          "text_th": "เน้นป้องกันและตรวจจับ"
        },
        {
          "letter": "B",
          "text_en": "Recovery teams restore operations rather than performing the stated adversary simulation.",
          "text_th": "ดูแลวงจรชีวิตสินทรัพย์"
        },
        {
          "letter": "D",
          "text_en": "A blue team performs defense and response rather than the adversary role described.",
          "text_th": "เน้นฟื้นฟูบริการ"
        }
      ],
      "exam_tip": {
        "en": "A red team simulates authorized adversary behavior to assess defenses under agreed rules.",
        "th": "Red team = ทีมแดง — จำลองฝ่ายโจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "adversary",
        "th": "ฝ่ายตรงข้าม"
      },
      {
        "en": "assess",
        "th": "ประเมิน"
      }
    ]
  },
  {
    "id": 1722,
    "dom": 5,
    "difficulty": "easy",
    "question": "A user may query a record but is not permitted to see its unmasked sensitive fields. Which method masks those fields in query results?",
    "options": [
      "Data archiving",
      "Static data masking",
      "Dynamic data masking",
      "Data labeling"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Archiving preserves information for later reference rather than removing sensitive content for a release. This does not match the specific task or property in the question.\nB. Incorrect: Static data masking creates a persistently modified copy of data with sensitive values replaced, such as for a test database. This does not match the specific task or property in the question.\nC. Correct: Dynamic data masking changes the sensitive values shown in query results according to privileges while the stored underlying values can remain unchanged.\nD. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
    "short_explanation_en": "Dynamic data masking changes the sensitive values shown in query results according to privileges while the stored underlying values can remain unchanged.",
    "question_th": "ผู้ใช้ได้รับอนุญาตให้เรียกดูระเบียน แต่ไม่มีสิทธิ์เห็นค่าจริงของช่องข้อมูลละเอียดอ่อน วิธีใดปกปิดช่องเหล่านั้นในผลการค้นหา?",
    "options_th": [
      "การเก็บถาวร",
      "การปกปิดแบบคงที่",
      "การปกปิดแบบไดนามิก",
      "การติดป้าย"
    ],
    "explanation_th": "A. ผิด: เก็บข้อมูลเพื่อใช้อ้างอิงภายหลัง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: สร้างสำเนาที่ปกปิดข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: ปรับการแสดงผลตามสิทธิ์ จึงตรงกับโจทย์\nD. ผิด: ระบุประเภทข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Dynamic data masking changes the sensitive values shown in query results according to privileges while the stored underlying values can remain unchanged.",
        "th": "ปรับการแสดงผลตามสิทธิ์ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Archiving preserves information for later reference rather than removing sensitive content for a release. This does not match the specific task or property in the question.",
          "text_th": "เก็บข้อมูลเพื่อใช้อ้างอิงภายหลัง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Static data masking creates a persistently modified copy of data with sensitive values replaced, such as for a test database. This does not match the specific task or property in the question.",
          "text_th": "สร้างสำเนาที่ปกปิดข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "ระบุประเภทข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Dynamic data masking changes the sensitive values shown in query results according to privileges while the stored underlying values can remain unchanged.",
        "th": "Dynamic data masking → ปรับการแสดงผลตามสิทธิ์"
      }
    },
    "vocabulary": [
      {
        "en": "Data archiving",
        "th": "การเก็บถาวร"
      },
      {
        "en": "Static data masking",
        "th": "การปกปิดแบบคงที่"
      },
      {
        "en": "Dynamic data masking",
        "th": "การปกปิดแบบไดนามิก"
      },
      {
        "en": "Data labeling",
        "th": "การติดป้าย"
      }
    ]
  },
  {
    "id": 1730,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Which scan uses valid system credentials to inspect installed software and local settings?",
    "options": [
      "Physical inspection",
      "Authenticated scan",
      "Static code scan",
      "Unauthenticated scan"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Physical inspection examines tangible conditions rather than querying software state with valid system credentials. This does not match the specific task or property in the question.\nB. Correct: An authenticated scan uses valid authorized credentials to inspect information available to the scanner, such as installed software and local configuration.\nC. Incorrect: Static application security testing examines code or related artifacts without executing the target application. This does not match the specific task or property in the question.\nD. Incorrect: An unauthenticated scan operates without target-system login credentials and has a different view of the exposed system. This does not match the specific task or property in the question.",
    "short_explanation_en": "An authenticated scan uses valid authorized credentials to inspect information available to the scanner, such as installed software and local configuration.",
    "question_th": "การสแกนใดใช้ข้อมูลรับรองที่ถูกต้องตรวจซอฟต์แวร์และค่าภายใน?",
    "options_th": [
      "การตรวจทางกายภาพ",
      "การสแกนแบบยืนยันตัวตน",
      "การสแกนโค้ดแบบสถิต",
      "การสแกนไม่ยืนยันตัวตน"
    ],
    "explanation_th": "A. ผิด: ตรวจสถานที่หรืออุปกรณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ใช้สิทธิ์เข้าสู่ระบบเพื่อดูรายละเอียดภายใน จึงตรงกับโจทย์\nC. ผิด: ตรวจโค้ดโดยไม่รัน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ตรวจจากมุมมองที่ไม่มีสิทธิ์เข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "An authenticated scan uses valid authorized credentials to inspect information available to the scanner, such as installed software and local configuration.",
        "th": "ใช้สิทธิ์เข้าสู่ระบบเพื่อดูรายละเอียดภายใน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Physical inspection examines tangible conditions rather than querying software state with valid system credentials. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสถานที่หรืออุปกรณ์ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Static application security testing examines code or related artifacts without executing the target application. This does not match the specific task or property in the question.",
          "text_th": "ตรวจโค้ดโดยไม่รัน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An unauthenticated scan operates without target-system login credentials and has a different view of the exposed system. This does not match the specific task or property in the question.",
          "text_th": "ตรวจจากมุมมองที่ไม่มีสิทธิ์เข้าใช้ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "An authenticated scan uses valid authorized credentials to inspect information available to the scanner, such as installed software and local configuration.",
        "th": "Authenticated scan → ใช้สิทธิ์เข้าสู่ระบบเพื่อดูรายละเอียดภายใน"
      }
    },
    "vocabulary": [
      {
        "en": "Physical inspection",
        "th": "การตรวจทางกายภาพ"
      },
      {
        "en": "Authenticated scan",
        "th": "การสแกนแบบยืนยันตัวตน"
      },
      {
        "en": "Static code scan",
        "th": "การสแกนโค้ดแบบสถิต"
      },
      {
        "en": "Unauthenticated scan",
        "th": "การสแกนไม่ยืนยันตัวตน"
      }
    ]
  },
  {
    "id": 1021,
    "dom": 5,
    "question": "An external responder requests an incident log containing employee details. Policy permits sharing only relevant records with approved responders through the secure case portal. The responder is approved. What should the analyst provide?",
    "options": [
      "The complete archive through the secure case portal",
      "The relevant records through the secure case portal",
      "A summary including this incident and unrelated employee incidents through the secure case portal",
      "The relevant records through an ordinary personal email account"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. This meets the stated recipient, relevance and transfer-channel requirements together. Option A is incorrect: An approved recipient and channel do not remove the restriction to relevant records. Option C is incorrect: The secure channel satisfies only the transfer requirement; unrelated employee incidents exceed the relevant-records limit. Option D is incorrect: Selecting relevant data does not satisfy the required secure transfer channel.",
    "short_explanation_en": "This meets the stated recipient, relevance and transfer-channel requirements together.",
    "question_th": "ผู้ตอบสนองภายนอกขอ Incident log ที่มีข้อมูลพนักงาน นโยบายให้แชร์เฉพาะบันทึกที่เกี่ยวข้องแก่ผู้ตอบสนองที่อนุมัติผ่าน Secure case portal และผู้ขอนี้ได้รับอนุมัติแล้ว นักวิเคราะห์ควรให้อะไร?",
    "options_th": [
      "Archive ทั้งหมดผ่าน Secure case portal",
      "บันทึกที่เกี่ยวข้องผ่าน Secure case portal",
      "สรุปเหตุการณ์นี้รวมกับเหตุการณ์พนักงานที่ไม่เกี่ยวข้องผ่าน Secure case portal",
      "บันทึกที่เกี่ยวข้องผ่านบัญชีอีเมลส่วนตัวทั่วไป"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การกระทำนี้ตรงทั้งผู้รับที่อนุมัติ ความเกี่ยวข้อง และช่องทางส่งที่นโยบายกำหนด\n- ข้อ A ไม่ถูกต้อง: ผู้รับและช่องทางที่อนุมัติไม่ได้ยกเลิกข้อจำกัดให้ส่งเฉพาะบันทึกที่เกี่ยวข้อง\n- ข้อ C ไม่ถูกต้อง: ช่องทางปลอดภัยตอบข้อกำหนดการส่งเท่านั้น เหตุการณ์พนักงานที่ไม่เกี่ยวข้องเกินขอบเขตบันทึกที่อนุญาต\n- ข้อ D ไม่ถูกต้อง: การเลือกข้อมูลที่เกี่ยวข้องไม่ได้ทำให้เป็นไปตามช่องทางส่งที่ปลอดภัยตามข้อกำหนด",
    "explanation_detail": {
      "correct": {
        "en": "This meets the stated recipient, relevance and transfer-channel requirements together.",
        "th": "การกระทำนี้ตรงทั้งผู้รับที่อนุมัติ ความเกี่ยวข้อง และช่องทางส่งที่นโยบายกำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An approved recipient and channel do not remove the restriction to relevant records.",
          "text_th": "ผู้รับและช่องทางที่อนุมัติไม่ได้ยกเลิกข้อจำกัดให้ส่งเฉพาะบันทึกที่เกี่ยวข้อง"
        },
        {
          "letter": "C",
          "text_en": "The secure channel satisfies only the transfer requirement; unrelated employee incidents exceed the relevant-records limit.",
          "text_th": "ช่องทางปลอดภัยตอบข้อกำหนดการส่งเท่านั้น เหตุการณ์พนักงานที่ไม่เกี่ยวข้องเกินขอบเขตบันทึกที่อนุญาต"
        },
        {
          "letter": "D",
          "text_en": "Selecting relevant data does not satisfy the required secure transfer channel.",
          "text_th": "การเลือกข้อมูลที่เกี่ยวข้องไม่ได้ทำให้เป็นไปตามช่องทางส่งที่ปลอดภัยตามข้อกำหนด"
        }
      ]
    }
  },
  {
    "id": 1657,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which term describes the end of vendor security support?",
    "options": [
      "Patch testing",
      "End of Support",
      "Recovery",
      "Change approval"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.\nB. Correct: End of Support marks the end of the vendor support described, including security updates when specified; compensating measures and replacement planning may be needed.\nC. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nD. Incorrect: Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
    "short_explanation_en": "End of Support marks the end of the vendor support described, including security updates when specified; compensating measures and replacement planning may be needed.",
    "question_th": "คำใดหมายถึงการสิ้นสุดการสนับสนุนความปลอดภัยจากผู้ผลิต?",
    "options_th": [
      "การทดสอบแพตช์",
      "สิ้นสุดการสนับสนุน",
      "การกู้คืน",
      "การอนุมัติการเปลี่ยนแปลง"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: ผู้ผลิตยุติการสนับสนุนตามขอบเขตที่กำหนด จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "End of Support marks the end of the vendor support described, including security updates when specified; compensating measures and replacement planning may be needed.",
        "th": "ผู้ผลิตยุติการสนับสนุนตามขอบเขตที่กำหนด จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
          "text_th": "ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "End of Support marks the end of the vendor support described, including security updates when specified; compensating measures and replacement planning may be needed.",
        "th": "EOS = หยุดสนับสนุน"
      }
    },
    "vocabulary": [
      {
        "en": "vendor",
        "th": "ผู้ผลิตหรือผู้ขาย"
      },
      {
        "en": "End of Support",
        "th": "สิ้นสุดการสนับสนุน"
      }
    ]
  },
  {
    "id": 1593,
    "dom": 5,
    "difficulty": "medium",
    "question": "A team uses the Cyber Kill Chain to study an intrusion. What is its main purpose?",
    "options": [
      "Calculate the cost of downtime",
      "Classify records by sensitivity",
      "Understand stages of an attack",
      "Assign employee access rights"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Downtime cost is an impact measure, not the defining purpose of the Cyber Kill Chain.\nB. Incorrect: Data classification assigns sensitivity rather than modeling intrusion stages.\nC. Correct: The Cyber Kill Chain organizes an intrusion into stages to help defenders understand and interrupt the attack progression.\nD. Incorrect: Access assignment is an IAM activity rather than the attack-stage framework's purpose.",
    "short_explanation_en": "The Cyber Kill Chain organizes an intrusion into stages to help defenders understand and interrupt the attack progression.",
    "question_th": "ทีมใช้ Cyber Kill Chain ศึกษาการบุกรุก จุดประสงค์หลักคืออะไร?",
    "options_th": [
      "คำนวณต้นทุนระบบหยุด",
      "จัดชั้นข้อมูลตามความอ่อนไหว",
      "เข้าใจขั้นตอนของการโจมตี",
      "กำหนดสิทธิ์พนักงาน"
    ],
    "explanation_th": "A. ผิด: เป็นการวิเคราะห์ผลกระทบ\nB. ผิด: เป็นงานจัดการข้อมูล\nC. ถูก: ช่วยระบุโอกาสขัดขวางภัย\nD. ผิด: เป็นงาน IAM",
    "explanation_detail": {
      "correct": {
        "en": "The Cyber Kill Chain organizes an intrusion into stages to help defenders understand and interrupt the attack progression.",
        "th": "ช่วยระบุโอกาสขัดขวางภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Downtime cost is an impact measure, not the defining purpose of the Cyber Kill Chain.",
          "text_th": "เป็นการวิเคราะห์ผลกระทบ"
        },
        {
          "letter": "B",
          "text_en": "Data classification assigns sensitivity rather than modeling intrusion stages.",
          "text_th": "เป็นงานจัดการข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Access assignment is an IAM activity rather than the attack-stage framework's purpose.",
          "text_th": "เป็นงาน IAM"
        }
      ],
      "exam_tip": {
        "en": "The Cyber Kill Chain organizes an intrusion into stages to help defenders understand and interrupt the attack progression.",
        "th": "Understand stages of an attack = เข้าใจขั้นตอนของการโจมตี — ช่วยระบุโอกาสขัดขวางภัย"
      }
    },
    "vocabulary": [
      {
        "en": "intrusion",
        "th": "การบุกรุก"
      },
      {
        "en": "stage",
        "th": "ขั้นตอน"
      }
    ]
  },
  {
    "id": 1022,
    "dom": 5,
    "question": "Incident records reach their routine deletion date. A documented preservation hold requires those records to remain available until the incident lead releases it. The hold is still active. What is the BEST action?",
    "options": [
      "Suspend routine deletion for the held records and preserve protected access",
      "Remove identifiers from the originals and then apply routine deletion",
      "Export the held records to the case folder, then delete the originals before checking the export",
      "Delete the records because the standard retention date has arrived"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The explicit hold overrides routine disposal for these records while their protection requirements continue. Option B is incorrect: Altering and deleting the held originals would defeat their required preservation. Option C is incorrect: An unchecked export does not establish that the held records remain complete and available; preserve the controlled records under the hold. Option D is incorrect: The active preservation instruction is a stated exception to the routine deletion schedule.",
    "short_explanation_en": "The explicit hold overrides routine disposal for these records while their protection requirements continue.",
    "question_th": "Incident records ถึงวันที่ลบตามรอบ แต่มี Preservation hold ที่บันทึกไว้ให้เก็บจนกว่า Incident lead จะยกเลิก และ Hold ยังมีผลอยู่ ควรทำอะไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ระงับการลบตามรอบสำหรับบันทึกที่ถูก Hold และคงการเข้าถึงอย่างมีการป้องกัน",
      "ลบข้อมูลระบุตัวจากต้นฉบับแล้วลบตามรอบ",
      "ส่งออกบันทึกที่ถูกระงับการลบไปโฟลเดอร์คดี แล้วลบต้นฉบับก่อนตรวจสอบไฟล์ส่งออก",
      "ลบบันทึกเพราะถึงวันครบกำหนดเก็บปกติแล้ว"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Hold ที่ระบุยกเว้นการกำจัดตามรอบสำหรับบันทึกเหล่านี้ โดยยังต้องป้องกันข้อมูลต่อ\n- ข้อ B ไม่ถูกต้อง: การแก้ไขแล้วลบต้นฉบับที่ถูก Hold ขัดกับการเก็บรักษาที่กำหนด\n- ข้อ C ไม่ถูกต้อง: ไฟล์ส่งออกที่ยังไม่ตรวจสอบไม่ยืนยันว่าบันทึกครบและพร้อมใช้ ควรเก็บบันทึกที่ควบคุมไว้ตามคำสั่ง\n- ข้อ D ไม่ถูกต้อง: คำสั่งเก็บรักษาที่ยังมีผลเป็นข้อยกเว้นที่โจทย์ระบุสำหรับรอบลบปกติ",
    "explanation_detail": {
      "correct": {
        "en": "The explicit hold overrides routine disposal for these records while their protection requirements continue.",
        "th": "Hold ที่ระบุยกเว้นการกำจัดตามรอบสำหรับบันทึกเหล่านี้ โดยยังต้องป้องกันข้อมูลต่อ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Altering and deleting the held originals would defeat their required preservation.",
          "text_th": "การแก้ไขแล้วลบต้นฉบับที่ถูก Hold ขัดกับการเก็บรักษาที่กำหนด"
        },
        {
          "letter": "C",
          "text_en": "An unchecked export does not establish that the held records remain complete and available; preserve the controlled records under the hold.",
          "text_th": "ไฟล์ส่งออกที่ยังไม่ตรวจสอบไม่ยืนยันว่าบันทึกครบและพร้อมใช้ ควรเก็บบันทึกที่ควบคุมไว้ตามคำสั่ง"
        },
        {
          "letter": "D",
          "text_en": "The active preservation instruction is a stated exception to the routine deletion schedule.",
          "text_th": "คำสั่งเก็บรักษาที่ยังมีผลเป็นข้อยกเว้นที่โจทย์ระบุสำหรับรอบลบปกติ"
        }
      ]
    }
  },
  {
    "id": 1725,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which technique involves watching someone enter a PIN?",
    "options": [
      "Pretexting",
      "Dumpster diving",
      "Shoulder surfing",
      "Baiting"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action. This does not match the specific task or property in the question.\nB. Incorrect: Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.\nC. Correct: Shoulder surfing obtains sensitive information by observing someone's screen, documents or input.\nD. Incorrect: Baiting offers an enticing item or reward to induce an unsafe interaction. This does not match the specific task or property in the question.",
    "short_explanation_en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input.",
    "question_th": "เทคนิคใดเกี่ยวข้องกับการแอบมองผู้อื่นกรอกรหัส PIN?",
    "options_th": [
      "การสร้างเรื่องอ้าง",
      "การค้นถังขยะ",
      "การแอบมอง",
      "การใช้เหยื่อล่อ"
    ],
    "explanation_th": "A. ผิด: ใช้เรื่องสมมติหลอกลวง ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ค้นข้อมูลที่ทิ้งแล้ว ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ถูก: สังเกตข้อมูลที่ผู้อื่นป้อน จึงตรงกับโจทย์\nD. ผิด: ใช้สิ่งล่อใจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input.",
        "th": "สังเกตข้อมูลที่ผู้อื่นป้อน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Pretexting uses a fabricated identity or story to induce a victim to disclose information or perform an action. This does not match the specific task or property in the question.",
          "text_th": "ใช้เรื่องสมมติหลอกลวง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.",
          "text_th": "ค้นข้อมูลที่ทิ้งแล้ว ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Baiting offers an enticing item or reward to induce an unsafe interaction. This does not match the specific task or property in the question.",
          "text_th": "ใช้สิ่งล่อใจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input.",
        "th": "Shoulder surfing → สังเกตข้อมูลที่ผู้อื่นป้อน"
      }
    },
    "vocabulary": [
      {
        "en": "Pretexting",
        "th": "การสร้างเรื่องอ้าง"
      },
      {
        "en": "Dumpster diving",
        "th": "การค้นถังขยะ"
      },
      {
        "en": "Shoulder surfing",
        "th": "การแอบมอง"
      },
      {
        "en": "Baiting",
        "th": "การใช้เหยื่อล่อ"
      }
    ]
  },
  {
    "id": 1594,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An inventory lists a server that no team claims to own. What should happen first?",
    "options": [
      "Identify the responsible asset owner",
      "Move it to public access",
      "Remove its inventory entry",
      "Renew every installed license"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Identify the accountable asset owner first so authorized decisions can be made about the unclaimed server.\nB. Incorrect: Public access would increase exposure without resolving ownership.\nC. Incorrect: Removing the inventory entry hides the asset rather than assigning responsibility.\nD. Incorrect: License renewal does not establish the responsible owner.",
    "short_explanation_en": "Identify the accountable asset owner first so authorized decisions can be made about the unclaimed server.",
    "question_th": "ทะเบียนมีเซิร์ฟเวอร์ที่ไม่มีทีมใดอ้างเป็นเจ้าของ ควรทำอะไรก่อน?",
    "options_th": [
      "ระบุเจ้าของสินทรัพย์ที่รับผิดชอบ",
      "ย้ายให้เข้าถึงสาธารณะ",
      "ลบรายการจากทะเบียน",
      "ต่ออายุทุกลิขสิทธิ์"
    ],
    "explanation_th": "A. ถูก: ช่วยตัดสินใจเรื่องการจัดการอย่างถูกต้อง\nB. ผิด: เพิ่มความเสี่ยง\nC. ผิด: ทำให้สูญเสียการติดตาม\nD. ผิด: ยังไม่ทราบความจำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Identify the accountable asset owner first so authorized decisions can be made about the unclaimed server.",
        "th": "ช่วยตัดสินใจเรื่องการจัดการอย่างถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Public access would increase exposure without resolving ownership.",
          "text_th": "เพิ่มความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "Removing the inventory entry hides the asset rather than assigning responsibility.",
          "text_th": "ทำให้สูญเสียการติดตาม"
        },
        {
          "letter": "D",
          "text_en": "License renewal does not establish the responsible owner.",
          "text_th": "ยังไม่ทราบความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "Identify the accountable asset owner first so authorized decisions can be made about the unclaimed server.",
        "th": "Identify the responsible asset owner = ระบุเจ้าของสินทรัพย์ที่รับผิดชอบ — ช่วยตัดสินใจเรื่องการจัดการอย่างถูกต้อง"
      }
    },
    "vocabulary": [
      {
        "en": "claim",
        "th": "อ้าง"
      },
      {
        "en": "responsible",
        "th": "รับผิดชอบ"
      }
    ]
  },
  {
    "id": 1658,
    "dom": 5,
    "difficulty": "easy",
    "question": "What should validate a patch before production deployment?",
    "options": [
      "Patch verification",
      "Rollback",
      "Patch testing",
      "Asset inventory"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Patch verification checks the target system to establish that the intended update is actually installed. This does not match the specific task or property in the question.\nB. Incorrect: Rollback returns a system to an approved earlier state when the defined conditions require it. This does not match the specific task or property in the question.\nC. Correct: Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment.\nD. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
    "short_explanation_en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment.",
    "question_th": "อะไรใช้ตรวจสอบแพตช์ก่อนติดตั้งในระบบจริง?",
    "options_th": [
      "การตรวจยืนยันแพตช์",
      "การย้อนกลับ",
      "การทดสอบแพตช์",
      "ทะเบียนสินทรัพย์"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment.",
        "th": "ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Patch verification checks the target system to establish that the intended update is actually installed. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Rollback returns a system to an approved earlier state when the defined conditions require it. This does not match the specific task or property in the question.",
          "text_th": "คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment.",
        "th": "Test ก่อน Deploy"
      }
    },
    "vocabulary": [
      {
        "en": "deployment",
        "th": "การนำไปใช้งาน"
      },
      {
        "en": "Patch testing",
        "th": "การทดสอบแพตช์"
      }
    ]
  },
  {
    "id": 1023,
    "dom": 5,
    "question": "An authorized responder confirms that malware is spreading from a workstation. The playbook permits network isolation, and the workstation has no safety-critical role. The immediate goal is to stop further spread while retaining the device for investigation. Which action BEST meets that goal?",
    "options": [
      "Restore the workstation’s business files before restricting its network",
      "Delete suspicious files while leaving network connections active",
      "Continue observing until the attacker’s identity is established",
      "Isolate the workstation using the approved containment mechanism"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Authorized network isolation limits spread while preserving the device for the planned investigation. Option A is incorrect: Restoration does not first address the confirmed ongoing network spread described in this case. Option B is incorrect: Partial file removal does not reliably limit the active spread and may alter investigation artifacts. Option C is incorrect: Attribution is not a prerequisite for the explicitly authorized containment of confirmed spread.",
    "short_explanation_en": "Authorized network isolation limits spread while preserving the device for the planned investigation.",
    "question_th": "ผู้ตอบสนองที่มีอำนาจยืนยันว่า Malware กำลังแพร่จาก Workstation โดย Playbook อนุญาตให้แยกเครือข่ายและเครื่องนี้ไม่เกี่ยวกับความปลอดภัยต่อชีวิต เป้าหมายทันทีคือหยุดการแพร่โดยเก็บเครื่องไว้ตรวจสอบ การกระทำใดเหมาะสมที่สุด?",
    "options_th": [
      "กู้ไฟล์งานของเครื่องก่อนจำกัดเครือข่าย",
      "ลบไฟล์น่าสงสัยโดยปล่อยการเชื่อมต่อเครือข่ายไว้",
      "สังเกตต่อจนกว่าจะระบุตัวผู้โจมตีได้",
      "แยก Workstation ด้วยกลไก Containment ที่อนุมัติ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การแยกเครือข่ายที่มีอำนาจอนุญาตจำกัดการแพร่โดยยังเก็บอุปกรณ์ไว้ตรวจสอบ\n- ข้อ A ไม่ถูกต้อง: การกู้ไฟล์ยังไม่จัดการการแพร่ทางเครือข่ายที่ยืนยันว่ากำลังเกิดในกรณีนี้\n- ข้อ B ไม่ถูกต้อง: การลบไฟล์บางส่วนไม่จำกัดการแพร่ที่กำลังเกิดอย่างน่าเชื่อถือและอาจเปลี่ยนหลักฐาน\n- ข้อ C ไม่ถูกต้อง: การระบุตัวผู้โจมตีไม่ใช่เงื่อนไขก่อน Containment ที่ได้รับอนุญาตเมื่อยืนยันการแพร่แล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Authorized network isolation limits spread while preserving the device for the planned investigation.",
        "th": "การแยกเครือข่ายที่มีอำนาจอนุญาตจำกัดการแพร่โดยยังเก็บอุปกรณ์ไว้ตรวจสอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Restoration does not first address the confirmed ongoing network spread described in this case.",
          "text_th": "การกู้ไฟล์ยังไม่จัดการการแพร่ทางเครือข่ายที่ยืนยันว่ากำลังเกิดในกรณีนี้"
        },
        {
          "letter": "B",
          "text_en": "Partial file removal does not reliably limit the active spread and may alter investigation artifacts.",
          "text_th": "การลบไฟล์บางส่วนไม่จำกัดการแพร่ที่กำลังเกิดอย่างน่าเชื่อถือและอาจเปลี่ยนหลักฐาน"
        },
        {
          "letter": "C",
          "text_en": "Attribution is not a prerequisite for the explicitly authorized containment of confirmed spread.",
          "text_th": "การระบุตัวผู้โจมตีไม่ใช่เงื่อนไขก่อน Containment ที่ได้รับอนุญาตเมื่อยืนยันการแพร่แล้ว"
        }
      ]
    }
  },
  {
    "id": 1595,
    "dom": 5,
    "difficulty": "medium",
    "question": "A monitoring alert suggests unusual traffic. The analyst checks logs to determine whether an incident occurred. Which activity is this?",
    "options": [
      "Eradication and cleanup",
      "Detection and analysis",
      "Recovery and restoration",
      "Containment and isolation"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Eradication removes the threat rather than determining whether the alert represents an incident.\nB. Correct: Checking evidence to validate an alert is detection and analysis.\nC. Incorrect: Recovery restores validated operations after the necessary response work.\nD. Incorrect: Containment limits impact and spread rather than naming the initial evidence-validation activity.",
    "short_explanation_en": "Checking evidence to validate an alert is detection and analysis.",
    "question_th": "การแจ้งเตือนพบทราฟฟิกผิดปกติ นักวิเคราะห์ตรวจบันทึกเพื่อยืนยันเหตุ เป็นกิจกรรมใด?",
    "options_th": [
      "การกำจัดและทำความสะอาด",
      "การตรวจจับและวิเคราะห์",
      "การกู้คืนและคืนสภาพ",
      "การจำกัดวงและแยกเครื่อง"
    ],
    "explanation_th": "A. ผิด: กำจัดภัยที่ยืนยันแล้ว\nB. ถูก: ตรวจสอบว่าเป็นเหตุจริงหรือไม่\nC. ผิด: คืนระบบหลังจัดการภัย\nD. ผิด: ลดการแพร่กระจาย",
    "explanation_detail": {
      "correct": {
        "en": "Checking evidence to validate an alert is detection and analysis.",
        "th": "ตรวจสอบว่าเป็นเหตุจริงหรือไม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Eradication removes the threat rather than determining whether the alert represents an incident.",
          "text_th": "กำจัดภัยที่ยืนยันแล้ว"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores validated operations after the necessary response work.",
          "text_th": "คืนระบบหลังจัดการภัย"
        },
        {
          "letter": "D",
          "text_en": "Containment limits impact and spread rather than naming the initial evidence-validation activity.",
          "text_th": "ลดการแพร่กระจาย"
        }
      ],
      "exam_tip": {
        "en": "Checking evidence to validate an alert is detection and analysis.",
        "th": "Detection and analysis = การตรวจจับและวิเคราะห์ — ตรวจสอบว่าเป็นเหตุจริงหรือไม่"
      }
    },
    "vocabulary": [
      {
        "en": "unusual",
        "th": "ผิดปกติ"
      },
      {
        "en": "determine",
        "th": "พิจารณา"
      }
    ]
  },
  {
    "id": 1726,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which change type is low-risk, repeatable and pre-authorized?",
    "options": [
      "Standard change",
      "Unauthorized change",
      "Normal change",
      "Emergency change"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A standard change is a defined low-risk repeatable change that is pre-authorized under the change process.\nB. Incorrect: An unauthorized change bypasses the required authorization rather than representing an approved emergency process. This does not match the specific task or property in the question.\nC. Incorrect: A normal change follows the ordinary assessment and approval process rather than a pre-authorized standard or expedited emergency path. This does not match the specific task or property in the question.\nD. Incorrect: An emergency change uses the approved expedited process for urgent work; urgency does not remove authorization or documentation requirements. This does not match the specific task or property in the question.",
    "short_explanation_en": "A standard change is a defined low-risk repeatable change that is pre-authorized under the change process.",
    "question_th": "การเปลี่ยนแปลงประเภทใดเสี่ยงต่ำ ทำซ้ำได้ และอนุมัติล่วงหน้า?",
    "options_th": [
      "การเปลี่ยนแปลงมาตรฐาน",
      "การเปลี่ยนแปลงไม่ได้รับอนุญาต",
      "การเปลี่ยนแปลงปกติ",
      "การเปลี่ยนแปลงฉุกเฉิน"
    ],
    "explanation_th": "A. ถูก: มีขั้นตอนที่อนุมัติล่วงหน้า จึงตรงกับโจทย์\nB. ผิด: ไม่มีการอนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ต้องประเมินและอนุมัติตามกระบวนการ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ใช้เมื่อเร่งด่วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A standard change is a defined low-risk repeatable change that is pre-authorized under the change process.",
        "th": "มีขั้นตอนที่อนุมัติล่วงหน้า จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An unauthorized change bypasses the required authorization rather than representing an approved emergency process. This does not match the specific task or property in the question.",
          "text_th": "ไม่มีการอนุมัติ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A normal change follows the ordinary assessment and approval process rather than a pre-authorized standard or expedited emergency path. This does not match the specific task or property in the question.",
          "text_th": "ต้องประเมินและอนุมัติตามกระบวนการ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "An emergency change uses the approved expedited process for urgent work; urgency does not remove authorization or documentation requirements. This does not match the specific task or property in the question.",
          "text_th": "ใช้เมื่อเร่งด่วน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A standard change is a defined low-risk repeatable change that is pre-authorized under the change process.",
        "th": "Standard change → มีขั้นตอนที่อนุมัติล่วงหน้า"
      }
    },
    "vocabulary": [
      {
        "en": "Standard change",
        "th": "การเปลี่ยนแปลงมาตรฐาน"
      },
      {
        "en": "Unauthorized change",
        "th": "การเปลี่ยนแปลงไม่ได้รับอนุญาต"
      },
      {
        "en": "Normal change",
        "th": "การเปลี่ยนแปลงปกติ"
      },
      {
        "en": "Emergency change",
        "th": "การเปลี่ยนแปลงฉุกเฉิน"
      }
    ]
  },
  {
    "id": 1024,
    "dom": 5,
    "question": "Responders have removed a backdoor and corrected its entry path. They now rebuild the affected service from a clean image, validate it, and return it to approved use. Which response purpose do these current activities primarily serve?",
    "options": [
      "Recovery of safe service operation",
      "Post-incident review of response performance",
      "Eradication of the identified backdoor",
      "Containment of the initial spread"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Rebuilding, validating and returning service to use address safe restoration after the malicious cause was removed. Option B is incorrect: Review assesses lessons and improvements; rebuilding and returning service are operational restoration activities. Option C is incorrect: The stem says removal and entry-path correction are already completed, rather than the current restoration task. Option D is incorrect: Containment limits ongoing impact; the described current work is restoring approved operation.",
    "short_explanation_en": "Rebuilding, validating and returning service to use address safe restoration after the malicious cause was removed.",
    "question_th": "ทีมตอบสนองกำจัด Backdoor และแก้ช่องทางเข้าแล้ว ขณะนี้สร้างบริการใหม่จาก Clean image ตรวจยืนยัน และคืนให้ใช้งานตามที่อนุมัติ กิจกรรมปัจจุบันมีเป้าหมายหลักใด?",
    "options_th": [
      "Recovery เพื่อคืนการทำงานของบริการอย่างปลอดภัย",
      "Post-incident review เพื่อทบทวนผลการตอบสนอง",
      "Eradication เพื่อกำจัด Backdoor ที่ระบุ",
      "Containment เพื่อจำกัดการแพร่เริ่มต้น"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การสร้างใหม่ ตรวจผล และคืนบริการมุ่งฟื้นการทำงานอย่างปลอดภัยหลังนำสาเหตุอันตรายออกแล้ว\n- ข้อ B ไม่ถูกต้อง: Review ประเมินบทเรียนและสิ่งที่ควรปรับ ส่วนการสร้างใหม่และคืนบริการเป็นการฟื้นการทำงาน\n- ข้อ C ไม่ถูกต้อง: โจทย์ระบุว่ากำจัดและแก้ทางเข้าแล้ว ไม่ใช่งานคืนบริการที่กำลังทำ\n- ข้อ D ไม่ถูกต้อง: Containment จำกัดผลกระทบที่กำลังเกิด แต่งานปัจจุบันคือคืนการทำงานที่อนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Rebuilding, validating and returning service to use address safe restoration after the malicious cause was removed.",
        "th": "การสร้างใหม่ ตรวจผล และคืนบริการมุ่งฟื้นการทำงานอย่างปลอดภัยหลังนำสาเหตุอันตรายออกแล้ว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Review assesses lessons and improvements; rebuilding and returning service are operational restoration activities.",
          "text_th": "Review ประเมินบทเรียนและสิ่งที่ควรปรับ ส่วนการสร้างใหม่และคืนบริการเป็นการฟื้นการทำงาน"
        },
        {
          "letter": "C",
          "text_en": "The stem says removal and entry-path correction are already completed, rather than the current restoration task.",
          "text_th": "โจทย์ระบุว่ากำจัดและแก้ทางเข้าแล้ว ไม่ใช่งานคืนบริการที่กำลังทำ"
        },
        {
          "letter": "D",
          "text_en": "Containment limits ongoing impact; the described current work is restoring approved operation.",
          "text_th": "Containment จำกัดผลกระทบที่กำลังเกิด แต่งานปัจจุบันคือคืนการทำงานที่อนุมัติ"
        }
      ]
    }
  },
  {
    "id": 1596,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A group disrupts a website to promote a political cause. What type of actor best fits?",
    "options": [
      "Accidental insider",
      "Cybercriminal",
      "Hacktivist",
      "Security auditor"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An accidental insider is not the deliberate politically motivated group described.\nB. Incorrect: Cybercrime commonly involves financial motives, whereas the question specifically states political activism.\nC. Correct: A hacktivist is motivated by a political or ideological cause, matching the scenario.\nD. Incorrect: A security auditor has an authorized assessment role rather than the malicious disruption described.",
    "short_explanation_en": "A hacktivist is motivated by a political or ideological cause, matching the scenario.",
    "question_th": "กลุ่มหนึ่งรบกวนเว็บไซต์เพื่อสนับสนุนประเด็นการเมือง ผู้คุกคามประเภทใดตรงที่สุด?",
    "options_th": [
      "บุคคลภายในที่ทำผิดโดยไม่ตั้งใจ",
      "อาชญากรไซเบอร์",
      "นักเคลื่อนไหวผ่านการแฮ็ก",
      "ผู้ตรวจสอบความปลอดภัย"
    ],
    "explanation_th": "A. ผิด: โจทย์เป็นการกระทำโดยเจตนา\nB. ผิด: มักมุ่งผลประโยชน์ทางการเงิน\nC. ถูก: มีแรงจูงใจทางอุดมการณ์\nD. ผิด: ทำงานตามขอบเขตที่อนุญาต",
    "explanation_detail": {
      "correct": {
        "en": "A hacktivist is motivated by a political or ideological cause, matching the scenario.",
        "th": "มีแรงจูงใจทางอุดมการณ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An accidental insider is not the deliberate politically motivated group described.",
          "text_th": "โจทย์เป็นการกระทำโดยเจตนา"
        },
        {
          "letter": "B",
          "text_en": "Cybercrime commonly involves financial motives, whereas the question specifically states political activism.",
          "text_th": "มักมุ่งผลประโยชน์ทางการเงิน"
        },
        {
          "letter": "D",
          "text_en": "A security auditor has an authorized assessment role rather than the malicious disruption described.",
          "text_th": "ทำงานตามขอบเขตที่อนุญาต"
        }
      ],
      "exam_tip": {
        "en": "A hacktivist is motivated by a political or ideological cause, matching the scenario.",
        "th": "Hacktivist = นักเคลื่อนไหวผ่านการแฮ็ก — มีแรงจูงใจทางอุดมการณ์"
      }
    },
    "vocabulary": [
      {
        "en": "disrupt",
        "th": "รบกวน"
      },
      {
        "en": "cause",
        "th": "ประเด็นที่สนับสนุน"
      }
    ]
  },
  {
    "id": 1659,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which attack uses fraudulent SMS messages?",
    "options": [
      "Quishing",
      "Vishing",
      "Smishing",
      "Whaling"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.\nB. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.\nC. Correct: Smishing uses fraudulent SMS or related text messages to manipulate a victim.\nD. Incorrect: Whaling is phishing directed at senior executives or other high-value organizational targets. This does not match the specific task or property in the question.",
    "short_explanation_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim.",
    "question_th": "การโจมตีใดใช้ข้อความ SMS หลอกลวง?",
    "options_th": [
      "ฟิชชิงทาง QR",
      "ฟิชชิงทางเสียง",
      "ฟิชชิงทาง SMS",
      "ฟิชชิงผู้บริหาร"
    ],
    "explanation_th": "A. ผิด: ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: หลอกลวงผ่านข้อความ SMS จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: มุ่งเป้าไปยังผู้บริหารระดับสูง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim.",
        "th": "หลอกลวงผ่านข้อความ SMS จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.",
          "text_th": "ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Whaling is phishing directed at senior executives or other high-value organizational targets. This does not match the specific task or property in the question.",
          "text_th": "มุ่งเป้าไปยังผู้บริหารระดับสูง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim.",
        "th": "SMS + Phishing"
      }
    },
    "vocabulary": [
      {
        "en": "fraudulent",
        "th": "ฉ้อโกง"
      },
      {
        "en": "Smishing",
        "th": "ฟิชชิงทาง SMS"
      }
    ]
  },
  {
    "id": 1026,
    "dom": 5,
    "question": "A tabletop reveals uncertainty about whether the on-call team can use the isolation tool. A controlled exercise is authorized on a lab endpoint. Which result would demonstrate the missing technical capability rather than repeat the discussion?",
    "options": [
      "The on-call team operates the tool and confirms the lab endpoint is isolated",
      "The team confirms that the tool appears in the endpoint software inventory",
      "The incident lead signs the written isolation procedure",
      "The team explains which isolation button it would select"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Performing and verifying the authorized action provides functional evidence of the team’s tool capability. Option B is incorrect: Installed software does not demonstrate that the on-call team can operate it successfully. Option C is incorrect: Approval of a procedure does not demonstrate that the on-call team can execute it successfully. Option D is incorrect: Describing an intended action still tests discussion rather than actual use of the tool.",
    "short_explanation_en": "Performing and verifying the authorized action provides functional evidence of the team’s tool capability.",
    "question_th": "Tabletop พบว่ายังไม่แน่ใจว่าทีม On-call ใช้เครื่องมือแยกเครื่องได้หรือไม่ จึงอนุมัติแบบฝึกที่ควบคุมบน Lab endpoint ผลใดแสดงความสามารถทางเทคนิคที่ขาด แทนที่จะอภิปรายซ้ำ?",
    "options_th": [
      "ทีม On-call สั่งเครื่องมือและตรวจยืนยันว่า Lab endpoint ถูกแยกแล้ว",
      "ทีมยืนยันว่ามีเครื่องมือในบัญชีซอฟต์แวร์ของเครื่องปลายทาง",
      "Incident lead ลงนามในขั้นตอนแยกเครื่องที่เขียนไว้",
      "ทีมอธิบายว่าจะเลือกปุ่มแยกเครื่องปุ่มใด"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การลงมือและตรวจผลการกระทำที่อนุมัติให้หลักฐานเชิงหน้าที่ว่าทีมใช้เครื่องมือได้\n- ข้อ B ไม่ถูกต้อง: การติดตั้งซอฟต์แวร์ไม่ได้แสดงว่าทีมเวรใช้เครื่องมือนั้นได้สำเร็จ\n- ข้อ C ไม่ถูกต้อง: การอนุมัติขั้นตอนไม่ได้แสดงว่าทีม On-call ปฏิบัติได้สำเร็จ\n- ข้อ D ไม่ถูกต้อง: การอธิบายสิ่งที่จะทำยังทดสอบการอภิปราย ไม่ใช่การใช้เครื่องมือจริง",
    "explanation_detail": {
      "correct": {
        "en": "Performing and verifying the authorized action provides functional evidence of the team’s tool capability.",
        "th": "การลงมือและตรวจผลการกระทำที่อนุมัติให้หลักฐานเชิงหน้าที่ว่าทีมใช้เครื่องมือได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Installed software does not demonstrate that the on-call team can operate it successfully.",
          "text_th": "การติดตั้งซอฟต์แวร์ไม่ได้แสดงว่าทีมเวรใช้เครื่องมือนั้นได้สำเร็จ"
        },
        {
          "letter": "C",
          "text_en": "Approval of a procedure does not demonstrate that the on-call team can execute it successfully.",
          "text_th": "การอนุมัติขั้นตอนไม่ได้แสดงว่าทีม On-call ปฏิบัติได้สำเร็จ"
        },
        {
          "letter": "D",
          "text_en": "Describing an intended action still tests discussion rather than actual use of the tool.",
          "text_th": "การอธิบายสิ่งที่จะทำยังทดสอบการอภิปราย ไม่ใช่การใช้เครื่องมือจริง"
        }
      ]
    }
  },
  {
    "id": 1727,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which hash algorithm produces a 512-bit digest?",
    "options": [
      "SHA-256",
      "SHA-512",
      "MD5",
      "SHA-1"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input. This does not match the specific task or property in the question.\nB. Correct: SHA-512 is a hash function with a 512-bit output.\nC. Incorrect: MD5 produces a 128-bit digest, not the 512-bit output asked about. This does not match the specific task or property in the question.\nD. Incorrect: SHA-1 produces a 160-bit digest, not the 512-bit output asked about. This does not match the specific task or property in the question.",
    "short_explanation_en": "SHA-512 is a hash function with a 512-bit output.",
    "question_th": "อัลกอริทึมแฮชใดให้ค่าแฮช 512 บิต?",
    "options_th": [
      "เอสเอชเอ 256",
      "เอสเอชเอ 512",
      "เอ็มดีไฟว์",
      "เอสเอชเอ 1"
    ],
    "explanation_th": "A. ผิด: ให้ค่าแฮช 256 บิต ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ให้ค่าแฮช 512 บิต จึงตรงกับโจทย์\nC. ผิด: ให้ค่าแฮช 128 บิต ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ให้ค่าแฮช 160 บิต ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "SHA-512 is a hash function with a 512-bit output.",
        "th": "ให้ค่าแฮช 512 บิต จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input. This does not match the specific task or property in the question.",
          "text_th": "ให้ค่าแฮช 256 บิต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "MD5 produces a 128-bit digest, not the 512-bit output asked about. This does not match the specific task or property in the question.",
          "text_th": "ให้ค่าแฮช 128 บิต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "SHA-1 produces a 160-bit digest, not the 512-bit output asked about. This does not match the specific task or property in the question.",
          "text_th": "ให้ค่าแฮช 160 บิต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "SHA-512 is a hash function with a 512-bit output.",
        "th": "SHA-512 → ให้ค่าแฮช 512 บิต"
      }
    },
    "vocabulary": [
      {
        "en": "SHA-256",
        "th": "เอสเอชเอ 256"
      },
      {
        "en": "SHA-512",
        "th": "เอสเอชเอ 512"
      },
      {
        "en": "MD5",
        "th": "เอ็มดีไฟว์"
      },
      {
        "en": "SHA-1",
        "th": "เอสเอชเอ 1"
      }
    ]
  },
  {
    "id": 1597,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Maya encrypts a message for Leo using Leo's public key. Which key decrypts it?",
    "options": [
      "Leo's private key",
      "Maya's private key",
      "Maya's public key",
      "Leo's public key"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Leo uses the private decryption key corresponding to the public key used to encrypt for him.\nB. Incorrect: Maya's private key does not correspond to Leo's recipient public key.\nC. Incorrect: Maya's public key is not the recipient's private decryption key.\nD. Incorrect: Leo's public key can be distributed; it is not the private key needed for the described decryption.",
    "short_explanation_en": "Leo uses the private decryption key corresponding to the public key used to encrypt for him.",
    "question_th": "Maya เข้ารหัสข้อความให้ Leo ด้วยกุญแจสาธารณะของ Leo กุญแจใดถอดรหัส?",
    "options_th": [
      "กุญแจส่วนตัวของ Leo",
      "กุญแจส่วนตัวของ Maya",
      "กุญแจสาธารณะของ Maya",
      "กุญแจสาธารณะของ Leo"
    ],
    "explanation_th": "A. ถูก: เป็นคู่กับกุญแจที่ใช้เข้ารหัส\nB. ผิด: ไม่ใช่คู่กุญแจผู้รับ\nC. ผิด: ไม่ใช่คู่กุญแจผู้รับ\nD. ผิด: ใช้เข้ารหัสในสถานการณ์นี้",
    "explanation_detail": {
      "correct": {
        "en": "Leo uses the private decryption key corresponding to the public key used to encrypt for him.",
        "th": "เป็นคู่กับกุญแจที่ใช้เข้ารหัส"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Maya's private key does not correspond to Leo's recipient public key.",
          "text_th": "ไม่ใช่คู่กุญแจผู้รับ"
        },
        {
          "letter": "C",
          "text_en": "Maya's public key is not the recipient's private decryption key.",
          "text_th": "ไม่ใช่คู่กุญแจผู้รับ"
        },
        {
          "letter": "D",
          "text_en": "Leo's public key can be distributed; it is not the private key needed for the described decryption.",
          "text_th": "ใช้เข้ารหัสในสถานการณ์นี้"
        }
      ],
      "exam_tip": {
        "en": "Leo uses the private decryption key corresponding to the public key used to encrypt for him.",
        "th": "Leo's private key = กุญแจส่วนตัวของ Leo — เป็นคู่กับกุญแจที่ใช้เข้ารหัส"
      }
    },
    "vocabulary": [
      {
        "en": "decrypt",
        "th": "ถอดรหัส"
      },
      {
        "en": "message",
        "th": "ข้อความ"
      }
    ]
  },
  {
    "id": 1027,
    "dom": 5,
    "question": "A laptop is being retired. Its owner and serial number are recorded, but the storage still contains company data. The disposal procedure requires verified sanitization before transfer. What should the asset team do before marking the transfer complete?",
    "options": [
      "Complete and record the required sanitization before releasing the laptop",
      "Remove the laptop from inventory because its owner is already recorded",
      "Label the laptop Retired and transfer it with its current storage",
      "Disable the former owner’s login and record the transfer as complete"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Lifecycle closure must include the required data-handling exit condition, not only an inventory record. Option B is incorrect: Removing the record does not satisfy the outstanding sanitization condition before transfer. Option C is incorrect: A retirement label identifies status but does not prevent recovery of the company data. Option D is incorrect: Disabling an account does not sanitize data remaining on the transferred storage.",
    "short_explanation_en": "Lifecycle closure must include the required data-handling exit condition, not only an inventory record.",
    "question_th": "กำลังปลดระวาง Laptop ซึ่งบันทึกเจ้าของและ Serial number แล้ว แต่สื่อยังมีข้อมูลบริษัท ขั้นตอนกำจัดกำหนดให้ Sanitization ที่ตรวจผลแล้วก่อนส่งต่อ ทีมทรัพย์สินควรทำอะไรก่อนระบุว่าส่งต่อเสร็จ?",
    "options_th": [
      "ทำ Sanitization ตามข้อกำหนดและบันทึกผลก่อนส่งมอบ Laptop",
      "ลบ Laptop จาก Inventory เพราะบันทึกเจ้าของไว้แล้ว",
      "ติดป้าย Retired แล้วส่งต่อพร้อมสื่อในสภาพปัจจุบัน",
      "ปิด Login ของเจ้าของเดิมแล้วระบุว่าการส่งต่อเสร็จแล้ว"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การปิดวงจรทรัพย์สินต้องรวมเงื่อนไขจัดการข้อมูลก่อนออก ไม่ใช่เพียงบันทึก Inventory\n- ข้อ B ไม่ถูกต้อง: การลบรายการไม่ได้ทำให้ผ่านเงื่อนไข Sanitization ที่ยังไม่เสร็จก่อนส่งต่อ\n- ข้อ C ไม่ถูกต้อง: ป้ายปลดระวางบอกสถานะ แต่ไม่ป้องกันการกู้ข้อมูลบริษัท\n- ข้อ D ไม่ถูกต้อง: การปิดบัญชีไม่ได้ Sanitization ข้อมูลที่ยังเหลือบนสื่อที่ส่งต่อ",
    "explanation_detail": {
      "correct": {
        "en": "Lifecycle closure must include the required data-handling exit condition, not only an inventory record.",
        "th": "การปิดวงจรทรัพย์สินต้องรวมเงื่อนไขจัดการข้อมูลก่อนออก ไม่ใช่เพียงบันทึก Inventory"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Removing the record does not satisfy the outstanding sanitization condition before transfer.",
          "text_th": "การลบรายการไม่ได้ทำให้ผ่านเงื่อนไข Sanitization ที่ยังไม่เสร็จก่อนส่งต่อ"
        },
        {
          "letter": "C",
          "text_en": "A retirement label identifies status but does not prevent recovery of the company data.",
          "text_th": "ป้ายปลดระวางบอกสถานะ แต่ไม่ป้องกันการกู้ข้อมูลบริษัท"
        },
        {
          "letter": "D",
          "text_en": "Disabling an account does not sanitize data remaining on the transferred storage.",
          "text_th": "การปิดบัญชีไม่ได้ Sanitization ข้อมูลที่ยังเหลือบนสื่อที่ส่งต่อ"
        }
      ]
    }
  },
  {
    "id": 1660,
    "dom": 5,
    "difficulty": "easy",
    "question": "An unauthorized visitor secretly follows an employee through a secure door. What is this?",
    "options": [
      "Baiting",
      "Shoulder surfing",
      "Tailgating",
      "Dumpster diving"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Baiting offers an enticing item or reward to induce an unsafe interaction. This does not match the specific task or property in the question.\nB. Incorrect: Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.\nC. Correct: Tailgating is unauthorized entry by following an authorized person without completing the required entry check.\nD. Incorrect: Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.",
    "short_explanation_en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check.",
    "question_th": "ผู้มาเยือนที่ไม่มีสิทธิ์แอบเดินตามพนักงานผ่านประตูควบคุม เรียกว่าอะไร?",
    "options_th": [
      "การใช้สิ่งล่อใจ",
      "การแอบมองข้อมูล",
      "การเดินตามเข้าพื้นที่",
      "การค้นข้อมูลจากขยะ"
    ],
    "explanation_th": "A. ผิด: ใช้สิ่งที่น่าสนใจล่อให้เหยื่อดำเนินการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: สังเกตหน้าจอหรือการป้อนข้อมูลของผู้อื่น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ตามผู้มีสิทธิ์เข้าพื้นที่โดยไม่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ค้นหาข้อมูลจากสิ่งที่ถูกทิ้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check.",
        "th": "ตามผู้มีสิทธิ์เข้าพื้นที่โดยไม่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Baiting offers an enticing item or reward to induce an unsafe interaction. This does not match the specific task or property in the question.",
          "text_th": "ใช้สิ่งที่น่าสนใจล่อให้เหยื่อดำเนินการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Shoulder surfing obtains sensitive information by observing someone's screen, documents or input. This does not match the specific task or property in the question.",
          "text_th": "สังเกตหน้าจอหรือการป้อนข้อมูลของผู้อื่น ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Dumpster diving seeks sensitive information in discarded material. This does not match the specific task or property in the question.",
          "text_th": "ค้นหาข้อมูลจากสิ่งที่ถูกทิ้ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check.",
        "th": "Tail = ตามหลัง"
      }
    },
    "vocabulary": [
      {
        "en": "follows",
        "th": "เดินตาม"
      },
      {
        "en": "Tailgating",
        "th": "การเดินตามเข้าพื้นที่"
      }
    ]
  },
  {
    "id": 1598,
    "dom": 5,
    "difficulty": "medium",
    "question": "A proposed application will send customer data to a new external service. What helps identify risks before implementation?",
    "options": [
      "Review last year's incident count",
      "Model data flows and trust boundaries",
      "Restore the current database backup",
      "Scan the existing office printers"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Last year's incident count does not model the proposed application's new data flow.\nB. Correct: Modeling data flows and trust boundaries exposes design-level risks before the new integration is implemented.\nC. Incorrect: Restoring a backup does not analyze the proposed external data-sharing design.\nD. Incorrect: Scanning existing printers does not address the new application integration.",
    "short_explanation_en": "Modeling data flows and trust boundaries exposes design-level risks before the new integration is implemented.",
    "question_th": "แอปที่เสนอจะส่งข้อมูลลูกค้าไปบริการภายนอกใหม่ อะไรช่วยระบุความเสี่ยงก่อนนำไปใช้?",
    "options_th": [
      "ทบทวนจำนวนเหตุปีที่แล้ว",
      "สร้างแบบจำลองการไหลข้อมูลและขอบเขตความเชื่อถือ",
      "กู้ฐานข้อมูลสำรองปัจจุบัน",
      "สแกนเครื่องพิมพ์สำนักงานเดิม"
    ],
    "explanation_th": "A. ผิด: ไม่วิเคราะห์เส้นทางข้อมูลใหม่\nB. ถูก: ช่วยค้นหาภัยในขั้นออกแบบ\nC. ผิด: ไม่ระบุภัยจากการเชื่อมต่อใหม่\nD. ผิด: ไม่เกี่ยวกับการออกแบบใหม่",
    "explanation_detail": {
      "correct": {
        "en": "Modeling data flows and trust boundaries exposes design-level risks before the new integration is implemented.",
        "th": "ช่วยค้นหาภัยในขั้นออกแบบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Last year's incident count does not model the proposed application's new data flow.",
          "text_th": "ไม่วิเคราะห์เส้นทางข้อมูลใหม่"
        },
        {
          "letter": "C",
          "text_en": "Restoring a backup does not analyze the proposed external data-sharing design.",
          "text_th": "ไม่ระบุภัยจากการเชื่อมต่อใหม่"
        },
        {
          "letter": "D",
          "text_en": "Scanning existing printers does not address the new application integration.",
          "text_th": "ไม่เกี่ยวกับการออกแบบใหม่"
        }
      ],
      "exam_tip": {
        "en": "Modeling data flows and trust boundaries exposes design-level risks before the new integration is implemented.",
        "th": "Model data flows and trust boundaries = สร้างแบบจำลองการไหลข้อมูลและขอบเขตความเชื่อถือ — ช่วยค้นหาภัยในขั้นออกแบบ"
      }
    },
    "vocabulary": [
      {
        "en": "proposed",
        "th": "ที่เสนอ"
      },
      {
        "en": "boundary",
        "th": "ขอบเขต"
      }
    ]
  },
  {
    "id": 1028,
    "dom": 5,
    "question": "A vendor states that a server platform will receive no further security fixes after its support date. The server still runs its application normally. Which security conclusion is supported?",
    "options": [
      "Application compatibility confirms that security updates will continue",
      "New vulnerabilities may remain without vendor fixes despite continued operation",
      "The absence of current outages shows that lifecycle risk is negligible",
      "The vendor statement proves that the server is already compromised"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Functional availability and ongoing vendor remediation are different properties; continued operation does not establish patch support. Option A is incorrect: Application function does not override the vendor’s explicit end-of-fixes statement. Option C is incorrect: Current uptime does not address future vulnerabilities that the vendor will not fix. Option D is incorrect: Loss of support increases exposure but is not evidence that exploitation has occurred.",
    "short_explanation_en": "Functional availability and ongoing vendor remediation are different properties; continued operation does not establish patch support.",
    "question_th": "ผู้ผลิตระบุว่าจะไม่มี Security fixes สำหรับแพลตฟอร์ม Server หลังวันสิ้นสุด Support แม้ Server ยังรันแอปตามปกติ ข้อสรุปด้านความปลอดภัยใดมีหลักฐานรองรับ?",
    "options_th": [
      "แอปยังเข้ากันได้จึงยืนยันว่าจะมี Security updates ต่อ",
      "ช่องโหว่ใหม่อาจไม่มี Fix จากผู้ผลิตแม้ระบบยังทำงานได้",
      "การไม่เกิด Outage ตอนนี้แสดงว่าความเสี่ยงวงจรชีวิตต่ำมาก",
      "คำประกาศผู้ผลิตพิสูจน์ว่า Server ถูกยึดครองแล้ว"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ความสามารถทำงานกับการแก้ไขจากผู้ผลิตเป็นคนละเรื่อง การยังทำงานไม่ได้ยืนยันการสนับสนุน Patch\n- ข้อ A ไม่ถูกต้อง: การทำงานของแอปไม่เปลี่ยนคำประกาศชัดเจนของผู้ผลิตว่าจะหยุด Fix\n- ข้อ C ไม่ถูกต้อง: การทำงานต่อเนื่องปัจจุบันไม่จัดการช่องโหว่ในอนาคตที่ผู้ผลิตไม่แก้\n- ข้อ D ไม่ถูกต้อง: การไม่มี Support เพิ่มความเสี่ยง แต่ไม่ใช่หลักฐานว่าเกิด Exploitation แล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Functional availability and ongoing vendor remediation are different properties; continued operation does not establish patch support.",
        "th": "ความสามารถทำงานกับการแก้ไขจากผู้ผลิตเป็นคนละเรื่อง การยังทำงานไม่ได้ยืนยันการสนับสนุน Patch"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Application function does not override the vendor’s explicit end-of-fixes statement.",
          "text_th": "การทำงานของแอปไม่เปลี่ยนคำประกาศชัดเจนของผู้ผลิตว่าจะหยุด Fix"
        },
        {
          "letter": "C",
          "text_en": "Current uptime does not address future vulnerabilities that the vendor will not fix.",
          "text_th": "การทำงานต่อเนื่องปัจจุบันไม่จัดการช่องโหว่ในอนาคตที่ผู้ผลิตไม่แก้"
        },
        {
          "letter": "D",
          "text_en": "Loss of support increases exposure but is not evidence that exploitation has occurred.",
          "text_th": "การไม่มี Support เพิ่มความเสี่ยง แต่ไม่ใช่หลักฐานว่าเกิด Exploitation แล้ว"
        }
      ]
    }
  },
  {
    "id": 1728,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which threat actor intentionally steals company data for personal revenge while employed there?",
    "options": [
      "External attacker",
      "Security researcher",
      "Negligent insider",
      "Malicious insider"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An external attacker does not hold the employee relationship specified for an insider in this scenario. This does not match the specific task or property in the question.\nB. Incorrect: A security researcher investigates security matters; the label does not describe the deliberately harmful insider motive stated. This does not match the specific task or property in the question.\nC. Incorrect: A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.\nD. Correct: A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit.",
    "short_explanation_en": "A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit.",
    "question_th": "ผู้ก่อภัยประเภทใดจงใจขโมยข้อมูลบริษัทเพื่อแก้แค้นขณะเป็นพนักงาน?",
    "options_th": [
      "ผู้โจมตีภายนอก",
      "นักวิจัยความปลอดภัย",
      "บุคคลภายในประมาท",
      "บุคคลภายในประสงค์ร้าย"
    ],
    "explanation_th": "A. ผิด: โจมตีจากภายนอกองค์กร ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: ศึกษาช่องโหว่เพื่อความรู้หรือการแก้ไข ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ก่อเหตุโดยไม่ตั้งใจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: จงใจใช้สิทธิ์ภายในในทางผิด จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit.",
        "th": "จงใจใช้สิทธิ์ภายในในทางผิด จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An external attacker does not hold the employee relationship specified for an insider in this scenario. This does not match the specific task or property in the question.",
          "text_th": "โจมตีจากภายนอกองค์กร ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "A security researcher investigates security matters; the label does not describe the deliberately harmful insider motive stated. This does not match the specific task or property in the question.",
          "text_th": "ศึกษาช่องโหว่เพื่อความรู้หรือการแก้ไข ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "A negligent insider causes exposure through careless or accidental actions rather than the stated deliberate malicious intent. This does not match the specific task or property in the question.",
          "text_th": "ก่อเหตุโดยไม่ตั้งใจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A malicious insider intentionally misuses authorized organizational access to cause harm or obtain an improper benefit.",
        "th": "Malicious insider → จงใจใช้สิทธิ์ภายในในทางผิด"
      }
    },
    "vocabulary": [
      {
        "en": "External attacker",
        "th": "ผู้โจมตีภายนอก"
      },
      {
        "en": "Security researcher",
        "th": "นักวิจัยความปลอดภัย"
      },
      {
        "en": "Negligent insider",
        "th": "บุคคลภายในประมาท"
      },
      {
        "en": "Malicious insider",
        "th": "บุคคลภายในประสงค์ร้าย"
      }
    ]
  },
  {
    "id": 1599,
    "dom": 5,
    "difficulty": "medium",
    "question": "Two alerts describe the same failed login event. What should an analyst do during triage?",
    "options": [
      "Declare two separate incidents",
      "Reset every user password",
      "Correlate the related alerts",
      "Archive both without review"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Duplicate alerts do not by themselves establish two separate incidents.\nB. Incorrect: Resetting all passwords before validating the related alerts is disproportionate.\nC. Correct: Correlate the alerts to understand their common event and context during triage.\nD. Incorrect: Archiving both without analysis may discard evidence of a real issue.",
    "short_explanation_en": "Correlate the alerts to understand their common event and context during triage.",
    "question_th": "สองการแจ้งเตือนอธิบายเหตุเข้าสู่ระบบล้มเหลวเดียวกัน ควรทำอะไรระหว่างคัดกรอง?",
    "options_th": [
      "ประกาศเป็นสองเหตุการณ์แยกกัน",
      "รีเซ็ตรหัสผ่านทุกคน",
      "เชื่อมโยงการแจ้งเตือนที่เกี่ยวข้อง",
      "เก็บทั้งสองโดยไม่ตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: อาจนับเหตุซ้ำ\nB. ผิด: เกินหลักฐานที่มี\nC. ถูก: ช่วยลดเหตุซ้ำและเข้าใจบริบท\nD. ผิด: อาจพลาดภัยจริง",
    "explanation_detail": {
      "correct": {
        "en": "Correlate the alerts to understand their common event and context during triage.",
        "th": "ช่วยลดเหตุซ้ำและเข้าใจบริบท"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Duplicate alerts do not by themselves establish two separate incidents.",
          "text_th": "อาจนับเหตุซ้ำ"
        },
        {
          "letter": "B",
          "text_en": "Resetting all passwords before validating the related alerts is disproportionate.",
          "text_th": "เกินหลักฐานที่มี"
        },
        {
          "letter": "D",
          "text_en": "Archiving both without analysis may discard evidence of a real issue.",
          "text_th": "อาจพลาดภัยจริง"
        }
      ],
      "exam_tip": {
        "en": "Correlate the alerts to understand their common event and context during triage.",
        "th": "Correlate the related alerts = เชื่อมโยงการแจ้งเตือนที่เกี่ยวข้อง — ช่วยลดเหตุซ้ำและเข้าใจบริบท"
      }
    },
    "vocabulary": [
      {
        "en": "correlate",
        "th": "เชื่อมโยง"
      },
      {
        "en": "failed",
        "th": "ล้มเหลว"
      }
    ]
  },
  {
    "id": 1029,
    "dom": 5,
    "question": "An unsupported service cannot be replaced this month. It must remain reachable only by two named application servers. The team needs interim exposure reduction while an approved migration proceeds. Which plan BEST meets these constraints?",
    "options": [
      "Retain current connectivity and increase backup frequency",
      "Keep broad connectivity and rely on reviewing alerts each morning",
      "Permit only the required server paths, monitor activity, and track migration",
      "Move the service to another segment without changing access rules"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Restricted connectivity reduces exposure while maintaining the required service and an accountable path to replacement. Option A is incorrect: More backups can support recovery, but do not restrict exposure to the two permitted servers. Option B is incorrect: Monitoring alone leaves the unnecessary access paths available despite the stated restriction. Option D is incorrect: A different segment alone does not enforce the named-server restriction without effective access controls.",
    "short_explanation_en": "Restricted connectivity reduces exposure while maintaining the required service and an accountable path to replacement.",
    "question_th": "บริการที่หมด Support ยังเปลี่ยนไม่ได้ในเดือนนี้ และต้องเข้าถึงได้เฉพาะ Application server สองเครื่องที่ระบุ ทีมต้องลด Exposure ระหว่างดำเนินแผนย้ายที่อนุมัติ แผนใดเหมาะสมที่สุด?",
    "options_th": [
      "คงการเชื่อมต่อเดิมและเพิ่มความถี่ Backup",
      "คงการเชื่อมต่อกว้างแล้วอาศัยทบทวน Alert ทุกเช้า",
      "อนุญาตเฉพาะเส้นทางจาก Server ที่จำเป็น เฝ้าติดตาม และติดตามแผนย้าย",
      "ย้ายบริการไปอีก Segment โดยไม่เปลี่ยน Access rules"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การจำกัดการเชื่อมต่อลด Exposure โดยยังให้บริการที่จำเป็นและมีแผนทดแทนที่ติดตามได้\n- ข้อ A ไม่ถูกต้อง: Backup เพิ่มช่วย Recovery แต่ไม่ได้จำกัด Exposure ให้เหลือ Server สองเครื่องตามข้อกำหนด\n- ข้อ B ไม่ถูกต้อง: Monitoring อย่างเดียวยังเปิดทางเข้าที่ไม่จำเป็นทั้งที่ระบุให้จำกัดไว้\n- ข้อ D ไม่ถูกต้อง: การอยู่คนละ Segment อย่างเดียวไม่บังคับข้อจำกัด Server ที่ระบุหากไม่มี Access control ที่มีผล",
    "explanation_detail": {
      "correct": {
        "en": "Restricted connectivity reduces exposure while maintaining the required service and an accountable path to replacement.",
        "th": "การจำกัดการเชื่อมต่อลด Exposure โดยยังให้บริการที่จำเป็นและมีแผนทดแทนที่ติดตามได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More backups can support recovery, but do not restrict exposure to the two permitted servers.",
          "text_th": "Backup เพิ่มช่วย Recovery แต่ไม่ได้จำกัด Exposure ให้เหลือ Server สองเครื่องตามข้อกำหนด"
        },
        {
          "letter": "B",
          "text_en": "Monitoring alone leaves the unnecessary access paths available despite the stated restriction.",
          "text_th": "Monitoring อย่างเดียวยังเปิดทางเข้าที่ไม่จำเป็นทั้งที่ระบุให้จำกัดไว้"
        },
        {
          "letter": "D",
          "text_en": "A different segment alone does not enforce the named-server restriction without effective access controls.",
          "text_th": "การอยู่คนละ Segment อย่างเดียวไม่บังคับข้อจำกัด Server ที่ระบุหากไม่มี Access control ที่มีผล"
        }
      ]
    }
  },
  {
    "id": 1661,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which process authorizes a proposed system modification?",
    "options": [
      "Change approval",
      "Configuration drift",
      "Patch verification",
      "Rollback"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Change approval authorizes a proposed modification through the defined governance process.\nB. Incorrect: Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.\nC. Incorrect: Patch verification checks the target system to establish that the intended update is actually installed. This does not match the specific task or property in the question.\nD. Incorrect: Rollback returns a system to an approved earlier state when the defined conditions require it. This does not match the specific task or property in the question.",
    "short_explanation_en": "Change approval authorizes a proposed modification through the defined governance process.",
    "question_th": "กระบวนการใดอนุมัติการแก้ไขระบบที่เสนอ?",
    "options_th": [
      "การอนุมัติการเปลี่ยนแปลง",
      "การเบี่ยงเบนค่ากำหนด",
      "การตรวจยืนยันแพตช์",
      "การย้อนกลับ"
    ],
    "explanation_th": "A. ถูก: ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Change approval authorizes a proposed modification through the defined governance process.",
        "th": "ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.",
          "text_th": "ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Patch verification checks the target system to establish that the intended update is actually installed. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบว่าแพตช์ติดตั้งและระบบทำงานตามต้องการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Rollback returns a system to an approved earlier state when the defined conditions require it. This does not match the specific task or property in the question.",
          "text_th": "คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Change approval authorizes a proposed modification through the defined governance process.",
        "th": "Approval = อนุมัติ"
      }
    },
    "vocabulary": [
      {
        "en": "modification",
        "th": "การแก้ไข"
      },
      {
        "en": "Change approval",
        "th": "การอนุมัติการเปลี่ยนแปลง"
      }
    ]
  },
  {
    "id": 1600,
    "dom": 5,
    "difficulty": "medium",
    "question": "A defender wants to map observed attacker behaviors to known tactics and techniques. Which resource fits?",
    "options": [
      "Service recovery plan",
      "MITRE ATT&CK",
      "Data retention schedule",
      "Asset disposal register"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A service recovery plan concerns restoration rather than a catalogue of adversary techniques.\nB. Correct: MITRE ATT&CK organizes observed adversary tactics and techniques for defensive analysis.\nC. Incorrect: A retention schedule controls how long data is kept rather than classifying adversary behavior.\nD. Incorrect: A disposal register records retired assets rather than adversary tactics and techniques.",
    "short_explanation_en": "MITRE ATT&CK organizes observed adversary tactics and techniques for defensive analysis.",
    "question_th": "ผู้ป้องกันต้องการจับคู่พฤติกรรมผู้โจมตีกับกลยุทธ์และเทคนิคที่รู้จัก ทรัพยากรใดเหมาะ?",
    "options_th": [
      "แผนกู้คืนบริการ",
      "กรอบ MITRE ATT&CK",
      "ตารางระยะเวลาเก็บข้อมูล",
      "ทะเบียนกำจัดสินทรัพย์"
    ],
    "explanation_th": "A. ผิด: เน้นฟื้นฟูบริการ\nB. ถูก: จัดหมวดพฤติกรรมผู้โจมตี\nC. ผิด: กำหนดอายุข้อมูล\nD. ผิด: บันทึกการเลิกใช้",
    "explanation_detail": {
      "correct": {
        "en": "MITRE ATT&CK organizes observed adversary tactics and techniques for defensive analysis.",
        "th": "จัดหมวดพฤติกรรมผู้โจมตี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A service recovery plan concerns restoration rather than a catalogue of adversary techniques.",
          "text_th": "เน้นฟื้นฟูบริการ"
        },
        {
          "letter": "C",
          "text_en": "A retention schedule controls how long data is kept rather than classifying adversary behavior.",
          "text_th": "กำหนดอายุข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "A disposal register records retired assets rather than adversary tactics and techniques.",
          "text_th": "บันทึกการเลิกใช้"
        }
      ],
      "exam_tip": {
        "en": "MITRE ATT&CK organizes observed adversary tactics and techniques for defensive analysis.",
        "th": "MITRE ATT&CK = กรอบ MITRE ATT&CK — จัดหมวดพฤติกรรมผู้โจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "observed",
        "th": "ที่สังเกตพบ"
      },
      {
        "en": "tactics",
        "th": "กลยุทธ์"
      }
    ]
  },
  {
    "id": 1729,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which attack compromises a website frequently visited by the intended victims?",
    "options": [
      "Watering hole",
      "Tailgating",
      "Clone phishing",
      "Vishing"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A watering-hole attack compromises a site likely to be visited by the intended targets.\nB. Incorrect: Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.\nC. Incorrect: Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.\nD. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
    "short_explanation_en": "A watering-hole attack compromises a site likely to be visited by the intended targets.",
    "question_th": "การโจมตีใดบุกรุกเว็บไซต์ที่เหยื่อเป้าหมายเข้าใช้เป็นประจำ?",
    "options_th": [
      "การโจมตีแหล่งรวมเป้าหมาย",
      "การเดินตามเข้าพื้นที่",
      "ฟิชชิงเลียนแบบ",
      "ฟิชชิงทางเสียง"
    ],
    "explanation_th": "A. ถูก: ใช้เว็บไซต์ที่กลุ่มเป้าหมายเข้าเป็นประจำ จึงตรงกับโจทย์\nB. ผิด: เข้าพื้นที่ควบคุมโดยไม่ได้รับอนุญาต ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: คัดลอกข้อความที่น่าเชื่อถือ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ใช้การโทรหรือเสียง ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "A watering-hole attack compromises a site likely to be visited by the intended targets.",
        "th": "ใช้เว็บไซต์ที่กลุ่มเป้าหมายเข้าเป็นประจำ จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Tailgating is unauthorized entry by following an authorized person without completing the required entry check. This does not match the specific task or property in the question.",
          "text_th": "เข้าพื้นที่ควบคุมโดยไม่ได้รับอนุญาต ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.",
          "text_th": "คัดลอกข้อความที่น่าเชื่อถือ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "ใช้การโทรหรือเสียง ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A watering-hole attack compromises a site likely to be visited by the intended targets.",
        "th": "Watering hole → ใช้เว็บไซต์ที่กลุ่มเป้าหมายเข้าเป็นประจำ"
      }
    },
    "vocabulary": [
      {
        "en": "Watering hole",
        "th": "การโจมตีแหล่งรวมเป้าหมาย"
      },
      {
        "en": "Tailgating",
        "th": "การเดินตามเข้าพื้นที่"
      },
      {
        "en": "Clone phishing",
        "th": "ฟิชชิงเลียนแบบ"
      },
      {
        "en": "Vishing",
        "th": "ฟิชชิงทางเสียง"
      }
    ]
  },
  {
    "id": 1030,
    "dom": 5,
    "question": "A configuration audit finds a server setting differs from the standard baseline. The change register contains a current, approved exception for that exact server and setting. What is the BEST interpretation?",
    "options": [
      "Remove the server from future configuration audits",
      "Treat every baseline difference as an unauthorized change",
      "Replace the organization-wide baseline with this server’s setting",
      "Assess the setting against the approved exception as well as the baseline"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The exception is relevant authorization evidence; difference from the standard alone does not establish an unauthorized change. Option A is incorrect: An exception defines what to assess; it does not remove the need to monitor the approved state. Option B is incorrect: This ignores the explicitly current and applicable approved exception. Option C is incorrect: A server-specific exception does not authorize changing the baseline for all systems.",
    "short_explanation_en": "The exception is relevant authorization evidence; difference from the standard alone does not establish an unauthorized change.",
    "question_th": "Configuration audit พบค่าตั้ง Server ต่างจาก Baseline ปกติ แต่ Change register มีข้อยกเว้นที่อนุมัติและยังมีผลสำหรับ Server และค่านั้นพอดี ควรตีความอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "นำ Server ออกจากการตรวจ Configuration ในอนาคต",
      "ถือว่าความต่างจาก Baseline ทุกกรณีเป็นการเปลี่ยนที่ไม่มีสิทธิ์",
      "แทน Baseline ทั้งองค์กรด้วยค่าตั้งของ Server นี้",
      "ประเมินค่าตั้งเทียบข้อยกเว้นที่อนุมัติร่วมกับ Baseline"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ข้อยกเว้นเป็นหลักฐานการอนุมัติที่เกี่ยวข้อง ความต่างจากมาตรฐานอย่างเดียวไม่ยืนยันว่าเปลี่ยนโดยไม่มีสิทธิ์\n- ข้อ A ไม่ถูกต้อง: ข้อยกเว้นกำหนดสิ่งที่ต้องประเมิน ไม่ได้ยกเลิกความจำเป็นในการติดตามสถานะที่อนุมัติ\n- ข้อ B ไม่ถูกต้อง: ข้อนี้ละเลยข้อยกเว้นที่อนุมัติซึ่งโจทย์ระบุว่ายังใช้ได้และตรงกรณี\n- ข้อ C ไม่ถูกต้อง: ข้อยกเว้นเฉพาะ Server ไม่ได้อนุญาตให้เปลี่ยน Baseline สำหรับทุกระบบ",
    "explanation_detail": {
      "correct": {
        "en": "The exception is relevant authorization evidence; difference from the standard alone does not establish an unauthorized change.",
        "th": "ข้อยกเว้นเป็นหลักฐานการอนุมัติที่เกี่ยวข้อง ความต่างจากมาตรฐานอย่างเดียวไม่ยืนยันว่าเปลี่ยนโดยไม่มีสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An exception defines what to assess; it does not remove the need to monitor the approved state.",
          "text_th": "ข้อยกเว้นกำหนดสิ่งที่ต้องประเมิน ไม่ได้ยกเลิกความจำเป็นในการติดตามสถานะที่อนุมัติ"
        },
        {
          "letter": "B",
          "text_en": "This ignores the explicitly current and applicable approved exception.",
          "text_th": "ข้อนี้ละเลยข้อยกเว้นที่อนุมัติซึ่งโจทย์ระบุว่ายังใช้ได้และตรงกรณี"
        },
        {
          "letter": "C",
          "text_en": "A server-specific exception does not authorize changing the baseline for all systems.",
          "text_th": "ข้อยกเว้นเฉพาะ Server ไม่ได้อนุญาตให้เปลี่ยน Baseline สำหรับทุกระบบ"
        }
      ]
    }
  },
  {
    "id": 1601,
    "dom": 5,
    "difficulty": "medium",
    "question": "An organization plans to protect sensitive information for decades. Why consider post-quantum cryptography?",
    "options": [
      "Replace all access control policies",
      "Reduce future quantum-related cryptographic risk",
      "Prevent every type of malware",
      "Eliminate the need for key management"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Post-quantum migration does not replace access-control policies.\nB. Correct: Post-quantum cryptography is relevant to planning long-term protection against future quantum-related cryptographic risk; migration still requires approved implementations and key management.\nC. Incorrect: Cryptography does not prevent every form of malware.\nD. Incorrect: Post-quantum algorithms still require secure key management.",
    "short_explanation_en": "Post-quantum cryptography is relevant to planning long-term protection against future quantum-related cryptographic risk; migration still requires approved implementations and key management.",
    "question_th": "องค์กรวางแผนปกป้องข้อมูลอ่อนไหวหลายสิบปี ทำไมควรพิจารณาการเข้ารหัสหลังยุคควอนตัม?",
    "options_th": [
      "แทนที่นโยบายควบคุมการเข้าถึงทั้งหมด",
      "ลดความเสี่ยงการเข้ารหัสจากควอนตัมในอนาคต",
      "ป้องกันมัลแวร์ทุกประเภท",
      "กำจัดความจำเป็นในการจัดการกุญแจ"
    ],
    "explanation_th": "A. ผิด: ยังต้องมีการควบคุมสิทธิ์\nB. ถูก: ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม\nC. ผิด: ไม่ใช่หน้าที่ของการเข้ารหัส\nD. ผิด: ยังต้องจัดการกุญแจ",
    "explanation_detail": {
      "correct": {
        "en": "Post-quantum cryptography is relevant to planning long-term protection against future quantum-related cryptographic risk; migration still requires approved implementations and key management.",
        "th": "ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Post-quantum migration does not replace access-control policies.",
          "text_th": "ยังต้องมีการควบคุมสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Cryptography does not prevent every form of malware.",
          "text_th": "ไม่ใช่หน้าที่ของการเข้ารหัส"
        },
        {
          "letter": "D",
          "text_en": "Post-quantum algorithms still require secure key management.",
          "text_th": "ยังต้องจัดการกุญแจ"
        }
      ],
      "exam_tip": {
        "en": "Post-quantum cryptography is relevant to planning long-term protection against future quantum-related cryptographic risk; migration still requires approved implementations and key management.",
        "th": "Reduce future quantum-related cryptographic risk = ลดความเสี่ยงการเข้ารหัสจากควอนตัมในอนาคต — ออกแบบให้ต้านการโจมตีจากคอมพิวเตอร์ควอนตัม"
      }
    },
    "vocabulary": [
      {
        "en": "decade",
        "th": "สิบปี"
      },
      {
        "en": "quantum",
        "th": "ควอนตัม"
      }
    ]
  },
  {
    "id": 1662,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which technique displays only the last four digits of a card number?",
    "options": [
      "Masking",
      "Classification",
      "Labeling",
      "Cryptographic erase"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits.\nB. Incorrect: Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.\nC. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.\nD. Incorrect: Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification. This does not match the specific task or property in the question.",
    "short_explanation_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits.",
    "question_th": "เทคนิคใดแสดงเฉพาะสี่หลักท้ายของหมายเลขบัตร?",
    "options_th": [
      "การปกปิดข้อมูล",
      "การจัดชั้นข้อมูล",
      "การติดป้ายข้อมูล",
      "การลบกุญแจเข้ารหัส"
    ],
    "explanation_th": "A. ถูก: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits.",
        "th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Cryptographic erase sanitizes appropriately encrypted data by securely removing the keys required to recover it, subject to the method's prerequisites and verification. This does not match the specific task or property in the question.",
          "text_th": "ทำลายกุญแจที่จำเป็นต่อการถอดรหัสข้อมูลที่เข้ารหัสอย่างเหมาะสม ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits.",
        "th": "Mask = หน้ากาก"
      }
    },
    "vocabulary": [
      {
        "en": "digit",
        "th": "ตัวเลขหนึ่งหลัก"
      },
      {
        "en": "Masking",
        "th": "การปกปิดข้อมูล"
      }
    ]
  },
  {
    "id": 1031,
    "dom": 5,
    "question": "A patch deployment tool reports success. The change record also requires confirming the installed version and testing the application’s critical transaction. Which verification satisfies the record?",
    "options": [
      "Accept the deployment tool’s success message as complete verification",
      "Check the installed version and execute the defined transaction test",
      "Check the new version and omit the application test",
      "Run the transaction test and leave the installed version unconfirmed"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. This verifies both the intended installation and the required application behavior rather than relying on tool status alone. Option A is incorrect: The record explicitly requires version and application checks beyond the deployment message. Option C is incorrect: A version check does not satisfy the separate critical-transaction requirement. Option D is incorrect: Application function alone does not establish that the intended patch version was installed.",
    "short_explanation_en": "This verifies both the intended installation and the required application behavior rather than relying on tool status alone.",
    "question_th": "เครื่องมือ Deploy patch รายงานว่าสำเร็จ แต่ Change record กำหนดให้ยืนยันเวอร์ชันที่ติดตั้งและทดสอบธุรกรรมสำคัญของแอปด้วย การตรวจใดตรงข้อกำหนด?",
    "options_th": [
      "ถือข้อความสำเร็จของเครื่องมือเป็นการตรวจครบแล้ว",
      "ตรวจเวอร์ชันที่ติดตั้งและรันการทดสอบธุรกรรมที่กำหนด",
      "ตรวจเวอร์ชันใหม่แล้วไม่ต้องทดสอบแอป",
      "ทดสอบธุรกรรมโดยไม่ยืนยันเวอร์ชันที่ติดตั้ง"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การตรวจนี้ยืนยันทั้งการติดตั้งที่ต้องการและพฤติกรรมแอปตามข้อกำหนด แทนการเชื่อสถานะเครื่องมืออย่างเดียว\n- ข้อ A ไม่ถูกต้อง: บันทึกกำหนดชัดว่าต้องตรวจเวอร์ชันและแอปเพิ่มเติมจากข้อความ Deploy\n- ข้อ C ไม่ถูกต้อง: การตรวจเวอร์ชันไม่ทำให้ผ่านข้อกำหนดทดสอบธุรกรรมสำคัญที่แยกต่างหาก\n- ข้อ D ไม่ถูกต้อง: แอปทำงานได้อย่างเดียวไม่ได้ยืนยันว่าติดตั้ง Patch เวอร์ชันที่ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "This verifies both the intended installation and the required application behavior rather than relying on tool status alone.",
        "th": "การตรวจนี้ยืนยันทั้งการติดตั้งที่ต้องการและพฤติกรรมแอปตามข้อกำหนด แทนการเชื่อสถานะเครื่องมืออย่างเดียว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The record explicitly requires version and application checks beyond the deployment message.",
          "text_th": "บันทึกกำหนดชัดว่าต้องตรวจเวอร์ชันและแอปเพิ่มเติมจากข้อความ Deploy"
        },
        {
          "letter": "C",
          "text_en": "A version check does not satisfy the separate critical-transaction requirement.",
          "text_th": "การตรวจเวอร์ชันไม่ทำให้ผ่านข้อกำหนดทดสอบธุรกรรมสำคัญที่แยกต่างหาก"
        },
        {
          "letter": "D",
          "text_en": "Application function alone does not establish that the intended patch version was installed.",
          "text_th": "แอปทำงานได้อย่างเดียวไม่ได้ยืนยันว่าติดตั้ง Patch เวอร์ชันที่ต้องการ"
        }
      ]
    }
  },
  {
    "id": 1602,
    "dom": 5,
    "difficulty": "medium",
    "question": "A working SSD will be reused outside the organization. What should occur before release?",
    "options": [
      "Remove the inventory label",
      "Rename the storage volume",
      "Verify approved media sanitization",
      "Delete visible user folders"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Removing a label does not sanitize the stored data.\nB. Incorrect: Renaming a volume does not remove its content.\nC. Correct: Apply and verify an approved sanitization method suitable for the SSD and the intended release before transferring it outside the organization.\nD. Incorrect: Deleting visible folders does not establish that all recoverable sensitive data has been sanitized.",
    "short_explanation_en": "Apply and verify an approved sanitization method suitable for the SSD and the intended release before transferring it outside the organization.",
    "question_th": "SSD ที่ยังใช้งานได้จะนำไปใช้ภายนอกองค์กร ควรทำอะไรก่อนส่งมอบ?",
    "options_th": [
      "แกะป้ายทะเบียน",
      "เปลี่ยนชื่อโวลุ่ม",
      "ตรวจยืนยันการล้างข้อมูลตามวิธีที่อนุมัติ",
      "ลบโฟลเดอร์ผู้ใช้ที่มองเห็น"
    ],
    "explanation_th": "A. ผิด: ไม่กำจัดข้อมูล\nB. ผิด: ไม่กำจัดข้อมูล\nC. ถูก: ลดโอกาสกู้ข้อมูลเดิม\nD. ผิด: ข้อมูลอาจกู้คืนได้",
    "explanation_detail": {
      "correct": {
        "en": "Apply and verify an approved sanitization method suitable for the SSD and the intended release before transferring it outside the organization.",
        "th": "ลดโอกาสกู้ข้อมูลเดิม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing a label does not sanitize the stored data.",
          "text_th": "ไม่กำจัดข้อมูล"
        },
        {
          "letter": "B",
          "text_en": "Renaming a volume does not remove its content.",
          "text_th": "ไม่กำจัดข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Deleting visible folders does not establish that all recoverable sensitive data has been sanitized.",
          "text_th": "ข้อมูลอาจกู้คืนได้"
        }
      ],
      "exam_tip": {
        "en": "Apply and verify an approved sanitization method suitable for the SSD and the intended release before transferring it outside the organization.",
        "th": "Verify approved media sanitization = ตรวจยืนยันการล้างข้อมูลตามวิธีที่อนุมัติ — ลดโอกาสกู้ข้อมูลเดิม"
      }
    },
    "vocabulary": [
      {
        "en": "reuse",
        "th": "ใช้ซ้ำ"
      },
      {
        "en": "release",
        "th": "ส่งมอบ"
      }
    ]
  },
  {
    "id": 1731,
    "dom": 5,
    "difficulty": "easy",
    "question": "What is the process of notifying a higher response authority called?",
    "options": [
      "Escalation",
      "Recovery",
      "Eradication",
      "Containment"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Escalation notifies the designated higher or specialized authority according to the response process.\nB. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nC. Incorrect: Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.\nD. Incorrect: Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
    "short_explanation_en": "Escalation notifies the designated higher or specialized authority according to the response process.",
    "question_th": "การแจ้งผู้มีอำนาจตอบสนองระดับสูงขึ้นเรียกว่าอะไร?",
    "options_th": [
      "การยกระดับ",
      "การกู้คืน",
      "การกำจัด",
      "การจำกัดวง"
    ],
    "explanation_th": "A. ถูก: ส่งต่อเหตุให้ผู้รับผิดชอบระดับเหมาะสม จึงตรงกับโจทย์\nB. ผิด: คืนระบบสู่การใช้งาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: นำภัยและสาเหตุออก ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ลดการแพร่กระจาย ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "Escalation notifies the designated higher or specialized authority according to the response process.",
        "th": "ส่งต่อเหตุให้ผู้รับผิดชอบระดับเหมาะสม จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "คืนระบบสู่การใช้งาน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.",
          "text_th": "นำภัยและสาเหตุออก ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
          "text_th": "ลดการแพร่กระจาย ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "Escalation notifies the designated higher or specialized authority according to the response process.",
        "th": "Escalation → ส่งต่อเหตุให้ผู้รับผิดชอบระดับเหมาะสม"
      }
    },
    "vocabulary": [
      {
        "en": "Escalation",
        "th": "การยกระดับ"
      },
      {
        "en": "Recovery",
        "th": "การกู้คืน"
      },
      {
        "en": "Eradication",
        "th": "การกำจัด"
      },
      {
        "en": "Containment",
        "th": "การจำกัดวง"
      }
    ]
  },
  {
    "id": 1032,
    "dom": 5,
    "question": "An approved maintenance change fails its required health check. The change plan requires the documented rollback when that health check fails. Which next action BEST follows the plan?",
    "options": [
      "Execute the documented rollback and verify the restored service",
      "Troubleshoot the failed change in place before starting the documented rollback",
      "Request a second approval before using the documented rollback",
      "Keep the change active and defer the health check to the next review"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The failure condition activates the already authorized rollback path; verifying restoration checks the result. Option B is incorrect: In-place troubleshooting delays the authorized response to the failed health check specified in this plan. Option C is incorrect: The stated plan already authorizes this rollback for the observed result; no additional approval requirement is given. Option D is incorrect: The check has already failed and the plan defines what to do for that result.",
    "short_explanation_en": "The failure condition activates the already authorized rollback path; verifying restoration checks the result.",
    "question_th": "การเปลี่ยนแปลงระบบที่อนุมัติไม่ผ่านการตรวจสุขภาพที่กำหนด แผนการเปลี่ยนแปลงกำหนดให้ย้อนกลับตามเอกสารเมื่อการตรวจนี้ล้มเหลว การกระทำถัดไปใดสอดคล้องกับแผนมากที่สุด?",
    "options_th": [
      "ทำ Rollback ที่ระบุและตรวจบริการหลังคืนสภาพ",
      "แก้ปัญหาการเปลี่ยนแปลงที่ล้มเหลวก่อนเริ่มย้อนกลับตามเอกสาร",
      "ขออนุมัติครั้งที่สองก่อนย้อนกลับตามเอกสาร",
      "คง Change ไว้แล้วเลื่อน Health check ไปการทบทวนครั้งหน้า"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: เงื่อนไขล้มเหลวทำให้ใช้เส้นทาง Rollback ที่อนุมัติไว้แล้ว การตรวจบริการยืนยันผลการคืนสภาพ\n- ข้อ B ไม่ถูกต้อง: การแก้ปัญหาในระบบที่เปลี่ยนแล้วทำให้การตอบสนองที่อนุมัติไว้สำหรับผลตรวจล้มเหลวล่าช้า\n- ข้อ C ไม่ถูกต้อง: แผนที่ระบุอนุมัติการย้อนกลับสำหรับผลนี้แล้ว ไม่มีเงื่อนไขให้ขออนุมัติเพิ่ม\n- ข้อ D ไม่ถูกต้อง: Health check ล้มเหลวแล้ว และแผนกำหนดสิ่งที่ต้องทำสำหรับผลนี้",
    "explanation_detail": {
      "correct": {
        "en": "The failure condition activates the already authorized rollback path; verifying restoration checks the result.",
        "th": "เงื่อนไขล้มเหลวทำให้ใช้เส้นทาง Rollback ที่อนุมัติไว้แล้ว การตรวจบริการยืนยันผลการคืนสภาพ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "In-place troubleshooting delays the authorized response to the failed health check specified in this plan.",
          "text_th": "การแก้ปัญหาในระบบที่เปลี่ยนแล้วทำให้การตอบสนองที่อนุมัติไว้สำหรับผลตรวจล้มเหลวล่าช้า"
        },
        {
          "letter": "C",
          "text_en": "The stated plan already authorizes this rollback for the observed result; no additional approval requirement is given.",
          "text_th": "แผนที่ระบุอนุมัติการย้อนกลับสำหรับผลนี้แล้ว ไม่มีเงื่อนไขให้ขออนุมัติเพิ่ม"
        },
        {
          "letter": "D",
          "text_en": "The check has already failed and the plan defines what to do for that result.",
          "text_th": "Health check ล้มเหลวแล้ว และแผนกำหนดสิ่งที่ต้องทำสำหรับผลนี้"
        }
      ]
    }
  },
  {
    "id": 1663,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which attack uses a deceptive QR code?",
    "options": [
      "Smishing",
      "Clone phishing",
      "Vishing",
      "Quishing"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.\nB. Incorrect: Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.\nC. Incorrect: Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.\nD. Correct: Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction.",
    "short_explanation_en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction.",
    "question_th": "การโจมตีใดใช้ QR code หลอกลวง?",
    "options_th": [
      "ฟิชชิงทาง SMS",
      "ฟิชชิงเลียนแบบข้อความ",
      "ฟิชชิงทางเสียง",
      "ฟิชชิงทาง QR"
    ],
    "explanation_th": "A. ผิด: หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction.",
        "th": "ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.",
          "text_th": "เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Vishing uses deceptive voice communication to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านเสียงหรือโทรศัพท์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction.",
        "th": "QR + Phishing"
      }
    },
    "vocabulary": [
      {
        "en": "deceptive",
        "th": "หลอกลวง"
      },
      {
        "en": "Quishing",
        "th": "ฟิชชิงทาง QR"
      }
    ]
  },
  {
    "id": 1603,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A team wants to detect related suspicious events from firewalls and endpoints in one place. Which tool fits?",
    "options": [
      "Asset inventory",
      "SIEM platform",
      "Backup platform",
      "Password manager"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An inventory records assets rather than correlating their security events.\nB. Correct: A SIEM centralizes and analyzes security-event data from multiple sources, supporting correlation across firewalls and endpoints.\nC. Incorrect: A backup platform supports recovery rather than serving as the primary multi-source security-event correlation tool.\nD. Incorrect: A password manager stores credentials rather than correlating firewall and endpoint events.",
    "short_explanation_en": "A SIEM centralizes and analyzes security-event data from multiple sources, supporting correlation across firewalls and endpoints.",
    "question_th": "ทีมต้องการตรวจจับเหตุผิดปกติที่เกี่ยวข้องจากไฟร์วอลล์และเครื่องปลายทางในที่เดียว เครื่องมือใดเหมาะ?",
    "options_th": [
      "ทะเบียนสินทรัพย์",
      "แพลตฟอร์ม SIEM",
      "แพลตฟอร์มสำรองข้อมูล",
      "ตัวจัดการรหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: เน้นข้อมูลสินทรัพย์\nB. ถูก: รวบรวมและเชื่อมโยงบันทึก\nC. ผิด: เน้นกู้คืนข้อมูล\nD. ผิด: เน้นจัดเก็บรหัสผ่าน",
    "explanation_detail": {
      "correct": {
        "en": "A SIEM centralizes and analyzes security-event data from multiple sources, supporting correlation across firewalls and endpoints.",
        "th": "รวบรวมและเชื่อมโยงบันทึก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An inventory records assets rather than correlating their security events.",
          "text_th": "เน้นข้อมูลสินทรัพย์"
        },
        {
          "letter": "C",
          "text_en": "A backup platform supports recovery rather than serving as the primary multi-source security-event correlation tool.",
          "text_th": "เน้นกู้คืนข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "A password manager stores credentials rather than correlating firewall and endpoint events.",
          "text_th": "เน้นจัดเก็บรหัสผ่าน"
        }
      ],
      "exam_tip": {
        "en": "A SIEM centralizes and analyzes security-event data from multiple sources, supporting correlation across firewalls and endpoints.",
        "th": "SIEM platform = แพลตฟอร์ม SIEM — รวบรวมและเชื่อมโยงบันทึก"
      }
    },
    "vocabulary": [
      {
        "en": "related",
        "th": "เกี่ยวข้อง"
      },
      {
        "en": "endpoint",
        "th": "เครื่องปลายทาง"
      }
    ]
  },
  {
    "id": 1033,
    "dom": 5,
    "question": "During an authorized readiness exercise, attackers explain their simulated steps to defenders. Both groups examine missed detections, improve rules, and repeat the test. Which approach does this illustrate?",
    "options": [
      "A purple-team approach",
      "An independent red-team assessment without defender collaboration",
      "A tabletop that discusses how proposed attacks might be detected",
      "A blue-team review of detections using stored attack records"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The defining feature is collaborative attack-and-defense improvement with feedback and retesting. Option B is incorrect: That description omits the deliberate joint analysis and improvement stated in the exercise. Option C is incorrect: A discussion can consider detection, but this exercise executes simulations, changes rules and retests their effect. Option D is incorrect: A defensive record review does not capture the active attacker-defender collaboration and repeated simulations described.",
    "short_explanation_en": "The defining feature is collaborative attack-and-defense improvement with feedback and retesting.",
    "question_th": "ใน Readiness exercise ที่อนุมัติ ฝ่ายจำลองผู้โจมตีอธิบายขั้นตอนแก่ฝ่ายป้องกัน ทั้งสองร่วมตรวจจุดที่ตรวจจับพลาด ปรับกฎ และทดสอบซ้ำ เป็นแนวทางใด?",
    "options_th": [
      "แนวทาง Purple teaming",
      "การประเมิน Red team อิสระโดยไม่ร่วมกับฝ่ายป้องกัน",
      "Tabletop ที่อภิปรายว่าจะตรวจพบการโจมตีที่เสนอได้อย่างไร",
      "การทบทวนการตรวจจับของ Blue team โดยใช้บันทึกการโจมตีที่จัดเก็บ"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: จุดสำคัญคือร่วมปรับปรุงระหว่างฝ่ายโจมตีและป้องกันโดยมี Feedback และทดสอบซ้ำ\n- ข้อ B ไม่ถูกต้อง: คำอธิบายนี้ขาดการวิเคราะห์และปรับปรุงร่วมกันที่โจทย์ระบุ\n- ข้อ C ไม่ถูกต้อง: การอภิปรายพิจารณาการตรวจจับได้ แต่โจทย์ดำเนินการจำลอง ปรับกฎ และทดสอบผลซ้ำ\n- ข้อ D ไม่ถูกต้อง: การทบทวนบันทึกฝ่ายป้องกันไม่ครอบคลุมความร่วมมือของฝ่ายโจมตีและป้องกัน รวมถึงการจำลองซ้ำตามโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "The defining feature is collaborative attack-and-defense improvement with feedback and retesting.",
        "th": "จุดสำคัญคือร่วมปรับปรุงระหว่างฝ่ายโจมตีและป้องกันโดยมี Feedback และทดสอบซ้ำ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "That description omits the deliberate joint analysis and improvement stated in the exercise.",
          "text_th": "คำอธิบายนี้ขาดการวิเคราะห์และปรับปรุงร่วมกันที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A discussion can consider detection, but this exercise executes simulations, changes rules and retests their effect.",
          "text_th": "การอภิปรายพิจารณาการตรวจจับได้ แต่โจทย์ดำเนินการจำลอง ปรับกฎ และทดสอบผลซ้ำ"
        },
        {
          "letter": "D",
          "text_en": "A defensive record review does not capture the active attacker-defender collaboration and repeated simulations described.",
          "text_th": "การทบทวนบันทึกฝ่ายป้องกันไม่ครอบคลุมความร่วมมือของฝ่ายโจมตีและป้องกัน รวมถึงการจำลองซ้ำตามโจทย์"
        }
      ]
    }
  },
  {
    "id": 1732,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which mechanism uses a secret key and a hash function to authenticate a message?",
    "options": [
      "Plain hash",
      "HMAC",
      "Symmetric encryption",
      "Digital signature"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A plain hash computes a digest without a secret key and does not itself establish message authenticity to a particular sender. This does not match the specific task or property in the question.\nB. Correct: HMAC combines a secret key with a hash function to provide message authentication and integrity, not confidentiality or asymmetric non-repudiation.\nC. Incorrect: Symmetric encryption uses a shared secret to protect data confidentiality; message authentication depends on the selected construction. This does not match the specific task or property in the question.\nD. Incorrect: A digital signature supports content integrity and signer authenticity through the applicable private-key signing and public-key verification process. This does not match the specific task or property in the question.",
    "short_explanation_en": "HMAC combines a secret key with a hash function to provide message authentication and integrity, not confidentiality or asymmetric non-repudiation.",
    "question_th": "กลไกใดใช้กุญแจลับร่วมกับฟังก์ชันแฮชเพื่อยืนยันข้อความ?",
    "options_th": [
      "แฮชธรรมดา",
      "รหัสยืนยันข้อความแบบแฮช",
      "การเข้ารหัสสมมาตร",
      "ลายมือชื่อดิจิทัล"
    ],
    "explanation_th": "A. ผิด: คำนวณค่าแฮชโดยไม่ใช้กุญแจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ถูก: ใช้กุญแจลับและแฮชตรวจความแท้จริงและความครบถ้วน จึงตรงกับโจทย์\nC. ผิด: ใช้กุญแจร่วมเพื่อปกปิดข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ผิด: ใช้กุญแจส่วนตัวลงนาม ไม่ใช่แนวคิดที่โจทย์กำลังถาม",
    "explanation_detail": {
      "correct": {
        "en": "HMAC combines a secret key with a hash function to provide message authentication and integrity, not confidentiality or asymmetric non-repudiation.",
        "th": "ใช้กุญแจลับและแฮชตรวจความแท้จริงและความครบถ้วน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A plain hash computes a digest without a secret key and does not itself establish message authenticity to a particular sender. This does not match the specific task or property in the question.",
          "text_th": "คำนวณค่าแฮชโดยไม่ใช้กุญแจ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "Symmetric encryption uses a shared secret to protect data confidentiality; message authentication depends on the selected construction. This does not match the specific task or property in the question.",
          "text_th": "ใช้กุญแจร่วมเพื่อปกปิดข้อมูล ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "D",
          "text_en": "A digital signature supports content integrity and signer authenticity through the applicable private-key signing and public-key verification process. This does not match the specific task or property in the question.",
          "text_th": "ใช้กุญแจส่วนตัวลงนาม ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "HMAC combines a secret key with a hash function to provide message authentication and integrity, not confidentiality or asymmetric non-repudiation.",
        "th": "HMAC → ใช้กุญแจลับและแฮชตรวจความแท้จริงและความครบถ้วน"
      }
    },
    "vocabulary": [
      {
        "en": "Plain hash",
        "th": "แฮชธรรมดา"
      },
      {
        "en": "HMAC",
        "th": "รหัสยืนยันข้อความแบบแฮช"
      },
      {
        "en": "Symmetric encryption",
        "th": "การเข้ารหัสสมมาตร"
      },
      {
        "en": "Digital signature",
        "th": "ลายมือชื่อดิจิทัล"
      }
    ]
  },
  {
    "id": 1604,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A company labels payroll records as restricted. What should the label primarily guide?",
    "options": [
      "Required handling and protection",
      "The physical size of files",
      "The speed of network links",
      "The age of storage devices"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The classification label should guide required handling and protection under policy; the label alone does not enforce every safeguard.\nB. Incorrect: Classification is not primarily about physical file size.\nC. Incorrect: Link speed is not the information-handling requirement expressed by a sensitivity label.\nD. Incorrect: Device age does not determine the required protection of restricted payroll data.",
    "short_explanation_en": "The classification label should guide required handling and protection under policy; the label alone does not enforce every safeguard.",
    "question_th": "บริษัทจัดชั้นข้อมูลเงินเดือนเป็น restricted ป้ายนี้ควรชี้นำเรื่องใดเป็นหลัก?",
    "options_th": [
      "การจัดการและการปกป้องที่จำเป็น",
      "ขนาดไฟล์จริง",
      "ความเร็วเครือข่าย",
      "อายุอุปกรณ์จัดเก็บ"
    ],
    "explanation_th": "A. ถูก: ระดับชั้นกำหนดมาตรการที่เหมาะสม\nB. ผิด: ไม่เกี่ยวกับความอ่อนไหว\nC. ผิด: ไม่ใช่หน้าที่ของป้าย\nD. ผิด: ไม่กำหนดโดยชั้นข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "The classification label should guide required handling and protection under policy; the label alone does not enforce every safeguard.",
        "th": "ระดับชั้นกำหนดมาตรการที่เหมาะสม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Classification is not primarily about physical file size.",
          "text_th": "ไม่เกี่ยวกับความอ่อนไหว"
        },
        {
          "letter": "C",
          "text_en": "Link speed is not the information-handling requirement expressed by a sensitivity label.",
          "text_th": "ไม่ใช่หน้าที่ของป้าย"
        },
        {
          "letter": "D",
          "text_en": "Device age does not determine the required protection of restricted payroll data.",
          "text_th": "ไม่กำหนดโดยชั้นข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "The classification label should guide required handling and protection under policy; the label alone does not enforce every safeguard.",
        "th": "Required handling and protection = การจัดการและการปกป้องที่จำเป็น — ระดับชั้นกำหนดมาตรการที่เหมาะสม"
      }
    },
    "vocabulary": [
      {
        "en": "payroll",
        "th": "เงินเดือน"
      },
      {
        "en": "restricted",
        "th": "จำกัด"
      }
    ]
  },
  {
    "id": 1034,
    "dom": 5,
    "question": "A controlled attack simulation produces the expected endpoint records, but those records never reach the SIEM. The purple-team goal is to close this detection gap and demonstrate improvement. What should the teams do?",
    "options": [
      "Document the attack steps and finish the exercise without retesting",
      "Lower an existing alert threshold without checking record delivery",
      "Repair record forwarding and repeat the simulation to verify detection",
      "Repeat the same simulation before correcting record forwarding"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The observed failure is missing telemetry at the SIEM; repair plus retest addresses and validates that gap. Option A is incorrect: Documentation is useful but does not establish that the detection gap was corrected. Option B is incorrect: A rule cannot evaluate missing records merely because its threshold is lower. Option D is incorrect: Repeating without addressing the established delivery failure does not demonstrate improved detection.",
    "short_explanation_en": "The observed failure is missing telemetry at the SIEM; repair plus retest addresses and validates that gap.",
    "question_th": "การจำลองโจมตีที่ควบคุมสร้าง Endpoint records ได้ตามคาด แต่บันทึกไม่เข้า SIEM เป้าหมาย Purple team คือปิดช่องว่างตรวจจับและแสดงว่าดีขึ้น ทีมควรทำอะไร?",
    "options_th": [
      "บันทึกขั้นตอนโจมตีแล้วจบแบบฝึกโดยไม่ทดสอบซ้ำ",
      "ลดเกณฑ์ Alert เดิมโดยไม่ตรวจการส่งบันทึก",
      "แก้การส่งบันทึกแล้วจำลองซ้ำเพื่อตรวจยืนยันการตรวจจับ",
      "จำลองแบบเดิมซ้ำก่อนแก้การส่งบันทึก"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: สิ่งที่พบคือ Telemetry ไม่ถึง SIEM การแก้และทดสอบซ้ำจึงจัดการและยืนยันช่องว่างนี้\n- ข้อ A ไม่ถูกต้อง: เอกสารมีประโยชน์ แต่ยังไม่พิสูจน์ว่าแก้ช่องว่างตรวจจับแล้ว\n- ข้อ B ไม่ถูกต้อง: กฎไม่สามารถประเมินบันทึกที่ไม่มาถึงเพียงเพราะลด Threshold\n- ข้อ D ไม่ถูกต้อง: การทำซ้ำโดยไม่แก้การส่งที่ยืนยันว่าล้มเหลวไม่ได้แสดงว่าตรวจจับดีขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "The observed failure is missing telemetry at the SIEM; repair plus retest addresses and validates that gap.",
        "th": "สิ่งที่พบคือ Telemetry ไม่ถึง SIEM การแก้และทดสอบซ้ำจึงจัดการและยืนยันช่องว่างนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Documentation is useful but does not establish that the detection gap was corrected.",
          "text_th": "เอกสารมีประโยชน์ แต่ยังไม่พิสูจน์ว่าแก้ช่องว่างตรวจจับแล้ว"
        },
        {
          "letter": "B",
          "text_en": "A rule cannot evaluate missing records merely because its threshold is lower.",
          "text_th": "กฎไม่สามารถประเมินบันทึกที่ไม่มาถึงเพียงเพราะลด Threshold"
        },
        {
          "letter": "D",
          "text_en": "Repeating without addressing the established delivery failure does not demonstrate improved detection.",
          "text_th": "การทำซ้ำโดยไม่แก้การส่งที่ยืนยันว่าล้มเหลวไม่ได้แสดงว่าตรวจจับดีขึ้น"
        }
      ]
    }
  },
  {
    "id": 1664,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which phase limits the spread of malware?",
    "options": [
      "Recovery",
      "Eradication",
      "Lessons learned",
      "Containment"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nB. Incorrect: Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.\nC. Incorrect: A lessons-learned review examines completed response work to identify improvements and update practices. This does not match the specific task or property in the question.\nD. Correct: Containment limits an incident's spread or impact while the response proceeds.",
    "short_explanation_en": "Containment limits an incident's spread or impact while the response proceeds.",
    "question_th": "ขั้นตอนใดจำกัดการแพร่กระจายของมัลแวร์?",
    "options_th": [
      "การกู้คืน",
      "การกำจัดภัย",
      "บทเรียนหลังเหตุการณ์",
      "การจำกัดวง"
    ],
    "explanation_th": "A. ผิด: นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ทบทวนเหตุและปรับปรุงการตอบสนอง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: จำกัดการแพร่กระจายหรือผลกระทบของเหตุ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Containment limits an incident's spread or impact while the response proceeds.",
        "th": "จำกัดการแพร่กระจายหรือผลกระทบของเหตุ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.",
          "text_th": "กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "A lessons-learned review examines completed response work to identify improvements and update practices. This does not match the specific task or property in the question.",
          "text_th": "ทบทวนเหตุและปรับปรุงการตอบสนอง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Containment limits an incident's spread or impact while the response proceeds.",
        "th": "Contain = จำกัดวง"
      }
    },
    "vocabulary": [
      {
        "en": "spread",
        "th": "แพร่กระจาย"
      },
      {
        "en": "Containment",
        "th": "การจำกัดวง"
      }
    ]
  },
  {
    "id": 1605,
    "dom": 5,
    "difficulty": "medium",
    "question": "An alert shows ransomware activity on a file server. Which factor should most influence its priority?",
    "options": [
      "Number of assigned analysts",
      "Time the alert was created",
      "Business impact and active spread",
      "Name of the affected server"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Analyst staffing can affect response capacity, but it is not the strongest severity criterion listed.\nB. Incorrect: Alert age matters operationally, but business impact and active spread are more directly relevant on these facts.\nC. Correct: Business impact and active ransomware spread most directly inform the urgency of this incident.\nD. Incorrect: A server's name alone does not measure its business impact or the active threat.",
    "short_explanation_en": "Business impact and active ransomware spread most directly inform the urgency of this incident.",
    "question_th": "มีการแจ้งเตือน ransomware บนไฟล์เซิร์ฟเวอร์ ปัจจัยใดควรมีผลต่อการจัดลำดับมากที่สุด?",
    "options_th": [
      "จำนวนผู้วิเคราะห์ที่ได้รับมอบหมาย",
      "เวลาที่สร้างการแจ้งเตือน",
      "ผลกระทบต่อธุรกิจและการแพร่กระจาย",
      "ชื่อเซิร์ฟเวอร์ที่ได้รับผลกระทบ"
    ],
    "explanation_th": "A. ผิด: เป็นทรัพยากรไม่ใช่ความรุนแรง\nB. ผิด: เวลาอย่างเดียวไม่บอกผลกระทบ\nC. ถูก: สะท้อนความรุนแรงและความเร่งด่วน\nD. ผิด: ชื่อไม่บอกความสำคัญ",
    "explanation_detail": {
      "correct": {
        "en": "Business impact and active ransomware spread most directly inform the urgency of this incident.",
        "th": "สะท้อนความรุนแรงและความเร่งด่วน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Analyst staffing can affect response capacity, but it is not the strongest severity criterion listed.",
          "text_th": "เป็นทรัพยากรไม่ใช่ความรุนแรง"
        },
        {
          "letter": "B",
          "text_en": "Alert age matters operationally, but business impact and active spread are more directly relevant on these facts.",
          "text_th": "เวลาอย่างเดียวไม่บอกผลกระทบ"
        },
        {
          "letter": "D",
          "text_en": "A server's name alone does not measure its business impact or the active threat.",
          "text_th": "ชื่อไม่บอกความสำคัญ"
        }
      ],
      "exam_tip": {
        "en": "Business impact and active ransomware spread most directly inform the urgency of this incident.",
        "th": "Business impact and active spread = ผลกระทบต่อธุรกิจและการแพร่กระจาย — สะท้อนความรุนแรงและความเร่งด่วน"
      }
    },
    "vocabulary": [
      {
        "en": "impact",
        "th": "ผลกระทบ"
      },
      {
        "en": "spread",
        "th": "แพร่กระจาย"
      }
    ]
  },
  {
    "id": 1733,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which record documents the reason, approval and outcome of a system modification?",
    "options": [
      "Threat feed",
      "Authentication log",
      "Asset label",
      "Change record"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.\nB. Incorrect: Authentication logs record sign-in attempts and results useful for investigating repeated failures. This does not match the specific task or property in the question.\nC. Incorrect: An asset label identifies or marks an asset rather than recording the full approval and outcome of a system change. This does not match the specific task or property in the question.\nD. Correct: A change record documents the proposed modification, rationale, authorization, implementation and outcome under the change process.",
    "short_explanation_en": "A change record documents the proposed modification, rationale, authorization, implementation and outcome under the change process.",
    "question_th": "บันทึกใดระบุเหตุผล การอนุมัติ และผลของการแก้ไขระบบ?",
    "options_th": [
      "แหล่งข่าวกรอง",
      "บันทึกยืนยันตัวตน",
      "ป้ายทรัพย์สิน",
      "บันทึกการเปลี่ยนแปลง"
    ],
    "explanation_th": "A. ผิด: ให้ข้อมูลภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nB. ผิด: บันทึกการเข้าสู่ระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nC. ผิด: ระบุทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม\nD. ถูก: บันทึกรายละเอียดและผลการเปลี่ยน จึงตรงกับโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "A change record documents the proposed modification, rationale, authorization, implementation and outcome under the change process.",
        "th": "บันทึกรายละเอียดและผลการเปลี่ยน จึงตรงกับโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
          "text_th": "ให้ข้อมูลภัย ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "B",
          "text_en": "Authentication logs record sign-in attempts and results useful for investigating repeated failures. This does not match the specific task or property in the question.",
          "text_th": "บันทึกการเข้าสู่ระบบ ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        },
        {
          "letter": "C",
          "text_en": "An asset label identifies or marks an asset rather than recording the full approval and outcome of a system change. This does not match the specific task or property in the question.",
          "text_th": "ระบุทรัพย์สิน ไม่ใช่แนวคิดที่โจทย์กำลังถาม"
        }
      ],
      "exam_tip": {
        "en": "A change record documents the proposed modification, rationale, authorization, implementation and outcome under the change process.",
        "th": "Change record → บันทึกรายละเอียดและผลการเปลี่ยน"
      }
    },
    "vocabulary": [
      {
        "en": "Threat feed",
        "th": "แหล่งข่าวกรอง"
      },
      {
        "en": "Authentication log",
        "th": "บันทึกยืนยันตัวตน"
      },
      {
        "en": "Asset label",
        "th": "ป้ายทรัพย์สิน"
      },
      {
        "en": "Change record",
        "th": "บันทึกการเปลี่ยนแปลง"
      }
    ]
  },
  {
    "id": 1035,
    "dom": 5,
    "question": "A scheduled scan finds no known-version vulnerabilities in the web servers it checked. The scan did not test application workflows or authenticated business functions. Which statement accurately describes the result?",
    "options": [
      "The result establishes that authenticated functions have no security flaws",
      "The result supports postponing authenticated testing until a version vulnerability is found",
      "The result is limited to the checks performed and does not establish workflow security",
      "The result proves that the application design resists all relevant threats"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. A clean result within one scan’s scope is not evidence that untested application behavior is secure. Option A is incorrect: Those functions were explicitly outside the performed checks. Option B is incorrect: The scan has not assessed those functions, so its clean result supplies no evidence for postponing their assessment. Option D is incorrect: Known-version scanning does not comprehensively evaluate design threats or application logic.",
    "short_explanation_en": "A clean result within one scan’s scope is not evidence that untested application behavior is secure.",
    "question_th": "Scan ตามรอบไม่พบช่องโหว่จากเวอร์ชันที่รู้จักใน Web server ที่ตรวจ โดยไม่ได้ทดสอบ Workflow หรือฟังก์ชันธุรกิจที่ต้อง Login ข้อใดอธิบายผลได้ถูกต้อง?",
    "options_th": [
      "ผลยืนยันว่าฟังก์ชันที่ต้อง Login ไม่มีข้อบกพร่องความปลอดภัย",
      "ผลนี้สนับสนุนให้เลื่อนการทดสอบแบบยืนยันตัวตนจนกว่าจะพบช่องโหว่เวอร์ชัน",
      "ผลจำกัดตามสิ่งที่ตรวจ และไม่ได้ยืนยันความปลอดภัยของ Workflow",
      "ผลพิสูจน์ว่า Design ของแอปต้านภัยคุกคามที่เกี่ยวข้องทั้งหมด"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: ผลไม่พบปัญหาภายในขอบเขต Scan หนึ่งไม่ได้พิสูจน์ว่าพฤติกรรมแอปที่ไม่ทดสอบปลอดภัย\n- ข้อ A ไม่ถูกต้อง: ฟังก์ชันเหล่านั้นอยู่นอกสิ่งที่ตรวจตามที่โจทย์ระบุ\n- ข้อ B ไม่ถูกต้อง: การสแกนยังไม่ได้ประเมินฟังก์ชันเหล่านั้น ผลที่ไม่พบปัญหาจึงไม่ใช่หลักฐานให้เลื่อนการประเมิน\n- ข้อ D ไม่ถูกต้อง: การ Scan เวอร์ชันไม่ได้ประเมินภัยระดับ Design หรือ Logic แอปอย่างครบถ้วน",
    "explanation_detail": {
      "correct": {
        "en": "A clean result within one scan’s scope is not evidence that untested application behavior is secure.",
        "th": "ผลไม่พบปัญหาภายในขอบเขต Scan หนึ่งไม่ได้พิสูจน์ว่าพฤติกรรมแอปที่ไม่ทดสอบปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Those functions were explicitly outside the performed checks.",
          "text_th": "ฟังก์ชันเหล่านั้นอยู่นอกสิ่งที่ตรวจตามที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "The scan has not assessed those functions, so its clean result supplies no evidence for postponing their assessment.",
          "text_th": "การสแกนยังไม่ได้ประเมินฟังก์ชันเหล่านั้น ผลที่ไม่พบปัญหาจึงไม่ใช่หลักฐานให้เลื่อนการประเมิน"
        },
        {
          "letter": "D",
          "text_en": "Known-version scanning does not comprehensively evaluate design threats or application logic.",
          "text_th": "การ Scan เวอร์ชันไม่ได้ประเมินภัยระดับ Design หรือ Logic แอปอย่างครบถ้วน"
        }
      ]
    }
  },
  {
    "id": 1606,
    "dom": 5,
    "difficulty": "medium",
    "question": "A scan reports a known vulnerable software version. What does this finding establish?",
    "options": [
      "An attacker has stolen data",
      "The server must be retired",
      "A potential weakness needs validation",
      "Every application function is unsafe"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A version-based scan result does not prove that data has been stolen.\nB. Incorrect: A reported weakness does not automatically require retiring the whole server.\nC. Correct: The finding identifies a potential weakness that must be validated in context before drawing stronger conclusions.\nD. Incorrect: The finding does not establish that every application function is unsafe.",
    "short_explanation_en": "The finding identifies a potential weakness that must be validated in context before drawing stronger conclusions.",
    "question_th": "การสแกนรายงานเวอร์ชันซอฟต์แวร์ที่มีช่องโหว่ที่รู้จัก ผลนี้บ่งชี้อะไร?",
    "options_th": [
      "ผู้โจมตีขโมยข้อมูลแล้ว",
      "ต้องเลิกใช้เซิร์ฟเวอร์",
      "จุดอ่อนที่เป็นไปได้ต้องตรวจยืนยัน",
      "ทุกฟังก์ชันไม่ปลอดภัย"
    ],
    "explanation_th": "A. ผิด: ไม่ยืนยันการโจมตีจริง\nB. ผิด: ยังต้องประเมินวิธีแก้ไข\nC. ถูก: ผลสแกนเป็นข้อมูลเพื่อประเมินต่อ\nD. ผิด: สรุปเกินขอบเขต",
    "explanation_detail": {
      "correct": {
        "en": "The finding identifies a potential weakness that must be validated in context before drawing stronger conclusions.",
        "th": "ผลสแกนเป็นข้อมูลเพื่อประเมินต่อ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A version-based scan result does not prove that data has been stolen.",
          "text_th": "ไม่ยืนยันการโจมตีจริง"
        },
        {
          "letter": "B",
          "text_en": "A reported weakness does not automatically require retiring the whole server.",
          "text_th": "ยังต้องประเมินวิธีแก้ไข"
        },
        {
          "letter": "D",
          "text_en": "The finding does not establish that every application function is unsafe.",
          "text_th": "สรุปเกินขอบเขต"
        }
      ],
      "exam_tip": {
        "en": "The finding identifies a potential weakness that must be validated in context before drawing stronger conclusions.",
        "th": "A potential weakness needs validation = จุดอ่อนที่เป็นไปได้ต้องตรวจยืนยัน — ผลสแกนเป็นข้อมูลเพื่อประเมินต่อ"
      }
    },
    "vocabulary": [
      {
        "en": "weakness",
        "th": "จุดอ่อน"
      },
      {
        "en": "establish",
        "th": "ยืนยัน"
      }
    ]
  },
  {
    "id": 1666,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which framework describes an attack as a sequence of stages?",
    "options": [
      "Secure baseline",
      "STRIDE",
      "MITRE ATT&CK",
      "Cyber Kill Chain"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nB. Incorrect: STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.\nC. Incorrect: MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis. This does not match the specific task or property in the question.\nD. Correct: The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention.",
    "short_explanation_en": "The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention.",
    "question_th": "กรอบใดอธิบายการโจมตีเป็นลำดับขั้น?",
    "options_th": [
      "ค่ามาตรฐานความปลอดภัย",
      "กรอบสไตรด์",
      "กรอบไมเทอร์แอทแท็ก",
      "ห่วงโซ่การโจมตีไซเบอร์"
    ],
    "explanation_th": "A. ผิด: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: จัดหมวดภัยคุกคามหกประเภทในการสร้างแบบจำลองภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ฐานความรู้ยุทธวิธีและเทคนิคของผู้โจมตี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: อธิบายการโจมตีเป็นลำดับขั้น จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention.",
        "th": "อธิบายการโจมตีเป็นลำดับขั้น จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "STRIDE groups design threats as spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. This does not match the specific task or property in the question.",
          "text_th": "จัดหมวดภัยคุกคามหกประเภทในการสร้างแบบจำลองภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "MITRE ATT&CK organizes adversary tactics and techniques based on observed behavior for defensive analysis. This does not match the specific task or property in the question.",
          "text_th": "ฐานความรู้ยุทธวิธีและเทคนิคของผู้โจมตี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "The Cyber Kill Chain represents an intrusion as stages to support defensive understanding and intervention.",
        "th": "Chain = ห่วงโซ่"
      }
    },
    "vocabulary": [
      {
        "en": "sequence",
        "th": "ลำดับ"
      },
      {
        "en": "Cyber Kill Chain",
        "th": "ห่วงโซ่การโจมตีไซเบอร์"
      }
    ]
  },
  {
    "id": 1036,
    "dom": 5,
    "question": "A team analyzes application source code and compiled artifacts without executing the application. Which testing description fits this activity?",
    "options": [
      "Static Application Security Testing (SAST)",
      "Vulnerability scanning of deployed service versions",
      "Threat modeling of application data flows",
      "Dynamic testing of application input responses"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Static analysis examines code artifacts without requiring the application to run. Option B is incorrect: Checking deployed versions differs from examining source or compiled code without execution. Option C is incorrect: Threat modeling assesses threats and design context rather than inspecting source/compiled code as this task describes. Option D is incorrect: Testing input responses requires executing behavior, whereas this task does not execute the application.",
    "short_explanation_en": "Static analysis examines code artifacts without requiring the application to run.",
    "question_th": "ทีมวิเคราะห์ Source code และ Compiled artifacts โดยไม่รันแอป คำอธิบายการทดสอบใดตรงกับกิจกรรมนี้?",
    "options_th": [
      "การทดสอบความปลอดภัยแอปแบบ Static (SAST)",
      "Vulnerability scanning เวอร์ชันบริการที่ Deploy แล้ว",
      "Threat modeling ของ Data flows ในแอป",
      "การทดสอบ Dynamic ต่อผลตอบสนองของ Input ในแอป"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Static analysis ตรวจ Code artifacts โดยไม่ต้องให้แอปทำงาน\n- ข้อ B ไม่ถูกต้อง: การตรวจเวอร์ชันที่ Deploy แล้วต่างจากวิเคราะห์ Source หรือ Compiled code โดยไม่รัน\n- ข้อ C ไม่ถูกต้อง: Threat modeling ประเมินภัยและบริบท Design แทนการตรวจ Source หรือ Compiled code ตามงานนี้\n- ข้อ D ไม่ถูกต้อง: การทดสอบผลตอบสนองของ Input ต้องให้พฤติกรรมทำงาน แต่งานนี้ไม่รันแอป",
    "explanation_detail": {
      "correct": {
        "en": "Static analysis examines code artifacts without requiring the application to run.",
        "th": "Static analysis ตรวจ Code artifacts โดยไม่ต้องให้แอปทำงาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Checking deployed versions differs from examining source or compiled code without execution.",
          "text_th": "การตรวจเวอร์ชันที่ Deploy แล้วต่างจากวิเคราะห์ Source หรือ Compiled code โดยไม่รัน"
        },
        {
          "letter": "C",
          "text_en": "Threat modeling assesses threats and design context rather than inspecting source/compiled code as this task describes.",
          "text_th": "Threat modeling ประเมินภัยและบริบท Design แทนการตรวจ Source หรือ Compiled code ตามงานนี้"
        },
        {
          "letter": "D",
          "text_en": "Testing input responses requires executing behavior, whereas this task does not execute the application.",
          "text_th": "การทดสอบผลตอบสนองของ Input ต้องให้พฤติกรรมทำงาน แต่งานนี้ไม่รันแอป"
        }
      ]
    }
  },
  {
    "id": 1607,
    "dom": 5,
    "difficulty": "medium",
    "question": "An investigator transfers a drive to another authorized examiner. What should be recorded?",
    "options": [
      "Software license renewal date",
      "Annual training attendance",
      "Chain of custody details",
      "New password complexity rules"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: License renewal does not track evidence possession.\nB. Incorrect: Training attendance does not document transfer of this evidence item.\nC. Correct: Record chain-of-custody details, including who transferred and received the drive and when, to preserve accountable evidence handling.\nD. Incorrect: Password complexity rules do not document evidence custody.",
    "short_explanation_en": "Record chain-of-custody details, including who transferred and received the drive and when, to preserve accountable evidence handling.",
    "question_th": "ผู้สอบสวนส่งไดรฟ์ให้ผู้ตรวจสอบที่ได้รับอนุญาตอีกคน ควรบันทึกอะไร?",
    "options_th": [
      "วันต่ออายุลิขสิทธิ์",
      "การเข้าร่วมอบรมประจำปี",
      "รายละเอียดการครอบครองหลักฐาน",
      "กฎความซับซ้อนรหัสผ่านใหม่"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับหลักฐาน\nB. ผิด: ไม่บันทึกการครอบครอง\nC. ถูก: ติดตามผู้รับส่งและเวลา\nD. ผิด: ไม่เกี่ยวกับการส่งหลักฐาน",
    "explanation_detail": {
      "correct": {
        "en": "Record chain-of-custody details, including who transferred and received the drive and when, to preserve accountable evidence handling.",
        "th": "ติดตามผู้รับส่งและเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "License renewal does not track evidence possession.",
          "text_th": "ไม่เกี่ยวกับหลักฐาน"
        },
        {
          "letter": "B",
          "text_en": "Training attendance does not document transfer of this evidence item.",
          "text_th": "ไม่บันทึกการครอบครอง"
        },
        {
          "letter": "D",
          "text_en": "Password complexity rules do not document evidence custody.",
          "text_th": "ไม่เกี่ยวกับการส่งหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Record chain-of-custody details, including who transferred and received the drive and when, to preserve accountable evidence handling.",
        "th": "Chain of custody details = รายละเอียดการครอบครองหลักฐาน — ติดตามผู้รับส่งและเวลา"
      }
    },
    "vocabulary": [
      {
        "en": "transfer",
        "th": "ส่งมอบ"
      },
      {
        "en": "custody",
        "th": "การครอบครอง"
      }
    ]
  },
  {
    "id": 1667,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which record helps identify who changed a system setting?",
    "options": [
      "Asset inventory",
      "Secure baseline",
      "Audit log",
      "Threat feed"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.\nB. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nC. Correct: An audit log records activities and associated identities or timestamps to support accountability and investigation.\nD. Incorrect: A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
    "short_explanation_en": "An audit log records activities and associated identities or timestamps to support accountability and investigation.",
    "question_th": "บันทึกใดช่วยระบุว่าใครเปลี่ยนค่าระบบ?",
    "options_th": [
      "ทะเบียนสินทรัพย์",
      "ค่ามาตรฐานความปลอดภัย",
      "บันทึกการตรวจสอบ",
      "แหล่งข้อมูลภัยคุกคาม"
    ],
    "explanation_th": "A. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "An audit log records activities and associated identities or timestamps to support accountability and investigation.",
        "th": "บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
          "text_th": "ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "An audit log records activities and associated identities or timestamps to support accountability and investigation.",
        "th": "Audit = ตรวจย้อนหลัง"
      }
    },
    "vocabulary": [
      {
        "en": "record",
        "th": "บันทึก"
      },
      {
        "en": "Audit log",
        "th": "บันทึกการตรวจสอบ"
      }
    ]
  },
  {
    "id": 1037,
    "dom": 5,
    "question": "A tester must determine whether a deployed application still accepts a session token after logout. The application is available in an authorized test environment. Which activity MOST directly answers this question?",
    "options": [
      "Review a design diagram of the intended logout process",
      "Inspect source-code comments describing session expiration",
      "Interact with the running application using the token before and after logout",
      "Scan the server’s software-version inventory for known issues"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. This dynamic test observes the actual session behavior the requirement asks about. Option A is incorrect: A design description does not establish how the deployed application actually handles that token. Option B is incorrect: Comments state intent and cannot substitute for observing the running application’s result. Option D is incorrect: Version findings do not directly measure this application’s session invalidation behavior.",
    "short_explanation_en": "This dynamic test observes the actual session behavior the requirement asks about.",
    "question_th": "ผู้ทดสอบต้องตรวจว่าแอปที่ Deploy แล้วยังรับ Session token หลัง Logout หรือไม่ โดยมีแอปในสภาพแวดล้อมทดสอบที่อนุญาต กิจกรรมใดตอบคำถามได้ตรงที่สุด?",
    "options_th": [
      "ตรวจแผนภาพ Design ของกระบวนการ Logout ที่ตั้งใจไว้",
      "ตรวจ Comment ใน Source code ที่อธิบาย Session expiration",
      "โต้ตอบกับแอปที่ทำงานโดยใช้ Token ก่อนและหลัง Logout",
      "Scan รายการเวอร์ชันซอฟต์แวร์ของ Server เพื่อหาปัญหาที่รู้จัก"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การทดสอบแบบ Dynamic นี้สังเกตพฤติกรรม Session จริงที่ข้อกำหนดต้องการทราบ\n- ข้อ A ไม่ถูกต้อง: คำอธิบาย Design ไม่ได้ยืนยันว่าแอปที่ Deploy จัดการ Token จริงอย่างไร\n- ข้อ B ไม่ถูกต้อง: Comment ระบุเจตนาและไม่แทนการสังเกตผลจากแอปที่ทำงานจริง\n- ข้อ D ไม่ถูกต้อง: ผลตรวจเวอร์ชันไม่ได้วัดพฤติกรรมยกเลิก Session ของแอปนี้โดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "This dynamic test observes the actual session behavior the requirement asks about.",
        "th": "การทดสอบแบบ Dynamic นี้สังเกตพฤติกรรม Session จริงที่ข้อกำหนดต้องการทราบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A design description does not establish how the deployed application actually handles that token.",
          "text_th": "คำอธิบาย Design ไม่ได้ยืนยันว่าแอปที่ Deploy จัดการ Token จริงอย่างไร"
        },
        {
          "letter": "B",
          "text_en": "Comments state intent and cannot substitute for observing the running application’s result.",
          "text_th": "Comment ระบุเจตนาและไม่แทนการสังเกตผลจากแอปที่ทำงานจริง"
        },
        {
          "letter": "D",
          "text_en": "Version findings do not directly measure this application’s session invalidation behavior.",
          "text_th": "ผลตรวจเวอร์ชันไม่ได้วัดพฤติกรรมยกเลิก Session ของแอปนี้โดยตรง"
        }
      ]
    }
  },
  {
    "id": 1668,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which process adds a Confidential tag to a document?",
    "options": [
      "Classification",
      "Labeling",
      "Masking",
      "Tokenization"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.\nB. Correct: Labeling marks information with the sensitivity or handling designation already assigned to it.\nC. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nD. Incorrect: Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
    "short_explanation_en": "Labeling marks information with the sensitivity or handling designation already assigned to it.",
    "question_th": "กระบวนการใดเพิ่มป้าย Confidential ให้เอกสาร?",
    "options_th": [
      "การจัดชั้นข้อมูล",
      "การติดป้ายข้อมูล",
      "การปกปิดข้อมูล",
      "การแทนข้อมูลด้วยโทเคน"
    ],
    "explanation_th": "A. ผิด: กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Labeling marks information with the sensitivity or handling designation already assigned to it.",
        "th": "แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design. This does not match the specific task or property in the question.",
          "text_th": "แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Labeling marks information with the sensitivity or handling designation already assigned to it.",
        "th": "Label = ป้าย"
      }
    },
    "vocabulary": [
      {
        "en": "tag",
        "th": "ป้าย"
      },
      {
        "en": "Labeling",
        "th": "การติดป้ายข้อมูล"
      }
    ]
  },
  {
    "id": 1608,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "After installing a patch, which evidence best confirms that the intended update is present?",
    "options": [
      "The approved maintenance date",
      "The downloaded patch filename",
      "The vendor's release announcement",
      "The verified installed version"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An approved date shows scheduling, not that the patch was installed.\nB. Incorrect: A downloaded filename does not prove installation on the target.\nC. Incorrect: A vendor announcement shows availability, not the target system's installed state.\nD. Correct: Verify the installed version or equivalent trusted installation evidence on the target to confirm the intended update is present.",
    "short_explanation_en": "Verify the installed version or equivalent trusted installation evidence on the target to confirm the intended update is present.",
    "question_th": "หลังติดตั้งแพตช์ หลักฐานใดยืนยันได้ดีที่สุดว่าอัปเดตที่ต้องการอยู่ในระบบ?",
    "options_th": [
      "วันบำรุงรักษาที่อนุมัติ",
      "ชื่อไฟล์แพตช์ที่ดาวน์โหลด",
      "ประกาศออกรุ่นของผู้ขาย",
      "เวอร์ชันที่ติดตั้งและตรวจสอบแล้ว"
    ],
    "explanation_th": "A. ผิด: ไม่ยืนยันผล\nB. ผิด: ไม่ยืนยันการติดตั้ง\nC. ผิด: ยืนยันเพียงว่ามีแพตช์\nD. ถูก: ตรวจผลจริงบนระบบ",
    "explanation_detail": {
      "correct": {
        "en": "Verify the installed version or equivalent trusted installation evidence on the target to confirm the intended update is present.",
        "th": "ตรวจผลจริงบนระบบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An approved date shows scheduling, not that the patch was installed.",
          "text_th": "ไม่ยืนยันผล"
        },
        {
          "letter": "B",
          "text_en": "A downloaded filename does not prove installation on the target.",
          "text_th": "ไม่ยืนยันการติดตั้ง"
        },
        {
          "letter": "C",
          "text_en": "A vendor announcement shows availability, not the target system's installed state.",
          "text_th": "ยืนยันเพียงว่ามีแพตช์"
        }
      ],
      "exam_tip": {
        "en": "Verify the installed version or equivalent trusted installation evidence on the target to confirm the intended update is present.",
        "th": "The verified installed version = เวอร์ชันที่ติดตั้งและตรวจสอบแล้ว — ตรวจผลจริงบนระบบ"
      }
    },
    "vocabulary": [
      {
        "en": "intended",
        "th": "ที่ตั้งใจ"
      },
      {
        "en": "present",
        "th": "มีอยู่"
      }
    ]
  },
  {
    "id": 1038,
    "dom": 5,
    "question": "A design change will allow a new external partner to upload documents into an internal workflow. Before choosing additional controls, the team needs to identify new assets, trust boundaries and possible attack paths. Which activity is MOST appropriate?",
    "options": [
      "Run a version-only vulnerability scan of the unchanged servers",
      "Revisit the threat model for the changed workflow",
      "Repeat the previous penetration test against the existing internal interface",
      "Review the new partner’s security certification and accepted contract terms"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Threat modeling evaluates threats and mitigations in system context and should reflect changed assumptions and boundaries. Option A is incorrect: A version scan does not identify all new design-level paths introduced by the partner workflow. Option C is incorrect: Testing the previous interface does not first identify the new partner boundary and changed attack paths needed for control selection. Option D is incorrect: Supplier assurance can inform risk decisions, but it does not map assets, boundaries and attack paths in the changed workflow.",
    "short_explanation_en": "Threat modeling evaluates threats and mitigations in system context and should reflect changed assumptions and boundaries.",
    "question_th": "การเปลี่ยน Design จะให้คู่ค้าภายนอกรายใหม่ Upload เอกสารเข้ากระบวนงานภายใน ก่อนเลือกมาตรการเพิ่ม ทีมต้องระบุ Assets, Trust boundaries และเส้นทางโจมตีใหม่ กิจกรรมใดเหมาะสมที่สุด?",
    "options_th": [
      "Scan ช่องโหว่เฉพาะเวอร์ชันบน Server ที่ไม่เปลี่ยน",
      "ทบทวน Threat model ของ Workflow ที่เปลี่ยน",
      "ทดสอบเจาะระบบซ้ำที่อินเทอร์เฟซภายในเดิม",
      "ตรวจสอบใบรับรองความปลอดภัยและเงื่อนไขสัญญาที่ตกลงกับคู่ค้าใหม่"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Threat modeling ประเมินภัยและมาตรการในบริบทระบบ จึงต้องสะท้อนสมมติฐานและขอบเขตที่เปลี่ยน\n- ข้อ A ไม่ถูกต้อง: การ Scan เวอร์ชันไม่ได้ระบุเส้นทางระดับ Design ใหม่ทั้งหมดที่ Workflow คู่ค้านำเข้ามา\n- ข้อ C ไม่ถูกต้อง: การทดสอบอินเทอร์เฟซเดิมไม่ได้เริ่มจากระบุขอบเขตคู่ค้าใหม่และเส้นทางโจมตีที่เปลี่ยนสำหรับเลือกมาตรการ\n- ข้อ D ไม่ถูกต้อง: การประเมินคู่ค้าช่วยตัดสินความเสี่ยงได้ แต่ไม่ได้วิเคราะห์ทรัพย์สิน ขอบเขต และเส้นทางโจมตีในงานที่เปลี่ยน",
    "explanation_detail": {
      "correct": {
        "en": "Threat modeling evaluates threats and mitigations in system context and should reflect changed assumptions and boundaries.",
        "th": "Threat modeling ประเมินภัยและมาตรการในบริบทระบบ จึงต้องสะท้อนสมมติฐานและขอบเขตที่เปลี่ยน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A version scan does not identify all new design-level paths introduced by the partner workflow.",
          "text_th": "การ Scan เวอร์ชันไม่ได้ระบุเส้นทางระดับ Design ใหม่ทั้งหมดที่ Workflow คู่ค้านำเข้ามา"
        },
        {
          "letter": "C",
          "text_en": "Testing the previous interface does not first identify the new partner boundary and changed attack paths needed for control selection.",
          "text_th": "การทดสอบอินเทอร์เฟซเดิมไม่ได้เริ่มจากระบุขอบเขตคู่ค้าใหม่และเส้นทางโจมตีที่เปลี่ยนสำหรับเลือกมาตรการ"
        },
        {
          "letter": "D",
          "text_en": "Supplier assurance can inform risk decisions, but it does not map assets, boundaries and attack paths in the changed workflow.",
          "text_th": "การประเมินคู่ค้าช่วยตัดสินความเสี่ยงได้ แต่ไม่ได้วิเคราะห์ทรัพย์สิน ขอบเขต และเส้นทางโจมตีในงานที่เปลี่ยน"
        }
      ]
    }
  },
  {
    "id": 1669,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which algorithm is used for symmetric encryption?",
    "options": [
      "AES",
      "SHA-256",
      "RSA",
      "ECC"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: AES is a symmetric block cipher used with suitable modes and key management to protect data.\nB. Incorrect: SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input. This does not match the specific task or property in the question.\nC. Incorrect: RSA is a public-key cryptographic system used within appropriate encryption or signature schemes, rather than a symmetric bulk cipher or hash function. This does not match the specific task or property in the question.\nD. Incorrect: Elliptic-curve cryptography is a family of public-key techniques, rather than a symmetric block cipher or a hash function. This does not match the specific task or property in the question.",
    "short_explanation_en": "AES is a symmetric block cipher used with suitable modes and key management to protect data.",
    "question_th": "อัลกอริทึมใดใช้เข้ารหัสแบบสมมาตร?",
    "options_th": [
      "เออีเอส",
      "เอสเอชเอ 256",
      "อาร์เอสเอ",
      "การเข้ารหัสด้วยเส้นโค้งวงรี"
    ],
    "explanation_th": "A. ถูก: อัลกอริทึมเข้ารหัสแบบสมมาตร จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ฟังก์ชันแฮชที่ให้ผลลัพธ์ 256 บิต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: อัลกอริทึมกุญแจสาธารณะซึ่งใช้ได้กับการเข้ารหัสหรือลายมือชื่อ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: กลุ่มวิธีการเข้ารหัสแบบกุญแจสาธารณะที่อาศัยเส้นโค้งวงรี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "AES is a symmetric block cipher used with suitable modes and key management to protect data.",
        "th": "อัลกอริทึมเข้ารหัสแบบสมมาตร จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SHA-256 is a hash function with a 256-bit output; it does not encrypt or decrypt the input. This does not match the specific task or property in the question.",
          "text_th": "ฟังก์ชันแฮชที่ให้ผลลัพธ์ 256 บิต ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "RSA is a public-key cryptographic system used within appropriate encryption or signature schemes, rather than a symmetric bulk cipher or hash function. This does not match the specific task or property in the question.",
          "text_th": "อัลกอริทึมกุญแจสาธารณะซึ่งใช้ได้กับการเข้ารหัสหรือลายมือชื่อ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Elliptic-curve cryptography is a family of public-key techniques, rather than a symmetric block cipher or a hash function. This does not match the specific task or property in the question.",
          "text_th": "กลุ่มวิธีการเข้ารหัสแบบกุญแจสาธารณะที่อาศัยเส้นโค้งวงรี ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "AES is a symmetric block cipher used with suitable modes and key management to protect data.",
        "th": "AES = กุญแจร่วม"
      }
    },
    "vocabulary": [
      {
        "en": "symmetric",
        "th": "สมมาตร"
      },
      {
        "en": "AES",
        "th": "เออีเอส"
      }
    ]
  },
  {
    "id": 1609,
    "dom": 5,
    "difficulty": "medium",
    "question": "A patch is available for an internet-facing server with a critical vulnerability. What should guide its scheduling?",
    "options": [
      "Risk and exposure assessment",
      "Size of the patch file",
      "Age of the administrator account",
      "Alphabetical order of servers"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Risk and exposure guide prioritization, alongside safe testing and change procedures for the affected system.\nB. Incorrect: Patch size does not establish security priority.\nC. Incorrect: The administrator account's age does not determine the server vulnerability's urgency.\nD. Incorrect: Alphabetical order is unrelated to business and security risk.",
    "short_explanation_en": "Risk and exposure guide prioritization, alongside safe testing and change procedures for the affected system.",
    "question_th": "มีแพตช์สำหรับเซิร์ฟเวอร์ที่เปิดสู่อินเทอร์เน็ตและมีช่องโหว่ร้ายแรง ควรใช้สิ่งใดกำหนดเวลา?",
    "options_th": [
      "การประเมินความเสี่ยงและการเปิดรับภัย",
      "ขนาดไฟล์แพตช์",
      "อายุบัญชีผู้ดูแล",
      "ลำดับตัวอักษรชื่อเซิร์ฟเวอร์"
    ],
    "explanation_th": "A. ถูก: ช่วยจัดลำดับตามความเร่งด่วน\nB. ผิด: ไม่ใช่ตัวชี้หลักของความเสี่ยง\nC. ผิด: ไม่เกี่ยวกับความรุนแรง\nD. ผิด: ไม่สะท้อนความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Risk and exposure guide prioritization, alongside safe testing and change procedures for the affected system.",
        "th": "ช่วยจัดลำดับตามความเร่งด่วน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Patch size does not establish security priority.",
          "text_th": "ไม่ใช่ตัวชี้หลักของความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "The administrator account's age does not determine the server vulnerability's urgency.",
          "text_th": "ไม่เกี่ยวกับความรุนแรง"
        },
        {
          "letter": "D",
          "text_en": "Alphabetical order is unrelated to business and security risk.",
          "text_th": "ไม่สะท้อนความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Risk and exposure guide prioritization, alongside safe testing and change procedures for the affected system.",
        "th": "Risk and exposure assessment = การประเมินความเสี่ยงและการเปิดรับภัย — ช่วยจัดลำดับตามความเร่งด่วน"
      }
    },
    "vocabulary": [
      {
        "en": "exposure",
        "th": "การเปิดรับภัย"
      },
      {
        "en": "scheduling",
        "th": "การกำหนดเวลา"
      }
    ]
  },
  {
    "id": 1039,
    "dom": 5,
    "question": "An authorized test includes three actions: (1) sending a deceptive login-link email, (2) following a badged employee through a controlled door, and (3) claiming to be an IT technician to request access. Which mapping is correct?",
    "options": [
      "(1) Phishing; (2) tailgating; (3) impersonation",
      "(1) Phishing; (2) impersonation; (3) tailgating",
      "(1) Impersonation; (2) phishing; (3) tailgating",
      "(1) Tailgating; (2) impersonation; (3) phishing"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The mappings distinguish deceptive communication, following through a physical boundary, and a false identity claim. Option B is incorrect: The email mapping is right, but the door-following and technician-claim mappings are reversed. Option C is incorrect: Following through a door is not phishing, and a false technician claim is not itself following an authorized entrant. Option D is incorrect: The email is not physical following; the second action does not describe a false identity claim.",
    "short_explanation_en": "The mappings distinguish deceptive communication, following through a physical boundary, and a false identity claim.",
    "question_th": "การทดสอบที่อนุญาตมีสามการกระทำ คือ (1) ส่งอีเมลลวงพร้อมลิงก์ Login (2) เดินตามพนักงานที่ใช้บัตรผ่านประตูควบคุม (3) อ้างว่าเป็นช่าง IT เพื่อขอเข้าถึง การจับคู่ใดถูกต้อง?",
    "options_th": [
      "ข้อหนึ่ง Phishing ข้อสอง Tailgating ข้อสาม Impersonation",
      "ข้อหนึ่ง Phishing ข้อสอง Impersonation ข้อสาม Tailgating",
      "ข้อหนึ่ง Impersonation ข้อสอง Phishing ข้อสาม Tailgating",
      "ข้อหนึ่ง Tailgating ข้อสอง Impersonation ข้อสาม Phishing"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การจับคู่แยกการสื่อสารลวง การตามผ่านขอบเขตกายภาพ และการอ้างตัวตนเท็จ\n- ข้อ B ไม่ถูกต้อง: อีเมลจับคู่ถูก แต่การเดินตามประตูกับการอ้างเป็นช่างจับคู่สลับกัน\n- ข้อ C ไม่ถูกต้อง: การตามผ่านประตูไม่ใช่ Phishing และการอ้างเป็นช่างไม่ได้หมายถึงการตามผู้มีสิทธิ์เข้าไป\n- ข้อ D ไม่ถูกต้อง: อีเมลไม่ใช่การเดินตาม และการกระทำที่สองไม่ได้ระบุการอ้างตัวตนเท็จ",
    "explanation_detail": {
      "correct": {
        "en": "The mappings distinguish deceptive communication, following through a physical boundary, and a false identity claim.",
        "th": "การจับคู่แยกการสื่อสารลวง การตามผ่านขอบเขตกายภาพ และการอ้างตัวตนเท็จ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The email mapping is right, but the door-following and technician-claim mappings are reversed.",
          "text_th": "อีเมลจับคู่ถูก แต่การเดินตามประตูกับการอ้างเป็นช่างจับคู่สลับกัน"
        },
        {
          "letter": "C",
          "text_en": "Following through a door is not phishing, and a false technician claim is not itself following an authorized entrant.",
          "text_th": "การตามผ่านประตูไม่ใช่ Phishing และการอ้างเป็นช่างไม่ได้หมายถึงการตามผู้มีสิทธิ์เข้าไป"
        },
        {
          "letter": "D",
          "text_en": "The email is not physical following; the second action does not describe a false identity claim.",
          "text_th": "อีเมลไม่ใช่การเดินตาม และการกระทำที่สองไม่ได้ระบุการอ้างตัวตนเท็จ"
        }
      ]
    }
  },
  {
    "id": 1670,
    "dom": 5,
    "difficulty": "easy",
    "question": "What occurs when system settings move away from an approved baseline?",
    "options": [
      "Configuration drift",
      "Change approval",
      "Patch testing",
      "Hardening"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Configuration drift is deviation from an approved reference configuration.\nB. Incorrect: Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.\nC. Incorrect: Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.\nD. Incorrect: Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality. This does not match the specific task or property in the question.",
    "short_explanation_en": "Configuration drift is deviation from an approved reference configuration.",
    "question_th": "เกิดอะไรขึ้นเมื่อค่าระบบเบี่ยงเบนจากมาตรฐานที่อนุมัติ?",
    "options_th": [
      "การเบี่ยงเบนค่ากำหนด",
      "การอนุมัติการเปลี่ยนแปลง",
      "การทดสอบแพตช์",
      "การเสริมความปลอดภัยระบบ"
    ],
    "explanation_th": "A. ถูก: ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Configuration drift is deviation from an approved reference configuration.",
        "th": "ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Change approval authorizes a proposed modification through the defined governance process. This does not match the specific task or property in the question.",
          "text_th": "ให้ผู้มีอำนาจอนุมัติก่อนดำเนินการตามกระบวนการ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Patch testing checks compatibility, effects and expected behavior in an appropriate environment before production deployment. This does not match the specific task or property in the question.",
          "text_th": "ตรวจสอบผลกระทบของแพตช์ก่อนใช้งานจริง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality. This does not match the specific task or property in the question.",
          "text_th": "ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Configuration drift is deviation from an approved reference configuration.",
        "th": "Drift = เบี่ยงเบน"
      }
    },
    "vocabulary": [
      {
        "en": "move away",
        "th": "เบี่ยงออก"
      },
      {
        "en": "Configuration drift",
        "th": "การเบี่ยงเบนค่ากำหนด"
      }
    ]
  },
  {
    "id": 1610,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A new server runs several services that the business does not need. What should the administrator do?",
    "options": [
      "Disable unnecessary services",
      "Extend log retention only",
      "Create additional user accounts",
      "Increase storage capacity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Disable unnecessary services as part of hardening, after checking dependencies and the approved configuration.\nB. Incorrect: Longer retention does not remove the unnecessary running services.\nC. Incorrect: Additional accounts do not reduce the unnecessary service exposure.\nD. Incorrect: Storage capacity does not remove the unneeded services.",
    "short_explanation_en": "Disable unnecessary services as part of hardening, after checking dependencies and the approved configuration.",
    "question_th": "เซิร์ฟเวอร์ใหม่เปิดบริการหลายอย่างที่ธุรกิจไม่ต้องใช้ ผู้ดูแลควรทำอะไร?",
    "options_th": [
      "ปิดบริการที่ไม่จำเป็น",
      "เพิ่มเวลาเก็บบันทึกเท่านั้น",
      "สร้างบัญชีเพิ่มเติม",
      "เพิ่มความจุพื้นที่เก็บข้อมูล"
    ],
    "explanation_th": "A. ถูก: ลดพื้นผิวการโจมตี\nB. ผิด: ไม่ลดพื้นผิวโดยตรง\nC. ผิด: อาจเพิ่มความเสี่ยง\nD. ผิด: ไม่ลดบริการที่เปิด",
    "explanation_detail": {
      "correct": {
        "en": "Disable unnecessary services as part of hardening, after checking dependencies and the approved configuration.",
        "th": "ลดพื้นผิวการโจมตี"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Longer retention does not remove the unnecessary running services.",
          "text_th": "ไม่ลดพื้นผิวโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Additional accounts do not reduce the unnecessary service exposure.",
          "text_th": "อาจเพิ่มความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Storage capacity does not remove the unneeded services.",
          "text_th": "ไม่ลดบริการที่เปิด"
        }
      ],
      "exam_tip": {
        "en": "Disable unnecessary services as part of hardening, after checking dependencies and the approved configuration.",
        "th": "Disable unnecessary services = ปิดบริการที่ไม่จำเป็น — ลดพื้นผิวการโจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "unnecessary",
        "th": "ไม่จำเป็น"
      },
      {
        "en": "disable",
        "th": "ปิดใช้งาน"
      }
    ]
  },
  {
    "id": 1671,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which phase establishes response roles before an incident?",
    "options": [
      "Containment",
      "Eradication",
      "Recovery",
      "Preparation"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.\nB. Incorrect: Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.\nC. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nD. Correct: Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here.",
    "short_explanation_en": "Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here.",
    "question_th": "ขั้นตอนใดกำหนดบทบาทตอบสนองก่อนเกิดเหตุ?",
    "options_th": [
      "การจำกัดวง",
      "การกำจัดภัย",
      "การกู้คืน",
      "การเตรียมพร้อม"
    ],
    "explanation_th": "A. ผิด: จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here.",
        "th": "จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
          "text_th": "จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis. This does not match the specific task or property in the question.",
          "text_th": "กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here.",
        "th": "Prepare ก่อนเกิดเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "establish",
        "th": "กำหนด"
      },
      {
        "en": "Preparation",
        "th": "การเตรียมพร้อม"
      }
    ]
  },
  {
    "id": 1040,
    "dom": 5,
    "question": "During a controlled physical-security test, a person claiming to be a technician requests entry to a server room. Procedure requires staff to verify work orders through the established service desk before granting entry. No verification has occurred. What should the employee do?",
    "options": [
      "Grant entry while asking the person to email a work order later",
      "Escort the person inside instead of checking the work order",
      "Verify the claim by calling a number supplied only by the visitor",
      "Keep entry pending while verifying the work order through the service desk"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The prescribed independent verification must occur before entry; a claimed role does not satisfy it. Option A is incorrect: Later paperwork bypasses the explicit requirement to verify before entry. Option B is incorrect: Escorting does not replace a prerequisite that the procedure explicitly requires before granting access. Option C is incorrect: A visitor-supplied contact does not meet the established service-desk verification route.",
    "short_explanation_en": "The prescribed independent verification must occur before entry; a claimed role does not satisfy it.",
    "question_th": "ระหว่างการทดสอบ Physical security ที่ควบคุม บุคคลอ้างเป็นช่างขอเข้าห้อง Server ขั้นตอนให้ตรวจ Work order ผ่าน Service desk ที่กำหนดก่อนอนุญาตเข้า และยังไม่ได้ตรวจ พนักงานควรทำอะไร?",
    "options_th": [
      "ให้เข้าก่อนแล้วขอให้ส่ง Work order ทางอีเมลภายหลัง",
      "พาบุคคลเข้าไปแทนการตรวจ Work order",
      "ตรวจคำอ้างโดยโทรหมายเลขที่ผู้มาติดต่อให้เพียงฝ่ายเดียว",
      "รออนุญาตเข้าจนกว่าจะตรวจ Work order ผ่าน Service desk"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ต้องตรวจยืนยันตามช่องทางอิสระที่กำหนดก่อนเข้า การอ้างบทบาทยังไม่ผ่านเงื่อนไข\n- ข้อ A ไม่ถูกต้อง: เอกสารภายหลังข้ามข้อกำหนดชัดเจนว่าต้องตรวจก่อนเข้า\n- ข้อ B ไม่ถูกต้อง: การพาเข้าไม่แทนเงื่อนไขก่อนให้สิทธิ์ซึ่งขั้นตอนกำหนดไว้อย่างชัดเจน\n- ข้อ C ไม่ถูกต้อง: ผู้ติดต่อที่ผู้มาเยือนให้เองไม่ตรงช่องทาง Service desk ที่กำหนดไว้",
    "explanation_detail": {
      "correct": {
        "en": "The prescribed independent verification must occur before entry; a claimed role does not satisfy it.",
        "th": "ต้องตรวจยืนยันตามช่องทางอิสระที่กำหนดก่อนเข้า การอ้างบทบาทยังไม่ผ่านเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Later paperwork bypasses the explicit requirement to verify before entry.",
          "text_th": "เอกสารภายหลังข้ามข้อกำหนดชัดเจนว่าต้องตรวจก่อนเข้า"
        },
        {
          "letter": "B",
          "text_en": "Escorting does not replace a prerequisite that the procedure explicitly requires before granting access.",
          "text_th": "การพาเข้าไม่แทนเงื่อนไขก่อนให้สิทธิ์ซึ่งขั้นตอนกำหนดไว้อย่างชัดเจน"
        },
        {
          "letter": "C",
          "text_en": "A visitor-supplied contact does not meet the established service-desk verification route.",
          "text_th": "ผู้ติดต่อที่ผู้มาเยือนให้เองไม่ตรงช่องทาง Service desk ที่กำหนดไว้"
        }
      ]
    }
  },
  {
    "id": 1611,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A technician compares a file digest with a trusted reference digest. What is being checked?",
    "options": [
      "Service availability",
      "Data integrity",
      "Data confidentiality",
      "User authorization"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A digest comparison does not establish service uptime.\nB. Correct: Comparison with a trusted reference digest helps check content integrity; a match is not by itself proof of provenance or absence of malware.\nC. Incorrect: Hash comparison does not encrypt the information or restrict readers.\nD. Incorrect: A file digest comparison does not assign user access rights.",
    "short_explanation_en": "Comparison with a trusted reference digest helps check content integrity; a match is not by itself proof of provenance or absence of malware.",
    "question_th": "ช่างเปรียบเทียบค่าไดเจสต์ไฟล์กับค่าอ้างอิงที่เชื่อถือได้ กำลังตรวจอะไร?",
    "options_th": [
      "ความพร้อมใช้งานบริการ",
      "ความถูกต้องครบถ้วนของข้อมูล",
      "การรักษาความลับ",
      "การอนุญาตสิทธิ์ผู้ใช้"
    ],
    "explanation_th": "A. ผิด: ไม่ตรวจความพร้อมบริการ\nB. ถูก: ช่วยตรวจว่าข้อมูลเปลี่ยนหรือไม่\nC. ผิด: แฮชไม่ได้ซ่อนเนื้อหาไฟล์\nD. ผิด: ไม่กำหนดสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Comparison with a trusted reference digest helps check content integrity; a match is not by itself proof of provenance or absence of malware.",
        "th": "ช่วยตรวจว่าข้อมูลเปลี่ยนหรือไม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A digest comparison does not establish service uptime.",
          "text_th": "ไม่ตรวจความพร้อมบริการ"
        },
        {
          "letter": "C",
          "text_en": "Hash comparison does not encrypt the information or restrict readers.",
          "text_th": "แฮชไม่ได้ซ่อนเนื้อหาไฟล์"
        },
        {
          "letter": "D",
          "text_en": "A file digest comparison does not assign user access rights.",
          "text_th": "ไม่กำหนดสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Comparison with a trusted reference digest helps check content integrity; a match is not by itself proof of provenance or absence of malware.",
        "th": "Data integrity = ความถูกต้องครบถ้วนของข้อมูล — ช่วยตรวจว่าข้อมูลเปลี่ยนหรือไม่"
      }
    },
    "vocabulary": [
      {
        "en": "digest",
        "th": "ค่าแฮช"
      },
      {
        "en": "reference",
        "th": "ค่าอ้างอิง"
      }
    ]
  },
  {
    "id": 1674,
    "dom": 5,
    "difficulty": "easy",
    "question": "What defines approved security settings for new systems?",
    "options": [
      "Threat feed",
      "Configuration drift",
      "Secure baseline",
      "Audit log"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.\nB. Incorrect: Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.\nC. Correct: A security baseline specifies approved reference settings or requirements for systems.\nD. Incorrect: An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
    "short_explanation_en": "A security baseline specifies approved reference settings or requirements for systems.",
    "question_th": "อะไรระบุค่าความปลอดภัยที่อนุมัติสำหรับระบบใหม่?",
    "options_th": [
      "แหล่งข้อมูลภัยคุกคาม",
      "การเบี่ยงเบนค่ากำหนด",
      "ค่ามาตรฐานความปลอดภัย",
      "บันทึกการตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A security baseline specifies approved reference settings or requirements for systems.",
        "th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
          "text_th": "ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.",
          "text_th": "ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
          "text_th": "บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A security baseline specifies approved reference settings or requirements for systems.",
        "th": "Baseline = ค่ามาตรฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "approved",
        "th": "ได้รับอนุมัติ"
      },
      {
        "en": "Secure baseline",
        "th": "ค่ามาตรฐานความปลอดภัย"
      }
    ]
  },
  {
    "id": 1082,
    "dom": 5,
    "question": "Two endpoints have already established and protected a shared session key. They now need to encrypt a large stream for confidentiality. Key establishment and signing are outside this decision. Which mechanism best fits the bulk-protection role?",
    "options": [
      "Symmetric encryption using the established session key",
      "A hash of each block without encrypting its contents",
      "A digital signature on each unencrypted block",
      "Public-key encryption of a newly generated session key"
    ],
    "correct_idx": 0,
    "explanation": "Symmetric encryption is suited to bulk confidentiality using the shared key. This choice does not replace key protection or any separately needed integrity mechanism.\n\nB: Hashing can support content comparison but does not conceal the plaintext stream.\nC: Signatures support origin/integrity evidence, not confidentiality of exposed block contents.\nD: That addresses key establishment, which is already completed and outside the requested bulk-protection role.",
    "short_explanation_en": "Symmetric encryption is suited to bulk confidentiality using the shared key. This choice does not replace key protection or any separately needed integrity mechanism.",
    "question_th": "เครื่องปลายทางสองฝั่งสร้างและปกป้องกุญแจเซสชันร่วมกันแล้ว จากนี้ต้องเข้ารหัสสตรีมข้อมูลขนาดใหญ่เพื่อรักษาความลับ การสร้างกุญแจและการลงนามอยู่นอกการตัดสินใจนี้ กลไกใดตรงหน้าที่ปกป้องข้อมูลปริมาณมากที่สุด?",
    "options_th": [
      "การเข้ารหัสแบบสมมาตรด้วยกุญแจเซสชันที่สร้างไว้",
      "แฮชแต่ละบล็อกโดยไม่เข้ารหัสเนื้อหา",
      "ลงลายมือชื่อดิจิทัลแต่ละบล็อกที่ไม่เข้ารหัส",
      "เข้ารหัสกุญแจเซสชันที่สร้างใหม่ด้วยกุญแจสาธารณะ"
    ],
    "explanation_th": "การเข้ารหัสสมมาตรเหมาะกับการรักษาความลับของข้อมูลปริมาณมากด้วยกุญแจร่วม ทางเลือกนี้ไม่ได้แทนการปกป้องกุญแจหรือกลไกตรวจความถูกต้องครบถ้วนที่อาจต้องมีแยก\n\nB: แฮชช่วยเปรียบเทียบเนื้อหาได้ แต่ไม่ได้ซ่อนสตรีมข้อความต้นฉบับ\nC: ลายมือชื่อช่วยเป็นหลักฐานแหล่งที่มาและความถูกต้องครบถ้วน ไม่ได้รักษาความลับของเนื้อหาที่เปิดอยู่\nD: เป็นการสร้างกุญแจซึ่งทำเสร็จแล้วและอยู่นอกหน้าที่ปกป้องข้อมูลปริมาณมากที่ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Symmetric encryption is suited to bulk confidentiality using the shared key. This choice does not replace key protection or any separately needed integrity mechanism.",
        "th": "การเข้ารหัสสมมาตรเหมาะกับการรักษาความลับของข้อมูลปริมาณมากด้วยกุญแจร่วม ทางเลือกนี้ไม่ได้แทนการปกป้องกุญแจหรือกลไกตรวจความถูกต้องครบถ้วนที่อาจต้องมีแยก"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Hashing can support content comparison but does not conceal the plaintext stream.",
          "text_th": "แฮชช่วยเปรียบเทียบเนื้อหาได้ แต่ไม่ได้ซ่อนสตรีมข้อความต้นฉบับ"
        },
        {
          "letter": "C",
          "text_en": "Signatures support origin/integrity evidence, not confidentiality of exposed block contents.",
          "text_th": "ลายมือชื่อช่วยเป็นหลักฐานแหล่งที่มาและความถูกต้องครบถ้วน ไม่ได้รักษาความลับของเนื้อหาที่เปิดอยู่"
        },
        {
          "letter": "D",
          "text_en": "That addresses key establishment, which is already completed and outside the requested bulk-protection role.",
          "text_th": "เป็นการสร้างกุญแจซึ่งทำเสร็จแล้วและอยู่นอกหน้าที่ปกป้องข้อมูลปริมาณมากที่ถาม"
        }
      ]
    }
  },
  {
    "id": 1612,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Attack simulators and defenders share findings and retest improved detection rules. Which approach is this?",
    "options": [
      "Routine asset auditing",
      "Independent red teaming",
      "Purple teaming",
      "Disaster recovery testing"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Routine asset auditing does not describe collaborative adversary/defender retesting.\nB. Incorrect: Independent red teaming alone does not capture the described collaboration with defenders.\nC. Correct: Purple teaming combines adversary simulation and defensive collaboration to improve and retest protections.\nD. Incorrect: Disaster recovery testing concerns restoration rather than the stated detection-rule collaboration.",
    "short_explanation_en": "Purple teaming combines adversary simulation and defensive collaboration to improve and retest protections.",
    "question_th": "ผู้จำลองโจมตีและผู้ป้องกันแชร์ผลและทดสอบกฎตรวจจับที่ปรับปรุงแล้ว เป็นแนวทางใด?",
    "options_th": [
      "การตรวจสินทรัพย์ตามรอบ",
      "การทำงานทีมแดงแบบอิสระ",
      "การทำงานแบบทีมม่วง",
      "การทดสอบกู้คืนภัยพิบัติ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การทดสอบโจมตีร่วมกัน\nB. ผิด: ไม่เน้นร่วมมือโดยตรง\nC. ถูก: ร่วมมือปรับปรุงการตรวจจับ\nD. ผิด: เน้นคืนบริการ",
    "explanation_detail": {
      "correct": {
        "en": "Purple teaming combines adversary simulation and defensive collaboration to improve and retest protections.",
        "th": "ร่วมมือปรับปรุงการตรวจจับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Routine asset auditing does not describe collaborative adversary/defender retesting.",
          "text_th": "ไม่ใช่การทดสอบโจมตีร่วมกัน"
        },
        {
          "letter": "B",
          "text_en": "Independent red teaming alone does not capture the described collaboration with defenders.",
          "text_th": "ไม่เน้นร่วมมือโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Disaster recovery testing concerns restoration rather than the stated detection-rule collaboration.",
          "text_th": "เน้นคืนบริการ"
        }
      ],
      "exam_tip": {
        "en": "Purple teaming combines adversary simulation and defensive collaboration to improve and retest protections.",
        "th": "Purple teaming = การทำงานแบบทีมม่วง — ร่วมมือปรับปรุงการตรวจจับ"
      }
    },
    "vocabulary": [
      {
        "en": "finding",
        "th": "สิ่งที่พบ"
      },
      {
        "en": "retest",
        "th": "ทดสอบซ้ำ"
      }
    ]
  },
  {
    "id": 1675,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which phase confirms whether a suspicious alert is an incident?",
    "options": [
      "Preparation",
      "Recovery",
      "Detection and analysis",
      "Lessons learned"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here. This does not match the specific task or property in the question.\nB. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nC. Correct: Detection and analysis identifies suspicious activity and evaluates evidence to determine whether an incident has occurred.\nD. Incorrect: A lessons-learned review examines completed response work to identify improvements and update practices. This does not match the specific task or property in the question.",
    "short_explanation_en": "Detection and analysis identifies suspicious activity and evaluates evidence to determine whether an incident has occurred.",
    "question_th": "ขั้นตอนใดยืนยันว่าการแจ้งเตือนที่น่าสงสัยเป็นเหตุการณ์จริงหรือไม่?",
    "options_th": [
      "การเตรียมพร้อม",
      "การกู้คืน",
      "การตรวจจับและวิเคราะห์",
      "บทเรียนหลังเหตุการณ์"
    ],
    "explanation_th": "A. ผิด: จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ถูก: ตรวจสอบและประเมินเหตุที่สงสัย จึงตรงกับสิ่งที่โจทย์ถาม\nD. ผิด: ทบทวนเหตุและปรับปรุงการตอบสนอง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Detection and analysis identifies suspicious activity and evaluates evidence to determine whether an incident has occurred.",
        "th": "ตรวจสอบและประเมินเหตุที่สงสัย จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here. This does not match the specific task or property in the question.",
          "text_th": "จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A lessons-learned review examines completed response work to identify improvements and update practices. This does not match the specific task or property in the question.",
          "text_th": "ทบทวนเหตุและปรับปรุงการตอบสนอง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Detection and analysis identifies suspicious activity and evaluates evidence to determine whether an incident has occurred.",
        "th": "Detect แล้ว Analyze"
      }
    },
    "vocabulary": [
      {
        "en": "confirm",
        "th": "ยืนยัน"
      },
      {
        "en": "Detection and analysis",
        "th": "การตรวจจับและวิเคราะห์"
      }
    ]
  },
  {
    "id": 1083,
    "dom": 5,
    "question": "A release team distributes a software package with a digital signature. The publisher keeps its signing private key secret, and recipients obtain an authenticated copy of the publisher's public key. Which key use allows recipients to check the signature?",
    "options": [
      "Verify with each recipient's private key",
      "Obtain and use the publisher's private key",
      "Verify with a shared encryption key selected by the recipient",
      "Verify with the publisher's public key"
    ],
    "correct_idx": 3,
    "explanation": "The corresponding authenticated public key verifies a signature made with the publisher's private signing key. Verification is not decryption of confidential package content.\n\nA: A recipient's private key is not the public verification key corresponding to the publisher's signature.\nB: Recipients do not need the secret signing key; distributing it would compromise signing control.\nC: An unrelated symmetric key does not verify the publisher's public-key signature.",
    "short_explanation_en": "The corresponding authenticated public key verifies a signature made with the publisher's private signing key. Verification is not decryption of confidential package content.",
    "question_th": "ทีมเผยแพร่แจกจ่ายชุดซอฟต์แวร์พร้อมลายมือชื่อดิจิทัล ผู้เผยแพร่เก็บกุญแจส่วนตัวสำหรับลงนามเป็นความลับ และผู้รับได้สำเนากุญแจสาธารณะของผู้เผยแพร่ที่ตรวจสอบความแท้จริงแล้ว การใช้กุญแจแบบใดให้ผู้รับตรวจสอบลายมือชื่อได้?",
    "options_th": [
      "ตรวจสอบด้วยกุญแจส่วนตัวของผู้รับแต่ละคน",
      "ขอและใช้กุญแจส่วนตัวของผู้เผยแพร่",
      "ตรวจสอบด้วยกุญแจเข้ารหัสร่วมที่ผู้รับเลือก",
      "ตรวจสอบด้วยกุญแจสาธารณะของผู้เผยแพร่"
    ],
    "explanation_th": "กุญแจสาธารณะที่สัมพันธ์กันและตรวจสอบความแท้จริงแล้วใช้ตรวจลายมือชื่อที่สร้างด้วยกุญแจส่วนตัวของผู้เผยแพร่ การตรวจไม่ใช่การถอดเนื้อหาชุดซอฟต์แวร์ที่เป็นความลับ\n\nA: กุญแจส่วนตัวของผู้รับไม่ใช่กุญแจตรวจสอบสาธารณะที่สัมพันธ์กับลายมือชื่อของผู้เผยแพร่\nB: ผู้รับไม่ต้องใช้กุญแจลงนามลับ การแจกกุญแจนั้นจะทำให้การควบคุมการลงนามเสียหาย\nC: กุญแจสมมาตรที่ไม่เกี่ยวข้องตรวจลายมือชื่อแบบกุญแจสาธารณะของผู้เผยแพร่ไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "The corresponding authenticated public key verifies a signature made with the publisher's private signing key. Verification is not decryption of confidential package content.",
        "th": "กุญแจสาธารณะที่สัมพันธ์กันและตรวจสอบความแท้จริงแล้วใช้ตรวจลายมือชื่อที่สร้างด้วยกุญแจส่วนตัวของผู้เผยแพร่ การตรวจไม่ใช่การถอดเนื้อหาชุดซอฟต์แวร์ที่เป็นความลับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A recipient's private key is not the public verification key corresponding to the publisher's signature.",
          "text_th": "กุญแจส่วนตัวของผู้รับไม่ใช่กุญแจตรวจสอบสาธารณะที่สัมพันธ์กับลายมือชื่อของผู้เผยแพร่"
        },
        {
          "letter": "B",
          "text_en": "Recipients do not need the secret signing key; distributing it would compromise signing control.",
          "text_th": "ผู้รับไม่ต้องใช้กุญแจลงนามลับ การแจกกุญแจนั้นจะทำให้การควบคุมการลงนามเสียหาย"
        },
        {
          "letter": "C",
          "text_en": "An unrelated symmetric key does not verify the publisher's public-key signature.",
          "text_th": "กุญแจสมมาตรที่ไม่เกี่ยวข้องตรวจลายมือชื่อแบบกุญแจสาธารณะของผู้เผยแพร่ไม่ได้"
        }
      ]
    }
  },
  {
    "id": 1676,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which phase removes malware from affected systems?",
    "options": [
      "Eradication",
      "Preparation",
      "Recovery",
      "Containment"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis.\nB. Incorrect: Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here. This does not match the specific task or property in the question.\nC. Incorrect: Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.\nD. Incorrect: Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
    "short_explanation_en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis.",
    "question_th": "ขั้นตอนใดกำจัดมัลแวร์จากระบบที่ได้รับผลกระทบ?",
    "options_th": [
      "การกำจัดภัย",
      "การเตรียมพร้อม",
      "การกู้คืน",
      "การจำกัดวง"
    ],
    "explanation_th": "A. ถูก: กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis.",
        "th": "กำจัดภัยและแก้สาเหตุที่เกี่ยวข้อง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Preparation establishes response capabilities, roles, communications and readiness before incidents in the traditional response terminology used here. This does not match the specific task or property in the question.",
          "text_th": "จัดทำแผน เครื่องมือ และบทบาทก่อนเกิดเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores and validates services or systems for an appropriate return to operation. This does not match the specific task or property in the question.",
          "text_th": "นำระบบกลับมาใช้งานอย่างปลอดภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Containment limits an incident's spread or impact while the response proceeds. This does not match the specific task or property in the question.",
          "text_th": "จำกัดการแพร่กระจายหรือผลกระทบของเหตุ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Eradication removes malicious components and relevant causes of an incident after appropriate preservation and analysis.",
        "th": "Eradicate = ถอนภัย"
      }
    },
    "vocabulary": [
      {
        "en": "remove",
        "th": "กำจัด"
      },
      {
        "en": "Eradication",
        "th": "การกำจัดภัย"
      }
    ]
  },
  {
    "id": 1613,
    "dom": 5,
    "difficulty": "medium",
    "question": "An investigation requires records beyond their normal retention period. What should the custodian do under an active hold?",
    "options": [
      "Delete records on schedule",
      "Preserve the covered records",
      "Change the original timestamps",
      "Publish the records internally"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An active hold overrides routine disposal for covered records.\nB. Correct: Preserve records covered by the active hold according to authorized preservation instructions.\nC. Incorrect: Changing original timestamps can undermine evidence and is not required for preservation.\nD. Incorrect: Internal publication is not a substitute for controlled preservation and can disclose sensitive material.",
    "short_explanation_en": "Preserve records covered by the active hold according to authorized preservation instructions.",
    "question_th": "การสอบสวนต้องใช้ข้อมูลเกินระยะเก็บปกติ ผู้ดูแลควรทำอะไรเมื่อมีคำสั่งระงับการลบ?",
    "options_th": [
      "ลบข้อมูลตามกำหนด",
      "เก็บรักษาข้อมูลที่อยู่ในขอบเขต",
      "เปลี่ยนเวลาเดิมของข้อมูล",
      "เผยแพร่ข้อมูลภายใน"
    ],
    "explanation_th": "A. ผิด: ขัดกับคำสั่งระงับ\nB. ถูก: ปฏิบัติตามคำสั่งระงับ\nC. ผิด: อาจทำลายความน่าเชื่อถือ\nD. ผิด: ไม่จำเป็นและอาจละเมิดสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Preserve records covered by the active hold according to authorized preservation instructions.",
        "th": "ปฏิบัติตามคำสั่งระงับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An active hold overrides routine disposal for covered records.",
          "text_th": "ขัดกับคำสั่งระงับ"
        },
        {
          "letter": "C",
          "text_en": "Changing original timestamps can undermine evidence and is not required for preservation.",
          "text_th": "อาจทำลายความน่าเชื่อถือ"
        },
        {
          "letter": "D",
          "text_en": "Internal publication is not a substitute for controlled preservation and can disclose sensitive material.",
          "text_th": "ไม่จำเป็นและอาจละเมิดสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Preserve records covered by the active hold according to authorized preservation instructions.",
        "th": "Preserve the covered records = เก็บรักษาข้อมูลที่อยู่ในขอบเขต — ปฏิบัติตามคำสั่งระงับ"
      }
    },
    "vocabulary": [
      {
        "en": "preserve",
        "th": "เก็บรักษา"
      },
      {
        "en": "covered",
        "th": "อยู่ในขอบเขต"
      }
    ]
  },
  {
    "id": 1614,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Developers inspect application code for security flaws before running it. Which testing method fits?",
    "options": [
      "Static application security testing",
      "Physical penetration testing",
      "Dynamic application security testing",
      "Network availability testing"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: SAST analyzes code or related artifacts without running the application under test.\nB. Incorrect: Physical penetration testing examines physical protections rather than source code.\nC. Incorrect: Availability testing assesses service continuity rather than source-code flaws.\nD. Incorrect: DAST tests a running application rather than the non-executing code inspection described.",
    "short_explanation_en": "SAST analyzes code or related artifacts without running the application under test.",
    "question_th": "นักพัฒนาตรวจโค้ดหาข้อบกพร่องด้านความปลอดภัยก่อนรัน วิธีใดเหมาะ?",
    "options_th": [
      "การทดสอบความปลอดภัยแอปแบบสถิต",
      "การทดสอบเจาะระบบทางกายภาพ",
      "การทดสอบความปลอดภัยแอปแบบไดนามิก",
      "การทดสอบความพร้อมเครือข่าย"
    ],
    "explanation_th": "A. ถูก: วิเคราะห์โค้ดโดยไม่ต้องรัน\nB. ผิด: ตรวจการควบคุมทางกายภาพ\nC. ผิด: ทดสอบแอปที่กำลังทำงาน\nD. ผิด: ไม่ตรวจโค้ด",
    "explanation_detail": {
      "correct": {
        "en": "SAST analyzes code or related artifacts without running the application under test.",
        "th": "วิเคราะห์โค้ดโดยไม่ต้องรัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Physical penetration testing examines physical protections rather than source code.",
          "text_th": "ตรวจการควบคุมทางกายภาพ"
        },
        {
          "letter": "C",
          "text_en": "Availability testing assesses service continuity rather than source-code flaws.",
          "text_th": "ทดสอบแอปที่กำลังทำงาน"
        },
        {
          "letter": "D",
          "text_en": "DAST tests a running application rather than the non-executing code inspection described.",
          "text_th": "ไม่ตรวจโค้ด"
        }
      ],
      "exam_tip": {
        "en": "SAST analyzes code or related artifacts without running the application under test.",
        "th": "Static application security testing = การทดสอบความปลอดภัยแอปแบบสถิต — วิเคราะห์โค้ดโดยไม่ต้องรัน"
      }
    },
    "vocabulary": [
      {
        "en": "inspect",
        "th": "ตรวจสอบ"
      },
      {
        "en": "flaw",
        "th": "ข้อบกพร่อง"
      }
    ]
  },
  {
    "id": 1677,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which technique replaces a card number with a substitute identifier?",
    "options": [
      "Classification",
      "Masking",
      "Labeling",
      "Tokenization"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.\nB. Incorrect: Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.\nC. Incorrect: Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.\nD. Correct: Tokenization substitutes a reference token for sensitive data under an appropriate token-management design.",
    "short_explanation_en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design.",
    "question_th": "เทคนิคใดแทนหมายเลขบัตรด้วยรหัสตัวแทน?",
    "options_th": [
      "การจัดชั้นข้อมูล",
      "การปกปิดข้อมูล",
      "การติดป้ายข้อมูล",
      "การแทนข้อมูลด้วยโทเคน"
    ],
    "explanation_th": "A. ผิด: กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design.",
        "th": "แทนค่าจริงด้วยตัวแทนที่ไม่เปิดเผยค่าจริง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Classification assigns sensitivity or handling categories to information under policy. This does not match the specific task or property in the question.",
          "text_th": "กำหนดระดับความอ่อนไหวของข้อมูล ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Masking limits the sensitive values shown or included in an output, such as displaying only the final four digits. This does not match the specific task or property in the question.",
          "text_th": "ซ่อนค่าจริงบางส่วนหรือทั้งหมดจากผู้ใช้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Labeling marks information with the sensitivity or handling designation already assigned to it. This does not match the specific task or property in the question.",
          "text_th": "แสดงระดับหรือประเภทข้อมูลที่กำหนดไว้ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Tokenization substitutes a reference token for sensitive data under an appropriate token-management design.",
        "th": "Token = ตัวแทน"
      }
    },
    "vocabulary": [
      {
        "en": "substitute",
        "th": "ตัวแทน"
      },
      {
        "en": "Tokenization",
        "th": "การแทนข้อมูลด้วยโทเคน"
      }
    ]
  },
  {
    "id": 1615,
    "dom": 5,
    "difficulty": "medium",
    "question": "An administrator proposes a firewall rule change. What should be documented before approval?",
    "options": [
      "The next annual audit date",
      "Only the final test result",
      "Expected impact and rollback plan",
      "Only the administrator's name"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The next audit date does not describe the proposed change's expected consequences.\nB. Incorrect: A final result cannot substitute for pre-change assessment and a rollback plan.\nC. Correct: Document expected impact and rollback planning before approval so the decision and recovery options are informed.\nD. Incorrect: The administrator's name alone is insufficient to approve a change responsibly.",
    "short_explanation_en": "Document expected impact and rollback planning before approval so the decision and recovery options are informed.",
    "question_th": "ผู้ดูแลเสนอเปลี่ยนกฎไฟร์วอลล์ ควรบันทึกอะไรก่อนอนุมัติ?",
    "options_th": [
      "วันตรวจสอบประจำปีครั้งถัดไป",
      "เฉพาะผลทดสอบสุดท้าย",
      "ผลกระทบที่คาดและแผนย้อนกลับ",
      "เฉพาะชื่อผู้ดูแล"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่ข้อมูลหลักของการเปลี่ยน\nB. ผิด: ไม่ครอบคลุมแผนก่อนเปลี่ยน\nC. ถูก: ช่วยประเมินและจัดการความเสี่ยง\nD. ผิด: ไม่พอประเมินผลกระทบ",
    "explanation_detail": {
      "correct": {
        "en": "Document expected impact and rollback planning before approval so the decision and recovery options are informed.",
        "th": "ช่วยประเมินและจัดการความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The next audit date does not describe the proposed change's expected consequences.",
          "text_th": "ไม่ใช่ข้อมูลหลักของการเปลี่ยน"
        },
        {
          "letter": "B",
          "text_en": "A final result cannot substitute for pre-change assessment and a rollback plan.",
          "text_th": "ไม่ครอบคลุมแผนก่อนเปลี่ยน"
        },
        {
          "letter": "D",
          "text_en": "The administrator's name alone is insufficient to approve a change responsibly.",
          "text_th": "ไม่พอประเมินผลกระทบ"
        }
      ],
      "exam_tip": {
        "en": "Document expected impact and rollback planning before approval so the decision and recovery options are informed.",
        "th": "Expected impact and rollback plan = ผลกระทบที่คาดและแผนย้อนกลับ — ช่วยประเมินและจัดการความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "propose",
        "th": "เสนอ"
      },
      {
        "en": "rollback",
        "th": "ย้อนกลับ"
      }
    ]
  },
  {
    "id": 1616,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Managers discuss a simulated breach without operating any technical tools. Which exercise is this?",
    "options": [
      "Failover test",
      "Tabletop exercise",
      "Penetration test",
      "Vulnerability scan"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A failover test exercises switching to an alternate system rather than a discussion-only incident scenario.\nB. Correct: A tabletop exercise is a facilitated discussion of a simulated scenario without operating the technical response systems.\nC. Incorrect: A penetration test validates authorized attack paths rather than a discussion among managers.\nD. Incorrect: A vulnerability scan inspects weaknesses rather than conducting the stated scenario discussion.",
    "short_explanation_en": "A tabletop exercise is a facilitated discussion of a simulated scenario without operating the technical response systems.",
    "question_th": "ผู้จัดการอภิปรายเหตุข้อมูลรั่วจำลองโดยไม่ใช้เครื่องมือจริง เป็นการฝึกแบบใด?",
    "options_th": [
      "การทดสอบสลับระบบ",
      "การฝึกอภิปรายสถานการณ์",
      "การทดสอบเจาะระบบ",
      "การสแกนช่องโหว่"
    ],
    "explanation_th": "A. ผิด: ทดสอบระบบสำรอง\nB. ถูก: เน้นบทบาทและการตัดสินใจ\nC. ผิด: ทดสอบทางเทคนิคจริงตามขอบเขต\nD. ผิด: ตรวจหาช่องโหว่",
    "explanation_detail": {
      "correct": {
        "en": "A tabletop exercise is a facilitated discussion of a simulated scenario without operating the technical response systems.",
        "th": "เน้นบทบาทและการตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A failover test exercises switching to an alternate system rather than a discussion-only incident scenario.",
          "text_th": "ทดสอบระบบสำรอง"
        },
        {
          "letter": "C",
          "text_en": "A penetration test validates authorized attack paths rather than a discussion among managers.",
          "text_th": "ทดสอบทางเทคนิคจริงตามขอบเขต"
        },
        {
          "letter": "D",
          "text_en": "A vulnerability scan inspects weaknesses rather than conducting the stated scenario discussion.",
          "text_th": "ตรวจหาช่องโหว่"
        }
      ],
      "exam_tip": {
        "en": "A tabletop exercise is a facilitated discussion of a simulated scenario without operating the technical response systems.",
        "th": "Tabletop exercise = การฝึกอภิปรายสถานการณ์ — เน้นบทบาทและการตัดสินใจ"
      }
    },
    "vocabulary": [
      {
        "en": "simulated",
        "th": "จำลอง"
      },
      {
        "en": "discuss",
        "th": "อภิปราย"
      }
    ]
  },
  {
    "id": 1678,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which team simulates authorized attacks?",
    "options": [
      "Blue Team",
      "Purple Team",
      "Asset owner",
      "Red Team"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A blue team performs defensive monitoring, detection and response. This does not match the specific task or property in the question.\nB. Incorrect: Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections. This does not match the specific task or property in the question.\nC. Incorrect: An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset. This does not match the specific task or property in the question.\nD. Correct: A red team simulates adversary behavior under explicit authorization and agreed scope.",
    "short_explanation_en": "A red team simulates adversary behavior under explicit authorization and agreed scope.",
    "question_th": "ทีมใดจำลองการโจมตีที่ได้รับอนุญาต?",
    "options_th": [
      "ทีมน้ำเงิน",
      "ทีมม่วง",
      "เจ้าของสินทรัพย์",
      "ทีมแดง"
    ],
    "explanation_th": "A. ผิด: ป้องกัน ตรวจจับ และตอบสนองต่อภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ผิด: ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ถูก: จำลองการโจมตีที่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A red team simulates adversary behavior under explicit authorization and agreed scope.",
        "th": "จำลองการโจมตีที่ได้รับอนุญาต จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A blue team performs defensive monitoring, detection and response. This does not match the specific task or property in the question.",
          "text_th": "ป้องกัน ตรวจจับ และตอบสนองต่อภัย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Purple teaming supports collaboration between attack simulation and defensive teams to improve and retest protections. This does not match the specific task or property in the question.",
          "text_th": "ประสานงานฝ่ายโจมตีและป้องกันเพื่อปรับปรุงความสามารถ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "An asset owner is accountable for relevant business decisions and protection requirements for an assigned asset. This does not match the specific task or property in the question.",
          "text_th": "รับผิดชอบการกำกับดูแลสินทรัพย์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A red team simulates adversary behavior under explicit authorization and agreed scope.",
        "th": "Red = โจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "simulate",
        "th": "จำลอง"
      },
      {
        "en": "Red Team",
        "th": "ทีมแดง"
      }
    ]
  },
  {
    "id": 1617,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "A caller claims to be from IT and requests an employee's password. What should the employee do?",
    "options": [
      "Send the password by email instead",
      "Share a temporary account password",
      "Ask the caller to promise confidentiality",
      "Refuse and report through approved channels"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Emailing the password still discloses a secret to an unverified requester.\nB. Incorrect: A temporary password is still sensitive and should not be shared outside approved procedures.\nC. Incorrect: A confidentiality promise does not verify the caller's identity or authority.\nD. Correct: Refuse the request and report it through approved channels rather than disclosing a password to the caller.",
    "short_explanation_en": "Refuse the request and report it through approved channels rather than disclosing a password to the caller.",
    "question_th": "ผู้โทรอ้างว่าเป็นฝ่าย IT และขอรหัสผ่านพนักงาน พนักงานควรทำอะไร?",
    "options_th": [
      "ส่งรหัสผ่านทางอีเมลแทน",
      "แชร์รหัสผ่านบัญชีชั่วคราว",
      "ขอให้ผู้โทรสัญญาว่าจะเก็บเป็นความลับ",
      "ปฏิเสธและรายงานผ่านช่องทางที่อนุมัติ"
    ],
    "explanation_th": "A. ผิด: ยังเปิดเผยข้อมูลลับ\nB. ผิด: ยังเป็นการเปิดเผยข้อมูลลับ\nC. ผิด: ไม่ยืนยันตัวตนและไม่ปลอดภัย\nD. ถูก: ป้องกันการเปิดเผยรหัสผ่านและแจ้งภัย",
    "explanation_detail": {
      "correct": {
        "en": "Refuse the request and report it through approved channels rather than disclosing a password to the caller.",
        "th": "ป้องกันการเปิดเผยรหัสผ่านและแจ้งภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Emailing the password still discloses a secret to an unverified requester.",
          "text_th": "ยังเปิดเผยข้อมูลลับ"
        },
        {
          "letter": "B",
          "text_en": "A temporary password is still sensitive and should not be shared outside approved procedures.",
          "text_th": "ยังเป็นการเปิดเผยข้อมูลลับ"
        },
        {
          "letter": "C",
          "text_en": "A confidentiality promise does not verify the caller's identity or authority.",
          "text_th": "ไม่ยืนยันตัวตนและไม่ปลอดภัย"
        }
      ],
      "exam_tip": {
        "en": "Refuse the request and report it through approved channels rather than disclosing a password to the caller.",
        "th": "Refuse and report through approved channels = ปฏิเสธและรายงานผ่านช่องทางที่อนุมัติ — ป้องกันการเปิดเผยรหัสผ่านและแจ้งภัย"
      }
    },
    "vocabulary": [
      {
        "en": "caller",
        "th": "ผู้โทร"
      },
      {
        "en": "refuse",
        "th": "ปฏิเสธ"
      }
    ]
  },
  {
    "id": 1679,
    "dom": 5,
    "difficulty": "easy",
    "question": "What is disabling unnecessary services to reduce attack surface called?",
    "options": [
      "Rollback",
      "Hardening",
      "Configuration drift",
      "Asset inventory"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Rollback returns a system to an approved earlier state when the defined conditions require it. This does not match the specific task or property in the question.\nB. Correct: Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality.\nC. Incorrect: Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.\nD. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
    "short_explanation_en": "Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality.",
    "question_th": "การปิดบริการที่ไม่จำเป็นเพื่อลดพื้นผิวการโจมตีเรียกว่าอะไร?",
    "options_th": [
      "การย้อนกลับ",
      "การเสริมความปลอดภัยระบบ",
      "การเบี่ยงเบนค่ากำหนด",
      "ทะเบียนสินทรัพย์"
    ],
    "explanation_th": "A. ผิด: คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality.",
        "th": "ลดพื้นผิวการโจมตีด้วยการตั้งค่าที่ปลอดภัย จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Rollback returns a system to an approved earlier state when the defined conditions require it. This does not match the specific task or property in the question.",
          "text_th": "คืนระบบสู่สถานะก่อนการเปลี่ยนแปลง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Configuration drift is deviation from an approved reference configuration. This does not match the specific task or property in the question.",
          "text_th": "ค่าระบบเปลี่ยนไปจากมาตรฐานที่กำหนด ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Hardening reduces unnecessary exposure through approved secure settings and removal of unneeded services or functionality.",
        "th": "Hardening = ทำระบบแข็งแรง"
      }
    },
    "vocabulary": [
      {
        "en": "unnecessary",
        "th": "ไม่จำเป็น"
      },
      {
        "en": "Hardening",
        "th": "การเสริมความปลอดภัยระบบ"
      }
    ]
  },
  {
    "id": 1618,
    "dom": 5,
    "difficulty": "medium",
    "question": "A clean server has been rebuilt after an incident. What should occur before normal use resumes?",
    "options": [
      "Close the case without testing",
      "Disable monitoring on the server",
      "Delete all incident records",
      "Validate security and service functions"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Closing the case without validation does not establish safe recovery.\nB. Incorrect: Disabling monitoring removes oversight during a sensitive return to service.\nC. Incorrect: Deleting incident records destroys useful evidence and does not validate recovery.\nD. Correct: Validate the rebuilt system's security and service functions before normal use resumes under the recovery procedure.",
    "short_explanation_en": "Validate the rebuilt system's security and service functions before normal use resumes under the recovery procedure.",
    "question_th": "เซิร์ฟเวอร์สะอาดถูกสร้างใหม่หลังเหตุ ควรทำอะไรก่อนกลับใช้งานปกติ?",
    "options_th": [
      "ปิดเคสโดยไม่ทดสอบ",
      "ปิดการเฝ้าระวังเซิร์ฟเวอร์",
      "ลบบันทึกเหตุทั้งหมด",
      "ตรวจสอบความปลอดภัยและการทำงาน"
    ],
    "explanation_th": "A. ผิด: ยังไม่ยืนยันความพร้อม\nB. ผิด: ลดความสามารถตรวจเหตุซ้ำ\nC. ผิด: อาจทำลายหลักฐาน\nD. ถูก: ยืนยันความพร้อมก่อนคืนบริการ",
    "explanation_detail": {
      "correct": {
        "en": "Validate the rebuilt system's security and service functions before normal use resumes under the recovery procedure.",
        "th": "ยืนยันความพร้อมก่อนคืนบริการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Closing the case without validation does not establish safe recovery.",
          "text_th": "ยังไม่ยืนยันความพร้อม"
        },
        {
          "letter": "B",
          "text_en": "Disabling monitoring removes oversight during a sensitive return to service.",
          "text_th": "ลดความสามารถตรวจเหตุซ้ำ"
        },
        {
          "letter": "C",
          "text_en": "Deleting incident records destroys useful evidence and does not validate recovery.",
          "text_th": "อาจทำลายหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Validate the rebuilt system's security and service functions before normal use resumes under the recovery procedure.",
        "th": "Validate security and service functions = ตรวจสอบความปลอดภัยและการทำงาน — ยืนยันความพร้อมก่อนคืนบริการ"
      }
    },
    "vocabulary": [
      {
        "en": "rebuilt",
        "th": "สร้างใหม่"
      },
      {
        "en": "resume",
        "th": "กลับมาดำเนินต่อ"
      }
    ]
  },
  {
    "id": 1619,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "An employee wants to install personal software on a company laptop. Which policy should guide this decision?",
    "options": [
      "Media disposal procedure",
      "Data retention policy",
      "Incident communication plan",
      "Acceptable use policy"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A disposal procedure governs retiring data or media rather than installing personal software.\nB. Incorrect: A retention policy governs how long records are kept rather than ordinary laptop software use.\nC. Incorrect: An incident communication plan governs response messages rather than software installation authorization.\nD. Correct: The acceptable use policy and applicable software-approval procedures guide personal software use on company equipment.",
    "short_explanation_en": "The acceptable use policy and applicable software-approval procedures guide personal software use on company equipment.",
    "question_th": "พนักงานต้องการติดตั้งซอฟต์แวร์ส่วนตัวบนแล็ปท็อปบริษัท นโยบายใดควรชี้นำการตัดสินใจ?",
    "options_th": [
      "ขั้นตอนกำจัดสื่อ",
      "นโยบายระยะเวลาเก็บข้อมูล",
      "แผนสื่อสารเมื่อเกิดเหตุ",
      "นโยบายการใช้งานที่ยอมรับได้"
    ],
    "explanation_th": "A. ผิด: กำหนดการเลิกใช้สื่อ\nB. ผิด: กำหนดการเก็บข้อมูล\nC. ผิด: กำหนดการสื่อสารระหว่างเหตุ\nD. ถูก: กำหนดการใช้ทรัพยากรองค์กรที่อนุญาต",
    "explanation_detail": {
      "correct": {
        "en": "The acceptable use policy and applicable software-approval procedures guide personal software use on company equipment.",
        "th": "กำหนดการใช้ทรัพยากรองค์กรที่อนุญาต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A disposal procedure governs retiring data or media rather than installing personal software.",
          "text_th": "กำหนดการเลิกใช้สื่อ"
        },
        {
          "letter": "B",
          "text_en": "A retention policy governs how long records are kept rather than ordinary laptop software use.",
          "text_th": "กำหนดการเก็บข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "An incident communication plan governs response messages rather than software installation authorization.",
          "text_th": "กำหนดการสื่อสารระหว่างเหตุ"
        }
      ],
      "exam_tip": {
        "en": "The acceptable use policy and applicable software-approval procedures guide personal software use on company equipment.",
        "th": "Acceptable use policy = นโยบายการใช้งานที่ยอมรับได้ — กำหนดการใช้ทรัพยากรองค์กรที่อนุญาต"
      }
    },
    "vocabulary": [
      {
        "en": "personal",
        "th": "ส่วนตัว"
      },
      {
        "en": "acceptable",
        "th": "ยอมรับได้"
      }
    ]
  },
  {
    "id": 1680,
    "dom": 5,
    "difficulty": "easy",
    "question": "What describes an attacker's tactics, techniques and procedures?",
    "options": [
      "Audit log",
      "TTPs",
      "IOC",
      "SIEM"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.\nB. Correct: Tactics, techniques and procedures describe adversary objectives, methods and operational practices.\nC. Incorrect: An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated. This does not match the specific task or property in the question.\nD. Incorrect: A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review. This does not match the specific task or property in the question.",
    "short_explanation_en": "Tactics, techniques and procedures describe adversary objectives, methods and operational practices.",
    "question_th": "คำใดอธิบายยุทธวิธี เทคนิค และขั้นตอนของผู้โจมตี?",
    "options_th": [
      "บันทึกการตรวจสอบ",
      "ยุทธวิธี เทคนิค และขั้นตอน",
      "ตัวบ่งชี้การถูกบุกรุก",
      "ระบบจัดการข้อมูลและเหตุการณ์ความปลอดภัย"
    ],
    "explanation_th": "A. ผิด: บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nB. ถูก: อธิบายพฤติกรรมและวิธีดำเนินการของผู้โจมตี จึงตรงกับสิ่งที่โจทย์ถาม\nC. ผิด: หลักฐานที่อาจบ่งชี้การบุกรุก เช่น ค่าแฮชมัลแวร์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: รวมและวิเคราะห์บันทึกเหตุการณ์จากหลายแหล่ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Tactics, techniques and procedures describe adversary objectives, methods and operational practices.",
        "th": "อธิบายพฤติกรรมและวิธีดำเนินการของผู้โจมตี จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An audit log records activities and associated identities or timestamps to support accountability and investigation. This does not match the specific task or property in the question.",
          "text_th": "บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "An indicator of compromise is observable information associated with a possible compromise, such as a known malicious file hash; context must still be validated. This does not match the specific task or property in the question.",
          "text_th": "หลักฐานที่อาจบ่งชี้การบุกรุก เช่น ค่าแฮชมัลแวร์ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review. This does not match the specific task or property in the question.",
          "text_th": "รวมและวิเคราะห์บันทึกเหตุการณ์จากหลายแหล่ง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Tactics, techniques and procedures describe adversary objectives, methods and operational practices.",
        "th": "TTP = วิธีที่ผู้โจมตีทำ"
      }
    },
    "vocabulary": [
      {
        "en": "procedure",
        "th": "ขั้นตอน"
      },
      {
        "en": "TTPs",
        "th": "ยุทธวิธี เทคนิค และขั้นตอน"
      }
    ]
  },
  {
    "id": 1620,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Before any incident occurs, a manager assigns response roles and contact details. Which phase is this?",
    "options": [
      "Eradication",
      "Containment",
      "Recovery",
      "Preparation"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Eradication removes a threat after detection rather than establishing roles before an incident.\nB. Incorrect: Containment limits impact during a response rather than defining advance readiness.\nC. Incorrect: Recovery restores operations rather than assigning pre-incident responsibilities.\nD. Correct: Assigning response roles and contact details before incidents is preparation in the traditional incident-response terminology used by this set.",
    "short_explanation_en": "Assigning response roles and contact details before incidents is preparation in the traditional incident-response terminology used by this set.",
    "question_th": "ก่อนเกิดเหตุ ผู้จัดการกำหนดบทบาทและข้อมูลติดต่อของทีม อยู่ในขั้นใด?",
    "options_th": [
      "การกำจัด",
      "การจำกัดวง",
      "การกู้คืน",
      "การเตรียมพร้อม"
    ],
    "explanation_th": "A. ผิด: กำจัดสาเหตุภัย\nB. ผิด: ลดการแพร่หลังพบเหตุ\nC. ผิด: คืนบริการอย่างปลอดภัย\nD. ถูก: กำหนดความพร้อมก่อนเกิดเหตุ",
    "explanation_detail": {
      "correct": {
        "en": "Assigning response roles and contact details before incidents is preparation in the traditional incident-response terminology used by this set.",
        "th": "กำหนดความพร้อมก่อนเกิดเหตุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Eradication removes a threat after detection rather than establishing roles before an incident.",
          "text_th": "กำจัดสาเหตุภัย"
        },
        {
          "letter": "B",
          "text_en": "Containment limits impact during a response rather than defining advance readiness.",
          "text_th": "ลดการแพร่หลังพบเหตุ"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores operations rather than assigning pre-incident responsibilities.",
          "text_th": "คืนบริการอย่างปลอดภัย"
        }
      ],
      "exam_tip": {
        "en": "Assigning response roles and contact details before incidents is preparation in the traditional incident-response terminology used by this set.",
        "th": "Preparation = การเตรียมพร้อม — กำหนดความพร้อมก่อนเกิดเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "assign",
        "th": "มอบหมาย"
      },
      {
        "en": "occur",
        "th": "เกิดขึ้น"
      }
    ]
  },
  {
    "id": 1621,
    "dom": 5,
    "difficulty": "medium",
    "question": "A signed public notice can be read by anyone. What does a valid signature primarily support?",
    "options": [
      "Authorization and account provisioning",
      "Availability and service recovery",
      "Confidentiality and user privacy",
      "Integrity and signer authenticity"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A valid signature does not grant account permissions.\nB. Incorrect: A signature does not establish availability or successful service recovery.\nC. Incorrect: Signing a public notice does not make its content confidential.\nD. Correct: A valid signature supports message integrity and signer authenticity under appropriate key binding and verification, without making public content secret.",
    "short_explanation_en": "A valid signature supports message integrity and signer authenticity under appropriate key binding and verification, without making public content secret.",
    "question_th": "ประกาศสาธารณะที่ลงนามอ่านได้ทุกคน ลายมือชื่อที่ตรวจสอบผ่านสนับสนุนอะไรเป็นหลัก?",
    "options_th": [
      "การอนุญาตสิทธิ์และสร้างบัญชี",
      "ความพร้อมใช้งานและกู้คืนบริการ",
      "ความลับและความเป็นส่วนตัว",
      "ความถูกต้องครบถ้วนและความแท้จริงของผู้ลงนาม"
    ],
    "explanation_th": "A. ผิด: ไม่กำหนดสิทธิ์\nB. ผิด: ไม่เกี่ยวกับการลงนาม\nC. ผิด: เนื้อหายังอ่านได้\nD. ถูก: เมื่อกุญแจตรวจสอบเชื่อถือได้ จะยืนยันแหล่งที่มาและข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "A valid signature supports message integrity and signer authenticity under appropriate key binding and verification, without making public content secret.",
        "th": "เมื่อกุญแจตรวจสอบเชื่อถือได้ จะยืนยันแหล่งที่มาและข้อมูล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A valid signature does not grant account permissions.",
          "text_th": "ไม่กำหนดสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "A signature does not establish availability or successful service recovery.",
          "text_th": "ไม่เกี่ยวกับการลงนาม"
        },
        {
          "letter": "C",
          "text_en": "Signing a public notice does not make its content confidential.",
          "text_th": "เนื้อหายังอ่านได้"
        }
      ],
      "exam_tip": {
        "en": "A valid signature supports message integrity and signer authenticity under appropriate key binding and verification, without making public content secret.",
        "th": "Integrity and signer authenticity = ความถูกต้องครบถ้วนและความแท้จริงของผู้ลงนาม — เมื่อกุญแจตรวจสอบเชื่อถือได้ จะยืนยันแหล่งที่มาและข้อมูล"
      }
    },
    "vocabulary": [
      {
        "en": "notice",
        "th": "ประกาศ"
      },
      {
        "en": "signer",
        "th": "ผู้ลงนาม"
      }
    ]
  },
  {
    "id": 1681,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which tool centralizes security logs?",
    "options": [
      "SIEM",
      "Secure baseline",
      "Asset inventory",
      "Threat feed"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review.\nB. Incorrect: A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.\nC. Incorrect: An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.\nD. Incorrect: A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
    "short_explanation_en": "A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review.",
    "question_th": "เครื่องมือใดรวมบันทึกความปลอดภัยไว้ส่วนกลาง?",
    "options_th": [
      "ระบบจัดการข้อมูลและเหตุการณ์ความปลอดภัย",
      "ค่ามาตรฐานความปลอดภัย",
      "ทะเบียนสินทรัพย์",
      "แหล่งข้อมูลภัยคุกคาม"
    ],
    "explanation_th": "A. ถูก: รวมและวิเคราะห์บันทึกเหตุการณ์จากหลายแหล่ง จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review.",
        "th": "รวมและวิเคราะห์บันทึกเหตุการณ์จากหลายแหล่ง จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A security baseline specifies approved reference settings or requirements for systems. This does not match the specific task or property in the question.",
          "text_th": "ค่าตั้งต้นที่ได้รับอนุมัติสำหรับระบบ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "An asset inventory records organizational assets and their relevant identifying and ownership details. This does not match the specific task or property in the question.",
          "text_th": "บันทึกรายการสินทรัพย์และข้อมูลที่เกี่ยวข้อง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A threat feed supplies indicators or other threat information whose relevance and timeliness require evaluation. This does not match the specific task or property in the question.",
          "text_th": "ส่งข้อมูลภัยคุกคามที่อัปเดตให้ผู้รับ ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "A security information and event management system centralizes security-event data and supports analysis and correlation; useful detection still requires configuration and review.",
        "th": "SIEM = รวม log"
      }
    },
    "vocabulary": [
      {
        "en": "centralize",
        "th": "รวมศูนย์"
      },
      {
        "en": "SIEM",
        "th": "ระบบจัดการข้อมูลและเหตุการณ์ความปลอดภัย"
      }
    ]
  },
  {
    "id": 1622,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "Two systems already share a protected secret key. Which mechanism efficiently protects a large data transfer?",
    "options": [
      "AES encryption",
      "RSA digital signature",
      "SHA-256 hashing",
      "File compression"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: AES is symmetric encryption suited to protecting bulk data when used with an approved mode and proper key handling; authentication requirements must also be met.\nB. Incorrect: An RSA signature supports signing rather than bulk-data encryption with the shared secret described.\nC. Incorrect: SHA-256 is a hash function, not bulk-data encryption.\nD. Incorrect: Compression reduces representation size and does not provide confidentiality.",
    "short_explanation_en": "AES is symmetric encryption suited to protecting bulk data when used with an approved mode and proper key handling; authentication requirements must also be met.",
    "question_th": "สองระบบมีกุญแจลับร่วมที่ได้รับการปกป้อง กลไกใดเหมาะกับการปกป้องข้อมูลปริมาณมากระหว่างส่ง?",
    "options_th": [
      "การเข้ารหัส AES",
      "ลายมือชื่อดิจิทัล RSA",
      "การแฮช SHA-256",
      "การบีบอัดไฟล์"
    ],
    "explanation_th": "A. ถูก: เข้ารหัสแบบสมมาตรเหมาะกับข้อมูลจำนวนมาก\nB. ผิด: ใช้ตรวจความถูกต้องและแหล่งที่มา\nC. ผิด: ไม่รักษาความลับของเนื้อหา\nD. ผิด: ไม่ใช่การเข้ารหัส",
    "explanation_detail": {
      "correct": {
        "en": "AES is symmetric encryption suited to protecting bulk data when used with an approved mode and proper key handling; authentication requirements must also be met.",
        "th": "เข้ารหัสแบบสมมาตรเหมาะกับข้อมูลจำนวนมาก"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An RSA signature supports signing rather than bulk-data encryption with the shared secret described.",
          "text_th": "ใช้ตรวจความถูกต้องและแหล่งที่มา"
        },
        {
          "letter": "C",
          "text_en": "SHA-256 is a hash function, not bulk-data encryption.",
          "text_th": "ไม่รักษาความลับของเนื้อหา"
        },
        {
          "letter": "D",
          "text_en": "Compression reduces representation size and does not provide confidentiality.",
          "text_th": "ไม่ใช่การเข้ารหัส"
        }
      ],
      "exam_tip": {
        "en": "AES is symmetric encryption suited to protecting bulk data when used with an approved mode and proper key handling; authentication requirements must also be met.",
        "th": "AES encryption = การเข้ารหัส AES — เข้ารหัสแบบสมมาตรเหมาะกับข้อมูลจำนวนมาก"
      }
    },
    "vocabulary": [
      {
        "en": "efficiently",
        "th": "อย่างมีประสิทธิภาพ"
      },
      {
        "en": "transfer",
        "th": "การส่ง"
      }
    ]
  },
  {
    "id": 1623,
    "dom": 5,
    "difficulty": "easy-medium",
    "question": "After normal operations resume, responders discuss delays and update their procedures. What is this activity?",
    "options": [
      "Threat containment",
      "Initial detection",
      "Lessons learned",
      "Malware eradication"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Containment limits ongoing impact rather than conducting the post-response improvement discussion.\nB. Incorrect: Initial detection identifies the possible incident rather than reviewing completed response work.\nC. Correct: A lessons-learned review identifies delays and improvements after the response so procedures can be updated.\nD. Incorrect: Eradication removes the threat rather than reviewing and improving the completed response.",
    "short_explanation_en": "A lessons-learned review identifies delays and improvements after the response so procedures can be updated.",
    "question_th": "หลังระบบกลับปกติ ทีมอภิปรายความล่าช้าและปรับขั้นตอน เป็นกิจกรรมใด?",
    "options_th": [
      "การจำกัดวงภัย",
      "การตรวจจับเบื้องต้น",
      "การสรุปบทเรียน",
      "การกำจัดมัลแวร์"
    ],
    "explanation_th": "A. ผิด: หยุดการแพร่\nB. ผิด: เกิดก่อนยืนยันเหตุ\nC. ถูก: ปรับปรุงการตอบสนองในอนาคต\nD. ผิด: กำจัดภัยจากระบบ",
    "explanation_detail": {
      "correct": {
        "en": "A lessons-learned review identifies delays and improvements after the response so procedures can be updated.",
        "th": "ปรับปรุงการตอบสนองในอนาคต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Containment limits ongoing impact rather than conducting the post-response improvement discussion.",
          "text_th": "หยุดการแพร่"
        },
        {
          "letter": "B",
          "text_en": "Initial detection identifies the possible incident rather than reviewing completed response work.",
          "text_th": "เกิดก่อนยืนยันเหตุ"
        },
        {
          "letter": "D",
          "text_en": "Eradication removes the threat rather than reviewing and improving the completed response.",
          "text_th": "กำจัดภัยจากระบบ"
        }
      ],
      "exam_tip": {
        "en": "A lessons-learned review identifies delays and improvements after the response so procedures can be updated.",
        "th": "Lessons learned = การสรุปบทเรียน — ปรับปรุงการตอบสนองในอนาคต"
      }
    },
    "vocabulary": [
      {
        "en": "delay",
        "th": "ความล่าช้า"
      },
      {
        "en": "procedure",
        "th": "ขั้นตอน"
      }
    ]
  },
  {
    "id": 1683,
    "dom": 5,
    "difficulty": "easy",
    "question": "Which attack uses a phone call to trick a victim?",
    "options": [
      "Vishing",
      "Quishing",
      "Smishing",
      "Clone phishing"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Vishing uses deceptive voice communication to manipulate a victim.\nB. Incorrect: Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.\nC. Incorrect: Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.\nD. Incorrect: Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.",
    "short_explanation_en": "Vishing uses deceptive voice communication to manipulate a victim.",
    "question_th": "การโจมตีใดใช้โทรศัพท์หลอกเหยื่อ?",
    "options_th": [
      "ฟิชชิงทางเสียง",
      "ฟิชชิงทาง QR",
      "ฟิชชิงทาง SMS",
      "ฟิชชิงเลียนแบบข้อความ"
    ],
    "explanation_th": "A. ถูก: หลอกลวงผ่านเสียงหรือโทรศัพท์ จึงตรงกับสิ่งที่โจทย์ถาม\nB. ผิด: ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nC. ผิด: หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ\nD. ผิด: เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Vishing uses deceptive voice communication to manipulate a victim.",
        "th": "หลอกลวงผ่านเสียงหรือโทรศัพท์ จึงตรงกับสิ่งที่โจทย์ถาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Quishing uses deceptive QR codes to lead victims toward a fraudulent interaction. This does not match the specific task or property in the question.",
          "text_th": "ใช้ QR code เป็นช่องทางนำเหยื่อไปสู่การหลอกลวง ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Smishing uses fraudulent SMS or related text messages to manipulate a victim. This does not match the specific task or property in the question.",
          "text_th": "หลอกลวงผ่านข้อความ SMS ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Clone phishing copies a legitimate-looking message while substituting a malicious link or attachment. This does not match the specific task or property in the question.",
          "text_th": "เลียนแบบข้อความที่น่าเชื่อถือแล้วแทนส่วนประกอบด้วยเนื้อหาอันตราย ซึ่งไม่ใช่ลักษณะหลักที่โจทย์ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Vishing uses deceptive voice communication to manipulate a victim.",
        "th": "Voice + Phishing"
      }
    },
    "vocabulary": [
      {
        "en": "victim",
        "th": "เหยื่อ"
      },
      {
        "en": "Vishing",
        "th": "ฟิชชิงทางเสียง"
      }
    ]
  }
];

export default questions;
