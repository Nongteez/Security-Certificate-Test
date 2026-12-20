/**
 * ISC2 Certified in Cybersecurity (CC) - 2026 Outline
 * Domain 1: Security Principles
 * Question Count: 200
 * Version: next-bank (ISC2 CC 2026 Exam Outline)
 */

const questions = [
  {
    "id": 1286,
    "dom": 1,
    "difficulty": "easy",
    "question": "An organization encrypts customer records to prevent unauthorized disclosure. Which security principle is being protected?",
    "options": [
      "Availability",
      "Confidentiality",
      "Integrity",
      "Accounting"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.\nB. Correct: Encrypting customer records protects their confidentiality by preventing unauthorized disclosure.\nC. Incorrect: Integrity protects information against unauthorized modification. This does not match the concept asked about in this scenario.\nD. Incorrect: Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Encrypting customer records protects their confidentiality by preventing unauthorized disclosure.",
    "question_th": "องค์กรเข้ารหัสข้อมูลลูกค้าเพื่อป้องกันการเปิดเผยโดยไม่ได้รับอนุญาต เป็นการปกป้องหลักการใด?",
    "options_th": [
      "ความพร้อมใช้งาน",
      "การรักษาความลับ",
      "ความถูกต้องสมบูรณ์",
      "การบันทึกกิจกรรม"
    ],
    "explanation_th": "A. ผิด: ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต ตรงกับสถานการณ์ในโจทย์\nC. ผิด: ป้องกันการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Encrypting customer records protects their confidentiality by preventing unauthorized disclosure.",
        "th": "ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.",
          "text_th": "ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Integrity protects information against unauthorized modification. This does not match the concept asked about in this scenario.",
          "text_th": "ป้องกันการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
          "text_th": "บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Confidentiality protects information against unauthorized disclosure.",
        "th": "ความลับ = Confidentiality"
      }
    },
    "vocabulary": [
      {
        "en": "encrypt",
        "th": "เข้ารหัส"
      },
      {
        "en": "disclosure",
        "th": "การเปิดเผย"
      },
      {
        "en": "Confidentiality",
        "th": "การรักษาความลับ"
      }
    ]
  },
  {
    "id": 1287,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company discovers that its software has not been updated and contains a known weakness. What is this weakness called?",
    "options": [
      "Asset",
      "Threat",
      "Security control",
      "Vulnerability"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An asset is something valuable that needs protection. This does not match the concept asked about in this scenario.\nB. Incorrect: A threat is a potential cause of harm that may exploit a weakness. This does not match the concept asked about in this scenario.\nC. Incorrect: A security control is a safeguard used to manage risk. This does not match the concept asked about in this scenario.\nD. Correct: The known software weakness is a vulnerability; being unpatched leaves that weakness exposed.",
    "short_explanation_en": "The known software weakness is a vulnerability; being unpatched leaves that weakness exposed.",
    "question_th": "บริษัทพบว่าซอฟต์แวร์ไม่ได้รับการอัปเดตและมีจุดอ่อนที่ทราบอยู่แล้ว จุดอ่อนนี้เรียกว่าอะไร?",
    "options_th": [
      "ทรัพย์สิน",
      "ภัยคุกคาม",
      "มาตรการควบคุมความปลอดภัย",
      "ช่องโหว่"
    ],
    "explanation_th": "A. ผิด: สิ่งที่มีคุณค่าและต้องปกป้อง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: สิ่งที่อาจก่อความเสียหาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: มาตรการที่จัดการความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: จุดอ่อนที่ภัยคุกคามอาจใช้ประโยชน์ ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "The known software weakness is a vulnerability; being unpatched leaves that weakness exposed.",
        "th": "จุดอ่อนที่ภัยคุกคามอาจใช้ประโยชน์ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset is something valuable that needs protection. This does not match the concept asked about in this scenario.",
          "text_th": "สิ่งที่มีคุณค่าและต้องปกป้อง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "A threat is a potential cause of harm that may exploit a weakness. This does not match the concept asked about in this scenario.",
          "text_th": "สิ่งที่อาจก่อความเสียหาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "A security control is a safeguard used to manage risk. This does not match the concept asked about in this scenario.",
          "text_th": "มาตรการที่จัดการความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A vulnerability is a weakness that a threat may exploit.",
        "th": "จุดอ่อน = Vulnerability"
      }
    },
    "vocabulary": [
      {
        "en": "weakness",
        "th": "จุดอ่อน"
      },
      {
        "en": "updated",
        "th": "ได้รับการอัปเดต"
      },
      {
        "en": "Vulnerability",
        "th": "ช่องโหว่"
      }
    ]
  },
  {
    "id": 1288,
    "dom": 1,
    "difficulty": "easy",
    "question": "An employee uses a smart card to log in. Which authentication factor is this?",
    "options": [
      "Something you have",
      "Something you know",
      "Something you are",
      "Somewhere you are"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The smart card is an object the employee possesses, so it is something you have.\nB. Incorrect: A knowledge factor uses a secret the user knows, such as a password or PIN. This does not match the concept asked about in this scenario.\nC. Incorrect: An inherence factor uses a biometric characteristic, such as a fingerprint. This does not match the concept asked about in this scenario.\nD. Incorrect: Location is contextual information, rather than one of the three traditional authentication factor types. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "The smart card is an object the employee possesses, so it is something you have.",
    "question_th": "พนักงานใช้สมาร์ตการ์ดเข้าสู่ระบบ เป็นปัจจัยการยืนยันตัวตนประเภทใด?",
    "options_th": [
      "สิ่งที่คุณมี",
      "สิ่งที่คุณรู้",
      "สิ่งที่คุณเป็น",
      "สถานที่ที่คุณอยู่"
    ],
    "explanation_th": "A. ถูก: ปัจจัยจากสิ่งที่ครอบครอง เช่น บัตร ตรงกับสถานการณ์ในโจทย์\nB. ผิด: ปัจจัยจากความรู้ เช่น รหัสผ่าน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ปัจจัยชีวมิติ เช่น ลายนิ้วมือ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: บริบทตำแหน่ง ไม่ใช่หนึ่งในสามปัจจัยดั้งเดิม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The smart card is an object the employee possesses, so it is something you have.",
        "th": "ปัจจัยจากสิ่งที่ครอบครอง เช่น บัตร ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A knowledge factor uses a secret the user knows, such as a password or PIN. This does not match the concept asked about in this scenario.",
          "text_th": "ปัจจัยจากความรู้ เช่น รหัสผ่าน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "An inherence factor uses a biometric characteristic, such as a fingerprint. This does not match the concept asked about in this scenario.",
          "text_th": "ปัจจัยชีวมิติ เช่น ลายนิ้วมือ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Location is contextual information, rather than one of the three traditional authentication factor types. This does not match the concept asked about in this scenario.",
          "text_th": "บริบทตำแหน่ง ไม่ใช่หนึ่งในสามปัจจัยดั้งเดิม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A possession factor uses an object held by the user, such as a smart card.",
        "th": "บัตรคือสิ่งที่มี"
      }
    },
    "vocabulary": [
      {
        "en": "smart card",
        "th": "สมาร์ตการ์ด"
      },
      {
        "en": "factor",
        "th": "ปัจจัย"
      },
      {
        "en": "Something you have",
        "th": "สิ่งที่คุณมี"
      }
    ]
  },
  {
    "id": 601,
    "dom": 1,
    "question": "An organization protects its data center using three distinct measures: (1) network firewalls that inspect incoming packets, (2) mandatory background checks and security awareness training for newly hired staff, and (3) perimeter fences equipped with biometric turnstiles at facility gates. In terms of implementation categories, how are these three controls properly classified?",
    "options": [
      "(1) Technical, (2) Managerial/Administrative, (3) Physical",
      "(1) Operational, (2) Technical, (3) Physical",
      "(1) Physical, (2) Operational, (3) Managerial/Administrative",
      "(1) Technical, (2) Physical, (3) Operational"
    ],
    "correct_idx": 0,
    "explanation": "Cybersecurity controls are categorized by their implementation domain: Technical controls use hardware or software mechanisms (e.g., firewalls, access control lists, encryption). Managerial (or Administrative) controls focus on policies, procedures, background checks, risk assessments, and personnel training directed by management. Physical controls use real-world tangible barriers and facility defenses (e.g., fences, turnstiles, locks, lighting). Thus, firewalls are Technical, employee training and background checks are Managerial/Administrative, and fences/turnstiles are Physical.",
    "short_explanation_en": "Security controls are categorized by implementation domain into Technical (hardware/software), Managerial/Administrative (management/personnel), and Physical (facility/tangible barriers).",
    "question_th": "องค์กรแห่งหนึ่งปกป้องศูนย์ข้อมูลด้วย 3 มาตรการ ได้แก่: (1) ไฟร์วอลล์เครือข่ายที่ตรวจสอบข้อมูลแพ็กเก็ตที่ผ่านเข้าออก, (2) การตรวจสอบประวัติและการฝึกอบรมความตระหนักรู้ด้านความปลอดภัยภาคบังคับสำหรับพนักงานใหม่, และ (3) รั้วล้อมรอบอาคารพร้อมประตูกั้นแบบสแกนลายนิ้วมือที่ทางเข้า ในแง่ของประเภทการนำไปใช้ (Control categories) มาตรการทั้งสามนี้จัดอยู่ในประเภทใดตามลำดับ?",
    "options_th": [
      "(1) ทางเทคนิค (Technical), (2) ทางการจัดการ/บริหาร (Managerial/Administrative), (3) ทางกายภาพ (Physical)",
      "(1) ทางการปฏิบัติการ (Operational), (2) ทางเทคนิค (Technical), (3) ทางกายภาพ (Physical)",
      "(1) ทางกายภาพ (Physical), (2) ทางการปฏิบัติการ (Operational), (3) ทางการจัดการ/บริหาร (Managerial/Administrative)",
      "(1) ทางเทคนิค (Technical), (2) ทางกายภาพ (Physical), (3) ทางการปฏิบัติการ (Operational)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: หมวดหมู่ของการควบคุมความมั่นคงปลอดภัยแบ่งตามลักษณะการนำไปใช้งาน ได้แก่:\n(1) Technical: กลไกฮาร์ดแวร์หรือซอฟต์แวร์ เช่น ไฟร์วอลล์\n(2) Managerial/Administrative: การจัดการ นโยบาย การตรวจประวัติ และการฝึกอบรมบุคลากร\n(3) Physical: มาตรการทางกายภาพ สิ่งกีดขวาง และรั้วอาคาร\n- ตัวเลือกอื่นๆ สลับหมวดหมู่และจำแนกไม่ถูกต้องตามนิยาม",
    "explanation_detail": {
      "correct": {
        "en": "Cybersecurity controls are categorized by their implementation domain: Technical controls use hardware or software mechanisms (e.g., firewalls, access control lists, encryption). Managerial (or Administrative) controls focus on policies, procedures, background checks, risk assessments, and personnel training directed by management. Physical controls use real-world tangible barriers and facility defenses (e.g., fences, turnstiles, locks, lighting). Thus, firewalls are Technical, employee training and background checks are Managerial/Administrative, and fences/turnstiles are Physical.",
        "th": "หมวดหมู่ของการควบคุมความมั่นคงปลอดภัยแบ่งตามลักษณะการนำไปใช้งาน ได้แก่: Technical (เทคนิค: กลไกฮาร์ดแวร์/ซอฟต์แวร์ เช่น ไฟร์วอลล์), Managerial/Administrative (การจัดการ: นโยบาย ตรวจประวัติ และการอบรม), และ Physical (กายภาพ: สิ่งกีดขวาง รั้ว ประตูล็อก)"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Under the technical/administrative/physical classification used here, the packet-inspecting firewall is technical, and background checks/training are administrative personnel measures. B instead calls them operational and technical.",
          "text_th": "ภายใต้การแบ่งเป็น Technical/Administrative/Physical ที่ใช้ในข้อนี้ ไฟร์วอลล์ตรวจแพ็กเก็ตเป็นมาตรการทางเทคนิค ส่วนการตรวจประวัติและอบรมเป็นมาตรการด้านบุคลากรทางการบริหาร ข้อ B กลับจัดเป็น Operational และ Technical ตามลำดับ"
        },
        {
          "letter": "C",
          "text_en": "C calls the firewall physical and the facility barriers managerial/administrative. The firewall’s packet inspection is technical, while the fences and turnstiles control physical entry.",
          "text_th": "ข้อ C จัดไฟร์วอลล์เป็น Physical และสิ่งกีดขวางอาคารเป็น Managerial/Administrative แต่การตรวจแพ็กเก็ตเป็นกลไกทางเทคนิค ส่วนรั้วและประตูกั้นควบคุมการเข้าถึงทางกายภาพ"
        },
        {
          "letter": "D",
          "text_en": "D correctly identifies the firewall as technical, but calls background checks/training physical and facility barriers operational. Those measures are administrative and physical respectively in the classification used here.",
          "text_th": "ข้อ D จัดไฟร์วอลล์เป็น Technical ถูกต้อง แต่จัดการตรวจประวัติและอบรมเป็น Physical และสิ่งกีดขวางอาคารเป็น Operational ซึ่งในกรอบการแบ่งประเภทที่ใช้ในข้อนี้ควรเป็น Administrative และ Physical ตามลำดับ"
        }
      ]
    }
  },
  {
    "id": 1289,
    "dom": 1,
    "difficulty": "easy",
    "question": "Senior management creates a document that defines acceptable use of company computers. What type of document is this?",
    "options": [
      "Procedure",
      "Regulation",
      "Policy",
      "Audit log"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A procedure specifies the detailed steps for carrying out a task. This does not match the concept asked about in this scenario.\nB. Incorrect: A regulation is a legally enforceable requirement issued by an authority. This does not match the concept asked about in this scenario.\nC. Correct: Management is defining acceptable behavior and organizational rules, which is the purpose of a policy.\nD. Incorrect: An audit log is a record of activities that have already occurred. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Management is defining acceptable behavior and organizational rules, which is the purpose of a policy.",
    "question_th": "ผู้บริหารระดับสูงสร้างเอกสารกำหนดการใช้งานคอมพิวเตอร์ของบริษัทที่ยอมรับได้ เอกสารนี้เป็นประเภทใด?",
    "options_th": [
      "ขั้นตอนปฏิบัติงาน",
      "ข้อบังคับทางกฎหมาย",
      "นโยบาย",
      "บันทึกการตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: ระบุขั้นตอนการทำงานโดยละเอียด ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ข้อกำหนดที่มีผลบังคับตามกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: กำหนดทิศทางและกฎเกณฑ์ขององค์กร ตรงกับสถานการณ์ในโจทย์\nD. ผิด: หลักฐานกิจกรรมที่เกิดขึ้น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Management is defining acceptable behavior and organizational rules, which is the purpose of a policy.",
        "th": "กำหนดทิศทางและกฎเกณฑ์ขององค์กร ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A procedure specifies the detailed steps for carrying out a task. This does not match the concept asked about in this scenario.",
          "text_th": "ระบุขั้นตอนการทำงานโดยละเอียด ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "A regulation is a legally enforceable requirement issued by an authority. This does not match the concept asked about in this scenario.",
          "text_th": "ข้อกำหนดที่มีผลบังคับตามกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "An audit log is a record of activities that have already occurred. This does not match the concept asked about in this scenario.",
          "text_th": "หลักฐานกิจกรรมที่เกิดขึ้น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A policy states management direction and organizational rules.",
        "th": "Policy บอกกฎ Procedure บอกขั้นตอน"
      }
    },
    "vocabulary": [
      {
        "en": "acceptable use",
        "th": "การใช้งานที่ยอมรับได้"
      },
      {
        "en": "management",
        "th": "ผู้บริหาร"
      },
      {
        "en": "Policy",
        "th": "นโยบาย"
      }
    ]
  },
  {
    "id": 1290,
    "dom": 1,
    "difficulty": "easy",
    "question": "A security guard checks employee identification cards at a building entrance. What type of security control is this?",
    "options": [
      "Technical control",
      "Physical control",
      "Administrative control",
      "Logical control"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A technical control uses hardware or software to enforce security. This does not match the concept asked about in this scenario.\nB. Correct: The guard checks entry into a building, making this a physical access control.\nC. Incorrect: An administrative control uses management measures such as policies, procedures, and training. This does not match the concept asked about in this scenario.\nD. Incorrect: A logical control operates through systems or software to restrict access. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "The guard checks entry into a building, making this a physical access control.",
    "question_th": "เจ้าหน้าที่รักษาความปลอดภัยตรวจบัตรพนักงานที่ทางเข้าอาคาร เป็นมาตรการควบคุมประเภทใด?",
    "options_th": [
      "มาตรการทางเทคนิค",
      "มาตรการทางกายภาพ",
      "มาตรการทางการบริหาร",
      "มาตรการเชิงตรรกะ"
    ],
    "explanation_th": "A. ผิด: ใช้เทคโนโลยีควบคุมความปลอดภัย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: ป้องกันหรือควบคุมการเข้าถึงทางกายภาพ ตรงกับสถานการณ์ในโจทย์\nC. ผิด: ใช้กฎ นโยบาย หรือการอบรม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: ควบคุมผ่านระบบหรือซอฟต์แวร์ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The guard checks entry into a building, making this a physical access control.",
        "th": "ป้องกันหรือควบคุมการเข้าถึงทางกายภาพ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A technical control uses hardware or software to enforce security. This does not match the concept asked about in this scenario.",
          "text_th": "ใช้เทคโนโลยีควบคุมความปลอดภัย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "An administrative control uses management measures such as policies, procedures, and training. This does not match the concept asked about in this scenario.",
          "text_th": "ใช้กฎ นโยบาย หรือการอบรม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "A logical control operates through systems or software to restrict access. This does not match the concept asked about in this scenario.",
          "text_th": "ควบคุมผ่านระบบหรือซอฟต์แวร์ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A physical control protects facilities or controls physical access.",
        "th": "คนเฝ้าประตู = Physical"
      }
    },
    "vocabulary": [
      {
        "en": "guard",
        "th": "เจ้าหน้าที่รักษาความปลอดภัย"
      },
      {
        "en": "entrance",
        "th": "ทางเข้า"
      },
      {
        "en": "Physical control",
        "th": "มาตรการทางกายภาพ"
      }
    ]
  },
  {
    "id": 1132,
    "dom": 1,
    "question": "An employee is asked to conceal a confirmed breach from authorized incident responders. What is the BEST action?",
    "options": [
      "Follow lawful reporting and escalation procedures",
      "Destroy evidence",
      "Publicly publish all customer records",
      "Obey the request without question"
    ],
    "correct_idx": 0,
    "explanation": "The employee should follow lawful reporting and escalation procedures, preserve evidence, and involve authorized responders through appropriate channels.\n- B: Destroying evidence impedes investigation and accountability.\n- C: Publishing customer records creates further unauthorized disclosure rather than responsible reporting.\n- D: Blindly concealing a confirmed breach obstructs the authorized response and conflicts with responsible conduct.",
    "short_explanation_en": "The employee should follow lawful reporting and escalation procedures, preserve evidence, and involve authorized responders through appropriate channels.",
    "question_th": "พนักงานถูกขอให้ปกปิดการละเมิดความปลอดภัยที่ยืนยันแล้วจากทีมตอบสนองเหตุการณ์ที่มีอำนาจหน้าที่ ควรทำอย่างไรจึงจะเหมาะสมที่สุด?",
    "options_th": [
      "ปฏิบัติตามขั้นตอนการรายงานและส่งต่อเรื่องที่ถูกกฎหมาย",
      "ทำลายหลักฐาน",
      "เผยแพร่ข้อมูลลูกค้าทั้งหมดต่อสาธารณะ",
      "ทำตามคำขอโดยไม่ตั้งคำถาม"
    ],
    "explanation_th": "ควรปฏิบัติตามหน้าที่ทางกฎหมาย นโยบาย และช่องทางรายงานที่เหมาะสม ไม่ทำลายหลักฐาน\n- B: การทำลายหลักฐานขัดขวางการสืบสวนและการตรวจสอบความรับผิดชอบ\n- C: การเผยแพร่ข้อมูลลูกค้าทำให้เกิดการเปิดเผยโดยไม่ได้รับอนุญาตเพิ่ม ไม่ใช่การรายงานอย่างรับผิดชอบ\n- D: การปกปิดเหตุการณ์ที่ยืนยันแล้วตามคำสั่งโดยไม่พิจารณาขัดขวางการตอบสนองที่มีอำนาจหน้าที่และขัดกับความรับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "The employee should follow lawful reporting and escalation procedures, preserve evidence, and involve authorized responders through appropriate channels.",
        "th": "ควรปฏิบัติตามหน้าที่ทางกฎหมาย นโยบาย และช่องทางรายงานที่เหมาะสม ไม่ทำลายหลักฐาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Destroying evidence impedes investigation and accountability.",
          "text_th": "การทำลายหลักฐานขัดขวางการสืบสวนและการตรวจสอบความรับผิดชอบ"
        },
        {
          "letter": "C",
          "text_en": "Publishing customer records creates further unauthorized disclosure rather than responsible reporting.",
          "text_th": "การเผยแพร่ข้อมูลลูกค้าทำให้เกิดการเปิดเผยโดยไม่ได้รับอนุญาตเพิ่ม ไม่ใช่การรายงานอย่างรับผิดชอบ"
        },
        {
          "letter": "D",
          "text_en": "Blindly concealing a confirmed breach obstructs the authorized response and conflicts with responsible conduct.",
          "text_th": "การปกปิดเหตุการณ์ที่ยืนยันแล้วตามคำสั่งโดยไม่พิจารณาขัดขวางการตอบสนองที่มีอำนาจหน้าที่และขัดกับความรับผิดชอบ"
        }
      ]
    }
  },
  {
    "id": 1291,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company stops using an application because its security risk is too high. Which risk treatment is this?",
    "options": [
      "Risk avoidance",
      "Risk transfer",
      "Risk acceptance",
      "Risk mitigation"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Stopping use of the risky application removes the activity creating the risk, which is avoidance.\nB. Incorrect: Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.\nC. Incorrect: Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.\nD. Incorrect: Risk mitigation uses controls to reduce the likelihood or impact of a risk. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Stopping use of the risky application removes the activity creating the risk, which is avoidance.",
    "question_th": "บริษัทหยุดใช้แอปพลิเคชันเนื่องจากมีความเสี่ยงด้านความปลอดภัยสูงเกินไป เป็นการจัดการความเสี่ยงแบบใด?",
    "options_th": [
      "การหลีกเลี่ยงความเสี่ยง",
      "การถ่ายโอนความเสี่ยง",
      "การยอมรับความเสี่ยง",
      "การลดความเสี่ยง"
    ],
    "explanation_th": "A. ถูก: หยุดกิจกรรมที่ก่อความเสี่ยง ตรงกับสถานการณ์ในโจทย์\nB. ผิด: ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: ลดโอกาสหรือผลกระทบด้วยมาตรการ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Stopping use of the risky application removes the activity creating the risk, which is avoidance.",
        "th": "หยุดกิจกรรมที่ก่อความเสี่ยง ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.",
          "text_th": "ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.",
          "text_th": "ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Risk mitigation uses controls to reduce the likelihood or impact of a risk. This does not match the concept asked about in this scenario.",
          "text_th": "ลดโอกาสหรือผลกระทบด้วยมาตรการ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Risk avoidance stops or does not start the activity that creates the risk.",
        "th": "หยุดกิจกรรม = Avoid"
      }
    },
    "vocabulary": [
      {
        "en": "stops",
        "th": "หยุด"
      },
      {
        "en": "risk treatment",
        "th": "การจัดการความเสี่ยง"
      },
      {
        "en": "Risk avoidance",
        "th": "การหลีกเลี่ยงความเสี่ยง"
      }
    ]
  },
  {
    "id": 1292,
    "dom": 1,
    "difficulty": "easy",
    "question": "A user can log in to a system but cannot open the administrator settings. Which AAA component controls this?",
    "options": [
      "Authentication",
      "Accounting",
      "Identification",
      "Authorization"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Authentication verifies a claimed identity. This does not match the concept asked about in this scenario.\nB. Incorrect: Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.\nC. Incorrect: Identification is claiming an identity, for example by supplying a username. This does not match the concept asked about in this scenario.\nD. Correct: The user has already logged in; restrictions on administrator settings are determined by authorization.",
    "short_explanation_en": "The user has already logged in; restrictions on administrator settings are determined by authorization.",
    "question_th": "ผู้ใช้เข้าสู่ระบบได้ แต่ไม่สามารถเปิดการตั้งค่าของผู้ดูแลระบบได้ องค์ประกอบใดของ AAA ควบคุมสิ่งนี้?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การบันทึกกิจกรรม",
      "การระบุตัวตน",
      "การกำหนดสิทธิ์"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบว่าผู้ใช้เป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: กล่าวอ้างหรือระบุว่าตนเป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: กำหนดว่าผู้ใช้ทำอะไรได้ ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "The user has already logged in; restrictions on administrator settings are determined by authorization.",
        "th": "กำหนดว่าผู้ใช้ทำอะไรได้ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authentication verifies a claimed identity. This does not match the concept asked about in this scenario.",
          "text_th": "ตรวจสอบว่าผู้ใช้เป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
          "text_th": "บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Identification is claiming an identity, for example by supplying a username. This does not match the concept asked about in this scenario.",
          "text_th": "กล่าวอ้างหรือระบุว่าตนเป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Authorization determines the actions and resources a user is permitted to access.",
        "th": "เข้าได้แต่ทำไม่ได้ = Authorization"
      }
    },
    "vocabulary": [
      {
        "en": "settings",
        "th": "การตั้งค่า"
      },
      {
        "en": "administrator",
        "th": "ผู้ดูแลระบบ"
      },
      {
        "en": "Authorization",
        "th": "การกำหนดสิทธิ์"
      }
    ]
  },
  {
    "id": 1293,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which ISC2 Code of Ethics canon focuses on protecting society and public trust?",
    "options": [
      "Canon 3",
      "Canon 4",
      "Canon 1",
      "Canon 2"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Canon 3 concerns providing diligent and competent service to principals. This does not match the concept asked about in this scenario.\nB. Incorrect: Canon 4 concerns advancing and protecting the profession. This does not match the concept asked about in this scenario.\nC. Correct: Protecting society and public trust is the focus of Canon 1.\nD. Incorrect: Canon 2 concerns acting honorably, honestly, justly, responsibly, and legally. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Protecting society and public trust is the focus of Canon 1.",
    "question_th": "หลักจรรยาบรรณ ISC2 ข้อใดเน้นการปกป้องสังคมและความไว้วางใจของสาธารณชน?",
    "options_th": [
      "หลักข้อที่ 3",
      "หลักข้อที่ 4",
      "หลักข้อที่ 1",
      "หลักข้อที่ 2"
    ],
    "explanation_th": "A. ผิด: ให้บริการแก่ผู้ว่าจ้างอย่างขยันและมีความสามารถ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: พัฒนาและปกป้องวิชาชีพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน ตรงกับสถานการณ์ในโจทย์\nD. ผิด: ประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Protecting society and public trust is the focus of Canon 1.",
        "th": "ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Canon 3 concerns providing diligent and competent service to principals. This does not match the concept asked about in this scenario.",
          "text_th": "ให้บริการแก่ผู้ว่าจ้างอย่างขยันและมีความสามารถ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Canon 4 concerns advancing and protecting the profession. This does not match the concept asked about in this scenario.",
          "text_th": "พัฒนาและปกป้องวิชาชีพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Canon 2 concerns acting honorably, honestly, justly, responsibly, and legally. This does not match the concept asked about in this scenario.",
          "text_th": "ประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Canon 1 concerns protecting society, the common good, public trust, and infrastructure.",
        "th": "Canon 1 สังคมมาก่อน"
      }
    },
    "vocabulary": [
      {
        "en": "society",
        "th": "สังคม"
      },
      {
        "en": "public trust",
        "th": "ความไว้วางใจของสาธารณชน"
      },
      {
        "en": "Canon 1",
        "th": "หลักข้อที่ 1"
      }
    ]
  },
  {
    "id": 600,
    "dom": 1,
    "question": "A Chief Information Officer (CIO) wants to establish a comprehensive cybersecurity program for an expanding organization. The security team needs a structured, organized approach to assess cybersecurity capabilities, identify program gaps, guide security investment, and systematically improve security maturity over time. Which governance instrument is MOST suitable for this purpose?",
    "options": [
      "Cybersecurity Framework",
      "Standard Operating Procedure",
      "Acceptable Use Policy",
      "Baseline Security Guideline"
    ],
    "correct_idx": 0,
    "explanation": "A cybersecurity framework such as NIST CSF provides a structure for assessing, prioritizing and communicating cybersecurity outcomes across a program. ISO/IEC 27001 is a related ISMS requirements standard, rather than another name for the CSF.\nB: An SOP gives repeatable operational steps for a specified activity, rather than the structure for an enterprise-wide cybersecurity program.\nC: Acceptable use policies govern end-user computer usage rules, not overall program structure.\nD: Baseline guidelines provide non-mandatory technical advice rather than program architecture.",
    "short_explanation_en": "A cybersecurity framework provides a structured, comprehensive approach to organize, assess, and mature an entire security program.",
    "question_th": "ประธานเจ้าหน้าที่ฝ่ายสารสนเทศ (CIO) ต้องการจัดตั้งโครงการความมั่นคงปลอดภัยไซเบอร์แบบครอบคลุมสำหรับองค์กรที่กำลังเติบโต ทีมงานต้องการแนวทางที่มีโครงสร้างชัดเจนในการประเมินขีดความสามารถ ชี้หาจุดบกพร่องของระบบ กำกับการลงทุน และพัฒนาวุฒิภาวะ (Maturity) ด้านความปลอดภัยอย่างเป็นระบบ เครื่องมือในการกำกับดูแลข้อใดเหมาะสมที่สุดสำหรับเป้าหมายนี้?",
    "options_th": [
      "กรอบการดำเนินงานด้านความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity Framework)",
      "ระเบียบปฏิบัติประจำ (Standard Operating Procedure)",
      "นโยบายการใช้งานเทคโนโลยีที่ยอมรับได้ (Acceptable Use Policy)",
      "แนวปฏิบัติความปลอดภัยขั้นพื้นฐาน (Baseline Security Guideline)"
    ],
    "explanation_th": "กรอบการทำงานด้านความมั่นคงปลอดภัย เช่น NIST CSF ช่วยจัดโครงสร้างการประเมิน จัดลำดับความสำคัญ และสื่อสารผลลัพธ์ด้านความมั่นคงปลอดภัยของโปรแกรม ส่วน ISO/IEC 27001 เป็นมาตรฐานข้อกำหนด ISMS ที่เกี่ยวข้อง ไม่ใช่อีกชื่อหนึ่งของ CSF\nB: ระเบียบปฏิบัติประจำกำหนดขั้นตอนการปฏิบัติงานที่ทำซ้ำได้สำหรับกิจกรรมเฉพาะ ไม่ใช่โครงสร้างของโปรแกรมความมั่นคงปลอดภัยทั้งองค์กร\nC: Acceptable use policy เป็นนโยบายการใช้งานอุปกรณ์ของผู้ใช้ ไม่ใช่กรอบโครงสร้างองค์กร\nD: Baseline guidelines เป็นเพียงคำแนะนำเบื้องต้น ไม่ครอบคลุมการบริหารจัดการระดับองค์กร",
    "explanation_detail": {
      "correct": {
        "en": "A cybersecurity framework such as NIST CSF provides a structure for assessing, prioritizing and communicating cybersecurity outcomes across a program. ISO/IEC 27001 is a related ISMS requirements standard, rather than another name for the CSF.",
        "th": "กรอบการทำงานด้านความมั่นคงปลอดภัย เช่น NIST CSF ช่วยจัดโครงสร้างการประเมิน จัดลำดับความสำคัญ และสื่อสารผลลัพธ์ด้านความมั่นคงปลอดภัยของโปรแกรม ส่วน ISO/IEC 27001 เป็นมาตรฐานข้อกำหนด ISMS ที่เกี่ยวข้อง ไม่ใช่อีกชื่อหนึ่งของ CSF"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An SOP gives repeatable operational steps for a specified activity, rather than the structure for an enterprise-wide cybersecurity program.",
          "text_th": "ระเบียบปฏิบัติประจำกำหนดขั้นตอนการปฏิบัติงานที่ทำซ้ำได้สำหรับกิจกรรมเฉพาะ ไม่ใช่โครงสร้างของโปรแกรมความมั่นคงปลอดภัยทั้งองค์กร"
        },
        {
          "letter": "C",
          "text_en": "Acceptable use policies govern end-user computer usage rules, not overall program structure.",
          "text_th": "Acceptable use policy เป็นนโยบายการใช้งานอุปกรณ์ของผู้ใช้ ไม่ใช่กรอบโครงสร้างองค์กร"
        },
        {
          "letter": "D",
          "text_en": "Baseline guidelines provide non-mandatory technical advice rather than program architecture.",
          "text_th": "Baseline guidelines เป็นเพียงคำแนะนำเบื้องต้น ไม่ครอบคลุมการบริหารจัดการระดับองค์กร"
        }
      ]
    }
  },
  {
    "id": 1294,
    "dom": 1,
    "difficulty": "easy",
    "question": "A hospital installs backup servers to keep its systems running during hardware failures. Which principle is being supported?",
    "options": [
      "Availability",
      "Integrity",
      "Confidentiality",
      "Non-repudiation"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Backup servers support availability by keeping services running through hardware failures.\nB. Incorrect: Integrity protects information against unauthorized modification. This does not match the concept asked about in this scenario.\nC. Incorrect: Confidentiality protects information against unauthorized disclosure. This does not match the concept asked about in this scenario.\nD. Incorrect: Non-repudiation provides evidence supporting attribution of an action, such as signing a document. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Backup servers support availability by keeping services running through hardware failures.",
    "question_th": "โรงพยาบาลติดตั้งเซิร์ฟเวอร์สำรองเพื่อให้ระบบทำงานต่อได้เมื่อฮาร์ดแวร์เสีย เป็นการสนับสนุนหลักการใด?",
    "options_th": [
      "ความพร้อมใช้งาน",
      "ความถูกต้องสมบูรณ์",
      "การรักษาความลับ",
      "การไม่สามารถปฏิเสธการกระทำ"
    ],
    "explanation_th": "A. ถูก: ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ตรงกับสถานการณ์ในโจทย์\nB. ผิด: ป้องกันการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: สร้างหลักฐานสนับสนุนการยืนยันการกระทำ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Backup servers support availability by keeping services running through hardware failures.",
        "th": "ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Integrity protects information against unauthorized modification. This does not match the concept asked about in this scenario.",
          "text_th": "ป้องกันการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Confidentiality protects information against unauthorized disclosure. This does not match the concept asked about in this scenario.",
          "text_th": "ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Non-repudiation provides evidence supporting attribution of an action, such as signing a document. This does not match the concept asked about in this scenario.",
          "text_th": "สร้างหลักฐานสนับสนุนการยืนยันการกระทำ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Availability keeps systems and information accessible when needed.",
        "th": "ระบบไม่หยุด = Availability"
      }
    },
    "vocabulary": [
      {
        "en": "backup servers",
        "th": "เซิร์ฟเวอร์สำรอง"
      },
      {
        "en": "failure",
        "th": "ความขัดข้อง"
      },
      {
        "en": "Availability",
        "th": "ความพร้อมใช้งาน"
      }
    ]
  },
  {
    "id": 1295,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which organization is a U.S. government agency that publishes cybersecurity standards and guidance?",
    "options": [
      "ISO",
      "NIST",
      "IEEE",
      "IETF"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: ISO develops international standards and is not a U.S. government agency. This does not match the concept asked about in this scenario.\nB. Correct: NIST matches both clues: it is a U.S. government agency and publishes cybersecurity standards and guidance.\nC. Incorrect: IEEE develops engineering and technology standards, including networking standards. This does not match the concept asked about in this scenario.\nD. Incorrect: The IETF develops standards for Internet communication protocols. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "NIST matches both clues: it is a U.S. government agency and publishes cybersecurity standards and guidance.",
    "question_th": "องค์กรใดเป็นหน่วยงานรัฐบาลสหรัฐฯ ที่เผยแพร่มาตรฐานและแนวทางด้านความปลอดภัยไซเบอร์?",
    "options_th": [
      "องค์การระหว่างประเทศว่าด้วยการมาตรฐาน",
      "สถาบันมาตรฐานและเทคโนโลยีแห่งชาติสหรัฐฯ",
      "สถาบันวิศวกรไฟฟ้าและอิเล็กทรอนิกส์",
      "คณะทำงานวิศวกรรมอินเทอร์เน็ต"
    ],
    "explanation_th": "A. ผิด: พัฒนามาตรฐานสากล ไม่ใช่หน่วยงานรัฐบาลสหรัฐฯ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: หน่วยงานรัฐบาลสหรัฐฯ ที่เผยแพร่มาตรฐานและแนวทาง ตรงกับสถานการณ์ในโจทย์\nC. ผิด: พัฒนามาตรฐานด้านวิศวกรรมและเครือข่าย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: พัฒนามาตรฐานโปรโตคอลอินเทอร์เน็ต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "NIST matches both clues: it is a U.S. government agency and publishes cybersecurity standards and guidance.",
        "th": "หน่วยงานรัฐบาลสหรัฐฯ ที่เผยแพร่มาตรฐานและแนวทาง ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ISO develops international standards and is not a U.S. government agency. This does not match the concept asked about in this scenario.",
          "text_th": "พัฒนามาตรฐานสากล ไม่ใช่หน่วยงานรัฐบาลสหรัฐฯ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "IEEE develops engineering and technology standards, including networking standards. This does not match the concept asked about in this scenario.",
          "text_th": "พัฒนามาตรฐานด้านวิศวกรรมและเครือข่าย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "The IETF develops standards for Internet communication protocols. This does not match the concept asked about in this scenario.",
          "text_th": "พัฒนามาตรฐานโปรโตคอลอินเทอร์เน็ต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "NIST is a U.S. government agency that publishes standards and cybersecurity guidance.",
        "th": "NIST = สหรัฐฯ"
      }
    },
    "vocabulary": [
      {
        "en": "government agency",
        "th": "หน่วยงานรัฐบาล"
      },
      {
        "en": "guidance",
        "th": "แนวทาง"
      },
      {
        "en": "NIST",
        "th": "สถาบันมาตรฐานและเทคโนโลยีแห่งชาติสหรัฐฯ"
      }
    ]
  },
  {
    "id": 1123,
    "dom": 1,
    "question": "Which sequence BEST reflects the relationship between governance documents?",
    "options": [
      "Policy sets direction; standards specify requirements; procedures detail steps",
      "Procedures create laws; logs create policies",
      "Guidelines replace all regulations",
      "A framework automatically overrides legislation"
    ],
    "correct_idx": 0,
    "explanation": "Policy sets direction, standards define specific mandatory requirements, and procedures explain the steps for carrying out work.\n- B: Organizational procedures do not enact laws, and logs do not themselves establish policy.\n- C: Guidelines cannot replace applicable regulations.\n- D: Adopting a framework does not automatically override legislation.",
    "short_explanation_en": "Policy sets direction, standards define specific mandatory requirements, and procedures explain the steps for carrying out work.",
    "question_th": "ลำดับใดสะท้อนความสัมพันธ์ระหว่างเอกสารกำกับดูแลได้ดีที่สุด?",
    "options_th": [
      "นโยบายกำหนดทิศทาง มาตรฐานระบุข้อกำหนด และขั้นตอนปฏิบัติระบุลำดับการทำงาน",
      "ขั้นตอนปฏิบัติสร้างกฎหมาย และบันทึกเหตุการณ์สร้างนโยบาย",
      "แนวทางแนะนำใช้แทนกฎระเบียบทั้งหมด",
      "กรอบแนวทางมีอำนาจเหนือกฎหมายโดยอัตโนมัติ"
    ],
    "explanation_th": "Policy บอกสิ่งที่ต้องทำ Standards กำหนดข้อบังคับเฉพาะ Procedures บอกวิธีทำ\n- B: ขั้นตอนปฏิบัติขององค์กรไม่ได้ตรากฎหมาย และบันทึกเหตุการณ์ไม่ได้กำหนดนโยบายด้วยตัวมันเอง\n- C: แนวทางแนะนำไม่สามารถใช้แทนกฎระเบียบที่เกี่ยวข้องได้\n- D: การใช้ Framework ไม่ได้ทำให้มีอำนาจเหนือกฎหมายโดยอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Policy sets direction, standards define specific mandatory requirements, and procedures explain the steps for carrying out work.",
        "th": "Policy บอกสิ่งที่ต้องทำ Standards กำหนดข้อบังคับเฉพาะ Procedures บอกวิธีทำ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Organizational procedures do not enact laws, and logs do not themselves establish policy.",
          "text_th": "ขั้นตอนปฏิบัติขององค์กรไม่ได้ตรากฎหมาย และบันทึกเหตุการณ์ไม่ได้กำหนดนโยบายด้วยตัวมันเอง"
        },
        {
          "letter": "C",
          "text_en": "Guidelines cannot replace applicable regulations.",
          "text_th": "แนวทางแนะนำไม่สามารถใช้แทนกฎระเบียบที่เกี่ยวข้องได้"
        },
        {
          "letter": "D",
          "text_en": "Adopting a framework does not automatically override legislation.",
          "text_th": "การใช้ Framework ไม่ได้ทำให้มีอำนาจเหนือกฎหมายโดยอัตโนมัติ"
        }
      ]
    }
  },
  {
    "id": 1296,
    "dom": 1,
    "difficulty": "easy",
    "question": "A security analyst checks a vendor's security history before approving a contract. What does this demonstrate?",
    "options": [
      "Due care",
      "Risk acceptance",
      "Due diligence",
      "Accounting"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Due care means taking reasonable protective action appropriate to the circumstances. This does not match the concept asked about in this scenario.\nB. Incorrect: Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.\nC. Correct: Investigating a vendor before approving a contract demonstrates due diligence.\nD. Incorrect: Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Investigating a vendor before approving a contract demonstrates due diligence.",
    "question_th": "นักวิเคราะห์ความปลอดภัยตรวจสอบประวัติด้านความปลอดภัยของผู้ให้บริการก่อนอนุมัติสัญญา แสดงถึงแนวคิดใด?",
    "options_th": [
      "การดำเนินการด้วยความระมัดระวังที่เหมาะสม",
      "การยอมรับความเสี่ยง",
      "การตรวจสอบอย่างรอบคอบ",
      "การบันทึกกิจกรรม"
    ],
    "explanation_th": "A. ผิด: ลงมือใช้มาตรการป้องกันที่สมเหตุสมผล ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: ตรวจสอบและประเมินข้อมูลก่อนตัดสินใจและอย่างต่อเนื่อง ตรงกับสถานการณ์ในโจทย์\nD. ผิด: บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Investigating a vendor before approving a contract demonstrates due diligence.",
        "th": "ตรวจสอบและประเมินข้อมูลก่อนตัดสินใจและอย่างต่อเนื่อง ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Due care means taking reasonable protective action appropriate to the circumstances. This does not match the concept asked about in this scenario.",
          "text_th": "ลงมือใช้มาตรการป้องกันที่สมเหตุสมผล ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.",
          "text_th": "ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
          "text_th": "บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Due diligence involves investigating and evaluating relevant information to make and maintain informed security decisions.",
        "th": "ตรวจสอบก่อน = Diligence"
      }
    },
    "vocabulary": [
      {
        "en": "vendor",
        "th": "ผู้ให้บริการ"
      },
      {
        "en": "contract",
        "th": "สัญญา"
      },
      {
        "en": "Due diligence",
        "th": "การตรวจสอบอย่างรอบคอบ"
      }
    ]
  },
  {
    "id": 1297,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which law protects health information in the United States?",
    "options": [
      "GDPR",
      "PCI DSS",
      "ISO 27001",
      "HIPAA"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The GDPR is an EU personal data protection regulation, rather than the U.S. health information law named in this question. This does not match the concept asked about in this scenario.\nB. Incorrect: PCI DSS is a payment card data security standard, rather than a U.S. health information law. This does not match the concept asked about in this scenario.\nC. Incorrect: ISO/IEC 27001 is an information security management system standard, rather than a U.S. health information law. This does not match the concept asked about in this scenario.\nD. Correct: Among these options, HIPAA is the U.S. law protecting health information within its scope.",
    "short_explanation_en": "Among these options, HIPAA is the U.S. law protecting health information within its scope.",
    "question_th": "กฎหมายใดคุ้มครองข้อมูลสุขภาพในสหรัฐอเมริกา?",
    "options_th": [
      "ข้อบังคับคุ้มครองข้อมูลส่วนบุคคลของ EU",
      "มาตรฐานความปลอดภัยข้อมูลบัตรชำระเงิน",
      "มาตรฐานระบบบริหารความมั่นคงปลอดภัยสารสนเทศ",
      "กฎหมายคุ้มครองข้อมูลสุขภาพของสหรัฐฯ"
    ],
    "explanation_th": "A. ผิด: คุ้มครองข้อมูลส่วนบุคคลตามกฎหมาย EU ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: มุ่งคุ้มครองข้อมูลบัตรชำระเงิน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: กำหนดข้อกำหนดระบบบริหารความมั่นคงปลอดภัยสารสนเทศ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: กำกับข้อมูลสุขภาพที่ได้รับการคุ้มครอง ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Among these options, HIPAA is the U.S. law protecting health information within its scope.",
        "th": "กำกับข้อมูลสุขภาพที่ได้รับการคุ้มครอง ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The GDPR is an EU personal data protection regulation, rather than the U.S. health information law named in this question. This does not match the concept asked about in this scenario.",
          "text_th": "คุ้มครองข้อมูลส่วนบุคคลตามกฎหมาย EU ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "PCI DSS is a payment card data security standard, rather than a U.S. health information law. This does not match the concept asked about in this scenario.",
          "text_th": "มุ่งคุ้มครองข้อมูลบัตรชำระเงิน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "ISO/IEC 27001 is an information security management system standard, rather than a U.S. health information law. This does not match the concept asked about in this scenario.",
          "text_th": "กำหนดข้อกำหนดระบบบริหารความมั่นคงปลอดภัยสารสนเทศ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "HIPAA is a U.S. law whose rules protect health information held by covered entities and their business associates.",
        "th": "HIPAA = สุขภาพสหรัฐฯ"
      }
    },
    "vocabulary": [
      {
        "en": "health information",
        "th": "ข้อมูลสุขภาพ"
      },
      {
        "en": "law",
        "th": "กฎหมาย"
      },
      {
        "en": "HIPAA",
        "th": "กฎหมายคุ้มครองข้อมูลสุขภาพของสหรัฐฯ"
      }
    ]
  },
  {
    "id": 1298,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company installs a firewall to reduce the chance of unauthorized network access. Which risk treatment is this?",
    "options": [
      "Risk mitigation",
      "Risk acceptance",
      "Risk avoidance",
      "Risk transfer"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A firewall reduces unauthorized access risk while the network remains in use, which is mitigation.\nB. Incorrect: Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.\nC. Incorrect: Risk avoidance stops or does not start the activity that creates the risk. This does not match the concept asked about in this scenario.\nD. Incorrect: Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "A firewall reduces unauthorized access risk while the network remains in use, which is mitigation.",
    "question_th": "บริษัทติดตั้งไฟร์วอลล์เพื่อลดโอกาสการเข้าถึงเครือข่ายโดยไม่ได้รับอนุญาต เป็นการจัดการความเสี่ยงแบบใด?",
    "options_th": [
      "การลดความเสี่ยง",
      "การยอมรับความเสี่ยง",
      "การหลีกเลี่ยงความเสี่ยง",
      "การถ่ายโอนความเสี่ยง"
    ],
    "explanation_th": "A. ถูก: ลดโอกาสหรือผลกระทบด้วยมาตรการ ตรงกับสถานการณ์ในโจทย์\nB. ผิด: ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: หยุดกิจกรรมที่ก่อความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "A firewall reduces unauthorized access risk while the network remains in use, which is mitigation.",
        "th": "ลดโอกาสหรือผลกระทบด้วยมาตรการ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.",
          "text_th": "ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Risk avoidance stops or does not start the activity that creates the risk. This does not match the concept asked about in this scenario.",
          "text_th": "หยุดกิจกรรมที่ก่อความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.",
          "text_th": "ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Risk mitigation uses controls to reduce the likelihood or impact of a risk.",
        "th": "ลด = Mitigate"
      }
    },
    "vocabulary": [
      {
        "en": "reduce",
        "th": "ลด"
      },
      {
        "en": "unauthorized",
        "th": "ไม่ได้รับอนุญาต"
      },
      {
        "en": "Risk mitigation",
        "th": "การลดความเสี่ยง"
      }
    ]
  },
  {
    "id": 1108,
    "dom": 1,
    "question": "Which action BEST demonstrates ongoing risk management?",
    "options": [
      "Reviewing risks as conditions change",
      "Assessing risk only once",
      "Assuming controls never fail",
      "Ignoring newly discovered threats"
    ],
    "correct_idx": 0,
    "explanation": "Ongoing risk management monitors and reviews risks as assets, threats, controls, and operating conditions change.\n- B: A one-time assessment becomes outdated as conditions change.\n- C: Controls can fail or lose effectiveness, so assuming they never fail prevents meaningful review.\n- D: Newly discovered threats can change exposure and should inform reassessment.",
    "short_explanation_en": "Ongoing risk management monitors and reviews risks as assets, threats, controls, and operating conditions change.",
    "question_th": "การดำเนินการใดแสดงถึงการบริหารความเสี่ยงอย่างต่อเนื่องได้ดีที่สุด?",
    "options_th": [
      "ทบทวนความเสี่ยงเมื่อสภาวะเปลี่ยนแปลง",
      "ประเมินความเสี่ยงเพียงครั้งเดียว",
      "สมมติว่ามาตรการควบคุมไม่มีวันล้มเหลว",
      "เพิกเฉยต่อภัยคุกคามที่ค้นพบใหม่"
    ],
    "explanation_th": "Risk Lifecycle ต้องติดตามและทบทวนอย่างต่อเนื่อง\n- B: การประเมินเพียงครั้งเดียวอาจล้าสมัยเมื่อสภาวะเปลี่ยนไป\n- C: มาตรการอาจล้มเหลวหรือมีประสิทธิผลลดลง การสมมติว่าไม่มีวันล้มเหลวทำให้ขาดการทบทวนที่เหมาะสม\n- D: ภัยคุกคามใหม่อาจเปลี่ยนระดับความเสี่ยง จึงควรนำมาพิจารณาประเมินใหม่",
    "explanation_detail": {
      "correct": {
        "en": "Ongoing risk management monitors and reviews risks as assets, threats, controls, and operating conditions change.",
        "th": "Risk Lifecycle ต้องติดตามและทบทวนอย่างต่อเนื่อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A one-time assessment becomes outdated as conditions change.",
          "text_th": "การประเมินเพียงครั้งเดียวอาจล้าสมัยเมื่อสภาวะเปลี่ยนไป"
        },
        {
          "letter": "C",
          "text_en": "Controls can fail or lose effectiveness, so assuming they never fail prevents meaningful review.",
          "text_th": "มาตรการอาจล้มเหลวหรือมีประสิทธิผลลดลง การสมมติว่าไม่มีวันล้มเหลวทำให้ขาดการทบทวนที่เหมาะสม"
        },
        {
          "letter": "D",
          "text_en": "Newly discovered threats can change exposure and should inform reassessment.",
          "text_th": "ภัยคุกคามใหม่อาจเปลี่ยนระดับความเสี่ยง จึงควรนำมาพิจารณาประเมินใหม่"
        }
      ]
    }
  },
  {
    "id": 1299,
    "dom": 1,
    "difficulty": "easy",
    "question": "A user enters a password and a PIN to access a system. How many different authentication factor types are used?",
    "options": [
      "Two",
      "Three",
      "One",
      "Four"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Two different secrets do not create two factor types: a password and PIN both use knowledge. This does not match the concept asked about in this scenario.\nB. Incorrect: This scenario does not combine knowledge, possession, and inherence; both credentials are knowledge factors. This does not match the concept asked about in this scenario.\nC. Correct: Both the password and PIN are knowledge factors, so only one different factor type is used.\nD. Incorrect: The number of factor types is not the number of credentials or login steps; this scenario uses knowledge only. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Both the password and PIN are knowledge factors, so only one different factor type is used.",
    "question_th": "ผู้ใช้กรอกรหัสผ่านและ PIN เพื่อเข้าถึงระบบ มีการใช้ปัจจัยการยืนยันตัวตนที่แตกต่างกันกี่ประเภท?",
    "options_th": [
      "สองประเภท",
      "สามประเภท",
      "หนึ่งประเภท",
      "สี่ประเภท"
    ],
    "explanation_th": "A. ผิด: รหัสผ่านและ PIN เป็น Something you know ทั้งคู่ จึงไม่ใช่ สองประเภท ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: รหัสผ่านและ PIN เป็น Something you know ทั้งคู่ จึงไม่ใช่ สามประเภท ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: รหัสผ่านและ PIN ต่างเป็นสิ่งที่รู้ จึงมีประเภทเดียว ตรงกับสถานการณ์ในโจทย์\nD. ผิด: รหัสผ่านและ PIN เป็น Something you know ทั้งคู่ จึงไม่ใช่ สี่ประเภท ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Both the password and PIN are knowledge factors, so only one different factor type is used.",
        "th": "รหัสผ่านและ PIN ต่างเป็นสิ่งที่รู้ จึงมีประเภทเดียว ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Two different secrets do not create two factor types: a password and PIN both use knowledge. This does not match the concept asked about in this scenario.",
          "text_th": "รหัสผ่านและ PIN เป็น Something you know ทั้งคู่ จึงไม่ใช่ สองประเภท ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "This scenario does not combine knowledge, possession, and inherence; both credentials are knowledge factors. This does not match the concept asked about in this scenario.",
          "text_th": "รหัสผ่านและ PIN เป็น Something you know ทั้งคู่ จึงไม่ใช่ สามประเภท ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "The number of factor types is not the number of credentials or login steps; this scenario uses knowledge only. This does not match the concept asked about in this scenario.",
          "text_th": "รหัสผ่านและ PIN เป็น Something you know ทั้งคู่ จึงไม่ใช่ สี่ประเภท ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A password and a PIN both use the same knowledge factor type: something you know.",
        "th": "สองรหัสยังเป็น Know ประเภทเดียว"
      }
    },
    "vocabulary": [
      {
        "en": "password",
        "th": "รหัสผ่าน"
      },
      {
        "en": "PIN",
        "th": "รหัสตัวเลข"
      },
      {
        "en": "One",
        "th": "หนึ่งประเภท"
      }
    ]
  },
  {
    "id": 1300,
    "dom": 1,
    "difficulty": "easy",
    "question": "A digital signature helps prove that a person signed an electronic document. Which security concept does this support?",
    "options": [
      "Availability",
      "Non-repudiation",
      "Risk avoidance",
      "Privacy"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.\nB. Correct: A digital signature supports non-repudiation by providing evidence linking a signer to a signed document.\nC. Incorrect: Risk avoidance stops or does not start the activity that creates the risk. This does not match the concept asked about in this scenario.\nD. Incorrect: Privacy includes appropriate handling of personal information, including collecting only what is necessary. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "A digital signature supports non-repudiation by providing evidence linking a signer to a signed document.",
    "question_th": "ลายเซ็นดิจิทัลช่วยพิสูจน์ว่าบุคคลหนึ่งได้ลงนามในเอกสารอิเล็กทรอนิกส์ สนับสนุนแนวคิดใด?",
    "options_th": [
      "ความพร้อมใช้งาน",
      "การไม่สามารถปฏิเสธการกระทำ",
      "การหลีกเลี่ยงความเสี่ยง",
      "ความเป็นส่วนตัว"
    ],
    "explanation_th": "A. ผิด: ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: สร้างหลักฐานสนับสนุนการยืนยันการกระทำ ตรงกับสถานการณ์ในโจทย์\nC. ผิด: หยุดกิจกรรมที่ก่อความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: จัดการข้อมูลส่วนบุคคลอย่างเหมาะสม รวมถึงเก็บเท่าที่จำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "A digital signature supports non-repudiation by providing evidence linking a signer to a signed document.",
        "th": "สร้างหลักฐานสนับสนุนการยืนยันการกระทำ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.",
          "text_th": "ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Risk avoidance stops or does not start the activity that creates the risk. This does not match the concept asked about in this scenario.",
          "text_th": "หยุดกิจกรรมที่ก่อความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Privacy includes appropriate handling of personal information, including collecting only what is necessary. This does not match the concept asked about in this scenario.",
          "text_th": "จัดการข้อมูลส่วนบุคคลอย่างเหมาะสม รวมถึงเก็บเท่าที่จำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Non-repudiation provides evidence supporting attribution of an action, such as signing a document.",
        "th": "หลักฐานการลงนาม = Non-repudiation"
      }
    },
    "vocabulary": [
      {
        "en": "digital signature",
        "th": "ลายเซ็นดิจิทัล"
      },
      {
        "en": "prove",
        "th": "พิสูจน์"
      },
      {
        "en": "Non-repudiation",
        "th": "การไม่สามารถปฏิเสธการกระทำ"
      }
    ]
  },
  {
    "id": 589,
    "dom": 1,
    "question": "A digital retail company collects customer shipping addresses and payment details to fulfill online purchases. The retailer contracts a third-party cloud hosting provider to store the customer database and execute queries solely based on the retailer's written instructions. In the context of data privacy governance, which role does the cloud provider represent?",
    "options": [
      "Data Subject",
      "Data Controller",
      "Data Processor",
      "Data Protection Authority"
    ],
    "correct_idx": 2,
    "explanation": "A Data Processor is an entity that processes personal data on behalf of and under the direct instructions of the data controller. The cloud hosting provider stores and manages the data strictly according to the retailer's directions without determining the purpose or legal basis of the processing. The online retailer is the Data Controller because it determines the purposes and means of processing. The customers whose information is collected are the Data Subjects. A Data Protection Authority is an independent public regulatory body overseeing privacy laws.",
    "short_explanation_en": "A Data Processor processes personal information on behalf of and strictly according to the instructions of the Data Controller.",
    "question_th": "บริษัทค้าปลีกออนไลน์แห่งหนึ่งเก็บรวบรวมที่อยู่จัดส่งและข้อมูลการชำระเงินของลูกค้าเพื่อจัดส่งสินค้า โดยบริษัทได้ทำสัญญากับผู้ให้บริการคลาวด์ภายนอกเพื่อจัดเก็บฐานข้อมูลลูกค้าและประมวลผลคำสั่งตามคำสั่งเป็นลายลักษณ์อักษรของบริษัทค้าปลีกเท่านั้น ในบริบทของการกำกับดูแลความเป็นส่วนตัวของข้อมูล (Data Privacy) ผู้ให้บริการคลาวด์นี้ทำหน้าที่ในบทบาทใด?",
    "options_th": [
      "เจ้าของข้อมูลส่วนบุคคล (Data Subject)",
      "ผู้ควบคุมข้อมูลส่วนบุคคล (Data Controller)",
      "ผู้ประมวลผลข้อมูลส่วนบุคคล (Data Processor)",
      "องค์กรกำกับดูแลการคุ้มครองข้อมูลส่วนบุคคล (Data Protection Authority)"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: ผู้ประมวลผลข้อมูลส่วนบุคคล (Data Processor) คือบุคคลหรือนิติบุคคลที่ดำเนินการประมวลผลข้อมูลส่วนบุคคลในนามหรือตามคำสั่งของผู้ควบคุมข้อมูล ผู้ให้บริการคลาวด์ที่ทำหน้าที่เก็บและประมวลผลตามคำสั่งของบริษัทค้าปลีกจึงมีสถานะเป็น Data Processor\n- ข้อ A ไม่ถูกต้อง: Data Subject คือตัวลูกค้าซึ่งเป็นบุคคลธรรมดาที่เป็นเจ้าของข้อมูล\n- ข้อ B ไม่ถูกต้อง: Data Controller คือบริษัทค้าปลีกเอง เนื่องจากเป็นผู้กำหนดวัตถุประสงค์และวิธีการในการเก็บรวบรวมและใช้ข้อมูล\n- ข้อ D ไม่ถูกต้อง: Data Protection Authority คือหน่วยงานรัฐที่กำกับดูแลกฎหมายคุ้มครองข้อมูลส่วนบุคคล",
    "explanation_detail": {
      "correct": {
        "en": "The cloud provider is the Data Processor in the stated arrangement because it stores and processes personal data on the retailer’s instructions. The retailer determines the processing purpose; cloud hosting alone does not make the provider the controller.",
        "th": "ผู้ให้บริการคลาวด์เป็นผู้ประมวลผลข้อมูลส่วนบุคคล (Data Processor) ในความสัมพันธ์ตามโจทย์ เพราะจัดเก็บและประมวลผลข้อมูลตามคำสั่งของบริษัทค้าปลีก บริษัทค้าปลีกเป็นผู้กำหนดวัตถุประสงค์ การให้บริการโฮสต์บนคลาวด์เพียงอย่างเดียวไม่ได้ทำให้ผู้ให้บริการเป็นผู้ควบคุมข้อมูล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The Data Subjects are the individuals whose shipping and payment information is processed, rather than the hosting provider.",
          "text_th": "Data Subject คือบุคคลที่ข้อมูลการจัดส่งและการชำระเงินของตนถูกประมวลผล ไม่ใช่ผู้ให้บริการโฮสต์"
        },
        {
          "letter": "B",
          "text_en": "A Data Controller determines the purposes and means of processing. Here the retailer directs the processing, while the provider acts on its instructions.",
          "text_th": "Data Controller เป็นผู้กำหนดวัตถุประสงค์และวิธีการประมวลผล ในโจทย์บริษัทค้าปลีกเป็นผู้กำหนดการประมวลผล ส่วนผู้ให้บริการปฏิบัติตามคำสั่ง"
        },
        {
          "letter": "D",
          "text_en": "A Data Protection Authority supervises compliance with data-protection law. The provider is supplying a processing service, not acting as that regulator.",
          "text_th": "Data Protection Authority เป็นหน่วยงานกำกับการปฏิบัติตามกฎหมายคุ้มครองข้อมูล ผู้ให้บริการในโจทย์ให้บริการประมวลผล ไม่ได้ทำหน้าที่เป็นหน่วยงานกำกับดังกล่าว"
        }
      ]
    }
  },
  {
    "id": 1301,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company requires all employees to attend security awareness training. What type of control is this?",
    "options": [
      "Physical control",
      "Technical control",
      "Logical control",
      "Administrative control"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A physical control protects facilities or controls physical access. This does not match the concept asked about in this scenario.\nB. Incorrect: A technical control uses hardware or software to enforce security. This does not match the concept asked about in this scenario.\nC. Incorrect: A logical control operates through systems or software to restrict access. This does not match the concept asked about in this scenario.\nD. Correct: Requiring security awareness training is a management and personnel measure, so it is an administrative control.",
    "short_explanation_en": "Requiring security awareness training is a management and personnel measure, so it is an administrative control.",
    "question_th": "บริษัทกำหนดให้พนักงานทุกคนเข้ารับการอบรมความตระหนักด้านความปลอดภัย เป็นมาตรการควบคุมประเภทใด?",
    "options_th": [
      "มาตรการทางกายภาพ",
      "มาตรการทางเทคนิค",
      "มาตรการเชิงตรรกะ",
      "มาตรการทางการบริหาร"
    ],
    "explanation_th": "A. ผิด: ป้องกันหรือควบคุมการเข้าถึงทางกายภาพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ใช้เทคโนโลยีควบคุมความปลอดภัย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ควบคุมผ่านระบบหรือซอฟต์แวร์ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: ใช้กฎ นโยบาย หรือการอบรม ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Requiring security awareness training is a management and personnel measure, so it is an administrative control.",
        "th": "ใช้กฎ นโยบาย หรือการอบรม ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A physical control protects facilities or controls physical access. This does not match the concept asked about in this scenario.",
          "text_th": "ป้องกันหรือควบคุมการเข้าถึงทางกายภาพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "A technical control uses hardware or software to enforce security. This does not match the concept asked about in this scenario.",
          "text_th": "ใช้เทคโนโลยีควบคุมความปลอดภัย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "A logical control operates through systems or software to restrict access. This does not match the concept asked about in this scenario.",
          "text_th": "ควบคุมผ่านระบบหรือซอฟต์แวร์ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "An administrative control uses management measures such as policies, procedures, and training.",
        "th": "อบรม = Administrative"
      }
    },
    "vocabulary": [
      {
        "en": "awareness",
        "th": "ความตระหนัก"
      },
      {
        "en": "training",
        "th": "การอบรม"
      },
      {
        "en": "Administrative control",
        "th": "มาตรการทางการบริหาร"
      }
    ]
  },
  {
    "id": 1302,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which document explains the exact steps employees must follow to report a security incident?",
    "options": [
      "Framework",
      "Regulation",
      "Procedure",
      "Policy"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A framework organizes activities and objectives at a high level rather than listing exact operational steps. This does not match the concept asked about in this scenario.\nB. Incorrect: A regulation is a legally enforceable requirement issued by an authority. This does not match the concept asked about in this scenario.\nC. Correct: Exact incident reporting steps belong in a procedure.\nD. Incorrect: A policy states management direction and organizational rules. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Exact incident reporting steps belong in a procedure.",
    "question_th": "เอกสารใดอธิบายขั้นตอนที่พนักงานต้องปฏิบัติตามเพื่อรายงานเหตุการณ์ด้านความปลอดภัย?",
    "options_th": [
      "กรอบการดำเนินงาน",
      "ข้อบังคับทางกฎหมาย",
      "ขั้นตอนปฏิบัติงาน",
      "นโยบาย"
    ],
    "explanation_th": "A. ผิด: จัดโครงสร้างกิจกรรมและเป้าหมายในภาพรวม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ข้อกำหนดที่มีผลบังคับตามกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: ระบุขั้นตอนการทำงานโดยละเอียด ตรงกับสถานการณ์ในโจทย์\nD. ผิด: กำหนดทิศทางและกฎเกณฑ์ขององค์กร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Exact incident reporting steps belong in a procedure.",
        "th": "ระบุขั้นตอนการทำงานโดยละเอียด ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A framework organizes activities and objectives at a high level rather than listing exact operational steps. This does not match the concept asked about in this scenario.",
          "text_th": "จัดโครงสร้างกิจกรรมและเป้าหมายในภาพรวม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "A regulation is a legally enforceable requirement issued by an authority. This does not match the concept asked about in this scenario.",
          "text_th": "ข้อกำหนดที่มีผลบังคับตามกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "A policy states management direction and organizational rules. This does not match the concept asked about in this scenario.",
          "text_th": "กำหนดทิศทางและกฎเกณฑ์ขององค์กร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A procedure specifies the detailed steps for carrying out a task.",
        "th": "Step by step = Procedure"
      }
    },
    "vocabulary": [
      {
        "en": "exact steps",
        "th": "ขั้นตอนที่ชัดเจน"
      },
      {
        "en": "incident",
        "th": "เหตุการณ์"
      },
      {
        "en": "Procedure",
        "th": "ขั้นตอนปฏิบัติงาน"
      }
    ]
  },
  {
    "id": 1303,
    "dom": 1,
    "difficulty": "easy",
    "question": "Management decides that a low-level risk is acceptable and documents its decision. Which risk treatment is this?",
    "options": [
      "Risk acceptance",
      "Risk avoidance",
      "Risk transfer",
      "Risk mitigation"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Management has explicitly decided to retain the low-level risk and recorded that decision, which is acceptance.\nB. Incorrect: Risk avoidance stops or does not start the activity that creates the risk. This does not match the concept asked about in this scenario.\nC. Incorrect: Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.\nD. Incorrect: Risk mitigation uses controls to reduce the likelihood or impact of a risk. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Management has explicitly decided to retain the low-level risk and recorded that decision, which is acceptance.",
    "question_th": "ผู้บริหารตัดสินใจว่าความเสี่ยงระดับต่ำสามารถยอมรับได้และบันทึกการตัดสินใจ เป็นการจัดการความเสี่ยงแบบใด?",
    "options_th": [
      "การยอมรับความเสี่ยง",
      "การหลีกเลี่ยงความเสี่ยง",
      "การถ่ายโอนความเสี่ยง",
      "การลดความเสี่ยง"
    ],
    "explanation_th": "A. ถูก: ตัดสินใจรับความเสี่ยงไว้ ตรงกับสถานการณ์ในโจทย์\nB. ผิด: หยุดกิจกรรมที่ก่อความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: ลดโอกาสหรือผลกระทบด้วยมาตรการ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Management has explicitly decided to retain the low-level risk and recorded that decision, which is acceptance.",
        "th": "ตัดสินใจรับความเสี่ยงไว้ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk avoidance stops or does not start the activity that creates the risk. This does not match the concept asked about in this scenario.",
          "text_th": "หยุดกิจกรรมที่ก่อความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.",
          "text_th": "ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Risk mitigation uses controls to reduce the likelihood or impact of a risk. This does not match the concept asked about in this scenario.",
          "text_th": "ลดโอกาสหรือผลกระทบด้วยมาตรการ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Risk acceptance is an informed decision to retain a risk.",
        "th": "ยอมรับ = Accept"
      }
    },
    "vocabulary": [
      {
        "en": "acceptable",
        "th": "ยอมรับได้"
      },
      {
        "en": "decision",
        "th": "การตัดสินใจ"
      },
      {
        "en": "Risk acceptance",
        "th": "การยอมรับความเสี่ยง"
      }
    ]
  },
  {
    "id": 1103,
    "dom": 1,
    "question": "A company stops offering a risky online service entirely. Which risk response is used?",
    "options": [
      "Mitigate",
      "Transfer",
      "Avoid",
      "Accept"
    ],
    "correct_idx": 2,
    "explanation": "Avoidance stops the activity that creates the risk. Ending the risky service is an example of this response.\n- A: Mitigation reduces risk while the activity continues; the service is stopped here.\n- B: Transfer shifts a defined exposure to another party rather than ending the activity.\n- D: Acceptance retains the activity and its risk rather than discontinuing it.",
    "short_explanation_en": "Avoidance stops the activity that creates the risk. Ending the risky service is an example of this response.",
    "question_th": "บริษัทยุติการให้บริการออนไลน์ที่มีความเสี่ยงทั้งหมด ใช้การตอบสนองความเสี่ยงแบบใด?",
    "options_th": [
      "ลดความเสี่ยง (Mitigate)",
      "ถ่ายโอน (Transfer)",
      "หลีกเลี่ยง (Avoid)",
      "ยอมรับ (Accept)"
    ],
    "explanation_th": "ยุติกิจกรรมที่สร้างความเสี่ยงคือ Avoidance\n- A: การลดความเสี่ยงใช้มาตรการขณะยังดำเนินกิจกรรม แต่โจทย์ยุติบริการแล้ว\n- B: การถ่ายโอนส่งต่อความเสี่ยงบางส่วนให้อีกฝ่าย ไม่ใช่หยุดกิจกรรม\n- D: การยอมรับยังคงกิจกรรมและรับความเสี่ยงไว้ ไม่ใช่เลิกทำกิจกรรมนั้น",
    "explanation_detail": {
      "correct": {
        "en": "Avoidance stops the activity that creates the risk. Ending the risky service is an example of this response.",
        "th": "ยุติกิจกรรมที่สร้างความเสี่ยงคือ Avoidance"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Mitigation reduces risk while the activity continues; the service is stopped here.",
          "text_th": "การลดความเสี่ยงใช้มาตรการขณะยังดำเนินกิจกรรม แต่โจทย์ยุติบริการแล้ว"
        },
        {
          "letter": "B",
          "text_en": "Transfer shifts a defined exposure to another party rather than ending the activity.",
          "text_th": "การถ่ายโอนส่งต่อความเสี่ยงบางส่วนให้อีกฝ่าย ไม่ใช่หยุดกิจกรรม"
        },
        {
          "letter": "D",
          "text_en": "Acceptance retains the activity and its risk rather than discontinuing it.",
          "text_th": "การยอมรับยังคงกิจกรรมและรับความเสี่ยงไว้ ไม่ใช่เลิกทำกิจกรรมนั้น"
        }
      ]
    }
  },
  {
    "id": 1304,
    "dom": 1,
    "difficulty": "easy",
    "question": "A security administrator refuses to use privileged access for personal reasons. Which ISC2 canon does this best demonstrate?",
    "options": [
      "Canon 4",
      "Canon 3",
      "Canon 1",
      "Canon 2"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Canon 4 concerns advancing and protecting the profession. This does not match the concept asked about in this scenario.\nB. Incorrect: Canon 3 concerns providing diligent and competent service to principals. This does not match the concept asked about in this scenario.\nC. Incorrect: Canon 1 concerns protecting society, the common good, public trust, and infrastructure. This does not match the concept asked about in this scenario.\nD. Correct: Refusing to misuse privileged access reflects the honest and responsible conduct required by Canon 2.",
    "short_explanation_en": "Refusing to misuse privileged access reflects the honest and responsible conduct required by Canon 2.",
    "question_th": "ผู้ดูแลระบบปฏิเสธการใช้สิทธิ์ระดับสูงเพื่อเหตุผลส่วนตัว แสดงถึงหลักจรรยาบรรณ ISC2 ข้อใดมากที่สุด?",
    "options_th": [
      "หลักข้อที่ 4",
      "หลักข้อที่ 3",
      "หลักข้อที่ 1",
      "หลักข้อที่ 2"
    ],
    "explanation_th": "A. ผิด: พัฒนาและปกป้องวิชาชีพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ให้บริการแก่ผู้ว่าจ้างอย่างขยันและมีความสามารถ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: ประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Refusing to misuse privileged access reflects the honest and responsible conduct required by Canon 2.",
        "th": "ประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Canon 4 concerns advancing and protecting the profession. This does not match the concept asked about in this scenario.",
          "text_th": "พัฒนาและปกป้องวิชาชีพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Canon 3 concerns providing diligent and competent service to principals. This does not match the concept asked about in this scenario.",
          "text_th": "ให้บริการแก่ผู้ว่าจ้างอย่างขยันและมีความสามารถ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Canon 1 concerns protecting society, the common good, public trust, and infrastructure. This does not match the concept asked about in this scenario.",
          "text_th": "ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Canon 2 concerns acting honorably, honestly, justly, responsibly, and legally.",
        "th": "Canon 2 ซื่อสัตย์และรับผิดชอบ"
      }
    },
    "vocabulary": [
      {
        "en": "privileged access",
        "th": "สิทธิ์ระดับสูง"
      },
      {
        "en": "refuses",
        "th": "ปฏิเสธ"
      },
      {
        "en": "Canon 2",
        "th": "หลักข้อที่ 2"
      }
    ]
  },
  {
    "id": 1305,
    "dom": 1,
    "difficulty": "easy",
    "question": "A system keeps records of user logins and file access. Which AAA component is this?",
    "options": [
      "Authorization",
      "Accounting",
      "Authentication",
      "Identification"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Authorization determines the actions and resources a user is permitted to access. This does not match the concept asked about in this scenario.\nB. Correct: Recording logins and file access is the accounting component of AAA.\nC. Incorrect: Authentication verifies a claimed identity. This does not match the concept asked about in this scenario.\nD. Incorrect: Identification is claiming an identity, for example by supplying a username. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Recording logins and file access is the accounting component of AAA.",
    "question_th": "ระบบเก็บบันทึกการเข้าสู่ระบบและการเข้าถึงไฟล์ของผู้ใช้ เป็นองค์ประกอบใดของ AAA?",
    "options_th": [
      "การกำหนดสิทธิ์",
      "การบันทึกกิจกรรม",
      "การพิสูจน์ตัวตน",
      "การระบุตัวตน"
    ],
    "explanation_th": "A. ผิด: กำหนดว่าผู้ใช้ทำอะไรได้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ตรงกับสถานการณ์ในโจทย์\nC. ผิด: ตรวจสอบว่าผู้ใช้เป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: กล่าวอ้างหรือระบุว่าตนเป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Recording logins and file access is the accounting component of AAA.",
        "th": "บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authorization determines the actions and resources a user is permitted to access. This does not match the concept asked about in this scenario.",
          "text_th": "กำหนดว่าผู้ใช้ทำอะไรได้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Authentication verifies a claimed identity. This does not match the concept asked about in this scenario.",
          "text_th": "ตรวจสอบว่าผู้ใช้เป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Identification is claiming an identity, for example by supplying a username. This does not match the concept asked about in this scenario.",
          "text_th": "กล่าวอ้างหรือระบุว่าตนเป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Accounting records user activity so it can be reviewed and attributed later.",
        "th": "Accounting = บันทึกกิจกรรม"
      }
    },
    "vocabulary": [
      {
        "en": "records",
        "th": "บันทึก"
      },
      {
        "en": "file access",
        "th": "การเข้าถึงไฟล์"
      },
      {
        "en": "Accounting",
        "th": "การบันทึกกิจกรรม"
      }
    ]
  },
  {
    "id": 597,
    "dom": 1,
    "question": "Which of the following BEST describes the core role and primary objective of cybersecurity governance within an enterprise?",
    "options": [
      "Providing strategic leadership, organizational oversight, and accountability to ensure security objectives support business goals and regulatory requirements",
      "Executing day-to-day administrative tasks, such as creating user accounts and inspecting endpoint antivirus definition updates",
      "Providing an absolute guarantee that the organization will never suffer a data breach or operational outage",
      "Configuring boundary network firewalls and writing automated intrusion detection rules"
    ],
    "correct_idx": 0,
    "explanation": "Governance is the strategic framework of rules, relationships, and oversight that directs and controls how an organization manages risk, ensures accountability, complies with legal requirements, and aligns information security with overall business goals. Operational activities—such as configuring firewalls, managing user accounts, or updating antivirus definitions—are tactical and operational security administration, not governance. Governance cannot guarantee the complete absence of incidents.",
    "short_explanation_en": "Cybersecurity governance provides strategic oversight, direction, and accountability aligned with business objectives.",
    "question_th": "ข้อใดอธิบายบทบาทหลักและวัตถุประสงค์ที่แท้จริงของการกำกับดูแลความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity Governance) ในองค์กรได้ดีที่สุด?",
    "options_th": [
      "การกำหนดทิศทางเชิงกลยุทธ์ การกำกับดูแล และความรับผิดชอบเพื่อให้แน่ใจว่างานความมั่นคงปลอดภัยสอดคล้องกับเป้าหมายทางธุรกิจและกฎหมาย",
      "การปฏิบัติงานดูแลระบบประจำวัน เช่น การสร้างบัญชีผู้ใช้งานและการตรวจสอบการอัปเดตแอนติไวรัสของเครื่องลูกข่าย",
      "การให้การรับประกันแบบเบ็ดเสร็จเด็ดขาดว่าองค์กรจะไม่มีวันถูกเจาะระบบหรือเกิดเหตุการณ์ระบบล่มอย่างแน่นอน",
      "การกำหนดค่าคอนฟิกไฟร์วอลล์ที่ขอบเขตเครือข่ายและการเขียนกฎของระบบตรวจจับการบุกรุก"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การกำกับดูแล (Governance) คือโครงสร้างระดับกลยุทธ์ การกำหนดทิศทาง การกำกับดูแลความรับผิดชอบ (Accountability) และการตรวจสอบ เพื่อให้มั่นใจว่าการบริหารจัดการความมั่นคงปลอดภัยสอดคล้องกับเป้าหมายทางธุรกิจ กฎหมาย และระดับความเสี่ยงขององค์กร\n- ข้อ B ไม่ถูกต้อง: การสร้าง user และอัปเดตโปรแกรมเป็นงานระดับปฏิบัติการ (Operational task) ไม่ใช่การกำกับดูแล\n- ข้อ C ไม่ถูกต้อง: Governance ไม่สามารถรับประกันได้ว่าจะไม่มีเหตุการณ์ถูกโจมตีเกิดขึ้น 100%\n- ข้อ D ไม่ถูกต้อง: การตั้งค่าไฟร์วอลล์เป็นงานเชิงเทคนิคและการปฏิบัติการ (Technical/Operational control)",
    "explanation_detail": {
      "correct": {
        "en": "Governance is the strategic framework of rules, relationships, and oversight that directs and controls how an organization manages risk, ensures accountability, complies with legal requirements, and aligns information security with overall business goals.",
        "th": "Governance (การกำกับดูแล) คือกรอบการทำงานเชิงกลยุทธ์ กฎเกณฑ์ และการกำกับดูแลจากฝ่ายบริหาร เพื่อให้มั่นใจว่าการบริหารจัดการความมั่นคงปลอดภัยสอดคล้องกับเป้าหมายทางธุรกิจ มีความรับผิดชอบ และปฏิบัติตามกฎหมาย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Operational activities—such as configuring firewalls, managing user accounts, or updating antivirus definitions—are tactical and operational security administration, not governance.",
          "text_th": "การคอนฟิกไฟร์วอลล์และจัดการบัญชีผู้ใช้เป็นงานระดับปฏิบัติการ (Security Administration) ไม่ใช่ Governance"
        },
        {
          "letter": "C",
          "text_en": "Governance directs and oversees risk management; it cannot guarantee that a breach or outage will never occur.",
          "text_th": "Governance กำหนดทิศทางและกำกับการบริหารความเสี่ยง แต่ไม่สามารถรับประกันว่าจะไม่มีการละเมิดข้อมูลหรือระบบหยุดทำงานเลย"
        },
        {
          "letter": "D",
          "text_en": "Configuring firewalls and writing detection rules implement technical controls. These activities support governance decisions but are not the enterprise-level direction and oversight asked about.",
          "text_th": "การตั้งค่าไฟร์วอลล์และเขียนกฎตรวจจับเป็นการนำมาตรการทางเทคนิคไปใช้ งานเหล่านี้สนับสนุนการตัดสินใจด้าน Governance แต่ไม่ใช่การกำหนดทิศทางและกำกับดูแลระดับองค์กรที่โจทย์ถาม"
        }
      ]
    }
  },
  {
    "id": 1306,
    "dom": 1,
    "difficulty": "easy",
    "question": "An attacker changes the amount in a financial transaction without permission. Which security principle has been violated?",
    "options": [
      "Availability",
      "Confidentiality",
      "Integrity",
      "Authentication"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.\nB. Incorrect: Confidentiality protects information against unauthorized disclosure. This does not match the concept asked about in this scenario.\nC. Correct: Changing a transaction amount without permission violates the integrity of the information.\nD. Incorrect: Authentication verifies a claimed identity. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Changing a transaction amount without permission violates the integrity of the information.",
    "question_th": "ผู้โจมตีเปลี่ยนแปลงจำนวนเงินในธุรกรรมทางการเงินโดยไม่ได้รับอนุญาต เป็นการละเมิดหลักการใด?",
    "options_th": [
      "ความพร้อมใช้งาน",
      "การรักษาความลับ",
      "ความถูกต้องสมบูรณ์",
      "การพิสูจน์ตัวตน"
    ],
    "explanation_th": "A. ผิด: ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: ป้องกันการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต ตรงกับสถานการณ์ในโจทย์\nD. ผิด: ตรวจสอบว่าผู้ใช้เป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Changing a transaction amount without permission violates the integrity of the information.",
        "th": "ป้องกันการแก้ไขข้อมูลโดยไม่ได้รับอนุญาต ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.",
          "text_th": "ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Confidentiality protects information against unauthorized disclosure. This does not match the concept asked about in this scenario.",
          "text_th": "ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Authentication verifies a claimed identity. This does not match the concept asked about in this scenario.",
          "text_th": "ตรวจสอบว่าผู้ใช้เป็นใคร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Integrity protects information against unauthorized modification.",
        "th": "ข้อมูลถูกแก้ = Integrity"
      }
    },
    "vocabulary": [
      {
        "en": "transaction",
        "th": "ธุรกรรม"
      },
      {
        "en": "violated",
        "th": "ถูกละเมิด"
      },
      {
        "en": "Integrity",
        "th": "ความถูกต้องสมบูรณ์"
      }
    ]
  },
  {
    "id": 1307,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which organization develops standards for Internet communication protocols?",
    "options": [
      "IETF",
      "NIST",
      "ISO",
      "ISC2"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The IETF is the organization associated with developing Internet communication protocol standards.\nB. Incorrect: NIST is a U.S. government agency that publishes standards and cybersecurity guidance. This does not match the concept asked about in this scenario.\nC. Incorrect: ISO develops international standards and is not a U.S. government agency. This does not match the concept asked about in this scenario.\nD. Incorrect: ISC2 is a cybersecurity professional certification organization, rather than the body developing Internet protocol standards. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "The IETF is the organization associated with developing Internet communication protocol standards.",
    "question_th": "องค์กรใดพัฒนามาตรฐานโปรโตคอลการสื่อสารผ่านอินเทอร์เน็ต?",
    "options_th": [
      "คณะทำงานวิศวกรรมอินเทอร์เน็ต",
      "สถาบันมาตรฐานและเทคโนโลยีแห่งชาติสหรัฐฯ",
      "องค์การระหว่างประเทศว่าด้วยการมาตรฐาน",
      "องค์กรรับรองวิชาชีพด้านความมั่นคงปลอดภัยไซเบอร์"
    ],
    "explanation_th": "A. ถูก: พัฒนามาตรฐานโปรโตคอลอินเทอร์เน็ต ตรงกับสถานการณ์ในโจทย์\nB. ผิด: หน่วยงานรัฐบาลสหรัฐฯ ที่เผยแพร่มาตรฐานและแนวทาง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: พัฒนามาตรฐานสากล ไม่ใช่หน่วยงานรัฐบาลสหรัฐฯ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: มุ่งรับรองและพัฒนาวิชาชีพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The IETF is the organization associated with developing Internet communication protocol standards.",
        "th": "พัฒนามาตรฐานโปรโตคอลอินเทอร์เน็ต ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "NIST is a U.S. government agency that publishes standards and cybersecurity guidance. This does not match the concept asked about in this scenario.",
          "text_th": "หน่วยงานรัฐบาลสหรัฐฯ ที่เผยแพร่มาตรฐานและแนวทาง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "ISO develops international standards and is not a U.S. government agency. This does not match the concept asked about in this scenario.",
          "text_th": "พัฒนามาตรฐานสากล ไม่ใช่หน่วยงานรัฐบาลสหรัฐฯ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "ISC2 is a cybersecurity professional certification organization, rather than the body developing Internet protocol standards. This does not match the concept asked about in this scenario.",
          "text_th": "มุ่งรับรองและพัฒนาวิชาชีพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "The IETF develops standards for Internet communication protocols.",
        "th": "IETF = Internet"
      }
    },
    "vocabulary": [
      {
        "en": "protocol",
        "th": "โปรโตคอล"
      },
      {
        "en": "develops",
        "th": "พัฒนา"
      },
      {
        "en": "IETF",
        "th": "คณะทำงานวิศวกรรมอินเทอร์เน็ต"
      }
    ]
  },
  {
    "id": 1308,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company applies a security patch after learning about a serious vulnerability. What does this demonstrate?",
    "options": [
      "Due diligence",
      "Risk acceptance",
      "Accounting",
      "Due care"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Due diligence involves investigating and evaluating relevant information to make and maintain informed security decisions. This does not match the concept asked about in this scenario.\nB. Incorrect: Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.\nC. Incorrect: Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.\nD. Correct: Applying the patch is reasonable protective action, demonstrating due care.",
    "short_explanation_en": "Applying the patch is reasonable protective action, demonstrating due care.",
    "question_th": "บริษัทติดตั้งแพตช์ความปลอดภัยหลังทราบว่ามีช่องโหว่ร้ายแรง แสดงถึงแนวคิดใด?",
    "options_th": [
      "การตรวจสอบอย่างรอบคอบ",
      "การยอมรับความเสี่ยง",
      "การบันทึกกิจกรรม",
      "การดำเนินการด้วยความระมัดระวังที่เหมาะสม"
    ],
    "explanation_th": "A. ผิด: ตรวจสอบและประเมินข้อมูลก่อนตัดสินใจและอย่างต่อเนื่อง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: ลงมือใช้มาตรการป้องกันที่สมเหตุสมผล ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Applying the patch is reasonable protective action, demonstrating due care.",
        "th": "ลงมือใช้มาตรการป้องกันที่สมเหตุสมผล ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Due diligence involves investigating and evaluating relevant information to make and maintain informed security decisions. This does not match the concept asked about in this scenario.",
          "text_th": "ตรวจสอบและประเมินข้อมูลก่อนตัดสินใจและอย่างต่อเนื่อง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Risk acceptance is an informed decision to retain a risk. This does not match the concept asked about in this scenario.",
          "text_th": "ตัดสินใจรับความเสี่ยงไว้ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
          "text_th": "บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Due care means taking reasonable protective action appropriate to the circumstances.",
        "th": "ลงมือป้องกัน = Care"
      }
    },
    "vocabulary": [
      {
        "en": "patch",
        "th": "แพตช์"
      },
      {
        "en": "serious",
        "th": "ร้ายแรง"
      },
      {
        "en": "Due care",
        "th": "การดำเนินการด้วยความระมัดระวังที่เหมาะสม"
      }
    ]
  },
  {
    "id": 1273,
    "dom": 1,
    "question": "An employee enters a username and then provides a fingerprint to prove their identity. What is the purpose of the fingerprint?",
    "options": [
      "Accounting",
      "Authorization",
      "Risk assessment",
      "Authentication"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Accounting records activity, such as login events; the fingerprint's stated purpose is proving identity.\nB. Incorrect: Authorization decides which resources or actions the employee may access, rather than verifying the claimed identity.\nC. Incorrect: Risk assessment analyzes risk, including likelihood and impact; matching a fingerprint is an identity check.\nD. Correct: Authentication verifies the employee's claimed identity; the fingerprint is biometric evidence, commonly classified as something you are.",
    "short_explanation_en": "Authentication verifies the employee's claimed identity; the fingerprint is biometric evidence, commonly classified as something you are.",
    "question_th": "พนักงานกรอกชื่อผู้ใช้แล้วใช้ลายนิ้วมือเพื่อพิสูจน์ตัวตน ลายนิ้วมือมีวัตถุประสงค์อะไร?",
    "options_th": [
      "การบันทึกกิจกรรม",
      "การกำหนดสิทธิ์",
      "การประเมินความเสี่ยง",
      "การพิสูจน์ตัวตน"
    ],
    "explanation_th": "A. ผิด — Accounting บันทึกกิจกรรม เช่น เหตุการณ์เข้าสู่ระบบ แต่โจทย์ระบุว่าใช้ลายนิ้วมือเพื่อพิสูจน์ตัวตน\nB. ผิด — Authorization ตัดสินว่าพนักงานเข้าถึงทรัพยากรหรือทำสิ่งใดได้ ไม่ใช่พิสูจน์ตัวตนที่อ้าง\nC. ผิด — การประเมินความเสี่ยงวิเคราะห์ความเสี่ยง รวมถึงโอกาสเกิดและผลกระทบ ส่วนการตรวจลายนิ้วมือเป็นการตรวจตัวตน\nD. ถูก — Authentication พิสูจน์ตัวตนที่พนักงานอ้าง ลายนิ้วมือเป็นหลักฐานชีวมิติซึ่งจัดเป็นปัจจัยประเภทสิ่งที่คุณเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Authentication verifies the employee's claimed identity; the fingerprint is biometric evidence, commonly classified as something you are.",
        "th": "Authentication พิสูจน์ตัวตนที่พนักงานอ้าง ลายนิ้วมือเป็นหลักฐานชีวมิติซึ่งจัดเป็นปัจจัยประเภทสิ่งที่คุณเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Accounting records activity, such as login events; the fingerprint's stated purpose is proving identity.",
          "text_th": "Accounting บันทึกกิจกรรม เช่น เหตุการณ์เข้าสู่ระบบ แต่โจทย์ระบุว่าใช้ลายนิ้วมือเพื่อพิสูจน์ตัวตน"
        },
        {
          "letter": "B",
          "text_en": "Authorization decides which resources or actions the employee may access, rather than verifying the claimed identity.",
          "text_th": "Authorization ตัดสินว่าพนักงานเข้าถึงทรัพยากรหรือทำสิ่งใดได้ ไม่ใช่พิสูจน์ตัวตนที่อ้าง"
        },
        {
          "letter": "C",
          "text_en": "Risk assessment analyzes risk, including likelihood and impact; matching a fingerprint is an identity check.",
          "text_th": "การประเมินความเสี่ยงวิเคราะห์ความเสี่ยง รวมถึงโอกาสเกิดและผลกระทบ ส่วนการตรวจลายนิ้วมือเป็นการตรวจตัวตน"
        }
      ],
      "exam_tip": {
        "en": "Identify the purpose of the evidence: proving an identity is authentication; checking permissions is authorization.",
        "th": "พิจารณาว่าใช้หลักฐานเพื่ออะไร การพิสูจน์ตัวตนคือ authentication ส่วนการตรวจสิทธิ์คือ authorization"
      }
    }
  },
  {
    "id": 1309,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company's customer database is valuable and needs protection. What is the database considered?",
    "options": [
      "Threat",
      "Asset",
      "Vulnerability",
      "Risk treatment"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A threat is a potential cause of harm that may exploit a weakness. This does not match the concept asked about in this scenario.\nB. Correct: The valuable customer database is the asset that requires protection.\nC. Incorrect: A vulnerability is a weakness that a threat may exploit. This does not match the concept asked about in this scenario.\nD. Incorrect: Risk treatment is the selection and application of a response to risk. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "The valuable customer database is the asset that requires protection.",
    "question_th": "ฐานข้อมูลลูกค้าของบริษัทมีคุณค่าและจำเป็นต้องได้รับการปกป้อง ฐานข้อมูลนี้ถือเป็นอะไร?",
    "options_th": [
      "ภัยคุกคาม",
      "ทรัพย์สิน",
      "ช่องโหว่",
      "การจัดการความเสี่ยง"
    ],
    "explanation_th": "A. ผิด: สิ่งที่อาจก่อความเสียหาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: สิ่งที่มีคุณค่าและต้องปกป้อง ตรงกับสถานการณ์ในโจทย์\nC. ผิด: จุดอ่อนที่ภัยคุกคามอาจใช้ประโยชน์ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: กระบวนการเลือกวิธีรับมือความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The valuable customer database is the asset that requires protection.",
        "th": "สิ่งที่มีคุณค่าและต้องปกป้อง ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A threat is a potential cause of harm that may exploit a weakness. This does not match the concept asked about in this scenario.",
          "text_th": "สิ่งที่อาจก่อความเสียหาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "A vulnerability is a weakness that a threat may exploit. This does not match the concept asked about in this scenario.",
          "text_th": "จุดอ่อนที่ภัยคุกคามอาจใช้ประโยชน์ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Risk treatment is the selection and application of a response to risk. This does not match the concept asked about in this scenario.",
          "text_th": "กระบวนการเลือกวิธีรับมือความเสี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "An asset is something valuable that needs protection.",
        "th": "มีคุณค่า = Asset"
      }
    },
    "vocabulary": [
      {
        "en": "valuable",
        "th": "มีคุณค่า"
      },
      {
        "en": "database",
        "th": "ฐานข้อมูล"
      },
      {
        "en": "Asset",
        "th": "ทรัพย์สิน"
      }
    ]
  },
  {
    "id": 1310,
    "dom": 1,
    "difficulty": "easy",
    "question": "An organization collects only the personal information necessary to provide its services. Which concept is most directly supported?",
    "options": [
      "Privacy",
      "Availability",
      "Accounting",
      "Risk transfer"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Collecting only necessary personal information applies data minimization and directly supports privacy.\nB. Incorrect: Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.\nC. Incorrect: Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.\nD. Incorrect: Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Collecting only necessary personal information applies data minimization and directly supports privacy.",
    "question_th": "องค์กรเก็บรวบรวมเฉพาะข้อมูลส่วนบุคคลที่จำเป็นต่อการให้บริการ เป็นการสนับสนุนแนวคิดใดโดยตรงที่สุด?",
    "options_th": [
      "ความเป็นส่วนตัว",
      "ความพร้อมใช้งาน",
      "การบันทึกกิจกรรม",
      "การถ่ายโอนความเสี่ยง"
    ],
    "explanation_th": "A. ถูก: จัดการข้อมูลส่วนบุคคลอย่างเหมาะสม รวมถึงเก็บเท่าที่จำเป็น ตรงกับสถานการณ์ในโจทย์\nB. ผิด: ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Collecting only necessary personal information applies data minimization and directly supports privacy.",
        "th": "จัดการข้อมูลส่วนบุคคลอย่างเหมาะสม รวมถึงเก็บเท่าที่จำเป็น ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Availability keeps systems and information accessible when needed. This does not match the concept asked about in this scenario.",
          "text_th": "ทำให้ระบบพร้อมใช้งานเมื่อจำเป็น ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Accounting records user activity so it can be reviewed and attributed later. This does not match the concept asked about in this scenario.",
          "text_th": "บันทึกการใช้งานเพื่อการตรวจสอบย้อนหลัง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Risk transfer shifts some financial consequences or responsibility to a third party; it does not eliminate all accountability. This does not match the concept asked about in this scenario.",
          "text_th": "ถ่ายโอนผลกระทบบางส่วนให้บุคคลที่สาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Privacy includes appropriate handling of personal information, including collecting only what is necessary.",
        "th": "เก็บเท่าที่จำเป็น = Privacy"
      }
    },
    "vocabulary": [
      {
        "en": "collects",
        "th": "เก็บรวบรวม"
      },
      {
        "en": "necessary",
        "th": "จำเป็น"
      },
      {
        "en": "Privacy",
        "th": "ความเป็นส่วนตัว"
      }
    ]
  },
  {
    "id": 1272,
    "dom": 1,
    "question": "Which framework is specifically designed to help organizations understand and manage cybersecurity risk?",
    "options": [
      "HIPAA",
      "NIST Cybersecurity Framework",
      "GDPR",
      "Acceptable Use Policy"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: HIPAA is U.S. legislation associated with health information protections, not the named cybersecurity risk framework.\nB. Correct: The NIST Cybersecurity Framework organizes cybersecurity outcomes to help organizations understand, assess, prioritize, and communicate risk.\nC. Incorrect: GDPR is an EU data protection regulation, rather than a framework for organizing cybersecurity risk outcomes.\nD. Incorrect: An acceptable use policy defines permitted and prohibited use of organizational resources, rather than providing a broad cybersecurity framework.",
    "short_explanation_en": "The NIST Cybersecurity Framework organizes cybersecurity outcomes to help organizations understand, assess, prioritize, and communicate risk.",
    "question_th": "กรอบการดำเนินงานใดได้รับการออกแบบโดยเฉพาะเพื่อช่วยให้องค์กรเข้าใจและบริหารความเสี่ยงด้านความมั่นคงปลอดภัยไซเบอร์?",
    "options_th": [
      "กฎหมายคุ้มครองข้อมูลสุขภาพของสหรัฐฯ (HIPAA)",
      "กรอบความมั่นคงปลอดภัยไซเบอร์ของ NIST",
      "กฎระเบียบคุ้มครองข้อมูลส่วนบุคคลของสหภาพยุโรป (GDPR)",
      "นโยบายการใช้งานที่ยอมรับได้"
    ],
    "explanation_th": "A. ผิด — HIPAA เป็นกฎหมายสหรัฐฯ ที่เกี่ยวข้องกับการคุ้มครองข้อมูลสุขภาพ ไม่ใช่กรอบการบริหารความเสี่ยงไซเบอร์ที่ถาม\nB. ถูก — กรอบความมั่นคงปลอดภัยไซเบอร์ของ NIST จัดระเบียบผลลัพธ์เพื่อช่วยให้องค์กรเข้าใจ ประเมิน จัดลำดับความสำคัญ และสื่อสารความเสี่ยง\nC. ผิด — GDPR เป็นกฎระเบียบคุ้มครองข้อมูลส่วนบุคคลของสหภาพยุโรป ไม่ใช่กรอบจัดระเบียบผลลัพธ์การบริหารความเสี่ยงไซเบอร์\nD. ผิด — นโยบายการใช้งานที่ยอมรับได้กำหนดการใช้ทรัพยากรองค์กรที่อนุญาตและห้าม ไม่ใช่กรอบด้านไซเบอร์ในภาพรวม",
    "explanation_detail": {
      "correct": {
        "en": "The NIST Cybersecurity Framework organizes cybersecurity outcomes to help organizations understand, assess, prioritize, and communicate risk.",
        "th": "กรอบความมั่นคงปลอดภัยไซเบอร์ของ NIST จัดระเบียบผลลัพธ์เพื่อช่วยให้องค์กรเข้าใจ ประเมิน จัดลำดับความสำคัญ และสื่อสารความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "HIPAA is U.S. legislation associated with health information protections, not the named cybersecurity risk framework.",
          "text_th": "HIPAA เป็นกฎหมายสหรัฐฯ ที่เกี่ยวข้องกับการคุ้มครองข้อมูลสุขภาพ ไม่ใช่กรอบการบริหารความเสี่ยงไซเบอร์ที่ถาม"
        },
        {
          "letter": "C",
          "text_en": "GDPR is an EU data protection regulation, rather than a framework for organizing cybersecurity risk outcomes.",
          "text_th": "GDPR เป็นกฎระเบียบคุ้มครองข้อมูลส่วนบุคคลของสหภาพยุโรป ไม่ใช่กรอบจัดระเบียบผลลัพธ์การบริหารความเสี่ยงไซเบอร์"
        },
        {
          "letter": "D",
          "text_en": "An acceptable use policy defines permitted and prohibited use of organizational resources, rather than providing a broad cybersecurity framework.",
          "text_th": "นโยบายการใช้งานที่ยอมรับได้กำหนดการใช้ทรัพยากรองค์กรที่อนุญาตและห้าม ไม่ใช่กรอบด้านไซเบอร์ในภาพรวม"
        }
      ],
      "exam_tip": {
        "en": "Distinguish an outcome-based cybersecurity framework from legislation, regulations, and an organization's use policy.",
        "th": "แยกกรอบด้านไซเบอร์ที่มุ่งผลลัพธ์ออกจากกฎหมาย กฎระเบียบ และนโยบายการใช้ทรัพยากรขององค์กร"
      }
    }
  },
  {
    "id": 1311,
    "dom": 1,
    "difficulty": "easy",
    "question": "A firewall automatically blocks unauthorized network connections. What type of control is this?",
    "options": [
      "Physical control",
      "Administrative control",
      "Technical control",
      "Personnel control"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A physical control protects facilities or controls physical access. This does not match the concept asked about in this scenario.\nB. Incorrect: An administrative control uses management measures such as policies, procedures, and training. This does not match the concept asked about in this scenario.\nC. Correct: The firewall enforces security through technology, so it is a technical control.\nD. Incorrect: A personnel control concerns people and personnel security measures rather than automated network filtering. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "The firewall enforces security through technology, so it is a technical control.",
    "question_th": "ไฟร์วอลล์ปิดกั้นการเชื่อมต่อเครือข่ายที่ไม่ได้รับอนุญาตโดยอัตโนมัติ เป็นมาตรการควบคุมประเภทใด?",
    "options_th": [
      "มาตรการทางกายภาพ",
      "มาตรการทางการบริหาร",
      "มาตรการทางเทคนิค",
      "มาตรการด้านบุคลากร"
    ],
    "explanation_th": "A. ผิด: ป้องกันหรือควบคุมการเข้าถึงทางกายภาพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ใช้กฎ นโยบาย หรือการอบรม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: ใช้เทคโนโลยีควบคุมความปลอดภัย ตรงกับสถานการณ์ในโจทย์\nD. ผิด: มุ่งจัดการความเสี่ยงเกี่ยวกับบุคลากร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The firewall enforces security through technology, so it is a technical control.",
        "th": "ใช้เทคโนโลยีควบคุมความปลอดภัย ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A physical control protects facilities or controls physical access. This does not match the concept asked about in this scenario.",
          "text_th": "ป้องกันหรือควบคุมการเข้าถึงทางกายภาพ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "An administrative control uses management measures such as policies, procedures, and training. This does not match the concept asked about in this scenario.",
          "text_th": "ใช้กฎ นโยบาย หรือการอบรม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "A personnel control concerns people and personnel security measures rather than automated network filtering. This does not match the concept asked about in this scenario.",
          "text_th": "มุ่งจัดการความเสี่ยงเกี่ยวกับบุคลากร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A technical control uses hardware or software to enforce security.",
        "th": "ใช้เทคโนโลยี = Technical"
      }
    },
    "vocabulary": [
      {
        "en": "automatically",
        "th": "โดยอัตโนมัติ"
      },
      {
        "en": "blocks",
        "th": "ปิดกั้น"
      },
      {
        "en": "Technical control",
        "th": "มาตรการทางเทคนิค"
      }
    ]
  },
  {
    "id": 1312,
    "dom": 1,
    "difficulty": "easy",
    "question": "A security team recommends using long passphrases but allows other approved methods. What type of document provides this recommendation?",
    "options": [
      "Law",
      "Mandatory standard",
      "Procedure",
      "Guideline"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A law is legally binding, rather than an optional organizational recommendation. This does not match the concept asked about in this scenario.\nB. Incorrect: A mandatory standard specifies required practices rather than optional recommendations. This does not match the concept asked about in this scenario.\nC. Incorrect: A procedure specifies the detailed steps for carrying out a task. This does not match the concept asked about in this scenario.\nD. Correct: The recommendation permits other approved methods, which is characteristic of a guideline.",
    "short_explanation_en": "The recommendation permits other approved methods, which is characteristic of a guideline.",
    "question_th": "ทีมความปลอดภัยแนะนำให้ใช้วลีรหัสผ่านที่ยาว แต่อนุญาตให้ใช้วิธีอื่นที่ได้รับการอนุมัติ เอกสารประเภทใดให้คำแนะนำนี้?",
    "options_th": [
      "กฎหมาย",
      "มาตรฐานที่บังคับใช้",
      "ขั้นตอนปฏิบัติงาน",
      "แนวทางแนะนำ"
    ],
    "explanation_th": "A. ผิด: ข้อกำหนดที่มีผลบังคับตามกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ข้อกำหนดที่ต้องปฏิบัติตาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ระบุขั้นตอนการทำงานโดยละเอียด ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ถูก: ให้คำแนะนำที่ยืดหยุ่นภายใต้ข้อกำหนดบังคับ ตรงกับสถานการณ์ในโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "The recommendation permits other approved methods, which is characteristic of a guideline.",
        "th": "ให้คำแนะนำที่ยืดหยุ่นภายใต้ข้อกำหนดบังคับ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A law is legally binding, rather than an optional organizational recommendation. This does not match the concept asked about in this scenario.",
          "text_th": "ข้อกำหนดที่มีผลบังคับตามกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "A mandatory standard specifies required practices rather than optional recommendations. This does not match the concept asked about in this scenario.",
          "text_th": "ข้อกำหนดที่ต้องปฏิบัติตาม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "A procedure specifies the detailed steps for carrying out a task. This does not match the concept asked about in this scenario.",
          "text_th": "ระบุขั้นตอนการทำงานโดยละเอียด ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "A guideline provides recommended practices and allows flexibility.",
        "th": "แนะนำและยืดหยุ่น = Guideline"
      }
    },
    "vocabulary": [
      {
        "en": "recommends",
        "th": "แนะนำ"
      },
      {
        "en": "passphrase",
        "th": "วลีรหัสผ่าน"
      },
      {
        "en": "Guideline",
        "th": "แนวทางแนะนำ"
      }
    ]
  },
  {
    "id": 1313,
    "dom": 1,
    "difficulty": "easy",
    "question": "An employee uses a fingerprint to prove their identity. Which authentication factor is this?",
    "options": [
      "Something you know",
      "Something you are",
      "Something you have",
      "Somewhere you are"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A knowledge factor uses a secret the user knows, such as a password or PIN. This does not match the concept asked about in this scenario.\nB. Correct: A fingerprint is a biometric characteristic, so it is something you are.\nC. Incorrect: A possession factor uses an object held by the user, such as a smart card. This does not match the concept asked about in this scenario.\nD. Incorrect: Location is contextual information, rather than one of the three traditional authentication factor types. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "A fingerprint is a biometric characteristic, so it is something you are.",
    "question_th": "พนักงานใช้ลายนิ้วมือเพื่อพิสูจน์ตัวตน เป็นปัจจัยการยืนยันตัวตนประเภทใด?",
    "options_th": [
      "สิ่งที่คุณรู้",
      "สิ่งที่คุณเป็น",
      "สิ่งที่คุณมี",
      "สถานที่ที่คุณอยู่"
    ],
    "explanation_th": "A. ผิด: ปัจจัยจากความรู้ เช่น รหัสผ่าน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ถูก: ปัจจัยชีวมิติ เช่น ลายนิ้วมือ ตรงกับสถานการณ์ในโจทย์\nC. ผิด: ปัจจัยจากสิ่งที่ครอบครอง เช่น บัตร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: บริบทตำแหน่ง ไม่ใช่หนึ่งในสามปัจจัยดั้งเดิม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "A fingerprint is a biometric characteristic, so it is something you are.",
        "th": "ปัจจัยชีวมิติ เช่น ลายนิ้วมือ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A knowledge factor uses a secret the user knows, such as a password or PIN. This does not match the concept asked about in this scenario.",
          "text_th": "ปัจจัยจากความรู้ เช่น รหัสผ่าน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "A possession factor uses an object held by the user, such as a smart card. This does not match the concept asked about in this scenario.",
          "text_th": "ปัจจัยจากสิ่งที่ครอบครอง เช่น บัตร ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Location is contextual information, rather than one of the three traditional authentication factor types. This does not match the concept asked about in this scenario.",
          "text_th": "บริบทตำแหน่ง ไม่ใช่หนึ่งในสามปัจจัยดั้งเดิม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "An inherence factor uses a biometric characteristic, such as a fingerprint.",
        "th": "ชีวมิติ = Are"
      }
    },
    "vocabulary": [
      {
        "en": "fingerprint",
        "th": "ลายนิ้วมือ"
      },
      {
        "en": "identity",
        "th": "ตัวตน"
      },
      {
        "en": "Something you are",
        "th": "สิ่งที่คุณเป็น"
      }
    ]
  },
  {
    "id": 603,
    "dom": 1,
    "question": "Following a sophisticated ransomware infection that encrypted critical accounting databases, the disaster recovery team isolates the infected network segment, wipes the compromised virtual machines, and restores clean financial data from an offline, write-once backup copy. In terms of functional control types, what role does restoring systems from backup media fulfill?",
    "options": [
      "Corrective control",
      "Detective control",
      "Preventive control",
      "Directive control"
    ],
    "correct_idx": 0,
    "explanation": "A Corrective control functions to remedy damage, fix vulnerabilities, restore impacted assets, and return systems to a normal operational state following a security incident. Restoring data from backups, applying corrective patches, and rebuilding compromised operating systems are primary examples of corrective controls. Preventive controls stop incidents before they occur. Detective controls identify and alert on active or past incidents. Directive controls specify mandatory behavioral rules.",
    "short_explanation_en": "A corrective control restores systems, repairs damage, and mitigates harm following a security incident.",
    "question_th": "หลังจากเกิดเหตุการณ์มัลแวร์เรียกค่าไถ่ (Ransomware) เข้ารหัสฐานข้อมูลบัญชีสำคัญ ทีมกู้คืนภัยพิบัติได้แยกเครือข่ายที่ติดเชื้อ ล้างเครื่องเสมือนที่ถูกโจมตี และกู้คืนข้อมูลการเงินที่สมบูรณ์จากชุดข้อมูลสำรองแบบออฟไลน์ (Offline backup) แบบเขียนได้ครั้งเดียว (Write-once) ในแง่ของฟังก์ชันการควบคุม การกู้คืนระบบจากชุดข้อมูลสำรองนี้ทำหน้าที่ใด?",
    "options_th": [
      "การควบคุมเชิงแก้ไข (Corrective control)",
      "การควบคุมเชิงตรวจจับ (Detective control)",
      "การควบคุมเชิงป้องกัน (Preventive control)",
      "การควบคุมเชิงสั่งการ (Directive control)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Corrective Control (การควบคุมเชิงแก้ไข) คือมาตรการที่ทำงาน 'หลังเกิดเหตุ' (Post-incident) เพื่อเยียวยาความเสียหาย ซ่อมแซมระบบ และนำระบบและข้อมูลกลับคืนสู่สภาวะปกติ เช่น การกู้คืนข้อมูลจากแบ็กอัป หรือการลงระบบใหม่\n- ข้อ B ไม่ถูกต้อง: Detective control ทำหน้าที่ตรวจพบการบุกรุก เช่น ระบบแอนติไวรัสหรือ SIEM แจ้งเตือน\n- ข้อ C ไม่ถูกต้อง: Preventive control ทำหน้าที่สกัดกั้นการโจมตีไม่ให้เกิดขึ้นตั้งแต่แรก\n- ข้อ D ไม่ถูกต้อง: Directive control เป็นการออกคำสั่ง กฎเกณฑ์ หรือนโยบายเพื่อนำทางพฤติกรรมของบุคลากร",
    "explanation_detail": {
      "correct": {
        "en": "A Corrective control functions to remedy damage, fix vulnerabilities, restore impacted assets, and return systems to a normal operational state following a security incident. Restoring data from backups, applying corrective patches, and rebuilding compromised operating systems are primary examples of corrective controls.",
        "th": "Corrective Control (การควบคุมเชิงแก้ไข) ทำหน้าที่ซ่อมแซม เยียวยาความเสียหาย ฟื้นฟูระบบ และนำระบบกลับสู่สภาวะการทำงานปกติหลังเกิดเหตุการณ์ความมั่นคงปลอดภัย เช่น การกู้คืนข้อมูลจากแบ็กอัป การลงแพตช์แก้ไขช่องโหว่ หรือการติดตั้งระบบใหม่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Detective controls identify or alert on events. Restoring the affected systems is corrective recovery rather than the act of detecting the ransomware.",
          "text_th": "Detective control ใช้ระบุหรือตรวจพบเหตุการณ์และแจ้งเตือน ส่วนการกู้คืนระบบที่ได้รับผลกระทบเป็นการแก้ไขฟื้นฟู ไม่ใช่การตรวจจับ Ransomware"
        },
        {
          "letter": "C",
          "text_en": "Preventive controls aim to stop an unwanted event before it occurs. Here the infection has already damaged systems and the stated action restores them.",
          "text_th": "Preventive control มุ่งป้องกันเหตุที่ไม่ต้องการก่อนเกิดเหตุ แต่ในโจทย์ระบบได้รับความเสียหายจากการติดเชื้อแล้ว และการกระทำที่ถามคือการกู้คืนระบบ"
        },
        {
          "letter": "D",
          "text_en": "Directive controls specify mandatory behavioral rules and policies.",
          "text_th": "Directive control เป็นการสั่งการและออกกฎระเบียบบังคับใช้"
        }
      ]
    }
  },
  {
    "id": 1314,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company implements security controls, but some risk still remains. What is this remaining risk called?",
    "options": [
      "Inherent risk",
      "Avoided risk",
      "Residual risk",
      "Transferred risk"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Inherent risk is the risk before considering the effect of controls. This does not match the concept asked about in this scenario.\nB. Incorrect: Avoided risk concerns an activity that has been stopped or not undertaken, rather than risk remaining after controls. This does not match the concept asked about in this scenario.\nC. Correct: The risk left after applying security controls is residual risk.\nD. Incorrect: Transferred risk concerns consequences or responsibilities shifted to a third party, rather than all remaining risk after controls. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "The risk left after applying security controls is residual risk.",
    "question_th": "บริษัทนำมาตรการควบคุมความปลอดภัยมาใช้ แต่ยังคงมีความเสี่ยงเหลืออยู่ ความเสี่ยงนี้เรียกว่าอะไร?",
    "options_th": [
      "ความเสี่ยงก่อนใช้มาตรการควบคุม",
      "ความเสี่ยงที่หลีกเลี่ยงแล้ว",
      "ความเสี่ยงคงเหลือ",
      "ความเสี่ยงที่ถ่ายโอนแล้ว"
    ],
    "explanation_th": "A. ผิด: ความเสี่ยงก่อนพิจารณามาตรการควบคุม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nB. ผิด: ความเสี่ยงจากกิจกรรมที่เลือกหลีกเลี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ถูก: ความเสี่ยงที่ยังเหลือหลังใช้มาตรการควบคุม ตรงกับสถานการณ์ในโจทย์\nD. ผิด: ความเสี่ยงหรือผลกระทบที่ถ่ายโอนบางส่วน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The risk left after applying security controls is residual risk.",
        "th": "ความเสี่ยงที่ยังเหลือหลังใช้มาตรการควบคุม ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Inherent risk is the risk before considering the effect of controls. This does not match the concept asked about in this scenario.",
          "text_th": "ความเสี่ยงก่อนพิจารณามาตรการควบคุม ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Avoided risk concerns an activity that has been stopped or not undertaken, rather than risk remaining after controls. This does not match the concept asked about in this scenario.",
          "text_th": "ความเสี่ยงจากกิจกรรมที่เลือกหลีกเลี่ยง ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Transferred risk concerns consequences or responsibilities shifted to a third party, rather than all remaining risk after controls. This does not match the concept asked about in this scenario.",
          "text_th": "ความเสี่ยงหรือผลกระทบที่ถ่ายโอนบางส่วน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Residual risk is the risk remaining after controls have been applied.",
        "th": "เหลือหลังควบคุม = Residual"
      }
    },
    "vocabulary": [
      {
        "en": "remains",
        "th": "ยังเหลืออยู่"
      },
      {
        "en": "implements",
        "th": "นำมาใช้"
      },
      {
        "en": "Residual risk",
        "th": "ความเสี่ยงคงเหลือ"
      }
    ]
  },
  {
    "id": 1315,
    "dom": 1,
    "difficulty": "easy",
    "question": "An experienced security professional mentors junior analysts to improve the cybersecurity profession. Which ISC2 canon does this support?",
    "options": [
      "Canon 4",
      "Canon 2",
      "Canon 1",
      "Canon 3"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Mentoring junior analysts helps advance the profession, matching Canon 4.\nB. Incorrect: Canon 2 concerns acting honorably, honestly, justly, responsibly, and legally. This does not match the concept asked about in this scenario.\nC. Incorrect: Canon 1 concerns protecting society, the common good, public trust, and infrastructure. This does not match the concept asked about in this scenario.\nD. Incorrect: Canon 3 concerns providing diligent and competent service to principals. This does not match the concept asked about in this scenario.",
    "short_explanation_en": "Mentoring junior analysts helps advance the profession, matching Canon 4.",
    "question_th": "ผู้เชี่ยวชาญด้านความปลอดภัยที่มีประสบการณ์ให้คำแนะนำแก่นักวิเคราะห์รุ่นใหม่เพื่อพัฒนาวิชาชีพไซเบอร์ สนับสนุนหลักจรรยาบรรณ ISC2 ข้อใด?",
    "options_th": [
      "หลักข้อที่ 4",
      "หลักข้อที่ 2",
      "หลักข้อที่ 1",
      "หลักข้อที่ 3"
    ],
    "explanation_th": "A. ถูก: พัฒนาและปกป้องวิชาชีพ ตรงกับสถานการณ์ในโจทย์\nB. ผิด: ประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nC. ผิด: ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง\nD. ผิด: ให้บริการแก่ผู้ว่าจ้างอย่างขยันและมีความสามารถ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Mentoring junior analysts helps advance the profession, matching Canon 4.",
        "th": "พัฒนาและปกป้องวิชาชีพ ตรงกับสถานการณ์ในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Canon 2 concerns acting honorably, honestly, justly, responsibly, and legally. This does not match the concept asked about in this scenario.",
          "text_th": "ประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Canon 1 concerns protecting society, the common good, public trust, and infrastructure. This does not match the concept asked about in this scenario.",
          "text_th": "ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Canon 3 concerns providing diligent and competent service to principals. This does not match the concept asked about in this scenario.",
          "text_th": "ให้บริการแก่ผู้ว่าจ้างอย่างขยันและมีความสามารถ ซึ่งไม่ใช่สิ่งที่โจทย์ถามโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Canon 4 concerns advancing and protecting the profession.",
        "th": "Canon 4 พัฒนาวิชาชีพ"
      }
    },
    "vocabulary": [
      {
        "en": "mentors",
        "th": "ให้คำแนะนำ"
      },
      {
        "en": "profession",
        "th": "วิชาชีพ"
      },
      {
        "en": "Canon 4",
        "th": "หลักข้อที่ 4"
      }
    ]
  },
  {
    "id": 1097,
    "dom": 1,
    "question": "Which protocol is commonly used to provide centralized AAA for network access?",
    "options": [
      "DNS",
      "RADIUS",
      "SMTP",
      "ARP"
    ],
    "correct_idx": 1,
    "explanation": "RADIUS commonly provides centralized authentication, authorization, and accounting for network access.\n- A: DNS resolves domain names to related records, not centralized AAA.\n- C: SMTP transfers email rather than providing network-access AAA.\n- D: ARP resolves local IPv4 addresses to link-layer addresses rather than providing AAA.",
    "short_explanation_en": "RADIUS commonly provides centralized authentication, authorization, and accounting for network access.",
    "question_th": "โพรโทคอลใดใช้กันทั่วไปเพื่อให้บริการ AAA แบบรวมศูนย์สำหรับการเข้าถึงเครือข่าย?",
    "options_th": [
      "DNS",
      "RADIUS",
      "SMTP",
      "ARP"
    ],
    "explanation_th": "RADIUS รองรับ Authentication Authorization และ Accounting\n- A: DNS ใช้ค้นหาระเบียนที่เกี่ยวข้องกับชื่อโดเมน ไม่ใช่บริการ AAA แบบรวมศูนย์\n- C: SMTP ใช้ส่งอีเมล ไม่ใช่บริการ AAA สำหรับการเข้าถึงเครือข่าย\n- D: ARP ใช้หาแอดเดรสระดับลิงก์จาก IPv4 ในเครือข่ายท้องถิ่น ไม่ใช่บริการ AAA",
    "explanation_detail": {
      "correct": {
        "en": "RADIUS commonly provides centralized authentication, authorization, and accounting for network access.",
        "th": "RADIUS รองรับ Authentication Authorization และ Accounting"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DNS resolves domain names to related records, not centralized AAA.",
          "text_th": "DNS ใช้ค้นหาระเบียนที่เกี่ยวข้องกับชื่อโดเมน ไม่ใช่บริการ AAA แบบรวมศูนย์"
        },
        {
          "letter": "C",
          "text_en": "SMTP transfers email rather than providing network-access AAA.",
          "text_th": "SMTP ใช้ส่งอีเมล ไม่ใช่บริการ AAA สำหรับการเข้าถึงเครือข่าย"
        },
        {
          "letter": "D",
          "text_en": "ARP resolves local IPv4 addresses to link-layer addresses rather than providing AAA.",
          "text_th": "ARP ใช้หาแอดเดรสระดับลิงก์จาก IPv4 ในเครือข่ายท้องถิ่น ไม่ใช่บริการ AAA"
        }
      ]
    }
  },
  {
    "id": 1045,
    "dom": 1,
    "question": "A verified customer requests erasure of two record categories. The approved disposition rule permits deletion of obsolete marketing preferences but requires the related invoice records to be retained for two more years. These are the only applicable requirements. Which response follows the supplied rule?",
    "options": [
      "Delete both categories because a verified request overrides retention",
      "Retain both categories until the invoice period ends",
      "Replace both categories with encrypted copies and close the request",
      "Delete the obsolete preferences and retain the invoices for the required period"
    ],
    "correct_idx": 3,
    "explanation": "The request must be applied by record category. The supplied retention requirement covers invoices, not the obsolete preferences.\n\nA: Verification establishes who requested erasure, not an override of the stated retention requirement.\nB: The invoice requirement does not extend to preferences whose deletion is permitted.\nC: Encryption is not erasure and does not implement the category-specific disposition.",
    "short_explanation_en": "The request must be applied by record category. The supplied retention requirement covers invoices, not the obsolete preferences.",
    "question_th": "ลูกค้าที่ผ่านการยืนยันตัวตนขอลบข้อมูลสองประเภท กฎจัดการข้อมูลที่อนุมัติให้ลบการตั้งค่าการตลาดที่ไม่ใช้แล้ว แต่กำหนดให้เก็บใบแจ้งหนี้ที่เกี่ยวข้องต่ออีกสองปี นี่คือข้อกำหนดที่เกี่ยวข้องทั้งหมด การตอบสนองใดเป็นไปตามกฎที่ให้มา?",
    "options_th": [
      "ลบทั้งสองประเภทเพราะคำขอที่ยืนยันแล้วมีอำนาจเหนือข้อกำหนดเก็บรักษา",
      "เก็บทั้งสองประเภทจนสิ้นสุดระยะเวลาเก็บใบแจ้งหนี้",
      "แทนข้อมูลทั้งสองประเภทด้วยสำเนาเข้ารหัสแล้วปิดคำขอ",
      "ลบการตั้งค่าที่ไม่ใช้แล้วและเก็บใบแจ้งหนี้ตามระยะเวลาที่กำหนด"
    ],
    "explanation_th": "ต้องพิจารณาคำขอแยกตามประเภทข้อมูล ข้อกำหนดเก็บรักษาที่ให้มาครอบคลุมใบแจ้งหนี้ ไม่ได้ครอบคลุมการตั้งค่าที่ไม่ใช้แล้ว\n\nA: การยืนยันแสดงว่าใครเป็นผู้ขอลบ ไม่ได้ยกเลิกข้อกำหนดเก็บรักษาตามโจทย์\nB: ข้อกำหนดเกี่ยวกับใบแจ้งหนี้ไม่ได้ขยายไปถึงการตั้งค่าที่อนุญาตให้ลบ\nC: การเข้ารหัสไม่ใช่การลบ และไม่ได้ดำเนินการตามกฎที่แยกตามประเภทข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "The request must be applied by record category. The supplied retention requirement covers invoices, not the obsolete preferences.",
        "th": "ต้องพิจารณาคำขอแยกตามประเภทข้อมูล ข้อกำหนดเก็บรักษาที่ให้มาครอบคลุมใบแจ้งหนี้ ไม่ได้ครอบคลุมการตั้งค่าที่ไม่ใช้แล้ว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Verification establishes who requested erasure, not an override of the stated retention requirement.",
          "text_th": "การยืนยันแสดงว่าใครเป็นผู้ขอลบ ไม่ได้ยกเลิกข้อกำหนดเก็บรักษาตามโจทย์"
        },
        {
          "letter": "B",
          "text_en": "The invoice requirement does not extend to preferences whose deletion is permitted.",
          "text_th": "ข้อกำหนดเกี่ยวกับใบแจ้งหนี้ไม่ได้ขยายไปถึงการตั้งค่าที่อนุญาตให้ลบ"
        },
        {
          "letter": "C",
          "text_en": "Encryption is not erasure and does not implement the category-specific disposition.",
          "text_th": "การเข้ารหัสไม่ใช่การลบ และไม่ได้ดำเนินการตามกฎที่แยกตามประเภทข้อมูล"
        }
      ]
    }
  },
  {
    "id": 1264,
    "dom": 1,
    "question": "A user successfully logs into a corporate application but is denied access to financial records. Which component of AAA is responsible for this restriction?",
    "options": [
      "Authentication",
      "Accounting",
      "Authorization",
      "Identification"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Authentication verifies identity; the successful login has already satisfied that check.\nB. Incorrect: Accounting records activity for later review; it does not decide permission to view financial records.\nC. Correct: Authorization evaluates access rights, so it can deny financial records to an authenticated user.\nD. Incorrect: Identification states the claimed identity, such as a username; it does not determine access rights.",
    "short_explanation_en": "Authorization evaluates access rights, so it can deny financial records to an authenticated user.",
    "question_th": "ผู้ใช้เข้าสู่แอปพลิเคชันขององค์กรสำเร็จ แต่ถูกปฏิเสธการเข้าถึงข้อมูลทางการเงิน องค์ประกอบใดของ AAA รับผิดชอบข้อจำกัดนี้?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การบันทึกกิจกรรม",
      "การกำหนดสิทธิ์",
      "การระบุตัวตน"
    ],
    "explanation_th": "A. ผิด — Authentication ใช้พิสูจน์ตัวตน ซึ่งผู้ใช้ผ่านขั้นตอนนี้แล้วเมื่อเข้าสู่ระบบสำเร็จ\nB. ผิด — Accounting บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ไม่ได้ตัดสินสิทธิ์ในการดูข้อมูลทางการเงิน\nC. ถูก — Authorization ตรวจสอบสิทธิ์การเข้าถึง จึงปฏิเสธการดูข้อมูลทางการเงินได้แม้ผู้ใช้พิสูจน์ตัวตนสำเร็จแล้ว\nD. ผิด — Identification คือการระบุตัวตนที่อ้าง เช่น ชื่อผู้ใช้ ไม่ได้กำหนดสิทธิ์การเข้าถึง",
    "explanation_detail": {
      "correct": {
        "en": "Authorization evaluates access rights, so it can deny financial records to an authenticated user.",
        "th": "Authorization ตรวจสอบสิทธิ์การเข้าถึง จึงปฏิเสธการดูข้อมูลทางการเงินได้แม้ผู้ใช้พิสูจน์ตัวตนสำเร็จแล้ว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authentication verifies identity; the successful login has already satisfied that check.",
          "text_th": "Authentication ใช้พิสูจน์ตัวตน ซึ่งผู้ใช้ผ่านขั้นตอนนี้แล้วเมื่อเข้าสู่ระบบสำเร็จ"
        },
        {
          "letter": "B",
          "text_en": "Accounting records activity for later review; it does not decide permission to view financial records.",
          "text_th": "Accounting บันทึกกิจกรรมเพื่อการตรวจสอบย้อนหลัง ไม่ได้ตัดสินสิทธิ์ในการดูข้อมูลทางการเงิน"
        },
        {
          "letter": "D",
          "text_en": "Identification states the claimed identity, such as a username; it does not determine access rights.",
          "text_th": "Identification คือการระบุตัวตนที่อ้าง เช่น ชื่อผู้ใช้ ไม่ได้กำหนดสิทธิ์การเข้าถึง"
        }
      ],
      "exam_tip": {
        "en": "Separate identity verification from permission decisions: a successful login does not grant access to every resource.",
        "th": "แยกการพิสูจน์ตัวตนออกจากการตัดสินสิทธิ์ การเข้าสู่ระบบสำเร็จไม่ได้ให้สิทธิ์เข้าถึงทรัพยากรทุกอย่าง"
      }
    }
  },
  {
    "id": 1474,
    "dom": 1,
    "difficulty": "easy",
    "question": "Who normally establishes organization-wide risk tolerance?",
    "options": [
      "Firewall vendor",
      "Any new employee",
      "External customers alone",
      "Executive leadership and governing board"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A firewall vendor can advise on its product but does not establish the customer organization's risk tolerance.\nB. Incorrect: A new employee does not normally hold organization-wide risk-governance authority.\nC. Incorrect: Customers can influence requirements but do not alone establish the organization's internal risk tolerance.\nD. Correct: Executive leadership and the governing board normally establish risk direction and tolerance, with responsibilities delegated under the governance structure.",
    "short_explanation_en": "Executive leadership and the governing board normally establish risk direction and tolerance, with responsibilities delegated under the governance structure.",
    "question_th": "โดยทั่วไปใครกำหนดระดับความเสี่ยงที่องค์กรยอมรับได้?",
    "options_th": [
      "ผู้ขายไฟร์วอลล์",
      "พนักงานใหม่คนใดก็ได้",
      "ลูกค้าภายนอกเท่านั้น",
      "ผู้บริหารระดับสูงและคณะกรรมการกำกับดูแล"
    ],
    "explanation_th": "A. ผิด: ไม่รับผิดชอบการกำกับองค์กร\nB. ผิด: ไม่มีอำนาจระดับองค์กร\nC. ผิด: ไม่ใช่ผู้กำหนดภายใน\nD. ถูก: กำหนดทิศทางและขอบเขตความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Executive leadership and the governing board normally establish risk direction and tolerance, with responsibilities delegated under the governance structure.",
        "th": "กำหนดทิศทางและขอบเขตความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A firewall vendor can advise on its product but does not establish the customer organization's risk tolerance.",
          "text_th": "ไม่รับผิดชอบการกำกับองค์กร"
        },
        {
          "letter": "B",
          "text_en": "A new employee does not normally hold organization-wide risk-governance authority.",
          "text_th": "ไม่มีอำนาจระดับองค์กร"
        },
        {
          "letter": "C",
          "text_en": "Customers can influence requirements but do not alone establish the organization's internal risk tolerance.",
          "text_th": "ไม่ใช่ผู้กำหนดภายใน"
        }
      ],
      "exam_tip": {
        "en": "Executive leadership and the governing board normally establish risk direction and tolerance, with responsibilities delegated under the governance structure.",
        "th": "Risk ownership: กำหนดทิศทางและขอบเขตความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "Firewall vendor",
        "th": "ผู้ขายไฟร์วอลล์"
      },
      {
        "en": "Any new employee",
        "th": "พนักงานใหม่คนใดก็ได้"
      },
      {
        "en": "External customers alone",
        "th": "ลูกค้าภายนอกเท่านั้น"
      },
      {
        "en": "Executive leadership and governing board",
        "th": "ผู้บริหารระดับสูงและคณะกรรมการกำกับดูแล"
      }
    ]
  },
  {
    "id": 1282,
    "dom": 1,
    "question": "A company evaluates a vendor's security controls before signing a contract and continues reviewing the vendor throughout the relationship. What does this demonstrate?",
    "options": [
      "Due diligence",
      "Risk elimination",
      "Authorization",
      "Risk avoidance"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Due diligence investigates a vendor before selection and continues reviewing relevant evidence during the relationship.\nB. Incorrect: Vendor reviews can uncover or help reduce risk, but they do not demonstrate that every risk has been eliminated.\nC. Incorrect: Authorization grants or denies access rights; evaluating a vendor's controls is a broader investigative activity.\nD. Incorrect: Risk avoidance would mean not entering or discontinuing the risky activity; this company maintains and reviews the relationship.",
    "short_explanation_en": "Due diligence investigates a vendor before selection and continues reviewing relevant evidence during the relationship.",
    "question_th": "บริษัทประเมินมาตรการรักษาความปลอดภัยของผู้ให้บริการก่อนลงนามในสัญญา และตรวจสอบต่อเนื่องตลอดความสัมพันธ์ทางธุรกิจ สิ่งนี้แสดงถึงอะไร?",
    "options_th": [
      "การตรวจสอบอย่างรอบคอบ",
      "การกำจัดความเสี่ยง",
      "การกำหนดสิทธิ์",
      "การหลีกเลี่ยงความเสี่ยง"
    ],
    "explanation_th": "A. ถูก — Due diligence ตรวจสอบผู้ให้บริการก่อนเลือกใช้ และทบทวนหลักฐานที่เกี่ยวข้องต่อเนื่องระหว่างความสัมพันธ์ทางธุรกิจ\nB. ผิด — การทบทวนผู้ให้บริการอาจค้นพบหรือช่วยลดความเสี่ยง แต่ไม่ได้แสดงว่าความเสี่ยงทุกอย่างหมดไป\nC. ผิด — Authorization อนุญาตหรือปฏิเสธสิทธิ์เข้าถึง ส่วนการประเมินมาตรการของผู้ให้บริการเป็นกิจกรรมตรวจสอบในขอบเขตที่กว้างกว่า\nD. ผิด — การหลีกเลี่ยงความเสี่ยงหมายถึงไม่เริ่มหรือเลิกกิจกรรมที่เสี่ยง แต่บริษัทนี้ยังรักษาความสัมพันธ์และทบทวนผู้ให้บริการ",
    "explanation_detail": {
      "correct": {
        "en": "Due diligence investigates a vendor before selection and continues reviewing relevant evidence during the relationship.",
        "th": "Due diligence ตรวจสอบผู้ให้บริการก่อนเลือกใช้ และทบทวนหลักฐานที่เกี่ยวข้องต่อเนื่องระหว่างความสัมพันธ์ทางธุรกิจ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Vendor reviews can uncover or help reduce risk, but they do not demonstrate that every risk has been eliminated.",
          "text_th": "การทบทวนผู้ให้บริการอาจค้นพบหรือช่วยลดความเสี่ยง แต่ไม่ได้แสดงว่าความเสี่ยงทุกอย่างหมดไป"
        },
        {
          "letter": "C",
          "text_en": "Authorization grants or denies access rights; evaluating a vendor's controls is a broader investigative activity.",
          "text_th": "Authorization อนุญาตหรือปฏิเสธสิทธิ์เข้าถึง ส่วนการประเมินมาตรการของผู้ให้บริการเป็นกิจกรรมตรวจสอบในขอบเขตที่กว้างกว่า"
        },
        {
          "letter": "D",
          "text_en": "Risk avoidance would mean not entering or discontinuing the risky activity; this company maintains and reviews the relationship.",
          "text_th": "การหลีกเลี่ยงความเสี่ยงหมายถึงไม่เริ่มหรือเลิกกิจกรรมที่เสี่ยง แต่บริษัทนี้ยังรักษาความสัมพันธ์และทบทวนผู้ให้บริการ"
        }
      ],
      "exam_tip": {
        "en": "Supplier due diligence is a lifecycle activity; a pre-contract review does not remove the need for later reviews.",
        "th": "Due diligence ของผู้ให้บริการเป็นกิจกรรมตลอดวงจรความสัมพันธ์ การตรวจสอบก่อนทำสัญญาไม่ได้ทำให้ไม่ต้องทบทวนภายหลัง"
      }
    }
  },
  {
    "id": 1054,
    "dom": 1,
    "question": "A mandatory standard says that every new service account must have an assigned owner. Administrators need a document specifying the sequence for recording that owner, creating the account and verifying the assignment. Which document best meets this need?",
    "options": [
      "A policy explaining why account ownership matters",
      "A standard restating that an owner is mandatory",
      "A procedure implementing the account-ownership requirement",
      "A guideline suggesting optional ownership practices"
    ],
    "correct_idx": 2,
    "explanation": "A procedure specifies operational steps. It implements the standard rather than replacing the mandatory requirement.\n\nA: A policy supplies direction and purpose rather than the requested operational sequence.\nB: The requirement already exists; repeating it does not provide the implementation steps.\nD: Optional recommendations do not supply the required operational procedure.",
    "short_explanation_en": "A procedure specifies operational steps. It implements the standard rather than replacing the mandatory requirement.",
    "question_th": "มาตรฐานที่มีผลบังคับกำหนดว่าบัญชีบริการใหม่ทุกบัญชีต้องมีเจ้าของที่ได้รับมอบหมาย ผู้ดูแลระบบต้องการเอกสารที่ระบุลำดับการบันทึกเจ้าของ การสร้างบัญชี และการตรวจสอบการกำหนดเจ้าของ เอกสารใดตรงความต้องการที่สุด?",
    "options_th": [
      "นโยบายอธิบายเหตุผลที่ต้องมีเจ้าของบัญชี",
      "มาตรฐานย้ำว่าต้องมีเจ้าของ",
      "ระเบียบปฏิบัติที่นำข้อกำหนดเจ้าของบัญชีไปดำเนินการ",
      "แนวปฏิบัติแนะนำเรื่องเจ้าของบัญชีแบบเลือกทำได้"
    ],
    "explanation_th": "Procedure ระบุขั้นตอนปฏิบัติงาน เพื่อนำมาตรฐานไปใช้ ไม่ได้แทนที่ข้อกำหนดที่มีผลบังคับ\n\nA: นโยบายให้ทิศทางและเหตุผล ไม่ใช่ลำดับปฏิบัติงานที่ต้องการ\nB: ข้อกำหนดมีอยู่แล้ว การย้ำไม่ได้ให้ขั้นตอนนำไปดำเนินการ\nD: คำแนะนำที่เลือกทำได้ไม่ได้ให้ระเบียบปฏิบัติงานที่ต้องใช้",
    "explanation_detail": {
      "correct": {
        "en": "A procedure specifies operational steps. It implements the standard rather than replacing the mandatory requirement.",
        "th": "Procedure ระบุขั้นตอนปฏิบัติงาน เพื่อนำมาตรฐานไปใช้ ไม่ได้แทนที่ข้อกำหนดที่มีผลบังคับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A policy supplies direction and purpose rather than the requested operational sequence.",
          "text_th": "นโยบายให้ทิศทางและเหตุผล ไม่ใช่ลำดับปฏิบัติงานที่ต้องการ"
        },
        {
          "letter": "B",
          "text_en": "The requirement already exists; repeating it does not provide the implementation steps.",
          "text_th": "ข้อกำหนดมีอยู่แล้ว การย้ำไม่ได้ให้ขั้นตอนนำไปดำเนินการ"
        },
        {
          "letter": "D",
          "text_en": "Optional recommendations do not supply the required operational procedure.",
          "text_th": "คำแนะนำที่เลือกทำได้ไม่ได้ให้ระเบียบปฏิบัติงานที่ต้องใช้"
        }
      ]
    }
  },
  {
    "id": 1475,
    "dom": 1,
    "difficulty": "medium",
    "question": "A manager requires formal approval before privileged accounts are issued. What type of control is the approval requirement itself?",
    "options": [
      "Physical control",
      "Environmental control",
      "Administrative control",
      "Technical encryption control"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A physical control governs tangible access or barriers rather than management approval.\nB. Incorrect: Environmental controls address conditions such as temperature or power, not approval authority.\nC. Correct: The requirement for formal approval is an administrative control: a management rule and process, even when software enforces it.\nD. Incorrect: Encryption protects data through technology rather than defining who must approve an account.",
    "short_explanation_en": "The requirement for formal approval is an administrative control: a management rule and process, even when software enforces it.",
    "question_th": "ผู้จัดการกำหนดให้อนุมัติอย่างเป็นทางการก่อนออกบัญชีสิทธิ์สูง ข้อกำหนดการอนุมัติเองเป็นมาตรการประเภทใด?",
    "options_th": [
      "มาตรการทางกายภาพ",
      "มาตรการควบคุมสภาพแวดล้อม",
      "มาตรการทางการบริหาร",
      "มาตรการเข้ารหัสทางเทคนิค"
    ],
    "explanation_th": "A. ผิด: เกี่ยวกับการเข้าพื้นที่\nB. ผิด: เช่น อุณหภูมิ ไม่ใช่การอนุมัติ\nC. ถูก: เป็นข้อกำหนดและกระบวนการจัดการ\nD. ผิด: ไม่ใช่ข้อกำหนดอนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "The requirement for formal approval is an administrative control: a management rule and process, even when software enforces it.",
        "th": "เป็นข้อกำหนดและกระบวนการจัดการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A physical control governs tangible access or barriers rather than management approval.",
          "text_th": "เกี่ยวกับการเข้าพื้นที่"
        },
        {
          "letter": "B",
          "text_en": "Environmental controls address conditions such as temperature or power, not approval authority.",
          "text_th": "เช่น อุณหภูมิ ไม่ใช่การอนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "Encryption protects data through technology rather than defining who must approve an account.",
          "text_th": "ไม่ใช่ข้อกำหนดอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "The requirement for formal approval is an administrative control: a management rule and process, even when software enforces it.",
        "th": "Administrative controls: เป็นข้อกำหนดและกระบวนการจัดการ"
      }
    },
    "vocabulary": [
      {
        "en": "Physical control",
        "th": "มาตรการทางกายภาพ"
      },
      {
        "en": "Environmental control",
        "th": "มาตรการควบคุมสภาพแวดล้อม"
      },
      {
        "en": "Administrative control",
        "th": "มาตรการทางการบริหาร"
      },
      {
        "en": "Technical encryption control",
        "th": "มาตรการเข้ารหัสทางเทคนิค"
      }
    ]
  },
  {
    "id": 1093,
    "dom": 1,
    "question": "A user logs in successfully but cannot open the finance folder. Which function denied access?",
    "options": [
      "Accounting",
      "Authentication",
      "Authorization",
      "Auditing"
    ],
    "correct_idx": 2,
    "explanation": "Authorization checks whether an authenticated user has permission to access a particular resource. Successful login does not grant access to every folder.\n- A: Accounting records the access attempt but does not decide permissions.\n- B: Authentication has already succeeded in the scenario.\n- D: Auditing reviews evidence and compliance rather than making the immediate access-control decision.",
    "short_explanation_en": "Authorization checks whether an authenticated user has permission to access a particular resource. Successful login does not grant access to every folder.",
    "question_th": "ผู้ใช้เข้าสู่ระบบสำเร็จแต่เปิดโฟลเดอร์ฝ่ายการเงินไม่ได้ หน้าที่ใดเป็นผู้ปฏิเสธการเข้าถึง?",
    "options_th": [
      "การบันทึกกิจกรรม (Accounting)",
      "การพิสูจน์ตัวตน (Authentication)",
      "การกำหนดสิทธิ์ (Authorization)",
      "การตรวจสอบ (Auditing)"
    ],
    "explanation_th": "Authentication ผ่าน แต่ Authorization ไม่ให้สิทธิ์\n- A: Accounting บันทึกความพยายามเข้าถึง แต่ไม่ได้ตัดสินสิทธิ์\n- B: Authentication สำเร็จไปแล้วตามที่โจทย์ระบุ\n- D: Auditing ตรวจสอบหลักฐานและการปฏิบัติตามข้อกำหนด ไม่ใช่ตัดสินสิทธิ์การเข้าถึงในขณะนั้น",
    "explanation_detail": {
      "correct": {
        "en": "Authorization checks whether an authenticated user has permission to access a particular resource. Successful login does not grant access to every folder.",
        "th": "Authentication ผ่าน แต่ Authorization ไม่ให้สิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Accounting records the access attempt but does not decide permissions.",
          "text_th": "Accounting บันทึกความพยายามเข้าถึง แต่ไม่ได้ตัดสินสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "Authentication has already succeeded in the scenario.",
          "text_th": "Authentication สำเร็จไปแล้วตามที่โจทย์ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Auditing reviews evidence and compliance rather than making the immediate access-control decision.",
          "text_th": "Auditing ตรวจสอบหลักฐานและการปฏิบัติตามข้อกำหนด ไม่ใช่ตัดสินสิทธิ์การเข้าถึงในขณะนั้น"
        }
      ]
    }
  },
  {
    "id": 1062,
    "dom": 1,
    "question": "A manager asks an analyst to change a report so a test not yet performed appears completed before the audit deadline. The analyst is authorized to report actual test status and unresolved limitations. Which response best meets the ISC2 obligation of honest professional conduct?",
    "options": [
      "Mark the test complete if its outcome is expected to be favorable",
      "Omit the test from the report without disclosing the gap",
      "Copy last year's result into the current completion field",
      "Report the actual status and document the unperformed test as an open limitation"
    ],
    "correct_idx": 3,
    "explanation": "Truthful reporting avoids a false assurance claim while making the remaining work visible. A deadline does not justify misrepresenting evidence.\n\nA: An expected result is not evidence that the test occurred.\nB: Concealing a material unfinished test would misrepresent the report's coverage.\nC: Historical results do not establish current test completion.",
    "short_explanation_en": "Truthful reporting avoids a false assurance claim while making the remaining work visible. A deadline does not justify misrepresenting evidence.",
    "question_th": "ผู้จัดการขอให้นักวิเคราะห์แก้รายงานให้การทดสอบที่ยังไม่ได้ทำดูเหมือนเสร็จก่อนกำหนดตรวจสอบ นักวิเคราะห์มีอำนาจรายงานสถานะจริงและข้อจำกัดที่ยังไม่แก้ การตอบสนองใดตรงหน้าที่ความซื่อสัตย์ในวิชาชีพของ ISC2 ได้ดีที่สุด?",
    "options_th": [
      "ระบุว่าทดสอบเสร็จหากคาดว่าผลจะเป็นที่น่าพอใจ",
      "ตัดการทดสอบออกจากรายงานโดยไม่เปิดเผยช่องว่าง",
      "คัดลอกผลปีก่อนลงในช่องสถานะเสร็จของปีนี้",
      "รายงานสถานะจริงและระบุการทดสอบที่ยังไม่ทำเป็นข้อจำกัดที่ยังเปิดอยู่"
    ],
    "explanation_th": "การรายงานตามจริงหลีกเลี่ยงการอ้างความมั่นใจที่ไม่จริงและทำให้งานค้างมองเห็นได้ กำหนดส่งไม่ใช่เหตุให้บิดเบือนหลักฐาน\n\nA: ผลที่คาดไม่ใช่หลักฐานว่าได้ทดสอบแล้ว\nB: การซ่อนการทดสอบสำคัญที่ยังไม่เสร็จทำให้ขอบเขตรายงานคลาดเคลื่อน\nC: ผลในอดีตไม่ได้ยืนยันว่าการทดสอบปัจจุบันเสร็จแล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Truthful reporting avoids a false assurance claim while making the remaining work visible. A deadline does not justify misrepresenting evidence.",
        "th": "การรายงานตามจริงหลีกเลี่ยงการอ้างความมั่นใจที่ไม่จริงและทำให้งานค้างมองเห็นได้ กำหนดส่งไม่ใช่เหตุให้บิดเบือนหลักฐาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An expected result is not evidence that the test occurred.",
          "text_th": "ผลที่คาดไม่ใช่หลักฐานว่าได้ทดสอบแล้ว"
        },
        {
          "letter": "B",
          "text_en": "Concealing a material unfinished test would misrepresent the report's coverage.",
          "text_th": "การซ่อนการทดสอบสำคัญที่ยังไม่เสร็จทำให้ขอบเขตรายงานคลาดเคลื่อน"
        },
        {
          "letter": "C",
          "text_en": "Historical results do not establish current test completion.",
          "text_th": "ผลในอดีตไม่ได้ยืนยันว่าการทดสอบปัจจุบันเสร็จแล้ว"
        }
      ]
    }
  },
  {
    "id": 1476,
    "dom": 1,
    "difficulty": "medium",
    "question": "A retailer collected addresses for delivery. It now wants to use them for unrelated marketing. What should it check FIRST?",
    "options": [
      "Whether the database has more space",
      "Whether marketing staff prefer spreadsheets",
      "Whether the new use is permitted under applicable privacy requirements",
      "Whether the addresses are compressed"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Storage capacity does not establish whether personal data may be reused for a different purpose.\nB. Incorrect: A spreadsheet preference does not determine whether the proposed data use is permitted.\nC. Correct: Check applicable privacy requirements and the permitted purpose or basis for the new use before reusing delivery addresses for unrelated marketing.\nD. Incorrect: Compression changes the data representation, not whether the organization is permitted to use it.",
    "short_explanation_en": "Check applicable privacy requirements and the permitted purpose or basis for the new use before reusing delivery addresses for unrelated marketing.",
    "question_th": "ร้านค้าเก็บที่อยู่เพื่อจัดส่งสินค้าและต้องการใช้เพื่อการตลาดที่ไม่เกี่ยวข้อง ควรตรวจอะไรเป็นอันดับแรก?",
    "options_th": [
      "ฐานข้อมูลมีพื้นที่เพิ่มหรือไม่",
      "ฝ่ายการตลาดชอบสเปรดชีตหรือไม่",
      "การใช้ใหม่ได้รับอนุญาตตามข้อกำหนดความเป็นส่วนตัวหรือไม่",
      "ที่อยู่ถูกบีบอัดหรือไม่"
    ],
    "explanation_th": "A. ผิด: ไม่ตอบเรื่องสิทธิ์ใช้ข้อมูล\nB. ผิด: ไม่ใช่เกณฑ์ความเป็นส่วนตัว\nC. ถูก: ต้องพิจารณาวัตถุประสงค์และฐานการใช้ข้อมูลที่เหมาะสม\nD. ผิด: ไม่ทำให้การใช้ชอบด้วยข้อกำหนด",
    "explanation_detail": {
      "correct": {
        "en": "Check applicable privacy requirements and the permitted purpose or basis for the new use before reusing delivery addresses for unrelated marketing.",
        "th": "ต้องพิจารณาวัตถุประสงค์และฐานการใช้ข้อมูลที่เหมาะสม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Storage capacity does not establish whether personal data may be reused for a different purpose.",
          "text_th": "ไม่ตอบเรื่องสิทธิ์ใช้ข้อมูล"
        },
        {
          "letter": "B",
          "text_en": "A spreadsheet preference does not determine whether the proposed data use is permitted.",
          "text_th": "ไม่ใช่เกณฑ์ความเป็นส่วนตัว"
        },
        {
          "letter": "D",
          "text_en": "Compression changes the data representation, not whether the organization is permitted to use it.",
          "text_th": "ไม่ทำให้การใช้ชอบด้วยข้อกำหนด"
        }
      ],
      "exam_tip": {
        "en": "Check applicable privacy requirements and the permitted purpose or basis for the new use before reusing delivery addresses for unrelated marketing.",
        "th": "Privacy: ต้องพิจารณาวัตถุประสงค์และฐานการใช้ข้อมูลที่เหมาะสม"
      }
    },
    "vocabulary": [
      {
        "en": "Whether the database has more space",
        "th": "ฐานข้อมูลมีพื้นที่เพิ่มหรือไม่"
      },
      {
        "en": "Whether marketing staff prefer spreadsheets",
        "th": "ฝ่ายการตลาดชอบสเปรดชีตหรือไม่"
      },
      {
        "en": "Whether the new use is permitted under applicable privacy requirements",
        "th": "การใช้ใหม่ได้รับอนุญาตตามข้อกำหนดความเป็นส่วนตัวหรือไม่"
      },
      {
        "en": "Whether the addresses are compressed",
        "th": "ที่อยู่ถูกบีบอัดหรือไม่"
      }
    ]
  },
  {
    "id": 1124,
    "dom": 1,
    "question": "Which ISC2 ethics canon has the HIGHEST priority in the published order?",
    "options": [
      "Advance and protect the profession",
      "Protect society, the common good, necessary public trust and confidence, and the infrastructure",
      "Provide diligent and competent service to principals",
      "Act honorably, honestly, justly, responsibly, and legally"
    ],
    "correct_idx": 1,
    "explanation": "The first ISC2 ethics canon prioritizes protecting society, the common good, necessary public trust and confidence, and the infrastructure. Real cases also require attention to facts, applicable law, and proper reporting.\n- A: Advancing and protecting the profession is the fourth canon.\n- C: Diligent and competent service to principals is the third canon.\n- D: Acting honorably, honestly, justly, responsibly, and legally is the second canon.",
    "short_explanation_en": "The first ISC2 ethics canon prioritizes protecting society, the common good, necessary public trust and confidence, and the infrastructure. Real cases also require attention to facts, applicable law, and proper reporting.",
    "question_th": "หลักจรรยาบรรณ ISC2 ข้อใดมีลำดับความสำคัญสูงสุดตามลำดับที่เผยแพร่?",
    "options_th": [
      "ส่งเสริมและปกป้องวิชาชีพ",
      "ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและความเชื่อมั่นของสาธารณชนที่จำเป็น รวมถึงโครงสร้างพื้นฐาน",
      "ให้บริการแก่ผู้ว่าจ้างและผู้รับบริการด้วยความรอบคอบและความสามารถ",
      "ประพฤติอย่างมีเกียรติ ซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย"
    ],
    "explanation_th": "Canon 1 ให้ความสำคัญกับสังคม ประโยชน์ส่วนรวม ความไว้วางใจ และโครงสร้างพื้นฐาน\n- A: การส่งเสริมและปกป้องวิชาชีพเป็นหลักข้อที่สี่\n- C: การให้บริการอย่างรอบคอบและมีความสามารถแก่ผู้ว่าจ้างหรือผู้รับบริการเป็นหลักข้อที่สาม\n- D: การประพฤติอย่างมีเกียรติ ซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมายเป็นหลักข้อที่สอง",
    "explanation_detail": {
      "correct": {
        "en": "The first ISC2 ethics canon prioritizes protecting society, the common good, necessary public trust and confidence, and the infrastructure. Real cases also require attention to facts, applicable law, and proper reporting.",
        "th": "Canon 1 ให้ความสำคัญกับสังคม ประโยชน์ส่วนรวม ความไว้วางใจ และโครงสร้างพื้นฐาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Advancing and protecting the profession is the fourth canon.",
          "text_th": "การส่งเสริมและปกป้องวิชาชีพเป็นหลักข้อที่สี่"
        },
        {
          "letter": "C",
          "text_en": "Diligent and competent service to principals is the third canon.",
          "text_th": "การให้บริการอย่างรอบคอบและมีความสามารถแก่ผู้ว่าจ้างหรือผู้รับบริการเป็นหลักข้อที่สาม"
        },
        {
          "letter": "D",
          "text_en": "Acting honorably, honestly, justly, responsibly, and legally is the second canon.",
          "text_th": "การประพฤติอย่างมีเกียรติ ซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมายเป็นหลักข้อที่สอง"
        }
      ]
    }
  },
  {
    "id": 1105,
    "dom": 1,
    "question": "Installing MFA to reduce account takeover risk is an example of what?",
    "options": [
      "Risk avoidance",
      "Risk mitigation",
      "Risk transfer",
      "Risk ignorance"
    ],
    "correct_idx": 1,
    "explanation": "MFA mitigates account takeover risk by adding authentication requirements and reducing the likelihood of compromise; it does not eliminate all attacks.\n- A: Avoidance would stop the activity that creates the risk rather than add authentication controls.\n- C: Transfer shifts exposure to another party; MFA directly reduces exposure.\n- D: Deploying a protective measure is an active treatment, not ignoring the risk.",
    "short_explanation_en": "MFA mitigates account takeover risk by adding authentication requirements and reducing the likelihood of compromise; it does not eliminate all attacks.",
    "question_th": "การติดตั้ง MFA เพื่อลดความเสี่ยงที่บัญชีจะถูกยึดเป็นตัวอย่างของอะไร?",
    "options_th": [
      "การหลีกเลี่ยงความเสี่ยง",
      "การลดความเสี่ยง",
      "การถ่ายโอนความเสี่ยง",
      "การเพิกเฉยต่อความเสี่ยง"
    ],
    "explanation_th": "MFA ลดโอกาสการยึดบัญชี จึงเป็น Mitigation\n- A: การหลีกเลี่ยงต้องหยุดกิจกรรมที่สร้างความเสี่ยง ไม่ใช่เพิ่มมาตรการพิสูจน์ตัวตน\n- C: การถ่ายโอนส่งต่อความเสี่ยงให้อีกฝ่าย แต่ MFA ลดโอกาสเกิดโดยตรง\n- D: การติดตั้งมาตรการป้องกันเป็นการจัดการเชิงรุก ไม่ใช่การเพิกเฉยต่อความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "MFA mitigates account takeover risk by adding authentication requirements and reducing the likelihood of compromise; it does not eliminate all attacks.",
        "th": "MFA ลดโอกาสการยึดบัญชี จึงเป็น Mitigation"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Avoidance would stop the activity that creates the risk rather than add authentication controls.",
          "text_th": "การหลีกเลี่ยงต้องหยุดกิจกรรมที่สร้างความเสี่ยง ไม่ใช่เพิ่มมาตรการพิสูจน์ตัวตน"
        },
        {
          "letter": "C",
          "text_en": "Transfer shifts exposure to another party; MFA directly reduces exposure.",
          "text_th": "การถ่ายโอนส่งต่อความเสี่ยงให้อีกฝ่าย แต่ MFA ลดโอกาสเกิดโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Deploying a protective measure is an active treatment, not ignoring the risk.",
          "text_th": "การติดตั้งมาตรการป้องกันเป็นการจัดการเชิงรุก ไม่ใช่การเพิกเฉยต่อความเสี่ยง"
        }
      ]
    }
  },
  {
    "id": 1477,
    "dom": 1,
    "difficulty": "easy",
    "question": "What is the primary purpose of the CIS Controls?",
    "options": [
      "Assign internet domain names",
      "Replace all privacy laws",
      "Issue criminal sentences",
      "Provide prioritized cybersecurity safeguards"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Internet domain-name administration is not the purpose of the CIS Controls.\nB. Incorrect: A safeguard framework does not replace applicable privacy laws.\nC. Incorrect: The CIS Controls are not a court and do not issue criminal sentences.\nD. Correct: The CIS Controls provide prioritized practical cybersecurity safeguards to help organizations strengthen their security.",
    "short_explanation_en": "The CIS Controls provide prioritized practical cybersecurity safeguards to help organizations strengthen their security.",
    "question_th": "วัตถุประสงค์หลักของ CIS Controls คืออะไร?",
    "options_th": [
      "จัดสรรชื่อโดเมนอินเทอร์เน็ต",
      "แทนกฎหมายความเป็นส่วนตัวทั้งหมด",
      "กำหนดโทษอาญา",
      "ให้มาตรการป้องกันไซเบอร์ที่จัดลำดับความสำคัญ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่หน้าที่หลัก\nB. ผิด: ไม่ลบข้อผูกพันทางกฎหมาย\nC. ผิด: ไม่ใช่หน่วยงานตุลาการ\nD. ถูก: ช่วยองค์กรเลือกการป้องกันเชิงปฏิบัติ",
    "explanation_detail": {
      "correct": {
        "en": "The CIS Controls provide prioritized practical cybersecurity safeguards to help organizations strengthen their security.",
        "th": "ช่วยองค์กรเลือกการป้องกันเชิงปฏิบัติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Internet domain-name administration is not the purpose of the CIS Controls.",
          "text_th": "ไม่ใช่หน้าที่หลัก"
        },
        {
          "letter": "B",
          "text_en": "A safeguard framework does not replace applicable privacy laws.",
          "text_th": "ไม่ลบข้อผูกพันทางกฎหมาย"
        },
        {
          "letter": "C",
          "text_en": "The CIS Controls are not a court and do not issue criminal sentences.",
          "text_th": "ไม่ใช่หน่วยงานตุลาการ"
        }
      ],
      "exam_tip": {
        "en": "The CIS Controls provide prioritized practical cybersecurity safeguards to help organizations strengthen their security.",
        "th": "CIS Controls: ช่วยองค์กรเลือกการป้องกันเชิงปฏิบัติ"
      }
    },
    "vocabulary": [
      {
        "en": "Assign internet domain names",
        "th": "จัดสรรชื่อโดเมนอินเทอร์เน็ต"
      },
      {
        "en": "Replace all privacy laws",
        "th": "แทนกฎหมายความเป็นส่วนตัวทั้งหมด"
      },
      {
        "en": "Issue criminal sentences",
        "th": "กำหนดโทษอาญา"
      },
      {
        "en": "Provide prioritized cybersecurity safeguards",
        "th": "ให้มาตรการป้องกันไซเบอร์ที่จัดลำดับความสำคัญ"
      }
    ]
  },
  {
    "id": 1053,
    "dom": 1,
    "question": "A team closes a risk-treatment action after installing a required second-approver control. A subsequent controlled test shows that one user can still authorize the transaction alone. The asset and business use have not changed. Which response best completes risk monitoring and review?",
    "options": [
      "Keep the risk closed because installation completed the approved action",
      "Record a new asset owner without revisiting the control assessment",
      "Reclassify the test as an accepted exception without authorization",
      "Reassess remaining exposure and revise the treatment using the failed test evidence"
    ],
    "correct_idx": 3,
    "explanation": "Observed control ineffectiveness challenges the assumed reduction. Monitoring should update residual-risk assessment and treatment, not equate installation with effectiveness.\n\nA: Installation alone does not demonstrate that the intended risk-reduction objective is met.\nB: Changing an ownership entry does not address the observed failure of the control.\nC: Acceptance requires appropriate authority; the failed test does not itself grant an exception.",
    "short_explanation_en": "Observed control ineffectiveness challenges the assumed reduction. Monitoring should update residual-risk assessment and treatment, not equate installation with effectiveness.",
    "question_th": "ทีมปิดงานจัดการความเสี่ยงหลังติดตั้งมาตรการที่กำหนดให้มีผู้อนุมัติคนที่สอง ต่อมาการทดสอบแบบควบคุมพบว่าผู้ใช้คนเดียวยังอนุมัติธุรกรรมได้ ทรัพย์สินและการใช้งานทางธุรกิจไม่ได้เปลี่ยน การตอบสนองใดทำให้การติดตามและทบทวนความเสี่ยงสมบูรณ์ที่สุด?",
    "options_th": [
      "คงสถานะปิดความเสี่ยง เพราะติดตั้งเสร็จตามงานที่อนุมัติแล้ว",
      "เปลี่ยนเจ้าของทรัพย์สินในทะเบียนโดยไม่ทบทวนการประเมินมาตรการ",
      "จัดการทดสอบนั้นเป็นข้อยกเว้นที่ยอมรับแล้วโดยไม่ขออนุมัติ",
      "ประเมินความเสี่ยงคงเหลือใหม่และปรับวิธีจัดการโดยใช้หลักฐานจากการทดสอบที่ไม่ผ่าน"
    ],
    "explanation_th": "การพบว่ามาตรการไม่มีประสิทธิผลทำให้ต้องทบทวนการลดความเสี่ยงที่เคยสมมติไว้ การติดตามควรปรับการประเมินความเสี่ยงคงเหลือและวิธีจัดการ ไม่ใช่ถือว่าติดตั้งแล้วเท่ากับได้ผล\n\nA: การติดตั้งเพียงอย่างเดียวไม่ได้แสดงว่าบรรลุวัตถุประสงค์ลดความเสี่ยง\nB: การแก้เจ้าของในทะเบียนไม่ได้แก้การทำงานล้มเหลวของมาตรการที่พบ\nC: การยอมรับต้องมีอำนาจที่เหมาะสม ผลทดสอบที่ไม่ผ่านไม่ได้ให้อำนาจยกเว้นด้วยตัวเอง",
    "explanation_detail": {
      "correct": {
        "en": "Observed control ineffectiveness challenges the assumed reduction. Monitoring should update residual-risk assessment and treatment, not equate installation with effectiveness.",
        "th": "การพบว่ามาตรการไม่มีประสิทธิผลทำให้ต้องทบทวนการลดความเสี่ยงที่เคยสมมติไว้ การติดตามควรปรับการประเมินความเสี่ยงคงเหลือและวิธีจัดการ ไม่ใช่ถือว่าติดตั้งแล้วเท่ากับได้ผล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Installation alone does not demonstrate that the intended risk-reduction objective is met.",
          "text_th": "การติดตั้งเพียงอย่างเดียวไม่ได้แสดงว่าบรรลุวัตถุประสงค์ลดความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Changing an ownership entry does not address the observed failure of the control.",
          "text_th": "การแก้เจ้าของในทะเบียนไม่ได้แก้การทำงานล้มเหลวของมาตรการที่พบ"
        },
        {
          "letter": "C",
          "text_en": "Acceptance requires appropriate authority; the failed test does not itself grant an exception.",
          "text_th": "การยอมรับต้องมีอำนาจที่เหมาะสม ผลทดสอบที่ไม่ผ่านไม่ได้ให้อำนาจยกเว้นด้วยตัวเอง"
        }
      ]
    }
  },
  {
    "id": 1084,
    "dom": 1,
    "question": "Which principle ensures information is accessible when needed?",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Non-repudiation"
    ],
    "correct_idx": 2,
    "explanation": "Availability means authorized users can access information and services when needed.\n- A: Confidentiality prevents unauthorized disclosure.\n- B: Integrity protects against improper changes.\n- D: Non-repudiation supports evidence of an attributed action.",
    "short_explanation_en": "Availability means authorized users can access information and services when needed.",
    "question_th": "หลักการใดทำให้มั่นใจว่าข้อมูลสามารถเข้าถึงได้เมื่อต้องการ?",
    "options_th": [
      "การรักษาความลับ (Confidentiality)",
      "ความถูกต้องสมบูรณ์ (Integrity)",
      "ความพร้อมใช้งาน (Availability)",
      "การไม่สามารถปฏิเสธการกระทำ (Non-repudiation)"
    ],
    "explanation_th": "Availability คือการทำให้ระบบและข้อมูลพร้อมใช้งานเมื่อจำเป็น\n- A: Confidentiality ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต\n- B: Integrity ป้องกันการเปลี่ยนแปลงข้อมูลอย่างไม่เหมาะสม\n- D: Non-repudiation สนับสนุนหลักฐานว่าการกระทำมาจากผู้ที่ถูกอ้างถึง",
    "explanation_detail": {
      "correct": {
        "en": "Availability means authorized users can access information and services when needed.",
        "th": "Availability คือการทำให้ระบบและข้อมูลพร้อมใช้งานเมื่อจำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Confidentiality prevents unauthorized disclosure.",
          "text_th": "Confidentiality ป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต"
        },
        {
          "letter": "B",
          "text_en": "Integrity protects against improper changes.",
          "text_th": "Integrity ป้องกันการเปลี่ยนแปลงข้อมูลอย่างไม่เหมาะสม"
        },
        {
          "letter": "D",
          "text_en": "Non-repudiation supports evidence of an attributed action.",
          "text_th": "Non-repudiation สนับสนุนหลักฐานว่าการกระทำมาจากผู้ที่ถูกอ้างถึง"
        }
      ]
    }
  },
  {
    "id": 1478,
    "dom": 1,
    "difficulty": "medium",
    "question": "A security policy is outdated after a major regulatory change. Who should approve its formal revision?",
    "options": [
      "An automated log collector",
      "Authorized management or governance body",
      "A random customer",
      "Any employee without authority"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A log collector records events and has no delegated authority to approve organizational policy.\nB. Correct: Authorized management or the designated governance body should approve the revision through the organization's policy process.\nC. Incorrect: An arbitrary customer is not the organization's authorized policy approver.\nD. Incorrect: Being an employee does not confer authority to approve formal policy revisions.",
    "short_explanation_en": "Authorized management or the designated governance body should approve the revision through the organization's policy process.",
    "question_th": "นโยบายความปลอดภัยล้าสมัยหลังข้อบังคับเปลี่ยนมาก ใครควรอนุมัติการแก้ไขอย่างเป็นทางการ?",
    "options_th": [
      "ระบบรวบรวมบันทึกอัตโนมัติ",
      "ผู้บริหารหรือหน่วยกำกับที่มีอำนาจ",
      "ลูกค้าแบบสุ่ม",
      "พนักงานใดก็ได้ที่ไม่มีอำนาจ"
    ],
    "explanation_th": "A. ผิด: ไม่มีอำนาจกำกับ\nB. ถูก: รับผิดชอบอนุมัตินโยบายตามกระบวนการองค์กร\nC. ผิด: ไม่ใช่ผู้อนุมัติ\nD. ผิด: ไม่ผ่านการอนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Authorized management or the designated governance body should approve the revision through the organization's policy process.",
        "th": "รับผิดชอบอนุมัตินโยบายตามกระบวนการองค์กร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A log collector records events and has no delegated authority to approve organizational policy.",
          "text_th": "ไม่มีอำนาจกำกับ"
        },
        {
          "letter": "C",
          "text_en": "An arbitrary customer is not the organization's authorized policy approver.",
          "text_th": "ไม่ใช่ผู้อนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "Being an employee does not confer authority to approve formal policy revisions.",
          "text_th": "ไม่ผ่านการอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Authorized management or the designated governance body should approve the revision through the organization's policy process.",
        "th": "Policy governance: รับผิดชอบอนุมัตินโยบายตามกระบวนการองค์กร"
      }
    },
    "vocabulary": [
      {
        "en": "An automated log collector",
        "th": "ระบบรวบรวมบันทึกอัตโนมัติ"
      },
      {
        "en": "Authorized management or governance body",
        "th": "ผู้บริหารหรือหน่วยกำกับที่มีอำนาจ"
      },
      {
        "en": "A random customer",
        "th": "ลูกค้าแบบสุ่ม"
      },
      {
        "en": "Any employee without authority",
        "th": "พนักงานใดก็ได้ที่ไม่มีอำนาจ"
      }
    ]
  },
  {
    "id": 1052,
    "dom": 1,
    "question": "A team's approved matrix rates high-likelihood/high-impact risks as Critical and high-likelihood/low-impact risks as Medium. Issue A has 40 findings, high likelihood and low business impact. Issue B has two findings, high likelihood and high business impact. Policy treats Critical risks before Medium risks. Which priority follows this assessment?",
    "options": [
      "Treat A first because its larger finding count establishes greater risk",
      "Treat B first because its likelihood and impact place it in the Critical category",
      "Treat both as equal because their likelihood ratings are the same",
      "Postpone both because no monetary loss estimates are available"
    ],
    "correct_idx": 1,
    "explanation": "The supplied matrix and treatment policy prioritize B. Finding counts alone do not determine the assessed business risk.\n\nA: The policy uses likelihood and impact, not the raw number of findings.\nC: Equal likelihood does not erase the stated difference in business impact.\nD: The approved qualitative matrix supports this priority without monetary estimates.",
    "short_explanation_en": "The supplied matrix and treatment policy prioritize B. Finding counts alone do not determine the assessed business risk.",
    "question_th": "เมทริกซ์ที่ทีมอนุมัติจัดความเสี่ยงที่มีโอกาสเกิดสูงและผลกระทบสูงเป็น Critical ส่วนโอกาสเกิดสูงและผลกระทบต่ำเป็น Medium ประเด็น A มีข้อค้นพบ 40 รายการ โอกาสเกิดสูง และผลกระทบทางธุรกิจต่ำ ประเด็น B มีสองรายการ โอกาสเกิดสูง และผลกระทบทางธุรกิจสูง นโยบายให้จัดการ Critical ก่อน Medium การจัดลำดับใดเป็นไปตามการประเมินนี้?",
    "options_th": [
      "จัดการ A ก่อน เพราะจำนวนข้อค้นพบมากกว่ายืนยันว่าความเสี่ยงสูงกว่า",
      "จัดการ B ก่อน เพราะโอกาสเกิดและผลกระทบทำให้อยู่ในกลุ่ม Critical",
      "จัดทั้งสองให้เท่ากัน เพราะมีระดับโอกาสเกิดเท่ากัน",
      "เลื่อนทั้งสองออกไป เพราะไม่มีค่าประมาณความเสียหายเป็นเงิน"
    ],
    "explanation_th": "เมทริกซ์และนโยบายที่ให้มาจัด B ไว้ก่อน จำนวนข้อค้นพบเพียงอย่างเดียวไม่ได้กำหนดความเสี่ยงทางธุรกิจที่ประเมิน\n\nA: นโยบายใช้โอกาสเกิดและผลกระทบ ไม่ใช่จำนวนข้อค้นพบดิบ\nC: โอกาสเกิดเท่ากันไม่ได้ลบความแตกต่างของผลกระทบทางธุรกิจที่ระบุ\nD: เมทริกซ์เชิงคุณภาพที่อนุมัติรองรับการจัดลำดับนี้ได้โดยไม่ต้องประมาณเป็นเงิน",
    "explanation_detail": {
      "correct": {
        "en": "The supplied matrix and treatment policy prioritize B. Finding counts alone do not determine the assessed business risk.",
        "th": "เมทริกซ์และนโยบายที่ให้มาจัด B ไว้ก่อน จำนวนข้อค้นพบเพียงอย่างเดียวไม่ได้กำหนดความเสี่ยงทางธุรกิจที่ประเมิน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The policy uses likelihood and impact, not the raw number of findings.",
          "text_th": "นโยบายใช้โอกาสเกิดและผลกระทบ ไม่ใช่จำนวนข้อค้นพบดิบ"
        },
        {
          "letter": "C",
          "text_en": "Equal likelihood does not erase the stated difference in business impact.",
          "text_th": "โอกาสเกิดเท่ากันไม่ได้ลบความแตกต่างของผลกระทบทางธุรกิจที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "The approved qualitative matrix supports this priority without monetary estimates.",
          "text_th": "เมทริกซ์เชิงคุณภาพที่อนุมัติรองรับการจัดลำดับนี้ได้โดยไม่ต้องประมาณเป็นเงิน"
        }
      ]
    }
  },
  {
    "id": 1107,
    "dom": 1,
    "question": "What should an organization identify FIRST when beginning a risk assessment?",
    "options": [
      "Relevant assets and context",
      "A final insurance claim",
      "The incident press release",
      "A new logo"
    ],
    "correct_idx": 0,
    "explanation": "Identifying the relevant assets, scope, and context establishes what needs protection before threats, likelihood, and impacts can be meaningfully assessed.\n- B: An insurance claim concerns an incurred loss rather than establishing assessment scope.\n- C: An incident press release communicates an event rather than identifying the assets and context of a risk assessment.\n- D: A logo does not define the scope or protected assets of a security risk assessment.",
    "short_explanation_en": "Identifying the relevant assets, scope, and context establishes what needs protection before threats, likelihood, and impacts can be meaningfully assessed.",
    "question_th": "องค์กรควรระบุสิ่งใดเป็นอันดับแรกเมื่อเริ่มประเมินความเสี่ยง?",
    "options_th": [
      "สินทรัพย์และบริบทที่เกี่ยวข้อง",
      "การเรียกร้องค่าสินไหมขั้นสุดท้าย",
      "ข่าวประชาสัมพันธ์เหตุการณ์",
      "โลโก้ใหม่"
    ],
    "explanation_th": "ต้องเข้าใจบริบทและสินทรัพย์ก่อนประเมินภัยคุกคามและผลกระทบ\n- B: การเรียกร้องค่าสินไหมเกี่ยวกับความสูญเสียที่เกิดขึ้น ไม่ใช่การกำหนดขอบเขตการประเมิน\n- C: ข่าวประชาสัมพันธ์ใช้สื่อสารเหตุการณ์ ไม่ใช่ระบุสินทรัพย์และบริบทในการประเมินความเสี่ยง\n- D: โลโก้ไม่ได้กำหนดขอบเขตหรือสินทรัพย์ที่ต้องปกป้องในการประเมินความเสี่ยงด้านความปลอดภัย",
    "explanation_detail": {
      "correct": {
        "en": "Identifying the relevant assets, scope, and context establishes what needs protection before threats, likelihood, and impacts can be meaningfully assessed.",
        "th": "ต้องเข้าใจบริบทและสินทรัพย์ก่อนประเมินภัยคุกคามและผลกระทบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An insurance claim concerns an incurred loss rather than establishing assessment scope.",
          "text_th": "การเรียกร้องค่าสินไหมเกี่ยวกับความสูญเสียที่เกิดขึ้น ไม่ใช่การกำหนดขอบเขตการประเมิน"
        },
        {
          "letter": "C",
          "text_en": "An incident press release communicates an event rather than identifying the assets and context of a risk assessment.",
          "text_th": "ข่าวประชาสัมพันธ์ใช้สื่อสารเหตุการณ์ ไม่ใช่ระบุสินทรัพย์และบริบทในการประเมินความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "A logo does not define the scope or protected assets of a security risk assessment.",
          "text_th": "โลโก้ไม่ได้กำหนดขอบเขตหรือสินทรัพย์ที่ต้องปกป้องในการประเมินความเสี่ยงด้านความปลอดภัย"
        }
      ]
    }
  },
  {
    "id": 1479,
    "dom": 1,
    "difficulty": "easy",
    "question": "A user types an account name before entering a password. What does the account name provide?",
    "options": [
      "Authorization",
      "Accounting",
      "Identification",
      "Non-repudiation"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Authorization determines permitted actions and resources, not the identity claimed by an account name.\nB. Incorrect: Accounting records activity for review and attribution.\nC. Correct: An account name identifies the account the user claims; it does not by itself verify control of that account.\nD. Incorrect: Non-repudiation supports evidence of an action rather than merely naming an account.",
    "short_explanation_en": "An account name identifies the account the user claims; it does not by itself verify control of that account.",
    "question_th": "ผู้ใช้กรอกชื่อบัญชีก่อนรหัสผ่าน ชื่อบัญชีทำหน้าที่อะไร?",
    "options_th": [
      "การกำหนดสิทธิ์",
      "การบันทึกกิจกรรม",
      "การระบุตัวตน",
      "การไม่สามารถปฏิเสธการกระทำ"
    ],
    "explanation_th": "A. ผิด: กำหนดสิ่งที่ทำได้\nB. ผิด: เก็บหลักฐานกิจกรรม\nC. ถูก: ระบุว่าผู้ใช้อ้างว่าเป็นใคร\nD. ผิด: สนับสนุนหลักฐานการกระทำ",
    "explanation_detail": {
      "correct": {
        "en": "An account name identifies the account the user claims; it does not by itself verify control of that account.",
        "th": "ระบุว่าผู้ใช้อ้างว่าเป็นใคร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authorization determines permitted actions and resources, not the identity claimed by an account name.",
          "text_th": "กำหนดสิ่งที่ทำได้"
        },
        {
          "letter": "B",
          "text_en": "Accounting records activity for review and attribution.",
          "text_th": "เก็บหลักฐานกิจกรรม"
        },
        {
          "letter": "D",
          "text_en": "Non-repudiation supports evidence of an action rather than merely naming an account.",
          "text_th": "สนับสนุนหลักฐานการกระทำ"
        }
      ],
      "exam_tip": {
        "en": "An account name identifies the account the user claims; it does not by itself verify control of that account.",
        "th": "Identification: ระบุว่าผู้ใช้อ้างว่าเป็นใคร"
      }
    },
    "vocabulary": [
      {
        "en": "Authorization",
        "th": "การกำหนดสิทธิ์"
      },
      {
        "en": "Accounting",
        "th": "การบันทึกกิจกรรม"
      },
      {
        "en": "Identification",
        "th": "การระบุตัวตน"
      },
      {
        "en": "Non-repudiation",
        "th": "การไม่สามารถปฏิเสธการกระทำ"
      }
    ]
  },
  {
    "id": 1269,
    "dom": 1,
    "question": "An administrator records which users accessed a sensitive system, when they logged in, and what actions they performed. Which AAA component is being implemented?",
    "options": [
      "Authorization",
      "Authentication",
      "Identification",
      "Accounting"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Authorization grants or denies requested actions; it does not supply the activity history described.\nB. Incorrect: Authentication verifies a claimed identity; logging what users did after access is a different function.\nC. Incorrect: Identification supplies an identity claim, such as an account name; it does not record a session's actions.\nD. Correct: Accounting records access and activity, providing a history that supports auditing and accountability.",
    "short_explanation_en": "Accounting records access and activity, providing a history that supports auditing and accountability.",
    "question_th": "ผู้ดูแลระบบบันทึกว่าผู้ใช้คนใดเข้าถึงระบบที่มีความอ่อนไหว เข้าสู่ระบบเมื่อใด และทำกิจกรรมอะไร นี่คือองค์ประกอบใดของ AAA?",
    "options_th": [
      "การกำหนดสิทธิ์",
      "การพิสูจน์ตัวตน",
      "การระบุตัวตน",
      "การบันทึกกิจกรรม"
    ],
    "explanation_th": "A. ผิด — Authorization อนุญาตหรือปฏิเสธการกระทำที่ร้องขอ ไม่ใช่การจัดทำประวัติกิจกรรมตามที่โจทย์ระบุ\nB. ผิด — Authentication พิสูจน์ตัวตนที่อ้าง ส่วนการบันทึกสิ่งที่ผู้ใช้ทำหลังเข้าถึงระบบเป็นอีกหน้าที่หนึ่ง\nC. ผิด — Identification ระบุตัวตนที่อ้าง เช่น ชื่อบัญชี ไม่ใช่การบันทึกกิจกรรมตลอดเซสชัน\nD. ถูก — Accounting บันทึกการเข้าถึงและกิจกรรม เพื่อให้มีประวัติที่ช่วยตรวจสอบย้อนหลังและระบุความรับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "Accounting records access and activity, providing a history that supports auditing and accountability.",
        "th": "Accounting บันทึกการเข้าถึงและกิจกรรม เพื่อให้มีประวัติที่ช่วยตรวจสอบย้อนหลังและระบุความรับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authorization grants or denies requested actions; it does not supply the activity history described.",
          "text_th": "Authorization อนุญาตหรือปฏิเสธการกระทำที่ร้องขอ ไม่ใช่การจัดทำประวัติกิจกรรมตามที่โจทย์ระบุ"
        },
        {
          "letter": "B",
          "text_en": "Authentication verifies a claimed identity; logging what users did after access is a different function.",
          "text_th": "Authentication พิสูจน์ตัวตนที่อ้าง ส่วนการบันทึกสิ่งที่ผู้ใช้ทำหลังเข้าถึงระบบเป็นอีกหน้าที่หนึ่ง"
        },
        {
          "letter": "C",
          "text_en": "Identification supplies an identity claim, such as an account name; it does not record a session's actions.",
          "text_th": "Identification ระบุตัวตนที่อ้าง เช่น ชื่อบัญชี ไม่ใช่การบันทึกกิจกรรมตลอดเซสชัน"
        }
      ],
      "exam_tip": {
        "en": "For AAA questions, records of who did what and when point to accounting.",
        "th": "ในคำถาม AAA หลักฐานว่าใครทำอะไรและเมื่อใดชี้ไปที่ accounting"
      }
    }
  },
  {
    "id": 1050,
    "dom": 1,
    "question": "A risk model estimates a loss of USD12,000 for each specified event and an average occurrence rate of 0.25 events per year. Using ALE = single-event loss × annual occurrence rate, what is the annualized loss estimate?",
    "options": [
      "USD12,000 per year",
      "USD48,000 per year",
      "USD3,000 per year",
      "USD3,000 per event"
    ],
    "correct_idx": 2,
    "explanation": "12,000 × 0.25 = 3,000 dollars per year. It is a model-based annual expectation, not a guarantee of spending or loss in any one year.\n\nA: This ignores the occurrence rate and treats the single-event loss as an annual amount.\nB: Dividing by 0.25 reverses the required annualization; the given rate must be multiplied.\nD: The amount is annualized; the supplied loss per event remains 12,000 dollars.",
    "short_explanation_en": "12,000 × 0.25 = 3,000 dollars per year. It is a model-based annual expectation, not a guarantee of spending or loss in any one year.",
    "question_th": "แบบจำลองความเสี่ยงประมาณความเสียหาย 12,000 ดอลลาร์สหรัฐต่อเหตุการณ์ที่ระบุ และอัตราเกิดเฉลี่ย 0.25 เหตุการณ์ต่อปี เมื่อใช้ ALE = ความเสียหายต่อเหตุการณ์ × อัตราเกิดรายปี ค่าความเสียหายรายปีโดยประมาณเท่ากับเท่าใด?",
    "options_th": [
      "12,000 ดอลลาร์สหรัฐต่อปี",
      "48,000 ดอลลาร์สหรัฐต่อปี",
      "3,000 ดอลลาร์สหรัฐต่อปี",
      "3,000 ดอลลาร์สหรัฐต่อเหตุการณ์"
    ],
    "explanation_th": "12,000 × 0.25 = 3,000 ดอลลาร์ต่อปี เป็นค่าคาดหมายรายปีจากแบบจำลอง ไม่ใช่การรับประกันค่าใช้จ่ายหรือความเสียหายในปีใดปีหนึ่ง\n\nA: เป็นการละเลยอัตราเกิดและนำความเสียหายต่อเหตุการณ์มาเป็นค่ารายปี\nB: การหารด้วย 0.25 สวนทางกับสูตรรายปีที่กำหนด ต้องคูณด้วยอัตราเกิด\nD: จำนวนนี้เป็นค่ารายปี ส่วนความเสียหายต่อเหตุการณ์ที่ให้มายังคงเป็น 12,000 ดอลลาร์",
    "explanation_detail": {
      "correct": {
        "en": "12,000 × 0.25 = 3,000 dollars per year. It is a model-based annual expectation, not a guarantee of spending or loss in any one year.",
        "th": "12,000 × 0.25 = 3,000 ดอลลาร์ต่อปี เป็นค่าคาดหมายรายปีจากแบบจำลอง ไม่ใช่การรับประกันค่าใช้จ่ายหรือความเสียหายในปีใดปีหนึ่ง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This ignores the occurrence rate and treats the single-event loss as an annual amount.",
          "text_th": "เป็นการละเลยอัตราเกิดและนำความเสียหายต่อเหตุการณ์มาเป็นค่ารายปี"
        },
        {
          "letter": "B",
          "text_en": "Dividing by 0.25 reverses the required annualization; the given rate must be multiplied.",
          "text_th": "การหารด้วย 0.25 สวนทางกับสูตรรายปีที่กำหนด ต้องคูณด้วยอัตราเกิด"
        },
        {
          "letter": "D",
          "text_en": "The amount is annualized; the supplied loss per event remains 12,000 dollars.",
          "text_th": "จำนวนนี้เป็นค่ารายปี ส่วนความเสียหายต่อเหตุการณ์ที่ให้มายังคงเป็น 12,000 ดอลลาร์"
        }
      ]
    }
  },
  {
    "id": 1480,
    "dom": 1,
    "difficulty": "medium",
    "question": "An analyst is assigned a task beyond their competence and requests qualified assistance to deliver reliable work. Which canon is MOST directly supported?",
    "options": [
      "Canon 1",
      "Canon 4",
      "Canon 3",
      "Canon 2"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Canon 1 emphasizes society, the common good, public trust and infrastructure rather than specifically competent service to a principal.\nB. Incorrect: Canon 4 concerns advancing and protecting the profession.\nC. Correct: Seeking qualified assistance to deliver competent and diligent service to the principal most directly supports Canon 3.\nD. Incorrect: Canon 2 concerns honest, just, responsible and lawful conduct generally; competent service to a principal is the more specific Canon 3 focus.",
    "short_explanation_en": "Seeking qualified assistance to deliver competent and diligent service to the principal most directly supports Canon 3.",
    "question_th": "นักวิเคราะห์ได้รับงานเกินความสามารถและขอความช่วยเหลือจากผู้มีคุณสมบัติเพื่อส่งมอบงานที่เชื่อถือได้ สนับสนุนหลักข้อใดโดยตรงที่สุด?",
    "options_th": [
      "หลักข้อ 1",
      "หลักข้อ 4",
      "หลักข้อ 3",
      "หลักข้อ 2"
    ],
    "explanation_th": "A. ผิด: เน้นสังคมและประโยชน์ส่วนรวม\nB. ผิด: เน้นพัฒนาและปกป้องวิชาชีพ\nC. ถูก: ให้บริการอย่างขยันและมีความสามารถแก่ผู้ว่าจ้าง\nD. ผิด: เน้นความซื่อสัตย์และความรับผิดชอบทั่วไป",
    "explanation_detail": {
      "correct": {
        "en": "Seeking qualified assistance to deliver competent and diligent service to the principal most directly supports Canon 3.",
        "th": "ให้บริการอย่างขยันและมีความสามารถแก่ผู้ว่าจ้าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Canon 1 emphasizes society, the common good, public trust and infrastructure rather than specifically competent service to a principal.",
          "text_th": "เน้นสังคมและประโยชน์ส่วนรวม"
        },
        {
          "letter": "B",
          "text_en": "Canon 4 concerns advancing and protecting the profession.",
          "text_th": "เน้นพัฒนาและปกป้องวิชาชีพ"
        },
        {
          "letter": "D",
          "text_en": "Canon 2 concerns honest, just, responsible and lawful conduct generally; competent service to a principal is the more specific Canon 3 focus.",
          "text_th": "เน้นความซื่อสัตย์และความรับผิดชอบทั่วไป"
        }
      ],
      "exam_tip": {
        "en": "Seeking qualified assistance to deliver competent and diligent service to the principal most directly supports Canon 3.",
        "th": "Canon 3: ให้บริการอย่างขยันและมีความสามารถแก่ผู้ว่าจ้าง"
      }
    },
    "vocabulary": [
      {
        "en": "Canon 1",
        "th": "หลักข้อ 1"
      },
      {
        "en": "Canon 4",
        "th": "หลักข้อ 4"
      },
      {
        "en": "Canon 3",
        "th": "หลักข้อ 3"
      },
      {
        "en": "Canon 2",
        "th": "หลักข้อ 2"
      }
    ]
  },
  {
    "id": 1092,
    "dom": 1,
    "question": "A user enters a password and a one-time code. Which AAA function is performed?",
    "options": [
      "Authorization",
      "Authentication",
      "Accounting",
      "Classification"
    ],
    "correct_idx": 1,
    "explanation": "Checking a password and one-time code performs authentication by verifying the user's claimed identity.\n- A: Authorization determines permitted actions after identity is established.\n- C: Accounting records activity rather than verifying credentials.\n- D: Classification assigns information to categories rather than checking identity.",
    "short_explanation_en": "Checking a password and one-time code performs authentication by verifying the user's claimed identity.",
    "question_th": "ผู้ใช้ป้อนรหัสผ่านและรหัสใช้ครั้งเดียว กำลังดำเนินการตามหน้าที่ใดของ AAA?",
    "options_th": [
      "การกำหนดสิทธิ์ (Authorization)",
      "การพิสูจน์ตัวตน (Authentication)",
      "การบันทึกกิจกรรม (Accounting)",
      "การจัดประเภท (Classification)"
    ],
    "explanation_th": "Password และ OTP ใช้พิสูจน์ตัวตน\n- A: Authorization กำหนดการกระทำที่อนุญาตหลังจากยืนยันตัวตนแล้ว\n- C: Accounting บันทึกกิจกรรม ไม่ใช่ตรวจสอบข้อมูลรับรอง\n- D: Classification จัดข้อมูลเป็นประเภท ไม่ใช่ตรวจสอบตัวตน",
    "explanation_detail": {
      "correct": {
        "en": "Checking a password and one-time code performs authentication by verifying the user's claimed identity.",
        "th": "Password และ OTP ใช้พิสูจน์ตัวตน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authorization determines permitted actions after identity is established.",
          "text_th": "Authorization กำหนดการกระทำที่อนุญาตหลังจากยืนยันตัวตนแล้ว"
        },
        {
          "letter": "C",
          "text_en": "Accounting records activity rather than verifying credentials.",
          "text_th": "Accounting บันทึกกิจกรรม ไม่ใช่ตรวจสอบข้อมูลรับรอง"
        },
        {
          "letter": "D",
          "text_en": "Classification assigns information to categories rather than checking identity.",
          "text_th": "Classification จัดข้อมูลเป็นประเภท ไม่ใช่ตรวจสอบตัวตน"
        }
      ]
    }
  },
  {
    "id": 586,
    "dom": 1,
    "question": "An organization's primary datacenter is equipped with an uninterruptible power supply (UPS) system that sustains server operations for up to 30 minutes during a blackout. To ensure continuous availability during an extended utility power outage lasting several days, which mechanism should the organization deploy?",
    "options": [
      "An on-site auxiliary diesel generator with dedicated fuel reserves",
      "Redundant server power supplies connected to the same electrical breaker panel",
      "A storage area network (SAN) utilizing RAID 1 disk mirroring",
      "Daily off-site magnetic tape backups stored in an archival facility"
    ],
    "correct_idx": 0,
    "explanation": "An auxiliary generator supplies longer-duration backup power while a UPS bridges the startup interval. Sustaining operation for days also requires suitable capacity, fuel, maintenance and tested transfer arrangements; the generator label alone is not an availability guarantee. Redundant power supplies connected to the same electrical panel will both fail if utility power is lost. RAID disk mirroring protects against individual drive failures, not power loss. Tape backups provide data restoration following a disaster, but cannot keep active systems running during a power interruption.",
    "short_explanation_en": "A UPS bridges generator startup; a suitably supported generator can provide longer-duration backup power.",
    "question_th": "ศูนย์ข้อมูลหลักขององค์กรมีการติดตั้งระบบจ่ายไฟสำรองแบบต่อเนื่อง (UPS) ซึ่งสามารถจ่ายพลังงานให้เซิร์ฟเวอร์ทำงานได้นานสูงสุด 30 นาทีเมื่อไฟดับ หากต้องการรักษาความพร้อมใช้งานอย่างต่อเนื่องในกรณีที่ไฟฟ้าดับเป็นเวลานานหลายวัน องค์กรควรติดตั้งกลไกใด?",
    "options_th": [
      "เครื่องกำเนิดไฟฟ้าดีเซลสำรองในพื้นที่ (Auxiliary generator) พร้อมถังน้ำมันเชื้อเพลิงสำรอง",
      "พาวเวอร์ซัพพลายแบบสำรองในเซิร์ฟเวอร์ที่เสียบเข้ากับแผงวงจรไฟฟ้าเดียวกัน",
      "ระบบเครือข่ายจัดเก็บข้อมูล (SAN) ที่ใช้การจำลองข้อมูลแบบ RAID 1",
      "การสำรองข้อมูลลงเทปแม่เหล็กทุกวันแล้วนำไปเก็บไว้ที่สถานที่จัดเก็บภายนอก"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: เครื่องกำเนิดไฟฟ้าสำรองจ่ายไฟระยะยาวกว่า โดย UPS จ่ายไฟเชื่อมช่วงเริ่มเดินเครื่อง การทำงานต่อเนื่องหลายวันยังต้องมีความจุ เชื้อเพลิง การบำรุงรักษา และระบบสลับจ่ายไฟที่ทดสอบแล้ว ชื่ออุปกรณ์เพียงอย่างเดียวไม่รับประกัน Availability\n- ข้อ B ไม่ถูกต้อง: พาวเวอร์ซัพพลายคู่ที่ต่อกับแผงไฟเดียวกันจะดับพร้อมกันเมื่อไฟดับทั้งอาคาร\n- ข้อ C ไม่ถูกต้อง: RAID ป้องกันความเสียหายจากฮาร์ดดิสก์พัง ไม่ได้ป้องกันไฟฟ้าดับ\n- ข้อ D ไม่ถูกต้อง: เทปสำรองข้อมูลใช้สำหรับการกู้คืนข้อมูล (Recovery) ไม่สามารถทำให้ระบบออนไลน์ต่อเนื่องระหว่างไฟดับได้",
    "explanation_detail": {
      "correct": {
        "en": "An auxiliary generator supplies longer-duration backup power while a UPS bridges the startup interval. Sustaining operation for days also requires suitable capacity, fuel, maintenance and tested transfer arrangements; the generator label alone is not an availability guarantee.",
        "th": "เครื่องกำเนิดไฟฟ้าสำรองจ่ายไฟระยะยาวกว่า โดย UPS จ่ายไฟเชื่อมช่วงเริ่มเดินเครื่อง การทำงานต่อเนื่องหลายวันยังต้องมีความจุ เชื้อเพลิง การบำรุงรักษา และระบบสลับจ่ายไฟที่ทดสอบแล้ว ชื่ออุปกรณ์เพียงอย่างเดียวไม่รับประกัน Availability"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Redundant power supplies connected to the same electrical panel will both fail if utility power is lost.",
          "text_th": "พาวเวอร์ซัพพลายคู่ที่ต่อกับแผงไฟเดียวกันจะดับพร้อมกันเมื่อไฟดับทั้งอาคาร"
        },
        {
          "letter": "C",
          "text_en": "RAID disk mirroring protects against individual drive failures, not power loss.",
          "text_th": "RAID ป้องกันความเสียหายจากฮาร์ดดิสก์พัง ไม่ได้ป้องกันไฟฟ้าดับ"
        },
        {
          "letter": "D",
          "text_en": "Tape backups provide data restoration following a disaster, but cannot keep active systems running during a power interruption.",
          "text_th": "เทปสำรองข้อมูลใช้สำหรับการกู้คืนข้อมูล (Recovery) ไม่สามารถทำให้ระบบออนไลน์ต่อเนื่องระหว่างไฟดับได้"
        }
      ]
    }
  },
  {
    "id": 1481,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which item is an example of personally identifiable information?",
    "options": [
      "A person's passport number",
      "Generic software version",
      "Public weather forecast",
      "Empty form template"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A passport number is linked to an individual and is an example of personally identifiable information.\nB. Incorrect: A generic software version alone does not identify a person in the stated context.\nC. Incorrect: A public weather forecast is not personal information about an identifiable person.\nD. Incorrect: An empty template contains no completed personal data.",
    "short_explanation_en": "A passport number is linked to an individual and is an example of personally identifiable information.",
    "question_th": "ข้อใดเป็นตัวอย่างข้อมูลที่ระบุตัวบุคคลได้?",
    "options_th": [
      "หมายเลขหนังสือเดินทางของบุคคล",
      "รุ่นซอฟต์แวร์ทั่วไป",
      "พยากรณ์อากาศสาธารณะ",
      "แบบฟอร์มเปล่า"
    ],
    "explanation_th": "A. ถูก: เชื่อมโยงกับบุคคลได้\nB. ผิด: ไม่ระบุบุคคล\nC. ผิด: ไม่ระบุบุคคล\nD. ผิด: ไม่มีข้อมูลบุคคล",
    "explanation_detail": {
      "correct": {
        "en": "A passport number is linked to an individual and is an example of personally identifiable information.",
        "th": "เชื่อมโยงกับบุคคลได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A generic software version alone does not identify a person in the stated context.",
          "text_th": "ไม่ระบุบุคคล"
        },
        {
          "letter": "C",
          "text_en": "A public weather forecast is not personal information about an identifiable person.",
          "text_th": "ไม่ระบุบุคคล"
        },
        {
          "letter": "D",
          "text_en": "An empty template contains no completed personal data.",
          "text_th": "ไม่มีข้อมูลบุคคล"
        }
      ],
      "exam_tip": {
        "en": "A passport number is linked to an individual and is an example of personally identifiable information.",
        "th": "Privacy: เชื่อมโยงกับบุคคลได้"
      }
    },
    "vocabulary": [
      {
        "en": "A person's passport number",
        "th": "หมายเลขหนังสือเดินทางของบุคคล"
      },
      {
        "en": "Generic software version",
        "th": "รุ่นซอฟต์แวร์ทั่วไป"
      },
      {
        "en": "Public weather forecast",
        "th": "พยากรณ์อากาศสาธารณะ"
      },
      {
        "en": "Empty form template",
        "th": "แบบฟอร์มเปล่า"
      }
    ]
  },
  {
    "id": 1265,
    "dom": 1,
    "question": "An organization regularly reviews whether previously implemented security controls remain effective. Which risk management activity does this represent?",
    "options": [
      "Risk monitoring",
      "Risk avoidance",
      "Risk identification",
      "Risk transfer"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Risk monitoring checks changes in risk and whether implemented controls continue to work as intended.\nB. Incorrect: Risk avoidance stops or avoids the activity causing the risk; reviewing controls does not stop that activity.\nC. Incorrect: Risk identification discovers and describes risks; this scenario emphasizes reviewing controls already in use.\nD. Incorrect: Risk transfer allocates specified consequences to another party, such as through insurance; no such arrangement is described.",
    "short_explanation_en": "Risk monitoring checks changes in risk and whether implemented controls continue to work as intended.",
    "question_th": "องค์กรตรวจสอบเป็นประจำว่ามาตรการรักษาความปลอดภัยที่นำมาใช้ก่อนหน้านี้ยังมีประสิทธิผลหรือไม่ นี่คือกิจกรรมใดในการบริหารความเสี่ยง?",
    "options_th": [
      "การติดตามความเสี่ยง",
      "การหลีกเลี่ยงความเสี่ยง",
      "การระบุความเสี่ยง",
      "การถ่ายโอนความเสี่ยง"
    ],
    "explanation_th": "A. ถูก — การติดตามความเสี่ยงตรวจสอบการเปลี่ยนแปลงของความเสี่ยงและดูว่ามาตรการที่ใช้ยังทำงานได้ตามที่ตั้งใจหรือไม่\nB. ผิด — การหลีกเลี่ยงความเสี่ยงคือการหยุดหรือไม่ทำกิจกรรมที่ก่อความเสี่ยง การทบทวนมาตรการไม่ได้หยุดกิจกรรมนั้น\nC. ผิด — การระบุความเสี่ยงคือการค้นหาและอธิบายความเสี่ยง แต่สถานการณ์นี้เน้นทบทวนมาตรการที่ใช้อยู่แล้ว\nD. ผิด — การถ่ายโอนความเสี่ยงคือการให้บุคคลอื่นรับผลกระทบบางส่วน เช่น ผ่านประกันภัย โจทย์ไม่ได้กล่าวถึงข้อตกลงเช่นนั้น",
    "explanation_detail": {
      "correct": {
        "en": "Risk monitoring checks changes in risk and whether implemented controls continue to work as intended.",
        "th": "การติดตามความเสี่ยงตรวจสอบการเปลี่ยนแปลงของความเสี่ยงและดูว่ามาตรการที่ใช้ยังทำงานได้ตามที่ตั้งใจหรือไม่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk avoidance stops or avoids the activity causing the risk; reviewing controls does not stop that activity.",
          "text_th": "การหลีกเลี่ยงความเสี่ยงคือการหยุดหรือไม่ทำกิจกรรมที่ก่อความเสี่ยง การทบทวนมาตรการไม่ได้หยุดกิจกรรมนั้น"
        },
        {
          "letter": "C",
          "text_en": "Risk identification discovers and describes risks; this scenario emphasizes reviewing controls already in use.",
          "text_th": "การระบุความเสี่ยงคือการค้นหาและอธิบายความเสี่ยง แต่สถานการณ์นี้เน้นทบทวนมาตรการที่ใช้อยู่แล้ว"
        },
        {
          "letter": "D",
          "text_en": "Risk transfer allocates specified consequences to another party, such as through insurance; no such arrangement is described.",
          "text_th": "การถ่ายโอนความเสี่ยงคือการให้บุคคลอื่นรับผลกระทบบางส่วน เช่น ผ่านประกันภัย โจทย์ไม่ได้กล่าวถึงข้อตกลงเช่นนั้น"
        }
      ],
      "exam_tip": {
        "en": "When controls already exist, checking their continuing effectiveness points to monitoring.",
        "th": "เมื่อมีมาตรการอยู่แล้ว การตรวจว่ายังมีประสิทธิผลต่อไปหรือไม่ชี้ไปที่การติดตาม"
      }
    }
  },
  {
    "id": 1125,
    "dom": 1,
    "question": "A professional discovers a serious risk to public safety. Which ethical consideration should take precedence?",
    "options": [
      "Protecting public safety and trust",
      "Avoiding any inconvenience to management",
      "Protecting personal reputation first",
      "Concealing the issue permanently"
    ],
    "correct_idx": 0,
    "explanation": "Protecting public safety and trust follows the first ISC2 ethics canon's emphasis on society and the common good. Response should use appropriate lawful channels.\n- B: Management convenience does not take precedence over a serious public safety risk.\n- C: Personal reputation does not override the duty to protect the public.\n- D: Permanent concealment leaves the public exposed and prevents appropriate action.",
    "short_explanation_en": "Protecting public safety and trust follows the first ISC2 ethics canon's emphasis on society and the common good. Response should use appropriate lawful channels.",
    "question_th": "ผู้ประกอบวิชาชีพพบความเสี่ยงร้ายแรงต่อความปลอดภัยของประชาชน ควรให้ความสำคัญกับข้อพิจารณาทางจริยธรรมใดก่อน?",
    "options_th": [
      "ปกป้องความปลอดภัยและความไว้วางใจของสาธารณชน",
      "หลีกเลี่ยงความไม่สะดวกทุกอย่างที่จะเกิดแก่ฝ่ายบริหาร",
      "ปกป้องชื่อเสียงส่วนตัวก่อน",
      "ปกปิดปัญหาไว้อย่างถาวร"
    ],
    "explanation_th": "Canon 1 เน้นปกป้องสังคมและประโยชน์ส่วนรวม\n- B: ความสะดวกของฝ่ายบริหารไม่ได้สำคัญกว่าความเสี่ยงร้ายแรงต่อประชาชน\n- C: ชื่อเสียงส่วนตัวไม่ได้อยู่เหนือหน้าที่ปกป้องสาธารณชน\n- D: การปกปิดถาวรทำให้ประชาชนยังเสี่ยงและขัดขวางการจัดการที่เหมาะสม",
    "explanation_detail": {
      "correct": {
        "en": "Protecting public safety and trust follows the first ISC2 ethics canon's emphasis on society and the common good. Response should use appropriate lawful channels.",
        "th": "Canon 1 เน้นปกป้องสังคมและประโยชน์ส่วนรวม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Management convenience does not take precedence over a serious public safety risk.",
          "text_th": "ความสะดวกของฝ่ายบริหารไม่ได้สำคัญกว่าความเสี่ยงร้ายแรงต่อประชาชน"
        },
        {
          "letter": "C",
          "text_en": "Personal reputation does not override the duty to protect the public.",
          "text_th": "ชื่อเสียงส่วนตัวไม่ได้อยู่เหนือหน้าที่ปกป้องสาธารณชน"
        },
        {
          "letter": "D",
          "text_en": "Permanent concealment leaves the public exposed and prevents appropriate action.",
          "text_th": "การปกปิดถาวรทำให้ประชาชนยังเสี่ยงและขัดขวางการจัดการที่เหมาะสม"
        }
      ]
    }
  },
  {
    "id": 1482,
    "dom": 1,
    "difficulty": "medium",
    "question": "A backup exists, but nobody has tested restoring it. Which action BEST verifies recoverability?",
    "options": [
      "Count user accounts",
      "Rename the backup file",
      "Increase password length",
      "Perform a controlled restoration test"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Counting accounts does not demonstrate that backup data can be restored.\nB. Incorrect: Renaming a backup does not test its completeness or recoverability.\nC. Incorrect: Increasing password length does not exercise restoration of the backup.\nD. Correct: A controlled restoration test supplies evidence that the tested backup can be recovered under the tested conditions; merely possessing a backup does not establish this.",
    "short_explanation_en": "A controlled restoration test supplies evidence that the tested backup can be recovered under the tested conditions; merely possessing a backup does not establish this.",
    "question_th": "มีข้อมูลสำรองแต่ยังไม่มีใครทดสอบกู้คืน การกระทำใดยืนยันความสามารถกู้คืนได้ดีที่สุด?",
    "options_th": [
      "นับบัญชีผู้ใช้",
      "เปลี่ยนชื่อไฟล์สำรอง",
      "เพิ่มความยาวรหัสผ่าน",
      "ทดสอบกู้คืนในสภาพแวดล้อมควบคุม"
    ],
    "explanation_th": "A. ผิด: ไม่ทดสอบข้อมูลสำรอง\nB. ผิด: ไม่พิสูจน์การกู้คืน\nC. ผิด: ไม่พิสูจน์การกู้คืน\nD. ถูก: ให้หลักฐานว่ากู้คืนข้อมูลสำรองได้ตามเงื่อนไขที่ทดสอบ ไม่ได้ยืนยันว่าจะกู้คืนได้ทุกสถานการณ์ในอนาคต",
    "explanation_detail": {
      "correct": {
        "en": "A controlled restoration test supplies evidence that the tested backup can be recovered under the tested conditions; merely possessing a backup does not establish this.",
        "th": "ให้หลักฐานว่ากู้คืนข้อมูลสำรองได้ตามเงื่อนไขที่ทดสอบ ไม่ได้ยืนยันว่าจะกู้คืนได้ทุกสถานการณ์ในอนาคต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Counting accounts does not demonstrate that backup data can be restored.",
          "text_th": "ไม่ทดสอบข้อมูลสำรอง"
        },
        {
          "letter": "B",
          "text_en": "Renaming a backup does not test its completeness or recoverability.",
          "text_th": "ไม่พิสูจน์การกู้คืน"
        },
        {
          "letter": "C",
          "text_en": "Increasing password length does not exercise restoration of the backup.",
          "text_th": "ไม่พิสูจน์การกู้คืน"
        }
      ],
      "exam_tip": {
        "en": "A controlled restoration test supplies evidence that the tested backup can be recovered under the tested conditions; merely possessing a backup does not establish this.",
        "th": "Availability testing: ยืนยันว่าข้อมูลสำรองใช้งานได้จริง"
      }
    },
    "vocabulary": [
      {
        "en": "Count user accounts",
        "th": "นับบัญชีผู้ใช้"
      },
      {
        "en": "Rename the backup file",
        "th": "เปลี่ยนชื่อไฟล์สำรอง"
      },
      {
        "en": "Increase password length",
        "th": "เพิ่มความยาวรหัสผ่าน"
      },
      {
        "en": "Perform a controlled restoration test",
        "th": "ทดสอบกู้คืนในสภาพแวดล้อมควบคุม"
      }
    ]
  },
  {
    "id": 591,
    "dom": 1,
    "question": "During a threat modeling session, an analyst reviews the following scenario: 'An internet-facing web server contains an unpatched software flaw that allows arbitrary code execution. Malicious threat actors are actively scanning the subnet, which could lead to unauthorized access to the customer database.' In this relational risk analysis, what does the unpatched code execution flaw represent?",
    "options": [
      "Asset",
      "Threat",
      "Vulnerability",
      "Impact"
    ],
    "correct_idx": 2,
    "explanation": "A vulnerability is a flaw, weakness, or gap in security procedures, design, implementation, or internal controls that can be exploited by a threat. An unpatched software flaw is the classic definition of a vulnerability. The asset is the web server or customer database. The threat is the potential occurrence of an unauthorized compromise or the malicious actors conducting scans. The impact is the resulting damage, such as unauthorized disclosure of confidential customer records.",
    "short_explanation_en": "A vulnerability is an exploitable flaw or weakness in a system or control.",
    "question_th": "ในระหว่างการประชุมประเมินภัยคุกคาม นักวิเคราะห์ได้ทบทวนสถานการณ์ต่อไปนี้: 'เว็บเซิร์ฟเวอร์ที่เชื่อมต่อกับอินเทอร์เน็ตมีข้อบกพร่องในซอฟต์แวร์ที่ยังไม่ได้รับการแพตช์ซึ่งเปิดทางให้รันโค้ดแปลกปลอมได้ แฮกเกอร์กำลังสแกนซับเน็ตนี้อย่างต่อเนื่อง ซึ่งอาจนำไปสู่การเข้าถึงฐานข้อมูลลูกค้าโดยไม่ได้รับอนุญาต' ในการวิเคราะห์ความเสี่ยงนี้ ข้อบกพร่องของซอฟต์แวร์ที่ยังไม่ได้รับการแพตช์จัดเป็นอะไร?",
    "options_th": [
      "ทรัพย์สิน (Asset)",
      "ภัยคุกคาม (Threat)",
      "ช่องโหว่ (Vulnerability)",
      "ผลกระทบ (Impact)"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: ช่องโหว่ (Vulnerability) คือจุดอ่อน ข้อบกพร่อง หรือความผิดพลาดในระบบ โปรแกรม หรือกระบวนการ ซึ่งสามารถถูกเจาะหรือใช้ประโยชน์โดยภัยคุกคามได้ ข้อบกพร่องในซอฟต์แวร์ที่ยังไม่ได้แพตช์จึงเป็นตัวอย่างที่ชัดเจนของช่องโหว่\n- ข้อ A ไม่ถูกต้อง: ทรัพย์สิน (Asset) คือเว็บเซิร์ฟเวอร์หรือฐานข้อมูลลูกค้าที่มีมูลค่าต่อองค์กร\n- ข้อ B ไม่ถูกต้อง: ภัยคุกคาม (Threat) คือเหตุการณ์หรือตัวกระทำที่อาจก่อให้เกิดความเสียหาย เช่น แฮกเกอร์หรือการโจมตีทางไซเบอร์\n- ข้อ D ไม่ถูกต้อง: ผลกระทบ (Impact) คือความเสียหายหรือความสูญเสียที่เกิดขึ้นหากการโจมตีสำเร็จ เช่น ข้อมูลลูกค้าถูกขโมย",
    "explanation_detail": {
      "correct": {
        "en": "The unpatched code-execution flaw is a Vulnerability: a weakness that a threat could exploit. The question asks about the flaw itself, not the asset containing it or the resulting harm.",
        "th": "ข้อบกพร่องที่ยังไม่ได้แพตช์และเปิดทางให้รันโค้ดได้เป็นช่องโหว่ (Vulnerability) คือจุดอ่อนที่ภัยคุกคามอาจใช้ประโยชน์ได้ โจทย์ถามถึงข้อบกพร่อง ไม่ใช่ทรัพย์สินที่มีข้อบกพร่องหรือความเสียหายที่ตามมา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The web server and customer database are assets of value. The software flaw is a weakness in an asset, not the asset itself.",
          "text_th": "เว็บเซิร์ฟเวอร์และฐานข้อมูลลูกค้าเป็นทรัพย์สินที่มีคุณค่า ส่วนข้อบกพร่องของซอฟต์แวร์เป็นจุดอ่อนในทรัพย์สิน ไม่ใช่ตัวทรัพย์สินเอง"
        },
        {
          "letter": "B",
          "text_en": "The malicious actors and the potential attack are sources or events of threat. The exploitable software flaw is the vulnerability they could use.",
          "text_th": "ผู้ไม่หวังดีและการโจมตีที่อาจเกิดขึ้นเป็นแหล่งหรือเหตุการณ์ของภัยคุกคาม ส่วนข้อบกพร่องของซอฟต์แวร์ที่ใช้โจมตีได้เป็นช่องโหว่"
        },
        {
          "letter": "D",
          "text_en": "Impact is the harm resulting from an incident, such as disclosure or alteration of customer records. The flaw is a condition that can enable that harm.",
          "text_th": "Impact คือความเสียหายที่เกิดจากเหตุการณ์ เช่น ข้อมูลลูกค้าถูกเปิดเผยหรือแก้ไข ส่วนข้อบกพร่องเป็นสภาวะที่อาจเปิดทางให้เกิดความเสียหายนั้น"
        }
      ]
    }
  },
  {
    "id": 1283,
    "dom": 1,
    "question": "Which AAA component provides the records needed to investigate whether a privileged user misused their access?",
    "options": [
      "Authentication",
      "Authorization",
      "Accounting",
      "Identification"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Authentication verifies identity; it does not by itself supply a detailed record of privileged actions.\nB. Incorrect: Authorization defines permitted access; knowing what was allowed is different from recording what was actually done.\nC. Correct: Accounting supplies activity records for investigating possible misuse; useful evidence also depends on adequate logging and protection of those records.\nD. Incorrect: Identification supplies the claimed identity; it does not document subsequent use of privileges.",
    "short_explanation_en": "Accounting supplies activity records for investigating possible misuse; useful evidence also depends on adequate logging and protection of those records.",
    "question_th": "องค์ประกอบใดของ AAA ให้บันทึกที่จำเป็นต่อการตรวจสอบว่าผู้ใช้ที่มีสิทธิ์ระดับสูงใช้สิทธิ์ในทางที่ผิดหรือไม่?",
    "options_th": [
      "การพิสูจน์ตัวตน",
      "การกำหนดสิทธิ์",
      "การบันทึกกิจกรรม",
      "การระบุตัวตน"
    ],
    "explanation_th": "A. ผิด — Authentication พิสูจน์ตัวตน แต่เพียงอย่างเดียวไม่ได้ให้บันทึกรายละเอียดการกระทำของผู้มีสิทธิ์ระดับสูง\nB. ผิด — Authorization กำหนดสิทธิ์ที่อนุญาต การรู้ว่าทำอะไรได้ต่างจากการบันทึกว่าทำอะไรไปจริง\nC. ถูก — Accounting ให้บันทึกกิจกรรมเพื่อสืบสวนการใช้สิทธิ์ในทางที่ผิด ทั้งนี้หลักฐานจะมีประโยชน์เพียงใดขึ้นกับความครบถ้วนและการปกป้องบันทึกด้วย\nD. ผิด — Identification ระบุตัวตนที่อ้าง ไม่ได้บันทึกการใช้สิทธิ์ที่เกิดขึ้นหลังจากนั้น",
    "explanation_detail": {
      "correct": {
        "en": "Accounting supplies activity records for investigating possible misuse; useful evidence also depends on adequate logging and protection of those records.",
        "th": "Accounting ให้บันทึกกิจกรรมเพื่อสืบสวนการใช้สิทธิ์ในทางที่ผิด ทั้งนี้หลักฐานจะมีประโยชน์เพียงใดขึ้นกับความครบถ้วนและการปกป้องบันทึกด้วย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authentication verifies identity; it does not by itself supply a detailed record of privileged actions.",
          "text_th": "Authentication พิสูจน์ตัวตน แต่เพียงอย่างเดียวไม่ได้ให้บันทึกรายละเอียดการกระทำของผู้มีสิทธิ์ระดับสูง"
        },
        {
          "letter": "B",
          "text_en": "Authorization defines permitted access; knowing what was allowed is different from recording what was actually done.",
          "text_th": "Authorization กำหนดสิทธิ์ที่อนุญาต การรู้ว่าทำอะไรได้ต่างจากการบันทึกว่าทำอะไรไปจริง"
        },
        {
          "letter": "D",
          "text_en": "Identification supplies the claimed identity; it does not document subsequent use of privileges.",
          "text_th": "Identification ระบุตัวตนที่อ้าง ไม่ได้บันทึกการใช้สิทธิ์ที่เกิดขึ้นหลังจากนั้น"
        }
      ],
      "exam_tip": {
        "en": "Accounting supports accountability, but reliable attribution also needs trustworthy identities and protected, sufficiently detailed logs.",
        "th": "Accounting ช่วยให้ระบุความรับผิดชอบได้ แต่การเชื่อมโยงกิจกรรมกับผู้กระทำยังต้องอาศัยตัวตนที่เชื่อถือได้และบันทึกที่ละเอียดเพียงพอและได้รับการปกป้อง"
      }
    }
  },
  {
    "id": 1483,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "An internal policy permits an activity that applicable law prohibits. What should a security professional do?",
    "options": [
      "Ignore both requirements",
      "Follow applicable law and escalate the policy conflict",
      "Ask a vendor to waive the law",
      "Follow the policy regardless of law"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Ignoring both requirements leaves the known policy conflict unresolved.\nB. Correct: Comply with the applicable law and escalate the internal conflict through authorized channels; an internal policy cannot waive a legal prohibition.\nC. Incorrect: A vendor does not have authority to waive the applicable law for the organization.\nD. Incorrect: Following an internal policy does not excuse violating an applicable legal prohibition.",
    "short_explanation_en": "Comply with the applicable law and escalate the internal conflict through authorized channels; an internal policy cannot waive a legal prohibition.",
    "question_th": "นโยบายภายในอนุญาตกิจกรรมที่กฎหมายที่ใช้บังคับห้ามไว้ ผู้เชี่ยวชาญควรทำอะไร?",
    "options_th": [
      "ละเลยทั้งสองข้อ",
      "ปฏิบัติตามกฎหมายและส่งต่อข้อขัดแย้งของนโยบาย",
      "ขอผู้ขายยกเว้นกฎหมาย",
      "ทำตามนโยบายโดยไม่สนกฎหมาย"
    ],
    "explanation_th": "A. ผิด: ไม่แก้ข้อขัดแย้ง\nB. ถูก: นโยบายภายในไม่ลบข้อกำหนดทางกฎหมาย\nC. ผิด: ผู้ขายไม่มีอำนาจดังกล่าว\nD. ผิด: อาจฝ่าฝืนกฎหมาย",
    "explanation_detail": {
      "correct": {
        "en": "Comply with the applicable law and escalate the internal conflict through authorized channels; an internal policy cannot waive a legal prohibition.",
        "th": "นโยบายภายในไม่ลบข้อกำหนดทางกฎหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Ignoring both requirements leaves the known policy conflict unresolved.",
          "text_th": "ไม่แก้ข้อขัดแย้ง"
        },
        {
          "letter": "C",
          "text_en": "A vendor does not have authority to waive the applicable law for the organization.",
          "text_th": "ผู้ขายไม่มีอำนาจดังกล่าว"
        },
        {
          "letter": "D",
          "text_en": "Following an internal policy does not excuse violating an applicable legal prohibition.",
          "text_th": "อาจฝ่าฝืนกฎหมาย"
        }
      ],
      "exam_tip": {
        "en": "Comply with the applicable law and escalate the internal conflict through authorized channels; an internal policy cannot waive a legal prohibition.",
        "th": "Laws and policies: นโยบายภายในไม่ลบข้อกำหนดทางกฎหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "Ignore both requirements",
        "th": "ละเลยทั้งสองข้อ"
      },
      {
        "en": "Follow applicable law and escalate the policy conflict",
        "th": "ปฏิบัติตามกฎหมายและส่งต่อข้อขัดแย้งของนโยบาย"
      },
      {
        "en": "Ask a vendor to waive the law",
        "th": "ขอผู้ขายยกเว้นกฎหมาย"
      },
      {
        "en": "Follow the policy regardless of law",
        "th": "ทำตามนโยบายโดยไม่สนกฎหมาย"
      }
    ]
  },
  {
    "id": 1043,
    "dom": 1,
    "question": "A training provider needs to send joining instructions to registered attendees. Its proposed form asks for an email address, date of birth, home address and passport number. Only the email address is needed for the stated purpose, and no other collection requirement applies. Which change best applies data minimization?",
    "options": [
      "Collect every field but encrypt the stored form",
      "Collect the email address and omit the three unnecessary fields",
      "Collect every field but restrict staff access",
      "Collect every field but delete it after the course"
    ],
    "correct_idx": 1,
    "explanation": "Minimization limits collection to information needed for the stated purpose. Protecting or later deleting unnecessary data does not remove the unnecessary collection.\n\nA: Encryption can protect confidentiality but still collects unnecessary personal data.\nC: Access restrictions do not justify collecting fields unnecessary for joining instructions.\nD: A deletion schedule limits duration but does not minimize initial collection.",
    "short_explanation_en": "Minimization limits collection to information needed for the stated purpose. Protecting or later deleting unnecessary data does not remove the unnecessary collection.",
    "question_th": "ผู้จัดอบรมต้องส่งคำแนะนำการเข้าร่วมให้ผู้ลงทะเบียน แบบฟอร์มที่เสนอขออีเมล วันเกิด ที่อยู่บ้าน และหมายเลขหนังสือเดินทาง แต่มีเพียงอีเมลที่จำเป็นต่อวัตถุประสงค์นี้ และไม่มีข้อกำหนดให้เก็บข้อมูลอื่น การเปลี่ยนแปลงใดใช้หลักลดการเก็บข้อมูลให้น้อยที่สุดได้เหมาะสมที่สุด?",
    "options_th": [
      "เก็บทุกช่องแต่เข้ารหัสแบบฟอร์มที่จัดเก็บ",
      "เก็บอีเมลและตัดข้อมูลอีกสามรายการที่ไม่จำเป็นออก",
      "เก็บทุกช่องแต่จำกัดสิทธิ์เข้าถึงของเจ้าหน้าที่",
      "เก็บทุกช่องแต่ลบหลังจบการอบรม"
    ],
    "explanation_th": "การลดการเก็บข้อมูลจำกัดข้อมูลให้เท่าที่จำเป็นต่อวัตถุประสงค์ การป้องกันหรือลบข้อมูลภายหลังไม่ได้ทำให้การเก็บข้อมูลที่ไม่จำเป็นหายไป\n\nA: การเข้ารหัสช่วยรักษาความลับ แต่ยังคงเก็บข้อมูลส่วนบุคคลที่ไม่จำเป็น\nC: การจำกัดสิทธิ์ไม่ได้เป็นเหตุให้เก็บข้อมูลที่ไม่จำเป็นต่อคำแนะนำการเข้าร่วม\nD: กำหนดลบช่วยจำกัดระยะเวลาเก็บ แต่ไม่ได้ลดข้อมูลที่เก็บตั้งแต่ต้น",
    "explanation_detail": {
      "correct": {
        "en": "Minimization limits collection to information needed for the stated purpose. Protecting or later deleting unnecessary data does not remove the unnecessary collection.",
        "th": "การลดการเก็บข้อมูลจำกัดข้อมูลให้เท่าที่จำเป็นต่อวัตถุประสงค์ การป้องกันหรือลบข้อมูลภายหลังไม่ได้ทำให้การเก็บข้อมูลที่ไม่จำเป็นหายไป"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Encryption can protect confidentiality but still collects unnecessary personal data.",
          "text_th": "การเข้ารหัสช่วยรักษาความลับ แต่ยังคงเก็บข้อมูลส่วนบุคคลที่ไม่จำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Access restrictions do not justify collecting fields unnecessary for joining instructions.",
          "text_th": "การจำกัดสิทธิ์ไม่ได้เป็นเหตุให้เก็บข้อมูลที่ไม่จำเป็นต่อคำแนะนำการเข้าร่วม"
        },
        {
          "letter": "D",
          "text_en": "A deletion schedule limits duration but does not minimize initial collection.",
          "text_th": "กำหนดลบช่วยจำกัดระยะเวลาเก็บ แต่ไม่ได้ลดข้อมูลที่เก็บตั้งแต่ต้น"
        }
      ]
    }
  },
  {
    "id": 1133,
    "dom": 1,
    "question": "Which statement BEST reflects professional ethical responsibility?",
    "options": [
      "Legal compliance alone always resolves every ethical issue",
      "Protect public interest, act honestly, serve competently, and support the profession",
      "Employer convenience always overrides public safety",
      "Security professionals should never report concerns"
    ],
    "correct_idx": 1,
    "explanation": "Professional ethical responsibility combines protecting the public interest, acting honestly and responsibly, serving competently, and supporting the profession. Legal compliance alone does not exhaust these duties.\n- A: Legal compliance is essential, but ethical duties also include honesty, competence, and the public interest.\n- C: Employer convenience does not automatically override public safety.\n- D: Responsible practice includes raising concerns through appropriate lawful reporting channels.",
    "short_explanation_en": "Professional ethical responsibility combines protecting the public interest, acting honestly and responsibly, serving competently, and supporting the profession. Legal compliance alone does not exhaust these duties.",
    "question_th": "ข้อความใดสะท้อนความรับผิดชอบทางจริยธรรมของผู้ประกอบวิชาชีพได้ดีที่สุด?",
    "options_th": [
      "การปฏิบัติตามกฎหมายเพียงอย่างเดียวแก้ปัญหาจริยธรรมทุกกรณีได้เสมอ",
      "ปกป้องประโยชน์สาธารณะ ประพฤติซื่อสัตย์ ให้บริการอย่างมีความสามารถ และสนับสนุนวิชาชีพ",
      "ความสะดวกของนายจ้างสำคัญกว่าความปลอดภัยของประชาชนเสมอ",
      "ผู้ประกอบวิชาชีพด้านความปลอดภัยไม่ควรรายงานข้อกังวลใด ๆ เลย"
    ],
    "explanation_th": "สรุปหลักจรรยาบรรณ ISC2 ทั้งสี่ข้อ โดยไม่ลดทอนให้เหลือเพียงการทำตามกฎหมาย\n- A: การปฏิบัติตามกฎหมายจำเป็น แต่หน้าที่ทางจริยธรรมยังรวมความซื่อสัตย์ ความสามารถ และประโยชน์สาธารณะ\n- C: ความสะดวกของนายจ้างไม่ได้มีความสำคัญเหนือความปลอดภัยของประชาชนโดยอัตโนมัติ\n- D: การประกอบวิชาชีพอย่างรับผิดชอบรวมถึงการแจ้งข้อกังวลผ่านช่องทางที่เหมาะสมและถูกกฎหมาย",
    "explanation_detail": {
      "correct": {
        "en": "Professional ethical responsibility combines protecting the public interest, acting honestly and responsibly, serving competently, and supporting the profession. Legal compliance alone does not exhaust these duties.",
        "th": "สรุปหลักจรรยาบรรณ ISC2 ทั้งสี่ข้อ โดยไม่ลดทอนให้เหลือเพียงการทำตามกฎหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Legal compliance is essential, but ethical duties also include honesty, competence, and the public interest.",
          "text_th": "การปฏิบัติตามกฎหมายจำเป็น แต่หน้าที่ทางจริยธรรมยังรวมความซื่อสัตย์ ความสามารถ และประโยชน์สาธารณะ"
        },
        {
          "letter": "C",
          "text_en": "Employer convenience does not automatically override public safety.",
          "text_th": "ความสะดวกของนายจ้างไม่ได้มีความสำคัญเหนือความปลอดภัยของประชาชนโดยอัตโนมัติ"
        },
        {
          "letter": "D",
          "text_en": "Responsible practice includes raising concerns through appropriate lawful reporting channels.",
          "text_th": "การประกอบวิชาชีพอย่างรับผิดชอบรวมถึงการแจ้งข้อกังวลผ่านช่องทางที่เหมาะสมและถูกกฎหมาย"
        }
      ]
    }
  },
  {
    "id": 1484,
    "dom": 1,
    "difficulty": "medium",
    "question": "A documented procedure produces inconsistent results because staff interpret a step differently. What is the BEST improvement?",
    "options": [
      "Remove all instructions",
      "Clarify the step and define measurable success criteria",
      "Replace it with a broad mission statement",
      "Allow undocumented exceptions for everyone"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Removing instructions increases ambiguity instead of making the task reproducible.\nB. Correct: Clarify the ambiguous step and define measurable success criteria so staff can execute and verify it consistently.\nC. Incorrect: A broad mission statement does not replace the operational detail needed for a procedure.\nD. Incorrect: Unrecorded exceptions reduce consistency and accountability rather than resolve the unclear instruction.",
    "short_explanation_en": "Clarify the ambiguous step and define measurable success criteria so staff can execute and verify it consistently.",
    "question_th": "ขั้นตอนที่บันทึกไว้ให้ผลไม่สม่ำเสมอเพราะพนักงานตีความต่างกัน ควรปรับปรุงอย่างไร?",
    "options_th": [
      "ลบคำสั่งทั้งหมด",
      "ทำขั้นตอนให้ชัดและกำหนดเกณฑ์ความสำเร็จที่วัดได้",
      "แทนด้วยพันธกิจภาพกว้าง",
      "อนุญาตข้อยกเว้นที่ไม่บันทึกแก่ทุกคน"
    ],
    "explanation_th": "A. ผิด: เพิ่มความคลุมเครือ\nB. ถูก: ทำให้ปฏิบัติซ้ำและตรวจผลได้\nC. ผิด: ไม่ให้รายละเอียดการทำงาน\nD. ผิด: ลดความสม่ำเสมอ",
    "explanation_detail": {
      "correct": {
        "en": "Clarify the ambiguous step and define measurable success criteria so staff can execute and verify it consistently.",
        "th": "ทำให้ปฏิบัติซ้ำและตรวจผลได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing instructions increases ambiguity instead of making the task reproducible.",
          "text_th": "เพิ่มความคลุมเครือ"
        },
        {
          "letter": "C",
          "text_en": "A broad mission statement does not replace the operational detail needed for a procedure.",
          "text_th": "ไม่ให้รายละเอียดการทำงาน"
        },
        {
          "letter": "D",
          "text_en": "Unrecorded exceptions reduce consistency and accountability rather than resolve the unclear instruction.",
          "text_th": "ลดความสม่ำเสมอ"
        }
      ],
      "exam_tip": {
        "en": "Clarify the ambiguous step and define measurable success criteria so staff can execute and verify it consistently.",
        "th": "Procedures: ทำให้ปฏิบัติซ้ำและตรวจผลได้"
      }
    },
    "vocabulary": [
      {
        "en": "Remove all instructions",
        "th": "ลบคำสั่งทั้งหมด"
      },
      {
        "en": "Clarify the step and define measurable success criteria",
        "th": "ทำขั้นตอนให้ชัดและกำหนดเกณฑ์ความสำเร็จที่วัดได้"
      },
      {
        "en": "Replace it with a broad mission statement",
        "th": "แทนด้วยพันธกิจภาพกว้าง"
      },
      {
        "en": "Allow undocumented exceptions for everyone",
        "th": "อนุญาตข้อยกเว้นที่ไม่บันทึกแก่ทุกคน"
      }
    ]
  },
  {
    "id": 1085,
    "dom": 1,
    "question": "An attacker changes a bank account number in a payment record. Which principle is MOST directly affected?",
    "options": [
      "Integrity",
      "Availability",
      "Confidentiality",
      "Privacy"
    ],
    "correct_idx": 0,
    "explanation": "Changing a payment record without authorization compromises integrity, which protects information against improper modification.\n- B: Availability concerns access to the record, not its accuracy.\n- C: Confidentiality concerns unauthorized disclosure rather than modification.\n- D: Privacy concerns the appropriate handling of personal information; the stated change directly affects integrity.",
    "short_explanation_en": "Changing a payment record without authorization compromises integrity, which protects information against improper modification.",
    "question_th": "ผู้โจมตีเปลี่ยนหมายเลขบัญชีธนาคารในบันทึกการชำระเงิน หลักการใดได้รับผลกระทบโดยตรงมากที่สุด?",
    "options_th": [
      "ความถูกต้องสมบูรณ์ (Integrity)",
      "ความพร้อมใช้งาน (Availability)",
      "การรักษาความลับ (Confidentiality)",
      "ความเป็นส่วนตัว (Privacy)"
    ],
    "explanation_th": "การแก้ข้อมูลโดยไม่ได้รับอนุญาตกระทบ Integrity\n- B: Availability เกี่ยวกับการเข้าถึงบันทึก ไม่ใช่ความถูกต้องของบันทึก\n- C: Confidentiality เกี่ยวกับการเปิดเผยโดยไม่ได้รับอนุญาต ไม่ใช่การแก้ไขข้อมูล\n- D: Privacy เกี่ยวกับการจัดการข้อมูลส่วนบุคคลอย่างเหมาะสม แต่การเปลี่ยนข้อมูลในโจทย์กระทบ Integrity โดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Changing a payment record without authorization compromises integrity, which protects information against improper modification.",
        "th": "การแก้ข้อมูลโดยไม่ได้รับอนุญาตกระทบ Integrity"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Availability concerns access to the record, not its accuracy.",
          "text_th": "Availability เกี่ยวกับการเข้าถึงบันทึก ไม่ใช่ความถูกต้องของบันทึก"
        },
        {
          "letter": "C",
          "text_en": "Confidentiality concerns unauthorized disclosure rather than modification.",
          "text_th": "Confidentiality เกี่ยวกับการเปิดเผยโดยไม่ได้รับอนุญาต ไม่ใช่การแก้ไขข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Privacy concerns the appropriate handling of personal information; the stated change directly affects integrity.",
          "text_th": "Privacy เกี่ยวกับการจัดการข้อมูลส่วนบุคคลอย่างเหมาะสม แต่การเปลี่ยนข้อมูลในโจทย์กระทบ Integrity โดยตรง"
        }
      ]
    }
  },
  {
    "id": 590,
    "dom": 1,
    "question": "An information security officer is conducting an internal data mapping exercise. The officer needs to determine what categories of sensitive information exist across enterprise file shares, where the data is physically and logically stored, and which business units own each dataset. Which data governance component directly fulfills this need?",
    "options": [
      "Data retention policy",
      "Data inventory",
      "Data sanitization schedule",
      "Data masking standard"
    ],
    "correct_idx": 1,
    "explanation": "A data inventory records the categories of information held, their storage locations and their responsible owners. Those are the facts needed for the stated data-mapping exercise.\nA: A retention policy defines how long records are kept and when disposal is appropriate; it does not itself catalog the data, locations and owners.\nC: A sanitization schedule sets when data or media is to be sanitized. It does not provide the requested catalog of existing datasets and their owners.\nD: A masking standard specifies how sensitive fields are obscured for an authorized use. It does not identify every dataset, storage location and owner.",
    "short_explanation_en": "A data inventory catalogs information assets, their storage locations, sensitivity levels, and assigned owners.",
    "question_th": "เจ้าหน้าที่ความมั่นคงปลอดภัยสารสนเทศกำลังจัดทำแผนผังข้อมูลภายในองค์กร โดยจำเป็นต้องระบุว่ามีข้อมูลสำคัญประเภทใดบ้างในระบบแชร์ไฟล์ ข้อมูลนั้นถูกจัดเก็บไว้ที่ใดทั้งทางกายภาพและเชิงตรรกะ และหน่วยงานใดเป็นเจ้าของข้อมูลแต่ละชุด ส่วนประกอบใดของการกำกับดูแลข้อมูลที่ตอบสนองความต้องการนี้โดยตรง?",
    "options_th": [
      "นโยบายการเก็บรักษาข้อมูล (Data retention policy)",
      "การจัดทำบัญชีรายการข้อมูล (Data inventory)",
      "ตารางการทำลายข้อมูลอย่างปลอดภัย (Data sanitization schedule)",
      "มาตรฐานการพรางข้อมูล (Data masking standard)"
    ],
    "explanation_th": "Data inventory บันทึกประเภทข้อมูลที่องค์กรมี สถานที่จัดเก็บ และเจ้าของหรือผู้รับผิดชอบข้อมูล ซึ่งตรงกับข้อมูลที่ต้องใช้ในการจัดทำแผนผังข้อมูลตามโจทย์\nA: นโยบายการเก็บรักษาข้อมูลกำหนดว่าต้องเก็บข้อมูลนานเท่าใดและควรทำลายเมื่อใด ไม่ได้ทำหน้าที่จัดทำบัญชีประเภทข้อมูล สถานที่จัดเก็บ และเจ้าของข้อมูลโดยตรง\nC: ตารางการทำลายข้อมูลอย่างปลอดภัยกำหนดเวลาที่ต้องล้างข้อมูลหรือจัดการสื่อบันทึก ไม่ได้ให้บัญชีชุดข้อมูลที่มีอยู่และเจ้าของข้อมูลตามที่ต้องการ\nD: มาตรฐานการพรางข้อมูลกำหนดวิธีปิดบังข้อมูลอ่อนไหวเพื่อการใช้งานที่ได้รับอนุญาต ไม่ได้ระบุชุดข้อมูลทั้งหมด สถานที่จัดเก็บ และเจ้าของข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "A data inventory records the categories of information held, their storage locations and their responsible owners. Those are the facts needed for the stated data-mapping exercise.",
        "th": "Data inventory บันทึกประเภทข้อมูลที่องค์กรมี สถานที่จัดเก็บ และเจ้าของหรือผู้รับผิดชอบข้อมูล ซึ่งตรงกับข้อมูลที่ต้องใช้ในการจัดทำแผนผังข้อมูลตามโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A retention policy defines how long records are kept and when disposal is appropriate; it does not itself catalog the data, locations and owners.",
          "text_th": "นโยบายการเก็บรักษาข้อมูลกำหนดว่าต้องเก็บข้อมูลนานเท่าใดและควรทำลายเมื่อใด ไม่ได้ทำหน้าที่จัดทำบัญชีประเภทข้อมูล สถานที่จัดเก็บ และเจ้าของข้อมูลโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "A sanitization schedule sets when data or media is to be sanitized. It does not provide the requested catalog of existing datasets and their owners.",
          "text_th": "ตารางการทำลายข้อมูลอย่างปลอดภัยกำหนดเวลาที่ต้องล้างข้อมูลหรือจัดการสื่อบันทึก ไม่ได้ให้บัญชีชุดข้อมูลที่มีอยู่และเจ้าของข้อมูลตามที่ต้องการ"
        },
        {
          "letter": "D",
          "text_en": "A masking standard specifies how sensitive fields are obscured for an authorized use. It does not identify every dataset, storage location and owner.",
          "text_th": "มาตรฐานการพรางข้อมูลกำหนดวิธีปิดบังข้อมูลอ่อนไหวเพื่อการใช้งานที่ได้รับอนุญาต ไม่ได้ระบุชุดข้อมูลทั้งหมด สถานที่จัดเก็บ และเจ้าของข้อมูล"
        }
      ]
    }
  },
  {
    "id": 1485,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "An analyst evaluating vendors discovers that a close relative owns one of the bidders. What should the analyst do FIRST?",
    "options": [
      "Secretly favor the relative",
      "Hide the relationship if prices are low",
      "Delete the competing bids",
      "Disclose the conflict through the appropriate process"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Secretly favoring a relative compromises fairness and does not address the conflict.\nB. Incorrect: A low price does not remove the need to disclose the personal relationship.\nC. Incorrect: Deleting competing bids compromises the evaluation and its evidence.\nD. Correct: Disclose the relationship through the appropriate conflict-of-interest process first so authorized parties can determine recusal or other safeguards.",
    "short_explanation_en": "Disclose the relationship through the appropriate conflict-of-interest process first so authorized parties can determine recusal or other safeguards.",
    "question_th": "นักวิเคราะห์ประเมินผู้ขายพบว่าญาติสนิทเป็นเจ้าของบริษัทผู้เสนอราคารายหนึ่ง ควรทำอะไรเป็นอันดับแรก?",
    "options_th": [
      "แอบให้ประโยชน์แก่ญาติ",
      "ปิดบังความสัมพันธ์หากราคาต่ำ",
      "ลบข้อเสนอคู่แข่ง",
      "เปิดเผยผลประโยชน์ทับซ้อนตามกระบวนการที่เหมาะสม"
    ],
    "explanation_th": "A. ผิด: ขัดความเป็นธรรม\nB. ผิด: ราคาต่ำไม่ลบผลประโยชน์ทับซ้อน\nC. ผิด: ทำลายความเป็นธรรมและข้อมูล\nD. ถูก: ช่วยให้องค์กรจัดการความลำเอียงอย่างโปร่งใส",
    "explanation_detail": {
      "correct": {
        "en": "Disclose the relationship through the appropriate conflict-of-interest process first so authorized parties can determine recusal or other safeguards.",
        "th": "ช่วยให้องค์กรจัดการความลำเอียงอย่างโปร่งใส"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Secretly favoring a relative compromises fairness and does not address the conflict.",
          "text_th": "ขัดความเป็นธรรม"
        },
        {
          "letter": "B",
          "text_en": "A low price does not remove the need to disclose the personal relationship.",
          "text_th": "ราคาต่ำไม่ลบผลประโยชน์ทับซ้อน"
        },
        {
          "letter": "C",
          "text_en": "Deleting competing bids compromises the evaluation and its evidence.",
          "text_th": "ทำลายความเป็นธรรมและข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Disclose the relationship through the appropriate conflict-of-interest process first so authorized parties can determine recusal or other safeguards.",
        "th": "Conflict of interest: ช่วยให้องค์กรจัดการความลำเอียงอย่างโปร่งใส"
      }
    },
    "vocabulary": [
      {
        "en": "Secretly favor the relative",
        "th": "แอบให้ประโยชน์แก่ญาติ"
      },
      {
        "en": "Hide the relationship if prices are low",
        "th": "ปิดบังความสัมพันธ์หากราคาต่ำ"
      },
      {
        "en": "Delete the competing bids",
        "th": "ลบข้อเสนอคู่แข่ง"
      },
      {
        "en": "Disclose the conflict through the appropriate process",
        "th": "เปิดเผยผลประโยชน์ทับซ้อนตามกระบวนการที่เหมาะสม"
      }
    ]
  },
  {
    "id": 1096,
    "dom": 1,
    "question": "Which pair represents two DIFFERENT authentication factor categories?",
    "options": [
      "Password and PIN",
      "Fingerprint and face scan",
      "Smart card and password",
      "Two passwords"
    ],
    "correct_idx": 2,
    "explanation": "A smart card is something you have, while a password is something you know. They belong to different authentication factor categories.\n- A: A password and PIN are both knowledge factors.\n- B: A fingerprint and face scan are both biometric factors.\n- D: Two passwords remain in the same knowledge-factor category.",
    "short_explanation_en": "A smart card is something you have, while a password is something you know. They belong to different authentication factor categories.",
    "question_th": "คู่ใดเป็นปัจจัยพิสูจน์ตัวตนจากสองประเภทที่แตกต่างกัน?",
    "options_th": [
      "รหัสผ่านกับรหัส PIN",
      "ลายนิ้วมือกับการสแกนใบหน้า",
      "สมาร์ตการ์ดกับรหัสผ่าน",
      "รหัสผ่านสองชุด"
    ],
    "explanation_th": "Smart card = Have; Password = Know\n- A: รหัสผ่านกับ PIN เป็นปัจจัยประเภทสิ่งที่รู้เหมือนกัน\n- B: ลายนิ้วมือกับการสแกนใบหน้าเป็นปัจจัยชีวมิติเหมือนกัน\n- D: รหัสผ่านสองชุดยังคงเป็นปัจจัยประเภทสิ่งที่รู้ประเภทเดียว",
    "explanation_detail": {
      "correct": {
        "en": "A smart card is something you have, while a password is something you know. They belong to different authentication factor categories.",
        "th": "Smart card = Have; Password = Know"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A password and PIN are both knowledge factors.",
          "text_th": "รหัสผ่านกับ PIN เป็นปัจจัยประเภทสิ่งที่รู้เหมือนกัน"
        },
        {
          "letter": "B",
          "text_en": "A fingerprint and face scan are both biometric factors.",
          "text_th": "ลายนิ้วมือกับการสแกนใบหน้าเป็นปัจจัยชีวมิติเหมือนกัน"
        },
        {
          "letter": "D",
          "text_en": "Two passwords remain in the same knowledge-factor category.",
          "text_th": "รหัสผ่านสองชุดยังคงเป็นปัจจัยประเภทสิ่งที่รู้ประเภทเดียว"
        }
      ]
    }
  },
  {
    "id": 1044,
    "dom": 1,
    "question": "An approved schedule requires visitor contact records to be deleted 30 days after the visit ends. It applies to every record in this case, with no preservation exception. A record was created 40 days ago for a visit that ended 12 days ago. Which action follows the schedule?",
    "options": [
      "Delete it now because its creation was more than 30 days ago",
      "Restart the 30-day period whenever an employee reads it",
      "Retain it for now and schedule deletion 30 days after the visit ended",
      "Keep it for 30 more days starting from this review"
    ],
    "correct_idx": 2,
    "explanation": "The specified trigger is the end of the visit. Only 12 days have elapsed from that trigger, regardless of when the record was created.\n\nA: Creation time is not the trigger defined in this schedule.\nB: Reading a record does not reset the supplied visit-end trigger.\nD: The review date is not the retention trigger, so this would extend the defined period.",
    "short_explanation_en": "The specified trigger is the end of the visit. Only 12 days have elapsed from that trigger, regardless of when the record was created.",
    "question_th": "กำหนดการเก็บรักษาที่อนุมัติกำหนดให้ลบข้อมูลติดต่อผู้มาติดต่อ 30 วันหลังสิ้นสุดการเข้าพบ กฎนี้ใช้กับทุกระเบียนในกรณีนี้โดยไม่มีข้อยกเว้นให้เก็บไว้เป็นหลักฐาน ระเบียนหนึ่งสร้างเมื่อ 40 วันก่อนสำหรับการเข้าพบที่สิ้นสุดเมื่อ 12 วันก่อน การดำเนินการใดเป็นไปตามกำหนดการ?",
    "options_th": [
      "ลบทันทีเพราะสร้างระเบียนมาเกิน 30 วันแล้ว",
      "เริ่มนับ 30 วันใหม่ทุกครั้งที่พนักงานอ่านระเบียน",
      "เก็บไว้ก่อนและกำหนดลบเมื่อครบ 30 วันหลังสิ้นสุดการเข้าพบ",
      "เก็บต่ออีก 30 วันโดยเริ่มนับจากการทบทวนครั้งนี้"
    ],
    "explanation_th": "จุดเริ่มนับตามกฎคือเวลาสิ้นสุดการเข้าพบ ซึ่งผ่านไปเพียง 12 วัน ไม่ขึ้นกับวันที่สร้างระเบียน\n\nA: วันที่สร้างไม่ใช่จุดเริ่มนับที่กำหนดในกฎนี้\nB: การอ่านระเบียนไม่ได้เปลี่ยนจุดเริ่มนับจากเวลาสิ้นสุดการเข้าพบตามที่กำหนด\nD: วันที่ทบทวนไม่ใช่จุดเริ่มนับ จึงจะเป็นการขยายระยะเวลาเก็บเกินกฎ",
    "explanation_detail": {
      "correct": {
        "en": "The specified trigger is the end of the visit. Only 12 days have elapsed from that trigger, regardless of when the record was created.",
        "th": "จุดเริ่มนับตามกฎคือเวลาสิ้นสุดการเข้าพบ ซึ่งผ่านไปเพียง 12 วัน ไม่ขึ้นกับวันที่สร้างระเบียน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Creation time is not the trigger defined in this schedule.",
          "text_th": "วันที่สร้างไม่ใช่จุดเริ่มนับที่กำหนดในกฎนี้"
        },
        {
          "letter": "B",
          "text_en": "Reading a record does not reset the supplied visit-end trigger.",
          "text_th": "การอ่านระเบียนไม่ได้เปลี่ยนจุดเริ่มนับจากเวลาสิ้นสุดการเข้าพบตามที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "The review date is not the retention trigger, so this would extend the defined period.",
          "text_th": "วันที่ทบทวนไม่ใช่จุดเริ่มนับ จึงจะเป็นการขยายระยะเวลาเก็บเกินกฎ"
        }
      ]
    }
  },
  {
    "id": 1486,
    "dom": 1,
    "difficulty": "medium",
    "question": "A team rates risks as low, medium or high using expert judgment. What method is this?",
    "options": [
      "Qualitative risk assessment",
      "Quantitative monetary analysis",
      "Authentication",
      "Risk avoidance"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Qualitative assessment uses descriptive categories such as low, medium and high, supported by informed judgment.\nB. Incorrect: Quantitative monetary analysis uses numerical financial estimates rather than only the stated descriptive ratings.\nC. Incorrect: Authentication verifies a claimed identity and is not a risk-rating method.\nD. Incorrect: Risk avoidance is a treatment decision, not the method used to rate likelihood or impact.",
    "short_explanation_en": "Qualitative assessment uses descriptive categories such as low, medium and high, supported by informed judgment.",
    "question_th": "ทีมจัดระดับความเสี่ยงต่ำ กลาง สูงด้วยดุลยพินิจผู้เชี่ยวชาญ เป็นวิธีใด?",
    "options_th": [
      "การประเมินความเสี่ยงเชิงคุณภาพ",
      "การวิเคราะห์เชิงปริมาณเป็นเงิน",
      "การพิสูจน์ตัวตน",
      "การหลีกเลี่ยงความเสี่ยง"
    ],
    "explanation_th": "A. ถูก: ใช้ระดับเชิงพรรณนา\nB. ผิด: ต้องใช้ค่าตัวเลขเชิงปริมาณ\nC. ผิด: ไม่ใช่การประเมินความเสี่ยง\nD. ผิด: เป็นวิธีจัดการไม่ใช่วิธีประเมิน",
    "explanation_detail": {
      "correct": {
        "en": "Qualitative assessment uses descriptive categories such as low, medium and high, supported by informed judgment.",
        "th": "ใช้ระดับเชิงพรรณนา"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Quantitative monetary analysis uses numerical financial estimates rather than only the stated descriptive ratings.",
          "text_th": "ต้องใช้ค่าตัวเลขเชิงปริมาณ"
        },
        {
          "letter": "C",
          "text_en": "Authentication verifies a claimed identity and is not a risk-rating method.",
          "text_th": "ไม่ใช่การประเมินความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Risk avoidance is a treatment decision, not the method used to rate likelihood or impact.",
          "text_th": "เป็นวิธีจัดการไม่ใช่วิธีประเมิน"
        }
      ],
      "exam_tip": {
        "en": "Qualitative assessment uses descriptive categories such as low, medium and high, supported by informed judgment.",
        "th": "Qualitative assessment: ใช้ระดับเชิงพรรณนา"
      }
    },
    "vocabulary": [
      {
        "en": "Qualitative risk assessment",
        "th": "การประเมินความเสี่ยงเชิงคุณภาพ"
      },
      {
        "en": "Quantitative monetary analysis",
        "th": "การวิเคราะห์เชิงปริมาณเป็นเงิน"
      },
      {
        "en": "Authentication",
        "th": "การพิสูจน์ตัวตน"
      },
      {
        "en": "Risk avoidance",
        "th": "การหลีกเลี่ยงความเสี่ยง"
      }
    ]
  },
  {
    "id": 1088,
    "dom": 1,
    "question": "Which mechanism BEST supports non-repudiation of a digitally signed message?",
    "options": [
      "Digital signature",
      "Shared password",
      "Data compression",
      "Redundant power"
    ],
    "correct_idx": 0,
    "explanation": "A digital signature binds the signed content to a signing key and supports integrity and origin verification. Reliable attribution also depends on key protection and trusted identity binding.\n- B: A shared password cannot reliably distinguish which holder performed an action.\n- C: Compression reduces data size and does not establish who signed a message.\n- D: Redundant power supports availability rather than evidence of message origin.",
    "short_explanation_en": "A digital signature binds the signed content to a signing key and supports integrity and origin verification. Reliable attribution also depends on key protection and trusted identity binding.",
    "question_th": "กลไกใดสนับสนุนการไม่สามารถปฏิเสธการส่งข้อความที่ลงลายมือชื่อดิจิทัลได้ดีที่สุด?",
    "options_th": [
      "ลายมือชื่อดิจิทัล (Digital signature)",
      "รหัสผ่านที่ใช้ร่วมกัน",
      "การบีบอัดข้อมูล",
      "ระบบจ่ายไฟสำรอง"
    ],
    "explanation_th": "Digital Signature ช่วยผูกการลงนามกับกุญแจของผู้ลงนามและตรวจสอบความถูกต้อง\n- B: รหัสผ่านที่ใช้ร่วมกันไม่สามารถแยกได้อย่างน่าเชื่อถือว่าผู้ถือรหัสคนใดเป็นผู้กระทำ\n- C: การบีบอัดลดขนาดข้อมูล ไม่ได้ยืนยันว่าใครลงนามในข้อความ\n- D: ระบบจ่ายไฟสำรองสนับสนุน Availability ไม่ใช่หลักฐานแหล่งที่มาของข้อความ",
    "explanation_detail": {
      "correct": {
        "en": "A digital signature binds the signed content to a signing key and supports integrity and origin verification. Reliable attribution also depends on key protection and trusted identity binding.",
        "th": "Digital Signature ช่วยผูกการลงนามกับกุญแจของผู้ลงนามและตรวจสอบความถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A shared password cannot reliably distinguish which holder performed an action.",
          "text_th": "รหัสผ่านที่ใช้ร่วมกันไม่สามารถแยกได้อย่างน่าเชื่อถือว่าผู้ถือรหัสคนใดเป็นผู้กระทำ"
        },
        {
          "letter": "C",
          "text_en": "Compression reduces data size and does not establish who signed a message.",
          "text_th": "การบีบอัดลดขนาดข้อมูล ไม่ได้ยืนยันว่าใครลงนามในข้อความ"
        },
        {
          "letter": "D",
          "text_en": "Redundant power supports availability rather than evidence of message origin.",
          "text_th": "ระบบจ่ายไฟสำรองสนับสนุน Availability ไม่ใช่หลักฐานแหล่งที่มาของข้อความ"
        }
      ]
    }
  },
  {
    "id": 1101,
    "dom": 1,
    "question": "Which formula is a common conceptual way to express risk?",
    "options": [
      "Threat likelihood × impact",
      "Password length × users",
      "Backups ÷ devices",
      "Revenue + bandwidth"
    ],
    "correct_idx": 0,
    "explanation": "Risk is commonly expressed conceptually as likelihood multiplied by impact. Actual risk assessments may use qualitative or quantitative methods.\n- B: Password length multiplied by users does not express likelihood and impact.\n- C: Backups divided by devices does not represent the likelihood and consequence of harm.\n- D: Adding revenue and bandwidth combines unrelated quantities rather than measuring risk.",
    "short_explanation_en": "Risk is commonly expressed conceptually as likelihood multiplied by impact. Actual risk assessments may use qualitative or quantitative methods.",
    "question_th": "สูตรใดเป็นวิธีแสดงความเสี่ยงในเชิงแนวคิดที่ใช้กันทั่วไป?",
    "options_th": [
      "โอกาสเกิดภัยคุกคาม × ผลกระทบ",
      "ความยาวรหัสผ่าน × จำนวนผู้ใช้",
      "จำนวนข้อมูลสำรอง ÷ จำนวนอุปกรณ์",
      "รายได้ + แบนด์วิดท์"
    ],
    "explanation_th": "ความเสี่ยงมักประเมินจากโอกาสเกิดและผลกระทบ\n- B: ความยาวรหัสผ่านคูณจำนวนผู้ใช้ไม่ได้แสดงโอกาสเกิดและผลกระทบ\n- C: จำนวนข้อมูลสำรองหารจำนวนอุปกรณ์ไม่ได้แสดงโอกาสและผลที่ตามมาของความเสียหาย\n- D: รายได้บวกแบนด์วิดท์เป็นการรวมปริมาณที่ไม่สัมพันธ์กัน ไม่ใช่การวัดความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Risk is commonly expressed conceptually as likelihood multiplied by impact. Actual risk assessments may use qualitative or quantitative methods.",
        "th": "ความเสี่ยงมักประเมินจากโอกาสเกิดและผลกระทบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Password length multiplied by users does not express likelihood and impact.",
          "text_th": "ความยาวรหัสผ่านคูณจำนวนผู้ใช้ไม่ได้แสดงโอกาสเกิดและผลกระทบ"
        },
        {
          "letter": "C",
          "text_en": "Backups divided by devices does not represent the likelihood and consequence of harm.",
          "text_th": "จำนวนข้อมูลสำรองหารจำนวนอุปกรณ์ไม่ได้แสดงโอกาสและผลที่ตามมาของความเสียหาย"
        },
        {
          "letter": "D",
          "text_en": "Adding revenue and bandwidth combines unrelated quantities rather than measuring risk.",
          "text_th": "รายได้บวกแบนด์วิดท์เป็นการรวมปริมาณที่ไม่สัมพันธ์กัน ไม่ใช่การวัดความเสี่ยง"
        }
      ]
    }
  },
  {
    "id": 1487,
    "dom": 1,
    "difficulty": "medium",
    "question": "A colleague asks an analyst to share confidential client data for a personal project. What is the BEST response?",
    "options": [
      "Post the data publicly",
      "Decline and follow applicable confidentiality requirements",
      "Send it from a personal account",
      "Share it because the colleague is trusted"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Public disclosure would breach the stated confidentiality obligation.\nB. Correct: Decline unauthorized sharing and follow the applicable confidentiality requirements; personal trust does not establish permission to reuse client information.\nC. Incorrect: Using a personal account does not make unauthorized disclosure permissible.\nD. Incorrect: Trusting a colleague does not authorize disclosure for an unrelated personal project.",
    "short_explanation_en": "Decline unauthorized sharing and follow the applicable confidentiality requirements; personal trust does not establish permission to reuse client information.",
    "question_th": "เพื่อนร่วมงานขอข้อมูลลับลูกค้าไปใช้ในโครงการส่วนตัว ควรตอบสนองอย่างไรดีที่สุด?",
    "options_th": [
      "เผยแพร่ข้อมูลสาธารณะ",
      "ปฏิเสธและปฏิบัติตามข้อกำหนดการรักษาความลับ",
      "ส่งจากบัญชีส่วนตัว",
      "ส่งให้เพราะไว้ใจเพื่อนร่วมงาน"
    ],
    "explanation_th": "A. ผิด: ละเมิดความลับ\nB. ถูก: ไม่มีวัตถุประสงค์หรือสิทธิ์ที่เหมาะสม\nC. ผิด: ไม่ทำให้การเปิดเผยได้รับอนุญาต\nD. ผิด: ความไว้ใจไม่เท่ากับการอนุญาต",
    "explanation_detail": {
      "correct": {
        "en": "Decline unauthorized sharing and follow the applicable confidentiality requirements; personal trust does not establish permission to reuse client information.",
        "th": "ไม่มีวัตถุประสงค์หรือสิทธิ์ที่เหมาะสม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Public disclosure would breach the stated confidentiality obligation.",
          "text_th": "ละเมิดความลับ"
        },
        {
          "letter": "C",
          "text_en": "Using a personal account does not make unauthorized disclosure permissible.",
          "text_th": "ไม่ทำให้การเปิดเผยได้รับอนุญาต"
        },
        {
          "letter": "D",
          "text_en": "Trusting a colleague does not authorize disclosure for an unrelated personal project.",
          "text_th": "ความไว้ใจไม่เท่ากับการอนุญาต"
        }
      ],
      "exam_tip": {
        "en": "Decline unauthorized sharing and follow the applicable confidentiality requirements; personal trust does not establish permission to reuse client information.",
        "th": "Professional conduct: ไม่มีวัตถุประสงค์หรือสิทธิ์ที่เหมาะสม"
      }
    },
    "vocabulary": [
      {
        "en": "Post the data publicly",
        "th": "เผยแพร่ข้อมูลสาธารณะ"
      },
      {
        "en": "Decline and follow applicable confidentiality requirements",
        "th": "ปฏิเสธและปฏิบัติตามข้อกำหนดการรักษาความลับ"
      },
      {
        "en": "Send it from a personal account",
        "th": "ส่งจากบัญชีส่วนตัว"
      },
      {
        "en": "Share it because the colleague is trusted",
        "th": "ส่งให้เพราะไว้ใจเพื่อนร่วมงาน"
      }
    ]
  },
  {
    "id": 1042,
    "dom": 1,
    "question": "A supplier disputes having approved a particular purchase order. The customer has a verifiable digital signature covering that order, with trustworthy evidence of the signing-key binding and its control at signing. Which security property is this evidence primarily intended to support?",
    "options": [
      "Authentication of a new login session",
      "Confidentiality of the stored purchase order",
      "Availability of the purchase-order service",
      "Non-repudiation of the recorded approval"
    ],
    "correct_idx": 3,
    "explanation": "Non-repudiation concerns evidence of a past action. The stated signature and supporting key evidence address the disputed approval; they are not an unconditional legal guarantee.\n\nA: Authentication of a current session does not by itself establish approval of a particular past order.\nB: A signature does not hide the signed order from readers.\nC: Signature evidence does not demonstrate service uptime or recoverability.",
    "short_explanation_en": "Non-repudiation concerns evidence of a past action. The stated signature and supporting key evidence address the disputed approval; they are not an unconditional legal guarantee.",
    "question_th": "ผู้ขายปฏิเสธว่าไม่ได้อนุมัติใบสั่งซื้อฉบับหนึ่ง ลูกค้ามีลายมือชื่อดิจิทัลที่ตรวจสอบได้และครอบคลุมใบสั่งซื้อนั้น พร้อมหลักฐานที่น่าเชื่อถือเกี่ยวกับการผูกกุญแจลงนามและผู้ควบคุมกุญแจขณะลงนาม หลักฐานนี้มุ่งสนับสนุนคุณสมบัติความปลอดภัยใดเป็นหลัก?",
    "options_th": [
      "การพิสูจน์ตัวตนของการเข้าสู่ระบบครั้งใหม่",
      "การรักษาความลับของใบสั่งซื้อที่จัดเก็บไว้",
      "ความพร้อมใช้งานของบริการใบสั่งซื้อ",
      "การไม่อาจปฏิเสธการอนุมัติที่บันทึกไว้ (Non-repudiation)"
    ],
    "explanation_th": "Non-repudiation เกี่ยวกับหลักฐานของการกระทำในอดีต ลายมือชื่อและหลักฐานประกอบเรื่องกุญแจตามโจทย์ช่วยตอบข้อโต้แย้งเรื่องการอนุมัติ แต่ไม่ได้รับประกันผลทางกฎหมายอย่างไม่มีเงื่อนไข\n\nA: การพิสูจน์ตัวตนของเซสชันปัจจุบันเพียงอย่างเดียวไม่ได้ยืนยันการอนุมัติใบสั่งซื้อเฉพาะฉบับในอดีต\nB: ลายมือชื่อไม่ได้ซ่อนเนื้อหาใบสั่งซื้อจากผู้อ่าน\nC: หลักฐานลายมือชื่อไม่ได้แสดงเวลาที่บริการพร้อมใช้งานหรือความสามารถในการกู้คืน",
    "explanation_detail": {
      "correct": {
        "en": "Non-repudiation concerns evidence of a past action. The stated signature and supporting key evidence address the disputed approval; they are not an unconditional legal guarantee.",
        "th": "Non-repudiation เกี่ยวกับหลักฐานของการกระทำในอดีต ลายมือชื่อและหลักฐานประกอบเรื่องกุญแจตามโจทย์ช่วยตอบข้อโต้แย้งเรื่องการอนุมัติ แต่ไม่ได้รับประกันผลทางกฎหมายอย่างไม่มีเงื่อนไข"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authentication of a current session does not by itself establish approval of a particular past order.",
          "text_th": "การพิสูจน์ตัวตนของเซสชันปัจจุบันเพียงอย่างเดียวไม่ได้ยืนยันการอนุมัติใบสั่งซื้อเฉพาะฉบับในอดีต"
        },
        {
          "letter": "B",
          "text_en": "A signature does not hide the signed order from readers.",
          "text_th": "ลายมือชื่อไม่ได้ซ่อนเนื้อหาใบสั่งซื้อจากผู้อ่าน"
        },
        {
          "letter": "C",
          "text_en": "Signature evidence does not demonstrate service uptime or recoverability.",
          "text_th": "หลักฐานลายมือชื่อไม่ได้แสดงเวลาที่บริการพร้อมใช้งานหรือความสามารถในการกู้คืน"
        }
      ]
    }
  },
  {
    "id": 1276,
    "dom": 1,
    "question": "A security professional periodically investigates emerging threats and evaluates whether existing safeguards remain adequate. Which concept is most closely associated with this activity?",
    "options": [
      "Authorization",
      "Due diligence",
      "Risk avoidance",
      "Authentication"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Authorization decides what a user or process may access; it does not describe researching threats or evaluating safeguards.\nB. Correct: Due diligence includes ongoing investigation and review to judge whether protections remain adequate as threats change.\nC. Incorrect: Risk avoidance involves discontinuing or avoiding a risky activity; investigating new threats does not itself do that.\nD. Incorrect: Authentication verifies identity, whereas this activity evaluates threats and the adequacy of safeguards.",
    "short_explanation_en": "Due diligence includes ongoing investigation and review to judge whether protections remain adequate as threats change.",
    "question_th": "ผู้เชี่ยวชาญด้านความปลอดภัยตรวจสอบภัยคุกคามใหม่เป็นระยะและประเมินว่ามาตรการป้องกันเดิมยังเพียงพอหรือไม่ กิจกรรมนี้เกี่ยวข้องกับแนวคิดใดมากที่สุด?",
    "options_th": [
      "การกำหนดสิทธิ์",
      "การตรวจสอบอย่างรอบคอบ",
      "การหลีกเลี่ยงความเสี่ยง",
      "การพิสูจน์ตัวตน"
    ],
    "explanation_th": "A. ผิด — Authorization ตัดสินสิทธิ์เข้าถึงของผู้ใช้หรือกระบวนการ ไม่ใช่การศึกษาภัยคุกคามและประเมินมาตรการป้องกัน\nB. ถูก — Due diligence รวมถึงการตรวจสอบและทบทวนอย่างต่อเนื่อง เพื่อประเมินว่าการป้องกันยังเพียงพอเมื่อภัยคุกคามเปลี่ยนไปหรือไม่\nC. ผิด — การหลีกเลี่ยงความเสี่ยงคือการหยุดหรือไม่ทำกิจกรรมที่ก่อความเสี่ยง การตรวจสอบภัยคุกคามใหม่เพียงอย่างเดียวยังไม่ใช่การหลีกเลี่ยง\nD. ผิด — Authentication พิสูจน์ตัวตน แต่กิจกรรมในโจทย์ประเมินภัยคุกคามและความเพียงพอของมาตรการป้องกัน",
    "explanation_detail": {
      "correct": {
        "en": "Due diligence includes ongoing investigation and review to judge whether protections remain adequate as threats change.",
        "th": "Due diligence รวมถึงการตรวจสอบและทบทวนอย่างต่อเนื่อง เพื่อประเมินว่าการป้องกันยังเพียงพอเมื่อภัยคุกคามเปลี่ยนไปหรือไม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authorization decides what a user or process may access; it does not describe researching threats or evaluating safeguards.",
          "text_th": "Authorization ตัดสินสิทธิ์เข้าถึงของผู้ใช้หรือกระบวนการ ไม่ใช่การศึกษาภัยคุกคามและประเมินมาตรการป้องกัน"
        },
        {
          "letter": "C",
          "text_en": "Risk avoidance involves discontinuing or avoiding a risky activity; investigating new threats does not itself do that.",
          "text_th": "การหลีกเลี่ยงความเสี่ยงคือการหยุดหรือไม่ทำกิจกรรมที่ก่อความเสี่ยง การตรวจสอบภัยคุกคามใหม่เพียงอย่างเดียวยังไม่ใช่การหลีกเลี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Authentication verifies identity, whereas this activity evaluates threats and the adequacy of safeguards.",
          "text_th": "Authentication พิสูจน์ตัวตน แต่กิจกรรมในโจทย์ประเมินภัยคุกคามและความเพียงพอของมาตรการป้องกัน"
        }
      ],
      "exam_tip": {
        "en": "Due diligence can continue after an initial decision; periodic evidence-based review helps keep protection appropriate.",
        "th": "Due diligence ทำต่อเนื่องหลังตัดสินใจครั้งแรกได้ การทบทวนหลักฐานเป็นระยะช่วยให้การป้องกันยังเหมาะสม"
      }
    }
  },
  {
    "id": 1488,
    "dom": 1,
    "difficulty": "medium",
    "question": "A risk assessment identifies a major business impact. Who should receive the findings to support a treatment decision?",
    "options": [
      "Nobody until an incident occurs",
      "Relevant risk owner and authorized management",
      "Every external competitor",
      "Only unrelated visitors"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Delaying until an incident withholds information needed for preventive risk decisions.\nB. Correct: The relevant risk owner and authorized management need the findings to make an informed treatment decision.\nC. Incorrect: Competitors are not the authorized decision-makers and disclosure may expose sensitive information.\nD. Incorrect: Unrelated visitors have no established role in deciding how the business risk should be treated.",
    "short_explanation_en": "The relevant risk owner and authorized management need the findings to make an informed treatment decision.",
    "question_th": "การประเมินพบผลกระทบธุรกิจสูง ใครควรได้รับผลเพื่อสนับสนุนการตัดสินใจจัดการ?",
    "options_th": [
      "ไม่แจ้งใครจนเกิดเหตุ",
      "ผู้รับผิดชอบความเสี่ยงและผู้บริหารที่มีอำนาจ",
      "คู่แข่งภายนอกทุกคน",
      "ผู้มาเยือนที่ไม่เกี่ยวข้องเท่านั้น"
    ],
    "explanation_th": "A. ผิด: ทำให้จัดการล่าช้า\nB. ถูก: สามารถตัดสินใจและจัดสรรทรัพยากร\nC. ผิด: ไม่เหมาะกับข้อมูลความเสี่ยงภายใน\nD. ผิด: ไม่มีหน้าที่ตัดสินใจ",
    "explanation_detail": {
      "correct": {
        "en": "The relevant risk owner and authorized management need the findings to make an informed treatment decision.",
        "th": "สามารถตัดสินใจและจัดสรรทรัพยากร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Delaying until an incident withholds information needed for preventive risk decisions.",
          "text_th": "ทำให้จัดการล่าช้า"
        },
        {
          "letter": "C",
          "text_en": "Competitors are not the authorized decision-makers and disclosure may expose sensitive information.",
          "text_th": "ไม่เหมาะกับข้อมูลความเสี่ยงภายใน"
        },
        {
          "letter": "D",
          "text_en": "Unrelated visitors have no established role in deciding how the business risk should be treated.",
          "text_th": "ไม่มีหน้าที่ตัดสินใจ"
        }
      ],
      "exam_tip": {
        "en": "The relevant risk owner and authorized management need the findings to make an informed treatment decision.",
        "th": "Risk communication: สามารถตัดสินใจและจัดสรรทรัพยากร"
      }
    },
    "vocabulary": [
      {
        "en": "Nobody until an incident occurs",
        "th": "ไม่แจ้งใครจนเกิดเหตุ"
      },
      {
        "en": "Relevant risk owner and authorized management",
        "th": "ผู้รับผิดชอบความเสี่ยงและผู้บริหารที่มีอำนาจ"
      },
      {
        "en": "Every external competitor",
        "th": "คู่แข่งภายนอกทุกคน"
      },
      {
        "en": "Only unrelated visitors",
        "th": "ผู้มาเยือนที่ไม่เกี่ยวข้องเท่านั้น"
      }
    ]
  },
  {
    "id": 1048,
    "dom": 1,
    "question": "A risk assessment estimates exposure to unauthorized transfers before considering any controls. It then estimates the exposure remaining after a transaction-approval control operates. Which pair correctly names these estimates?",
    "options": [
      "Residual risk before controls; inherent risk after controls",
      "Risk appetite before controls; risk tolerance after controls",
      "Inherent risk before controls; residual risk after controls",
      "Transferred risk before controls; avoided risk after controls"
    ],
    "correct_idx": 2,
    "explanation": "Inherent risk excludes the effect of controls; residual risk is the exposure remaining after them. The latter need not be zero or accepted.\n\nA: This reverses the before-control and remaining-risk meanings.\nB: Appetite and tolerance express organizational boundaries, not these two exposure estimates.\nD: Neither insurance/transfer nor ending the risky activity is stated.",
    "short_explanation_en": "Inherent risk excludes the effect of controls; residual risk is the exposure remaining after them. The latter need not be zero or accepted.",
    "question_th": "การประเมินความเสี่ยงประมาณความเสี่ยงจากการโอนเงินที่ไม่ได้รับอนุญาตก่อนพิจารณามาตรการใด จากนั้นประมาณความเสี่ยงที่เหลือหลังมาตรการอนุมัติธุรกรรมทำงาน คู่คำใดเรียกค่าประมาณทั้งสองได้ถูกต้อง?",
    "options_th": [
      "ความเสี่ยงคงเหลือก่อนมาตรการ; ความเสี่ยงโดยธรรมชาติหลังมาตรการ",
      "ระดับความเสี่ยงที่เต็มใจรับก่อนมาตรการ; ขอบเขตความเสี่ยงที่ยอมให้เบี่ยงเบนหลังมาตรการ",
      "ความเสี่ยงโดยธรรมชาติก่อนมาตรการ; ความเสี่ยงคงเหลือหลังมาตรการ",
      "ความเสี่ยงที่โอนก่อนมาตรการ; ความเสี่ยงที่หลีกเลี่ยงหลังมาตรการ"
    ],
    "explanation_th": "Inherent risk ยังไม่พิจารณาผลของมาตรการ ส่วน Residual risk คือความเสี่ยงที่เหลือหลังใช้มาตรการ ค่าหลังไม่จำเป็นต้องเป็นศูนย์หรือได้รับการยอมรับแล้ว\n\nA: เป็นการสลับความหมายของความเสี่ยงก่อนมาตรการกับความเสี่ยงที่เหลือ\nB: Risk appetite และ Risk tolerance เป็นขอบเขตขององค์กร ไม่ใช่ค่าประมาณความเสี่ยงสองช่วงนี้\nD: โจทย์ไม่ได้ระบุการประกันหรือโอนความเสี่ยง และไม่ได้ระบุการยุติกิจกรรมเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Inherent risk excludes the effect of controls; residual risk is the exposure remaining after them. The latter need not be zero or accepted.",
        "th": "Inherent risk ยังไม่พิจารณาผลของมาตรการ ส่วน Residual risk คือความเสี่ยงที่เหลือหลังใช้มาตรการ ค่าหลังไม่จำเป็นต้องเป็นศูนย์หรือได้รับการยอมรับแล้ว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This reverses the before-control and remaining-risk meanings.",
          "text_th": "เป็นการสลับความหมายของความเสี่ยงก่อนมาตรการกับความเสี่ยงที่เหลือ"
        },
        {
          "letter": "B",
          "text_en": "Appetite and tolerance express organizational boundaries, not these two exposure estimates.",
          "text_th": "Risk appetite และ Risk tolerance เป็นขอบเขตขององค์กร ไม่ใช่ค่าประมาณความเสี่ยงสองช่วงนี้"
        },
        {
          "letter": "D",
          "text_en": "Neither insurance/transfer nor ending the risky activity is stated.",
          "text_th": "โจทย์ไม่ได้ระบุการประกันหรือโอนความเสี่ยง และไม่ได้ระบุการยุติกิจกรรมเสี่ยง"
        }
      ]
    }
  },
  {
    "id": 1112,
    "dom": 1,
    "question": "Restoring files from clean backups after an incident is primarily which function?",
    "options": [
      "Preventive",
      "Deterrent",
      "Recovery",
      "Directive"
    ],
    "correct_idx": 2,
    "explanation": "Restoring clean backups is a recovery function because it returns data and services to usable operation after an incident.\n- A: Prevention aims to stop an incident before it occurs; this action follows the incident.\n- B: Deterrence discourages an action rather than restoring lost or damaged files.\n- D: Directive controls prescribe required behavior; restoring files performs recovery rather than issuing instructions.",
    "short_explanation_en": "Restoring clean backups is a recovery function because it returns data and services to usable operation after an incident.",
    "question_th": "การกู้คืนไฟล์จากข้อมูลสำรองที่สะอาดหลังเกิดเหตุการณ์เป็นหน้าที่ประเภทใดเป็นหลัก?",
    "options_th": [
      "ป้องกัน (Preventive)",
      "ยับยั้ง (Deterrent)",
      "กู้คืน (Recovery)",
      "กำหนดแนวทาง (Directive)"
    ],
    "explanation_th": "การ Restore ช่วยฟื้นคืนการให้บริการ\n- A: การป้องกันมุ่งหยุดเหตุการณ์ก่อนเกิด แต่การกระทำนี้เกิดหลังเหตุการณ์\n- B: การยับยั้งทำให้ไม่อยากลงมือ ไม่ใช่ฟื้นไฟล์ที่สูญหายหรือเสียหาย\n- D: มาตรการกำหนดแนวทางระบุพฤติกรรมที่ต้องทำ แต่การกู้ไฟล์คือการฟื้นคืนข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Restoring clean backups is a recovery function because it returns data and services to usable operation after an incident.",
        "th": "การ Restore ช่วยฟื้นคืนการให้บริการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Prevention aims to stop an incident before it occurs; this action follows the incident.",
          "text_th": "การป้องกันมุ่งหยุดเหตุการณ์ก่อนเกิด แต่การกระทำนี้เกิดหลังเหตุการณ์"
        },
        {
          "letter": "B",
          "text_en": "Deterrence discourages an action rather than restoring lost or damaged files.",
          "text_th": "การยับยั้งทำให้ไม่อยากลงมือ ไม่ใช่ฟื้นไฟล์ที่สูญหายหรือเสียหาย"
        },
        {
          "letter": "D",
          "text_en": "Directive controls prescribe required behavior; restoring files performs recovery rather than issuing instructions.",
          "text_th": "มาตรการกำหนดแนวทางระบุพฤติกรรมที่ต้องทำ แต่การกู้ไฟล์คือการฟื้นคืนข้อมูล"
        }
      ]
    }
  },
  {
    "id": 1489,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which action prevents nearby visitors from reading sensitive information on a monitor?",
    "options": [
      "Increase screen brightness",
      "Use a privacy screen",
      "Install a backup disk",
      "Check system uptime"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A brighter screen can make the information easier for nearby people to see.\nB. Correct: A privacy screen limits off-angle viewing and helps protect confidentiality from nearby observers; positioning and access practices still matter.\nC. Incorrect: A backup disk supports recovery rather than shielding a displayed document from view.\nD. Incorrect: Uptime monitoring assesses availability rather than preventing visual disclosure.",
    "short_explanation_en": "A privacy screen limits off-angle viewing and helps protect confidentiality from nearby observers; positioning and access practices still matter.",
    "question_th": "การกระทำใดป้องกันผู้มาเยือนใกล้เคียงอ่านข้อมูลสำคัญบนจอ?",
    "options_th": [
      "เพิ่มความสว่างจอ",
      "ใช้แผ่นกรองความเป็นส่วนตัว",
      "ติดตั้งดิสก์สำรอง",
      "ตรวจเวลาทำงานระบบ"
    ],
    "explanation_th": "A. ผิด: ไม่จำกัดมุมมอง\nB. ถูก: จำกัดมุมมองจอ\nC. ผิด: ช่วยกู้คืนข้อมูล\nD. ผิด: วัดความพร้อมใช้งาน",
    "explanation_detail": {
      "correct": {
        "en": "A privacy screen limits off-angle viewing and helps protect confidentiality from nearby observers; positioning and access practices still matter.",
        "th": "จำกัดมุมมองจอ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A brighter screen can make the information easier for nearby people to see.",
          "text_th": "ไม่จำกัดมุมมอง"
        },
        {
          "letter": "C",
          "text_en": "A backup disk supports recovery rather than shielding a displayed document from view.",
          "text_th": "ช่วยกู้คืนข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Uptime monitoring assesses availability rather than preventing visual disclosure.",
          "text_th": "วัดความพร้อมใช้งาน"
        }
      ],
      "exam_tip": {
        "en": "A privacy screen limits off-angle viewing and helps protect confidentiality from nearby observers; positioning and access practices still matter.",
        "th": "Confidentiality: จำกัดมุมมองจอ"
      }
    },
    "vocabulary": [
      {
        "en": "Increase screen brightness",
        "th": "เพิ่มความสว่างจอ"
      },
      {
        "en": "Use a privacy screen",
        "th": "ใช้แผ่นกรองความเป็นส่วนตัว"
      },
      {
        "en": "Install a backup disk",
        "th": "ติดตั้งดิสก์สำรอง"
      },
      {
        "en": "Check system uptime",
        "th": "ตรวจเวลาทำงานระบบ"
      }
    ]
  },
  {
    "id": 1130,
    "dom": 1,
    "question": "Which BEST illustrates due care?",
    "options": [
      "Establishing reasonable safeguards to protect sensitive information",
      "Assuming a vendor is always secure",
      "Ignoring known hazards",
      "Removing every audit record"
    ],
    "correct_idx": 0,
    "explanation": "Due care includes taking reasonable precautions and implementing appropriate safeguards to protect sensitive information. What is reasonable depends on the circumstances.\n- B: Assuming a vendor is always secure substitutes an assumption for reasonable precautions.\n- C: Ignoring known hazards fails to take reasonable protective action.\n- D: Deleting all audit records removes evidence and is not a reasonable protective safeguard.",
    "short_explanation_en": "Due care includes taking reasonable precautions and implementing appropriate safeguards to protect sensitive information. What is reasonable depends on the circumstances.",
    "question_th": "ข้อใดเป็นตัวอย่างที่ดีที่สุดของการใช้ความระมัดระวังอย่างเหมาะสม (Due care)?",
    "options_th": [
      "จัดให้มีมาตรการป้องกันที่สมเหตุสมผลเพื่อปกป้องข้อมูลอ่อนไหว",
      "สมมติว่าผู้ให้บริการปลอดภัยเสมอ",
      "เพิกเฉยต่ออันตรายที่ทราบแล้ว",
      "ลบบันทึกการตรวจสอบทั้งหมด"
    ],
    "explanation_th": "Due Care คือการใช้ความระมัดระวังอย่างสมเหตุสมผลและจัดมาตรการที่เหมาะสม\n- B: การสมมติว่าผู้ให้บริการปลอดภัยเสมอใช้ข้อสันนิษฐานแทนการระมัดระวังที่เหมาะสม\n- C: การเพิกเฉยต่ออันตรายที่ทราบแล้วไม่ใช่การดำเนินการป้องกันอย่างสมเหตุสมผล\n- D: การลบบันทึกตรวจสอบทั้งหมดทำให้สูญเสียหลักฐาน ไม่ใช่มาตรการปกป้องที่เหมาะสม",
    "explanation_detail": {
      "correct": {
        "en": "Due care includes taking reasonable precautions and implementing appropriate safeguards to protect sensitive information. What is reasonable depends on the circumstances.",
        "th": "Due Care คือการใช้ความระมัดระวังอย่างสมเหตุสมผลและจัดมาตรการที่เหมาะสม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Assuming a vendor is always secure substitutes an assumption for reasonable precautions.",
          "text_th": "การสมมติว่าผู้ให้บริการปลอดภัยเสมอใช้ข้อสันนิษฐานแทนการระมัดระวังที่เหมาะสม"
        },
        {
          "letter": "C",
          "text_en": "Ignoring known hazards fails to take reasonable protective action.",
          "text_th": "การเพิกเฉยต่ออันตรายที่ทราบแล้วไม่ใช่การดำเนินการป้องกันอย่างสมเหตุสมผล"
        },
        {
          "letter": "D",
          "text_en": "Deleting all audit records removes evidence and is not a reasonable protective safeguard.",
          "text_th": "การลบบันทึกตรวจสอบทั้งหมดทำให้สูญเสียหลักฐาน ไม่ใช่มาตรการปกป้องที่เหมาะสม"
        }
      ]
    }
  },
  {
    "id": 1046,
    "dom": 1,
    "question": "A clinic permits an analyst to read appointment contact details for scheduling. A stated purpose rule prohibits using these details for product promotion. The analyst exports them for a promotional campaign; no unauthorized reader receives them, no values change and access is logged. Which concern is most directly demonstrated?",
    "options": [
      "The data values have lost integrity during storage",
      "The scheduling service has lost availability",
      "Personal data is being used outside its permitted purpose",
      "The analyst cannot be held accountable for the export"
    ],
    "correct_idx": 2,
    "explanation": "Privacy includes appropriate use of personal data. Authorized reading, accurate values and an audit trail do not make the prohibited promotional purpose permissible.\n\nA: The scenario states that values did not change; it demonstrates improper use rather than altered data.\nB: No service interruption or inability to access scheduling is stated.\nD: The export is logged and attributed. Accountability evidence does not itself authorize the purpose.",
    "short_explanation_en": "Privacy includes appropriate use of personal data. Authorized reading, accurate values and an audit trail do not make the prohibited promotional purpose permissible.",
    "question_th": "คลินิกอนุญาตให้นักวิเคราะห์อ่านข้อมูลติดต่อเพื่อนัดหมาย กฎเรื่องวัตถุประสงค์ห้ามนำข้อมูลนี้ไปส่งเสริมการขายสินค้า นักวิเคราะห์ส่งออกข้อมูลไปใช้ในแคมเปญส่งเสริมการขาย โดยไม่มีผู้อ่านที่ไม่ได้รับอนุญาตได้รับข้อมูล ไม่มีค่าใดเปลี่ยน และมีบันทึกการเข้าถึง ข้อใดเป็นปัญหาที่แสดงให้เห็นโดยตรงที่สุด?",
    "options_th": [
      "ค่าข้อมูลสูญเสียความถูกต้องครบถ้วนระหว่างจัดเก็บ",
      "บริการนัดหมายสูญเสียความพร้อมใช้งาน",
      "ข้อมูลส่วนบุคคลถูกใช้ผิดจากวัตถุประสงค์ที่อนุญาต",
      "ไม่สามารถเชื่อมโยงนักวิเคราะห์กับความรับผิดชอบต่อการส่งออก"
    ],
    "explanation_th": "Privacy ครอบคลุมการใช้ข้อมูลส่วนบุคคลอย่างเหมาะสม การมีสิทธิ์อ่าน ค่าข้อมูลถูกต้อง และมีบันทึกกิจกรรมไม่ได้ทำให้วัตถุประสงค์ส่งเสริมการขายที่ห้ามไว้กลายเป็นสิ่งที่อนุญาต\n\nA: โจทย์ระบุว่าค่าไม่เปลี่ยน ปัญหาคือการใช้ไม่เหมาะสม ไม่ใช่ข้อมูลถูกแก้ไข\nB: ไม่มีข้อมูลว่าบริการหยุดชะงักหรือไม่สามารถเข้าถึงการนัดหมายได้\nD: มีบันทึกที่เชื่อมโยงการส่งออกกับผู้กระทำ หลักฐานความรับผิดชอบไม่ได้อนุญาตวัตถุประสงค์นั้นด้วยตัวเอง",
    "explanation_detail": {
      "correct": {
        "en": "Privacy includes appropriate use of personal data. Authorized reading, accurate values and an audit trail do not make the prohibited promotional purpose permissible.",
        "th": "Privacy ครอบคลุมการใช้ข้อมูลส่วนบุคคลอย่างเหมาะสม การมีสิทธิ์อ่าน ค่าข้อมูลถูกต้อง และมีบันทึกกิจกรรมไม่ได้ทำให้วัตถุประสงค์ส่งเสริมการขายที่ห้ามไว้กลายเป็นสิ่งที่อนุญาต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The scenario states that values did not change; it demonstrates improper use rather than altered data.",
          "text_th": "โจทย์ระบุว่าค่าไม่เปลี่ยน ปัญหาคือการใช้ไม่เหมาะสม ไม่ใช่ข้อมูลถูกแก้ไข"
        },
        {
          "letter": "B",
          "text_en": "No service interruption or inability to access scheduling is stated.",
          "text_th": "ไม่มีข้อมูลว่าบริการหยุดชะงักหรือไม่สามารถเข้าถึงการนัดหมายได้"
        },
        {
          "letter": "D",
          "text_en": "The export is logged and attributed. Accountability evidence does not itself authorize the purpose.",
          "text_th": "มีบันทึกที่เชื่อมโยงการส่งออกกับผู้กระทำ หลักฐานความรับผิดชอบไม่ได้อนุญาตวัตถุประสงค์นั้นด้วยตัวเอง"
        }
      ]
    }
  },
  {
    "id": 1490,
    "dom": 1,
    "difficulty": "medium",
    "question": "A professional contributes accurate educational material to improve the quality of cybersecurity practice. Which canon is MOST directly supported?",
    "options": [
      "Canon 4",
      "Canon 3",
      "Canon 2",
      "Canon 1"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Contributing accurate material that improves cybersecurity practice most directly supports Canon 4: advancing and protecting the profession.\nB. Incorrect: Canon 3 focuses on diligent and competent service to principals rather than this profession-wide contribution.\nC. Incorrect: Canon 2 addresses honest and responsible conduct generally, but Canon 4 is the more specific match.\nD. Incorrect: Canon 1 addresses society and public trust; improving the profession is specifically addressed by Canon 4.",
    "short_explanation_en": "Contributing accurate material that improves cybersecurity practice most directly supports Canon 4: advancing and protecting the profession.",
    "question_th": "ผู้เชี่ยวชาญเผยแพร่สื่อการเรียนรู้ที่ถูกต้องเพื่อยกระดับการปฏิบัติงานไซเบอร์ สนับสนุนหลักข้อใดโดยตรงที่สุด?",
    "options_th": [
      "หลักข้อ 4",
      "หลักข้อ 3",
      "หลักข้อ 2",
      "หลักข้อ 1"
    ],
    "explanation_th": "A. ถูก: พัฒนาและปกป้องวิชาชีพ\nB. ผิด: เน้นการให้บริการแก่ผู้ว่าจ้าง\nC. ผิด: เน้นการประพฤติอย่างซื่อสัตย์\nD. ผิด: เน้นประโยชน์ส่วนรวม",
    "explanation_detail": {
      "correct": {
        "en": "Contributing accurate material that improves cybersecurity practice most directly supports Canon 4: advancing and protecting the profession.",
        "th": "พัฒนาและปกป้องวิชาชีพ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Canon 3 focuses on diligent and competent service to principals rather than this profession-wide contribution.",
          "text_th": "เน้นการให้บริการแก่ผู้ว่าจ้าง"
        },
        {
          "letter": "C",
          "text_en": "Canon 2 addresses honest and responsible conduct generally, but Canon 4 is the more specific match.",
          "text_th": "เน้นการประพฤติอย่างซื่อสัตย์"
        },
        {
          "letter": "D",
          "text_en": "Canon 1 addresses society and public trust; improving the profession is specifically addressed by Canon 4.",
          "text_th": "เน้นประโยชน์ส่วนรวม"
        }
      ],
      "exam_tip": {
        "en": "Contributing accurate material that improves cybersecurity practice most directly supports Canon 4: advancing and protecting the profession.",
        "th": "Canon 4: พัฒนาและปกป้องวิชาชีพ"
      }
    },
    "vocabulary": [
      {
        "en": "Canon 4",
        "th": "หลักข้อ 4"
      },
      {
        "en": "Canon 3",
        "th": "หลักข้อ 3"
      },
      {
        "en": "Canon 2",
        "th": "หลักข้อ 2"
      },
      {
        "en": "Canon 1",
        "th": "หลักข้อ 1"
      }
    ]
  },
  {
    "id": 1271,
    "dom": 1,
    "question": "Which statement best describes the risk management lifecycle?",
    "options": [
      "It ends once a security control is implemented.",
      "It focuses exclusively on financial losses.",
      "It is a continuous process that adapts to changing risks.",
      "It is performed only after a security incident."
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Controls can lose effectiveness as systems and threats change, so implementation does not end risk management.\nB. Incorrect: Security risk also affects operations, people, reputation, and assets; financial loss is only one possible impact.\nC. Correct: Risk management is ongoing: organizations assess, respond to, and monitor risks as conditions change.\nD. Incorrect: Risk management includes proactive assessment and treatment before incidents, as well as learning from incidents afterward.",
    "short_explanation_en": "Risk management is ongoing: organizations assess, respond to, and monitor risks as conditions change.",
    "question_th": "ข้อความใดอธิบายวงจรการบริหารความเสี่ยงได้ดีที่สุด?",
    "options_th": [
      "สิ้นสุดเมื่อนำมาตรการรักษาความปลอดภัยมาใช้",
      "มุ่งเน้นเฉพาะความสูญเสียทางการเงิน",
      "เป็นกระบวนการต่อเนื่องที่ปรับตามความเสี่ยงที่เปลี่ยนแปลง",
      "ดำเนินการเฉพาะหลังเกิดเหตุการณ์ด้านความปลอดภัย"
    ],
    "explanation_th": "A. ผิด — มาตรการอาจมีประสิทธิผลลดลงเมื่อระบบและภัยคุกคามเปลี่ยนไป การนำมาตรการมาใช้จึงไม่ใช่จุดสิ้นสุดของการบริหารความเสี่ยง\nB. ผิด — ความเสี่ยงด้านความปลอดภัยยังกระทบการดำเนินงาน บุคคล ชื่อเสียง และทรัพย์สิน ความเสียหายทางการเงินเป็นเพียงผลกระทบหนึ่ง\nC. ถูก — การบริหารความเสี่ยงดำเนินไปอย่างต่อเนื่อง องค์กรประเมิน ตอบสนอง และติดตามความเสี่ยงตามสภาพการณ์ที่เปลี่ยนแปลง\nD. ผิด — การบริหารความเสี่ยงมีทั้งการประเมินและจัดการเชิงรุกก่อนเกิดเหตุ และการเรียนรู้หลังเกิดเหตุ",
    "explanation_detail": {
      "correct": {
        "en": "Risk management is ongoing: organizations assess, respond to, and monitor risks as conditions change.",
        "th": "การบริหารความเสี่ยงดำเนินไปอย่างต่อเนื่อง องค์กรประเมิน ตอบสนอง และติดตามความเสี่ยงตามสภาพการณ์ที่เปลี่ยนแปลง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Controls can lose effectiveness as systems and threats change, so implementation does not end risk management.",
          "text_th": "มาตรการอาจมีประสิทธิผลลดลงเมื่อระบบและภัยคุกคามเปลี่ยนไป การนำมาตรการมาใช้จึงไม่ใช่จุดสิ้นสุดของการบริหารความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Security risk also affects operations, people, reputation, and assets; financial loss is only one possible impact.",
          "text_th": "ความเสี่ยงด้านความปลอดภัยยังกระทบการดำเนินงาน บุคคล ชื่อเสียง และทรัพย์สิน ความเสียหายทางการเงินเป็นเพียงผลกระทบหนึ่ง"
        },
        {
          "letter": "D",
          "text_en": "Risk management includes proactive assessment and treatment before incidents, as well as learning from incidents afterward.",
          "text_th": "การบริหารความเสี่ยงมีทั้งการประเมินและจัดการเชิงรุกก่อนเกิดเหตุ และการเรียนรู้หลังเกิดเหตุ"
        }
      ],
      "exam_tip": {
        "en": "Treat risk management as a recurring feedback process rather than a task completed by installing a control.",
        "th": "มองการบริหารความเสี่ยงเป็นกระบวนการวนทบทวนจากข้อมูลใหม่ ไม่ใช่งานที่เสร็จเพียงติดตั้งมาตรการ"
      }
    }
  },
  {
    "id": 1064,
    "dom": 1,
    "question": "A professional wants to help new security practitioners learn from a completed engagement. The client permits sharing an approved, generalized lesson but prohibits disclosing its configurations and identities. Which activity best advances the profession within those constraints?",
    "options": [
      "Teach the approved generalized lesson and invite technical peer feedback",
      "Share the original configuration because realistic details improve training",
      "Publish the client's identity to make the lesson more credible",
      "Delay all educational sharing until the full engagement record can be published"
    ],
    "correct_idx": 0,
    "explanation": "Authorized knowledge sharing and peer learning support professional development while respecting the client's confidentiality limits.\n\nB: Instructional value does not override the explicit confidentiality restriction.\nC: Naming the client violates the supplied restriction and is unnecessary for the approved lesson.\nD: The client already permits a useful generalized lesson; waiting for unrestricted disclosure is unnecessary to share it responsibly.",
    "short_explanation_en": "Authorized knowledge sharing and peer learning support professional development while respecting the client's confidentiality limits.",
    "question_th": "ผู้ประกอบวิชาชีพต้องการช่วยผู้เริ่มงานความปลอดภัยเรียนรู้จากงานที่เสร็จแล้ว ลูกค้าอนุญาตให้แบ่งปันบทเรียนภาพรวมที่อนุมัติ แต่ห้ามเปิดเผยการตั้งค่าและตัวตนของลูกค้า กิจกรรมใดพัฒนาวิชาชีพภายใต้ข้อจำกัดนี้ได้ดีที่สุด?",
    "options_th": [
      "สอนบทเรียนภาพรวมที่อนุมัติและเชิญเพื่อนร่วมวิชาชีพให้ข้อเสนอแนะด้านเทคนิค",
      "แบ่งปันการตั้งค่าต้นฉบับเพราะรายละเอียดจริงทำให้การอบรมดีขึ้น",
      "เผยแพร่ตัวตนลูกค้าเพื่อให้บทเรียนน่าเชื่อถือขึ้น",
      "เลื่อนการแบ่งปันเพื่อการศึกษาทั้งหมดจนกว่าจะเผยแพร่ระเบียนงานฉบับเต็มได้"
    ],
    "explanation_th": "การแบ่งปันที่ได้รับอนุญาตและเรียนรู้ร่วมกันสนับสนุนการพัฒนาวิชาชีพพร้อมเคารพข้อจำกัดความลับของลูกค้า\n\nB: ประโยชน์การสอนไม่ได้ยกเลิกข้อจำกัดความลับที่ระบุ\nC: การระบุชื่อลูกค้าละเมิดข้อจำกัด และไม่จำเป็นต่อบทเรียนที่อนุมัติ\nD: ลูกค้าอนุญาตบทเรียนภาพรวมที่มีประโยชน์แล้ว ไม่จำเป็นต้องรอเปิดเผยทั้งหมดจึงจะแบ่งปันอย่างรับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "Authorized knowledge sharing and peer learning support professional development while respecting the client's confidentiality limits.",
        "th": "การแบ่งปันที่ได้รับอนุญาตและเรียนรู้ร่วมกันสนับสนุนการพัฒนาวิชาชีพพร้อมเคารพข้อจำกัดความลับของลูกค้า"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Instructional value does not override the explicit confidentiality restriction.",
          "text_th": "ประโยชน์การสอนไม่ได้ยกเลิกข้อจำกัดความลับที่ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Naming the client violates the supplied restriction and is unnecessary for the approved lesson.",
          "text_th": "การระบุชื่อลูกค้าละเมิดข้อจำกัด และไม่จำเป็นต่อบทเรียนที่อนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "The client already permits a useful generalized lesson; waiting for unrestricted disclosure is unnecessary to share it responsibly.",
          "text_th": "ลูกค้าอนุญาตบทเรียนภาพรวมที่มีประโยชน์แล้ว ไม่จำเป็นต้องรอเปิดเผยทั้งหมดจึงจะแบ่งปันอย่างรับผิดชอบ"
        }
      ]
    }
  },
  {
    "id": 1491,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A valid employee account is compromised. The attacker reads records allowed by that account. Which improvement MOST limits the scope of such access?",
    "options": [
      "Apply least privilege to account permissions",
      "Change the login page color",
      "Add more permissions",
      "Remove access logs"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Least privilege limits which records and operations the compromised account can reach, reducing the scope of misuse without guaranteeing that no harm can occur.\nB. Incorrect: Changing the page color does not restrict the compromised account's permissions.\nC. Incorrect: Adding permissions expands the attacker's potential access through that account.\nD. Incorrect: Removing logs weakens detection and accountability without limiting the account's access.",
    "short_explanation_en": "Least privilege limits which records and operations the compromised account can reach, reducing the scope of misuse without guaranteeing that no harm can occur.",
    "question_th": "บัญชีพนักงานถูกยึดและผู้โจมตีอ่านข้อมูลที่บัญชีมีสิทธิ์ วิธีใดจำกัดขอบเขตการเข้าถึงดังกล่าวได้มากที่สุด?",
    "options_th": [
      "ใช้หลักสิทธิ์เท่าที่จำเป็นกับบัญชี",
      "เปลี่ยนสีหน้าเข้าสู่ระบบ",
      "เพิ่มสิทธิ์",
      "ลบบันทึกการเข้าถึง"
    ],
    "explanation_th": "A. ถูก: จำกัดข้อมูลที่บัญชีเข้าถึงได้แม้ถูกยึด\nB. ผิด: ไม่จำกัดสิทธิ์\nC. ผิด: ขยายผลกระทบ\nD. ผิด: ไม่จำกัดสิทธิ์และลดหลักฐาน",
    "explanation_detail": {
      "correct": {
        "en": "Least privilege limits which records and operations the compromised account can reach, reducing the scope of misuse without guaranteeing that no harm can occur.",
        "th": "จำกัดข้อมูลที่บัญชีเข้าถึงได้แม้ถูกยึด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Changing the page color does not restrict the compromised account's permissions.",
          "text_th": "ไม่จำกัดสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Adding permissions expands the attacker's potential access through that account.",
          "text_th": "ขยายผลกระทบ"
        },
        {
          "letter": "D",
          "text_en": "Removing logs weakens detection and accountability without limiting the account's access.",
          "text_th": "ไม่จำกัดสิทธิ์และลดหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Least privilege limits which records and operations the compromised account can reach, reducing the scope of misuse without guaranteeing that no harm can occur.",
        "th": "Authentication vs authorization: จำกัดข้อมูลที่บัญชีเข้าถึงได้แม้ถูกยึด"
      }
    },
    "vocabulary": [
      {
        "en": "Apply least privilege to account permissions",
        "th": "ใช้หลักสิทธิ์เท่าที่จำเป็นกับบัญชี"
      },
      {
        "en": "Change the login page color",
        "th": "เปลี่ยนสีหน้าเข้าสู่ระบบ"
      },
      {
        "en": "Add more permissions",
        "th": "เพิ่มสิทธิ์"
      },
      {
        "en": "Remove access logs",
        "th": "ลบบันทึกการเข้าถึง"
      }
    ]
  },
  {
    "id": 1094,
    "dom": 1,
    "question": "A server records who accessed a database and when. Which AAA function is this?",
    "options": [
      "Accounting",
      "Authorization",
      "Authentication",
      "Provisioning"
    ],
    "correct_idx": 0,
    "explanation": "Accounting records activity, such as the identity associated with database access and its timestamp, to support later review.\n- B: Authorization determines what access is permitted rather than recording completed activity.\n- C: Authentication verifies identity rather than recording the access history.\n- D: Provisioning creates or configures accounts and access rather than logging their use.",
    "short_explanation_en": "Accounting records activity, such as the identity associated with database access and its timestamp, to support later review.",
    "question_th": "เซิร์ฟเวอร์บันทึกว่าใครเข้าถึงฐานข้อมูลและเข้าถึงเมื่อใด นี่คือหน้าที่ใดของ AAA?",
    "options_th": [
      "การบันทึกกิจกรรม (Accounting)",
      "การกำหนดสิทธิ์ (Authorization)",
      "การพิสูจน์ตัวตน (Authentication)",
      "การจัดเตรียมบัญชีและสิทธิ์ (Provisioning)"
    ],
    "explanation_th": "Accounting บันทึกการกระทำและเหตุการณ์\n- B: Authorization กำหนดว่าการเข้าถึงใดได้รับอนุญาต ไม่ใช่บันทึกกิจกรรมที่เกิดขึ้น\n- C: Authentication ตรวจสอบตัวตน ไม่ใช่บันทึกประวัติการเข้าถึง\n- D: Provisioning สร้างหรือตั้งค่าบัญชีและสิทธิ์ ไม่ใช่บันทึกการใช้งานบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Accounting records activity, such as the identity associated with database access and its timestamp, to support later review.",
        "th": "Accounting บันทึกการกระทำและเหตุการณ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Authorization determines what access is permitted rather than recording completed activity.",
          "text_th": "Authorization กำหนดว่าการเข้าถึงใดได้รับอนุญาต ไม่ใช่บันทึกกิจกรรมที่เกิดขึ้น"
        },
        {
          "letter": "C",
          "text_en": "Authentication verifies identity rather than recording the access history.",
          "text_th": "Authentication ตรวจสอบตัวตน ไม่ใช่บันทึกประวัติการเข้าถึง"
        },
        {
          "letter": "D",
          "text_en": "Provisioning creates or configures accounts and access rather than logging their use.",
          "text_th": "Provisioning สร้างหรือตั้งค่าบัญชีและสิทธิ์ ไม่ใช่บันทึกการใช้งานบัญชี"
        }
      ]
    }
  },
  {
    "id": 1274,
    "dom": 1,
    "question": "An organization recommends using long passphrases but permits alternative approaches that meet its mandatory security requirements. What type of document contains this recommendation?",
    "options": [
      "A guideline",
      "A regulation",
      "A mandatory standard",
      "A procedure"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A guideline fits because the passphrase approach is recommended and other compliant approaches are permitted.\nB. Incorrect: A regulation imposes applicable obligations; this statement describes an organizational recommendation with permitted alternatives.\nC. Incorrect: A mandatory standard sets required criteria; the recommended method here is optional although the underlying security requirements remain mandatory.\nD. Incorrect: A procedure provides ordered instructions for completing a task; the question instead describes a flexible recommendation.",
    "short_explanation_en": "A guideline fits because the passphrase approach is recommended and other compliant approaches are permitted.",
    "question_th": "องค์กรแนะนำให้ใช้วลีรหัสผ่านที่ยาว แต่อนุญาตวิธีอื่นที่ตรงตามข้อกำหนดด้านความปลอดภัยที่บังคับใช้ คำแนะนำนี้อยู่ในเอกสารประเภทใด?",
    "options_th": [
      "แนวทางปฏิบัติ",
      "กฎระเบียบ",
      "มาตรฐานที่บังคับใช้",
      "ขั้นตอนปฏิบัติ"
    ],
    "explanation_th": "A. ถูก — แนวทางปฏิบัติตรงกับโจทย์ เพราะเป็นการแนะนำให้ใช้วลีรหัสผ่านและยังอนุญาตวิธีอื่นที่เป็นไปตามข้อกำหนด\nB. ผิด — กฎระเบียบกำหนดหน้าที่ที่มีผลบังคับใช้ แต่ข้อความนี้เป็นคำแนะนำขององค์กรที่ยอมให้เลือกวิธีอื่นได้\nC. ผิด — มาตรฐานที่บังคับใช้กำหนดเกณฑ์ที่ต้องทำตาม แต่วิธีที่แนะนำในโจทย์เลือกใช้ได้ ขณะที่ข้อกำหนดด้านความปลอดภัยยังต้องปฏิบัติตาม\nD. ผิด — ขั้นตอนปฏิบัติให้คำสั่งตามลำดับเพื่อทำงานให้สำเร็จ แต่โจทย์นี้เป็นคำแนะนำที่ยืดหยุ่น",
    "explanation_detail": {
      "correct": {
        "en": "A guideline fits because the passphrase approach is recommended and other compliant approaches are permitted.",
        "th": "แนวทางปฏิบัติตรงกับโจทย์ เพราะเป็นการแนะนำให้ใช้วลีรหัสผ่านและยังอนุญาตวิธีอื่นที่เป็นไปตามข้อกำหนด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A regulation imposes applicable obligations; this statement describes an organizational recommendation with permitted alternatives.",
          "text_th": "กฎระเบียบกำหนดหน้าที่ที่มีผลบังคับใช้ แต่ข้อความนี้เป็นคำแนะนำขององค์กรที่ยอมให้เลือกวิธีอื่นได้"
        },
        {
          "letter": "C",
          "text_en": "A mandatory standard sets required criteria; the recommended method here is optional although the underlying security requirements remain mandatory.",
          "text_th": "มาตรฐานที่บังคับใช้กำหนดเกณฑ์ที่ต้องทำตาม แต่วิธีที่แนะนำในโจทย์เลือกใช้ได้ ขณะที่ข้อกำหนดด้านความปลอดภัยยังต้องปฏิบัติตาม"
        },
        {
          "letter": "D",
          "text_en": "A procedure provides ordered instructions for completing a task; the question instead describes a flexible recommendation.",
          "text_th": "ขั้นตอนปฏิบัติให้คำสั่งตามลำดับเพื่อทำงานให้สำเร็จ แต่โจทย์นี้เป็นคำแนะนำที่ยืดหยุ่น"
        }
      ],
      "exam_tip": {
        "en": "An optional method can support a mandatory objective; distinguish the recommendation from the requirement it helps satisfy.",
        "th": "วิธีที่เลือกใช้ได้อาจช่วยให้บรรลุข้อกำหนดที่บังคับ จึงต้องแยกคำแนะนำออกจากข้อกำหนดที่คำแนะนำนั้นสนับสนุน"
      }
    }
  },
  {
    "id": 1492,
    "dom": 1,
    "difficulty": "medium",
    "question": "Risk A has high likelihood and high impact. Risk B has low likelihood and low impact. With no other constraints, which should be addressed FIRST?",
    "options": [
      "Choose randomly",
      "Risk A",
      "Risk B",
      "Both must always be ignored"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Random selection ignores the stated likelihood and impact information.\nB. Correct: With no other constraints, the risk with both high likelihood and high impact has the stronger basis for priority treatment.\nC. Incorrect: The lower-likelihood, lower-impact risk does not take priority over Risk A on the facts given.\nD. Incorrect: Neither risk is automatically safe to ignore, and the question explicitly asks for prioritization.",
    "short_explanation_en": "With no other constraints, the risk with both high likelihood and high impact has the stronger basis for priority treatment.",
    "question_th": "ความเสี่ยง A มีโอกาสและผลกระทบสูง ส่วน B ต่ำทั้งคู่ หากไม่มีเงื่อนไขอื่นควรจัดการอะไรก่อน?",
    "options_th": [
      "เลือกแบบสุ่ม",
      "ความเสี่ยง A",
      "ความเสี่ยง B",
      "ต้องละเลยทั้งคู่เสมอ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช้ผลประเมิน\nB. ถูก: มีระดับความเสี่ยงสูงกว่า\nC. ผิด: มีระดับต่ำกว่า\nD. ผิด: ขัดการจัดการความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "With no other constraints, the risk with both high likelihood and high impact has the stronger basis for priority treatment.",
        "th": "มีระดับความเสี่ยงสูงกว่า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Random selection ignores the stated likelihood and impact information.",
          "text_th": "ไม่ใช้ผลประเมิน"
        },
        {
          "letter": "C",
          "text_en": "The lower-likelihood, lower-impact risk does not take priority over Risk A on the facts given.",
          "text_th": "มีระดับต่ำกว่า"
        },
        {
          "letter": "D",
          "text_en": "Neither risk is automatically safe to ignore, and the question explicitly asks for prioritization.",
          "text_th": "ขัดการจัดการความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "With no other constraints, the risk with both high likelihood and high impact has the stronger basis for priority treatment.",
        "th": "Risk prioritization: มีระดับความเสี่ยงสูงกว่า"
      }
    },
    "vocabulary": [
      {
        "en": "Choose randomly",
        "th": "เลือกแบบสุ่ม"
      },
      {
        "en": "Risk A",
        "th": "ความเสี่ยง A"
      },
      {
        "en": "Risk B",
        "th": "ความเสี่ยง B"
      },
      {
        "en": "Both must always be ignored",
        "th": "ต้องละเลยทั้งคู่เสมอ"
      }
    ]
  },
  {
    "id": 1057,
    "dom": 1,
    "question": "An assessment confirms compliance with a defined checklist for an existing service. A separate risk assessment finds an exposed data-sharing path outside that checklist's scope. What is the most defensible conclusion?",
    "options": [
      "The compliance result proves that the data-sharing path is acceptable",
      "The compliance result can stand within its scope while the additional risk still needs assessment and treatment",
      "The new finding automatically invalidates every completed checklist test",
      "The risk can be deferred until a checklist requirement explicitly names it"
    ],
    "correct_idx": 1,
    "explanation": "A scoped compliance result does not establish complete security. The new evidence must be evaluated on its own merits.\n\nA: A finding outside the checklist is not accepted merely by passing that checklist.\nC: Additional risk does not by itself disprove tests that were valid within their stated scope.\nD: Risk management is not limited to risks already enumerated in a compliance checklist.",
    "short_explanation_en": "A scoped compliance result does not establish complete security. The new evidence must be evaluated on its own merits.",
    "question_th": "การประเมินยืนยันว่าบริการเดิมผ่านรายการตรวจตามข้อกำหนดที่ระบุ การประเมินความเสี่ยงแยกต่างหากพบเส้นทางแบ่งปันข้อมูลที่เปิดเผยความเสี่ยงและอยู่นอกขอบเขตรายการตรวจนั้น ข้อสรุปใดมีเหตุผลรองรับมากที่สุด?",
    "options_th": [
      "ผลการปฏิบัติตามข้อกำหนดยืนยันว่าเส้นทางแบ่งปันข้อมูลยอมรับได้",
      "ผลการปฏิบัติตามข้อกำหนดยังคงใช้ได้ภายในขอบเขต ขณะที่ความเสี่ยงเพิ่มเติมยังต้องประเมินและจัดการ",
      "ข้อค้นพบใหม่ทำให้การทดสอบทุกรายการที่เสร็จแล้วใช้ไม่ได้โดยอัตโนมัติ",
      "เลื่อนความเสี่ยงนี้ไว้ได้จนกว่ารายการตรวจจะระบุชื่อไว้อย่างชัดเจน"
    ],
    "explanation_th": "ผลตรวจที่มีขอบเขตไม่ได้ยืนยันความปลอดภัยทั้งหมด ต้องประเมินหลักฐานใหม่ตามข้อเท็จจริงของมัน\n\nA: ความเสี่ยงนอกรายการตรวจไม่ได้รับการยอมรับเพียงเพราะผ่านรายการตรวจนั้น\nC: ความเสี่ยงเพิ่มเติมไม่ได้หักล้างการทดสอบที่ถูกต้องภายในขอบเขตด้วยตัวมันเอง\nD: การบริหารความเสี่ยงไม่ได้จำกัดเฉพาะรายการที่ระบุในรายการตรวจตามข้อกำหนดแล้ว",
    "explanation_detail": {
      "correct": {
        "en": "A scoped compliance result does not establish complete security. The new evidence must be evaluated on its own merits.",
        "th": "ผลตรวจที่มีขอบเขตไม่ได้ยืนยันความปลอดภัยทั้งหมด ต้องประเมินหลักฐานใหม่ตามข้อเท็จจริงของมัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A finding outside the checklist is not accepted merely by passing that checklist.",
          "text_th": "ความเสี่ยงนอกรายการตรวจไม่ได้รับการยอมรับเพียงเพราะผ่านรายการตรวจนั้น"
        },
        {
          "letter": "C",
          "text_en": "Additional risk does not by itself disprove tests that were valid within their stated scope.",
          "text_th": "ความเสี่ยงเพิ่มเติมไม่ได้หักล้างการทดสอบที่ถูกต้องภายในขอบเขตด้วยตัวมันเอง"
        },
        {
          "letter": "D",
          "text_en": "Risk management is not limited to risks already enumerated in a compliance checklist.",
          "text_th": "การบริหารความเสี่ยงไม่ได้จำกัดเฉพาะรายการที่ระบุในรายการตรวจตามข้อกำหนดแล้ว"
        }
      ]
    }
  },
  {
    "id": 1278,
    "dom": 1,
    "question": "Which option correctly expands the acronym AAA?",
    "options": [
      "Authentication, Authorization, Accounting",
      "Authorization, Availability, Authentication",
      "Authentication, Accountability, Availability",
      "Accounting, Assessment, Authorization"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: AAA expands to Authentication, Authorization, and Accounting: identity verification, permission decisions, and activity records.\nB. Incorrect: Availability is a security objective, but it is not one of the three terms in AAA; this option omits accounting.\nC. Incorrect: Accountability is supported by reliable activity records, but it does not replace accounting in AAA; availability is also outside the acronym.\nD. Incorrect: Assessment evaluates something such as risk or controls, but it is not an AAA component; authentication is missing.",
    "short_explanation_en": "AAA expands to Authentication, Authorization, and Accounting: identity verification, permission decisions, and activity records.",
    "question_th": "ข้อใดระบุคำเต็มของ AAA ได้ถูกต้อง?",
    "options_th": [
      "การพิสูจน์ตัวตน การกำหนดสิทธิ์ การบันทึกกิจกรรม",
      "การกำหนดสิทธิ์ ความพร้อมใช้งาน การพิสูจน์ตัวตน",
      "การพิสูจน์ตัวตน ความรับผิดชอบที่ตรวจสอบได้ ความพร้อมใช้งาน",
      "การบันทึกกิจกรรม การประเมิน การกำหนดสิทธิ์"
    ],
    "explanation_th": "A. ถูก — AAA ย่อมาจาก Authentication, Authorization และ Accounting คือการพิสูจน์ตัวตน การตัดสินสิทธิ์ และการบันทึกกิจกรรม\nB. ผิด — Availability หรือความพร้อมใช้งานเป็นเป้าหมายด้านความปลอดภัย แต่ไม่ใช่คำหนึ่งใน AAA และตัวเลือกนี้ขาด accounting\nC. ผิด — Accountability อาศัยบันทึกกิจกรรมที่เชื่อถือได้ช่วยระบุความรับผิดชอบ แต่ไม่ใช้แทน accounting ใน AAA และ availability ก็ไม่ใช่องค์ประกอบของคำย่อนี้\nD. ผิด — Assessment คือการประเมิน เช่น ความเสี่ยงหรือมาตรการ แต่ไม่ใช่องค์ประกอบ AAA และตัวเลือกนี้ขาด authentication",
    "explanation_detail": {
      "correct": {
        "en": "AAA expands to Authentication, Authorization, and Accounting: identity verification, permission decisions, and activity records.",
        "th": "AAA ย่อมาจาก Authentication, Authorization และ Accounting คือการพิสูจน์ตัวตน การตัดสินสิทธิ์ และการบันทึกกิจกรรม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Availability is a security objective, but it is not one of the three terms in AAA; this option omits accounting.",
          "text_th": "Availability หรือความพร้อมใช้งานเป็นเป้าหมายด้านความปลอดภัย แต่ไม่ใช่คำหนึ่งใน AAA และตัวเลือกนี้ขาด accounting"
        },
        {
          "letter": "C",
          "text_en": "Accountability is supported by reliable activity records, but it does not replace accounting in AAA; availability is also outside the acronym.",
          "text_th": "Accountability อาศัยบันทึกกิจกรรมที่เชื่อถือได้ช่วยระบุความรับผิดชอบ แต่ไม่ใช้แทน accounting ใน AAA และ availability ก็ไม่ใช่องค์ประกอบของคำย่อนี้"
        },
        {
          "letter": "D",
          "text_en": "Assessment evaluates something such as risk or controls, but it is not an AAA component; authentication is missing.",
          "text_th": "Assessment คือการประเมิน เช่น ความเสี่ยงหรือมาตรการ แต่ไม่ใช่องค์ประกอบ AAA และตัวเลือกนี้ขาด authentication"
        }
      ],
      "exam_tip": {
        "en": "Remember the acronym's expansion without assuming it mandates a universal chronological sequence in every system.",
        "th": "จำคำเต็มของ AAA โดยไม่ตีความว่าทุกระบบต้องทำตามลำดับเวลาเดียวกันเสมอ"
      }
    }
  },
  {
    "id": 1493,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A control passed its initial assessment, but the business process has changed significantly. What is the BEST next step?",
    "options": [
      "Wait for confirmed damage",
      "Remove all controls immediately",
      "Reassess risk and control effectiveness",
      "Rely permanently on the initial result"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Waiting for damage postpones assessment despite a known significant change.\nB. Incorrect: Removing every control without assessing the change can introduce additional risk.\nC. Correct: Reassess the changed process, its risk and control effectiveness because the initial result may no longer apply.\nD. Incorrect: An initial assessment is not permanent evidence that a control remains suitable after major changes.",
    "short_explanation_en": "Reassess the changed process, its risk and control effectiveness because the initial result may no longer apply.",
    "question_th": "มาตรการผ่านการประเมินครั้งแรก แต่กระบวนการธุรกิจเปลี่ยนมาก ขั้นตอนถัดไปที่ดีที่สุดคืออะไร?",
    "options_th": [
      "รอจนเกิดความเสียหายจริง",
      "ถอนมาตรการทั้งหมดทันที",
      "ประเมินความเสี่ยงและประสิทธิผลมาตรการใหม่",
      "พึ่งผลเดิมตลอดไป"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การจัดการเชิงรุก\nB. ผิด: ไม่มีเหตุรองรับ\nC. ถูก: วงจรความเสี่ยงต้องตอบสนองต่อการเปลี่ยนแปลง\nD. ผิด: ผลเดิมอาจไม่สะท้อนสภาพใหม่",
    "explanation_detail": {
      "correct": {
        "en": "Reassess the changed process, its risk and control effectiveness because the initial result may no longer apply.",
        "th": "วงจรความเสี่ยงต้องตอบสนองต่อการเปลี่ยนแปลง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Waiting for damage postpones assessment despite a known significant change.",
          "text_th": "ไม่ใช่การจัดการเชิงรุก"
        },
        {
          "letter": "B",
          "text_en": "Removing every control without assessing the change can introduce additional risk.",
          "text_th": "ไม่มีเหตุรองรับ"
        },
        {
          "letter": "D",
          "text_en": "An initial assessment is not permanent evidence that a control remains suitable after major changes.",
          "text_th": "ผลเดิมอาจไม่สะท้อนสภาพใหม่"
        }
      ],
      "exam_tip": {
        "en": "Reassess the changed process, its risk and control effectiveness because the initial result may no longer apply.",
        "th": "Risk lifecycle: วงจรความเสี่ยงต้องตอบสนองต่อการเปลี่ยนแปลง"
      }
    },
    "vocabulary": [
      {
        "en": "Wait for confirmed damage",
        "th": "รอจนเกิดความเสียหายจริง"
      },
      {
        "en": "Remove all controls immediately",
        "th": "ถอนมาตรการทั้งหมดทันที"
      },
      {
        "en": "Reassess risk and control effectiveness",
        "th": "ประเมินความเสี่ยงและประสิทธิผลมาตรการใหม่"
      },
      {
        "en": "Rely permanently on the initial result",
        "th": "พึ่งผลเดิมตลอดไป"
      }
    ]
  },
  {
    "id": 1049,
    "dom": 1,
    "question": "For a simple loss estimate, an equipment asset is valued at USD60,000. One specified incident is expected to destroy 30% of that value. Using SLE = asset value × exposure fraction, what is the estimated loss for one such incident?",
    "options": [
      "USD6,000 per incident",
      "USD42,000 per incident",
      "USD18,000 per incident",
      "USD60,000 per incident"
    ],
    "correct_idx": 2,
    "explanation": "60,000 × 0.30 = 18,000 dollars for one incident. No annual occurrence rate is supplied, so this is not an annualized estimate.\n\nA: 6,000 is 10% of 60,000, not the supplied 30% exposure.\nB: 42,000 is the value remaining after a 30% loss, not the expected loss.\nD: The full asset value assumes 100% loss rather than the stated exposure fraction.",
    "short_explanation_en": "60,000 × 0.30 = 18,000 dollars for one incident. No annual occurrence rate is supplied, so this is not an annualized estimate.",
    "question_th": "ในการประมาณความเสียหายอย่างง่าย อุปกรณ์มีมูลค่า 60,000 ดอลลาร์สหรัฐ เหตุการณ์ที่ระบุหนึ่งครั้งคาดว่าจะทำลายมูลค่านั้น 30% เมื่อใช้ SLE = มูลค่าทรัพย์สิน × สัดส่วนความเสียหาย ค่าความเสียหายโดยประมาณต่อเหตุการณ์นี้หนึ่งครั้งเท่ากับเท่าใด?",
    "options_th": [
      "6,000 ดอลลาร์สหรัฐต่อเหตุการณ์",
      "42,000 ดอลลาร์สหรัฐต่อเหตุการณ์",
      "18,000 ดอลลาร์สหรัฐต่อเหตุการณ์",
      "60,000 ดอลลาร์สหรัฐต่อเหตุการณ์"
    ],
    "explanation_th": "60,000 × 0.30 = 18,000 ดอลลาร์ต่อเหตุการณ์หนึ่งครั้ง ไม่มีอัตราเกิดรายปี จึงยังไม่ใช่ค่าความเสียหายรายปี\n\nA: 6,000 เท่ากับ 10% ของ 60,000 ไม่ใช่สัดส่วนความเสียหาย 30% ที่กำหนด\nB: 42,000 เป็นมูลค่าที่เหลือหลังเสียหาย 30% ไม่ใช่มูลค่าความเสียหายที่คาด\nD: มูลค่าทั้งหมดเท่ากับสมมติให้เสียหาย 100% แทนสัดส่วนที่กำหนด",
    "explanation_detail": {
      "correct": {
        "en": "60,000 × 0.30 = 18,000 dollars for one incident. No annual occurrence rate is supplied, so this is not an annualized estimate.",
        "th": "60,000 × 0.30 = 18,000 ดอลลาร์ต่อเหตุการณ์หนึ่งครั้ง ไม่มีอัตราเกิดรายปี จึงยังไม่ใช่ค่าความเสียหายรายปี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "6,000 is 10% of 60,000, not the supplied 30% exposure.",
          "text_th": "6,000 เท่ากับ 10% ของ 60,000 ไม่ใช่สัดส่วนความเสียหาย 30% ที่กำหนด"
        },
        {
          "letter": "B",
          "text_en": "42,000 is the value remaining after a 30% loss, not the expected loss.",
          "text_th": "42,000 เป็นมูลค่าที่เหลือหลังเสียหาย 30% ไม่ใช่มูลค่าความเสียหายที่คาด"
        },
        {
          "letter": "D",
          "text_en": "The full asset value assumes 100% loss rather than the stated exposure fraction.",
          "text_th": "มูลค่าทั้งหมดเท่ากับสมมติให้เสียหาย 100% แทนสัดส่วนที่กำหนด"
        }
      ]
    }
  },
  {
    "id": 1275,
    "dom": 1,
    "question": "A company implements MFA to reduce the risk of unauthorized access. What is the risk that remains after MFA has been implemented?",
    "options": [
      "Inherent risk",
      "Transferred risk",
      "Residual risk",
      "Avoided risk"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Inherent risk is considered before accounting for controls; the question explicitly asks about risk after MFA.\nB. Incorrect: Transferred risk concerns allocating specified consequences to another party; MFA is a technical control used to reduce risk.\nC. Correct: Residual risk is the risk remaining after controls or other risk responses have been applied; MFA does not remove every access risk.\nD. Incorrect: Avoided risk would involve not undertaking the risk-producing activity; using MFA permits access with additional protection.",
    "short_explanation_en": "Residual risk is the risk remaining after controls or other risk responses have been applied; MFA does not remove every access risk.",
    "question_th": "บริษัทนำ MFA มาใช้เพื่อลดความเสี่ยงจากการเข้าถึงโดยไม่ได้รับอนุญาต ความเสี่ยงที่ยังเหลือหลังใช้ MFA เรียกว่าอะไร?",
    "options_th": [
      "ความเสี่ยงโดยธรรมชาติก่อนพิจารณามาตรการควบคุม",
      "ความเสี่ยงที่ถ่ายโอน",
      "ความเสี่ยงคงเหลือ",
      "ความเสี่ยงที่หลีกเลี่ยง"
    ],
    "explanation_th": "A. ผิด — ความเสี่ยงโดยธรรมชาติพิจารณาก่อนคำนึงถึงมาตรการควบคุม แต่โจทย์ถามถึงความเสี่ยงหลังนำ MFA มาใช้แล้ว\nB. ผิด — ความเสี่ยงที่ถ่ายโอนเกี่ยวกับการให้บุคคลอื่นรับผลกระทบบางส่วน ส่วน MFA เป็นมาตรการทางเทคนิคเพื่อลดความเสี่ยง\nC. ถูก — ความเสี่ยงคงเหลือคือความเสี่ยงที่ยังอยู่หลังใช้มาตรการหรือวิธีตอบสนองความเสี่ยงอื่นแล้ว MFA ไม่ได้กำจัดความเสี่ยงด้านการเข้าถึงทั้งหมด\nD. ผิด — การหลีกเลี่ยงความเสี่ยงหมายถึงไม่ทำกิจกรรมที่ก่อความเสี่ยง แต่การใช้ MFA ยังอนุญาตให้เข้าถึงโดยเพิ่มการป้องกัน",
    "explanation_detail": {
      "correct": {
        "en": "Residual risk is the risk remaining after controls or other risk responses have been applied; MFA does not remove every access risk.",
        "th": "ความเสี่ยงคงเหลือคือความเสี่ยงที่ยังอยู่หลังใช้มาตรการหรือวิธีตอบสนองความเสี่ยงอื่นแล้ว MFA ไม่ได้กำจัดความเสี่ยงด้านการเข้าถึงทั้งหมด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Inherent risk is considered before accounting for controls; the question explicitly asks about risk after MFA.",
          "text_th": "ความเสี่ยงโดยธรรมชาติพิจารณาก่อนคำนึงถึงมาตรการควบคุม แต่โจทย์ถามถึงความเสี่ยงหลังนำ MFA มาใช้แล้ว"
        },
        {
          "letter": "B",
          "text_en": "Transferred risk concerns allocating specified consequences to another party; MFA is a technical control used to reduce risk.",
          "text_th": "ความเสี่ยงที่ถ่ายโอนเกี่ยวกับการให้บุคคลอื่นรับผลกระทบบางส่วน ส่วน MFA เป็นมาตรการทางเทคนิคเพื่อลดความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Avoided risk would involve not undertaking the risk-producing activity; using MFA permits access with additional protection.",
          "text_th": "การหลีกเลี่ยงความเสี่ยงหมายถึงไม่ทำกิจกรรมที่ก่อความเสี่ยง แต่การใช้ MFA ยังอนุญาตให้เข้าถึงโดยเพิ่มการป้องกัน"
        }
      ],
      "exam_tip": {
        "en": "Locate the reference point: before controls suggests inherent risk; after controls suggests residual risk.",
        "th": "ดูจุดอ้างอิงของโจทย์ ก่อนพิจารณามาตรการคือความเสี่ยงโดยธรรมชาติ หลังใช้มาตรการคือความเสี่ยงคงเหลือ"
      }
    }
  },
  {
    "id": 1494,
    "dom": 1,
    "difficulty": "medium",
    "question": "A service must remain accessible when one network link fails. Which design BEST meets this requirement?",
    "options": [
      "Independent redundant network links",
      "Data masking",
      "File hashing",
      "Stronger password rules"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Independent redundant links provide an alternative network path when one link fails, provided the failover design works as intended.\nB. Incorrect: Data masking limits disclosure rather than providing an alternative network path.\nC. Incorrect: File hashing checks content consistency rather than maintaining network connectivity.\nD. Incorrect: Stronger passwords improve authentication but do not replace a failed network link.",
    "short_explanation_en": "Independent redundant links provide an alternative network path when one link fails, provided the failover design works as intended.",
    "question_th": "บริการต้องยังเข้าถึงได้เมื่อเส้นทางเครือข่ายหนึ่งขัดข้อง การออกแบบใดตอบโจทย์ที่สุด?",
    "options_th": [
      "เส้นทางเครือข่ายสำรองที่เป็นอิสระ",
      "การปกปิดข้อมูลบางส่วน",
      "การแฮชไฟล์",
      "กฎรหัสผ่านที่เข้มขึ้น"
    ],
    "explanation_th": "A. ถูก: ลดจุดล้มเหลวเดียว\nB. ผิด: ลดการเปิดเผยข้อมูล\nC. ผิด: ตรวจความถูกต้อง\nD. ผิด: ไม่สร้างเส้นทางสำรอง",
    "explanation_detail": {
      "correct": {
        "en": "Independent redundant links provide an alternative network path when one link fails, provided the failover design works as intended.",
        "th": "ลดจุดล้มเหลวเดียว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Data masking limits disclosure rather than providing an alternative network path.",
          "text_th": "ลดการเปิดเผยข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "File hashing checks content consistency rather than maintaining network connectivity.",
          "text_th": "ตรวจความถูกต้อง"
        },
        {
          "letter": "D",
          "text_en": "Stronger passwords improve authentication but do not replace a failed network link.",
          "text_th": "ไม่สร้างเส้นทางสำรอง"
        }
      ],
      "exam_tip": {
        "en": "Independent redundant links provide an alternative network path when one link fails, provided the failover design works as intended.",
        "th": "Availability: ลดจุดล้มเหลวเดียว"
      }
    },
    "vocabulary": [
      {
        "en": "Independent redundant network links",
        "th": "เส้นทางเครือข่ายสำรองที่เป็นอิสระ"
      },
      {
        "en": "Data masking",
        "th": "การปกปิดข้อมูลบางส่วน"
      },
      {
        "en": "File hashing",
        "th": "การแฮชไฟล์"
      },
      {
        "en": "Stronger password rules",
        "th": "กฎรหัสผ่านที่เข้มขึ้น"
      }
    ]
  },
  {
    "id": 1281,
    "dom": 1,
    "question": "Which statement about security guidelines is most accurate?",
    "options": [
      "They always carry criminal penalties.",
      "They replace applicable laws.",
      "They must always contain detailed operational steps.",
      "They provide recommended practices but cannot override mandatory requirements."
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Guidelines do not inherently create criminal penalties; penalties depend on applicable legal obligations.\nB. Incorrect: An organizational recommendation cannot replace an applicable law; both must be interpreted within the governing requirements.\nC. Incorrect: Detailed operational steps characterize procedures; guidelines can provide recommendations without a complete step-by-step workflow.\nD. Correct: Guidelines recommend ways to achieve security objectives while remaining subordinate to applicable mandatory requirements.",
    "short_explanation_en": "Guidelines recommend ways to achieve security objectives while remaining subordinate to applicable mandatory requirements.",
    "question_th": "ข้อความใดเกี่ยวกับแนวทางปฏิบัติด้านความปลอดภัยถูกต้องที่สุด?",
    "options_th": [
      "มีบทลงโทษทางอาญาเสมอ",
      "ใช้แทนกฎหมายที่บังคับใช้ได้",
      "ต้องมีขั้นตอนการปฏิบัติงานโดยละเอียดเสมอ",
      "ให้แนวปฏิบัติที่แนะนำ แต่ไม่สามารถอยู่เหนือข้อกำหนดที่บังคับใช้ได้"
    ],
    "explanation_th": "A. ผิด — แนวทางปฏิบัติไม่ได้ก่อให้เกิดโทษทางอาญาโดยตัวมันเอง บทลงโทษขึ้นกับข้อกำหนดทางกฎหมายที่มีผลใช้บังคับ\nB. ผิด — คำแนะนำขององค์กรใช้แทนกฎหมายที่มีผลบังคับไม่ได้ ต้องตีความและใช้ให้สอดคล้องกับข้อกำหนดที่เกี่ยวข้อง\nC. ผิด — ลำดับขั้นการทำงานโดยละเอียดเป็นลักษณะของขั้นตอนปฏิบัติ แนวทางปฏิบัติอาจให้คำแนะนำโดยไม่มีลำดับงานครบทุกขั้น\nD. ถูก — แนวทางปฏิบัติแนะนำวิธีบรรลุเป้าหมายด้านความปลอดภัย โดยยังต้องอยู่ภายใต้ข้อกำหนดที่บังคับใช้",
    "explanation_detail": {
      "correct": {
        "en": "Guidelines recommend ways to achieve security objectives while remaining subordinate to applicable mandatory requirements.",
        "th": "แนวทางปฏิบัติแนะนำวิธีบรรลุเป้าหมายด้านความปลอดภัย โดยยังต้องอยู่ภายใต้ข้อกำหนดที่บังคับใช้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Guidelines do not inherently create criminal penalties; penalties depend on applicable legal obligations.",
          "text_th": "แนวทางปฏิบัติไม่ได้ก่อให้เกิดโทษทางอาญาโดยตัวมันเอง บทลงโทษขึ้นกับข้อกำหนดทางกฎหมายที่มีผลใช้บังคับ"
        },
        {
          "letter": "B",
          "text_en": "An organizational recommendation cannot replace an applicable law; both must be interpreted within the governing requirements.",
          "text_th": "คำแนะนำขององค์กรใช้แทนกฎหมายที่มีผลบังคับไม่ได้ ต้องตีความและใช้ให้สอดคล้องกับข้อกำหนดที่เกี่ยวข้อง"
        },
        {
          "letter": "C",
          "text_en": "Detailed operational steps characterize procedures; guidelines can provide recommendations without a complete step-by-step workflow.",
          "text_th": "ลำดับขั้นการทำงานโดยละเอียดเป็นลักษณะของขั้นตอนปฏิบัติ แนวทางปฏิบัติอาจให้คำแนะนำโดยไม่มีลำดับงานครบทุกขั้น"
        }
      ],
      "exam_tip": {
        "en": "Flexible guidance does not authorize exceptions to mandatory requirements; check the authority behind each requirement.",
        "th": "คำแนะนำที่ยืดหยุ่นไม่ได้ให้อำนาจยกเว้นข้อกำหนดที่บังคับใช้ ต้องดูอำนาจหรือแหล่งที่มาของข้อกำหนดแต่ละข้อ"
      }
    }
  },
  {
    "id": 607,
    "dom": 1,
    "question": "Prior to signing a service agreement with a third-party cloud analytics provider, a financial firm's cybersecurity team conducts a formal risk assessment, reviews the vendor's SOC 2 Type II audit report, evaluates their encryption architecture, and verifies their regulatory compliance certifications. Which professional security principle is the cybersecurity team executing?",
    "options": [
      "Due Diligence",
      "Due Care",
      "Strict Liability",
      "Risk Acceptance"
    ],
    "correct_idx": 0,
    "explanation": "Due Diligence is the practice of thoroughly investigating, assessing, evaluating, and validating risks and security postures before and during a business commitment or operational activity ('knowing the facts and assessing the risks'). Reviewing third-party audit reports, inspecting security controls, and validating vendor compliance certifications prior to signing a contract represents Due Diligence. Due Care is taking prudent protective actions in the circumstances; this question instead describes investigating vendor risks and controls. Strict liability is a legal standard, and risk acceptance is an informed, authorized decision to retain assessed exposure.",
    "short_explanation_en": "Due Diligence is the thorough investigation, review, and assessment of risks and controls before and during an activity.",
    "question_th": "ก่อนการลงนามในสัญญาใช้บริการกับผู้ให้บริการวิเคราะห์ข้อมูลบนคลาวด์ภายนอก ทีมความมั่นคงปลอดภัยไซเบอร์ของบริษัทการเงินได้ทำการประเมินความเสี่ยงอย่างเป็นทางการ ตรวจสอบรายงานการตรวจสอบ SOC 2 Type II ของผู้ขาย ประเมินสถาปัตยกรรมการเข้ารหัสข้อมูล และยืนยันการรับรองมาตรฐานด้านกฎหมาย ทีมงานกำลังปฏิบัติตามหลักการวิชาชีพใด?",
    "options_th": [
      "ความรอบคอบในการตรวจสอบและประเมิน (Due Diligence)",
      "ความใส่ใจตามสมควรในการปฏิบัติหน้าที่ (Due Care)",
      "ความรับผิดโดยเคร่งครัด (Strict Liability)",
      "การยอมรับความเสี่ยง (Risk Acceptance)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Due Diligence (ความรอบคอบในการตรวจสอบ) คือการศึกษา ค้นคว้า ตรวจสอบ และประเมินความเสี่ยงและมาตรการความปลอดภัยอย่างละเอียดรอบคอบ 'ก่อนและระหว่าง' การทำธุรกรรมหรือการว่าจ้างผู้ให้บริการภายนอก เพื่อให้มีข้อมูลครบถ้วนก่อนตัดสินใจ\n- ข้อ B ไม่ถูกต้อง: Due Care คือการลงมือปฏิบัติด้านการป้องกันดูแลระบบอย่างสม่ำเสมอตามสมควร (Duty of care)\n- ข้อ C ไม่ถูกต้อง: Strict Liability เป็นหลักการทางกฎหมายว่าด้วยความรับผิดโดยไม่ต้องพิสูจน์เจตนา ไม่ใช่หลักการประเมินความปลอดภัย\n- ข้อ D ไม่ถูกต้อง: Risk Acceptance คือการตัดสินใจยอมรับความเสี่ยง ไม่ใช่กระบวนการตรวจสอบข้อมูลของผู้ขาย",
    "explanation_detail": {
      "correct": {
        "en": "Due Diligence is the practice of thoroughly investigating, assessing, evaluating, and validating risks and security postures before and during a business commitment or operational activity ('knowing the facts and assessing the risks'). Reviewing third-party audit reports, inspecting security controls, and validating vendor compliance certifications prior to signing a contract represents Due Diligence.",
        "th": "Due Diligence (ความรอบคอบในการตรวจสอบ) คือการศึกษา ค้นคว้า ตรวจสอบ และประเมินความเสี่ยงและมาตรการความปลอดภัยอย่างละเอียดรอบคอบ 'ก่อนและระหว่าง' การทำธุรกรรมหรือการว่าจ้างผู้ให้บริการภายนอก เพื่อให้มีข้อมูลครบถ้วนก่อนตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Due Care is taking prudent protective actions in the circumstances; this question instead describes investigating vendor risks and controls.",
          "text_th": "Due Care คือการลงมือปฏิบัติด้านการป้องกันดูแลระบบอย่างสม่ำเสมอตามสมควร (Duty of care)"
        },
        {
          "letter": "C",
          "text_en": "Strict liability is a legal standard assigning liability regardless of fault or intent, not a security evaluation practice.",
          "text_th": "Strict Liability เป็นหลักการทางกฎหมายว่าด้วยความรับผิดโดยไม่ต้องพิสูจน์เจตนา ไม่ใช่หลักการประเมินความปลอดภัย"
        },
        {
          "letter": "D",
          "text_en": "Risk acceptance is an informed, authorized decision to retain assessed exposure; it does not name the vendor-investigation activity described here.",
          "text_th": "Risk Acceptance คือการตัดสินใจยอมรับความเสี่ยง ไม่ใช่กระบวนการตรวจสอบข้อมูลของผู้ขาย"
        }
      ],
      "example": {
        "en": "Reviewing a cloud vendor's SOC 2 Type II report and ISO 27001 certificate before signing an enterprise subscription is Due Diligence.",
        "th": "การขอตรวจสอบรายงาน SOC 2 Type II และใบรับรอง ISO 27001 ของผู้ให้บริการคลาวด์ก่อนลงนามในสัญญาคือตัวอย่างของ Due Diligence"
      }
    }
  },
  {
    "id": 1495,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "An audit log shows actions under a shared administrator account. What change BEST improves individual accountability?",
    "options": [
      "Keep the shared account and increase log size",
      "Encrypt the shared password",
      "Remove timestamps",
      "Use individual administrator accounts with logging"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A larger shared-account log still does not reliably distinguish which person used the shared identity.\nB. Incorrect: Encrypting a shared password protects its storage or transmission but does not create individual attribution.\nC. Incorrect: Removing timestamps discards useful audit context.\nD. Correct: Individual administrator accounts linked to activity logs improve attribution to specific people; logging must still be protected and reviewed.",
    "short_explanation_en": "Individual administrator accounts linked to activity logs improve attribution to specific people; logging must still be protected and reviewed.",
    "question_th": "บันทึกตรวจสอบแสดงกิจกรรมภายใต้บัญชีผู้ดูแลที่ใช้ร่วมกัน ควรเปลี่ยนอะไรเพื่อเพิ่มความรับผิดชอบรายบุคคล?",
    "options_th": [
      "คงบัญชีร่วมและเพิ่มขนาดบันทึก",
      "เข้ารหัสรหัสผ่านร่วม",
      "ลบเวลาจากบันทึก",
      "ใช้บัญชีผู้ดูแลรายบุคคลพร้อมบันทึกกิจกรรม"
    ],
    "explanation_th": "A. ผิด: ยังแยกผู้กระทำไม่ได้\nB. ผิด: ไม่แยกผู้ใช้\nC. ผิด: ลดหลักฐานการตรวจสอบ\nD. ถูก: เชื่อมกิจกรรมกับผู้ใช้แต่ละคนได้ดีขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "Individual administrator accounts linked to activity logs improve attribution to specific people; logging must still be protected and reviewed.",
        "th": "เชื่อมกิจกรรมกับผู้ใช้แต่ละคนได้ดีขึ้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A larger shared-account log still does not reliably distinguish which person used the shared identity.",
          "text_th": "ยังแยกผู้กระทำไม่ได้"
        },
        {
          "letter": "B",
          "text_en": "Encrypting a shared password protects its storage or transmission but does not create individual attribution.",
          "text_th": "ไม่แยกผู้ใช้"
        },
        {
          "letter": "C",
          "text_en": "Removing timestamps discards useful audit context.",
          "text_th": "ลดหลักฐานการตรวจสอบ"
        }
      ],
      "exam_tip": {
        "en": "Individual administrator accounts linked to activity logs improve attribution to specific people; logging must still be protected and reviewed.",
        "th": "Accounting: เชื่อมกิจกรรมกับผู้ใช้แต่ละคนได้ดีขึ้น"
      }
    },
    "vocabulary": [
      {
        "en": "Keep the shared account and increase log size",
        "th": "คงบัญชีร่วมและเพิ่มขนาดบันทึก"
      },
      {
        "en": "Encrypt the shared password",
        "th": "เข้ารหัสรหัสผ่านร่วม"
      },
      {
        "en": "Remove timestamps",
        "th": "ลบเวลาจากบันทึก"
      },
      {
        "en": "Use individual administrator accounts with logging",
        "th": "ใช้บัญชีผู้ดูแลรายบุคคลพร้อมบันทึกกิจกรรม"
      }
    ]
  },
  {
    "id": 1099,
    "dom": 1,
    "question": "What is a threat in risk terminology?",
    "options": [
      "A potential cause of harm",
      "A guaranteed financial loss",
      "A security control",
      "A completed backup"
    ],
    "correct_idx": 0,
    "explanation": "A threat is a potential cause of harm; its presence does not mean a loss is certain.\n- B: A threat represents potential harm, not a guaranteed financial loss.\n- C: A security control reduces or manages risk rather than defining a threat.\n- D: A completed backup is a recovery resource, not a definition of a threat.",
    "short_explanation_en": "A threat is a potential cause of harm; its presence does not mean a loss is certain.",
    "question_th": "ในศัพท์ด้านความเสี่ยง ภัยคุกคาม (Threat) คืออะไร?",
    "options_th": [
      "สิ่งที่อาจก่อให้เกิดความเสียหาย",
      "ความสูญเสียทางการเงินที่เกิดขึ้นแน่นอน",
      "มาตรการควบคุมความปลอดภัย",
      "ข้อมูลสำรองที่สร้างเสร็จแล้ว"
    ],
    "explanation_th": "Threat คือสิ่งที่อาจก่อความเสียหาย\n- B: ภัยคุกคามหมายถึงความเสียหายที่อาจเกิดขึ้น ไม่ใช่ความสูญเสียทางการเงินที่แน่นอน\n- C: มาตรการควบคุมช่วยลดหรือจัดการความเสี่ยง ไม่ใช่ความหมายของภัยคุกคาม\n- D: ข้อมูลสำรองที่สร้างเสร็จเป็นทรัพยากรสำหรับกู้คืน ไม่ใช่คำจำกัดความของภัยคุกคาม",
    "explanation_detail": {
      "correct": {
        "en": "A threat is a potential cause of harm; its presence does not mean a loss is certain.",
        "th": "Threat คือสิ่งที่อาจก่อความเสียหาย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A threat represents potential harm, not a guaranteed financial loss.",
          "text_th": "ภัยคุกคามหมายถึงความเสียหายที่อาจเกิดขึ้น ไม่ใช่ความสูญเสียทางการเงินที่แน่นอน"
        },
        {
          "letter": "C",
          "text_en": "A security control reduces or manages risk rather than defining a threat.",
          "text_th": "มาตรการควบคุมช่วยลดหรือจัดการความเสี่ยง ไม่ใช่ความหมายของภัยคุกคาม"
        },
        {
          "letter": "D",
          "text_en": "A completed backup is a recovery resource, not a definition of a threat.",
          "text_th": "ข้อมูลสำรองที่สร้างเสร็จเป็นทรัพยากรสำหรับกู้คืน ไม่ใช่คำจำกัดความของภัยคุกคาม"
        }
      ]
    }
  },
  {
    "id": 1041,
    "dom": 1,
    "question": "An administrator is authorized to change a payroll configuration. Investigators later need to establish which account changed a specific value and when. Which evidence most directly supports the accounting function of AAA?",
    "options": [
      "A successful login record for the administrator that morning",
      "An approved role definition permitting configuration changes",
      "A current inventory listing the payroll server and its owner",
      "A protected activity record linking the account, change and timestamp"
    ],
    "correct_idx": 3,
    "explanation": "Accounting records attributable actions. A protected account/action/time record addresses the investigation; authentication and permission records alone do not show the change.\n\nA: A login shows authentication at that time, not which later configuration action occurred.\nB: The role establishes authorization, not evidence that a particular account performed this change.\nC: Inventory identifies the asset and owner, not the actor and time of the configuration change.",
    "short_explanation_en": "Accounting records attributable actions. A protected account/action/time record addresses the investigation; authentication and permission records alone do not show the change.",
    "question_th": "ผู้ดูแลระบบได้รับอนุญาตให้เปลี่ยนการตั้งค่าระบบเงินเดือน ต่อมาผู้ตรวจสอบต้องการทราบว่าบัญชีใดเปลี่ยนค่าหนึ่งและเปลี่ยนเมื่อใด หลักฐานใดสนับสนุนหน้าที่ Accounting ใน AAA ได้ตรงที่สุด?",
    "options_th": [
      "บันทึกว่าผู้ดูแลระบบเข้าสู่ระบบสำเร็จในเช้าวันนั้น",
      "ข้อกำหนดบทบาทที่อนุมัติให้เปลี่ยนการตั้งค่าได้",
      "ทะเบียนปัจจุบันที่ระบุเซิร์ฟเวอร์เงินเดือนและเจ้าของ",
      "บันทึกกิจกรรมที่ได้รับการป้องกันและเชื่อมโยงบัญชี การเปลี่ยนแปลง และเวลา"
    ],
    "explanation_th": "Accounting บันทึกการกระทำที่เชื่อมโยงกับผู้กระทำได้ บันทึกบัญชี การกระทำ และเวลาที่ได้รับการป้องกันตอบโจทย์การตรวจสอบ ส่วนหลักฐานการเข้าสู่ระบบหรือสิทธิ์เพียงอย่างเดียวไม่ได้แสดงการเปลี่ยนค่านั้น\n\nA: บันทึกการเข้าสู่ระบบแสดงการพิสูจน์ตัวตน ณ เวลานั้น ไม่ได้ระบุการเปลี่ยนการตั้งค่าที่เกิดขึ้นภายหลัง\nB: บทบาทแสดงสิทธิ์ที่อนุญาต ไม่ใช่หลักฐานว่าบัญชีหนึ่งได้ทำการเปลี่ยนแปลงนี้\nC: ทะเบียนระบุทรัพย์สินและเจ้าของ ไม่ได้ระบุบัญชีผู้เปลี่ยนค่าหรือเวลาที่เปลี่ยน",
    "explanation_detail": {
      "correct": {
        "en": "Accounting records attributable actions. A protected account/action/time record addresses the investigation; authentication and permission records alone do not show the change.",
        "th": "Accounting บันทึกการกระทำที่เชื่อมโยงกับผู้กระทำได้ บันทึกบัญชี การกระทำ และเวลาที่ได้รับการป้องกันตอบโจทย์การตรวจสอบ ส่วนหลักฐานการเข้าสู่ระบบหรือสิทธิ์เพียงอย่างเดียวไม่ได้แสดงการเปลี่ยนค่านั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A login shows authentication at that time, not which later configuration action occurred.",
          "text_th": "บันทึกการเข้าสู่ระบบแสดงการพิสูจน์ตัวตน ณ เวลานั้น ไม่ได้ระบุการเปลี่ยนการตั้งค่าที่เกิดขึ้นภายหลัง"
        },
        {
          "letter": "B",
          "text_en": "The role establishes authorization, not evidence that a particular account performed this change.",
          "text_th": "บทบาทแสดงสิทธิ์ที่อนุญาต ไม่ใช่หลักฐานว่าบัญชีหนึ่งได้ทำการเปลี่ยนแปลงนี้"
        },
        {
          "letter": "C",
          "text_en": "Inventory identifies the asset and owner, not the actor and time of the configuration change.",
          "text_th": "ทะเบียนระบุทรัพย์สินและเจ้าของ ไม่ได้ระบุบัญชีผู้เปลี่ยนค่าหรือเวลาที่เปลี่ยน"
        }
      ]
    }
  },
  {
    "id": 1496,
    "dom": 1,
    "difficulty": "easy",
    "question": "A professional refuses to falsify a security report. Which canon MOST directly addresses honest conduct?",
    "options": [
      "Canon 1",
      "Canon 3",
      "Canon 4",
      "Canon 2"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Canon 1 prioritizes society and public trust, while honest conduct is specifically addressed by Canon 2.\nB. Incorrect: Canon 3 focuses on diligent and competent service to principals.\nC. Incorrect: Canon 4 focuses on advancing and protecting the profession.\nD. Correct: Refusing to falsify a report directly supports Canon 2's requirement for honest and responsible conduct.",
    "short_explanation_en": "Refusing to falsify a report directly supports Canon 2's requirement for honest and responsible conduct.",
    "question_th": "ผู้เชี่ยวชาญปฏิเสธการปลอมรายงานความปลอดภัย หลักข้อใดกล่าวถึงความซื่อสัตย์โดยตรงที่สุด?",
    "options_th": [
      "หลักข้อ 1",
      "หลักข้อ 3",
      "หลักข้อ 4",
      "หลักข้อ 2"
    ],
    "explanation_th": "A. ผิด: เน้นสังคมและความไว้วางใจสาธารณะ\nB. ผิด: เน้นบริการที่มีความสามารถ\nC. ผิด: เน้นการพัฒนาวิชาชีพ\nD. ถูก: เน้นการประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบและถูกกฎหมาย",
    "explanation_detail": {
      "correct": {
        "en": "Refusing to falsify a report directly supports Canon 2's requirement for honest and responsible conduct.",
        "th": "เน้นการประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบและถูกกฎหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Canon 1 prioritizes society and public trust, while honest conduct is specifically addressed by Canon 2.",
          "text_th": "เน้นสังคมและความไว้วางใจสาธารณะ"
        },
        {
          "letter": "B",
          "text_en": "Canon 3 focuses on diligent and competent service to principals.",
          "text_th": "เน้นบริการที่มีความสามารถ"
        },
        {
          "letter": "C",
          "text_en": "Canon 4 focuses on advancing and protecting the profession.",
          "text_th": "เน้นการพัฒนาวิชาชีพ"
        }
      ],
      "exam_tip": {
        "en": "Refusing to falsify a report directly supports Canon 2's requirement for honest and responsible conduct.",
        "th": "Canon 2: เน้นการประพฤติอย่างซื่อสัตย์ ยุติธรรม รับผิดชอบและถูกกฎหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "Canon 1",
        "th": "หลักข้อ 1"
      },
      {
        "en": "Canon 3",
        "th": "หลักข้อ 3"
      },
      {
        "en": "Canon 4",
        "th": "หลักข้อ 4"
      },
      {
        "en": "Canon 2",
        "th": "หลักข้อ 2"
      }
    ]
  },
  {
    "id": 1266,
    "dom": 1,
    "question": "Before selecting a cloud service provider, a security professional investigates its security practices, audit reports, and compliance history. What does this demonstrate?",
    "options": [
      "Due care",
      "Risk acceptance",
      "Accounting",
      "Due diligence"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Due care concerns reasonable protection overall and overlaps with diligence, but investigation before selection is best characterized as due diligence.\nB. Incorrect: Risk acceptance is an informed decision to retain a risk; collecting vendor evidence does not itself show acceptance.\nC. Incorrect: Accounting records system or user activity; reviewing a supplier's audit reports is an investigation into the supplier.\nD. Correct: Due diligence involves investigating relevant evidence to support an informed decision about a prospective provider.",
    "short_explanation_en": "Due diligence involves investigating relevant evidence to support an informed decision about a prospective provider.",
    "question_th": "ก่อนเลือกผู้ให้บริการคลาวด์ ผู้เชี่ยวชาญด้านความปลอดภัยตรวจสอบแนวปฏิบัติด้านความปลอดภัย รายงานการตรวจประเมิน และประวัติการปฏิบัติตามข้อกำหนด สิ่งนี้แสดงถึงอะไร?",
    "options_th": [
      "การใช้ความระมัดระวังและลงมือป้องกันอย่างเหมาะสม",
      "การยอมรับความเสี่ยง",
      "การบันทึกกิจกรรม",
      "การตรวจสอบอย่างรอบคอบ"
    ],
    "explanation_th": "A. ผิด — Due care เกี่ยวกับการปกป้องอย่างสมเหตุสมผลโดยรวมและเกี่ยวข้องกับ due diligence แต่การตรวจสอบก่อนเลือกผู้ให้บริการตรงกับ due diligence มากที่สุด\nB. ผิด — การยอมรับความเสี่ยงคือการตัดสินใจคงความเสี่ยงไว้โดยมีข้อมูลประกอบ การรวบรวมหลักฐานผู้ให้บริการยังไม่แสดงว่าตัดสินใจยอมรับแล้ว\nC. ผิด — Accounting บันทึกกิจกรรมของระบบหรือผู้ใช้ ส่วนการอ่านรายงานตรวจประเมินผู้ให้บริการเป็นการตรวจสอบผู้ให้บริการ\nD. ถูก — Due diligence คือการตรวจสอบหลักฐานที่เกี่ยวข้องอย่างรอบคอบ เพื่อให้ตัดสินใจเลือกผู้ให้บริการได้โดยมีข้อมูลเพียงพอ",
    "explanation_detail": {
      "correct": {
        "en": "Due diligence involves investigating relevant evidence to support an informed decision about a prospective provider.",
        "th": "Due diligence คือการตรวจสอบหลักฐานที่เกี่ยวข้องอย่างรอบคอบ เพื่อให้ตัดสินใจเลือกผู้ให้บริการได้โดยมีข้อมูลเพียงพอ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Due care concerns reasonable protection overall and overlaps with diligence, but investigation before selection is best characterized as due diligence.",
          "text_th": "Due care เกี่ยวกับการปกป้องอย่างสมเหตุสมผลโดยรวมและเกี่ยวข้องกับ due diligence แต่การตรวจสอบก่อนเลือกผู้ให้บริการตรงกับ due diligence มากที่สุด"
        },
        {
          "letter": "B",
          "text_en": "Risk acceptance is an informed decision to retain a risk; collecting vendor evidence does not itself show acceptance.",
          "text_th": "การยอมรับความเสี่ยงคือการตัดสินใจคงความเสี่ยงไว้โดยมีข้อมูลประกอบ การรวบรวมหลักฐานผู้ให้บริการยังไม่แสดงว่าตัดสินใจยอมรับแล้ว"
        },
        {
          "letter": "C",
          "text_en": "Accounting records system or user activity; reviewing a supplier's audit reports is an investigation into the supplier.",
          "text_th": "Accounting บันทึกกิจกรรมของระบบหรือผู้ใช้ ส่วนการอ่านรายงานตรวจประเมินผู้ให้บริการเป็นการตรวจสอบผู้ให้บริการ"
        }
      ],
      "exam_tip": {
        "en": "Match the emphasized action: researching and verifying evidence usually signals due diligence, which can support due care.",
        "th": "พิจารณาการกระทำที่โจทย์เน้น การค้นคว้าและตรวจสอบหลักฐานมักสื่อถึง due diligence ซึ่งช่วยสนับสนุน due care ได้"
      }
    }
  },
  {
    "id": 1091,
    "dom": 1,
    "question": "Which statement BEST describes cybersecurity?",
    "options": [
      "Protecting systems and information against threats",
      "Only installing antivirus software",
      "Eliminating every possible risk",
      "Only guarding physical buildings"
    ],
    "correct_idx": 0,
    "explanation": "Cybersecurity uses people, processes, and technology to protect systems and information against threats.\n- B: Antivirus is only one security measure, not the entire discipline.\n- C: Security manages risk but cannot guarantee elimination of every possible risk.\n- D: Physical protection is relevant but does not cover the full scope of cybersecurity.",
    "short_explanation_en": "Cybersecurity uses people, processes, and technology to protect systems and information against threats.",
    "question_th": "ข้อความใดอธิบายความมั่นคงปลอดภัยไซเบอร์ได้ดีที่สุด?",
    "options_th": [
      "การปกป้องระบบและข้อมูลจากภัยคุกคาม",
      "การติดตั้งซอฟต์แวร์ป้องกันไวรัสเท่านั้น",
      "การกำจัดความเสี่ยงที่เป็นไปได้ทั้งหมด",
      "การเฝ้ารักษาอาคารทางกายภาพเท่านั้น"
    ],
    "explanation_th": "Cybersecurity ครอบคลุมคน กระบวนการ และเทคโนโลยีเพื่อปกป้องระบบและข้อมูล\n- B: ซอฟต์แวร์ป้องกันไวรัสเป็นเพียงมาตรการหนึ่ง ไม่ใช่ขอบเขตทั้งหมดของงาน\n- C: การรักษาความปลอดภัยจัดการความเสี่ยง แต่ไม่อาจรับประกันว่าจะกำจัดความเสี่ยงทุกชนิดได้\n- D: การปกป้องทางกายภาพมีความเกี่ยวข้อง แต่ไม่ครอบคลุมงานความมั่นคงปลอดภัยไซเบอร์ทั้งหมด",
    "explanation_detail": {
      "correct": {
        "en": "Cybersecurity uses people, processes, and technology to protect systems and information against threats.",
        "th": "Cybersecurity ครอบคลุมคน กระบวนการ และเทคโนโลยีเพื่อปกป้องระบบและข้อมูล"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Antivirus is only one security measure, not the entire discipline.",
          "text_th": "ซอฟต์แวร์ป้องกันไวรัสเป็นเพียงมาตรการหนึ่ง ไม่ใช่ขอบเขตทั้งหมดของงาน"
        },
        {
          "letter": "C",
          "text_en": "Security manages risk but cannot guarantee elimination of every possible risk.",
          "text_th": "การรักษาความปลอดภัยจัดการความเสี่ยง แต่ไม่อาจรับประกันว่าจะกำจัดความเสี่ยงทุกชนิดได้"
        },
        {
          "letter": "D",
          "text_en": "Physical protection is relevant but does not cover the full scope of cybersecurity.",
          "text_th": "การปกป้องทางกายภาพมีความเกี่ยวข้อง แต่ไม่ครอบคลุมงานความมั่นคงปลอดภัยไซเบอร์ทั้งหมด"
        }
      ]
    }
  },
  {
    "id": 1497,
    "dom": 1,
    "difficulty": "medium",
    "question": "An employee moves from payroll to marketing. Which action BEST maintains appropriate authorization?",
    "options": [
      "Keep all previous permissions",
      "Remove obsolete payroll permissions",
      "Disable audit logging",
      "Change the username only"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Keeping obsolete access promotes privilege creep after the employee changes duties.\nB. Correct: Remove payroll permissions that are no longer needed so access reflects the employee's current authorized duties.\nC. Incorrect: Disabling audit logging weakens oversight rather than correcting permissions.\nD. Incorrect: A username change does not remove obsolete authorizations.",
    "short_explanation_en": "Remove payroll permissions that are no longer needed so access reflects the employee's current authorized duties.",
    "question_th": "พนักงานย้ายจากฝ่ายเงินเดือนไปฝ่ายการตลาด ควรทำอะไรเพื่อรักษาสิทธิ์ที่เหมาะสมที่สุด?",
    "options_th": [
      "คงสิทธิ์เดิมทั้งหมด",
      "ถอนสิทธิ์ฝ่ายเงินเดือนที่ไม่จำเป็น",
      "ปิดการบันทึกตรวจสอบ",
      "เปลี่ยนชื่อผู้ใช้อย่างเดียว"
    ],
    "explanation_th": "A. ผิด: ทำให้มีสิทธิ์เกินจำเป็น\nB. ถูก: สิทธิ์ต้องตรงกับหน้าที่ปัจจุบัน\nC. ผิด: ลดความสามารถตรวจสอบ\nD. ผิด: ไม่แก้สิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Remove payroll permissions that are no longer needed so access reflects the employee's current authorized duties.",
        "th": "สิทธิ์ต้องตรงกับหน้าที่ปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Keeping obsolete access promotes privilege creep after the employee changes duties.",
          "text_th": "ทำให้มีสิทธิ์เกินจำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Disabling audit logging weakens oversight rather than correcting permissions.",
          "text_th": "ลดความสามารถตรวจสอบ"
        },
        {
          "letter": "D",
          "text_en": "A username change does not remove obsolete authorizations.",
          "text_th": "ไม่แก้สิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Remove payroll permissions that are no longer needed so access reflects the employee's current authorized duties.",
        "th": "Authorization: สิทธิ์ต้องตรงกับหน้าที่ปัจจุบัน"
      }
    },
    "vocabulary": [
      {
        "en": "Keep all previous permissions",
        "th": "คงสิทธิ์เดิมทั้งหมด"
      },
      {
        "en": "Remove obsolete payroll permissions",
        "th": "ถอนสิทธิ์ฝ่ายเงินเดือนที่ไม่จำเป็น"
      },
      {
        "en": "Disable audit logging",
        "th": "ปิดการบันทึกตรวจสอบ"
      },
      {
        "en": "Change the username only",
        "th": "เปลี่ยนชื่อผู้ใช้อย่างเดียว"
      }
    ]
  },
  {
    "id": 594,
    "dom": 1,
    "question": "A logistics company evaluates the financial exposure associated with potential warehouse fire damage to its server infrastructure. The executive leadership decides to purchase a comprehensive commercial cyber and property insurance policy that covers recovery costs and business interruption losses resulting from a catastrophe. Which risk treatment strategy has the company executed?",
    "options": [
      "Risk Mitigation",
      "Risk Transfer",
      "Risk Avoidance",
      "Risk Acceptance"
    ],
    "correct_idx": 1,
    "explanation": "Risk Transfer involves shifting or sharing financial loss exposure with a third party, most commonly through insurance policies, indemnification clauses, or outsourcing contracts. Purchasing an insurance policy to cover monetary losses from physical disaster is the primary example of risk transfer. Risk mitigation implements safeguards to reduce likelihood or impact. Risk avoidance ceases the activity altogether. Risk acceptance is an informed, authorized decision to retain exposure. It can coexist with safeguards; it does not describe sharing covered financial losses with an insurer.",
    "short_explanation_en": "Risk transfer shifts financial loss exposure to a third party, such as an insurance underwriter.",
    "question_th": "บริษัทโลจิสติกส์แห่งหนึ่งประเมินผลกระทบทางการเงินที่อาจเกิดขึ้นจากเหตุเพลิงไหม้คลังสินค้าซึ่งมีเซิร์ฟเวอร์ติดตั้งอยู่ ผู้บริหารระดับสูงตัดสินใจซื้อกรมธรรม์ประกันภัยทรัพย์สินและไซเบอร์เพื่อชดเชยค่าใช้จ่ายในการกู้คืนระบบและความสูญเสียจากการหยุดชะงักทางธุรกิจหากเกิดภัยพิบัติ บริษัทได้ดำเนินกลยุทธ์จัดการความเสี่ยงแบบใด?",
    "options_th": [
      "การบรรเทาความเสี่ยง (Risk Mitigation)",
      "การโอนย้ายความเสี่ยง (Risk Transfer)",
      "การหลีกเลี่ยงความเสี่ยง (Risk Avoidance)",
      "การยอมรับความเสี่ยง (Risk Acceptance)"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Risk Transfer (การโอนความเสี่ยง) คือการย้ายหรือแบ่งปันภาระความสูญเสียทางการเงินไปให้บุคคลที่สาม โดยวิธีการที่พบบ่อยที่สุดคือการทำประกันภัย (Insurance) หรือการทำสัญญาจ้างภายนอก\n- ข้อ A ไม่ถูกต้อง: Risk Mitigation คือการใช้มาตรการควบคุมเพื่อลดโอกาสหรือผลกระทบ เช่น ติดตั้งระบบดับเพลิงอัตโนมัติ\n- ข้อ C ไม่ถูกต้อง: Risk Avoidance คือการยกเลิกกิจกรรมนั้นไปเลย เช่น เลิกตั้งเซิร์ฟเวอร์ในคลังสินค้า\n- ข้อ D ไม่ถูกต้อง: Risk Acceptance คือการตัดสินใจรับความเสี่ยงไว้อย่างมีข้อมูลและมีอำนาจอนุมัติ ซึ่งใช้ร่วมกับมาตรการอื่นได้ ไม่ใช่การแบ่งภาระความเสียหายที่คุ้มครองให้บริษัทประกัน",
    "explanation_detail": {
      "correct": {
        "en": "Risk Transfer involves shifting or sharing financial loss exposure with a third party, most commonly through insurance policies, indemnification clauses, or outsourcing contracts. Purchasing an insurance policy to cover monetary losses from physical disaster is the primary example of risk transfer.",
        "th": "Risk Transfer (การโอนความเสี่ยง) คือการย้ายหรือแบ่งปันภาระความสูญเสียทางการเงินไปให้บุคคลที่สาม โดยวิธีการที่พบบ่อยที่สุดคือการทำประกันภัย (Insurance) หรือการทำสัญญาจ้างภายนอก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Risk Mitigation implements safeguards (such as fire suppression) to reduce likelihood or impact.",
          "text_th": "Risk Mitigation คือการใช้มาตรการควบคุมเพื่อลดโอกาสหรือผลกระทบ เช่น ติดตั้งระบบดับเพลิงอัตโนมัติ"
        },
        {
          "letter": "C",
          "text_en": "Risk Avoidance eliminates exposure by discontinuing the activity (e.g., closing the datacenter).",
          "text_th": "Risk Avoidance คือการยกเลิกกิจกรรมนั้นไปเลย เช่น เลิกตั้งเซิร์ฟเวอร์ในคลังสินค้า"
        },
        {
          "letter": "D",
          "text_en": "Risk acceptance is an informed, authorized decision to retain exposure. It can coexist with safeguards; it does not describe sharing covered financial losses with an insurer.",
          "text_th": "Risk Acceptance คือการตัดสินใจรับความเสี่ยงไว้อย่างมีข้อมูลและมีอำนาจอนุมัติ ซึ่งใช้ร่วมกับมาตรการอื่นได้ ไม่ใช่การแบ่งภาระความเสียหายที่คุ้มครองให้บริษัทประกัน"
        }
      ]
    }
  },
  {
    "id": 1129,
    "dom": 1,
    "question": "A professional mentors newcomers and shares accurate security knowledge. Which canon is MOST directly supported?",
    "options": [
      "Advance and protect the profession",
      "Conceal all mistakes",
      "Avoid risk assessments",
      "Grant unrestricted access"
    ],
    "correct_idx": 0,
    "explanation": "Mentoring and sharing accurate security knowledge develop professional capability and directly support advancing and protecting the profession.\n- B: Concealing mistakes does not develop trustworthy professional practice.\n- C: Avoiding risk assessments undermines informed security decisions and is not an ethics canon.\n- D: Unrestricted access conflicts with appropriate authorization and does not promote professional competence.",
    "short_explanation_en": "Mentoring and sharing accurate security knowledge develop professional capability and directly support advancing and protecting the profession.",
    "question_th": "ผู้ประกอบวิชาชีพเป็นพี่เลี้ยงให้ผู้เริ่มต้นและแบ่งปันความรู้ด้านความปลอดภัยที่ถูกต้อง เป็นการสนับสนุนหลักจรรยาบรรณข้อใดโดยตรงมากที่สุด?",
    "options_th": [
      "ส่งเสริมและปกป้องวิชาชีพ",
      "ปกปิดข้อผิดพลาดทั้งหมด",
      "หลีกเลี่ยงการประเมินความเสี่ยง",
      "ให้สิทธิ์เข้าถึงอย่างไม่มีข้อจำกัด"
    ],
    "explanation_th": "Canon 4 เน้นพัฒนาและปกป้องวิชาชีพ\n- B: การปกปิดข้อผิดพลาดไม่ได้พัฒนาแนวปฏิบัติวิชาชีพที่น่าเชื่อถือ\n- C: การหลีกเลี่ยงการประเมินความเสี่ยงบั่นทอนการตัดสินใจและไม่ใช่หลักจรรยาบรรณ\n- D: การให้สิทธิ์ไม่จำกัดขัดกับการกำหนดสิทธิ์ที่เหมาะสมและไม่ได้ส่งเสริมความสามารถทางวิชาชีพ",
    "explanation_detail": {
      "correct": {
        "en": "Mentoring and sharing accurate security knowledge develop professional capability and directly support advancing and protecting the profession.",
        "th": "Canon 4 เน้นพัฒนาและปกป้องวิชาชีพ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Concealing mistakes does not develop trustworthy professional practice.",
          "text_th": "การปกปิดข้อผิดพลาดไม่ได้พัฒนาแนวปฏิบัติวิชาชีพที่น่าเชื่อถือ"
        },
        {
          "letter": "C",
          "text_en": "Avoiding risk assessments undermines informed security decisions and is not an ethics canon.",
          "text_th": "การหลีกเลี่ยงการประเมินความเสี่ยงบั่นทอนการตัดสินใจและไม่ใช่หลักจรรยาบรรณ"
        },
        {
          "letter": "D",
          "text_en": "Unrestricted access conflicts with appropriate authorization and does not promote professional competence.",
          "text_th": "การให้สิทธิ์ไม่จำกัดขัดกับการกำหนดสิทธิ์ที่เหมาะสมและไม่ได้ส่งเสริมความสามารถทางวิชาชีพ"
        }
      ]
    }
  },
  {
    "id": 1498,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "After mitigation, residual risk exceeds the approved tolerance. What should the analyst do NEXT?",
    "options": [
      "Accept it without approval",
      "Mark it as eliminated",
      "Escalate to the authorized risk decision-maker for further treatment",
      "Hide the assessment"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The analyst must not unilaterally accept risk that exceeds approved tolerance without the necessary authority.\nB. Incorrect: Residual risk above tolerance has not been eliminated.\nC. Correct: Escalate the remaining risk to the authorized decision-maker to consider further treatment or a properly authorized risk decision.\nD. Incorrect: Hiding the assessment prevents informed and accountable risk treatment.",
    "short_explanation_en": "Escalate the remaining risk to the authorized decision-maker to consider further treatment or a properly authorized risk decision.",
    "question_th": "หลังลดความเสี่ยง ความเสี่ยงคงเหลือสูงกว่าระดับที่อนุมัติให้ยอมรับได้ นักวิเคราะห์ควรทำอะไรต่อ?",
    "options_th": [
      "ยอมรับโดยไม่ขออนุมัติ",
      "ระบุว่ากำจัดแล้ว",
      "ส่งต่อผู้มีอำนาจตัดสินใจเพื่อพิจารณาจัดการเพิ่มเติม",
      "ซ่อนผลประเมิน"
    ],
    "explanation_th": "A. ผิด: ข้ามอำนาจตัดสินใจ\nB. ผิด: ไม่ตรงข้อเท็จจริง\nC. ถูก: ไม่ควรยอมรับเกินอำนาจ\nD. ผิด: ทำให้ตัดสินใจผิดพลาด",
    "explanation_detail": {
      "correct": {
        "en": "Escalate the remaining risk to the authorized decision-maker to consider further treatment or a properly authorized risk decision.",
        "th": "ไม่ควรยอมรับเกินอำนาจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The analyst must not unilaterally accept risk that exceeds approved tolerance without the necessary authority.",
          "text_th": "ข้ามอำนาจตัดสินใจ"
        },
        {
          "letter": "B",
          "text_en": "Residual risk above tolerance has not been eliminated.",
          "text_th": "ไม่ตรงข้อเท็จจริง"
        },
        {
          "letter": "D",
          "text_en": "Hiding the assessment prevents informed and accountable risk treatment.",
          "text_th": "ทำให้ตัดสินใจผิดพลาด"
        }
      ],
      "exam_tip": {
        "en": "Escalate the remaining risk to the authorized decision-maker to consider further treatment or a properly authorized risk decision.",
        "th": "Risk tolerance: ไม่ควรยอมรับเกินอำนาจ"
      }
    },
    "vocabulary": [
      {
        "en": "Accept it without approval",
        "th": "ยอมรับโดยไม่ขออนุมัติ"
      },
      {
        "en": "Mark it as eliminated",
        "th": "ระบุว่ากำจัดแล้ว"
      },
      {
        "en": "Escalate to the authorized risk decision-maker for further treatment",
        "th": "ส่งต่อผู้มีอำนาจตัดสินใจเพื่อพิจารณาจัดการเพิ่มเติม"
      },
      {
        "en": "Hide the assessment",
        "th": "ซ่อนผลประเมิน"
      }
    ]
  },
  {
    "id": 596,
    "dom": 1,
    "question": "A Chief Information Security Officer (CISO) is preparing a quarterly risk report for the Board of Directors. The primary objective of the presentation is to help executive leadership allocate capital and prioritize security investments across business units. Which reporting approach is MOST appropriate for this audience?",
    "options": [
      "Exporting raw, unaggregated firewall packet logs and intrusion detection alerts from the past 90 days",
      "Presenting high-level summaries of prioritized risks, potential business and financial impacts, and required remediation resources",
      "Providing a detailed technical inventory of software version numbers and vulnerability scanning script outputs",
      "Guaranteeing that all residual cyber risks will be reduced to zero if the requested budget is approved"
    ],
    "correct_idx": 1,
    "explanation": "Effective risk communication matches the information needs and decision authority of the intended audience. Executive leadership and the Board of Directors require high-level, strategic risk reports that contextualize identified threats in terms of business impact, financial risk, operational objectives, and resource prioritization. Raw technical packet captures, alert logs, and software revision lists overwhelm non-technical executives and obscure critical decision points. Furthermore, promising 'zero risk' is unrealistic and fundamentally misrepresents the nature of risk management.",
    "short_explanation_en": "Executive risk reporting should focus on high-level business impact, prioritized risks, and resource requirements rather than low-level technical logs.",
    "question_th": "ประธานเจ้าหน้าที่ฝ่ายความมั่นคงปลอดภัยสารสนเทศ (CISO) กำลังเตรียมรายงานความเสี่ยงรายไตรมาสเพื่อนำเสนอต่อคณะกรรมการบริหาร (Board of Directors) โดยมีเป้าหมายหลักเพื่อช่วยให้ผู้บริหารจัดสรรงบประมาณและจัดลำดับความสำคัญของการลงทุนด้านความปลอดภัย แนวทางการรายงานในข้อใดเหมาะสมที่สุดสำหรับกลุ่มเป้าหมายนี้?",
    "options_th": [
      "การส่งออกข้อมูลบันทึกแพ็กเก็ตของไฟร์วอลล์ (Raw packet logs) และการแจ้งเตือนของระบบตรวจจับการบุกรุกทั้งหมดในรอบ 90 วันที่ผ่านมา",
      "การนำเสนอสรุปภาพรวมระดับสูงของความเสี่ยงที่จัดลำดับความสำคัญแล้ว ผลกระทบต่อธุรกิจและการเงิน และทรัพยากรที่จำเป็นต้องใช้ในการแก้ไข",
      "การแสดงรายการหมายเลขเวอร์ชันของซอฟต์แวร์ทั้งหมดในองค์กรและผลลัพธ์ของสคริปต์สแกนช่องโหว่อย่างละเอียด",
      "การให้คำมั่นสัญญากับบอร์ดว่าความเสี่ยงทางไซเบอร์ที่เหลืออยู่ทั้งหมดจะลดลงเหลือศูนย์อย่างแน่นอนหากได้รับการอนุมัติงบประมาณ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การรายงานความเสี่ยง (Risk Reporting) ต้องคำนึงถึงผู้รับสาร คณะกรรมการบริหารต้องการข้อมูลสรุปภาพรวมเชิงกลยุทธ์ (Executive summary) ที่ชี้ให้เห็นว่าความเสี่ยงใดสำคัญที่สุด ส่งผลกระทบต่อธุรกิจอย่างไร และต้องใช้งบประมาณหรือทรัพยากรเท่าใดในการจัดการ\n- ข้อ A ไม่ถูกต้อง: Raw logs มีรายละเอียดทางเทคนิคมากเกินไปและไม่ช่วยให้เกิดการตัดสินใจเชิงธุรกิจ\n- ข้อ C ไม่ถูกต้อง: รายการเวอร์ชันซอฟต์แวร์เป็นข้อมูลการปฏิบัติการ (Operational) ที่ไม่เหมาะกับระดับบอร์ดบริหาร\n- ข้อ D ไม่ถูกต้อง: การอ้างว่าความเสี่ยงจะลดเหลือศูนย์ (Zero risk) เป็นไปไม่ได้ในทางปฏิบัติและขัดกับหลักการบริหารความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Effective risk communication matches the information needs and decision authority of the intended audience. Executive leadership and the Board of Directors require high-level, strategic risk reports that contextualize identified threats in terms of business impact, financial risk, operational objectives, and resource prioritization.",
        "th": "การสื่อสารความเสี่ยงที่มีประสิทธิภาพจะต้องปรับให้เข้ากับกลุ่มเป้าหมาย สำหรับผู้บริหารระดับสูงและคณะกรรมการบริษัท ต้องนำเสนอเป็นรายงานเชิงกลยุทธ์ระดับสูง (High-level strategic report) ที่เชื่อมโยงความเสี่ยงด้านไซเบอร์เข้ากับผลกระทบทางธุรกิจ การเงิน และการจัดสรรทรัพยากร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Raw technical packet captures, alert logs, and software revision lists overwhelm non-technical executives and obscure critical decision points.",
          "text_th": "การส่งข้อมูลล็อกทางเทคนิคอย่างละเอียดจะทำให้ผู้บริหารสับสนและไม่เห็นภาพรวมเชิงธุรกิจ"
        },
        {
          "letter": "C",
          "text_en": "Software versions and scan-script output may support technical investigation, but this inventory alone does not explain prioritized business impacts or investment needs to the board.",
          "text_th": "หมายเลขเวอร์ชันและผลลัพธ์สคริปต์สแกนอาจใช้สนับสนุนการตรวจสอบทางเทคนิค แต่รายการเหล่านี้เพียงอย่างเดียวไม่ได้อธิบายผลกระทบทางธุรกิจที่จัดลำดับแล้วหรือความต้องการลงทุนต่อคณะกรรมการ"
        },
        {
          "letter": "D",
          "text_en": "Budget approval cannot guarantee that every residual cyber risk becomes zero. Reporting should communicate remaining risk and the expected benefits and limits of proposed controls.",
          "text_th": "การอนุมัติงบประมาณไม่สามารถรับประกันว่าความเสี่ยงทางไซเบอร์ที่เหลืออยู่ทุกอย่างจะเป็นศูนย์ รายงานควรสื่อสารความเสี่ยงที่เหลือและประโยชน์รวมถึงข้อจำกัดที่คาดหวังจากมาตรการที่เสนอ"
        }
      ]
    }
  },
  {
    "id": 1095,
    "dom": 1,
    "question": "Which example is an authentication factor of something you are?",
    "options": [
      "Password",
      "Security token",
      "Fingerprint",
      "PIN"
    ],
    "correct_idx": 2,
    "explanation": "A fingerprint is a biometric characteristic and is categorized as something you are.\n- A: A password is something you know.\n- B: A security token is something you have.\n- D: A PIN is something you know.",
    "short_explanation_en": "A fingerprint is a biometric characteristic and is categorized as something you are.",
    "question_th": "ข้อใดเป็นตัวอย่างปัจจัยพิสูจน์ตัวตนประเภทสิ่งที่คุณเป็น (Something you are)?",
    "options_th": [
      "รหัสผ่าน",
      "โทเคนความปลอดภัย",
      "ลายนิ้วมือ",
      "รหัส PIN"
    ],
    "explanation_th": "Fingerprint เป็น Biometrics หรือ Something You Are\n- A: รหัสผ่านเป็นสิ่งที่คุณรู้ (Something you know)\n- B: โทเคนความปลอดภัยเป็นสิ่งที่คุณมี (Something you have)\n- D: รหัส PIN เป็นสิ่งที่คุณรู้ (Something you know)",
    "explanation_detail": {
      "correct": {
        "en": "A fingerprint is a biometric characteristic and is categorized as something you are.",
        "th": "Fingerprint เป็น Biometrics หรือ Something You Are"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A password is something you know.",
          "text_th": "รหัสผ่านเป็นสิ่งที่คุณรู้ (Something you know)"
        },
        {
          "letter": "B",
          "text_en": "A security token is something you have.",
          "text_th": "โทเคนความปลอดภัยเป็นสิ่งที่คุณมี (Something you have)"
        },
        {
          "letter": "D",
          "text_en": "A PIN is something you know.",
          "text_th": "รหัส PIN เป็นสิ่งที่คุณรู้ (Something you know)"
        }
      ]
    }
  },
  {
    "id": 1499,
    "dom": 1,
    "difficulty": "medium",
    "question": "A team discovers a new business process that handles sensitive data. What should it do before choosing controls?",
    "options": [
      "Delete the risk register",
      "Accept every risk",
      "Purchase the most expensive tool",
      "Identify assets, threats and vulnerabilities"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Deleting the register discards risk-management information.\nB. Incorrect: Accepting all risks before identifying them is not an informed treatment decision.\nC. Incorrect: Tool cost alone does not establish that it addresses the new process's risks.\nD. Correct: Identify the relevant assets, threats and vulnerabilities so control selection is based on the actual risk.",
    "short_explanation_en": "Identify the relevant assets, threats and vulnerabilities so control selection is based on the actual risk.",
    "question_th": "ทีมพบกระบวนการธุรกิจใหม่ที่จัดการข้อมูลสำคัญ ควรทำอะไรก่อนเลือกมาตรการ?",
    "options_th": [
      "ลบทะเบียนความเสี่ยง",
      "ยอมรับทุกความเสี่ยง",
      "ซื้อเครื่องมือแพงที่สุด",
      "ระบุทรัพย์สิน ภัยคุกคาม และช่องโหว่"
    ],
    "explanation_th": "A. ผิด: สูญเสียข้อมูลติดตาม\nB. ผิด: ยังไม่ประเมิน\nC. ผิด: ยังไม่ทราบความต้องการ\nD. ถูก: เป็นพื้นฐานประเมินความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Identify the relevant assets, threats and vulnerabilities so control selection is based on the actual risk.",
        "th": "เป็นพื้นฐานประเมินความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Deleting the register discards risk-management information.",
          "text_th": "สูญเสียข้อมูลติดตาม"
        },
        {
          "letter": "B",
          "text_en": "Accepting all risks before identifying them is not an informed treatment decision.",
          "text_th": "ยังไม่ประเมิน"
        },
        {
          "letter": "C",
          "text_en": "Tool cost alone does not establish that it addresses the new process's risks.",
          "text_th": "ยังไม่ทราบความต้องการ"
        }
      ],
      "exam_tip": {
        "en": "Identify the relevant assets, threats and vulnerabilities so control selection is based on the actual risk.",
        "th": "Risk identification: เป็นพื้นฐานประเมินความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "Delete the risk register",
        "th": "ลบทะเบียนความเสี่ยง"
      },
      {
        "en": "Accept every risk",
        "th": "ยอมรับทุกความเสี่ยง"
      },
      {
        "en": "Purchase the most expensive tool",
        "th": "ซื้อเครื่องมือแพงที่สุด"
      },
      {
        "en": "Identify assets, threats and vulnerabilities",
        "th": "ระบุทรัพย์สิน ภัยคุกคาม และช่องโหว่"
      }
    ]
  },
  {
    "id": 1121,
    "dom": 1,
    "question": "What is a security framework primarily used for?",
    "options": [
      "Structuring and organizing security practices",
      "Replacing all laws",
      "Guaranteeing zero breaches",
      "Eliminating the need for management"
    ],
    "correct_idx": 0,
    "explanation": "A security framework structures and organizes security practices to help an organization plan, assess, and improve its program.\n- B: A framework does not replace applicable laws.\n- C: Following a framework cannot guarantee that no breach will occur.\n- D: Management still needs to set direction, allocate resources, and oversee risk.",
    "short_explanation_en": "A security framework structures and organizes security practices to help an organization plan, assess, and improve its program.",
    "question_th": "กรอบแนวทางด้านความปลอดภัย (Security framework) มีจุดประสงค์หลักเพื่ออะไร?",
    "options_th": [
      "จัดโครงสร้างและระเบียบของแนวปฏิบัติด้านความปลอดภัย",
      "ใช้แทนกฎหมายทั้งหมด",
      "รับประกันว่าจะไม่มีการละเมิดความปลอดภัย",
      "ทำให้ไม่จำเป็นต้องมีฝ่ายบริหาร"
    ],
    "explanation_th": "Framework เป็นโครงสร้างช่วยจัดการและพัฒนาแนวปฏิบัติ\n- B: Framework ไม่ได้ใช้แทนกฎหมายที่เกี่ยวข้อง\n- C: การทำตาม Framework ไม่อาจรับประกันว่าจะไม่มีการละเมิดความปลอดภัยเกิดขึ้น\n- D: ฝ่ายบริหารยังต้องกำหนดทิศทาง จัดสรรทรัพยากร และกำกับดูแลความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "A security framework structures and organizes security practices to help an organization plan, assess, and improve its program.",
        "th": "Framework เป็นโครงสร้างช่วยจัดการและพัฒนาแนวปฏิบัติ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A framework does not replace applicable laws.",
          "text_th": "Framework ไม่ได้ใช้แทนกฎหมายที่เกี่ยวข้อง"
        },
        {
          "letter": "C",
          "text_en": "Following a framework cannot guarantee that no breach will occur.",
          "text_th": "การทำตาม Framework ไม่อาจรับประกันว่าจะไม่มีการละเมิดความปลอดภัยเกิดขึ้น"
        },
        {
          "letter": "D",
          "text_en": "Management still needs to set direction, allocate resources, and oversee risk.",
          "text_th": "ฝ่ายบริหารยังต้องกำหนดทิศทาง จัดสรรทรัพยากร และกำกับดูแลความเสี่ยง"
        }
      ]
    }
  },
  {
    "id": 1047,
    "dom": 1,
    "question": "At a staff kiosk, a person enters an employee identifier. The kiosk has not yet checked a password, device or biometric evidence. Which statement best describes what has occurred?",
    "options": [
      "The person has been authenticated by naming an existing account",
      "The person has been authorized to use all staff services",
      "An identity has been claimed, but the claim has not been authenticated",
      "The person has completed identity proofing for enrollment"
    ],
    "correct_idx": 2,
    "explanation": "Identification presents a claimed identity. The stated process has not yet checked evidence that supports the claim.\n\nA: Knowing or entering an identifier is not the stated verification of the claimant.\nB: No resource-permission decision has been made.\nD: Entering an identifier at a kiosk does not establish enrollment identity-proofing evidence.",
    "short_explanation_en": "Identification presents a claimed identity. The stated process has not yet checked evidence that supports the claim.",
    "question_th": "ที่ตู้บริการพนักงาน บุคคลหนึ่งป้อนตัวระบุพนักงาน ตู้ยังไม่ได้ตรวจรหัสผ่าน อุปกรณ์ หรือหลักฐานชีวมิติ ข้อใดอธิบายสิ่งที่เกิดขึ้นได้ดีที่สุด?",
    "options_th": [
      "พิสูจน์ตัวตนของบุคคลสำเร็จแล้วเพราะระบุบัญชีที่มีอยู่ได้",
      "บุคคลได้รับสิทธิ์ใช้บริการพนักงานทั้งหมดแล้ว",
      "มีการอ้างอัตลักษณ์แล้ว แต่ยังไม่ได้พิสูจน์คำกล่าวอ้างนั้น",
      "บุคคลผ่านการตรวจพิสูจน์อัตลักษณ์สำหรับลงทะเบียนแล้ว"
    ],
    "explanation_th": "Identification เป็นการอ้างว่าเป็นใคร กระบวนการตามโจทย์ยังไม่ได้ตรวจหลักฐานสนับสนุนคำกล่าวอ้าง\n\nA: การรู้หรือป้อนตัวระบุไม่ใช่การตรวจสอบผู้กล่าวอ้างตามกระบวนการนี้\nB: ยังไม่มีการตัดสินสิทธิ์เข้าถึงทรัพยากร\nD: การป้อนตัวระบุที่ตู้ไม่ได้เป็นหลักฐานการตรวจพิสูจน์อัตลักษณ์ตอนลงทะเบียน",
    "explanation_detail": {
      "correct": {
        "en": "Identification presents a claimed identity. The stated process has not yet checked evidence that supports the claim.",
        "th": "Identification เป็นการอ้างว่าเป็นใคร กระบวนการตามโจทย์ยังไม่ได้ตรวจหลักฐานสนับสนุนคำกล่าวอ้าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Knowing or entering an identifier is not the stated verification of the claimant.",
          "text_th": "การรู้หรือป้อนตัวระบุไม่ใช่การตรวจสอบผู้กล่าวอ้างตามกระบวนการนี้"
        },
        {
          "letter": "B",
          "text_en": "No resource-permission decision has been made.",
          "text_th": "ยังไม่มีการตัดสินสิทธิ์เข้าถึงทรัพยากร"
        },
        {
          "letter": "D",
          "text_en": "Entering an identifier at a kiosk does not establish enrollment identity-proofing evidence.",
          "text_th": "การป้อนตัวระบุที่ตู้ไม่ได้เป็นหลักฐานการตรวจพิสูจน์อัตลักษณ์ตอนลงทะเบียน"
        }
      ]
    }
  },
  {
    "id": 1500,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A guideline suggests a configuration that conflicts with a mandatory internal standard. What should an employee do FIRST?",
    "options": [
      "Follow the guideline because it is easier",
      "Follow the mandatory standard and seek clarification",
      "Disable the control",
      "Rewrite the standard without approval"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Convenience does not override a mandatory internal standard.\nB. Correct: Follow the mandatory standard and seek clarification through the proper process; an optional guideline does not authorize overriding it.\nC. Incorrect: Disabling the control bypasses the requirement rather than resolving the conflict.\nD. Incorrect: An employee cannot unilaterally rewrite the mandatory standard without authorization.",
    "short_explanation_en": "Follow the mandatory standard and seek clarification through the proper process; an optional guideline does not authorize overriding it.",
    "question_th": "แนวทางแนะนำค่าตั้งค่าที่ขัดกับมาตรฐานภายในที่บังคับใช้ พนักงานควรทำอะไรเป็นอันดับแรก?",
    "options_th": [
      "ทำตามแนวทางเพราะง่ายกว่า",
      "ทำตามมาตรฐานบังคับและขอคำชี้แจง",
      "ปิดมาตรการ",
      "เขียนมาตรฐานใหม่โดยไม่อนุมัติ"
    ],
    "explanation_th": "A. ผิด: ไม่ปฏิบัติตามมาตรฐาน\nB. ถูก: แนวทางไม่ลบข้อกำหนดบังคับ\nC. ผิด: ไม่แก้ข้อขัดแย้ง\nD. ผิด: ข้ามการกำกับดูแล",
    "explanation_detail": {
      "correct": {
        "en": "Follow the mandatory standard and seek clarification through the proper process; an optional guideline does not authorize overriding it.",
        "th": "แนวทางไม่ลบข้อกำหนดบังคับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Convenience does not override a mandatory internal standard.",
          "text_th": "ไม่ปฏิบัติตามมาตรฐาน"
        },
        {
          "letter": "C",
          "text_en": "Disabling the control bypasses the requirement rather than resolving the conflict.",
          "text_th": "ไม่แก้ข้อขัดแย้ง"
        },
        {
          "letter": "D",
          "text_en": "An employee cannot unilaterally rewrite the mandatory standard without authorization.",
          "text_th": "ข้ามการกำกับดูแล"
        }
      ],
      "exam_tip": {
        "en": "Follow the mandatory standard and seek clarification through the proper process; an optional guideline does not authorize overriding it.",
        "th": "Guidelines and standards: แนวทางไม่ลบข้อกำหนดบังคับ"
      }
    },
    "vocabulary": [
      {
        "en": "Follow the guideline because it is easier",
        "th": "ทำตามแนวทางเพราะง่ายกว่า"
      },
      {
        "en": "Follow the mandatory standard and seek clarification",
        "th": "ทำตามมาตรฐานบังคับและขอคำชี้แจง"
      },
      {
        "en": "Disable the control",
        "th": "ปิดมาตรการ"
      },
      {
        "en": "Rewrite the standard without approval",
        "th": "เขียนมาตรฐานใหม่โดยไม่อนุมัติ"
      }
    ]
  },
  {
    "id": 1113,
    "dom": 1,
    "question": "A company requires annual security awareness training. Which control category is this?",
    "options": [
      "Physical",
      "Technical",
      "Administrative",
      "Environmental"
    ],
    "correct_idx": 2,
    "explanation": "Security awareness training is an administrative control because it shapes people's knowledge and behavior through an organizational program.\n- A: Physical controls protect facilities or tangible access; training is a people-focused program.\n- B: Using technology to deliver a course does not make its primary control category technical.\n- D: Environmental controls address conditions such as temperature, fire, and humidity rather than staff awareness.",
    "short_explanation_en": "Security awareness training is an administrative control because it shapes people's knowledge and behavior through an organizational program.",
    "question_th": "บริษัทกำหนดให้มีการอบรมสร้างความตระหนักด้านความปลอดภัยทุกปี นี่คือมาตรการควบคุมประเภทใด?",
    "options_th": [
      "ทางกายภาพ (Physical)",
      "ทางเทคนิค (Technical)",
      "ทางการบริหาร (Administrative)",
      "ด้านสภาพแวดล้อม (Environmental)"
    ],
    "explanation_th": "การอบรมเป็นมาตรการด้านการบริหาร\n- A: มาตรการทางกายภาพปกป้องสถานที่หรือการเข้าถึงทางกายภาพ แต่การอบรมมุ่งที่บุคลากร\n- B: แม้ใช้เทคโนโลยีในการสอน ประเภทหลักของมาตรการอบรมก็ไม่ได้กลายเป็นทางเทคนิค\n- D: มาตรการด้านสภาพแวดล้อมดูแลอุณหภูมิ ไฟไหม้ หรือความชื้น ไม่ใช่ความตระหนักของพนักงาน",
    "explanation_detail": {
      "correct": {
        "en": "Security awareness training is an administrative control because it shapes people's knowledge and behavior through an organizational program.",
        "th": "การอบรมเป็นมาตรการด้านการบริหาร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Physical controls protect facilities or tangible access; training is a people-focused program.",
          "text_th": "มาตรการทางกายภาพปกป้องสถานที่หรือการเข้าถึงทางกายภาพ แต่การอบรมมุ่งที่บุคลากร"
        },
        {
          "letter": "B",
          "text_en": "Using technology to deliver a course does not make its primary control category technical.",
          "text_th": "แม้ใช้เทคโนโลยีในการสอน ประเภทหลักของมาตรการอบรมก็ไม่ได้กลายเป็นทางเทคนิค"
        },
        {
          "letter": "D",
          "text_en": "Environmental controls address conditions such as temperature, fire, and humidity rather than staff awareness.",
          "text_th": "มาตรการด้านสภาพแวดล้อมดูแลอุณหภูมิ ไฟไหม้ หรือความชื้น ไม่ใช่ความตระหนักของพนักงาน"
        }
      ]
    }
  },
  {
    "id": 1056,
    "dom": 1,
    "question": "An organization confirms that a regulator's access-review requirement applies to its service. A vendor brochure suggests a different review approach, and an industry framework offers voluntary outcomes. Neither has been adopted as an internal obligation. Which statement correctly identifies the binding requirement in this case?",
    "options": [
      "The vendor recommendation takes precedence for its product",
      "The voluntary framework becomes binding because it is widely used",
      "The three sources have equal mandatory force",
      "The applicable regulatory requirement must be met"
    ],
    "correct_idx": 3,
    "explanation": "Applicability is explicitly supplied. Voluntary framework outcomes and a vendor suggestion do not displace that requirement.\n\nA: A product recommendation does not override the stated applicable regulation.\nB: Popularity does not itself create the obligation excluded by the scenario.\nC: The scenario distinguishes an applicable requirement from two nonbinding sources.",
    "short_explanation_en": "Applicability is explicitly supplied. Voluntary framework outcomes and a vendor suggestion do not displace that requirement.",
    "question_th": "องค์กรยืนยันว่าข้อกำหนดทบทวนสิทธิ์ของหน่วยงานกำกับใช้กับบริการของตน โบรชัวร์ผู้ขายแนะนำแนวทางทบทวนอีกแบบ ส่วนกรอบอุตสาหกรรมให้ผลลัพธ์แบบสมัครใจ ทั้งสองอย่างยังไม่ได้รับมาบังคับใช้ภายใน ข้อใดระบุข้อกำหนดที่มีผลบังคับในกรณีนี้ได้ถูกต้อง?",
    "options_th": [
      "คำแนะนำผู้ขายมีลำดับเหนือกว่าสำหรับผลิตภัณฑ์ของตน",
      "กรอบสมัครใจกลายเป็นข้อบังคับเพราะมีผู้ใช้อย่างแพร่หลาย",
      "แหล่งทั้งสามมีผลบังคับเท่ากัน",
      "ต้องปฏิบัติตามข้อกำหนดของหน่วยงานกำกับที่ใช้กับองค์กร"
    ],
    "explanation_th": "โจทย์ระบุการมีผลใช้บังคับชัดเจน ผลลัพธ์ตามกรอบสมัครใจและคำแนะนำผู้ขายไม่ได้แทนที่ข้อกำหนดนั้น\n\nA: คำแนะนำผลิตภัณฑ์ไม่ได้มีอำนาจเหนือข้อกำหนดของหน่วยงานกำกับตามโจทย์\nB: ความนิยมไม่ได้สร้างข้อผูกพันที่โจทย์ระบุว่ายังไม่มี\nC: โจทย์แยกข้อกำหนดที่มีผลบังคับออกจากอีกสองแหล่งที่ไม่บังคับ",
    "explanation_detail": {
      "correct": {
        "en": "Applicability is explicitly supplied. Voluntary framework outcomes and a vendor suggestion do not displace that requirement.",
        "th": "โจทย์ระบุการมีผลใช้บังคับชัดเจน ผลลัพธ์ตามกรอบสมัครใจและคำแนะนำผู้ขายไม่ได้แทนที่ข้อกำหนดนั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A product recommendation does not override the stated applicable regulation.",
          "text_th": "คำแนะนำผลิตภัณฑ์ไม่ได้มีอำนาจเหนือข้อกำหนดของหน่วยงานกำกับตามโจทย์"
        },
        {
          "letter": "B",
          "text_en": "Popularity does not itself create the obligation excluded by the scenario.",
          "text_th": "ความนิยมไม่ได้สร้างข้อผูกพันที่โจทย์ระบุว่ายังไม่มี"
        },
        {
          "letter": "C",
          "text_en": "The scenario distinguishes an applicable requirement from two nonbinding sources.",
          "text_th": "โจทย์แยกข้อกำหนดที่มีผลบังคับออกจากอีกสองแหล่งที่ไม่บังคับ"
        }
      ]
    }
  },
  {
    "id": 1501,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which standard specifies requirements for an information security management system (ISMS)?",
    "options": [
      "HTTP",
      "ISO/IEC 27001",
      "IEEE 802.11",
      "HIPAA"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: HTTP is a web communication protocol, not an ISMS requirements standard.\nB. Correct: ISO/IEC 27001 specifies requirements for an information security management system.\nC. Incorrect: IEEE 802.11 concerns wireless LAN technology rather than ISMS requirements.\nD. Incorrect: HIPAA is a U.S. health-information law, not the ISO standard specifying ISMS requirements.",
    "short_explanation_en": "ISO/IEC 27001 specifies requirements for an information security management system.",
    "question_th": "มาตรฐานใดระบุข้อกำหนดระบบบริหารความมั่นคงปลอดภัยสารสนเทศ?",
    "options_th": [
      "โปรโตคอล HTTP",
      "มาตรฐาน ISO/IEC 27001",
      "มาตรฐาน IEEE 802.11",
      "กฎหมาย HIPAA"
    ],
    "explanation_th": "A. ผิด: ใช้สื่อสารเว็บ\nB. ถูก: ระบุข้อกำหนด ISMS\nC. ผิด: เกี่ยวกับเครือข่ายไร้สาย\nD. ผิด: เกี่ยวกับข้อมูลสุขภาพในสหรัฐฯ",
    "explanation_detail": {
      "correct": {
        "en": "ISO/IEC 27001 specifies requirements for an information security management system.",
        "th": "ระบุข้อกำหนด ISMS"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "HTTP is a web communication protocol, not an ISMS requirements standard.",
          "text_th": "ใช้สื่อสารเว็บ"
        },
        {
          "letter": "C",
          "text_en": "IEEE 802.11 concerns wireless LAN technology rather than ISMS requirements.",
          "text_th": "เกี่ยวกับเครือข่ายไร้สาย"
        },
        {
          "letter": "D",
          "text_en": "HIPAA is a U.S. health-information law, not the ISO standard specifying ISMS requirements.",
          "text_th": "เกี่ยวกับข้อมูลสุขภาพในสหรัฐฯ"
        }
      ],
      "exam_tip": {
        "en": "ISO/IEC 27001 specifies requirements for an information security management system.",
        "th": "ISO: ระบุข้อกำหนด ISMS"
      }
    },
    "vocabulary": [
      {
        "en": "HTTP",
        "th": "โปรโตคอล HTTP"
      },
      {
        "en": "ISO/IEC 27001",
        "th": "มาตรฐาน ISO/IEC 27001"
      },
      {
        "en": "IEEE 802.11",
        "th": "มาตรฐาน IEEE 802.11"
      },
      {
        "en": "HIPAA",
        "th": "กฎหมาย HIPAA"
      }
    ]
  },
  {
    "id": 1109,
    "dom": 1,
    "question": "A firewall blocks unauthorized connections. What is its PRIMARY control function?",
    "options": [
      "Detective",
      "Preventive",
      "Recovery",
      "Compensating"
    ],
    "correct_idx": 1,
    "explanation": "A firewall that blocks unauthorized connections acts primarily as a preventive control because it stops disallowed traffic before access occurs.\n- A: Detection identifies or alerts on activity; the stated action is blocking it.\n- C: Recovery restores service after disruption rather than blocking connections.\n- D: A compensating control substitutes for another required control; no such substitution is described.",
    "short_explanation_en": "A firewall that blocks unauthorized connections acts primarily as a preventive control because it stops disallowed traffic before access occurs.",
    "question_th": "ไฟร์วอลล์บล็อกการเชื่อมต่อที่ไม่ได้รับอนุญาต หน้าที่หลักของมาตรการนี้คือข้อใด?",
    "options_th": [
      "ตรวจจับ (Detective)",
      "ป้องกัน (Preventive)",
      "กู้คืน (Recovery)",
      "ชดเชย (Compensating)"
    ],
    "explanation_th": "Firewall ที่บล็อกก่อนเข้าเป็น Preventive\n- A: การตรวจจับระบุหรือแจ้งเตือนกิจกรรม แต่การกระทำในโจทย์คือการบล็อก\n- C: การกู้คืนฟื้นบริการหลังหยุดชะงัก ไม่ใช่บล็อกการเชื่อมต่อ\n- D: มาตรการชดเชยใช้ทดแทนมาตรการหลักที่ใช้ไม่ได้ แต่โจทย์ไม่ได้ระบุการทดแทน",
    "explanation_detail": {
      "correct": {
        "en": "A firewall that blocks unauthorized connections acts primarily as a preventive control because it stops disallowed traffic before access occurs.",
        "th": "Firewall ที่บล็อกก่อนเข้าเป็น Preventive"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Detection identifies or alerts on activity; the stated action is blocking it.",
          "text_th": "การตรวจจับระบุหรือแจ้งเตือนกิจกรรม แต่การกระทำในโจทย์คือการบล็อก"
        },
        {
          "letter": "C",
          "text_en": "Recovery restores service after disruption rather than blocking connections.",
          "text_th": "การกู้คืนฟื้นบริการหลังหยุดชะงัก ไม่ใช่บล็อกการเชื่อมต่อ"
        },
        {
          "letter": "D",
          "text_en": "A compensating control substitutes for another required control; no such substitution is described.",
          "text_th": "มาตรการชดเชยใช้ทดแทนมาตรการหลักที่ใช้ไม่ได้ แต่โจทย์ไม่ได้ระบุการทดแทน"
        }
      ]
    }
  },
  {
    "id": 1279,
    "dom": 1,
    "question": "An organization knows that a critical security patch is available but fails to apply it or implement alternative safeguards without justification. Which responsibility has it most clearly failed to demonstrate?",
    "options": [
      "Accounting",
      "Risk transfer",
      "Due care",
      "Identification"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Accounting concerns recording activity; the stated failure is leaving a known vulnerability without justified protection.\nB. Incorrect: Risk transfer requires an arrangement assigning specified consequences to another party; leaving a patch unapplied is not such an arrangement.\nC. Correct: Due care calls for reasonable protective action. Failing to patch or use alternative safeguards without justification most clearly falls short of that responsibility.\nD. Incorrect: Identification states a claimed identity, such as an account name; it does not address patch management responsibilities.",
    "short_explanation_en": "Due care calls for reasonable protective action. Failing to patch or use alternative safeguards without justification most clearly falls short of that responsibility.",
    "question_th": "องค์กรทราบว่ามีแพตช์ความปลอดภัยที่สำคัญ แต่ไม่ติดตั้งหรือใช้มาตรการป้องกันทดแทนโดยไม่มีเหตุผลอันสมควร องค์กรบกพร่องต่อความรับผิดชอบใดชัดเจนที่สุด?",
    "options_th": [
      "การบันทึกกิจกรรม",
      "การถ่ายโอนความเสี่ยง",
      "การใช้ความระมัดระวังและลงมือป้องกันอย่างเหมาะสม",
      "การระบุตัวตน"
    ],
    "explanation_th": "A. ผิด — Accounting เกี่ยวกับการบันทึกกิจกรรม แต่ความบกพร่องที่ระบุคือการปล่อยช่องโหว่ที่ทราบแล้วไว้โดยไม่มีการป้องกันหรือเหตุผลอันสมควร\nB. ผิด — การถ่ายโอนความเสี่ยงต้องมีข้อตกลงให้บุคคลอื่นรับผลกระทบบางส่วน การไม่ติดตั้งแพตช์ไม่ได้เป็นข้อตกลงเช่นนั้น\nC. ถูก — Due care ต้องอาศัยการปกป้องอย่างสมเหตุสมผล การไม่ติดตั้งแพตช์หรือใช้มาตรการทดแทนโดยไม่มีเหตุผลอันสมควรจึงบกพร่องต่อความรับผิดชอบนี้ชัดที่สุด\nD. ผิด — Identification ระบุตัวตนที่อ้าง เช่น ชื่อบัญชี ไม่ใช่ความรับผิดชอบในการจัดการแพตช์",
    "explanation_detail": {
      "correct": {
        "en": "Due care calls for reasonable protective action. Failing to patch or use alternative safeguards without justification most clearly falls short of that responsibility.",
        "th": "Due care ต้องอาศัยการปกป้องอย่างสมเหตุสมผล การไม่ติดตั้งแพตช์หรือใช้มาตรการทดแทนโดยไม่มีเหตุผลอันสมควรจึงบกพร่องต่อความรับผิดชอบนี้ชัดที่สุด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Accounting concerns recording activity; the stated failure is leaving a known vulnerability without justified protection.",
          "text_th": "Accounting เกี่ยวกับการบันทึกกิจกรรม แต่ความบกพร่องที่ระบุคือการปล่อยช่องโหว่ที่ทราบแล้วไว้โดยไม่มีการป้องกันหรือเหตุผลอันสมควร"
        },
        {
          "letter": "B",
          "text_en": "Risk transfer requires an arrangement assigning specified consequences to another party; leaving a patch unapplied is not such an arrangement.",
          "text_th": "การถ่ายโอนความเสี่ยงต้องมีข้อตกลงให้บุคคลอื่นรับผลกระทบบางส่วน การไม่ติดตั้งแพตช์ไม่ได้เป็นข้อตกลงเช่นนั้น"
        },
        {
          "letter": "D",
          "text_en": "Identification states a claimed identity, such as an account name; it does not address patch management responsibilities.",
          "text_th": "Identification ระบุตัวตนที่อ้าง เช่น ชื่อบัญชี ไม่ใช่ความรับผิดชอบในการจัดการแพตช์"
        }
      ],
      "exam_tip": {
        "en": "Assess reasonableness in context: a justified alternative safeguard differs from simply ignoring a known vulnerability.",
        "th": "พิจารณาความสมเหตุสมผลตามบริบท การใช้มาตรการทดแทนที่มีเหตุผลรองรับต่างจากการเพิกเฉยต่อช่องโหว่ที่ทราบแล้ว"
      }
    }
  },
  {
    "id": 1502,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A low-cost control reduces a major risk to an acceptable level without stopping a critical service. Which treatment is BEST supported?",
    "options": [
      "Avoid the activity entirely",
      "Transfer all responsibility to users",
      "Mitigate the risk",
      "Accept the original risk unchanged"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Avoidance would stop the activity, whereas the stated approach keeps the critical service running.\nB. Incorrect: Assigning all responsibility to users is not the described control-based risk reduction.\nC. Correct: A control that lowers risk to an acceptable level while preserving the activity supports risk mitigation.\nD. Incorrect: Accepting the original risk unchanged does not describe the reduction produced by the new control.",
    "short_explanation_en": "A control that lowers risk to an acceptable level while preserving the activity supports risk mitigation.",
    "question_th": "มาตรการต้นทุนต่ำลดความเสี่ยงสำคัญสู่ระดับยอมรับได้โดยไม่หยุดบริการสำคัญ วิธีจัดการใดเหมาะที่สุด?",
    "options_th": [
      "เลิกกิจกรรมทั้งหมด",
      "โอนความรับผิดชอบทั้งหมดให้ผู้ใช้",
      "ลดความเสี่ยง",
      "ยอมรับความเสี่ยงเดิมโดยไม่เปลี่ยน"
    ],
    "explanation_th": "A. ผิด: หยุดบริการโดยไม่จำเป็น\nB. ผิด: ไม่ใช่การจัดการที่รองรับด้วยโจทย์\nC. ถูก: ลดความเสี่ยงโดยรักษาบริการ\nD. ผิด: ไม่ใช้มาตรการที่เหมาะสม",
    "explanation_detail": {
      "correct": {
        "en": "A control that lowers risk to an acceptable level while preserving the activity supports risk mitigation.",
        "th": "ลดความเสี่ยงโดยรักษาบริการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Avoidance would stop the activity, whereas the stated approach keeps the critical service running.",
          "text_th": "หยุดบริการโดยไม่จำเป็น"
        },
        {
          "letter": "B",
          "text_en": "Assigning all responsibility to users is not the described control-based risk reduction.",
          "text_th": "ไม่ใช่การจัดการที่รองรับด้วยโจทย์"
        },
        {
          "letter": "D",
          "text_en": "Accepting the original risk unchanged does not describe the reduction produced by the new control.",
          "text_th": "ไม่ใช้มาตรการที่เหมาะสม"
        }
      ],
      "exam_tip": {
        "en": "A control that lowers risk to an acceptable level while preserving the activity supports risk mitigation.",
        "th": "Risk treatment selection: ลดความเสี่ยงโดยรักษาบริการ"
      }
    },
    "vocabulary": [
      {
        "en": "Avoid the activity entirely",
        "th": "เลิกกิจกรรมทั้งหมด"
      },
      {
        "en": "Transfer all responsibility to users",
        "th": "โอนความรับผิดชอบทั้งหมดให้ผู้ใช้"
      },
      {
        "en": "Mitigate the risk",
        "th": "ลดความเสี่ยง"
      },
      {
        "en": "Accept the original risk unchanged",
        "th": "ยอมรับความเสี่ยงเดิมโดยไม่เปลี่ยน"
      }
    ]
  },
  {
    "id": 1058,
    "dom": 1,
    "question": "A records room already has a functioning door lock. A new sensor records after-hours entry and sends an alert to the duty officer, but it does not block the door or change access rights. What is the new sensor's primary security function in this use?",
    "options": [
      "Detective",
      "Preventive",
      "Corrective",
      "Directive"
    ],
    "correct_idx": 0,
    "explanation": "The specified purpose is discovering and reporting entry. The separate lock performs the described access prevention.\n\nB: The sensor does not block entry or change permission in this scenario.\nC: The sensor reports an event rather than restoring a damaged state.\nD: The sensor detects activity rather than instructing people how to behave.",
    "short_explanation_en": "The specified purpose is discovering and reporting entry. The separate lock performs the described access prevention.",
    "question_th": "ห้องเก็บระเบียนมีระบบล็อกประตูที่ทำงานได้อยู่แล้ว เซนเซอร์ใหม่บันทึกการเข้าหลังเวลางานและแจ้งเจ้าหน้าที่เวร แต่ไม่ได้ขวางประตูหรือเปลี่ยนสิทธิ์เข้าถึง หน้าที่ความปลอดภัยหลักของเซนเซอร์ในการใช้นี้คืออะไร?",
    "options_th": [
      "การตรวจจับ (Detective)",
      "การป้องกัน (Preventive)",
      "การแก้ไขฟื้นสภาพ (Corrective)",
      "การชี้นำพฤติกรรม (Directive)"
    ],
    "explanation_th": "หน้าที่ที่ระบุคือค้นพบและรายงานการเข้า ส่วนล็อกที่แยกต่างหากทำหน้าที่ป้องกันการเข้าถึงตามโจทย์\n\nB: เซนเซอร์ไม่ได้ขวางการเข้าหรือเปลี่ยนสิทธิ์ในสถานการณ์นี้\nC: เซนเซอร์รายงานเหตุการณ์ ไม่ได้ฟื้นสภาพที่เสียหาย\nD: เซนเซอร์ตรวจพบกิจกรรม ไม่ได้สั่งแนวทางปฏิบัติให้บุคคล",
    "explanation_detail": {
      "correct": {
        "en": "The specified purpose is discovering and reporting entry. The separate lock performs the described access prevention.",
        "th": "หน้าที่ที่ระบุคือค้นพบและรายงานการเข้า ส่วนล็อกที่แยกต่างหากทำหน้าที่ป้องกันการเข้าถึงตามโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The sensor does not block entry or change permission in this scenario.",
          "text_th": "เซนเซอร์ไม่ได้ขวางการเข้าหรือเปลี่ยนสิทธิ์ในสถานการณ์นี้"
        },
        {
          "letter": "C",
          "text_en": "The sensor reports an event rather than restoring a damaged state.",
          "text_th": "เซนเซอร์รายงานเหตุการณ์ ไม่ได้ฟื้นสภาพที่เสียหาย"
        },
        {
          "letter": "D",
          "text_en": "The sensor detects activity rather than instructing people how to behave.",
          "text_th": "เซนเซอร์ตรวจพบกิจกรรม ไม่ได้สั่งแนวทางปฏิบัติให้บุคคล"
        }
      ]
    }
  },
  {
    "id": 1087,
    "dom": 1,
    "question": "Which measure BEST helps verify a downloaded file has not changed?",
    "options": [
      "Hash comparison",
      "Data backup",
      "Load balancing",
      "Physical lock"
    ],
    "correct_idx": 0,
    "explanation": "Comparing a downloaded file's hash with a trusted reference hash helps detect changes to the file. The reference itself must be trustworthy.\n- B: A backup provides a recovery copy but does not itself verify the downloaded file.\n- C: Load balancing distributes workloads rather than detecting file changes.\n- D: A physical lock restricts physical access rather than verifying file content.",
    "short_explanation_en": "Comparing a downloaded file's hash with a trusted reference hash helps detect changes to the file. The reference itself must be trustworthy.",
    "question_th": "มาตรการใดช่วยตรวจสอบได้ดีที่สุดว่าไฟล์ที่ดาวน์โหลดมาไม่มีการเปลี่ยนแปลง?",
    "options_th": [
      "การเปรียบเทียบค่าแฮช (Hash comparison)",
      "การสำรองข้อมูล",
      "การกระจายภาระงาน (Load balancing)",
      "กุญแจล็อกทางกายภาพ"
    ],
    "explanation_th": "เปรียบเทียบ Hash ช่วยตรวจจับการเปลี่ยนแปลงของไฟล์\n- B: ข้อมูลสำรองช่วยกู้คืนข้อมูล แต่ไม่ได้ตรวจสอบไฟล์ที่ดาวน์โหลดมาโดยตัวมันเอง\n- C: Load balancing กระจายภาระงาน ไม่ได้ตรวจจับการเปลี่ยนแปลงไฟล์\n- D: กุญแจล็อกจำกัดการเข้าถึงทางกายภาพ ไม่ได้ตรวจสอบเนื้อหาไฟล์",
    "explanation_detail": {
      "correct": {
        "en": "Comparing a downloaded file's hash with a trusted reference hash helps detect changes to the file. The reference itself must be trustworthy.",
        "th": "เปรียบเทียบ Hash ช่วยตรวจจับการเปลี่ยนแปลงของไฟล์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A backup provides a recovery copy but does not itself verify the downloaded file.",
          "text_th": "ข้อมูลสำรองช่วยกู้คืนข้อมูล แต่ไม่ได้ตรวจสอบไฟล์ที่ดาวน์โหลดมาโดยตัวมันเอง"
        },
        {
          "letter": "C",
          "text_en": "Load balancing distributes workloads rather than detecting file changes.",
          "text_th": "Load balancing กระจายภาระงาน ไม่ได้ตรวจจับการเปลี่ยนแปลงไฟล์"
        },
        {
          "letter": "D",
          "text_en": "A physical lock restricts physical access rather than verifying file content.",
          "text_th": "กุญแจล็อกจำกัดการเข้าถึงทางกายภาพ ไม่ได้ตรวจสอบเนื้อหาไฟล์"
        }
      ]
    }
  },
  {
    "id": 1503,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which control restricts entry into a server room using a locked door?",
    "options": [
      "Physical control",
      "Risk transfer",
      "Technical data control",
      "Administrative policy"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A locked room door is a physical barrier restricting entry to a facility.\nB. Incorrect: Risk transfer shifts specified consequences or responsibilities and does not describe a door barrier.\nC. Incorrect: Technical data controls operate on systems or information rather than the physical entry described.\nD. Incorrect: A written policy can govern entry, but the locked door itself is a physical control.",
    "short_explanation_en": "A locked room door is a physical barrier restricting entry to a facility.",
    "question_th": "มาตรการใดจำกัดการเข้าห้องเซิร์ฟเวอร์ด้วยประตูล็อก?",
    "options_th": [
      "มาตรการทางกายภาพ",
      "การถ่ายโอนความเสี่ยง",
      "มาตรการทางเทคนิคกับข้อมูล",
      "นโยบายทางการบริหาร"
    ],
    "explanation_th": "A. ถูก: จำกัดการเข้าถึงสถานที่\nB. ผิด: ไม่ใช่การจำกัดทางเข้า\nC. ผิด: ควบคุมระบบหรือข้อมูล\nD. ผิด: กำหนดกฎ ไม่ใช่ตัวประตู",
    "explanation_detail": {
      "correct": {
        "en": "A locked room door is a physical barrier restricting entry to a facility.",
        "th": "จำกัดการเข้าถึงสถานที่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk transfer shifts specified consequences or responsibilities and does not describe a door barrier.",
          "text_th": "ไม่ใช่การจำกัดทางเข้า"
        },
        {
          "letter": "C",
          "text_en": "Technical data controls operate on systems or information rather than the physical entry described.",
          "text_th": "ควบคุมระบบหรือข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "A written policy can govern entry, but the locked door itself is a physical control.",
          "text_th": "กำหนดกฎ ไม่ใช่ตัวประตู"
        }
      ],
      "exam_tip": {
        "en": "A locked room door is a physical barrier restricting entry to a facility.",
        "th": "Physical controls: จำกัดการเข้าถึงสถานที่"
      }
    },
    "vocabulary": [
      {
        "en": "Physical control",
        "th": "มาตรการทางกายภาพ"
      },
      {
        "en": "Risk transfer",
        "th": "การถ่ายโอนความเสี่ยง"
      },
      {
        "en": "Technical data control",
        "th": "มาตรการทางเทคนิคกับข้อมูล"
      },
      {
        "en": "Administrative policy",
        "th": "นโยบายทางการบริหาร"
      }
    ]
  },
  {
    "id": 604,
    "dom": 1,
    "question": "Management posts a mandatory notice on all server room entry doors stating: 'NOTICE: Tailgating is strictly prohibited. Every employee must badge in individually, and all external visitors must be escorted by authorized IT staff at all times.' Which functional control type is illustrated by this posted notice?",
    "options": [
      "Directive control",
      "Compensating control",
      "Detective control",
      "Corrective control"
    ],
    "correct_idx": 0,
    "explanation": "A Directive control specifies, guides, or mandates specific employee behaviors and actions to ensure compliance with organizational security policies and standards. Signs instructing employees on required procedures (such as no tailgating and escorting visitors) are classic examples of directive controls. Compensating controls serve as alternative mechanisms when primary safeguards cannot be deployed. Detective controls discover and log violations. Corrective controls remediate consequences after an event.",
    "short_explanation_en": "A directive control guides behavior and mandates compliance with specified security procedures and policies.",
    "question_th": "ผู้บริหารติดประกาศบังคับไว้ที่ประตูทางเข้าห้องเซิร์ฟเวอร์ทุกบานว่า: 'ประกาศ: ห้ามเดินตามหลังโดยไม่แตะบัตร (Tailgating) อย่างเด็ดขาด พนักงานทุกคนต้องแตะบัตรเข้าออกรายบุคคล และผู้มาติดต่อภายนอกต้องมีเจ้าหน้าที่ไอทีติดตามตลอดเวลา' ป้ายประกาศนี้เป็นตัวอย่างของการควบคุมเชิงฟังก์ชันประเภทใด?",
    "options_th": [
      "การควบคุมเชิงสั่งการ (Directive control)",
      "การควบคุมเชิงชดเชย (Compensating control)",
      "การควบคุมเชิงตรวจจับ (Detective control)",
      "การควบคุมเชิงแก้ไข (Corrective control)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Directive Control (การควบคุมเชิงสั่งการ) คือการกำหนดแนวทาง ชี้แนะ หรือออกคำสั่งบังคับพฤติกรรมของบุคลากรให้ปฏิบัติตามนโยบายความมั่นคงปลอดภัย เช่น ป้ายประกาศกฎระเบียบ ข้อปฏิบัติ หรือข้อบังคับของบริษัท\n- ข้อ B ไม่ถูกต้อง: Compensating control คือมาตรการทดแทนเมื่อไม่สามารถติดตั้งมาตรการหลักได้\n- ข้อ C ไม่ถูกต้อง: Detective control คือการตรวจสอบ เช่น มีกล้องวงจรปิดคอยดูว่ามีใครแอบเดินตามหรือไม่\n- ข้อ D ไม่ถูกต้อง: Corrective control คือการแก้ไขหลังเกิดเหตุ เช่น การลงโทษทางวินัยหรือการยกเลิกบัตร",
    "explanation_detail": {
      "correct": {
        "en": "A Directive control specifies, guides, or mandates specific employee behaviors and actions to ensure compliance with organizational security policies and standards. Signs instructing employees on required procedures (such as no tailgating and escorting visitors) are classic examples of directive controls.",
        "th": "Directive Control (การควบคุมเชิงสั่งการ) คือการกำหนดแนวทาง ชี้แนะ หรือออกคำสั่งบังคับพฤติกรรมของบุคลากรให้ปฏิบัติตามนโยบายความมั่นคงปลอดภัย เช่น ป้ายประกาศกฎระเบียบ ข้อปฏิบัติ หรือข้อบังคับของบริษัท"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Compensating controls serve as alternative mechanisms when primary safeguards cannot be deployed.",
          "text_th": "Compensating control คือมาตรการทดแทนเมื่อไม่สามารถติดตั้งมาตรการหลักได้"
        },
        {
          "letter": "C",
          "text_en": "Detective controls discover and log violations rather than commanding behavior.",
          "text_th": "Detective control คือการตรวจสอบ เช่น มีกล้องวงจรปิดคอยดูว่ามีใครแอบเดินตามหรือไม่"
        },
        {
          "letter": "D",
          "text_en": "Corrective controls remediate consequences and repair damage after an event.",
          "text_th": "Corrective control คือการแก้ไขหลังเกิดเหตุ เช่น การลงโทษทางวินัยหรือการยกเลิกบัตร"
        }
      ]
    }
  },
  {
    "id": 1089,
    "dom": 1,
    "question": "Which action MOST directly improves availability during a single server failure?",
    "options": [
      "Redundant server",
      "Stronger password",
      "Data classification",
      "Screen privacy filter"
    ],
    "correct_idx": 0,
    "explanation": "A redundant server can take over service when one server fails, reducing a single point of failure when failover is properly configured and tested.\n- B: A stronger password reduces credential attacks but does not replace a failed server.\n- C: Data classification identifies protection needs but provides no failover capacity.\n- D: A screen privacy filter reduces visual disclosure rather than server downtime.",
    "short_explanation_en": "A redundant server can take over service when one server fails, reducing a single point of failure when failover is properly configured and tested.",
    "question_th": "การดำเนินการใดช่วยเพิ่มความพร้อมใช้งานโดยตรงมากที่สุดเมื่อเซิร์ฟเวอร์หนึ่งเครื่องขัดข้อง?",
    "options_th": [
      "เซิร์ฟเวอร์สำรอง",
      "รหัสผ่านที่รัดกุมขึ้น",
      "การจัดประเภทข้อมูล",
      "แผ่นกรองหน้าจอเพื่อความเป็นส่วนตัว"
    ],
    "explanation_th": "ระบบสำรองช่วยลด Single Point of Failure\n- B: รหัสผ่านที่รัดกุมลดการโจมตีบัญชี แต่ไม่สามารถทดแทนเซิร์ฟเวอร์ที่เสียได้\n- C: การจัดประเภทข้อมูลระบุความต้องการในการปกป้อง แต่ไม่ได้เพิ่มระบบสำรอง\n- D: แผ่นกรองหน้าจอลดการมองเห็นข้อมูลจากด้านข้าง ไม่ได้ลดเวลาที่เซิร์ฟเวอร์หยุดทำงาน",
    "explanation_detail": {
      "correct": {
        "en": "A redundant server can take over service when one server fails, reducing a single point of failure when failover is properly configured and tested.",
        "th": "ระบบสำรองช่วยลด Single Point of Failure"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A stronger password reduces credential attacks but does not replace a failed server.",
          "text_th": "รหัสผ่านที่รัดกุมลดการโจมตีบัญชี แต่ไม่สามารถทดแทนเซิร์ฟเวอร์ที่เสียได้"
        },
        {
          "letter": "C",
          "text_en": "Data classification identifies protection needs but provides no failover capacity.",
          "text_th": "การจัดประเภทข้อมูลระบุความต้องการในการปกป้อง แต่ไม่ได้เพิ่มระบบสำรอง"
        },
        {
          "letter": "D",
          "text_en": "A screen privacy filter reduces visual disclosure rather than server downtime.",
          "text_th": "แผ่นกรองหน้าจอลดการมองเห็นข้อมูลจากด้านข้าง ไม่ได้ลดเวลาที่เซิร์ฟเวอร์หยุดทำงาน"
        }
      ]
    }
  },
  {
    "id": 1504,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A review identifies inadequate protection of sensitive records. Management has approved a reasonable corrective action. What BEST demonstrates due care now?",
    "options": [
      "Assume approval alone removes the risk",
      "Hide the findings",
      "Implement the approved safeguards and verify their operation",
      "Repeat the review indefinitely without action"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Approval alone does not implement the corrective protection.\nB. Incorrect: Hiding findings prevents accountable corrective action.\nC. Correct: Implement and verify the approved reasonable safeguards: due care requires appropriate protective action, not merely an approval or assessment.\nD. Incorrect: Repeated assessment without implementing approved protection does not demonstrate the required corrective action now.",
    "short_explanation_en": "Implement and verify the approved reasonable safeguards: due care requires appropriate protective action, not merely an approval or assessment.",
    "question_th": "การตรวจสอบพบการป้องกันข้อมูลสำคัญไม่เพียงพอ ผู้บริหารอนุมัติการแก้ไขที่สมเหตุสมผลแล้ว การกระทำใดแสดง due care ได้ดีที่สุดในตอนนี้?",
    "options_th": [
      "ถือว่าการอนุมัติอย่างเดียวกำจัดความเสี่ยง",
      "ซ่อนผลตรวจ",
      "ใช้มาตรการที่อนุมัติและตรวจการทำงาน",
      "ตรวจซ้ำไม่สิ้นสุดโดยไม่ลงมือ"
    ],
    "explanation_th": "A. ผิด: ยังไม่ได้ใช้มาตรการจริง\nB. ผิด: ขัดความรับผิดชอบ\nC. ถูก: ลงมือป้องกันอย่างเหมาะสมและยืนยันผล\nD. ผิด: การตรวจอย่างเดียวไม่แก้ปัญหาที่ทราบ",
    "explanation_detail": {
      "correct": {
        "en": "Implement and verify the approved reasonable safeguards: due care requires appropriate protective action, not merely an approval or assessment.",
        "th": "ลงมือป้องกันอย่างเหมาะสมและยืนยันผล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Approval alone does not implement the corrective protection.",
          "text_th": "ยังไม่ได้ใช้มาตรการจริง"
        },
        {
          "letter": "B",
          "text_en": "Hiding findings prevents accountable corrective action.",
          "text_th": "ขัดความรับผิดชอบ"
        },
        {
          "letter": "D",
          "text_en": "Repeated assessment without implementing approved protection does not demonstrate the required corrective action now.",
          "text_th": "การตรวจอย่างเดียวไม่แก้ปัญหาที่ทราบ"
        }
      ],
      "exam_tip": {
        "en": "Implement and verify the approved reasonable safeguards: due care requires appropriate protective action, not merely an approval or assessment.",
        "th": "Due care and due diligence: ลงมือป้องกันอย่างเหมาะสมและยืนยันผล"
      }
    },
    "vocabulary": [
      {
        "en": "Assume approval alone removes the risk",
        "th": "ถือว่าการอนุมัติอย่างเดียวกำจัดความเสี่ยง"
      },
      {
        "en": "Hide the findings",
        "th": "ซ่อนผลตรวจ"
      },
      {
        "en": "Implement the approved safeguards and verify their operation",
        "th": "ใช้มาตรการที่อนุมัติและตรวจการทำงาน"
      },
      {
        "en": "Repeat the review indefinitely without action",
        "th": "ตรวจซ้ำไม่สิ้นสุดโดยไม่ลงมือ"
      }
    ]
  },
  {
    "id": 1285,
    "dom": 1,
    "question": "A security manager investigates a known threat and then implements reasonable safeguards to protect organizational assets. Which statement best characterizes the primary emphasis of these actions?",
    "options": [
      "Both actions represent accounting.",
      "Investigation is due care, and implementation is due diligence.",
      "Both actions represent risk acceptance.",
      "Investigation is due diligence, and implementation is due care."
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Accounting concerns activity records; neither threat investigation nor safeguard deployment is best described by that AAA function.\nB. Incorrect: This reverses the usual emphasis: investigation supports informed decisions through diligence, while reasonable protective action demonstrates care. The concepts overlap.\nC. Incorrect: Risk acceptance is a decision to retain a risk; investigating a threat and implementing safeguards instead describes evaluation and protective action.\nD. Correct: Investigation is best characterized as due diligence, and reasonable safeguard implementation as due care; these are complementary responsibilities rather than mutually exclusive categories.",
    "short_explanation_en": "Investigation is best characterized as due diligence, and reasonable safeguard implementation as due care; these are complementary responsibilities rather than mutually exclusive categories.",
    "question_th": "ผู้จัดการด้านความปลอดภัยตรวจสอบภัยคุกคามที่ทราบแล้ว จากนั้นนำมาตรการป้องกันที่สมเหตุสมผลมาใช้เพื่อปกป้องทรัพย์สินขององค์กร ข้อใดอธิบายจุดเน้นหลักของการกระทำแต่ละอย่างได้เหมาะสมที่สุด?",
    "options_th": [
      "ทั้งสองการกระทำคือการบันทึกกิจกรรม",
      "การตรวจสอบคือ Due Care และการนำมาตรการมาใช้คือ Due Diligence",
      "ทั้งสองการกระทำคือการยอมรับความเสี่ยง",
      "การตรวจสอบคือ Due Diligence และการนำมาตรการมาใช้คือ Due Care"
    ],
    "explanation_th": "A. ผิด — Accounting เกี่ยวกับบันทึกกิจกรรม การตรวจสอบภัยคุกคามและนำมาตรการมาใช้ไม่ตรงกับหน้าที่ AAA นี้มากที่สุด\nB. ผิด — ตัวเลือกนี้สลับจุดเน้นโดยทั่วไป การตรวจสอบเพื่อให้ตัดสินใจอย่างมีข้อมูลตรงกับ diligence ส่วนการปกป้องอย่างสมเหตุสมผลแสดงถึง care ทั้งสองแนวคิดเกี่ยวข้องกันได้\nC. ผิด — การยอมรับความเสี่ยงคือการตัดสินใจคงความเสี่ยงไว้ แต่โจทย์กล่าวถึงการประเมินภัยคุกคามและลงมือป้องกัน\nD. ถูก — การตรวจสอบตรงกับ due diligence มากที่สุด ส่วนการนำมาตรการที่สมเหตุสมผลมาใช้ตรงกับ due care ทั้งสองเป็นความรับผิดชอบที่สนับสนุนกัน ไม่ใช่หมวดที่แยกขาดจากกัน",
    "explanation_detail": {
      "correct": {
        "en": "Investigation is best characterized as due diligence, and reasonable safeguard implementation as due care; these are complementary responsibilities rather than mutually exclusive categories.",
        "th": "การตรวจสอบตรงกับ due diligence มากที่สุด ส่วนการนำมาตรการที่สมเหตุสมผลมาใช้ตรงกับ due care ทั้งสองเป็นความรับผิดชอบที่สนับสนุนกัน ไม่ใช่หมวดที่แยกขาดจากกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Accounting concerns activity records; neither threat investigation nor safeguard deployment is best described by that AAA function.",
          "text_th": "Accounting เกี่ยวกับบันทึกกิจกรรม การตรวจสอบภัยคุกคามและนำมาตรการมาใช้ไม่ตรงกับหน้าที่ AAA นี้มากที่สุด"
        },
        {
          "letter": "B",
          "text_en": "This reverses the usual emphasis: investigation supports informed decisions through diligence, while reasonable protective action demonstrates care. The concepts overlap.",
          "text_th": "ตัวเลือกนี้สลับจุดเน้นโดยทั่วไป การตรวจสอบเพื่อให้ตัดสินใจอย่างมีข้อมูลตรงกับ diligence ส่วนการปกป้องอย่างสมเหตุสมผลแสดงถึง care ทั้งสองแนวคิดเกี่ยวข้องกันได้"
        },
        {
          "letter": "C",
          "text_en": "Risk acceptance is a decision to retain a risk; investigating a threat and implementing safeguards instead describes evaluation and protective action.",
          "text_th": "การยอมรับความเสี่ยงคือการตัดสินใจคงความเสี่ยงไว้ แต่โจทย์กล่าวถึงการประเมินภัยคุกคามและลงมือป้องกัน"
        }
      ],
      "exam_tip": {
        "en": "Use the action emphasized to select the best answer, while remembering that investigation, implementation, and ongoing review can support both responsibilities.",
        "th": "ใช้การกระทำที่โจทย์เน้นเพื่อเลือกคำตอบที่ดีที่สุด และจำไว้ว่าการตรวจสอบ ลงมือทำ และทบทวนต่อเนื่องช่วยสนับสนุนความรับผิดชอบทั้งสองด้านได้"
      }
    }
  },
  {
    "id": 1063,
    "dom": 1,
    "question": "A consultant is assigned to assess a safety-critical control system using a specialized method they have never applied. The engagement permits raising capability limits and bringing in a qualified specialist. Which response best provides competent service to the client?",
    "options": [
      "Complete the assessment alone using the familiar enterprise checklist",
      "Disclose the capability limit and arrange qualified support before making the assessment",
      "Present the assessment as expert work after reading a short summary",
      "Decline the whole engagement without discussing the permitted specialist support"
    ],
    "correct_idx": 1,
    "explanation": "Competent service includes recognizing limits and obtaining suitable expertise within the engagement. This protects the client without pretending expertise or abandoning the work.\n\nA: Familiarity with a different checklist does not establish competence in the required specialized method.\nC: Reading a summary does not substantiate the expert capability being claimed.\nD: The scenario provides a route to competent delivery; immediate withdrawal ignores that available option.",
    "short_explanation_en": "Competent service includes recognizing limits and obtaining suitable expertise within the engagement. This protects the client without pretending expertise or abandoning the work.",
    "question_th": "ที่ปรึกษาได้รับมอบหมายให้ประเมินระบบควบคุมที่สำคัญต่อความปลอดภัยโดยใช้วิธีเฉพาะที่ตนไม่เคยใช้ ขอบเขตงานอนุญาตให้แจ้งข้อจำกัดความสามารถและขอผู้เชี่ยวชาญที่มีคุณสมบัติมาร่วม การตอบสนองใดให้บริการที่มีความสามารถแก่ลูกค้าได้ดีที่สุด?",
    "options_th": [
      "ประเมินคนเดียวโดยใช้รายการตรวจองค์กรที่คุ้นเคย",
      "เปิดเผยข้อจำกัดและจัดหาผู้มีคุณสมบัติมาสนับสนุนก่อนประเมิน",
      "นำเสนอว่าเป็นงานผู้เชี่ยวชาญหลังอ่านบทสรุปสั้น ๆ",
      "ปฏิเสธงานทั้งหมดโดยไม่หารือเรื่องผู้เชี่ยวชาญที่ขอได้"
    ],
    "explanation_th": "บริการที่มีความสามารถรวมถึงการรู้ขีดจำกัดและขอความเชี่ยวชาญที่เหมาะสมภายในงานที่ตกลง ช่วยปกป้องลูกค้าโดยไม่แสร้งว่าชำนาญหรือทิ้งงาน\n\nA: ความคุ้นเคยกับรายการตรวจอีกแบบไม่ได้ยืนยันความสามารถในวิธีเฉพาะที่ต้องใช้\nC: การอ่านบทสรุปไม่ได้รองรับความสามารถระดับผู้เชี่ยวชาญที่อ้าง\nD: โจทย์มีทางส่งมอบงานอย่างมีความสามารถ การถอนตัวทันทีละเลยทางเลือกที่มี",
    "explanation_detail": {
      "correct": {
        "en": "Competent service includes recognizing limits and obtaining suitable expertise within the engagement. This protects the client without pretending expertise or abandoning the work.",
        "th": "บริการที่มีความสามารถรวมถึงการรู้ขีดจำกัดและขอความเชี่ยวชาญที่เหมาะสมภายในงานที่ตกลง ช่วยปกป้องลูกค้าโดยไม่แสร้งว่าชำนาญหรือทิ้งงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Familiarity with a different checklist does not establish competence in the required specialized method.",
          "text_th": "ความคุ้นเคยกับรายการตรวจอีกแบบไม่ได้ยืนยันความสามารถในวิธีเฉพาะที่ต้องใช้"
        },
        {
          "letter": "C",
          "text_en": "Reading a summary does not substantiate the expert capability being claimed.",
          "text_th": "การอ่านบทสรุปไม่ได้รองรับความสามารถระดับผู้เชี่ยวชาญที่อ้าง"
        },
        {
          "letter": "D",
          "text_en": "The scenario provides a route to competent delivery; immediate withdrawal ignores that available option.",
          "text_th": "โจทย์มีทางส่งมอบงานอย่างมีความสามารถ การถอนตัวทันทีละเลยทางเลือกที่มี"
        }
      ]
    }
  },
  {
    "id": 1505,
    "dom": 1,
    "difficulty": "medium",
    "question": "A company uses a written access policy, a locked server room and account permissions. What does this combination demonstrate?",
    "options": [
      "Multiple complementary control categories",
      "Only physical controls",
      "Risk elimination",
      "Only technical controls"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Policy, a locked room and account permissions combine administrative, physical and technical controls that can complement one another.\nB. Incorrect: The written policy and account permissions are not physical barriers.\nC. Incorrect: Layering controls can reduce risk but does not guarantee its elimination.\nD. Incorrect: The policy and locked room show that the combination is not solely technical.",
    "short_explanation_en": "Policy, a locked room and account permissions combine administrative, physical and technical controls that can complement one another.",
    "question_th": "บริษัทใช้นโยบายการเข้าถึง ห้องเซิร์ฟเวอร์ล็อก และสิทธิ์บัญชี การรวมกันนี้แสดงถึงอะไร?",
    "options_th": [
      "มาตรการหลายประเภทที่เสริมกัน",
      "มาตรการกายภาพเท่านั้น",
      "การกำจัดความเสี่ยงทั้งหมด",
      "มาตรการทางเทคนิคเท่านั้น"
    ],
    "explanation_th": "A. ถูก: ผสานการบริหาร กายภาพ และเทคนิค\nB. ผิด: มีสิทธิ์บัญชีและนโยบายด้วย\nC. ผิด: ยังอาจมีความเสี่ยงเหลือ\nD. ผิด: มีนโยบายและประตูด้วย",
    "explanation_detail": {
      "correct": {
        "en": "Policy, a locked room and account permissions combine administrative, physical and technical controls that can complement one another.",
        "th": "ผสานการบริหาร กายภาพ และเทคนิค"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The written policy and account permissions are not physical barriers.",
          "text_th": "มีสิทธิ์บัญชีและนโยบายด้วย"
        },
        {
          "letter": "C",
          "text_en": "Layering controls can reduce risk but does not guarantee its elimination.",
          "text_th": "ยังอาจมีความเสี่ยงเหลือ"
        },
        {
          "letter": "D",
          "text_en": "The policy and locked room show that the combination is not solely technical.",
          "text_th": "มีนโยบายและประตูด้วย"
        }
      ],
      "exam_tip": {
        "en": "Policy, a locked room and account permissions combine administrative, physical and technical controls that can complement one another.",
        "th": "Layered controls: ผสานการบริหาร กายภาพ และเทคนิค"
      }
    },
    "vocabulary": [
      {
        "en": "Multiple complementary control categories",
        "th": "มาตรการหลายประเภทที่เสริมกัน"
      },
      {
        "en": "Only physical controls",
        "th": "มาตรการกายภาพเท่านั้น"
      },
      {
        "en": "Risk elimination",
        "th": "การกำจัดความเสี่ยงทั้งหมด"
      },
      {
        "en": "Only technical controls",
        "th": "มาตรการทางเทคนิคเท่านั้น"
      }
    ]
  },
  {
    "id": 1127,
    "dom": 1,
    "question": "A consultant accepts work requiring expertise they do not possess and hides the limitation. What is the BEST ethical response?",
    "options": [
      "Disclose limitations and seek qualified assistance",
      "Pretend to be qualified",
      "Delete project records",
      "Ignore the client’s risk"
    ],
    "correct_idx": 0,
    "explanation": "Competent and diligent service requires acknowledging limitations and obtaining qualified help rather than concealing a lack of expertise.\n- B: Pretending to be qualified is dishonest and exposes the client to avoidable risk.\n- C: Deleting records conceals information rather than addressing the competence gap.\n- D: Ignoring the client's risk conflicts with diligent and competent service.",
    "short_explanation_en": "Competent and diligent service requires acknowledging limitations and obtaining qualified help rather than concealing a lack of expertise.",
    "question_th": "ที่ปรึกษารับงานที่ต้องใช้ความเชี่ยวชาญซึ่งตนไม่มีและปกปิดข้อจำกัดนั้น การตอบสนองทางจริยธรรมที่ดีที่สุดคืออะไร?",
    "options_th": [
      "เปิดเผยข้อจำกัดและขอความช่วยเหลือจากผู้มีคุณสมบัติเหมาะสม",
      "แสร้งว่ามีคุณสมบัติครบ",
      "ลบบันทึกโครงการ",
      "เพิกเฉยต่อความเสี่ยงของลูกค้า"
    ],
    "explanation_th": "การให้บริการอย่างมีความสามารถและขยันรอบคอบต้องยอมรับข้อจำกัดของตน\n- B: การแสร้งว่ามีคุณสมบัติเป็นความไม่ซื่อสัตย์และเพิ่มความเสี่ยงที่หลีกเลี่ยงได้ให้ลูกค้า\n- C: การลบบันทึกเป็นการปกปิดข้อมูล ไม่ได้แก้ข้อจำกัดด้านความสามารถ\n- D: การเพิกเฉยต่อความเสี่ยงลูกค้าขัดกับการให้บริการอย่างรอบคอบและมีความสามารถ",
    "explanation_detail": {
      "correct": {
        "en": "Competent and diligent service requires acknowledging limitations and obtaining qualified help rather than concealing a lack of expertise.",
        "th": "การให้บริการอย่างมีความสามารถและขยันรอบคอบต้องยอมรับข้อจำกัดของตน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Pretending to be qualified is dishonest and exposes the client to avoidable risk.",
          "text_th": "การแสร้งว่ามีคุณสมบัติเป็นความไม่ซื่อสัตย์และเพิ่มความเสี่ยงที่หลีกเลี่ยงได้ให้ลูกค้า"
        },
        {
          "letter": "C",
          "text_en": "Deleting records conceals information rather than addressing the competence gap.",
          "text_th": "การลบบันทึกเป็นการปกปิดข้อมูล ไม่ได้แก้ข้อจำกัดด้านความสามารถ"
        },
        {
          "letter": "D",
          "text_en": "Ignoring the client's risk conflicts with diligent and competent service.",
          "text_th": "การเพิกเฉยต่อความเสี่ยงลูกค้าขัดกับการให้บริการอย่างรอบคอบและมีความสามารถ"
        }
      ]
    }
  },
  {
    "id": 1059,
    "dom": 1,
    "question": "A badge reader at a restricted archive is temporarily unavailable. An approved exception permits an attendant to verify each person's identity and authorization, control entry and record access until repair. The objective remains admitting only authorized people. How is this temporary arrangement best described?",
    "options": [
      "Acceptance of unrestricted archive access",
      "A replacement of the access objective with visitor logging",
      "A compensating control for the unavailable reader",
      "A permanent elimination of the need to repair the reader"
    ],
    "correct_idx": 2,
    "explanation": "The approved alternative addresses the same entry-control objective while the preferred mechanism is unavailable; effectiveness still requires monitoring.\n\nA: Entry remains controlled; the organization has not simply accepted unrestricted access.\nB: The attendant also verifies authorization and controls entry, so logging is not the only objective.\nD: The exception is temporary and does not establish that the repair requirement has ended.",
    "short_explanation_en": "The approved alternative addresses the same entry-control objective while the preferred mechanism is unavailable; effectiveness still requires monitoring.",
    "question_th": "เครื่องอ่านบัตรที่คลังเอกสารจำกัดสิทธิ์ใช้งานไม่ได้ชั่วคราว ข้อยกเว้นที่อนุมัติให้เจ้าหน้าที่ตรวจตัวตนและสิทธิ์ของแต่ละคน ควบคุมการเข้า และบันทึกการเข้าจนกว่าจะซ่อมเสร็จ วัตถุประสงค์ยังคงให้เฉพาะผู้มีสิทธิ์เข้า การจัดการชั่วคราวนี้ควรเรียกว่าอะไร?",
    "options_th": [
      "การยอมรับให้เข้าคลังเอกสารโดยไม่จำกัด",
      "การแทนวัตถุประสงค์ควบคุมการเข้าด้วยการบันทึกผู้มาติดต่อ",
      "มาตรการชดเชยเครื่องอ่านที่ใช้งานไม่ได้",
      "การยกเลิกความจำเป็นต้องซ่อมเครื่องอ่านอย่างถาวร"
    ],
    "explanation_th": "ทางเลือกที่อนุมัติตอบวัตถุประสงค์ควบคุมการเข้าเดียวกันในช่วงที่กลไกหลักใช้ไม่ได้ และยังต้องติดตามประสิทธิผล\n\nA: ยังมีการควบคุมการเข้า องค์กรไม่ได้ยอมรับการเข้าอย่างไม่จำกัดเฉย ๆ\nB: เจ้าหน้าที่ยังตรวจสิทธิ์และควบคุมการเข้า การบันทึกจึงไม่ใช่วัตถุประสงค์เดียว\nD: ข้อยกเว้นเป็นการชั่วคราว ไม่ได้แสดงว่าข้อกำหนดซ่อมสิ้นสุดลง",
    "explanation_detail": {
      "correct": {
        "en": "The approved alternative addresses the same entry-control objective while the preferred mechanism is unavailable; effectiveness still requires monitoring.",
        "th": "ทางเลือกที่อนุมัติตอบวัตถุประสงค์ควบคุมการเข้าเดียวกันในช่วงที่กลไกหลักใช้ไม่ได้ และยังต้องติดตามประสิทธิผล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Entry remains controlled; the organization has not simply accepted unrestricted access.",
          "text_th": "ยังมีการควบคุมการเข้า องค์กรไม่ได้ยอมรับการเข้าอย่างไม่จำกัดเฉย ๆ"
        },
        {
          "letter": "B",
          "text_en": "The attendant also verifies authorization and controls entry, so logging is not the only objective.",
          "text_th": "เจ้าหน้าที่ยังตรวจสิทธิ์และควบคุมการเข้า การบันทึกจึงไม่ใช่วัตถุประสงค์เดียว"
        },
        {
          "letter": "D",
          "text_en": "The exception is temporary and does not establish that the repair requirement has ended.",
          "text_th": "ข้อยกเว้นเป็นการชั่วคราว ไม่ได้แสดงว่าข้อกำหนดซ่อมสิ้นสุดลง"
        }
      ]
    }
  },
  {
    "id": 1506,
    "dom": 1,
    "difficulty": "medium",
    "question": "Which NIST CSF 2.0 function focuses on establishing cybersecurity risk strategy, expectations and policy?",
    "options": [
      "Respond",
      "Recover",
      "Detect",
      "Govern"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Respond focuses on actions concerning detected cybersecurity incidents rather than establishing the risk strategy and policy.\nB. Incorrect: Recover focuses on restoring affected assets and operations rather than establishing the organization's risk strategy.\nC. Incorrect: Detect focuses on identifying and analyzing possible cybersecurity events.\nD. Correct: Govern in NIST CSF 2.0 concerns establishing, communicating and monitoring cybersecurity risk strategy, expectations and policy.",
    "short_explanation_en": "Govern in NIST CSF 2.0 concerns establishing, communicating and monitoring cybersecurity risk strategy, expectations and policy.",
    "question_th": "ฟังก์ชันใดของ NIST CSF 2.0 เน้นกำหนดกลยุทธ์ความเสี่ยง ความคาดหวัง และนโยบาย?",
    "options_th": [
      "การตอบสนอง",
      "การกู้คืน",
      "การตรวจจับ",
      "การกำกับดูแล"
    ],
    "explanation_th": "A. ผิด: ดำเนินการต่อเหตุการณ์ที่ตรวจพบ\nB. ผิด: ฟื้นฟูการดำเนินงาน\nC. ผิด: ค้นหาเหตุการณ์ที่อาจเกิดขึ้น\nD. ถูก: กำหนดและติดตามทิศทางการบริหารความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Govern in NIST CSF 2.0 concerns establishing, communicating and monitoring cybersecurity risk strategy, expectations and policy.",
        "th": "กำหนดและติดตามทิศทางการบริหารความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Respond focuses on actions concerning detected cybersecurity incidents rather than establishing the risk strategy and policy.",
          "text_th": "ดำเนินการต่อเหตุการณ์ที่ตรวจพบ"
        },
        {
          "letter": "B",
          "text_en": "Recover focuses on restoring affected assets and operations rather than establishing the organization's risk strategy.",
          "text_th": "ฟื้นฟูการดำเนินงาน"
        },
        {
          "letter": "C",
          "text_en": "Detect focuses on identifying and analyzing possible cybersecurity events.",
          "text_th": "ค้นหาเหตุการณ์ที่อาจเกิดขึ้น"
        }
      ],
      "exam_tip": {
        "en": "Govern in NIST CSF 2.0 concerns establishing, communicating and monitoring cybersecurity risk strategy, expectations and policy.",
        "th": "Frameworks: กำหนดและติดตามทิศทางการบริหารความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "Respond",
        "th": "การตอบสนอง"
      },
      {
        "en": "Recover",
        "th": "การกู้คืน"
      },
      {
        "en": "Detect",
        "th": "การตรวจจับ"
      },
      {
        "en": "Govern",
        "th": "การกำกับดูแล"
      }
    ]
  },
  {
    "id": 1111,
    "dom": 1,
    "question": "A warning sign says a secure area is monitored. Which function does the sign MOST directly serve?",
    "options": [
      "Recovery",
      "Deterrent",
      "Corrective",
      "Accounting"
    ],
    "correct_idx": 1,
    "explanation": "A monitoring warning sign deters misconduct by making people aware that their actions may be observed.\n- A: A sign does not restore systems or data after an incident.\n- C: A warning sign does not repair an existing security problem.\n- D: The sign itself does not record identities or activities, even if monitoring equipment elsewhere does.",
    "short_explanation_en": "A monitoring warning sign deters misconduct by making people aware that their actions may be observed.",
    "question_th": "ป้ายเตือนระบุว่ามีการเฝ้าระวังพื้นที่ปลอดภัย ป้ายนี้ทำหน้าที่ใดโดยตรงมากที่สุด?",
    "options_th": [
      "กู้คืน (Recovery)",
      "ยับยั้ง (Deterrent)",
      "แก้ไข (Corrective)",
      "บันทึกกิจกรรม (Accounting)"
    ],
    "explanation_th": "ป้ายเตือนช่วยยับยั้งการกระทำ\n- A: ป้ายไม่ได้ฟื้นระบบหรือข้อมูลหลังเกิดเหตุการณ์\n- C: ป้ายเตือนไม่ได้แก้ไขปัญหาความปลอดภัยที่เกิดขึ้นแล้ว\n- D: ตัวป้ายไม่ได้บันทึกตัวตนหรือกิจกรรม แม้อุปกรณ์เฝ้าระวังอื่นอาจทำหน้าที่นั้น",
    "explanation_detail": {
      "correct": {
        "en": "A monitoring warning sign deters misconduct by making people aware that their actions may be observed.",
        "th": "ป้ายเตือนช่วยยับยั้งการกระทำ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A sign does not restore systems or data after an incident.",
          "text_th": "ป้ายไม่ได้ฟื้นระบบหรือข้อมูลหลังเกิดเหตุการณ์"
        },
        {
          "letter": "C",
          "text_en": "A warning sign does not repair an existing security problem.",
          "text_th": "ป้ายเตือนไม่ได้แก้ไขปัญหาความปลอดภัยที่เกิดขึ้นแล้ว"
        },
        {
          "letter": "D",
          "text_en": "The sign itself does not record identities or activities, even if monitoring equipment elsewhere does.",
          "text_th": "ตัวป้ายไม่ได้บันทึกตัวตนหรือกิจกรรม แม้อุปกรณ์เฝ้าระวังอื่นอาจทำหน้าที่นั้น"
        }
      ]
    }
  },
  {
    "id": 1106,
    "dom": 1,
    "question": "What is residual risk?",
    "options": [
      "Risk remaining after controls",
      "Risk before any assessment",
      "Risk with zero impact",
      "Risk always transferred to a vendor"
    ],
    "correct_idx": 0,
    "explanation": "Residual risk is the risk remaining after controls or other treatments have been applied.\n- B: Risk before treatment is distinct from the risk remaining after controls.\n- C: Residual risk can still have significant impact; it is not defined as zero-impact risk.\n- D: Residual risk may be retained and is not automatically transferred to a vendor.",
    "short_explanation_en": "Residual risk is the risk remaining after controls or other treatments have been applied.",
    "question_th": "ความเสี่ยงคงเหลือ (Residual risk) คืออะไร?",
    "options_th": [
      "ความเสี่ยงที่ยังเหลือหลังใช้มาตรการควบคุม",
      "ความเสี่ยงก่อนการประเมินใด ๆ",
      "ความเสี่ยงที่ไม่มีผลกระทบ",
      "ความเสี่ยงที่ถ่ายโอนไปยังผู้ให้บริการเสมอ"
    ],
    "explanation_th": "Residual Risk คือความเสี่ยงที่เหลือหลังใช้มาตรการ\n- B: ความเสี่ยงก่อนจัดการแตกต่างจากความเสี่ยงที่ยังเหลือหลังใช้มาตรการ\n- C: ความเสี่ยงคงเหลือยังอาจมีผลกระทบมาก ไม่ได้หมายถึงความเสี่ยงที่ไม่มีผลกระทบ\n- D: องค์กรอาจรับความเสี่ยงคงเหลือไว้เอง ไม่ได้ถ่ายโอนไปยังผู้ให้บริการโดยอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Residual risk is the risk remaining after controls or other treatments have been applied.",
        "th": "Residual Risk คือความเสี่ยงที่เหลือหลังใช้มาตรการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk before treatment is distinct from the risk remaining after controls.",
          "text_th": "ความเสี่ยงก่อนจัดการแตกต่างจากความเสี่ยงที่ยังเหลือหลังใช้มาตรการ"
        },
        {
          "letter": "C",
          "text_en": "Residual risk can still have significant impact; it is not defined as zero-impact risk.",
          "text_th": "ความเสี่ยงคงเหลือยังอาจมีผลกระทบมาก ไม่ได้หมายถึงความเสี่ยงที่ไม่มีผลกระทบ"
        },
        {
          "letter": "D",
          "text_en": "Residual risk may be retained and is not automatically transferred to a vendor.",
          "text_th": "องค์กรอาจรับความเสี่ยงคงเหลือไว้เอง ไม่ได้ถ่ายโอนไปยังผู้ให้บริการโดยอัตโนมัติ"
        }
      ]
    }
  },
  {
    "id": 1507,
    "dom": 1,
    "difficulty": "medium",
    "question": "A downloaded file has a different hash from the trusted published hash. What should the analyst conclude FIRST?",
    "options": [
      "The file was definitely stolen",
      "The server is unavailable",
      "The sender is authenticated",
      "The file differs from the expected content"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A content mismatch does not establish that the file was stolen.\nB. Incorrect: A mismatching file hash does not establish server unavailability.\nC. Incorrect: A hash comparison alone does not authenticate the sender.\nD. Correct: The mismatch means the received content does not match the trusted expected content, assuming correct comparison; it does not alone prove the cause or malicious intent.",
    "short_explanation_en": "The mismatch means the received content does not match the trusted expected content, assuming correct comparison; it does not alone prove the cause or malicious intent.",
    "question_th": "ไฟล์ที่ดาวน์โหลดมีค่าแฮชต่างจากค่าที่เผยแพร่จากแหล่งที่เชื่อถือได้ นักวิเคราะห์ควรสรุปอะไรเป็นอันดับแรก?",
    "options_th": [
      "ไฟล์ถูกขโมยแน่นอน",
      "เซิร์ฟเวอร์ไม่พร้อมใช้งาน",
      "ผู้ส่งได้รับการพิสูจน์ตัวตน",
      "ไฟล์ต่างจากเนื้อหาที่คาดไว้"
    ],
    "explanation_th": "A. ผิด: แฮชไม่พิสูจน์การขโมย\nB. ผิด: การดาวน์โหลดสำเร็จไม่ได้บ่งชี้เหตุขัดข้อง\nC. ผิด: แฮชอย่างเดียวไม่พิสูจน์ตัวตน\nD. ถูก: ค่าแฮชไม่ตรงบ่งชี้ว่าข้อมูลต่างกัน แต่ไม่ระบุสาเหตุ",
    "explanation_detail": {
      "correct": {
        "en": "The mismatch means the received content does not match the trusted expected content, assuming correct comparison; it does not alone prove the cause or malicious intent.",
        "th": "ค่าแฮชไม่ตรงบ่งชี้ว่าข้อมูลต่างกัน แต่ไม่ระบุสาเหตุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A content mismatch does not establish that the file was stolen.",
          "text_th": "แฮชไม่พิสูจน์การขโมย"
        },
        {
          "letter": "B",
          "text_en": "A mismatching file hash does not establish server unavailability.",
          "text_th": "การดาวน์โหลดสำเร็จไม่ได้บ่งชี้เหตุขัดข้อง"
        },
        {
          "letter": "C",
          "text_en": "A hash comparison alone does not authenticate the sender.",
          "text_th": "แฮชอย่างเดียวไม่พิสูจน์ตัวตน"
        }
      ],
      "exam_tip": {
        "en": "The mismatch means the received content does not match the trusted expected content, assuming correct comparison; it does not alone prove the cause or malicious intent.",
        "th": "Integrity: ค่าแฮชไม่ตรงบ่งชี้ว่าข้อมูลต่างกัน แต่ไม่ระบุสาเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "The file was definitely stolen",
        "th": "ไฟล์ถูกขโมยแน่นอน"
      },
      {
        "en": "The server is unavailable",
        "th": "เซิร์ฟเวอร์ไม่พร้อมใช้งาน"
      },
      {
        "en": "The sender is authenticated",
        "th": "ผู้ส่งได้รับการพิสูจน์ตัวตน"
      },
      {
        "en": "The file differs from the expected content",
        "th": "ไฟล์ต่างจากเนื้อหาที่คาดไว้"
      }
    ]
  },
  {
    "id": 585,
    "dom": 1,
    "question": "A bank's customer service representatives must view customer payment histories to address transaction inquiries, but internal policy prohibits representatives from viewing full 16-digit payment card numbers. Which bounded security control BEST satisfies this confidentiality requirement without disrupting customer support operations?",
    "options": [
      "Data masking that displays only the last four digits of the card number to representatives",
      "Full-disk encryption applied to the customer service department's workstations",
      "Discretionary access control granting representatives unrestricted read access to customer files",
      "Digital signatures applied to all incoming credit card transactions"
    ],
    "correct_idx": 0,
    "explanation": "Data masking is a bounded confidentiality control that obscures sensitive elements of a dataset (such as displaying only the last four digits of a credit card number) while allowing authorized users to access necessary contextual information to perform their job duties. Full-disk encryption protects data at rest against physical machine theft, but authorized active users can still see the entire decrypted number. Unrestricted read access directly violates the confidentiality mandate by exposing the full number. Digital signatures provide integrity and authenticity verification, not display confidentiality.",
    "short_explanation_en": "Data masking selectively obscures sensitive data fields while preserving operational utility for authorized users.",
    "question_th": "เจ้าหน้าที่บริการลูกค้าของธนาคารจำเป็นต้องดูประวัติการชำระเงินของลูกค้าเพื่อตอบข้อซักถาม แต่ตามนโยบายภายในห้ามไม่ให้เจ้าหน้าที่มองเห็นหมายเลขบัตรชำระเงินครบทั้ง 16 หลัก มาตรการความปลอดภัยในข้อใดเหมาะสมที่สุดในการตอบสนองข้อกำหนดการรักษาความลับนี้โดยไม่กระทบต่อการให้บริการ?",
    "options_th": [
      "การทำ Data Masking โดยแสดงเฉพาะ 4 หลักสุดท้ายของหมายเลขบัตรแก่เจ้าหน้าที่",
      "การเข้ารหัสทั้งฮาร์ดดิสก์ (Full-disk encryption) บนเครื่องคอมพิวเตอร์ของฝ่ายบริการลูกค้า",
      "การกำหนดสิทธิ์แบบดุลยพินิจ (DAC) โดยอนุญาตให้เจ้าหน้าที่อ่านข้อมูลลูกค้าได้อย่างอิสระ",
      "การใช้ลายมือชื่อดิจิทัล (Digital Signatures) กำกับทุกรายการธุรกรรมที่เข้ามา"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Data Masking (การพรางข้อมูล) คือมาตรการรักษาความลับที่ปิดบังข้อมูลส่วนที่ละเอียดอ่อน (เช่น การแสดงเฉพาะเลขท้าย 4 ตัว) ทำให้เจ้าหน้าที่สามารถตรวจสอบยืนยันกับลูกค้าได้โดยไม่ต้องเปิดเผยหมายเลขบัตรทั้งหมด\n- ข้อ B ไม่ถูกต้อง: Full-disk encryption ป้องกันข้อมูลเมื่อเครื่องถูกขโมย แต่เมื่อเจ้าหน้าที่ล็อกอินทำงาน ข้อมูลจะถูกถอดรหัสและแสดงผลเต็มจำนวนอยู่ดี\n- ข้อ C ไม่ถูกต้อง: การให้สิทธิ์อ่านทั้งหมดละเมิดนโยบายความลับโดยตรง\n- ข้อ D ไม่ถูกต้อง: Digital signatures ใช้ตรวจสอบความถูกต้องและแหล่งที่มา (Integrity/Authenticity) ไม่ได้ใช้จำกัดการมองเห็นข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Data masking is a bounded confidentiality control that obscures sensitive elements of a dataset (such as displaying only the last four digits of a credit card number) while allowing authorized users to access necessary contextual information to perform their job duties.",
        "th": "Data Masking (การพรางข้อมูล) คือมาตรการรักษาความลับที่ปิดบังข้อมูลส่วนที่ละเอียดอ่อน (เช่น การแสดงเฉพาะเลขท้าย 4 ตัว) ทำให้เจ้าหน้าที่สามารถตรวจสอบยืนยันกับลูกค้าได้โดยไม่ต้องเปิดเผยหมายเลขบัตรทั้งหมด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Full-disk encryption protects data at rest against physical machine theft, but authorized active users can still see the entire decrypted number.",
          "text_th": "Full-disk encryption ป้องกันข้อมูลเมื่อเครื่องถูกขโมย แต่เมื่อเจ้าหน้าที่ล็อกอินทำงาน ข้อมูลจะถูกถอดรหัสและแสดงผลเต็มจำนวนอยู่ดี"
        },
        {
          "letter": "C",
          "text_en": "Unrestricted read access directly violates the confidentiality mandate by exposing the full number.",
          "text_th": "การให้สิทธิ์อ่านทั้งหมดละเมิดนโยบายความลับโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Digital signatures provide integrity and authenticity verification, not display confidentiality.",
          "text_th": "Digital signatures ใช้ตรวจสอบความถูกต้องและแหล่งที่มา (Integrity/Authenticity) ไม่ได้ใช้จำกัดการมองเห็นข้อมูล"
        }
      ]
    }
  },
  {
    "id": 1115,
    "dom": 1,
    "question": "When a required primary control cannot be implemented, an alternative control is introduced to reduce the same risk. What is it?",
    "options": [
      "Compensating",
      "Detective",
      "Recovery",
      "Deterrent"
    ],
    "correct_idx": 0,
    "explanation": "A compensating control is an alternative safeguard used to address the same risk when a required primary control cannot be implemented. Its adequacy must be assessed and approved where required.\n- B: Detection describes identifying events, not the reason a substitute control is introduced.\n- C: Recovery describes restoring operations, not replacing an unavailable primary control.\n- D: Deterrence describes discouraging behavior, not the substitute role specified here.",
    "short_explanation_en": "A compensating control is an alternative safeguard used to address the same risk when a required primary control cannot be implemented. Its adequacy must be assessed and approved where required.",
    "question_th": "เมื่อไม่สามารถใช้มาตรการหลักที่กำหนดได้ จึงนำมาตรการทางเลือกมาใช้ลดความเสี่ยงเดียวกัน มาตรการนี้เรียกว่าอะไร?",
    "options_th": [
      "มาตรการชดเชย (Compensating)",
      "มาตรการตรวจจับ (Detective)",
      "มาตรการกู้คืน (Recovery)",
      "มาตรการยับยั้ง (Deterrent)"
    ],
    "explanation_th": "Compensating Control ใช้ชดเชยข้อจำกัดของมาตรการหลัก\n- B: การตรวจจับอธิบายการระบุเหตุการณ์ ไม่ใช่เหตุผลที่ใช้มาตรการทดแทน\n- C: การกู้คืนอธิบายการฟื้นการดำเนินงาน ไม่ใช่บทบาททดแทนมาตรการหลักที่ใช้ไม่ได้\n- D: การยับยั้งอธิบายการทำให้ไม่อยากลงมือ ไม่ใช่บทบาทการทดแทนที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A compensating control is an alternative safeguard used to address the same risk when a required primary control cannot be implemented. Its adequacy must be assessed and approved where required.",
        "th": "Compensating Control ใช้ชดเชยข้อจำกัดของมาตรการหลัก"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Detection describes identifying events, not the reason a substitute control is introduced.",
          "text_th": "การตรวจจับอธิบายการระบุเหตุการณ์ ไม่ใช่เหตุผลที่ใช้มาตรการทดแทน"
        },
        {
          "letter": "C",
          "text_en": "Recovery describes restoring operations, not replacing an unavailable primary control.",
          "text_th": "การกู้คืนอธิบายการฟื้นการดำเนินงาน ไม่ใช่บทบาททดแทนมาตรการหลักที่ใช้ไม่ได้"
        },
        {
          "letter": "D",
          "text_en": "Deterrence describes discouraging behavior, not the substitute role specified here.",
          "text_th": "การยับยั้งอธิบายการทำให้ไม่อยากลงมือ ไม่ใช่บทบาทการทดแทนที่โจทย์ระบุ"
        }
      ]
    }
  },
  {
    "id": 1508,
    "dom": 1,
    "difficulty": "medium",
    "question": "Which mechanism BEST supports evidence that a specific sender approved a message?",
    "options": [
      "Compression",
      "Digital signature using the sender's private key",
      "Shared password",
      "Unsigned checksum"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Compression changes representation or size and does not attribute approval to a specific sender.\nB. Correct: A digital signature using a properly bound and controlled private key supports evidence linking the sender to the message and its integrity; it is not an unconditional guarantee of human intent.\nC. Incorrect: A shared password is known by multiple people and provides weak individual attribution.\nD. Incorrect: An unsigned checksum does not establish which specific sender approved the message.",
    "short_explanation_en": "A digital signature using a properly bound and controlled private key supports evidence linking the sender to the message and its integrity; it is not an unconditional guarantee of human intent.",
    "question_th": "กลไกใดสนับสนุนหลักฐานว่าผู้ส่งรายหนึ่งอนุมัติข้อความได้ดีที่สุด?",
    "options_th": [
      "การบีบอัด",
      "ลายเซ็นดิจิทัลด้วยกุญแจส่วนตัวของผู้ส่ง",
      "รหัสผ่านร่วม",
      "ค่า checksum ที่ไม่ลงนาม"
    ],
    "explanation_th": "A. ผิด: ลดขนาดข้อมูล\nB. ถูก: เชื่อมข้อความกับกุญแจผู้ลงนามเมื่อจัดการกุญแจและตัวตนเหมาะสม\nC. ผิด: ไม่แยกผู้กระทำ\nD. ผิด: ไม่ยืนยันผู้อนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "A digital signature using a properly bound and controlled private key supports evidence linking the sender to the message and its integrity; it is not an unconditional guarantee of human intent.",
        "th": "เชื่อมข้อความกับกุญแจผู้ลงนามเมื่อจัดการกุญแจและตัวตนเหมาะสม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Compression changes representation or size and does not attribute approval to a specific sender.",
          "text_th": "ลดขนาดข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "A shared password is known by multiple people and provides weak individual attribution.",
          "text_th": "ไม่แยกผู้กระทำ"
        },
        {
          "letter": "D",
          "text_en": "An unsigned checksum does not establish which specific sender approved the message.",
          "text_th": "ไม่ยืนยันผู้อนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "A digital signature using a properly bound and controlled private key supports evidence linking the sender to the message and its integrity; it is not an unconditional guarantee of human intent.",
        "th": "Non-repudiation: เชื่อมข้อความกับกุญแจผู้ลงนามเมื่อจัดการกุญแจและตัวตนเหมาะสม"
      }
    },
    "vocabulary": [
      {
        "en": "Compression",
        "th": "การบีบอัด"
      },
      {
        "en": "Digital signature using the sender's private key",
        "th": "ลายเซ็นดิจิทัลด้วยกุญแจส่วนตัวของผู้ส่ง"
      },
      {
        "en": "Shared password",
        "th": "รหัสผ่านร่วม"
      },
      {
        "en": "Unsigned checksum",
        "th": "ค่า checksum ที่ไม่ลงนาม"
      }
    ]
  },
  {
    "id": 598,
    "dom": 1,
    "question": "An organization's executive committee publishes an official document that states: 'All corporate information systems and sensitive customer records must be protected from unauthorized disclosure, and employee access must be restricted to legitimate business needs.' The document outlines management's high-level expectations and overarching goals, but contains no technical parameters or operational steps. What type of governance artifact is this document?",
    "options": [
      "Policy",
      "Standard",
      "Procedure",
      "Guideline"
    ],
    "correct_idx": 0,
    "explanation": "A security policy is a high-level, mandatory management document that establishes organizational security posture, expectations, and goals ('WHAT' must be done). It is authored by leadership to define rules and direction without specifying technical mechanisms. A standard establishes mandatory technical baselines and specific criteria. A procedure provides step-by-step instructions ('HOW' to accomplish a task). A guideline provides recommended best practices that are generally advisory and flexible.",
    "short_explanation_en": "A policy is a high-level, mandatory management directive outlining overarching security expectations and rules.",
    "question_th": "คณะกรรมการบริหารขององค์กรเผยแพร่เอกสารอย่างเป็นทางการซึ่งระบุว่า: 'ระบบสารสนเทศและข้อมูลลูกค้าสำคัญทั้งหมดขององค์กรจะต้องได้รับการปกป้องจากการเปิดเผยโดยไม่ได้รับอนุญาต และการเข้าถึงของพนักงานจะต้องถูกจำกัดเฉพาะเพื่อการปฏิบัติงานตามหน้าที่เท่านั้น' เอกสารนี้กำหนดความคาดหวังและเป้าหมายระดับสูงของผู้บริหาร แต่ไม่ได้ระบุค่าทางเทคนิคหรือขั้นตอนปฏิบัติ เอกสารนี้จัดเป็นเอกสารกำกับดูแลประเภทใด?",
    "options_th": [
      "นโยบาย (Policy)",
      "มาตรฐาน (Standard)",
      "ขั้นตอนปฏิบัติ (Procedure)",
      "แนวปฏิบัติ (Guideline)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: นโยบาย (Policy) คือเอกสารระดับผู้บริหารสูงสุดที่มีผลบังคับใช้ (Mandatory) กำหนดทิศทาง เป้าหมาย และกฎเกณฑ์ระดับสูงขององค์กร (WHAT ต้องทำอะไร) โดยไม่ลงลึกถึงขั้นตอนทางเทคนิคหรือวิธีการปฏิบัติ\n- ข้อ B ไม่ถูกต้อง: มาตรฐาน (Standard) กำหนดข้อกำหนดทางเทคนิคที่ต้องปฏิบัติตามอย่างเฉพาะเจาะจง เช่น กำหนดความยาวรหัสผ่าน\n- ข้อ C ไม่ถูกต้อง: ขั้นตอนปฏิบัติ (Procedure) คือคู่มืออธิบายขั้นตอนการทำงานอย่างเป็นลำดับขั้น (HOW ทำอย่างไรแบบ step-by-step)\n- ข้อ D ไม่ถูกต้อง: แนวปฏิบัติ (Guideline) คือคำแนะนำหรือข้อเสนอแนะที่ไม่มีการบังคับใช้โดยเด็ดขาด ยืดหยุ่นได้",
    "explanation_detail": {
      "correct": {
        "en": "A security policy is a high-level, mandatory management document that establishes organizational security posture, expectations, and goals ('WHAT' must be done). It is authored by leadership to define rules and direction without specifying technical mechanisms.",
        "th": "Security Policy (นโยบายความมั่นคงปลอดภัย) เป็นเอกสารระดับบริหารที่มีผลบังคับใช้ (Mandatory) ซึ่งระบุเป้าหมาย ทิศทาง และข้อกำหนดว่า 'ต้องทำอะไร' (WHAT) เพื่อกำหนดกรอบความปลอดภัยโดยไม่ลงลึกถึงวิธีปฏิบัติทางเทคนิค"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A standard establishes mandatory technical baselines and specific criteria.",
          "text_th": "Standard (มาตรฐาน) กำหนดเกณฑ์ทางเทคนิคที่ต้องปฏิบัติอย่างสม่ำเสมอ"
        },
        {
          "letter": "C",
          "text_en": "A procedure provides step-by-step instructions ('HOW' to accomplish a task).",
          "text_th": "Procedure (ระเบียบปฏิบัติ) ให้คำแนะนำทีละขั้นตอนว่าต้องทำอย่างไร (HOW)"
        },
        {
          "letter": "D",
          "text_en": "A guideline provides recommended best practices that are generally advisory and flexible.",
          "text_th": "Guideline (แนวทางปฏิบัติ) เป็นข้อแนะนำที่ไม่บังคับ เพื่อให้เกิดความยืดหยุ่น"
        }
      ],
      "exam_tip": {
        "en": "Policies define 'WHAT' must be done; Procedures define 'HOW' to do it; Standards specify mandatory technical baselines; Guidelines offer advisory best practices.",
        "th": "Policy บอกว่า 'ต้องทำอะไร' (WHAT), Procedure บอกว่า 'ทำอย่างไร' (HOW), Standard คือเกณฑ์มาตรฐานบังคับ, และ Guideline คือคำแนะนำที่ไม่บังคับ"
      }
    }
  },
  {
    "id": 1116,
    "dom": 1,
    "question": "Which document states management’s high-level security expectations?",
    "options": [
      "Policy",
      "Packet capture",
      "Event log",
      "Backup image"
    ],
    "correct_idx": 0,
    "explanation": "A policy states management's high-level expectations and direction for organizational security.\n- B: A packet capture records network traffic rather than management direction.\n- C: An event log records events rather than setting organizational expectations.\n- D: A backup image preserves a copy for recovery rather than defining security policy.",
    "short_explanation_en": "A policy states management's high-level expectations and direction for organizational security.",
    "question_th": "เอกสารใดระบุความคาดหวังด้านความปลอดภัยระดับสูงของฝ่ายบริหาร?",
    "options_th": [
      "นโยบาย (Policy)",
      "ข้อมูลแพ็กเก็ตที่จับได้ (Packet capture)",
      "บันทึกเหตุการณ์ (Event log)",
      "อิมเมจสำรองข้อมูล (Backup image)"
    ],
    "explanation_th": "Policy กำหนดทิศทางและข้อกำหนดระดับองค์กร\n- B: Packet capture บันทึกทราฟฟิกเครือข่าย ไม่ใช่ทิศทางที่ฝ่ายบริหารกำหนด\n- C: Event log บันทึกเหตุการณ์ ไม่ใช่กำหนดความคาดหวังขององค์กร\n- D: Backup image เก็บสำเนาสำหรับกู้คืน ไม่ใช่กำหนดนโยบายความปลอดภัย",
    "explanation_detail": {
      "correct": {
        "en": "A policy states management's high-level expectations and direction for organizational security.",
        "th": "Policy กำหนดทิศทางและข้อกำหนดระดับองค์กร"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A packet capture records network traffic rather than management direction.",
          "text_th": "Packet capture บันทึกทราฟฟิกเครือข่าย ไม่ใช่ทิศทางที่ฝ่ายบริหารกำหนด"
        },
        {
          "letter": "C",
          "text_en": "An event log records events rather than setting organizational expectations.",
          "text_th": "Event log บันทึกเหตุการณ์ ไม่ใช่กำหนดความคาดหวังขององค์กร"
        },
        {
          "letter": "D",
          "text_en": "A backup image preserves a copy for recovery rather than defining security policy.",
          "text_th": "Backup image เก็บสำเนาสำหรับกู้คืน ไม่ใช่กำหนดนโยบายความปลอดภัย"
        }
      ]
    }
  },
  {
    "id": 1509,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which control automatically detects malicious files on a workstation?",
    "options": [
      "Visitor sign-in sheet",
      "Security fence",
      "Endpoint protection software",
      "Security policy document"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A visitor sheet is an administrative record rather than automated workstation malware detection.\nB. Incorrect: A fence controls physical access rather than inspecting files on a workstation.\nC. Correct: Endpoint protection software can automatically detect malicious files through technical mechanisms; no detector guarantees finding every threat.\nD. Incorrect: A policy states required behavior but does not itself perform automatic file detection.",
    "short_explanation_en": "Endpoint protection software can automatically detect malicious files through technical mechanisms; no detector guarantees finding every threat.",
    "question_th": "มาตรการใดตรวจจับไฟล์อันตรายบนเครื่องงานโดยอัตโนมัติ?",
    "options_th": [
      "ใบลงชื่อผู้มาเยือน",
      "รั้วรักษาความปลอดภัย",
      "ซอฟต์แวร์ป้องกันเครื่องปลายทาง",
      "เอกสารนโยบายความปลอดภัย"
    ],
    "explanation_th": "A. ผิด: บันทึกการเข้าพื้นที่\nB. ผิด: ป้องกันทางกายภาพ\nC. ถูก: ใช้เทคโนโลยีตรวจจับไฟล์\nD. ผิด: กำหนดข้อปฏิบัติ",
    "explanation_detail": {
      "correct": {
        "en": "Endpoint protection software can automatically detect malicious files through technical mechanisms; no detector guarantees finding every threat.",
        "th": "ใช้เทคโนโลยีตรวจจับไฟล์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A visitor sheet is an administrative record rather than automated workstation malware detection.",
          "text_th": "บันทึกการเข้าพื้นที่"
        },
        {
          "letter": "B",
          "text_en": "A fence controls physical access rather than inspecting files on a workstation.",
          "text_th": "ป้องกันทางกายภาพ"
        },
        {
          "letter": "D",
          "text_en": "A policy states required behavior but does not itself perform automatic file detection.",
          "text_th": "กำหนดข้อปฏิบัติ"
        }
      ],
      "exam_tip": {
        "en": "Endpoint protection software can automatically detect malicious files through technical mechanisms; no detector guarantees finding every threat.",
        "th": "Technical controls: ใช้เทคโนโลยีตรวจจับไฟล์"
      }
    },
    "vocabulary": [
      {
        "en": "Visitor sign-in sheet",
        "th": "ใบลงชื่อผู้มาเยือน"
      },
      {
        "en": "Security fence",
        "th": "รั้วรักษาความปลอดภัย"
      },
      {
        "en": "Endpoint protection software",
        "th": "ซอฟต์แวร์ป้องกันเครื่องปลายทาง"
      },
      {
        "en": "Security policy document",
        "th": "เอกสารนโยบายความปลอดภัย"
      }
    ]
  },
  {
    "id": 1126,
    "dom": 1,
    "question": "A security analyst falsifies audit evidence to satisfy a manager. Which canon is MOST directly violated?",
    "options": [
      "Act honorably, honestly, justly, responsibly, and legally",
      "Advance and protect the profession",
      "Provide diligent and competent service to principals",
      "Improve network throughput"
    ],
    "correct_idx": 0,
    "explanation": "Falsifying audit evidence most directly violates the canon requiring honorable, honest, just, responsible, and lawful conduct because the evidence is deliberately dishonest.\n- B: The profession may also be harmed, but the direct conduct described is dishonesty.\n- C: Competent service may also be undermined, but deliberate falsification most directly breaches the honesty requirement.\n- D: Improving network throughput is not an ISC2 ethics canon.",
    "short_explanation_en": "Falsifying audit evidence most directly violates the canon requiring honorable, honest, just, responsible, and lawful conduct because the evidence is deliberately dishonest.",
    "question_th": "นักวิเคราะห์ความปลอดภัยปลอมหลักฐานการตรวจสอบเพื่อให้ผู้จัดการพอใจ เป็นการละเมิดหลักจรรยาบรรณข้อใดโดยตรงมากที่สุด?",
    "options_th": [
      "ประพฤติอย่างมีเกียรติ ซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกกฎหมาย",
      "ส่งเสริมและปกป้องวิชาชีพ",
      "ให้บริการแก่ผู้ว่าจ้างและผู้รับบริการด้วยความรอบคอบและความสามารถ",
      "เพิ่มอัตราการรับส่งข้อมูลของเครือข่าย"
    ],
    "explanation_th": "การปลอมหลักฐานขัดต่อความซื่อสัตย์และความรับผิดชอบ\n- B: วิชาชีพอาจเสียหายด้วย แต่พฤติกรรมโดยตรงในโจทย์คือความไม่ซื่อสัตย์\n- C: คุณภาพการให้บริการอาจได้รับผลกระทบ แต่การปลอมหลักฐานละเมิดข้อกำหนดเรื่องความซื่อสัตย์โดยตรงที่สุด\n- D: การเพิ่มอัตรารับส่งข้อมูลไม่ใช่หลักจรรยาบรรณ ISC2",
    "explanation_detail": {
      "correct": {
        "en": "Falsifying audit evidence most directly violates the canon requiring honorable, honest, just, responsible, and lawful conduct because the evidence is deliberately dishonest.",
        "th": "การปลอมหลักฐานขัดต่อความซื่อสัตย์และความรับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The profession may also be harmed, but the direct conduct described is dishonesty.",
          "text_th": "วิชาชีพอาจเสียหายด้วย แต่พฤติกรรมโดยตรงในโจทย์คือความไม่ซื่อสัตย์"
        },
        {
          "letter": "C",
          "text_en": "Competent service may also be undermined, but deliberate falsification most directly breaches the honesty requirement.",
          "text_th": "คุณภาพการให้บริการอาจได้รับผลกระทบ แต่การปลอมหลักฐานละเมิดข้อกำหนดเรื่องความซื่อสัตย์โดยตรงที่สุด"
        },
        {
          "letter": "D",
          "text_en": "Improving network throughput is not an ISC2 ethics canon.",
          "text_th": "การเพิ่มอัตรารับส่งข้อมูลไม่ใช่หลักจรรยาบรรณ ISC2"
        }
      ]
    }
  },
  {
    "id": 587,
    "dom": 1,
    "question": "A contractor whose contract ended two days ago attempts to log into the corporate payroll portal. The contractor successfully provides a valid username and password, but the system denies access because the account's role permissions were disabled immediately upon contract termination. Which phase of the AAA model successfully prevented unauthorized access?",
    "options": [
      "Authentication",
      "Authorization",
      "Accounting",
      "Identification"
    ],
    "correct_idx": 1,
    "explanation": "Authorization is the phase of the AAA model that determines whether an authenticated entity is permitted to access a specific resource or execute specific actions. In this scenario, identification and authentication succeeded because the contractor presented valid credentials, but the system enforced authorization rules to deny access based on revoked privileges. Accounting records activity, including successful or denied access attempts where configured; recording an event does not itself grant access.",
    "short_explanation_en": "Authorization determines and enforces what resources an authenticated identity is permitted to access.",
    "question_th": "ผู้รับเหมาที่สิ้นสุดสัญญาจ้างไปแล้วเมื่อ 2 วันก่อน พยายามเข้าสู่ระบบพอร์ทัลเงินเดือนของบริษัท โดยสามารถกรอกชื่อผู้ใช้และรหัสผ่านที่ถูกต้องได้สำเร็จ แต่ระบบปฏิเสธการเข้าถึงเนื่องจากสิทธิ์ตามบทบาท (Role permissions) ของบัญชีถูกระงับทันทีหลังหมดสัญญาจ้าง ขั้นตอนใดของโมเดล AAA ที่ทำหน้าที่ป้องกันการเข้าถึงที่ไม่ได้รับอนุญาตได้สำเร็จ?",
    "options_th": [
      "การพิสูจน์ตัวตน (Authentication)",
      "การกำหนดและอนุญาตสิทธิ์ (Authorization)",
      "การบันทึกและตรวจสอบกิจกรรม (Accounting)",
      "การระบุตัวตน (Identification)"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Authorization (การอนุญาตสิทธิ์) คือขั้นตอนที่ตรวจสอบว่าตัวตนที่ผ่านการพิสูจน์แล้วมีสิทธิ์เข้าถึงทรัพยากรหรือทำงานใดได้บ้าง ในกรณีนี้ผู้รับเหมาพิสูจน์ตัวตนผ่าน (Authentication สำเร็จ) แต่ระบบปฏิเสธการเข้าถึงเพราะสิทธิ์ถูกเพิกถอนไปแล้ว ซึ่งเป็นหน้าที่ของ Authorization\n- ข้อ A ไม่ถูกต้อง: Authentication ทำหน้าที่ตรวจสอบความถูกต้องของรหัสผ่าน ซึ่งในข้อนี้ระบุว่ากรอกผ่านได้สำเร็จ\n- ข้อ C ไม่ถูกต้อง: Accounting ทำหน้าที่บันทึกประวัติการใช้งาน ไม่ใช่ตัวตัดสินอนุญาตหรือปฏิเสธสิทธิ์\n- ข้อ D ไม่ถูกต้อง: Identification คือการอ้างตัวตน (เช่น การป้อน username) ซึ่งเกิดขึ้นก่อนการตรวจสอบ",
    "explanation_detail": {
      "correct": {
        "en": "Authorization is the phase of the AAA model that determines whether an authenticated entity is permitted to access a specific resource or execute specific actions. In this scenario, identification and authentication succeeded because the contractor presented valid credentials, but the system enforced authorization rules to deny access based on revoked privileges.",
        "th": "Authorization (การกำหนดสิทธิ์) เป็นขั้นตอนในโมเดล AAA ที่ทำหน้าที่ตรวจสอบว่าผู้ใช้ที่ผ่านการยืนยันตัวตนแล้วมีสิทธิ์เข้าถึงทรัพยากรนั้นหรือไม่ ในกรณีนี้การพิสูจน์ตัวตนสำเร็จแต่ระบบบล็อกเพราะสิทธิ์ของบัญชีถูกระงับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authentication succeeded when credentials were validated; it does not determine access permissions.",
          "text_th": "Authentication ทำงานสำเร็จไปแล้วตอนตรวจรหัสผ่าน แต่ไม่ได้มีหน้าที่ตัดสินว่าเข้าถึงข้อมูลได้หรือไม่"
        },
        {
          "letter": "C",
          "text_en": "Accounting records activity, including successful or denied access attempts where configured; recording an event does not itself grant access.",
          "text_th": "Accounting บันทึกกิจกรรม รวมถึงความพยายามเข้าถึงที่สำเร็จหรือถูกปฏิเสธตามการตั้งค่า การบันทึกเหตุการณ์ไม่ได้ให้สิทธิ์เข้าถึงด้วยตัวเอง"
        },
        {
          "letter": "D",
          "text_en": "Identification is simply claiming an identity (such as supplying a username) prior to authentication.",
          "text_th": "Identification เป็นเพียงการระบุตัวตน (เช่น ป้อน Username) ซึ่งสำเร็จไปตั้งแต่ตอนล็อกอินแล้ว"
        }
      ]
    }
  },
  {
    "id": 1510,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which two factors are commonly used in a qualitative risk matrix?",
    "options": [
      "Policy and procedure",
      "Username and password",
      "Likelihood and impact",
      "Cost and color"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Policies and procedures are governance documents rather than the two usual risk-matrix dimensions.\nB. Incorrect: Usernames and passwords concern identity claims and authentication rather than risk-matrix dimensions.\nC. Correct: Likelihood and impact are commonly used axes for qualitative risk ratings.\nD. Incorrect: Cost may influence treatment choices, but cost and color are not the two standard risk-matrix dimensions.",
    "short_explanation_en": "Likelihood and impact are commonly used axes for qualitative risk ratings.",
    "question_th": "ปัจจัยสองอย่างใดมักใช้ในตารางความเสี่ยงเชิงคุณภาพ?",
    "options_th": [
      "นโยบายและขั้นตอน",
      "ชื่อผู้ใช้และรหัสผ่าน",
      "โอกาสเกิดและผลกระทบ",
      "ต้นทุนและสี"
    ],
    "explanation_th": "A. ผิด: เป็นเอกสารกำกับดูแล\nB. ผิด: ใช้พิสูจน์ตัวตน\nC. ถูก: ใช้ประเมินระดับความเสี่ยง\nD. ผิด: ไม่ใช่สองแกนหลัก",
    "explanation_detail": {
      "correct": {
        "en": "Likelihood and impact are commonly used axes for qualitative risk ratings.",
        "th": "ใช้ประเมินระดับความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Policies and procedures are governance documents rather than the two usual risk-matrix dimensions.",
          "text_th": "เป็นเอกสารกำกับดูแล"
        },
        {
          "letter": "B",
          "text_en": "Usernames and passwords concern identity claims and authentication rather than risk-matrix dimensions.",
          "text_th": "ใช้พิสูจน์ตัวตน"
        },
        {
          "letter": "D",
          "text_en": "Cost may influence treatment choices, but cost and color are not the two standard risk-matrix dimensions.",
          "text_th": "ไม่ใช่สองแกนหลัก"
        }
      ],
      "exam_tip": {
        "en": "Likelihood and impact are commonly used axes for qualitative risk ratings.",
        "th": "Likelihood and impact: ใช้ประเมินระดับความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "Policy and procedure",
        "th": "นโยบายและขั้นตอน"
      },
      {
        "en": "Username and password",
        "th": "ชื่อผู้ใช้และรหัสผ่าน"
      },
      {
        "en": "Likelihood and impact",
        "th": "โอกาสเกิดและผลกระทบ"
      },
      {
        "en": "Cost and color",
        "th": "ต้นทุนและสี"
      }
    ]
  },
  {
    "id": 1100,
    "dom": 1,
    "question": "An unpatched software flaw is BEST described as what?",
    "options": [
      "Threat actor",
      "Vulnerability",
      "Safeguard",
      "Asset owner"
    ],
    "correct_idx": 1,
    "explanation": "A vulnerability is a weakness that could be exploited. An unpatched software flaw is such a weakness.\n- A: A threat actor is an entity that may cause harm, not the software flaw itself.\n- C: A safeguard protects against risk; an unpatched flaw creates exposure.\n- D: An asset owner is responsible for an asset rather than being a technical weakness.",
    "short_explanation_en": "A vulnerability is a weakness that could be exploited. An unpatched software flaw is such a weakness.",
    "question_th": "ข้อบกพร่องของซอฟต์แวร์ที่ยังไม่ได้ติดตั้งแพตช์จัดเป็นสิ่งใดได้เหมาะสมที่สุด?",
    "options_th": [
      "ผู้ก่อภัยคุกคาม (Threat actor)",
      "ช่องโหว่ (Vulnerability)",
      "มาตรการป้องกัน (Safeguard)",
      "เจ้าของสินทรัพย์ (Asset owner)"
    ],
    "explanation_th": "Vulnerability คือจุดอ่อนที่อาจถูกใช้โจมตี\n- A: Threat actor เป็นบุคคลหรือหน่วยงานที่อาจก่อความเสียหาย ไม่ใช่ข้อบกพร่องของซอฟต์แวร์\n- C: Safeguard ช่วยป้องกันความเสี่ยง แต่ข้อบกพร่องที่ยังไม่แก้ไขทำให้เกิดจุดอ่อน\n- D: Asset owner เป็นผู้รับผิดชอบสินทรัพย์ ไม่ใช่จุดอ่อนทางเทคนิค",
    "explanation_detail": {
      "correct": {
        "en": "A vulnerability is a weakness that could be exploited. An unpatched software flaw is such a weakness.",
        "th": "Vulnerability คือจุดอ่อนที่อาจถูกใช้โจมตี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A threat actor is an entity that may cause harm, not the software flaw itself.",
          "text_th": "Threat actor เป็นบุคคลหรือหน่วยงานที่อาจก่อความเสียหาย ไม่ใช่ข้อบกพร่องของซอฟต์แวร์"
        },
        {
          "letter": "C",
          "text_en": "A safeguard protects against risk; an unpatched flaw creates exposure.",
          "text_th": "Safeguard ช่วยป้องกันความเสี่ยง แต่ข้อบกพร่องที่ยังไม่แก้ไขทำให้เกิดจุดอ่อน"
        },
        {
          "letter": "D",
          "text_en": "An asset owner is responsible for an asset rather than being a technical weakness.",
          "text_th": "Asset owner เป็นผู้รับผิดชอบสินทรัพย์ ไม่ใช่จุดอ่อนทางเทคนิค"
        }
      ]
    }
  },
  {
    "id": 592,
    "dom": 1,
    "question": "A security manager leads a risk assessment workshop with cross-functional department heads. Because the organization has limited actuarial loss data, the team evaluates identified risks by assigning descriptive rankings of 'High', 'Medium', or 'Low' based on operational experience and collective consensus. Which risk assessment methodology is the manager using?",
    "options": [
      "Quantitative risk analysis",
      "Qualitative risk analysis",
      "Residual risk calculation",
      "Total cost of ownership analysis"
    ],
    "correct_idx": 1,
    "explanation": "The descriptive High/Medium/Low ratings and expert judgment make this qualitative risk analysis. Quantitative analysis uses numerical values with meaningful units and relationships; financial loss estimates are one example, not its only form.\nA: Quantitative analysis uses numerical estimates whose meaning and scale support comparison, such as loss amounts or occurrence frequencies. The supplied descriptive categories do not provide such measurements.\nC: Residual risk is the risk remaining after safeguards, not an analysis methodology.\nD: Total cost of ownership assesses acquisition and operating costs, not risk probability or impact.",
    "short_explanation_en": "Qualitative analysis uses descriptive categories and expert judgment; quantitative analysis requires meaningful numerical estimates.",
    "question_th": "ผู้จัดการฝ่ายความมั่นคงปลอดภัยจัดเวิร์กช็อปประเมินความเสี่ยงร่วมกับหัวหน้าแผนกต่างๆ เนื่องจากองค์กรมีข้อมูลสถิติความสูญเสียทางการเงินในอดีตอย่างจำกัด ทีมงานจึงประเมินความเสี่ยงที่พบโดยใช้การจัดอันดับเชิงพรรณนา เช่น 'สูง', 'ปานกลาง' หรือ 'ต่ำ' ตามประสบการณ์และการระดมสมองร่วมกัน ผู้จัดการกำลังใช้วิธีการประเมินความเสี่ยงแบบใด?",
    "options_th": [
      "การวิเคราะห์ความเสี่ยงเชิงปริมาณ (Quantitative risk analysis)",
      "การวิเคราะห์ความเสี่ยงเชิงคุณภาพ (Qualitative risk analysis)",
      "การคำนวณความเสี่ยงที่เหลืออยู่ (Residual risk calculation)",
      "การวิเคราะห์ต้นทุนรวมในการเป็นเจ้าของ (Total cost of ownership analysis)"
    ],
    "explanation_th": "การให้ระดับเชิงพรรณนา High/Medium/Low โดยอาศัยดุลยพินิจของผู้เชี่ยวชาญเป็นการวิเคราะห์ความเสี่ยงเชิงคุณภาพ ส่วนการวิเคราะห์เชิงปริมาณใช้ค่าตัวเลขที่มีหน่วยและความสัมพันธ์ที่มีความหมาย การประมาณความสูญเสียทางการเงินเป็นเพียงตัวอย่างหนึ่ง ไม่ใช่รูปแบบเดียว\nA: การวิเคราะห์เชิงปริมาณใช้ค่าประมาณตัวเลขที่มีความหมายและมาตราส่วนสำหรับเปรียบเทียบ เช่น มูลค่าความสูญเสียหรือความถี่การเกิดเหตุ ระดับเชิงพรรณนาในโจทย์ไม่ได้ให้ค่าการวัดลักษณะนั้น\nC: Residual risk คือความเสี่ยงที่ยังคงเหลืออยู่หลังใช้มาตรการควบคุม ไม่ใช่ชื่อวิธีประเมิน\nD: Total cost of ownership เป็นการคำนวณค่าใช้จ่ายในการจัดซื้อและดูแลรักษาระบบ ไม่ใช่การประเมินความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "The descriptive High/Medium/Low ratings and expert judgment make this qualitative risk analysis. Quantitative analysis uses numerical values with meaningful units and relationships; financial loss estimates are one example, not its only form.",
        "th": "การให้ระดับเชิงพรรณนา High/Medium/Low โดยอาศัยดุลยพินิจของผู้เชี่ยวชาญเป็นการวิเคราะห์ความเสี่ยงเชิงคุณภาพ ส่วนการวิเคราะห์เชิงปริมาณใช้ค่าตัวเลขที่มีหน่วยและความสัมพันธ์ที่มีความหมาย การประมาณความสูญเสียทางการเงินเป็นเพียงตัวอย่างหนึ่ง ไม่ใช่รูปแบบเดียว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Quantitative analysis uses numerical estimates whose meaning and scale support comparison, such as loss amounts or occurrence frequencies. The supplied descriptive categories do not provide such measurements.",
          "text_th": "การวิเคราะห์เชิงปริมาณใช้ค่าประมาณตัวเลขที่มีความหมายและมาตราส่วนสำหรับเปรียบเทียบ เช่น มูลค่าความสูญเสียหรือความถี่การเกิดเหตุ ระดับเชิงพรรณนาในโจทย์ไม่ได้ให้ค่าการวัดลักษณะนั้น"
        },
        {
          "letter": "C",
          "text_en": "Residual risk is the risk remaining after safeguards, not an analysis methodology.",
          "text_th": "Residual risk คือความเสี่ยงที่ยังคงเหลืออยู่หลังใช้มาตรการควบคุม ไม่ใช่ชื่อวิธีประเมิน"
        },
        {
          "letter": "D",
          "text_en": "Total cost of ownership assesses acquisition and operating costs, not risk probability or impact.",
          "text_th": "Total cost of ownership เป็นการคำนวณค่าใช้จ่ายในการจัดซื้อและดูแลรักษาระบบ ไม่ใช่การประเมินความเสี่ยง"
        }
      ]
    }
  },
  {
    "id": 1511,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which practice BEST limits disclosure of sensitive documents to unauthorized staff?",
    "options": [
      "Add redundant servers",
      "Restrict document access",
      "Check file hashes",
      "Increase storage capacity"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Redundant servers primarily support availability rather than restricting who can read sensitive documents.\nB. Correct: Restricting document access limits disclosure to the people authorized to read the information.\nC. Incorrect: Hash checks help detect content changes rather than controlling who can read documents.\nD. Incorrect: Additional storage capacity does not restrict access to sensitive information.",
    "short_explanation_en": "Restricting document access limits disclosure to the people authorized to read the information.",
    "question_th": "วิธีใดจำกัดการเปิดเผยเอกสารสำคัญแก่พนักงานที่ไม่มีสิทธิ์ได้ดีที่สุด?",
    "options_th": [
      "เพิ่มเซิร์ฟเวอร์สำรอง",
      "จำกัดสิทธิ์เข้าถึงเอกสาร",
      "ตรวจค่าแฮชไฟล์",
      "เพิ่มพื้นที่จัดเก็บ"
    ],
    "explanation_th": "A. ผิด: ช่วยความพร้อมใช้งาน\nB. ถูก: จำกัดผู้ที่อ่านข้อมูลได้\nC. ผิด: ตรวจการเปลี่ยนแปลง\nD. ผิด: ไม่จำกัดผู้ที่อ่านข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Restricting document access limits disclosure to the people authorized to read the information.",
        "th": "จำกัดผู้ที่อ่านข้อมูลได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Redundant servers primarily support availability rather than restricting who can read sensitive documents.",
          "text_th": "ช่วยความพร้อมใช้งาน"
        },
        {
          "letter": "C",
          "text_en": "Hash checks help detect content changes rather than controlling who can read documents.",
          "text_th": "ตรวจการเปลี่ยนแปลง"
        },
        {
          "letter": "D",
          "text_en": "Additional storage capacity does not restrict access to sensitive information.",
          "text_th": "ไม่จำกัดผู้ที่อ่านข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Restricting document access limits disclosure to the people authorized to read the information.",
        "th": "Confidentiality: จำกัดผู้ที่อ่านข้อมูลได้"
      }
    },
    "vocabulary": [
      {
        "en": "Add redundant servers",
        "th": "เพิ่มเซิร์ฟเวอร์สำรอง"
      },
      {
        "en": "Restrict document access",
        "th": "จำกัดสิทธิ์เข้าถึงเอกสาร"
      },
      {
        "en": "Check file hashes",
        "th": "ตรวจค่าแฮชไฟล์"
      },
      {
        "en": "Increase storage capacity",
        "th": "เพิ่มพื้นที่จัดเก็บ"
      }
    ]
  },
  {
    "id": 1128,
    "dom": 1,
    "question": "Which canon MOST directly addresses serving employers and clients competently?",
    "options": [
      "Protect society",
      "Act legally",
      "Provide diligent and competent service to principals",
      "Advance and protect the profession"
    ],
    "correct_idx": 2,
    "explanation": "The third canon requires diligent and competent service to principals, including the employers or clients to whom professional service is owed.\n- A: Protecting society is the first canon and has a broader public-interest focus.\n- B: Lawful conduct belongs to the second canon; the question specifically asks about competent service.\n- D: The fourth canon focuses on advancing and protecting the profession rather than directly stating the duty of competent service to principals.",
    "short_explanation_en": "The third canon requires diligent and competent service to principals, including the employers or clients to whom professional service is owed.",
    "question_th": "หลักจรรยาบรรณข้อใดกล่าวถึงการให้บริการแก่นายจ้างและลูกค้าอย่างมีความสามารถโดยตรงมากที่สุด?",
    "options_th": [
      "ปกป้องสังคม",
      "ประพฤติอย่างถูกกฎหมาย",
      "ให้บริการแก่ผู้ว่าจ้างและผู้รับบริการด้วยความรอบคอบและความสามารถ",
      "ส่งเสริมและปกป้องวิชาชีพ"
    ],
    "explanation_th": "Canon 3 ระบุให้บริการแก่ผู้ว่าจ้างหรือผู้รับบริการอย่างขยันรอบคอบและมีความสามารถ\n- A: การปกป้องสังคมเป็นหลักข้อแรกและมุ่งประโยชน์สาธารณะในวงกว้าง\n- B: การประพฤติถูกกฎหมายอยู่ในหลักข้อสอง แต่โจทย์ถามเรื่องการให้บริการอย่างมีความสามารถโดยเฉพาะ\n- D: หลักข้อสี่เน้นส่งเสริมและปกป้องวิชาชีพ ไม่ได้ระบุหน้าที่ให้บริการแก่ผู้ว่าจ้างอย่างมีความสามารถโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "The third canon requires diligent and competent service to principals, including the employers or clients to whom professional service is owed.",
        "th": "Canon 3 ระบุให้บริการแก่ผู้ว่าจ้างหรือผู้รับบริการอย่างขยันรอบคอบและมีความสามารถ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Protecting society is the first canon and has a broader public-interest focus.",
          "text_th": "การปกป้องสังคมเป็นหลักข้อแรกและมุ่งประโยชน์สาธารณะในวงกว้าง"
        },
        {
          "letter": "B",
          "text_en": "Lawful conduct belongs to the second canon; the question specifically asks about competent service.",
          "text_th": "การประพฤติถูกกฎหมายอยู่ในหลักข้อสอง แต่โจทย์ถามเรื่องการให้บริการอย่างมีความสามารถโดยเฉพาะ"
        },
        {
          "letter": "D",
          "text_en": "The fourth canon focuses on advancing and protecting the profession rather than directly stating the duty of competent service to principals.",
          "text_th": "หลักข้อสี่เน้นส่งเสริมและปกป้องวิชาชีพ ไม่ได้ระบุหน้าที่ให้บริการแก่ผู้ว่าจ้างอย่างมีความสามารถโดยตรง"
        }
      ]
    }
  },
  {
    "id": 1117,
    "dom": 1,
    "question": "Which document provides step-by-step instructions for resetting user passwords?",
    "options": [
      "Law",
      "Procedure",
      "Framework",
      "Risk appetite"
    ],
    "correct_idx": 1,
    "explanation": "A procedure describes the specific steps to perform a task, such as verifying a user and resetting their password.\n- A: A law creates legal obligations rather than documenting an organization's detailed reset workflow.\n- C: A framework organizes practices at a broader level rather than providing the specific reset steps.\n- D: Risk appetite expresses how much risk an organization is willing to pursue or retain, not task instructions.",
    "short_explanation_en": "A procedure describes the specific steps to perform a task, such as verifying a user and resetting their password.",
    "question_th": "เอกสารใดให้คำแนะนำทีละขั้นตอนสำหรับการรีเซ็ตรหัสผ่านผู้ใช้?",
    "options_th": [
      "กฎหมาย (Law)",
      "ขั้นตอนปฏิบัติ (Procedure)",
      "กรอบแนวทาง (Framework)",
      "ระดับความเสี่ยงที่ยอมรับได้ (Risk appetite)"
    ],
    "explanation_th": "Procedure ระบุขั้นตอนปฏิบัติ\n- A: กฎหมายสร้างหน้าที่ตามกฎหมาย ไม่ใช่บันทึกลำดับขั้นรีเซ็ตรหัสผ่านเฉพาะองค์กร\n- C: Framework จัดโครงสร้างแนวปฏิบัติในภาพรวม ไม่ได้ให้ขั้นตอนรีเซ็ตรหัสผ่านเฉพาะงาน\n- D: Risk appetite แสดงระดับความเสี่ยงที่องค์กรเต็มใจรับ ไม่ใช่คำแนะนำการปฏิบัติงาน",
    "explanation_detail": {
      "correct": {
        "en": "A procedure describes the specific steps to perform a task, such as verifying a user and resetting their password.",
        "th": "Procedure ระบุขั้นตอนปฏิบัติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A law creates legal obligations rather than documenting an organization's detailed reset workflow.",
          "text_th": "กฎหมายสร้างหน้าที่ตามกฎหมาย ไม่ใช่บันทึกลำดับขั้นรีเซ็ตรหัสผ่านเฉพาะองค์กร"
        },
        {
          "letter": "C",
          "text_en": "A framework organizes practices at a broader level rather than providing the specific reset steps.",
          "text_th": "Framework จัดโครงสร้างแนวปฏิบัติในภาพรวม ไม่ได้ให้ขั้นตอนรีเซ็ตรหัสผ่านเฉพาะงาน"
        },
        {
          "letter": "D",
          "text_en": "Risk appetite expresses how much risk an organization is willing to pursue or retain, not task instructions.",
          "text_th": "Risk appetite แสดงระดับความเสี่ยงที่องค์กรเต็มใจรับ ไม่ใช่คำแนะนำการปฏิบัติงาน"
        }
      ]
    }
  },
  {
    "id": 1512,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A written policy requires screen locking, but employees frequently forget. Which additional control BEST enforces the requirement?",
    "options": [
      "Configure automatic screen locking",
      "Print another copy of the same policy",
      "Remove login passwords",
      "Add a backup printer"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Automatic screen locking technically enforces the policy when the configured conditions occur, reducing reliance on employee memory.\nB. Incorrect: Another printed copy can communicate the policy but does not enforce screen locking automatically.\nC. Incorrect: Removing login passwords weakens protection rather than enforcing locking.\nD. Incorrect: A backup printer does not address unattended unlocked screens.",
    "short_explanation_en": "Automatic screen locking technically enforces the policy when the configured conditions occur, reducing reliance on employee memory.",
    "question_th": "นโยบายกำหนดให้ล็อกหน้าจอ แต่พนักงานมักลืม มาตรการเพิ่มเติมใดบังคับใช้ข้อกำหนดได้ดีที่สุด?",
    "options_th": [
      "ตั้งค่าล็อกหน้าจออัตโนมัติ",
      "พิมพ์นโยบายเดิมอีกฉบับ",
      "ลบรหัสผ่านเข้าสู่ระบบ",
      "เพิ่มเครื่องพิมพ์สำรอง"
    ],
    "explanation_th": "A. ถูก: ใช้เทคนิคบังคับใช้นโยบายโดยไม่พึ่งความจำ\nB. ผิด: ไม่บังคับใช้โดยอัตโนมัติ\nC. ผิด: ลดการป้องกัน\nD. ผิด: ไม่แก้ปัญหาล็อกหน้าจอ",
    "explanation_detail": {
      "correct": {
        "en": "Automatic screen locking technically enforces the policy when the configured conditions occur, reducing reliance on employee memory.",
        "th": "ใช้เทคนิคบังคับใช้นโยบายโดยไม่พึ่งความจำ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Another printed copy can communicate the policy but does not enforce screen locking automatically.",
          "text_th": "ไม่บังคับใช้โดยอัตโนมัติ"
        },
        {
          "letter": "C",
          "text_en": "Removing login passwords weakens protection rather than enforcing locking.",
          "text_th": "ลดการป้องกัน"
        },
        {
          "letter": "D",
          "text_en": "A backup printer does not address unattended unlocked screens.",
          "text_th": "ไม่แก้ปัญหาล็อกหน้าจอ"
        }
      ],
      "exam_tip": {
        "en": "Automatic screen locking technically enforces the policy when the configured conditions occur, reducing reliance on employee memory.",
        "th": "Control effectiveness: ใช้เทคนิคบังคับใช้นโยบายโดยไม่พึ่งความจำ"
      }
    },
    "vocabulary": [
      {
        "en": "Configure automatic screen locking",
        "th": "ตั้งค่าล็อกหน้าจออัตโนมัติ"
      },
      {
        "en": "Print another copy of the same policy",
        "th": "พิมพ์นโยบายเดิมอีกฉบับ"
      },
      {
        "en": "Remove login passwords",
        "th": "ลบรหัสผ่านเข้าสู่ระบบ"
      },
      {
        "en": "Add a backup printer",
        "th": "เพิ่มเครื่องพิมพ์สำรอง"
      }
    ]
  },
  {
    "id": 588,
    "dom": 1,
    "question": "An organization's security policy requires multi-factor authentication (MFA) for administrative access. A systems administrator logs in by entering an alphanumeric password and a four-digit numeric PIN on the login screen. Why does this authentication mechanism FAIL to satisfy the MFA requirement?",
    "options": [
      "A four-digit PIN does not provide sufficient cryptographic entropy for administrative accounts",
      "Both credentials belong to the same factor category of 'something you know'",
      "Multi-factor authentication requires at least three independent credential types",
      "PIN codes can only be processed when entered on an approved hardware security token"
    ],
    "correct_idx": 1,
    "explanation": "Multi-factor authentication (MFA) requires the presentation of two or more credentials drawn from independent factor categories: something you know (knowledge), something you have (possession), or something you are (biometrics). A password and a PIN are both knowledge-based credentials ('something you know'). Using two items from the same factor category still constitutes single-factor authentication, not multi-factor authentication. MFA requires two distinct categories, not necessarily three. PIN entropy and token format are implementation details that do not change factor taxonomy.",
    "short_explanation_en": "Multi-factor authentication requires credentials from at least two distinct, independent factor categories.",
    "question_th": "นโยบายความมั่นคงปลอดภัยขององค์กรกำหนดให้ต้องใช้ Multi-Factor Authentication (MFA) สำหรับการเข้าถึงระบบของผู้ดูแลระบบ ผู้ดูแลระบบคนหนึ่งล็อกอินเข้าสู่ระบบโดยกรอกรหัสผ่านตัวอักษรผสมตัวเลขและตามด้วยรหัส PIN ตัวเลข 4 หลักบนหน้าจอ เหตุใดกลไกการยืนยันตัวตนนี้จึงไม่ผ่านเกณฑ์ข้อกำหนด MFA?",
    "options_th": [
      "รหัส PIN 4 หลักมีความซับซ้อน (Entropy) ไม่เพียงพอสำหรับบัญชีผู้ดูแลระบบ",
      "ข้อมูลประจำตัวทั้งสองอย่างจัดอยู่ในประเภทปัจจัยเดียวกันคือ 'สิ่งที่คุณรู้' (Something you know)",
      "การยืนยันตัวตนแบบหลายปัจจัยจำเป็นต้องใช้ข้อมูลประจำตัวที่แตกต่างกันอย่างน้อย 3 ประเภทขึ้นไป",
      "รหัส PIN สามารถประมวลผลได้ก็ต่อเมื่อกดผ่านอุปกรณ์ฮาร์ดแวร์โทเคน (Hardware token) เท่านั้น"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Multi-Factor Authentication (MFA) ต้องใช้หลักฐานที่มาจากปัจจัยที่แตกต่างกันอย่างน้อย 2 ใน 3 ปัจจัย ได้แก่ สิ่งที่คุณรู้ (Know), สิ่งที่คุณมี (Have), และสิ่งที่คุณเป็น (Are) ทั้งรหัสผ่านและรหัส PIN จัดเป็น 'สิ่งที่คุณรู้' (Knowledge factor) ทั้งคู่ จึงยังคงเป็นการพิสูจน์ตัวตนแบบปัจจัยเดียว ไม่ใช่ MFA\n- ข้อ A ไม่ถูกต้อง: แม้ PIN 4 หลักจะสั้น แต่นั่นไม่ใช่เหตุผลทางนิยามที่ทำให้ไม่เป็น MFA\n- ข้อ C ไม่ถูกต้อง: MFA พื้นฐานต้องการเพียง 2 ปัจจัยที่ต่างกัน (Two-factor) ไม่จำเป็นต้องถึง 3 ปัจจัยเสมอไป\n- ข้อ D ไม่ถูกต้อง: PIN สามารถตั้งและกรอกผ่านซอฟต์แวร์ได้ ไม่จำกัดเฉพาะฮาร์ดแวร์โทเคน",
    "explanation_detail": {
      "correct": {
        "en": "The password and the PIN entered on this login screen are both knowledge factors: something you know. Two secrets of the same factor type do not meet the requirement for multiple distinct authentication factors.",
        "th": "รหัสผ่านและ PIN ที่กรอกบนหน้าจอล็อกอินนี้เป็นปัจจัยประเภทสิ่งที่คุณรู้ (Knowledge factor) ทั้งคู่ การใช้ความลับสองอย่างในปัจจัยประเภทเดียวกันจึงไม่ตรงตามข้อกำหนดที่ต้องใช้ปัจจัยต่างประเภทกันของ MFA"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "PIN strength matters to security, but its length does not change its factor category. Even a longer PIN combined only with a password would still use knowledge factors.",
          "text_th": "ความแข็งแรงของ PIN มีผลต่อความปลอดภัย แต่ความยาวไม่ได้เปลี่ยนประเภทปัจจัย แม้ใช้ PIN ที่ยาวขึ้นร่วมกับรหัสผ่านเพียงอย่างเดียวก็ยังเป็นปัจจัยประเภทสิ่งที่คุณรู้"
        },
        {
          "letter": "C",
          "text_en": "MFA requires at least two distinct factor types, not necessarily three. The problem here is that both supplied secrets have the same type.",
          "text_th": "MFA ต้องใช้ปัจจัยต่างประเภทกันอย่างน้อยสองประเภท ไม่จำเป็นต้องครบสามประเภท ปัญหาในโจทย์คือความลับทั้งสองอย่างเป็นปัจจัยประเภทเดียวกัน"
        },
        {
          "letter": "D",
          "text_en": "A PIN can be entered in software or used to activate an authenticator. It is not restricted to hardware-token entry; a PIN plus a password alone does not demonstrate possession of such a token.",
          "text_th": "PIN สามารถกรอกผ่านซอฟต์แวร์หรือใช้ปลดล็อกสิ่งที่ใช้พิสูจน์ตัวตนได้ ไม่ได้จำกัดว่าต้องกรอกบนฮาร์ดแวร์โทเคน และ PIN ร่วมกับรหัสผ่านเพียงอย่างเดียวไม่ได้แสดงว่าผู้ใช้ครอบครองโทเคนดังกล่าว"
        }
      ]
    }
  },
  {
    "id": 1119,
    "dom": 1,
    "question": "Which is MOST likely to be legally enforceable by a government?",
    "options": [
      "Regulation",
      "Team checklist",
      "Optional guideline",
      "Personal preference"
    ],
    "correct_idx": 0,
    "explanation": "A government regulation can impose legally enforceable obligations within its applicable jurisdiction and scope.\n- B: A team checklist is an internal working aid, not inherently a government-enforceable rule.\n- C: An optional guideline provides advice and is not inherently a binding government requirement.\n- D: Personal preference does not itself create a legal obligation.",
    "short_explanation_en": "A government regulation can impose legally enforceable obligations within its applicable jurisdiction and scope.",
    "question_th": "ข้อใดมีแนวโน้มมากที่สุดที่จะมีผลบังคับใช้ทางกฎหมายโดยรัฐบาล?",
    "options_th": [
      "กฎระเบียบ (Regulation)",
      "รายการตรวจสอบของทีม",
      "แนวทางแนะนำที่เลือกใช้ได้",
      "ความชอบส่วนบุคคล"
    ],
    "explanation_th": "Regulation มีผลบังคับตามกฎหมายในเขตอำนาจที่เกี่ยวข้อง\n- B: รายการตรวจสอบของทีมเป็นเครื่องมือทำงานภายใน ไม่ได้เป็นข้อบังคับของรัฐโดยตัวมันเอง\n- C: แนวทางที่เลือกใช้ได้เป็นคำแนะนำ ไม่ได้เป็นข้อกำหนดของรัฐที่มีผลผูกพันโดยตัวมันเอง\n- D: ความชอบส่วนบุคคลไม่ได้สร้างหน้าที่ตามกฎหมายด้วยตัวมันเอง",
    "explanation_detail": {
      "correct": {
        "en": "A government regulation can impose legally enforceable obligations within its applicable jurisdiction and scope.",
        "th": "Regulation มีผลบังคับตามกฎหมายในเขตอำนาจที่เกี่ยวข้อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A team checklist is an internal working aid, not inherently a government-enforceable rule.",
          "text_th": "รายการตรวจสอบของทีมเป็นเครื่องมือทำงานภายใน ไม่ได้เป็นข้อบังคับของรัฐโดยตัวมันเอง"
        },
        {
          "letter": "C",
          "text_en": "An optional guideline provides advice and is not inherently a binding government requirement.",
          "text_th": "แนวทางที่เลือกใช้ได้เป็นคำแนะนำ ไม่ได้เป็นข้อกำหนดของรัฐที่มีผลผูกพันโดยตัวมันเอง"
        },
        {
          "letter": "D",
          "text_en": "Personal preference does not itself create a legal obligation.",
          "text_th": "ความชอบส่วนบุคคลไม่ได้สร้างหน้าที่ตามกฎหมายด้วยตัวมันเอง"
        }
      ]
    }
  },
  {
    "id": 1513,
    "dom": 1,
    "difficulty": "medium",
    "question": "A supplier's security certification expires during a contract. What action BEST demonstrates ongoing due diligence?",
    "options": [
      "Review current evidence and reassess supplier risk",
      "Ignore the expiry date",
      "Assume the old certificate is sufficient forever",
      "Delete the supplier records"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Review current evidence and reassess the supplier's risk rather than relying indefinitely on an expired certification; diligence continues during the relationship.\nB. Incorrect: Ignoring expiry omits information relevant to the current assurance assessment.\nC. Incorrect: An old certificate does not establish that the current certified status or control effectiveness remains unchanged.\nD. Incorrect: Deleting supplier records destroys useful assurance evidence rather than updating it.",
    "short_explanation_en": "Review current evidence and reassess the supplier's risk rather than relying indefinitely on an expired certification; diligence continues during the relationship.",
    "question_th": "ใบรับรองความปลอดภัยของผู้ขายหมดอายุระหว่างสัญญา การกระทำใดแสดงการตรวจสอบอย่างรอบคอบต่อเนื่องได้ดีที่สุด?",
    "options_th": [
      "ตรวจหลักฐานปัจจุบันและประเมินความเสี่ยงผู้ขายใหม่",
      "ละเลยวันหมดอายุ",
      "ถือว่าใบรับรองเดิมเพียงพอตลอดไป",
      "ลบข้อมูลผู้ขาย"
    ],
    "explanation_th": "A. ถูก: ตรวจสอบความเหมาะสมอย่างต่อเนื่อง\nB. ผิด: ไม่ประเมินหลักฐานใหม่\nC. ผิด: ไม่ตรวจสถานะปัจจุบัน\nD. ผิด: สูญเสียหลักฐาน",
    "explanation_detail": {
      "correct": {
        "en": "Review current evidence and reassess the supplier's risk rather than relying indefinitely on an expired certification; diligence continues during the relationship.",
        "th": "ตรวจสอบความเหมาะสมอย่างต่อเนื่อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Ignoring expiry omits information relevant to the current assurance assessment.",
          "text_th": "ไม่ประเมินหลักฐานใหม่"
        },
        {
          "letter": "C",
          "text_en": "An old certificate does not establish that the current certified status or control effectiveness remains unchanged.",
          "text_th": "ไม่ตรวจสถานะปัจจุบัน"
        },
        {
          "letter": "D",
          "text_en": "Deleting supplier records destroys useful assurance evidence rather than updating it.",
          "text_th": "สูญเสียหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Review current evidence and reassess the supplier's risk rather than relying indefinitely on an expired certification; diligence continues during the relationship.",
        "th": "Due diligence: ตรวจสอบความเหมาะสมอย่างต่อเนื่อง"
      }
    },
    "vocabulary": [
      {
        "en": "Review current evidence and reassess supplier risk",
        "th": "ตรวจหลักฐานปัจจุบันและประเมินความเสี่ยงผู้ขายใหม่"
      },
      {
        "en": "Ignore the expiry date",
        "th": "ละเลยวันหมดอายุ"
      },
      {
        "en": "Assume the old certificate is sufficient forever",
        "th": "ถือว่าใบรับรองเดิมเพียงพอตลอดไป"
      },
      {
        "en": "Delete the supplier records",
        "th": "ลบข้อมูลผู้ขาย"
      }
    ]
  },
  {
    "id": 595,
    "dom": 1,
    "question": "A healthcare provider explores implementing an experimental generative artificial intelligence platform to summarize patient consultation audio recordings. Following a security and compliance assessment, the compliance committee determines that the legal liability and privacy breach risks exceed organizational tolerance, and current vendor safeguards cannot sufficiently guarantee data protection. Consequently, the organization decides not to purchase or deploy the AI platform. Which risk treatment strategy was applied?",
    "options": [
      "Risk Avoidance",
      "Risk Mitigation",
      "Risk Transfer",
      "Risk Acceptance"
    ],
    "correct_idx": 0,
    "explanation": "Declining to deploy this platform avoids the exposure associated with using it. This is avoidance of the specified activity, not a claim that all healthcare or privacy risks disappear.\nB: Mitigation would use safeguards to reduce risk while continuing with the activity, rather than declining deployment.\nC: Risk transfer would involve shifting financial exposure via insurance or contracts.\nD: Acceptance would retain the identified risk through an informed decision by an authorized party. It does not mean ignoring possible impacts; the organization instead declines the activity here.",
    "short_explanation_en": "Risk avoidance eliminates exposure by deciding not to engage in or by discontinuing a risky activity.",
    "question_th": "ผู้ให้บริการทางการแพทย์แห่งหนึ่งกำลังพิจารณานำแพลตฟอร์มปัญญาประดิษฐ์ (AI) แบบ Generative มาใช้สรุปเสียงการให้คำปรึกษาแก่ผู้ป่วย หลังจากการประเมินด้านความปลอดภัยและการปฏิบัติตามกฎหมาย คณะกรรมการพบว่าความเสี่ยงด้านความรับผิดชอบทางกฎหมายและข้อมูลรั่วไหลสูงเกินกว่าระดับที่องค์กรยอมรับได้ และมาตรการควบคุมที่ผู้ขายมีอยู่ในปัจจุบันยังไม่รัดกุมเพียงพอ องค์กรจึงตัดสินใจไม่จัดซื้อและไม่ใช้งานแพลตฟอร์ม AI นี้ องค์กรใช้กลยุทธ์จัดการความเสี่ยงข้อใด?",
    "options_th": [
      "การหลีกเลี่ยงความเสี่ยง (Risk Avoidance)",
      "การบรรเทาความเสี่ยง (Risk Mitigation)",
      "การโอนย้ายความเสี่ยง (Risk Transfer)",
      "การยอมรับความเสี่ยง (Risk Acceptance)"
    ],
    "explanation_th": "การไม่นำแพลตฟอร์มนี้มาใช้เป็นการหลีกเลี่ยงความเสี่ยงที่เกิดจากการใช้งานแพลตฟอร์มนั้น เป็นการหลีกเลี่ยงกิจกรรมที่ระบุ ไม่ได้หมายความว่าความเสี่ยงด้านสุขภาพหรือความเป็นส่วนตัวทั้งหมดจะหายไป\nB: Mitigation ใช้มาตรการลดความเสี่ยงโดยยังดำเนินกิจกรรมต่อ ต่างจากการตัดสินใจไม่นำระบบมาใช้\nC: Risk Transfer คือการผลักภาระความสูญเสียทางการเงินไปให้ผู้อื่น เช่น ทำประกันภัย\nD: Acceptance คือการคงรับความเสี่ยงที่ระบุไว้โดยผู้มีอำนาจตัดสินใจอย่างมีข้อมูล ไม่ใช่การเพิกเฉยต่อผลกระทบที่อาจเกิดขึ้น แต่ในโจทย์องค์กรเลือกไม่ดำเนินกิจกรรมนั้น",
    "explanation_detail": {
      "correct": {
        "en": "Declining to deploy this platform avoids the exposure associated with using it. This is avoidance of the specified activity, not a claim that all healthcare or privacy risks disappear.",
        "th": "การไม่นำแพลตฟอร์มนี้มาใช้เป็นการหลีกเลี่ยงความเสี่ยงที่เกิดจากการใช้งานแพลตฟอร์มนั้น เป็นการหลีกเลี่ยงกิจกรรมที่ระบุ ไม่ได้หมายความว่าความเสี่ยงด้านสุขภาพหรือความเป็นส่วนตัวทั้งหมดจะหายไป"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Mitigation would use safeguards to reduce risk while continuing with the activity, rather than declining deployment.",
          "text_th": "Mitigation ใช้มาตรการลดความเสี่ยงโดยยังดำเนินกิจกรรมต่อ ต่างจากการตัดสินใจไม่นำระบบมาใช้"
        },
        {
          "letter": "C",
          "text_en": "Risk transfer would involve shifting financial exposure via insurance or contracts.",
          "text_th": "Risk Transfer คือการผลักภาระความสูญเสียทางการเงินไปให้ผู้อื่น เช่น ทำประกันภัย"
        },
        {
          "letter": "D",
          "text_en": "Acceptance would retain the identified risk through an informed decision by an authorized party. It does not mean ignoring possible impacts; the organization instead declines the activity here.",
          "text_th": "Acceptance คือการคงรับความเสี่ยงที่ระบุไว้โดยผู้มีอำนาจตัดสินใจอย่างมีข้อมูล ไม่ใช่การเพิกเฉยต่อผลกระทบที่อาจเกิดขึ้น แต่ในโจทย์องค์กรเลือกไม่ดำเนินกิจกรรมนั้น"
        }
      ]
    }
  },
  {
    "id": 1098,
    "dom": 1,
    "question": "An employee has verified identity but requests a resource outside assigned permissions. What should the system do?",
    "options": [
      "Grant access after login",
      "Deny unauthorized access",
      "Disable all logging",
      "Share administrator credentials"
    ],
    "correct_idx": 1,
    "explanation": "Authentication proves an identity claim but does not grant unrestricted permissions. Authorization must deny access outside the employee's assigned rights.\n- A: Successful login alone does not authorize every requested resource.\n- C: Disabling logging removes useful accountability and does not enforce permissions.\n- D: Sharing administrator credentials bypasses access restrictions and weakens accountability.",
    "short_explanation_en": "Authentication proves an identity claim but does not grant unrestricted permissions. Authorization must deny access outside the employee's assigned rights.",
    "question_th": "พนักงานพิสูจน์ตัวตนสำเร็จแล้ว แต่ขอเข้าถึงทรัพยากรที่อยู่นอกสิทธิ์ที่ได้รับ ระบบควรทำอย่างไร?",
    "options_th": [
      "อนุญาตการเข้าถึงเมื่อเข้าสู่ระบบแล้ว",
      "ปฏิเสธการเข้าถึงที่ไม่ได้รับอนุญาต",
      "ปิดการบันทึกเหตุการณ์ทั้งหมด",
      "แบ่งปันข้อมูลรับรองของผู้ดูแลระบบ"
    ],
    "explanation_th": "พิสูจน์ตัวตนสำเร็จไม่ได้แปลว่ามีสิทธิ์ทุกอย่าง\n- A: การเข้าสู่ระบบสำเร็จเพียงอย่างเดียวไม่ได้ให้สิทธิ์ทุกทรัพยากรที่ร้องขอ\n- C: การปิดบันทึกเหตุการณ์ทำให้สูญเสียหลักฐานที่มีประโยชน์ และไม่ได้บังคับใช้สิทธิ์\n- D: การแบ่งปันข้อมูลรับรองผู้ดูแลระบบข้ามข้อจำกัดการเข้าถึงและทำให้ตรวจสอบผู้กระทำได้ยากขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "Authentication proves an identity claim but does not grant unrestricted permissions. Authorization must deny access outside the employee's assigned rights.",
        "th": "พิสูจน์ตัวตนสำเร็จไม่ได้แปลว่ามีสิทธิ์ทุกอย่าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Successful login alone does not authorize every requested resource.",
          "text_th": "การเข้าสู่ระบบสำเร็จเพียงอย่างเดียวไม่ได้ให้สิทธิ์ทุกทรัพยากรที่ร้องขอ"
        },
        {
          "letter": "C",
          "text_en": "Disabling logging removes useful accountability and does not enforce permissions.",
          "text_th": "การปิดบันทึกเหตุการณ์ทำให้สูญเสียหลักฐานที่มีประโยชน์ และไม่ได้บังคับใช้สิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "Sharing administrator credentials bypasses access restrictions and weakens accountability.",
          "text_th": "การแบ่งปันข้อมูลรับรองผู้ดูแลระบบข้ามข้อจำกัดการเข้าถึงและทำให้ตรวจสอบผู้กระทำได้ยากขึ้น"
        }
      ]
    }
  },
  {
    "id": 1514,
    "dom": 1,
    "difficulty": "easy",
    "question": "A company requires every managed laptop to use an approved encryption configuration. What document BEST defines this mandatory technical baseline?",
    "options": [
      "Optional guideline",
      "Standard",
      "Audit log",
      "Risk register"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An optional guideline does not express the mandatory baseline described.\nB. Correct: A standard defines consistent mandatory requirements such as the approved laptop encryption configuration.\nC. Incorrect: An audit log records activity rather than specifying a mandatory configuration baseline.\nD. Incorrect: A risk register tracks risk information rather than specifying the required device configuration.",
    "short_explanation_en": "A standard defines consistent mandatory requirements such as the approved laptop encryption configuration.",
    "question_th": "บริษัทกำหนดให้แล็ปท็อปทุกเครื่องใช้ค่าการเข้ารหัสที่อนุมัติ เอกสารใดเหมาะที่สุดในการกำหนดเกณฑ์ทางเทคนิคบังคับนี้?",
    "options_th": [
      "แนวทางสมัครใจ",
      "มาตรฐาน",
      "บันทึกตรวจสอบ",
      "ทะเบียนความเสี่ยง"
    ],
    "explanation_th": "A. ผิด: ไม่สื่อข้อบังคับ\nB. ถูก: ระบุข้อกำหนดที่สม่ำเสมอและวัดได้\nC. ผิด: เก็บกิจกรรม\nD. ผิด: ติดตามความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "A standard defines consistent mandatory requirements such as the approved laptop encryption configuration.",
        "th": "ระบุข้อกำหนดที่สม่ำเสมอและวัดได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An optional guideline does not express the mandatory baseline described.",
          "text_th": "ไม่สื่อข้อบังคับ"
        },
        {
          "letter": "C",
          "text_en": "An audit log records activity rather than specifying a mandatory configuration baseline.",
          "text_th": "เก็บกิจกรรม"
        },
        {
          "letter": "D",
          "text_en": "A risk register tracks risk information rather than specifying the required device configuration.",
          "text_th": "ติดตามความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "A standard defines consistent mandatory requirements such as the approved laptop encryption configuration.",
        "th": "Standards: ระบุข้อกำหนดที่สม่ำเสมอและวัดได้"
      }
    },
    "vocabulary": [
      {
        "en": "Optional guideline",
        "th": "แนวทางสมัครใจ"
      },
      {
        "en": "Standard",
        "th": "มาตรฐาน"
      },
      {
        "en": "Audit log",
        "th": "บันทึกตรวจสอบ"
      },
      {
        "en": "Risk register",
        "th": "ทะเบียนความเสี่ยง"
      }
    ]
  },
  {
    "id": 1267,
    "dom": 1,
    "question": "Which governance element provides recommended practices that allow flexibility based on organizational circumstances?",
    "options": [
      "Regulations",
      "Guidelines",
      "Mandatory standards",
      "Procedures"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Applicable regulations impose obligations rather than merely suggesting flexible practices.\nB. Correct: Guidelines offer recommended approaches that can be adapted while still meeting applicable mandatory requirements.\nC. Incorrect: Mandatory standards specify requirements that must be met within their scope; they are not optional recommendations.\nD. Incorrect: Procedures explain detailed steps for performing a task; flexibility in recommended practices is the distinguishing clue here.",
    "short_explanation_en": "Guidelines offer recommended approaches that can be adapted while still meeting applicable mandatory requirements.",
    "question_th": "องค์ประกอบด้านการกำกับดูแลใดให้แนวปฏิบัติที่แนะนำและสามารถปรับเปลี่ยนได้ตามสถานการณ์ขององค์กร?",
    "options_th": [
      "กฎระเบียบ",
      "แนวทางปฏิบัติ",
      "มาตรฐานที่บังคับใช้",
      "ขั้นตอนปฏิบัติ"
    ],
    "explanation_th": "A. ผิด — กฎระเบียบที่มีผลใช้บังคับกำหนดหน้าที่ที่ต้องปฏิบัติ ไม่ใช่เพียงแนะนำแนวปฏิบัติที่ยืดหยุ่น\nB. ถูก — แนวทางปฏิบัติให้คำแนะนำที่ปรับใช้ได้ โดยยังต้องเป็นไปตามข้อกำหนดที่บังคับใช้\nC. ผิด — มาตรฐานที่บังคับใช้ระบุข้อกำหนดที่ต้องปฏิบัติตามภายในขอบเขตของมาตรฐาน ไม่ใช่คำแนะนำให้เลือกทำ\nD. ผิด — ขั้นตอนปฏิบัติอธิบายวิธีทำงานเป็นลำดับขั้น แต่จุดชี้ขาดในโจทย์คือคำแนะนำที่ปรับใช้ได้",
    "explanation_detail": {
      "correct": {
        "en": "Guidelines offer recommended approaches that can be adapted while still meeting applicable mandatory requirements.",
        "th": "แนวทางปฏิบัติให้คำแนะนำที่ปรับใช้ได้ โดยยังต้องเป็นไปตามข้อกำหนดที่บังคับใช้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Applicable regulations impose obligations rather than merely suggesting flexible practices.",
          "text_th": "กฎระเบียบที่มีผลใช้บังคับกำหนดหน้าที่ที่ต้องปฏิบัติ ไม่ใช่เพียงแนะนำแนวปฏิบัติที่ยืดหยุ่น"
        },
        {
          "letter": "C",
          "text_en": "Mandatory standards specify requirements that must be met within their scope; they are not optional recommendations.",
          "text_th": "มาตรฐานที่บังคับใช้ระบุข้อกำหนดที่ต้องปฏิบัติตามภายในขอบเขตของมาตรฐาน ไม่ใช่คำแนะนำให้เลือกทำ"
        },
        {
          "letter": "D",
          "text_en": "Procedures explain detailed steps for performing a task; flexibility in recommended practices is the distinguishing clue here.",
          "text_th": "ขั้นตอนปฏิบัติอธิบายวิธีทำงานเป็นลำดับขั้น แต่จุดชี้ขาดในโจทย์คือคำแนะนำที่ปรับใช้ได้"
        }
      ],
      "exam_tip": {
        "en": "Classify the content by its force and purpose: recommended approaches indicate guidelines; required criteria indicate mandatory standards.",
        "th": "จำแนกจากสถานะและวัตถุประสงค์ของเนื้อหา คำแนะนำสื่อถึงแนวทางปฏิบัติ ส่วนเกณฑ์ที่ต้องทำตามสื่อถึงมาตรฐานที่บังคับใช้"
      }
    }
  },
  {
    "id": 1060,
    "dom": 1,
    "question": "One access-control platform denies unapproved badge entry at a door. The same platform also supplies historical entry records for an officer to identify unauthorized attempts during review. Which classification best describes these two uses?",
    "options": [
      "Detective for the entry decision; preventive for the record review",
      "Preventive for the entry decision; detective for the record review",
      "Corrective for both because one platform performs both tasks",
      "Directive for both because access policy governs the platform"
    ],
    "correct_idx": 1,
    "explanation": "Control functions depend on use. Denying entry prevents the specified access, while reviewing records discovers attempted violations.\n\nA: This reverses enforcement at entry and later discovery from records.\nC: Neither stated task restores damage, and one product can perform different functions.\nD: Being governed by policy does not make every implemented function directive.",
    "short_explanation_en": "Control functions depend on use. Denying entry prevents the specified access, while reviewing records discovers attempted violations.",
    "question_th": "แพลตฟอร์มควบคุมการเข้าถึงหนึ่งระบบปฏิเสธบัตรที่ไม่ได้รับอนุมัติเมื่อใช้เข้าประตู ระบบเดียวกันยังให้บันทึกการเข้าย้อนหลังเพื่อให้เจ้าหน้าที่ค้นหาความพยายามเข้าที่ไม่ได้รับอนุญาตระหว่างทบทวน ข้อใดจัดหน้าที่ของการใช้ทั้งสองแบบได้ดีที่สุด?",
    "options_th": [
      "ตรวจจับสำหรับการตัดสินให้เข้า; ป้องกันสำหรับการทบทวนบันทึก",
      "ป้องกันสำหรับการตัดสินให้เข้า; ตรวจจับสำหรับการทบทวนบันทึก",
      "แก้ไขฟื้นสภาพทั้งสองแบบเพราะทำโดยแพลตฟอร์มเดียวกัน",
      "ชี้นำทั้งสองแบบเพราะนโยบายเข้าถึงกำกับแพลตฟอร์ม"
    ],
    "explanation_th": "หน้าที่ของมาตรการขึ้นกับการใช้ การปฏิเสธการเข้าป้องกันการเข้าถึงที่ระบุ ส่วนการทบทวนบันทึกค้นพบความพยายามละเมิด\n\nA: เป็นการสลับระหว่างการบังคับขณะเข้าและการค้นพบภายหลังจากบันทึก\nC: ไม่มีงานใดฟื้นสภาพความเสียหาย และผลิตภัณฑ์เดียวทำหน้าที่ได้ต่างกัน\nD: การถูกกำกับด้วยนโยบายไม่ได้ทำให้ทุกหน้าที่ที่นำไปใช้กลายเป็นมาตรการชี้นำ",
    "explanation_detail": {
      "correct": {
        "en": "Control functions depend on use. Denying entry prevents the specified access, while reviewing records discovers attempted violations.",
        "th": "หน้าที่ของมาตรการขึ้นกับการใช้ การปฏิเสธการเข้าป้องกันการเข้าถึงที่ระบุ ส่วนการทบทวนบันทึกค้นพบความพยายามละเมิด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This reverses enforcement at entry and later discovery from records.",
          "text_th": "เป็นการสลับระหว่างการบังคับขณะเข้าและการค้นพบภายหลังจากบันทึก"
        },
        {
          "letter": "C",
          "text_en": "Neither stated task restores damage, and one product can perform different functions.",
          "text_th": "ไม่มีงานใดฟื้นสภาพความเสียหาย และผลิตภัณฑ์เดียวทำหน้าที่ได้ต่างกัน"
        },
        {
          "letter": "D",
          "text_en": "Being governed by policy does not make every implemented function directive.",
          "text_th": "การถูกกำกับด้วยนโยบายไม่ได้ทำให้ทุกหน้าที่ที่นำไปใช้กลายเป็นมาตรการชี้นำ"
        }
      ]
    }
  },
  {
    "id": 1515,
    "dom": 1,
    "difficulty": "medium-plus",
    "question": "A clinic needs emergency access to patient records while limiting unnecessary disclosure. Which approach BEST balances these goals?",
    "options": [
      "Controlled emergency access with audit logs",
      "Block all emergency access",
      "Give everyone permanent full access",
      "Delete patient records after each visit"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Controlled emergency access with logs supports necessary timely care while restricting and auditing exceptional disclosure; approvals, scope and review must follow policy.\nB. Incorrect: Blocking all emergency access can prevent necessary care and harm availability.\nC. Incorrect: Permanent full access for everyone permits unnecessary disclosure and excessive privileges.\nD. Incorrect: Routine deletion after every visit can undermine necessary care and applicable retention requirements.",
    "short_explanation_en": "Controlled emergency access with logs supports necessary timely care while restricting and auditing exceptional disclosure; approvals, scope and review must follow policy.",
    "question_th": "คลินิกต้องเข้าถึงข้อมูลผู้ป่วยในเหตุฉุกเฉินพร้อมจำกัดการเปิดเผยที่ไม่จำเป็น วิธีใดสมดุลที่สุด?",
    "options_th": [
      "สิทธิ์ฉุกเฉินที่ควบคุมพร้อมบันทึกตรวจสอบ",
      "ปิดกั้นสิทธิ์ฉุกเฉินทั้งหมด",
      "ให้ทุกคนมีสิทธิ์เต็มถาวร",
      "ลบข้อมูลหลังการตรวจทุกครั้ง"
    ],
    "explanation_th": "A. ถูก: รองรับการเข้าถึงจำเป็นและตรวจสอบได้\nB. ผิด: กระทบการรักษาและความพร้อมใช้งาน\nC. ผิด: เปิดเผยเกินจำเป็น\nD. ผิด: อาจขัดข้อกำหนดและความจำเป็นทางคลินิก",
    "explanation_detail": {
      "correct": {
        "en": "Controlled emergency access with logs supports necessary timely care while restricting and auditing exceptional disclosure; approvals, scope and review must follow policy.",
        "th": "รองรับการเข้าถึงจำเป็นและตรวจสอบได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Blocking all emergency access can prevent necessary care and harm availability.",
          "text_th": "กระทบการรักษาและความพร้อมใช้งาน"
        },
        {
          "letter": "C",
          "text_en": "Permanent full access for everyone permits unnecessary disclosure and excessive privileges.",
          "text_th": "เปิดเผยเกินจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Routine deletion after every visit can undermine necessary care and applicable retention requirements.",
          "text_th": "อาจขัดข้อกำหนดและความจำเป็นทางคลินิก"
        }
      ],
      "exam_tip": {
        "en": "Controlled emergency access with logs supports necessary timely care while restricting and auditing exceptional disclosure; approvals, scope and review must follow policy.",
        "th": "CIA trade-offs: รองรับการเข้าถึงจำเป็นและตรวจสอบได้"
      }
    },
    "vocabulary": [
      {
        "en": "Controlled emergency access with audit logs",
        "th": "สิทธิ์ฉุกเฉินที่ควบคุมพร้อมบันทึกตรวจสอบ"
      },
      {
        "en": "Block all emergency access",
        "th": "ปิดกั้นสิทธิ์ฉุกเฉินทั้งหมด"
      },
      {
        "en": "Give everyone permanent full access",
        "th": "ให้ทุกคนมีสิทธิ์เต็มถาวร"
      },
      {
        "en": "Delete patient records after each visit",
        "th": "ลบข้อมูลหลังการตรวจทุกครั้ง"
      }
    ]
  },
  {
    "id": 1110,
    "dom": 1,
    "question": "An intrusion detection system alerts staff about suspicious traffic. Which function is PRIMARY?",
    "options": [
      "Detective",
      "Corrective",
      "Recovery",
      "Deterrent"
    ],
    "correct_idx": 0,
    "explanation": "An intrusion detection system primarily detects suspicious activity and alerts staff so it can be investigated.\n- B: A corrective control remedies a problem; an alert alone does not correct it.\n- C: A recovery control restores operations after disruption rather than issuing an alert.\n- D: A deterrent discourages an attempted action; this system is described as detecting traffic.",
    "short_explanation_en": "An intrusion detection system primarily detects suspicious activity and alerts staff so it can be investigated.",
    "question_th": "ระบบตรวจจับการบุกรุกแจ้งเตือนเจ้าหน้าที่เกี่ยวกับทราฟฟิกที่น่าสงสัย หน้าที่หลักคือข้อใด?",
    "options_th": [
      "ตรวจจับ (Detective)",
      "แก้ไข (Corrective)",
      "กู้คืน (Recovery)",
      "ยับยั้ง (Deterrent)"
    ],
    "explanation_th": "IDS เน้นตรวจจับและแจ้งเตือน\n- B: มาตรการแก้ไขทำให้ปัญหาดีขึ้น แต่การแจ้งเตือนเพียงอย่างเดียวยังไม่ได้แก้ปัญหา\n- C: มาตรการกู้คืนฟื้นการดำเนินงานหลังหยุดชะงัก ไม่ใช่แจ้งเตือน\n- D: มาตรการยับยั้งทำให้ไม่อยากลงมือ แต่โจทย์อธิบายระบบที่ตรวจจับทราฟฟิก",
    "explanation_detail": {
      "correct": {
        "en": "An intrusion detection system primarily detects suspicious activity and alerts staff so it can be investigated.",
        "th": "IDS เน้นตรวจจับและแจ้งเตือน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A corrective control remedies a problem; an alert alone does not correct it.",
          "text_th": "มาตรการแก้ไขทำให้ปัญหาดีขึ้น แต่การแจ้งเตือนเพียงอย่างเดียวยังไม่ได้แก้ปัญหา"
        },
        {
          "letter": "C",
          "text_en": "A recovery control restores operations after disruption rather than issuing an alert.",
          "text_th": "มาตรการกู้คืนฟื้นการดำเนินงานหลังหยุดชะงัก ไม่ใช่แจ้งเตือน"
        },
        {
          "letter": "D",
          "text_en": "A deterrent discourages an attempted action; this system is described as detecting traffic.",
          "text_th": "มาตรการยับยั้งทำให้ไม่อยากลงมือ แต่โจทย์อธิบายระบบที่ตรวจจับทราฟฟิก"
        }
      ]
    }
  },
  {
    "id": 606,
    "dom": 1,
    "question": "A system administrator routinely applies verified operating system security updates, maintains current anti-malware signatures on endpoints, and changes factory-default passwords on newly installed network switches before deployment. These routine, prudent operational measures reflect which professional security principle?",
    "options": [
      "Due Care",
      "Due Diligence",
      "Risk Avoidance",
      "Separation of Duties"
    ],
    "correct_idx": 0,
    "explanation": "Due Care is the practice of taking reasonable, prudent, and responsible operational actions under the circumstances to protect assets, enforce security controls, and mitigate known risks ('doing the right things' to protect the organization). Routine activities like applying security patches, maintaining antivirus definitions, and changing default passwords are core examples of practicing Due Care. Due Diligence, by contrast, is the analytical and investigative process of researching, assessing, and evaluating risk and control adequacy ('knowing what needs to be done'). Risk avoidance eliminates activities altogether, and separation of duties divides tasks among multiple people.",
    "short_explanation_en": "Due Care is the implementation of reasonable, prudent actions and operational safeguards to protect assets from harm.",
    "question_th": "ผู้ดูแลระบบปฏิบัติการหมั่นลงแพตช์ความมั่นคงปลอดภัยของระบบปฏิบัติการที่ผ่านการตรวจสอบแล้วตามกำหนดเวลาอย่างสม่ำเสมอ อัปเดตฐานข้อมูลแอนติไวรัสบนเครื่องลูกข่าย และเปลี่ยนรหัสผ่านเริ่มต้นจากโรงงาน (Default passwords) บนอุปกรณ์สวิตช์เครือข่ายตัวใหม่ก่อนนำไปใช้งานจริง การดำเนินการที่รอบคอบและเหมาะสมตามปกตินี้สะท้อนถึงหลักการวิชาชีพใด?",
    "options_th": [
      "ความใส่ใจตามสมควรในการปฏิบัติหน้าที่ (Due Care)",
      "ความรอบคอบในการตรวจสอบและประเมิน (Due Diligence)",
      "การหลีกเลี่ยงความเสี่ยง (Risk Avoidance)",
      "การแบ่งแยกหน้าที่ความรับผิดชอบ (Separation of Duties)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Due Care (การปฏิบัติหน้าที่ด้วยความใส่ใจตามสมควร) คือการลงมือกระทำอย่างถูกต้อง รอบคอบ และมีความรับผิดชอบในการปกป้องดูแลระบบและทรัพย์สิน เช่น การลงแพตช์อย่างสม่ำเสมอ การเปลี่ยนรหัสผ่านเริ่มต้น และการเปิดใช้งานแอนติไวรัส (เน้นการ 'ลงมือทำ' เพื่อปกป้อง)\n- ข้อ B ไม่ถูกต้อง: Due Diligence คือการตรวจสอบ วิเคราะห์ และประเมินสถานการณ์ล่วงหน้าอย่างละเอียดรอบคอบ (เน้นการ 'ตรวจสอบ/ประเมิน' ก่อนและระหว่างดำเนินการ)\n- ข้อ C ไม่ถูกต้อง: Risk Avoidance คือการยกเลิกไม่ทำกิจกรรมเพื่อไม่ให้มีความเสี่ยง\n- ข้อ D ไม่ถูกต้อง: Separation of Duties คือการแยกหน้าที่สำคัญออกจากกันเพื่อป้องกันการทุจริต",
    "explanation_detail": {
      "correct": {
        "en": "Due Care is the practice of taking reasonable, prudent, and responsible operational actions under the circumstances to protect assets, enforce security controls, and mitigate known risks ('doing the right things' to protect the organization). Routine activities like applying security patches, maintaining antivirus definitions, and changing default passwords are core examples of practicing Due Care.",
        "th": "Due Care (การปฏิบัติหน้าที่ด้วยความใส่ใจตามสมควร) คือการลงมือกระทำอย่างถูกต้อง รอบคอบ และมีความรับผิดชอบในการปกป้องดูแลระบบและทรัพย์สิน เช่น การลงแพตช์อย่างสม่ำเสมอ การเปลี่ยนรหัสผ่านเริ่มต้น และการเปิดใช้งานแอนติไวรัส (เน้นการ 'ลงมือทำ' เพื่อปกป้อง)"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Due Diligence, by contrast, is the analytical and investigative process of researching, assessing, and evaluating risk and control adequacy ('knowing what needs to be done').",
          "text_th": "Due Diligence คือการตรวจสอบ วิเคราะห์ และประเมินสถานการณ์ล่วงหน้าอย่างละเอียดรอบคอบ (เน้นการ 'ตรวจสอบ/ประเมิน' ก่อนและระหว่างดำเนินการ)"
        },
        {
          "letter": "C",
          "text_en": "Risk avoidance eliminates activities altogether to avoid risk exposure.",
          "text_th": "Risk Avoidance คือการยกเลิกไม่ทำกิจกรรมเพื่อไม่ให้มีความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Separation of duties divides sensitive tasks among multiple people to prevent fraud.",
          "text_th": "Separation of Duties คือการแยกหน้าที่สำคัญออกจากกันเพื่อป้องกันการทุจริต"
        }
      ],
      "exam_tip": {
        "en": "Due Care = Prudent Action / Implementation ('Doing the right thing'); Due Diligence = Thorough Investigation / Verification ('Knowing the right thing').",
        "th": "Due Care = การลงมือปฏิบัติอย่างรอบคอบ (Doing the right thing); Due Diligence = การตรวจสอบหาข้อเท็จจริงอย่างละเอียด (Knowing the right thing)"
      }
    }
  },
  {
    "id": 1516,
    "dom": 1,
    "difficulty": "medium",
    "question": "A company buys cyber insurance with a deductible and exclusions. Which statement is MOST accurate?",
    "options": [
      "Some financial risk remains with the company",
      "All cyber risks disappear",
      "Security controls are no longer needed",
      "The insurer owns every business decision"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Deductibles, exclusions and coverage limits leave some financial consequences with the company, so transfer is partial.\nB. Incorrect: Insurance does not remove the underlying cyber threats or every consequence.\nC. Incorrect: Coverage does not replace necessary safeguards or compliance obligations.\nD. Incorrect: An insurance policy does not hand every business decision to the insurer.",
    "short_explanation_en": "Deductibles, exclusions and coverage limits leave some financial consequences with the company, so transfer is partial.",
    "question_th": "บริษัทซื้อประกันไซเบอร์ที่มีค่าเสียหายส่วนแรกและข้อยกเว้น ข้อใดถูกต้องที่สุด?",
    "options_th": [
      "ความเสี่ยงทางการเงินบางส่วนยังอยู่กับบริษัท",
      "ความเสี่ยงไซเบอร์ทั้งหมดหายไป",
      "ไม่ต้องมีมาตรการอีก",
      "ผู้รับประกันเป็นเจ้าของทุกการตัดสินใจ"
    ],
    "explanation_th": "A. ถูก: ประกันถ่ายโอนเฉพาะส่วนที่คุ้มครอง\nB. ผิด: ประกันไม่กำจัดภัย\nC. ผิด: ยังต้องป้องกันและปฏิบัติตามข้อกำหนด\nD. ผิด: ไม่ใช่ผลของประกัน",
    "explanation_detail": {
      "correct": {
        "en": "Deductibles, exclusions and coverage limits leave some financial consequences with the company, so transfer is partial.",
        "th": "ประกันถ่ายโอนเฉพาะส่วนที่คุ้มครอง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Insurance does not remove the underlying cyber threats or every consequence.",
          "text_th": "ประกันไม่กำจัดภัย"
        },
        {
          "letter": "C",
          "text_en": "Coverage does not replace necessary safeguards or compliance obligations.",
          "text_th": "ยังต้องป้องกันและปฏิบัติตามข้อกำหนด"
        },
        {
          "letter": "D",
          "text_en": "An insurance policy does not hand every business decision to the insurer.",
          "text_th": "ไม่ใช่ผลของประกัน"
        }
      ],
      "exam_tip": {
        "en": "Deductibles, exclusions and coverage limits leave some financial consequences with the company, so transfer is partial.",
        "th": "Risk transfer: ประกันถ่ายโอนเฉพาะส่วนที่คุ้มครอง"
      }
    },
    "vocabulary": [
      {
        "en": "Some financial risk remains with the company",
        "th": "ความเสี่ยงทางการเงินบางส่วนยังอยู่กับบริษัท"
      },
      {
        "en": "All cyber risks disappear",
        "th": "ความเสี่ยงไซเบอร์ทั้งหมดหายไป"
      },
      {
        "en": "Security controls are no longer needed",
        "th": "ไม่ต้องมีมาตรการอีก"
      },
      {
        "en": "The insurer owns every business decision",
        "th": "ผู้รับประกันเป็นเจ้าของทุกการตัดสินใจ"
      }
    ]
  },
  {
    "id": 1270,
    "dom": 1,
    "question": "Management implements appropriate security controls after discovering a significant vulnerability. Which professional responsibility is best demonstrated?",
    "options": [
      "Due care",
      "Due diligence",
      "Risk transfer",
      "Risk avoidance"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Due care is best demonstrated by taking reasonable protective action, here implementing appropriate controls for a known vulnerability.\nB. Incorrect: Due diligence includes careful investigation and review and can overlap with due care; the action emphasized here is deploying safeguards.\nC. Incorrect: Risk transfer shifts specified consequences to another party; deploying the organization's own controls does not describe that.\nD. Incorrect: Risk avoidance removes the risky activity or exposure; adding controls generally reduces risk while the activity continues.",
    "short_explanation_en": "Due care is best demonstrated by taking reasonable protective action, here implementing appropriate controls for a known vulnerability.",
    "question_th": "ฝ่ายบริหารนำมาตรการรักษาความปลอดภัยที่เหมาะสมมาใช้หลังพบช่องโหว่สำคัญ การกระทำนี้แสดงถึงความรับผิดชอบทางวิชาชีพข้อใดมากที่สุด?",
    "options_th": [
      "การใช้ความระมัดระวังและลงมือป้องกันอย่างเหมาะสม",
      "การตรวจสอบอย่างรอบคอบ",
      "การถ่ายโอนความเสี่ยง",
      "การหลีกเลี่ยงความเสี่ยง"
    ],
    "explanation_th": "A. ถูก — การนำมาตรการที่เหมาะสมมาใช้รับมือช่องโหว่ที่ทราบแล้วเป็นการปกป้องอย่างสมเหตุสมผล จึงแสดงถึง due care ได้ชัดที่สุด\nB. ผิด — Due diligence รวมถึงการตรวจสอบและทบทวนอย่างรอบคอบ และอาจเกี่ยวข้องกับ due care แต่โจทย์นี้เน้นการนำมาตรการป้องกันมาใช้\nC. ผิด — การถ่ายโอนความเสี่ยงให้บุคคลอื่นรับผลกระทบบางส่วน แต่การใช้มาตรการขององค์กรเองไม่ได้แสดงถึงการถ่ายโอน\nD. ผิด — การหลีกเลี่ยงความเสี่ยงคือการยกเลิกกิจกรรมหรือการเผชิญความเสี่ยง ส่วนการเพิ่มมาตรการมักลดความเสี่ยงขณะยังทำกิจกรรมนั้นต่อ",
    "explanation_detail": {
      "correct": {
        "en": "Due care is best demonstrated by taking reasonable protective action, here implementing appropriate controls for a known vulnerability.",
        "th": "การนำมาตรการที่เหมาะสมมาใช้รับมือช่องโหว่ที่ทราบแล้วเป็นการปกป้องอย่างสมเหตุสมผล จึงแสดงถึง due care ได้ชัดที่สุด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Due diligence includes careful investigation and review and can overlap with due care; the action emphasized here is deploying safeguards.",
          "text_th": "Due diligence รวมถึงการตรวจสอบและทบทวนอย่างรอบคอบ และอาจเกี่ยวข้องกับ due care แต่โจทย์นี้เน้นการนำมาตรการป้องกันมาใช้"
        },
        {
          "letter": "C",
          "text_en": "Risk transfer shifts specified consequences to another party; deploying the organization's own controls does not describe that.",
          "text_th": "การถ่ายโอนความเสี่ยงให้บุคคลอื่นรับผลกระทบบางส่วน แต่การใช้มาตรการขององค์กรเองไม่ได้แสดงถึงการถ่ายโอน"
        },
        {
          "letter": "D",
          "text_en": "Risk avoidance removes the risky activity or exposure; adding controls generally reduces risk while the activity continues.",
          "text_th": "การหลีกเลี่ยงความเสี่ยงคือการยกเลิกกิจกรรมหรือการเผชิญความเสี่ยง ส่วนการเพิ่มมาตรการมักลดความเสี่ยงขณะยังทำกิจกรรมนั้นต่อ"
        }
      ],
      "exam_tip": {
        "en": "Choose the best characterization of the stated action; reasonable safeguards demonstrate due care, supported by ongoing diligence.",
        "th": "เลือกแนวคิดที่ตรงกับการกระทำมากที่สุด การป้องกันอย่างสมเหตุสมผลแสดงถึง due care และอาศัย due diligence อย่างต่อเนื่องได้"
      }
    }
  },
  {
    "id": 1104,
    "dom": 1,
    "question": "Management knowingly proceeds with a low-risk activity without new controls. Which response is this?",
    "options": [
      "Accept",
      "Transfer",
      "Avoid",
      "Mitigate"
    ],
    "correct_idx": 0,
    "explanation": "Risk acceptance is an informed decision by the authorized decision-maker to retain a risk without adding further treatment at that time.\n- B: No insurer or other party is taking on the exposure in this scenario.\n- C: Avoidance would discontinue the activity, but management continues it.\n- D: Mitigation would introduce measures to reduce risk, which the scenario does not describe.",
    "short_explanation_en": "Risk acceptance is an informed decision by the authorized decision-maker to retain a risk without adding further treatment at that time.",
    "question_th": "ฝ่ายบริหารรับทราบความเสี่ยงแล้วและดำเนินกิจกรรมที่มีความเสี่ยงต่ำต่อไปโดยไม่เพิ่มมาตรการควบคุม นี่คือการตอบสนองแบบใด?",
    "options_th": [
      "ยอมรับ (Accept)",
      "ถ่ายโอน (Transfer)",
      "หลีกเลี่ยง (Avoid)",
      "ลดความเสี่ยง (Mitigate)"
    ],
    "explanation_th": "รับความเสี่ยงโดยผู้มีอำนาจตัดสินใจคือ Acceptance\n- B: โจทย์ไม่ได้ระบุว่ามีบริษัทประกันหรือบุคคลอื่นรับความเสี่ยงไป\n- C: การหลีกเลี่ยงต้องยุติกิจกรรม แต่ฝ่ายบริหารยังดำเนินต่อ\n- D: การลดความเสี่ยงต้องมีมาตรการลดความเสี่ยง ซึ่งโจทย์ไม่ได้ระบุว่ามีการเพิ่มมาตรการ",
    "explanation_detail": {
      "correct": {
        "en": "Risk acceptance is an informed decision by the authorized decision-maker to retain a risk without adding further treatment at that time.",
        "th": "รับความเสี่ยงโดยผู้มีอำนาจตัดสินใจคือ Acceptance"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "No insurer or other party is taking on the exposure in this scenario.",
          "text_th": "โจทย์ไม่ได้ระบุว่ามีบริษัทประกันหรือบุคคลอื่นรับความเสี่ยงไป"
        },
        {
          "letter": "C",
          "text_en": "Avoidance would discontinue the activity, but management continues it.",
          "text_th": "การหลีกเลี่ยงต้องยุติกิจกรรม แต่ฝ่ายบริหารยังดำเนินต่อ"
        },
        {
          "letter": "D",
          "text_en": "Mitigation would introduce measures to reduce risk, which the scenario does not describe.",
          "text_th": "การลดความเสี่ยงต้องมีมาตรการลดความเสี่ยง ซึ่งโจทย์ไม่ได้ระบุว่ามีการเพิ่มมาตรการ"
        }
      ]
    }
  },
  {
    "id": 1517,
    "dom": 1,
    "difficulty": "easy",
    "question": "Which ISC2 canon places society, the common good and public trust first?",
    "options": [
      "Canon 1",
      "Canon 4",
      "Canon 3",
      "Canon 2"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Canon 1 prioritizes society, the common good, public trust and infrastructure.\nB. Incorrect: Canon 4 concerns advancing and protecting the profession.\nC. Incorrect: Canon 3 concerns diligent and competent service to principals.\nD. Incorrect: Canon 2 concerns honest, just, responsible and lawful conduct.",
    "short_explanation_en": "Canon 1 prioritizes society, the common good, public trust and infrastructure.",
    "question_th": "หลักจรรยาบรรณ ISC2 ข้อใดให้ความสำคัญกับสังคม ประโยชน์ส่วนรวม และความไว้วางใจสาธารณะ?",
    "options_th": [
      "หลักข้อ 1",
      "หลักข้อ 4",
      "หลักข้อ 3",
      "หลักข้อ 2"
    ],
    "explanation_th": "A. ถูก: ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน\nB. ผิด: พัฒนาและปกป้องวิชาชีพ\nC. ผิด: ให้บริการอย่างขยันและมีความสามารถแก่ผู้ว่าจ้าง\nD. ผิด: เน้นความซื่อสัตย์และการกระทำที่ถูกกฎหมาย",
    "explanation_detail": {
      "correct": {
        "en": "Canon 1 prioritizes society, the common good, public trust and infrastructure.",
        "th": "ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Canon 4 concerns advancing and protecting the profession.",
          "text_th": "พัฒนาและปกป้องวิชาชีพ"
        },
        {
          "letter": "C",
          "text_en": "Canon 3 concerns diligent and competent service to principals.",
          "text_th": "ให้บริการอย่างขยันและมีความสามารถแก่ผู้ว่าจ้าง"
        },
        {
          "letter": "D",
          "text_en": "Canon 2 concerns honest, just, responsible and lawful conduct.",
          "text_th": "เน้นความซื่อสัตย์และการกระทำที่ถูกกฎหมาย"
        }
      ],
      "exam_tip": {
        "en": "Canon 1 prioritizes society, the common good, public trust and infrastructure.",
        "th": "Canon 1: ปกป้องสังคม ประโยชน์ส่วนรวม ความไว้วางใจและโครงสร้างพื้นฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "Canon 1",
        "th": "หลักข้อ 1"
      },
      {
        "en": "Canon 4",
        "th": "หลักข้อ 4"
      },
      {
        "en": "Canon 3",
        "th": "หลักข้อ 3"
      },
      {
        "en": "Canon 2",
        "th": "หลักข้อ 2"
      }
    ]
  },
  {
    "id": 605,
    "dom": 1,
    "question": "A bank protects its core customer banking application using perimeter firewalls, internal network segmentation, host-based endpoint protection, multi-factor authentication, database-level encryption, and continuous log auditing. Why is this multi-tiered architecture considered superior to relying solely on a powerful perimeter firewall?",
    "options": [
      "It implements Defense in Depth, ensuring that if a perimeter control fails or is bypassed, complementary internal layers continue to protect the critical asset",
      "It completely eliminates the requirement for ongoing vulnerability management and security patching",
      "It eliminates single points of failure by ensuring that every security control performs identical functional operations",
      "It ensures that technical controls operate independently of organizational security policies and management oversight"
    ],
    "correct_idx": 0,
    "explanation": "Defense in Depth (or layered security) is the defensive practice of deploying multiple complementary, overlapping security controls across technical, administrative, and physical domains. The core rationale is that no single security control is infallible; if an attacker penetrates or bypasses perimeter firewalls, subsequent layers—such as host-based protection, multi-factor authentication, and database encryption—still protect the underlying asset. Defense in depth does not eliminate the need for patching or vulnerability management, nor does it mean controls operate without policy.",
    "short_explanation_en": "Defense in depth uses complementary layers to reduce reliance on a single control; effectiveness still depends on their design, operation and shared dependencies.",
    "question_th": "ธนาคารแห่งหนึ่งปกป้องแอปพลิเคชันระบบการเงินโดยใช้ไฟร์วอลล์ที่ขอบเขตเครือข่าย, การแบ่งเซกเมนต์เครือข่ายภายใน, การป้องกันที่เครื่องแม่ข่าย, การยืนยันตัวตนแบบหลายปัจจัย, การเข้ารหัสฐานข้อมูล, และการตรวจสอบ Log อย่างต่อเนื่อง เหตุใดสถาปัตยกรรมแบบหลายชั้นนี้จึงเหนือกว่าการพึ่งพาเพียงไฟร์วอลล์รอบนอกที่ทรงประสิทธิภาพเพียงอย่างเดียว?",
    "options_th": [
      "เป็นการใช้หลักการป้องกันแบบเชิงลึก (Defense in Depth) ทำให้หากการควบคุมรอบนอกล้มเหลวหรือถูกบายพาส เลเยอร์ชั้นในที่เสริมกันจะยังคงปกป้องทรัพยากรสำคัญต่อไปได้",
      "ช่วยขจัดความจำเป็นในการจัดการช่องโหว่และการลงแพตช์ระบบอย่างต่อเนื่องได้อย่างสิ้นเชิง",
      "ช่วยกำจัดจุดล้มเหลวเดี่ยวโดยทำให้แน่ใจว่ามาตรการควบคุมทุกตัวทำงานในฟังก์ชันที่เหมือนกันทุกประการ",
      "ทำให้มาตรการควบคุมทางเทคนิคสามารถทำงานได้โดยไม่ต้องขึ้นกับนโยบายขององค์กรหรือการกำกับดูแลของผู้บริหาร"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Defense in Depth (การป้องกันแบบเชิงลึก) คือการวางมาตรการควบคุมหลายระดับที่สอดประสานกัน เพื่อให้แน่ใจว่าหากด่านป้องกันชั้นใดชั้นหนึ่งล้มเหลวหรือถูกเจาะ ด่านชั้นต่อๆ ไป (เช่น การจำกัดสิทธิ์ การเข้ารหัสข้อมูล การยืนยันตัวตน) จะยังคงทำหน้าที่ปกป้องข้อมูลสำคัญอยู่\n- ข้อ B ไม่ถูกต้อง: Defense in Depth ไม่ได้ทำให้ยกเลิกการลงแพตช์ได้ การอัปเดตระบบยังคงจำเป็นอย่างยิ่ง\n- ข้อ C ไม่ถูกต้อง: การควบคุมแต่ละชั้นมีหน้าที่หลากหลายและเสริมกัน ไม่ได้ทำงานเหมือนกันทุกประการ\n- ข้อ D ไม่ถูกต้อง: มาตรการทางเทคนิคทั้งหมดต้องขับเคลื่อนและสอดคล้องกับนโยบายของผู้บริหารเสมอ",
    "explanation_detail": {
      "correct": {
        "en": "Defense in Depth (or layered security) is the defensive practice of deploying multiple complementary, overlapping security controls across technical, administrative, and physical domains. The core rationale is that no single security control is infallible; if an attacker penetrates or bypasses perimeter firewalls, subsequent layers—such as host-based protection, multi-factor authentication, and database encryption—still protect the underlying asset.",
        "th": "Defense in Depth (การป้องกันแบบเชิงลึก) คือการวางมาตรการควบคุมหลายระดับที่สอดประสานกัน เพื่อให้แน่ใจว่าหากด่านป้องกันชั้นใดชั้นหนึ่งล้มเหลวหรือถูกเจาะ ด่านชั้นต่อๆ ไป (เช่น การจำกัดสิทธิ์ การเข้ารหัสข้อมูล การยืนยันตัวตน) จะยังคงทำหน้าที่ปกป้องข้อมูลสำคัญอยู่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Defense in depth does not eliminate the need for patching or vulnerability management; regular maintenance remains essential.",
          "text_th": "Defense in Depth ไม่ได้ทำให้ยกเลิกการลงแพตช์ได้ การอัปเดตระบบยังคงจำเป็นอย่างยิ่ง"
        },
        {
          "letter": "C",
          "text_en": "Controls across layers perform diverse and complementary functions, not identical operations.",
          "text_th": "การควบคุมแต่ละชั้นมีหน้าที่หลากหลายและเสริมกัน ไม่ได้ทำงานเหมือนกันทุกประการ"
        },
        {
          "letter": "D",
          "text_en": "Technical controls must always align with and be driven by organizational security policies.",
          "text_th": "มาตรการทางเทคนิคทั้งหมดต้องขับเคลื่อนและสอดคล้องกับนโยบายของผู้บริหารเสมอ"
        }
      ]
    }
  },
  {
    "id": 1122,
    "dom": 1,
    "question": "Who is ultimately accountable for establishing organizational security direction?",
    "options": [
      "Organizational leadership/governance",
      "Only the help desk",
      "Only external auditors",
      "Every visitor equally"
    ],
    "correct_idx": 0,
    "explanation": "Organizational leadership and governance are ultimately accountable for establishing security direction, even when implementation duties are delegated.\n- B: The help desk performs operational support but does not alone own organizational security direction.\n- C: External auditors assess evidence and controls; they do not replace leadership's accountability.\n- D: Visitors must follow applicable rules but do not share leadership's responsibility for setting direction.",
    "short_explanation_en": "Organizational leadership and governance are ultimately accountable for establishing security direction, even when implementation duties are delegated.",
    "question_th": "ใครเป็นผู้รับผิดชอบสูงสุดในการกำหนดทิศทางความปลอดภัยขององค์กร?",
    "options_th": [
      "ผู้นำองค์กรหรือฝ่ายกำกับดูแล",
      "ฝ่ายช่วยเหลือผู้ใช้เท่านั้น",
      "ผู้ตรวจสอบภายนอกเท่านั้น",
      "ผู้มาเยือนทุกคนอย่างเท่าเทียมกัน"
    ],
    "explanation_th": "ผู้บริหารและธรรมาภิบาลองค์กรรับผิดชอบทิศทางและการกำกับดูแล\n- B: ฝ่ายช่วยเหลือผู้ใช้ทำงานสนับสนุน แต่ไม่ได้รับผิดชอบทิศทางความปลอดภัยขององค์กรเพียงฝ่ายเดียว\n- C: ผู้ตรวจสอบภายนอกประเมินหลักฐานและมาตรการ ไม่ได้รับผิดชอบแทนผู้นำองค์กร\n- D: ผู้มาเยือนต้องทำตามกฎที่เกี่ยวข้อง แต่ไม่ได้มีความรับผิดชอบในการกำหนดทิศทางเทียบเท่าผู้นำ",
    "explanation_detail": {
      "correct": {
        "en": "Organizational leadership and governance are ultimately accountable for establishing security direction, even when implementation duties are delegated.",
        "th": "ผู้บริหารและธรรมาภิบาลองค์กรรับผิดชอบทิศทางและการกำกับดูแล"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The help desk performs operational support but does not alone own organizational security direction.",
          "text_th": "ฝ่ายช่วยเหลือผู้ใช้ทำงานสนับสนุน แต่ไม่ได้รับผิดชอบทิศทางความปลอดภัยขององค์กรเพียงฝ่ายเดียว"
        },
        {
          "letter": "C",
          "text_en": "External auditors assess evidence and controls; they do not replace leadership's accountability.",
          "text_th": "ผู้ตรวจสอบภายนอกประเมินหลักฐานและมาตรการ ไม่ได้รับผิดชอบแทนผู้นำองค์กร"
        },
        {
          "letter": "D",
          "text_en": "Visitors must follow applicable rules but do not share leadership's responsibility for setting direction.",
          "text_th": "ผู้มาเยือนต้องทำตามกฎที่เกี่ยวข้อง แต่ไม่ได้มีความรับผิดชอบในการกำหนดทิศทางเทียบเท่าผู้นำ"
        }
      ]
    }
  },
  {
    "id": 1518,
    "dom": 1,
    "difficulty": "medium",
    "question": "Which document BEST tracks identified risks, owners and treatment status?",
    "options": [
      "Network cable diagram",
      "Employee attendance sheet",
      "Risk register",
      "Password list"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A cable diagram shows network connections rather than risk ownership and treatment progress.\nB. Incorrect: Attendance records do not maintain identified cybersecurity risks and their treatment status.\nC. Correct: A risk register records identified risks, accountable owners and treatment or monitoring status.\nD. Incorrect: A password list is not a risk-management register and creates separate credential-protection concerns.",
    "short_explanation_en": "A risk register records identified risks, accountable owners and treatment or monitoring status.",
    "question_th": "เอกสารใดเหมาะที่สุดสำหรับติดตามความเสี่ยง ผู้รับผิดชอบ และสถานะการจัดการ?",
    "options_th": [
      "แผนผังสายเครือข่าย",
      "ใบบันทึกเวลาพนักงาน",
      "ทะเบียนความเสี่ยง",
      "รายการรหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: แสดงการเชื่อมต่อ\nB. ผิด: ไม่ติดตามความเสี่ยง\nC. ถูก: รวมข้อมูลเพื่อบริหารและติดตาม\nD. ผิด: ไม่ใช่ทะเบียนความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "A risk register records identified risks, accountable owners and treatment or monitoring status.",
        "th": "รวมข้อมูลเพื่อบริหารและติดตาม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A cable diagram shows network connections rather than risk ownership and treatment progress.",
          "text_th": "แสดงการเชื่อมต่อ"
        },
        {
          "letter": "B",
          "text_en": "Attendance records do not maintain identified cybersecurity risks and their treatment status.",
          "text_th": "ไม่ติดตามความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "A password list is not a risk-management register and creates separate credential-protection concerns.",
          "text_th": "ไม่ใช่ทะเบียนความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "A risk register records identified risks, accountable owners and treatment or monitoring status.",
        "th": "Risk register: รวมข้อมูลเพื่อบริหารและติดตาม"
      }
    },
    "vocabulary": [
      {
        "en": "Network cable diagram",
        "th": "แผนผังสายเครือข่าย"
      },
      {
        "en": "Employee attendance sheet",
        "th": "ใบบันทึกเวลาพนักงาน"
      },
      {
        "en": "Risk register",
        "th": "ทะเบียนความเสี่ยง"
      },
      {
        "en": "Password list",
        "th": "รายการรหัสผ่าน"
      }
    ]
  },
  {
    "id": 602,
    "dom": 1,
    "question": "A high-security corporate research facility mounts brightly colored, illuminated warning signs along its external perimeter boundary reading: 'WARNING: Restricted Property. 24-Hour Armed Patrols and Continuous Closed-Circuit Video Surveillance in Progress.' In terms of functional control types, what is the PRIMARY purpose of these warning signs?",
    "options": [
      "Deterrent control",
      "Preventive control",
      "Detective control",
      "Corrective control"
    ],
    "correct_idx": 0,
    "explanation": "A Deterrent control aims to discourage would-be attackers or trespassers from attempting unauthorized actions by making them aware of the risks, consequences, and likelihood of detection. Warning signs and visible notices function primarily as deterrents. In contrast, a preventive control physically or technically stops an action (such as a locked gate). A detective control identifies and records an incident when it happens (such as the video camera recording the footage). A corrective control restores or repairs damage after an event occurs.",
    "short_explanation_en": "A deterrent control aims to discourage individuals from attempting unauthorized actions by increasing perceived risk and consequences.",
    "question_th": "ศูนย์วิจัยความปลอดภัยสูงแห่งหนึ่งติดตั้งป้ายเตือนไฟส่องสว่างสีสันสะดุดตาตามแนวรั้วภายนอกอาคาร ระบุว่า: 'คำเตือน: เขตหวงห้าม มีเจ้าหน้าที่รักษาความปลอดภัยติดอาวุธลาดตระเวนตลอด 24 ชั่วโมงและบันทึกภาพด้วยกล้องวงจรปิดตลอดเวลา' ในแง่ของฟังก์ชันการทำงาน (Functional control types) วัตถุประสงค์หลักของป้ายเตือนนี้คือข้อใด?",
    "options_th": [
      "การควบคุมเชิงยับยั้ง (Deterrent control)",
      "การควบคุมเชิงป้องกัน (Preventive control)",
      "การควบคุมเชิงตรวจจับ (Detective control)",
      "การควบคุมเชิงแก้ไข (Corrective control)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การควบคุมเชิงยับยั้ง (Deterrent control) มีหน้าที่หลักในการขัดขวางหรือทำให้ผู้ประสงค์ร้ายเกิดความกลัวและเปลี่ยนใจไม่ก่อเหตุ ป้ายเตือนที่มองเห็นได้ชัดเจนเป็นตัวอย่างคลาสสิกของการควบคุมเชิงยับยั้ง\n- ข้อ B ไม่ถูกต้อง: Preventive control ต้องสามารถหยุดยั้งทางกายภาพหรือเทคนิคได้จริง เช่น ประตูล็อกหรือกำแพง (ป้ายเตือนหยุดคนเดินผ่านไม่ได้จริง)\n- ข้อ C ไม่ถูกต้อง: Detective control คือสิ่งที่ตรวจจับและแจ้งเตือน เช่น ตัวกล้องวงจรปิดหรือเซ็นเซอร์ตรวจจับความเคลื่อนไหว\n- ข้อ D ไม่ถูกต้อง: Corrective control ใช้แก้ไขฟื้นฟูหลังเกิดเหตุ เช่น การกู้คืนข้อมูลจากสำเนาสำรอง",
    "explanation_detail": {
      "correct": {
        "en": "A Deterrent control aims to discourage would-be attackers or trespassers from attempting unauthorized actions by making them aware of the risks, consequences, and likelihood of detection. Warning signs and visible notices function primarily as deterrents.",
        "th": "Deterrent Control (การควบคุมเชิงป้องปราม) มีเป้าหมายเพื่อยับยั้ง ข่มขวัญ หรือทำให้ผู้ไม่หวังดีเปลี่ยนใจล้มเลิกการกระทำความผิด โดยการแจ้งเตือนให้ทราบถึงความเสี่ยงและบทลงโทษ เช่น ป้ายเตือนทรัพย์สินส่วนบุคคล"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A preventive control physically or technically stops an action before it can occur (such as a locked security gate).",
          "text_th": "Preventive control ทำหน้าที่สกัดกั้นหรือหยุดยั้งการกระทำผิดทางกายภาพ เช่น ประตูล็อก"
        },
        {
          "letter": "C",
          "text_en": "A detective control identifies and records an incident when it happens (such as the video camera recording footage).",
          "text_th": "Detective control ทำหน้าที่ตรวจจับและบันทึกเหตุการณ์ เช่น กล้องวงจรปิด"
        },
        {
          "letter": "D",
          "text_en": "A corrective control restores or repairs damage after an event occurs.",
          "text_th": "Corrective control ทำหน้าที่แก้ไขและฟื้นฟูหลังเกิดเหตุการณ์"
        }
      ]
    }
  },
  {
    "id": 1284,
    "dom": 1,
    "question": "An organization introduces a new AI-powered application after completing its annual risk assessment. What should the security team do?",
    "options": [
      "Wait until next year's scheduled assessment.",
      "Identify and assess the new risks introduced by the application.",
      "Assume existing controls eliminate all AI-related risks.",
      "Transfer all responsibility to the application vendor."
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Waiting for the annual review may leave newly introduced risks unassessed; significant changes call for timely reassessment.\nB. Correct: Introducing a new application changes the risk context, so the team should identify and assess the resulting risks and review control adequacy.\nC. Incorrect: Existing controls must be evaluated against the new application's threats and exposure; their presence does not prove all AI risks are eliminated.\nD. Incorrect: A vendor can take agreed duties, but the organization still must understand and manage the risks of its use of the application.",
    "short_explanation_en": "Introducing a new application changes the risk context, so the team should identify and assess the resulting risks and review control adequacy.",
    "question_th": "องค์กรนำแอปพลิเคชันที่ขับเคลื่อนด้วย AI มาใช้หลังเสร็จสิ้นการประเมินความเสี่ยงประจำปี ทีมรักษาความปลอดภัยควรทำอะไร?",
    "options_th": [
      "รอการประเมินตามกำหนดในปีหน้า",
      "ระบุและประเมินความเสี่ยงใหม่ที่เกิดจากแอปพลิเคชัน",
      "สันนิษฐานว่ามาตรการเดิมกำจัดความเสี่ยงเกี่ยวกับ AI ทั้งหมด",
      "ถ่ายโอนความรับผิดชอบทั้งหมดให้ผู้ให้บริการแอปพลิเคชัน"
    ],
    "explanation_th": "A. ผิด — การรอทบทวนประจำปีอาจทำให้ความเสี่ยงใหม่ยังไม่ได้รับการประเมิน การเปลี่ยนแปลงสำคัญควรกระตุ้นให้ประเมินใหม่อย่างทันท่วงที\nB. ถูก — แอปพลิเคชันใหม่เปลี่ยนบริบทความเสี่ยง ทีมจึงควรระบุและประเมินความเสี่ยงที่เกิดขึ้น พร้อมทบทวนความเพียงพอของมาตรการ\nC. ผิด — ต้องประเมินมาตรการเดิมเทียบกับภัยคุกคามและการเผชิญความเสี่ยงของแอปพลิเคชันใหม่ การมีมาตรการไม่ได้ยืนยันว่าความเสี่ยง AI หมดไป\nD. ผิด — ผู้ให้บริการอาจรับหน้าที่ตามที่ตกลง แต่องค์กรยังต้องเข้าใจและบริหารความเสี่ยงจากการใช้แอปพลิเคชันของตน",
    "explanation_detail": {
      "correct": {
        "en": "Introducing a new application changes the risk context, so the team should identify and assess the resulting risks and review control adequacy.",
        "th": "แอปพลิเคชันใหม่เปลี่ยนบริบทความเสี่ยง ทีมจึงควรระบุและประเมินความเสี่ยงที่เกิดขึ้น พร้อมทบทวนความเพียงพอของมาตรการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Waiting for the annual review may leave newly introduced risks unassessed; significant changes call for timely reassessment.",
          "text_th": "การรอทบทวนประจำปีอาจทำให้ความเสี่ยงใหม่ยังไม่ได้รับการประเมิน การเปลี่ยนแปลงสำคัญควรกระตุ้นให้ประเมินใหม่อย่างทันท่วงที"
        },
        {
          "letter": "C",
          "text_en": "Existing controls must be evaluated against the new application's threats and exposure; their presence does not prove all AI risks are eliminated.",
          "text_th": "ต้องประเมินมาตรการเดิมเทียบกับภัยคุกคามและการเผชิญความเสี่ยงของแอปพลิเคชันใหม่ การมีมาตรการไม่ได้ยืนยันว่าความเสี่ยง AI หมดไป"
        },
        {
          "letter": "D",
          "text_en": "A vendor can take agreed duties, but the organization still must understand and manage the risks of its use of the application.",
          "text_th": "ผู้ให้บริการอาจรับหน้าที่ตามที่ตกลง แต่องค์กรยังต้องเข้าใจและบริหารความเสี่ยงจากการใช้แอปพลิเคชันของตน"
        }
      ],
      "exam_tip": {
        "en": "Reassess after material changes as well as on a schedule; a calendar-based review cannot anticipate every new exposure.",
        "th": "ประเมินใหม่เมื่อมีการเปลี่ยนแปลงสำคัญควบคู่กับการทบทวนตามกำหนด การทบทวนตามปฏิทินไม่อาจครอบคลุมความเสี่ยงใหม่ทุกอย่างล่วงหน้า"
      }
    }
  },
  {
    "id": 1519,
    "dom": 1,
    "difficulty": "medium",
    "question": "An administrator needs recommended secure configuration settings for an operating system. Which resource is MOST relevant?",
    "options": [
      "Employee leave policy",
      "Privacy notice",
      "Risk acceptance form",
      "CIS Benchmarks"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A leave policy concerns staff absence rather than operating-system hardening settings.\nB. Incorrect: A privacy notice explains personal-data handling rather than technology-specific secure configuration.\nC. Incorrect: A risk acceptance form records a risk decision rather than recommended operating-system settings.\nD. Correct: CIS Benchmarks provide technology-specific secure configuration recommendations; they should be applied with appropriate testing and tailoring.",
    "short_explanation_en": "CIS Benchmarks provide technology-specific secure configuration recommendations; they should be applied with appropriate testing and tailoring.",
    "question_th": "ผู้ดูแลต้องการค่าตั้งค่าความปลอดภัยที่แนะนำสำหรับระบบปฏิบัติการ แหล่งใดตรงที่สุด?",
    "options_th": [
      "นโยบายการลา",
      "ประกาศความเป็นส่วนตัว",
      "แบบฟอร์มยอมรับความเสี่ยง",
      "แนวทางตั้งค่าระบบอย่างปลอดภัยของ CIS"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับการตั้งค่าระบบ\nB. ผิด: อธิบายการใช้ข้อมูลส่วนบุคคล\nC. ผิด: ใช้บันทึกการตัดสินใจ\nD. ถูก: ให้คำแนะนำการตั้งค่าเฉพาะเทคโนโลยี",
    "explanation_detail": {
      "correct": {
        "en": "CIS Benchmarks provide technology-specific secure configuration recommendations; they should be applied with appropriate testing and tailoring.",
        "th": "ให้คำแนะนำการตั้งค่าเฉพาะเทคโนโลยี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A leave policy concerns staff absence rather than operating-system hardening settings.",
          "text_th": "ไม่เกี่ยวกับการตั้งค่าระบบ"
        },
        {
          "letter": "B",
          "text_en": "A privacy notice explains personal-data handling rather than technology-specific secure configuration.",
          "text_th": "อธิบายการใช้ข้อมูลส่วนบุคคล"
        },
        {
          "letter": "C",
          "text_en": "A risk acceptance form records a risk decision rather than recommended operating-system settings.",
          "text_th": "ใช้บันทึกการตัดสินใจ"
        }
      ],
      "exam_tip": {
        "en": "CIS Benchmarks provide technology-specific secure configuration recommendations; they should be applied with appropriate testing and tailoring.",
        "th": "CIS Benchmarks: ให้คำแนะนำการตั้งค่าเฉพาะเทคโนโลยี"
      }
    },
    "vocabulary": [
      {
        "en": "Employee leave policy",
        "th": "นโยบายการลา"
      },
      {
        "en": "Privacy notice",
        "th": "ประกาศความเป็นส่วนตัว"
      },
      {
        "en": "Risk acceptance form",
        "th": "แบบฟอร์มยอมรับความเสี่ยง"
      },
      {
        "en": "CIS Benchmarks",
        "th": "แนวทางตั้งค่าระบบอย่างปลอดภัยของ CIS"
      }
    ]
  },
  {
    "id": 1086,
    "dom": 1,
    "question": "A leaked employee salary spreadsheet MOST directly violates which principle?",
    "options": [
      "Availability",
      "Confidentiality",
      "Integrity",
      "Resilience"
    ],
    "correct_idx": 1,
    "explanation": "Disclosure of confidential salary information to unauthorized parties directly violates confidentiality.\n- A: Availability concerns access by authorized users; no outage is described.\n- C: Integrity concerns unauthorized changes; the scenario describes disclosure.\n- D: Resilience concerns withstanding and recovering from disruption rather than the secrecy of salary records.",
    "short_explanation_en": "Disclosure of confidential salary information to unauthorized parties directly violates confidentiality.",
    "question_th": "ไฟล์ตารางเงินเดือนพนักงานรั่วไหล เหตุการณ์นี้ละเมิดหลักการใดโดยตรงมากที่สุด?",
    "options_th": [
      "ความพร้อมใช้งาน (Availability)",
      "การรักษาความลับ (Confidentiality)",
      "ความถูกต้องสมบูรณ์ (Integrity)",
      "ความสามารถในการรับมือและฟื้นตัว (Resilience)"
    ],
    "explanation_th": "ข้อมูลลับรั่วไหลกระทบ Confidentiality\n- A: Availability เกี่ยวกับการเข้าถึงของผู้มีสิทธิ์ แต่โจทย์ไม่ได้ระบุว่าระบบหยุดทำงาน\n- C: Integrity เกี่ยวกับการเปลี่ยนแปลงโดยไม่ได้รับอนุญาต แต่โจทย์กล่าวถึงข้อมูลรั่วไหล\n- D: Resilience เกี่ยวกับการรับมือและฟื้นตัวจากการหยุดชะงัก ไม่ใช่การรักษาความลับของข้อมูลเงินเดือน",
    "explanation_detail": {
      "correct": {
        "en": "Disclosure of confidential salary information to unauthorized parties directly violates confidentiality.",
        "th": "ข้อมูลลับรั่วไหลกระทบ Confidentiality"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Availability concerns access by authorized users; no outage is described.",
          "text_th": "Availability เกี่ยวกับการเข้าถึงของผู้มีสิทธิ์ แต่โจทย์ไม่ได้ระบุว่าระบบหยุดทำงาน"
        },
        {
          "letter": "C",
          "text_en": "Integrity concerns unauthorized changes; the scenario describes disclosure.",
          "text_th": "Integrity เกี่ยวกับการเปลี่ยนแปลงโดยไม่ได้รับอนุญาต แต่โจทย์กล่าวถึงข้อมูลรั่วไหล"
        },
        {
          "letter": "D",
          "text_en": "Resilience concerns withstanding and recovering from disruption rather than the secrecy of salary records.",
          "text_th": "Resilience เกี่ยวกับการรับมือและฟื้นตัวจากการหยุดชะงัก ไม่ใช่การรักษาความลับของข้อมูลเงินเดือน"
        }
      ]
    }
  },
  {
    "id": 584,
    "dom": 1,
    "question": "During a routine software maintenance update at a regional hospital, an unauthorized script inadvertently alters prescription dosage values in the central patient database. The database remains fully online and accessible to authorized physicians, and no patient data was disclosed outside the network. Which core security objective was primarily violated?",
    "options": [
      "Confidentiality",
      "Integrity",
      "Availability",
      "Non-repudiation"
    ],
    "correct_idx": 1,
    "explanation": "Integrity is the security objective focused on guarding against improper information modification, alteration, or destruction. In this scenario, prescription dosage values were altered without authorization, representing a direct compromise of data integrity. Confidentiality was not violated because data was not improperly disclosed. Availability was maintained because the database remained online and accessible. Non-repudiation concerns evidence that a particular past action or message originated from the attributed party. The demonstrated unauthorized dosage changes primarily compromise integrity.",
    "short_explanation_en": "Integrity ensures data is accurate and protected against unauthorized modification or deletion.",
    "question_th": "ระหว่างการอัปเดตบำรุงรักษาซอฟต์แวร์ตามปกติที่โรงพยาบาล สคริปต์ที่ไม่ได้รับอนุญาตตัวหนึ่งได้แก้ไขค่าขนาดยาในฐานข้อมูลผู้ป่วยส่วนกลางโดยไม่ได้ตั้งใจ โดยที่ฐานข้อมูลยังคงออนไลน์และแพทย์ที่ได้รับอนุญาตสามารถเข้าถึงได้ตามปกติ และไม่มีข้อมูลผู้ป่วยรั่วไหลออกสู่ภายนอก เหตุการณ์นี้ละเมิดวัตถุประสงค์ความปลอดภัยหลักข้อใด?",
    "options_th": [
      "การรักษาความลับ (Confidentiality)",
      "ความถูกต้องแท้จริงและความสมบูรณ์ของข้อมูล (Integrity)",
      "ความพร้อมใช้งาน (Availability)",
      "การไม่สามารถปฏิเสธความรับผิดได้ (Non-repudiation)"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Integrity (ความถูกต้องสมบูรณ์ของข้อมูล) คือเป้าหมายความมั่นคงปลอดภัยในการป้องกันการแก้ไข ดัดแปลง หรือทำลายข้อมูลโดยไม่ได้รับอนุญาต การที่ขนาดยาถูกเปลี่ยนแปลงถือเป็นการทำลายความถูกต้องของข้อมูลโดยตรง\n- ข้อ A ไม่ถูกต้อง: Confidentiality ไม่ถูกละเมิดเนื่องจากไม่มีการเปิดเผยข้อมูลแก่ผู้ไม่มีสิทธิ์\n- ข้อ C ไม่ถูกต้อง: Availability ยังคงอยู่เพราะระบบยังออนไลน์และเข้าถึงได้ตามปกติ\n- ข้อ D ไม่ถูกต้อง: Non-repudiation เกี่ยวกับหลักฐานที่สนับสนุนว่าการกระทำหรือข้อความในอดีตมาจากผู้ที่ถูกอ้างถึง ส่วนการเปลี่ยนขนาดยาโดยไม่ได้รับอนุญาตในโจทย์ละเมิด Integrity เป็นหลัก",
    "explanation_detail": {
      "correct": {
        "en": "Integrity is the security objective focused on guarding against improper information modification, alteration, or destruction. In this scenario, prescription dosage values were altered without authorization, representing a direct compromise of data integrity.",
        "th": "Integrity (ความถูกต้องสมบูรณ์ของข้อมูล) คือเป้าหมายความมั่นคงปลอดภัยในการป้องกันการแก้ไข ดัดแปลง หรือทำลายข้อมูลโดยไม่ได้รับอนุญาต การที่ขนาดยาถูกเปลี่ยนแปลงถือเป็นการทำลายความถูกต้องของข้อมูลโดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Confidentiality was not violated because data was not improperly disclosed outside the authorized environment.",
          "text_th": "Confidentiality ไม่ถูกละเมิดเนื่องจากไม่มีการเปิดเผยข้อมูลแก่ผู้ไม่มีสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Availability was maintained because the database remained fully online and accessible to authorized physicians.",
          "text_th": "Availability ยังคงอยู่เพราะระบบยังออนไลน์และเข้าถึงได้ตามปกติ"
        },
        {
          "letter": "D",
          "text_en": "Non-repudiation concerns evidence that a particular past action or message originated from the attributed party. The demonstrated unauthorized dosage changes primarily compromise integrity.",
          "text_th": "Non-repudiation เกี่ยวกับหลักฐานที่สนับสนุนว่าการกระทำหรือข้อความในอดีตมาจากผู้ที่ถูกอ้างถึง ส่วนการเปลี่ยนขนาดยาโดยไม่ได้รับอนุญาตในโจทย์ละเมิด Integrity เป็นหลัก"
        }
      ]
    }
  },
  {
    "id": 1520,
    "dom": 1,
    "difficulty": "easy",
    "question": "A flood could damage a company's server room. What is the flood in this context?",
    "options": [
      "Control",
      "Risk owner",
      "Threat",
      "Asset"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A control is a safeguard that reduces risk, not the potentially harmful flood.\nB. Incorrect: A risk owner is an accountable person or function rather than a natural event.\nC. Correct: The flood is a threat event that could damage the server-room assets.\nD. Incorrect: The protected assets are valuable systems or information, not the harmful flood itself.",
    "short_explanation_en": "The flood is a threat event that could damage the server-room assets.",
    "question_th": "น้ำท่วมอาจทำให้ห้องเซิร์ฟเวอร์เสียหาย น้ำท่วมในบริบทนี้คืออะไร?",
    "options_th": [
      "มาตรการควบคุม",
      "ผู้รับผิดชอบความเสี่ยง",
      "ภัยคุกคาม",
      "ทรัพย์สิน"
    ],
    "explanation_th": "A. ผิด: สิ่งที่ลดความเสี่ยง\nB. ผิด: บุคคลที่รับผิดชอบจัดการความเสี่ยง\nC. ถูก: เป็นเหตุที่อาจก่อความเสียหาย\nD. ผิด: สิ่งมีค่า เช่น เซิร์ฟเวอร์",
    "explanation_detail": {
      "correct": {
        "en": "The flood is a threat event that could damage the server-room assets.",
        "th": "เป็นเหตุที่อาจก่อความเสียหาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A control is a safeguard that reduces risk, not the potentially harmful flood.",
          "text_th": "สิ่งที่ลดความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "A risk owner is an accountable person or function rather than a natural event.",
          "text_th": "บุคคลที่รับผิดชอบจัดการความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "The protected assets are valuable systems or information, not the harmful flood itself.",
          "text_th": "สิ่งมีค่า เช่น เซิร์ฟเวอร์"
        }
      ],
      "exam_tip": {
        "en": "The flood is a threat event that could damage the server-room assets.",
        "th": "Threat: เป็นเหตุที่อาจก่อความเสียหาย"
      }
    },
    "vocabulary": [
      {
        "en": "Control",
        "th": "มาตรการควบคุม"
      },
      {
        "en": "Risk owner",
        "th": "ผู้รับผิดชอบความเสี่ยง"
      },
      {
        "en": "Threat",
        "th": "ภัยคุกคาม"
      },
      {
        "en": "Asset",
        "th": "ทรัพย์สิน"
      }
    ]
  },
  {
    "id": 1114,
    "dom": 1,
    "question": "A badge-controlled door to a server room is primarily which control category?",
    "options": [
      "Physical",
      "Administrative",
      "Cryptographic",
      "Legal"
    ],
    "correct_idx": 0,
    "explanation": "A badge-controlled door primarily provides physical control over entry to a server room, even though electronic technology may support it.\n- B: Administrative controls include policies and training; this measure directly restricts physical entry.\n- C: A door may use electronic credentials, but its primary described purpose is physical access restriction, not cryptographic protection of information.\n- D: A door is an implemented safeguard rather than a law or legal requirement.",
    "short_explanation_en": "A badge-controlled door primarily provides physical control over entry to a server room, even though electronic technology may support it.",
    "question_th": "ประตูห้องเซิร์ฟเวอร์ที่ควบคุมการเปิดด้วยบัตรผ่านจัดเป็นมาตรการควบคุมประเภทใดเป็นหลัก?",
    "options_th": [
      "ทางกายภาพ (Physical)",
      "ทางการบริหาร (Administrative)",
      "ทางการเข้ารหัสลับ (Cryptographic)",
      "ทางกฎหมาย (Legal)"
    ],
    "explanation_th": "ประตูและระบบควบคุมทางเข้าเป็น Physical Control ในการจำแนกตามสภาพกายภาพ\n- B: มาตรการทางการบริหารรวมถึงนโยบายและการอบรม แต่มาตรการนี้จำกัดการเข้าออกจริง\n- C: ประตูอาจใช้ข้อมูลรับรองอิเล็กทรอนิกส์ แต่จุดประสงค์หลักคือจำกัดการเข้าทางกายภาพ ไม่ใช่ปกป้องข้อมูลด้วยการเข้ารหัส\n- D: ประตูเป็นมาตรการป้องกันที่ติดตั้งใช้งาน ไม่ใช่กฎหมายหรือข้อกำหนดทางกฎหมาย",
    "explanation_detail": {
      "correct": {
        "en": "A badge-controlled door primarily provides physical control over entry to a server room, even though electronic technology may support it.",
        "th": "ประตูและระบบควบคุมทางเข้าเป็น Physical Control ในการจำแนกตามสภาพกายภาพ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Administrative controls include policies and training; this measure directly restricts physical entry.",
          "text_th": "มาตรการทางการบริหารรวมถึงนโยบายและการอบรม แต่มาตรการนี้จำกัดการเข้าออกจริง"
        },
        {
          "letter": "C",
          "text_en": "A door may use electronic credentials, but its primary described purpose is physical access restriction, not cryptographic protection of information.",
          "text_th": "ประตูอาจใช้ข้อมูลรับรองอิเล็กทรอนิกส์ แต่จุดประสงค์หลักคือจำกัดการเข้าทางกายภาพ ไม่ใช่ปกป้องข้อมูลด้วยการเข้ารหัส"
        },
        {
          "letter": "D",
          "text_en": "A door is an implemented safeguard rather than a law or legal requirement.",
          "text_th": "ประตูเป็นมาตรการป้องกันที่ติดตั้งใช้งาน ไม่ใช่กฎหมายหรือข้อกำหนดทางกฎหมาย"
        }
      ]
    }
  },
  {
    "id": 1061,
    "dom": 1,
    "question": "An engineer finds credible evidence that a deployment defect could interrupt a public emergency-call service. The engineer is authorized to escalate urgent safety risks to the on-call incident lead, who can coordinate a safe response. Which action best supports the ISC2 duty to protect society and infrastructure?",
    "options": [
      "Wait for the next routine report because no outage has occurred",
      "Publish the defect details immediately to demonstrate transparency",
      "Escalate promptly through the authorized urgent-safety channel with the supporting evidence",
      "Disable the service immediately without involving its operators"
    ],
    "correct_idx": 2,
    "explanation": "Prompt authorized escalation addresses potential public harm while enabling coordinated action. The canon does not grant unrestricted disclosure or unsafe operational authority.\n\nA: The credible urgent safety risk warrants the available escalation rather than routine delay.\nB: Public disclosure is not the stated authorized response and may increase risk before coordination.\nD: Uncoordinated disabling could itself harm emergency access and exceeds the stated escalation role.",
    "short_explanation_en": "Prompt authorized escalation addresses potential public harm while enabling coordinated action. The canon does not grant unrestricted disclosure or unsafe operational authority.",
    "question_th": "วิศวกรพบหลักฐานน่าเชื่อถือว่าข้อบกพร่องในการนำระบบขึ้นใช้งานอาจทำให้บริการรับสายฉุกเฉินสาธารณะหยุดชะงัก วิศวกรมีอำนาจส่งต่อความเสี่ยงเร่งด่วนด้านความปลอดภัยให้หัวหน้าเหตุการณ์เวรซึ่งประสานการตอบสนองอย่างปลอดภัยได้ การกระทำใดสนับสนุนหน้าที่ ISC2 ในการปกป้องสังคมและโครงสร้างพื้นฐานได้ดีที่สุด?",
    "options_th": [
      "รอรายงานตามรอบถัดไปเพราะยังไม่เกิดการหยุดให้บริการ",
      "เผยแพร่รายละเอียดข้อบกพร่องทันทีเพื่อแสดงความโปร่งใส",
      "ส่งต่อโดยเร็วผ่านช่องทางความเสี่ยงเร่งด่วนที่มีอำนาจ พร้อมหลักฐานประกอบ",
      "ปิดบริการทันทีโดยไม่ให้ผู้ปฏิบัติงานมีส่วนร่วม"
    ],
    "explanation_th": "การส่งต่อโดยเร็วตามอำนาจช่วยจัดการอันตรายต่อสาธารณะและให้เกิดการประสานงาน หลักจริยธรรมไม่ได้ให้อำนาจเปิดเผยโดยไม่จำกัดหรือดำเนินการที่ไม่ปลอดภัย\n\nA: ความเสี่ยงเร่งด่วนที่น่าเชื่อถือควรใช้ช่องทางส่งต่อที่มี ไม่ใช่รอตามรอบ\nB: การเผยแพร่สาธารณะไม่ใช่การตอบสนองตามอำนาจที่ระบุ และอาจเพิ่มความเสี่ยงก่อนประสานงาน\nD: การปิดโดยไม่ประสานอาจทำให้การเข้าถึงบริการฉุกเฉินเสียหาย และเกินบทบาทส่งต่อที่ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Prompt authorized escalation addresses potential public harm while enabling coordinated action. The canon does not grant unrestricted disclosure or unsafe operational authority.",
        "th": "การส่งต่อโดยเร็วตามอำนาจช่วยจัดการอันตรายต่อสาธารณะและให้เกิดการประสานงาน หลักจริยธรรมไม่ได้ให้อำนาจเปิดเผยโดยไม่จำกัดหรือดำเนินการที่ไม่ปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The credible urgent safety risk warrants the available escalation rather than routine delay.",
          "text_th": "ความเสี่ยงเร่งด่วนที่น่าเชื่อถือควรใช้ช่องทางส่งต่อที่มี ไม่ใช่รอตามรอบ"
        },
        {
          "letter": "B",
          "text_en": "Public disclosure is not the stated authorized response and may increase risk before coordination.",
          "text_th": "การเผยแพร่สาธารณะไม่ใช่การตอบสนองตามอำนาจที่ระบุ และอาจเพิ่มความเสี่ยงก่อนประสานงาน"
        },
        {
          "letter": "D",
          "text_en": "Uncoordinated disabling could itself harm emergency access and exceeds the stated escalation role.",
          "text_th": "การปิดโดยไม่ประสานอาจทำให้การเข้าถึงบริการฉุกเฉินเสียหาย และเกินบทบาทส่งต่อที่ระบุ"
        }
      ]
    }
  },
  {
    "id": 1521,
    "dom": 1,
    "difficulty": "medium",
    "question": "Which combination uses two distinct authentication factor types?",
    "options": [
      "Password and hardware token",
      "PIN and passphrase",
      "Fingerprint and face scan",
      "Password and security question"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A password is a knowledge factor and a hardware token is a possession factor, providing two distinct factor types.\nB. Incorrect: A PIN and passphrase are both knowledge factors.\nC. Incorrect: Fingerprint and face scan are both biometric inherence factors.\nD. Incorrect: A password and a security-question answer are both knowledge factors.",
    "short_explanation_en": "A password is a knowledge factor and a hardware token is a possession factor, providing two distinct factor types.",
    "question_th": "คู่ใดใช้ปัจจัยพิสูจน์ตัวตนต่างประเภทกันสองประเภท?",
    "options_th": [
      "รหัสผ่านและโทเคนฮาร์ดแวร์",
      "PIN และวลีรหัสผ่าน",
      "ลายนิ้วมือและสแกนใบหน้า",
      "รหัสผ่านและคำถามความปลอดภัย"
    ],
    "explanation_th": "A. ถูก: ใช้ความรู้และสิ่งที่ครอบครอง\nB. ผิด: ทั้งคู่เป็นความรู้\nC. ผิด: ทั้งคู่เป็นชีวมิติ\nD. ผิด: ทั้งคู่เป็นความรู้",
    "explanation_detail": {
      "correct": {
        "en": "A password is a knowledge factor and a hardware token is a possession factor, providing two distinct factor types.",
        "th": "ใช้ความรู้และสิ่งที่ครอบครอง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A PIN and passphrase are both knowledge factors.",
          "text_th": "ทั้งคู่เป็นความรู้"
        },
        {
          "letter": "C",
          "text_en": "Fingerprint and face scan are both biometric inherence factors.",
          "text_th": "ทั้งคู่เป็นชีวมิติ"
        },
        {
          "letter": "D",
          "text_en": "A password and a security-question answer are both knowledge factors.",
          "text_th": "ทั้งคู่เป็นความรู้"
        }
      ],
      "exam_tip": {
        "en": "A password is a knowledge factor and a hardware token is a possession factor, providing two distinct factor types.",
        "th": "MFA: ใช้ความรู้และสิ่งที่ครอบครอง"
      }
    },
    "vocabulary": [
      {
        "en": "Password and hardware token",
        "th": "รหัสผ่านและโทเคนฮาร์ดแวร์"
      },
      {
        "en": "PIN and passphrase",
        "th": "PIN และวลีรหัสผ่าน"
      },
      {
        "en": "Fingerprint and face scan",
        "th": "ลายนิ้วมือและสแกนใบหน้า"
      },
      {
        "en": "Password and security question",
        "th": "รหัสผ่านและคำถามความปลอดภัย"
      }
    ]
  },
  {
    "id": 1280,
    "dom": 1,
    "question": "After a risk has been assessed, what should an organization generally do next?",
    "options": [
      "Assume the risk has been eliminated.",
      "Select an appropriate risk treatment based on the assessment.",
      "Delete all records of the risk.",
      "Automatically purchase insurance."
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Assessment informs decisions but does not itself eliminate risk; suitable responses still need to be chosen.\nB. Correct: The assessment should inform a suitable risk response, considering impact, likelihood, organizational priorities, and risk tolerance.\nC. Incorrect: Risk records support decisions, accountability, and subsequent monitoring; deleting them does not treat the risk.\nD. Incorrect: Insurance can transfer some financial consequences, but it is only one possible response and should not be selected automatically.",
    "short_explanation_en": "The assessment should inform a suitable risk response, considering impact, likelihood, organizational priorities, and risk tolerance.",
    "question_th": "หลังจากประเมินความเสี่ยงแล้ว โดยทั่วไปองค์กรควรทำอะไรต่อไป?",
    "options_th": [
      "สันนิษฐานว่าความเสี่ยงถูกกำจัดแล้ว",
      "เลือกวิธีจัดการความเสี่ยงที่เหมาะสมตามผลการประเมิน",
      "ลบบันทึกทั้งหมดเกี่ยวกับความเสี่ยง",
      "ซื้อประกันโดยอัตโนมัติ"
    ],
    "explanation_th": "A. ผิด — การประเมินให้ข้อมูลเพื่อการตัดสินใจ แต่ไม่ได้กำจัดความเสี่ยงด้วยตัวเอง ยังต้องเลือกวิธีตอบสนองที่เหมาะสม\nB. ถูก — ควรใช้ผลประเมินเลือกวิธีตอบสนองที่เหมาะสม โดยคำนึงถึงผลกระทบ โอกาสเกิด ลำดับความสำคัญ และระดับความเสี่ยงที่องค์กรยอมรับได้\nC. ผิด — บันทึกความเสี่ยงช่วยในการตัดสินใจ ระบุความรับผิดชอบ และติดตามภายหลัง การลบบันทึกไม่ได้จัดการความเสี่ยง\nD. ผิด — ประกันภัยอาจถ่ายโอนผลกระทบทางการเงินบางส่วน แต่เป็นเพียงทางเลือกหนึ่งและไม่ควรเลือกโดยอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "The assessment should inform a suitable risk response, considering impact, likelihood, organizational priorities, and risk tolerance.",
        "th": "ควรใช้ผลประเมินเลือกวิธีตอบสนองที่เหมาะสม โดยคำนึงถึงผลกระทบ โอกาสเกิด ลำดับความสำคัญ และระดับความเสี่ยงที่องค์กรยอมรับได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Assessment informs decisions but does not itself eliminate risk; suitable responses still need to be chosen.",
          "text_th": "การประเมินให้ข้อมูลเพื่อการตัดสินใจ แต่ไม่ได้กำจัดความเสี่ยงด้วยตัวเอง ยังต้องเลือกวิธีตอบสนองที่เหมาะสม"
        },
        {
          "letter": "C",
          "text_en": "Risk records support decisions, accountability, and subsequent monitoring; deleting them does not treat the risk.",
          "text_th": "บันทึกความเสี่ยงช่วยในการตัดสินใจ ระบุความรับผิดชอบ และติดตามภายหลัง การลบบันทึกไม่ได้จัดการความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Insurance can transfer some financial consequences, but it is only one possible response and should not be selected automatically.",
          "text_th": "ประกันภัยอาจถ่ายโอนผลกระทบทางการเงินบางส่วน แต่เป็นเพียงทางเลือกหนึ่งและไม่ควรเลือกโดยอัตโนมัติ"
        }
      ],
      "exam_tip": {
        "en": "Use assessment results to choose a response: mitigate, accept, avoid, or share/transfer, as appropriate.",
        "th": "ใช้ผลประเมินเลือกการตอบสนองที่เหมาะสม เช่น ลด ยอมรับ หลีกเลี่ยง หรือแบ่งปัน/ถ่ายโอนความเสี่ยง"
      }
    }
  },
  {
    "id": 1131,
    "dom": 1,
    "question": "Which BEST illustrates due diligence?",
    "options": [
      "Regularly checking whether safeguards remain effective",
      "Writing a policy and never reviewing it",
      "Assuming a control works without evidence",
      "Giving everyone administrator access"
    ],
    "correct_idx": 0,
    "explanation": "Due diligence includes careful investigation, monitoring, and evaluation. Regularly verifying safeguard effectiveness illustrates this ongoing responsibility.\n- B: A policy that is never reviewed may become outdated and does not show continuing evaluation.\n- C: Assuming effectiveness without evidence omits the verification central to due diligence.\n- D: Granting everyone administrator access is excessive privilege, not careful evaluation of safeguards.",
    "short_explanation_en": "Due diligence includes careful investigation, monitoring, and evaluation. Regularly verifying safeguard effectiveness illustrates this ongoing responsibility.",
    "question_th": "ข้อใดเป็นตัวอย่างที่ดีที่สุดของการตรวจสอบอย่างรอบคอบ (Due diligence)?",
    "options_th": [
      "ตรวจสอบเป็นประจำว่ามาตรการป้องกันยังมีประสิทธิผลหรือไม่",
      "เขียนนโยบายแล้วไม่ทบทวนอีกเลย",
      "สมมติว่ามาตรการทำงานได้โดยไม่มีหลักฐาน",
      "ให้สิทธิ์ผู้ดูแลระบบแก่ทุกคน"
    ],
    "explanation_th": "Due Diligence คือการตรวจสอบ ติดตาม และประเมินอย่างรอบคอบต่อเนื่อง\n- B: นโยบายที่ไม่เคยทบทวนอาจล้าสมัยและไม่ได้แสดงการประเมินอย่างต่อเนื่อง\n- C: การสมมติว่ามาตรการได้ผลโดยไม่มีหลักฐานขาดการตรวจสอบที่เป็นหัวใจของ Due diligence\n- D: การให้สิทธิ์ผู้ดูแลระบบแก่ทุกคนเป็นการให้สิทธิ์เกินจำเป็น ไม่ใช่การประเมินมาตรการอย่างรอบคอบ",
    "explanation_detail": {
      "correct": {
        "en": "Due diligence includes careful investigation, monitoring, and evaluation. Regularly verifying safeguard effectiveness illustrates this ongoing responsibility.",
        "th": "Due Diligence คือการตรวจสอบ ติดตาม และประเมินอย่างรอบคอบต่อเนื่อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A policy that is never reviewed may become outdated and does not show continuing evaluation.",
          "text_th": "นโยบายที่ไม่เคยทบทวนอาจล้าสมัยและไม่ได้แสดงการประเมินอย่างต่อเนื่อง"
        },
        {
          "letter": "C",
          "text_en": "Assuming effectiveness without evidence omits the verification central to due diligence.",
          "text_th": "การสมมติว่ามาตรการได้ผลโดยไม่มีหลักฐานขาดการตรวจสอบที่เป็นหัวใจของ Due diligence"
        },
        {
          "letter": "D",
          "text_en": "Granting everyone administrator access is excessive privilege, not careful evaluation of safeguards.",
          "text_th": "การให้สิทธิ์ผู้ดูแลระบบแก่ทุกคนเป็นการให้สิทธิ์เกินจำเป็น ไม่ใช่การประเมินมาตรการอย่างรอบคอบ"
        }
      ]
    }
  },
  {
    "id": 1522,
    "dom": 1,
    "difficulty": "medium",
    "question": "Two staff members must approve changes to supplier bank details. Which security goal is MOST directly supported?",
    "options": [
      "Availability of internet access",
      "Anonymity of approvers",
      "Confidentiality of public advertisements",
      "Integrity of payment information"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Approving bank-detail changes does not directly provide internet availability.\nB. Incorrect: Approvers should be attributable; anonymity would undermine accountability for the changes.\nC. Incorrect: Public advertising confidentiality is unrelated to protecting supplier payment details.\nD. Correct: Independent approval of bank-detail changes supports the integrity of payment information by reducing unauthorized or erroneous changes.",
    "short_explanation_en": "Independent approval of bank-detail changes supports the integrity of payment information by reducing unauthorized or erroneous changes.",
    "question_th": "พนักงานสองคนต้องอนุมัติการเปลี่ยนบัญชีธนาคารผู้ขาย เป้าหมายใดได้รับการสนับสนุนโดยตรงที่สุด?",
    "options_th": [
      "ความพร้อมใช้งานอินเทอร์เน็ต",
      "การไม่เปิดเผยตัวผู้อนุมัติ",
      "ความลับของโฆษณาสาธารณะ",
      "ความถูกต้องสมบูรณ์ของข้อมูลชำระเงิน"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับการอนุมัติข้อมูล\nB. ผิด: การอนุมัติควรตรวจสอบได้\nC. ผิด: ไม่ใช่ข้อมูลที่ควบคุม\nD. ถูก: ลดการแก้ไขที่ไม่ถูกต้อง",
    "explanation_detail": {
      "correct": {
        "en": "Independent approval of bank-detail changes supports the integrity of payment information by reducing unauthorized or erroneous changes.",
        "th": "ลดการแก้ไขที่ไม่ถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Approving bank-detail changes does not directly provide internet availability.",
          "text_th": "ไม่เกี่ยวกับการอนุมัติข้อมูล"
        },
        {
          "letter": "B",
          "text_en": "Approvers should be attributable; anonymity would undermine accountability for the changes.",
          "text_th": "การอนุมัติควรตรวจสอบได้"
        },
        {
          "letter": "C",
          "text_en": "Public advertising confidentiality is unrelated to protecting supplier payment details.",
          "text_th": "ไม่ใช่ข้อมูลที่ควบคุม"
        }
      ],
      "exam_tip": {
        "en": "Independent approval of bank-detail changes supports the integrity of payment information by reducing unauthorized or erroneous changes.",
        "th": "Integrity controls: ลดการแก้ไขที่ไม่ถูกต้อง"
      }
    },
    "vocabulary": [
      {
        "en": "Availability of internet access",
        "th": "ความพร้อมใช้งานอินเทอร์เน็ต"
      },
      {
        "en": "Anonymity of approvers",
        "th": "การไม่เปิดเผยตัวผู้อนุมัติ"
      },
      {
        "en": "Confidentiality of public advertisements",
        "th": "ความลับของโฆษณาสาธารณะ"
      },
      {
        "en": "Integrity of payment information",
        "th": "ความถูกต้องสมบูรณ์ของข้อมูลชำระเงิน"
      }
    ]
  },
  {
    "id": 593,
    "dom": 1,
    "question": "Six months ago, an enterprise formally accepted the risk of operating an unpatched internal document archive because it was completely isolated from the internet. Recently, the engineering department connected this archive to a public cloud storage service to enable remote collaboration. In accordance with the risk management lifecycle, how should the organization respond to this operational change?",
    "options": [
      "Maintain the existing risk acceptance record until the scheduled annual audit cycle concludes",
      "Reassess the risk immediately under the Monitor and Review process because the exposure context has changed",
      "Automatically transfer the risk to an insurance policy without conducting a technical review",
      "Terminate the remote collaboration project immediately because accepted risks can never be altered"
    ],
    "correct_idx": 1,
    "explanation": "Risk monitoring and review reassess accepted exposure when relevant conditions change. The new cloud connection changes dependencies and trust-boundary assumptions that supported the earlier acceptance. Assess the actual architecture and remaining exposure before deciding treatment; direct public-internet exposure or a quantified increase is not established by the stem. Risk acceptance is not an indefinite exemption. Insurance can share covered losses but does not itself assess changed technical exposure. Reassess the change before choosing treatment rather than assuming that accepted risk can never be revised.",
    "short_explanation_en": "Risk management is a continuous process requiring reassessment whenever operational or technological conditions change.",
    "question_th": "เมื่อ 6 เดือนก่อน องค์กรแห่งหนึ่งได้ยอมรับความเสี่ยง (Risk Acceptance) อย่างเป็นทางการในการใช้งานระบบจัดเก็บเอกสารภายในที่ยังไม่ได้ลงแพตช์ เนื่องจากระบบถูกตัดขาดจากอินเทอร์เน็ตโดยสิ้นเชิง แต่เมื่อเร็วๆ นี้ แผนกวิศวกรรมได้เชื่อมต่อระบบนี้เข้ากับคลาวด์เพื่อทำงานร่วมกันจากระยะไกล ตามวงจรการบริหารความเสี่ยง องค์กรควรตอบสนองต่อการเปลี่ยนแปลงนี้อย่างไร?",
    "options_th": [
      "คงสถานะการยอมรับความเสี่ยงเดิมไว้จนกว่าจะครบรอบการตรวจสอบประจำปี",
      "ทำการประเมินความเสี่ยงใหม่อีกครั้งทันทีในขั้นตอน Monitor and Review เนื่องจากบริบทความเสี่ยงเปลี่ยนไป",
      "โอนย้ายความเสี่ยงไปให้บริษัทประกันภัยโดยอัตโนมัติโดยไม่ต้องตรวจสอบทางเทคนิค",
      "สั่งยกเลิกโครงการทำงานร่วมกันผ่านคลาวด์ทันทีเพราะระบบที่เคยยอมรับความเสี่ยงไปแล้วห้ามเปลี่ยนแปลงใดๆ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การติดตามและทบทวนความเสี่ยงต้องประเมินความเสี่ยงที่ยอมรับไว้ใหม่เมื่อเงื่อนไขสำคัญเปลี่ยน การเชื่อม Cloud เพิ่มความพึ่งพาและเปลี่ยนสมมติฐานเรื่องขอบเขตความเชื่อถือที่ใช้ยอมรับเดิม ต้องประเมินสถาปัตยกรรมจริงและความเสี่ยงคงเหลือก่อนเลือกวิธีจัดการ โจทย์ไม่ได้ยืนยันการเปิดสู่อินเทอร์เน็ตโดยตรงหรือขนาดความเสี่ยงที่เพิ่มขึ้น\n- ข้อ A ไม่ถูกต้อง: การยอมรับความเสี่ยงไม่ใช่การละเลยจนกว่าจะครบรอบปี หากมีการเปลี่ยนแปลงสำคัญต้องทบทวนทันที\n- ข้อ C ไม่ถูกต้อง: ประกันภัยแบ่งภาระความเสียหายทางการเงินตามความคุ้มครองได้ แต่การซื้อประกันไม่ได้ประเมินหรือกำจัดความเสี่ยงทางเทคนิคที่เปลี่ยนไปด้วยตัวเอง\n- ข้อ D ไม่ถูกต้อง: ความเสี่ยงที่ยอมรับไว้สามารถประเมินและปรับการตัดสินใจใหม่ได้ การเปลี่ยนแปลงนี้ต้องนำไปประเมิน ไม่ใช่หยุดงานถาวรโดยอ้างว่าความเสี่ยงที่ยอมรับแล้วเปลี่ยนไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "Risk monitoring and review reassess accepted exposure when relevant conditions change. The new cloud connection changes dependencies and trust-boundary assumptions that supported the earlier acceptance. Assess the actual architecture and remaining exposure before deciding treatment; direct public-internet exposure or a quantified increase is not established by the stem.",
        "th": "การติดตามและทบทวนความเสี่ยงต้องประเมินความเสี่ยงที่ยอมรับไว้ใหม่เมื่อเงื่อนไขสำคัญเปลี่ยน การเชื่อม Cloud เพิ่มความพึ่งพาและเปลี่ยนสมมติฐานเรื่องขอบเขตความเชื่อถือที่ใช้ยอมรับเดิม ต้องประเมินสถาปัตยกรรมจริงและความเสี่ยงคงเหลือก่อนเลือกวิธีจัดการ โจทย์ไม่ได้ยืนยันการเปิดสู่อินเทอร์เน็ตโดยตรงหรือขนาดความเสี่ยงที่เพิ่มขึ้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Risk acceptance is not an indefinite exemption; significant architectural changes require immediate re-evaluation.",
          "text_th": "การยอมรับความเสี่ยงไม่ใช่การละเลยจนกว่าจะครบรอบปี หากมีการเปลี่ยนแปลงสำคัญต้องทบทวนทันที"
        },
        {
          "letter": "C",
          "text_en": "Insurance can share covered financial losses, but purchasing it does not itself assess or remove the changed technical exposure.",
          "text_th": "ประกันภัยแบ่งภาระความเสียหายทางการเงินตามความคุ้มครองได้ แต่การซื้อประกันไม่ได้ประเมินหรือกำจัดความเสี่ยงทางเทคนิคที่เปลี่ยนไปด้วยตัวเอง"
        },
        {
          "letter": "D",
          "text_en": "Accepted risks can be reassessed and revised. The stated change calls for reassessment, not an automatic permanent halt based on a claim that accepted risks can never change.",
          "text_th": "ความเสี่ยงที่ยอมรับไว้สามารถประเมินและปรับการตัดสินใจใหม่ได้ การเปลี่ยนแปลงนี้ต้องนำไปประเมิน ไม่ใช่หยุดงานถาวรโดยอ้างว่าความเสี่ยงที่ยอมรับแล้วเปลี่ยนไม่ได้"
        }
      ]
    }
  },
  {
    "id": 1268,
    "dom": 1,
    "question": "A security team uses a structured collection of cybersecurity outcomes to organize its security program. What is it using?",
    "options": [
      "A procedure",
      "An audit log",
      "A framework",
      "A regulation"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A procedure describes how to complete a particular task through detailed steps, rather than organizing program outcomes.\nB. Incorrect: An audit log records events that occurred; it does not organize desired cybersecurity outcomes.\nC. Correct: A framework supplies an organizing structure; an outcome-based framework helps a team arrange and communicate its security goals.\nD. Incorrect: A regulation establishes applicable obligations; the defining feature here is an organized collection of outcomes.",
    "short_explanation_en": "A framework supplies an organizing structure; an outcome-based framework helps a team arrange and communicate its security goals.",
    "question_th": "ทีมรักษาความปลอดภัยใช้ชุดผลลัพธ์ด้านความมั่นคงปลอดภัยไซเบอร์ที่จัดไว้อย่างเป็นระบบเพื่อจัดระเบียบแผนงานด้านความปลอดภัย ทีมกำลังใช้อะไร?",
    "options_th": [
      "ขั้นตอนปฏิบัติ",
      "บันทึกการตรวจสอบ",
      "กรอบการดำเนินงาน",
      "กฎระเบียบ"
    ],
    "explanation_th": "A. ผิด — ขั้นตอนปฏิบัติระบุวิธีทำงานเฉพาะเรื่องเป็นลำดับขั้น ไม่ใช่โครงสร้างจัดระเบียบผลลัพธ์ของแผนงาน\nB. ผิด — บันทึกการตรวจสอบเก็บเหตุการณ์ที่เกิดขึ้น ไม่ได้จัดระเบียบผลลัพธ์ด้านไซเบอร์ที่ต้องการ\nC. ถูก — กรอบการดำเนินงานให้โครงสร้างในการจัดระเบียบ กรอบที่มุ่งผลลัพธ์ช่วยให้ทีมจัดและสื่อสารเป้าหมายด้านความปลอดภัย\nD. ผิด — กฎระเบียบกำหนดหน้าที่ที่มีผลบังคับใช้ แต่ลักษณะสำคัญในโจทย์คือชุดผลลัพธ์ที่จัดไว้อย่างเป็นระบบ",
    "explanation_detail": {
      "correct": {
        "en": "A framework supplies an organizing structure; an outcome-based framework helps a team arrange and communicate its security goals.",
        "th": "กรอบการดำเนินงานให้โครงสร้างในการจัดระเบียบ กรอบที่มุ่งผลลัพธ์ช่วยให้ทีมจัดและสื่อสารเป้าหมายด้านความปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A procedure describes how to complete a particular task through detailed steps, rather than organizing program outcomes.",
          "text_th": "ขั้นตอนปฏิบัติระบุวิธีทำงานเฉพาะเรื่องเป็นลำดับขั้น ไม่ใช่โครงสร้างจัดระเบียบผลลัพธ์ของแผนงาน"
        },
        {
          "letter": "B",
          "text_en": "An audit log records events that occurred; it does not organize desired cybersecurity outcomes.",
          "text_th": "บันทึกการตรวจสอบเก็บเหตุการณ์ที่เกิดขึ้น ไม่ได้จัดระเบียบผลลัพธ์ด้านไซเบอร์ที่ต้องการ"
        },
        {
          "letter": "D",
          "text_en": "A regulation establishes applicable obligations; the defining feature here is an organized collection of outcomes.",
          "text_th": "กฎระเบียบกำหนดหน้าที่ที่มีผลบังคับใช้ แต่ลักษณะสำคัญในโจทย์คือชุดผลลัพธ์ที่จัดไว้อย่างเป็นระบบ"
        }
      ],
      "exam_tip": {
        "en": "An organizing structure of outcomes suggests a framework; detailed task instructions suggest a procedure.",
        "th": "โครงสร้างที่จัดระเบียบผลลัพธ์สื่อถึงกรอบการดำเนินงาน ส่วนคำสั่งทำงานทีละขั้นสื่อถึงขั้นตอนปฏิบัติ"
      }
    }
  },
  {
    "id": 1523,
    "dom": 1,
    "difficulty": "medium",
    "question": "Which resource provides information security control guidance that can support an ISO/IEC 27001 ISMS?",
    "options": [
      "An incident ticket",
      "DNS",
      "GDPR alone",
      "ISO/IEC 27002"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An incident ticket records a particular event rather than providing a general information-security control reference.\nB. Incorrect: DNS resolves names and records; it is not ISO information-security control guidance.\nC. Incorrect: The GDPR is a personal-data protection regulation, not the ISO control-guidance standard requested.\nD. Correct: ISO/IEC 27002 provides information-security control guidance that can support implementation of an ISO/IEC 27001 ISMS.",
    "short_explanation_en": "ISO/IEC 27002 provides information-security control guidance that can support implementation of an ISO/IEC 27001 ISMS.",
    "question_th": "แหล่งใดให้แนวทางมาตรการความมั่นคงปลอดภัยสารสนเทศที่สนับสนุน ISMS ตาม ISO/IEC 27001?",
    "options_th": [
      "ใบแจ้งเหตุการณ์",
      "ระบบชื่อโดเมน",
      "GDPR เพียงอย่างเดียว",
      "มาตรฐาน ISO/IEC 27002"
    ],
    "explanation_th": "A. ผิด: บันทึกเหตุเฉพาะราย\nB. ผิด: เป็นบริการเครือข่าย\nC. ผิด: เป็นข้อบังคับคุ้มครองข้อมูล ไม่ใช่คู่มือมาตรการ ISO\nD. ถูก: ให้แนวทางเกี่ยวกับมาตรการควบคุม",
    "explanation_detail": {
      "correct": {
        "en": "ISO/IEC 27002 provides information-security control guidance that can support implementation of an ISO/IEC 27001 ISMS.",
        "th": "ให้แนวทางเกี่ยวกับมาตรการควบคุม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An incident ticket records a particular event rather than providing a general information-security control reference.",
          "text_th": "บันทึกเหตุเฉพาะราย"
        },
        {
          "letter": "B",
          "text_en": "DNS resolves names and records; it is not ISO information-security control guidance.",
          "text_th": "เป็นบริการเครือข่าย"
        },
        {
          "letter": "C",
          "text_en": "The GDPR is a personal-data protection regulation, not the ISO control-guidance standard requested.",
          "text_th": "เป็นข้อบังคับคุ้มครองข้อมูล ไม่ใช่คู่มือมาตรการ ISO"
        }
      ],
      "exam_tip": {
        "en": "ISO/IEC 27002 provides information-security control guidance that can support implementation of an ISO/IEC 27001 ISMS.",
        "th": "ISO guidance: ให้แนวทางเกี่ยวกับมาตรการควบคุม"
      }
    },
    "vocabulary": [
      {
        "en": "An incident ticket",
        "th": "ใบแจ้งเหตุการณ์"
      },
      {
        "en": "DNS",
        "th": "ระบบชื่อโดเมน"
      },
      {
        "en": "GDPR alone",
        "th": "GDPR เพียงอย่างเดียว"
      },
      {
        "en": "ISO/IEC 27002",
        "th": "มาตรฐาน ISO/IEC 27002"
      }
    ]
  },
  {
    "id": 1055,
    "dom": 1,
    "question": "An organization's mandatory password standard requires at least 14 characters. A nonbinding usability guideline recommends an easier-to-type 10-character pattern. No exception has been approved. An administrator must configure a new system. Which choice follows the document roles stated here?",
    "options": [
      "Enforce 10 characters because the guideline addresses usability",
      "Enforce at least 14 characters and raise the conflicting recommendation for review",
      "Let each user choose which document to follow",
      "Enforce 12 characters as a compromise between the documents"
    ],
    "correct_idx": 1,
    "explanation": "The mandatory standard governs this configuration. A nonbinding guideline does not create an exception.\n\nA: The guideline's subject does not override the mandatory length requirement.\nC: Users are not given authority to waive the mandatory standard.\nD: An arbitrary midpoint still fails the stated 14-character minimum.",
    "short_explanation_en": "The mandatory standard governs this configuration. A nonbinding guideline does not create an exception.",
    "question_th": "มาตรฐานรหัสผ่านที่มีผลบังคับขององค์กรกำหนดอย่างน้อย 14 อักขระ แต่แนวปฏิบัติด้านความสะดวกใช้ที่ไม่บังคับแนะนำรูปแบบ 10 อักขระที่พิมพ์ง่ายกว่า ยังไม่มีการอนุมัติข้อยกเว้น ผู้ดูแลระบบต้องตั้งค่าระบบใหม่ ทางเลือกใดสอดคล้องกับบทบาทเอกสารตามที่ระบุ?",
    "options_th": [
      "บังคับ 10 อักขระเพราะแนวปฏิบัติกล่าวถึงความสะดวกใช้",
      "บังคับอย่างน้อย 14 อักขระและเสนอให้ทบทวนคำแนะนำที่ขัดกัน",
      "ให้ผู้ใช้แต่ละคนเลือกว่าจะทำตามเอกสารใด",
      "บังคับ 12 อักขระเพื่อประนีประนอมระหว่างสองเอกสาร"
    ],
    "explanation_th": "มาตรฐานที่มีผลบังคับกำกับการตั้งค่านี้ แนวปฏิบัติที่ไม่บังคับไม่ได้สร้างข้อยกเว้น\n\nA: หัวข้อของแนวปฏิบัติไม่ได้มีอำนาจเหนือข้อกำหนดความยาวที่บังคับ\nC: โจทย์ไม่ได้ให้อำนาจผู้ใช้ยกเว้นมาตรฐานที่บังคับ\nD: ค่ากึ่งกลางที่ตั้งขึ้นเองยังไม่ผ่านขั้นต่ำ 14 อักขระที่ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "The mandatory standard governs this configuration. A nonbinding guideline does not create an exception.",
        "th": "มาตรฐานที่มีผลบังคับกำกับการตั้งค่านี้ แนวปฏิบัติที่ไม่บังคับไม่ได้สร้างข้อยกเว้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The guideline's subject does not override the mandatory length requirement.",
          "text_th": "หัวข้อของแนวปฏิบัติไม่ได้มีอำนาจเหนือข้อกำหนดความยาวที่บังคับ"
        },
        {
          "letter": "C",
          "text_en": "Users are not given authority to waive the mandatory standard.",
          "text_th": "โจทย์ไม่ได้ให้อำนาจผู้ใช้ยกเว้นมาตรฐานที่บังคับ"
        },
        {
          "letter": "D",
          "text_en": "An arbitrary midpoint still fails the stated 14-character minimum.",
          "text_th": "ค่ากึ่งกลางที่ตั้งขึ้นเองยังไม่ผ่านขั้นต่ำ 14 อักขระที่ระบุ"
        }
      ]
    }
  },
  {
    "id": 1102,
    "dom": 1,
    "question": "A company purchases cyber insurance to cover part of a possible loss. Which risk response is this?",
    "options": [
      "Avoid",
      "Transfer",
      "Accept",
      "Eliminate"
    ],
    "correct_idx": 1,
    "explanation": "Cyber insurance transfers a defined portion of financial risk to an insurer. The organization retains responsibilities and any risks outside the policy's coverage.\n- A: Avoidance would stop the risk-generating activity rather than insure it.\n- C: Acceptance means retaining the risk; purchasing insurance transfers part of the financial exposure.\n- D: Insurance does not eliminate the underlying threat or every possible loss.",
    "short_explanation_en": "Cyber insurance transfers a defined portion of financial risk to an insurer. The organization retains responsibilities and any risks outside the policy's coverage.",
    "question_th": "บริษัทซื้อประกันภัยไซเบอร์เพื่อคุ้มครองความสูญเสียที่อาจเกิดขึ้นบางส่วน นี่คือการตอบสนองความเสี่ยงแบบใด?",
    "options_th": [
      "หลีกเลี่ยง (Avoid)",
      "ถ่ายโอน (Transfer)",
      "ยอมรับ (Accept)",
      "กำจัด (Eliminate)"
    ],
    "explanation_th": "Insurance เป็น Risk Transfer บางส่วน โดยความรับผิดชอบยังอยู่กับองค์กร\n- A: การหลีกเลี่ยงคือการหยุดกิจกรรมที่สร้างความเสี่ยง ไม่ใช่การทำประกัน\n- C: การยอมรับคือการรับความเสี่ยงไว้ แต่การทำประกันถ่ายโอนความเสียหายทางการเงินบางส่วน\n- D: การทำประกันไม่ได้กำจัดภัยคุกคามต้นเหตุหรือความสูญเสียทุกอย่าง",
    "explanation_detail": {
      "correct": {
        "en": "Cyber insurance transfers a defined portion of financial risk to an insurer. The organization retains responsibilities and any risks outside the policy's coverage.",
        "th": "Insurance เป็น Risk Transfer บางส่วน โดยความรับผิดชอบยังอยู่กับองค์กร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Avoidance would stop the risk-generating activity rather than insure it.",
          "text_th": "การหลีกเลี่ยงคือการหยุดกิจกรรมที่สร้างความเสี่ยง ไม่ใช่การทำประกัน"
        },
        {
          "letter": "C",
          "text_en": "Acceptance means retaining the risk; purchasing insurance transfers part of the financial exposure.",
          "text_th": "การยอมรับคือการรับความเสี่ยงไว้ แต่การทำประกันถ่ายโอนความเสียหายทางการเงินบางส่วน"
        },
        {
          "letter": "D",
          "text_en": "Insurance does not eliminate the underlying threat or every possible loss.",
          "text_th": "การทำประกันไม่ได้กำจัดภัยคุกคามต้นเหตุหรือความสูญเสียทุกอย่าง"
        }
      ]
    }
  },
  {
    "id": 1120,
    "dom": 1,
    "question": "Which BEST describes a guideline?",
    "options": [
      "Recommended approach allowing discretion",
      "A criminal statute",
      "A mandatory technical setting in all cases",
      "A completed incident ticket"
    ],
    "correct_idx": 0,
    "explanation": "A guideline recommends an approach and generally allows discretion in how it is applied, within any mandatory constraints.\n- B: A criminal statute is a law rather than discretionary guidance.\n- C: A setting mandatory in every case is a requirement or standard, not a discretionary guideline.\n- D: A completed incident ticket is an operational record rather than recommended guidance.",
    "short_explanation_en": "A guideline recommends an approach and generally allows discretion in how it is applied, within any mandatory constraints.",
    "question_th": "ข้อใดอธิบายแนวทางแนะนำ (Guideline) ได้ดีที่สุด?",
    "options_th": [
      "วิธีที่แนะนำซึ่งเปิดให้ใช้ดุลยพินิจได้",
      "บทบัญญัติกฎหมายอาญา",
      "ค่าทางเทคนิคที่ต้องบังคับใช้ในทุกกรณี",
      "ใบงานเหตุการณ์ที่ดำเนินการเสร็จแล้ว"
    ],
    "explanation_th": "Guideline เป็นแนวทางแนะนำและมักยืดหยุ่น\n- B: บทบัญญัติกฎหมายอาญาเป็นกฎหมาย ไม่ใช่คำแนะนำที่ใช้ดุลยพินิจได้\n- C: ค่าที่ต้องใช้ทุกกรณีเป็นข้อกำหนดหรือมาตรฐาน ไม่ใช่แนวทางที่ยืดหยุ่น\n- D: ใบงานเหตุการณ์ที่เสร็จแล้วเป็นบันทึกการทำงาน ไม่ใช่คำแนะนำแนวปฏิบัติ",
    "explanation_detail": {
      "correct": {
        "en": "A guideline recommends an approach and generally allows discretion in how it is applied, within any mandatory constraints.",
        "th": "Guideline เป็นแนวทางแนะนำและมักยืดหยุ่น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A criminal statute is a law rather than discretionary guidance.",
          "text_th": "บทบัญญัติกฎหมายอาญาเป็นกฎหมาย ไม่ใช่คำแนะนำที่ใช้ดุลยพินิจได้"
        },
        {
          "letter": "C",
          "text_en": "A setting mandatory in every case is a requirement or standard, not a discretionary guideline.",
          "text_th": "ค่าที่ต้องใช้ทุกกรณีเป็นข้อกำหนดหรือมาตรฐาน ไม่ใช่แนวทางที่ยืดหยุ่น"
        },
        {
          "letter": "D",
          "text_en": "A completed incident ticket is an operational record rather than recommended guidance.",
          "text_th": "ใบงานเหตุการณ์ที่เสร็จแล้วเป็นบันทึกการทำงาน ไม่ใช่คำแนะนำแนวปฏิบัติ"
        }
      ]
    }
  },
  {
    "id": 599,
    "dom": 1,
    "question": "The IT security engineering team creates an internal document stating: 'All enterprise employee workstations must have screen savers configured to automatically lock after 10 minutes of inactivity, require an authenticated password to resume, and use AES-256 bit full-disk encryption.' This document defines mandatory technical specifications that must be implemented across all systems. Which type of governance document does this represent?",
    "options": [
      "Standard",
      "Guideline",
      "Procedure",
      "Policy"
    ],
    "correct_idx": 0,
    "explanation": "A standard is a mandatory governance document that specifies uniform technical requirements, configurations, hardware/software baselines, and rules used to achieve policy compliance. The specific 10-minute screen lock and AES-256 encryption criteria are explicit technical specifications, making this a standard. Policies outline high-level management intent. Procedures provide chronological step-by-step instructions. Guidelines offer non-mandatory recommendations.",
    "short_explanation_en": "A standard establishes mandatory, specific technical baselines and requirements to implement policy directives.",
    "question_th": "ทีมวิศวกรรมความมั่นคงปลอดภัยสารสนเทศจัดทำเอกสารภายในระบุว่า: 'เครื่องคอมพิวเตอร์พนักงานทั้งหมดต้องตั้งค่า Screen Saver ให้ล็อกหน้าจอโดยอัตโนมัติเมื่อไม่มีการใช้งานเกิน 10 นาที ต้องใส่รหัสผ่านเพื่อปลดล็อก และต้องเปิดใช้งานการเข้ารหัสข้อมูลทั้งดิสก์ด้วยมาตรฐาน AES-256' เอกสารนี้กำหนดข้อกำหนดทางเทคนิคภาคบังคับที่ต้องนำไปปฏิบัติในทุกระบบ จัดเป็นเอกสารประเภทใด?",
    "options_th": [
      "มาตรฐาน (Standard)",
      "แนวปฏิบัติ (Guideline)",
      "ขั้นตอนปฏิบัติ (Procedure)",
      "นโยบาย (Policy)"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: มาตรฐาน (Standard) เป็นเอกสารภาคบังคับ (Mandatory) ที่กำหนดสเปกหรือข้อกำหนดทางเทคนิคอย่างเฉพาะเจาะจง (เช่น กำหนดระยะเวลา 10 นาที หรืออัลกอริทึม AES-256) เพื่อให้ระบบต่างๆ มีความมั่นคงปลอดภัยตามเกณฑ์มาตรฐานเดียวกัน\n- ข้อ B ไม่ถูกต้อง: แนวปฏิบัติ (Guideline) เป็นเพียงคำแนะนำที่ยืดหยุ่นได้ ไม่ใช่ข้อกำหนดบังคับ\n- ข้อ C ไม่ถูกต้อง: ขั้นตอนปฏิบัติ (Procedure) บอกลำดับขั้นตอนการปฏิบัติงาน\n- ข้อ D ไม่ถูกต้อง: นโยบาย (Policy) กำหนดทิศทางระดับสูง เช่น 'ต้องมีการปกป้องหน้าจอคอมพิวเตอร์' แต่จะไม่ระบุตัวเลขเวลาหรือเทคโนโลยีเฉพาะเจาะจง",
    "explanation_detail": {
      "correct": {
        "en": "A standard is a mandatory governance document that specifies uniform technical requirements, configurations, hardware/software baselines, and rules used to achieve policy compliance. The specific 10-minute screen lock and AES-256 encryption criteria are explicit technical specifications, making this a standard.",
        "th": "Standard (มาตรฐาน) คือเอกสารข้อกำหนดที่มีผลบังคับใช้เพื่อระบุเกณฑ์ทางเทคนิคขั้นต่ำ (Baseline) ที่แน่นอน เช่น การกำหนดเวลาล็อกหน้าจอ 10 นาที หรือระดับการเข้ารหัส AES-256 เพื่อให้สอดคล้องกับนโยบาย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A guideline gives recommended practice rather than the mandatory technical requirements explicitly specified in this document.",
          "text_th": "Guideline เป็นคำแนะนำในการปฏิบัติ ไม่ใช่ข้อกำหนดทางเทคนิคภาคบังคับที่ระบุอย่างชัดเจนในเอกสารนี้"
        },
        {
          "letter": "C",
          "text_en": "Procedures provide chronological step-by-step instructions for performing tasks.",
          "text_th": "Procedure ระบุลำดับขั้นตอนปฏิบัติงาน ไม่ใช่เกณฑ์ข้อกำหนดทางเทคนิคภาคบังคับที่เอกสารนี้กำหนด"
        },
        {
          "letter": "D",
          "text_en": "A policy states management direction and expectations. The mandatory lock interval and encryption specification are the detailed standard implementing that direction.",
          "text_th": "Policy ระบุทิศทางและความคาดหวังของผู้บริหาร ส่วนระยะเวลาล็อกหน้าจอและข้อกำหนดการเข้ารหัสภาคบังคับเป็นรายละเอียดของ Standard ที่ใช้ดำเนินการตามทิศทางนั้น"
        }
      ]
    }
  },
  {
    "id": 1277,
    "dom": 1,
    "question": "Which statement best distinguishes a framework from a procedure?",
    "options": [
      "A framework is always legally mandatory.",
      "A procedure defines the organization's overall strategic objectives.",
      "A framework records individual user activities.",
      "A framework provides an organizing structure, while a procedure provides detailed steps."
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A framework is not automatically legally mandatory; an obligation may arise from a separate law, contract, or policy.\nB. Incorrect: Overall strategic objectives are set through governance and policy; a procedure describes how to perform a task.\nC. Incorrect: Individual activity records belong in logs; a framework supplies a structure for organizing a program.\nD. Correct: A framework organizes related outcomes or activities at a broader level, while a procedure specifies the steps for a particular task.",
    "short_explanation_en": "A framework organizes related outcomes or activities at a broader level, while a procedure specifies the steps for a particular task.",
    "question_th": "ข้อความใดแยกความแตกต่างระหว่างกรอบการดำเนินงานกับขั้นตอนปฏิบัติได้ดีที่สุด?",
    "options_th": [
      "กรอบการดำเนินงานมีผลบังคับตามกฎหมายเสมอ",
      "ขั้นตอนปฏิบัติกำหนดเป้าหมายเชิงกลยุทธ์โดยรวมขององค์กร",
      "กรอบการดำเนินงานบันทึกกิจกรรมของผู้ใช้แต่ละคน",
      "กรอบการดำเนินงานให้โครงสร้างในการจัดระเบียบ ส่วนขั้นตอนปฏิบัติให้รายละเอียดทีละขั้น"
    ],
    "explanation_th": "A. ผิด — กรอบการดำเนินงานไม่ได้มีผลบังคับตามกฎหมายโดยอัตโนมัติ หน้าที่ในการใช้กรอบอาจเกิดจากกฎหมาย สัญญา หรือนโยบายอื่น\nB. ผิด — เป้าหมายเชิงกลยุทธ์โดยรวมมาจากการกำกับดูแลและนโยบาย ส่วนขั้นตอนปฏิบัติอธิบายวิธีทำงาน\nC. ผิด — กิจกรรมของผู้ใช้แต่ละคนจัดเก็บในบันทึก ส่วนกรอบการดำเนินงานให้โครงสร้างสำหรับจัดระเบียบแผนงาน\nD. ถูก — กรอบการดำเนินงานจัดระเบียบผลลัพธ์หรือกิจกรรมที่เกี่ยวข้องในภาพรวม ส่วนขั้นตอนปฏิบัติระบุลำดับขั้นสำหรับงานเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "A framework organizes related outcomes or activities at a broader level, while a procedure specifies the steps for a particular task.",
        "th": "กรอบการดำเนินงานจัดระเบียบผลลัพธ์หรือกิจกรรมที่เกี่ยวข้องในภาพรวม ส่วนขั้นตอนปฏิบัติระบุลำดับขั้นสำหรับงานเฉพาะ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A framework is not automatically legally mandatory; an obligation may arise from a separate law, contract, or policy.",
          "text_th": "กรอบการดำเนินงานไม่ได้มีผลบังคับตามกฎหมายโดยอัตโนมัติ หน้าที่ในการใช้กรอบอาจเกิดจากกฎหมาย สัญญา หรือนโยบายอื่น"
        },
        {
          "letter": "B",
          "text_en": "Overall strategic objectives are set through governance and policy; a procedure describes how to perform a task.",
          "text_th": "เป้าหมายเชิงกลยุทธ์โดยรวมมาจากการกำกับดูแลและนโยบาย ส่วนขั้นตอนปฏิบัติอธิบายวิธีทำงาน"
        },
        {
          "letter": "C",
          "text_en": "Individual activity records belong in logs; a framework supplies a structure for organizing a program.",
          "text_th": "กิจกรรมของผู้ใช้แต่ละคนจัดเก็บในบันทึก ส่วนกรอบการดำเนินงานให้โครงสร้างสำหรับจัดระเบียบแผนงาน"
        }
      ],
      "exam_tip": {
        "en": "Distinguish organizational structure from task execution: a framework organizes; a procedure explains how to carry out a task.",
        "th": "แยกโครงสร้างของงานออกจากวิธีลงมือทำ กรอบการดำเนินงานช่วยจัดระเบียบ ส่วนขั้นตอนปฏิบัติอธิบายวิธีทำงาน"
      }
    }
  },
  {
    "id": 1051,
    "dom": 1,
    "question": "For the next year, two controls have comparable all-in annual costs and expected loss-reduction estimates. A costs USD3,000 and reduces expected loss by USD8,000; B costs USD6,000 and reduces it by USD7,000. A binding internal requirement also mandates privileged-action logging. B provides that logging; A does not, and no separate logging control is available. Which recommendation best uses the supplied evidence?",
    "options": [
      "Recommend A because its larger net benefit overrides the logging requirement",
      "Recommend B because it meets the binding requirement and has a positive net expected benefit",
      "Accept the risk because neither control removes every possible loss",
      "Reject B because a control cost above A cannot be justified"
    ],
    "correct_idx": 1,
    "explanation": "B meets the stated constraint and its estimated reduction exceeds its cost by 1,000 dollars over the same year. A has a larger net estimate but fails the binding requirement.\n\nA: A favorable estimate does not authorize ignoring a binding internal requirement.\nC: Complete risk elimination is not a prerequisite for a defensible treatment choice.\nD: Relative price alone ignores mandatory capabilities and the positive supplied benefit of B.",
    "short_explanation_en": "B meets the stated constraint and its estimated reduction exceeds its cost by 1,000 dollars over the same year. A has a larger net estimate but fails the binding requirement.",
    "question_th": "สำหรับปีหน้า มาตรการสองแบบมีค่าใช้จ่ายรวมต่อปีและค่าประมาณการลดความเสียหายที่คาดหมายซึ่งเปรียบเทียบกันได้ A มีค่าใช้จ่าย 3,000 ดอลลาร์สหรัฐและลดความเสียหายที่คาดหมายได้ 8,000 ดอลลาร์ B มีค่าใช้จ่าย 6,000 ดอลลาร์และลดได้ 7,000 ดอลลาร์ ข้อกำหนดภายในที่มีผลบังคับยังสั่งให้บันทึกการกระทำที่ใช้สิทธิ์พิเศษ B บันทึกได้ แต่ A ทำไม่ได้ และไม่มีมาตรการบันทึกแยกต่างหาก ข้อเสนอใดใช้หลักฐานนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "เสนอ A เพราะผลประโยชน์สุทธิที่สูงกว่ามีอำนาจเหนือข้อกำหนดบันทึก",
      "เสนอ B เพราะตรงข้อกำหนดที่มีผลบังคับและมีผลประโยชน์คาดหมายสุทธิเป็นบวก",
      "ยอมรับความเสี่ยงเพราะไม่มีมาตรการใดกำจัดความเสียหายที่เป็นไปได้ทั้งหมด",
      "ปฏิเสธ B เพราะค่าใช้จ่ายที่สูงกว่า A ไม่อาจมีเหตุผลรองรับ"
    ],
    "explanation_th": "B ตรงเงื่อนไขที่ระบุและลดความเสียหายได้มากกว่าค่าใช้จ่าย 1,000 ดอลลาร์ในปีเดียวกัน A มีผลประโยชน์สุทธิสูงกว่าแต่ไม่ตรงข้อกำหนดที่มีผลบังคับ\n\nA: ค่าประมาณที่คุ้มค่าไม่ได้ให้อำนาจละเลยข้อกำหนดภายในที่มีผลบังคับ\nC: การกำจัดความเสี่ยงทั้งหมดไม่ใช่เงื่อนไขจำเป็นก่อนเลือกวิธีจัดการที่มีเหตุผล\nD: การดูราคาเปรียบเทียบเพียงอย่างเดียวละเลยความสามารถที่ต้องมีและผลประโยชน์เป็นบวกของ B ตามข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "B meets the stated constraint and its estimated reduction exceeds its cost by 1,000 dollars over the same year. A has a larger net estimate but fails the binding requirement.",
        "th": "B ตรงเงื่อนไขที่ระบุและลดความเสียหายได้มากกว่าค่าใช้จ่าย 1,000 ดอลลาร์ในปีเดียวกัน A มีผลประโยชน์สุทธิสูงกว่าแต่ไม่ตรงข้อกำหนดที่มีผลบังคับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A favorable estimate does not authorize ignoring a binding internal requirement.",
          "text_th": "ค่าประมาณที่คุ้มค่าไม่ได้ให้อำนาจละเลยข้อกำหนดภายในที่มีผลบังคับ"
        },
        {
          "letter": "C",
          "text_en": "Complete risk elimination is not a prerequisite for a defensible treatment choice.",
          "text_th": "การกำจัดความเสี่ยงทั้งหมดไม่ใช่เงื่อนไขจำเป็นก่อนเลือกวิธีจัดการที่มีเหตุผล"
        },
        {
          "letter": "D",
          "text_en": "Relative price alone ignores mandatory capabilities and the positive supplied benefit of B.",
          "text_th": "การดูราคาเปรียบเทียบเพียงอย่างเดียวละเลยความสามารถที่ต้องมีและผลประโยชน์เป็นบวกของ B ตามข้อมูล"
        }
      ]
    }
  },
  {
    "id": 1118,
    "dom": 1,
    "question": "A mandatory organization-wide password length requirement is BEST described as a what?",
    "options": [
      "Standard",
      "Incident",
      "Threat",
      "Audit trail"
    ],
    "correct_idx": 0,
    "explanation": "A standard defines specific mandatory requirements, such as an organization-wide password length requirement, supporting the broader policy.\n- B: An incident is a security event requiring attention, not a documented mandatory setting.\n- C: A threat is a potential cause of harm, not an organizational requirement.\n- D: An audit trail records activity rather than prescribing password requirements.",
    "short_explanation_en": "A standard defines specific mandatory requirements, such as an organization-wide password length requirement, supporting the broader policy.",
    "question_th": "ข้อกำหนดความยาวรหัสผ่านที่บังคับใช้ทั่วทั้งองค์กรจัดเป็นสิ่งใดได้เหมาะสมที่สุด?",
    "options_th": [
      "มาตรฐาน (Standard)",
      "เหตุการณ์ความปลอดภัย (Incident)",
      "ภัยคุกคาม (Threat)",
      "ร่องรอยการตรวจสอบ (Audit trail)"
    ],
    "explanation_th": "Standard กำหนดข้อกำหนดเฉพาะที่ต้องปฏิบัติ\n- B: Incident เป็นเหตุการณ์ด้านความปลอดภัยที่ต้องจัดการ ไม่ใช่ค่าที่กำหนดให้ต้องใช้\n- C: Threat เป็นสิ่งที่อาจก่อความเสียหาย ไม่ใช่ข้อกำหนดขององค์กร\n- D: Audit trail บันทึกกิจกรรม ไม่ใช่กำหนดข้อบังคับเรื่องรหัสผ่าน",
    "explanation_detail": {
      "correct": {
        "en": "A standard defines specific mandatory requirements, such as an organization-wide password length requirement, supporting the broader policy.",
        "th": "Standard กำหนดข้อกำหนดเฉพาะที่ต้องปฏิบัติ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An incident is a security event requiring attention, not a documented mandatory setting.",
          "text_th": "Incident เป็นเหตุการณ์ด้านความปลอดภัยที่ต้องจัดการ ไม่ใช่ค่าที่กำหนดให้ต้องใช้"
        },
        {
          "letter": "C",
          "text_en": "A threat is a potential cause of harm, not an organizational requirement.",
          "text_th": "Threat เป็นสิ่งที่อาจก่อความเสียหาย ไม่ใช่ข้อกำหนดขององค์กร"
        },
        {
          "letter": "D",
          "text_en": "An audit trail records activity rather than prescribing password requirements.",
          "text_th": "Audit trail บันทึกกิจกรรม ไม่ใช่กำหนดข้อบังคับเรื่องรหัสผ่าน"
        }
      ]
    }
  },
  {
    "id": 1090,
    "dom": 1,
    "question": "An organization encrypts customer records stored on laptops. Which objective is PRIMARY?",
    "options": [
      "Confidentiality",
      "Availability",
      "Integrity",
      "Accountability"
    ],
    "correct_idx": 0,
    "explanation": "Encryption at rest primarily protects confidentiality by making stored records unreadable without the appropriate decryption key.\n- B: Availability requires accessible services; encryption alone does not ensure uptime.\n- C: Encryption alone does not necessarily detect unauthorized modification; integrity protection may require additional mechanisms.\n- D: Accountability requires attributable activity records, which storage encryption alone does not provide.",
    "short_explanation_en": "Encryption at rest primarily protects confidentiality by making stored records unreadable without the appropriate decryption key.",
    "question_th": "องค์กรเข้ารหัสข้อมูลลูกค้าที่จัดเก็บอยู่บนแล็ปท็อป วัตถุประสงค์หลักคือข้อใด?",
    "options_th": [
      "การรักษาความลับ (Confidentiality)",
      "ความพร้อมใช้งาน (Availability)",
      "ความถูกต้องสมบูรณ์ (Integrity)",
      "การตรวจสอบความรับผิดชอบ (Accountability)"
    ],
    "explanation_th": "Encryption at rest มุ่งป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต\n- B: Availability ต้องมีบริการที่เข้าถึงได้ การเข้ารหัสเพียงอย่างเดียวไม่ได้รับประกันเวลาทำงาน\n- C: การเข้ารหัสเพียงอย่างเดียวอาจตรวจไม่พบการแก้ไขโดยไม่ได้รับอนุญาต จึงอาจต้องมีกลไกปกป้อง Integrity เพิ่มเติม\n- D: Accountability ต้องมีบันทึกการกระทำที่เชื่อมโยงกับผู้กระทำได้ การเข้ารหัสข้อมูลที่จัดเก็บเพียงอย่างเดียวไม่ได้ให้สิ่งนี้",
    "explanation_detail": {
      "correct": {
        "en": "Encryption at rest primarily protects confidentiality by making stored records unreadable without the appropriate decryption key.",
        "th": "Encryption at rest มุ่งป้องกันการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาต"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Availability requires accessible services; encryption alone does not ensure uptime.",
          "text_th": "Availability ต้องมีบริการที่เข้าถึงได้ การเข้ารหัสเพียงอย่างเดียวไม่ได้รับประกันเวลาทำงาน"
        },
        {
          "letter": "C",
          "text_en": "Encryption alone does not necessarily detect unauthorized modification; integrity protection may require additional mechanisms.",
          "text_th": "การเข้ารหัสเพียงอย่างเดียวอาจตรวจไม่พบการแก้ไขโดยไม่ได้รับอนุญาต จึงอาจต้องมีกลไกปกป้อง Integrity เพิ่มเติม"
        },
        {
          "letter": "D",
          "text_en": "Accountability requires attributable activity records, which storage encryption alone does not provide.",
          "text_th": "Accountability ต้องมีบันทึกการกระทำที่เชื่อมโยงกับผู้กระทำได้ การเข้ารหัสข้อมูลที่จัดเก็บเพียงอย่างเดียวไม่ได้ให้สิ่งนี้"
        }
      ]
    }
  }
];
export default questions;
