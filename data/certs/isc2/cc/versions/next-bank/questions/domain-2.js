/**
 * ISC2 CC updated outline — Domain 2: Security Governance
 * 200 practice items: 50 prior plus 150 user-supplied Domain 2 items (interleaved).
 * Source/editorial difficulty — Prior 50: Easy 15 / Medium 28 / Hard 7; Added 150: Easy 65 / Easy–Medium 50 / Medium 35. Not official exam items.
 */
const questions = [
  {
    "id": 1734,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which document gives step-by-step instructions for account removal?",
    "options": [
      "Standard",
      "Guideline",
      "Procedure",
      "Policy"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A standard defines mandatory criteria or rules, not step-by-step operational instructions.\nB. Incorrect: A guideline offers recommended advice rather than mandatory step-by-step execution instructions.\nC. Correct: A procedure specifies the exact step-by-step instructions for carrying out a task such as account removal.\nD. Incorrect: A policy sets high-level management direction and intent rather than detailed task steps.",
    "short_explanation_en": "A procedure specifies the exact step-by-step instructions for carrying out a task such as account removal.",
    "question_th": "เอกสารใดให้ขั้นตอนการลบบัญชีทีละขั้น",
    "options_th": [
      "มาตรฐาน",
      "แนวทางแนะนำ",
      "ขั้นตอนปฏิบัติ",
      "นโยบาย"
    ],
    "explanation_th": "A. ผิด: กำหนดเกณฑ์\nB. ผิด: ไม่ใช่ขั้นตอนบังคับโดยตรง\nC. ถูก: ระบุวิธีดำเนินงาน\nD. ผิด: กำหนดทิศทาง",
    "explanation_detail": {
      "correct": {
        "en": "A procedure specifies the exact step-by-step instructions for carrying out a task such as account removal.",
        "th": "ระบุวิธีดำเนินงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A standard defines mandatory criteria or rules, not step-by-step operational instructions.",
          "text_th": "กำหนดเกณฑ์"
        },
        {
          "letter": "B",
          "text_en": "A guideline offers recommended advice rather than mandatory step-by-step execution instructions.",
          "text_th": "ไม่ใช่ขั้นตอนบังคับโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "A policy sets high-level management direction and intent rather than detailed task steps.",
          "text_th": "กำหนดทิศทาง"
        }
      ],
      "exam_tip": {
        "en": "Procedures provide step-by-step instructions on how to perform a task.",
        "th": "Procedure คือวิธีทำ"
      }
    },
    "vocabulary": [
      {
        "en": "step-by-step",
        "th": "ทีละขั้น"
      }
    ]
  },
  {
    "id": 1788,
    "dom": 2,
    "difficulty": "easy",
    "question": "A manager tracks the percentage of security projects completed by their deadlines. Which indicator is being used?",
    "options": [
      "KRI",
      "KCI",
      "RPO",
      "KPI"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A KRI monitors changing risk exposure rather than project schedule performance.\nB. Incorrect: A KCI measures the effectiveness of a specific security control rather than general project completion.\nC. Incorrect: RPO defines acceptable data loss in disaster recovery, unrelated to project deadlines.\nD. Correct: A KPI tracks operational performance against defined targets such as completing projects on schedule.",
    "short_explanation_en": "A KPI tracks operational performance against defined targets such as completing projects on schedule.",
    "question_th": "ผู้จัดการติดตามร้อยละของโครงการความปลอดภัยที่เสร็จตามกำหนด ใช้ตัวชี้วัดใด",
    "options_th": [
      "ตัวชี้วัดความเสี่ยง",
      "ตัวชี้วัดการควบคุม",
      "เป้าหมายจุดกู้คืน",
      "ตัวชี้วัดผลงาน"
    ],
    "explanation_th": "A. ผิด: เน้นระดับความเสี่ยง\nB. ผิด: เน้นประสิทธิผลของมาตรการ\nC. ผิด: วัดการสูญเสียข้อมูลที่ยอมรับได้\nD. ถูก: วัดผลการดำเนินงานเทียบเป้าหมาย",
    "explanation_detail": {
      "correct": {
        "en": "A KPI tracks operational performance against defined targets such as completing projects on schedule.",
        "th": "วัดผลการดำเนินงานเทียบเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A KRI monitors changing risk exposure rather than project schedule performance.",
          "text_th": "เน้นระดับความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "A KCI measures the effectiveness of a specific security control rather than general project completion.",
          "text_th": "เน้นประสิทธิผลของมาตรการ"
        },
        {
          "letter": "C",
          "text_en": "RPO defines acceptable data loss in disaster recovery, unrelated to project deadlines.",
          "text_th": "วัดการสูญเสียข้อมูลที่ยอมรับได้"
        }
      ],
      "exam_tip": {
        "en": "Performance against operational targets or deadlines is a KPI.",
        "th": "ผลงานเทียบเป้าหมายคือ KPI"
      }
    },
    "vocabulary": [
      {
        "en": "deadline",
        "th": "กำหนดส่ง"
      }
    ]
  },
  {
    "id": 1834,
    "dom": 2,
    "difficulty": "easy",
    "question": "A risk remains after a firewall is installed. What is this risk called?",
    "options": [
      "Risk appetite",
      "Risk capacity",
      "Inherent risk",
      "Residual risk"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Risk appetite is the level of risk an organization is willing to accept, not the risk left after a control.\nB. Incorrect: Risk capacity is the maximum risk an organization can absorb before failure.\nC. Incorrect: Inherent risk is the level of risk before controls such as a firewall are applied.\nD. Correct: Residual risk is the risk that remains after controls are implemented.",
    "short_explanation_en": "Residual risk is the risk that remains after controls are implemented.",
    "question_th": "ยังมีความเสี่ยงหลังติดตั้งไฟร์วอลล์ เรียกว่าอะไร",
    "options_th": [
      "ระดับความเสี่ยงที่เต็มใจรับ",
      "ความสามารถรับความเสี่ยง",
      "ความเสี่ยงก่อนควบคุม",
      "ความเสี่ยงคงเหลือ"
    ],
    "explanation_th": "A. ผิด: เป็นระดับความเต็มใจ\nB. ผิด: เป็นขีดจำกัดที่รับได้\nC. ผิด: ก่อนพิจารณามาตรการ\nD. ถูก: เหลือหลังใช้มาตรการ",
    "explanation_detail": {
      "correct": {
        "en": "Residual risk is the risk that remains after controls are implemented.",
        "th": "เหลือหลังใช้มาตรการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Risk appetite is the level of risk an organization is willing to accept, not the risk left after a control.",
          "text_th": "เป็นระดับความเต็มใจ"
        },
        {
          "letter": "B",
          "text_en": "Risk capacity is the maximum risk an organization can absorb before failure.",
          "text_th": "เป็นขีดจำกัดที่รับได้"
        },
        {
          "letter": "C",
          "text_en": "Inherent risk is the level of risk before controls such as a firewall are applied.",
          "text_th": "ก่อนพิจารณามาตรการ"
        }
      ],
      "exam_tip": {
        "en": "Keyword \"remains after\" points directly to residual risk.",
        "th": "จับคำว่า remains after แล้วเชื่อมกับหลักการ: เหลือหลังใช้มาตรการ"
      }
    },
    "vocabulary": [
      {
        "en": "remains after",
        "th": "เหลือหลังจาก"
      }
    ]
  },
  {
    "id": 608,
    "dom": 2,
    "question": "Separate security and compliance reviews repeatedly delay a product launch. Which action BEST demonstrates an integrated governance, risk, and compliance (GRC) approach?",
    "options": [
      "Schedule separate security and compliance approvals after development",
      "Use the compliance checklist as the complete security risk assessment",
      "Agree on business goals, applicable obligations, and risk decisions together",
      "Prioritize the launch date and assess compliance after release"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Integrated GRC coordinates business objectives, risk management, and applicable requirements.\n\nA: Separate late approvals retain the coordination problem.\nB: Compliance evidence does not replace assessment of business-specific risks.\nD: Delaying applicable requirements can create avoidable obligations and risk gaps.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Integrated GRC coordinates business objectives, risk management, and applicable requirements.",
    "question_th": "การทบทวนความปลอดภัยและ Compliance ที่แยกกันทำให้เปิดตัวผลิตภัณฑ์ล่าช้าซ้ำ ๆ การกระทำใดแสดงแนวทาง Governance, Risk, and Compliance (GRC) แบบบูรณาการได้เหมาะสมที่สุด?",
    "options_th": [
      "แยกการอนุมัติความปลอดภัยและ Compliance ไว้หลังพัฒนาเสร็จ",
      "ใช้รายการตรวจ Compliance แทนการประเมินความเสี่ยงด้านความปลอดภัยทั้งหมด",
      "ตกลงเป้าหมายธุรกิจ ข้อกำหนดที่ใช้ และการตัดสินใจด้านความเสี่ยงร่วมกัน",
      "ให้วันเปิดตัวเป็นหลักแล้วประเมิน Compliance หลังเผยแพร่"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: GRC แบบบูรณาการเชื่อมเป้าหมายธุรกิจ การบริหารความเสี่ยง และข้อกำหนดที่ใช้เข้าด้วยกัน\n\nA: การอนุมัติแยกกันช่วงท้ายยังคงปัญหาการประสานงานเดิม\nB: หลักฐาน Compliance ไม่ทดแทนการประเมินความเสี่ยงเฉพาะธุรกิจ\nD: การเลื่อนประเมินข้อกำหนดที่ใช้ทำให้เกิดช่องว่างและความเสี่ยงที่หลีกเลี่ยงได้\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Integrated GRC coordinates business objectives, risk management, and applicable requirements.",
        "th": "GRC แบบบูรณาการเชื่อมเป้าหมายธุรกิจ การบริหารความเสี่ยง และข้อกำหนดที่ใช้เข้าด้วยกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Separate late approvals retain the coordination problem.",
          "text_th": "การอนุมัติแยกกันช่วงท้ายยังคงปัญหาการประสานงานเดิม"
        },
        {
          "letter": "B",
          "text_en": "Compliance evidence does not replace assessment of business-specific risks.",
          "text_th": "หลักฐาน Compliance ไม่ทดแทนการประเมินความเสี่ยงเฉพาะธุรกิจ"
        },
        {
          "letter": "D",
          "text_en": "Delaying applicable requirements can create avoidable obligations and risk gaps.",
          "text_th": "การเลื่อนประเมินข้อกำหนดที่ใช้ทำให้เกิดช่องว่างและความเสี่ยงที่หลีกเลี่ยงได้"
        }
      ],
      "exam_tip": {
        "en": "Look for coordinated decisions across business, risk, and compliance.",
        "th": "มองหาการตัดสินใจที่ประสานธุรกิจ ความเสี่ยง และ Compliance"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1737,
    "dom": 2,
    "difficulty": "medium",
    "question": "A monthly metric excludes contractors this month but included them last month. What is the best action before comparing?",
    "options": [
      "Change the target only",
      "Recalculate using a consistent population",
      "Ignore the change",
      "Compare raw totals"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Changing only the target does not fix the mismatched measurement population across months.\nB. Correct: Recalculating both periods with a consistent population ensures an apples-to-apples comparison.\nC. Incorrect: Ignoring the population change can lead to misleading trend conclusions.\nD. Incorrect: Comparing raw totals across different populations distorts the comparison.",
    "short_explanation_en": "Recalculating both periods with a consistent population ensures an apples-to-apples comparison.",
    "question_th": "ตัวชี้วัดเดือนนี้ไม่รวมผู้รับเหมาแต่เดือนก่อนรวม ควรทำอะไรก่อนเปรียบเทียบ",
    "options_th": [
      "เปลี่ยนเฉพาะเป้าหมาย",
      "คำนวณใหม่ด้วยกลุ่มประชากรที่สอดคล้องกัน",
      "ละเลยการเปลี่ยนแปลง",
      "เปรียบเทียบยอดดิบ"
    ],
    "explanation_th": "A. ผิด: ไม่แก้ขอบเขต\nB. ถูก: ทำให้ขอบเขตเทียบกันได้\nC. ผิด: ทำให้ตีความผิด\nD. ผิด: ขอบเขตต่างกัน",
    "explanation_detail": {
      "correct": {
        "en": "Recalculating both periods with a consistent population ensures an apples-to-apples comparison.",
        "th": "ทำให้ขอบเขตเทียบกันได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Changing only the target does not fix the mismatched measurement population across months.",
          "text_th": "ไม่แก้ขอบเขต"
        },
        {
          "letter": "C",
          "text_en": "Ignoring the population change can lead to misleading trend conclusions.",
          "text_th": "ทำให้ตีความผิด"
        },
        {
          "letter": "D",
          "text_en": "Comparing raw totals across different populations distorts the comparison.",
          "text_th": "ขอบเขตต่างกัน"
        }
      ],
      "exam_tip": {
        "en": "Always check the denominator and population scope before comparing metrics across periods.",
        "th": "ตรวจ denominator และ scope"
      }
    },
    "vocabulary": [
      {
        "en": "population",
        "th": "กลุ่มประชากร"
      }
    ]
  },
  {
    "id": 1735,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which standard specifies requirements for an ISMS?",
    "options": [
      "ISO 22301",
      "ISO 27001",
      "ISO 31000",
      "ISO 27002"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: ISO 22301 focuses on business continuity management systems rather than ISMS requirements.\nB. Correct: ISO/IEC 27001 specifies the formal requirements for establishing, implementing, maintaining, and improving an ISMS.\nC. Incorrect: ISO 31000 provides general risk management guidelines rather than ISMS certification requirements.\nD. Incorrect: ISO/IEC 27002 provides guidance on information security controls rather than certifiable ISMS requirements.",
    "short_explanation_en": "ISO/IEC 27001 specifies the formal requirements for establishing, implementing, maintaining, and improving an ISMS.",
    "question_th": "มาตรฐานใดกำหนดข้อกำหนด ISMS",
    "options_th": [
      "ไอเอสโอ 22301",
      "ไอเอสโอ 27001",
      "ไอเอสโอ 31000",
      "ไอเอสโอ 27002"
    ],
    "explanation_th": "A. ผิด: เน้นความต่อเนื่องธุรกิจ\nB. ถูก: กำหนดข้อกำหนดระบบบริหารความปลอดภัย\nC. ผิด: แนวทางบริหารความเสี่ยง\nD. ผิด: ให้แนวทางมาตรการควบคุม",
    "explanation_detail": {
      "correct": {
        "en": "ISO/IEC 27001 specifies the formal requirements for establishing, implementing, maintaining, and improving an ISMS.",
        "th": "กำหนดข้อกำหนดระบบบริหารความปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ISO 22301 focuses on business continuity management systems rather than ISMS requirements.",
          "text_th": "เน้นความต่อเนื่องธุรกิจ"
        },
        {
          "letter": "C",
          "text_en": "ISO 31000 provides general risk management guidelines rather than ISMS certification requirements.",
          "text_th": "แนวทางบริหารความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "ISO/IEC 27002 provides guidance on information security controls rather than certifiable ISMS requirements.",
          "text_th": "ให้แนวทางมาตรการควบคุม"
        }
      ],
      "exam_tip": {
        "en": "ISO/IEC 27001 defines the requirements for an Information Security Management System (ISMS).",
        "th": "ISMS = 27001"
      }
    },
    "vocabulary": [
      {
        "en": "requirements",
        "th": "ข้อกำหนด"
      }
    ]
  },
  {
    "id": 1784,
    "dom": 2,
    "difficulty": "medium",
    "question": "Phishing reports rise from 100 to 180 after a reporting button is introduced. Leadership claims attacks rose by 80%. What is the best analytical response?",
    "options": [
      "Assume attacks stayed constant",
      "Confirm the attack increase",
      "Exclude all new reports",
      "Separate reporting volume from validated attack counts and investigate"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Assuming attacks stayed constant is also unsupported without verifying the actual reports.\nB. Incorrect: Confirming an 80% rise in attacks mistakes higher reporting volume for proven attack growth.\nC. Incorrect: Excluding all new reports discards potentially real incident telemetry.\nD. Correct: Separating total reporting volume from validated attack counts and investigating accounts for the easier reporting button.",
    "short_explanation_en": "Separating total reporting volume from validated attack counts and investigating accounts for the easier reporting button.",
    "question_th": "รายงานฟิชชิงเพิ่มจาก 100 เป็น 180 หลังเพิ่มปุ่มรายงาน ผู้บริหารอ้างว่าการโจมตีเพิ่ม 80% ควรตอบอย่างไร",
    "options_th": [
      "สมมติว่าการโจมตีคงเดิม",
      "ยืนยันว่าการโจมตีเพิ่ม",
      "ตัดรายงานใหม่ทั้งหมด",
      "แยกจำนวนรายงานจากจำนวนโจมตีที่ยืนยันและตรวจสอบ"
    ],
    "explanation_th": "A. ผิด: ไม่มีหลักฐานเช่นกัน\nB. ผิด: ไม่มีหลักฐานยืนยันจำนวนโจมตี\nC. ผิด: อาจทิ้งข้อมูลจริง\nD. ถูก: การรายงานที่ง่ายขึ้นอาจเปลี่ยนจำนวนรายงาน",
    "explanation_detail": {
      "correct": {
        "en": "Separating total reporting volume from validated attack counts and investigating accounts for the easier reporting button.",
        "th": "การรายงานที่ง่ายขึ้นอาจเปลี่ยนจำนวนรายงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Assuming attacks stayed constant is also unsupported without verifying the actual reports.",
          "text_th": "ไม่มีหลักฐานเช่นกัน"
        },
        {
          "letter": "B",
          "text_en": "Confirming an 80% rise in attacks mistakes higher reporting volume for proven attack growth.",
          "text_th": "ไม่มีหลักฐานยืนยันจำนวนโจมตี"
        },
        {
          "letter": "C",
          "text_en": "Excluding all new reports discards potentially real incident telemetry.",
          "text_th": "อาจทิ้งข้อมูลจริง"
        }
      ],
      "exam_tip": {
        "en": "Easier reporting can raise report counts without proving attacks increased—separate reports from validated incidents.",
        "th": "Correlation ไม่ยืนยัน causation"
      }
    },
    "vocabulary": [
      {
        "en": "validated",
        "th": "ผ่านการยืนยัน"
      }
    ]
  },
  {
    "id": 609,
    "dom": 2,
    "question": "An AI-enabled GRC tool recommends accepting a supplier risk. Organizational policy assigns acceptance authority to a business risk owner. What is the PRIMARY governance responsibility?",
    "options": [
      "Treat a high model confidence score as the approval",
      "Ensure the designated owner reviews and authorizes the decision",
      "Use the software purchase approval as risk acceptance",
      "Ask the supplier to approve its own risk rating"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The tool supports analysis; the designated owner retains the acceptance decision under policy.\n\nA: Model confidence does not establish the approval authority required by policy.\nC: Procurement approval concerns buying the tool, not accepting this supplier risk.\nD: Supplier input can inform assessment but does not replace the assigned internal authority.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "The tool supports analysis; the designated owner retains the acceptance decision under policy.",
    "question_th": "เครื่องมือ GRC ที่ใช้ AI แนะนำให้ยอมรับความเสี่ยงของคู่ค้า นโยบายองค์กรกำหนดให้เจ้าของความเสี่ยงทางธุรกิจมีอำนาจยอมรับความเสี่ยง หน้าที่หลักด้านการกำกับดูแลคือข้อใด?",
    "options_th": [
      "ถือว่าคะแนนความเชื่อมั่นสูงของโมเดลเป็นการอนุมัติ",
      "ให้เจ้าของความเสี่ยงที่กำหนดทบทวนและอนุมัติการตัดสินใจ",
      "ใช้การอนุมัติซื้อซอฟต์แวร์แทนการยอมรับความเสี่ยง",
      "ให้คู่ค้าอนุมัติระดับความเสี่ยงของตนเอง"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: เครื่องมือสนับสนุนการวิเคราะห์ ส่วนเจ้าของที่กำหนดยังคงตัดสินใจยอมรับตามนโยบาย\n\nA: ความเชื่อมั่นของโมเดลไม่ใช่อำนาจอนุมัติที่นโยบายกำหนด\nC: การอนุมัติจัดซื้อเป็นเรื่องซื้อเครื่องมือ ไม่ใช่ยอมรับความเสี่ยงของคู่ค้ารายนี้\nD: ข้อมูลคู่ค้าช่วยประเมินได้แต่ไม่ทดแทนผู้มีอำนาจภายในที่กำหนด\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "The tool supports analysis; the designated owner retains the acceptance decision under policy.",
        "th": "เครื่องมือสนับสนุนการวิเคราะห์ ส่วนเจ้าของที่กำหนดยังคงตัดสินใจยอมรับตามนโยบาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Model confidence does not establish the approval authority required by policy.",
          "text_th": "ความเชื่อมั่นของโมเดลไม่ใช่อำนาจอนุมัติที่นโยบายกำหนด"
        },
        {
          "letter": "C",
          "text_en": "Procurement approval concerns buying the tool, not accepting this supplier risk.",
          "text_th": "การอนุมัติจัดซื้อเป็นเรื่องซื้อเครื่องมือ ไม่ใช่ยอมรับความเสี่ยงของคู่ค้ารายนี้"
        },
        {
          "letter": "D",
          "text_en": "Supplier input can inform assessment but does not replace the assigned internal authority.",
          "text_th": "ข้อมูลคู่ค้าช่วยประเมินได้แต่ไม่ทดแทนผู้มีอำนาจภายในที่กำหนด"
        }
      ],
      "exam_tip": {
        "en": "Automation supports governance; it does not silently change decision authority.",
        "th": "ระบบอัตโนมัติสนับสนุนการกำกับดูแล ไม่ได้เปลี่ยนอำนาจตัดสินใจโดยตัวมันเอง"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1790,
    "dom": 2,
    "difficulty": "easy",
    "question": "A worker uses the same password for shopping and corporate email. The shopping site is breached. Which change best reduces reuse risk?",
    "options": [
      "Use one longer shared password",
      "Use distinct passwords for each account",
      "Use the same password with different usernames",
      "Rotate the same password monthly"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A longer password still allows cross-site takeover if it is reused across accounts.\nB. Correct: Using distinct passwords for every account prevents credentials leaked from one site from unlocking another.\nC. Incorrect: Changing usernames while reusing the same password still leaves reused credentials vulnerable.\nD. Incorrect: Rotating the same shared password monthly still maintains password reuse across accounts.",
    "short_explanation_en": "Using distinct passwords for every account prevents credentials leaked from one site from unlocking another.",
    "question_th": "พนักงานใช้รหัสเดียวกันกับเว็บซื้อของและอีเมลบริษัท เว็บซื้อของถูกเจาะ ควรเปลี่ยนอย่างไรเพื่อลดความเสี่ยงจากการใช้ซ้ำ",
    "options_th": [
      "ใช้รหัสร่วมที่ยาวขึ้น",
      "ใช้รหัสต่างกันทุกบัญชี",
      "ใช้รหัสเดียวแต่ชื่อผู้ใช้ต่างกัน",
      "เปลี่ยนรหัสเดียวกันทุกเดือน"
    ],
    "explanation_th": "A. ผิด: ยังคงใช้ซ้ำ\nB. ถูก: ป้องกันรหัสที่รั่วจากบัญชีหนึ่งใช้กับอีกบัญชี\nC. ผิด: ไม่แก้การใช้รหัสซ้ำ\nD. ผิด: ยังมีความเสี่ยงข้ามบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Using distinct passwords for every account prevents credentials leaked from one site from unlocking another.",
        "th": "ป้องกันรหัสที่รั่วจากบัญชีหนึ่งใช้กับอีกบัญชี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A longer password still allows cross-site takeover if it is reused across accounts.",
          "text_th": "ยังคงใช้ซ้ำ"
        },
        {
          "letter": "C",
          "text_en": "Changing usernames while reusing the same password still leaves reused credentials vulnerable.",
          "text_th": "ไม่แก้การใช้รหัสซ้ำ"
        },
        {
          "letter": "D",
          "text_en": "Rotating the same shared password monthly still maintains password reuse across accounts.",
          "text_th": "ยังมีความเสี่ยงข้ามบัญชี"
        }
      ],
      "exam_tip": {
        "en": "Unique passwords per account directly stop password-reuse attacks.",
        "th": "Unique password ต่อบัญชี"
      }
    },
    "vocabulary": [
      {
        "en": "distinct",
        "th": "แตกต่างกัน"
      }
    ]
  },
  {
    "id": 1835,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "The board needs to decide whether to fund a recovery project. What should the report emphasize?",
    "options": [
      "All IP addresses",
      "Business impact and risk reduction",
      "Software build numbers",
      "Raw firewall logs"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: IP address lists are technical inventory details that do not show business value to the board.\nB. Correct: Emphasizing business impact and risk reduction gives directors the context needed to make funding decisions.\nC. Incorrect: Software build numbers are low-level technical details that do not justify investment.\nD. Incorrect: Raw firewall logs provide excessive technical noise for a board funding decision.",
    "short_explanation_en": "Emphasizing business impact and risk reduction gives directors the context needed to make funding decisions.",
    "question_th": "คณะกรรมการต้องตัดสินใจให้งบโครงการกู้คืน รายงานควรเน้นอะไร",
    "options_th": [
      "ไอพีทั้งหมด",
      "ผลกระทบธุรกิจและการลดความเสี่ยง",
      "หมายเลขรุ่นซอฟต์แวร์",
      "บันทึกไฟร์วอลล์ดิบ"
    ],
    "explanation_th": "A. ผิด: ไม่ชี้ผลธุรกิจ\nB. ถูก: สนับสนุนการตัดสินใจ\nC. ผิด: ไม่ชี้ความคุ้มค่า\nD. ผิด: รายละเอียดเกินความจำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Emphasizing business impact and risk reduction gives directors the context needed to make funding decisions.",
        "th": "สนับสนุนการตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "IP address lists are technical inventory details that do not show business value to the board.",
          "text_th": "ไม่ชี้ผลธุรกิจ"
        },
        {
          "letter": "C",
          "text_en": "Software build numbers are low-level technical details that do not justify investment.",
          "text_th": "ไม่ชี้ความคุ้มค่า"
        },
        {
          "letter": "D",
          "text_en": "Raw firewall logs provide excessive technical noise for a board funding decision.",
          "text_th": "รายละเอียดเกินความจำเป็น"
        }
      ],
      "exam_tip": {
        "en": "When reporting to the board for funding, emphasize business impact and risk reduction.",
        "th": "จับคำว่า fund แล้วเชื่อมกับหลักการ: สนับสนุนการตัดสินใจ"
      }
    },
    "vocabulary": [
      {
        "en": "fund",
        "th": "จัดสรรงบ"
      }
    ]
  },
  {
    "id": 1836,
    "dom": 2,
    "difficulty": "easy",
    "question": "A business estimates financial loss for each hour its ordering service is down. What activity is this?",
    "options": [
      "BIA",
      "Restore test",
      "Failover",
      "Patch management"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A Business Impact Analysis (BIA) estimates operational and financial losses caused by service disruption over time.\nB. Incorrect: A restore test verifies that backups can be recovered rather than quantifying hourly outage loss.\nC. Incorrect: Failover is the technical act of switching operations to a standby system.\nD. Incorrect: Patch management applies software updates to fix vulnerabilities.",
    "short_explanation_en": "A Business Impact Analysis (BIA) estimates operational and financial losses caused by service disruption over time.",
    "question_th": "ธุรกิจประเมินความเสียหายทางการเงินต่อชั่วโมงที่ระบบสั่งซื้อหยุด เป็นกิจกรรมใด",
    "options_th": [
      "วิเคราะห์ผลกระทบธุรกิจ",
      "ทดสอบกู้คืน",
      "สลับระบบสำรอง",
      "บริหารแพตช์"
    ],
    "explanation_th": "A. ถูก: ประเมินผลจากการหยุดชะงัก\nB. ผิด: ทดสอบการกู้ข้อมูล\nC. ผิด: เป็นการสลับระบบ\nD. ผิด: จัดการอัปเดต",
    "explanation_detail": {
      "correct": {
        "en": "A Business Impact Analysis (BIA) estimates operational and financial losses caused by service disruption over time.",
        "th": "ประเมินผลจากการหยุดชะงัก"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A restore test verifies that backups can be recovered rather than quantifying hourly outage loss.",
          "text_th": "ทดสอบการกู้ข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "Failover is the technical act of switching operations to a standby system.",
          "text_th": "เป็นการสลับระบบ"
        },
        {
          "letter": "D",
          "text_en": "Patch management applies software updates to fix vulnerabilities.",
          "text_th": "จัดการอัปเดต"
        }
      ],
      "exam_tip": {
        "en": "Estimating financial loss per hour of downtime is a core Business Impact Analysis (BIA) activity.",
        "th": "จับคำว่า financial loss per hour แล้วเชื่อมกับหลักการ: ประเมินผลจากการหยุดชะงัก"
      }
    },
    "vocabulary": [
      {
        "en": "financial loss per hour",
        "th": "ความเสียหายต่อชั่วโมง"
      }
    ]
  },
  {
    "id": 610,
    "dom": 2,
    "question": "A company passes an audit covering its payment systems. Later, an attacker steals designs from an engineering server outside that audit scope. Which statement BEST explains the result?",
    "options": [
      "The engineering server was covered because both systems have the same owner",
      "The audit result no longer provides evidence about the payment systems",
      "Risk assessment should be limited to systems selected for compliance audits",
      "An audit within one scope does not establish security across other systems"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Compliance evidence is bounded by its scope and time; other assets still require risk management.\n\nA: Common ownership does not automatically expand a defined audit scope.\nB: The breach elsewhere does not by itself invalidate evidence within the original scope.\nC: Business risks can exist beyond the systems selected for a particular audit.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Compliance evidence is bounded by its scope and time; other assets still require risk management.",
    "question_th": "บริษัทผ่านการตรวจประเมินระบบชำระเงิน ต่อมาผู้โจมตีขโมยแบบผลิตภัณฑ์จากเซิร์ฟเวอร์วิศวกรรมที่อยู่นอกขอบเขตตรวจ ข้อใดอธิบายผลนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "เซิร์ฟเวอร์วิศวกรรมอยู่ในขอบเขตด้วยเพราะทั้งสองระบบมีเจ้าของเดียวกัน",
      "ผลตรวจไม่ให้หลักฐานเกี่ยวกับระบบชำระเงินอีกต่อไป",
      "ควรจำกัดการประเมินความเสี่ยงไว้เฉพาะระบบที่เลือกตรวจ Compliance",
      "การตรวจในขอบเขตหนึ่งไม่ได้ยืนยันความปลอดภัยของระบบอื่น"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: หลักฐาน Compliance มีขอบเขตและช่วงเวลา ทรัพย์สินอื่นยังต้องได้รับการบริหารความเสี่ยง\n\nA: เจ้าของเดียวกันไม่ได้ขยายขอบเขตตรวจที่กำหนดโดยอัตโนมัติ\nB: เหตุรั่วไหลที่อื่นไม่ได้ลบล้างหลักฐานในขอบเขตเดิมด้วยตัวมันเอง\nC: ความเสี่ยงธุรกิจมีได้ในระบบนอกขอบเขตของการตรวจครั้งหนึ่ง\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Compliance evidence is bounded by its scope and time; other assets still require risk management.",
        "th": "หลักฐาน Compliance มีขอบเขตและช่วงเวลา ทรัพย์สินอื่นยังต้องได้รับการบริหารความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Common ownership does not automatically expand a defined audit scope.",
          "text_th": "เจ้าของเดียวกันไม่ได้ขยายขอบเขตตรวจที่กำหนดโดยอัตโนมัติ"
        },
        {
          "letter": "B",
          "text_en": "The breach elsewhere does not by itself invalidate evidence within the original scope.",
          "text_th": "เหตุรั่วไหลที่อื่นไม่ได้ลบล้างหลักฐานในขอบเขตเดิมด้วยตัวมันเอง"
        },
        {
          "letter": "C",
          "text_en": "Business risks can exist beyond the systems selected for a particular audit.",
          "text_th": "ความเสี่ยงธุรกิจมีได้ในระบบนอกขอบเขตของการตรวจครั้งหนึ่ง"
        }
      ],
      "exam_tip": {
        "en": "Check what an assessment actually covered before extending its conclusion.",
        "th": "ตรวจขอบเขตที่ประเมินจริงก่อนขยายข้อสรุปไปยังระบบอื่น"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1739,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An email campaign specifically targets senior executives. What is the most specific target-based term?",
    "options": [
      "Smishing",
      "Whaling",
      "Vishing",
      "Generic phishing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Smishing refers to phishing delivered via SMS text messages, not executive targeting.\nB. Correct: Whaling is a targeted phishing attack specifically aimed at senior executives or high-profile leaders.\nC. Incorrect: Vishing refers to phishing conducted over voice calls rather than email targeting executives.\nD. Incorrect: Generic phishing is broad and untargeted rather than focused specifically on senior executives.",
    "short_explanation_en": "Whaling is a targeted phishing attack specifically aimed at senior executives or high-profile leaders.",
    "question_th": "แคมเปญอีเมลเจาะจงผู้บริหารระดับสูง คำใดระบุกลุ่มเป้าหมายเฉพาะที่สุด",
    "options_th": [
      "ฟิชชิง SMS",
      "ฟิชชิงผู้บริหาร",
      "ฟิชชิงเสียง",
      "ฟิชชิงทั่วไป"
    ],
    "explanation_th": "A. ผิด: ระบุช่องทางอื่น\nB. ถูก: เจาะจงผู้บริหารระดับสูง\nC. ผิด: ระบุช่องทางอื่น\nD. ผิด: ไม่เฉพาะกลุ่มผู้บริหาร",
    "explanation_detail": {
      "correct": {
        "en": "Whaling is a targeted phishing attack specifically aimed at senior executives or high-profile leaders.",
        "th": "เจาะจงผู้บริหารระดับสูง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing refers to phishing delivered via SMS text messages, not executive targeting.",
          "text_th": "ระบุช่องทางอื่น"
        },
        {
          "letter": "C",
          "text_en": "Vishing refers to phishing conducted over voice calls rather than email targeting executives.",
          "text_th": "ระบุช่องทางอื่น"
        },
        {
          "letter": "D",
          "text_en": "Generic phishing is broad and untargeted rather than focused specifically on senior executives.",
          "text_th": "ไม่เฉพาะกลุ่มผู้บริหาร"
        }
      ],
      "exam_tip": {
        "en": "Whaling is identified by its high-profile target—senior executives.",
        "th": "Whaling ดูผู้ถูกโจมตี"
      }
    },
    "vocabulary": [
      {
        "en": "senior executives",
        "th": "ผู้บริหารระดับสูง"
      }
    ]
  },
  {
    "id": 1785,
    "dom": 2,
    "difficulty": "medium",
    "question": "Following a ransomware incident, the team isolates affected hosts and later restores clean services. Which CSF functions describe these activities, respectively?",
    "options": [
      "Respond and Recover",
      "Detect and Protect",
      "Identify and Govern",
      "Recover and Respond"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Isolating affected hosts is containment under Respond, and restoring clean services belongs to Recover.\nB. Incorrect: Detect and Protect do not describe incident containment and post-incident service restoration.\nC. Incorrect: Identify and Govern focus on understanding risk and oversight rather than incident containment and restoration.\nD. Incorrect: Recover and Respond reverse the chronological order asked in the question.",
    "short_explanation_en": "Isolating affected hosts is containment under Respond, and restoring clean services belongs to Recover.",
    "question_th": "หลังเหตุแรนซัมแวร์ ทีมแยกเครื่องที่ได้รับผลและต่อมากู้บริการที่สะอาด ฟังก์ชัน CSF ใดตรงตามลำดับ",
    "options_th": [
      "ตอบสนองและกู้คืน",
      "ตรวจจับและป้องกัน",
      "ระบุและกำกับ",
      "กู้คืนและตอบสนอง"
    ],
    "explanation_th": "A. ถูก: แยกเครื่องเพื่อควบคุมเหตุแล้วฟื้นบริการ\nB. ผิด: ไม่ตรงการควบคุมและฟื้นฟู\nC. ผิด: ไม่ตรงกิจกรรมที่ระบุ\nD. ผิด: สลับลำดับ",
    "explanation_detail": {
      "correct": {
        "en": "Isolating affected hosts is containment under Respond, and restoring clean services belongs to Recover.",
        "th": "แยกเครื่องเพื่อควบคุมเหตุแล้วฟื้นบริการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Detect and Protect do not describe incident containment and post-incident service restoration.",
          "text_th": "ไม่ตรงการควบคุมและฟื้นฟู"
        },
        {
          "letter": "C",
          "text_en": "Identify and Govern focus on understanding risk and oversight rather than incident containment and restoration.",
          "text_th": "ไม่ตรงกิจกรรมที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Recover and Respond reverse the chronological order asked in the question.",
          "text_th": "สลับลำดับ"
        }
      ],
      "exam_tip": {
        "en": "Match NIST CSF functions in the exact order requested (\"respectively\").",
        "th": "จับคู่ตามลำดับที่ถาม"
      }
    },
    "vocabulary": [
      {
        "en": "respectively",
        "th": "ตามลำดับ"
      }
    ]
  },
  {
    "id": 1736,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which CSF function covers maintaining an inventory of assets?",
    "options": [
      "Respond",
      "Identify",
      "Recover",
      "Detect"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Respond covers taking action regarding a detected cybersecurity incident, not maintaining asset inventories.\nB. Correct: Identify focuses on understanding organizational assets, systems, and cybersecurity risks, including asset inventories.\nC. Incorrect: Recover covers restoring assets and operations affected by an incident.\nD. Incorrect: Detect covers identifying anomalous events and potential cybersecurity incidents.",
    "short_explanation_en": "Identify focuses on understanding organizational assets, systems, and cybersecurity risks, including asset inventories.",
    "question_th": "ฟังก์ชัน CSF ใดครอบคลุมการดูแลทะเบียนสินทรัพย์",
    "options_th": [
      "ตอบสนอง",
      "ระบุ",
      "กู้คืน",
      "ตรวจจับ"
    ],
    "explanation_th": "A. ผิด: จัดการเหตุการณ์\nB. ถูก: ทำความเข้าใจสินทรัพย์\nC. ผิด: ฟื้นฟูระบบ\nD. ผิด: ค้นหาเหตุผิดปกติ",
    "explanation_detail": {
      "correct": {
        "en": "Identify focuses on understanding organizational assets, systems, and cybersecurity risks, including asset inventories.",
        "th": "ทำความเข้าใจสินทรัพย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Respond covers taking action regarding a detected cybersecurity incident, not maintaining asset inventories.",
          "text_th": "จัดการเหตุการณ์"
        },
        {
          "letter": "C",
          "text_en": "Recover covers restoring assets and operations affected by an incident.",
          "text_th": "ฟื้นฟูระบบ"
        },
        {
          "letter": "D",
          "text_en": "Detect covers identifying anomalous events and potential cybersecurity incidents.",
          "text_th": "ค้นหาเหตุผิดปกติ"
        }
      ],
      "exam_tip": {
        "en": "Knowing what assets you have belongs to the NIST CSF Identify function.",
        "th": "รู้ว่ามีอะไรคือ Identify"
      }
    },
    "vocabulary": [
      {
        "en": "inventory",
        "th": "ทะเบียน"
      }
    ]
  },
  {
    "id": 611,
    "dom": 2,
    "question": "An organization wants a requirements standard for an information security management system (ISMS) that can be independently certified. Which standard fits this goal?",
    "options": [
      "ISO/IEC 27001",
      "NIST Cybersecurity Framework",
      "COBIT",
      "NIST SP 800-30"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. ISO/IEC 27001 specifies ISMS requirements and supports certification within a defined scope.\n\nB: NIST CSF structures cybersecurity risk outcomes rather than providing this ISMS certification standard.\nC: COBIT addresses governance and management of enterprise information and technology.\nD: SP 800-30 guides risk assessment rather than ISMS certification.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "ISO/IEC 27001 specifies ISMS requirements and supports certification within a defined scope.",
    "question_th": "องค์กรต้องการมาตรฐานข้อกำหนดสำหรับระบบบริหารความมั่นคงปลอดภัยสารสนเทศ (ISMS) ที่สามารถรับการรับรองโดยหน่วยงานอิสระได้ ควรเลือกข้อใด?",
    "options_th": [
      "ISO/IEC 27001",
      "NIST Cybersecurity Framework",
      "COBIT",
      "NIST SP 800-30"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: ISO/IEC 27001 กำหนดข้อกำหนด ISMS และรองรับการรับรองภายในขอบเขตที่กำหนด\n\nB: NIST CSF จัดกรอบผลลัพธ์ด้านความเสี่ยงไซเบอร์ ไม่ใช่มาตรฐานรับรอง ISMS ที่ถาม\nC: COBIT เน้นการกำกับดูแลและการบริหารสารสนเทศและเทคโนโลยีขององค์กร\nD: SP 800-30 ให้แนวทางประเมินความเสี่ยง ไม่ใช่การรับรอง ISMS\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "ISO/IEC 27001 specifies ISMS requirements and supports certification within a defined scope.",
        "th": "ISO/IEC 27001 กำหนดข้อกำหนด ISMS และรองรับการรับรองภายในขอบเขตที่กำหนด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "NIST CSF structures cybersecurity risk outcomes rather than providing this ISMS certification standard.",
          "text_th": "NIST CSF จัดกรอบผลลัพธ์ด้านความเสี่ยงไซเบอร์ ไม่ใช่มาตรฐานรับรอง ISMS ที่ถาม"
        },
        {
          "letter": "C",
          "text_en": "COBIT addresses governance and management of enterprise information and technology.",
          "text_th": "COBIT เน้นการกำกับดูแลและการบริหารสารสนเทศและเทคโนโลยีขององค์กร"
        },
        {
          "letter": "D",
          "text_en": "SP 800-30 guides risk assessment rather than ISMS certification.",
          "text_th": "SP 800-30 ให้แนวทางประเมินความเสี่ยง ไม่ใช่การรับรอง ISMS"
        }
      ],
      "exam_tip": {
        "en": "Distinguish a certifiable management-system standard from a risk framework.",
        "th": "แยกมาตรฐานระบบบริหารที่รับรองได้ออกจากกรอบบริหารความเสี่ยง"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1837,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A risk owner accepts a low risk under policy. What should be retained as evidence?",
    "options": [
      "Asset serial number",
      "Firewall configuration only",
      "Documented acceptance decision",
      "Training attendance"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An asset serial number identifies hardware but does not document a risk acceptance decision.\nB. Incorrect: A firewall configuration shows technical settings, not formal governance acceptance.\nC. Correct: A documented acceptance decision provides auditable evidence that the authorized owner approved the risk.\nD. Incorrect: Training attendance records education participation rather than risk approval.",
    "short_explanation_en": "A documented acceptance decision provides auditable evidence that the authorized owner approved the risk.",
    "question_th": "เจ้าของความเสี่ยงยอมรับความเสี่ยงต่ำตามนโยบาย ควรเก็บอะไรเป็นหลักฐาน",
    "options_th": [
      "หมายเลขสินทรัพย์",
      "เฉพาะการตั้งค่าไฟร์วอลล์",
      "บันทึกการตัดสินใจยอมรับ",
      "การเข้าร่วมอบรม"
    ],
    "explanation_th": "A. ผิด: ไม่แสดงการตัดสินใจ\nB. ผิด: ไม่แสดงการยอมรับ\nC. ถูก: แสดงการอนุมัติและตรวจสอบย้อนหลัง\nD. ผิด: ไม่ใช่หลักฐานอนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "A documented acceptance decision provides auditable evidence that the authorized owner approved the risk.",
        "th": "แสดงการอนุมัติและตรวจสอบย้อนหลัง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset serial number identifies hardware but does not document a risk acceptance decision.",
          "text_th": "ไม่แสดงการตัดสินใจ"
        },
        {
          "letter": "B",
          "text_en": "A firewall configuration shows technical settings, not formal governance acceptance.",
          "text_th": "ไม่แสดงการยอมรับ"
        },
        {
          "letter": "D",
          "text_en": "Training attendance records education participation rather than risk approval.",
          "text_th": "ไม่ใช่หลักฐานอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Risk acceptance must be formally documented and retained as audit evidence.",
        "th": "จับคำว่า retained as evidence แล้วเชื่อมกับหลักการ: แสดงการอนุมัติและตรวจสอบย้อนหลัง"
      }
    },
    "vocabulary": [
      {
        "en": "retained as evidence",
        "th": "เก็บเป็นหลักฐาน"
      }
    ]
  },
  {
    "id": 1792,
    "dom": 2,
    "difficulty": "easy",
    "question": "A customer asks a supplier to demonstrate certification of its information security management system. Which standard fits?",
    "options": [
      "ISO 27002",
      "ISO 31000",
      "ISO 22301",
      "ISO 27001"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: ISO/IEC 27002 provides control implementation guidance and is not a certifiable ISMS standard.\nB. Incorrect: ISO 31000 provides general risk management guidance rather than ISMS certification.\nC. Incorrect: ISO 22301 addresses business continuity management systems rather than ISMS.\nD. Correct: ISO/IEC 27001 specifies the certifiable requirements for an Information Security Management System (ISMS).",
    "short_explanation_en": "ISO/IEC 27001 specifies the certifiable requirements for an Information Security Management System (ISMS).",
    "question_th": "ลูกค้าขอให้ผู้ขายแสดงการรับรองระบบบริหารความปลอดภัยสารสนเทศ มาตรฐานใดตรงที่สุด",
    "options_th": [
      "ไอเอสโอ 27002",
      "ไอเอสโอ 31000",
      "ไอเอสโอ 22301",
      "ไอเอสโอ 27001"
    ],
    "explanation_th": "A. ผิด: ให้แนวทางควบคุม\nB. ผิด: แนวทางบริหารความเสี่ยงทั่วไป\nC. ผิด: เน้นความต่อเนื่องธุรกิจ\nD. ถูก: กำหนดข้อกำหนด ISMS ที่รับรองได้",
    "explanation_detail": {
      "correct": {
        "en": "ISO/IEC 27001 specifies the certifiable requirements for an Information Security Management System (ISMS).",
        "th": "กำหนดข้อกำหนด ISMS ที่รับรองได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ISO/IEC 27002 provides control implementation guidance and is not a certifiable ISMS standard.",
          "text_th": "ให้แนวทางควบคุม"
        },
        {
          "letter": "B",
          "text_en": "ISO 31000 provides general risk management guidance rather than ISMS certification.",
          "text_th": "แนวทางบริหารความเสี่ยงทั่วไป"
        },
        {
          "letter": "C",
          "text_en": "ISO 22301 addresses business continuity management systems rather than ISMS.",
          "text_th": "เน้นความต่อเนื่องธุรกิจ"
        }
      ],
      "exam_tip": {
        "en": "ISMS certification corresponds to ISO/IEC 27001.",
        "th": "ISMS certification คือ 27001"
      }
    },
    "vocabulary": [
      {
        "en": "certification",
        "th": "การรับรอง"
      }
    ]
  },
  {
    "id": 1741,
    "dom": 2,
    "difficulty": "medium",
    "question": "Team A has 20 unpatched devices out of 100; team B has 30 out of 300. Which has the higher unpatched rate?",
    "options": [
      "Team A",
      "Team B",
      "Both are equal",
      "Cannot calculate"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Team A has an unpatched rate of 20/100 (20%), which is higher than Team B's 30/300 (10%).\nB. Incorrect: Team B has more unpatched devices in raw count (30), but its rate is lower at 10%.\nC. Incorrect: The two teams have different rates (20% versus 10%), so they are not equal.\nD. Incorrect: Both numerator and denominator are provided for each team, so the rates can be calculated.",
    "short_explanation_en": "Team A has an unpatched rate of 20/100 (20%), which is higher than Team B's 30/300 (10%).",
    "question_th": "ทีม A ไม่แพตช์ 20 จาก 100 ทีม B 30 จาก 300 ทีมใดมีอัตราสูงกว่า",
    "options_th": [
      "ทีม A",
      "ทีม B",
      "เท่ากัน",
      "คำนวณไม่ได้"
    ],
    "explanation_th": "A. ถูก: 20% สูงกว่า 10%\nB. ผิด: จำนวนมากกว่าแต่อัตราต่ำกว่า\nC. ผิด: อัตราต่างกัน\nD. ผิด: มีทั้งตัวตั้งและตัวหาร",
    "explanation_detail": {
      "correct": {
        "en": "Team A has an unpatched rate of 20/100 (20%), which is higher than Team B's 30/300 (10%).",
        "th": "20% สูงกว่า 10%"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Team B has more unpatched devices in raw count (30), but its rate is lower at 10%.",
          "text_th": "จำนวนมากกว่าแต่อัตราต่ำกว่า"
        },
        {
          "letter": "C",
          "text_en": "The two teams have different rates (20% versus 10%), so they are not equal.",
          "text_th": "อัตราต่างกัน"
        },
        {
          "letter": "D",
          "text_en": "Both numerator and denominator are provided for each team, so the rates can be calculated.",
          "text_th": "มีทั้งตัวตั้งและตัวหาร"
        }
      ],
      "exam_tip": {
        "en": "Compare normalized rates (percentages), not raw counts, when group sizes differ.",
        "th": "เทียบสัดส่วนไม่ใช่จำนวนดิบ"
      }
    },
    "vocabulary": [
      {
        "en": "rate",
        "th": "อัตรา"
      }
    ]
  },
  {
    "id": 612,
    "dom": 2,
    "question": "A payroll patch requires an outage during salary processing. Policy assigns payroll risk decisions to the payroll business owner. Who is BEST placed to accept the temporary risk or authorize the outage?",
    "options": [
      "The analyst who discovered the vulnerability",
      "The administrator who installs payroll patches",
      "The designated payroll business owner",
      "The auditor who reviews the patch records"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The designated owner weighs business impact and decides within the authority granted by policy.\n\nA: The analyst supplies technical evidence but is not the assigned acceptance authority.\nB: Implementing a patch does not confer the specified business decision authority.\nD: Audit review checks evidence and does not replace the assigned risk owner.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "The designated owner weighs business impact and decides within the authority granted by policy.",
    "question_th": "การลงแพตช์ระบบเงินเดือนต้องหยุดบริการระหว่างประมวลผลเงินเดือน นโยบายมอบอำนาจตัดสินใจความเสี่ยงนี้ให้เจ้าของงานเงินเดือนทางธุรกิจ ใครเหมาะสมที่สุดที่จะยอมรับความเสี่ยงชั่วคราวหรืออนุมัติการหยุดบริการ?",
    "options_th": [
      "นักวิเคราะห์ที่พบช่องโหว่",
      "ผู้ดูแลระบบที่ติดตั้งแพตช์เงินเดือน",
      "เจ้าของงานเงินเดือนทางธุรกิจที่กำหนด",
      "ผู้ตรวจสอบที่ทบทวนบันทึกแพตช์"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: เจ้าของที่กำหนดชั่งน้ำหนักผลกระทบธุรกิจและตัดสินใจภายในอำนาจตามนโยบาย\n\nA: นักวิเคราะห์ให้หลักฐานทางเทคนิคแต่ไม่ได้รับอำนาจยอมรับตามโจทย์\nB: หน้าที่ติดตั้งแพตช์ไม่ได้ให้อำนาจตัดสินใจทางธุรกิจที่กำหนด\nD: การตรวจสอบหลักฐานไม่ทดแทนเจ้าของความเสี่ยงที่ได้รับมอบหมาย\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "The designated owner weighs business impact and decides within the authority granted by policy.",
        "th": "เจ้าของที่กำหนดชั่งน้ำหนักผลกระทบธุรกิจและตัดสินใจภายในอำนาจตามนโยบาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The analyst supplies technical evidence but is not the assigned acceptance authority.",
          "text_th": "นักวิเคราะห์ให้หลักฐานทางเทคนิคแต่ไม่ได้รับอำนาจยอมรับตามโจทย์"
        },
        {
          "letter": "B",
          "text_en": "Implementing a patch does not confer the specified business decision authority.",
          "text_th": "หน้าที่ติดตั้งแพตช์ไม่ได้ให้อำนาจตัดสินใจทางธุรกิจที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "Audit review checks evidence and does not replace the assigned risk owner.",
          "text_th": "การตรวจสอบหลักฐานไม่ทดแทนเจ้าของความเสี่ยงที่ได้รับมอบหมาย"
        }
      ],
      "exam_tip": {
        "en": "Security advises; acceptance follows the organization’s designated authority.",
        "th": "ทีมความปลอดภัยให้คำแนะนำ ส่วนการยอมรับต้องเป็นไปตามผู้มีอำนาจที่องค์กรกำหนด"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1839,
    "dom": 2,
    "difficulty": "easy",
    "question": "A SOC analyst needs to see current alerts on one screen. Which tool fits?",
    "options": [
      "Audit charter",
      "Risk acceptance form",
      "Dashboard",
      "Scorecard"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An audit charter defines the purpose and authority of internal audit, not live SOC alerts.\nB. Incorrect: A risk acceptance form documents formal risk approval rather than real-time monitoring.\nC. Correct: A dashboard provides a live operational view of current SOC alerts on a single screen.\nD. Incorrect: A scorecard compares periodic performance against targets rather than showing live alert feeds.",
    "short_explanation_en": "A dashboard provides a live operational view of current SOC alerts on a single screen.",
    "question_th": "นักวิเคราะห์ SOC ต้องดูแจ้งเตือนปัจจุบันในหน้าจอเดียว ใช้เครื่องมือใด",
    "options_th": [
      "กฎบัตรตรวจสอบ",
      "แบบยอมรับความเสี่ยง",
      "แดชบอร์ด",
      "ตารางคะแนน"
    ],
    "explanation_th": "A. ผิด: กำหนดขอบเขตงานตรวจ\nB. ผิด: ใช้อนุมัติ\nC. ถูก: แสดงสถานการณ์ปัจจุบัน\nD. ผิด: เน้นเทียบเป้าหมาย",
    "explanation_detail": {
      "correct": {
        "en": "A dashboard provides a live operational view of current SOC alerts on a single screen.",
        "th": "แสดงสถานการณ์ปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An audit charter defines the purpose and authority of internal audit, not live SOC alerts.",
          "text_th": "กำหนดขอบเขตงานตรวจ"
        },
        {
          "letter": "B",
          "text_en": "A risk acceptance form documents formal risk approval rather than real-time monitoring.",
          "text_th": "ใช้อนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "A scorecard compares periodic performance against targets rather than showing live alert feeds.",
          "text_th": "เน้นเทียบเป้าหมาย"
        }
      ],
      "exam_tip": {
        "en": "Viewing current live alerts on one screen calls for a dashboard.",
        "th": "จับคำว่า current alerts แล้วเชื่อมกับหลักการ: แสดงสถานการณ์ปัจจุบัน"
      }
    },
    "vocabulary": [
      {
        "en": "current alerts",
        "th": "แจ้งเตือนปัจจุบัน"
      }
    ]
  },
  {
    "id": 1786,
    "dom": 2,
    "difficulty": "medium",
    "question": "A service has an asset value of $100,000. An incident is expected to cause 20% loss and occur twice per year. What is the estimated annual loss expectancy?",
    "options": [
      "$10,000",
      "$200,000",
      "$40,000",
      "$20,000"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: $10,000 incorrectly divides by the annual frequency instead of multiplying.\nB. Incorrect: $200,000 multiplies asset value by frequency while omitting the 20% exposure factor.\nC. Correct: ALE = AV × EF × ARO = $100,000 × 0.20 × 2 = $40,000 per year.\nD. Incorrect: $20,000 is the Single Loss Expectancy (SLE) for one incident rather than the annual loss expectancy.",
    "short_explanation_en": "ALE = AV × EF × ARO = $100,000 × 0.20 × 2 = $40,000 per year.",
    "question_th": "บริการมีมูลค่า 100,000 ดอลลาร์ เหตุหนึ่งคาดเสียหาย 20% และเกิดปีละสองครั้ง ค่าเสียหายคาดการณ์รายปีเท่าไร",
    "options_th": [
      "10,000 ดอลลาร์",
      "200,000 ดอลลาร์",
      "40,000 ดอลลาร์",
      "20,000 ดอลลาร์"
    ],
    "explanation_th": "A. ผิด: หารความถี่แทนคูณ\nB. ผิด: ไม่ได้คูณสัดส่วนเสียหาย\nC. ถูก: 100000 คูณ 0.2 คูณ 2\nD. ผิด: เป็นความเสียหายต่อเหตุ",
    "explanation_detail": {
      "correct": {
        "en": "ALE = AV × EF × ARO = $100,000 × 0.20 × 2 = $40,000 per year.",
        "th": "100000 คูณ 0.2 คูณ 2"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "$10,000 incorrectly divides by the annual frequency instead of multiplying.",
          "text_th": "หารความถี่แทนคูณ"
        },
        {
          "letter": "B",
          "text_en": "$200,000 multiplies asset value by frequency while omitting the 20% exposure factor.",
          "text_th": "ไม่ได้คูณสัดส่วนเสียหาย"
        },
        {
          "letter": "D",
          "text_en": "$20,000 is the Single Loss Expectancy (SLE) for one incident rather than the annual loss expectancy.",
          "text_th": "เป็นความเสียหายต่อเหตุ"
        }
      ],
      "exam_tip": {
        "en": "Calculate ALE = Asset Value × Exposure Factor × Annualized Rate of Occurrence.",
        "th": "ALE = AV × EF × ARO"
      }
    },
    "vocabulary": [
      {
        "en": "annual",
        "th": "รายปี"
      }
    ]
  },
  {
    "id": 1838,
    "dom": 2,
    "difficulty": "medium",
    "question": "Team A defines MTTR as alert to service restoration. Team B defines it as alert to first response. What should management do before comparing them?",
    "options": [
      "Rank teams by current values",
      "Set identical targets",
      "Average both values",
      "Agree on a common measurement definition"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Ranking teams using different MTTR definitions creates an unfair and invalid comparison.\nB. Incorrect: Setting identical targets does not resolve mismatched metric definitions.\nC. Incorrect: Averaging values based on different endpoints merges incompatible metrics.\nD. Correct: Agreeing on a common measurement definition first ensures fair, comparable MTTR data.",
    "short_explanation_en": "Agreeing on a common measurement definition first ensures fair, comparable MTTR data.",
    "question_th": "ทีม A นิยาม MTTR จากแจ้งเตือนถึงกู้บริการ ทีม B จากแจ้งเตือนถึงตอบสนองครั้งแรก ผู้บริหารควรทำอะไรก่อนเปรียบเทียบ",
    "options_th": [
      "จัดอันดับจากค่าปัจจุบัน",
      "ตั้งเป้าหมายเท่ากัน",
      "เฉลี่ยทั้งสองค่า",
      "ตกลงนิยามการวัดร่วมกัน"
    ],
    "explanation_th": "A. ผิด: เปรียบเทียบไม่เป็นธรรม\nB. ผิด: นิยามยังต่าง\nC. ผิด: รวมข้อมูลคนละความหมาย\nD. ถูก: ทำให้ข้อมูลเทียบกันได้",
    "explanation_detail": {
      "correct": {
        "en": "Agreeing on a common measurement definition first ensures fair, comparable MTTR data.",
        "th": "ทำให้ข้อมูลเทียบกันได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Ranking teams using different MTTR definitions creates an unfair and invalid comparison.",
          "text_th": "เปรียบเทียบไม่เป็นธรรม"
        },
        {
          "letter": "B",
          "text_en": "Setting identical targets does not resolve mismatched metric definitions.",
          "text_th": "นิยามยังต่าง"
        },
        {
          "letter": "C",
          "text_en": "Averaging values based on different endpoints merges incompatible metrics.",
          "text_th": "รวมข้อมูลคนละความหมาย"
        }
      ],
      "exam_tip": {
        "en": "Standardize metric definitions before comparing performance across teams.",
        "th": "จับคำว่า before comparing แล้วเชื่อมกับหลักการ: ทำให้ข้อมูลเทียบกันได้"
      }
    },
    "vocabulary": [
      {
        "en": "before comparing",
        "th": "ก่อนเปรียบเทียบ"
      }
    ]
  },
  {
    "id": 613,
    "dom": 2,
    "question": "A hospital decides that the risk of operating an obsolete device is unacceptable. It retires the device and permanently stops the associated service. Which risk treatment does this illustrate?",
    "options": [
      "Mitigation",
      "Avoidance",
      "Transfer",
      "Acceptance"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Stopping the risk-producing activity illustrates avoidance.\n\nA: Mitigation reduces risk while the relevant activity continues.\nC: Transfer allocates specified consequences to another party rather than stopping the activity.\nD: Acceptance retains an identified risk within authorized limits.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Stopping the risk-producing activity illustrates avoidance.",
    "question_th": "โรงพยาบาลเห็นว่าความเสี่ยงจากอุปกรณ์ล้าสมัยยอมรับไม่ได้ จึงเลิกใช้อุปกรณ์และยุติบริการที่เกี่ยวข้องอย่างถาวร การจัดการความเสี่ยงนี้คือข้อใด?",
    "options_th": [
      "การลดความเสี่ยง",
      "การหลีกเลี่ยงความเสี่ยง",
      "การถ่ายโอนความเสี่ยง",
      "การยอมรับความเสี่ยง"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การยุติกิจกรรมที่ก่อความเสี่ยงเป็นการหลีกเลี่ยงความเสี่ยง\n\nA: การลดความเสี่ยงลดโอกาสหรือผลกระทบขณะที่กิจกรรมที่เกี่ยวข้องยังดำเนินอยู่\nC: การถ่ายโอนจัดสรรผลกระทบที่กำหนดให้ผู้อื่น ไม่ใช่ยุติกิจกรรม\nD: การยอมรับคงความเสี่ยงที่ระบุไว้ภายในขอบเขตอำนาจอนุมัติ\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Stopping the risk-producing activity illustrates avoidance.",
        "th": "การยุติกิจกรรมที่ก่อความเสี่ยงเป็นการหลีกเลี่ยงความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Mitigation reduces risk while the relevant activity continues.",
          "text_th": "การลดความเสี่ยงลดโอกาสหรือผลกระทบขณะที่กิจกรรมที่เกี่ยวข้องยังดำเนินอยู่"
        },
        {
          "letter": "C",
          "text_en": "Transfer allocates specified consequences to another party rather than stopping the activity.",
          "text_th": "การถ่ายโอนจัดสรรผลกระทบที่กำหนดให้ผู้อื่น ไม่ใช่ยุติกิจกรรม"
        },
        {
          "letter": "D",
          "text_en": "Acceptance retains an identified risk within authorized limits.",
          "text_th": "การยอมรับคงความเสี่ยงที่ระบุไว้ภายในขอบเขตอำนาจอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Identify what happened to the activity, not just whether risk decreased.",
        "th": "ดูว่าองค์กรทำอะไรกับกิจกรรม ไม่ใช่ดูเพียงว่าความเสี่ยงลดลง"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1738,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which measure is a lagging indicator of security losses?",
    "options": [
      "Current exposed services",
      "Planned awareness sessions",
      "Upcoming patch deadlines",
      "Total confirmed incident losses last year"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Currently exposed services are a forward-looking risk signal rather than a record of past losses.\nB. Incorrect: Planned awareness sessions represent future activities rather than historical loss outcomes.\nC. Incorrect: Upcoming patch deadlines provide advance operational visibility rather than past loss results.\nD. Correct: Total confirmed incident losses from last year measure outcomes that have already occurred, making it a lagging indicator.",
    "short_explanation_en": "Total confirmed incident losses from last year measure outcomes that have already occurred, making it a lagging indicator.",
    "question_th": "ตัววัดใดเป็นตัวชี้วัดย้อนหลังของความเสียหายด้านความปลอดภัย",
    "options_th": [
      "บริการที่เปิดรับความเสี่ยงปัจจุบัน",
      "แผนการอบรม",
      "กำหนดแพตช์ที่กำลังมาถึง",
      "ความเสียหายจากเหตุการณ์ที่ยืนยันแล้วปีที่ผ่านมา"
    ],
    "explanation_th": "A. ผิด: เป็นสัญญาณความเสี่ยง\nB. ผิด: เป็นกิจกรรมในอนาคต\nC. ผิด: เป็นข้อมูลล่วงหน้า\nD. ถูก: วัดผลที่เกิดขึ้นแล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Total confirmed incident losses from last year measure outcomes that have already occurred, making it a lagging indicator.",
        "th": "วัดผลที่เกิดขึ้นแล้ว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Currently exposed services are a forward-looking risk signal rather than a record of past losses.",
          "text_th": "เป็นสัญญาณความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Planned awareness sessions represent future activities rather than historical loss outcomes.",
          "text_th": "เป็นกิจกรรมในอนาคต"
        },
        {
          "letter": "C",
          "text_en": "Upcoming patch deadlines provide advance operational visibility rather than past loss results.",
          "text_th": "เป็นข้อมูลล่วงหน้า"
        }
      ],
      "exam_tip": {
        "en": "Lagging indicators measure outcomes or losses that have already occurred.",
        "th": "Lagging วัดผลที่เกิดแล้ว"
      }
    },
    "vocabulary": [
      {
        "en": "lagging",
        "th": "ย้อนหลัง"
      }
    ]
  },
  {
    "id": 1742,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A company buys cyber insurance to cover certain financial losses. Which treatment is this?",
    "options": [
      "Mitigation",
      "Avoidance",
      "Acceptance",
      "Transfer"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Cyber insurance does not directly reduce the likelihood of an attack occurring, so it is not mitigation.\nB. Incorrect: Avoidance stops the risky activity completely, which buying insurance does not do.\nC. Incorrect: Acceptance means retaining the risk without shifting financial exposure to another party.\nD. Correct: Transfer shifts defined portions of financial loss exposure to a third party such as an insurer under contract.",
    "short_explanation_en": "Transfer shifts defined portions of financial loss exposure to a third party such as an insurer under contract.",
    "question_th": "บริษัทซื้อประกันไซเบอร์เพื่อคุ้มครองความเสียหายทางการเงินบางส่วน เป็นวิธีใด",
    "options_th": [
      "ลดความเสี่ยง",
      "หลีกเลี่ยง",
      "ยอมรับ",
      "โอนความเสี่ยง"
    ],
    "explanation_th": "A. ผิด: ประกันไม่ได้ลดโอกาสโจมตีโดยตรง\nB. ผิด: ไม่ได้หยุดกิจกรรม\nC. ผิด: ไม่ใช่กลไกหลักของประกัน\nD. ถูก: โอนภาระทางการเงินตามสัญญา",
    "explanation_detail": {
      "correct": {
        "en": "Transfer shifts defined portions of financial loss exposure to a third party such as an insurer under contract.",
        "th": "โอนภาระทางการเงินตามสัญญา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Cyber insurance does not directly reduce the likelihood of an attack occurring, so it is not mitigation.",
          "text_th": "ประกันไม่ได้ลดโอกาสโจมตีโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Avoidance stops the risky activity completely, which buying insurance does not do.",
          "text_th": "ไม่ได้หยุดกิจกรรม"
        },
        {
          "letter": "C",
          "text_en": "Acceptance means retaining the risk without shifting financial exposure to another party.",
          "text_th": "ไม่ใช่กลไกหลักของประกัน"
        }
      ],
      "exam_tip": {
        "en": "Cyber insurance is a classic example of risk transfer.",
        "th": "Insurance = Transfer"
      }
    },
    "vocabulary": [
      {
        "en": "insurance",
        "th": "ประกันภัย"
      }
    ]
  },
  {
    "id": 1795,
    "dom": 2,
    "difficulty": "easy",
    "question": "A flood closes an office. Staff continue processing orders from an alternate workplace. Which plan supports this activity?",
    "options": [
      "DRP",
      "IRP",
      "BCP",
      "Vulnerability plan"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A DRP focuses on restoring IT systems and data rather than keeping business operations running during an outage.\nB. Incorrect: An IRP addresses detecting, containing, and managing cybersecurity incidents.\nC. Correct: A Business Continuity Plan (BCP) enables critical business functions like order processing to continue during a disruption.\nD. Incorrect: A vulnerability management plan addresses identifying and remediating technical weaknesses.",
    "short_explanation_en": "A Business Continuity Plan (BCP) enables critical business functions like order processing to continue during a disruption.",
    "question_th": "น้ำท่วมทำให้สำนักงานปิด พนักงานยังจัดการคำสั่งซื้อจากสถานที่อื่น แผนใดรองรับกิจกรรมนี้",
    "options_th": [
      "แผนกู้คืนภัยพิบัติ",
      "แผนตอบสนองเหตุ",
      "แผนความต่อเนื่องธุรกิจ",
      "แผนจัดการช่องโหว่"
    ],
    "explanation_th": "A. ผิด: เน้นกู้ระบบและข้อมูล\nB. ผิด: เน้นจัดการเหตุความปลอดภัย\nC. ถูก: ทำให้กิจกรรมธุรกิจดำเนินต่อ\nD. ผิด: เน้นช่องโหว่",
    "explanation_detail": {
      "correct": {
        "en": "A Business Continuity Plan (BCP) enables critical business functions like order processing to continue during a disruption.",
        "th": "ทำให้กิจกรรมธุรกิจดำเนินต่อ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A DRP focuses on restoring IT systems and data rather than keeping business operations running during an outage.",
          "text_th": "เน้นกู้ระบบและข้อมูล"
        },
        {
          "letter": "B",
          "text_en": "An IRP addresses detecting, containing, and managing cybersecurity incidents.",
          "text_th": "เน้นจัดการเหตุความปลอดภัย"
        },
        {
          "letter": "D",
          "text_en": "A vulnerability management plan addresses identifying and remediating technical weaknesses.",
          "text_th": "เน้นช่องโหว่"
        }
      ],
      "exam_tip": {
        "en": "Keeping business operations running during a disruption is the role of BCP.",
        "th": "ธุรกิจไปต่อคือ BCP"
      }
    },
    "vocabulary": [
      {
        "en": "alternate",
        "th": "ทางเลือกสำรอง"
      }
    ]
  },
  {
    "id": 614,
    "dom": 2,
    "question": "A risk matrix multiplies likelihood and impact ranks from 1 to 5. A manager calls the resulting score an expected financial loss. Which interpretation is MOST accurate?",
    "options": [
      "The score estimates annual loss if the matrix is reviewed each year",
      "Multiplying ranks converts them into measured financial quantities",
      "The score is unusable because risk assessments cannot use numbers",
      "The score is a relative prioritization aid, not a financial loss estimate"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Multiplying ordinal ratings provides a semi-quantitative ranking, not an expected loss in currency.\n\nA: An annual review does not supply loss amounts or event frequencies needed for annual loss estimation.\nB: Arithmetic does not change ordinal ranks into money or measured probabilities.\nC: Numerical ranking can support prioritization when its assumptions and limits are understood.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Multiplying ordinal ratings provides a semi-quantitative ranking, not an expected loss in currency.",
    "question_th": "ตารางความเสี่ยงคูณอันดับโอกาสเกิดและผลกระทบที่ให้ค่าตั้งแต่ 1 ถึง 5 ผู้จัดการเรียกคะแนนที่ได้ว่ามูลค่าความเสียหายคาดหมายทางการเงิน การตีความใดถูกต้องที่สุด?",
    "options_th": [
      "คะแนนประมาณความเสียหายรายปีได้หากทบทวนตารางทุกปี",
      "การคูณอันดับเปลี่ยนค่าให้เป็นปริมาณการเงินที่วัดได้",
      "คะแนนใช้ไม่ได้เพราะการประเมินความเสี่ยงใช้ตัวเลขไม่ได้",
      "คะแนนช่วยจัดลำดับเชิงเปรียบเทียบ ไม่ใช่ประมาณการความเสียหายทางการเงิน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การคูณระดับแบบอันดับให้คะแนนเชิงกึ่งปริมาณ ไม่ใช่ความเสียหายคาดหมายในหน่วยเงิน\n\nA: การทบทวนรายปีไม่ได้ให้มูลค่าความเสียหายหรือความถี่เหตุที่ต้องใช้ประมาณความเสียหายรายปี\nB: การคำนวณไม่ได้เปลี่ยนอันดับเป็นเงินหรือความน่าจะเป็นที่วัดได้\nC: อันดับตัวเลขช่วยจัดลำดับได้เมื่อเข้าใจสมมติฐานและข้อจำกัด\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Multiplying ordinal ratings provides a semi-quantitative ranking, not an expected loss in currency.",
        "th": "การคูณระดับแบบอันดับให้คะแนนเชิงกึ่งปริมาณ ไม่ใช่ความเสียหายคาดหมายในหน่วยเงิน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An annual review does not supply loss amounts or event frequencies needed for annual loss estimation.",
          "text_th": "การทบทวนรายปีไม่ได้ให้มูลค่าความเสียหายหรือความถี่เหตุที่ต้องใช้ประมาณความเสียหายรายปี"
        },
        {
          "letter": "B",
          "text_en": "Arithmetic does not change ordinal ranks into money or measured probabilities.",
          "text_th": "การคำนวณไม่ได้เปลี่ยนอันดับเป็นเงินหรือความน่าจะเป็นที่วัดได้"
        },
        {
          "letter": "C",
          "text_en": "Numerical ranking can support prioritization when its assumptions and limits are understood.",
          "text_th": "อันดับตัวเลขช่วยจัดลำดับได้เมื่อเข้าใจสมมติฐานและข้อจำกัด"
        }
      ],
      "exam_tip": {
        "en": "Numbers need meaningful units and assumptions before they support financial conclusions.",
        "th": "ตัวเลขต้องมีหน่วยและสมมติฐานที่เหมาะสมก่อนนำไปสรุปผลทางการเงิน"
      }
    },
    "difficulty": "hard"
  },
  {
    "id": 1787,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A team wants to verify that privileged access reviews are actually identifying and removing inappropriate permissions. Which measure best serves as a KCI?",
    "options": [
      "Total security spending",
      "Number of employees",
      "Number of review meetings",
      "Percentage of identified inappropriate permissions removed within the required period"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Total security spending tracks budget input, not whether access reviews remove inappropriate permissions.\nB. Incorrect: Employee headcount does not measure control effectiveness.\nC. Incorrect: Counting review meetings measures activity rather than whether the control achieved its protective outcome.\nD. Correct: Tracking the percentage of inappropriate permissions removed on time directly measures control effectiveness (KCI).",
    "short_explanation_en": "Tracking the percentage of inappropriate permissions removed on time directly measures control effectiveness (KCI).",
    "question_th": "ทีมต้องการยืนยันว่าการทบทวนสิทธิ์ระดับสูงตรวจพบและลบสิทธิ์ไม่เหมาะสมจริง ตัววัดใดเหมาะเป็น KCI",
    "options_th": [
      "ค่าใช้จ่ายความปลอดภัยรวม",
      "จำนวนพนักงาน",
      "จำนวนประชุมทบทวน",
      "ร้อยละสิทธิ์ไม่เหมาะสมที่ถูกลบภายในเวลาที่กำหนด"
    ],
    "explanation_th": "A. ผิด: วัดทรัพยากร\nB. ผิด: ไม่วัดมาตรการ\nC. ผิด: วัดกิจกรรมไม่ใช่ผลควบคุม\nD. ถูก: วัดผลของมาตรการแก้ไขสิทธิ์",
    "explanation_detail": {
      "correct": {
        "en": "Tracking the percentage of inappropriate permissions removed on time directly measures control effectiveness (KCI).",
        "th": "วัดผลของมาตรการแก้ไขสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Total security spending tracks budget input, not whether access reviews remove inappropriate permissions.",
          "text_th": "วัดทรัพยากร"
        },
        {
          "letter": "B",
          "text_en": "Employee headcount does not measure control effectiveness.",
          "text_th": "ไม่วัดมาตรการ"
        },
        {
          "letter": "C",
          "text_en": "Counting review meetings measures activity rather than whether the control achieved its protective outcome.",
          "text_th": "วัดกิจกรรมไม่ใช่ผลควบคุม"
        }
      ],
      "exam_tip": {
        "en": "A strong KCI measures whether a control actually achieves its intended protective effect.",
        "th": "KCI ต้องสัมพันธ์กับผลของ control"
      }
    },
    "vocabulary": [
      {
        "en": "inappropriate",
        "th": "ไม่เหมาะสม"
      }
    ]
  },
  {
    "id": 1840,
    "dom": 2,
    "difficulty": "medium",
    "question": "An AI fraud detector starts missing transactions after customer behavior changes. Manual review is available. What is the best immediate risk-reduction action while investigating?",
    "options": [
      "Use manual review for affected decisions",
      "Accept all model decisions",
      "Disable monitoring",
      "Retrain on unverified data immediately"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Activating manual review for affected decisions immediately reduces fraud risk while the team investigates.\nB. Incorrect: Accepting all degraded model decisions allows fraudulent transactions to pass unchecked.\nC. Incorrect: Disabling monitoring blinds the team to ongoing failures.\nD. Incorrect: Retraining immediately on unverified data can introduce new errors or data poisoning.",
    "short_explanation_en": "Activating manual review for affected decisions immediately reduces fraud risk while the team investigates.",
    "question_th": "AI ตรวจโกงพลาดธุรกรรมหลังพฤติกรรมลูกค้าเปลี่ยน มีการตรวจโดยคน ควรทำอะไรทันทีเพื่อลดความเสี่ยงระหว่างตรวจสอบ",
    "options_th": [
      "ใช้คนตรวจการตัดสินใจที่ได้รับผล",
      "ยอมรับทุกผลของโมเดล",
      "ปิดการติดตาม",
      "ฝึกใหม่ด้วยข้อมูลไม่ตรวจสอบทันที"
    ],
    "explanation_th": "A. ถูก: ลดความเสี่ยงระหว่างหาสาเหตุ\nB. ผิด: ปล่อยข้อผิดพลาด\nC. ผิด: ทำให้ไม่เห็นปัญหา\nD. ผิด: อาจเพิ่มความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Activating manual review for affected decisions immediately reduces fraud risk while the team investigates.",
        "th": "ลดความเสี่ยงระหว่างหาสาเหตุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Accepting all degraded model decisions allows fraudulent transactions to pass unchecked.",
          "text_th": "ปล่อยข้อผิดพลาด"
        },
        {
          "letter": "C",
          "text_en": "Disabling monitoring blinds the team to ongoing failures.",
          "text_th": "ทำให้ไม่เห็นปัญหา"
        },
        {
          "letter": "D",
          "text_en": "Retraining immediately on unverified data can introduce new errors or data poisoning.",
          "text_th": "อาจเพิ่มความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "When an AI control degrades, fall back to human review to control risk while investigating.",
        "th": "จับคำว่า while investigating แล้วเชื่อมกับหลักการ: ลดความเสี่ยงระหว่างหาสาเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "while investigating",
        "th": "ระหว่างตรวจสอบ"
      }
    ]
  },
  {
    "id": 1841,
    "dom": 2,
    "difficulty": "easy",
    "question": "Two users choose the same password. A system adds a different random value before hashing each password. What is this value?",
    "options": [
      "OTP",
      "Salt",
      "Ciphertext",
      "Username"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An OTP is a temporary authentication code, not a random value stored with a password hash.\nB. Correct: A salt is a unique random value combined with a password before hashing so identical passwords yield different hashes.\nC. Incorrect: Ciphertext is encrypted data that can be reversed with a key, unlike a password hash salt.\nD. Incorrect: A username identifies an account rather than serving as a cryptographic random salt.",
    "short_explanation_en": "A salt is a unique random value combined with a password before hashing so identical passwords yield different hashes.",
    "question_th": "ผู้ใช้สองคนเลือกรหัสเหมือนกัน ระบบเพิ่มค่าสุ่มต่างกันก่อนแฮช เรียกค่านี้ว่าอะไร",
    "options_th": [
      "รหัสใช้ครั้งเดียว",
      "ค่าเกลือ",
      "ข้อความเข้ารหัส",
      "ชื่อผู้ใช้"
    ],
    "explanation_th": "A. ผิด: ใช้ยืนยันตัวตน\nB. ถูก: ทำให้แฮชรหัสเดียวกันแตกต่าง\nC. ผิด: เป็นผลการเข้ารหัส\nD. ผิด: ไม่ใช่ค่าสุ่มสำหรับแฮช",
    "explanation_detail": {
      "correct": {
        "en": "A salt is a unique random value combined with a password before hashing so identical passwords yield different hashes.",
        "th": "ทำให้แฮชรหัสเดียวกันแตกต่าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An OTP is a temporary authentication code, not a random value stored with a password hash.",
          "text_th": "ใช้ยืนยันตัวตน"
        },
        {
          "letter": "C",
          "text_en": "Ciphertext is encrypted data that can be reversed with a key, unlike a password hash salt.",
          "text_th": "เป็นผลการเข้ารหัส"
        },
        {
          "letter": "D",
          "text_en": "A username identifies an account rather than serving as a cryptographic random salt.",
          "text_th": "ไม่ใช่ค่าสุ่มสำหรับแฮช"
        }
      ],
      "exam_tip": {
        "en": "A unique random value added before hashing each password is a salt.",
        "th": "จับคำว่า random value before hashing แล้วเชื่อมกับหลักการ: ทำให้แฮชรหัสเดียวกันแตกต่าง"
      }
    },
    "vocabulary": [
      {
        "en": "random value before hashing",
        "th": "ค่าสุ่มก่อนแฮช"
      }
    ]
  },
  {
    "id": 615,
    "dom": 2,
    "question": "After an office outage, staff use an alternate location and manual order forms while IT restores servers. What is the PRIMARY purpose of the business continuity arrangements?",
    "options": [
      "Identify the technical cause of the server outage",
      "Restore database files to replacement servers",
      "Maintain critical business services during disruption",
      "Assess compliance with the normal office attendance policy"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Business continuity sustains critical operations using suitable alternatives while recovery proceeds.\n\nA: Cause investigation can help recovery but does not directly keep customer orders flowing.\nB: Restoring IT data is a disaster recovery activity within the wider continuity effort.\nD: Normal attendance compliance does not address the immediate continuity objective.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "Business continuity sustains critical operations using suitable alternatives while recovery proceeds.",
    "question_th": "เมื่อสำนักงานใช้งานไม่ได้ พนักงานย้ายไปสถานที่สำรองและใช้แบบฟอร์มรับคำสั่งซื้อด้วยมือระหว่างที่ IT กู้เซิร์ฟเวอร์ การเตรียมความต่อเนื่องทางธุรกิจนี้มีจุดประสงค์หลักอะไร?",
    "options_th": [
      "ระบุสาเหตุทางเทคนิคที่ทำให้เซิร์ฟเวอร์หยุด",
      "กู้ไฟล์ฐานข้อมูลลงเซิร์ฟเวอร์ทดแทน",
      "รักษาบริการธุรกิจสำคัญระหว่างการหยุดชะงัก",
      "ประเมินการทำตามนโยบายเข้าสำนักงานปกติ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: Business continuity รักษางานสำคัญด้วยทางเลือกที่เหมาะสมระหว่างดำเนินการกู้คืน\n\nA: การหาสาเหตุช่วยการฟื้นฟูได้แต่ไม่ได้รักษาการรับคำสั่งซื้อโดยตรง\nB: การกู้ข้อมูล IT เป็นงาน Disaster recovery ภายในความต่อเนื่องที่กว้างกว่า\nD: การตรวจการเข้าสำนักงานตามปกติไม่ตอบเป้าหมายความต่อเนื่องขณะเกิดเหตุ\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "Business continuity sustains critical operations using suitable alternatives while recovery proceeds.",
        "th": "Business continuity รักษางานสำคัญด้วยทางเลือกที่เหมาะสมระหว่างดำเนินการกู้คืน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Cause investigation can help recovery but does not directly keep customer orders flowing.",
          "text_th": "การหาสาเหตุช่วยการฟื้นฟูได้แต่ไม่ได้รักษาการรับคำสั่งซื้อโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Restoring IT data is a disaster recovery activity within the wider continuity effort.",
          "text_th": "การกู้ข้อมูล IT เป็นงาน Disaster recovery ภายในความต่อเนื่องที่กว้างกว่า"
        },
        {
          "letter": "D",
          "text_en": "Normal attendance compliance does not address the immediate continuity objective.",
          "text_th": "การตรวจการเข้าสำนักงานตามปกติไม่ตอบเป้าหมายความต่อเนื่องขณะเกิดเหตุ"
        }
      ],
      "exam_tip": {
        "en": "BC covers continued business operations; DR focuses on restoring IT capabilities.",
        "th": "BC ครอบคลุมการดำเนินธุรกิจต่อ ส่วน DR เน้นกู้ความสามารถด้าน IT"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1746,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which metric best demonstrates safer employee behavior after phishing training?",
    "options": [
      "Higher training budget",
      "More training slides",
      "Lower simulated phishing click rate",
      "More invitations sent"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A higher training budget measures resource spending, not whether employee behavior improved.\nB. Incorrect: Having more training slides measures content volume rather than behavioral change.\nC. Correct: A lower click rate on simulated phishing directly reflects safer employee behavior after training.\nD. Incorrect: Sending more invitations measures outreach activity rather than training effectiveness.",
    "short_explanation_en": "A lower click rate on simulated phishing directly reflects safer employee behavior after training.",
    "question_th": "ตัววัดใดแสดงพฤติกรรมที่ปลอดภัยขึ้นหลังอบรม phishing",
    "options_th": [
      "งบอบรมเพิ่มขึ้น",
      "สไลด์เพิ่มขึ้น",
      "อัตรากดลิงก์จำลองลดลง",
      "ส่งคำเชิญเพิ่มขึ้น"
    ],
    "explanation_th": "A. ผิด: วัดทรัพยากร\nB. ผิด: วัดสื่อ\nC. ถูก: วัดพฤติกรรมโดยตรง\nD. ผิด: วัดกิจกรรม",
    "explanation_detail": {
      "correct": {
        "en": "A lower click rate on simulated phishing directly reflects safer employee behavior after training.",
        "th": "วัดพฤติกรรมโดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A higher training budget measures resource spending, not whether employee behavior improved.",
          "text_th": "วัดทรัพยากร"
        },
        {
          "letter": "B",
          "text_en": "Having more training slides measures content volume rather than behavioral change.",
          "text_th": "วัดสื่อ"
        },
        {
          "letter": "D",
          "text_en": "Sending more invitations measures outreach activity rather than training effectiveness.",
          "text_th": "วัดกิจกรรม"
        }
      ],
      "exam_tip": {
        "en": "Measure real behavior change (like lower phishing clicks), not just attendance or spending.",
        "th": "Completion ไม่เท่ากับ effectiveness"
      }
    },
    "vocabulary": [
      {
        "en": "behavior",
        "th": "พฤติกรรม"
      }
    ]
  },
  {
    "id": 1740,
    "dom": 2,
    "difficulty": "easy",
    "question": "What is risk remaining after controls are applied?",
    "options": [
      "Inherent risk",
      "Residual risk",
      "Risk appetite",
      "Risk capacity"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Inherent risk is the level of risk before security controls are applied.\nB. Correct: Residual risk is the risk that remains after controls and risk treatments have been implemented.\nC. Incorrect: Risk appetite describes the amount and type of risk an organization is willing to pursue or retain.\nD. Incorrect: Risk capacity is the maximum amount of risk an organization is able to absorb.",
    "short_explanation_en": "Residual risk is the risk that remains after controls and risk treatments have been implemented.",
    "question_th": "ความเสี่ยงที่เหลือหลังใช้มาตรการเรียกว่าอะไร",
    "options_th": [
      "ความเสี่ยงเดิม",
      "ความเสี่ยงคงเหลือ",
      "ระดับความเสี่ยงที่ยินดีรับ",
      "ความสามารถรองรับความเสี่ยง"
    ],
    "explanation_th": "A. ผิด: ก่อนควบคุม\nB. ถูก: เป็นความเสี่ยงหลังควบคุม\nC. ผิด: เป็นความเต็มใจรับความเสี่ยง\nD. ผิด: เป็นขีดความสามารถ",
    "explanation_detail": {
      "correct": {
        "en": "Residual risk is the risk that remains after controls and risk treatments have been implemented.",
        "th": "เป็นความเสี่ยงหลังควบคุม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Inherent risk is the level of risk before security controls are applied.",
          "text_th": "ก่อนควบคุม"
        },
        {
          "letter": "C",
          "text_en": "Risk appetite describes the amount and type of risk an organization is willing to pursue or retain.",
          "text_th": "เป็นความเต็มใจรับความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Risk capacity is the maximum amount of risk an organization is able to absorb.",
          "text_th": "เป็นขีดความสามารถ"
        }
      ],
      "exam_tip": {
        "en": "Residual risk is the risk left over after controls are applied.",
        "th": "Residual หลัง control"
      }
    },
    "vocabulary": [
      {
        "en": "remaining",
        "th": "ที่เหลือ"
      }
    ]
  },
  {
    "id": 1789,
    "dom": 2,
    "difficulty": "medium",
    "question": "A finance employee receives a voice message sounding like the CFO requesting an urgent payment to a new account. Policy requires two approvals. What is the best response?",
    "options": [
      "Verify independently using a trusted contact and follow dual approval",
      "Pay a smaller amount first",
      "Skip the second approval because the request is urgent",
      "Reply to the message asking for confirmation"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Verifying out-of-band through an independently trusted contact and enforcing dual approval protects against voice cloning and impersonation.\nB. Incorrect: Paying a smaller amount first still transfers funds without verifying authorization.\nC. Incorrect: Skipping dual approval because of urgency violates policy and falls for social engineering pressure.\nD. Incorrect: Replying to the incoming message relies on a channel the attacker may control.",
    "short_explanation_en": "Verifying out-of-band through an independently trusted contact and enforcing dual approval protects against voice cloning and impersonation.",
    "question_th": "พนักงานการเงินได้รับข้อความเสียงคล้าย CFO ขอจ่ายด่วนไปบัญชีใหม่ นโยบายกำหนดอนุมัติสองคน ควรตอบสนองอย่างไร",
    "options_th": [
      "ยืนยันผ่านช่องทางที่เชื่อถือได้และทำตามการอนุมัติสองคน",
      "จ่ายยอดน้อยก่อน",
      "ข้ามการอนุมัติที่สองเพราะเร่งด่วน",
      "ตอบข้อความเดิมเพื่อขอยืนยัน"
    ],
    "explanation_th": "A. ถูก: ตรวจตัวตนและรักษามาตรการอนุมัติ\nB. ผิด: ยังเป็นการจ่ายที่ไม่ผ่านการยืนยัน\nC. ผิด: ละเมิดนโยบาย\nD. ผิด: ช่องทางเดิมอาจถูกควบคุม",
    "explanation_detail": {
      "correct": {
        "en": "Verifying out-of-band through an independently trusted contact and enforcing dual approval protects against voice cloning and impersonation.",
        "th": "ตรวจตัวตนและรักษามาตรการอนุมัติ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Paying a smaller amount first still transfers funds without verifying authorization.",
          "text_th": "ยังเป็นการจ่ายที่ไม่ผ่านการยืนยัน"
        },
        {
          "letter": "C",
          "text_en": "Skipping dual approval because of urgency violates policy and falls for social engineering pressure.",
          "text_th": "ละเมิดนโยบาย"
        },
        {
          "letter": "D",
          "text_en": "Replying to the incoming message relies on a channel the attacker may control.",
          "text_th": "ช่องทางเดิมอาจถูกควบคุม"
        }
      ],
      "exam_tip": {
        "en": "Perceived executive authority or urgency never overrides verification and dual-approval policy.",
        "th": "Authority ไม่เหนือ policy"
      }
    },
    "vocabulary": [
      {
        "en": "urgent",
        "th": "เร่งด่วน"
      }
    ]
  },
  {
    "id": 616,
    "dom": 2,
    "question": "Departments disagree about which services need the fastest recovery. Before choosing recovery technology, what should the organization do FIRST to establish business-based priorities?",
    "options": [
      "Select a recovery site using the lowest quoted price",
      "Conduct a business impact analysis",
      "Run a full-interruption recovery exercise",
      "Purchase the same backup package for each department"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. A BIA examines disruption impacts and dependencies to support recovery priorities and requirements.\n\nA: Price alone does not establish which services are critical or how quickly they must recover.\nC: A disruptive exercise should not substitute for first establishing business recovery requirements.\nD: Uniform technology may not meet different business impacts and recovery needs.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "A BIA examines disruption impacts and dependencies to support recovery priorities and requirements.",
    "question_th": "แต่ละแผนกเห็นต่างว่าบริการใดต้องฟื้นก่อน ก่อนเลือกเทคโนโลยีกู้คืน องค์กรควรทำอะไรเป็นอันดับแรกเพื่อจัดลำดับตามความต้องการธุรกิจ?",
    "options_th": [
      "เลือกสถานที่กู้คืนจากราคาที่ต่ำที่สุด",
      "ทำ Business impact analysis",
      "ซ้อมกู้คืนโดยหยุดระบบจริงทั้งหมด",
      "ซื้อชุดสำรองข้อมูลแบบเดียวให้ทุกแผนก"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: BIA ประเมินผลกระทบและการพึ่งพาเพื่อกำหนดลำดับและความต้องการกู้คืน\n\nA: ราคาเพียงอย่างเดียวไม่บอกว่าบริการใดสำคัญหรือต้องฟื้นเร็วเท่าใด\nC: การซ้อมที่กระทบบริการไม่ทดแทนการกำหนดความต้องการกู้คืนทางธุรกิจก่อน\nD: เทคโนโลยีเดียวกันอาจไม่ตรงผลกระทบและความต้องการกู้คืนที่ต่างกัน\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "A BIA examines disruption impacts and dependencies to support recovery priorities and requirements.",
        "th": "BIA ประเมินผลกระทบและการพึ่งพาเพื่อกำหนดลำดับและความต้องการกู้คืน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Price alone does not establish which services are critical or how quickly they must recover.",
          "text_th": "ราคาเพียงอย่างเดียวไม่บอกว่าบริการใดสำคัญหรือต้องฟื้นเร็วเท่าใด"
        },
        {
          "letter": "C",
          "text_en": "A disruptive exercise should not substitute for first establishing business recovery requirements.",
          "text_th": "การซ้อมที่กระทบบริการไม่ทดแทนการกำหนดความต้องการกู้คืนทางธุรกิจก่อน"
        },
        {
          "letter": "D",
          "text_en": "Uniform technology may not meet different business impacts and recovery needs.",
          "text_th": "เทคโนโลยีเดียวกันอาจไม่ตรงผลกระทบและความต้องการกู้คืนที่ต่างกัน"
        }
      ],
      "exam_tip": {
        "en": "Determine business needs before selecting the recovery solution.",
        "th": "กำหนดความต้องการธุรกิจก่อนเลือกวิธีกู้คืน"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1798,
    "dom": 2,
    "difficulty": "easy",
    "question": "An AI assistant gives a convincing but invented reference in a report. What problem does this illustrate?",
    "options": [
      "Data poisoning",
      "Model theft",
      "Hallucination",
      "Data drift"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Data poisoning involves deliberately corrupting training data, which is not indicated here.\nB. Incorrect: Model theft involves unauthorized extraction of model parameters or functionality.\nC. Correct: Hallucination occurs when a generative AI produces plausible-sounding but fabricated or inaccurate information such as invented references.\nD. Incorrect: Data drift refers to statistical shifts in input data over time rather than inventing citations.",
    "short_explanation_en": "Hallucination occurs when a generative AI produces plausible-sounding but fabricated or inaccurate information such as invented references.",
    "question_th": "ผู้ช่วย AI ให้แหล่งอ้างอิงที่ดูน่าเชื่อถือแต่แต่งขึ้นในรายงาน เป็นปัญหาใด",
    "options_th": [
      "การปนเปื้อนข้อมูลฝึก",
      "การขโมยโมเดล",
      "การสร้างข้อมูลเท็จ",
      "การเปลี่ยนการกระจายข้อมูล"
    ],
    "explanation_th": "A. ผิด: ไม่มีหลักฐานการแก้ข้อมูลฝึก\nB. ผิด: ไม่ได้มีการขโมย\nC. ถูก: สร้างข้อมูลที่ไม่มีหลักฐานจริง\nD. ผิด: ไม่ได้ระบุการเปลี่ยนข้อมูลตามเวลา",
    "explanation_detail": {
      "correct": {
        "en": "Hallucination occurs when a generative AI produces plausible-sounding but fabricated or inaccurate information such as invented references.",
        "th": "สร้างข้อมูลที่ไม่มีหลักฐานจริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Data poisoning involves deliberately corrupting training data, which is not indicated here.",
          "text_th": "ไม่มีหลักฐานการแก้ข้อมูลฝึก"
        },
        {
          "letter": "B",
          "text_en": "Model theft involves unauthorized extraction of model parameters or functionality.",
          "text_th": "ไม่ได้มีการขโมย"
        },
        {
          "letter": "D",
          "text_en": "Data drift refers to statistical shifts in input data over time rather than inventing citations.",
          "text_th": "ไม่ได้ระบุการเปลี่ยนข้อมูลตามเวลา"
        }
      ],
      "exam_tip": {
        "en": "Fabricated, confident-sounding AI outputs like fake references are hallucinations.",
        "th": "ตรวจสอบแหล่งอ้างอิง AI"
      }
    },
    "vocabulary": [
      {
        "en": "invented",
        "th": "แต่งขึ้น"
      }
    ]
  },
  {
    "id": 1842,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A company wants to know whether staff apply phishing training. Which measure is best?",
    "options": [
      "Number of invitations",
      "Training budget",
      "Number of slides",
      "Percentage of simulated phishing emails reported"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Counting invitations measures outreach activity, not whether staff apply training.\nB. Incorrect: Training budget measures resource input, not behavioral results.\nC. Incorrect: Slide count measures content length rather than real-world learning transfer.\nD. Correct: The percentage of simulated phishing emails reported directly measures whether employees apply their training.",
    "short_explanation_en": "The percentage of simulated phishing emails reported directly measures whether employees apply their training.",
    "question_th": "บริษัทต้องการทราบว่าพนักงานนำการอบรมฟิชชิงไปใช้จริงหรือไม่ ควรวัดอะไร",
    "options_th": [
      "จำนวนคำเชิญ",
      "งบอบรม",
      "จำนวนสไลด์",
      "ร้อยละอีเมลฟิชชิงจำลองที่ถูกรายงาน"
    ],
    "explanation_th": "A. ผิด: วัดกิจกรรม\nB. ผิด: วัดทรัพยากร\nC. ผิด: วัดสื่อ\nD. ถูก: วัดพฤติกรรม",
    "explanation_detail": {
      "correct": {
        "en": "The percentage of simulated phishing emails reported directly measures whether employees apply their training.",
        "th": "วัดพฤติกรรม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Counting invitations measures outreach activity, not whether staff apply training.",
          "text_th": "วัดกิจกรรม"
        },
        {
          "letter": "B",
          "text_en": "Training budget measures resource input, not behavioral results.",
          "text_th": "วัดทรัพยากร"
        },
        {
          "letter": "C",
          "text_en": "Slide count measures content length rather than real-world learning transfer.",
          "text_th": "วัดสื่อ"
        }
      ],
      "exam_tip": {
        "en": "Measure applied behavior—such as reporting simulated phishing—to assess training effectiveness.",
        "th": "จับคำว่า apply แล้วเชื่อมกับหลักการ: วัดพฤติกรรม"
      }
    },
    "vocabulary": [
      {
        "en": "apply",
        "th": "นำไปใช้"
      }
    ]
  },
  {
    "id": 1749,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "RTO is 3 hours and RPO is 1 hour. Recovery takes 4 hours with 30 minutes of data loss. Which target is met?",
    "options": [
      "RTO only",
      "RPO only",
      "Neither target",
      "Both targets"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Recovery took 4 hours, which exceeded the 3-hour RTO, so RTO was not met.\nB. Correct: Data loss was 30 minutes (within the 1-hour RPO), while 4-hour recovery missed the 3-hour RTO; only RPO was met.\nC. Incorrect: RPO was met because 30 minutes of data loss is less than the 1-hour limit.\nD. Incorrect: Both targets were not met because actual recovery time exceeded the 3-hour RTO.",
    "short_explanation_en": "Data loss was 30 minutes (within the 1-hour RPO), while 4-hour recovery missed the 3-hour RTO; only RPO was met.",
    "question_th": "RTO 3 ชั่วโมง RPO 1 ชั่วโมง กู้คืน 4 ชั่วโมง สูญข้อมูล 30 นาที บรรลุเป้าหมายใด",
    "options_th": [
      "เฉพาะ RTO",
      "เฉพาะ RPO",
      "ไม่ผ่านทั้งคู่",
      "ทั้งสองเป้า"
    ],
    "explanation_th": "A. ผิด: เวลากู้คืนเกินเป้า\nB. ถูก: ข้อมูลสูญเสียไม่เกินหนึ่งชั่วโมงแต่กู้คืนช้า\nC. ผิด: RPO ผ่าน\nD. ผิด: RTO ไม่ผ่าน",
    "explanation_detail": {
      "correct": {
        "en": "Data loss was 30 minutes (within the 1-hour RPO), while 4-hour recovery missed the 3-hour RTO; only RPO was met.",
        "th": "ข้อมูลสูญเสียไม่เกินหนึ่งชั่วโมงแต่กู้คืนช้า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Recovery took 4 hours, which exceeded the 3-hour RTO, so RTO was not met.",
          "text_th": "เวลากู้คืนเกินเป้า"
        },
        {
          "letter": "C",
          "text_en": "RPO was met because 30 minutes of data loss is less than the 1-hour limit.",
          "text_th": "RPO ผ่าน"
        },
        {
          "letter": "D",
          "text_en": "Both targets were not met because actual recovery time exceeded the 3-hour RTO.",
          "text_th": "RTO ไม่ผ่าน"
        }
      ],
      "exam_tip": {
        "en": "Evaluate RTO (recovery time) and RPO (data loss) separately against actual results.",
        "th": "เทียบเวลาและข้อมูลแยกกัน"
      }
    },
    "vocabulary": [
      {
        "en": "data loss",
        "th": "การสูญเสียข้อมูล"
      }
    ]
  },
  {
    "id": 617,
    "dom": 2,
    "question": "A service has a four-hour recovery time objective (RTO) and a two-hour recovery point objective (RPO). It returns after 2.5 hours, but twelve hours of transactions are lost. Which statement is CORRECT?",
    "options": [
      "RTO was met; RPO was not met",
      "RPO was met; RTO was not met",
      "Both objectives were missed",
      "Both objectives were met"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Recovery took less than four hours, but the twelve-hour data loss exceeded the two-hour limit.\n\nB: This reverses the downtime and data-loss outcomes.\nC: The data-loss target was missed, but the 2.5-hour recovery met the four-hour RTO.\nD: Timely restoration does not compensate for data loss beyond the RPO.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "Recovery took less than four hours, but the twelve-hour data loss exceeded the two-hour limit.",
    "question_th": "บริการกำหนด Recovery time objective (RTO) 4 ชั่วโมง และ Recovery point objective (RPO) 2 ชั่วโมง ระบบกลับมาใน 2 ชั่วโมงครึ่ง แต่ธุรกรรมย้อนหลัง 12 ชั่วโมงสูญหาย ข้อใดถูกต้อง?",
    "options_th": [
      "ผ่าน RTO แต่ไม่ผ่าน RPO",
      "ผ่าน RPO แต่ไม่ผ่าน RTO",
      "ไม่ผ่านทั้งสองเป้าหมาย",
      "ผ่านทั้งสองเป้าหมาย"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: กู้คืนใช้เวลาน้อยกว่า 4 ชั่วโมง แต่สูญเสียข้อมูล 12 ชั่วโมงซึ่งเกินเกณฑ์ 2 ชั่วโมง\n\nB: ตัวเลือกนี้สลับผลด้านเวลาหยุดระบบกับข้อมูลสูญหาย\nC: ข้อมูลสูญหายเกินเป้า แต่เวลากู้คืน 2 ชั่วโมงครึ่งผ่าน RTO 4 ชั่วโมง\nD: การฟื้นระบบทันเวลาไม่ชดเชยข้อมูลสูญหายที่เกิน RPO\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "Recovery took less than four hours, but the twelve-hour data loss exceeded the two-hour limit.",
        "th": "กู้คืนใช้เวลาน้อยกว่า 4 ชั่วโมง แต่สูญเสียข้อมูล 12 ชั่วโมงซึ่งเกินเกณฑ์ 2 ชั่วโมง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "This reverses the downtime and data-loss outcomes.",
          "text_th": "ตัวเลือกนี้สลับผลด้านเวลาหยุดระบบกับข้อมูลสูญหาย"
        },
        {
          "letter": "C",
          "text_en": "The data-loss target was missed, but the 2.5-hour recovery met the four-hour RTO.",
          "text_th": "ข้อมูลสูญหายเกินเป้า แต่เวลากู้คืน 2 ชั่วโมงครึ่งผ่าน RTO 4 ชั่วโมง"
        },
        {
          "letter": "D",
          "text_en": "Timely restoration does not compensate for data loss beyond the RPO.",
          "text_th": "การฟื้นระบบทันเวลาไม่ชดเชยข้อมูลสูญหายที่เกิน RPO"
        }
      ],
      "exam_tip": {
        "en": "Evaluate recovery duration and the lost-data window separately.",
        "th": "ประเมินระยะเวลากู้คืนกับช่วงข้อมูลที่สูญหายแยกกัน"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1843,
    "dom": 2,
    "difficulty": "easy",
    "question": "A hospital uses paper forms while its scheduling system is unavailable. Which plan supports this?",
    "options": [
      "BCP",
      "DRP",
      "Access policy",
      "IRP"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A Business Continuity Plan (BCP) defines workaround procedures, such as paper forms, to keep essential operations running during an outage.\nB. Incorrect: A DRP focuses on restoring IT systems rather than running manual business workarounds.\nC. Incorrect: An access policy governs permissions rather than outage continuity workarounds.\nD. Incorrect: An IRP addresses cybersecurity incident handling rather than manual clinical continuity.",
    "short_explanation_en": "A Business Continuity Plan (BCP) defines workaround procedures, such as paper forms, to keep essential operations running during an outage.",
    "question_th": "โรงพยาบาลใช้แบบฟอร์มกระดาษขณะระบบนัดหมายใช้ไม่ได้ แผนใดรองรับ",
    "options_th": [
      "แผนความต่อเนื่องธุรกิจ",
      "แผนกู้คืนภัยพิบัติ",
      "นโยบายสิทธิ์",
      "แผนรับมือเหตุ"
    ],
    "explanation_th": "A. ถูก: ทำให้งานดำเนินต่อ\nB. ผิด: เน้นกู้ระบบ\nC. ผิด: กำหนดการเข้าถึง\nD. ผิด: เน้นจัดการเหตุความปลอดภัย",
    "explanation_detail": {
      "correct": {
        "en": "A Business Continuity Plan (BCP) defines workaround procedures, such as paper forms, to keep essential operations running during an outage.",
        "th": "ทำให้งานดำเนินต่อ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A DRP focuses on restoring IT systems rather than running manual business workarounds.",
          "text_th": "เน้นกู้ระบบ"
        },
        {
          "letter": "C",
          "text_en": "An access policy governs permissions rather than outage continuity workarounds.",
          "text_th": "กำหนดการเข้าถึง"
        },
        {
          "letter": "D",
          "text_en": "An IRP addresses cybersecurity incident handling rather than manual clinical continuity.",
          "text_th": "เน้นจัดการเหตุความปลอดภัย"
        }
      ],
      "exam_tip": {
        "en": "Keeping operations moving while IT is unavailable (e.g., paper forms) is covered by BCP.",
        "th": "จับคำว่า while unavailable แล้วเชื่อมกับหลักการ: ทำให้งานดำเนินต่อ"
      }
    },
    "vocabulary": [
      {
        "en": "while unavailable",
        "th": "ระหว่างใช้งานไม่ได้"
      }
    ]
  },
  {
    "id": 1791,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A warehouse must resume within five hours and can lose at most one hour of data. Recovery takes four hours with two hours of data loss. Which objective fails?",
    "options": [
      "Both objectives",
      "RPO only",
      "Neither objective",
      "RTO only"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: RTO was met because the 4-hour recovery stayed within the 5-hour objective.\nB. Correct: Data loss was 2 hours, which exceeds the 1-hour RPO, while 4-hour recovery met the 5-hour RTO; only RPO failed.\nC. Incorrect: RPO failed because 2 hours of data loss exceeds the 1-hour limit.\nD. Incorrect: RTO passed because actual recovery (4 hours) was faster than the 5-hour target.",
    "short_explanation_en": "Data loss was 2 hours, which exceeds the 1-hour RPO, while 4-hour recovery met the 5-hour RTO; only RPO failed.",
    "question_th": "คลังสินค้าต้องกลับมาภายในห้าชั่วโมงและเสียข้อมูลได้หนึ่งชั่วโมง กู้คืนใช้สี่ชั่วโมงเสียข้อมูลสองชั่วโมง เป้าหมายใดไม่ผ่าน",
    "options_th": [
      "ทั้งสองเป้าหมาย",
      "เฉพาะ RPO",
      "ไม่มีเป้าหมายที่ไม่ผ่าน",
      "เฉพาะ RTO"
    ],
    "explanation_th": "A. ผิด: RTO ผ่าน\nB. ถูก: ข้อมูลสูญเสียสองชั่วโมงเกินหนึ่งชั่วโมง\nC. ผิด: RPO ไม่ผ่าน\nD. ผิด: สี่ชั่วโมงอยู่ในห้าชั่วโมง",
    "explanation_detail": {
      "correct": {
        "en": "Data loss was 2 hours, which exceeds the 1-hour RPO, while 4-hour recovery met the 5-hour RTO; only RPO failed.",
        "th": "ข้อมูลสูญเสียสองชั่วโมงเกินหนึ่งชั่วโมง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "RTO was met because the 4-hour recovery stayed within the 5-hour objective.",
          "text_th": "RTO ผ่าน"
        },
        {
          "letter": "C",
          "text_en": "RPO failed because 2 hours of data loss exceeds the 1-hour limit.",
          "text_th": "RPO ไม่ผ่าน"
        },
        {
          "letter": "D",
          "text_en": "RTO passed because actual recovery (4 hours) was faster than the 5-hour target.",
          "text_th": "สี่ชั่วโมงอยู่ในห้าชั่วโมง"
        }
      ],
      "exam_tip": {
        "en": "Compare actual recovery time against RTO and actual data loss against RPO independently.",
        "th": "เทียบแต่ละค่าแยกกัน"
      }
    },
    "vocabulary": [
      {
        "en": "at most",
        "th": "อย่างมาก"
      }
    ]
  },
  {
    "id": 1743,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which report compares quarterly patch performance with approved targets?",
    "options": [
      "Incident timeline",
      "Asset inventory",
      "Raw event log",
      "Scorecard"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An incident timeline chronicles a specific security incident rather than quarterly performance against targets.\nB. Incorrect: An asset inventory lists organizational assets rather than comparing patching results to targets.\nC. Incorrect: A raw event log records individual technical events without summarizing performance against goals.\nD. Correct: A scorecard summarizes periodic performance metrics against approved targets such as quarterly patch goals.",
    "short_explanation_en": "A scorecard summarizes periodic performance metrics against approved targets such as quarterly patch goals.",
    "question_th": "รายงานใดเปรียบเทียบผลงานแพตช์รายไตรมาสกับเป้าหมาย",
    "options_th": [
      "ลำดับเหตุการณ์",
      "ทะเบียนสินทรัพย์",
      "บันทึกเหตุการณ์ดิบ",
      "บัตรคะแนน"
    ],
    "explanation_th": "A. ผิด: เน้นเหตุการณ์เฉพาะ\nB. ผิด: ระบุรายการสินทรัพย์\nC. ผิด: ไม่สรุปผลเทียบเป้า\nD. ถูก: เปรียบเทียบผลกับเป้าหมาย",
    "explanation_detail": {
      "correct": {
        "en": "A scorecard summarizes periodic performance metrics against approved targets such as quarterly patch goals.",
        "th": "เปรียบเทียบผลกับเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An incident timeline chronicles a specific security incident rather than quarterly performance against targets.",
          "text_th": "เน้นเหตุการณ์เฉพาะ"
        },
        {
          "letter": "B",
          "text_en": "An asset inventory lists organizational assets rather than comparing patching results to targets.",
          "text_th": "ระบุรายการสินทรัพย์"
        },
        {
          "letter": "C",
          "text_en": "A raw event log records individual technical events without summarizing performance against goals.",
          "text_th": "ไม่สรุปผลเทียบเป้า"
        }
      ],
      "exam_tip": {
        "en": "Comparing periodic performance against approved targets points to a scorecard.",
        "th": "Target = Scorecard"
      }
    },
    "vocabulary": [
      {
        "en": "quarterly",
        "th": "รายไตรมาส"
      }
    ]
  },
  {
    "id": 618,
    "dom": 2,
    "question": "Hourly backups are stored in the same rack as production servers. A water leak destroys both. What is the PRIMARY weakness demonstrated by this backup arrangement?",
    "options": [
      "The backup interval was longer than the RTO",
      "The team used disk storage instead of tape",
      "The team automated backups instead of performing them manually",
      "Production and backup copies shared a physical failure domain"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. A single local event could destroy both copies; separation should match the threats being addressed.\n\nA: The scenario does not state an RTO, and backup intervals primarily relate to potential data loss.\nB: Changing media without separating the copies would retain the shared physical exposure.\nC: Automation is not the cause of both copies being destroyed by the same leak.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "A single local event could destroy both copies; separation should match the threats being addressed.",
    "question_th": "ข้อมูลสำรองรายชั่วโมงอยู่ในตู้เดียวกับเซิร์ฟเวอร์หลัก น้ำรั่วครั้งเดียวทำลายทั้งสองส่วน การจัดวางนี้แสดงจุดอ่อนหลักอะไร?",
    "options_th": [
      "ช่วงห่างสำรองข้อมูลยาวกว่า RTO",
      "ทีมใช้ดิสก์แทนเทป",
      "ทีมสำรองข้อมูลอัตโนมัติแทนการทำด้วยมือ",
      "ระบบหลักและข้อมูลสำรองอยู่ในขอบเขตความเสียหายทางกายภาพเดียวกัน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: เหตุเฉพาะจุดครั้งเดียวทำลายได้ทั้งสองสำเนา จึงควรแยกให้เหมาะกับภัยที่ต้องรองรับ\n\nA: โจทย์ไม่ได้ระบุ RTO และช่วงห่างสำรองข้อมูลเกี่ยวข้องกับข้อมูลที่อาจสูญหายเป็นหลัก\nB: เปลี่ยนสื่อโดยไม่แยกสำเนายังคงเสี่ยงต่อเหตุทางกายภาพร่วมกัน\nC: ระบบอัตโนมัติไม่ใช่สาเหตุที่สำเนาทั้งสองถูกน้ำรั่วครั้งเดียวทำลาย\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "A single local event could destroy both copies; separation should match the threats being addressed.",
        "th": "เหตุเฉพาะจุดครั้งเดียวทำลายได้ทั้งสองสำเนา จึงควรแยกให้เหมาะกับภัยที่ต้องรองรับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The scenario does not state an RTO, and backup intervals primarily relate to potential data loss.",
          "text_th": "โจทย์ไม่ได้ระบุ RTO และช่วงห่างสำรองข้อมูลเกี่ยวข้องกับข้อมูลที่อาจสูญหายเป็นหลัก"
        },
        {
          "letter": "B",
          "text_en": "Changing media without separating the copies would retain the shared physical exposure.",
          "text_th": "เปลี่ยนสื่อโดยไม่แยกสำเนายังคงเสี่ยงต่อเหตุทางกายภาพร่วมกัน"
        },
        {
          "letter": "C",
          "text_en": "Automation is not the cause of both copies being destroyed by the same leak.",
          "text_th": "ระบบอัตโนมัติไม่ใช่สาเหตุที่สำเนาทั้งสองถูกน้ำรั่วครั้งเดียวทำลาย"
        }
      ],
      "exam_tip": {
        "en": "A backup must survive the event that makes the production copy unavailable.",
        "th": "ข้อมูลสำรองต้องรอดจากเหตุที่ทำให้ข้อมูลหลักใช้ไม่ได้"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1846,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A service must recover in two hours and actually recovers in 90 minutes. Its RPO is 15 minutes and data loss is 10 minutes. Which statement is correct?",
    "options": [
      "Both objectives were met",
      "Neither was met",
      "Only RPO was met",
      "Only RTO was met"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Actual recovery (90 minutes) met the 120-minute RTO, and data loss (10 minutes) met the 15-minute RPO, so both objectives were met.\nB. Incorrect: Neither statement is false because both recovery time and data loss stayed within limits.\nC. Incorrect: RTO was also met because 90 minutes is under 2 hours (120 minutes).\nD. Incorrect: RPO was also met because 10 minutes is under 15 minutes.",
    "short_explanation_en": "Actual recovery (90 minutes) met the 120-minute RTO, and data loss (10 minutes) met the 15-minute RPO, so both objectives were met.",
    "question_th": "บริการต้องกู้ใน 2 ชั่วโมง กู้จริง 90 นาที RPO 15 นาที เสียข้อมูล 10 นาที ข้อใดถูก",
    "options_th": [
      "ผ่านทั้งสองเป้าหมาย",
      "ไม่ผ่านทั้งคู่",
      "ผ่านเฉพาะ RPO",
      "ผ่านเฉพาะ RTO"
    ],
    "explanation_th": "A. ถูก: 90 ไม่เกิน 120 และ 10 ไม่เกิน 15\nB. ผิด: ทั้งสองอยู่ในเกณฑ์\nC. ผิด: RTO ก็ผ่าน\nD. ผิด: RPO ก็ผ่าน",
    "explanation_detail": {
      "correct": {
        "en": "Actual recovery (90 minutes) met the 120-minute RTO, and data loss (10 minutes) met the 15-minute RPO, so both objectives were met.",
        "th": "90 ไม่เกิน 120 และ 10 ไม่เกิน 15"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Neither statement is false because both recovery time and data loss stayed within limits.",
          "text_th": "ทั้งสองอยู่ในเกณฑ์"
        },
        {
          "letter": "C",
          "text_en": "RTO was also met because 90 minutes is under 2 hours (120 minutes).",
          "text_th": "RTO ก็ผ่าน"
        },
        {
          "letter": "D",
          "text_en": "RPO was also met because 10 minutes is under 15 minutes.",
          "text_th": "RPO ก็ผ่าน"
        }
      ],
      "exam_tip": {
        "en": "Convert units consistently (2 hours = 120 minutes) and verify RTO and RPO separately.",
        "th": "จับคำว่า actually recovers แล้วเชื่อมกับหลักการ: 90 ไม่เกิน 120 และ 10 ไม่เกิน 15"
      }
    },
    "vocabulary": [
      {
        "en": "actually recovers",
        "th": "กู้คืนจริง"
      }
    ]
  },
  {
    "id": 1801,
    "dom": 2,
    "difficulty": "easy",
    "question": "A risk officer tracks the number of critical vulnerabilities past their remediation deadline as a warning of exposure. Which indicator is this?",
    "options": [
      "KRI",
      "MTTD",
      "KPI",
      "RTO"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A Key Risk Indicator (KRI) warns of increasing risk exposure, such as overdue critical vulnerabilities.\nB. Incorrect: MTTD measures average incident detection speed, not vulnerability backlog exposure.\nC. Incorrect: A KPI focuses on goal performance rather than serving primarily as a risk warning signal.\nD. Incorrect: RTO is a system recovery time target unrelated to vulnerability remediation backlogs.",
    "short_explanation_en": "A Key Risk Indicator (KRI) warns of increasing risk exposure, such as overdue critical vulnerabilities.",
    "question_th": "เจ้าหน้าที่ความเสี่ยงติดตามช่องโหว่ร้ายแรงที่เลยกำหนดแก้ไขเพื่อเตือนความเสี่ยง เป็นตัวชี้วัดใด",
    "options_th": [
      "ตัวชี้วัดความเสี่ยง",
      "เวลาเฉลี่ยตรวจจับ",
      "ตัวชี้วัดผลงาน",
      "เป้าหมายเวลากู้คืน"
    ],
    "explanation_th": "A. ถูก: ใช้เตือนระดับการเปิดรับความเสี่ยง\nB. ผิด: ไม่วัดความเสี่ยงจากช่องโหว่\nC. ผิด: โจทย์เน้นการเตือนความเสี่ยงไม่ใช่ผลงาน\nD. ผิด: ไม่เกี่ยวกับช่องโหว่ค้าง",
    "explanation_detail": {
      "correct": {
        "en": "A Key Risk Indicator (KRI) warns of increasing risk exposure, such as overdue critical vulnerabilities.",
        "th": "ใช้เตือนระดับการเปิดรับความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "MTTD measures average incident detection speed, not vulnerability backlog exposure.",
          "text_th": "ไม่วัดความเสี่ยงจากช่องโหว่"
        },
        {
          "letter": "C",
          "text_en": "A KPI focuses on goal performance rather than serving primarily as a risk warning signal.",
          "text_th": "โจทย์เน้นการเตือนความเสี่ยงไม่ใช่ผลงาน"
        },
        {
          "letter": "D",
          "text_en": "RTO is a system recovery time target unrelated to vulnerability remediation backlogs.",
          "text_th": "ไม่เกี่ยวกับช่องโหว่ค้าง"
        }
      ],
      "exam_tip": {
        "en": "Metrics designed to warn of rising exposure are Key Risk Indicators (KRIs).",
        "th": "ดูจุดประสงค์ของตัววัด"
      }
    },
    "vocabulary": [
      {
        "en": "overdue",
        "th": "เลยกำหนด"
      }
    ]
  },
  {
    "id": 1750,
    "dom": 2,
    "difficulty": "medium",
    "question": "A reporting button is introduced and reports increase. What conclusion is justified?",
    "options": [
      "Reporting volume increased",
      "Attacks doubled",
      "Controls failed",
      "Risk disappeared"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The data directly supports only the factual conclusion that reported volume increased after adding the button.\nB. Incorrect: More reports do not prove attacks doubled; easier reporting often increases user submissions.\nC. Incorrect: An increase in user reports does not by itself prove that security controls failed.\nD. Incorrect: More reports clearly do not mean security risk has disappeared.",
    "short_explanation_en": "The data directly supports only the factual conclusion that reported volume increased after adding the button.",
    "question_th": "เพิ่มปุ่มรายงานแล้วจำนวนรายงานเพิ่มขึ้น สรุปอะไรได้",
    "options_th": [
      "ปริมาณการรายงานเพิ่มขึ้น",
      "การโจมตีเพิ่มสองเท่า",
      "มาตรการล้มเหลว",
      "ความเสี่ยงหมดไป"
    ],
    "explanation_th": "A. ถูก: เป็นข้อเท็จจริงที่ข้อมูลรองรับ\nB. ผิด: ยังไม่มีหลักฐาน\nC. ผิด: ยังไม่มีหลักฐาน\nD. ผิด: ข้อมูลไม่รองรับ",
    "explanation_detail": {
      "correct": {
        "en": "The data directly supports only the factual conclusion that reported volume increased after adding the button.",
        "th": "เป็นข้อเท็จจริงที่ข้อมูลรองรับ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "More reports do not prove attacks doubled; easier reporting often increases user submissions.",
          "text_th": "ยังไม่มีหลักฐาน"
        },
        {
          "letter": "C",
          "text_en": "An increase in user reports does not by itself prove that security controls failed.",
          "text_th": "ยังไม่มีหลักฐาน"
        },
        {
          "letter": "D",
          "text_en": "More reports clearly do not mean security risk has disappeared.",
          "text_th": "ข้อมูลไม่รองรับ"
        }
      ],
      "exam_tip": {
        "en": "Do not confuse higher reporting volume with proven causation or increased attack frequency.",
        "th": "Correlation ไม่เท่ากับ causation"
      }
    },
    "vocabulary": [
      {
        "en": "justified",
        "th": "มีเหตุผลรองรับ"
      }
    ]
  },
  {
    "id": 619,
    "dom": 2,
    "question": "A recovery facility has power, cooling, and network connectivity but no installed servers. The organization will bring equipment after a disaster. Which recovery site type is described?",
    "options": [
      "Warm site",
      "Hot site",
      "Cold site",
      "Mirrored processing site"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. A cold site provides basic facilities while equipment and system setup remain to be supplied.\n\nA: A warm site typically has some computing equipment ready but needs additional preparation.\nB: A hot site has substantially prepared systems for rapid recovery.\nD: A mirrored site would include running or ready computing capability and data synchronization.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "A cold site provides basic facilities while equipment and system setup remain to be supplied.",
    "question_th": "สถานที่กู้คืนมีไฟฟ้า ระบบทำความเย็น และการเชื่อมต่อเครือข่าย แต่ไม่มีเซิร์ฟเวอร์ติดตั้ง องค์กรจะนำอุปกรณ์มาเมื่อเกิดภัยพิบัติ สถานที่นี้เป็นประเภทใด?",
    "options_th": [
      "Warm site",
      "Hot site",
      "Cold site",
      "สถานที่ประมวลผลแบบ Mirrored"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: Cold site มีสาธารณูปโภคพื้นฐาน แต่ยังต้องนำอุปกรณ์มาและตั้งระบบ\n\nA: Warm site โดยทั่วไปมีอุปกรณ์ประมวลผลบางส่วนพร้อมแต่ยังต้องเตรียมเพิ่ม\nB: Hot site มีระบบเตรียมพร้อมในระดับสูงเพื่อกู้คืนรวดเร็ว\nD: สถานที่แบบ Mirrored ต้องมีความสามารถประมวลผลพร้อมหรือทำงานอยู่และการซิงก์ข้อมูล\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "A cold site provides basic facilities while equipment and system setup remain to be supplied.",
        "th": "Cold site มีสาธารณูปโภคพื้นฐาน แต่ยังต้องนำอุปกรณ์มาและตั้งระบบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A warm site typically has some computing equipment ready but needs additional preparation.",
          "text_th": "Warm site โดยทั่วไปมีอุปกรณ์ประมวลผลบางส่วนพร้อมแต่ยังต้องเตรียมเพิ่ม"
        },
        {
          "letter": "B",
          "text_en": "A hot site has substantially prepared systems for rapid recovery.",
          "text_th": "Hot site มีระบบเตรียมพร้อมในระดับสูงเพื่อกู้คืนรวดเร็ว"
        },
        {
          "letter": "D",
          "text_en": "A mirrored site would include running or ready computing capability and data synchronization.",
          "text_th": "สถานที่แบบ Mirrored ต้องมีความสามารถประมวลผลพร้อมหรือทำงานอยู่และการซิงก์ข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Classify a recovery site by readiness, not by its physical distance.",
        "th": "จำแนกสถานที่กู้คืนตามความพร้อม ไม่ใช่ระยะทาง"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1793,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "All employees finish training, but many still enter credentials during authorized phishing simulations. Which action is best?",
    "options": [
      "Count attendance again",
      "Stop measuring simulations",
      "Provide targeted training and measure subsequent behavior",
      "Declare the program effective"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Recounting attendance does not address why employees still fall for phishing.\nB. Incorrect: Stopping simulations removes visibility into whether user behavior improves.\nC. Correct: Delivering targeted follow-up training and measuring subsequent behavior addresses the observed gap.\nD. Incorrect: Completion rates alone do not prove an awareness program is effective when click/entry rates remain high.",
    "short_explanation_en": "Delivering targeted follow-up training and measuring subsequent behavior addresses the observed gap.",
    "question_th": "พนักงานอบรมครบแต่หลายคนยังกรอกข้อมูลรับรองในการจำลองฟิชชิงที่ได้รับอนุญาต ควรทำอะไร",
    "options_th": [
      "นับผู้เข้าเรียนอีกครั้ง",
      "หยุดวัดการจำลอง",
      "อบรมเฉพาะจุดและวัดพฤติกรรมครั้งถัดไป",
      "ประกาศว่าโครงการได้ผล"
    ],
    "explanation_th": "A. ผิด: ไม่แก้พฤติกรรม\nB. ผิด: สูญเสียหลักฐานผลลัพธ์\nC. ถูก: แก้ช่องว่างและตรวจผล\nD. ผิด: การเรียนครบไม่ยืนยันพฤติกรรม",
    "explanation_detail": {
      "correct": {
        "en": "Delivering targeted follow-up training and measuring subsequent behavior addresses the observed gap.",
        "th": "แก้ช่องว่างและตรวจผล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Recounting attendance does not address why employees still fall for phishing.",
          "text_th": "ไม่แก้พฤติกรรม"
        },
        {
          "letter": "B",
          "text_en": "Stopping simulations removes visibility into whether user behavior improves.",
          "text_th": "สูญเสียหลักฐานผลลัพธ์"
        },
        {
          "letter": "D",
          "text_en": "Completion rates alone do not prove an awareness program is effective when click/entry rates remain high.",
          "text_th": "การเรียนครบไม่ยืนยันพฤติกรรม"
        }
      ],
      "exam_tip": {
        "en": "Training completion is not effectiveness—follow up with targeted training and measure behavior.",
        "th": "Completion ไม่เท่ากับ effectiveness"
      }
    },
    "vocabulary": [
      {
        "en": "subsequent",
        "th": "ถัดมา"
      }
    ]
  },
  {
    "id": 1844,
    "dom": 2,
    "difficulty": "easy",
    "question": "A business can tolerate losing at most 30 minutes of data. Which objective is described?",
    "options": [
      "MTTD",
      "RPO",
      "MTD",
      "RTO"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: MTTD measures average time to detect an incident, not data loss tolerance.\nB. Correct: Recovery Point Objective (RPO) defines the maximum acceptable amount of data loss measured in time.\nC. Incorrect: MTD defines the maximum total downtime a business can tolerate.\nD. Incorrect: RTO defines the target time to restore a system or service.",
    "short_explanation_en": "Recovery Point Objective (RPO) defines the maximum acceptable amount of data loss measured in time.",
    "question_th": "ธุรกิจยอมเสียข้อมูลได้สูงสุด 30 นาที เป็นเป้าหมายใด",
    "options_th": [
      "เวลาเฉลี่ยตรวจพบ",
      "เป้าหมายจุดกู้คืน",
      "เวลาหยุดสูงสุด",
      "เป้าหมายเวลากู้คืน"
    ],
    "explanation_th": "A. ผิด: วัดการตรวจพบเหตุ\nB. ถูก: วัดข้อมูลที่ยอมเสียในหน่วยเวลา\nC. ผิด: วัดเวลาหยุดธุรกิจ\nD. ผิด: วัดเวลาฟื้นระบบ",
    "explanation_detail": {
      "correct": {
        "en": "Recovery Point Objective (RPO) defines the maximum acceptable amount of data loss measured in time.",
        "th": "วัดข้อมูลที่ยอมเสียในหน่วยเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "MTTD measures average time to detect an incident, not data loss tolerance.",
          "text_th": "วัดการตรวจพบเหตุ"
        },
        {
          "letter": "C",
          "text_en": "MTD defines the maximum total downtime a business can tolerate.",
          "text_th": "วัดเวลาหยุดธุรกิจ"
        },
        {
          "letter": "D",
          "text_en": "RTO defines the target time to restore a system or service.",
          "text_th": "วัดเวลาฟื้นระบบ"
        }
      ],
      "exam_tip": {
        "en": "Acceptable data loss measured in time is RPO (Recovery Point Objective).",
        "th": "จับคำว่า losing data แล้วเชื่อมกับหลักการ: วัดข้อมูลที่ยอมเสียในหน่วยเวลา"
      }
    },
    "vocabulary": [
      {
        "en": "losing data",
        "th": "สูญเสียข้อมูล"
      }
    ]
  },
  {
    "id": 1847,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A company enables encryption on employee laptops to protect stored information. Which CSF function applies?",
    "options": [
      "Identify",
      "Recover",
      "Detect",
      "Protect"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Identify focuses on understanding assets and risks rather than applying encryption safeguards.\nB. Incorrect: Recover restores systems and data after an incident.\nC. Incorrect: Detect identifies anomalies and active threats.\nD. Correct: Protect implements safeguards—such as laptop encryption—to secure stored information.",
    "short_explanation_en": "Protect implements safeguards—such as laptop encryption—to secure stored information.",
    "question_th": "บริษัทเปิดการเข้ารหัสโน้ตบุ๊กเพื่อป้องกันข้อมูลที่จัดเก็บ ตรงกับฟังก์ชันใด",
    "options_th": [
      "ระบุ",
      "กู้คืน",
      "ตรวจจับ",
      "ป้องกัน"
    ],
    "explanation_th": "A. ผิด: ไม่ได้สำรวจสินทรัพย์\nB. ผิด: ไม่ได้ฟื้นระบบ\nC. ผิด: ไม่ได้ค้นหาเหตุ\nD. ถูก: ใช้มาตรการปกป้องข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Protect implements safeguards—such as laptop encryption—to secure stored information.",
        "th": "ใช้มาตรการปกป้องข้อมูล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identify focuses on understanding assets and risks rather than applying encryption safeguards.",
          "text_th": "ไม่ได้สำรวจสินทรัพย์"
        },
        {
          "letter": "B",
          "text_en": "Recover restores systems and data after an incident.",
          "text_th": "ไม่ได้ฟื้นระบบ"
        },
        {
          "letter": "C",
          "text_en": "Detect identifies anomalies and active threats.",
          "text_th": "ไม่ได้ค้นหาเหตุ"
        }
      ],
      "exam_tip": {
        "en": "Applying preventive safeguards like encryption maps to NIST CSF Protect.",
        "th": "จับคำว่า enables encryption แล้วเชื่อมกับหลักการ: ใช้มาตรการปกป้องข้อมูล"
      }
    },
    "vocabulary": [
      {
        "en": "enables encryption",
        "th": "เปิดการเข้ารหัส"
      }
    ]
  },
  {
    "id": 620,
    "dom": 2,
    "question": "Daily backup jobs report success, but no restore has been attempted and the recovery plan has not been exercised. Which finding is BEST supported by this evidence?",
    "options": [
      "The backups are unusable and must be replaced",
      "Restorability and recovery-plan effectiveness remain unverified",
      "The organization has demonstrated that its RTO can be met",
      "A signed plan provides the same assurance as a recovery exercise"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Successful backup jobs alone do not demonstrate successful restoration or workable recovery procedures.\n\nA: Lack of testing leaves usability uncertain; it does not prove every backup is unusable.\nC: Backup completion logs do not measure end-to-end service recovery time.\nD: Approval establishes authorization, while exercises test whether people and procedures work.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "Successful backup jobs alone do not demonstrate successful restoration or workable recovery procedures.",
    "question_th": "งานสำรองข้อมูลรายวันรายงานว่าสำเร็จ แต่ยังไม่เคยทดลองกู้คืนหรือซ้อมแผนกู้คืน ข้อค้นพบใดมีหลักฐานรองรับเหมาะสมที่สุด?",
    "options_th": [
      "ข้อมูลสำรองใช้ไม่ได้และต้องสร้างใหม่",
      "ยังไม่ได้ยืนยันว่ากู้ข้อมูลได้และแผนกู้คืนมีประสิทธิผล",
      "องค์กรพิสูจน์แล้วว่าสามารถทำตาม RTO ได้",
      "แผนที่ลงนามให้ความมั่นใจเท่ากับการซ้อมกู้คืน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: งานสำรองสำเร็จเพียงอย่างเดียวไม่แสดงว่ากู้คืนได้หรือขั้นตอนแผนใช้ได้จริง\n\nA: การไม่ทดสอบทำให้ยังไม่ทราบว่าใช้ได้ ไม่ได้พิสูจน์ว่าสำเนาทั้งหมดใช้ไม่ได้\nC: บันทึกการสำรองสำเร็จไม่ได้วัดเวลากู้บริการตั้งแต่ต้นจนจบ\nD: การอนุมัติแสดงอำนาจรับรอง ส่วนการซ้อมทดสอบคนและขั้นตอนว่าใช้ได้จริง\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "Successful backup jobs alone do not demonstrate successful restoration or workable recovery procedures.",
        "th": "งานสำรองสำเร็จเพียงอย่างเดียวไม่แสดงว่ากู้คืนได้หรือขั้นตอนแผนใช้ได้จริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Lack of testing leaves usability uncertain; it does not prove every backup is unusable.",
          "text_th": "การไม่ทดสอบทำให้ยังไม่ทราบว่าใช้ได้ ไม่ได้พิสูจน์ว่าสำเนาทั้งหมดใช้ไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Backup completion logs do not measure end-to-end service recovery time.",
          "text_th": "บันทึกการสำรองสำเร็จไม่ได้วัดเวลากู้บริการตั้งแต่ต้นจนจบ"
        },
        {
          "letter": "D",
          "text_en": "Approval establishes authorization, while exercises test whether people and procedures work.",
          "text_th": "การอนุมัติแสดงอำนาจรับรอง ส่วนการซ้อมทดสอบคนและขั้นตอนว่าใช้ได้จริง"
        }
      ],
      "exam_tip": {
        "en": "Separate evidence that a copy was made from evidence that a service can recover.",
        "th": "แยกหลักฐานว่าสร้างสำเนาแล้วออกจากหลักฐานว่ากู้บริการได้"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1744,
    "dom": 2,
    "difficulty": "easy",
    "question": "Where should a risk owner and treatment deadline be recorded?",
    "options": [
      "Risk register",
      "Asset label",
      "Authentication log",
      "Packet capture"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A risk register is the central record used to track identified risks, assigned owners, treatment plans, and deadlines.\nB. Incorrect: An asset label identifies physical hardware and does not track risk ownership or remediation schedules.\nC. Incorrect: An authentication log records login activity rather than risk governance records.\nD. Incorrect: A packet capture records network traffic for technical investigation, not risk tracking.",
    "short_explanation_en": "A risk register is the central record used to track identified risks, assigned owners, treatment plans, and deadlines.",
    "question_th": "ควรบันทึกเจ้าของความเสี่ยงและกำหนดจัดการไว้ที่ใด",
    "options_th": [
      "ทะเบียนความเสี่ยง",
      "ป้ายสินทรัพย์",
      "บันทึกยืนยันตัวตน",
      "ข้อมูลแพ็กเก็ต"
    ],
    "explanation_th": "A. ถูก: ติดตามความเสี่ยงและผู้รับผิดชอบ\nB. ผิด: ระบุอุปกรณ์\nC. ผิด: บันทึกการเข้าสู่ระบบ\nD. ผิด: ใช้วิเคราะห์เครือข่าย",
    "explanation_detail": {
      "correct": {
        "en": "A risk register is the central record used to track identified risks, assigned owners, treatment plans, and deadlines.",
        "th": "ติดตามความเสี่ยงและผู้รับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An asset label identifies physical hardware and does not track risk ownership or remediation schedules.",
          "text_th": "ระบุอุปกรณ์"
        },
        {
          "letter": "C",
          "text_en": "An authentication log records login activity rather than risk governance records.",
          "text_th": "บันทึกการเข้าสู่ระบบ"
        },
        {
          "letter": "D",
          "text_en": "A packet capture records network traffic for technical investigation, not risk tracking.",
          "text_th": "ใช้วิเคราะห์เครือข่าย"
        }
      ],
      "exam_tip": {
        "en": "Risk owners, treatment actions, and due dates belong in the risk register.",
        "th": "Risk tracking = Register"
      }
    },
    "vocabulary": [
      {
        "en": "deadline",
        "th": "กำหนดเวลา"
      }
    ]
  },
  {
    "id": 1753,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which metric measures whether privileged access reviews are completed effectively?",
    "options": [
      "KPI",
      "KCI",
      "KRI",
      "RPO"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: KPI tracks general operational performance rather than specifically verifying whether a security control works effectively.\nB. Correct: KCI (Key Control Indicator) measures how effectively a specific security control, such as privileged access review, is operating.\nC. Incorrect: KRI focuses on changing risk exposure levels rather than control execution effectiveness.\nD. Incorrect: RPO is a recovery objective for acceptable data loss, unrelated to access reviews.",
    "short_explanation_en": "KCI (Key Control Indicator) measures how effectively a specific security control, such as privileged access review, is operating.",
    "question_th": "ตัวชี้วัดใดวัดประสิทธิผลของการทบทวนสิทธิ์ระดับสูง",
    "options_th": [
      "ตัวชี้วัดผลงาน",
      "ตัวชี้วัดการควบคุม",
      "ตัวชี้วัดความเสี่ยง",
      "เป้าหมายจุดกู้คืน"
    ],
    "explanation_th": "A. ผิด: เน้นผลการดำเนินงานทั่วไป\nB. ถูก: วัดการทำงานของมาตรการควบคุม\nC. ผิด: เน้นระดับความเสี่ยง\nD. ผิด: เกี่ยวกับการสูญเสียข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "KCI (Key Control Indicator) measures how effectively a specific security control, such as privileged access review, is operating.",
        "th": "วัดการทำงานของมาตรการควบคุม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "KPI tracks general operational performance rather than specifically verifying whether a security control works effectively.",
          "text_th": "เน้นผลการดำเนินงานทั่วไป"
        },
        {
          "letter": "C",
          "text_en": "KRI focuses on changing risk exposure levels rather than control execution effectiveness.",
          "text_th": "เน้นระดับความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "RPO is a recovery objective for acceptable data loss, unrelated to access reviews.",
          "text_th": "เกี่ยวกับการสูญเสียข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Measuring whether a security control operates effectively points to a KCI.",
        "th": "Control effectiveness ให้นึกถึง KCI"
      }
    },
    "vocabulary": [
      {
        "en": "privileged access",
        "th": "สิทธิ์ระดับสูง"
      }
    ]
  },
  {
    "id": 1794,
    "dom": 2,
    "difficulty": "medium",
    "question": "An incident begins at 08:00, is detected at 08:30, contained at 09:15 and service restored at 11:00. The organization defines response duration as detection to containment. What duration should be recorded?",
    "options": [
      "30 minutes",
      "150 minutes",
      "75 minutes",
      "45 minutes"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: 30 minutes is the time from incident start (08:00) to detection (08:30).\nB. Incorrect: 150 minutes is the time from detection (08:30) to full service restoration (11:00).\nC. Incorrect: 75 minutes is the time from incident start (08:00) to containment (09:15).\nD. Correct: Under the organization's stated definition (detection to containment), 09:15 minus 08:30 equals 45 minutes.",
    "short_explanation_en": "Under the organization's stated definition (detection to containment), 09:15 minus 08:30 equals 45 minutes.",
    "question_th": "เหตุเริ่ม 08:00 พบ 08:30 ควบคุม 09:15 กู้บริการ 11:00 องค์กรนิยามเวลาตอบสนองจากตรวจพบถึงควบคุม ควรบันทึกเท่าไร",
    "options_th": [
      "30 นาที",
      "150 นาที",
      "75 นาที",
      "45 นาที"
    ],
    "explanation_th": "A. ผิด: เวลาเริ่มถึงตรวจพบ\nB. ผิด: เวลาตรวจพบถึงกู้บริการ\nC. ผิด: เวลาเริ่มถึงควบคุม\nD. ถูก: 09:15 ลบ 08:30",
    "explanation_detail": {
      "correct": {
        "en": "Under the organization's stated definition (detection to containment), 09:15 minus 08:30 equals 45 minutes.",
        "th": "09:15 ลบ 08:30"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "30 minutes is the time from incident start (08:00) to detection (08:30).",
          "text_th": "เวลาเริ่มถึงตรวจพบ"
        },
        {
          "letter": "B",
          "text_en": "150 minutes is the time from detection (08:30) to full service restoration (11:00).",
          "text_th": "เวลาตรวจพบถึงกู้บริการ"
        },
        {
          "letter": "C",
          "text_en": "75 minutes is the time from incident start (08:00) to containment (09:15).",
          "text_th": "เวลาเริ่มถึงควบคุม"
        }
      ],
      "exam_tip": {
        "en": "Always calculate strictly from the start and end events defined in the question.",
        "th": "ยึดนิยามที่โจทย์ให้"
      }
    },
    "vocabulary": [
      {
        "en": "duration",
        "th": "ระยะเวลา"
      }
    ]
  },
  {
    "id": 621,
    "dom": 2,
    "question": "Staff complete security training but routinely bypass policy. Managers publicly request exemptions for themselves. Which action BEST addresses the leadership problem behind this weak security culture?",
    "options": [
      "Require leaders to model policy compliance and justify exceptions through the approved process",
      "Increase the number of reminder emails sent to staff",
      "Repeat the same annual training module each month",
      "Report training completion separately for each department"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Visible leadership behavior and consistent exception handling directly address the conflicting example staff observe.\n\nB: Reminders do not resolve the conflicting behavior modeled by managers.\nC: More repetition alone leaves the leadership inconsistency in place.\nD: More detailed completion reporting does not change the leadership behavior causing the problem.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Visible leadership behavior and consistent exception handling directly address the conflicting example staff observe.",
    "question_th": "พนักงานอบรมครบแต่ยังเลี่ยงนโยบาย ผู้จัดการขอยกเว้นให้ตนเองต่อหน้าพนักงาน การกระทำใดแก้ปัญหาภาวะผู้นำที่ทำให้วัฒนธรรมความปลอดภัยอ่อนแอได้เหมาะสมที่สุด?",
    "options_th": [
      "ให้ผู้นำทำตามนโยบายเป็นแบบอย่างและขอยกเว้นผ่านกระบวนการที่อนุมัติ",
      "เพิ่มจำนวนอีเมลเตือนพนักงาน",
      "ให้เรียนหลักสูตรประจำปีเดิมซ้ำทุกเดือน",
      "รายงานการอบรมครบแยกตามแผนก"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: พฤติกรรมผู้นำที่เห็นได้และการจัดการข้อยกเว้นอย่างสม่ำเสมอแก้แบบอย่างที่ขัดกับนโยบายโดยตรง\n\nB: การเตือนไม่แก้พฤติกรรมผู้จัดการที่เป็นแบบอย่างขัดกัน\nC: การเรียนซ้ำเพิ่มเพียงอย่างเดียวยังคงความไม่สอดคล้องของผู้นำ\nD: รายงานการเรียนครบที่ละเอียดขึ้นไม่เปลี่ยนพฤติกรรมผู้นำที่ก่อปัญหา\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Visible leadership behavior and consistent exception handling directly address the conflicting example staff observe.",
        "th": "พฤติกรรมผู้นำที่เห็นได้และการจัดการข้อยกเว้นอย่างสม่ำเสมอแก้แบบอย่างที่ขัดกับนโยบายโดยตรง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Reminders do not resolve the conflicting behavior modeled by managers.",
          "text_th": "การเตือนไม่แก้พฤติกรรมผู้จัดการที่เป็นแบบอย่างขัดกัน"
        },
        {
          "letter": "C",
          "text_en": "More repetition alone leaves the leadership inconsistency in place.",
          "text_th": "การเรียนซ้ำเพิ่มเพียงอย่างเดียวยังคงความไม่สอดคล้องของผู้นำ"
        },
        {
          "letter": "D",
          "text_en": "More detailed completion reporting does not change the leadership behavior causing the problem.",
          "text_th": "รายงานการเรียนครบที่ละเอียดขึ้นไม่เปลี่ยนพฤติกรรมผู้นำที่ก่อปัญหา"
        }
      ],
      "exam_tip": {
        "en": "A security culture depends on everyday behavior, including leaders’ behavior.",
        "th": "วัฒนธรรมความปลอดภัยขึ้นกับพฤติกรรมทุกวัน รวมทั้งพฤติกรรมผู้นำ"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1804,
    "dom": 2,
    "difficulty": "easy",
    "question": "A visitor follows an employee through a restricted door without presenting a badge. What occurred?",
    "options": [
      "Smishing",
      "Shoulder surfing",
      "Tailgating",
      "Pretexting"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Smishing is phishing delivered via SMS messages, not physical door entry.\nB. Incorrect: Shoulder surfing involves observing sensitive information over someone's shoulder.\nC. Correct: Tailgating occurs when an unauthorized person follows an authorized individual through a secured door without badging in.\nD. Incorrect: Pretexting uses a fabricated scenario to extract information or access, which is not described here.",
    "short_explanation_en": "Tailgating occurs when an unauthorized person follows an authorized individual through a secured door without badging in.",
    "question_th": "ผู้มาเยือนเดินตามพนักงานผ่านประตูจำกัดสิทธิ์โดยไม่แสดงบัตร เกิดอะไรขึ้น",
    "options_th": [
      "หลอกผ่าน SMS",
      "แอบมอง",
      "เดินตามเข้าพื้นที่",
      "สร้างเรื่องปลอม"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่ช่องทางข้อความ\nB. ผิด: ไม่ได้แอบดูข้อมูล\nC. ถูก: เข้าพื้นที่โดยอาศัยผู้มีสิทธิ์\nD. ผิด: ไม่ได้ระบุเรื่องราวหลอกลวง",
    "explanation_detail": {
      "correct": {
        "en": "Tailgating occurs when an unauthorized person follows an authorized individual through a secured door without badging in.",
        "th": "เข้าพื้นที่โดยอาศัยผู้มีสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing is phishing delivered via SMS messages, not physical door entry.",
          "text_th": "ไม่ใช่ช่องทางข้อความ"
        },
        {
          "letter": "B",
          "text_en": "Shoulder surfing involves observing sensitive information over someone's shoulder.",
          "text_th": "ไม่ได้แอบดูข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Pretexting uses a fabricated scenario to extract information or access, which is not described here.",
          "text_th": "ไม่ได้ระบุเรื่องราวหลอกลวง"
        }
      ],
      "exam_tip": {
        "en": "Following someone through a restricted physical door without badging is tailgating.",
        "th": "ประตูและเดินตามคือ tailgating"
      }
    },
    "vocabulary": [
      {
        "en": "restricted",
        "th": "จำกัดสิทธิ์"
      }
    ]
  },
  {
    "id": 1848,
    "dom": 2,
    "difficulty": "medium",
    "question": "A control owner wants evidence that endpoint protection actually blocks malicious files, not merely that it is installed. Which measure is best?",
    "options": [
      "Number of licenses purchased",
      "Number of training sessions",
      "Percentage of agents installed",
      "Percentage of test threats blocked"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: License counts track procurement resources, not blocking effectiveness.\nB. Incorrect: Training sessions do not test whether endpoint protection blocks malware.\nC. Incorrect: Percentage of agents installed measures deployment coverage, not whether threats are actually blocked.\nD. Correct: Percentage of test threats blocked directly verifies that the control works effectively.",
    "short_explanation_en": "Percentage of test threats blocked directly verifies that the control works effectively.",
    "question_th": "เจ้าของมาตรการต้องการหลักฐานว่าโปรแกรมป้องกันเครื่องบล็อกไฟล์อันตรายได้จริง ไม่ใช่แค่ติดตั้งแล้ว ควรวัดอะไร",
    "options_th": [
      "จำนวนสิทธิ์ใช้งานที่ซื้อ",
      "จำนวนการอบรม",
      "ร้อยละเครื่องที่ติดตั้ง",
      "ร้อยละภัยทดสอบที่ถูกบล็อก"
    ],
    "explanation_th": "A. ผิด: วัดทรัพยากร\nB. ผิด: ไม่ทดสอบมาตรการนี้\nC. ผิด: วัดความครอบคลุมไม่ใช่ผลการป้องกัน\nD. ถูก: ทดสอบประสิทธิผลโดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Percentage of test threats blocked directly verifies that the control works effectively.",
        "th": "ทดสอบประสิทธิผลโดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "License counts track procurement resources, not blocking effectiveness.",
          "text_th": "วัดทรัพยากร"
        },
        {
          "letter": "B",
          "text_en": "Training sessions do not test whether endpoint protection blocks malware.",
          "text_th": "ไม่ทดสอบมาตรการนี้"
        },
        {
          "letter": "C",
          "text_en": "Percentage of agents installed measures deployment coverage, not whether threats are actually blocked.",
          "text_th": "วัดความครอบคลุมไม่ใช่ผลการป้องกัน"
        }
      ],
      "exam_tip": {
        "en": "Coverage (agents installed) is not effectiveness—test whether threats are actually blocked.",
        "th": "จับคำว่า actually blocks แล้วเชื่อมกับหลักการ: ทดสอบประสิทธิผลโดยตรง"
      }
    },
    "vocabulary": [
      {
        "en": "actually blocks",
        "th": "ป้องกันได้จริง"
      }
    ]
  },
  {
    "id": 1845,
    "dom": 2,
    "difficulty": "easy",
    "question": "A company installs MFA to reduce account compromise risk. Which treatment is this?",
    "options": [
      "Avoidance",
      "Transfer",
      "Mitigation",
      "Acceptance"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Avoidance would eliminate the accounts or service entirely rather than adding MFA.\nB. Incorrect: Transfer shifts financial impact to another party rather than lowering compromise likelihood.\nC. Correct: Mitigation adds controls such as MFA to reduce the likelihood of account compromise.\nD. Incorrect: Acceptance leaves the risk untreated without implementing a new control.",
    "short_explanation_en": "Mitigation adds controls such as MFA to reduce the likelihood of account compromise.",
    "question_th": "บริษัทติดตั้ง MFA เพื่อลดความเสี่ยงบัญชีถูกยึด เป็นการจัดการแบบใด",
    "options_th": [
      "หลีกเลี่ยง",
      "โอน",
      "ลดความเสี่ยง",
      "ยอมรับ"
    ],
    "explanation_th": "A. ผิด: ไม่ได้ยุติการใช้บัญชี\nB. ผิด: ไม่ได้โอนภาระ\nC. ถูก: เพิ่มมาตรการลดโอกาส\nD. ผิด: มีการเพิ่มมาตรการ",
    "explanation_detail": {
      "correct": {
        "en": "Mitigation adds controls such as MFA to reduce the likelihood of account compromise.",
        "th": "เพิ่มมาตรการลดโอกาส"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Avoidance would eliminate the accounts or service entirely rather than adding MFA.",
          "text_th": "ไม่ได้ยุติการใช้บัญชี"
        },
        {
          "letter": "B",
          "text_en": "Transfer shifts financial impact to another party rather than lowering compromise likelihood.",
          "text_th": "ไม่ได้โอนภาระ"
        },
        {
          "letter": "D",
          "text_en": "Acceptance leaves the risk untreated without implementing a new control.",
          "text_th": "มีการเพิ่มมาตรการ"
        }
      ],
      "exam_tip": {
        "en": "Adding a security control like MFA to lower risk is risk mitigation.",
        "th": "จับคำว่า reduce risk แล้วเชื่อมกับหลักการ: เพิ่มมาตรการลดโอกาส"
      }
    },
    "vocabulary": [
      {
        "en": "reduce risk",
        "th": "ลดความเสี่ยง"
      }
    ]
  },
  {
    "id": 622,
    "dom": 2,
    "question": "An email claims to be from the CEO and demands a payment within ten minutes. It tells the employee to skip normal approval. Which pair of persuasion cues is MOST evident?",
    "options": [
      "Reciprocity and familiarity",
      "Curiosity and reward",
      "Consensus and sympathy",
      "Authority and urgency"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The claimed CEO identity invokes authority, and the short deadline creates urgency.\n\nA: The message offers no prior favor and does not rely on a familiar personal relationship.\nB: The request pressures obedience rather than offering an intriguing discovery or personal reward.\nC: The scenario does not cite peer behavior or ask for compassionate help.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "The claimed CEO identity invokes authority, and the short deadline creates urgency.",
    "question_th": "อีเมลอ้างว่าเป็น CEO สั่งโอนเงินภายใน 10 นาทีและให้ข้ามการอนุมัติปกติ สัญญาณการโน้มน้าวคู่ใดเด่นชัดที่สุด?",
    "options_th": [
      "การตอบแทนและความคุ้นเคย",
      "ความอยากรู้และรางวัล",
      "การทำตามคนส่วนใหญ่และความเห็นใจ",
      "อำนาจและความเร่งด่วน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การอ้างตัวเป็น CEO ใช้อำนาจ ส่วนกำหนดเวลาสั้นสร้างความเร่งด่วน\n\nA: ข้อความไม่ได้ให้ความช่วยเหลือก่อนหรือใช้ความสัมพันธ์ส่วนตัวที่คุ้นเคย\nB: คำขอกดดันให้ทำตาม ไม่ได้เสนอสิ่งชวนสงสัยหรือรางวัลส่วนตัว\nC: โจทย์ไม่ได้อ้างพฤติกรรมคนส่วนใหญ่หรือขอความช่วยเหลือจากความเห็นใจ\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "The claimed CEO identity invokes authority, and the short deadline creates urgency.",
        "th": "การอ้างตัวเป็น CEO ใช้อำนาจ ส่วนกำหนดเวลาสั้นสร้างความเร่งด่วน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The message offers no prior favor and does not rely on a familiar personal relationship.",
          "text_th": "ข้อความไม่ได้ให้ความช่วยเหลือก่อนหรือใช้ความสัมพันธ์ส่วนตัวที่คุ้นเคย"
        },
        {
          "letter": "B",
          "text_en": "The request pressures obedience rather than offering an intriguing discovery or personal reward.",
          "text_th": "คำขอกดดันให้ทำตาม ไม่ได้เสนอสิ่งชวนสงสัยหรือรางวัลส่วนตัว"
        },
        {
          "letter": "C",
          "text_en": "The scenario does not cite peer behavior or ask for compassionate help.",
          "text_th": "โจทย์ไม่ได้อ้างพฤติกรรมคนส่วนใหญ่หรือขอความช่วยเหลือจากความเห็นใจ"
        }
      ],
      "exam_tip": {
        "en": "A senior title and a deadline are reasons to verify, not reasons to skip controls.",
        "th": "ตำแหน่งสูงและเส้นตายเป็นเหตุให้ตรวจสอบ ไม่ใช่เหตุให้ข้าม Controls"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1754,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An attacker sends a fraudulent SMS requesting account verification. What is this?",
    "options": [
      "Vishing",
      "Tailgating",
      "Smishing",
      "Baiting"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Vishing uses voice phone calls rather than SMS text messages.\nB. Incorrect: Tailgating is a physical intrusion technique where someone follows an authorized person through a door.\nC. Correct: Smishing is social engineering conducted specifically through fraudulent SMS text messages.\nD. Incorrect: Baiting lures victims with an enticing offer or physical media rather than specifying the SMS channel.",
    "short_explanation_en": "Smishing is social engineering conducted specifically through fraudulent SMS text messages.",
    "question_th": "ผู้โจมตีส่ง SMS ปลอมขอให้ยืนยันบัญชี เรียกว่าอะไร",
    "options_th": [
      "ฟิชชิงผ่านเสียง",
      "เดินตามเข้าพื้นที่",
      "ฟิชชิงผ่าน SMS",
      "ใช้สิ่งล่อใจ"
    ],
    "explanation_th": "A. ผิด: ต้องใช้เสียง\nB. ผิด: เป็นการเข้าถึงทางกายภาพ\nC. ถูก: ช่องทางคือข้อความ SMS\nD. ผิด: โจทย์เน้นช่องทาง SMS",
    "explanation_detail": {
      "correct": {
        "en": "Smishing is social engineering conducted specifically through fraudulent SMS text messages.",
        "th": "ช่องทางคือข้อความ SMS"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Vishing uses voice phone calls rather than SMS text messages.",
          "text_th": "ต้องใช้เสียง"
        },
        {
          "letter": "B",
          "text_en": "Tailgating is a physical intrusion technique where someone follows an authorized person through a door.",
          "text_th": "เป็นการเข้าถึงทางกายภาพ"
        },
        {
          "letter": "D",
          "text_en": "Baiting lures victims with an enticing offer or physical media rather than specifying the SMS channel.",
          "text_th": "โจทย์เน้นช่องทาง SMS"
        }
      ],
      "exam_tip": {
        "en": "Fraudulent text messages sent over SMS are called smishing.",
        "th": "SMS = Smishing"
      }
    },
    "vocabulary": [
      {
        "en": "fraudulent",
        "th": "หลอกลวง"
      }
    ]
  },
  {
    "id": 1745,
    "dom": 2,
    "difficulty": "easy",
    "question": "What does a Target Profile describe in NIST CSF?",
    "options": [
      "Incident evidence only",
      "Vendor invoices",
      "Desired cybersecurity outcomes",
      "Current cybersecurity outcomes"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Incident evidence is collected during investigations and is not what a NIST CSF Target Profile represents.\nB. Incorrect: Vendor invoices are financial procurement records unrelated to CSF Profiles.\nC. Correct: A Target Profile describes the desired cybersecurity outcomes an organization aims to achieve.\nD. Incorrect: Current cybersecurity outcomes are captured in the Current Profile, not the Target Profile.",
    "short_explanation_en": "A Target Profile describes the desired cybersecurity outcomes an organization aims to achieve.",
    "question_th": "Target Profile ใน NIST CSF อธิบายอะไร",
    "options_th": [
      "หลักฐานเหตุการณ์เท่านั้น",
      "ใบแจ้งหนี้ผู้ขาย",
      "ผลลัพธ์ความปลอดภัยที่ต้องการ",
      "ผลลัพธ์ปัจจุบัน"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่โปรไฟล์เป้าหมาย\nB. ผิด: ไม่ใช่โปรไฟล์\nC. ถูก: ระบุสถานะเป้าหมาย\nD. ผิด: เป็น Current Profile",
    "explanation_detail": {
      "correct": {
        "en": "A Target Profile describes the desired cybersecurity outcomes an organization aims to achieve.",
        "th": "ระบุสถานะเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Incident evidence is collected during investigations and is not what a NIST CSF Target Profile represents.",
          "text_th": "ไม่ใช่โปรไฟล์เป้าหมาย"
        },
        {
          "letter": "B",
          "text_en": "Vendor invoices are financial procurement records unrelated to CSF Profiles.",
          "text_th": "ไม่ใช่โปรไฟล์"
        },
        {
          "letter": "D",
          "text_en": "Current cybersecurity outcomes are captured in the Current Profile, not the Target Profile.",
          "text_th": "เป็น Current Profile"
        }
      ],
      "exam_tip": {
        "en": "Current Profile shows where you are today; Target Profile shows your desired future state.",
        "th": "Current ปัจจุบัน Target เป้าหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "desired",
        "th": "ที่ต้องการ"
      }
    ]
  },
  {
    "id": 1796,
    "dom": 2,
    "difficulty": "medium",
    "question": "A critical AI service is backed up nightly, but recovery tests restore only the application code. The model weights and configuration are not tested. What should the risk owner prioritize?",
    "options": [
      "Increase code backup frequency only",
      "Remove model version records",
      "Test end-to-end recovery including model artifacts and configuration",
      "Accept recovery readiness based on successful backup logs"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Backing up code more often still leaves model weights and configuration untested.\nB. Incorrect: Removing model version records hurts traceability, auditing, and rollback capability.\nC. Correct: End-to-end recovery testing including model artifacts and configuration verifies the AI service can actually be restored.\nD. Incorrect: Successful backup logs do not guarantee a working restore of all required AI components.",
    "short_explanation_en": "End-to-end recovery testing including model artifacts and configuration verifies the AI service can actually be restored.",
    "question_th": "บริการ AI สำคัญสำรองทุกคืน แต่ทดสอบกู้เฉพาะโค้ด ไม่ทดสอบน้ำหนักโมเดลและการตั้งค่า เจ้าของความเสี่ยงควรให้ความสำคัญกับอะไร",
    "options_th": [
      "เพิ่มความถี่สำรองโค้ดเท่านั้น",
      "ลบบันทึกเวอร์ชันโมเดล",
      "ทดสอบกู้คืนครบวงจรรวมส่วนประกอบโมเดลและการตั้งค่า",
      "ยอมรับความพร้อมจากล็อกสำรองสำเร็จ"
    ],
    "explanation_th": "A. ผิด: ไม่แก้ส่วนที่ไม่ได้ทดสอบ\nB. ผิด: ลดความสามารถกู้และตรวจสอบ\nC. ถูก: ยืนยันว่าบริการกลับมาทำงานได้จริง\nD. ผิด: ไม่ยืนยันการกู้บริการ",
    "explanation_detail": {
      "correct": {
        "en": "End-to-end recovery testing including model artifacts and configuration verifies the AI service can actually be restored.",
        "th": "ยืนยันว่าบริการกลับมาทำงานได้จริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Backing up code more often still leaves model weights and configuration untested.",
          "text_th": "ไม่แก้ส่วนที่ไม่ได้ทดสอบ"
        },
        {
          "letter": "B",
          "text_en": "Removing model version records hurts traceability, auditing, and rollback capability.",
          "text_th": "ลดความสามารถกู้และตรวจสอบ"
        },
        {
          "letter": "D",
          "text_en": "Successful backup logs do not guarantee a working restore of all required AI components.",
          "text_th": "ไม่ยืนยันการกู้บริการ"
        }
      ],
      "exam_tip": {
        "en": "AI recovery tests must validate end-to-end restoration of code, model artifacts, and configuration.",
        "th": "กู้ระบบ AI ต้องทดสอบองค์ประกอบที่จำเป็นทั้งหมด"
      }
    },
    "vocabulary": [
      {
        "en": "end-to-end",
        "th": "ครบวงจร"
      }
    ]
  },
  {
    "id": 623,
    "dom": 2,
    "question": "An attacker sends a tailored fraudulent email to a chief financial officer, using details of the executive’s current project. Which phishing category MOST specifically describes the target?",
    "options": [
      "Bulk phishing",
      "Spear phishing",
      "Whaling",
      "Vishing"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Whaling is targeted phishing directed at senior or high-profile individuals such as the CFO.\n\nA: Bulk phishing broadly distributes lures rather than selecting this executive with tailored details.\nB: Spear phishing is the broader targeted category; whaling more specifically describes a senior executive target.\nD: Vishing uses a voice channel, whereas the scenario uses email.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Whaling is targeted phishing directed at senior or high-profile individuals such as the CFO.",
    "question_th": "ผู้โจมตีส่งอีเมลหลอกลวงที่ปรับเฉพาะถึง CFO โดยใช้รายละเอียดโครงการที่ผู้บริหารกำลังทำ ประเภท Phishing ใดอธิบายกลุ่มเป้าหมายได้เฉพาะเจาะจงที่สุด?",
    "options_th": [
      "Bulk phishing",
      "Spear phishing",
      "Whaling",
      "Vishing"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: Whaling คือ Phishing แบบเจาะจงบุคคลระดับสูงหรือสำคัญ เช่น CFO\n\nA: Bulk phishing ส่งข้อความหลอกเป็นวงกว้าง ไม่ได้เลือกผู้บริหารคนนี้พร้อมปรับรายละเอียด\nB: Spear phishing เป็นกลุ่มการโจมตีเจาะจงที่กว้างกว่า ส่วน Whaling ระบุการมุ่งเป้าผู้บริหารระดับสูงได้เฉพาะกว่า\nD: Vishing ใช้ช่องทางเสียง แต่โจทย์ใช้อีเมล\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Whaling is targeted phishing directed at senior or high-profile individuals such as the CFO.",
        "th": "Whaling คือ Phishing แบบเจาะจงบุคคลระดับสูงหรือสำคัญ เช่น CFO"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Bulk phishing broadly distributes lures rather than selecting this executive with tailored details.",
          "text_th": "Bulk phishing ส่งข้อความหลอกเป็นวงกว้าง ไม่ได้เลือกผู้บริหารคนนี้พร้อมปรับรายละเอียด"
        },
        {
          "letter": "B",
          "text_en": "Spear phishing is the broader targeted category; whaling more specifically describes a senior executive target.",
          "text_th": "Spear phishing เป็นกลุ่มการโจมตีเจาะจงที่กว้างกว่า ส่วน Whaling ระบุการมุ่งเป้าผู้บริหารระดับสูงได้เฉพาะกว่า"
        },
        {
          "letter": "D",
          "text_en": "Vishing uses a voice channel, whereas the scenario uses email.",
          "text_th": "Vishing ใช้ช่องทางเสียง แต่โจทย์ใช้อีเมล"
        }
      ],
      "exam_tip": {
        "en": "Whaling is a specialized form of targeted phishing, so read “MOST specifically.”",
        "th": "Whaling เป็นการเจาะจงรูปแบบหนึ่ง จึงต้องอ่านคำว่าเฉพาะเจาะจงที่สุด"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1849,
    "dom": 2,
    "difficulty": "medium",
    "question": "A new encryption control reduces disclosure risk but introduces a risk of losing decryption keys. What is the newly introduced risk?",
    "options": [
      "Secondary risk",
      "Inherent disclosure risk",
      "Risk transfer",
      "Risk appetite"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Secondary risk is a new risk introduced directly as a result of implementing a risk treatment or control.\nB. Incorrect: Inherent disclosure risk is the original pre-control risk, not the new key-loss risk.\nC. Incorrect: Risk transfer is a treatment option, not a type of newly introduced risk.\nD. Incorrect: Risk appetite is organizational willingness to take risk, not a new risk event.",
    "short_explanation_en": "Secondary risk is a new risk introduced directly as a result of implementing a risk treatment or control.",
    "question_th": "มาตรการเข้ารหัสลดความเสี่ยงข้อมูลเปิดเผยแต่เพิ่มความเสี่ยงสูญเสียกุญแจ ความเสี่ยงใหม่เรียกว่าอะไร",
    "options_th": [
      "ความเสี่ยงทุติยภูมิ",
      "ความเสี่ยงเปิดเผยก่อนควบคุม",
      "การโอนความเสี่ยง",
      "ระดับที่เต็มใจรับ"
    ],
    "explanation_th": "A. ถูก: เกิดจากการจัดการความเสี่ยงเดิม\nB. ผิด: ไม่ใช่ความเสี่ยงใหม่จากมาตรการ\nC. ผิด: เป็นวิธีจัดการ\nD. ผิด: ไม่ใช่เหตุเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Secondary risk is a new risk introduced directly as a result of implementing a risk treatment or control.",
        "th": "เกิดจากการจัดการความเสี่ยงเดิม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Inherent disclosure risk is the original pre-control risk, not the new key-loss risk.",
          "text_th": "ไม่ใช่ความเสี่ยงใหม่จากมาตรการ"
        },
        {
          "letter": "C",
          "text_en": "Risk transfer is a treatment option, not a type of newly introduced risk.",
          "text_th": "เป็นวิธีจัดการ"
        },
        {
          "letter": "D",
          "text_en": "Risk appetite is organizational willingness to take risk, not a new risk event.",
          "text_th": "ไม่ใช่เหตุเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "A new risk created by a security control is called secondary risk.",
        "th": "จับคำว่า introduces แล้วเชื่อมกับหลักการ: เกิดจากการจัดการความเสี่ยงเดิม"
      }
    },
    "vocabulary": [
      {
        "en": "introduces",
        "th": "ก่อให้เกิด"
      }
    ]
  },
  {
    "id": 1805,
    "dom": 2,
    "difficulty": "easy",
    "question": "An intrusion begins at 09:00 and is detected at 09:20. The team isolates the host at 09:35. What is the detection time for this incident?",
    "options": [
      "20 minutes",
      "35 minutes",
      "55 minutes",
      "15 minutes"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Detection time runs from intrusion start (09:00) to detection (09:20), which is 20 minutes.\nB. Incorrect: 35 minutes is the elapsed time from intrusion start (09:00) to host isolation (09:35).\nC. Incorrect: 55 minutes does not match any single phase interval in the scenario.\nD. Incorrect: 15 minutes is the containment time from detection (09:20) to isolation (09:35).",
    "short_explanation_en": "Detection time runs from intrusion start (09:00) to detection (09:20), which is 20 minutes.",
    "question_th": "การบุกรุกเริ่ม 09:00 ตรวจพบ 09:20 แยกเครื่อง 09:35 เวลาตรวจจับเหตุนี้เท่าไร",
    "options_th": [
      "20 นาที",
      "35 นาที",
      "55 นาที",
      "15 นาที"
    ],
    "explanation_th": "A. ถูก: นับจากเริ่มเหตุถึงตรวจพบ\nB. ผิด: เป็นช่วงเริ่มเหตุถึงแยกเครื่อง\nC. ผิด: ไม่ตรงกับช่วงเวลาที่กำหนด\nD. ผิด: เป็นช่วงตรวจพบถึงแยกเครื่อง",
    "explanation_detail": {
      "correct": {
        "en": "Detection time runs from intrusion start (09:00) to detection (09:20), which is 20 minutes.",
        "th": "นับจากเริ่มเหตุถึงตรวจพบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "35 minutes is the elapsed time from intrusion start (09:00) to host isolation (09:35).",
          "text_th": "เป็นช่วงเริ่มเหตุถึงแยกเครื่อง"
        },
        {
          "letter": "C",
          "text_en": "55 minutes does not match any single phase interval in the scenario.",
          "text_th": "ไม่ตรงกับช่วงเวลาที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "15 minutes is the containment time from detection (09:20) to isolation (09:35).",
          "text_th": "เป็นช่วงตรวจพบถึงแยกเครื่อง"
        }
      ],
      "exam_tip": {
        "en": "Detection time ends when the incident is detected—do not include post-detection containment.",
        "th": "Detection จบเมื่อพบเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "isolate",
        "th": "แยกออก"
      }
    ]
  },
  {
    "id": 1757,
    "dom": 2,
    "difficulty": "medium",
    "question": "Which backup set best supports restoration of a trained AI service?",
    "options": [
      "Network diagrams only",
      "User interface screenshots only",
      "Audit reports only",
      "Model artifacts, configuration and required dependencies"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Network diagrams assist architecture understanding but cannot restore a trained AI model or runtime.\nB. Incorrect: User interface screenshots document appearance only and cannot rebuild a functioning AI service.\nC. Incorrect: Audit reports record compliance findings rather than operational system components.\nD. Correct: Restoring a trained AI service requires its model artifacts, configuration settings, and required software dependencies.",
    "short_explanation_en": "Restoring a trained AI service requires its model artifacts, configuration settings, and required software dependencies.",
    "question_th": "ชุดสำรองใดสนับสนุนการกู้คืนบริการ AI ที่ฝึกแล้วได้ดีที่สุด",
    "options_th": [
      "เฉพาะแผนผังเครือข่าย",
      "เฉพาะภาพหน้าจอ",
      "เฉพาะรายงานตรวจสอบ",
      "ไฟล์โมเดล การตั้งค่า และสิ่งที่ระบบต้องพึ่งพา"
    ],
    "explanation_th": "A. ผิด: ไม่กู้โมเดลหรือการตั้งค่า\nB. ผิด: ไม่สามารถกู้โมเดล\nC. ผิด: ไม่ใช่ส่วนประกอบระบบ\nD. ถูก: ครอบคลุมองค์ประกอบที่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Restoring a trained AI service requires its model artifacts, configuration settings, and required software dependencies.",
        "th": "ครอบคลุมองค์ประกอบที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Network diagrams assist architecture understanding but cannot restore a trained AI model or runtime.",
          "text_th": "ไม่กู้โมเดลหรือการตั้งค่า"
        },
        {
          "letter": "B",
          "text_en": "User interface screenshots document appearance only and cannot rebuild a functioning AI service.",
          "text_th": "ไม่สามารถกู้โมเดล"
        },
        {
          "letter": "C",
          "text_en": "Audit reports record compliance findings rather than operational system components.",
          "text_th": "ไม่ใช่ส่วนประกอบระบบ"
        }
      ],
      "exam_tip": {
        "en": "Recovering an AI service requires backing up model artifacts, configurations, and dependencies.",
        "th": "AI recovery ต้องมีโมเดลและ config"
      }
    },
    "vocabulary": [
      {
        "en": "dependencies",
        "th": "สิ่งที่ต้องพึ่งพา"
      }
    ]
  },
  {
    "id": 624,
    "dom": 2,
    "question": "A caller impersonates IT support and asks an employee to read out a one-time login code. Which term describes the phishing communication channel?",
    "options": [
      "Smishing",
      "Vishing",
      "Whaling",
      "Spear phishing"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Vishing is phishing conducted through voice communication, including impersonated support calls.\n\nA: Smishing uses SMS messages rather than a voice call.\nC: Whaling classifies a senior target; the question asks about the communication channel.\nD: Targeting alone does not identify the voice channel requested in the question.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Vishing is phishing conducted through voice communication, including impersonated support calls.",
    "question_th": "ผู้โทรแอบอ้างฝ่าย IT และขอให้พนักงานอ่านรหัสเข้าสู่ระบบแบบใช้ครั้งเดียว คำใดอธิบายช่องทางสื่อสารของ Phishing นี้?",
    "options_th": [
      "Smishing",
      "Vishing",
      "Whaling",
      "Spear phishing"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Vishing คือ Phishing ผ่านเสียง รวมถึงสายที่แอบอ้างฝ่ายสนับสนุน\n\nA: Smishing ใช้ข้อความ SMS ไม่ใช่การโทรด้วยเสียง\nC: Whaling จำแนกจากเป้าหมายระดับสูง แต่โจทย์ถามช่องทางสื่อสาร\nD: การเจาะจงเป้าหมายเพียงอย่างเดียวไม่ระบุช่องทางเสียงที่โจทย์ถาม\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Vishing is phishing conducted through voice communication, including impersonated support calls.",
        "th": "Vishing คือ Phishing ผ่านเสียง รวมถึงสายที่แอบอ้างฝ่ายสนับสนุน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing uses SMS messages rather than a voice call.",
          "text_th": "Smishing ใช้ข้อความ SMS ไม่ใช่การโทรด้วยเสียง"
        },
        {
          "letter": "C",
          "text_en": "Whaling classifies a senior target; the question asks about the communication channel.",
          "text_th": "Whaling จำแนกจากเป้าหมายระดับสูง แต่โจทย์ถามช่องทางสื่อสาร"
        },
        {
          "letter": "D",
          "text_en": "Targeting alone does not identify the voice channel requested in the question.",
          "text_th": "การเจาะจงเป้าหมายเพียงอย่างเดียวไม่ระบุช่องทางเสียงที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Separate the communication channel from the attacker’s impersonation technique.",
        "th": "แยกช่องทางสื่อสารออกจากเทคนิคแอบอ้างของผู้โจมตี"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1850,
    "dom": 2,
    "difficulty": "easy",
    "question": "Executives want enterprise IT to align with business goals and deliver value. Which framework fits?",
    "options": [
      "ISO 27002",
      "CIS Benchmarks",
      "COBIT",
      "ISO 22301"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: ISO/IEC 27002 provides information security control guidance rather than overall enterprise IT governance.\nB. Incorrect: CIS Benchmarks provide technical hardening settings for specific platforms.\nC. Correct: COBIT is a framework for governing and managing enterprise IT so it aligns with business goals and delivers value.\nD. Incorrect: ISO 22301 governs business continuity management systems.",
    "short_explanation_en": "COBIT is a framework for governing and managing enterprise IT so it aligns with business goals and delivers value.",
    "question_th": "ผู้บริหารต้องการให้ IT ระดับองค์กรสอดคล้องเป้าหมายธุรกิจและสร้างคุณค่า กรอบใดเหมาะสม",
    "options_th": [
      "มาตรฐาน ISO 27002",
      "เกณฑ์ CIS",
      "กรอบ COBIT",
      "มาตรฐาน ISO 22301"
    ],
    "explanation_th": "A. ผิด: เน้นแนวทางมาตรการสารสนเทศ\nB. ผิด: เน้นการตั้งค่าปลอดภัย\nC. ถูก: เน้นกำกับและบริหาร IT องค์กร\nD. ผิด: เน้นความต่อเนื่องธุรกิจ",
    "explanation_detail": {
      "correct": {
        "en": "COBIT is a framework for governing and managing enterprise IT so it aligns with business goals and delivers value.",
        "th": "เน้นกำกับและบริหาร IT องค์กร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ISO/IEC 27002 provides information security control guidance rather than overall enterprise IT governance.",
          "text_th": "เน้นแนวทางมาตรการสารสนเทศ"
        },
        {
          "letter": "B",
          "text_en": "CIS Benchmarks provide technical hardening settings for specific platforms.",
          "text_th": "เน้นการตั้งค่าปลอดภัย"
        },
        {
          "letter": "D",
          "text_en": "ISO 22301 governs business continuity management systems.",
          "text_th": "เน้นความต่อเนื่องธุรกิจ"
        }
      ],
      "exam_tip": {
        "en": "Aligning enterprise IT with business value and governance points to COBIT.",
        "th": "จับคำว่า enterprise IT แล้วเชื่อมกับหลักการ: เน้นกำกับและบริหาร IT องค์กร"
      }
    },
    "vocabulary": [
      {
        "en": "enterprise IT",
        "th": "IT ระดับองค์กร"
      }
    ]
  },
  {
    "id": 1797,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A database administrator wants stolen password hashes to resist precomputed lookup tables. Which design is best?",
    "options": [
      "Encode passwords with Base64",
      "Use a unique random salt with a password hashing algorithm",
      "Use unsalted fast hashes",
      "Use a shared salt for all accounts"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Base64 is reversible encoding, not cryptographic password hashing.\nB. Correct: Adding a unique random salt with a dedicated password hashing algorithm ensures identical passwords hash differently and defeats precomputed tables.\nC. Incorrect: Unsalted fast hashes make precomputed tables and rapid offline guessing much easier.\nD. Incorrect: A single shared salt lets an attacker build one precomputed table against every account.",
    "short_explanation_en": "Adding a unique random salt with a dedicated password hashing algorithm ensures identical passwords hash differently and defeats precomputed tables.",
    "question_th": "ผู้ดูแลฐานข้อมูลต้องการให้แฮชรหัสผ่านที่ถูกขโมยต้านตารางคำนวณล่วงหน้าได้ ควรออกแบบอย่างไร",
    "options_th": [
      "เข้ารหัสรูปแบบ Base64",
      "ใช้ salt สุ่มเฉพาะกับอัลกอริทึมแฮชรหัสผ่าน",
      "ใช้แฮชเร็วไม่ใส่ salt",
      "ใช้ salt เดียวทุกบัญชี"
    ],
    "explanation_th": "A. ผิด: ย้อนกลับได้ง่ายไม่ใช่แฮช\nB. ถูก: ทำให้แฮชรหัสเดียวกันต่างกันและลดประโยชน์ตารางล่วงหน้า\nC. ผิด: เอื้อต่อการเดาและตารางล่วงหน้า\nD. ผิด: ไม่แยกการคำนวณแต่ละบัญชี",
    "explanation_detail": {
      "correct": {
        "en": "Adding a unique random salt with a dedicated password hashing algorithm ensures identical passwords hash differently and defeats precomputed tables.",
        "th": "ทำให้แฮชรหัสเดียวกันต่างกันและลดประโยชน์ตารางล่วงหน้า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Base64 is reversible encoding, not cryptographic password hashing.",
          "text_th": "ย้อนกลับได้ง่ายไม่ใช่แฮช"
        },
        {
          "letter": "C",
          "text_en": "Unsalted fast hashes make precomputed tables and rapid offline guessing much easier.",
          "text_th": "เอื้อต่อการเดาและตารางล่วงหน้า"
        },
        {
          "letter": "D",
          "text_en": "A single shared salt lets an attacker build one precomputed table against every account.",
          "text_th": "ไม่แยกการคำนวณแต่ละบัญชี"
        }
      ],
      "exam_tip": {
        "en": "Pair a proper password hashing algorithm with a unique random salt per credential.",
        "th": "Unique salt ต่อรหัส"
      }
    },
    "vocabulary": [
      {
        "en": "precomputed",
        "th": "คำนวณล่วงหน้า"
      }
    ]
  },
  {
    "id": 1747,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which metric best measures achievement of a service desk response target?",
    "options": [
      "Number of office locations",
      "Number of security policies",
      "Percentage of tickets answered within target time",
      "Estimated breach impact"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: The number of office locations does not measure service desk response performance.\nB. Incorrect: The number of security policies counts documentation rather than response target achievement.\nC. Correct: The percentage of tickets answered within target time directly measures performance against a service goal.\nD. Incorrect: Estimated breach impact relates to risk assessment rather than service desk ticket response.",
    "short_explanation_en": "The percentage of tickets answered within target time directly measures performance against a service goal.",
    "question_th": "ตัววัดใดวัดการบรรลุเป้าหมายการตอบสนองของฝ่ายบริการ",
    "options_th": [
      "จำนวนสำนักงาน",
      "จำนวนนโยบาย",
      "ร้อยละคำร้องที่ตอบภายในเวลาเป้าหมาย",
      "ผลกระทบจากการรั่วไหลโดยประมาณ"
    ],
    "explanation_th": "A. ผิด: ไม่วัดการตอบสนอง\nB. ผิด: ไม่วัดผลงานนี้\nC. ถูก: วัดผลงานเทียบเป้าหมาย\nD. ผิด: วัดความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "The percentage of tickets answered within target time directly measures performance against a service goal.",
        "th": "วัดผลงานเทียบเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The number of office locations does not measure service desk response performance.",
          "text_th": "ไม่วัดการตอบสนอง"
        },
        {
          "letter": "B",
          "text_en": "The number of security policies counts documentation rather than response target achievement.",
          "text_th": "ไม่วัดผลงานนี้"
        },
        {
          "letter": "D",
          "text_en": "Estimated breach impact relates to risk assessment rather than service desk ticket response.",
          "text_th": "วัดความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "KPIs measure operational performance against an explicit target.",
        "th": "KPI เทียบผลงานกับเป้าหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "achievement",
        "th": "การบรรลุ"
      }
    ]
  },
  {
    "id": 625,
    "dom": 2,
    "question": "Attackers use passwords leaked from another service to access employee accounts. Which control BEST reduces account takeover when the reused password is already known to the attacker?",
    "options": [
      "Require an independent second authentication factor",
      "Increase the minimum password length",
      "Add more required password character types",
      "Display the last successful login after authentication"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. A stolen password alone is insufficient when a separate factor is required, although MFA methods differ in phishing resistance.\n\nB: Length does not stop reuse of a valid password already known to the attacker.\nC: Composition requirements do not invalidate the already exposed password.\nD: A login display can aid detection but does not add a barrier to the current takeover.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "A stolen password alone is insufficient when a separate factor is required, although MFA methods differ in phishing resistance.",
    "question_th": "ผู้โจมตีใช้รหัสผ่านที่รั่วจากบริการอื่นเข้าใช้บัญชีพนักงาน มาตรการใดลดการยึดบัญชีได้เหมาะสมที่สุดเมื่อผู้โจมตีรู้รหัสผ่านที่ใช้ซ้ำแล้ว?",
    "options_th": [
      "กำหนดให้ใช้ปัจจัยยืนยันตัวตนที่สองที่เป็นอิสระ",
      "เพิ่มความยาวรหัสผ่านขั้นต่ำ",
      "เพิ่มชนิดอักขระที่รหัสผ่านต้องมี",
      "แสดงการเข้าสู่ระบบสำเร็จครั้งก่อนหลังยืนยันตัวตน"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: รหัสผ่านที่ขโมยมาอย่างเดียวไม่พอเมื่อมีปัจจัยแยกอีกชั้น แต่วิธี MFA มีความต้านทาน Phishing ต่างกัน\n\nB: ความยาวไม่หยุดการใช้รหัสผ่านที่ถูกต้องและผู้โจมตีรู้อยู่แล้ว\nC: ข้อกำหนดชนิดอักขระไม่ทำให้รหัสผ่านที่รั่วไปแล้วใช้ไม่ได้\nD: การแสดงประวัติช่วยตรวจพบได้แต่ไม่เพิ่มสิ่งกีดขวางการยึดบัญชีครั้งนี้\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "A stolen password alone is insufficient when a separate factor is required, although MFA methods differ in phishing resistance.",
        "th": "รหัสผ่านที่ขโมยมาอย่างเดียวไม่พอเมื่อมีปัจจัยแยกอีกชั้น แต่วิธี MFA มีความต้านทาน Phishing ต่างกัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Length does not stop reuse of a valid password already known to the attacker.",
          "text_th": "ความยาวไม่หยุดการใช้รหัสผ่านที่ถูกต้องและผู้โจมตีรู้อยู่แล้ว"
        },
        {
          "letter": "C",
          "text_en": "Composition requirements do not invalidate the already exposed password.",
          "text_th": "ข้อกำหนดชนิดอักขระไม่ทำให้รหัสผ่านที่รั่วไปแล้วใช้ไม่ได้"
        },
        {
          "letter": "D",
          "text_en": "A login display can aid detection but does not add a barrier to the current takeover.",
          "text_th": "การแสดงประวัติช่วยตรวจพบได้แต่ไม่เพิ่มสิ่งกีดขวางการยึดบัญชีครั้งนี้"
        }
      ],
      "exam_tip": {
        "en": "Ask whether a control still helps when the password itself is compromised.",
        "th": "พิจารณาว่ามาตรการยังช่วยหรือไม่เมื่อรหัสผ่านถูกเปิดเผยแล้ว"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1852,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A team tracks overdue critical patches as an early warning of future compromise. What kind of indicator is this?",
    "options": [
      "Recovery objective",
      "Leading indicator",
      "Loss estimate",
      "Lagging indicator"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A recovery objective (RTO/RPO) sets restoration targets rather than warning of future compromise.\nB. Correct: A leading indicator warns of growing exposure before an incident or breach occurs.\nC. Incorrect: A loss estimate quantifies potential financial damage rather than categorizing an early-warning indicator.\nD. Incorrect: A lagging indicator measures events or losses after they have already happened.",
    "short_explanation_en": "A leading indicator warns of growing exposure before an incident or breach occurs.",
    "question_th": "ทีมติดตามแพตช์วิกฤตที่เลยกำหนดเพื่อเตือนความเสี่ยงในอนาคต เป็นตัวชี้วัดชนิดใด",
    "options_th": [
      "เป้าหมายกู้คืน",
      "ตัวชี้วัดนำ",
      "ประมาณการความเสียหาย",
      "ตัวชี้วัดตาม"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับการเตือน\nB. ถูก: เตือนก่อนผลเสียเกิด\nC. ผิด: ไม่ได้คำนวณมูลค่าความเสียหาย\nD. ผิด: วัดผลที่เกิดแล้ว",
    "explanation_detail": {
      "correct": {
        "en": "A leading indicator warns of growing exposure before an incident or breach occurs.",
        "th": "เตือนก่อนผลเสียเกิด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A recovery objective (RTO/RPO) sets restoration targets rather than warning of future compromise.",
          "text_th": "ไม่เกี่ยวกับการเตือน"
        },
        {
          "letter": "C",
          "text_en": "A loss estimate quantifies potential financial damage rather than categorizing an early-warning indicator.",
          "text_th": "ไม่ได้คำนวณมูลค่าความเสียหาย"
        },
        {
          "letter": "D",
          "text_en": "A lagging indicator measures events or losses after they have already happened.",
          "text_th": "วัดผลที่เกิดแล้ว"
        }
      ],
      "exam_tip": {
        "en": "Early warnings of future compromise are leading indicators.",
        "th": "จับคำว่า early warning แล้วเชื่อมกับหลักการ: เตือนก่อนผลเสียเกิด"
      }
    },
    "vocabulary": [
      {
        "en": "early warning",
        "th": "สัญญาณเตือนล่วงหน้า"
      }
    ]
  },
  {
    "id": 1759,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An asset is worth $50,000 and a single incident destroys 20% of its value. What is SLE?",
    "options": [
      "$50,000",
      "$10,000",
      "$25,000",
      "$2,000"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: $50,000 is the full Asset Value (AV), not the Single Loss Expectancy for a 20% exposure.\nB. Correct: SLE = Asset Value × Exposure Factor = $50,000 × 0.20 = $10,000.\nC. Incorrect: $25,000 corresponds to a 50% exposure factor rather than 20%.\nD. Incorrect: $2,000 does not match $50,000 × 20%.",
    "short_explanation_en": "SLE = Asset Value × Exposure Factor = $50,000 × 0.20 = $10,000.",
    "question_th": "สินทรัพย์มูลค่า 50,000 ดอลลาร์ เหตุการณ์หนึ่งทำให้เสียหาย 20% ค่า SLE เท่าไร",
    "options_th": [
      "50,000 ดอลลาร์",
      "10,000 ดอลลาร์",
      "25,000 ดอลลาร์",
      "2,000 ดอลลาร์"
    ],
    "explanation_th": "A. ผิด: เป็นมูลค่าสินทรัพย์ทั้งหมด\nB. ถูก: 50000 คูณ 0.2\nC. ผิด: เท่ากับครึ่งหนึ่งไม่ใช่ 20%\nD. ผิด: ไม่ตรงผลคำนวณ",
    "explanation_detail": {
      "correct": {
        "en": "SLE = Asset Value × Exposure Factor = $50,000 × 0.20 = $10,000.",
        "th": "50000 คูณ 0.2"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "$50,000 is the full Asset Value (AV), not the Single Loss Expectancy for a 20% exposure.",
          "text_th": "เป็นมูลค่าสินทรัพย์ทั้งหมด"
        },
        {
          "letter": "C",
          "text_en": "$25,000 corresponds to a 50% exposure factor rather than 20%.",
          "text_th": "เท่ากับครึ่งหนึ่งไม่ใช่ 20%"
        },
        {
          "letter": "D",
          "text_en": "$2,000 does not match $50,000 × 20%.",
          "text_th": "ไม่ตรงผลคำนวณ"
        }
      ],
      "exam_tip": {
        "en": "Use SLE = Asset Value (AV) × Exposure Factor (EF).",
        "th": "SLE = AV × EF"
      }
    },
    "vocabulary": [
      {
        "en": "single loss",
        "th": "ความเสียหายต่อครั้ง"
      }
    ]
  },
  {
    "id": 1806,
    "dom": 2,
    "difficulty": "easy",
    "question": "A company stops offering a service because its risks cannot be tolerated. Which treatment is used?",
    "options": [
      "Mitigate",
      "Accept",
      "Avoid",
      "Transfer"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Mitigation lowers risk while continuing the activity, rather than discontinuing the service.\nB. Incorrect: Acceptance retains the risk and keeps operating.\nC. Correct: Avoidance eliminates the risk by discontinuing the service or activity.\nD. Incorrect: Transfer shifts financial impact to another party rather than stopping the service.",
    "short_explanation_en": "Avoidance eliminates the risk by discontinuing the service or activity.",
    "question_th": "บริษัทยุติบริการเพราะไม่สามารถยอมรับความเสี่ยงได้ ใช้วิธีจัดการใด",
    "options_th": [
      "ลด",
      "ยอมรับ",
      "หลีกเลี่ยง",
      "ถ่ายโอน"
    ],
    "explanation_th": "A. ผิด: ไม่ได้เพียงลดความเสี่ยงแต่ยุติกิจกรรม\nB. ผิด: ไม่ได้ดำเนินกิจกรรมต่อ\nC. ถูก: ยุติกิจกรรมที่ก่อความเสี่ยง\nD. ผิด: ไม่ได้ส่งภาระให้บุคคลอื่น",
    "explanation_detail": {
      "correct": {
        "en": "Avoidance eliminates the risk by discontinuing the service or activity.",
        "th": "ยุติกิจกรรมที่ก่อความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Mitigation lowers risk while continuing the activity, rather than discontinuing the service.",
          "text_th": "ไม่ได้เพียงลดความเสี่ยงแต่ยุติกิจกรรม"
        },
        {
          "letter": "B",
          "text_en": "Acceptance retains the risk and keeps operating.",
          "text_th": "ไม่ได้ดำเนินกิจกรรมต่อ"
        },
        {
          "letter": "D",
          "text_en": "Transfer shifts financial impact to another party rather than stopping the service.",
          "text_th": "ไม่ได้ส่งภาระให้บุคคลอื่น"
        }
      ],
      "exam_tip": {
        "en": "Discontinuing an unacceptable risky service is risk avoidance.",
        "th": "หยุดกิจกรรมคือ avoid"
      }
    },
    "vocabulary": [
      {
        "en": "tolerate",
        "th": "ยอมรับได้"
      }
    ]
  },
  {
    "id": 626,
    "dom": 2,
    "question": "After an employee opens an attachment, an AI-assisted monitoring tool displays a suspected ransomware alert. The playbook directs employees to contact the incident helpdesk immediately. What should the employee do FIRST?",
    "options": [
      "Try an online decryption utility before contacting support",
      "Contact the sender to confirm whether payment is necessary",
      "Restart the computer to check whether the message returns",
      "Contact the designated incident helpdesk and follow the playbook"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Prompt reporting follows the stated procedure and enables coordinated assessment. An AI alert alone does not prove an incident.\n\nA: Unapproved tools can alter evidence or add risk and conflict with the stated playbook.\nB: The sender is not a trusted incident-response channel.\nC: Uninstructed restarting can change system state and does not follow the required reporting step.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Prompt reporting follows the stated procedure and enables coordinated assessment. An AI alert alone does not prove an incident.",
    "question_th": "หลังพนักงานเปิดไฟล์แนบ เครื่องมือเฝ้าระวังที่ใช้ AI แจ้งเตือนว่าสงสัย Ransomware คู่มือกำหนดให้พนักงานติดต่อ Helpdesk รับเหตุทันที พนักงานควรทำอะไรเป็นอันดับแรก?",
    "options_th": [
      "ลองเครื่องมือถอดรหัสออนไลน์ก่อนติดต่อฝ่ายสนับสนุน",
      "ติดต่อผู้ส่งเพื่อยืนยันว่าต้องจ่ายหรือไม่",
      "รีสตาร์ตเครื่องเพื่อดูว่าข้อความกลับมาหรือไม่",
      "ติดต่อ Helpdesk รับเหตุที่กำหนดและทำตามคู่มือ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การรายงานทันทีทำตามขั้นตอนที่ระบุและช่วยประเมินร่วมกัน การแจ้งเตือนจาก AI เพียงอย่างเดียวไม่พิสูจน์ว่าเกิดเหตุแล้ว\n\nA: เครื่องมือที่ไม่อนุมัติอาจเปลี่ยนหลักฐานหรือเพิ่มความเสี่ยง และขัดกับคู่มือที่กำหนด\nB: ผู้ส่งไม่ใช่ช่องทางตอบสนองเหตุที่เชื่อถือได้\nC: การรีสตาร์ตเองอาจเปลี่ยนสถานะระบบและไม่ทำตามขั้นรายงานที่กำหนด\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Prompt reporting follows the stated procedure and enables coordinated assessment. An AI alert alone does not prove an incident.",
        "th": "การรายงานทันทีทำตามขั้นตอนที่ระบุและช่วยประเมินร่วมกัน การแจ้งเตือนจาก AI เพียงอย่างเดียวไม่พิสูจน์ว่าเกิดเหตุแล้ว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Unapproved tools can alter evidence or add risk and conflict with the stated playbook.",
          "text_th": "เครื่องมือที่ไม่อนุมัติอาจเปลี่ยนหลักฐานหรือเพิ่มความเสี่ยง และขัดกับคู่มือที่กำหนด"
        },
        {
          "letter": "B",
          "text_en": "The sender is not a trusted incident-response channel.",
          "text_th": "ผู้ส่งไม่ใช่ช่องทางตอบสนองเหตุที่เชื่อถือได้"
        },
        {
          "letter": "C",
          "text_en": "Uninstructed restarting can change system state and does not follow the required reporting step.",
          "text_th": "การรีสตาร์ตเองอาจเปลี่ยนสถานะระบบและไม่ทำตามขั้นรายงานที่กำหนด"
        }
      ],
      "exam_tip": {
        "en": "For FIRST questions, use the stated procedure rather than inventing a universal response order.",
        "th": "คำถาม FIRST ให้ใช้ขั้นตอนที่ระบุ ไม่สมมติว่าทุกองค์กรมีลำดับตอบสนองเหมือนกัน"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1799,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A supplier has a vulnerability that may expose customer records. The company installs a compensating control to reduce the likelihood of exposure. Which treatment is this?",
    "options": [
      "Avoidance",
      "Mitigation",
      "Transfer",
      "Acceptance"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Avoidance would stop using the supplier or service altogether.\nB. Correct: Mitigation applies controls—such as a compensating control—to reduce the likelihood or impact of a risk.\nC. Incorrect: Transfer shifts financial consequences to a third party rather than lowering likelihood directly.\nD. Incorrect: Acceptance leaves the risk untreated without implementing a new reducing control.",
    "short_explanation_en": "Mitigation applies controls—such as a compensating control—to reduce the likelihood or impact of a risk.",
    "question_th": "ผู้ขายมีช่องโหว่ที่อาจเปิดเผยข้อมูลลูกค้า บริษัทใช้มาตรการชดเชยเพื่อลดโอกาสเปิดเผย เป็นการจัดการแบบใด",
    "options_th": [
      "การหลีกเลี่ยง",
      "การลดความเสี่ยง",
      "การถ่ายโอน",
      "การยอมรับ"
    ],
    "explanation_th": "A. ผิด: ไม่ได้ยุติกิจกรรม\nB. ถูก: ลดโอกาสเกิดผลเสีย\nC. ผิด: ไม่ได้โอนภาระความเสียหาย\nD. ผิด: มีการใช้มาตรการลดความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Mitigation applies controls—such as a compensating control—to reduce the likelihood or impact of a risk.",
        "th": "ลดโอกาสเกิดผลเสีย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Avoidance would stop using the supplier or service altogether.",
          "text_th": "ไม่ได้ยุติกิจกรรม"
        },
        {
          "letter": "C",
          "text_en": "Transfer shifts financial consequences to a third party rather than lowering likelihood directly.",
          "text_th": "ไม่ได้โอนภาระความเสียหาย"
        },
        {
          "letter": "D",
          "text_en": "Acceptance leaves the risk untreated without implementing a new reducing control.",
          "text_th": "มีการใช้มาตรการลดความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Implementing a control to lower likelihood or impact is risk mitigation.",
        "th": "ลด likelihood หรือ impact คือ mitigate"
      }
    },
    "vocabulary": [
      {
        "en": "compensating",
        "th": "ชดเชย"
      }
    ]
  },
  {
    "id": 1851,
    "dom": 2,
    "difficulty": "easy",
    "question": "A manager compares monthly patch results with a 95% target. Which report fits?",
    "options": [
      "Asset inventory",
      "Scorecard",
      "Live alert dashboard",
      "Incident ticket"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An asset inventory lists assets rather than comparing patching results to a target.\nB. Correct: A scorecard tracks periodic performance metrics against an explicit target such as 95%.\nC. Incorrect: A live alert dashboard focuses on real-time operational events rather than monthly target scoring.\nD. Incorrect: An incident ticket tracks a single security incident.",
    "short_explanation_en": "A scorecard tracks periodic performance metrics against an explicit target such as 95%.",
    "question_th": "ผู้จัดการเทียบผลแพตช์รายเดือนกับเป้าหมาย 95% รายงานใดเหมาะสม",
    "options_th": [
      "ทะเบียนสินทรัพย์",
      "ตารางคะแนน",
      "แดชบอร์ดแจ้งเตือนสด",
      "ใบงานเหตุการณ์"
    ],
    "explanation_th": "A. ผิด: บันทึกสินทรัพย์\nB. ถูก: เทียบผลงานกับเป้าหมาย\nC. ผิด: เน้นสถานะทันที\nD. ผิด: ติดตามเหตุรายกรณี",
    "explanation_detail": {
      "correct": {
        "en": "A scorecard tracks periodic performance metrics against an explicit target such as 95%.",
        "th": "เทียบผลงานกับเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An asset inventory lists assets rather than comparing patching results to a target.",
          "text_th": "บันทึกสินทรัพย์"
        },
        {
          "letter": "C",
          "text_en": "A live alert dashboard focuses on real-time operational events rather than monthly target scoring.",
          "text_th": "เน้นสถานะทันที"
        },
        {
          "letter": "D",
          "text_en": "An incident ticket tracks a single security incident.",
          "text_th": "ติดตามเหตุรายกรณี"
        }
      ],
      "exam_tip": {
        "en": "Comparing periodic results against a target maps to a scorecard.",
        "th": "จับคำว่า target แล้วเชื่อมกับหลักการ: เทียบผลงานกับเป้าหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "target",
        "th": "เป้าหมาย"
      }
    ]
  },
  {
    "id": 1854,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An AI tool produces a confident but invented citation. Which risk is illustrated?",
    "options": [
      "Data drift",
      "Hallucination",
      "Shadow AI",
      "Model theft"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Data drift refers to changes in input data distributions over time rather than inventing citations.\nB. Correct: Hallucination occurs when an AI system generates confident yet fabricated outputs such as nonexistent citations.\nC. Incorrect: Shadow AI refers to unapproved AI tool usage, which is not stated here.\nD. Incorrect: Model theft involves unauthorized extraction of a model.",
    "short_explanation_en": "Hallucination occurs when an AI system generates confident yet fabricated outputs such as nonexistent citations.",
    "question_th": "เครื่องมือ AI สร้างแหล่งอ้างอิงที่แต่งขึ้นอย่างมั่นใจ แสดงความเสี่ยงใด",
    "options_th": [
      "การกระจายข้อมูลเปลี่ยน",
      "การสร้างข้อมูลไม่จริง",
      "AI นอกการอนุมัติ",
      "ขโมยโมเดล"
    ],
    "explanation_th": "A. ผิด: ไม่ได้ระบุการเปลี่ยนข้อมูล\nB. ถูก: ผลลัพธ์ดูน่าเชื่อแต่ไม่ถูกต้อง\nC. ผิด: ไม่ได้ระบุสถานะอนุมัติ\nD. ผิด: ไม่ได้ขโมย",
    "explanation_detail": {
      "correct": {
        "en": "Hallucination occurs when an AI system generates confident yet fabricated outputs such as nonexistent citations.",
        "th": "ผลลัพธ์ดูน่าเชื่อแต่ไม่ถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Data drift refers to changes in input data distributions over time rather than inventing citations.",
          "text_th": "ไม่ได้ระบุการเปลี่ยนข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "Shadow AI refers to unapproved AI tool usage, which is not stated here.",
          "text_th": "ไม่ได้ระบุสถานะอนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "Model theft involves unauthorized extraction of a model.",
          "text_th": "ไม่ได้ขโมย"
        }
      ],
      "exam_tip": {
        "en": "Confident but fabricated AI content (such as fake citations) is hallucination.",
        "th": "จับคำว่า invented citation แล้วเชื่อมกับหลักการ: ผลลัพธ์ดูน่าเชื่อแต่ไม่ถูกต้อง"
      }
    },
    "vocabulary": [
      {
        "en": "invented citation",
        "th": "แหล่งอ้างอิงที่แต่งขึ้น"
      }
    ]
  },
  {
    "id": 627,
    "dom": 2,
    "question": "A board report shows only the number of firewall connections blocked. What is the PRIMARY limitation of using this count alone to judge the security program’s effectiveness?",
    "options": [
      "The count cannot be compared with earlier months",
      "The count measures response speed rather than preventive activity",
      "It lacks context about threats, exposure, and business outcomes",
      "It belongs in a scorecard rather than a dashboard"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. A raw activity count needs context and related evidence before it can support an effectiveness judgment.\n\nA: Comparable definitions may permit trend analysis, but that alone does not establish control effectiveness.\nB: A connection count has no time-to-response interval.\nD: Changing the display format does not supply the missing interpretation and context.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "A raw activity count needs context and related evidence before it can support an effectiveness judgment.",
    "question_th": "รายงานคณะกรรมการแสดงเฉพาะจำนวนการเชื่อมต่อที่ Firewall บล็อก ข้อจำกัดหลักของการใช้จำนวนนี้อย่างเดียวตัดสินประสิทธิผลของโครงการความปลอดภัยคืออะไร?",
    "options_th": [
      "จำนวนนี้เปรียบเทียบกับเดือนก่อนไม่ได้",
      "จำนวนนี้วัดความเร็วตอบสนองแทนกิจกรรมป้องกัน",
      "ขาดบริบทภัย การเปิดรับความเสี่ยง และผลลัพธ์ธุรกิจ",
      "ควรอยู่ใน Scorecard แทน Dashboard"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: จำนวนกิจกรรมดิบต้องมีบริบทและหลักฐานประกอบก่อนใช้ตัดสินประสิทธิผล\n\nA: นิยามที่เทียบกันได้อาจใช้ดูแนวโน้ม แต่ยังไม่ยืนยันประสิทธิผลของ Controls เพียงอย่างเดียว\nB: จำนวนการเชื่อมต่อไม่มีช่วงเวลาที่ใช้วัดความเร็วตอบสนอง\nD: เปลี่ยนรูปแบบแสดงผลไม่ได้เพิ่มบริบทและการตีความที่ขาดไป\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "A raw activity count needs context and related evidence before it can support an effectiveness judgment.",
        "th": "จำนวนกิจกรรมดิบต้องมีบริบทและหลักฐานประกอบก่อนใช้ตัดสินประสิทธิผล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Comparable definitions may permit trend analysis, but that alone does not establish control effectiveness.",
          "text_th": "นิยามที่เทียบกันได้อาจใช้ดูแนวโน้ม แต่ยังไม่ยืนยันประสิทธิผลของ Controls เพียงอย่างเดียว"
        },
        {
          "letter": "B",
          "text_en": "A connection count has no time-to-response interval.",
          "text_th": "จำนวนการเชื่อมต่อไม่มีช่วงเวลาที่ใช้วัดความเร็วตอบสนอง"
        },
        {
          "letter": "D",
          "text_en": "Changing the display format does not supply the missing interpretation and context.",
          "text_th": "เปลี่ยนรูปแบบแสดงผลไม่ได้เพิ่มบริบทและการตีความที่ขาดไป"
        }
      ],
      "exam_tip": {
        "en": "A large activity count is not automatically a good or bad security outcome.",
        "th": "จำนวนกิจกรรมมากไม่ได้หมายถึงผลความปลอดภัยดีหรือไม่ดีโดยอัตโนมัติ"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1760,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Residual risk is below the threshold, but policy requires owner approval. What should happen next?",
    "options": [
      "Remove all existing controls",
      "Close the record immediately",
      "Delegate acceptance to any employee",
      "Document the risk and obtain approval"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Removing existing controls would raise risk back toward its inherent level.\nB. Incorrect: Closing the record immediately violates the policy requirement for owner approval.\nC. Incorrect: Delegating risk acceptance to any employee violates governance accountability and assigned authority.\nD. Correct: The risk should be documented and submitted to the designated risk owner for formal approval per policy.",
    "short_explanation_en": "The risk should be documented and submitted to the designated risk owner for formal approval per policy.",
    "question_th": "ความเสี่ยงคงเหลือต่ำกว่าเกณฑ์แต่นโยบายกำหนดให้เจ้าของอนุมัติ ควรทำอะไรต่อ",
    "options_th": [
      "ยกเลิกมาตรการทั้งหมด",
      "ปิดรายการทันที",
      "ให้พนักงานคนใดก็ได้ยอมรับ",
      "บันทึกความเสี่ยงและขออนุมัติ"
    ],
    "explanation_th": "A. ผิด: เพิ่มความเสี่ยง\nB. ผิด: ข้ามการอนุมัติ\nC. ผิด: ไม่ตรงอำนาจอนุมัติ\nD. ถูก: ตรงตามนโยบาย",
    "explanation_detail": {
      "correct": {
        "en": "The risk should be documented and submitted to the designated risk owner for formal approval per policy.",
        "th": "ตรงตามนโยบาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing existing controls would raise risk back toward its inherent level.",
          "text_th": "เพิ่มความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Closing the record immediately violates the policy requirement for owner approval.",
          "text_th": "ข้ามการอนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "Delegating risk acceptance to any employee violates governance accountability and assigned authority.",
          "text_th": "ไม่ตรงอำนาจอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Being below a numeric threshold does not allow skipping required policy approval.",
        "th": "ต่ำกว่าเกณฑ์ไม่แปลว่าข้ามนโยบาย"
      }
    },
    "vocabulary": [
      {
        "en": "threshold",
        "th": "ค่าเกณฑ์"
      }
    ]
  },
  {
    "id": 1748,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which term describes the maximum disruption a business can tolerate?",
    "options": [
      "MTD",
      "MTTD",
      "RPO",
      "ARO"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Maximum Tolerable Downtime (MTD) defines the longest period a business process can be disrupted before severe harm occurs.\nB. Incorrect: MTTD measures the average time needed to detect an incident, not business downtime tolerance.\nC. Incorrect: RPO defines the maximum acceptable amount of data loss measured in time, not total downtime.\nD. Incorrect: ARO represents the expected annual frequency of a threat event in risk analysis.",
    "short_explanation_en": "Maximum Tolerable Downtime (MTD) defines the longest period a business process can be disrupted before severe harm occurs.",
    "question_th": "คำใดหมายถึงเวลาหยุดชะงักสูงสุดที่ธุรกิจยอมรับได้",
    "options_th": [
      "เวลาหยุดสูงสุดที่ยอมรับได้",
      "เวลาเฉลี่ยตรวจจับ",
      "เป้าหมายจุดกู้คืน",
      "อัตราเกิดรายปี"
    ],
    "explanation_th": "A. ถูก: ตรงกับขีดจำกัดธุรกิจ\nB. ผิด: วัดการตรวจจับ\nC. ผิด: วัดข้อมูลที่ยอมสูญเสีย\nD. ผิด: วัดความถี่",
    "explanation_detail": {
      "correct": {
        "en": "Maximum Tolerable Downtime (MTD) defines the longest period a business process can be disrupted before severe harm occurs.",
        "th": "ตรงกับขีดจำกัดธุรกิจ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "MTTD measures the average time needed to detect an incident, not business downtime tolerance.",
          "text_th": "วัดการตรวจจับ"
        },
        {
          "letter": "C",
          "text_en": "RPO defines the maximum acceptable amount of data loss measured in time, not total downtime.",
          "text_th": "วัดข้อมูลที่ยอมสูญเสีย"
        },
        {
          "letter": "D",
          "text_en": "ARO represents the expected annual frequency of a threat event in risk analysis.",
          "text_th": "วัดความถี่"
        }
      ],
      "exam_tip": {
        "en": "Maximum tolerable disruption time is MTD (Maximum Tolerable Downtime).",
        "th": "Maximum downtime = MTD"
      }
    },
    "vocabulary": [
      {
        "en": "tolerate",
        "th": "ยอมรับได้"
      }
    ]
  },
  {
    "id": 1800,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An AI fraud detector begins missing suspicious transactions. Manual review is available. What should the team do first to maintain safe operations while investigating?",
    "options": [
      "Ignore the change until next quarter",
      "Retrain immediately on unverified data",
      "Remove all transaction logs",
      "Activate manual review for affected decisions"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Ignoring missed fraudulent transactions allows ongoing financial and security losses.\nB. Incorrect: Retraining immediately on unverified data can corrupt the model further.\nC. Incorrect: Deleting transaction logs destroys essential audit and forensic evidence.\nD. Correct: Activating manual review for affected decisions maintains safe operations while the team investigates the root cause.",
    "short_explanation_en": "Activating manual review for affected decisions maintains safe operations while the team investigates the root cause.",
    "question_th": "AI ตรวจทุจริตเริ่มพลาดธุรกรรมน่าสงสัย มีการตรวจด้วยคน ทีมควรทำอะไรก่อนเพื่อให้ดำเนินงานปลอดภัยระหว่างตรวจสอบ",
    "options_th": [
      "เพิกเฉยจนไตรมาสหน้า",
      "ฝึกใหม่ทันทีด้วยข้อมูลไม่ตรวจสอบ",
      "ลบล็อกธุรกรรมทั้งหมด",
      "เปิดใช้การตรวจด้วยคนสำหรับการตัดสินใจที่ได้รับผล"
    ],
    "explanation_th": "A. ผิด: ปล่อยความเสี่ยงต่อเนื่อง\nB. ผิด: อาจเพิ่มปัญหา\nC. ผิด: ทำลายหลักฐาน\nD. ถูก: ลดความเสี่ยงระหว่างหาสาเหตุ",
    "explanation_detail": {
      "correct": {
        "en": "Activating manual review for affected decisions maintains safe operations while the team investigates the root cause.",
        "th": "ลดความเสี่ยงระหว่างหาสาเหตุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Ignoring missed fraudulent transactions allows ongoing financial and security losses.",
          "text_th": "ปล่อยความเสี่ยงต่อเนื่อง"
        },
        {
          "letter": "B",
          "text_en": "Retraining immediately on unverified data can corrupt the model further.",
          "text_th": "อาจเพิ่มปัญหา"
        },
        {
          "letter": "C",
          "text_en": "Deleting transaction logs destroys essential audit and forensic evidence.",
          "text_th": "ทำลายหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Activate safe fallback procedures immediately when automated AI controls degrade.",
        "th": "Fallback ก่อนเมื่อผลลัพธ์ไม่ปลอดภัย"
      }
    },
    "vocabulary": [
      {
        "en": "affected",
        "th": "ได้รับผลกระทบ"
      }
    ]
  },
  {
    "id": 628,
    "dom": 2,
    "question": "An attack begins at 08:00, an alert detects it at 10:00, triage ends at 10:45, and containment occurs at 11:30. Define time to detect as attack start to detection. Which interval is correct?",
    "options": [
      "3.5 hours, from 08:00 to 11:30",
      "2 hours, from 08:00 to 10:00",
      "45 minutes, from 10:00 to 10:45",
      "1.5 hours, from 10:00 to 11:30"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The specified detection interval runs from attack start at 08:00 to detection at 10:00.\n\nA: That interval includes containment after detection.\nC: That measures post-detection triage rather than attack-to-detection time.\nD: That measures detection to containment rather than time to detect.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "The specified detection interval runs from attack start at 08:00 to detection at 10:00.",
    "question_th": "การโจมตีเริ่ม 08:00 แจ้งเตือนตรวจพบ 10:00 คัดกรองเสร็จ 10:45 และจำกัดเหตุ 11:30 กำหนด Time to detect ว่าเริ่มโจมตีจนตรวจพบ ช่วงเวลาใดถูกต้อง?",
    "options_th": [
      "3 ชั่วโมงครึ่ง จาก 08:00 ถึง 11:30",
      "2 ชั่วโมง จาก 08:00 ถึง 10:00",
      "45 นาที จาก 10:00 ถึง 10:45",
      "1 ชั่วโมงครึ่ง จาก 10:00 ถึง 11:30"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ช่วงตรวจพบตามนิยามเริ่มโจมตี 08:00 จนตรวจพบ 10:00\n\nA: ช่วงนี้รวมการจำกัดเหตุหลังจากตรวจพบแล้ว\nC: ช่วงนี้วัดการคัดกรองหลังตรวจพบ ไม่ใช่เริ่มโจมตีจนตรวจพบ\nD: ช่วงนี้วัดตรวจพบจนจำกัดเหตุ ไม่ใช่เวลาจนตรวจพบ\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "The specified detection interval runs from attack start at 08:00 to detection at 10:00.",
        "th": "ช่วงตรวจพบตามนิยามเริ่มโจมตี 08:00 จนตรวจพบ 10:00"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "That interval includes containment after detection.",
          "text_th": "ช่วงนี้รวมการจำกัดเหตุหลังจากตรวจพบแล้ว"
        },
        {
          "letter": "C",
          "text_en": "That measures post-detection triage rather than attack-to-detection time.",
          "text_th": "ช่วงนี้วัดการคัดกรองหลังตรวจพบ ไม่ใช่เริ่มโจมตีจนตรวจพบ"
        },
        {
          "letter": "D",
          "text_en": "That measures detection to containment rather than time to detect.",
          "text_th": "ช่วงนี้วัดตรวจพบจนจำกัดเหตุ ไม่ใช่เวลาจนตรวจพบ"
        }
      ],
      "exam_tip": {
        "en": "A single incident gives a detection duration; MTTD averages comparable incident durations.",
        "th": "เหตุเดียวให้ระยะเวลาตรวจพบ ส่วน MTTD เฉลี่ยระยะเวลาจากเหตุที่เทียบกันได้"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1807,
    "dom": 2,
    "difficulty": "easy",
    "question": "An auditor asks who owns an unresolved risk and when its treatment is due. Where should this information be recorded?",
    "options": [
      "Network diagram",
      "Risk register",
      "Incident alert queue",
      "Password vault"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A network diagram shows technical architecture, not risk ownership or remediation due dates.\nB. Correct: A risk register records identified risks, assigned risk owners, treatment plans, and due dates.\nC. Incorrect: An incident alert queue manages active security alerts rather than long-term risk tracking.\nD. Incorrect: A password vault stores credentials rather than governance risk records.",
    "short_explanation_en": "A risk register records identified risks, assigned risk owners, treatment plans, and due dates.",
    "question_th": "ผู้ตรวจสอบถามว่าใครรับผิดชอบความเสี่ยงที่ยังไม่แก้และครบกำหนดเมื่อไร ควรบันทึกที่ใด",
    "options_th": [
      "แผนผังเครือข่าย",
      "ทะเบียนความเสี่ยง",
      "คิวแจ้งเตือนเหตุ",
      "คลังรหัสผ่าน"
    ],
    "explanation_th": "A. ผิด: แสดงโครงสร้างระบบ\nB. ถูก: บันทึกเจ้าของและแผนจัดการ\nC. ผิด: ใช้จัดการแจ้งเตือน\nD. ผิด: เก็บข้อมูลรับรอง",
    "explanation_detail": {
      "correct": {
        "en": "A risk register records identified risks, assigned risk owners, treatment plans, and due dates.",
        "th": "บันทึกเจ้าของและแผนจัดการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A network diagram shows technical architecture, not risk ownership or remediation due dates.",
          "text_th": "แสดงโครงสร้างระบบ"
        },
        {
          "letter": "C",
          "text_en": "An incident alert queue manages active security alerts rather than long-term risk tracking.",
          "text_th": "ใช้จัดการแจ้งเตือน"
        },
        {
          "letter": "D",
          "text_en": "A password vault stores credentials rather than governance risk records.",
          "text_th": "เก็บข้อมูลรับรอง"
        }
      ],
      "exam_tip": {
        "en": "Track risk owners, treatment plans, and due dates in the risk register.",
        "th": "Risk owner และ due date อยู่ใน register"
      }
    },
    "vocabulary": [
      {
        "en": "due",
        "th": "ครบกำหนด"
      }
    ]
  },
  {
    "id": 1856,
    "dom": 2,
    "difficulty": "medium",
    "question": "A policy requires secure passwords. The organization needs mandatory minimum length and approved authentication methods. Which document should specify these requirements?",
    "options": [
      "Standard",
      "Risk register",
      "Guideline",
      "Procedure"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A standard specifies mandatory, measurable requirements such as minimum password length and approved authentication methods.\nB. Incorrect: A risk register tracks identified risks and owners rather than mandatory technical rules.\nC. Incorrect: A guideline offers optional recommendations rather than mandatory minimums.\nD. Incorrect: A procedure explains step-by-step execution rather than defining baseline mandatory rules.",
    "short_explanation_en": "A standard specifies mandatory, measurable requirements such as minimum password length and approved authentication methods.",
    "question_th": "นโยบายกำหนดให้ใช้รหัสผ่านปลอดภัย องค์กรต้องระบุความยาวขั้นต่ำและวิธียืนยันตัวตนที่บังคับใช้ เอกสารใดเหมาะสม",
    "options_th": [
      "มาตรฐาน",
      "ทะเบียนความเสี่ยง",
      "แนวทาง",
      "ขั้นตอน"
    ],
    "explanation_th": "A. ถูก: ระบุข้อกำหนดที่ต้องปฏิบัติ\nB. ผิด: บันทึกความเสี่ยง\nC. ผิด: เป็นคำแนะนำ\nD. ผิด: อธิบายวิธีปฏิบัติเป็นลำดับ",
    "explanation_detail": {
      "correct": {
        "en": "A standard specifies mandatory, measurable requirements such as minimum password length and approved authentication methods.",
        "th": "ระบุข้อกำหนดที่ต้องปฏิบัติ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A risk register tracks identified risks and owners rather than mandatory technical rules.",
          "text_th": "บันทึกความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "A guideline offers optional recommendations rather than mandatory minimums.",
          "text_th": "เป็นคำแนะนำ"
        },
        {
          "letter": "D",
          "text_en": "A procedure explains step-by-step execution rather than defining baseline mandatory rules.",
          "text_th": "อธิบายวิธีปฏิบัติเป็นลำดับ"
        }
      ],
      "exam_tip": {
        "en": "Mandatory minimum requirements belong in a standard.",
        "th": "จับคำว่า mandatory minimum แล้วเชื่อมกับหลักการ: ระบุข้อกำหนดที่ต้องปฏิบัติ"
      }
    },
    "vocabulary": [
      {
        "en": "mandatory minimum",
        "th": "ขั้นต่ำที่บังคับ"
      }
    ]
  },
  {
    "id": 1853,
    "dom": 2,
    "difficulty": "easy",
    "question": "An attack begins at 09:00 and is detected at 09:20. What is the detection time for this incident?",
    "options": [
      "60 minutes",
      "40 minutes",
      "20 minutes",
      "9 minutes"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: 60 minutes does not match the elapsed time between 09:00 and 09:20.\nB. Incorrect: 40 minutes overstates the time from 09:00 to 09:20.\nC. Correct: Detection time from 09:00 to 09:20 is 20 minutes.\nD. Incorrect: 9 minutes does not equal 09:20 minus 09:00.",
    "short_explanation_en": "Detection time from 09:00 to 09:20 is 20 minutes.",
    "question_th": "การโจมตีเริ่ม 09:00 ตรวจพบ 09:20 ใช้เวลาตรวจพบเท่าไร",
    "options_th": [
      "60 นาที",
      "40 นาที",
      "20 นาที",
      "9 นาที"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่ผลต่างจริง\nB. ผิด: มากกว่าผลต่างจริง\nC. ถูก: 09:20 ลบ 09:00\nD. ผิด: ไม่ใช่ผลต่างเวลา",
    "explanation_detail": {
      "correct": {
        "en": "Detection time from 09:00 to 09:20 is 20 minutes.",
        "th": "09:20 ลบ 09:00"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "60 minutes does not match the elapsed time between 09:00 and 09:20.",
          "text_th": "ไม่ใช่ผลต่างจริง"
        },
        {
          "letter": "B",
          "text_en": "40 minutes overstates the time from 09:00 to 09:20.",
          "text_th": "มากกว่าผลต่างจริง"
        },
        {
          "letter": "D",
          "text_en": "9 minutes does not equal 09:20 minus 09:00.",
          "text_th": "ไม่ใช่ผลต่างเวลา"
        }
      ],
      "exam_tip": {
        "en": "Detection time = detection timestamp minus attack start timestamp.",
        "th": "จับคำว่า detected แล้วเชื่อมกับหลักการ: 09:20 ลบ 09:00"
      }
    },
    "vocabulary": [
      {
        "en": "detected",
        "th": "ตรวจพบ"
      }
    ]
  },
  {
    "id": 629,
    "dom": 2,
    "question": "Two teams report “MTTR.” One measures alert-to-containment; the other measures alert-to-full-restoration. Before comparing their performance, what MUST the analyst establish for a valid comparison?",
    "options": [
      "A common metric definition, start and end events, and comparable incident scope",
      "A shared chart scale while retaining each team’s definition",
      "An average of the two reported MTTR values",
      "The same target value for both teams before changing definitions"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The acronym alone is ambiguous; comparable boundaries and incident scope are needed before comparing averages.\n\nB: A common display scale does not reconcile different measured events.\nC: Averaging incompatible durations hides rather than fixes the definition mismatch.\nD: An identical target does not make different response and restoration intervals comparable.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "The acronym alone is ambiguous; comparable boundaries and incident scope are needed before comparing averages.",
    "question_th": "สองทีมรายงาน “MTTR” ทีมหนึ่งวัดตั้งแต่แจ้งเตือนจนจำกัดเหตุ อีกทีมวัดจนฟื้นบริการครบ ก่อนเปรียบเทียบผลงาน นักวิเคราะห์ต้องกำหนดอะไรเพื่อให้เปรียบเทียบได้อย่างถูกต้อง?",
    "options_th": [
      "นิยามตัวชี้วัด จุดเริ่ม จุดจบเดียวกัน และขอบเขตเหตุที่เทียบกันได้",
      "สเกลกราฟเดียวกันโดยคงนิยามของแต่ละทีม",
      "ค่าเฉลี่ยของ MTTR ที่ทั้งสองทีมรายงาน",
      "ค่าเป้าหมายเดียวกันสำหรับทั้งสองทีมก่อนปรับนิยาม"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: ตัวย่ออย่างเดียวกำกวม ต้องมีขอบเขตเวลาตรงกันและเหตุที่เทียบกันได้ก่อนเปรียบเทียบค่าเฉลี่ย\n\nB: สเกลแสดงผลเดียวกันไม่แก้การวัดคนละเหตุการณ์\nC: การเฉลี่ยระยะเวลาที่ไม่ตรงกันซ่อนปัญหานิยามแทนที่จะแก้\nD: เป้าหมายเท่ากันไม่ได้ทำให้ช่วงตอบสนองกับฟื้นบริการที่ต่างกันเทียบกันได้\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "The acronym alone is ambiguous; comparable boundaries and incident scope are needed before comparing averages.",
        "th": "ตัวย่ออย่างเดียวกำกวม ต้องมีขอบเขตเวลาตรงกันและเหตุที่เทียบกันได้ก่อนเปรียบเทียบค่าเฉลี่ย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A common display scale does not reconcile different measured events.",
          "text_th": "สเกลแสดงผลเดียวกันไม่แก้การวัดคนละเหตุการณ์"
        },
        {
          "letter": "C",
          "text_en": "Averaging incompatible durations hides rather than fixes the definition mismatch.",
          "text_th": "การเฉลี่ยระยะเวลาที่ไม่ตรงกันซ่อนปัญหานิยามแทนที่จะแก้"
        },
        {
          "letter": "D",
          "text_en": "An identical target does not make different response and restoration intervals comparable.",
          "text_th": "เป้าหมายเท่ากันไม่ได้ทำให้ช่วงตอบสนองกับฟื้นบริการที่ต่างกันเทียบกันได้"
        }
      ],
      "exam_tip": {
        "en": "Expand ambiguous acronyms and define measurement boundaries before interpreting results.",
        "th": "ขยายความตัวย่อที่กำกวมและกำหนดขอบเขตวัดก่อนตีความผล"
      }
    },
    "difficulty": "hard"
  },
  {
    "id": 1761,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which CSF function covers isolating a compromised endpoint during an incident?",
    "options": [
      "Identify",
      "Govern",
      "Respond",
      "Recover"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Identify addresses asset and risk understanding before an incident occurs.\nB. Incorrect: Govern establishes strategy, policy, and oversight rather than hands-on incident containment.\nC. Correct: Respond encompasses actions taken to contain and manage a detected incident, such as isolating a compromised host.\nD. Incorrect: Recover involves restoring normal services after containment and eradication.",
    "short_explanation_en": "Respond encompasses actions taken to contain and manage a detected incident, such as isolating a compromised host.",
    "question_th": "ฟังก์ชัน CSF ใดครอบคลุมการแยกเครื่องที่ถูกบุกรุกระหว่างเหตุการณ์",
    "options_th": [
      "ระบุ",
      "กำกับดูแล",
      "ตอบสนอง",
      "กู้คืน"
    ],
    "explanation_th": "A. ผิด: ทำความเข้าใจความเสี่ยง\nB. ผิด: กำหนดทิศทาง\nC. ถูก: เป็นการควบคุมเหตุการณ์\nD. ผิด: ฟื้นฟูการทำงาน",
    "explanation_detail": {
      "correct": {
        "en": "Respond encompasses actions taken to contain and manage a detected incident, such as isolating a compromised host.",
        "th": "เป็นการควบคุมเหตุการณ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identify addresses asset and risk understanding before an incident occurs.",
          "text_th": "ทำความเข้าใจความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Govern establishes strategy, policy, and oversight rather than hands-on incident containment.",
          "text_th": "กำหนดทิศทาง"
        },
        {
          "letter": "D",
          "text_en": "Recover involves restoring normal services after containment and eradication.",
          "text_th": "ฟื้นฟูการทำงาน"
        }
      ],
      "exam_tip": {
        "en": "Isolating a compromised host is incident containment under NIST CSF Respond.",
        "th": "Containment คือ Respond"
      }
    },
    "vocabulary": [
      {
        "en": "isolating",
        "th": "แยกออก"
      }
    ]
  },
  {
    "id": 1802,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A manager wants an early warning that backup recovery capability may deteriorate before an outage occurs. Which measure is most useful?",
    "options": [
      "Number of historical disasters",
      "Percentage of critical restore tests overdue",
      "Hours lost in last year's outage",
      "Cost of last year's recovery"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Historical disaster counts reflect past external events, not current backup readiness.\nB. Correct: Overdue critical restore tests act as a leading indicator warning that recovery capability may degrade before an outage.\nC. Incorrect: Hours lost last year is a lagging indicator of past disruption.\nD. Incorrect: Last year's recovery cost is a lagging financial outcome.",
    "short_explanation_en": "Overdue critical restore tests act as a leading indicator warning that recovery capability may degrade before an outage.",
    "question_th": "ผู้จัดการต้องการสัญญาณเตือนว่าความสามารถกู้ข้อมูลอาจเสื่อมก่อนระบบล่ม ตัววัดใดมีประโยชน์ที่สุด",
    "options_th": [
      "จำนวนภัยพิบัติในอดีต",
      "ร้อยละการทดสอบกู้คืนสำคัญที่เลยกำหนด",
      "ชั่วโมงที่เสียจากเหตุปีก่อน",
      "ต้นทุนกู้คืนปีก่อน"
    ],
    "explanation_th": "A. ผิด: ไม่สะท้อนความพร้อมปัจจุบัน\nB. ถูก: เตือนช่องว่างความพร้อมล่วงหน้า\nC. ผิด: เป็นผลย้อนหลัง\nD. ผิด: เป็นผลย้อนหลัง",
    "explanation_detail": {
      "correct": {
        "en": "Overdue critical restore tests act as a leading indicator warning that recovery capability may degrade before an outage.",
        "th": "เตือนช่องว่างความพร้อมล่วงหน้า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Historical disaster counts reflect past external events, not current backup readiness.",
          "text_th": "ไม่สะท้อนความพร้อมปัจจุบัน"
        },
        {
          "letter": "C",
          "text_en": "Hours lost last year is a lagging indicator of past disruption.",
          "text_th": "เป็นผลย้อนหลัง"
        },
        {
          "letter": "D",
          "text_en": "Last year's recovery cost is a lagging financial outcome.",
          "text_th": "เป็นผลย้อนหลัง"
        }
      ],
      "exam_tip": {
        "en": "Leading indicators surface readiness gaps before an actual outage occurs.",
        "th": "Leading indicator เตือนก่อนผลเสีย"
      }
    },
    "vocabulary": [
      {
        "en": "deteriorate",
        "th": "เสื่อมลง"
      }
    ]
  },
  {
    "id": 1751,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which resource provides prioritized practical cybersecurity safeguards?",
    "options": [
      "ITIL",
      "CIS Controls",
      "ISO 22301",
      "COBIT"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: ITIL focuses on IT service management practices rather than prioritized cybersecurity safeguards.\nB. Correct: CIS Controls provide a prioritized set of practical, actionable safeguards to defend against common cyber threats.\nC. Incorrect: ISO 22301 specifies requirements for business continuity management rather than prioritized cyber safeguards.\nD. Incorrect: COBIT focuses on enterprise IT governance and management rather than prioritized technical safeguards.",
    "short_explanation_en": "CIS Controls provide a prioritized set of practical, actionable safeguards to defend against common cyber threats.",
    "question_th": "แหล่งใดให้มาตรการป้องกันไซเบอร์เชิงปฏิบัติที่จัดลำดับความสำคัญ",
    "options_th": [
      "ไอทิล",
      "มาตรการ CIS",
      "ไอเอสโอ 22301",
      "โคบิต"
    ],
    "explanation_th": "A. ผิด: เน้นบริการ IT\nB. ถูก: จัดลำดับมาตรการป้องกัน\nC. ผิด: เน้นความต่อเนื่อง\nD. ผิด: เน้นการกำกับ IT",
    "explanation_detail": {
      "correct": {
        "en": "CIS Controls provide a prioritized set of practical, actionable safeguards to defend against common cyber threats.",
        "th": "จัดลำดับมาตรการป้องกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ITIL focuses on IT service management practices rather than prioritized cybersecurity safeguards.",
          "text_th": "เน้นบริการ IT"
        },
        {
          "letter": "C",
          "text_en": "ISO 22301 specifies requirements for business continuity management rather than prioritized cyber safeguards.",
          "text_th": "เน้นความต่อเนื่อง"
        },
        {
          "letter": "D",
          "text_en": "COBIT focuses on enterprise IT governance and management rather than prioritized technical safeguards.",
          "text_th": "เน้นการกำกับ IT"
        }
      ],
      "exam_tip": {
        "en": "Prioritized, practical cybersecurity safeguards point to CIS Controls.",
        "th": "Practical safeguards = CIS"
      }
    },
    "vocabulary": [
      {
        "en": "prioritized",
        "th": "จัดลำดับความสำคัญ"
      }
    ]
  },
  {
    "id": 630,
    "dom": 2,
    "question": "Metric X is the percentage of devices currently patched. Metric Y is the percentage of critical findings fixed within fifteen days. Which statement is CORRECT?",
    "options": [
      "Both measure the average time needed to apply a patch",
      "X measures financial impact; Y measures attack likelihood",
      "X and Y are interchangeable because both are percentages",
      "X measures current device state; Y measures remediation timeliness"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The first metric describes a fleet state, while the second evaluates completion against a time target.\n\nA: Neither percentage is itself an average elapsed time.\nB: The definitions measure device state and remediation timeliness, not money or probability.\nC: A shared unit does not make different populations and purposes interchangeable.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "The first metric describes a fleet state, while the second evaluates completion against a time target.",
    "question_th": "Metric X คือร้อยละอุปกรณ์ที่ลงแพตช์ครบในปัจจุบัน Metric Y คือร้อยละข้อค้นพบวิกฤตที่แก้ภายใน 15 วัน ข้อใดถูกต้อง?",
    "options_th": [
      "ทั้งสองวัดเวลาเฉลี่ยที่ใช้ลงแพตช์",
      "X วัดผลกระทบทางการเงิน ส่วน Y วัดโอกาสโจมตี",
      "X และ Y ใช้แทนกันได้เพราะเป็นร้อยละเหมือนกัน",
      "X วัดสถานะอุปกรณ์ปัจจุบัน ส่วน Y วัดความทันเวลาในการแก้ไข"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ตัวแรกอธิบายสถานะกลุ่มอุปกรณ์ ส่วนตัวที่สองประเมินการทำงานทันเป้าหมายเวลา\n\nA: ไม่มีร้อยละใดเป็นเวลาเฉลี่ยที่ผ่านไปโดยตัวมันเอง\nB: นิยามวัดสถานะอุปกรณ์และความทันเวลาในการแก้ ไม่ใช่เงินหรือความน่าจะเป็น\nC: หน่วยเดียวกันไม่ได้ทำให้ประชากรที่วัดและจุดประสงค์ที่ต่างกันใช้แทนกันได้\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "The first metric describes a fleet state, while the second evaluates completion against a time target.",
        "th": "ตัวแรกอธิบายสถานะกลุ่มอุปกรณ์ ส่วนตัวที่สองประเมินการทำงานทันเป้าหมายเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Neither percentage is itself an average elapsed time.",
          "text_th": "ไม่มีร้อยละใดเป็นเวลาเฉลี่ยที่ผ่านไปโดยตัวมันเอง"
        },
        {
          "letter": "B",
          "text_en": "The definitions measure device state and remediation timeliness, not money or probability.",
          "text_th": "นิยามวัดสถานะอุปกรณ์และความทันเวลาในการแก้ ไม่ใช่เงินหรือความน่าจะเป็น"
        },
        {
          "letter": "C",
          "text_en": "A shared unit does not make different populations and purposes interchangeable.",
          "text_th": "หน่วยเดียวกันไม่ได้ทำให้ประชากรที่วัดและจุดประสงค์ที่ต่างกันใช้แทนกันได้"
        }
      ],
      "exam_tip": {
        "en": "Read what is counted and what the denominator represents.",
        "th": "อ่านว่านับอะไรและตัวส่วนหมายถึงประชากรใด"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1858,
    "dom": 2,
    "difficulty": "medium",
    "question": "A finance employee receives a convincing voice message from a supposed director requesting a new bank account for payment. What should the employee do first before approving payment?",
    "options": [
      "Verify through a known independent contact channel",
      "Approve because the voice sounds familiar",
      "Update the account and verify later",
      "Reply to the same message for confirmation"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Verifying through an independently known trusted channel protects against voice spoofing and impersonation.\nB. Incorrect: Approving based on a familiar voice is dangerous because attackers can mimic or clone voices.\nC. Incorrect: Updating the account first exposes funds to fraud before verification occurs.\nD. Incorrect: Replying to the same message uses a potentially attacker-controlled channel.",
    "short_explanation_en": "Verifying through an independently known trusted channel protects against voice spoofing and impersonation.",
    "question_th": "พนักงานการเงินได้รับข้อความเสียงน่าเชื่อถือจากผู้ที่อ้างเป็นผู้อำนวยการ ขอเปลี่ยนบัญชีรับเงิน ควรทำอะไรก่อนอนุมัติ",
    "options_th": [
      "ยืนยันผ่านช่องทางอิสระที่รู้จัก",
      "อนุมัติเพราะเสียงคุ้น",
      "เปลี่ยนบัญชีแล้วตรวจภายหลัง",
      "ตอบข้อความเดิมเพื่อยืนยัน"
    ],
    "explanation_th": "A. ถูก: ตรวจตัวตนและคำสั่งโดยไม่พึ่งข้อความนั้น\nB. ผิด: เสียงอาจปลอม\nC. ผิด: เสี่ยงก่อนยืนยัน\nD. ผิด: ช่องทางอาจถูกควบคุม",
    "explanation_detail": {
      "correct": {
        "en": "Verifying through an independently known trusted channel protects against voice spoofing and impersonation.",
        "th": "ตรวจตัวตนและคำสั่งโดยไม่พึ่งข้อความนั้น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Approving based on a familiar voice is dangerous because attackers can mimic or clone voices.",
          "text_th": "เสียงอาจปลอม"
        },
        {
          "letter": "C",
          "text_en": "Updating the account first exposes funds to fraud before verification occurs.",
          "text_th": "เสี่ยงก่อนยืนยัน"
        },
        {
          "letter": "D",
          "text_en": "Replying to the same message uses a potentially attacker-controlled channel.",
          "text_th": "ช่องทางอาจถูกควบคุม"
        }
      ],
      "exam_tip": {
        "en": "Verify urgent financial requests out-of-band through an independently known contact.",
        "th": "จับคำว่า supposed director แล้วเชื่อมกับหลักการ: ตรวจตัวตนและคำสั่งโดยไม่พึ่งข้อความนั้น"
      }
    },
    "vocabulary": [
      {
        "en": "supposed director",
        "th": "ผู้ที่อ้างเป็นผู้อำนวยการ"
      }
    ]
  },
  {
    "id": 1808,
    "dom": 2,
    "difficulty": "easy",
    "question": "After training, employees report suspicious emails more quickly. Which result best shows a change in behavior?",
    "options": [
      "Higher training budget",
      "Shorter reporting time",
      "More training slides",
      "More invitations"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A higher budget tracks spending rather than employee behavior.\nB. Correct: Shorter reporting time directly demonstrates faster, safer action by employees.\nC. Incorrect: More slides measure training material volume, not behavior change.\nD. Incorrect: More invitations measure event outreach rather than actual user actions.",
    "short_explanation_en": "Shorter reporting time directly demonstrates faster, safer action by employees.",
    "question_th": "หลังอบรมพนักงานรายงานอีเมลน่าสงสัยเร็วขึ้น ผลใดแสดงการเปลี่ยนพฤติกรรมได้ดีที่สุด",
    "options_th": [
      "งบอบรมสูงขึ้น",
      "เวลารายงานสั้นลง",
      "สไลด์อบรมเพิ่ม",
      "คำเชิญเพิ่ม"
    ],
    "explanation_th": "A. ผิด: วัดทรัพยากร\nB. ถูก: สะท้อนการกระทำจริง\nC. ผิด: วัดสื่อการสอน\nD. ผิด: วัดการจัดกิจกรรม",
    "explanation_detail": {
      "correct": {
        "en": "Shorter reporting time directly demonstrates faster, safer action by employees.",
        "th": "สะท้อนการกระทำจริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A higher budget tracks spending rather than employee behavior.",
          "text_th": "วัดทรัพยากร"
        },
        {
          "letter": "C",
          "text_en": "More slides measure training material volume, not behavior change.",
          "text_th": "วัดสื่อการสอน"
        },
        {
          "letter": "D",
          "text_en": "More invitations measure event outreach rather than actual user actions.",
          "text_th": "วัดการจัดกิจกรรม"
        }
      ],
      "exam_tip": {
        "en": "Behavioral metrics measure what employees actually do, such as reporting suspicious emails faster.",
        "th": "Behavior คือสิ่งที่คนทำจริง"
      }
    },
    "vocabulary": [
      {
        "en": "suspicious",
        "th": "น่าสงสัย"
      }
    ]
  },
  {
    "id": 1762,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which framework focuses on governance and management of enterprise information and technology?",
    "options": [
      "COBIT",
      "ISO 27001",
      "ITIL",
      "CIS Controls"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: COBIT is specifically designed for the governance and management of enterprise information and technology.\nB. Incorrect: ISO/IEC 27001 focuses specifically on information security management systems (ISMS).\nC. Incorrect: ITIL focuses on IT service management lifecycle practices.\nD. Incorrect: CIS Controls focus on prioritized technical cybersecurity safeguards.",
    "short_explanation_en": "COBIT is specifically designed for the governance and management of enterprise information and technology.",
    "question_th": "กรอบใดเน้นกำกับและบริหารสารสนเทศและเทคโนโลยีระดับองค์กร",
    "options_th": [
      "โคบิต",
      "ไอเอสโอ 27001",
      "ไอทิล",
      "มาตรการ CIS"
    ],
    "explanation_th": "A. ถูก: ตรงกับการกำกับ IT ระดับองค์กร\nB. ผิด: เน้น ISMS\nC. ผิด: เน้นบริการ IT\nD. ผิด: เน้นมาตรการป้องกัน",
    "explanation_detail": {
      "correct": {
        "en": "COBIT is specifically designed for the governance and management of enterprise information and technology.",
        "th": "ตรงกับการกำกับ IT ระดับองค์กร"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "ISO/IEC 27001 focuses specifically on information security management systems (ISMS).",
          "text_th": "เน้น ISMS"
        },
        {
          "letter": "C",
          "text_en": "ITIL focuses on IT service management lifecycle practices.",
          "text_th": "เน้นบริการ IT"
        },
        {
          "letter": "D",
          "text_en": "CIS Controls focus on prioritized technical cybersecurity safeguards.",
          "text_th": "เน้นมาตรการป้องกัน"
        }
      ],
      "exam_tip": {
        "en": "Enterprise IT governance and management maps directly to COBIT.",
        "th": "Enterprise IT governance = COBIT"
      }
    },
    "vocabulary": [
      {
        "en": "enterprise",
        "th": "ระดับองค์กร"
      }
    ]
  },
  {
    "id": 631,
    "dom": 2,
    "question": "Training completion exceeds its target, but many employees enter credentials during a phishing simulation. Which conclusion is BEST supported?",
    "options": [
      "Training attendance records are necessarily incorrect",
      "The simulation proves the training caused unsafe behavior",
      "Meeting a participation target does not establish safe behavior",
      "The participation target should be lowered to match the simulation result"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Completion measures participation, while the simulation provides different evidence about behavior in that test.\n\nA: Participation and simulated behavior can differ without either dataset being false.\nB: The observation does not establish that training caused the behavior.\nD: Changing a participation target does not address the observed behavioral gap.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "Completion measures participation, while the simulation provides different evidence about behavior in that test.",
    "question_th": "การอบรมครบสูงกว่าเป้าหมาย แต่พนักงานจำนวนมากกรอกข้อมูลรับรองระหว่างจำลอง Phishing ข้อสรุปใดมีหลักฐานรองรับเหมาะสมที่สุด?",
    "options_th": [
      "บันทึกการเข้าอบรมต้องผิดแน่นอน",
      "การจำลองพิสูจน์ว่าการอบรมทำให้เกิดพฤติกรรมไม่ปลอดภัย",
      "ผ่านเป้าหมายการเข้าร่วมไม่ได้ยืนยันพฤติกรรมปลอดภัย",
      "ควรลดเป้าหมายเข้าร่วมให้ตรงผลจำลอง"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การเรียนครบวัดการเข้าร่วม ส่วนการจำลองให้หลักฐานอีกด้านเกี่ยวกับพฤติกรรมในการทดสอบนั้น\n\nA: การเข้าร่วมกับพฤติกรรมจำลองต่างกันได้โดยไม่จำเป็นว่าข้อมูลชุดใดเท็จ\nB: สิ่งที่สังเกตไม่พิสูจน์ว่าการอบรมเป็นสาเหตุของพฤติกรรม\nD: การเปลี่ยนเป้าหมายการเข้าร่วมไม่แก้ช่องว่างพฤติกรรมที่พบ\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "Completion measures participation, while the simulation provides different evidence about behavior in that test.",
        "th": "การเรียนครบวัดการเข้าร่วม ส่วนการจำลองให้หลักฐานอีกด้านเกี่ยวกับพฤติกรรมในการทดสอบนั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Participation and simulated behavior can differ without either dataset being false.",
          "text_th": "การเข้าร่วมกับพฤติกรรมจำลองต่างกันได้โดยไม่จำเป็นว่าข้อมูลชุดใดเท็จ"
        },
        {
          "letter": "B",
          "text_en": "The observation does not establish that training caused the behavior.",
          "text_th": "สิ่งที่สังเกตไม่พิสูจน์ว่าการอบรมเป็นสาเหตุของพฤติกรรม"
        },
        {
          "letter": "D",
          "text_en": "Changing a participation target does not address the observed behavioral gap.",
          "text_th": "การเปลี่ยนเป้าหมายการเข้าร่วมไม่แก้ช่องว่างพฤติกรรมที่พบ"
        }
      ],
      "exam_tip": {
        "en": "Use participation and behavior measures together; neither alone proves lasting risk reduction.",
        "th": "ใช้ตัววัดการเข้าร่วมและพฤติกรรมร่วมกัน ไม่มีตัวใดพิสูจน์การลดความเสี่ยงระยะยาวเพียงอย่างเดียว"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1855,
    "dom": 2,
    "difficulty": "easy",
    "question": "One office has 10 infected devices out of 100. Another has 20 out of 1000. Which has the higher infection rate?",
    "options": [
      "Cannot calculate",
      "Second office",
      "Both are equal",
      "First office"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Both numerator and denominator are given for each office, so infection rates are easily calculated.\nB. Incorrect: The second office has more infected devices (20), but its rate is only 2% (20/1,000).\nC. Incorrect: The infection rates differ (10% versus 2%), so they are not equal.\nD. Correct: The first office has a 10% infection rate (10/100), which is five times higher than the second office's 2% (20/1,000).",
    "short_explanation_en": "The first office has a 10% infection rate (10/100), which is five times higher than the second office's 2% (20/1,000).",
    "question_th": "สำนักงานหนึ่งติดเชื้อ 10 จาก 100 อีกแห่ง 20 จาก 1000 แห่งใดมีอัตราสูงกว่า",
    "options_th": [
      "คำนวณไม่ได้",
      "สำนักงานที่สอง",
      "เท่ากัน",
      "สำนักงานแรก"
    ],
    "explanation_th": "A. ผิด: มีตัวหารครบ\nB. ผิด: จำนวนมากกว่าแต่อัตราต่ำกว่า\nC. ผิด: อัตราต่างกัน\nD. ถูก: 10% สูงกว่า 2%",
    "explanation_detail": {
      "correct": {
        "en": "The first office has a 10% infection rate (10/100), which is five times higher than the second office's 2% (20/1,000).",
        "th": "10% สูงกว่า 2%"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Both numerator and denominator are given for each office, so infection rates are easily calculated.",
          "text_th": "มีตัวหารครบ"
        },
        {
          "letter": "B",
          "text_en": "The second office has more infected devices (20), but its rate is only 2% (20/1,000).",
          "text_th": "จำนวนมากกว่าแต่อัตราต่ำกว่า"
        },
        {
          "letter": "C",
          "text_en": "The infection rates differ (10% versus 2%), so they are not equal.",
          "text_th": "อัตราต่างกัน"
        }
      ],
      "exam_tip": {
        "en": "Always calculate percentages (infected / total) when comparing rates across different sizes.",
        "th": "จับคำว่า rate แล้วเชื่อมกับหลักการ: 10% สูงกว่า 2%"
      }
    },
    "vocabulary": [
      {
        "en": "rate",
        "th": "อัตรา"
      }
    ]
  },
  {
    "id": 1803,
    "dom": 2,
    "difficulty": "medium",
    "question": "A simulation sends 200 messages in one quarter and 400 in the next. Clicks fall from 40 to 32. Which comparison best measures the observed change in clicking behavior?",
    "options": [
      "Click rate falls from 40% to 32%",
      "Click rate rises from 8% to 20%",
      "Click rate falls from 20% to 16%",
      "Click rate falls from 20% to 8%"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Treating raw click counts (40 and 32) directly as percentages ignores the different sample sizes.\nB. Incorrect: 8% to 20% reverses the chronological direction of the change.\nC. Incorrect: Using 200 as the denominator for both quarters miscalculates the second quarter's rate.\nD. Correct: Calculating each quarter against its own denominator gives 40/200 (20%) falling to 32/400 (8%).",
    "short_explanation_en": "Calculating each quarter against its own denominator gives 40/200 (20%) falling to 32/400 (8%).",
    "question_th": "การจำลองส่ง 200 ข้อความไตรมาสแรกและ 400 ไตรมาสถัดไป จำนวนคลิกลดจาก 40 เป็น 32 การเปรียบเทียบใดวัดการเปลี่ยนพฤติกรรมคลิกได้ดีที่สุด",
    "options_th": [
      "อัตราคลิกลดจาก 40% เป็น 32%",
      "อัตราคลิกเพิ่มจาก 8% เป็น 20%",
      "อัตราคลิกลดจาก 20% เป็น 16%",
      "อัตราคลิกลดจาก 20% เป็น 8%"
    ],
    "explanation_th": "A. ผิด: ใช้จำนวนคลิกเป็นร้อยละผิด\nB. ผิด: สลับลำดับเวลา\nC. ผิด: ใช้ตัวหารเดิมผิด\nD. ถูก: 40/200 และ 32/400 เป็นอัตราที่เทียบได้",
    "explanation_detail": {
      "correct": {
        "en": "Calculating each quarter against its own denominator gives 40/200 (20%) falling to 32/400 (8%).",
        "th": "40/200 และ 32/400 เป็นอัตราที่เทียบได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Treating raw click counts (40 and 32) directly as percentages ignores the different sample sizes.",
          "text_th": "ใช้จำนวนคลิกเป็นร้อยละผิด"
        },
        {
          "letter": "B",
          "text_en": "8% to 20% reverses the chronological direction of the change.",
          "text_th": "สลับลำดับเวลา"
        },
        {
          "letter": "C",
          "text_en": "Using 200 as the denominator for both quarters miscalculates the second quarter's rate.",
          "text_th": "ใช้ตัวหารเดิมผิด"
        }
      ],
      "exam_tip": {
        "en": "Always normalize each period using its own denominator before comparing rates.",
        "th": "คำนวณด้วยฐานแต่ละช่วง"
      }
    },
    "vocabulary": [
      {
        "en": "quarter",
        "th": "ไตรมาส"
      }
    ]
  },
  {
    "id": 1860,
    "dom": 2,
    "difficulty": "medium",
    "question": "An organization documents its current cybersecurity outcomes and desired future outcomes to identify gaps. Which CSF concept is used?",
    "options": [
      "Current and Target Profiles",
      "Implementation Tiers",
      "Incident playbooks",
      "Recovery sites"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: NIST CSF Current and Target Profiles document present and desired cybersecurity outcomes to identify and prioritize gaps.\nB. Incorrect: Implementation Tiers describe organizational risk management rigor and maturity, not outcome profiles.\nC. Incorrect: Incident playbooks guide response actions during active security incidents.\nD. Incorrect: Recovery sites provide backup facilities for business continuity and disaster recovery.",
    "short_explanation_en": "NIST CSF Current and Target Profiles document present and desired cybersecurity outcomes to identify and prioritize gaps.",
    "question_th": "องค์กรบันทึกผลลัพธ์ความปลอดภัยปัจจุบันและที่ต้องการในอนาคตเพื่อหาช่องว่าง ใช้แนวคิดใด",
    "options_th": [
      "โปรไฟล์ปัจจุบันและเป้าหมาย",
      "ระดับลักษณะการบริหารความเสี่ยง",
      "คู่มือรับมือเหตุ",
      "สถานที่กู้คืน"
    ],
    "explanation_th": "A. ถูก: ใช้เทียบช่องว่างผลลัพธ์\nB. ผิด: ไม่ใช่รายการผลลัพธ์ปัจจุบันและเป้าหมาย\nC. ผิด: ใช้ดำเนินการเมื่อเกิดเหตุ\nD. ผิด: ใช้ฟื้นบริการ",
    "explanation_detail": {
      "correct": {
        "en": "NIST CSF Current and Target Profiles document present and desired cybersecurity outcomes to identify and prioritize gaps.",
        "th": "ใช้เทียบช่องว่างผลลัพธ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Implementation Tiers describe organizational risk management rigor and maturity, not outcome profiles.",
          "text_th": "ไม่ใช่รายการผลลัพธ์ปัจจุบันและเป้าหมาย"
        },
        {
          "letter": "C",
          "text_en": "Incident playbooks guide response actions during active security incidents.",
          "text_th": "ใช้ดำเนินการเมื่อเกิดเหตุ"
        },
        {
          "letter": "D",
          "text_en": "Recovery sites provide backup facilities for business continuity and disaster recovery.",
          "text_th": "ใช้ฟื้นบริการ"
        }
      ],
      "exam_tip": {
        "en": "Comparing current outcomes with desired future outcomes uses NIST CSF Current and Target Profiles.",
        "th": "จับคำว่า current and desired outcomes แล้วเชื่อมกับหลักการ: ใช้เทียบช่องว่างผลลัพธ์"
      }
    },
    "vocabulary": [
      {
        "en": "current and desired outcomes",
        "th": "ผลลัพธ์ปัจจุบันและที่ต้องการ"
      }
    ]
  },
  {
    "id": 632,
    "dom": 2,
    "question": "Metric 1 tracks patching completed within the approved deadline against a target. Metric 2 tracks unsupported internet-facing systems as an exposure warning. Which classification BEST matches their stated purposes?",
    "options": [
      "Metric 1 is a KRI; Metric 2 is a KPI",
      "Metric 1 is a KPI; Metric 2 is a KRI",
      "Both are financial loss indicators",
      "Neither is a metric because neither reports incident counts"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The first evaluates performance against a target; the second signals exposure requiring risk attention.\n\nA: This reverses the stated performance-target and risk-warning roles.\nC: Neither definition reports a financial loss amount.\nD: Security metrics can measure controls and exposure as well as incidents.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "The first evaluates performance against a target; the second signals exposure requiring risk attention.",
    "question_th": "Metric 1 ติดตามการลงแพตช์ทันกำหนดเทียบเป้าหมาย Metric 2 ติดตามระบบเปิดสู่อินเทอร์เน็ตที่หมดการสนับสนุนเพื่อเตือนความเสี่ยง การจัดประเภทใดตรงจุดประสงค์ที่ระบุที่สุด?",
    "options_th": [
      "Metric 1 เป็น KRI ส่วน Metric 2 เป็น KPI",
      "Metric 1 เป็น KPI ส่วน Metric 2 เป็น KRI",
      "ทั้งสองเป็นตัวชี้วัดความเสียหายทางการเงิน",
      "ไม่มีข้อใดเป็น Metric เพราะไม่ได้นับ Incident"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ตัวแรกประเมินผลงานเทียบเป้า ตัวที่สองส่งสัญญาณการเปิดรับความเสี่ยงที่ต้องพิจารณา\n\nA: ตัวเลือกนี้สลับบทบาทเป้าหมายผลงานกับการเตือนความเสี่ยงที่โจทย์กำหนด\nC: ไม่มีนิยามใดรายงานมูลค่าความเสียหายทางการเงิน\nD: ตัวชี้วัดความปลอดภัยวัด Controls และการเปิดรับความเสี่ยงได้ ไม่จำกัดการนับ Incident\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "The first evaluates performance against a target; the second signals exposure requiring risk attention.",
        "th": "ตัวแรกประเมินผลงานเทียบเป้า ตัวที่สองส่งสัญญาณการเปิดรับความเสี่ยงที่ต้องพิจารณา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This reverses the stated performance-target and risk-warning roles.",
          "text_th": "ตัวเลือกนี้สลับบทบาทเป้าหมายผลงานกับการเตือนความเสี่ยงที่โจทย์กำหนด"
        },
        {
          "letter": "C",
          "text_en": "Neither definition reports a financial loss amount.",
          "text_th": "ไม่มีนิยามใดรายงานมูลค่าความเสียหายทางการเงิน"
        },
        {
          "letter": "D",
          "text_en": "Security metrics can measure controls and exposure as well as incidents.",
          "text_th": "ตัวชี้วัดความปลอดภัยวัด Controls และการเปิดรับความเสี่ยงได้ ไม่จำกัดการนับ Incident"
        }
      ],
      "exam_tip": {
        "en": "Classify an indicator by its decision purpose; the same underlying data can support different roles.",
        "th": "จำแนกตัวชี้วัดตามจุดประสงค์การตัดสินใจ ข้อมูลชุดเดียวรองรับบทบาทต่างกันได้"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1752,
    "dom": 2,
    "difficulty": "easy",
    "question": "Why should each stored password hash use a unique random salt?",
    "options": [
      "To replace access controls",
      "To reduce reuse of precomputed hash tables",
      "To decrypt passwords later",
      "To eliminate all password guessing"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Salting password hashes strengthens credential storage but does not replace access control mechanisms.\nB. Correct: A unique random salt ensures identical passwords produce different hashes, thwarting reuse of precomputed rainbow tables.\nC. Incorrect: Cryptographic hashes are one-way functions and are not meant to be decrypted later.\nD. Incorrect: Salting does not stop targeted online or offline guessing of a single weak password.",
    "short_explanation_en": "A unique random salt ensures identical passwords produce different hashes, thwarting reuse of precomputed rainbow tables.",
    "question_th": "ทำไม hash รหัสผ่านแต่ละรายการควรใช้ salt สุ่มไม่ซ้ำ",
    "options_th": [
      "แทนมาตรการเข้าถึง",
      "ลดการใช้ตาราง hash ที่คำนวณล่วงหน้า",
      "ถอดรหัสภายหลัง",
      "กำจัดการเดารหัสทั้งหมด"
    ],
    "explanation_th": "A. ผิด: salt ไม่ควบคุมสิทธิ์\nB. ถูก: salt ทำให้การคำนวณต้องแยกกัน\nC. ผิด: hash ไม่ได้ออกแบบให้ถอดกลับ\nD. ผิด: ยังเดารหัสได้",
    "explanation_detail": {
      "correct": {
        "en": "A unique random salt ensures identical passwords produce different hashes, thwarting reuse of precomputed rainbow tables.",
        "th": "salt ทำให้การคำนวณต้องแยกกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Salting password hashes strengthens credential storage but does not replace access control mechanisms.",
          "text_th": "salt ไม่ควบคุมสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "Cryptographic hashes are one-way functions and are not meant to be decrypted later.",
          "text_th": "hash ไม่ได้ออกแบบให้ถอดกลับ"
        },
        {
          "letter": "D",
          "text_en": "Salting does not stop targeted online or offline guessing of a single weak password.",
          "text_th": "ยังเดารหัสได้"
        }
      ],
      "exam_tip": {
        "en": "Unique random salts defend stored password hashes against precomputed rainbow tables.",
        "th": "Salt ต้าน rainbow table"
      }
    },
    "vocabulary": [
      {
        "en": "precomputed",
        "th": "คำนวณล่วงหน้า"
      }
    ]
  },
  {
    "id": 1763,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which site generally requires the most setup before IT operations can resume?",
    "options": [
      "Warm site",
      "Cold site",
      "Hot site",
      "Mirrored site"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A warm site already has partial hardware and connectivity in place, requiring less setup than a cold site.\nB. Correct: A cold site provides basic facility infrastructure (space, power, cooling) but requires installing and configuring IT systems before operations resume.\nC. Incorrect: A hot site is pre-equipped with hardware, software, and near-current data for rapid failover.\nD. Incorrect: A mirrored site maintains continuously synchronized infrastructure for minimal recovery time.",
    "short_explanation_en": "A cold site provides basic facility infrastructure (space, power, cooling) but requires installing and configuring IT systems before operations resume.",
    "question_th": "สถานที่สำรองใดโดยทั่วไปต้องเตรียมระบบมากที่สุดก่อนกลับมาทำงาน",
    "options_th": [
      "สถานที่สำรองพร้อมบางส่วน",
      "สถานที่สำรองแบบเย็น",
      "สถานที่สำรองพร้อมใช้",
      "สถานที่จำลองระบบ"
    ],
    "explanation_th": "A. ผิด: ต้องเตรียมน้อยกว่า cold\nB. ถูก: มีโครงสร้างพื้นฐานแต่ต้องติดตั้งระบบ\nC. ผิด: เตรียมระบบไว้มากแล้ว\nD. ผิด: มีระบบจำลองพร้อมกว่า",
    "explanation_detail": {
      "correct": {
        "en": "A cold site provides basic facility infrastructure (space, power, cooling) but requires installing and configuring IT systems before operations resume.",
        "th": "มีโครงสร้างพื้นฐานแต่ต้องติดตั้งระบบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A warm site already has partial hardware and connectivity in place, requiring less setup than a cold site.",
          "text_th": "ต้องเตรียมน้อยกว่า cold"
        },
        {
          "letter": "C",
          "text_en": "A hot site is pre-equipped with hardware, software, and near-current data for rapid failover.",
          "text_th": "เตรียมระบบไว้มากแล้ว"
        },
        {
          "letter": "D",
          "text_en": "A mirrored site maintains continuously synchronized infrastructure for minimal recovery time.",
          "text_th": "มีระบบจำลองพร้อมกว่า"
        }
      ],
      "exam_tip": {
        "en": "Cold sites generally require the longest setup time because IT equipment must be installed.",
        "th": "Cold ช้าที่สุดโดยทั่วไป"
      }
    },
    "vocabulary": [
      {
        "en": "resume",
        "th": "กลับมาดำเนินงาน"
      }
    ]
  },
  {
    "id": 1812,
    "dom": 2,
    "difficulty": "easy",
    "question": "A retailer buys insurance to cover certain financial losses from cyber incidents. Which treatment does this represent?",
    "options": [
      "Avoid",
      "Transfer",
      "Accept",
      "Mitigate"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Avoidance stops the risky business activity entirely.\nB. Correct: Transfer shares or shifts specified financial losses to an insurer through a policy.\nC. Incorrect: Acceptance means retaining the financial impact internally.\nD. Incorrect: Mitigation implements controls to reduce attack probability or technical impact.",
    "short_explanation_en": "Transfer shares or shifts specified financial losses to an insurer through a policy.",
    "question_th": "ร้านค้าซื้อประกันเพื่อคุ้มครองความเสียหายทางการเงินบางส่วนจากเหตุไซเบอร์ เป็นการจัดการความเสี่ยงแบบใด",
    "options_th": [
      "หลีกเลี่ยง",
      "ถ่ายโอน",
      "ยอมรับ",
      "ลด"
    ],
    "explanation_th": "A. ผิด: ต้องยุติกิจกรรมเสี่ยง\nB. ถูก: แบ่งภาระความเสียหายทางการเงินให้ผู้รับประกัน\nC. ผิด: รับความเสี่ยงไว้เอง\nD. ผิด: เน้นลดโอกาสหรือผลกระทบด้วยมาตรการ",
    "explanation_detail": {
      "correct": {
        "en": "Transfer shares or shifts specified financial losses to an insurer through a policy.",
        "th": "แบ่งภาระความเสียหายทางการเงินให้ผู้รับประกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Avoidance stops the risky business activity entirely.",
          "text_th": "ต้องยุติกิจกรรมเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "Acceptance means retaining the financial impact internally.",
          "text_th": "รับความเสี่ยงไว้เอง"
        },
        {
          "letter": "D",
          "text_en": "Mitigation implements controls to reduce attack probability or technical impact.",
          "text_th": "เน้นลดโอกาสหรือผลกระทบด้วยมาตรการ"
        }
      ],
      "exam_tip": {
        "en": "Insurance transfers financial exposure—it does not eliminate the underlying threat.",
        "th": "ประกันคือ transfer ไม่ได้ลบภัย"
      }
    },
    "vocabulary": [
      {
        "en": "insurance",
        "th": "ประกันภัย"
      }
    ]
  },
  {
    "id": 633,
    "dom": 2,
    "question": "The board needs quarterly risk trends, compliance findings, and funding recommendations with business impact. Which format is MOST appropriate for this decision?",
    "options": [
      "An executive report linking evidence, business impact, and recommended actions",
      "A live feed of individual endpoint alerts",
      "A scorecard listing grades without supporting analysis",
      "A technical recovery runbook for system administrators"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. A decision-focused report can explain trends, findings, and funding choices with their business implications.\n\nB: A raw operational feed lacks the requested quarterly synthesis and funding rationale.\nC: Grades alone omit the requested context and recommendations, though a scorecard may accompany the report.\nD: A runbook directs technical actions rather than supporting quarterly strategic funding decisions.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "A decision-focused report can explain trends, findings, and funding choices with their business implications.",
    "question_th": "คณะกรรมการต้องการแนวโน้มความเสี่ยงรายไตรมาส ข้อค้นพบ Compliance และข้อเสนองบประมาณพร้อมผลกระทบธุรกิจ รูปแบบใดเหมาะสมที่สุดกับการตัดสินใจนี้?",
    "options_th": [
      "รายงานผู้บริหารที่เชื่อมหลักฐาน ผลกระทบธุรกิจ และข้อเสนอการดำเนินการ",
      "ข้อมูลแจ้งเตือนอุปกรณ์แต่ละเครื่องแบบสด",
      "Scorecard ที่แสดงระดับคะแนนโดยไม่มีการวิเคราะห์ประกอบ",
      "คู่มือกู้คืนทางเทคนิคสำหรับผู้ดูแลระบบ"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: รายงานที่เน้นการตัดสินใจอธิบายแนวโน้ม ข้อค้นพบ และทางเลือกงบประมาณพร้อมผลทางธุรกิจ\n\nB: ข้อมูลปฏิบัติการดิบขาดการสรุปรายไตรมาสและเหตุผลของบประมาณที่ต้องการ\nC: คะแนนอย่างเดียวขาดบริบทและข้อเสนอที่ขอ แต่แนบ Scorecard ประกอบรายงานได้\nD: คู่มือระบุการปฏิบัติทางเทคนิค ไม่ใช่สนับสนุนการตัดสินใจงบประมาณเชิงกลยุทธ์รายไตรมาส\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "A decision-focused report can explain trends, findings, and funding choices with their business implications.",
        "th": "รายงานที่เน้นการตัดสินใจอธิบายแนวโน้ม ข้อค้นพบ และทางเลือกงบประมาณพร้อมผลทางธุรกิจ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A raw operational feed lacks the requested quarterly synthesis and funding rationale.",
          "text_th": "ข้อมูลปฏิบัติการดิบขาดการสรุปรายไตรมาสและเหตุผลของบประมาณที่ต้องการ"
        },
        {
          "letter": "C",
          "text_en": "Grades alone omit the requested context and recommendations, though a scorecard may accompany the report.",
          "text_th": "คะแนนอย่างเดียวขาดบริบทและข้อเสนอที่ขอ แต่แนบ Scorecard ประกอบรายงานได้"
        },
        {
          "letter": "D",
          "text_en": "A runbook directs technical actions rather than supporting quarterly strategic funding decisions.",
          "text_th": "คู่มือระบุการปฏิบัติทางเทคนิค ไม่ใช่สนับสนุนการตัดสินใจงบประมาณเชิงกลยุทธ์รายไตรมาส"
        }
      ],
      "exam_tip": {
        "en": "Choose communication detail by the decision the audience needs to make.",
        "th": "เลือกระดับรายละเอียดตามการตัดสินใจที่ผู้รับต้องทำ"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1809,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A firm plans to buy a recovery site but has not identified critical processes or downtime limits. What should it do first?",
    "options": [
      "Conduct a BIA",
      "Purchase a hot site",
      "Schedule a full interruption test",
      "Choose the cheapest cold site"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Conducting a Business Impact Analysis (BIA) first identifies critical processes and downtime tolerances so the right recovery strategy can be chosen.\nB. Incorrect: Buying a hot site before identifying requirements may overspend or misalign with priorities.\nC. Incorrect: Running a full interruption test before defining recovery plans creates unnecessary operational risk.\nD. Incorrect: Picking the cheapest cold site without a BIA may fail to meet business downtime limits.",
    "short_explanation_en": "Conducting a Business Impact Analysis (BIA) first identifies critical processes and downtime tolerances so the right recovery strategy can be chosen.",
    "question_th": "บริษัทวางแผนซื้อสถานที่กู้คืนแต่ยังไม่ระบุกระบวนการสำคัญหรือขีดจำกัดเวลาหยุด ควรทำอะไรก่อน",
    "options_th": [
      "วิเคราะห์ผลกระทบธุรกิจ",
      "ซื้อ hot site",
      "กำหนดทดสอบหยุดระบบจริง",
      "เลือก cold site ถูกที่สุด"
    ],
    "explanation_th": "A. ถูก: ระบุความสำคัญและความต้องการกู้คืนก่อนเลือกวิธี\nB. ผิด: ยังไม่ทราบความต้องการ\nC. ผิด: ยังไม่มีแผนที่เหมาะสม\nD. ผิด: อาจไม่ตรงเป้าหมาย",
    "explanation_detail": {
      "correct": {
        "en": "Conducting a Business Impact Analysis (BIA) first identifies critical processes and downtime tolerances so the right recovery strategy can be chosen.",
        "th": "ระบุความสำคัญและความต้องการกู้คืนก่อนเลือกวิธี"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Buying a hot site before identifying requirements may overspend or misalign with priorities.",
          "text_th": "ยังไม่ทราบความต้องการ"
        },
        {
          "letter": "C",
          "text_en": "Running a full interruption test before defining recovery plans creates unnecessary operational risk.",
          "text_th": "ยังไม่มีแผนที่เหมาะสม"
        },
        {
          "letter": "D",
          "text_en": "Picking the cheapest cold site without a BIA may fail to meet business downtime limits.",
          "text_th": "อาจไม่ตรงเป้าหมาย"
        }
      ],
      "exam_tip": {
        "en": "Run a BIA before selecting recovery sites or technical strategies.",
        "th": "BIA ก่อนเลือก strategy"
      }
    },
    "vocabulary": [
      {
        "en": "critical",
        "th": "สำคัญยิ่ง"
      }
    ]
  },
  {
    "id": 1864,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A team has a full backup on Sunday and differential backups on Monday and Tuesday. What is needed to restore Tuesday's state?",
    "options": [
      "Sunday full only",
      "Sunday full and Tuesday differential",
      "Monday and Tuesday differentials only",
      "Tuesday differential only"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Sunday's full backup alone omits changes made on Monday and Tuesday.\nB. Correct: Restoring Tuesday's state requires Sunday's full backup plus Tuesday's differential backup, which includes all changes since Sunday.\nC. Incorrect: Differential backups alone cannot restore files that did not change after the full backup.\nD. Incorrect: Tuesday's differential backup alone lacks the base data from Sunday's full backup.",
    "short_explanation_en": "Restoring Tuesday's state requires Sunday's full backup plus Tuesday's differential backup, which includes all changes since Sunday.",
    "question_th": "ทีมมี full backup วันอาทิตย์และ differential วันจันทร์กับอังคาร ต้องใช้อะไรกู้สถานะวันอังคาร",
    "options_th": [
      "เฉพาะ full อาทิตย์",
      "full อาทิตย์และ differential อังคาร",
      "เฉพาะ differential จันทร์และอังคาร",
      "เฉพาะ differential อังคาร"
    ],
    "explanation_th": "A. ผิด: ขาดข้อมูลใหม่\nB. ถูก: ชุดล่าสุดรวมการเปลี่ยนจาก full\nC. ผิด: ขาด full ฐาน\nD. ผิด: ขาดข้อมูลฐาน",
    "explanation_detail": {
      "correct": {
        "en": "Restoring Tuesday's state requires Sunday's full backup plus Tuesday's differential backup, which includes all changes since Sunday.",
        "th": "ชุดล่าสุดรวมการเปลี่ยนจาก full"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Sunday's full backup alone omits changes made on Monday and Tuesday.",
          "text_th": "ขาดข้อมูลใหม่"
        },
        {
          "letter": "C",
          "text_en": "Differential backups alone cannot restore files that did not change after the full backup.",
          "text_th": "ขาด full ฐาน"
        },
        {
          "letter": "D",
          "text_en": "Tuesday's differential backup alone lacks the base data from Sunday's full backup.",
          "text_th": "ขาดข้อมูลฐาน"
        }
      ],
      "exam_tip": {
        "en": "To restore with differentials, use the last full backup plus the single latest differential.",
        "th": "จับคำว่า differential แล้วเชื่อมกับหลักการ: ชุดล่าสุดรวมการเปลี่ยนจาก full"
      }
    },
    "vocabulary": [
      {
        "en": "differential",
        "th": "สำรองส่วนต่างจาก full"
      }
    ]
  },
  {
    "id": 1857,
    "dom": 2,
    "difficulty": "easy",
    "question": "An auditor measures whether door access controls block unauthorized badges. Which indicator fits?",
    "options": [
      "KCI",
      "KRI",
      "MTTD",
      "KPI"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A Key Control Indicator (KCI) measures whether a specific control, such as badge access enforcement, operates effectively.\nB. Incorrect: A KRI tracks broad risk exposure trends rather than testing a specific control's blocking behavior.\nC. Incorrect: MTTD measures average incident detection time.\nD. Incorrect: A KPI tracks general performance targets rather than specifically verifying control effectiveness.",
    "short_explanation_en": "A Key Control Indicator (KCI) measures whether a specific control, such as badge access enforcement, operates effectively.",
    "question_th": "ผู้ตรวจสอบวัดว่าระบบประตูปฏิเสธบัตรที่ไม่มีสิทธิ์หรือไม่ ตัวชี้วัดใดเหมาะสม",
    "options_th": [
      "ตัวชี้วัดการควบคุม",
      "ตัวชี้วัดความเสี่ยง",
      "เวลาเฉลี่ยตรวจพบ",
      "ตัวชี้วัดผลงาน"
    ],
    "explanation_th": "A. ถูก: วัดประสิทธิผลของมาตรการ\nB. ผิด: ไม่ใช่การวัดความเสี่ยงโดยตรง\nC. ผิด: ไม่ได้วัดเวลา\nD. ผิด: ไม่เน้นประสิทธิผลของ control โดยเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "A Key Control Indicator (KCI) measures whether a specific control, such as badge access enforcement, operates effectively.",
        "th": "วัดประสิทธิผลของมาตรการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A KRI tracks broad risk exposure trends rather than testing a specific control's blocking behavior.",
          "text_th": "ไม่ใช่การวัดความเสี่ยงโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "MTTD measures average incident detection time.",
          "text_th": "ไม่ได้วัดเวลา"
        },
        {
          "letter": "D",
          "text_en": "A KPI tracks general performance targets rather than specifically verifying control effectiveness.",
          "text_th": "ไม่เน้นประสิทธิผลของ control โดยเฉพาะ"
        }
      ],
      "exam_tip": {
        "en": "Testing whether a control blocks unauthorized actions measures a KCI.",
        "th": "จับคำว่า block unauthorized badges แล้วเชื่อมกับหลักการ: วัดประสิทธิผลของมาตรการ"
      }
    },
    "vocabulary": [
      {
        "en": "block unauthorized badges",
        "th": "ปฏิเสธบัตรไม่มีสิทธิ์"
      }
    ]
  },
  {
    "id": 634,
    "dom": 2,
    "question": "An organization uses NIST CSF 2.0 to set cybersecurity policy, assign responsibilities, and oversee risk decisions. Which Function MOST directly addresses these activities?",
    "options": [
      "Govern",
      "Identify",
      "Protect",
      "Respond"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Govern establishes and oversees organizational cybersecurity risk direction and expectations.\n\nB: Identify supports understanding current risks and assets rather than setting the overarching governance direction.\nC: Protect concerns safeguards that manage risk within the established direction.\nD: Respond concerns actions regarding detected cybersecurity incidents.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Govern establishes and oversees organizational cybersecurity risk direction and expectations.",
    "question_th": "องค์กรใช้ NIST CSF 2.0 กำหนดนโยบายไซเบอร์ มอบหมายความรับผิดชอบ และกำกับการตัดสินใจด้านความเสี่ยง ฟังก์ชันใดเกี่ยวข้องกับกิจกรรมเหล่านี้โดยตรงที่สุด?",
    "options_th": [
      "Govern",
      "Identify",
      "Protect",
      "Respond"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Govern กำหนดและกำกับทิศทางกับความคาดหวังด้านความเสี่ยงไซเบอร์ขององค์กร\n\nB: Identify สนับสนุนความเข้าใจความเสี่ยงและทรัพย์สินปัจจุบัน ไม่ใช่กำหนดทิศทางกำกับดูแลโดยรวม\nC: Protect เน้นมาตรการป้องกันเพื่อจัดการความเสี่ยงตามทิศทางที่กำหนด\nD: Respond เน้นการดำเนินการต่อเหตุการณ์ไซเบอร์ที่ตรวจพบ\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Govern establishes and oversees organizational cybersecurity risk direction and expectations.",
        "th": "Govern กำหนดและกำกับทิศทางกับความคาดหวังด้านความเสี่ยงไซเบอร์ขององค์กร"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Identify supports understanding current risks and assets rather than setting the overarching governance direction.",
          "text_th": "Identify สนับสนุนความเข้าใจความเสี่ยงและทรัพย์สินปัจจุบัน ไม่ใช่กำหนดทิศทางกำกับดูแลโดยรวม"
        },
        {
          "letter": "C",
          "text_en": "Protect concerns safeguards that manage risk within the established direction.",
          "text_th": "Protect เน้นมาตรการป้องกันเพื่อจัดการความเสี่ยงตามทิศทางที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "Respond concerns actions regarding detected cybersecurity incidents.",
          "text_th": "Respond เน้นการดำเนินการต่อเหตุการณ์ไซเบอร์ที่ตรวจพบ"
        }
      ],
      "exam_tip": {
        "en": "CSF Functions describe related outcomes; they are not a rigid step-by-step sequence.",
        "th": "ฟังก์ชัน CSF อธิบายผลลัพธ์ที่สัมพันธ์กัน ไม่ใช่ลำดับขั้นตายตัว"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1764,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A supplier emails new bank details for an urgent payment. What should finance do before paying?",
    "options": [
      "Verify through an independently trusted contact",
      "Use the new number in the email",
      "Pay because the request is urgent",
      "Reply to the same email only"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Verifying through an independently trusted contact channel prevents fraudsters from hijacking the confirmation path.\nB. Incorrect: Calling a phone number provided inside the suspicious email may connect directly to the attacker.\nC. Incorrect: Paying solely due to urgency bypasses verification and plays into social engineering pressure.\nD. Incorrect: Replying to the same email keeps communication on a potentially compromised or spoofed channel.",
    "short_explanation_en": "Verifying through an independently trusted contact channel prevents fraudsters from hijacking the confirmation path.",
    "question_th": "ผู้ขายส่งอีเมลแจ้งบัญชีใหม่เพื่อชำระเงินด่วน ฝ่ายการเงินควรทำอะไรก่อนจ่าย",
    "options_th": [
      "ยืนยันผ่านผู้ติดต่อที่เชื่อถือได้โดยอิสระ",
      "ใช้เบอร์ใหม่ในอีเมล",
      "จ่ายเพราะเร่งด่วน",
      "ตอบอีเมลเดิมเท่านั้น"
    ],
    "explanation_th": "A. ถูก: ลดความเสี่ยงการปลอมตัว\nB. ผิด: อาจเป็นเบอร์ผู้โจมตี\nC. ผิด: ข้ามการตรวจสอบ\nD. ผิด: ช่องทางอาจถูกควบคุม",
    "explanation_detail": {
      "correct": {
        "en": "Verifying through an independently trusted contact channel prevents fraudsters from hijacking the confirmation path.",
        "th": "ลดความเสี่ยงการปลอมตัว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Calling a phone number provided inside the suspicious email may connect directly to the attacker.",
          "text_th": "อาจเป็นเบอร์ผู้โจมตี"
        },
        {
          "letter": "C",
          "text_en": "Paying solely due to urgency bypasses verification and plays into social engineering pressure.",
          "text_th": "ข้ามการตรวจสอบ"
        },
        {
          "letter": "D",
          "text_en": "Replying to the same email keeps communication on a potentially compromised or spoofed channel.",
          "text_th": "ช่องทางอาจถูกควบคุม"
        }
      ],
      "exam_tip": {
        "en": "Always verify sensitive payment changes out-of-band through an independently trusted contact.",
        "th": "Verify ผ่านช่องทางเดิมที่เชื่อถือได้"
      }
    },
    "vocabulary": [
      {
        "en": "independently",
        "th": "โดยอิสระ"
      }
    ]
  },
  {
    "id": 1755,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which CSF 2.0 function covers establishing cybersecurity risk appetite?",
    "options": [
      "Identify",
      "Govern",
      "Detect",
      "Recover"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Identify focuses on understanding assets and cybersecurity risks rather than setting enterprise risk appetite.\nB. Correct: Govern (introduced in NIST CSF 2.0) establishes organizational cybersecurity risk management strategy, policy, and risk appetite.\nC. Incorrect: Detect covers identifying possible cybersecurity attacks and compromises.\nD. Incorrect: Recover covers restoring assets and operations after an incident.",
    "short_explanation_en": "Govern (introduced in NIST CSF 2.0) establishes organizational cybersecurity risk management strategy, policy, and risk appetite.",
    "question_th": "ฟังก์ชัน CSF 2.0 ใดครอบคลุมการกำหนดระดับความเสี่ยงที่ยินดีรับ",
    "options_th": [
      "ระบุ",
      "กำกับดูแล",
      "ตรวจจับ",
      "กู้คืน"
    ],
    "explanation_th": "A. ผิด: ทำความเข้าใจความเสี่ยง\nB. ถูก: กำหนดทิศทางความเสี่ยง\nC. ผิด: ค้นหาเหตุผิดปกติ\nD. ผิด: ฟื้นฟูบริการ",
    "explanation_detail": {
      "correct": {
        "en": "Govern (introduced in NIST CSF 2.0) establishes organizational cybersecurity risk management strategy, policy, and risk appetite.",
        "th": "กำหนดทิศทางความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identify focuses on understanding assets and cybersecurity risks rather than setting enterprise risk appetite.",
          "text_th": "ทำความเข้าใจความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "Detect covers identifying possible cybersecurity attacks and compromises.",
          "text_th": "ค้นหาเหตุผิดปกติ"
        },
        {
          "letter": "D",
          "text_en": "Recover covers restoring assets and operations after an incident.",
          "text_th": "ฟื้นฟูบริการ"
        }
      ],
      "exam_tip": {
        "en": "Setting policy, oversight, and risk appetite belongs to NIST CSF 2.0 Govern.",
        "th": "กำหนดนโยบายคือ Govern"
      }
    },
    "vocabulary": [
      {
        "en": "appetite",
        "th": "ระดับความเสี่ยงที่ยินดีรับ"
      }
    ]
  },
  {
    "id": 1810,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "The board wants to know whether security investments reduce business exposure and where funding is needed. Which report is most suitable?",
    "options": [
      "Executive risk report",
      "Raw firewall logs",
      "Live packet capture",
      "Daily analyst task list"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: An executive risk report summarizes business exposure, investment impact, and funding priorities for board decision-making.\nB. Incorrect: Raw firewall logs are overly granular technical records unsuitable for board investment choices.\nC. Incorrect: Live packet captures support technical troubleshooting, not strategic budgeting.\nD. Incorrect: Daily analyst task lists track operational workload rather than enterprise risk exposure.",
    "short_explanation_en": "An executive risk report summarizes business exposure, investment impact, and funding priorities for board decision-making.",
    "question_th": "คณะกรรมการต้องการทราบว่าการลงทุนลดความเสี่ยงธุรกิจหรือไม่และควรจัดงบที่ใด รายงานใดเหมาะที่สุด",
    "options_th": [
      "รายงานความเสี่ยงผู้บริหาร",
      "ล็อกไฟร์วอลล์ดิบ",
      "ข้อมูลแพ็กเก็ตสด",
      "รายการงานนักวิเคราะห์รายวัน"
    ],
    "explanation_th": "A. ถูก: สรุปผลกระทบและการตัดสินใจ\nB. ผิด: รายละเอียดเทคนิคไม่ตอบโจทย์งบ\nC. ผิด: เน้นวิเคราะห์เทคนิค\nD. ผิด: ไม่สรุปความเสี่ยงธุรกิจ",
    "explanation_detail": {
      "correct": {
        "en": "An executive risk report summarizes business exposure, investment impact, and funding priorities for board decision-making.",
        "th": "สรุปผลกระทบและการตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Raw firewall logs are overly granular technical records unsuitable for board investment choices.",
          "text_th": "รายละเอียดเทคนิคไม่ตอบโจทย์งบ"
        },
        {
          "letter": "C",
          "text_en": "Live packet captures support technical troubleshooting, not strategic budgeting.",
          "text_th": "เน้นวิเคราะห์เทคนิค"
        },
        {
          "letter": "D",
          "text_en": "Daily analyst task lists track operational workload rather than enterprise risk exposure.",
          "text_th": "ไม่สรุปความเสี่ยงธุรกิจ"
        }
      ],
      "exam_tip": {
        "en": "Board-level audiences need concise executive reports focused on business impact and funding decisions.",
        "th": "Board ต้องการ business impact"
      }
    },
    "vocabulary": [
      {
        "en": "funding",
        "th": "เงินทุน"
      }
    ]
  },
  {
    "id": 635,
    "dom": 2,
    "question": "A company buys cyber insurance covering specified financial losses from service disruption. Which risk treatment is the PRIMARY purpose of this purchase?",
    "options": [
      "Avoidance",
      "Transfer or sharing",
      "Technical mitigation",
      "Unfunded acceptance"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Insurance shares specified financial consequences subject to coverage terms, limits, and exclusions.\n\nA: Buying insurance does not stop the insured business activity.\nC: The policy does not itself patch systems or reduce attack likelihood.\nD: Insurance adds an external financial arrangement rather than simply retaining the entire loss.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Insurance shares specified financial consequences subject to coverage terms, limits, and exclusions.",
    "question_th": "บริษัทซื้อประกันไซเบอร์ที่คุ้มครองความเสียหายทางการเงินบางประเภทจากบริการหยุดชะงัก การซื้อนี้มีเป้าหมายหลักเป็นการจัดการความเสี่ยงแบบใด?",
    "options_th": [
      "การหลีกเลี่ยง",
      "การถ่ายโอนหรือแบ่งปัน",
      "การลดความเสี่ยงทางเทคนิค",
      "การยอมรับโดยไม่จัดเงินรองรับ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ประกันแบ่งปันผลกระทบทางการเงินตามความคุ้มครอง วงเงิน และข้อยกเว้น\n\nA: การซื้อประกันไม่ได้ยุติกิจกรรมธุรกิจที่เอาประกัน\nC: กรมธรรม์ไม่ได้ลงแพตช์หรือลดโอกาสถูกโจมตีด้วยตัวมันเอง\nD: ประกันเพิ่มข้อตกลงทางการเงินภายนอก ไม่ใช่คงความเสียหายทั้งหมดไว้เอง\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Insurance shares specified financial consequences subject to coverage terms, limits, and exclusions.",
        "th": "ประกันแบ่งปันผลกระทบทางการเงินตามความคุ้มครอง วงเงิน และข้อยกเว้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Buying insurance does not stop the insured business activity.",
          "text_th": "การซื้อประกันไม่ได้ยุติกิจกรรมธุรกิจที่เอาประกัน"
        },
        {
          "letter": "C",
          "text_en": "The policy does not itself patch systems or reduce attack likelihood.",
          "text_th": "กรมธรรม์ไม่ได้ลงแพตช์หรือลดโอกาสถูกโจมตีด้วยตัวมันเอง"
        },
        {
          "letter": "D",
          "text_en": "Insurance adds an external financial arrangement rather than simply retaining the entire loss.",
          "text_th": "ประกันเพิ่มข้อตกลงทางการเงินภายนอก ไม่ใช่คงความเสียหายทั้งหมดไว้เอง"
        }
      ],
      "exam_tip": {
        "en": "Insurance can share financial impact without removing operational risk or accountability.",
        "th": "ประกันแบ่งปันผลกระทบทางการเงินได้ แต่ไม่ลบความเสี่ยงปฏิบัติการหรือความรับผิดชอบ"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1817,
    "dom": 2,
    "difficulty": "easy",
    "question": "A worker receives an SMS asking them to open a fake payroll login page. Which attack channel is used?",
    "options": [
      "Tailgating",
      "Smishing",
      "Vishing",
      "Baiting"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Tailgating is physical entry behind an authorized person, not SMS phishing.\nB. Correct: Smishing is social engineering delivered via SMS text messages.\nC. Incorrect: Vishing uses voice telephone calls rather than text messages.\nD. Incorrect: Baiting relies on luring victims with an attractive offer or media rather than identifying the SMS channel.",
    "short_explanation_en": "Smishing is social engineering delivered via SMS text messages.",
    "question_th": "พนักงานได้รับ SMS ให้เปิดหน้าเข้าสู่ระบบเงินเดือนปลอม ใช้ช่องทางโจมตีใด",
    "options_th": [
      "เดินตามเข้าพื้นที่",
      "หลอกผ่าน SMS",
      "หลอกผ่านเสียง",
      "ใช้สิ่งล่อใจ"
    ],
    "explanation_th": "A. ผิด: เป็นการเข้าถึงทางกายภาพ\nB. ถูก: ตรงกับช่องทางข้อความ SMS\nC. ผิด: ต้องเป็นเสียงหรือโทรศัพท์\nD. ผิด: ไม่ได้ระบุช่องทาง SMS โดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "Smishing is social engineering delivered via SMS text messages.",
        "th": "ตรงกับช่องทางข้อความ SMS"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Tailgating is physical entry behind an authorized person, not SMS phishing.",
          "text_th": "เป็นการเข้าถึงทางกายภาพ"
        },
        {
          "letter": "C",
          "text_en": "Vishing uses voice telephone calls rather than text messages.",
          "text_th": "ต้องเป็นเสียงหรือโทรศัพท์"
        },
        {
          "letter": "D",
          "text_en": "Baiting relies on luring victims with an attractive offer or media rather than identifying the SMS channel.",
          "text_th": "ไม่ได้ระบุช่องทาง SMS โดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Look for the channel keyword: SMS text message = smishing.",
        "th": "ดูช่องทางที่โจทย์ถาม"
      }
    },
    "vocabulary": [
      {
        "en": "payroll",
        "th": "เงินเดือน"
      }
    ]
  },
  {
    "id": 1867,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An auditor asks for proof that a quarterly access review occurred. Which evidence is best?",
    "options": [
      "A draft access policy",
      "A blank review form",
      "A list of planned meetings",
      "Dated review results and approval records"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A draft policy shows planned rules, not that a review was executed.\nB. Incorrect: A blank form contains no record of completed review work.\nC. Incorrect: A list of planned meetings proves scheduling only, not execution.\nD. Correct: Dated review results and approval records provide concrete audit proof that the quarterly review occurred.",
    "short_explanation_en": "Dated review results and approval records provide concrete audit proof that the quarterly review occurred.",
    "question_th": "ผู้ตรวจสอบขอหลักฐานว่ามีการทบทวนสิทธิ์รายไตรมาส หลักฐานใดดีที่สุด",
    "options_th": [
      "ร่างนโยบายสิทธิ์",
      "แบบฟอร์มเปล่า",
      "รายการประชุมที่วางแผน",
      "ผลทบทวนลงวันที่และบันทึกอนุมัติ"
    ],
    "explanation_th": "A. ผิด: ไม่ยืนยันการปฏิบัติ\nB. ผิด: ไม่มีผลการทบทวน\nC. ผิด: ไม่ยืนยันว่าเกิดขึ้น\nD. ถูก: แสดงการดำเนินงานจริง",
    "explanation_detail": {
      "correct": {
        "en": "Dated review results and approval records provide concrete audit proof that the quarterly review occurred.",
        "th": "แสดงการดำเนินงานจริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A draft policy shows planned rules, not that a review was executed.",
          "text_th": "ไม่ยืนยันการปฏิบัติ"
        },
        {
          "letter": "B",
          "text_en": "A blank form contains no record of completed review work.",
          "text_th": "ไม่มีผลการทบทวน"
        },
        {
          "letter": "C",
          "text_en": "A list of planned meetings proves scheduling only, not execution.",
          "text_th": "ไม่ยืนยันว่าเกิดขึ้น"
        }
      ],
      "exam_tip": {
        "en": "Auditors look for dated execution records and approvals as proof of compliance.",
        "th": "จับคำว่า proof แล้วเชื่อมกับหลักการ: แสดงการดำเนินงานจริง"
      }
    },
    "vocabulary": [
      {
        "en": "proof",
        "th": "หลักฐาน"
      }
    ]
  },
  {
    "id": 1765,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which authentication method is designed to resist credential phishing through origin binding?",
    "options": [
      "Password and PIN",
      "Security questions",
      "SMS OTP",
      "FIDO2 WebAuthn"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A password and PIN are both knowledge factors and can both be captured on a phishing page.\nB. Incorrect: Security questions are weak knowledge-based checks that can be guessed or phished.\nC. Incorrect: SMS OTP codes can be intercepted or relayed by real-time phishing proxies when users enter them on fake sites.\nD. Correct: FIDO2/WebAuthn cryptographically binds authentication to the legitimate website origin, resisting credential phishing.",
    "short_explanation_en": "FIDO2/WebAuthn cryptographically binds authentication to the legitimate website origin, resisting credential phishing.",
    "question_th": "วิธียืนยันตัวตนใดออกแบบให้ต้าน phishing ด้วยการผูกกับต้นทางเว็บไซต์",
    "options_th": [
      "รหัสผ่านและ PIN",
      "คำถามความปลอดภัย",
      "รหัสครั้งเดียวทาง SMS",
      "ฟิโดทู เว็บออธเอ็น"
    ],
    "explanation_th": "A. ผิด: เป็นปัจจัยความรู้ทั้งคู่\nB. ผิด: อาจถูกหลอกหรือเดา\nC. ผิด: อาจถูกหลอกให้เปิดเผย\nD. ถูก: ผูกการยืนยันกับเว็บไซต์ที่ถูกต้อง",
    "explanation_detail": {
      "correct": {
        "en": "FIDO2/WebAuthn cryptographically binds authentication to the legitimate website origin, resisting credential phishing.",
        "th": "ผูกการยืนยันกับเว็บไซต์ที่ถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A password and PIN are both knowledge factors and can both be captured on a phishing page.",
          "text_th": "เป็นปัจจัยความรู้ทั้งคู่"
        },
        {
          "letter": "B",
          "text_en": "Security questions are weak knowledge-based checks that can be guessed or phished.",
          "text_th": "อาจถูกหลอกหรือเดา"
        },
        {
          "letter": "C",
          "text_en": "SMS OTP codes can be intercepted or relayed by real-time phishing proxies when users enter them on fake sites.",
          "text_th": "อาจถูกหลอกให้เปิดเผย"
        }
      ],
      "exam_tip": {
        "en": "Origin-bound FIDO2/WebAuthn is the gold standard for phishing-resistant MFA.",
        "th": "Phishing-resistant = FIDO2"
      }
    },
    "vocabulary": [
      {
        "en": "origin binding",
        "th": "การผูกกับต้นทาง"
      }
    ]
  },
  {
    "id": 636,
    "dom": 2,
    "question": "Controls reduce a system’s remaining risk below the approved threshold. Policy requires documented business-owner acceptance before release. Which action is still REQUIRED?",
    "options": [
      "Repeat the assessment until no residual risk remains",
      "Use the installation ticket as the acceptance record",
      "Record the residual risk and obtain the owner’s acceptance",
      "Substitute the supplier’s warranty for internal approval"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Meeting a threshold does not replace the documented acceptance explicitly required by policy.\n\nA: The policy requires authorized acceptance, not a claim of zero risk.\nB: A completed installation ticket does not establish business-owner acceptance.\nD: A supplier warranty does not satisfy the stated internal decision process.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "Meeting a threshold does not replace the documented acceptance explicitly required by policy.",
    "question_th": "มาตรการควบคุมลดความเสี่ยงคงเหลือของระบบต่ำกว่าเกณฑ์ที่อนุมัติแล้ว นโยบายกำหนดให้เจ้าของงานทางธุรกิจยอมรับเป็นลายลักษณ์อักษรก่อนเปิดใช้ ยังจำเป็นต้องทำสิ่งใด?",
    "options_th": [
      "ประเมินซ้ำจนไม่มีความเสี่ยงคงเหลือ",
      "ใช้ใบงานติดตั้งแทนบันทึกยอมรับความเสี่ยง",
      "บันทึกความเสี่ยงคงเหลือและขอให้เจ้าของงานยอมรับ",
      "ใช้การรับประกันของคู่ค้าแทนการอนุมัติภายใน"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การผ่านเกณฑ์ไม่ทดแทนการยอมรับเป็นลายลักษณ์อักษรที่นโยบายกำหนด\n\nA: นโยบายกำหนดให้ยอมรับโดยผู้มีอำนาจ ไม่ได้กำหนดให้ความเสี่ยงเป็นศูนย์\nB: ใบงานติดตั้งที่เสร็จไม่ได้แสดงว่าเจ้าของงานทางธุรกิจยอมรับแล้ว\nD: การรับประกันของคู่ค้าไม่ทดแทนกระบวนการตัดสินใจภายในที่โจทย์กำหนด\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "Meeting a threshold does not replace the documented acceptance explicitly required by policy.",
        "th": "การผ่านเกณฑ์ไม่ทดแทนการยอมรับเป็นลายลักษณ์อักษรที่นโยบายกำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The policy requires authorized acceptance, not a claim of zero risk.",
          "text_th": "นโยบายกำหนดให้ยอมรับโดยผู้มีอำนาจ ไม่ได้กำหนดให้ความเสี่ยงเป็นศูนย์"
        },
        {
          "letter": "B",
          "text_en": "A completed installation ticket does not establish business-owner acceptance.",
          "text_th": "ใบงานติดตั้งที่เสร็จไม่ได้แสดงว่าเจ้าของงานทางธุรกิจยอมรับแล้ว"
        },
        {
          "letter": "D",
          "text_en": "A supplier warranty does not satisfy the stated internal decision process.",
          "text_th": "การรับประกันของคู่ค้าไม่ทดแทนกระบวนการตัดสินใจภายในที่โจทย์กำหนด"
        }
      ],
      "exam_tip": {
        "en": "Read the stated approval rule before deciding that implementation is complete.",
        "th": "อ่านเงื่อนไขอนุมัติที่ระบุก่อนตัดสินว่าดำเนินการครบแล้ว"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1859,
    "dom": 2,
    "difficulty": "easy",
    "question": "An employee uses an unapproved AI tool for company documents. What is this called?",
    "options": [
      "Shadow AI",
      "Data poisoning",
      "Model drift",
      "Model theft"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Shadow AI describes the unauthorized use of unapproved AI tools or services outside organizational governance.\nB. Incorrect: Data poisoning involves manipulating training data to corrupt model behavior.\nC. Incorrect: Model drift refers to performance degradation over time as real-world data shifts.\nD. Incorrect: Model theft involves stealing a model's parameters or architecture.",
    "short_explanation_en": "Shadow AI describes the unauthorized use of unapproved AI tools or services outside organizational governance.",
    "question_th": "พนักงานใช้เครื่องมือ AI ที่ไม่ได้รับอนุมัติกับเอกสารบริษัท เรียกว่าอะไร",
    "options_th": [
      "AI นอกการอนุมัติ",
      "ปนเปื้อนข้อมูลฝึก",
      "โมเดลเปลี่ยนประสิทธิภาพ",
      "ขโมยโมเดล"
    ],
    "explanation_th": "A. ถูก: ใช้ AI นอกการกำกับ\nB. ผิด: ไม่ได้แก้ข้อมูลฝึก\nC. ผิด: ไม่ได้กล่าวถึงประสิทธิภาพ\nD. ผิด: ไม่ได้ขโมยโมเดล",
    "explanation_detail": {
      "correct": {
        "en": "Shadow AI describes the unauthorized use of unapproved AI tools or services outside organizational governance.",
        "th": "ใช้ AI นอกการกำกับ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Data poisoning involves manipulating training data to corrupt model behavior.",
          "text_th": "ไม่ได้แก้ข้อมูลฝึก"
        },
        {
          "letter": "C",
          "text_en": "Model drift refers to performance degradation over time as real-world data shifts.",
          "text_th": "ไม่ได้กล่าวถึงประสิทธิภาพ"
        },
        {
          "letter": "D",
          "text_en": "Model theft involves stealing a model's parameters or architecture.",
          "text_th": "ไม่ได้ขโมยโมเดล"
        }
      ],
      "exam_tip": {
        "en": "Using unapproved AI tools for work data is Shadow AI.",
        "th": "จับคำว่า unapproved แล้วเชื่อมกับหลักการ: ใช้ AI นอกการกำกับ"
      }
    },
    "vocabulary": [
      {
        "en": "unapproved",
        "th": "ไม่ได้รับอนุมัติ"
      }
    ]
  },
  {
    "id": 1811,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A cloud team needs detailed secure configuration recommendations for its operating systems. Which resource best matches this task?",
    "options": [
      "COBIT",
      "ISO 31000",
      "CIS Benchmarks",
      "ISO 22301"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: COBIT addresses enterprise IT governance rather than OS-specific hardening settings.\nB. Incorrect: ISO 31000 provides general risk management principles rather than technical OS configurations.\nC. Correct: CIS Benchmarks provide detailed, technology-specific secure configuration recommendations for operating systems and software.\nD. Incorrect: ISO 22301 governs business continuity management rather than OS hardening.",
    "short_explanation_en": "CIS Benchmarks provide detailed, technology-specific secure configuration recommendations for operating systems and software.",
    "question_th": "ทีมคลาวด์ต้องการคำแนะนำการตั้งค่าระบบปฏิบัติการอย่างปลอดภัยแบบละเอียด แหล่งใดเหมาะที่สุด",
    "options_th": [
      "โคบิต",
      "ไอเอสโอ 31000",
      "เกณฑ์ CIS",
      "ไอเอสโอ 22301"
    ],
    "explanation_th": "A. ผิด: เน้นกำกับ IT\nB. ผิด: แนวทางความเสี่ยงทั่วไป\nC. ถูก: ให้แนวทางตั้งค่าระบบเฉพาะเทคโนโลยี\nD. ผิด: เน้นความต่อเนื่อง",
    "explanation_detail": {
      "correct": {
        "en": "CIS Benchmarks provide detailed, technology-specific secure configuration recommendations for operating systems and software.",
        "th": "ให้แนวทางตั้งค่าระบบเฉพาะเทคโนโลยี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "COBIT addresses enterprise IT governance rather than OS-specific hardening settings.",
          "text_th": "เน้นกำกับ IT"
        },
        {
          "letter": "B",
          "text_en": "ISO 31000 provides general risk management principles rather than technical OS configurations.",
          "text_th": "แนวทางความเสี่ยงทั่วไป"
        },
        {
          "letter": "D",
          "text_en": "ISO 22301 governs business continuity management rather than OS hardening.",
          "text_th": "เน้นความต่อเนื่อง"
        }
      ],
      "exam_tip": {
        "en": "Technology-specific system hardening guidance points to CIS Benchmarks.",
        "th": "Configuration hardening คือ benchmarks"
      }
    },
    "vocabulary": [
      {
        "en": "configuration",
        "th": "การตั้งค่า"
      }
    ]
  },
  {
    "id": 1756,
    "dom": 2,
    "difficulty": "easy",
    "question": "What best supports a claim that a required access review occurred?",
    "options": [
      "Dated review records and approvals",
      "A list of planned controls",
      "A future meeting invitation",
      "An unsigned draft policy"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Dated review records and signed approvals provide verifiable objective evidence that the access review actually took place.\nB. Incorrect: A list of planned controls only shows intention, not that the control was executed.\nC. Incorrect: A future meeting invitation proves only that a meeting was scheduled, not completed.\nD. Incorrect: An unsigned draft policy is incomplete and does not prove a review occurred.",
    "short_explanation_en": "Dated review records and signed approvals provide verifiable objective evidence that the access review actually took place.",
    "question_th": "อะไรสนับสนุนข้ออ้างว่ามีการทบทวนสิทธิ์ตามข้อกำหนดดีที่สุด",
    "options_th": [
      "บันทึกทบทวนลงวันที่และการอนุมัติ",
      "รายการมาตรการที่วางแผน",
      "คำเชิญประชุมในอนาคต",
      "ร่างนโยบายไม่ลงนาม"
    ],
    "explanation_th": "A. ถูก: เป็นหลักฐานการดำเนินงาน\nB. ผิด: ไม่พิสูจน์การปฏิบัติ\nC. ผิด: ยังไม่เกิดการทบทวน\nD. ผิด: ไม่พิสูจน์การดำเนินงาน",
    "explanation_detail": {
      "correct": {
        "en": "Dated review records and signed approvals provide verifiable objective evidence that the access review actually took place.",
        "th": "เป็นหลักฐานการดำเนินงาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A list of planned controls only shows intention, not that the control was executed.",
          "text_th": "ไม่พิสูจน์การปฏิบัติ"
        },
        {
          "letter": "C",
          "text_en": "A future meeting invitation proves only that a meeting was scheduled, not completed.",
          "text_th": "ยังไม่เกิดการทบทวน"
        },
        {
          "letter": "D",
          "text_en": "An unsigned draft policy is incomplete and does not prove a review occurred.",
          "text_th": "ไม่พิสูจน์การดำเนินงาน"
        }
      ],
      "exam_tip": {
        "en": "Compliance claims require objective, dated evidence of actual execution.",
        "th": "Compliance ต้องมีหลักฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "evidence",
        "th": "หลักฐาน"
      }
    ]
  },
  {
    "id": 637,
    "dom": 2,
    "question": "A payment service requires recovery within fifteen minutes and no loss of acknowledged transactions. Which proposed design BEST supports these requirements, subject to tested failover?",
    "options": [
      "A cold site with replacement servers ordered after the outage",
      "A warm site restored from nightly database backups",
      "A ready site using asynchronous replication with up to five minutes of lag",
      "A ready site with synchronous transaction replication and controlled failover"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. A ready site and synchronous committed-data replication best support the stated targets; failure handling and recovery still need testing.\n\nA: Post-event procurement and setup are unlikely to fit the fifteen-minute recovery requirement.\nB: Nightly copies can lose acknowledged transactions created after the backup.\nC: Replication lag can leave acknowledged transactions absent from the recovery copy.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "A ready site and synchronous committed-data replication best support the stated targets; failure handling and recovery still need testing.",
    "question_th": "บริการชำระเงินต้องฟื้นภายใน 15 นาทีและไม่สูญเสียธุรกรรมที่ยืนยันรับแล้ว แบบระบบใดรองรับเงื่อนไขเหล่านี้ได้เหมาะสมที่สุด โดยยังต้องทดสอบการสลับระบบ?",
    "options_th": [
      "Cold site ที่สั่งเซิร์ฟเวอร์ทดแทนหลังระบบหยุด",
      "Warm site ที่กู้จากฐานข้อมูลสำรองทุกคืน",
      "สถานที่พร้อมใช้ที่จำลองข้อมูลแบบ Asynchronous โดยหน่วงได้ถึง 5 นาที",
      "สถานที่พร้อมใช้ที่จำลองธุรกรรมแบบ Synchronous และควบคุมการสลับระบบ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: สถานที่พร้อมใช้และการจำลองข้อมูลที่ยืนยันแบบ Synchronous รองรับเป้าหมายได้ตรงที่สุด แต่ยังต้องทดสอบการรับมือความขัดข้องและกู้คืน\n\nA: การจัดซื้อและตั้งระบบหลังเกิดเหตุไม่น่ารองรับการฟื้นใน 15 นาที\nB: สำเนารายคืนอาจสูญเสียธุรกรรมที่ยืนยันหลังสำรองข้อมูล\nC: ความหน่วงการจำลองอาจทำให้สำเนากู้คืนขาดธุรกรรมที่ยืนยันแล้ว\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "A ready site and synchronous committed-data replication best support the stated targets; failure handling and recovery still need testing.",
        "th": "สถานที่พร้อมใช้และการจำลองข้อมูลที่ยืนยันแบบ Synchronous รองรับเป้าหมายได้ตรงที่สุด แต่ยังต้องทดสอบการรับมือความขัดข้องและกู้คืน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Post-event procurement and setup are unlikely to fit the fifteen-minute recovery requirement.",
          "text_th": "การจัดซื้อและตั้งระบบหลังเกิดเหตุไม่น่ารองรับการฟื้นใน 15 นาที"
        },
        {
          "letter": "B",
          "text_en": "Nightly copies can lose acknowledged transactions created after the backup.",
          "text_th": "สำเนารายคืนอาจสูญเสียธุรกรรมที่ยืนยันหลังสำรองข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "Replication lag can leave acknowledged transactions absent from the recovery copy.",
          "text_th": "ความหน่วงการจำลองอาจทำให้สำเนากู้คืนขาดธุรกรรมที่ยืนยันแล้ว"
        }
      ],
      "exam_tip": {
        "en": "A site label alone does not guarantee an RTO or RPO; examine replication and failover.",
        "th": "ชื่อประเภทสถานที่เพียงอย่างเดียวไม่รับประกัน RTO หรือ RPO ต้องดูการจำลองข้อมูลและสลับระบบ"
      }
    },
    "difficulty": "hard"
  },
  {
    "id": 1868,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A report compares weekly alerts with monthly alerts as raw totals. What should the analyst standardize first?",
    "options": [
      "Alert owner",
      "Reporting period",
      "Chart color",
      "Report title"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Standardizing alert ownership does not fix comparing a 7-day count against a 30-day count.\nB. Correct: Standardizing the reporting period ensures both totals cover comparable time windows.\nC. Incorrect: Chart color affects presentation only and does not fix mismatched time periods.\nD. Incorrect: Changing the report title does not make weekly and monthly raw totals comparable.",
    "short_explanation_en": "Standardizing the reporting period ensures both totals cover comparable time windows.",
    "question_th": "รายงานเปรียบเทียบยอดแจ้งเตือนรายสัปดาห์กับรายเดือน ควรปรับอะไรให้ตรงกันก่อน",
    "options_th": [
      "เจ้าของการแจ้งเตือน",
      "ช่วงเวลารายงาน",
      "สีกราฟ",
      "ชื่อรายงาน"
    ],
    "explanation_th": "A. ผิด: ไม่แก้ช่วงเวลา\nB. ถูก: ต้องใช้ช่วงเวลาเทียบเคียงกัน\nC. ผิด: ไม่แก้ความต่างของเวลา\nD. ผิด: ไม่เปลี่ยนฐานวัด",
    "explanation_detail": {
      "correct": {
        "en": "Standardizing the reporting period ensures both totals cover comparable time windows.",
        "th": "ต้องใช้ช่วงเวลาเทียบเคียงกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Standardizing alert ownership does not fix comparing a 7-day count against a 30-day count.",
          "text_th": "ไม่แก้ช่วงเวลา"
        },
        {
          "letter": "C",
          "text_en": "Chart color affects presentation only and does not fix mismatched time periods.",
          "text_th": "ไม่แก้ความต่างของเวลา"
        },
        {
          "letter": "D",
          "text_en": "Changing the report title does not make weekly and monthly raw totals comparable.",
          "text_th": "ไม่เปลี่ยนฐานวัด"
        }
      ],
      "exam_tip": {
        "en": "Standardize the reporting period before comparing raw totals across time.",
        "th": "จับคำว่า weekly versus monthly แล้วเชื่อมกับหลักการ: ต้องใช้ช่วงเวลาเทียบเคียงกัน"
      }
    },
    "vocabulary": [
      {
        "en": "weekly versus monthly",
        "th": "รายสัปดาห์เทียบรายเดือน"
      }
    ]
  },
  {
    "id": 1818,
    "dom": 2,
    "difficulty": "easy",
    "question": "A technician needs exact steps for disabling a departing employee's account. Which document should be followed?",
    "options": [
      "Policy",
      "Standard",
      "Guideline",
      "Procedure"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A policy states high-level requirements and management intent, not step-by-step offboarding actions.\nB. Incorrect: A standard defines mandatory technical or compliance rules rather than task-by-task instructions.\nC. Incorrect: A guideline offers discretionary advice rather than exact mandatory steps.\nD. Correct: A procedure lays out exact step-by-step instructions for tasks like disabling a departing user's account.",
    "short_explanation_en": "A procedure lays out exact step-by-step instructions for tasks like disabling a departing user's account.",
    "question_th": "ช่างต้องการขั้นตอนที่ชัดเจนในการปิดบัญชีพนักงานที่ลาออก ควรใช้เอกสารใด",
    "options_th": [
      "นโยบาย",
      "มาตรฐาน",
      "แนวทางแนะนำ",
      "ขั้นตอนปฏิบัติ"
    ],
    "explanation_th": "A. ผิด: กำหนดทิศทางระดับสูง\nB. ผิด: กำหนดเกณฑ์ที่ต้องปฏิบัติ\nC. ผิด: ไม่ใช่ขั้นตอนที่กำหนดโดยตรง\nD. ถูก: ระบุวิธีทำทีละขั้น",
    "explanation_detail": {
      "correct": {
        "en": "A procedure lays out exact step-by-step instructions for tasks like disabling a departing user's account.",
        "th": "ระบุวิธีทำทีละขั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A policy states high-level requirements and management intent, not step-by-step offboarding actions.",
          "text_th": "กำหนดทิศทางระดับสูง"
        },
        {
          "letter": "B",
          "text_en": "A standard defines mandatory technical or compliance rules rather than task-by-task instructions.",
          "text_th": "กำหนดเกณฑ์ที่ต้องปฏิบัติ"
        },
        {
          "letter": "C",
          "text_en": "A guideline offers discretionary advice rather than exact mandatory steps.",
          "text_th": "ไม่ใช่ขั้นตอนที่กำหนดโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Exact step-by-step operational instructions belong in a procedure.",
        "th": "ขั้นตอนปฏิบัติคือ procedure"
      }
    },
    "vocabulary": [
      {
        "en": "departing",
        "th": "กำลังออกจากงาน"
      }
    ]
  },
  {
    "id": 1767,
    "dom": 2,
    "difficulty": "medium",
    "question": "A caller claims to be support and requests a verification code. Which term identifies the communication channel?",
    "options": [
      "Smishing",
      "Whaling",
      "Pretexting",
      "Vishing"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Smishing uses SMS text messages rather than phone calls.\nB. Incorrect: Whaling identifies the target group (senior executives), not the communication channel.\nC. Incorrect: Pretexting describes the fabricated storyline used to deceive the victim, not the delivery channel.\nD. Correct: Vishing (voice phishing) specifically identifies telephone or voice communication as the attack channel.",
    "short_explanation_en": "Vishing (voice phishing) specifically identifies telephone or voice communication as the attack channel.",
    "question_th": "ผู้โทรอ้างเป็นฝ่ายสนับสนุนและขอรหัสยืนยัน คำใดระบุช่องทางการโจมตี",
    "options_th": [
      "ฟิชชิงผ่าน SMS",
      "โจมตีผู้บริหาร",
      "สร้างเรื่องปลอม",
      "ฟิชชิงผ่านเสียง"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การโทร\nB. ผิด: ระบุกลุ่มเป้าหมาย\nC. ผิด: ระบุวิธีหลอกไม่ใช่ช่องทาง\nD. ถูก: ช่องทางคือการโทร",
    "explanation_detail": {
      "correct": {
        "en": "Vishing (voice phishing) specifically identifies telephone or voice communication as the attack channel.",
        "th": "ช่องทางคือการโทร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Smishing uses SMS text messages rather than phone calls.",
          "text_th": "ไม่ใช่การโทร"
        },
        {
          "letter": "B",
          "text_en": "Whaling identifies the target group (senior executives), not the communication channel.",
          "text_th": "ระบุกลุ่มเป้าหมาย"
        },
        {
          "letter": "C",
          "text_en": "Pretexting describes the fabricated storyline used to deceive the victim, not the delivery channel.",
          "text_th": "ระบุวิธีหลอกไม่ใช่ช่องทาง"
        }
      ],
      "exam_tip": {
        "en": "Voice or phone-based social engineering is vishing.",
        "th": "Phone = Vishing"
      }
    },
    "vocabulary": [
      {
        "en": "caller",
        "th": "ผู้โทร"
      }
    ]
  },
  {
    "id": 638,
    "dom": 2,
    "question": "Managers want to discuss recovery roles and communication gaps without stopping production systems. Which exercise is MOST appropriate for this initial review?",
    "options": [
      "Tabletop exercise",
      "Full-interruption test",
      "Parallel processing test",
      "Backup integrity scan"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. A tabletop is a discussion-based exercise suited to reviewing roles and decisions without live service interruption.\n\nB: A full-interruption test conflicts with the explicit requirement to keep production running.\nC: A parallel test exercises technical processing rather than being the simplest discussion-based roles review.\nD: A backup scan does not exercise managerial roles or cross-team communications.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "A tabletop is a discussion-based exercise suited to reviewing roles and decisions without live service interruption.",
    "question_th": "ผู้จัดการต้องการหารือบทบาทกู้คืนและช่องว่างการสื่อสารโดยไม่หยุดระบบจริง การซ้อมใดเหมาะสมที่สุดสำหรับการทบทวนเริ่มต้นนี้?",
    "options_th": [
      "การซ้อมแบบ Tabletop",
      "การทดสอบหยุดระบบจริงทั้งหมด",
      "การทดสอบประมวลผลคู่ขนาน",
      "การสแกนความสมบูรณ์ข้อมูลสำรอง"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Tabletop เป็นการซ้อมผ่านการหารือ เหมาะกับทบทวนบทบาทและการตัดสินใจโดยไม่หยุดบริการจริง\n\nB: การหยุดระบบจริงขัดกับเงื่อนไขที่ต้องให้ระบบหลักทำงานต่อ\nC: การทดสอบคู่ขนานทดสอบการประมวลผลทางเทคนิค ไม่ใช่การหารือทบทวนบทบาทแบบเบื้องต้นที่ตรงที่สุด\nD: การสแกนข้อมูลสำรองไม่ทดสอบบทบาทผู้จัดการหรือการสื่อสารข้ามทีม\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "A tabletop is a discussion-based exercise suited to reviewing roles and decisions without live service interruption.",
        "th": "Tabletop เป็นการซ้อมผ่านการหารือ เหมาะกับทบทวนบทบาทและการตัดสินใจโดยไม่หยุดบริการจริง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A full-interruption test conflicts with the explicit requirement to keep production running.",
          "text_th": "การหยุดระบบจริงขัดกับเงื่อนไขที่ต้องให้ระบบหลักทำงานต่อ"
        },
        {
          "letter": "C",
          "text_en": "A parallel test exercises technical processing rather than being the simplest discussion-based roles review.",
          "text_th": "การทดสอบคู่ขนานทดสอบการประมวลผลทางเทคนิค ไม่ใช่การหารือทบทวนบทบาทแบบเบื้องต้นที่ตรงที่สุด"
        },
        {
          "letter": "D",
          "text_en": "A backup scan does not exercise managerial roles or cross-team communications.",
          "text_th": "การสแกนข้อมูลสำรองไม่ทดสอบบทบาทผู้จัดการหรือการสื่อสารข้ามทีม"
        }
      ],
      "exam_tip": {
        "en": "Match exercise scope and disruption to the learning objective.",
        "th": "เลือกขอบเขตและผลกระทบการซ้อมให้ตรงเป้าหมายที่ต้องการทดสอบ"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1813,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A monitoring tool flags unusual authentication activity. Analysts have not yet started containment. Which CSF function describes the flagging activity?",
    "options": [
      "Respond",
      "Detect",
      "Protect",
      "Govern"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Respond begins when teams take action to contain or handle a detected incident, which has not started yet.\nB. Correct: Detect covers monitoring and identifying anomalous events such as unusual authentication activity.\nC. Incorrect: Protect implements safeguards to prevent or limit impact rather than flagging active anomalies.\nD. Incorrect: Govern sets strategy, policy, and oversight rather than operating monitoring alerts.",
    "short_explanation_en": "Detect covers monitoring and identifying anomalous events such as unusual authentication activity.",
    "question_th": "เครื่องมือติดตามแจ้งกิจกรรมยืนยันตัวตนผิดปกติ นักวิเคราะห์ยังไม่เริ่มควบคุมเหตุ ฟังก์ชันใดอธิบายการแจ้งนี้",
    "options_th": [
      "ตอบสนอง",
      "ตรวจจับ",
      "ป้องกัน",
      "กำกับดูแล"
    ],
    "explanation_th": "A. ผิด: ยังไม่ได้เริ่มจัดการเหตุ\nB. ถูก: ค้นหากิจกรรมผิดปกติ\nC. ผิด: ไม่ใช่การค้นหาเหตุ\nD. ผิด: ไม่ใช่การกำหนดนโยบาย",
    "explanation_detail": {
      "correct": {
        "en": "Detect covers monitoring and identifying anomalous events such as unusual authentication activity.",
        "th": "ค้นหากิจกรรมผิดปกติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Respond begins when teams take action to contain or handle a detected incident, which has not started yet.",
          "text_th": "ยังไม่ได้เริ่มจัดการเหตุ"
        },
        {
          "letter": "C",
          "text_en": "Protect implements safeguards to prevent or limit impact rather than flagging active anomalies.",
          "text_th": "ไม่ใช่การค้นหาเหตุ"
        },
        {
          "letter": "D",
          "text_en": "Govern sets strategy, policy, and oversight rather than operating monitoring alerts.",
          "text_th": "ไม่ใช่การกำหนดนโยบาย"
        }
      ],
      "exam_tip": {
        "en": "Monitoring tools flagging anomalous activity fall under NIST CSF Detect.",
        "th": "พบเหตุคือ Detect"
      }
    },
    "vocabulary": [
      {
        "en": "flag",
        "th": "แจ้งสัญญาณ"
      }
    ]
  },
  {
    "id": 1861,
    "dom": 2,
    "difficulty": "easy",
    "question": "A company seeks certification for its information security management system. Which standard fits?",
    "options": [
      "ITIL",
      "COBIT",
      "ISO 27002",
      "ISO 27001"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: ITIL focuses on IT service management practices, not ISMS certification.\nB. Incorrect: COBIT focuses on enterprise IT governance rather than ISMS certification.\nC. Incorrect: ISO/IEC 27002 provides control guidance and cannot be used for ISMS certification.\nD. Correct: ISO/IEC 27001 defines the certifiable requirements for an ISMS.",
    "short_explanation_en": "ISO/IEC 27001 defines the certifiable requirements for an ISMS.",
    "question_th": "บริษัทต้องการรับรองระบบบริหารความมั่นคงสารสนเทศ มาตรฐานใดเหมาะสม",
    "options_th": [
      "กรอบ ITIL",
      "กรอบ COBIT",
      "มาตรฐาน ISO 27002",
      "มาตรฐาน ISO 27001"
    ],
    "explanation_th": "A. ผิด: เน้นบริหารบริการ IT\nB. ผิด: เน้นกำกับและบริหาร IT\nC. ผิด: เป็นแนวทางมาตรการไม่ใช่มาตรฐานรับรอง ISMS\nD. ถูก: กำหนดข้อกำหนด ISMS",
    "explanation_detail": {
      "correct": {
        "en": "ISO/IEC 27001 defines the certifiable requirements for an ISMS.",
        "th": "กำหนดข้อกำหนด ISMS"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ITIL focuses on IT service management practices, not ISMS certification.",
          "text_th": "เน้นบริหารบริการ IT"
        },
        {
          "letter": "B",
          "text_en": "COBIT focuses on enterprise IT governance rather than ISMS certification.",
          "text_th": "เน้นกำกับและบริหาร IT"
        },
        {
          "letter": "C",
          "text_en": "ISO/IEC 27002 provides control guidance and cannot be used for ISMS certification.",
          "text_th": "เป็นแนวทางมาตรการไม่ใช่มาตรฐานรับรอง ISMS"
        }
      ],
      "exam_tip": {
        "en": "Certification of an ISMS uses ISO/IEC 27001.",
        "th": "จับคำว่า certification แล้วเชื่อมกับหลักการ: กำหนดข้อกำหนด ISMS"
      }
    },
    "vocabulary": [
      {
        "en": "certification",
        "th": "การรับรอง"
      }
    ]
  },
  {
    "id": 1871,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A company wants authentication resistant to fake login websites. Which option is best?",
    "options": [
      "SMS code",
      "Email code",
      "FIDO2 security key",
      "Password and security question"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: SMS codes can be phished when a user types them into a spoofed login page.\nB. Incorrect: Email verification codes can likewise be tricked from users on fake login sites.\nC. Correct: A FIDO2 security key binds authentication cryptographically to the legitimate site origin, resisting fake login pages.\nD. Incorrect: Passwords and security questions are both knowledge factors easily captured by phishing.",
    "short_explanation_en": "A FIDO2 security key binds authentication cryptographically to the legitimate site origin, resisting fake login pages.",
    "question_th": "บริษัทต้องการยืนยันตัวตนที่ต้านเว็บล็อกอินปลอม วิธีใดดีที่สุด",
    "options_th": [
      "รหัส SMS",
      "รหัสทางอีเมล",
      "กุญแจ FIDO2",
      "รหัสผ่านและคำถาม"
    ],
    "explanation_th": "A. ผิด: อาจถูกหลอกให้ส่งต่อ\nB. ผิด: อาจถูกหลอกให้ส่งต่อ\nC. ถูก: ผูกการยืนยันกับเว็บไซต์จริง\nD. ผิด: ทั้งคู่เป็นสิ่งที่รู้และถูกหลอกได้",
    "explanation_detail": {
      "correct": {
        "en": "A FIDO2 security key binds authentication cryptographically to the legitimate site origin, resisting fake login pages.",
        "th": "ผูกการยืนยันกับเว็บไซต์จริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SMS codes can be phished when a user types them into a spoofed login page.",
          "text_th": "อาจถูกหลอกให้ส่งต่อ"
        },
        {
          "letter": "B",
          "text_en": "Email verification codes can likewise be tricked from users on fake login sites.",
          "text_th": "อาจถูกหลอกให้ส่งต่อ"
        },
        {
          "letter": "D",
          "text_en": "Passwords and security questions are both knowledge factors easily captured by phishing.",
          "text_th": "ทั้งคู่เป็นสิ่งที่รู้และถูกหลอกได้"
        }
      ],
      "exam_tip": {
        "en": "Phishing resistance against fake login websites requires origin-bound FIDO2.",
        "th": "จับคำว่า resistant to fake login websites แล้วเชื่อมกับหลักการ: ผูกการยืนยันกับเว็บไซต์จริง"
      }
    },
    "vocabulary": [
      {
        "en": "resistant to fake login websites",
        "th": "ต้านเว็บล็อกอินปลอม"
      }
    ]
  },
  {
    "id": 639,
    "dom": 2,
    "question": "Three independent services are unavailable. Their maximum tolerable downtimes are dispatch: two hours, payroll: seventy-two hours, and marketing: one hundred twenty hours. Assuming equal recovery effort and no shared dependencies, which should be restored FIRST?",
    "options": [
      "Payroll, because it serves internal employees",
      "Dispatch, because it has the shortest tolerable downtime",
      "Marketing, because it has an external audience",
      "Whichever service has the most recent backup"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. With effort and dependencies held equal, dispatch reaches its tolerable disruption limit first.\n\nA: Internal audience alone does not outweigh the much shorter tolerable downtime stated for dispatch.\nC: External visibility does not override the explicit business downtime limits.\nD: Backup recency alone does not establish the business recovery priority.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "With effort and dependencies held equal, dispatch reaches its tolerable disruption limit first.",
    "question_th": "บริการอิสระ 3 ระบบหยุดทำงาน โดยทนหยุดได้สูงสุดดังนี้ งานจัดส่งฉุกเฉิน 2 ชั่วโมง เงินเดือน 72 ชั่วโมง และการตลาด 120 ชั่วโมง หากใช้แรงกู้คืนเท่ากันและไม่มีการพึ่งพาร่วม ควรฟื้นระบบใดก่อน?",
    "options_th": [
      "เงินเดือน เพราะให้บริการพนักงานภายใน",
      "งานจัดส่งฉุกเฉิน เพราะทนหยุดได้สั้นที่สุด",
      "การตลาด เพราะมีผู้ใช้ภายนอก",
      "ระบบที่มีข้อมูลสำรองใหม่ที่สุด"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: เมื่อแรงกู้คืนและการพึ่งพาเท่ากัน งานฉุกเฉินจะถึงขีดจำกัดหยุดชะงักก่อน\n\nA: การให้บริการภายในเพียงอย่างเดียวไม่สำคัญเหนือกรอบเวลาของงานฉุกเฉินที่สั้นกว่ามาก\nC: การมองเห็นจากภายนอกไม่แทนเกณฑ์เวลาหยุดทางธุรกิจที่กำหนด\nD: ความใหม่ของข้อมูลสำรองเพียงอย่างเดียวไม่กำหนดลำดับกู้คืนทางธุรกิจ\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "With effort and dependencies held equal, dispatch reaches its tolerable disruption limit first.",
        "th": "เมื่อแรงกู้คืนและการพึ่งพาเท่ากัน งานฉุกเฉินจะถึงขีดจำกัดหยุดชะงักก่อน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Internal audience alone does not outweigh the much shorter tolerable downtime stated for dispatch.",
          "text_th": "การให้บริการภายในเพียงอย่างเดียวไม่สำคัญเหนือกรอบเวลาของงานฉุกเฉินที่สั้นกว่ามาก"
        },
        {
          "letter": "C",
          "text_en": "External visibility does not override the explicit business downtime limits.",
          "text_th": "การมองเห็นจากภายนอกไม่แทนเกณฑ์เวลาหยุดทางธุรกิจที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "Backup recency alone does not establish the business recovery priority.",
          "text_th": "ความใหม่ของข้อมูลสำรองเพียงอย่างเดียวไม่กำหนดลำดับกู้คืนทางธุรกิจ"
        }
      ],
      "exam_tip": {
        "en": "Prioritize business impact while checking prerequisites and dependencies.",
        "th": "จัดลำดับตามผลกระทบธุรกิจพร้อมตรวจเงื่อนไขก่อนหน้าและการพึ่งพา"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1758,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which test verifies that backed-up files can actually be recovered?",
    "options": [
      "Review purchase invoices",
      "Review backup schedule",
      "Count backup jobs",
      "Restore test"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Reviewing purchase invoices confirms spending, not whether backups can be restored.\nB. Incorrect: Checking a backup schedule only shows when jobs are planned to run, not whether data is recoverable.\nC. Incorrect: Counting backup jobs confirms activity volume but does not verify data integrity or recoverability.\nD. Correct: Performing a restore test directly validates that backed-up files can actually be recovered and used.",
    "short_explanation_en": "Performing a restore test directly validates that backed-up files can actually be recovered and used.",
    "question_th": "การทดสอบใดยืนยันว่าไฟล์สำรองกู้คืนได้จริง",
    "options_th": [
      "ตรวจใบซื้อ",
      "ตรวจตารางสำรอง",
      "นับงานสำรอง",
      "ทดสอบกู้คืน"
    ],
    "explanation_th": "A. ผิด: ไม่เกี่ยวกับการกู้คืน\nB. ผิด: ไม่พิสูจน์การกู้คืน\nC. ผิด: ไม่พิสูจน์ความสมบูรณ์\nD. ถูก: พิสูจน์การกู้คืนจริง",
    "explanation_detail": {
      "correct": {
        "en": "Performing a restore test directly validates that backed-up files can actually be recovered and used.",
        "th": "พิสูจน์การกู้คืนจริง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reviewing purchase invoices confirms spending, not whether backups can be restored.",
          "text_th": "ไม่เกี่ยวกับการกู้คืน"
        },
        {
          "letter": "B",
          "text_en": "Checking a backup schedule only shows when jobs are planned to run, not whether data is recoverable.",
          "text_th": "ไม่พิสูจน์การกู้คืน"
        },
        {
          "letter": "C",
          "text_en": "Counting backup jobs confirms activity volume but does not verify data integrity or recoverability.",
          "text_th": "ไม่พิสูจน์ความสมบูรณ์"
        }
      ],
      "exam_tip": {
        "en": "Backup job success does not prove recoverability—only a restore test does.",
        "th": "Backup success ไม่เท่ากับ restore success"
      }
    },
    "vocabulary": [
      {
        "en": "verify",
        "th": "ยืนยัน"
      }
    ]
  },
  {
    "id": 1768,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Finance staff face specialized invoice fraud. Which training is most appropriate?",
    "options": [
      "Physical evacuation training",
      "Network engineering training",
      "Role-based training",
      "Generic orientation only"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Physical evacuation training addresses life safety emergencies, not financial invoice fraud.\nB. Incorrect: Network engineering training is technical infrastructure training unrelated to finance invoice workflows.\nC. Correct: Role-based training tailors security education to the specific threats and duties faced by finance staff.\nD. Incorrect: Generic orientation covers broad basics and does not adequately address specialized invoice fraud risks.",
    "short_explanation_en": "Role-based training tailors security education to the specific threats and duties faced by finance staff.",
    "question_th": "ฝ่ายการเงินเผชิญการฉ้อโกงใบแจ้งหนี้เฉพาะทาง ควรอบรมแบบใด",
    "options_th": [
      "อบรมอพยพ",
      "อบรมวิศวกรรมเครือข่าย",
      "อบรมตามบทบาท",
      "ปฐมนิเทศทั่วไปเท่านั้น"
    ],
    "explanation_th": "A. ผิด: ไม่ตรงภัย\nB. ผิด: ไม่ตรงหน้าที่\nC. ถูก: ตรงกับความเสี่ยงของหน้าที่\nD. ผิด: ไม่เจาะความเสี่ยงเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "Role-based training tailors security education to the specific threats and duties faced by finance staff.",
        "th": "ตรงกับความเสี่ยงของหน้าที่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Physical evacuation training addresses life safety emergencies, not financial invoice fraud.",
          "text_th": "ไม่ตรงภัย"
        },
        {
          "letter": "B",
          "text_en": "Network engineering training is technical infrastructure training unrelated to finance invoice workflows.",
          "text_th": "ไม่ตรงหน้าที่"
        },
        {
          "letter": "D",
          "text_en": "Generic orientation covers broad basics and does not adequately address specialized invoice fraud risks.",
          "text_th": "ไม่เจาะความเสี่ยงเฉพาะ"
        }
      ],
      "exam_tip": {
        "en": "Match specialized job-function threats with role-based security training.",
        "th": "Role-based ตามหน้าที่"
      }
    },
    "vocabulary": [
      {
        "en": "invoice",
        "th": "ใบแจ้งหนี้"
      }
    ]
  },
  {
    "id": 1814,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Two teams report MTTR. One stops its timer at containment and the other at service restoration. What should management do before comparing them?",
    "options": [
      "Agree on common start and end events",
      "Set the same target",
      "Combine the averages",
      "Increase staffing equally"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Agreeing on common start and end events ensures both teams measure the same thing before comparing.\nB. Incorrect: Setting the same target does not fix inconsistent metric definitions.\nC. Incorrect: Combining averages mixes incompatible measurements into a meaningless number.\nD. Incorrect: Changing staffing does not align how MTTR is defined.",
    "short_explanation_en": "Agreeing on common start and end events ensures both teams measure the same thing before comparing.",
    "question_th": "สองทีมรายงาน MTTR ทีมหนึ่งหยุดจับเวลาที่การควบคุมเหตุ อีกทีมที่การกู้บริการ ผู้บริหารควรทำอะไรก่อนเปรียบเทียบ",
    "options_th": [
      "ตกลงจุดเริ่มและจุดสิ้นสุดร่วมกัน",
      "ตั้งเป้าเดียวกัน",
      "รวมค่าเฉลี่ย",
      "เพิ่มคนเท่ากัน"
    ],
    "explanation_th": "A. ถูก: ทำให้ตัววัดมีนิยามเดียวกัน\nB. ผิด: นิยามยังต่างกัน\nC. ผิด: รวมค่าที่วัดคนละสิ่ง\nD. ผิด: ไม่แก้ความต่างของนิยาม",
    "explanation_detail": {
      "correct": {
        "en": "Agreeing on common start and end events ensures both teams measure the same thing before comparing.",
        "th": "ทำให้ตัววัดมีนิยามเดียวกัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Setting the same target does not fix inconsistent metric definitions.",
          "text_th": "นิยามยังต่างกัน"
        },
        {
          "letter": "C",
          "text_en": "Combining averages mixes incompatible measurements into a meaningless number.",
          "text_th": "รวมค่าที่วัดคนละสิ่ง"
        },
        {
          "letter": "D",
          "text_en": "Changing staffing does not align how MTTR is defined.",
          "text_th": "ไม่แก้ความต่างของนิยาม"
        }
      ],
      "exam_tip": {
        "en": "Align metric definitions (start/end events) before comparing teams or setting targets.",
        "th": "นิยามก่อน target"
      }
    },
    "vocabulary": [
      {
        "en": "containment",
        "th": "การควบคุมเหตุ"
      }
    ]
  },
  {
    "id": 640,
    "dom": 2,
    "question": "An employee receives an SMS asking them to verify a delivery by entering corporate credentials on a fraudulent website. Which attack uses this message channel?",
    "options": [
      "Vishing",
      "Whaling",
      "Smishing",
      "Watering hole attack"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Smishing is phishing delivered through SMS text messages.\n\nA: Vishing relies on voice communication rather than SMS.\nB: Whaling describes targeting senior individuals, which is not specified here.\nD: A watering hole compromises a site the target is expected to visit; this scenario describes a direct SMS lure.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Smishing is phishing delivered through SMS text messages.",
    "question_th": "พนักงานได้รับ SMS ให้ยืนยันการส่งพัสดุด้วยการกรอกข้อมูลเข้าสู่ระบบองค์กรบนเว็บไซต์ปลอม การโจมตีใดใช้ช่องทางข้อความนี้?",
    "options_th": [
      "Vishing",
      "Whaling",
      "Smishing",
      "Watering hole attack"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: Smishing คือ Phishing ที่ส่งผ่านข้อความ SMS\n\nA: Vishing ใช้การสื่อสารด้วยเสียง ไม่ใช่ SMS\nB: Whaling ระบุการมุ่งเป้าบุคคลระดับสูง ซึ่งโจทย์ไม่ได้ระบุ\nD: Watering hole ทำให้เว็บไซต์ที่เป้าหมายมักเข้าใช้ติดอันตราย แต่โจทย์เป็นข้อความ SMS หลอกโดยตรง\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Smishing is phishing delivered through SMS text messages.",
        "th": "Smishing คือ Phishing ที่ส่งผ่านข้อความ SMS"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Vishing relies on voice communication rather than SMS.",
          "text_th": "Vishing ใช้การสื่อสารด้วยเสียง ไม่ใช่ SMS"
        },
        {
          "letter": "B",
          "text_en": "Whaling describes targeting senior individuals, which is not specified here.",
          "text_th": "Whaling ระบุการมุ่งเป้าบุคคลระดับสูง ซึ่งโจทย์ไม่ได้ระบุ"
        },
        {
          "letter": "D",
          "text_en": "A watering hole compromises a site the target is expected to visit; this scenario describes a direct SMS lure.",
          "text_th": "Watering hole ทำให้เว็บไซต์ที่เป้าหมายมักเข้าใช้ติดอันตราย แต่โจทย์เป็นข้อความ SMS หลอกโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Classify the delivery channel separately from what the fraudulent site asks for.",
        "th": "จำแนกช่องทางส่งแยกจากข้อมูลที่เว็บไซต์ปลอมร้องขอ"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1821,
    "dom": 2,
    "difficulty": "easy",
    "question": "A branch reports 10 infected devices out of 100. Another reports 20 out of 1,000. Which measure best compares infection prevalence?",
    "options": [
      "Total infected devices",
      "Number of analysts",
      "Total devices",
      "Percentage of infected devices"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Total infected devices ignores that one branch has ten times more devices than the other.\nB. Incorrect: The number of analysts does not measure infection prevalence.\nC. Incorrect: Total device count alone shows size, not infection rate.\nD. Correct: Percentage of infected devices normalizes for branch size (10% versus 2%) for a valid prevalence comparison.",
    "short_explanation_en": "Percentage of infected devices normalizes for branch size (10% versus 2%) for a valid prevalence comparison.",
    "question_th": "สาขาหนึ่งพบเครื่องติดเชื้อ 10 จาก 100 อีกสาขาพบ 20 จาก 1,000 ตัววัดใดเปรียบเทียบสัดส่วนการติดเชื้อได้ดีที่สุด",
    "options_th": [
      "จำนวนเครื่องติดเชื้อรวม",
      "จำนวนผู้วิเคราะห์",
      "จำนวนเครื่องทั้งหมด",
      "ร้อยละเครื่องติดเชื้อ"
    ],
    "explanation_th": "A. ผิด: ไม่คำนึงถึงขนาดสาขา\nB. ผิด: ไม่วัดสัดส่วนการติดเชื้อ\nC. ผิด: ไม่แสดงการติดเชื้อ\nD. ถูก: ปรับตามจำนวนเครื่องทั้งหมด",
    "explanation_detail": {
      "correct": {
        "en": "Percentage of infected devices normalizes for branch size (10% versus 2%) for a valid prevalence comparison.",
        "th": "ปรับตามจำนวนเครื่องทั้งหมด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Total infected devices ignores that one branch has ten times more devices than the other.",
          "text_th": "ไม่คำนึงถึงขนาดสาขา"
        },
        {
          "letter": "B",
          "text_en": "The number of analysts does not measure infection prevalence.",
          "text_th": "ไม่วัดสัดส่วนการติดเชื้อ"
        },
        {
          "letter": "C",
          "text_en": "Total device count alone shows size, not infection rate.",
          "text_th": "ไม่แสดงการติดเชื้อ"
        }
      ],
      "exam_tip": {
        "en": "Compare percentages/rates rather than raw counts whenever population sizes differ.",
        "th": "ฐานต่างกันให้เทียบอัตรา"
      }
    },
    "vocabulary": [
      {
        "en": "prevalence",
        "th": "ความชุก"
      }
    ]
  },
  {
    "id": 1872,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An attacker offers free technical support in exchange for a user's login details. Which technique is most specific?",
    "options": [
      "Whaling",
      "Shoulder surfing",
      "Quid pro quo",
      "Tailgating"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Whaling targets senior executives rather than specifying a favor-for-information exchange.\nB. Incorrect: Shoulder surfing relies on physically watching someone enter sensitive data.\nC. Correct: Quid pro quo offers a benefit or service (such as free tech support) in exchange for credentials or access.\nD. Incorrect: Tailgating involves following someone physically through a restricted door.",
    "short_explanation_en": "Quid pro quo offers a benefit or service (such as free tech support) in exchange for credentials or access.",
    "question_th": "ผู้โจมตีเสนอช่วยเหลือด้านเทคนิคฟรีแลกข้อมูลล็อกอิน เทคนิคใดเฉพาะที่สุด",
    "options_th": [
      "โจมตีผู้บริหาร",
      "แอบมอง",
      "แลกเปลี่ยนผลประโยชน์",
      "เดินตามเข้าพื้นที่"
    ],
    "explanation_th": "A. ผิด: ไม่ได้ระบุผู้บริหาร\nB. ผิด: ไม่ได้แอบสังเกต\nC. ถูก: มีข้อเสนอแลกข้อมูล\nD. ผิด: ไม่ใช่การผ่านประตู",
    "explanation_detail": {
      "correct": {
        "en": "Quid pro quo offers a benefit or service (such as free tech support) in exchange for credentials or access.",
        "th": "มีข้อเสนอแลกข้อมูล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Whaling targets senior executives rather than specifying a favor-for-information exchange.",
          "text_th": "ไม่ได้ระบุผู้บริหาร"
        },
        {
          "letter": "B",
          "text_en": "Shoulder surfing relies on physically watching someone enter sensitive data.",
          "text_th": "ไม่ได้แอบสังเกต"
        },
        {
          "letter": "D",
          "text_en": "Tailgating involves following someone physically through a restricted door.",
          "text_th": "ไม่ใช่การผ่านประตู"
        }
      ],
      "exam_tip": {
        "en": "Offering a favor or service \"in exchange for\" credentials is quid pro quo.",
        "th": "จับคำว่า in exchange for แล้วเชื่อมกับหลักการ: มีข้อเสนอแลกข้อมูล"
      }
    },
    "vocabulary": [
      {
        "en": "in exchange for",
        "th": "เพื่อแลกกับ"
      }
    ]
  },
  {
    "id": 1862,
    "dom": 2,
    "difficulty": "easy",
    "question": "A manager needs a list of identified risks, owners and treatment status. Which record fits?",
    "options": [
      "Access list",
      "Asset inventory",
      "Risk register",
      "Incident log"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An access list specifies who can access a resource, not risk owners or treatment status.\nB. Incorrect: An asset inventory tracks hardware and software assets rather than risk treatment progress.\nC. Correct: A risk register consolidates identified risks, assigned owners, and treatment status in one governance record.\nD. Incorrect: An incident log records past or active security incidents rather than enterprise risk tracking.",
    "short_explanation_en": "A risk register consolidates identified risks, assigned owners, and treatment status in one governance record.",
    "question_th": "ผู้จัดการต้องการรายการความเสี่ยง เจ้าของ และสถานะจัดการ ใช้เอกสารใด",
    "options_th": [
      "รายการสิทธิ์",
      "ทะเบียนสินทรัพย์",
      "ทะเบียนความเสี่ยง",
      "บันทึกเหตุการณ์"
    ],
    "explanation_th": "A. ผิด: เน้นผู้มีสิทธิ์\nB. ผิด: เน้นทรัพย์สิน\nC. ถูก: รวมข้อมูลติดตามความเสี่ยง\nD. ผิด: เน้นเหตุที่เกิด",
    "explanation_detail": {
      "correct": {
        "en": "A risk register consolidates identified risks, assigned owners, and treatment status in one governance record.",
        "th": "รวมข้อมูลติดตามความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An access list specifies who can access a resource, not risk owners or treatment status.",
          "text_th": "เน้นผู้มีสิทธิ์"
        },
        {
          "letter": "B",
          "text_en": "An asset inventory tracks hardware and software assets rather than risk treatment progress.",
          "text_th": "เน้นทรัพย์สิน"
        },
        {
          "letter": "D",
          "text_en": "An incident log records past or active security incidents rather than enterprise risk tracking.",
          "text_th": "เน้นเหตุที่เกิด"
        }
      ],
      "exam_tip": {
        "en": "Risks, owners, and treatment status live in the risk register.",
        "th": "จับคำว่า owners and status แล้วเชื่อมกับหลักการ: รวมข้อมูลติดตามความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "owners and status",
        "th": "เจ้าของและสถานะ"
      }
    ]
  },
  {
    "id": 641,
    "dom": 2,
    "question": "A fraudulent email addresses a procurement employee by name and refers to a genuine bid they are handling. What is the PRIMARY feature distinguishing spear phishing from bulk phishing?",
    "options": [
      "It must include a malicious attachment",
      "It must impersonate a senior executive",
      "It uses a different email transport protocol",
      "It tailors the lure to a particular person or organization"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Spear phishing uses target-specific context instead of a broadly generic lure.\n\nA: Targeted phishing can use links, attachments, or requests without either.\nB: The impersonated identity need not be an executive for an attack to be targeted.\nC: The distinction concerns targeting and context, not a separate email protocol.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Spear phishing uses target-specific context instead of a broadly generic lure.",
    "question_th": "อีเมลหลอกระบุชื่อพนักงานจัดซื้อและอ้างงานเสนอราคาจริงที่กำลังดูแล ลักษณะหลักใดแยก Spear phishing ออกจาก Bulk phishing?",
    "options_th": [
      "ต้องมีไฟล์แนบอันตราย",
      "ต้องแอบอ้างผู้บริหารระดับสูง",
      "ใช้โพรโทคอลรับส่งอีเมลต่างออกไป",
      "ปรับข้อความหลอกให้ตรงบุคคลหรือองค์กรเฉพาะ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: Spear phishing ใช้บริบทเฉพาะเป้าหมายแทนข้อความหลอกทั่วไปที่ส่งเป็นวงกว้าง\n\nA: Phishing เจาะจงใช้ลิงก์ ไฟล์แนบ หรือคำขอที่ไม่มีทั้งสองอย่างก็ได้\nB: ตัวตนที่แอบอ้างไม่จำเป็นต้องเป็นผู้บริหารจึงจะเป็นการเจาะจง\nC: ความต่างอยู่ที่เป้าหมายและบริบท ไม่ใช่โพรโทคอลอีเมลต่างชนิด\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Spear phishing uses target-specific context instead of a broadly generic lure.",
        "th": "Spear phishing ใช้บริบทเฉพาะเป้าหมายแทนข้อความหลอกทั่วไปที่ส่งเป็นวงกว้าง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Targeted phishing can use links, attachments, or requests without either.",
          "text_th": "Phishing เจาะจงใช้ลิงก์ ไฟล์แนบ หรือคำขอที่ไม่มีทั้งสองอย่างก็ได้"
        },
        {
          "letter": "B",
          "text_en": "The impersonated identity need not be an executive for an attack to be targeted.",
          "text_th": "ตัวตนที่แอบอ้างไม่จำเป็นต้องเป็นผู้บริหารจึงจะเป็นการเจาะจง"
        },
        {
          "letter": "C",
          "text_en": "The distinction concerns targeting and context, not a separate email protocol.",
          "text_th": "ความต่างอยู่ที่เป้าหมายและบริบท ไม่ใช่โพรโทคอลอีเมลต่างชนิด"
        }
      ],
      "exam_tip": {
        "en": "Personalized context increases credibility but does not establish authenticity.",
        "th": "บริบทเฉพาะตัวเพิ่มความน่าเชื่อแต่ไม่ได้ยืนยันว่าเป็นของจริง"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1769,
    "dom": 2,
    "difficulty": "medium",
    "question": "Which NIST AI RMF function focuses on understanding the context and identifying AI risks?",
    "options": [
      "Map",
      "Govern",
      "Measure",
      "Manage"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Map focuses on establishing context and identifying potential AI risks and impacts.\nB. Incorrect: Govern establishes overarching AI risk management culture, policies, and accountability.\nC. Incorrect: Measure evaluates, analyzes, and tracks identified AI risks using quantitative or qualitative methods.\nD. Incorrect: Manage prioritizes and acts on identified AI risks to mitigate or respond to them.",
    "short_explanation_en": "Map focuses on establishing context and identifying potential AI risks and impacts.",
    "question_th": "ฟังก์ชัน NIST AI RMF ใดเน้นทำความเข้าใจบริบทและระบุความเสี่ยง AI",
    "options_th": [
      "ทำแผนที่ความเสี่ยง",
      "กำกับ",
      "วัด",
      "จัดการ"
    ],
    "explanation_th": "A. ถูก: ระบุบริบทและความเสี่ยง\nB. ผิด: กำหนดนโยบายและความรับผิดชอบ\nC. ผิด: ประเมินและวิเคราะห์ความเสี่ยง\nD. ผิด: จัดลำดับและดำเนินการ",
    "explanation_detail": {
      "correct": {
        "en": "Map focuses on establishing context and identifying potential AI risks and impacts.",
        "th": "ระบุบริบทและความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Govern establishes overarching AI risk management culture, policies, and accountability.",
          "text_th": "กำหนดนโยบายและความรับผิดชอบ"
        },
        {
          "letter": "C",
          "text_en": "Measure evaluates, analyzes, and tracks identified AI risks using quantitative or qualitative methods.",
          "text_th": "ประเมินและวิเคราะห์ความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Manage prioritizes and acts on identified AI risks to mitigate or respond to them.",
          "text_th": "จัดลำดับและดำเนินการ"
        }
      ],
      "exam_tip": {
        "en": "Remember the four NIST AI RMF functions: Govern, Map (context/ID), Measure, and Manage.",
        "th": "AI RMF: Govern Map Measure Manage"
      }
    },
    "vocabulary": [
      {
        "en": "context",
        "th": "บริบท"
      }
    ]
  },
  {
    "id": 1766,
    "dom": 2,
    "difficulty": "easy",
    "question": "Who is responsible for maintaining an assigned security control?",
    "options": [
      "External auditor",
      "Customer",
      "Control owner",
      "Regulator"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An external auditor independently assesses controls but is not responsible for operating or maintaining them.\nB. Incorrect: Customers are not assigned internal responsibility for maintaining organizational security controls.\nC. Correct: A control owner is directly accountable for implementing, operating, and maintaining an assigned security control.\nD. Incorrect: A regulator sets or enforces external rules rather than maintaining internal controls.",
    "short_explanation_en": "A control owner is directly accountable for implementing, operating, and maintaining an assigned security control.",
    "question_th": "ใครรับผิดชอบดูแลมาตรการควบคุมที่ได้รับมอบหมาย",
    "options_th": [
      "ผู้ตรวจสอบภายนอก",
      "ลูกค้า",
      "เจ้าของมาตรการ",
      "หน่วยงานกำกับ"
    ],
    "explanation_th": "A. ผิด: ประเมินอย่างอิสระ\nB. ผิด: ไม่ใช่ผู้รับผิดชอบที่กำหนด\nC. ถูก: รับผิดชอบมาตรการโดยตรง\nD. ผิด: กำหนดหรือตรวจข้อกำหนด",
    "explanation_detail": {
      "correct": {
        "en": "A control owner is directly accountable for implementing, operating, and maintaining an assigned security control.",
        "th": "รับผิดชอบมาตรการโดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An external auditor independently assesses controls but is not responsible for operating or maintaining them.",
          "text_th": "ประเมินอย่างอิสระ"
        },
        {
          "letter": "B",
          "text_en": "Customers are not assigned internal responsibility for maintaining organizational security controls.",
          "text_th": "ไม่ใช่ผู้รับผิดชอบที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "A regulator sets or enforces external rules rather than maintaining internal controls.",
          "text_th": "กำหนดหรือตรวจข้อกำหนด"
        }
      ],
      "exam_tip": {
        "en": "The control owner is directly responsible for maintaining an assigned control.",
        "th": "Control owner ดูแล control"
      }
    },
    "vocabulary": [
      {
        "en": "maintaining",
        "th": "ดูแลรักษา"
      }
    ]
  },
  {
    "id": 1815,
    "dom": 2,
    "difficulty": "medium",
    "question": "A business has an MTD of six hours. Its recovery plan targets four hours to restore IT and three additional hours to validate transactions before business resumes. What should management conclude?",
    "options": [
      "The plan fails only if data loss exceeds RPO",
      "The plan meets MTD because validation is separate",
      "The plan meets MTD because RTO is four hours",
      "The plan exceeds MTD and needs improvement"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: MTD governs total allowable downtime regardless of whether data loss stays within RPO.\nB. Incorrect: Transaction validation time (WRT) occurs before business resumes and counts toward total disruption.\nC. Incorrect: Looking only at the 4-hour RTO ignores the 3-hour work recovery time needed before operations restart.\nD. Correct: Total downtime is 4 hours (RTO) + 3 hours (WRT) = 7 hours, which exceeds the 6-hour MTD and requires improvement.",
    "short_explanation_en": "Total downtime is 4 hours (RTO) + 3 hours (WRT) = 7 hours, which exceeds the 6-hour MTD and requires improvement.",
    "question_th": "ธุรกิจมี MTD หกชั่วโมง แผนกู้ IT สี่ชั่วโมงและตรวจธุรกรรมเพิ่มสามชั่วโมงก่อนกลับมาทำงาน ผู้บริหารควรสรุปอะไร",
    "options_th": [
      "แผนไม่ผ่านเฉพาะเมื่อเสียข้อมูลเกิน RPO",
      "แผนผ่านเพราะการตรวจสอบแยกกัน",
      "แผนผ่านเพราะ RTO สี่ชั่วโมง",
      "แผนเกิน MTD และต้องปรับปรุง"
    ],
    "explanation_th": "A. ผิด: MTD เป็นข้อจำกัดเวลาหยุด\nB. ผิด: ยังเป็นเวลาที่ธุรกิจหยุด\nC. ผิด: ละเลยเวลาตรวจสอบก่อนธุรกิจกลับมา\nD. ถูก: รวมเวลาสี่บวกสามเป็นเจ็ดชั่วโมง",
    "explanation_detail": {
      "correct": {
        "en": "Total downtime is 4 hours (RTO) + 3 hours (WRT) = 7 hours, which exceeds the 6-hour MTD and requires improvement.",
        "th": "รวมเวลาสี่บวกสามเป็นเจ็ดชั่วโมง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "MTD governs total allowable downtime regardless of whether data loss stays within RPO.",
          "text_th": "MTD เป็นข้อจำกัดเวลาหยุด"
        },
        {
          "letter": "B",
          "text_en": "Transaction validation time (WRT) occurs before business resumes and counts toward total disruption.",
          "text_th": "ยังเป็นเวลาที่ธุรกิจหยุด"
        },
        {
          "letter": "C",
          "text_en": "Looking only at the 4-hour RTO ignores the 3-hour work recovery time needed before operations restart.",
          "text_th": "ละเลยเวลาตรวจสอบก่อนธุรกิจกลับมา"
        }
      ],
      "exam_tip": {
        "en": "Ensure RTO + Work Recovery Time (WRT) stays within Maximum Tolerable Downtime (MTD).",
        "th": "RTO + WRT ต้องอยู่ใน MTD"
      }
    },
    "vocabulary": [
      {
        "en": "additional",
        "th": "เพิ่มเติม"
      }
    ]
  },
  {
    "id": 642,
    "dom": 2,
    "question": "An intruder presents a fake maintenance order and claims an urgent inspection requires access to a restricted room. Which technique is the fabricated maintenance story?",
    "options": [
      "Pretexting",
      "Tailgating",
      "Baiting",
      "Shoulder surfing"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Pretexting creates a false situation or identity to make the request appear legitimate.\n\nB: Tailgating involves following an authorized person through an access point; that behavior is not described.\nC: Baiting offers an enticing item or benefit; the stated mechanism is a fabricated inspection story.\nD: Shoulder surfing observes someone’s information or input rather than inventing an access justification.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Pretexting creates a false situation or identity to make the request appear legitimate.",
    "question_th": "ผู้บุกรุกแสดงใบงานซ่อมปลอมและอ้างว่าต้องตรวจเร่งด่วนในห้องจำกัดสิทธิ์ เรื่องแต่งเกี่ยวกับการซ่อมบำรุงนี้เป็นเทคนิคใด?",
    "options_th": [
      "Pretexting",
      "Tailgating",
      "Baiting",
      "Shoulder surfing"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Pretexting สร้างสถานการณ์หรือตัวตนปลอมให้คำขอดูชอบธรรม\n\nB: Tailgating คือการตามผู้มีสิทธิ์ผ่านจุดเข้าออก ซึ่งโจทย์ไม่ได้บรรยาย\nC: Baiting ใช้สิ่งล่อใจหรือผลประโยชน์ แต่กลไกที่ระบุคือเรื่องตรวจงานที่แต่งขึ้น\nD: Shoulder surfing แอบดูข้อมูลหรือสิ่งที่ผู้อื่นกรอก ไม่ใช่แต่งเหตุผลขอเข้าพื้นที่\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Pretexting creates a false situation or identity to make the request appear legitimate.",
        "th": "Pretexting สร้างสถานการณ์หรือตัวตนปลอมให้คำขอดูชอบธรรม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Tailgating involves following an authorized person through an access point; that behavior is not described.",
          "text_th": "Tailgating คือการตามผู้มีสิทธิ์ผ่านจุดเข้าออก ซึ่งโจทย์ไม่ได้บรรยาย"
        },
        {
          "letter": "C",
          "text_en": "Baiting offers an enticing item or benefit; the stated mechanism is a fabricated inspection story.",
          "text_th": "Baiting ใช้สิ่งล่อใจหรือผลประโยชน์ แต่กลไกที่ระบุคือเรื่องตรวจงานที่แต่งขึ้น"
        },
        {
          "letter": "D",
          "text_en": "Shoulder surfing observes someone’s information or input rather than inventing an access justification.",
          "text_th": "Shoulder surfing แอบดูข้อมูลหรือสิ่งที่ผู้อื่นกรอก ไม่ใช่แต่งเหตุผลขอเข้าพื้นที่"
        }
      ],
      "exam_tip": {
        "en": "Identify the deception mechanism, not only the location where it happens.",
        "th": "ระบุกลไกหลอกลวง ไม่ดูเพียงสถานที่ที่เกิดเหตุ"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1873,
    "dom": 2,
    "difficulty": "medium",
    "question": "A company keeps replicated data at a second site. Accidental deletion is immediately replicated. What additional safeguard best supports recovery of the deleted data?",
    "options": [
      "More network bandwidth",
      "Versioned backups with tested restoration",
      "Automatic failover only",
      "Faster replication"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: More bandwidth speeds up replication—including replicating accidental deletions faster.\nB. Correct: Versioned backups with tested restoration preserve prior point-in-time states so deleted data can be recovered.\nC. Incorrect: Automatic failover switches to the standby site, which already received the replicated deletion.\nD. Incorrect: Faster replication propagates the deletion even more quickly without preserving earlier versions.",
    "short_explanation_en": "Versioned backups with tested restoration preserve prior point-in-time states so deleted data can be recovered.",
    "question_th": "บริษัทจำลองข้อมูลไปไซต์สอง การลบโดยพลาดถูกจำลองทันที มาตรการเพิ่มใดช่วยกู้ข้อมูลที่ลบ",
    "options_th": [
      "เพิ่มแบนด์วิดท์",
      "สำรองหลายเวอร์ชันพร้อมทดสอบกู้คืน",
      "สลับระบบอัตโนมัติเท่านั้น",
      "จำลองเร็วขึ้น"
    ],
    "explanation_th": "A. ผิด: ไม่สร้างข้อมูลย้อนหลัง\nB. ถูก: กู้สถานะก่อนลบได้\nC. ผิด: ไซต์สำรองมีการลบแล้ว\nD. ผิด: ยิ่งส่งการลบเร็ว",
    "explanation_detail": {
      "correct": {
        "en": "Versioned backups with tested restoration preserve prior point-in-time states so deleted data can be recovered.",
        "th": "กู้สถานะก่อนลบได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More bandwidth speeds up replication—including replicating accidental deletions faster.",
          "text_th": "ไม่สร้างข้อมูลย้อนหลัง"
        },
        {
          "letter": "C",
          "text_en": "Automatic failover switches to the standby site, which already received the replicated deletion.",
          "text_th": "ไซต์สำรองมีการลบแล้ว"
        },
        {
          "letter": "D",
          "text_en": "Faster replication propagates the deletion even more quickly without preserving earlier versions.",
          "text_th": "ยิ่งส่งการลบเร็ว"
        }
      ],
      "exam_tip": {
        "en": "Replication mirrors deletions too—you need tested, versioned backups to roll back.",
        "th": "จับคำว่า deletion is replicated แล้วเชื่อมกับหลักการ: กู้สถานะก่อนลบได้"
      }
    },
    "vocabulary": [
      {
        "en": "deletion is replicated",
        "th": "การลบถูกจำลอง"
      }
    ]
  },
  {
    "id": 1822,
    "dom": 2,
    "difficulty": "easy",
    "question": "A SOC analyst needs to see current alerts during a shift. Which tool is most appropriate?",
    "options": [
      "Live dashboard",
      "Annual audit report",
      "Risk acceptance form",
      "Quarterly scorecard"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A live operational dashboard displays current alerts for real-time shift monitoring.\nB. Incorrect: An annual audit report covers past compliance findings, not live shift alerts.\nC. Incorrect: A risk acceptance form records formal risk approval rather than SOC telemetry.\nD. Incorrect: A quarterly scorecard tracks periodic performance against goals, not active shift alerts.",
    "short_explanation_en": "A live operational dashboard displays current alerts for real-time shift monitoring.",
    "question_th": "นักวิเคราะห์ SOC ต้องดูการแจ้งเตือนปัจจุบันระหว่างกะ เครื่องมือใดเหมาะที่สุด",
    "options_th": [
      "แดชบอร์ดสด",
      "รายงานตรวจสอบประจำปี",
      "แบบยอมรับความเสี่ยง",
      "ตารางคะแนนรายไตรมาส"
    ],
    "explanation_th": "A. ถูก: แสดงสถานการณ์ปัจจุบัน\nB. ผิด: เป็นข้อมูลย้อนหลัง\nC. ผิด: ใช้บันทึกการอนุมัติ\nD. ผิด: เน้นผลเทียบเป้าหมายเป็นรอบ",
    "explanation_detail": {
      "correct": {
        "en": "A live operational dashboard displays current alerts for real-time shift monitoring.",
        "th": "แสดงสถานการณ์ปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An annual audit report covers past compliance findings, not live shift alerts.",
          "text_th": "เป็นข้อมูลย้อนหลัง"
        },
        {
          "letter": "C",
          "text_en": "A risk acceptance form records formal risk approval rather than SOC telemetry.",
          "text_th": "ใช้บันทึกการอนุมัติ"
        },
        {
          "letter": "D",
          "text_en": "A quarterly scorecard tracks periodic performance against goals, not active shift alerts.",
          "text_th": "เน้นผลเทียบเป้าหมายเป็นรอบ"
        }
      ],
      "exam_tip": {
        "en": "Live shift monitoring of current alerts requires an operational dashboard.",
        "th": "Live คือ dashboard"
      }
    },
    "vocabulary": [
      {
        "en": "shift",
        "th": "กะงาน"
      }
    ]
  },
  {
    "id": 1770,
    "dom": 2,
    "difficulty": "medium",
    "question": "An AI detector's accuracy falls below its approved threshold. What is the best immediate action if missed alerts create material risk?",
    "options": [
      "Lower the threshold without review",
      "Retrain with unverified data immediately",
      "Activate approved fallback and investigate",
      "Ignore the decline until annual review"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Lowering the threshold without review hides the performance failure without reducing risk.\nB. Incorrect: Retraining immediately on unverified data can introduce poisoning, bias, or further degradation.\nC. Correct: Activating an approved fallback preserves safe operations while the team investigates the root cause.\nD. Incorrect: Ignoring accuracy decline until an annual review leaves material security risk unmitigated.",
    "short_explanation_en": "Activating an approved fallback preserves safe operations while the team investigates the root cause.",
    "question_th": "ความแม่นยำ AI ตรวจจับต่ำกว่าเกณฑ์และการพลาดแจ้งเตือนสร้างความเสี่ยงสำคัญ ควรทำอะไรทันที",
    "options_th": [
      "ลดเกณฑ์โดยไม่ทบทวน",
      "ฝึกใหม่ด้วยข้อมูลไม่ตรวจสอบทันที",
      "เปิดใช้วิธีสำรองที่อนุมัติและตรวจสอบ",
      "ละเลยจนทบทวนประจำปี"
    ],
    "explanation_th": "A. ผิด: ปกปิดปัญหา\nB. ผิด: อาจเพิ่มความเสี่ยง\nC. ถูก: รักษาการป้องกันระหว่างหาสาเหตุ\nD. ผิด: ปล่อยความเสี่ยงต่อเนื่อง",
    "explanation_detail": {
      "correct": {
        "en": "Activating an approved fallback preserves safe operations while the team investigates the root cause.",
        "th": "รักษาการป้องกันระหว่างหาสาเหตุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Lowering the threshold without review hides the performance failure without reducing risk.",
          "text_th": "ปกปิดปัญหา"
        },
        {
          "letter": "B",
          "text_en": "Retraining immediately on unverified data can introduce poisoning, bias, or further degradation.",
          "text_th": "อาจเพิ่มความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Ignoring accuracy decline until an annual review leaves material security risk unmitigated.",
          "text_th": "ปล่อยความเสี่ยงต่อเนื่อง"
        }
      ],
      "exam_tip": {
        "en": "When AI reliability drops below safe limits, activate the approved fallback first, then investigate.",
        "th": "รักษาบริการก่อนหาสาเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "fallback",
        "th": "วิธีทางเลือก"
      }
    ]
  },
  {
    "id": 643,
    "dom": 2,
    "question": "An employee reuses a password for a personal service and the corporate VPN. The personal service leaks it. Which practice BEST prevents that leaked password from also unlocking the VPN?",
    "options": [
      "Use a longer version of the same password on both accounts",
      "Use unique passwords stored in an approved password manager",
      "Change both accounts to the same new password every month",
      "Save the shared password in a private browser bookmark"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Unique credentials prevent a password leaked by one service from being the valid password at the other.\n\nA: A longer reused password still exposes both accounts if one service leaks it.\nC: Scheduled changes do not remove the risk created by reuse between changes.\nD: Changing storage location does not make the two account passwords independent.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Unique credentials prevent a password leaked by one service from being the valid password at the other.",
    "question_th": "พนักงานใช้รหัสผ่านเดียวกันกับบริการส่วนตัวและ VPN องค์กร บริการส่วนตัวทำรหัสผ่านรั่ว แนวปฏิบัติใดป้องกันรหัสที่รั่วไปเปิด VPN ได้เหมาะสมที่สุด?",
    "options_th": [
      "ใช้รหัสผ่านเดิมที่ยาวขึ้นเหมือนกันทั้งสองบัญชี",
      "ใช้รหัสผ่านไม่ซ้ำกันและเก็บใน Password manager ที่อนุมัติ",
      "เปลี่ยนทั้งสองบัญชีเป็นรหัสใหม่เดียวกันทุกเดือน",
      "เก็บรหัสผ่านร่วมไว้ในบุ๊กมาร์กส่วนตัว"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ข้อมูลรับรองไม่ซ้ำทำให้รหัสที่รั่วจากบริการหนึ่งไม่ใช่รหัสที่ใช้ได้กับอีกบริการ\n\nA: รหัสผ่านที่ยาวขึ้นแต่ใช้ซ้ำยังทำให้ทั้งสองบัญชีเสี่ยงเมื่อบริการหนึ่งรั่ว\nC: การเปลี่ยนตามรอบไม่ขจัดความเสี่ยงจากการใช้ซ้ำระหว่างรอบ\nD: การเปลี่ยนที่เก็บไม่ทำให้รหัสผ่านสองบัญชีเป็นอิสระ\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Unique credentials prevent a password leaked by one service from being the valid password at the other.",
        "th": "ข้อมูลรับรองไม่ซ้ำทำให้รหัสที่รั่วจากบริการหนึ่งไม่ใช่รหัสที่ใช้ได้กับอีกบริการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A longer reused password still exposes both accounts if one service leaks it.",
          "text_th": "รหัสผ่านที่ยาวขึ้นแต่ใช้ซ้ำยังทำให้ทั้งสองบัญชีเสี่ยงเมื่อบริการหนึ่งรั่ว"
        },
        {
          "letter": "C",
          "text_en": "Scheduled changes do not remove the risk created by reuse between changes.",
          "text_th": "การเปลี่ยนตามรอบไม่ขจัดความเสี่ยงจากการใช้ซ้ำระหว่างรอบ"
        },
        {
          "letter": "D",
          "text_en": "Changing storage location does not make the two account passwords independent.",
          "text_th": "การเปลี่ยนที่เก็บไม่ทำให้รหัสผ่านสองบัญชีเป็นอิสระ"
        }
      ],
      "exam_tip": {
        "en": "Password length and password uniqueness solve different problems.",
        "th": "ความยาวรหัสผ่านกับการไม่ใช้ซ้ำแก้ปัญหาคนละด้าน"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1863,
    "dom": 2,
    "difficulty": "easy",
    "question": "New employees learn how to report suspicious emails during orientation. What is the main purpose?",
    "options": [
      "Disaster recovery",
      "Access provisioning",
      "Security awareness",
      "Risk transfer"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Disaster recovery restores IT systems after major disruptions, not orientation phishing training.\nB. Incorrect: Access provisioning grants system accounts and permissions.\nC. Correct: Teaching new hires how to recognize and report suspicious emails builds security awareness and safer habits.\nD. Incorrect: Risk transfer shifts financial impact to another party such as an insurer.",
    "short_explanation_en": "Teaching new hires how to recognize and report suspicious emails builds security awareness and safer habits.",
    "question_th": "พนักงานใหม่เรียนรู้วิธีรายงานอีเมลน่าสงสัยระหว่างปฐมนิเทศ วัตถุประสงค์หลักคืออะไร",
    "options_th": [
      "การกู้คืนภัยพิบัติ",
      "การจัดสรรสิทธิ์",
      "การตระหนักรู้ด้านความปลอดภัย",
      "การโอนความเสี่ยง"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่การกู้ระบบ\nB. ผิด: ไม่ได้ให้สิทธิ์\nC. ถูก: ส่งเสริมพฤติกรรมปลอดภัย\nD. ผิด: ไม่ได้โอนผลกระทบ",
    "explanation_detail": {
      "correct": {
        "en": "Teaching new hires how to recognize and report suspicious emails builds security awareness and safer habits.",
        "th": "ส่งเสริมพฤติกรรมปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disaster recovery restores IT systems after major disruptions, not orientation phishing training.",
          "text_th": "ไม่ใช่การกู้ระบบ"
        },
        {
          "letter": "B",
          "text_en": "Access provisioning grants system accounts and permissions.",
          "text_th": "ไม่ได้ให้สิทธิ์"
        },
        {
          "letter": "D",
          "text_en": "Risk transfer shifts financial impact to another party such as an insurer.",
          "text_th": "ไม่ได้โอนผลกระทบ"
        }
      ],
      "exam_tip": {
        "en": "Teaching employees how to spot and report threats during orientation is security awareness.",
        "th": "จับคำว่า orientation แล้วเชื่อมกับหลักการ: ส่งเสริมพฤติกรรมปลอดภัย"
      }
    },
    "vocabulary": [
      {
        "en": "orientation",
        "th": "ปฐมนิเทศ"
      }
    ]
  },
  {
    "id": 1816,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Directors want a framework for aligning enterprise IT decisions with business objectives and oversight. Which framework best fits?",
    "options": [
      "ISO 22301",
      "CIS Benchmarks",
      "COBIT",
      "ISO 27002"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: ISO 22301 focuses on business continuity management rather than enterprise IT governance.\nB. Incorrect: CIS Benchmarks provide technical configuration settings rather than board-level IT governance.\nC. Correct: COBIT aligns enterprise IT governance and management with business objectives and oversight.\nD. Incorrect: ISO/IEC 27002 provides security control guidance rather than overall enterprise IT governance.",
    "short_explanation_en": "COBIT aligns enterprise IT governance and management with business objectives and oversight.",
    "question_th": "กรรมการต้องการกรอบให้การตัดสินใจ IT ระดับองค์กรสอดคล้องเป้าหมายธุรกิจและการกำกับดูแล กรอบใดเหมาะที่สุด",
    "options_th": [
      "ไอเอสโอ 22301",
      "เกณฑ์ CIS",
      "โคบิต",
      "ไอเอสโอ 27002"
    ],
    "explanation_th": "A. ผิด: เน้นความต่อเนื่องธุรกิจ\nB. ผิด: เน้นการตั้งค่าระบบ\nC. ถูก: เน้นการกำกับและบริหาร IT ระดับองค์กร\nD. ผิด: แนวทางมาตรการความปลอดภัย",
    "explanation_detail": {
      "correct": {
        "en": "COBIT aligns enterprise IT governance and management with business objectives and oversight.",
        "th": "เน้นการกำกับและบริหาร IT ระดับองค์กร"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ISO 22301 focuses on business continuity management rather than enterprise IT governance.",
          "text_th": "เน้นความต่อเนื่องธุรกิจ"
        },
        {
          "letter": "B",
          "text_en": "CIS Benchmarks provide technical configuration settings rather than board-level IT governance.",
          "text_th": "เน้นการตั้งค่าระบบ"
        },
        {
          "letter": "D",
          "text_en": "ISO/IEC 27002 provides security control guidance rather than overall enterprise IT governance.",
          "text_th": "แนวทางมาตรการความปลอดภัย"
        }
      ],
      "exam_tip": {
        "en": "Aligning enterprise IT governance with business goals points to COBIT.",
        "th": "Enterprise IT governance คือ COBIT"
      }
    },
    "vocabulary": [
      {
        "en": "alignment",
        "th": "ความสอดคล้อง"
      }
    ]
  },
  {
    "id": 1771,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which measure is a leading indicator of patch-related risk?",
    "options": [
      "Past incident recovery cost",
      "Last year's breach losses",
      "Growing backlog of critical patches",
      "Confirmed breaches last quarter"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Past incident recovery cost measures damage from an event that already happened (lagging).\nB. Incorrect: Last year's breach losses reflect historical outcomes (lagging).\nC. Correct: A growing backlog of critical patches warns of rising vulnerability exposure before a compromise occurs (leading).\nD. Incorrect: Confirmed breaches from last quarter measure past incidents (lagging).",
    "short_explanation_en": "A growing backlog of critical patches warns of rising vulnerability exposure before a compromise occurs (leading).",
    "question_th": "ตัววัดใดเป็นสัญญาณล่วงหน้าของความเสี่ยงจากแพตช์",
    "options_th": [
      "ค่ากู้คืนเหตุการณ์ที่ผ่านมา",
      "ความเสียหายจากการรั่วไหลปีที่แล้ว",
      "งานแพตช์สำคัญค้างเพิ่มขึ้น",
      "เหตุรั่วไหลที่ยืนยันแล้วไตรมาสก่อน"
    ],
    "explanation_th": "A. ผิด: เป็นผลย้อนหลัง\nB. ผิด: เป็นผลย้อนหลัง\nC. ถูก: เตือนความเสี่ยงก่อนเกิดความเสียหาย\nD. ผิด: เป็นผลย้อนหลัง",
    "explanation_detail": {
      "correct": {
        "en": "A growing backlog of critical patches warns of rising vulnerability exposure before a compromise occurs (leading).",
        "th": "เตือนความเสี่ยงก่อนเกิดความเสียหาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Past incident recovery cost measures damage from an event that already happened (lagging).",
          "text_th": "เป็นผลย้อนหลัง"
        },
        {
          "letter": "B",
          "text_en": "Last year's breach losses reflect historical outcomes (lagging).",
          "text_th": "เป็นผลย้อนหลัง"
        },
        {
          "letter": "D",
          "text_en": "Confirmed breaches from last quarter measure past incidents (lagging).",
          "text_th": "เป็นผลย้อนหลัง"
        }
      ],
      "exam_tip": {
        "en": "Leading indicators warn of increasing exposure before an incident or loss occurs.",
        "th": "Leading เตือนก่อนเกิดผล"
      }
    },
    "vocabulary": [
      {
        "en": "backlog",
        "th": "งานค้าง"
      }
    ]
  },
  {
    "id": 644,
    "dom": 2,
    "question": "A critical AI service depends on approved datasets and configurations. Management wants early warning of recovery exposure before an outage. Which metric BEST serves this risk-monitoring purpose?",
    "options": [
      "Number of AI user requests completed last month",
      "Total hours spent writing AI governance reports",
      "Percentage of critical AI services without a current successful restore test",
      "Total AI-related outage costs paid last year"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Missing tested recovery capability signals exposure before an outage; it does not by itself predict a specific failure.\n\nA: Usage volume does not directly reveal gaps in recovery readiness.\nB: Reporting effort is an activity count rather than evidence of recovery exposure.\nD: Historical losses describe realized impact rather than the requested current recovery exposure.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "Missing tested recovery capability signals exposure before an outage; it does not by itself predict a specific failure.",
    "question_th": "บริการ AI สำคัญพึ่งพาชุดข้อมูลและค่าตั้งที่อนุมัติ ผู้บริหารต้องการสัญญาณเตือนความเสี่ยงกู้คืนก่อนเกิดระบบหยุด ตัวชี้วัดใดตรงจุดประสงค์เฝ้าระวังความเสี่ยงนี้ที่สุด?",
    "options_th": [
      "จำนวนคำขอผู้ใช้ AI ที่สำเร็จเดือนก่อน",
      "ชั่วโมงรวมที่ใช้เขียนรายงานกำกับดูแล AI",
      "ร้อยละบริการ AI สำคัญที่ไม่มีผลทดสอบกู้คืนสำเร็จที่ยังเป็นปัจจุบัน",
      "ค่าใช้จ่ายจาก AI หยุดบริการที่จ่ายในปีก่อน"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การไม่มีความสามารถกู้คืนที่ผ่านทดสอบเป็นสัญญาณเสี่ยงก่อนระบบหยุด แต่ไม่ได้ทำนายเหตุเสียหายเฉพาะด้วยตัวมันเอง\n\nA: ปริมาณใช้งานไม่แสดงช่องว่างความพร้อมกู้คืนโดยตรง\nB: เวลาทำรายงานเป็นจำนวนกิจกรรม ไม่ใช่หลักฐานการเปิดรับความเสี่ยงกู้คืน\nD: ความเสียหายย้อนหลังบอกผลที่เกิดแล้ว ไม่ใช่การเปิดรับความเสี่ยงกู้คืนปัจจุบันที่ถาม\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "Missing tested recovery capability signals exposure before an outage; it does not by itself predict a specific failure.",
        "th": "การไม่มีความสามารถกู้คืนที่ผ่านทดสอบเป็นสัญญาณเสี่ยงก่อนระบบหยุด แต่ไม่ได้ทำนายเหตุเสียหายเฉพาะด้วยตัวมันเอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Usage volume does not directly reveal gaps in recovery readiness.",
          "text_th": "ปริมาณใช้งานไม่แสดงช่องว่างความพร้อมกู้คืนโดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Reporting effort is an activity count rather than evidence of recovery exposure.",
          "text_th": "เวลาทำรายงานเป็นจำนวนกิจกรรม ไม่ใช่หลักฐานการเปิดรับความเสี่ยงกู้คืน"
        },
        {
          "letter": "D",
          "text_en": "Historical losses describe realized impact rather than the requested current recovery exposure.",
          "text_th": "ความเสียหายย้อนหลังบอกผลที่เกิดแล้ว ไม่ใช่การเปิดรับความเสี่ยงกู้คืนปัจจุบันที่ถาม"
        }
      ],
      "exam_tip": {
        "en": "Tie an AI indicator to a concrete business risk rather than treating AI activity as effectiveness.",
        "th": "ผูกตัวชี้วัด AI กับความเสี่ยงธุรกิจที่ชัด ไม่ถือกิจกรรม AI ว่าเป็นประสิทธิผล"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1876,
    "dom": 2,
    "difficulty": "medium",
    "question": "Finance staff repeatedly fail payment fraud simulations while other teams perform well. What is the best next training action?",
    "options": [
      "Stop simulations",
      "Measure attendance only",
      "Provide targeted role-based training",
      "Repeat generic training for everyone only"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Stopping simulations removes visibility into whether finance staff improve.\nB. Incorrect: Measuring attendance only does not fix repeated simulation failures.\nC. Correct: Targeted role-based training directly addresses the specific payment fraud gap observed in finance.\nD. Incorrect: Repeating generic company-wide training fails to address finance's specific high-risk workflow.",
    "short_explanation_en": "Targeted role-based training directly addresses the specific payment fraud gap observed in finance.",
    "question_th": "ฝ่ายการเงินพลาดการจำลองโกงการชำระเงินซ้ำ ขณะที่ทีมอื่นทำได้ดี ควรอบรมอย่างไรต่อ",
    "options_th": [
      "หยุดการจำลอง",
      "วัดเฉพาะการเข้าร่วม",
      "อบรมเฉพาะบทบาท",
      "อบรมทั่วไปซ้ำเท่านั้น"
    ],
    "explanation_th": "A. ผิด: สูญเสียหลักฐานพฤติกรรม\nB. ผิด: ไม่แก้ทักษะ\nC. ถูก: แก้ช่องว่างของกลุ่มเสี่ยง\nD. ผิด: ไม่เน้นช่องว่างเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "Targeted role-based training directly addresses the specific payment fraud gap observed in finance.",
        "th": "แก้ช่องว่างของกลุ่มเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Stopping simulations removes visibility into whether finance staff improve.",
          "text_th": "สูญเสียหลักฐานพฤติกรรม"
        },
        {
          "letter": "B",
          "text_en": "Measuring attendance only does not fix repeated simulation failures.",
          "text_th": "ไม่แก้ทักษะ"
        },
        {
          "letter": "D",
          "text_en": "Repeating generic company-wide training fails to address finance's specific high-risk workflow.",
          "text_th": "ไม่เน้นช่องว่างเฉพาะ"
        }
      ],
      "exam_tip": {
        "en": "When one department repeatedly fails domain-specific tests, deliver targeted role-based training.",
        "th": "จับคำว่า repeatedly fail แล้วเชื่อมกับหลักการ: แก้ช่องว่างของกลุ่มเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "repeatedly fail",
        "th": "ผิดพลาดซ้ำ"
      }
    ]
  },
  {
    "id": 1772,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An organization stops offering a risky service entirely. Which treatment is used?",
    "options": [
      "Avoidance",
      "Acceptance",
      "Mitigation",
      "Transfer"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Avoidance eliminates exposure by discontinuing or choosing not to engage in the risky activity.\nB. Incorrect: Acceptance retains the risk while continuing the activity.\nC. Incorrect: Mitigation continues the activity while applying controls to lower likelihood or impact.\nD. Incorrect: Transfer shifts part of the financial impact to another party while the activity continues.",
    "short_explanation_en": "Avoidance eliminates exposure by discontinuing or choosing not to engage in the risky activity.",
    "question_th": "องค์กรยกเลิกบริการที่เสี่ยงทั้งหมด ใช้วิธีใด",
    "options_th": [
      "หลีกเลี่ยง",
      "ยอมรับ",
      "ลด",
      "โอน"
    ],
    "explanation_th": "A. ถูก: ยุติกิจกรรมที่ก่อความเสี่ยง\nB. ผิด: ยอมรับความเสี่ยงที่มี\nC. ผิด: ลดความเสี่ยงโดยยังทำกิจกรรม\nD. ผิด: แบ่งผลกระทบให้บุคคลอื่น",
    "explanation_detail": {
      "correct": {
        "en": "Avoidance eliminates exposure by discontinuing or choosing not to engage in the risky activity.",
        "th": "ยุติกิจกรรมที่ก่อความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Acceptance retains the risk while continuing the activity.",
          "text_th": "ยอมรับความเสี่ยงที่มี"
        },
        {
          "letter": "C",
          "text_en": "Mitigation continues the activity while applying controls to lower likelihood or impact.",
          "text_th": "ลดความเสี่ยงโดยยังทำกิจกรรม"
        },
        {
          "letter": "D",
          "text_en": "Transfer shifts part of the financial impact to another party while the activity continues.",
          "text_th": "แบ่งผลกระทบให้บุคคลอื่น"
        }
      ],
      "exam_tip": {
        "en": "Stopping a risky service or activity entirely is risk avoidance.",
        "th": "หยุดกิจกรรมคือ Avoid"
      }
    },
    "vocabulary": [
      {
        "en": "entirely",
        "th": "ทั้งหมด"
      }
    ]
  },
  {
    "id": 1827,
    "dom": 2,
    "difficulty": "easy",
    "question": "Three incidents take 10, 20 and 30 minutes to detect. What is the MTTD?",
    "options": [
      "10 minutes",
      "20 minutes",
      "30 minutes",
      "60 minutes"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: 10 minutes is only the minimum detection time, not the mean.\nB. Correct: MTTD = (10 + 20 + 30) / 3 = 60 / 3 = 20 minutes.\nC. Incorrect: 30 minutes is the maximum detection time, not the average.\nD. Incorrect: 60 minutes is the total sum of all three incidents rather than the mean.",
    "short_explanation_en": "MTTD = (10 + 20 + 30) / 3 = 60 / 3 = 20 minutes.",
    "question_th": "สามเหตุใช้เวลาตรวจจับ 10 20 และ 30 นาที MTTD เท่าไร",
    "options_th": [
      "10 นาที",
      "20 นาที",
      "30 นาที",
      "60 นาที"
    ],
    "explanation_th": "A. ผิด: เป็นค่าต่ำสุด\nB. ถูก: ผลรวม 60 หาร 3\nC. ผิด: เป็นค่าสูงสุด\nD. ผิด: เป็นผลรวมไม่ใช่ค่าเฉลี่ย",
    "explanation_detail": {
      "correct": {
        "en": "MTTD = (10 + 20 + 30) / 3 = 60 / 3 = 20 minutes.",
        "th": "ผลรวม 60 หาร 3"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "10 minutes is only the minimum detection time, not the mean.",
          "text_th": "เป็นค่าต่ำสุด"
        },
        {
          "letter": "C",
          "text_en": "30 minutes is the maximum detection time, not the average.",
          "text_th": "เป็นค่าสูงสุด"
        },
        {
          "letter": "D",
          "text_en": "60 minutes is the total sum of all three incidents rather than the mean.",
          "text_th": "เป็นผลรวมไม่ใช่ค่าเฉลี่ย"
        }
      ],
      "exam_tip": {
        "en": "Mean Time to Detect (MTTD) is the sum of detection times divided by the number of incidents.",
        "th": "Mean คือผลรวมหารจำนวน"
      }
    },
    "vocabulary": [
      {
        "en": "mean",
        "th": "ค่าเฉลี่ย"
      }
    ]
  },
  {
    "id": 645,
    "dom": 2,
    "question": "One team needs a live view of active alerts. Another needs monthly results compared with agreed targets. Which pair of formats is MOST appropriate, respectively?",
    "options": [
      "Annual report; incident timeline",
      "Policy register; recovery runbook",
      "Monthly scorecard; live dashboard",
      "Live dashboard; monthly scorecard"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. A live dashboard supports current monitoring; a scorecard summarizes results against agreed targets.\n\nA: An annual report is not a live alert view, and an incident timeline is not monthly target comparison.\nB: These support policy administration and recovery procedures rather than the two requested views.\nC: This reverses the requested live monitoring and periodic target comparison.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "A live dashboard supports current monitoring; a scorecard summarizes results against agreed targets.",
    "question_th": "ทีมหนึ่งต้องการภาพแจ้งเตือนที่กำลังเกิดแบบสด อีกทีมต้องการผลรายเดือนเทียบเป้าหมายที่ตกลงไว้ รูปแบบคู่ใดเหมาะสมที่สุดตามลำดับ?",
    "options_th": [
      "รายงานประจำปี; ลำดับเวลาเหตุการณ์",
      "ทะเบียนนโยบาย; คู่มือกู้คืน",
      "Scorecard รายเดือน; Dashboard แบบสด",
      "Dashboard แบบสด; Scorecard รายเดือน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: Dashboard แบบสดช่วยเฝ้าระวังปัจจุบัน ส่วน Scorecard สรุปผลเทียบเป้าหมายที่ตกลง\n\nA: รายงานประจำปีไม่ใช่ภาพแจ้งเตือนสด ส่วนลำดับเหตุไม่ใช่ผลรายเดือนเทียบเป้า\nB: สิ่งเหล่านี้สนับสนุนงานนโยบายและขั้นตอนกู้คืน ไม่ใช่ภาพข้อมูลสองแบบที่ขอ\nC: ตัวเลือกนี้สลับความต้องการเฝ้าระวังสดกับเปรียบเทียบเป้าหมายเป็นรอบ\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "A live dashboard supports current monitoring; a scorecard summarizes results against agreed targets.",
        "th": "Dashboard แบบสดช่วยเฝ้าระวังปัจจุบัน ส่วน Scorecard สรุปผลเทียบเป้าหมายที่ตกลง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An annual report is not a live alert view, and an incident timeline is not monthly target comparison.",
          "text_th": "รายงานประจำปีไม่ใช่ภาพแจ้งเตือนสด ส่วนลำดับเหตุไม่ใช่ผลรายเดือนเทียบเป้า"
        },
        {
          "letter": "B",
          "text_en": "These support policy administration and recovery procedures rather than the two requested views.",
          "text_th": "สิ่งเหล่านี้สนับสนุนงานนโยบายและขั้นตอนกู้คืน ไม่ใช่ภาพข้อมูลสองแบบที่ขอ"
        },
        {
          "letter": "C",
          "text_en": "This reverses the requested live monitoring and periodic target comparison.",
          "text_th": "ตัวเลือกนี้สลับความต้องการเฝ้าระวังสดกับเปรียบเทียบเป้าหมายเป็นรอบ"
        }
      ],
      "exam_tip": {
        "en": "Formats can overlap; select them for the information and timing explicitly requested.",
        "th": "รูปแบบอาจทับซ้อนกันได้ ให้เลือกตามข้อมูลและจังหวะเวลาที่ระบุ"
      }
    },
    "difficulty": "easy"
  },
  {
    "id": 1819,
    "dom": 2,
    "difficulty": "medium",
    "question": "A company replicates data to a second server in the same room. It needs protection against a building fire and accidental deletion. Which improvement best addresses both risks?",
    "options": [
      "Increase network bandwidth",
      "Maintain tested versioned backups at a separate location",
      "Add another synchronous replica in the same room",
      "Keep only the latest replica off-site"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: More network bandwidth does not protect against a building fire or replicated deletions.\nB. Correct: Tested, versioned backups stored at a separate location protect against both site disasters and accidental deletions.\nC. Incorrect: Another synchronous replica in the same room still fails in a fire and immediately replicates deletions.\nD. Incorrect: Keeping only the latest off-site replica protects against a local fire, but accidental deletions can still overwrite it.",
    "short_explanation_en": "Tested, versioned backups stored at a separate location protect against both site disasters and accidental deletions.",
    "question_th": "บริษัทจำลองข้อมูลไปเซิร์ฟเวอร์อีกตัวในห้องเดียวกัน ต้องป้องกันไฟไหม้อาคารและการลบโดยไม่ตั้งใจ ควรปรับปรุงอะไร",
    "options_th": [
      "เพิ่มแบนด์วิดท์",
      "เก็บสำรองหลายเวอร์ชันที่ทดสอบแล้วในสถานที่แยก",
      "เพิ่ม replica แบบ synchronous ในห้องเดิม",
      "เก็บ replica ล่าสุดนอกสถานที่เท่านั้น"
    ],
    "explanation_th": "A. ผิด: ไม่แก้ภัยทั้งสอง\nB. ถูก: แยกภัยทางกายภาพและย้อนข้อมูลได้\nC. ผิด: ยังเสี่ยงไฟไหม้และการลบตามกัน\nD. ผิด: ลดภัยสถานที่แต่การลบอาจจำลองตามไป",
    "explanation_detail": {
      "correct": {
        "en": "Tested, versioned backups stored at a separate location protect against both site disasters and accidental deletions.",
        "th": "แยกภัยทางกายภาพและย้อนข้อมูลได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More network bandwidth does not protect against a building fire or replicated deletions.",
          "text_th": "ไม่แก้ภัยทั้งสอง"
        },
        {
          "letter": "C",
          "text_en": "Another synchronous replica in the same room still fails in a fire and immediately replicates deletions.",
          "text_th": "ยังเสี่ยงไฟไหม้และการลบตามกัน"
        },
        {
          "letter": "D",
          "text_en": "Keeping only the latest off-site replica protects against a local fire, but accidental deletions can still overwrite it.",
          "text_th": "ลดภัยสถานที่แต่การลบอาจจำลองตามไป"
        }
      ],
      "exam_tip": {
        "en": "Replication is not a substitute for off-site, tested, versioned backups.",
        "th": "Replication ไม่แทน versioned backup"
      }
    },
    "vocabulary": [
      {
        "en": "accidental",
        "th": "โดยไม่ตั้งใจ"
      }
    ]
  },
  {
    "id": 1865,
    "dom": 2,
    "difficulty": "easy",
    "question": "A worker receives a fraudulent SMS asking them to update payroll details. Which attack is this?",
    "options": [
      "Vishing",
      "Smishing",
      "Tailgating",
      "Baiting"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Vishing is conducted through voice calls rather than SMS messages.\nB. Correct: Smishing is phishing delivered via fraudulent SMS text messages.\nC. Incorrect: Tailgating is unauthorized physical entry behind someone through a door.\nD. Incorrect: Baiting lures victims with an enticing offer or physical device rather than denoting the SMS channel.",
    "short_explanation_en": "Smishing is phishing delivered via fraudulent SMS text messages.",
    "question_th": "พนักงานได้รับ SMS หลอกให้อัปเดตข้อมูลเงินเดือน เป็นการโจมตีใด",
    "options_th": [
      "ฟิชชิงผ่านเสียง",
      "ฟิชชิงผ่าน SMS",
      "เดินตามเข้าพื้นที่",
      "ใช้สิ่งล่อใจ"
    ],
    "explanation_th": "A. ผิด: ไม่ใช่โทรศัพท์เสียง\nB. ถูก: ช่องทางคือข้อความ SMS\nC. ผิด: ไม่ใช่การเข้าพื้นที่\nD. ผิด: ไม่ได้เน้นของล่อ",
    "explanation_detail": {
      "correct": {
        "en": "Smishing is phishing delivered via fraudulent SMS text messages.",
        "th": "ช่องทางคือข้อความ SMS"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Vishing is conducted through voice calls rather than SMS messages.",
          "text_th": "ไม่ใช่โทรศัพท์เสียง"
        },
        {
          "letter": "C",
          "text_en": "Tailgating is unauthorized physical entry behind someone through a door.",
          "text_th": "ไม่ใช่การเข้าพื้นที่"
        },
        {
          "letter": "D",
          "text_en": "Baiting lures victims with an enticing offer or physical device rather than denoting the SMS channel.",
          "text_th": "ไม่ได้เน้นของล่อ"
        }
      ],
      "exam_tip": {
        "en": "Fraudulent SMS messages are smishing.",
        "th": "จับคำว่า fraudulent SMS แล้วเชื่อมกับหลักการ: ช่องทางคือข้อความ SMS"
      }
    },
    "vocabulary": [
      {
        "en": "fraudulent SMS",
        "th": "SMS หลอกลวง"
      }
    ]
  },
  {
    "id": 1877,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An administrator needs detailed secure configuration recommendations for Linux servers. Which resource fits?",
    "options": [
      "ISO 31000",
      "COBIT",
      "ISO 22301",
      "CIS Benchmarks"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: ISO 31000 provides general risk management guidance rather than Linux hardening instructions.\nB. Incorrect: COBIT covers enterprise IT governance rather than OS configuration settings.\nC. Incorrect: ISO 22301 addresses business continuity management rather than Linux security baselines.\nD. Correct: CIS Benchmarks provide detailed, platform-specific secure configuration guidance for systems like Linux servers.",
    "short_explanation_en": "CIS Benchmarks provide detailed, platform-specific secure configuration guidance for systems like Linux servers.",
    "question_th": "ผู้ดูแลต้องการคำแนะนำการตั้งค่า Linux ให้ปลอดภัยแบบละเอียด ใช้แหล่งใด",
    "options_th": [
      "มาตรฐาน ISO 31000",
      "กรอบ COBIT",
      "มาตรฐาน ISO 22301",
      "เกณฑ์ CIS"
    ],
    "explanation_th": "A. ผิด: เน้นบริหารความเสี่ยงทั่วไป\nB. ผิด: เน้นกำกับ IT\nC. ผิด: เน้นความต่อเนื่อง\nD. ถูก: มีแนวทางตั้งค่าระบบเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "CIS Benchmarks provide detailed, platform-specific secure configuration guidance for systems like Linux servers.",
        "th": "มีแนวทางตั้งค่าระบบเฉพาะ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ISO 31000 provides general risk management guidance rather than Linux hardening instructions.",
          "text_th": "เน้นบริหารความเสี่ยงทั่วไป"
        },
        {
          "letter": "B",
          "text_en": "COBIT covers enterprise IT governance rather than OS configuration settings.",
          "text_th": "เน้นกำกับ IT"
        },
        {
          "letter": "C",
          "text_en": "ISO 22301 addresses business continuity management rather than Linux security baselines.",
          "text_th": "เน้นความต่อเนื่อง"
        }
      ],
      "exam_tip": {
        "en": "Detailed OS-specific secure configuration guidance points to CIS Benchmarks.",
        "th": "จับคำว่า secure configuration แล้วเชื่อมกับหลักการ: มีแนวทางตั้งค่าระบบเฉพาะ"
      }
    },
    "vocabulary": [
      {
        "en": "secure configuration",
        "th": "การตั้งค่าปลอดภัย"
      }
    ]
  },
  {
    "id": 646,
    "dom": 2,
    "question": "A security team wants to observe whether employees report suspicious messages during phishing simulations. Which metric BEST measures that behavior?",
    "options": [
      "The proportion of delivered simulation messages reported, with reporting time",
      "The percentage completing the annual awareness module",
      "The number of malicious messages blocked by the email gateway",
      "The average score on a quiz about phishing definitions"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Reporting rate and time directly observe the requested response during the simulation; repeated comparable tests are needed to assess a trend.\n\nB: Completion measures participation, not the requested reporting behavior.\nC: Gateway blocks measure filtering activity, not employee reporting.\nD: A knowledge score does not directly observe reporting behavior in the simulation.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "Reporting rate and time directly observe the requested response during the simulation; repeated comparable tests are needed to assess a trend.",
    "question_th": "ทีมความปลอดภัยต้องการสังเกตว่าพนักงานรายงานข้อความน่าสงสัยระหว่างจำลอง Phishing หรือไม่ ตัวชี้วัดใดวัดพฤติกรรมนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "สัดส่วนข้อความจำลองที่ส่งถึงและถูกรายงาน พร้อมเวลาที่ใช้รายงาน",
      "ร้อยละผู้เรียนหลักสูตร Awareness ประจำปีครบ",
      "จำนวนข้อความอันตรายที่ Email gateway บล็อก",
      "คะแนนเฉลี่ยแบบทดสอบคำจำกัดความ Phishing"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: อัตราและเวลารายงานสังเกตการตอบสนองที่ถามระหว่างจำลองโดยตรง ต้องทดสอบซ้ำที่เทียบกันได้จึงประเมินแนวโน้ม\n\nB: การเรียนครบวัดการเข้าร่วม ไม่ใช่พฤติกรรมรายงานที่ถาม\nC: การบล็อกของ Gateway วัดกิจกรรมกรอง ไม่ใช่การรายงานของพนักงาน\nD: คะแนนความรู้ไม่ได้สังเกตพฤติกรรมรายงานในการจำลองโดยตรง\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "Reporting rate and time directly observe the requested response during the simulation; repeated comparable tests are needed to assess a trend.",
        "th": "อัตราและเวลารายงานสังเกตการตอบสนองที่ถามระหว่างจำลองโดยตรง ต้องทดสอบซ้ำที่เทียบกันได้จึงประเมินแนวโน้ม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Completion measures participation, not the requested reporting behavior.",
          "text_th": "การเรียนครบวัดการเข้าร่วม ไม่ใช่พฤติกรรมรายงานที่ถาม"
        },
        {
          "letter": "C",
          "text_en": "Gateway blocks measure filtering activity, not employee reporting.",
          "text_th": "การบล็อกของ Gateway วัดกิจกรรมกรอง ไม่ใช่การรายงานของพนักงาน"
        },
        {
          "letter": "D",
          "text_en": "A knowledge score does not directly observe reporting behavior in the simulation.",
          "text_th": "คะแนนความรู้ไม่ได้สังเกตพฤติกรรมรายงานในการจำลองโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Define the observed behavior and its population before choosing a measure.",
        "th": "กำหนดพฤติกรรมที่สังเกตและประชากรที่วัดก่อนเลือกตัวชี้วัด"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1774,
    "dom": 2,
    "difficulty": "medium",
    "question": "An attack begins at 09:00 and is detected at 09:45. What is its detection time?",
    "options": [
      "45 minutes",
      "90 minutes",
      "60 minutes",
      "15 minutes"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Detection time is measured from attack start (09:00) to detection (09:45), which equals 45 minutes.\nB. Incorrect: 90 minutes overstates the elapsed time between 09:00 and 09:45.\nC. Incorrect: 60 minutes does not match the 45-minute difference between 09:00 and 09:45.\nD. Incorrect: 15 minutes miscalculates the interval from 09:00 to 09:45.",
    "short_explanation_en": "Detection time is measured from attack start (09:00) to detection (09:45), which equals 45 minutes.",
    "question_th": "การโจมตีเริ่ม 09:00 ตรวจพบ 09:45 ใช้เวลาตรวจจับเท่าไร",
    "options_th": [
      "45 นาที",
      "90 นาที",
      "60 นาที",
      "15 นาที"
    ],
    "explanation_th": "A. ถูก: 09:45 ลบ 09:00\nB. ผิด: เกินช่วงจริง\nC. ผิด: เกินช่วงจริง\nD. ผิด: คำนวณช่วงเวลาไม่ถูกต้อง",
    "explanation_detail": {
      "correct": {
        "en": "Detection time is measured from attack start (09:00) to detection (09:45), which equals 45 minutes.",
        "th": "09:45 ลบ 09:00"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "90 minutes overstates the elapsed time between 09:00 and 09:45.",
          "text_th": "เกินช่วงจริง"
        },
        {
          "letter": "C",
          "text_en": "60 minutes does not match the 45-minute difference between 09:00 and 09:45.",
          "text_th": "เกินช่วงจริง"
        },
        {
          "letter": "D",
          "text_en": "15 minutes miscalculates the interval from 09:00 to 09:45.",
          "text_th": "คำนวณช่วงเวลาไม่ถูกต้อง"
        }
      ],
      "exam_tip": {
        "en": "Detection time runs from incident start to the moment of detection.",
        "th": "Detection จบเมื่อพบเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "detected",
        "th": "ตรวจพบ"
      }
    ]
  },
  {
    "id": 1773,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which activity should precede selection of a recovery site?",
    "options": [
      "Business impact analysis",
      "Install backup hardware immediately",
      "Cancel recovery testing",
      "Purchase the cheapest site"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A Business Impact Analysis (BIA) identifies critical processes and recovery objectives (MTD, RTO, RPO) before selecting recovery infrastructure.\nB. Incorrect: Installing backup hardware before knowing recovery requirements risks wasting money or missing targets.\nC. Incorrect: Canceling recovery testing weakens resilience and does not inform site selection.\nD. Incorrect: Buying the cheapest site without a BIA may fail to meet required recovery times.",
    "short_explanation_en": "A Business Impact Analysis (BIA) identifies critical processes and recovery objectives (MTD, RTO, RPO) before selecting recovery infrastructure.",
    "question_th": "กิจกรรมใดควรเกิดก่อนเลือกสถานที่กู้คืน",
    "options_th": [
      "วิเคราะห์ผลกระทบธุรกิจ",
      "ติดตั้งอุปกรณ์สำรองทันที",
      "ยกเลิกการทดสอบ",
      "ซื้อสถานที่ถูกที่สุด"
    ],
    "explanation_th": "A. ถูก: ระบุความต้องการกู้คืนก่อนเลือกเทคโนโลยี\nB. ผิด: ยังไม่ทราบเป้าหมาย\nC. ผิด: ไม่ช่วยวางแผน\nD. ผิด: ยังไม่ทราบความต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "A Business Impact Analysis (BIA) identifies critical processes and recovery objectives (MTD, RTO, RPO) before selecting recovery infrastructure.",
        "th": "ระบุความต้องการกู้คืนก่อนเลือกเทคโนโลยี"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Installing backup hardware before knowing recovery requirements risks wasting money or missing targets.",
          "text_th": "ยังไม่ทราบเป้าหมาย"
        },
        {
          "letter": "C",
          "text_en": "Canceling recovery testing weakens resilience and does not inform site selection.",
          "text_th": "ไม่ช่วยวางแผน"
        },
        {
          "letter": "D",
          "text_en": "Buying the cheapest site without a BIA may fail to meet required recovery times.",
          "text_th": "ยังไม่ทราบความต้องการ"
        }
      ],
      "exam_tip": {
        "en": "Always perform a BIA first so recovery objectives guide site selection.",
        "th": "BIA ก่อนเลือกวิธี"
      }
    },
    "vocabulary": [
      {
        "en": "precede",
        "th": "เกิดก่อน"
      }
    ]
  },
  {
    "id": 1820,
    "dom": 2,
    "difficulty": "medium",
    "question": "Employees use passwords and SMS codes. Attackers trick them into entering both on fake login pages. Which change most directly reduces this phishing risk?",
    "options": [
      "Deploy origin-bound FIDO2 authentication",
      "Rotate passwords weekly",
      "Require longer SMS codes",
      "Add password complexity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Origin-bound FIDO2/WebAuthn ties cryptographic authentication to the real domain, blocking credential replay on fake login pages.\nB. Incorrect: Rotating passwords weekly does not stop attackers from capturing active credentials on a phishing site.\nC. Incorrect: Longer SMS codes can still be entered by tricked users onto a fake login page.\nD. Incorrect: Stronger password complexity does not prevent users from typing passwords into phishing pages.",
    "short_explanation_en": "Origin-bound FIDO2/WebAuthn ties cryptographic authentication to the real domain, blocking credential replay on fake login pages.",
    "question_th": "พนักงานใช้รหัสผ่านและรหัส SMS ผู้โจมตีหลอกให้กรอกทั้งคู่บนหน้าล็อกอินปลอม การเปลี่ยนใดลดความเสี่ยงนี้โดยตรงที่สุด",
    "options_th": [
      "ใช้การยืนยันตัวตน FIDO2 ที่ผูกกับเว็บไซต์",
      "เปลี่ยนรหัสทุกสัปดาห์",
      "กำหนดรหัส SMS ยาวขึ้น",
      "เพิ่มความซับซ้อนรหัสผ่าน"
    ],
    "explanation_th": "A. ถูก: ลดการใช้ข้อมูลรับรองกับเว็บไซต์ปลอม\nB. ผิด: ไม่ป้องกันการหลอกกรอกข้อมูล\nC. ผิด: ยังถูกหลอกให้กรอกได้\nD. ผิด: ยังถูกฟิชชิงได้",
    "explanation_detail": {
      "correct": {
        "en": "Origin-bound FIDO2/WebAuthn ties cryptographic authentication to the real domain, blocking credential replay on fake login pages.",
        "th": "ลดการใช้ข้อมูลรับรองกับเว็บไซต์ปลอม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Rotating passwords weekly does not stop attackers from capturing active credentials on a phishing site.",
          "text_th": "ไม่ป้องกันการหลอกกรอกข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "Longer SMS codes can still be entered by tricked users onto a fake login page.",
          "text_th": "ยังถูกหลอกให้กรอกได้"
        },
        {
          "letter": "D",
          "text_en": "Stronger password complexity does not prevent users from typing passwords into phishing pages.",
          "text_th": "ยังถูกฟิชชิงได้"
        }
      ],
      "exam_tip": {
        "en": "Phishing-resistant MFA (FIDO2/WebAuthn) binds to the legitimate site origin; SMS OTP does not.",
        "th": "Phishing-resistant MFA ต่างจาก OTP"
      }
    },
    "vocabulary": [
      {
        "en": "origin-bound",
        "th": "ผูกกับต้นทางเว็บไซต์"
      }
    ]
  },
  {
    "id": 1065,
    "dom": 2,
    "question": "On-time remediation rises from 80% to 95%. June counted all findings due that month; July counted only closed findings, excluding overdue open items. What should the analyst do FIRST before concluding that performance improved?",
    "options": [
      "Compare the number of closed findings in each month",
      "Check whether both months used the same performance target",
      "Recalculate both months using the same due-in-month inclusion rule",
      "Add another month of results using July’s method"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Comparable inclusion rules are needed because July excluded overdue open findings that count as missed deadlines.\n\nA: Closed counts still omit the due population and unresolved overdue items.\nB: Targets matter, but matching them does not fix the changed inclusion rule.\nD: More observations do not repair the inconsistent June-to-July comparison.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "Comparable inclusion rules are needed because July excluded overdue open findings that count as missed deadlines.",
    "question_th": "การแก้ไขทันกำหนดเพิ่มจาก 80% เป็น 95% มิถุนายนรวมข้อค้นพบทั้งหมดที่ครบกำหนดในเดือนนั้น แต่กรกฎาคมนับเฉพาะที่ปิดแล้วโดยตัดรายการเปิดเกินกำหนด ก่อนสรุปว่าผลงานดีขึ้น นักวิเคราะห์ควรทำอะไรเป็นอันดับแรก?",
    "options_th": [
      "เปรียบเทียบจำนวนข้อค้นพบที่ปิดในแต่ละเดือน",
      "ตรวจว่าทั้งสองเดือนใช้เป้าหมายผลงานเดียวกันหรือไม่",
      "คำนวณทั้งสองเดือนใหม่ด้วยเกณฑ์เดียวกันคือรวมรายการที่ครบกำหนดในเดือนนั้น",
      "เพิ่มผลอีกเดือนโดยใช้วิธีของกรกฎาคม"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: ต้องใช้เกณฑ์รวมที่เทียบกันได้ เพราะกรกฎาคมตัดรายการเปิดที่เกินกำหนดซึ่งถือว่าไม่ทันเวลาออก\n\nA: จำนวนที่ปิดยังไม่รวมประชากรที่ครบกำหนดและรายการค้างเกินกำหนด\nB: เป้าหมายมีความสำคัญ แต่ทำให้ตรงกันไม่ได้แก้เกณฑ์รวมรายการที่เปลี่ยน\nD: ข้อมูลเพิ่มไม่แก้การเปรียบเทียบมิถุนายนกับกรกฎาคมที่ใช้เกณฑ์ต่างกัน\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "Comparable inclusion rules are needed because July excluded overdue open findings that count as missed deadlines.",
        "th": "ต้องใช้เกณฑ์รวมที่เทียบกันได้ เพราะกรกฎาคมตัดรายการเปิดที่เกินกำหนดซึ่งถือว่าไม่ทันเวลาออก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Closed counts still omit the due population and unresolved overdue items.",
          "text_th": "จำนวนที่ปิดยังไม่รวมประชากรที่ครบกำหนดและรายการค้างเกินกำหนด"
        },
        {
          "letter": "B",
          "text_en": "Targets matter, but matching them does not fix the changed inclusion rule.",
          "text_th": "เป้าหมายมีความสำคัญ แต่ทำให้ตรงกันไม่ได้แก้เกณฑ์รวมรายการที่เปลี่ยน"
        },
        {
          "letter": "D",
          "text_en": "More observations do not repair the inconsistent June-to-July comparison.",
          "text_th": "ข้อมูลเพิ่มไม่แก้การเปรียบเทียบมิถุนายนกับกรกฎาคมที่ใช้เกณฑ์ต่างกัน"
        }
      ],
      "exam_tip": {
        "en": "Check definitions and denominators before celebrating an apparent improvement.",
        "th": "ตรวจนิยามและตัวส่วนก่อนสรุปว่าตัวเลขที่ดีขึ้นหมายถึงผลงานดีขึ้น"
      }
    },
    "difficulty": "hard"
  },
  {
    "id": 1829,
    "dom": 2,
    "difficulty": "easy",
    "question": "A team creates an inventory of business applications and identifies their dependencies. Which CSF function fits best?",
    "options": [
      "Identify",
      "Detect",
      "Recover",
      "Respond"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Creating an inventory of business applications and their dependencies falls under NIST CSF Identify.\nB. Incorrect: Detect focuses on discovering anomalous events and potential attacks.\nC. Incorrect: Recover covers restoring systems and operations after an incident.\nD. Incorrect: Respond covers managing and containing detected incidents.",
    "short_explanation_en": "Creating an inventory of business applications and their dependencies falls under NIST CSF Identify.",
    "question_th": "ทีมจัดทำบัญชีแอปธุรกิจและระบุสิ่งที่ต้องพึ่งพา ฟังก์ชัน CSF ใดตรงที่สุด",
    "options_th": [
      "ระบุ",
      "ตรวจจับ",
      "กู้คืน",
      "ตอบสนอง"
    ],
    "explanation_th": "A. ถูก: ทำความเข้าใจสินทรัพย์และความเสี่ยง\nB. ผิด: ค้นหากิจกรรมผิดปกติ\nC. ผิด: ฟื้นฟูหลังเหตุ\nD. ผิด: จัดการเหตุที่เกิดขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "Creating an inventory of business applications and their dependencies falls under NIST CSF Identify.",
        "th": "ทำความเข้าใจสินทรัพย์และความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Detect focuses on discovering anomalous events and potential attacks.",
          "text_th": "ค้นหากิจกรรมผิดปกติ"
        },
        {
          "letter": "C",
          "text_en": "Recover covers restoring systems and operations after an incident.",
          "text_th": "ฟื้นฟูหลังเหตุ"
        },
        {
          "letter": "D",
          "text_en": "Respond covers managing and containing detected incidents.",
          "text_th": "จัดการเหตุที่เกิดขึ้น"
        }
      ],
      "exam_tip": {
        "en": "Asset inventories and dependency mapping belong to NIST CSF Identify.",
        "th": "Asset inventory คือ Identify"
      }
    },
    "vocabulary": [
      {
        "en": "inventory",
        "th": "บัญชีรายการ"
      }
    ]
  },
  {
    "id": 1878,
    "dom": 2,
    "difficulty": "medium",
    "question": "A scanner adds 500 newly discovered devices to its scope. Patch compliance falls from 95% to 80%. What is the best interpretation?",
    "options": [
      "Remove new devices permanently",
      "Report only the old percentage",
      "Conclude patching failed everywhere",
      "Check the changed population before concluding performance worsened"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Permanently excluding newly discovered devices hides real vulnerabilities.\nB. Incorrect: Reporting only the old percentage misrepresents the current environment.\nC. Incorrect: Concluding patching failed everywhere ignores the sudden addition of 500 previously unscanned devices.\nD. Correct: Checking the expanded device population first distinguishes a scope change from genuine patching deterioration.",
    "short_explanation_en": "Checking the expanded device population first distinguishes a scope change from genuine patching deterioration.",
    "question_th": "เครื่องสแกนเพิ่มอุปกรณ์ที่เพิ่งพบ 500 เครื่อง อัตราปฏิบัติตามแพตช์ลดจาก 95% เป็น 80% ควรตีความอย่างไร",
    "options_th": [
      "ตัดเครื่องใหม่ถาวร",
      "รายงานเฉพาะค่าเดิม",
      "สรุปว่าแพตช์ล้มเหลวทุกแห่ง",
      "ตรวจประชากรที่เปลี่ยนก่อนสรุปว่าผลงานแย่ลง"
    ],
    "explanation_th": "A. ผิด: ปิดบังความเสี่ยง\nB. ผิด: ไม่สะท้อนสถานะปัจจุบัน\nC. ผิด: หลักฐานไม่พอ\nD. ถูก: ตัวหารและขอบเขตเปลี่ยน",
    "explanation_detail": {
      "correct": {
        "en": "Checking the expanded device population first distinguishes a scope change from genuine patching deterioration.",
        "th": "ตัวหารและขอบเขตเปลี่ยน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Permanently excluding newly discovered devices hides real vulnerabilities.",
          "text_th": "ปิดบังความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Reporting only the old percentage misrepresents the current environment.",
          "text_th": "ไม่สะท้อนสถานะปัจจุบัน"
        },
        {
          "letter": "C",
          "text_en": "Concluding patching failed everywhere ignores the sudden addition of 500 previously unscanned devices.",
          "text_th": "หลักฐานไม่พอ"
        }
      ],
      "exam_tip": {
        "en": "Always check whether the measured population/scope changed before concluding performance dropped.",
        "th": "จับคำว่า scope แล้วเชื่อมกับหลักการ: ตัวหารและขอบเขตเปลี่ยน"
      }
    },
    "vocabulary": [
      {
        "en": "scope",
        "th": "ขอบเขต"
      }
    ]
  },
  {
    "id": 1866,
    "dom": 2,
    "difficulty": "easy",
    "question": "A team creates an inventory of servers and their business importance. Which CSF function applies?",
    "options": [
      "Recover",
      "Respond",
      "Identify",
      "Detect"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Recover restores operations and assets after an incident.\nB. Incorrect: Respond takes action to contain and manage detected incidents.\nC. Correct: Identify covers inventorying assets such as servers and understanding their business criticality.\nD. Incorrect: Detect monitors for anomalies and security events.",
    "short_explanation_en": "Identify covers inventorying assets such as servers and understanding their business criticality.",
    "question_th": "ทีมจัดทำทะเบียนเซิร์ฟเวอร์และความสำคัญทางธุรกิจ ตรงกับฟังก์ชันใด",
    "options_th": [
      "กู้คืน",
      "ตอบสนอง",
      "ระบุ",
      "ตรวจจับ"
    ],
    "explanation_th": "A. ผิด: ฟื้นบริการ\nB. ผิด: จัดการเหตุ\nC. ถูก: เข้าใจสินทรัพย์\nD. ผิด: ค้นหาเหตุผิดปกติ",
    "explanation_detail": {
      "correct": {
        "en": "Identify covers inventorying assets such as servers and understanding their business criticality.",
        "th": "เข้าใจสินทรัพย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Recover restores operations and assets after an incident.",
          "text_th": "ฟื้นบริการ"
        },
        {
          "letter": "B",
          "text_en": "Respond takes action to contain and manage detected incidents.",
          "text_th": "จัดการเหตุ"
        },
        {
          "letter": "D",
          "text_en": "Detect monitors for anomalies and security events.",
          "text_th": "ค้นหาเหตุผิดปกติ"
        }
      ],
      "exam_tip": {
        "en": "Asset inventory and business criticality belong to NIST CSF Identify.",
        "th": "จับคำว่า inventory แล้วเชื่อมกับหลักการ: เข้าใจสินทรัพย์"
      }
    },
    "vocabulary": [
      {
        "en": "inventory",
        "th": "ทะเบียน"
      }
    ]
  },
  {
    "id": 1464,
    "dom": 2,
    "question": "Teams keep separate policy versions, control evidence, and audit findings. Which GRC tool capability would BEST reduce inconsistent records and repeated evidence requests?",
    "options": [
      "Link approved policies, controls, evidence, and findings in a shared workflow",
      "Create a separate evidence repository for each audit team",
      "Automate reminder emails without changing record ownership",
      "Collect policy acknowledgments without linking controls or evidence"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. A shared linked workflow supports policy, control, compliance, and audit tracking with reusable evidence.\n\nB: Separate repositories can preserve conflicting versions and duplicate requests.\nC: Reminders may improve timeliness but do not reconcile conflicting records.\nD: Acknowledgments cover only part of the policy process and leave the evidence gaps.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "A shared linked workflow supports policy, control, compliance, and audit tracking with reusable evidence.",
    "question_th": "แต่ละทีมเก็บรุ่นนโยบาย หลักฐานมาตรการควบคุม และข้อค้นพบ Audit แยกกัน ความสามารถใดของเครื่องมือ GRC ช่วยลดข้อมูลไม่ตรงกันและการขอหลักฐานซ้ำได้เหมาะสมที่สุด?",
    "options_th": [
      "เชื่อมนโยบายที่อนุมัติ Controls หลักฐาน และข้อค้นพบในกระบวนงานร่วมกัน",
      "สร้างคลังหลักฐานแยกสำหรับแต่ละทีม Audit",
      "ส่งอีเมลเตือนอัตโนมัติโดยไม่ปรับเจ้าของข้อมูล",
      "เก็บการรับทราบนโยบายโดยไม่เชื่อม Controls หรือหลักฐาน"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: กระบวนงานที่เชื่อมข้อมูลร่วมกันช่วยติดตามนโยบาย Controls Compliance และ Audit พร้อมนำหลักฐานกลับมาใช้ได้\n\nB: คลังแยกอาจคงปัญหารุ่นข้อมูลขัดกันและการขอซ้ำ\nC: การเตือนช่วยเรื่องเวลาแต่ไม่แก้ข้อมูลที่ขัดกัน\nD: การรับทราบครอบคลุมเพียงบางส่วนของงานนโยบายและยังมีช่องว่างหลักฐาน\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "A shared linked workflow supports policy, control, compliance, and audit tracking with reusable evidence.",
        "th": "กระบวนงานที่เชื่อมข้อมูลร่วมกันช่วยติดตามนโยบาย Controls Compliance และ Audit พร้อมนำหลักฐานกลับมาใช้ได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Separate repositories can preserve conflicting versions and duplicate requests.",
          "text_th": "คลังแยกอาจคงปัญหารุ่นข้อมูลขัดกันและการขอซ้ำ"
        },
        {
          "letter": "C",
          "text_en": "Reminders may improve timeliness but do not reconcile conflicting records.",
          "text_th": "การเตือนช่วยเรื่องเวลาแต่ไม่แก้ข้อมูลที่ขัดกัน"
        },
        {
          "letter": "D",
          "text_en": "Acknowledgments cover only part of the policy process and leave the evidence gaps.",
          "text_th": "การรับทราบครอบคลุมเพียงบางส่วนของงานนโยบายและยังมีช่องว่างหลักฐาน"
        }
      ],
      "exam_tip": {
        "en": "Choose the capability that addresses the stated coordination problem.",
        "th": "เลือกความสามารถที่แก้ปัญหาการประสานข้อมูลตามโจทย์"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1775,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Which practice directly reduces credential stuffing risk across services?",
    "options": [
      "Monthly reuse of one password",
      "Same complex password everywhere",
      "Longer usernames",
      "Unique passwords for each service"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Reusing one password across services still exposes other accounts whenever any service is breached, even if rotated monthly.\nB. Incorrect: Using the same complex password everywhere allows attackers with one leaked credential pair to access other accounts.\nC. Incorrect: Longer usernames do not stop leaked password reuse across sites.\nD. Correct: Using unique passwords for each service ensures credentials stolen from one site cannot unlock others.",
    "short_explanation_en": "Using unique passwords for each service ensures credentials stolen from one site cannot unlock others.",
    "question_th": "แนวทางใดลดความเสี่ยง credential stuffing ข้ามบริการโดยตรง",
    "options_th": [
      "ใช้รหัสเดียวซ้ำทุกเดือน",
      "รหัสซับซ้อนเดียวทุกที่",
      "ชื่อผู้ใช้ยาวขึ้น",
      "รหัสผ่านไม่ซ้ำแต่ละบริการ"
    ],
    "explanation_th": "A. ผิด: ยังมีความเสี่ยงข้ามบริการ\nB. ผิด: ยังใช้ซ้ำ\nC. ผิด: ไม่แก้รหัสผ่านซ้ำ\nD. ถูก: รหัสรั่วจากที่หนึ่งใช้กับอีกที่ไม่ได้ง่าย",
    "explanation_detail": {
      "correct": {
        "en": "Using unique passwords for each service ensures credentials stolen from one site cannot unlock others.",
        "th": "รหัสรั่วจากที่หนึ่งใช้กับอีกที่ไม่ได้ง่าย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reusing one password across services still exposes other accounts whenever any service is breached, even if rotated monthly.",
          "text_th": "ยังมีความเสี่ยงข้ามบริการ"
        },
        {
          "letter": "B",
          "text_en": "Using the same complex password everywhere allows attackers with one leaked credential pair to access other accounts.",
          "text_th": "ยังใช้ซ้ำ"
        },
        {
          "letter": "C",
          "text_en": "Longer usernames do not stop leaked password reuse across sites.",
          "text_th": "ไม่แก้รหัสผ่านซ้ำ"
        }
      ],
      "exam_tip": {
        "en": "Unique passwords per service directly counter credential stuffing.",
        "th": "Unique สำคัญกว่าการเปลี่ยนรหัสซ้ำ"
      }
    },
    "vocabulary": [
      {
        "en": "reuse",
        "th": "ใช้ซ้ำ"
      }
    ]
  },
  {
    "id": 1823,
    "dom": 2,
    "difficulty": "medium",
    "question": "A team reports that 99% of access reviews were completed, but sampling finds many terminated accounts still active. Which additional measure best tests control effectiveness?",
    "options": [
      "Percentage of staff attending review meetings",
      "Number of review reminders sent",
      "Percentage of terminated accounts disabled within policy time",
      "Number of review forms submitted"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Meeting attendance measures participation rather than whether terminated accounts are actually disabled.\nB. Incorrect: Counting reminders measures administrative effort rather than control results.\nC. Correct: Measuring the percentage of terminated accounts disabled within policy time directly verifies control effectiveness.\nD. Incorrect: Counting submitted review forms shows paperwork completion, not effective account revocation.",
    "short_explanation_en": "Measuring the percentage of terminated accounts disabled within policy time directly verifies control effectiveness.",
    "question_th": "ทีมรายงานว่าทบทวนสิทธิ์ครบ 99% แต่สุ่มพบหลายบัญชีพนักงานออกยังใช้งานได้ ตัววัดเพิ่มเติมใดทดสอบประสิทธิผลการควบคุมดีที่สุด",
    "options_th": [
      "ร้อยละผู้เข้าประชุม",
      "จำนวนข้อความเตือน",
      "ร้อยละบัญชีพนักงานออกที่ปิดภายในเวลาตามนโยบาย",
      "จำนวนแบบทบทวนที่ส่ง"
    ],
    "explanation_th": "A. ผิด: วัดการเข้าร่วม\nB. ผิด: วัดกิจกรรมสนับสนุน\nC. ถูก: วัดผลการยกเลิกสิทธิ์โดยตรง\nD. ผิด: วัดกิจกรรม",
    "explanation_detail": {
      "correct": {
        "en": "Measuring the percentage of terminated accounts disabled within policy time directly verifies control effectiveness.",
        "th": "วัดผลการยกเลิกสิทธิ์โดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Meeting attendance measures participation rather than whether terminated accounts are actually disabled.",
          "text_th": "วัดการเข้าร่วม"
        },
        {
          "letter": "B",
          "text_en": "Counting reminders measures administrative effort rather than control results.",
          "text_th": "วัดกิจกรรมสนับสนุน"
        },
        {
          "letter": "D",
          "text_en": "Counting submitted review forms shows paperwork completion, not effective account revocation.",
          "text_th": "วัดกิจกรรม"
        }
      ],
      "exam_tip": {
        "en": "True control effectiveness is proven by outcome evidence (disabled accounts), not form completion.",
        "th": "หลักฐานผลจริงเหนือ completion"
      }
    },
    "vocabulary": [
      {
        "en": "sampling",
        "th": "การสุ่มตรวจ"
      }
    ]
  },
  {
    "id": 1779,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which tool is most suitable for viewing current SOC alerts?",
    "options": [
      "Annual audit report",
      "Monthly scorecard",
      "Risk acceptance form",
      "Operational dashboard"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An annual audit report provides periodic historical findings, not live SOC alert visibility.\nB. Incorrect: A monthly scorecard tracks target performance over time rather than real-time alerts.\nC. Incorrect: A risk acceptance form documents governance approval of residual risk, not active alerts.\nD. Correct: An operational dashboard displays near-real-time SOC alerts and current operational status.",
    "short_explanation_en": "An operational dashboard displays near-real-time SOC alerts and current operational status.",
    "question_th": "เครื่องมือใดเหมาะกับการดูการแจ้งเตือน SOC ปัจจุบัน",
    "options_th": [
      "รายงานตรวจสอบประจำปี",
      "บัตรคะแนนรายเดือน",
      "แบบยอมรับความเสี่ยง",
      "แดชบอร์ดปฏิบัติการ"
    ],
    "explanation_th": "A. ผิด: ไม่เน้นสถานะสด\nB. ผิด: เน้นผลเทียบเป้าหมาย\nC. ผิด: ใช้อนุมัติความเสี่ยง\nD. ถูก: แสดงสถานะปัจจุบัน",
    "explanation_detail": {
      "correct": {
        "en": "An operational dashboard displays near-real-time SOC alerts and current operational status.",
        "th": "แสดงสถานะปัจจุบัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An annual audit report provides periodic historical findings, not live SOC alert visibility.",
          "text_th": "ไม่เน้นสถานะสด"
        },
        {
          "letter": "B",
          "text_en": "A monthly scorecard tracks target performance over time rather than real-time alerts.",
          "text_th": "เน้นผลเทียบเป้าหมาย"
        },
        {
          "letter": "C",
          "text_en": "A risk acceptance form documents governance approval of residual risk, not active alerts.",
          "text_th": "ใช้อนุมัติความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Live, current operational status belongs on an operational dashboard.",
        "th": "Live = Dashboard"
      }
    },
    "vocabulary": [
      {
        "en": "current",
        "th": "ปัจจุบัน"
      }
    ]
  },
  {
    "id": 1465,
    "dom": 2,
    "question": "A supplier outage risk has been assessed and assigned an owner. The owner approves mitigation with a due date. What should the analyst do NEXT to keep the risk register useful?",
    "options": [
      "Close the entry because a treatment has been approved",
      "Record the treatment, due date, and status, then schedule follow-up",
      "Replace the risk description with the supplier’s contract number",
      "Lower the recorded impact before any mitigation is implemented"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The register should track the decision through implementation and later reassessment of remaining risk.\n\nA: Approval is not evidence that mitigation has been implemented or has worked.\nC: A contract reference can be added but should not remove the description needed to understand the risk.\nD: Planned treatment alone does not demonstrate that current impact has decreased.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "The register should track the decision through implementation and later reassessment of remaining risk.",
    "question_th": "ความเสี่ยงคู่ค้าหยุดบริการได้รับการประเมินและมอบหมายเจ้าของแล้ว เจ้าของอนุมัติการลดความเสี่ยงพร้อมวันครบกำหนด นักวิเคราะห์ควรทำอะไรต่อไปเพื่อให้ Risk register ใช้งานได้จริง?",
    "options_th": [
      "ปิดรายการเพราะอนุมัติแนวทางจัดการแล้ว",
      "บันทึกแนวทางจัดการ วันครบกำหนด และสถานะ แล้วนัดติดตามผล",
      "แทนคำอธิบายความเสี่ยงด้วยเลขสัญญาคู่ค้า",
      "ลดผลกระทบที่บันทึกก่อนดำเนินมาตรการ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ทะเบียนควรติดตามการตัดสินใจจนดำเนินการและประเมินความเสี่ยงคงเหลือภายหลัง\n\nA: การอนุมัติไม่ใช่หลักฐานว่าดำเนินมาตรการแล้วหรือได้ผล\nC: เพิ่มเลขสัญญาอ้างอิงได้แต่ไม่ควรลบคำอธิบายที่ใช้เข้าใจความเสี่ยง\nD: แผนจัดการเพียงอย่างเดียวไม่ได้ยืนยันว่าผลกระทบปัจจุบันลดลง\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "The register should track the decision through implementation and later reassessment of remaining risk.",
        "th": "ทะเบียนควรติดตามการตัดสินใจจนดำเนินการและประเมินความเสี่ยงคงเหลือภายหลัง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Approval is not evidence that mitigation has been implemented or has worked.",
          "text_th": "การอนุมัติไม่ใช่หลักฐานว่าดำเนินมาตรการแล้วหรือได้ผล"
        },
        {
          "letter": "C",
          "text_en": "A contract reference can be added but should not remove the description needed to understand the risk.",
          "text_th": "เพิ่มเลขสัญญาอ้างอิงได้แต่ไม่ควรลบคำอธิบายที่ใช้เข้าใจความเสี่ยง"
        },
        {
          "letter": "D",
          "text_en": "Planned treatment alone does not demonstrate that current impact has decreased.",
          "text_th": "แผนจัดการเพียงอย่างเดียวไม่ได้ยืนยันว่าผลกระทบปัจจุบันลดลง"
        }
      ],
      "exam_tip": {
        "en": "A risk register tracks ownership, treatment, status, and review; it is not a one-time list.",
        "th": "Risk register ติดตามเจ้าของ การจัดการ สถานะ และการทบทวน ไม่ใช่รายการที่ทำครั้งเดียว"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1879,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A team detects malware at 10:00 and isolates the affected host at 10:15. Its containment metric starts at detection. What is the containment time?",
    "options": [
      "15 minutes",
      "25 minutes",
      "10 minutes",
      "60 minutes"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Measuring from detection (10:00) to host isolation (10:15) gives a containment time of 15 minutes.\nB. Incorrect: 25 minutes does not match 10:15 minus 10:00.\nC. Incorrect: 10 minutes understates the 15-minute elapsed interval.\nD. Incorrect: 60 minutes overstates the elapsed time from 10:00 to 10:15.",
    "short_explanation_en": "Measuring from detection (10:00) to host isolation (10:15) gives a containment time of 15 minutes.",
    "question_th": "ทีมตรวจพบมัลแวร์ 10:00 แยกเครื่อง 10:15 นิยามเริ่มวัดเมื่อพบเหตุ ใช้เวลาควบคุมเท่าไร",
    "options_th": [
      "15 นาที",
      "25 นาที",
      "10 นาที",
      "60 นาที"
    ],
    "explanation_th": "A. ถูก: ผลต่างตามนิยาม\nB. ผิด: ผลต่างไม่ถูก\nC. ผิด: ผลต่างไม่ถูก\nD. ผิด: ผลต่างไม่ถูก",
    "explanation_detail": {
      "correct": {
        "en": "Measuring from detection (10:00) to host isolation (10:15) gives a containment time of 15 minutes.",
        "th": "ผลต่างตามนิยาม"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "25 minutes does not match 10:15 minus 10:00.",
          "text_th": "ผลต่างไม่ถูก"
        },
        {
          "letter": "C",
          "text_en": "10 minutes understates the 15-minute elapsed interval.",
          "text_th": "ผลต่างไม่ถูก"
        },
        {
          "letter": "D",
          "text_en": "60 minutes overstates the elapsed time from 10:00 to 10:15.",
          "text_th": "ผลต่างไม่ถูก"
        }
      ],
      "exam_tip": {
        "en": "Compute containment time strictly from the defined start event (detection) to isolation.",
        "th": "จับคำว่า isolates แล้วเชื่อมกับหลักการ: ผลต่างตามนิยาม"
      }
    },
    "vocabulary": [
      {
        "en": "isolates",
        "th": "แยกเครื่อง"
      }
    ]
  },
  {
    "id": 1831,
    "dom": 2,
    "difficulty": "easy",
    "question": "A company assigns cybersecurity responsibilities to senior leaders and approves a risk policy. Which CSF 2.0 function is most directly involved?",
    "options": [
      "Detect",
      "Protect",
      "Govern",
      "Recover"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Detect covers identifying anomalies and security incidents.\nB. Incorrect: Protect focuses on implementing safeguards rather than assigning executive governance roles.\nC. Correct: Govern (NIST CSF 2.0) encompasses establishing cybersecurity roles, accountability, and risk policies.\nD. Incorrect: Recover focuses on restoring operations after an incident.",
    "short_explanation_en": "Govern (NIST CSF 2.0) encompasses establishing cybersecurity roles, accountability, and risk policies.",
    "question_th": "บริษัทกำหนดความรับผิดชอบด้านไซเบอร์แก่ผู้บริหารและอนุมัตินโยบายความเสี่ยง เป็นฟังก์ชันใด",
    "options_th": [
      "ตรวจจับ",
      "ป้องกัน",
      "กำกับดูแล",
      "กู้คืน"
    ],
    "explanation_th": "A. ผิด: เน้นค้นหาเหตุ\nB. ผิด: เน้นมาตรการป้องกัน\nC. ถูก: กำหนดนโยบายและความรับผิดชอบ\nD. ผิด: เน้นฟื้นฟู",
    "explanation_detail": {
      "correct": {
        "en": "Govern (NIST CSF 2.0) encompasses establishing cybersecurity roles, accountability, and risk policies.",
        "th": "กำหนดนโยบายและความรับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Detect covers identifying anomalies and security incidents.",
          "text_th": "เน้นค้นหาเหตุ"
        },
        {
          "letter": "B",
          "text_en": "Protect focuses on implementing safeguards rather than assigning executive governance roles.",
          "text_th": "เน้นมาตรการป้องกัน"
        },
        {
          "letter": "D",
          "text_en": "Recover focuses on restoring operations after an incident.",
          "text_th": "เน้นฟื้นฟู"
        }
      ],
      "exam_tip": {
        "en": "Assigning leadership accountability and approving policy belongs to NIST CSF 2.0 Govern.",
        "th": "Policy และ accountability คือ Govern"
      }
    },
    "vocabulary": [
      {
        "en": "assign",
        "th": "มอบหมาย"
      }
    ]
  },
  {
    "id": 1776,
    "dom": 2,
    "difficulty": "medium",
    "question": "An alert is detected at 10:00 and acknowledged at 10:12. What is the acknowledgment time?",
    "options": [
      "10 minutes",
      "60 minutes",
      "22 minutes",
      "12 minutes"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: 10 minutes does not equal the difference between 10:00 and 10:12.\nB. Incorrect: 60 minutes overstates the elapsed time between 10:00 and 10:12.\nC. Incorrect: 22 minutes does not match 10:12 minus 10:00.\nD. Correct: Acknowledgment time from 10:00 to 10:12 is exactly 12 minutes.",
    "short_explanation_en": "Acknowledgment time from 10:00 to 10:12 is exactly 12 minutes.",
    "question_th": "ตรวจพบการแจ้งเตือน 10:00 และรับทราบ 10:12 ใช้เวลารับทราบเท่าไร",
    "options_th": [
      "10 นาที",
      "60 นาที",
      "22 นาที",
      "12 นาที"
    ],
    "explanation_th": "A. ผิด: ไม่ตรงผลต่าง\nB. ผิด: ไม่ตรงผลต่าง\nC. ผิด: ไม่ตรงผลต่าง\nD. ถูก: ผลต่างของสองเวลา",
    "explanation_detail": {
      "correct": {
        "en": "Acknowledgment time from 10:00 to 10:12 is exactly 12 minutes.",
        "th": "ผลต่างของสองเวลา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "10 minutes does not equal the difference between 10:00 and 10:12.",
          "text_th": "ไม่ตรงผลต่าง"
        },
        {
          "letter": "B",
          "text_en": "60 minutes overstates the elapsed time between 10:00 and 10:12.",
          "text_th": "ไม่ตรงผลต่าง"
        },
        {
          "letter": "C",
          "text_en": "22 minutes does not match 10:12 minus 10:00.",
          "text_th": "ไม่ตรงผลต่าง"
        }
      ],
      "exam_tip": {
        "en": "Measure acknowledgment time strictly from alert detection to analyst acknowledgment.",
        "th": "แยก acknowledge จาก contain"
      }
    },
    "vocabulary": [
      {
        "en": "acknowledged",
        "th": "รับทราบ"
      }
    ]
  },
  {
    "id": 1466,
    "dom": 2,
    "question": "A board sets technology risk expectations; managers implement processes and report results. The organization wants a framework covering both enterprise technology governance and management. Which is MOST directly aligned?",
    "options": [
      "NIST SP 800-30",
      "ISO/IEC 27001",
      "COBIT",
      "NIST SP 800-34"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. COBIT addresses governance and management of enterprise information and technology, matching both roles in the scenario.\n\nA: Risk assessment guidance is narrower than enterprise technology governance and management.\nB: An ISMS standard is useful for information security but is not the most direct match for this broader enterprise technology framework request.\nD: Contingency planning guidance covers a narrower resilience concern.\n\nDomain 2, Objective 2.1.",
    "short_explanation_en": "COBIT addresses governance and management of enterprise information and technology, matching both roles in the scenario.",
    "question_th": "คณะกรรมการกำหนดความคาดหวังด้านความเสี่ยงเทคโนโลยี ผู้จัดการนำกระบวนการไปใช้และรายงานผล องค์กรต้องการกรอบที่ครอบคลุมทั้งการกำกับดูแลและการบริหารเทคโนโลยีองค์กร ข้อใดตรงที่สุด?",
    "options_th": [
      "NIST SP 800-30",
      "ISO/IEC 27001",
      "COBIT",
      "NIST SP 800-34"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: COBIT ครอบคลุมการกำกับดูแลและการบริหารสารสนเทศและเทคโนโลยีองค์กร ตรงกับทั้งสองบทบาทในโจทย์\n\nA: แนวทางประเมินความเสี่ยงมีขอบเขตแคบกว่าการกำกับดูแลและบริหารเทคโนโลยีองค์กร\nB: มาตรฐาน ISMS มีประโยชน์ด้านความปลอดภัยสารสนเทศ แต่ไม่ตรงที่สุดกับคำขอกรอบเทคโนโลยีองค์กรที่กว้างกว่านี้\nD: แนวทางวางแผนฉุกเฉินครอบคลุมด้านความพร้อมต่อการหยุดชะงักที่แคบกว่า\n\nDomain 2, Objective 2.1.",
    "explanation_detail": {
      "correct": {
        "en": "COBIT addresses governance and management of enterprise information and technology, matching both roles in the scenario.",
        "th": "COBIT ครอบคลุมการกำกับดูแลและการบริหารสารสนเทศและเทคโนโลยีองค์กร ตรงกับทั้งสองบทบาทในโจทย์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Risk assessment guidance is narrower than enterprise technology governance and management.",
          "text_th": "แนวทางประเมินความเสี่ยงมีขอบเขตแคบกว่าการกำกับดูแลและบริหารเทคโนโลยีองค์กร"
        },
        {
          "letter": "B",
          "text_en": "An ISMS standard is useful for information security but is not the most direct match for this broader enterprise technology framework request.",
          "text_th": "มาตรฐาน ISMS มีประโยชน์ด้านความปลอดภัยสารสนเทศ แต่ไม่ตรงที่สุดกับคำขอกรอบเทคโนโลยีองค์กรที่กว้างกว่านี้"
        },
        {
          "letter": "D",
          "text_en": "Contingency planning guidance covers a narrower resilience concern.",
          "text_th": "แนวทางวางแผนฉุกเฉินครอบคลุมด้านความพร้อมต่อการหยุดชะงักที่แคบกว่า"
        }
      ],
      "exam_tip": {
        "en": "Match the requested scope to the framework’s purpose, not just its familiarity.",
        "th": "จับคู่ขอบเขตที่ต้องการกับจุดประสงค์ของกรอบ ไม่เลือกเพียงเพราะชื่อคุ้นเคย"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1869,
    "dom": 2,
    "difficulty": "easy",
    "question": "A SOC tracks the average time from an incident starting to its discovery. Which metric is this?",
    "options": [
      "MTTD",
      "MTTR",
      "MTBF",
      "MTTC"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Mean Time to Detect (MTTD) measures the average time from when an incident starts until it is discovered.\nB. Incorrect: MTTR measures average time to respond, remediate, or recover after detection.\nC. Incorrect: MTBF measures average operating time between system failures.\nD. Incorrect: MTTC measures average time to contain an incident.",
    "short_explanation_en": "Mean Time to Detect (MTTD) measures the average time from when an incident starts until it is discovered.",
    "question_th": "SOC ติดตามเวลาเฉลี่ยตั้งแต่เหตุเริ่มจนค้นพบ เป็นตัวชี้วัดใด",
    "options_th": [
      "เวลาเฉลี่ยตรวจพบ",
      "เวลาเฉลี่ยตอบสนองหรือกู้คืน",
      "เวลาเฉลี่ยระหว่างความขัดข้อง",
      "เวลาเฉลี่ยควบคุมเหตุ"
    ],
    "explanation_th": "A. ถูก: ตรงจุดเริ่มและจุดสิ้นสุด\nB. ผิด: ไม่ได้ระบุการตรวจพบเป็นจุดสิ้นสุด\nC. ผิด: วัดความถี่ความขัดข้อง\nD. ผิด: สิ้นสุดเมื่อควบคุมได้",
    "explanation_detail": {
      "correct": {
        "en": "Mean Time to Detect (MTTD) measures the average time from when an incident starts until it is discovered.",
        "th": "ตรงจุดเริ่มและจุดสิ้นสุด"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "MTTR measures average time to respond, remediate, or recover after detection.",
          "text_th": "ไม่ได้ระบุการตรวจพบเป็นจุดสิ้นสุด"
        },
        {
          "letter": "C",
          "text_en": "MTBF measures average operating time between system failures.",
          "text_th": "วัดความถี่ความขัดข้อง"
        },
        {
          "letter": "D",
          "text_en": "MTTC measures average time to contain an incident.",
          "text_th": "สิ้นสุดเมื่อควบคุมได้"
        }
      ],
      "exam_tip": {
        "en": "Average time from incident start to discovery is MTTD.",
        "th": "จับคำว่า discovery แล้วเชื่อมกับหลักการ: ตรงจุดเริ่มและจุดสิ้นสุด"
      }
    },
    "vocabulary": [
      {
        "en": "discovery",
        "th": "การค้นพบ"
      }
    ]
  },
  {
    "id": 1824,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Three departments maintain conflicting copies of compliance evidence. What improvement best supports consistent governance?",
    "options": [
      "Create more local copies",
      "Collect only verbal confirmations",
      "Delete all historical evidence",
      "Use a shared controlled evidence repository with ownership"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Creating more local copies increases fragmentation and version conflicts.\nB. Incorrect: Verbal confirmations lack reliable, auditable compliance evidence.\nC. Incorrect: Deleting historical evidence destroys audit trails and governance accountability.\nD. Correct: A shared, controlled evidence repository with clear ownership prevents conflicting versions and supports consistent governance.",
    "short_explanation_en": "A shared, controlled evidence repository with clear ownership prevents conflicting versions and supports consistent governance.",
    "question_th": "สามแผนกเก็บหลักฐานการปฏิบัติตามข้อกำหนดคนละชุดที่ขัดกัน ควรปรับปรุงอะไร",
    "options_th": [
      "สร้างสำเนาแยกเพิ่ม",
      "เก็บเพียงคำยืนยันปากเปล่า",
      "ลบหลักฐานย้อนหลังทั้งหมด",
      "ใช้คลังหลักฐานร่วมที่ควบคุมและมีเจ้าของ"
    ],
    "explanation_th": "A. ผิด: เพิ่มความไม่สอดคล้อง\nB. ผิด: หลักฐานตรวจสอบได้จำกัด\nC. ผิด: เสียความสามารถตรวจสอบ\nD. ถูก: ลดความขัดแย้งและติดตามได้",
    "explanation_detail": {
      "correct": {
        "en": "A shared, controlled evidence repository with clear ownership prevents conflicting versions and supports consistent governance.",
        "th": "ลดความขัดแย้งและติดตามได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Creating more local copies increases fragmentation and version conflicts.",
          "text_th": "เพิ่มความไม่สอดคล้อง"
        },
        {
          "letter": "B",
          "text_en": "Verbal confirmations lack reliable, auditable compliance evidence.",
          "text_th": "หลักฐานตรวจสอบได้จำกัด"
        },
        {
          "letter": "C",
          "text_en": "Deleting historical evidence destroys audit trails and governance accountability.",
          "text_th": "เสียความสามารถตรวจสอบ"
        }
      ],
      "exam_tip": {
        "en": "Effective GRC relies on authoritative, controlled evidence with clear ownership.",
        "th": "GRC ต้องมีหลักฐานและเจ้าของ"
      }
    },
    "vocabulary": [
      {
        "en": "repository",
        "th": "คลังจัดเก็บ"
      }
    ]
  },
  {
    "id": 1882,
    "dom": 2,
    "difficulty": "medium",
    "question": "A company passes a compliance audit but discovers an unaddressed threat outside the audit scope. What should it do?",
    "options": [
      "Declare the threat accepted automatically",
      "Ignore it until the next audit",
      "Remove it from the register",
      "Assess and treat the threat through risk management"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Automatically accepting an unassessed threat violates risk governance and approval requirements.\nB. Incorrect: Ignoring the threat until the next audit leaves the organization exposed.\nC. Incorrect: Removing the threat from the register conceals known risk.\nD. Correct: Passing a compliance audit does not guarantee security; out-of-scope threats must still be assessed and treated via risk management.",
    "short_explanation_en": "Passing a compliance audit does not guarantee security; out-of-scope threats must still be assessed and treated via risk management.",
    "question_th": "บริษัทผ่านการตรวจ compliance แต่พบภัยที่ยังไม่ได้จัดการนอกขอบเขตตรวจ ควรทำอย่างไร",
    "options_th": [
      "ประกาศยอมรับอัตโนมัติ",
      "ละเลยจนถึงรอบตรวจถัดไป",
      "ลบจากทะเบียน",
      "ประเมินและจัดการภัยผ่านการบริหารความเสี่ยง"
    ],
    "explanation_th": "A. ผิด: ขาดการประเมินและอนุมัติ\nB. ผิด: ปล่อยความเสี่ยง\nC. ผิด: ลดความโปร่งใส\nD. ถูก: การผ่านตรวจไม่ครอบคลุมทุกภัย",
    "explanation_detail": {
      "correct": {
        "en": "Passing a compliance audit does not guarantee security; out-of-scope threats must still be assessed and treated via risk management.",
        "th": "การผ่านตรวจไม่ครอบคลุมทุกภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Automatically accepting an unassessed threat violates risk governance and approval requirements.",
          "text_th": "ขาดการประเมินและอนุมัติ"
        },
        {
          "letter": "B",
          "text_en": "Ignoring the threat until the next audit leaves the organization exposed.",
          "text_th": "ปล่อยความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "Removing the threat from the register conceals known risk.",
          "text_th": "ลดความโปร่งใส"
        }
      ],
      "exam_tip": {
        "en": "Compliance is not complete security—always assess and treat threats found outside audit scope.",
        "th": "จับคำว่า outside the audit scope แล้วเชื่อมกับหลักการ: การผ่านตรวจไม่ครอบคลุมทุกภัย"
      }
    },
    "vocabulary": [
      {
        "en": "outside the audit scope",
        "th": "นอกขอบเขตตรวจ"
      }
    ]
  },
  {
    "id": 1467,
    "dom": 2,
    "question": "Two network providers use the same cable duct into the office. A construction cut disconnects both links. Which change would BEST address this specific continuity weakness?",
    "options": [
      "Enable automatic switching between the existing two links",
      "Negotiate a higher contractual availability commitment from each provider",
      "Install an additional router on the same incoming links",
      "Verify and test an alternate link using an independent physical route"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Independent routing addresses the common-cause failure demonstrated by the shared duct.\n\nA: Automatic switching cannot restore connectivity when both routes are cut in the same duct.\nB: A stronger contract may support remedies but does not itself remove the shared physical route.\nC: A spare router does not restore links cut in the common duct.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "Independent routing addresses the common-cause failure demonstrated by the shared duct.",
    "question_th": "ผู้ให้บริการเครือข่ายสองรายใช้ท่อสายเดียวกันเข้าสำนักงาน งานก่อสร้างตัดสายจนทั้งสองลิงก์ใช้ไม่ได้ การเปลี่ยนใดแก้จุดอ่อนความต่อเนื่องนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "เปิดสลับอัตโนมัติระหว่างสองลิงก์เดิม",
      "เจรจาข้อผูกพันความพร้อมให้บริการที่สูงขึ้นกับผู้ให้บริการแต่ละราย",
      "เพิ่มเราเตอร์บนลิงก์ขาเข้าเดิม",
      "ตรวจยืนยันและทดสอบลิงก์สำรองที่ใช้เส้นทางกายภาพอิสระ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: เส้นทางอิสระแก้การเสียหายจากสาเหตุร่วมที่ท่อเดียวแสดงให้เห็น\n\nA: การสลับอัตโนมัติไม่คืนการเชื่อมต่อเมื่อทั้งสองเส้นทางถูกตัดในท่อเดียวกัน\nB: สัญญาที่เข้มขึ้นอาจช่วยเรื่องการเยียวยา แต่ไม่ขจัดเส้นทางกายภาพร่วมด้วยตัวมันเอง\nC: เราเตอร์สำรองไม่ทำให้ลิงก์ที่ถูกตัดในท่อร่วมกลับมา\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "Independent routing addresses the common-cause failure demonstrated by the shared duct.",
        "th": "เส้นทางอิสระแก้การเสียหายจากสาเหตุร่วมที่ท่อเดียวแสดงให้เห็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Automatic switching cannot restore connectivity when both routes are cut in the same duct.",
          "text_th": "การสลับอัตโนมัติไม่คืนการเชื่อมต่อเมื่อทั้งสองเส้นทางถูกตัดในท่อเดียวกัน"
        },
        {
          "letter": "B",
          "text_en": "A stronger contract may support remedies but does not itself remove the shared physical route.",
          "text_th": "สัญญาที่เข้มขึ้นอาจช่วยเรื่องการเยียวยา แต่ไม่ขจัดเส้นทางกายภาพร่วมด้วยตัวมันเอง"
        },
        {
          "letter": "C",
          "text_en": "A spare router does not restore links cut in the common duct.",
          "text_th": "เราเตอร์สำรองไม่ทำให้ลิงก์ที่ถูกตัดในท่อร่วมกลับมา"
        }
      ],
      "exam_tip": {
        "en": "Two suppliers do not provide independent resilience if they share a critical dependency.",
        "th": "คู่ค้าสองรายไม่ได้ให้ความทนทานอิสระหากยังพึ่งพาจุดสำคัญร่วมกัน"
      }
    },
    "difficulty": "hard"
  },
  {
    "id": 1781,
    "dom": 2,
    "difficulty": "easy",
    "question": "Which metric best signals increasing exposure to ransomware?",
    "options": [
      "Percentage of critical systems with overdue patches",
      "Number of reports published",
      "Number of analysts hired",
      "Number of training sessions"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A high percentage of critical systems with overdue patches directly signals heightened ransomware exposure (KRI).\nB. Incorrect: The number of published reports measures administrative output, not ransomware risk exposure.\nC. Incorrect: The number of analysts hired measures staffing resources rather than system vulnerability exposure.\nD. Incorrect: The number of training sessions measures activity volume rather than direct exposure.",
    "short_explanation_en": "A high percentage of critical systems with overdue patches directly signals heightened ransomware exposure (KRI).",
    "question_th": "ตัวชี้วัดใดบ่งชี้ความเสี่ยงต่อ ransomware ที่เพิ่มขึ้น",
    "options_th": [
      "ร้อยละระบบสำคัญที่แพตช์เกินกำหนด",
      "จำนวนรายงาน",
      "จำนวนเจ้าหน้าที่ใหม่",
      "จำนวนการอบรม"
    ],
    "explanation_th": "A. ถูก: สะท้อนการเปิดรับความเสี่ยง\nB. ผิด: วัดผลผลิต\nC. ผิด: วัดทรัพยากร\nD. ผิด: วัดกิจกรรม",
    "explanation_detail": {
      "correct": {
        "en": "A high percentage of critical systems with overdue patches directly signals heightened ransomware exposure (KRI).",
        "th": "สะท้อนการเปิดรับความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The number of published reports measures administrative output, not ransomware risk exposure.",
          "text_th": "วัดผลผลิต"
        },
        {
          "letter": "C",
          "text_en": "The number of analysts hired measures staffing resources rather than system vulnerability exposure.",
          "text_th": "วัดทรัพยากร"
        },
        {
          "letter": "D",
          "text_en": "The number of training sessions measures activity volume rather than direct exposure.",
          "text_th": "วัดกิจกรรม"
        }
      ],
      "exam_tip": {
        "en": "Key Risk Indicators (KRIs) highlight rising exposure before an incident strikes.",
        "th": "KRI เน้นสัญญาณความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "exposure",
        "th": "การเปิดรับความเสี่ยง"
      }
    ]
  },
  {
    "id": 1777,
    "dom": 2,
    "difficulty": "medium",
    "question": "A team defines recovery time as detection to service restoration. Detection is at 08:20 and restoration at 10:00. What is the recovery time?",
    "options": [
      "100 minutes",
      "120 minutes",
      "20 minutes",
      "80 minutes"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: From 08:20 to 10:00 is 1 hour and 40 minutes, which equals 100 minutes.\nB. Incorrect: 120 minutes equals 2 full hours, exceeding the 08:20-to-10:00 interval.\nC. Incorrect: 20 minutes is only a small fraction of the elapsed interval.\nD. Incorrect: 80 minutes undercounts the interval between 08:20 and 10:00.",
    "short_explanation_en": "From 08:20 to 10:00 is 1 hour and 40 minutes, which equals 100 minutes.",
    "question_th": "ทีมกำหนดเวลากู้คืนจากตรวจพบจนบริการกลับมา ตรวจพบ 08:20 กู้คืน 10:00 ใช้เวลาเท่าไร",
    "options_th": [
      "100 นาที",
      "120 นาที",
      "20 นาที",
      "80 นาที"
    ],
    "explanation_th": "A. ถูก: ผลต่างหนึ่งชั่วโมงสี่สิบนาที\nB. ผิด: นับเกินช่วงที่กำหนด\nC. ผิด: ไม่ใช่ช่วงกู้คืน\nD. ผิด: ผลต่างไม่ถูกต้อง",
    "explanation_detail": {
      "correct": {
        "en": "From 08:20 to 10:00 is 1 hour and 40 minutes, which equals 100 minutes.",
        "th": "ผลต่างหนึ่งชั่วโมงสี่สิบนาที"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "120 minutes equals 2 full hours, exceeding the 08:20-to-10:00 interval.",
          "text_th": "นับเกินช่วงที่กำหนด"
        },
        {
          "letter": "C",
          "text_en": "20 minutes is only a small fraction of the elapsed interval.",
          "text_th": "ไม่ใช่ช่วงกู้คืน"
        },
        {
          "letter": "D",
          "text_en": "80 minutes undercounts the interval between 08:20 and 10:00.",
          "text_th": "ผลต่างไม่ถูกต้อง"
        }
      ],
      "exam_tip": {
        "en": "Follow the exact start and end events defined for MTTR in the question.",
        "th": "อ่านนิยาม MTTR ในโจทย์"
      }
    },
    "vocabulary": [
      {
        "en": "restoration",
        "th": "การกู้คืน"
      }
    ]
  },
  {
    "id": 1833,
    "dom": 2,
    "difficulty": "easy",
    "question": "A backup job reports success every night. The manager wants proof that files can be recovered. What should the team do?",
    "options": [
      "Perform a restore test",
      "Increase backup frequency",
      "Review backup schedule",
      "Review storage capacity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Performing a restore test directly proves that backed-up files can be recovered intact.\nB. Incorrect: Increasing backup frequency creates more copies without proving any copy can be restored.\nC. Incorrect: Reviewing the backup schedule checks timing only, not file recoverability.\nD. Incorrect: Checking storage capacity confirms space availability, not backup integrity.",
    "short_explanation_en": "Performing a restore test directly proves that backed-up files can be recovered intact.",
    "question_th": "งานสำรองข้อมูลรายงานสำเร็จทุกคืน ผู้จัดการต้องการหลักฐานว่ากู้ไฟล์ได้ ทีมควรทำอะไร",
    "options_th": [
      "ทดสอบกู้คืน",
      "เพิ่มความถี่สำรอง",
      "ตรวจตารางสำรอง",
      "ตรวจความจุ"
    ],
    "explanation_th": "A. ถูก: ยืนยันการกู้ข้อมูลจริง\nB. ผิด: ไม่พิสูจน์ว่ากู้ได้\nC. ผิด: ไม่ยืนยันการกู้คืน\nD. ผิด: ไม่พิสูจน์ความสมบูรณ์ในการกู้",
    "explanation_detail": {
      "correct": {
        "en": "Performing a restore test directly proves that backed-up files can be recovered intact.",
        "th": "ยืนยันการกู้ข้อมูลจริง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Increasing backup frequency creates more copies without proving any copy can be restored.",
          "text_th": "ไม่พิสูจน์ว่ากู้ได้"
        },
        {
          "letter": "C",
          "text_en": "Reviewing the backup schedule checks timing only, not file recoverability.",
          "text_th": "ไม่ยืนยันการกู้คืน"
        },
        {
          "letter": "D",
          "text_en": "Checking storage capacity confirms space availability, not backup integrity.",
          "text_th": "ไม่พิสูจน์ความสมบูรณ์ในการกู้"
        }
      ],
      "exam_tip": {
        "en": "Backup completion logs do not prove recoverability—run a restore test.",
        "th": "Backup success ไม่เท่ากับ restore success"
      }
    },
    "vocabulary": [
      {
        "en": "proof",
        "th": "หลักฐาน"
      }
    ]
  },
  {
    "id": 1468,
    "dom": 2,
    "question": "An evacuation leaves customer-service staff unable to enter their office. IT systems remain available. Which documented arrangement would MOST directly help continue customer service?",
    "options": [
      "A BCP with activation authority, contacts, alternate staff and work locations",
      "A server restoration runbook with database recovery commands",
      "An asset inventory listing office equipment serial numbers",
      "An annual audit schedule for customer-service controls"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The problem is operational access and staffing, so the continuity plan needs coordinated people, communication, and location alternatives.\n\nB: The scenario says IT systems remain available; rebuilding them does not resolve displaced staff.\nC: Inventory supports planning but does not itself direct the service continuity response.\nD: A future audit schedule does not provide an immediate operating arrangement.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "The problem is operational access and staffing, so the continuity plan needs coordinated people, communication, and location alternatives.",
    "question_th": "การอพยพทำให้พนักงานบริการลูกค้าเข้าสำนักงานไม่ได้ แต่ระบบ IT ยังใช้ได้ ข้อตกลงที่บันทึกไว้แบบใดช่วยให้บริการลูกค้าต่อได้ตรงที่สุด?",
    "options_th": [
      "BCP ที่ระบุผู้มีอำนาจเปิดใช้ ผู้ติดต่อ บุคลากรและสถานที่ทำงานสำรอง",
      "คู่มือกู้เซิร์ฟเวอร์พร้อมคำสั่งกู้ฐานข้อมูล",
      "ทะเบียนทรัพย์สินที่ระบุเลขเครื่องอุปกรณ์สำนักงาน",
      "ตารางตรวจ Audit ประจำปีของ Controls ฝ่ายบริการลูกค้า"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: ปัญหาคือการเข้าถึงที่ทำงานและบุคลากร แผนจึงต้องประสานคน การสื่อสาร และสถานที่ทางเลือก\n\nB: โจทย์ระบุว่าระบบ IT ยังใช้ได้ การสร้างระบบใหม่ไม่แก้พนักงานเข้าอาคารไม่ได้\nC: ทะเบียนช่วยวางแผนแต่ไม่ได้สั่งการตอบสนองให้บริการต่อด้วยตัวมันเอง\nD: ตาราง Audit ในอนาคตไม่ให้วิธีดำเนินงานทันที\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "The problem is operational access and staffing, so the continuity plan needs coordinated people, communication, and location alternatives.",
        "th": "ปัญหาคือการเข้าถึงที่ทำงานและบุคลากร แผนจึงต้องประสานคน การสื่อสาร และสถานที่ทางเลือก"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The scenario says IT systems remain available; rebuilding them does not resolve displaced staff.",
          "text_th": "โจทย์ระบุว่าระบบ IT ยังใช้ได้ การสร้างระบบใหม่ไม่แก้พนักงานเข้าอาคารไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Inventory supports planning but does not itself direct the service continuity response.",
          "text_th": "ทะเบียนช่วยวางแผนแต่ไม่ได้สั่งการตอบสนองให้บริการต่อด้วยตัวมันเอง"
        },
        {
          "letter": "D",
          "text_en": "A future audit schedule does not provide an immediate operating arrangement.",
          "text_th": "ตาราง Audit ในอนาคตไม่ให้วิธีดำเนินงานทันที"
        }
      ],
      "exam_tip": {
        "en": "Continuity can require people and communication alternatives even when IT is healthy.",
        "th": "ความต่อเนื่องอาจต้องมีคนและช่องทางสื่อสารสำรองแม้ IT ยังปกติ"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1825,
    "dom": 2,
    "difficulty": "medium",
    "question": "An audit finds a high-risk issue with a treatment deadline that has passed. The risk register still shows the issue as open. What is the best governance action?",
    "options": [
      "Mark the issue closed because it was audited",
      "Change the deadline without approval",
      "Follow up with the owner, escalate per policy and update treatment status",
      "Delete the issue from the register"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Completing an audit identifies findings; it does not remediate or close the risk.\nB. Incorrect: Extending a deadline without formal approval bypasses governance accountability.\nC. Correct: Following up with the risk owner, escalating per policy, and updating status enforces governance accountability.\nD. Incorrect: Deleting the issue from the risk register hides unresolved high risk.",
    "short_explanation_en": "Following up with the risk owner, escalating per policy, and updating status enforces governance accountability.",
    "question_th": "การตรวจสอบพบปัญหาความเสี่ยงสูงเลยกำหนดแก้ไข ทะเบียนยังเปิดอยู่ การกำกับดูแลใดเหมาะที่สุด",
    "options_th": [
      "ปิดรายการเพราะตรวจสอบแล้ว",
      "เปลี่ยนกำหนดโดยไม่อนุมัติ",
      "ติดตามเจ้าของ ยกระดับตามนโยบาย และอัปเดตสถานะ",
      "ลบรายการจากทะเบียน"
    ],
    "explanation_th": "A. ผิด: การตรวจไม่เท่ากับแก้ไข\nB. ผิด: ข้ามกระบวนการกำกับ\nC. ถูก: ทำให้มีความรับผิดชอบและติดตามความเสี่ยง\nD. ผิด: ทำให้สูญเสียการติดตาม",
    "explanation_detail": {
      "correct": {
        "en": "Following up with the risk owner, escalating per policy, and updating status enforces governance accountability.",
        "th": "ทำให้มีความรับผิดชอบและติดตามความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Completing an audit identifies findings; it does not remediate or close the risk.",
          "text_th": "การตรวจไม่เท่ากับแก้ไข"
        },
        {
          "letter": "B",
          "text_en": "Extending a deadline without formal approval bypasses governance accountability.",
          "text_th": "ข้ามกระบวนการกำกับ"
        },
        {
          "letter": "D",
          "text_en": "Deleting the issue from the risk register hides unresolved high risk.",
          "text_th": "ทำให้สูญเสียการติดตาม"
        }
      ],
      "exam_tip": {
        "en": "Overdue high-risk items must be followed up, escalated per policy, and accurately tracked.",
        "th": "Overdue ต้อง follow up และ escalate ตาม policy"
      }
    },
    "vocabulary": [
      {
        "en": "escalate",
        "th": "ยกระดับ"
      }
    ]
  },
  {
    "id": 1778,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "Employees avoid reporting mistakes because they fear punishment. What should management promote?",
    "options": [
      "Automatic punishment for every report",
      "Removal of reporting channels",
      "Good-faith reporting culture",
      "Reporting only after confirmed damage"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Automatic punishment increases fear and drives employees to hide security mistakes.\nB. Incorrect: Removing reporting channels prevents the organization from learning about incidents quickly.\nC. Correct: Promoting a good-faith reporting culture encourages prompt escalation without fear of unfair blame.\nD. Incorrect: Waiting until damage is confirmed delays containment and worsens incident impact.",
    "short_explanation_en": "Promoting a good-faith reporting culture encourages prompt escalation without fear of unfair blame.",
    "question_th": "พนักงานไม่รายงานความผิดพลาดเพราะกลัวถูกลงโทษ ผู้บริหารควรส่งเสริมอะไร",
    "options_th": [
      "ลงโทษทุกการรายงาน",
      "ยกเลิกช่องทางรายงาน",
      "วัฒนธรรมรายงานโดยสุจริต",
      "รายงานเมื่อยืนยันความเสียหายเท่านั้น"
    ],
    "explanation_th": "A. ผิด: ยิ่งลดการรายงาน\nB. ผิด: ขัดขวางการแจ้งเหตุ\nC. ถูก: ลดอุปสรรคต่อการรายงาน\nD. ผิด: ทำให้แจ้งเหตุช้า",
    "explanation_detail": {
      "correct": {
        "en": "Promoting a good-faith reporting culture encourages prompt escalation without fear of unfair blame.",
        "th": "ลดอุปสรรคต่อการรายงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Automatic punishment increases fear and drives employees to hide security mistakes.",
          "text_th": "ยิ่งลดการรายงาน"
        },
        {
          "letter": "B",
          "text_en": "Removing reporting channels prevents the organization from learning about incidents quickly.",
          "text_th": "ขัดขวางการแจ้งเหตุ"
        },
        {
          "letter": "D",
          "text_en": "Waiting until damage is confirmed delays containment and worsens incident impact.",
          "text_th": "ทำให้แจ้งเหตุช้า"
        }
      ],
      "exam_tip": {
        "en": "A non-punitive, good-faith reporting culture speeds up incident discovery.",
        "th": "ส่งเสริมการรายงานเร็ว"
      }
    },
    "vocabulary": [
      {
        "en": "good faith",
        "th": "สุจริต"
      }
    ]
  },
  {
    "id": 1870,
    "dom": 2,
    "difficulty": "easy",
    "question": "A manager tracks the percentage of security tasks completed on time. Which metric is this?",
    "options": [
      "KRI",
      "RPO",
      "KPI",
      "KCI"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: KRI monitors risk exposure signals rather than task completion performance.\nB. Incorrect: RPO defines acceptable data loss in disaster recovery.\nC. Correct: KPI measures operational performance against targets such as completing security tasks on time.\nD. Incorrect: KCI measures whether a specific security control functions effectively.",
    "short_explanation_en": "KPI measures operational performance against targets such as completing security tasks on time.",
    "question_th": "ผู้จัดการติดตามร้อยละของงานความปลอดภัยที่เสร็จตรงเวลา เป็นตัวชี้วัดใด",
    "options_th": [
      "ตัวชี้วัดความเสี่ยง",
      "เป้าหมายจุดกู้คืน",
      "ตัวชี้วัดผลงาน",
      "ตัวชี้วัดการควบคุม"
    ],
    "explanation_th": "A. ผิด: ไม่ได้วัดระดับความเสี่ยง\nB. ผิด: เกี่ยวกับข้อมูลสูญหาย\nC. ถูก: วัดผลการทำงานตามเป้าหมาย\nD. ผิด: ไม่ได้ทดสอบประสิทธิผลของมาตรการเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "KPI measures operational performance against targets such as completing security tasks on time.",
        "th": "วัดผลการทำงานตามเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "KRI monitors risk exposure signals rather than task completion performance.",
          "text_th": "ไม่ได้วัดระดับความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "RPO defines acceptable data loss in disaster recovery.",
          "text_th": "เกี่ยวกับข้อมูลสูญหาย"
        },
        {
          "letter": "D",
          "text_en": "KCI measures whether a specific security control functions effectively.",
          "text_th": "ไม่ได้ทดสอบประสิทธิผลของมาตรการเฉพาะ"
        }
      ],
      "exam_tip": {
        "en": "Tracking percentage of tasks completed on time is a KPI.",
        "th": "จับคำว่า completed on time แล้วเชื่อมกับหลักการ: วัดผลการทำงานตามเป้าหมาย"
      }
    },
    "vocabulary": [
      {
        "en": "completed on time",
        "th": "เสร็จตรงเวลา"
      }
    ]
  },
  {
    "id": 1469,
    "dom": 2,
    "question": "An AI service needs its approved model configuration and business dataset to operate. The recovery plan backs up application code only. What addition is REQUIRED to address the stated recovery gap?",
    "options": [
      "More frequent copies of the same application code",
      "Protected, version-matched backups of the configuration and dataset, with restore tests",
      "A screenshot of the AI service’s current dashboard",
      "A list of successful user requests from the previous month"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Recovery must cover the dependent assets needed to operate the service, and restoration should be tested.\n\nA: More copies of code still omit the required configuration and dataset.\nC: A screenshot documents appearance but cannot reconstruct the operating assets.\nD: A request list does not substitute for the model configuration and business dataset.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "Recovery must cover the dependent assets needed to operate the service, and restoration should be tested.",
    "question_th": "บริการ AI ต้องใช้ค่าตั้งโมเดลที่อนุมัติและชุดข้อมูลธุรกิจจึงทำงานได้ แต่แผนกู้คืนสำรองเฉพาะโค้ดแอปพลิเคชัน จำเป็นต้องเพิ่มอะไรเพื่อแก้ช่องว่างกู้คืนที่ระบุ?",
    "options_th": [
      "สำรองโค้ดแอปพลิเคชันเดิมให้ถี่ขึ้น",
      "ข้อมูลสำรองค่าตั้งและชุดข้อมูลที่ป้องกันและจับคู่รุ่นถูกต้อง พร้อมทดสอบกู้คืน",
      "ภาพหน้าจอ Dashboard ปัจจุบันของบริการ AI",
      "รายการคำขอผู้ใช้ที่สำเร็จในเดือนก่อน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การกู้คืนต้องครอบคลุมทรัพย์สินที่บริการพึ่งพาเพื่อทำงาน และควรทดสอบการกู้คืน\n\nA: สำเนาโค้ดที่เพิ่มยังขาดค่าตั้งและชุดข้อมูลที่ต้องใช้\nC: ภาพหน้าจอบันทึกหน้าตาแต่ไม่สร้างทรัพย์สินที่ใช้ทำงานกลับมา\nD: รายการคำขอไม่ทดแทนค่าตั้งโมเดลและชุดข้อมูลธุรกิจ\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "Recovery must cover the dependent assets needed to operate the service, and restoration should be tested.",
        "th": "การกู้คืนต้องครอบคลุมทรัพย์สินที่บริการพึ่งพาเพื่อทำงาน และควรทดสอบการกู้คืน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More copies of code still omit the required configuration and dataset.",
          "text_th": "สำเนาโค้ดที่เพิ่มยังขาดค่าตั้งและชุดข้อมูลที่ต้องใช้"
        },
        {
          "letter": "C",
          "text_en": "A screenshot documents appearance but cannot reconstruct the operating assets.",
          "text_th": "ภาพหน้าจอบันทึกหน้าตาแต่ไม่สร้างทรัพย์สินที่ใช้ทำงานกลับมา"
        },
        {
          "letter": "D",
          "text_en": "A request list does not substitute for the model configuration and business dataset.",
          "text_th": "รายการคำขอไม่ทดแทนค่าตั้งโมเดลและชุดข้อมูลธุรกิจ"
        }
      ],
      "exam_tip": {
        "en": "Back up the service’s required assets and dependencies, not only its application files.",
        "th": "สำรองทรัพย์สินและสิ่งที่บริการต้องพึ่งพา ไม่ใช่เฉพาะไฟล์แอปพลิเคชัน"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1826,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A company changes its patch compliance report to exclude offline laptops. The reported rate rises. What should an analyst do before claiming improvement?",
    "options": [
      "Recalculate both periods using the same scope",
      "Remove the earlier report",
      "Lower the target",
      "Report the increase as improvement"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Recalculating both periods with the same device scope ensures any reported change reflects real performance rather than a scope shift.\nB. Incorrect: Removing the earlier report erases baseline history instead of fixing the comparison.\nC. Incorrect: Lowering the target does not resolve the inconsistent scope.\nD. Incorrect: Reporting the rise as improvement ignores that excluding offline laptops artificially inflated the rate.",
    "short_explanation_en": "Recalculating both periods with the same device scope ensures any reported change reflects real performance rather than a scope shift.",
    "question_th": "บริษัทเปลี่ยนรายงานแพตช์โดยไม่นับโน้ตบุ๊กออฟไลน์ อัตราสูงขึ้น นักวิเคราะห์ควรทำอะไรก่อนอ้างว่าดีขึ้น",
    "options_th": [
      "คำนวณทั้งสองช่วงด้วยขอบเขตเดียวกัน",
      "ลบรายงานก่อนหน้า",
      "ลดเป้าหมาย",
      "รายงานว่าเพิ่มขึ้นคือดีขึ้น"
    ],
    "explanation_th": "A. ถูก: ทำให้เปรียบเทียบได้\nB. ผิด: สูญเสียข้อมูลเปรียบเทียบ\nC. ผิด: ไม่แก้ปัญหาการเปรียบเทียบ\nD. ผิด: ละเลยการเปลี่ยนขอบเขต",
    "explanation_detail": {
      "correct": {
        "en": "Recalculating both periods with the same device scope ensures any reported change reflects real performance rather than a scope shift.",
        "th": "ทำให้เปรียบเทียบได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Removing the earlier report erases baseline history instead of fixing the comparison.",
          "text_th": "สูญเสียข้อมูลเปรียบเทียบ"
        },
        {
          "letter": "C",
          "text_en": "Lowering the target does not resolve the inconsistent scope.",
          "text_th": "ไม่แก้ปัญหาการเปรียบเทียบ"
        },
        {
          "letter": "D",
          "text_en": "Reporting the rise as improvement ignores that excluding offline laptops artificially inflated the rate.",
          "text_th": "ละเลยการเปลี่ยนขอบเขต"
        }
      ],
      "exam_tip": {
        "en": "Whenever measurement scope changes, normalize both periods to the same baseline before claiming improvement.",
        "th": "Scope เปลี่ยนต้องปรับฐาน"
      }
    },
    "vocabulary": [
      {
        "en": "exclude",
        "th": "ไม่นับรวม"
      }
    ]
  },
  {
    "id": 1874,
    "dom": 2,
    "difficulty": "easy",
    "question": "A bank tracks the number of critical risks above its tolerance. Which indicator is most appropriate?",
    "options": [
      "KCI",
      "KRI",
      "KPI",
      "RTO"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: KCI measures control operating effectiveness rather than risks exceeding tolerance.\nB. Correct: KRI (Key Risk Indicator) tracks risk exposure levels such as critical risks exceeding organizational tolerance.\nC. Incorrect: KPI measures operational task performance rather than risk threshold breaches.\nD. Incorrect: RTO is a recovery time target unrelated to enterprise risk tolerance tracking.",
    "short_explanation_en": "KRI (Key Risk Indicator) tracks risk exposure levels such as critical risks exceeding organizational tolerance.",
    "question_th": "ธนาคารติดตามจำนวนความเสี่ยงวิกฤตที่เกินระดับยอมรับ ตัวชี้วัดใดเหมาะสม",
    "options_th": [
      "ตัวชี้วัดการควบคุม",
      "ตัวชี้วัดความเสี่ยง",
      "ตัวชี้วัดผลงาน",
      "เป้าหมายเวลากู้คืน"
    ],
    "explanation_th": "A. ผิด: ไม่ได้ทดสอบมาตรการ\nB. ถูก: สะท้อนระดับความเสี่ยง\nC. ผิด: ไม่ได้เน้นผลการทำงาน\nD. ผิด: ไม่ได้วัดความเสี่ยงรวม",
    "explanation_detail": {
      "correct": {
        "en": "KRI (Key Risk Indicator) tracks risk exposure levels such as critical risks exceeding organizational tolerance.",
        "th": "สะท้อนระดับความเสี่ยง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "KCI measures control operating effectiveness rather than risks exceeding tolerance.",
          "text_th": "ไม่ได้ทดสอบมาตรการ"
        },
        {
          "letter": "C",
          "text_en": "KPI measures operational task performance rather than risk threshold breaches.",
          "text_th": "ไม่ได้เน้นผลการทำงาน"
        },
        {
          "letter": "D",
          "text_en": "RTO is a recovery time target unrelated to enterprise risk tolerance tracking.",
          "text_th": "ไม่ได้วัดความเสี่ยงรวม"
        }
      ],
      "exam_tip": {
        "en": "Tracking risks above organizational tolerance is a Key Risk Indicator (KRI).",
        "th": "จับคำว่า above tolerance แล้วเชื่อมกับหลักการ: สะท้อนระดับความเสี่ยง"
      }
    },
    "vocabulary": [
      {
        "en": "above tolerance",
        "th": "เกินระดับยอมรับ"
      }
    ]
  },
  {
    "id": 1780,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "What should a board report emphasize when requesting security investment?",
    "options": [
      "Every raw firewall event",
      "Business impact and recommended action",
      "Unfiltered packet captures",
      "All device serial numbers"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Raw firewall events are overly technical and obscure strategic decision-making for directors.\nB. Correct: Board reports should focus on business impact, risk reduction, and clear recommended actions to guide investment decisions.\nC. Incorrect: Unfiltered packet captures are low-level diagnostic data unsuitable for executive governance.\nD. Incorrect: Device serial numbers are inventory details that do not justify strategic investment.",
    "short_explanation_en": "Board reports should focus on business impact, risk reduction, and clear recommended actions to guide investment decisions.",
    "question_th": "รายงานต่อคณะกรรมการเพื่อขอการลงทุนควรเน้นอะไร",
    "options_th": [
      "ทุกเหตุการณ์ไฟร์วอลล์ดิบ",
      "ผลกระทบธุรกิจและข้อเสนอ",
      "ข้อมูลแพ็กเก็ตไม่กรอง",
      "หมายเลขอุปกรณ์ทั้งหมด"
    ],
    "explanation_th": "A. ผิด: ละเอียดเกินความต้องการ\nB. ถูก: สนับสนุนการตัดสินใจ\nC. ผิด: ไม่สื่อผลกระทบโดยตรง\nD. ผิด: ไม่ตอบการตัดสินใจ",
    "explanation_detail": {
      "correct": {
        "en": "Board reports should focus on business impact, risk reduction, and clear recommended actions to guide investment decisions.",
        "th": "สนับสนุนการตัดสินใจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Raw firewall events are overly technical and obscure strategic decision-making for directors.",
          "text_th": "ละเอียดเกินความต้องการ"
        },
        {
          "letter": "C",
          "text_en": "Unfiltered packet captures are low-level diagnostic data unsuitable for executive governance.",
          "text_th": "ไม่สื่อผลกระทบโดยตรง"
        },
        {
          "letter": "D",
          "text_en": "Device serial numbers are inventory details that do not justify strategic investment.",
          "text_th": "ไม่ตอบการตัดสินใจ"
        }
      ],
      "exam_tip": {
        "en": "Executive and board reports translate technical risk into business impact and actionable options.",
        "th": "Executive เน้นธุรกิจ"
      }
    },
    "vocabulary": [
      {
        "en": "investment",
        "th": "การลงทุน"
      }
    ]
  },
  {
    "id": 1470,
    "dom": 2,
    "question": "An AI routing service remains online, but changing operating conditions reduce its accuracy below the approved threshold. Delays threaten critical deliveries. What SHOULD the continuity team do?",
    "options": [
      "Wait for the service to become completely unavailable",
      "Report only the uptime percentage as proof of continuity",
      "Use the approved routing fallback and coordinate investigation of the degradation",
      "Restore application code without checking configuration or data changes"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. A fallback sustains the business process while the team investigates possible drift and other causes; uptime alone is insufficient.\n\nA: Critical operations can be disrupted by poor outputs even when a service is online.\nB: Uptime does not capture the degraded accuracy that is harming deliveries.\nD: Code restoration alone may not address the cause of degraded model performance.\n\nDomain 2, Objective 2.2.",
    "short_explanation_en": "A fallback sustains the business process while the team investigates possible drift and other causes; uptime alone is insufficient.",
    "question_th": "บริการ AI จัดเส้นทางยังออนไลน์ แต่สภาพการทำงานที่เปลี่ยนทำให้ความแม่นยำต่ำกว่าเกณฑ์ที่อนุมัติ ความล่าช้ากำลังกระทบการส่งของสำคัญ ทีมความต่อเนื่องควรทำอะไร?",
    "options_th": [
      "รอจนบริการใช้ไม่ได้ทั้งหมด",
      "รายงานเฉพาะร้อยละ Uptime เพื่อยืนยันความต่อเนื่อง",
      "ใช้วิธีจัดเส้นทางสำรองที่อนุมัติและประสานตรวจหาสาเหตุผลลัพธ์ด้อยลง",
      "กู้โค้ดแอปพลิเคชันโดยไม่ตรวจการเปลี่ยนค่าตั้งหรือข้อมูล"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: วิธีสำรองรักษากระบวนงานระหว่างตรวจ Model drift หรือสาเหตุอื่น ความพร้อมออนไลน์อย่างเดียวไม่เพียงพอ\n\nA: งานสำคัญหยุดชะงักจากผลลัพธ์ที่ด้อยลงได้แม้บริการยังออนไลน์\nB: Uptime ไม่ครอบคลุมความแม่นยำที่ลดลงจนกระทบการส่งของ\nD: กู้โค้ดอย่างเดียวอาจไม่แก้สาเหตุที่ประสิทธิภาพโมเดลด้อยลง\n\nDomain 2, Objective 2.2.",
    "explanation_detail": {
      "correct": {
        "en": "A fallback sustains the business process while the team investigates possible drift and other causes; uptime alone is insufficient.",
        "th": "วิธีสำรองรักษากระบวนงานระหว่างตรวจ Model drift หรือสาเหตุอื่น ความพร้อมออนไลน์อย่างเดียวไม่เพียงพอ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Critical operations can be disrupted by poor outputs even when a service is online.",
          "text_th": "งานสำคัญหยุดชะงักจากผลลัพธ์ที่ด้อยลงได้แม้บริการยังออนไลน์"
        },
        {
          "letter": "B",
          "text_en": "Uptime does not capture the degraded accuracy that is harming deliveries.",
          "text_th": "Uptime ไม่ครอบคลุมความแม่นยำที่ลดลงจนกระทบการส่งของ"
        },
        {
          "letter": "D",
          "text_en": "Code restoration alone may not address the cause of degraded model performance.",
          "text_th": "กู้โค้ดอย่างเดียวอาจไม่แก้สาเหตุที่ประสิทธิภาพโมเดลด้อยลง"
        }
      ],
      "exam_tip": {
        "en": "Business continuity concerns usable service outcomes as well as technical availability.",
        "th": "ความต่อเนื่องคำนึงถึงผลบริการที่ใช้งานได้จริงควบคู่กับความพร้อมทางเทคนิค"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1875,
    "dom": 2,
    "difficulty": "easy",
    "question": "Leadership assigns cybersecurity responsibilities and approves policy. Which CSF 2.0 function applies?",
    "options": [
      "Identify",
      "Recover",
      "Detect",
      "Govern"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Identify focuses on understanding assets and risks rather than establishing leadership accountability.\nB. Incorrect: Recover restores operations following an incident.\nC. Incorrect: Detect identifies anomalies and potential compromises.\nD. Correct: Govern (NIST CSF 2.0) covers assigning cybersecurity responsibilities and approving organizational policy.",
    "short_explanation_en": "Govern (NIST CSF 2.0) covers assigning cybersecurity responsibilities and approving organizational policy.",
    "question_th": "ผู้บริหารกำหนดความรับผิดชอบและอนุมัตินโยบาย ตรงกับฟังก์ชันใด",
    "options_th": [
      "ระบุ",
      "กู้คืน",
      "ตรวจจับ",
      "กำกับดูแล"
    ],
    "explanation_th": "A. ผิด: เน้นเข้าใจสินทรัพย์และความเสี่ยง\nB. ผิด: ฟื้นบริการ\nC. ผิด: ค้นหาเหตุ\nD. ถูก: กำหนดทิศทางและบทบาท",
    "explanation_detail": {
      "correct": {
        "en": "Govern (NIST CSF 2.0) covers assigning cybersecurity responsibilities and approving organizational policy.",
        "th": "กำหนดทิศทางและบทบาท"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identify focuses on understanding assets and risks rather than establishing leadership accountability.",
          "text_th": "เน้นเข้าใจสินทรัพย์และความเสี่ยง"
        },
        {
          "letter": "B",
          "text_en": "Recover restores operations following an incident.",
          "text_th": "ฟื้นบริการ"
        },
        {
          "letter": "C",
          "text_en": "Detect identifies anomalies and potential compromises.",
          "text_th": "ค้นหาเหตุ"
        }
      ],
      "exam_tip": {
        "en": "Leadership policy approval and role assignment belong to NIST CSF 2.0 Govern.",
        "th": "จับคำว่า assigns responsibilities แล้วเชื่อมกับหลักการ: กำหนดทิศทางและบทบาท"
      }
    },
    "vocabulary": [
      {
        "en": "assigns responsibilities",
        "th": "กำหนดความรับผิดชอบ"
      }
    ]
  },
  {
    "id": 1828,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A supervisor reviews monthly patching results against a 95% target. Which reporting format best fits this purpose?",
    "options": [
      "Incident evidence archive",
      "Monthly scorecard",
      "Live alert feed",
      "Asset inventory"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An incident evidence archive preserves forensic artifacts rather than comparing monthly patch metrics to a target.\nB. Correct: A monthly scorecard clearly compares periodic performance results against defined targets like 95% patching.\nC. Incorrect: A live alert feed focuses on immediate operational events rather than monthly target comparisons.\nD. Incorrect: An asset inventory lists organizational assets rather than patching performance.",
    "short_explanation_en": "A monthly scorecard clearly compares periodic performance results against defined targets like 95% patching.",
    "question_th": "หัวหน้างานทบทวนผลแพตช์รายเดือนเทียบเป้า 95% รูปแบบรายงานใดเหมาะที่สุด",
    "options_th": [
      "คลังหลักฐานเหตุ",
      "ตารางคะแนนรายเดือน",
      "รายการแจ้งเตือนสด",
      "บัญชีสินทรัพย์"
    ],
    "explanation_th": "A. ผิด: เก็บหลักฐานไม่ใช่ผลเทียบเป้า\nB. ถูก: แสดงผลเทียบเป้าหมาย\nC. ผิด: เน้นสถานการณ์ปัจจุบัน\nD. ผิด: ระบุทรัพย์สินไม่ใช่ผลงาน",
    "explanation_detail": {
      "correct": {
        "en": "A monthly scorecard clearly compares periodic performance results against defined targets like 95% patching.",
        "th": "แสดงผลเทียบเป้าหมาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An incident evidence archive preserves forensic artifacts rather than comparing monthly patch metrics to a target.",
          "text_th": "เก็บหลักฐานไม่ใช่ผลเทียบเป้า"
        },
        {
          "letter": "C",
          "text_en": "A live alert feed focuses on immediate operational events rather than monthly target comparisons.",
          "text_th": "เน้นสถานการณ์ปัจจุบัน"
        },
        {
          "letter": "D",
          "text_en": "An asset inventory lists organizational assets rather than patching performance.",
          "text_th": "ระบุทรัพย์สินไม่ใช่ผลงาน"
        }
      ],
      "exam_tip": {
        "en": "Comparing periodic results against a numeric target calls for a scorecard.",
        "th": "Target comparison คือ scorecard"
      }
    },
    "vocabulary": [
      {
        "en": "against",
        "th": "เทียบกับ"
      }
    ]
  },
  {
    "id": 1782,
    "dom": 2,
    "difficulty": "medium",
    "question": "Two teams report MTTR using different end events. What should management do first?",
    "options": [
      "Set a lower target",
      "Rank teams immediately",
      "Average both reported values",
      "Agree on a common measurement definition"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Lowering targets does not resolve inconsistent measurement definitions between teams.\nB. Incorrect: Ranking teams using mismatched definitions produces unfair and invalid comparisons.\nC. Incorrect: Averaging values defined differently mixes incompatible metrics.\nD. Correct: Agreeing on a common measurement definition first ensures valid, comparable MTTR reporting.",
    "short_explanation_en": "Agreeing on a common measurement definition first ensures valid, comparable MTTR reporting.",
    "question_th": "สองทีมรายงาน MTTR โดยใช้เหตุการณ์สิ้นสุดต่างกัน ควรทำอะไรก่อน",
    "options_th": [
      "ตั้งเป้าหมายต่ำลง",
      "จัดอันดับทันที",
      "เฉลี่ยค่าทั้งสอง",
      "ตกลงนิยามการวัดร่วมกัน"
    ],
    "explanation_th": "A. ผิด: ไม่แก้ความต่างของนิยาม\nB. ผิด: เปรียบเทียบไม่เป็นธรรม\nC. ผิด: นิยามยังต่างกัน\nD. ถูก: ทำให้ข้อมูลเปรียบเทียบได้",
    "explanation_detail": {
      "correct": {
        "en": "Agreeing on a common measurement definition first ensures valid, comparable MTTR reporting.",
        "th": "ทำให้ข้อมูลเปรียบเทียบได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Lowering targets does not resolve inconsistent measurement definitions between teams.",
          "text_th": "ไม่แก้ความต่างของนิยาม"
        },
        {
          "letter": "B",
          "text_en": "Ranking teams using mismatched definitions produces unfair and invalid comparisons.",
          "text_th": "เปรียบเทียบไม่เป็นธรรม"
        },
        {
          "letter": "C",
          "text_en": "Averaging values defined differently mixes incompatible metrics.",
          "text_th": "นิยามยังต่างกัน"
        }
      ],
      "exam_tip": {
        "en": "Standardize metric definitions before comparing teams or setting shared targets.",
        "th": "นิยามก่อนเปรียบเทียบ"
      }
    },
    "vocabulary": [
      {
        "en": "measurement",
        "th": "การวัด"
      }
    ]
  },
  {
    "id": 1471,
    "dom": 2,
    "question": "An organization wants to reduce both damage from a stolen password database and phishing-based account takeover. Which combination MOST directly addresses these two concerns?",
    "options": [
      "Encrypt network traffic and require longer passwords",
      "Hide usernames and send login codes by SMS",
      "Store salted password hashes and offer phishing-resistant authentication",
      "Restrict login hours and require quarterly password changes"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Proper password hashing with salts reduces exposure from verifier theft; phishing-resistant authentication addresses fraudulent login sites.\n\nA: These measures help other threats but do not directly specify protected password verification storage or phishing-resistant authentication.\nB: Hidden usernames do not protect stolen password verifiers, and SMS codes can be phished.\nD: These measures do not directly resolve the two specified weaknesses.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Proper password hashing with salts reduces exposure from verifier theft; phishing-resistant authentication addresses fraudulent login sites.",
    "question_th": "องค์กรต้องการลดทั้งความเสียหายจากฐานข้อมูลรหัสผ่านถูกขโมยและการยึดบัญชีผ่าน Phishing มาตรการคู่ใดตอบสองปัญหานี้ได้ตรงที่สุด?",
    "options_th": [
      "เข้ารหัสการรับส่งข้อมูลและกำหนดรหัสผ่านยาวขึ้น",
      "ซ่อนชื่อผู้ใช้และส่งรหัสเข้าสู่ระบบทาง SMS",
      "เก็บแฮชรหัสผ่านที่ใส่ Salt และใช้การยืนยันตัวตนที่ต้าน Phishing",
      "จำกัดเวลาเข้าสู่ระบบและบังคับเปลี่ยนรหัสผ่านรายไตรมาส"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: การแฮชรหัสผ่านพร้อม Salt อย่างเหมาะสมลดความเสียหายจากข้อมูลตรวจสอบถูกขโมย ส่วนการยืนยันตัวตนต้าน Phishing รับมือเว็บไซต์เข้าสู่ระบบปลอม\n\nA: มาตรการเหล่านี้ช่วยภัยอื่นแต่ไม่ได้ระบุการเก็บข้อมูลตรวจรหัสผ่านที่ป้องกันหรือการยืนยันตัวตนต้าน Phishing โดยตรง\nB: การซ่อนชื่อผู้ใช้ไม่ป้องกันข้อมูลตรวจรหัสผ่านที่ถูกขโมย และรหัส SMS ถูกหลอกขอได้\nD: มาตรการเหล่านี้ไม่ได้แก้จุดอ่อนสองอย่างที่ระบุโดยตรง\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Proper password hashing with salts reduces exposure from verifier theft; phishing-resistant authentication addresses fraudulent login sites.",
        "th": "การแฮชรหัสผ่านพร้อม Salt อย่างเหมาะสมลดความเสียหายจากข้อมูลตรวจสอบถูกขโมย ส่วนการยืนยันตัวตนต้าน Phishing รับมือเว็บไซต์เข้าสู่ระบบปลอม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "These measures help other threats but do not directly specify protected password verification storage or phishing-resistant authentication.",
          "text_th": "มาตรการเหล่านี้ช่วยภัยอื่นแต่ไม่ได้ระบุการเก็บข้อมูลตรวจรหัสผ่านที่ป้องกันหรือการยืนยันตัวตนต้าน Phishing โดยตรง"
        },
        {
          "letter": "B",
          "text_en": "Hidden usernames do not protect stolen password verifiers, and SMS codes can be phished.",
          "text_th": "การซ่อนชื่อผู้ใช้ไม่ป้องกันข้อมูลตรวจรหัสผ่านที่ถูกขโมย และรหัส SMS ถูกหลอกขอได้"
        },
        {
          "letter": "D",
          "text_en": "These measures do not directly resolve the two specified weaknesses.",
          "text_th": "มาตรการเหล่านี้ไม่ได้แก้จุดอ่อนสองอย่างที่ระบุโดยตรง"
        }
      ],
      "exam_tip": {
        "en": "Not every MFA method is phishing resistant; protect stored password verifiers as well.",
        "th": "MFA ไม่ได้ต้าน Phishing ทุกวิธี และต้องปกป้องข้อมูลที่ใช้ตรวจรหัสผ่านด้วย"
      }
    },
    "difficulty": "medium"
  },
  {
    "id": 1880,
    "dom": 2,
    "difficulty": "easy",
    "question": "A stranger follows an employee through a secured office door without authorization. Which attack is this?",
    "options": [
      "Tailgating",
      "Whaling",
      "Shoulder surfing",
      "Vishing"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Tailgating is unauthorized physical entry achieved by following an authorized person through a secured door.\nB. Incorrect: Whaling is phishing targeted at senior executives.\nC. Incorrect: Shoulder surfing is visually observing sensitive information over someone's shoulder.\nD. Incorrect: Vishing is voice-based phishing over the telephone.",
    "short_explanation_en": "Tailgating is unauthorized physical entry achieved by following an authorized person through a secured door.",
    "question_th": "คนแปลกหน้าเดินตามพนักงานผ่านประตูควบคุมโดยไม่มีสิทธิ์ เป็นการโจมตีใด",
    "options_th": [
      "เดินตามเข้าพื้นที่",
      "โจมตีผู้บริหาร",
      "แอบมองข้อมูล",
      "หลอกผ่านเสียง"
    ],
    "explanation_th": "A. ถูก: อาศัยผู้มีสิทธิ์ผ่านประตู\nB. ผิด: ไม่ได้เจาะผู้บริหาร\nC. ผิด: ไม่ได้แอบอ่านข้อมูล\nD. ผิด: ไม่ใช่ช่องทางเสียง",
    "explanation_detail": {
      "correct": {
        "en": "Tailgating is unauthorized physical entry achieved by following an authorized person through a secured door.",
        "th": "อาศัยผู้มีสิทธิ์ผ่านประตู"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Whaling is phishing targeted at senior executives.",
          "text_th": "ไม่ได้เจาะผู้บริหาร"
        },
        {
          "letter": "C",
          "text_en": "Shoulder surfing is visually observing sensitive information over someone's shoulder.",
          "text_th": "ไม่ได้แอบอ่านข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Vishing is voice-based phishing over the telephone.",
          "text_th": "ไม่ใช่ช่องทางเสียง"
        }
      ],
      "exam_tip": {
        "en": "Following someone through a secured door without authorization is tailgating.",
        "th": "จับคำว่า follows through a door แล้วเชื่อมกับหลักการ: อาศัยผู้มีสิทธิ์ผ่านประตู"
      }
    },
    "vocabulary": [
      {
        "en": "follows through a door",
        "th": "เดินตามผ่านประตู"
      }
    ]
  },
  {
    "id": 1830,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "An email uses the name of a specific engineer and details of their current project to request credentials. Which technique best describes the targeting?",
    "options": [
      "Whaling",
      "Vishing",
      "Generic phishing",
      "Spear phishing"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Whaling specifically targets senior executives, whereas this scenario targets a specific engineer.\nB. Incorrect: Vishing uses voice calls, while this attack uses email.\nC. Incorrect: Generic phishing is sent broadly without tailoring to a specific person and project.\nD. Correct: Spear phishing customizes fraudulent emails using details about a specific individual or role.",
    "short_explanation_en": "Spear phishing customizes fraudulent emails using details about a specific individual or role.",
    "question_th": "อีเมลใช้ชื่อวิศวกรเฉพาะคนและรายละเอียดโครงการปัจจุบันเพื่อขอข้อมูลรับรอง เทคนิคใดอธิบายการเจาะจงเป้าหมาย",
    "options_th": [
      "เจาะผู้บริหาร",
      "หลอกผ่านเสียง",
      "ฟิชชิงทั่วไป",
      "ฟิชชิงเจาะจง"
    ],
    "explanation_th": "A. ผิด: ไม่ได้ระบุว่าเป็นผู้บริหาร\nB. ผิด: ช่องทางเป็นอีเมล\nC. ผิด: ไม่สะท้อนการปรับเฉพาะเป้าหมาย\nD. ถูก: ปรับเนื้อหาตามบุคคล",
    "explanation_detail": {
      "correct": {
        "en": "Spear phishing customizes fraudulent emails using details about a specific individual or role.",
        "th": "ปรับเนื้อหาตามบุคคล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Whaling specifically targets senior executives, whereas this scenario targets a specific engineer.",
          "text_th": "ไม่ได้ระบุว่าเป็นผู้บริหาร"
        },
        {
          "letter": "B",
          "text_en": "Vishing uses voice calls, while this attack uses email.",
          "text_th": "ช่องทางเป็นอีเมล"
        },
        {
          "letter": "C",
          "text_en": "Generic phishing is sent broadly without tailoring to a specific person and project.",
          "text_th": "ไม่สะท้อนการปรับเฉพาะเป้าหมาย"
        }
      ],
      "exam_tip": {
        "en": "Tailoring an email to a specific person and project is spear phishing.",
        "th": "ถาม targeting ให้ดูผู้รับ"
      }
    },
    "vocabulary": [
      {
        "en": "specific",
        "th": "เฉพาะเจาะจง"
      }
    ]
  },
  {
    "id": 1881,
    "dom": 2,
    "difficulty": "easy",
    "question": "A stolen password from a shopping site is used to try logging in to a work account. Which attack is this?",
    "options": [
      "Shoulder surfing",
      "Credential stuffing",
      "Dictionary attack",
      "Password spraying"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Shoulder surfing involves observing credentials directly from a user's screen or keyboard.\nB. Correct: Credential stuffing reuses username/password pairs leaked from one breach to attempt logins on other services.\nC. Incorrect: A dictionary attack guesses passwords from a wordlist rather than testing stolen credential pairs.\nD. Incorrect: Password spraying tries a few common passwords across many accounts rather than replaying breached user credentials.",
    "short_explanation_en": "Credential stuffing reuses username/password pairs leaked from one breach to attempt logins on other services.",
    "question_th": "รหัสที่ขโมยจากเว็บซื้อของถูกนำไปลองเข้าบัญชีงาน เป็นการโจมตีใด",
    "options_th": [
      "แอบมอง",
      "นำข้อมูลรับรองที่รั่วมาลองใช้",
      "โจมตีด้วยรายการคำ",
      "ลองรหัสยอดนิยมหลายบัญชี"
    ],
    "explanation_th": "A. ผิด: ไม่ได้สังเกตรหัสจากผู้ใช้\nB. ถูก: ใช้ข้อมูลรับรองจากแหล่งอื่น\nC. ผิด: ใช้รายการคำเดา\nD. ผิด: ไม่เน้นคู่ข้อมูลที่รั่ว",
    "explanation_detail": {
      "correct": {
        "en": "Credential stuffing reuses username/password pairs leaked from one breach to attempt logins on other services.",
        "th": "ใช้ข้อมูลรับรองจากแหล่งอื่น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Shoulder surfing involves observing credentials directly from a user's screen or keyboard.",
          "text_th": "ไม่ได้สังเกตรหัสจากผู้ใช้"
        },
        {
          "letter": "C",
          "text_en": "A dictionary attack guesses passwords from a wordlist rather than testing stolen credential pairs.",
          "text_th": "ใช้รายการคำเดา"
        },
        {
          "letter": "D",
          "text_en": "Password spraying tries a few common passwords across many accounts rather than replaying breached user credentials.",
          "text_th": "ไม่เน้นคู่ข้อมูลที่รั่ว"
        }
      ],
      "exam_tip": {
        "en": "Replaying credentials stolen from another site breach is credential stuffing.",
        "th": "จับคำว่า stolen password reused แล้วเชื่อมกับหลักการ: ใช้ข้อมูลรับรองจากแหล่งอื่น"
      }
    },
    "vocabulary": [
      {
        "en": "stolen password reused",
        "th": "นำรหัสที่ขโมยมาใช้ซ้ำ"
      }
    ]
  },
  {
    "id": 1472,
    "dom": 2,
    "question": "A video caller resembling the CFO requests an urgent payment to a new account. Policy requires independent callback verification and finance approval. The employee pauses payment. What should happen NEXT, given possible AI impersonation?",
    "options": [
      "Ask the caller to send a photograph of their employee badge",
      "Call the number supplied in the video chat to confirm",
      "Send a small test payment before requesting finance approval",
      "Use a known directory number to verify, then follow finance approval and reporting rules"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Independent verification through a trusted contact route addresses possible synthetic identity; policy approvals still apply.\n\nA: Evidence supplied through the same unverified contact can also be fabricated or stolen.\nB: An attacker-provided number is not an independent trusted verification channel.\nC: A test transfer still bypasses the stated verification and approval requirements.\n\nDomain 2, Objective 2.3.",
    "short_explanation_en": "Independent verification through a trusted contact route addresses possible synthetic identity; policy approvals still apply.",
    "question_th": "ผู้โทรวิดีโอหน้าตาคล้าย CFO ขอให้โอนเงินด่วนไปบัญชีใหม่ นโยบายกำหนดให้โทรกลับตรวจสอบอย่างอิสระและขออนุมัติการเงิน พนักงานพักการโอนแล้ว เมื่ออาจเป็นการแอบอ้างด้วย AI ควรทำอะไรต่อ?",
    "options_th": [
      "ให้ผู้โทรส่งภาพบัตรพนักงาน",
      "โทรยืนยันตามหมายเลขที่ให้มาในวิดีโอแชต",
      "ทดลองโอนเงินเล็กน้อยก่อนขออนุมัติการเงิน",
      "ใช้หมายเลขจากทะเบียนที่เชื่อถือได้ตรวจสอบ แล้วทำตามกฎอนุมัติการเงินและรายงาน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การตรวจผ่านช่องทางติดต่อที่เชื่อถือได้อย่างอิสระรับมือการปลอมตัวด้วยสื่อสังเคราะห์ และยังต้องอนุมัติตามนโยบาย\n\nA: หลักฐานจากผู้ติดต่อที่ยังไม่ยืนยันคนเดิมอาจถูกสร้างหรือขโมยมาได้\nB: หมายเลขที่ผู้โจมตีให้ไม่ใช่ช่องทางอิสระที่เชื่อถือได้\nC: การทดลองโอนยังข้ามข้อกำหนดตรวจสอบและอนุมัติที่ระบุ\n\nDomain 2, Objective 2.3.",
    "explanation_detail": {
      "correct": {
        "en": "Independent verification through a trusted contact route addresses possible synthetic identity; policy approvals still apply.",
        "th": "การตรวจผ่านช่องทางติดต่อที่เชื่อถือได้อย่างอิสระรับมือการปลอมตัวด้วยสื่อสังเคราะห์ และยังต้องอนุมัติตามนโยบาย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Evidence supplied through the same unverified contact can also be fabricated or stolen.",
          "text_th": "หลักฐานจากผู้ติดต่อที่ยังไม่ยืนยันคนเดิมอาจถูกสร้างหรือขโมยมาได้"
        },
        {
          "letter": "B",
          "text_en": "An attacker-provided number is not an independent trusted verification channel.",
          "text_th": "หมายเลขที่ผู้โจมตีให้ไม่ใช่ช่องทางอิสระที่เชื่อถือได้"
        },
        {
          "letter": "C",
          "text_en": "A test transfer still bypasses the stated verification and approval requirements.",
          "text_th": "การทดลองโอนยังข้ามข้อกำหนดตรวจสอบและอนุมัติที่ระบุ"
        }
      ],
      "exam_tip": {
        "en": "Realistic voice or video is not a substitute for an independently trusted channel.",
        "th": "เสียงหรือวิดีโอที่เหมือนจริงไม่ทดแทนช่องทางที่ตรวจสอบความน่าเชื่อถืออย่างอิสระ"
      }
    },
    "difficulty": "hard"
  },
  {
    "id": 1783,
    "dom": 2,
    "difficulty": "medium",
    "question": "A full backup was taken Sunday and differential backups daily. What is needed to restore Thursday's backup state?",
    "options": [
      "Sunday full only",
      "Thursday differential alone",
      "Sunday full and Thursday differential",
      "All differential backups only"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Sunday's full backup alone lacks all data changes made from Monday through Thursday.\nB. Incorrect: Thursday's differential backup only contains changes since Sunday and cannot restore without the full baseline.\nC. Correct: Because each differential backup captures all changes since the last full backup, restoring Thursday requires only Sunday's full backup plus Thursday's differential.\nD. Incorrect: Restoring only differential backups without the full base backup leaves out unchanged files.",
    "short_explanation_en": "Because each differential backup captures all changes since the last full backup, restoring Thursday requires only Sunday's full backup plus Thursday's differential.",
    "question_th": "สำรองเต็มวันอาทิตย์และ differential ทุกวัน ต้องใช้อะไรกู้คืนสถานะวันพฤหัส",
    "options_th": [
      "เฉพาะ full วันอาทิตย์",
      "เฉพาะ differential วันพฤหัส",
      "ชุดเต็มวันอาทิตย์และ differential วันพฤหัส",
      "ทุก differential เท่านั้น"
    ],
    "explanation_th": "A. ผิด: ขาดการเปลี่ยนแปลง\nB. ผิด: ขาดข้อมูลฐาน\nC. ถูก: ชุดล่าสุดรวมการเปลี่ยนแปลงจาก full\nD. ผิด: ขาด full",
    "explanation_detail": {
      "correct": {
        "en": "Because each differential backup captures all changes since the last full backup, restoring Thursday requires only Sunday's full backup plus Thursday's differential.",
        "th": "ชุดล่าสุดรวมการเปลี่ยนแปลงจาก full"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Sunday's full backup alone lacks all data changes made from Monday through Thursday.",
          "text_th": "ขาดการเปลี่ยนแปลง"
        },
        {
          "letter": "B",
          "text_en": "Thursday's differential backup only contains changes since Sunday and cannot restore without the full baseline.",
          "text_th": "ขาดข้อมูลฐาน"
        },
        {
          "letter": "D",
          "text_en": "Restoring only differential backups without the full base backup leaves out unchanged files.",
          "text_th": "ขาด full"
        }
      ],
      "exam_tip": {
        "en": "Differential restore = last full backup + latest differential backup.",
        "th": "Full + latest differential"
      }
    },
    "vocabulary": [
      {
        "en": "differential",
        "th": "ส่วนต่างจากชุดเต็ม"
      }
    ]
  },
  {
    "id": 1832,
    "dom": 2,
    "difficulty": "easy-medium",
    "question": "A control reduces a risk rating from high to low. Policy requires owner approval for low risks before closure. What is the next step?",
    "options": [
      "Record residual risk and request owner approval",
      "Remove the control",
      "Record only inherent risk",
      "Close immediately"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Recording the post-control residual risk and requesting the required owner approval follows governance policy.\nB. Incorrect: Removing the control would undo the risk reduction.\nC. Incorrect: Recording only inherent risk omits the reduced post-control risk level.\nD. Incorrect: Closing the record immediately violates the policy requiring owner approval.",
    "short_explanation_en": "Recording the post-control residual risk and requesting the required owner approval follows governance policy.",
    "question_th": "มาตรการลดความเสี่ยงจากสูงเป็นต่ำ นโยบายกำหนดให้เจ้าของอนุมัติความเสี่ยงต่ำก่อนปิด ขั้นตอนถัดไปคืออะไร",
    "options_th": [
      "บันทึกความเสี่ยงคงเหลือและขอเจ้าของอนุมัติ",
      "ยกเลิกมาตรการ",
      "บันทึกเฉพาะความเสี่ยงก่อนควบคุม",
      "ปิดทันที"
    ],
    "explanation_th": "A. ถูก: ทำตามเงื่อนไขนโยบาย\nB. ผิด: อาจเพิ่มความเสี่ยง\nC. ผิด: ไม่บันทึกผลหลังควบคุม\nD. ผิด: ข้ามการอนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Recording the post-control residual risk and requesting the required owner approval follows governance policy.",
        "th": "ทำตามเงื่อนไขนโยบาย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Removing the control would undo the risk reduction.",
          "text_th": "อาจเพิ่มความเสี่ยง"
        },
        {
          "letter": "C",
          "text_en": "Recording only inherent risk omits the reduced post-control risk level.",
          "text_th": "ไม่บันทึกผลหลังควบคุม"
        },
        {
          "letter": "D",
          "text_en": "Closing the record immediately violates the policy requiring owner approval.",
          "text_th": "ข้ามการอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Even when residual risk is low, document it and obtain any policy-required owner approval.",
        "th": "ต่ำกว่าเกณฑ์ยังต้องทำตาม policy"
      }
    },
    "vocabulary": [
      {
        "en": "closure",
        "th": "การปิดรายการ"
      }
    ]
  },
  {
    "id": 1883,
    "dom": 2,
    "difficulty": "easy",
    "question": "A company stops offering an unsafe online service to eliminate its associated risk. Which treatment is this?",
    "options": [
      "Mitigation",
      "Avoidance",
      "Transfer",
      "Acceptance"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Mitigation lowers risk while continuing to operate the service with added controls.\nB. Correct: Avoidance eliminates the risk by discontinuing the unsafe service altogether.\nC. Incorrect: Transfer shifts financial consequences to another party rather than stopping the service.\nD. Incorrect: Acceptance continues operating while absorbing the risk.",
    "short_explanation_en": "Avoidance eliminates the risk by discontinuing the unsafe service altogether.",
    "question_th": "บริษัทยุติบริการออนไลน์ที่ไม่ปลอดภัยเพื่อเลิกเผชิญความเสี่ยงนั้น เป็นการจัดการแบบใด",
    "options_th": [
      "ลดความเสี่ยง",
      "หลีกเลี่ยง",
      "โอนความเสี่ยง",
      "ยอมรับ"
    ],
    "explanation_th": "A. ผิด: ยังดำเนินกิจกรรมพร้อมมาตรการ\nB. ถูก: ยุติกิจกรรมต้นเหตุ\nC. ผิด: แบ่งภาระให้บุคคลอื่น\nD. ผิด: ยังคงรับความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "Avoidance eliminates the risk by discontinuing the unsafe service altogether.",
        "th": "ยุติกิจกรรมต้นเหตุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Mitigation lowers risk while continuing to operate the service with added controls.",
          "text_th": "ยังดำเนินกิจกรรมพร้อมมาตรการ"
        },
        {
          "letter": "C",
          "text_en": "Transfer shifts financial consequences to another party rather than stopping the service.",
          "text_th": "แบ่งภาระให้บุคคลอื่น"
        },
        {
          "letter": "D",
          "text_en": "Acceptance continues operating while absorbing the risk.",
          "text_th": "ยังคงรับความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Stopping an unsafe service to eliminate its risk is risk avoidance.",
        "th": "จับคำว่า stops offering แล้วเชื่อมกับหลักการ: ยุติกิจกรรมต้นเหตุ"
      }
    },
    "vocabulary": [
      {
        "en": "stops offering",
        "th": "ยุติบริการ"
      }
    ]
  },
  {
    "id": 1473,
    "dom": 2,
    "question": "Phishing reports double after a new reporting button is introduced. A draft executive report says attacks doubled. Which revision BEST supports a justified decision?",
    "options": [
      "Keep the conclusion and add the report count as supporting evidence",
      "State the observed increase, note the reporting change, and recommend checking validated threat data",
      "Conclude that employee awareness has doubled instead",
      "Remove the metric because reporting behavior changed"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. A qualified report separates observation from inference and proposes evidence collection before claiming attacks increased.\n\nA: The count alone cannot separate increased attacks from easier or more frequent reporting.\nC: The observation also does not quantify a doubling in awareness.\nD: The metric can still be useful when its changed context and limitations are explained.\n\nDomain 2, Objective 2.4.",
    "short_explanation_en": "A qualified report separates observation from inference and proposes evidence collection before claiming attacks increased.",
    "question_th": "จำนวนรายงาน Phishing เพิ่มสองเท่าหลังเพิ่มปุ่มรายงาน ร่างรายงานผู้บริหารระบุว่าการโจมตีเพิ่มสองเท่า การแก้ไขใดสนับสนุนการตัดสินใจที่มีเหตุผลรองรับได้เหมาะสมที่สุด?",
    "options_th": [
      "คงข้อสรุปและเพิ่มจำนวนรายงานเป็นหลักฐาน",
      "ระบุจำนวนที่เพิ่มจริง ชี้แจงการเปลี่ยนวิธีรายงาน และเสนอให้ตรวจข้อมูลภัยที่ยืนยันแล้ว",
      "สรุปว่าความตระหนักของพนักงานเพิ่มสองเท่าแทน",
      "ลบตัวชี้วัดเพราะพฤติกรรมรายงานเปลี่ยน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: รายงานที่ระบุข้อจำกัดแยกสิ่งที่สังเกตจากข้ออนุมานและเสนอเก็บหลักฐานก่อนอ้างว่าการโจมตีเพิ่ม\n\nA: จำนวนเพียงอย่างเดียวแยกการโจมตีเพิ่มออกจากการรายงานง่ายขึ้นหรือบ่อยขึ้นไม่ได้\nC: สิ่งที่สังเกตไม่ได้วัดว่าความตระหนักเพิ่มเป็นสองเท่าเช่นกัน\nD: ตัวชี้วัดยังมีประโยชน์เมื่ออธิบายบริบทที่เปลี่ยนและข้อจำกัด\n\nDomain 2, Objective 2.4.",
    "explanation_detail": {
      "correct": {
        "en": "A qualified report separates observation from inference and proposes evidence collection before claiming attacks increased.",
        "th": "รายงานที่ระบุข้อจำกัดแยกสิ่งที่สังเกตจากข้ออนุมานและเสนอเก็บหลักฐานก่อนอ้างว่าการโจมตีเพิ่ม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The count alone cannot separate increased attacks from easier or more frequent reporting.",
          "text_th": "จำนวนเพียงอย่างเดียวแยกการโจมตีเพิ่มออกจากการรายงานง่ายขึ้นหรือบ่อยขึ้นไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "The observation also does not quantify a doubling in awareness.",
          "text_th": "สิ่งที่สังเกตไม่ได้วัดว่าความตระหนักเพิ่มเป็นสองเท่าเช่นกัน"
        },
        {
          "letter": "D",
          "text_en": "The metric can still be useful when its changed context and limitations are explained.",
          "text_th": "ตัวชี้วัดยังมีประโยชน์เมื่ออธิบายบริบทที่เปลี่ยนและข้อจำกัด"
        }
      ],
      "exam_tip": {
        "en": "A useful report connects evidence, limitations, business implications, and next actions.",
        "th": "รายงานที่มีประโยชน์เชื่อมหลักฐาน ข้อจำกัด ผลทางธุรกิจ และสิ่งที่ควรทำต่อ"
      }
    },
    "difficulty": "hard"
  }
];
export default questions;
