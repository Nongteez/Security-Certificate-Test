/**
 * ISC2 CC updated outline — Domain 2: Security Governance
 * 50 original practice items: 40 existing IDs refined and 10 coverage additions.
 * Editorial difficulty: Easy 15 / Medium 28 / Hard 7. Not official exam items.
 */
const questions = [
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
