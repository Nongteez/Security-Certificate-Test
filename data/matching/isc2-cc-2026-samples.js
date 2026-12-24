// ISC2 CC 2026 Matching Questions bank (100 questions / 500 matching pairs: 2 prototype samples + Batch 01–Batch 11); separate from assessed exam banks.
export default [
  {
    "id": "MATCH-CC26-001",
    "instruction": {
      "en": "Drag and drop each term to its corresponding description.",
      "th": "ลากและวางแต่ละคำลงในช่องคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-001-term-acl",
        "targetId": "MATCH-CC26-001-target-acl",
        "term": {
          "en": "Access Control List (ACL)",
          "th": "รายการควบคุมการเข้าถึง (ACL)"
        },
        "description": {
          "en": "Defines rules that permit or deny access to a resource or network traffic.",
          "th": "กำหนดกฎเพื่ออนุญาตหรือปฏิเสธการเข้าถึงทรัพยากรหรือทราฟฟิกเครือข่าย"
        },
        "explanation": {
          "en": "An ACL lists access rules. Unlike a stateful firewall, an ACL alone does not imply connection-state tracking.",
          "th": "ACL ระบุกฎการเข้าถึง การมี ACL เพียงอย่างเดียวไม่ได้หมายความว่ามีการติดตามสถานะการเชื่อมต่อแบบ Stateful Firewall"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Logical access controls",
        "sources": [
          "content/isc2-cc-2026/reading/domain-4.md",
          "ISC2 Update 2026/Domain 4/Domain 4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-001-term-stateful",
        "targetId": "MATCH-CC26-001-target-stateful",
        "term": {
          "en": "Stateful Firewall",
          "th": "ไฟร์วอลล์แบบติดตามสถานะ"
        },
        "description": {
          "en": "Tracks active network connection state when making traffic-filtering decisions.",
          "th": "ติดตามสถานะการเชื่อมต่อเครือข่ายที่กำลังใช้งานเพื่อประกอบการตัดสินใจกรองทราฟฟิก"
        },
        "explanation": {
          "en": "A state table lets the firewall evaluate packets in the context of an established connection.",
          "th": "ตารางสถานะช่วยให้ไฟร์วอลล์พิจารณาแพ็กเก็ตตามบริบทของการเชื่อมต่อที่สร้างไว้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network security controls",
        "sources": [
          "content/isc2-cc-2026/reading/domain-4.md",
          "ISC2 Update 2026/Domain 4/Domain 4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-001-term-spear",
        "targetId": "MATCH-CC26-001-target-spear",
        "term": {
          "en": "Spear Phishing",
          "th": "ฟิชชิงแบบเจาะจงเป้าหมาย"
        },
        "description": {
          "en": "Uses tailored deceptive messages directed at a specific individual or organization.",
          "th": "ใช้ข้อความหลอกลวงที่ปรับแต่งให้เจาะจงบุคคลหรือองค์กรใดโดยเฉพาะ"
        },
        "explanation": {
          "en": "Spear phishing is distinguished by a selected target and tailored message, rather than mass distribution.",
          "th": "Spear Phishing เน้นเป้าหมายเฉพาะและข้อความที่ปรับให้เข้ากับเป้าหมาย ต่างจากการส่งหลอกลวงเป็นวงกว้าง"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering",
        "sources": [
          "content/isc2-cc-2026/reading/domain-2.md",
          "ISC2 Update 2026/Domain 2/Domain 2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-001-term-owner",
        "targetId": "MATCH-CC26-001-target-owner",
        "term": {
          "en": "Data Owner",
          "th": "เจ้าของข้อมูล"
        },
        "description": {
          "en": "Determines the classification and access requirements of organizational data.",
          "th": "กำหนดระดับชั้นความลับและข้อกำหนดการเข้าถึงข้อมูลขององค์กร"
        },
        "explanation": {
          "en": "The data owner makes classification and access decisions; a custodian implements the required handling controls.",
          "th": "เจ้าของข้อมูลตัดสินใจเรื่องระดับชั้นและการเข้าถึง ส่วนผู้ดูแลข้อมูลนำมาตรการจัดการข้อมูลไปปฏิบัติ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data governance",
        "sources": [
          "content/isc2-cc-2026/reading/domain-5.md",
          "ISC2 Update 2026/Domain 1/D1 Surm.md",
          "ISC2 Update 2026/Domain 3/D3 sum.md"
        ]
      },
      {
        "termId": "MATCH-CC26-001-term-rpo",
        "targetId": "MATCH-CC26-001-target-rpo",
        "term": {
          "en": "Recovery Point Objective (RPO)",
          "th": "เป้าหมายจุดเวลาการกู้คืนข้อมูล (RPO)"
        },
        "description": {
          "en": "Defines the maximum acceptable data loss measured in time.",
          "th": "กำหนดปริมาณข้อมูลสูญเสียสูงสุดที่ยอมรับได้โดยวัดเป็นเวลา"
        },
        "explanation": {
          "en": "An RPO of 30 minutes targets no more than 30 minutes of lost data. It does not specify service restoration time.",
          "th": "RPO 30 นาทีหมายถึงเป้าหมายให้ข้อมูลสูญเสียย้อนหลังไม่เกิน 30 นาที ไม่ใช่ระยะเวลากู้คืนบริการ"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Disaster recovery objectives",
        "sources": [
          "content/isc2-cc-2026/reading/domain-2.md",
          "ISC2 Update 2026/Domain 2/Domain 2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-002",
    "instruction": {
      "en": "Drag and drop each term to its corresponding description.",
      "th": "ลากและวางแต่ละคำลงในช่องคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-002-term-rbac",
        "targetId": "MATCH-CC26-002-target-rbac",
        "term": {
          "en": "Role-Based Access Control (RBAC)",
          "th": "การควบคุมการเข้าถึงตามบทบาท (RBAC)"
        },
        "description": {
          "en": "Assigns access permissions according to a user's organizational role.",
          "th": "กำหนดสิทธิ์การเข้าถึงตามบทบาทหน้าที่ของผู้ใช้ในองค์กร"
        },
        "explanation": {
          "en": "Permissions are grouped by job role, and users receive permissions through role membership.",
          "th": "จัดกลุ่มสิทธิ์ตามบทบาทงาน ผู้ใช้ได้รับสิทธิ์ผ่านการเป็นสมาชิกของบทบาทนั้น"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access control models",
        "sources": [
          "content/isc2-cc-2026/reading/domain-3.md",
          "ISC2 Update 2026/Domain 3/Domain 3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-002-term-ips",
        "targetId": "MATCH-CC26-002-target-ips",
        "term": {
          "en": "Intrusion Prevention System (IPS)",
          "th": "ระบบป้องกันการบุกรุก (IPS)"
        },
        "description": {
          "en": "Detects potentially malicious network activity and can actively block it.",
          "th": "ตรวจจับกิจกรรมเครือข่ายที่อาจเป็นอันตรายและสามารถสกัดกั้นได้"
        },
        "explanation": {
          "en": "An IPS can take preventive action, such as dropping traffic; an IDS primarily detects and alerts.",
          "th": "IPS สามารถป้องกันด้วยการทิ้งทราฟฟิกได้ ส่วน IDS เน้นตรวจจับและแจ้งเตือน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network security controls",
        "sources": [
          "content/isc2-cc-2026/reading/domain-4.md",
          "ISC2 Update 2026/Domain 4/Domain 4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-002-term-whaling",
        "targetId": "MATCH-CC26-002-target-whaling",
        "term": {
          "en": "Whaling",
          "th": "ฟิชชิงที่มุ่งเป้าบุคคลระดับสูง"
        },
        "description": {
          "en": "A targeted phishing attack directed at senior executives or other high-profile individuals.",
          "th": "การโจมตีฟิชชิงแบบเจาะจงผู้บริหารระดับสูงหรือบุคคลสำคัญ"
        },
        "explanation": {
          "en": "Whaling is a targeted phishing subtype defined by the high-profile victim, rather than the communication channel.",
          "th": "Whaling เป็นฟิชชิงแบบเจาะจงที่จำแนกจากการมุ่งเป้าเหยื่อระดับสูง ไม่ใช่ช่องทางการสื่อสาร"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering",
        "sources": [
          "content/isc2-cc-2026/reading/domain-2.md",
          "ISC2 Update 2026/Domain 2/Domain 2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-002-term-hash",
        "targetId": "MATCH-CC26-002-target-hash",
        "term": {
          "en": "Hashing",
          "th": "การแฮช"
        },
        "description": {
          "en": "Produces a fixed-length digest for a chosen hash algorithm and can support integrity verification.",
          "th": "สร้างค่าไดเจสต์ความยาวคงที่ตามอัลกอริทึมแฮชที่เลือก และใช้สนับสนุนการตรวจสอบความครบถ้วนของข้อมูลได้"
        },
        "explanation": {
          "en": "Compare a computed digest with a trusted reference to detect changes. Hashing does not encrypt data or prove the sender by itself.",
          "th": "เปรียบเทียบค่าแฮชที่คำนวณได้กับค่าอ้างอิงที่เชื่อถือได้เพื่อตรวจการเปลี่ยนแปลง การแฮชไม่ใช่การเข้ารหัสและไม่ยืนยันผู้ส่งได้ด้วยตัวเอง"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data security: hashing",
        "sources": [
          "content/isc2-cc-2026/reading/domain-5.md",
          "ISC2 Update 2026/Domain 5/Domain 5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-002-term-rto",
        "targetId": "MATCH-CC26-002-target-rto",
        "term": {
          "en": "Recovery Time Objective (RTO)",
          "th": "เป้าหมายระยะเวลาการกู้คืน (RTO)"
        },
        "description": {
          "en": "Defines the target time within which a disrupted service or system should be restored.",
          "th": "กำหนดเป้าหมายระยะเวลาที่ควรกู้คืนบริการหรือระบบที่หยุดชะงักให้กลับมาใช้งานได้"
        },
        "explanation": {
          "en": "RTO concerns restoration time; RPO concerns acceptable data loss. Both are objectives, not guarantees of actual recovery.",
          "th": "RTO เกี่ยวกับเวลากู้คืน ส่วน RPO เกี่ยวกับข้อมูลสูญเสียที่ยอมรับได้ ทั้งสองเป็นเป้าหมาย ไม่ใช่การรับประกันผลการกู้คืน"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Disaster recovery objectives",
        "sources": [
          "content/isc2-cc-2026/reading/domain-2.md",
          "ISC2 Update 2026/Domain 2/Domain 2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-003",
    "difficulty": "easy",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "2.2",
      "3.1",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "examTip": {
      "en": "Distinguish protective controls by what they safeguard: Non-repudiation proves origin, VPN protects data in transit, and Data Masking conceals sensitive fields in place.",
      "th": "แยกมาตรการตามสิ่งที่ปกป้อง: Non-repudiation พิสูจน์ผู้กระทำ, VPN ปกป้องข้อมูลระหว่างส่ง และ Data Masking ปิดบังข้อมูลอ่อนไหวในฟิลด์"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-003-term-non-repudiation",
        "targetId": "MATCH-CC26-003-target-non-repudiation",
        "term": {
          "en": "Non-repudiation",
          "th": "การปฏิเสธความรับผิดไม่ได้ (Non-repudiation)"
        },
        "description": {
          "en": "Prevents someone from denying having sent a message or completed a transaction.",
          "th": "ป้องกันไม่ให้ผู้ส่งข้อความหรือผู้ทำธุรกรรมปฏิเสธการกระทำของตนในภายหลัง"
        },
        "explanation": {
          "en": "Non-repudiation links an action to a verified identity using cryptographic evidence such as digital signatures and audit logs. Unlike simple hashing, which only checks integrity, non-repudiation proves origin.",
          "th": "Non-repudiation เชื่อมโยงการกระทำเข้ากับตัวตนที่ยืนยันแล้วด้วยหลักฐานเชิงวิทยาการรหัสลับ เช่น ลายเซ็นดิจิทัลและบันทึกการตรวจสอบ ต่างจากการแฮชทั่วไปที่ตรวจได้เพียงความถูกต้องครบถ้วนของข้อมูล"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Non-repudiation",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md",
          "data/exam-version-info.js"
        ]
      },
      {
        "termId": "MATCH-CC26-003-term-bia",
        "targetId": "MATCH-CC26-003-target-bia",
        "term": {
          "en": "Business Impact Analysis (BIA)",
          "th": "การวิเคราะห์ผลกระทบทางธุรกิจ (BIA)"
        },
        "description": {
          "en": "Identifies critical business functions and evaluates the impact of outages.",
          "th": "ระบุหน้าที่สำคัญทางธุรกิจและประเมินผลกระทบเมื่อระบบหยุดชะงัก"
        },
        "explanation": {
          "en": "A BIA establishes recovery priorities and informs targets such as RTO and RPO before continuity and disaster recovery plans are finalized. It focuses on disruption consequences rather than technical root-cause analysis.",
          "th": "BIA ใช้จัดลำดับความสำคัญในการกู้คืนและกำหนดเป้าหมายอย่าง RTO และ RPO ก่อนจัดทำแผนความต่อเนื่องและแผนกู้คืนภัยพิบัติ โดยมุ่งเน้นผลกระทบจากการหยุดชะงัก ไม่ใช่การสืบหาสาเหตุเชิงเทคนิค"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Business Impact Analysis (BIA)",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-003-term-deprovisioning",
        "targetId": "MATCH-CC26-003-target-deprovisioning",
        "term": {
          "en": "Deprovisioning",
          "th": "การเพิกถอนบัญชีและสิทธิ์ (Deprovisioning)"
        },
        "description": {
          "en": "Revokes user accounts and access privileges when they are no longer needed.",
          "th": "เพิกถอนบัญชีผู้ใช้และสิทธิ์การเข้าถึงเมื่อไม่มีความจำเป็นต้องใช้งานแล้ว"
        },
        "explanation": {
          "en": "Timely deprovisioning is the closing stage of the Joiner-Mover-Leaver (JML) identity lifecycle and prevents orphaned accounts from being abused. Provisioning creates access at onboarding, whereas deprovisioning removes it.",
          "th": "Deprovisioning คือขั้นตอนปิดท้ายของวงจรชีวิตตัวตน (JML) เพื่อป้องกันบัญชีค้างที่อาจถูกนำไปใช้ในทางมิชอบ โดย Provisioning คือการสร้างและมอบสิทธิ์ ส่วน Deprovisioning คือการถอนสิทธิ์ออก"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Identity deprovisioning",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "ISC2 Update 2026/Domain 3/D3 sum.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-003-term-vpn",
        "targetId": "MATCH-CC26-003-target-vpn",
        "term": {
          "en": "Virtual Private Network (VPN)",
          "th": "เครือข่ายส่วนตัวเสมือน (VPN)"
        },
        "description": {
          "en": "Creates an encrypted communication tunnel across an untrusted public network.",
          "th": "สร้างช่องทางสื่อสารที่เข้ารหัสผ่านเครือข่ายสาธารณะที่ไม่น่าเชื่อถือ"
        },
        "explanation": {
          "en": "A VPN protects confidentiality and integrity for data in transit across public networks such as the internet, commonly enabling secure remote access or site-to-site links.",
          "th": "VPN ช่วยรักษาความลับและความถูกต้องครบถ้วนของข้อมูลระหว่างส่งผ่านเครือข่ายสาธารณะอย่างอินเทอร์เน็ต โดยนิยมใช้สำหรับการเข้าถึงระยะไกลหรือเชื่อมโยงระหว่างสาขาอย่างปลอดภัย"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Secure remote communication (VPN)",
        "sources": [
          "ISC2 Update 2026/Domain 4/D4 sum.md",
          "content/isc2-cc-2026/reading/domain-4.md",
          "data/exam-version-info.js"
        ]
      },
      {
        "termId": "MATCH-CC26-003-term-data-masking",
        "targetId": "MATCH-CC26-003-target-data-masking",
        "term": {
          "en": "Data Masking",
          "th": "การพรางข้อมูล (Data Masking)"
        },
        "description": {
          "en": "Conceals or replaces sensitive data fields to hide original values.",
          "th": "ปิดบังหรือแทนที่ช่องข้อมูลอ่อนไหวเพื่อซ่อนค่าจริง"
        },
        "explanation": {
          "en": "Data masking hides real values while keeping the format usable for display or testing (for example, showing only the last four digits). Unlike data sanitization, which permanently removes data at disposal, masking preserves record usability.",
          "th": "การพรางข้อมูลซ่อนค่าจริงโดยยังคงรูปแบบที่ใช้งานได้สำหรับการแสดงผลหรือการทดสอบ (เช่น แสดงเฉพาะ 4 หลักสุดท้าย) ต่างจากการทำลายข้อมูล (Sanitization) ที่ลบข้อมูลอย่างถาวรเมื่อหมดอายุการใช้งาน"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data masking",
        "sources": [
          "ISC2 Update 2026/Domain 5/D5 Example.md",
          "content/isc2-cc-2026/reading/domain-5.md",
          "data/exam-version-info.js"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-004",
    "difficulty": "easy",
    "domains": [
      1,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "1.3",
      "3.2",
      "4.2",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "examTip": {
      "en": "Remember governance boundaries: a Security Policy states management's mandatory intent, Risk Transfer shifts financial loss without removing accountability, and PoLP limits user permissions.",
      "th": "จำขอบเขตให้แม่น: Security Policy คือทิศทางบังคับจากผู้บริหาร, Risk Transfer โอนภาระการเงินแต่ไม่ได้โอนความรับผิดชอบทางกฎหมาย และ PoLP จำกัดสิทธิ์ให้เท่าที่จำเป็น"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-004-term-risk-transfer",
        "targetId": "MATCH-CC26-004-target-risk-transfer",
        "term": {
          "en": "Risk Transfer",
          "th": "การโอนย้ายความเสี่ยง (Risk Transfer)"
        },
        "description": {
          "en": "Shifts financial exposure from potential security losses to a third party.",
          "th": "ผลักภาระความเสียหายทางการเงินจากเหตุความปลอดภัยไปยังบุคคลที่สาม"
        },
        "explanation": {
          "en": "Risk transfer (also called risk sharing) reduces financial impact via contracts or insurance, whereas risk mitigation deploys controls and risk avoidance stops the risky activity entirely. Legal and reputational accountability still remain with the organization.",
          "th": "การโอนย้ายความเสี่ยงช่วยลดภาระทางการเงินผ่านสัญญาหรือประกันภัย ต่างจากการบรรเทาความเสี่ยงที่ใช้มาตรการควบคุมและการหลีกเลี่ยงที่ยุติกิจกรรมนั้น ทั้งนี้องค์กรยังคงต้องรับผิดชอบต่อกฎหมายและชื่อเสียงเช่นเดิม"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk treatment strategies",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-004-term-security-policy",
        "targetId": "MATCH-CC26-004-target-security-policy",
        "term": {
          "en": "Security Policy",
          "th": "นโยบายความมั่นคงปลอดภัย (Security Policy)"
        },
        "description": {
          "en": "States senior management's high-level, mandatory direction for protecting organizational assets.",
          "th": "กำหนดทิศทางระดับสูงที่มีผลบังคับจากผู้บริหารในการปกป้องทรัพย์สินองค์กร"
        },
        "explanation": {
          "en": "Policies sit at the top of the governance hierarchy to define what must be achieved. Standards specify mandatory technical baselines, procedures give step-by-step instructions, and guidelines offer optional advice.",
          "th": "นโยบายอยู่บนสุดของลำดับชั้นเอกสารเพื่อกำหนดว่าต้องบรรลุเป้าหมายใด ส่วนมาตรฐานกำหนดเกณฑ์บังคับเชิงเทคนิค ขั้นตอนปฏิบัติบอกวิธีทำทีละขั้น และแนวทางเป็นเพียงคำแนะนำไม่บังคับ"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Governance document hierarchy",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md",
          "data/exam-version-info.js"
        ]
      },
      {
        "termId": "MATCH-CC26-004-term-polp",
        "targetId": "MATCH-CC26-004-target-polp",
        "term": {
          "en": "Principle of Least Privilege (PoLP)",
          "th": "หลักการให้สิทธิ์เท่าที่จำเป็น (PoLP)"
        },
        "description": {
          "en": "Limits users and systems to only the permissions required for authorized tasks.",
          "th": "จำกัดสิทธิ์ของผู้ใช้และระบบให้มีเพียงเท่าที่จำเป็นต่องานที่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "PoLP shrinks the blast radius of compromised accounts or human errors by removing unnecessary administrative rights. Unlike Separation of Duties, which splits tasks across people, PoLP bounds what a single account can do.",
          "th": "PoLP ช่วยลดขอบเขตความเสียหายหากบัญชีถูกยึดหรือเกิดความผิดพลาดโดยไม่ให้สิทธิ์เกินจำเป็น ต่างจาก Separation of Duties ที่แบ่งงานออกเป็นหลายคน ส่วน PoLP จำกัดขอบเขตสิทธิ์ของแต่ละบัญชี"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Principle of Least Privilege (PoLP)",
        "sources": [
          "data/exam-version-info.js",
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-004-term-dmz",
        "targetId": "MATCH-CC26-004-target-dmz",
        "term": {
          "en": "Demilitarized Zone (DMZ)",
          "th": "โซนแยกบริการภายนอก (DMZ)"
        },
        "description": {
          "en": "Isolates public-facing servers in a buffer subnet between external and internal networks.",
          "th": "แยกเซิร์ฟเวอร์ที่เปิดบริการภายนอกไว้ในเครือข่ายย่อยกันชนระหว่างภายนอกกับภายใน"
        },
        "explanation": {
          "en": "A DMZ adds a controlled perimeter layer so external visitors can reach public services without direct access to internal databases or workstations, limiting lateral movement if a public server is compromised.",
          "th": "DMZ เพิ่มชั้นกั้นที่ควบคุมทราฟฟิกให้ผู้ใช้ภายนอกเข้าถึงบริการสาธารณะได้โดยไม่เข้าถึงระบบภายในโดยตรง ช่วยจำกัดความเสียหายหากเซิร์ฟเวอร์หน้าด่านถูกเจาะ"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Demilitarized Zone (DMZ) architecture",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "ISC2 Update 2026/Domain 4/D4 sum.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-004-term-siem",
        "targetId": "MATCH-CC26-004-target-siem",
        "term": {
          "en": "Security Information and Event Management (SIEM)",
          "th": "ระบบจัดการข้อมูลและเหตุการณ์ด้านความปลอดภัย (SIEM)"
        },
        "description": {
          "en": "Collects and correlates logs from multiple systems for centralized security monitoring.",
          "th": "รวบรวมและเชื่อมโยงบันทึกเหตุการณ์จากหลายระบบเพื่อเฝ้าระวังความปลอดภัยจากศูนย์กลาง"
        },
        "explanation": {
          "en": "A SIEM platform turns scattered firewall, endpoint, and identity logs into correlated security alerts for SOC triage. While individual devices generate raw logs, SIEM correlates patterns across sources.",
          "th": "SIEM แปลงบันทึกที่กระจัดกระจายจากไฟร์วอลล์ เครื่องลูกข่าย และระบบตัวตนให้เป็นการแจ้งเตือนที่เชื่อมโยงกันสำหรับทีม SOC ช่วยเห็นภาพรวมการโจมตีข้ามหลายระบบได้ดีกว่าการดูล็อกแยกทีละเครื่อง"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Logging, monitoring, and SIEM",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "ISC2 Update 2026/Domain 5/D5 sum.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-005",
    "difficulty": "moderate",
    "domains": [
      1,
      2,
      3,
      5
    ],
    "objectives": [
      "1.4",
      "2.3",
      "3.1",
      "3.2",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "examTip": {
      "en": "Contrast IAM governance controls carefully: Access Review audits permissions periodically over time, while Separation of Duties splits a critical workflow across multiple people.",
      "th": "แยกมาตรการ IAM ให้ชัด: Access Review คือการตรวจทบทวนสิทธิ์ตามรอบเวลา ส่วน Separation of Duties คือการแบ่งขั้นตอนงานสำคัญให้หลายคนช่วยกันทำ"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-005-term-compensating",
        "targetId": "MATCH-CC26-005-target-compensating",
        "term": {
          "en": "Compensating Control",
          "th": "มาตรการควบคุมเพื่อชดเชย (Compensating Control)"
        },
        "description": {
          "en": "Provides alternative risk reduction when a primary security control cannot be implemented.",
          "th": "ให้มาตรการทางเลือกเพื่อลดความเสี่ยงเมื่อไม่สามารถใช้มาตรการหลักได้"
        },
        "explanation": {
          "en": "Compensating controls are commonly applied when legacy or End-of-Life systems cannot receive vendor patches—for example, isolating the host on a restricted VLAN with strict firewall rules.",
          "th": "มาตรการชดเชยมักถูกนำมาใช้กับระบบเก่าหรือระบบที่สิ้นสุดการสนับสนุน (EOL) ที่ไม่สามารถอัปเดตแพตช์ได้ เช่น การแยกเครื่องไว้ใน VLAN เฉพาะและจำกัดทราฟฟิกอย่างเข้มงวดแทน"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Security control functions",
        "sources": [
          "ISC2 Update 2026/Domain 1/D1 sum.md",
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-005-term-pretexting",
        "targetId": "MATCH-CC26-005-target-pretexting",
        "term": {
          "en": "Pretexting",
          "th": "การสร้างเรื่องอ้างเพื่อหลอกลวง (Pretexting)"
        },
        "description": {
          "en": "Uses a fabricated scenario or persona to deceive targets into disclosing information.",
          "th": "สร้างเรื่องราวหรือบทบาทสมมติเพื่อหลอกให้เป้าหมายเปิดเผยข้อมูล"
        },
        "explanation": {
          "en": "Pretexting succeeds by manufacturing trust or urgency through a believable cover story, such as pretending to be an external auditor or vendor. Unlike baiting, which lures victims with physical media or downloads, pretexting relies on an invented narrative.",
          "th": "Pretexting อาศัยการสร้างเรื่องราวหรือบทบาทสมมติที่น่าเชื่อถือ เช่น แอบอ้างเป็นผู้ตรวจสอบภายนอกหรือคู่ค้า เพื่อสร้างความไว้วางใจหรือความเร่งด่วน ต่างจาก Baiting ที่ใช้สื่อหรือสิ่งของล่อใจ"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering techniques",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "ISC2 Update 2026/Domain 2/D2 sum.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-005-term-access-review",
        "targetId": "MATCH-CC26-005-target-access-review",
        "term": {
          "en": "Access Review",
          "th": "การทบทวนสิทธิ์การเข้าถึง (Access Review)"
        },
        "description": {
          "en": "Periodically audits user accounts and permissions to confirm they remain appropriate.",
          "th": "ตรวจสอบบัญชีผู้ใช้และสิทธิ์เป็นระยะเพื่อยืนยันความเหมาะสมกับหน้าที่ปัจจุบัน"
        },
        "explanation": {
          "en": "Regular access reviews detect privilege creep, dormant accounts, and outdated entitlements after employees transfer teams. Deprovisioning removes access upon departure, whereas access reviews catch drift continuously.",
          "th": "การทบทวนสิทธิ์เป็นระยะช่วยตรวจพบการสะสมสิทธิ์เกินจำเป็น (Privilege Creep) และบัญชีที่ไม่ได้ใช้งานเมื่อพนักงานย้ายแผนก ต่างจาก Deprovisioning ที่ทำเมื่อพนักงานลาออก"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Access review and recertification",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "ISC2 Update 2026/Domain 3/D3 sum.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-005-term-sod",
        "targetId": "MATCH-CC26-005-target-sod",
        "term": {
          "en": "Separation of Duties (SoD)",
          "th": "การแบ่งแยกหน้าที่ (SoD)"
        },
        "description": {
          "en": "Divides a critical workflow across multiple people to prevent fraud or abuse.",
          "th": "แบ่งขั้นตอนงานสำคัญให้หลายคนร่วมดำเนินการเพื่อป้องกันการทุจริตหรือใช้อำนาจโดยมิชอบ"
        },
        "explanation": {
          "en": "Separation of Duties (also called Segregation of Duties) prevents fraud and conflict of interest by dividing initiation, approval, and verification across different people—such as separating payment requestors from payment approvers.",
          "th": "Separation of Duties (หรือ Segregation of Duties) ป้องกันการทุจริตและผลประโยชน์ทับซ้อนด้วยการแยกผู้สร้างรายการ ผู้อนุมัติ และผู้ตรวจสอบออกจากกัน เช่น แยกคนขอเบิกเงินออกจากคนอนุมัติจ่าย"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Separation of Duties (SoD)",
        "sources": [
          "data/exam-version-info.js",
          "ISC2 Update 2026/Domain 3/D3 sum.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-005-term-chain-of-custody",
        "targetId": "MATCH-CC26-005-target-chain-of-custody",
        "term": {
          "en": "Chain of Custody",
          "th": "บันทึกการครอบครองและส่งมอบหลักฐาน (Chain of Custody)"
        },
        "description": {
          "en": "Documents everyone who collected, handled, transferred, or stored digital evidence.",
          "th": "บันทึกประวัติทุกคนที่จัดเก็บ เคลื่อนย้าย หรือดูแลพยานหลักฐานดิจิทัล"
        },
        "explanation": {
          "en": "Chain of custody proves that evidence was not altered or tampered with from collection through investigation and court presentation. Any undocumented gap can render forensic evidence inadmissible.",
          "th": "Chain of Custody พิสูจน์ได้ว่าพยานหลักฐานไม่ถูกแก้ไขหรือปลอมแปลงตั้งแต่ขั้นตอนจัดเก็บจนถึงชั้นศาล หากมีช่วงเวลาที่ขาดบันทึกอาจทำให้หลักฐานถูกปฏิเสธในทางกฎหมายได้"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Evidence handling and chain of custody",
        "sources": [
          "ISC2 Update 2026/Domain 5/D5 surm.md",
          "ISC2 Update 2026/Domain 5/D5 Example.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-006",
    "difficulty": "moderate",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.5",
      "2.4",
      "3.2",
      "4.2",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "examTip": {
      "en": "Notice action verbs in ISC2 questions: 'researching and verifying' signals Due Diligence, 'early warning of rising exposure' signals KRI, and 'clearance vs. labels' signals MAC.",
      "th": "สังเกตคำสำคัญในข้อสอบ ISC2: การสืบค้นและตรวจพิสูจน์คือ Due Diligence, สัญญาณเตือนความเสี่ยงล่วงหน้าคือ KRI และระดับการเข้าถึงเทียบป้ายชั้นความลับคือ MAC"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-006-term-due-diligence",
        "targetId": "MATCH-CC26-006-target-due-diligence",
        "term": {
          "en": "Due Diligence",
          "th": "การตรวจสอบและสืบค้นอย่างรอบคอบ (Due Diligence)"
        },
        "description": {
          "en": "Researches, audits, and verifies that security controls and vendor practices work properly.",
          "th": "สืบค้น ตรวจสอบ และพิสูจน์ว่ามาตรการความปลอดภัยและแนวปฏิบัติของผู้ให้บริการทำงานได้จริง"
        },
        "explanation": {
          "en": "Due diligence is the investigative and verification work—checking controls, reviewing vendor audits, and assessing risks—whereas due care refers to taking reasonable, responsible action to implement and maintain those safeguards.",
          "th": "Due Diligence คือการตรวจสอบ สืบค้น และพิสูจน์ข้อเท็จจริง เช่น การตรวจประเมินผู้ให้บริการและการทดสอบมาตรการ ส่วน Due Care คือการลงมือปฏิบัติและดูแลรักษาความปลอดภัยอย่างเหมาะสมและรับผิดชอบ"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "Due care and due diligence",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "ISC2 Update 2026/Domain 1/D1 sum.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-006-term-kri",
        "targetId": "MATCH-CC26-006-target-kri",
        "term": {
          "en": "Key Risk Indicator (KRI)",
          "th": "ตัวชี้วัดความเสี่ยงหลัก (KRI)"
        },
        "description": {
          "en": "Signals rising organizational risk exposure before it exceeds acceptable tolerance.",
          "th": "ส่งสัญญาณเตือนเมื่อระดับความเสี่ยงขององค์กรเพิ่มขึ้นใกล้เกินเกณฑ์ที่ยอมรับได้"
        },
        "explanation": {
          "en": "KRIs highlight emerging risk trends (such as a growing backlog of unpatched critical servers) before a major incident occurs. By contrast, Key Performance Indicators (KPIs) measure how effectively a security process meets operational goals.",
          "th": "KRI ชี้ให้เห็นแนวโน้มความเสี่ยงที่กำลังก่อตัว (เช่น จำนวนเซิร์ฟเวอร์ที่ยังไม่ได้แพตช์ช่องโหว่ร้ายแรงเพิ่มขึ้น) ก่อนเกิดเหตุรุนแรง ต่างจาก KPI ที่วัดประสิทธิภาพการทำงานว่าบรรลุเป้าหมายปฏิบัติการหรือไม่"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Key Risk Indicators (KRI)",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "ISC2 Update 2026/Domain 2/D2 sum.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-006-term-mac",
        "targetId": "MATCH-CC26-006-target-mac",
        "term": {
          "en": "Mandatory Access Control (MAC)",
          "th": "การควบคุมการเข้าถึงแบบบังคับ (MAC)"
        },
        "description": {
          "en": "Controls access centrally by matching user security clearances against object classification labels.",
          "th": "ควบคุมการเข้าถึงจากส่วนกลางโดยเทียบระดับสิทธิ์ของผู้ใช้กับป้ายชั้นความลับของทรัพยากร"
        },
        "explanation": {
          "en": "In MAC, only system administrators can set classification labels and clearances, and end users cannot share files at their own discretion. This contrasts with DAC, where resource owners control permissions, and RBAC, which relies on job roles.",
          "th": "ในระบบ MAC มีเพียงผู้ดูแลระบบส่วนกลางเท่านั้นที่กำหนดป้ายชั้นความลับและระดับสิทธิ์ ผู้ใช้ไม่สามารถแชร์ไฟล์ให้ผู้อื่นเองได้ ต่างจาก DAC ที่เจ้าของไฟล์กำหนดสิทธิ์เอง และ RBAC ที่อิงตามบทบาทงาน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access control models (MAC)",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "ISC2 Update 2026/Domain 3/D3 sum.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-006-term-microsegmentation",
        "targetId": "MATCH-CC26-006-target-microsegmentation",
        "term": {
          "en": "Micro-segmentation",
          "th": "การแบ่งส่วนเครือข่ายแบบละเอียด (Micro-segmentation)"
        },
        "description": {
          "en": "Applies granular traffic policies to individual workloads to limit lateral movement.",
          "th": "บังคับใช้นโยบายทราฟฟิกระดับแต่ละเวิร์กโหลดเพื่อจำกัดการเคลื่อนที่แนวขวางภายในเครือข่าย"
        },
        "explanation": {
          "en": "Micro-segmentation aligns closely with Zero Trust by isolating individual workloads rather than relying solely on broad perimeter firewalls or coarse VLAN boundaries, slowing attackers who breach an internal host.",
          "th": "Micro-segmentation สอดคล้องกับแนวคิด Zero Trust โดยแยกควบคุมระดับแต่ละเวิร์กโหลดแทนการพึ่งพาไฟร์วอลล์รอบนอกหรือการแบ่ง VLAN แบบหยาบ ช่วยสกัดไม่ให้ผู้โจมตีลุกลามข้ามเครื่องภายในได้ง่าย"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Micro-segmentation and east-west control",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "ISC2 Update 2026/Domain 4/D4 sum.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-006-term-purple-teaming",
        "targetId": "MATCH-CC26-006-target-purple-teaming",
        "term": {
          "en": "Purple Teaming",
          "th": "การทดสอบร่วมระหว่างทีมโจมตีและทีมป้องกัน (Purple Teaming)"
        },
        "description": {
          "en": "Pairs offensive testers and defensive analysts collaboratively to strengthen threat detection.",
          "th": "ให้ทีมโจมตีจำลองและทีมป้องกันทำงานร่วมกันเพื่อปรับปรุงการตรวจจับภัยคุกคาม"
        },
        "explanation": {
          "en": "Purple teaming bridges Red Team (adversarial attack simulation) and Blue Team (defense and response) through open feedback loops, directly improving SIEM alerts, detection rules, and response playbooks.",
          "th": "Purple Teaming เชื่อมการทำงานระหว่างทีมแดง (จำลองการโจมตี) กับทีมน้ำเงิน (ป้องกันและเฝ้าระวัง) ด้วยการแลกเปลี่ยนข้อมูลแบบเปิด เพื่อปรับปรุงกฎการแจ้งเตือนของ SIEM และขั้นตอนรับมือให้แม่นยำขึ้น"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Security readiness testing (Blue, Red, Purple)",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "ISC2 Update 2026/Domain 5/D5 sum.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-007",
    "difficulty": "moderate",
    "domains": [
      1,
      2,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "2.1",
      "4.1",
      "4.3",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "examTip": {
      "en": "Watch for classic ISC2 distinctions: MFA requires different factor categories (not two passwords), and an IDS alerts passively rather than blocking traffic like an IPS.",
      "th": "ระวังจุดหลอกยอดนิยมในข้อสอบ ISC2: MFA ต้องใช้ปัจจัยคนละประเภทกัน (ไม่ใช่รหัสผ่านสองชุด) และ IDS เน้นตรวจจับแจ้งเตือนไม่ได้บล็อกทราฟฟิกอัตโนมัติเหมือน IPS"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-007-term-mfa",
        "targetId": "MATCH-CC26-007-target-mfa",
        "term": {
          "en": "Multi-Factor Authentication (MFA)",
          "th": "การยืนยันตัวตนหลายปัจจัย (MFA)"
        },
        "description": {
          "en": "Requires two or more different authentication factors to verify identity.",
          "th": "กำหนดให้ใช้ปัจจัยการยืนยันตัวตนต่างประเภทกันอย่างน้อยสองปัจจัย"
        },
        "explanation": {
          "en": "True MFA combines distinct factor types—something you know, something you have, or something you are. Requiring a password plus a PIN is multi-step single-factor authentication because both rely only on knowledge.",
          "th": "MFA ที่แท้จริงต้องผสานปัจจัยต่างประเภทกัน (สิ่งที่รู้ สิ่งที่มี หรือสิ่งที่เป็น) การใช้รหัสผ่านคู่กับ PIN เป็นเพียงการยืนยันหลายขั้นตอนจากปัจจัยประเภทเดียว ไม่ใช่ MFA"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Multi-Factor Authentication (MFA)",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md",
          "content/isc2-cc-2026/vocabulary/confusing-terms.md"
        ]
      },
      {
        "termId": "MATCH-CC26-007-term-risk-register",
        "targetId": "MATCH-CC26-007-target-risk-register",
        "term": {
          "en": "Risk Register",
          "th": "ทะเบียนความเสี่ยง (Risk Register)"
        },
        "description": {
          "en": "Records identified organizational risks, their likelihood, impact, owners, and treatment status.",
          "th": "บันทึกความเสี่ยงขององค์กรที่ระบุไว้ โอกาสเกิด ผลกระทบ ผู้รับผิดชอบ และสถานะการจัดการ"
        },
        "explanation": {
          "en": "A risk register is a core GRC artifact that gives management continuous visibility into open risks and remediation progress. Unlike a one-time audit report, it is actively updated as threats and controls evolve.",
          "th": "Risk Register เป็นเครื่องมือสำคัญด้าน GRC ที่ช่วยให้ผู้บริหารมองเห็นภาพรวมความเสี่ยงและความคืบหน้าในการแก้ไขอย่างต่อเนื่อง ต่างจากรายงานตรวจสอบแบบครั้งเดียวเพราะต้องปรับปรุงให้เป็นปัจจุบันเสมอ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "GRC tools and the Risk Register",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "ISC2 Update 2026/Domain 2/D2 sum.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-007-term-ids",
        "targetId": "MATCH-CC26-007-target-ids",
        "term": {
          "en": "Intrusion Detection System (IDS)",
          "th": "ระบบตรวจจับการบุกรุก (IDS)"
        },
        "description": {
          "en": "Detects suspicious network or host activity and generates alerts.",
          "th": "ตรวจจับกิจกรรมเครือข่ายหรือโฮสต์ที่น่าสงสัยและสร้างการแจ้งเตือน"
        },
        "explanation": {
          "en": "An IDS operates as a passive detective control that alerts analysts to potential attacks. By contrast, an Intrusion Prevention System (IPS) sits inline and can actively drop malicious packets or terminate connections.",
          "th": "IDS เป็นมาตรการตรวจจับแบบเฝ้าสังเกต (Detective) ที่ส่งการแจ้งเตือนให้ผู้ดูแลระบบ ต่างจาก IPS ที่วางขวางเส้นทางทราฟฟิกและสามารถทิ้งแพ็กเก็ตหรือตัดการเชื่อมต่อที่เป็นอันตรายได้ทันที"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network threat detection (IDS)",
        "sources": [
          "ISC2 Update 2026/Domain 4/D4 sum.md",
          "content/isc2-cc-2026/reading/domain-4.md",
          "data/exam-version-info.js"
        ]
      },
      {
        "termId": "MATCH-CC26-007-term-shared-responsibility",
        "targetId": "MATCH-CC26-007-target-shared-responsibility",
        "term": {
          "en": "Shared Responsibility Model",
          "th": "แบบจำลองความรับผิดชอบร่วมกัน (Shared Responsibility Model)"
        },
        "description": {
          "en": "Defines security responsibilities between cloud providers and customers.",
          "th": "กำหนดขอบเขตหน้าที่ด้านความปลอดภัยระหว่างผู้ให้บริการคลาวด์กับลูกค้า"
        },
        "explanation": {
          "en": "While the cloud provider always secures physical data centers and underlying hardware, responsibility for operating systems and applications shifts across IaaS, PaaS, and SaaS—and the customer always remains accountable for its data and user access.",
          "th": "แม้ผู้ให้บริการคลาวด์จะดูแลศูนย์ข้อมูลและฮาร์ดแวร์พื้นฐานเสมอ แต่ภาระการดูแลระบบปฏิบัติการและแอปพลิเคชันจะต่างกันตาม IaaS, PaaS และ SaaS โดยลูกค้ายังคงต้องรับผิดชอบข้อมูลและการจัดการสิทธิ์ผู้ใช้เสมอ"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud Shared Responsibility Model",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md",
          "data/exam-version-info.js"
        ]
      },
      {
        "termId": "MATCH-CC26-007-term-change-management",
        "targetId": "MATCH-CC26-007-target-change-management",
        "term": {
          "en": "Change Management",
          "th": "การจัดการการเปลี่ยนแปลง (Change Management)"
        },
        "description": {
          "en": "Controls and documents changes to information systems.",
          "th": "ควบคุมและบันทึกการปรับปรุงเปลี่ยนแปลงระบบสารสนเทศอย่างเป็นระบบ"
        },
        "explanation": {
          "en": "Structured change management (often overseen by a Change Advisory Board) requires risk review and rollback plans before modifying production assets, preventing configuration drift and unapproved security regressions.",
          "th": "การจัดการการเปลี่ยนแปลงอย่างเป็นระบบ (มักมีคณะกรรมการ CAB ร่วมพิจารณา) กำหนดให้ประเมินความเสี่ยงและมีแผนย้อนกลับก่อนปรับแก้ระบบจริง เพื่อป้องกันการตั้งค่าคลาดเคลื่อนและช่องโหว่ที่ไม่ได้รับอนุญาต"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Configuration and change management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md",
          "data/exam-version-info.js"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-008",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-008-term-confidentiality",
        "targetId": "MATCH-CC26-008-target-confidentiality",
        "term": {
          "en": "Confidentiality",
          "th": "ความลับของข้อมูล (Confidentiality)"
        },
        "description": {
          "en": "Protects information from unauthorized disclosure or viewing.",
          "th": "ปกป้องข้อมูลไม่ให้ถูกเปิดเผยหรือเข้าชมโดยไม่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "Confidentiality ensures sensitive records are accessible only to authorized parties through controls such as encryption and access restrictions. Unlike integrity, it focuses on preventing exposure rather than tampering.",
          "th": "Confidentiality ทำให้มั่นใจว่าผู้มีสิทธิ์เท่านั้นที่เข้าถึงข้อมูลอ่อนไหวได้ผ่านการเข้ารหัสและจำกัดสิทธิ์ ต่างจาก Integrity ที่เน้นป้องกันการแก้ไขข้อมูลโดยมิชอบ"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "CIA Triad: Confidentiality",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-008-term-integrity",
        "targetId": "MATCH-CC26-008-target-integrity",
        "term": {
          "en": "Integrity",
          "th": "ความครบถ้วนถูกต้องของข้อมูล (Integrity)"
        },
        "description": {
          "en": "Ensures data remains accurate, complete, and unaltered without authorization.",
          "th": "รับรองว่าข้อมูลยังคงถูกต้อง ครบถ้วน และไม่ถูกแก้ไขโดยมิชอบ"
        },
        "explanation": {
          "en": "Integrity safeguards information from accidental corruption or malicious modification using hashes, digital signatures, and change controls. It verifies trustworthiness rather than hiding content.",
          "th": "Integrity ป้องกันข้อมูลจากการถูกแก้ไขหรือเสียหายโดยไม่ตั้งใจและจากการโจมตี ด้วยแฮช ลายเซ็นดิจิทัล และการควบคุมการเปลี่ยนแปลง"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "CIA Triad: Integrity",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-008-term-availability",
        "targetId": "MATCH-CC26-008-target-availability",
        "term": {
          "en": "Availability",
          "th": "ความพร้อมใช้งาน (Availability)"
        },
        "description": {
          "en": "Ensures authorized users can access systems and data when needed.",
          "th": "ทำให้ผู้ใช้ที่มีสิทธิ์สามารถเข้าถึงระบบและข้อมูลได้เมื่อต้องการ"
        },
        "explanation": {
          "en": "Availability relies on redundancy, backups, patching, and DDoS protection to minimize downtime. Even encrypted, accurate data fails business needs if systems are unreachable.",
          "th": "Availability อาศัยระบบสำรอง การสำรองข้อมูล และการป้องกัน DDoS เพื่อลดเวลาหยุดชะงัก เพราะข้อมูลที่ถูกต้องแต่เข้าถึงไม่ได้ย่อมกระทบธุรกิจ"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "CIA Triad: Availability",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-008-term-authentication",
        "targetId": "MATCH-CC26-008-target-authentication",
        "term": {
          "en": "Authentication",
          "th": "การยืนยันตัวตน (Authentication)"
        },
        "description": {
          "en": "Verifies the claimed identity of a user, device, or service.",
          "th": "ตรวจสอบและยืนยันตัวตนที่อ้างถึงของผู้ใช้ อุปกรณ์ หรือบริการ"
        },
        "explanation": {
          "en": "Authentication proves identity using factors such as passwords, tokens, or biometrics. It occurs after identification and before access permissions are evaluated.",
          "th": "Authentication พิสูจน์ตัวตนด้วยปัจจัยเช่น รหัสผ่าน โทเค็น หรือชีวมิติ โดยเกิดขึ้นหลังจากการระบุตัวตนและก่อนการตรวจสอบสิทธิ์เข้าถึง"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "AAA: Authentication",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-008-term-authorization",
        "targetId": "MATCH-CC26-008-target-authorization",
        "term": {
          "en": "Authorization",
          "th": "การกำหนดและตรวจสอบสิทธิ์ (Authorization)"
        },
        "description": {
          "en": "Determines which resources and actions an authenticated identity is permitted to use.",
          "th": "กำหนดว่าตัวตนที่ผ่านการยืนยันแล้วสามารถเข้าถึงทรัพยากรและกระทำสิ่งใดได้บ้าง"
        },
        "explanation": {
          "en": "Authorization enforces privileges after identity is proven—for example, allowing read access while denying deletion. Confusing it with authentication is a common exam mistake.",
          "th": "Authorization บังคับใช้สิทธิ์หลังจากยืนยันตัวตนแล้ว เช่น อนุญาตให้อ่านไฟล์แต่ไม่อนุญาตให้ลบ มักถูกสับสนกับ Authentication ในข้อสอบ"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "AAA: Authorization",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "CIA protects secrecy, accuracy, and uptime; Authentication verifies who you are, while Authorization checks what you may access.",
      "th": "CIA ดูแลความลับ ความถูกต้อง และความพร้อมใช้ ส่วน Authentication ตรวจตัวตน และ Authorization ตรวจสิทธิ์เข้าถึง"
    }
  },
  {
    "id": "MATCH-CC26-009",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.2",
      "3.1",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-009-term-risk-avoidance",
        "targetId": "MATCH-CC26-009-target-risk-avoidance",
        "term": {
          "en": "Risk Avoidance",
          "th": "การหลีกเลี่ยงความเสี่ยง (Risk Avoidance)"
        },
        "description": {
          "en": "Eliminates exposure by discontinuing or not starting a risky activity.",
          "th": "ขจัดการเผชิญความเสี่ยงโดยยุติหรือไม่เริ่มดำเนินกิจกรรมที่มีความเสี่ยงนั้น"
        },
        "explanation": {
          "en": "Risk avoidance removes a risk source altogether—such as retiring an unsafe legacy web service—whereas mitigation keeps operating with added safeguards.",
          "th": "Risk Avoidance ยุติต้นตอความเสี่ยงทั้งหมด เช่น ปิดบริการออนไลน์ที่ไม่ปลอดภัย ต่างจาก Mitigation ที่ยังคงให้บริการต่อพร้อมเพิ่มมาตรการควบคุม"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk treatment: Avoidance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-009-term-bcp",
        "targetId": "MATCH-CC26-009-target-bcp",
        "term": {
          "en": "Business Continuity Plan (BCP)",
          "th": "แผนความต่อเนื่องทางธุรกิจ (BCP)"
        },
        "description": {
          "en": "Keeps essential business operations running during and after a major disruption.",
          "th": "ช่วยให้การดำเนินงานสำคัญของธุรกิจดำเนินต่อไปได้ระหว่างและหลังเหตุขัดข้องรุนแรง"
        },
        "explanation": {
          "en": "BCP focuses on sustaining critical business processes (for example, using alternate sites or manual workarounds), while DRP focuses specifically on restoring IT infrastructure.",
          "th": "BCP มุ่งรักษาการทำงานหลักของธุรกิจให้เดินต่อได้ เช่น ใช้สถานที่สำรองหรือขั้นตอนสำรอง ต่างจาก DRP ที่เน้นกู้คืนระบบไอทีและข้อมูล"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Business Continuity Planning",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-009-term-provisioning",
        "targetId": "MATCH-CC26-009-target-provisioning",
        "term": {
          "en": "Provisioning",
          "th": "การจัดสรรบัญชีและสิทธิ์ (Provisioning)"
        },
        "description": {
          "en": "Creates user accounts and assigns initial access privileges during onboarding.",
          "th": "สร้างบัญชีผู้ใช้และมอบสิทธิ์การเข้าถึงเริ่มต้นเมื่อเข้าทำงานหรือเริ่มใช้งาน"
        },
        "explanation": {
          "en": "Provisioning establishes identity records and baseline permissions aligned with job roles. It is the opening phase of the Joiner-Mover-Leaver lifecycle, opposite to deprovisioning.",
          "th": "Provisioning เป็นขั้นตอนแรกของวงจรชีวิตตัวตน (JML) เพื่อสร้างบัญชีและมอบสิทธิ์ตามบทบาทงาน ตรงข้ามกับ Deprovisioning ที่เพิกถอนสิทธิ์เมื่อลาออก"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Identity provisioning",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-009-term-router",
        "targetId": "MATCH-CC26-009-target-router",
        "term": {
          "en": "Router",
          "th": "เราเตอร์ (Router)"
        },
        "description": {
          "en": "Forwards packets between different networks based on logical IP addresses.",
          "th": "ส่งต่อแพ็กเก็ตระหว่างเครือข่ายที่แตกต่างกันโดยอ้างอิงที่อยู่ IP เชิงตรรกะ"
        },
        "explanation": {
          "en": "A router operates at OSI Layer 3 (Network layer), separating broadcast domains and selecting paths across subnets or to the internet, unlike a Layer 2 switch.",
          "th": "เราเตอร์ทำงานที่ชั้น Network (Layer 3) เพื่อแยกโดเมนบรอดแคสต์และเลือกเส้นทางระหว่างเครือข่ายย่อย ต่างจากสวิตช์ชั้น 2 ที่ส่งต่อด้วย MAC Address"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network devices: Router",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-009-term-encryption",
        "targetId": "MATCH-CC26-009-target-encryption",
        "term": {
          "en": "Encryption",
          "th": "การเข้ารหัสลับ (Encryption)"
        },
        "description": {
          "en": "Converts readable plaintext into unreadable ciphertext using an algorithm and key.",
          "th": "แปลงข้อความปกติที่อ่านได้ให้เป็นข้อความเข้ารหัสด้วยอัลกอริทึมและกุญแจ"
        },
        "explanation": {
          "en": "Encryption protects data confidentiality at rest and in transit, allowing authorized holders of the decryption key to recover plaintext—unlike one-way hashing.",
          "th": "Encryption ปกป้องความลับของข้อมูลทั้งขณะจัดเก็บและระหว่างส่ง โดยผู้ถือรหัสกุญแจที่ถูกต้องสามารถถอดรหัสกลับมาได้ ต่างจากการแฮชแบบทางเดียว"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptography: Encryption",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Each domain contributes a core foundational term: Risk Avoidance stops risky activity, BCP keeps operations moving, and Encryption protects data confidentiality.",
      "th": "แต่ละโดเมนมีหลักสำคัญชัดเจน: Risk Avoidance หยุดกิจกรรมเสี่ยง, BCP รักษาการดำเนินงานต่อเนื่อง และ Encryption ปกป้องความลับของข้อมูล"
    }
  },
  {
    "id": "MATCH-CC26-010",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      3,
      5
    ],
    "objectives": [
      "1.2",
      "2.2",
      "3.1",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-010-term-risk-mitigation",
        "targetId": "MATCH-CC26-010-target-risk-mitigation",
        "term": {
          "en": "Risk Mitigation",
          "th": "การบรรเทาความเสี่ยง (Risk Mitigation)"
        },
        "description": {
          "en": "Implements security controls to reduce the likelihood or impact of risk.",
          "th": "นำมาตรการควบคุมมาใช้เพื่อลดโอกาสเกิดหรือผลกระทบของความเสี่ยง"
        },
        "explanation": {
          "en": "Mitigation lowers risk to an acceptable level while allowing the business activity to continue, such as deploying MFA or patching exposed systems.",
          "th": "Mitigation ลดระดับความเสี่ยงให้อยู่ในเกณฑ์ที่ยอมรับได้โดยธุรกิจยังดำเนินกิจกรรมต่อ เช่น การติดตั้ง MFA หรือการแพตช์ระบบ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk treatment: Mitigation",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-010-term-drp",
        "targetId": "MATCH-CC26-010-target-drp",
        "term": {
          "en": "Disaster Recovery Plan (DRP)",
          "th": "แผนกู้คืนระบบจากภัยพิบัติ (DRP)"
        },
        "description": {
          "en": "Restores critical IT systems, networks, and data after a severe outage.",
          "th": "ฟื้นฟูระบบไอที เครือข่าย และข้อมูลสำคัญให้กลับมาทำงานหลังเหตุภัยพิบัติรุนแรง"
        },
        "explanation": {
          "en": "DRP provides technical recovery procedures—such as failing over to backup sites and restoring data—supporting the broader business continuity strategy.",
          "th": "DRP ระบุขั้นตอนเชิงเทคนิคในการกู้คืนระบบไอที เช่น การสลับไปยังไซต์สำรองและการกู้ข้อมูล เพื่อสนับสนุนแผนความต่อเนื่องทางธุรกิจโดยรวม"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Disaster Recovery Planning",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-010-term-sso",
        "targetId": "MATCH-CC26-010-target-sso",
        "term": {
          "en": "Single Sign-On (SSO)",
          "th": "การลงชื่อเข้าใช้ครั้งเดียว (SSO)"
        },
        "description": {
          "en": "Allows a user to authenticate once and access multiple connected applications.",
          "th": "ช่วยให้ผู้ใช้ยืนยันตัวตนเพียงครั้งเดียวแล้วเข้าใช้งานหลายแอปพลิเคชันที่เชื่อมต่อกันได้"
        },
        "explanation": {
          "en": "SSO reduces password fatigue and centralizes authentication through an identity provider, though it makes protecting the primary sign-in with MFA essential.",
          "th": "SSO ลดภาระการจำหลายรหัสผ่านและรวมศูนย์การยืนยันตัวตน แต่ต้องปกป้องการล็อกอินหลักด้วย MFA อย่างเข้มงวดเพราะเป็นจุดเข้าถึงหลายระบบ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "IAM tools: SSO",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-010-term-incident-response-plan",
        "targetId": "MATCH-CC26-010-target-incident-response-plan",
        "term": {
          "en": "Incident Response Plan (IRP)",
          "th": "แผนการตอบสนองต่อเหตุการณ์ (IRP)"
        },
        "description": {
          "en": "Establishes documented procedures, roles, and escalation paths for handling security incidents.",
          "th": "กำหนดขั้นตอน บทบาทหน้าที่ และสายการยกระดับเหตุการณ์อย่างเป็นลายลักษณ์อักษรเพื่อรับมือเหตุไซเบอร์"
        },
        "explanation": {
          "en": "An IRP prepares an organization to coordinate detection, containment, eradication, recovery, and communications consistently under pressure.",
          "th": "IRP ช่วยให้องค์กรประสานงานการตรวจจับ ควบคุม กำจัด กู้คืน และสื่อสารระหว่างเกิดเหตุไซเบอร์ได้อย่างเป็นระบบและรวดเร็ว"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident Response Planning",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-010-term-backup-restore-test",
        "targetId": "MATCH-CC26-010-target-backup-restore-test",
        "term": {
          "en": "Restore Test",
          "th": "การทดสอบกู้คืนข้อมูล (Restore Test)"
        },
        "description": {
          "en": "Verifies that backed-up data can actually be recovered intact when needed.",
          "th": "พิสูจน์ว่าข้อมูลที่สำรองไว้สามารถกู้คืนกลับมาใช้งานได้สมบูรณ์จริงเมื่อเกิดเหตุ"
        },
        "explanation": {
          "en": "Successful backup job logs do not guarantee recoverability; periodic restore testing confirms backup integrity and helps verify whether RTO targets are realistic.",
          "th": "ล็อกที่บอกว่าสำรองข้อมูลสำเร็จไม่ได้รับประกันว่าจะกู้คืนได้จริง การทดสอบกู้คืนเป็นระยะช่วยยืนยันความสมบูรณ์ของไฟล์และความเป็นไปได้ของ RTO"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Backup verification",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-011",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      2
    ],
    "objectives": [
      "2.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-011-term-vishing",
        "targetId": "MATCH-CC26-011-target-vishing",
        "term": {
          "en": "Vishing",
          "th": "ฟิชชิงผ่านเสียง (Vishing)"
        },
        "description": {
          "en": "Uses voice phone calls to deceive victims into revealing sensitive information.",
          "th": "ใช้การโทรศัพท์หรือข้อความเสียงหลอกลวงให้เหยื่อเปิดเผยข้อมูลอ่อนไหว"
        },
        "explanation": {
          "en": "Vishing (voice phishing) relies on spoken communication—including spoofed caller IDs or AI-cloned voices—to create urgency and bypass verification.",
          "th": "Vishing ใช้การสื่อสารด้วยเสียง เช่น การปลอมหมายเลขโทรเข้าหรือเสียงสังเคราะห์ เพื่อเร่งรัดให้เหยื่อเปิดเผยรหัสหรือโอนเงิน"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering: Vishing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-011-term-smishing",
        "targetId": "MATCH-CC26-011-target-smishing",
        "term": {
          "en": "Smishing",
          "th": "ฟิชชิงผ่านข้อความ SMS (Smishing)"
        },
        "description": {
          "en": "Delivers fraudulent SMS text messages containing deceptive links or requests.",
          "th": "ส่งข้อความ SMS หลอกลวงพร้อมลิงก์ปลอมหรือคำขอข้อมูลที่ผิดปกติ"
        },
        "explanation": {
          "en": "Smishing specifically identifies SMS text messaging as the delivery channel, often impersonating banks, delivery services, or payroll alerts.",
          "th": "Smishing ระบุช่องทางโจมตีผ่านข้อความ SMS โดยมักแอบอ้างเป็นธนาคาร บริการขนส่ง หรือแจ้งเตือนระบบเงินเดือน"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering: Smishing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-011-term-baiting",
        "targetId": "MATCH-CC26-011-target-baiting",
        "term": {
          "en": "Baiting",
          "th": "การใช้สิ่งล่อใจ (Baiting)"
        },
        "description": {
          "en": "Lures victims with an enticing offer or infected physical media.",
          "th": "ล่อลวงเหยื่อด้วยข้อเสนอที่น่าดึงดูดหรือสื่อบันทึกข้อมูลที่ฝังมัลแวร์"
        },
        "explanation": {
          "en": "Baiting exploits curiosity or greed—for example, leaving a labeled USB drive in a parking lot or promising a free download that installs malware.",
          "th": "Baiting อาศัยความอยากรู้อยากเห็นหรือความโลภ เช่น การทิ้งแฟลชไดรฟ์ไว้ในพื้นที่สำนักงานหรือให้ดาวน์โหลดฟรีที่แฝงมัลแวร์"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering: Baiting",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-011-term-tailgating",
        "targetId": "MATCH-CC26-011-target-tailgating",
        "term": {
          "en": "Tailgating",
          "th": "การเดินตามเข้าพื้นที่หวงห้าม (Tailgating)"
        },
        "description": {
          "en": "Enters a restricted physical area by closely following an authorized person.",
          "th": "ลักลอบเข้าพื้นที่หวงห้ามโดยเดินตามผู้ที่มีสิทธิ์ผ่านประตูเข้าไปอย่างใกล้ชิด"
        },
        "explanation": {
          "en": "Tailgating bypasses badge readers without the authorized person's consent. Security awareness and access control vestibules help mitigate this physical threat.",
          "th": "Tailgating อาศัยจังหวะประตูเปิดเพื่อตามผู้มีสิทธิ์เข้าไปโดยไม่แตะบัตร ป้องกันได้ด้วยความตระหนักรู้และประตูกั้นแบบสองชั้น"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Physical social engineering",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-011-term-quid-pro-quo",
        "targetId": "MATCH-CC26-011-target-quid-pro-quo",
        "term": {
          "en": "Quid Pro Quo",
          "th": "การหลอกแลกเปลี่ยนผลประโยชน์ (Quid Pro Quo)"
        },
        "description": {
          "en": "Offers a helpful service or benefit in exchange for credentials or access.",
          "th": "เสนอความช่วยเหลือหรือสิทธิประโยชน์เพื่อแลกกับการได้ข้อมูลรับรองหรือสิทธิ์เข้าถึง"
        },
        "explanation": {
          "en": "In a quid pro quo attack, an adversary pretends to provide free technical support or a reward if the victim shares a password or disables a control.",
          "th": "Quid Pro Quo คือการเสนอสิ่งที่ดูเป็นประโยชน์ เช่น บริการช่วยแก้ปัญหาไอทีฟรี เพื่อหลอกขอรหัสผ่านหรือให้ปิดระบบป้องกัน"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering: Quid Pro Quo",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ],
    "examTip": {
      "en": "Match each social engineering term by its primary channel or mechanism: Vishing = voice, Smishing = SMS, Tailgating = physical door.",
      "th": "แยกวิศวกรรมสังคมตามช่องทางหรือวิธี: Vishing = โทรศัพท์เสียง, Smishing = SMS, Tailgating = เดินตามเข้าประตู"
    }
  },
  {
    "id": "MATCH-CC26-012",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      5
    ],
    "objectives": [
      "1.3",
      "2.1",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-012-term-procedure",
        "targetId": "MATCH-CC26-012-target-procedure",
        "term": {
          "en": "Procedure",
          "th": "ขั้นตอนปฏิบัติ (Procedure)"
        },
        "description": {
          "en": "Provides mandatory step-by-step instructions for performing a specific operational task.",
          "th": "ระบุวิธีดำเนินงานทีละขั้นตอนอย่างชัดเจนสำหรับงานปฏิบัติการเฉพาะเรื่อง"
        },
        "explanation": {
          "en": "Procedures translate high-level policies and standards into repeatable actions—such as exact steps to disable a departing employee's account.",
          "th": "Procedure แปลงนโยบายและมาตรฐานให้เป็นลำดับขั้นที่ทำซ้ำได้จริง เช่น ขั้นตอนปิดบัญชีพนักงานที่ลาออกทีละขั้น"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Governance documents: Procedure",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-012-term-standard",
        "targetId": "MATCH-CC26-012-target-standard",
        "term": {
          "en": "Standard",
          "th": "มาตรฐานบังคับ (Standard)"
        },
        "description": {
          "en": "Defines mandatory technical rules or baseline criteria that support a policy.",
          "th": "กำหนดเกณฑ์บังคับเชิงเทคนิคหรือข้อกำหนดขั้นต่ำเพื่อรองรับนโยบาย"
        },
        "explanation": {
          "en": "Standards specify measurable requirements—such as minimum encryption strength or password length—making compliance enforceable across systems.",
          "th": "Standard ระบุข้อกำหนดที่วัดผลและบังคับใช้ได้ เช่น ความยาวรหัสผ่านขั้นต่ำหรือมาตรฐานการเข้ารหัส เพื่อสนับสนุนนโยบาย"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Governance documents: Standard",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-012-term-guideline",
        "targetId": "MATCH-CC26-012-target-guideline",
        "term": {
          "en": "Guideline",
          "th": "แนวทางแนะนำ (Guideline)"
        },
        "description": {
          "en": "Offers recommended best practices that allow flexibility rather than strict enforcement.",
          "th": "ให้คำแนะนำแนวปฏิบัติที่ดีซึ่งยืดหยุ่นได้โดยไม่บังคับใช้ตายตัว"
        },
        "explanation": {
          "en": "Guidelines assist teams in making sound security decisions when no rigid standard applies; unlike policies and standards, they are advisory.",
          "th": "Guideline ช่วยแนะนำแนวทางที่เหมาะสมในกรณีที่ไม่มีมาตรฐานบังคับเฉพาะเจาะจง โดยเป็นข้อแนะนำที่ยืดหยุ่นได้ไม่บังคับตายตัว"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Governance documents: Guideline",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-012-term-configuration-baseline",
        "targetId": "MATCH-CC26-012-target-configuration-baseline",
        "term": {
          "en": "Security Baseline",
          "th": "ค่าตั้งต้นความปลอดภัย (Security Baseline)"
        },
        "description": {
          "en": "Establishes an approved minimum secure configuration state for systems or devices.",
          "th": "กำหนดสถานะการตั้งค่าความปลอดภัยขั้นต่ำที่ได้รับอนุมัติสำหรับระบบหรืออุปกรณ์"
        },
        "explanation": {
          "en": "Baselines standardize hardening before deployment and serve as the reference point for detecting unauthorized configuration drift over time.",
          "th": "Security Baseline เป็นมาตรฐานการตั้งค่าปลอดภัยก่อนใช้งานจริง และใช้เป็นเกณฑ์อ้างอิงเพื่อตรวจจับการเปลี่ยนแปลงค่าที่คลาดเคลื่อน"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Configuration baselines",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-012-term-cis-benchmarks",
        "targetId": "MATCH-CC26-012-target-cis-benchmarks",
        "term": {
          "en": "CIS Benchmarks",
          "th": "เกณฑ์มาตรฐานการตั้งค่า CIS (CIS Benchmarks)"
        },
        "description": {
          "en": "Provides technology-specific secure configuration recommendations for operating systems and platforms.",
          "th": "ให้คำแนะนำการตั้งค่าอย่างปลอดภัยเฉพาะเทคโนโลยีสำหรับระบบปฏิบัติการและแพลตฟอร์มต่าง ๆ"
        },
        "explanation": {
          "en": "CIS Benchmarks give detailed hardening settings for specific products like Linux, Windows, or cloud services, whereas COBIT governs enterprise IT overall.",
          "th": "CIS Benchmarks ให้รายละเอียดการตั้งค่าปลอดภัยเฉพาะผลิตภัณฑ์ เช่น Linux หรือ Windows ต่างจาก COBIT ที่เน้นการกำกับดูแลไอทีระดับองค์กร"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Security benchmarks",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-013",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.1",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-013-term-dac",
        "targetId": "MATCH-CC26-013-target-dac",
        "term": {
          "en": "Discretionary Access Control (DAC)",
          "th": "การควบคุมการเข้าถึงตามดุลยพินิจ (DAC)"
        },
        "description": {
          "en": "Allows resource owners to grant or revoke permissions on objects they own.",
          "th": "อนุญาตให้เจ้าของทรัพยากรกำหนดหรือเพิกถอนสิทธิ์การเข้าถึงข้อมูลของตนเองได้"
        },
        "explanation": {
          "en": "DAC is flexible and common in file systems, where a document creator can share access with teammates; however, it carries higher risk of oversharing than MAC.",
          "th": "DAC ยืดหยุ่นและพบมากในระบบไฟล์ที่เจ้าของเอกสารแชร์สิทธิ์ให้ผู้อื่นได้เอง แต่เสี่ยงต่อการให้สิทธิ์เกินจำเป็นมากกว่า MAC"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access control models: DAC",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-013-term-abac",
        "targetId": "MATCH-CC26-013-target-abac",
        "term": {
          "en": "Attribute-Based Access Control (ABAC)",
          "th": "การควบคุมการเข้าถึงตามคุณสมบัติ (ABAC)"
        },
        "description": {
          "en": "Evaluates policies using user, resource, action, and environmental attributes.",
          "th": "ประเมินสิทธิ์ตามนโยบายโดยใช้คุณสมบัติของผู้ใช้ ทรัพยากร การกระทำ และสภาพแวดล้อม"
        },
        "explanation": {
          "en": "ABAC enables fine-grained, context-aware decisions—such as allowing payroll access only from managed devices during business hours.",
          "th": "ABAC ช่วยตัดสินใจสิทธิ์ได้อย่างละเอียดตามบริบท เช่น อนุญาตเข้าถึงระบบเงินเดือนเฉพาะจากอุปกรณ์องค์กรในเวลาทำการ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access control models: ABAC",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-013-term-pam",
        "targetId": "MATCH-CC26-013-target-pam",
        "term": {
          "en": "Privileged Access Management (PAM)",
          "th": "การจัดการสิทธิ์ระดับสูง (PAM)"
        },
        "description": {
          "en": "Secures, monitors, and tightly controls administrative and high-privilege accounts.",
          "th": "ปกป้อง เฝ้าระวัง และควบคุมบัญชีผู้ดูแลระบบและบัญชีที่มีสิทธิ์ระดับสูงอย่างเข้มงวด"
        },
        "explanation": {
          "en": "PAM reduces administrative abuse through credential vaulting, session recording, and just-in-time elevation rather than leaving standing admin rights active.",
          "th": "PAM ลดความเสี่ยงจากการใช้สิทธิ์ผู้ดูแลระบบในทางมิชอบด้วยการเก็บข้อมูลรับรองในคลัง บันทึกเซสชัน และยกระดับสิทธิ์เฉพาะเวลาจำเป็น"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Privileged Access Management",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-013-term-idp",
        "targetId": "MATCH-CC26-013-target-idp",
        "term": {
          "en": "Identity Provider (IdP)",
          "th": "ผู้ให้บริการยืนยันตัวตน (IdP)"
        },
        "description": {
          "en": "Authenticates users centrally and issues identity assertions to relying applications.",
          "th": "ทำหน้าที่ยืนยันตัวตนผู้ใช้จากศูนย์กลางและออกหลักฐานยืนยันตัวตนให้แอปพลิเคชันที่เชื่อมต่อ"
        },
        "explanation": {
          "en": "An IdP underpins federated identity and SSO so applications trust signed authentication tokens instead of storing separate local passwords.",
          "th": "IdP เป็นศูนย์กลางของระบบ SSO และ Federated Identity ช่วยให้แอปพลิเคชันเชื่อถือโทเค็นยืนยันตัวตนแทนการเก็บรหัสผ่านแยกแต่ละระบบ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "IAM infrastructure: IdP",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-013-term-accounting",
        "targetId": "MATCH-CC26-013-target-accounting",
        "term": {
          "en": "Accounting",
          "th": "การบันทึกและตรวจสอบการใช้งาน (Accounting)"
        },
        "description": {
          "en": "Logs user activities and resource usage to support auditing and accountability.",
          "th": "บันทึกกิจกรรมของผู้ใช้และการใช้งานทรัพยากรเพื่อสนับสนุนการตรวจสอบและติดตามความรับผิดชอบ"
        },
        "explanation": {
          "en": "Accounting is the third pillar of AAA, capturing who accessed what and when so security teams can investigate incidents and prove compliance.",
          "th": "Accounting เป็นเสาหลักที่สามของ AAA โดยเก็บบันทึกว่าใครเข้าถึงสิ่งใดและเมื่อใด เพื่อใช้สืบสวนเหตุการณ์และเป็นหลักฐานการปฏิบัติตามข้อกำหนด"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "AAA: Accounting",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Compare IAM models by who decides access: DAC = resource owner, RBAC = job role, ABAC = dynamic attributes.",
      "th": "แยกรูปแบบควบคุมสิทธิ์ตามผู้ตัดสินใจ: DAC = เจ้าของทรัพยากร, RBAC = บทบาทงาน, ABAC = คุณสมบัติหลายมิติ"
    }
  },
  {
    "id": "MATCH-CC26-014",
    "difficulty": "medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.5",
      "2.4",
      "3.2",
      "4.2",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-014-term-due-care",
        "targetId": "MATCH-CC26-014-target-due-care",
        "term": {
          "en": "Due Care",
          "th": "การปฏิบัติหน้าที่ด้วยความระมัดระวัง (Due Care)"
        },
        "description": {
          "en": "Takes reasonable, responsible actions to implement and maintain security protections.",
          "th": "ลงมือปฏิบัติและดูแลรักษามาตรการความปลอดภัยอย่างเหมาะสมและมีความรับผิดชอบ"
        },
        "explanation": {
          "en": "Due care means doing the right operational work to protect assets—such as applying patches and enforcing policies—complementing the investigative work of due diligence.",
          "th": "Due Care คือการลงมือดูแลรักษาความปลอดภัยอย่างเหมาะสม เช่น การแพตช์ระบบและบังคับใช้นโยบาย ทำควบคู่กับ Due Diligence ที่เน้นการสืบค้นตรวจสอบ"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "Ethics: Due Care",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-014-term-kpi",
        "targetId": "MATCH-CC26-014-target-kpi",
        "term": {
          "en": "Key Performance Indicator (KPI)",
          "th": "ตัวชี้วัดผลการดำเนินงานหลัก (KPI)"
        },
        "description": {
          "en": "Measures how effectively a security process achieves defined operational targets.",
          "th": "วัดประสิทธิผลของกระบวนการด้านความปลอดภัยในการบรรลุเป้าหมายปฏิบัติการที่กำหนด"
        },
        "explanation": {
          "en": "KPIs track operational execution against goals—such as percentage of patches installed within SLA—unlike KRIs, which warn of rising risk exposure.",
          "th": "KPI วัดผลการปฏิบัติงานเทียบกับเป้าหมาย เช่น ร้อยละการแพตช์ทันกำหนด ต่างจาก KRI ที่ใช้ส่งสัญญาณเตือนความเสี่ยงที่เพิ่มขึ้น"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Security metrics: KPI",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-014-term-jit-access",
        "targetId": "MATCH-CC26-014-target-jit-access",
        "term": {
          "en": "Just-in-Time (JIT) Access",
          "th": "การให้สิทธิ์เฉพาะเวลาที่จำเป็น (JIT Access)"
        },
        "description": {
          "en": "Grants elevated privileges temporarily for a specific task and revokes them automatically.",
          "th": "มอบสิทธิ์ระดับสูงเป็นการชั่วคราวสำหรับงานเฉพาะหน้าแล้วเพิกถอนอัตโนมัติเมื่อเสร็จสิ้น"
        },
        "explanation": {
          "en": "JIT access eliminates standing administrative privileges, shrinking the window an attacker can exploit if an administrator's normal account is compromised.",
          "th": "JIT Access ลดการถือสิทธิ์ผู้ดูแลระบบค้างไว้ตลอดเวลา ทำให้ช่วงเวลาที่ผู้โจมตีจะใช้สิทธิ์ระดับสูงได้ลดลงอย่างมาก"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Modern IAM: JIT Access",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-014-term-vlan",
        "targetId": "MATCH-CC26-014-target-vlan",
        "term": {
          "en": "Virtual Local Area Network (VLAN)",
          "th": "เครือข่ายท้องถิ่นเสมือน (VLAN)"
        },
        "description": {
          "en": "Logically segments a switched Layer 2 network into separate broadcast domains.",
          "th": "แบ่งเครือข่ายสวิตช์ชั้น 2 เชิงตรรกะออกเป็นหลายโดเมนบรอดแคสต์ที่แยกจากกัน"
        },
        "explanation": {
          "en": "VLANs separate broadcast traffic using IEEE 802.1Q tags, though enforcing security between VLANs still requires Layer 3 routing with firewalls or ACLs.",
          "th": "VLAN แยกทราฟฟิกบรอดแคสต์ด้วยแท็ก IEEE 802.1Q แต่การบังคับใช้นโยบายความปลอดภัยข้าม VLAN ยังต้องอาศัยไฟร์วอลล์หรือ ACL ในชั้น 3"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Network segmentation: VLAN",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-014-term-edr",
        "targetId": "MATCH-CC26-014-target-edr",
        "term": {
          "en": "Endpoint Detection and Response (EDR)",
          "th": "ระบบตรวจจับและตอบสนองบนเครื่องลูกข่าย (EDR)"
        },
        "description": {
          "en": "Continuously monitors endpoint behavior to detect threats and isolate compromised hosts.",
          "th": "เฝ้าระวังพฤติกรรมบนเครื่องลูกข่ายอย่างต่อเนื่องเพื่อตรวจจับภัยคุกคามและแยกเครื่องที่ถูกบุกรุก"
        },
        "explanation": {
          "en": "EDR records process, file, and registry telemetry on workstations and servers, giving analysts visibility and rapid host containment beyond signature-only antivirus.",
          "th": "EDR บันทึกข้อมูลพฤติกรรมโพรเซสและไฟล์บนเครื่องลูกข่าย ช่วยให้นักวิเคราะห์ตรวจพบภัยซับซ้อนและแยกเครื่องออกจากเครือข่ายได้ทันที"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Endpoint monitoring: EDR",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-015",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-015-term-iaas",
        "targetId": "MATCH-CC26-015-target-iaas",
        "term": {
          "en": "Infrastructure as a Service (IaaS)",
          "th": "บริการโครงสร้างพื้นฐานคลาวด์ (IaaS)"
        },
        "description": {
          "en": "Provides virtualized compute, storage, and networking while customers manage operating systems.",
          "th": "ให้บริการประมวลผล พื้นที่จัดเก็บ และเครือข่ายเสมือนโดยลูกค้าดูแลระบบปฏิบัติการและแอปเอง"
        },
        "explanation": {
          "en": "In IaaS, the cloud provider secures physical facilities and hypervisors, while the customer patches guest operating systems, middleware, and applications.",
          "th": "ใน IaaS ผู้ให้บริการดูแลศูนย์ข้อมูลและฮาร์ดแวร์ ส่วนลูกค้าต้องดูแลการแพตช์ระบบปฏิบัติการและแอปพลิเคชันบนเครื่องเสมือนเอง"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud service models: IaaS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-015-term-paas",
        "targetId": "MATCH-CC26-015-target-paas",
        "term": {
          "en": "Platform as a Service (PaaS)",
          "th": "บริการแพลตฟอร์มคลาวด์ (PaaS)"
        },
        "description": {
          "en": "Delivers a managed runtime environment so developers deploy applications without managing servers.",
          "th": "ให้บริการสภาพแวดล้อมพร้อมรันที่จัดการไว้แล้วเพื่อให้นักพัฒนาปรับใช้แอปได้โดยไม่ต้องดูแลเซิร์ฟเวอร์"
        },
        "explanation": {
          "en": "PaaS abstracts underlying operating systems and hardware patching, letting teams focus on application code, data, and identity configuration.",
          "th": "PaaS ลดภาระการดูแลระบบปฏิบัติการและเซิร์ฟเวอร์ ทำให้นักพัฒนาโฟกัสที่โค้ดแอปพลิเคชัน การตั้งค่า และความปลอดภัยของข้อมูล"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud service models: PaaS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-015-term-saas",
        "targetId": "MATCH-CC26-015-target-saas",
        "term": {
          "en": "Software as a Service (SaaS)",
          "th": "บริการซอฟต์แวร์คลาวด์ (SaaS)"
        },
        "description": {
          "en": "Delivers fully managed, ready-to-use software applications over the internet.",
          "th": "ให้บริการซอฟต์แวร์แอปพลิเคชันสำเร็จรูปที่พร้อมใช้งานผ่านอินเทอร์เน็ตโดยผู้ให้บริการดูแลระบบหลังบ้าน"
        },
        "explanation": {
          "en": "With SaaS (such as cloud email or CRM), the provider manages the infrastructure and software, while the customer remains accountable for user access and data.",
          "th": "ใน SaaS เช่น อีเมลคลาวด์ ผู้ให้บริการดูแลโครงสร้างและซอฟต์แวร์ทั้งหมด แต่ลูกค้ายังคงรับผิดชอบการจัดการสิทธิ์ผู้ใช้และข้อมูลของตน"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud service models: SaaS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-015-term-hybrid-cloud",
        "targetId": "MATCH-CC26-015-target-hybrid-cloud",
        "term": {
          "en": "Hybrid Cloud",
          "th": "คลาวด์แบบผสมผสาน (Hybrid Cloud)"
        },
        "description": {
          "en": "Integrates private on-premises infrastructure with public cloud services into one environment.",
          "th": "เชื่อมโยงโครงสร้างพื้นฐานคลาวด์ส่วนตัวในองค์กรเข้ากับบริการคลาวด์สาธารณะให้ทำงานร่วมกัน"
        },
        "explanation": {
          "en": "Hybrid cloud lets organizations keep highly sensitive workloads on premises while bursting elastic or public-facing workloads into a public cloud.",
          "th": "Hybrid Cloud ช่วยให้องค์กรเก็บงานที่อ่อนไหวสูงไว้ภายในองค์กร พร้อมใช้ความยืดหยุ่นของคลาวด์สาธารณะสำหรับงานที่ต้องการขยายตัว"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud deployment: Hybrid Cloud",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-015-term-multi-cloud",
        "targetId": "MATCH-CC26-015-target-multi-cloud",
        "term": {
          "en": "Multi-Cloud",
          "th": "การใช้คลาวด์หลายผู้ให้บริการ (Multi-Cloud)"
        },
        "description": {
          "en": "Uses cloud services from two or more independent public cloud providers.",
          "th": "ใช้งานบริการคลาวด์จากผู้ให้บริการคลาวด์สาธารณะอิสระตั้งแต่สองรายขึ้นไป"
        },
        "explanation": {
          "en": "Multi-cloud helps avoid vendor lock-in and leverage specialized services across providers, though it increases complexity for consistent IAM and monitoring.",
          "th": "Multi-Cloud ช่วยลดการพึ่งพาผู้ให้บริการรายเดียวและเลือกใช้บริการที่เหมาะสม แต่เพิ่มความซับซ้อนในการกำกับดูแลสิทธิ์และเฝ้าระวังข้ามคลาวด์"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud deployment: Multi-Cloud",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Separate cloud service models by what the provider manages: IaaS = infrastructure, PaaS = runtime platform, SaaS = complete application.",
      "th": "แยกรูปแบบบริการคลาวด์ตามสิ่งที่ผู้ให้บริการดูแล: IaaS = โครงสร้างพื้นฐาน, PaaS = แพลตฟอร์มรันไทม์, SaaS = แอปพลิเคชันสำเร็จรูป"
    }
  },
  {
    "id": "MATCH-CC26-016",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-016-term-symmetric-encryption",
        "targetId": "MATCH-CC26-016-target-symmetric-encryption",
        "term": {
          "en": "Symmetric Encryption",
          "th": "การเข้ารหัสแบบสมมาตร (Symmetric Encryption)"
        },
        "description": {
          "en": "Uses a single shared secret key for both encryption and decryption.",
          "th": "ใช้กุญแจลับร่วมกันเพียงดอกเดียวสำหรับทั้งการเข้ารหัสและถอดรหัส"
        },
        "explanation": {
          "en": "Symmetric algorithms such as AES are fast and ideal for bulk data protection, but securely distributing the shared key between parties is a key challenge.",
          "th": "อัลกอริทึมแบบสมมาตรเช่น AES ทำงานเร็วและเหมาะกับข้อมูลขนาดใหญ่ แต่มีความท้าทายในการแจกจ่ายกุญแจลับร่วมกันอย่างปลอดภัย"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptography: Symmetric",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-016-term-asymmetric-encryption",
        "targetId": "MATCH-CC26-016-target-asymmetric-encryption",
        "term": {
          "en": "Asymmetric Encryption",
          "th": "การเข้ารหัสแบบอสมมาตร (Asymmetric Encryption)"
        },
        "description": {
          "en": "Uses a mathematically linked public key and private key pair.",
          "th": "ใช้คู่กุญแจสาธารณะและกุญแจส่วนตัวที่เชื่อมโยงกันทางคณิตศาสตร์"
        },
        "explanation": {
          "en": "Asymmetric cryptography solves key distribution and enables digital signatures; data encrypted with a recipient's public key can be decrypted only with their private key.",
          "th": "การเข้ารหัสแบบอสมมาตรแก้ปัญหาการส่งกุญแจลับและรองรับลายเซ็นดิจิทัล โดยข้อมูลที่เข้ารหัสด้วยกุญแจสาธารณะจะถอดรหัสได้ด้วยกุญแจส่วนตัวที่คู่กันเท่านั้น"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptography: Asymmetric",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-016-term-digital-signature",
        "targetId": "MATCH-CC26-016-target-digital-signature",
        "term": {
          "en": "Digital Signature",
          "th": "ลายเซ็นดิจิทัล (Digital Signature)"
        },
        "description": {
          "en": "Cryptographically binds a message digest to a signer using a private key.",
          "th": "ผูกค่าแฮชของข้อความเข้ากับผู้ลงนามด้วยกุญแจส่วนตัวทางวิทยาการรหัสลับ"
        },
        "explanation": {
          "en": "A digital signature verifies integrity, authenticity, and non-repudiation when validated with the signer's public key; by itself, it does not encrypt message contents.",
          "th": "ลายเซ็นดิจิทัลพิสูจน์ความครบถ้วน แหล่งที่มา และการปฏิเสธความรับผิดไม่ได้เมื่อตรวจด้วยกุญแจสาธารณะของผู้ส่ง โดยไม่ได้เข้ารหัสปิดบังเนื้อหาข้อความ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptography: Digital Signature",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-016-term-tls",
        "targetId": "MATCH-CC26-016-target-tls",
        "term": {
          "en": "Transport Layer Security (TLS)",
          "th": "โปรโตคอลความปลอดภัยระดับขนส่ง (TLS)"
        },
        "description": {
          "en": "Encrypts and authenticates network communications between clients and servers.",
          "th": "เข้ารหัสและยืนยันตัวตนการสื่อสารผ่านเครือข่ายระหว่างไคลเอนต์กับเซิร์ฟเวอร์"
        },
        "explanation": {
          "en": "TLS secures web traffic (HTTPS) and other application protocols against eavesdropping and tampering in transit using certificates and session encryption.",
          "th": "TLS ปกป้องการรับส่งข้อมูลเว็บ (HTTPS) และโปรโตคอลอื่นจากการดักฟังและปลอมแปลงระหว่างทางด้วยใบรับรองดิจิทัลและการเข้ารหัสเซสชัน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Secure protocols: TLS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-016-term-pki",
        "targetId": "MATCH-CC26-016-target-pki",
        "term": {
          "en": "Public Key Infrastructure (PKI)",
          "th": "โครงสร้างพื้นฐานกุญแจสาธารณะ (PKI)"
        },
        "description": {
          "en": "Manages digital certificates and public-key trust across users and systems.",
          "th": "บริหารจัดการใบรับรองดิจิทัลและความน่าเชื่อถือของกุญแจสาธารณะระหว่างผู้ใช้และระบบ"
        },
        "explanation": {
          "en": "PKI uses Certificate Authorities (CAs) to issue, validate, and revoke digital certificates that bind public keys to verified identities.",
          "th": "PKI อาศัยหน่วยงานออกใบรับรอง (CA) ในการออก ตรวจสอบ และเพิกถอนใบรับรองดิจิทัลเพื่อยืนยันว่ากุญแจสาธารณะเป็นของตัวตนที่แท้จริง"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Cryptography trust: PKI",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-017",
    "difficulty": "medium",
    "domainScope": "single-domain",
    "domains": [
      5
    ],
    "objectives": [
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-017-term-sast",
        "targetId": "MATCH-CC26-017-target-sast",
        "term": {
          "en": "Static Application Security Testing (SAST)",
          "th": "การทดสอบความปลอดภัยโค้ดแบบสถิต (SAST)"
        },
        "description": {
          "en": "Analyzes application source code or binaries for flaws without executing the program.",
          "th": "วิเคราะห์ซอร์สโค้ดหรือไบนารีของแอปพลิเคชันเพื่อหาจุดอ่อนโดยไม่ต้องรันโปรแกรม"
        },
        "explanation": {
          "en": "SAST is a white-box technique used early in the SDLC (\"shift left\") to locate exact vulnerable lines of code, though it cannot detect runtime configuration issues.",
          "th": "SAST เป็นการตรวจแบบ White-box ในช่วงต้นของ SDLC เพื่อชี้บรรทัดโค้ดที่มีช่องโหว่ได้แม่นยำ แต่ไม่สามารถตรวจจับปัญหาที่เกิดเฉพาะตอนรันระบบจริง"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Application testing: SAST",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-017-term-dast",
        "targetId": "MATCH-CC26-017-target-dast",
        "term": {
          "en": "Dynamic Application Security Testing (DAST)",
          "th": "การทดสอบความปลอดภัยแอปขณะทำงาน (DAST)"
        },
        "description": {
          "en": "Tests a running application externally to discover runtime security weaknesses.",
          "th": "ทดสอบแอปพลิเคชันที่กำลังทำงานอยู่จากภายนอกเพื่อค้นหาจุดอ่อนด้านความปลอดภัยขณะรัน"
        },
        "explanation": {
          "en": "DAST is a black-box approach simulating external attacks against live interfaces and APIs, uncovering runtime flaws such as authentication or server misconfigurations.",
          "th": "DAST เป็นการทดสอบแบบ Black-box ที่จำลองการโจมตีจากภายนอกขณะระบบทำงาน ช่วยพบช่องโหว่การตั้งค่าและการยืนยันตัวตนที่โค้ดอย่างเดียวไม่เห็น"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Application testing: DAST",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-017-term-vulnerability-assessment",
        "targetId": "MATCH-CC26-017-target-vulnerability-assessment",
        "term": {
          "en": "Vulnerability Assessment",
          "th": "การประเมินช่องโหว่ (Vulnerability Assessment)"
        },
        "description": {
          "en": "Identifies, classifies, and prioritizes known weaknesses without actively exploiting them.",
          "th": "ค้นหา จัดหมวดหมู่ และจัดลำดับความสำคัญของช่องโหว่ที่ทราบโดยไม่เจาะระบบจริง"
        },
        "explanation": {
          "en": "Vulnerability assessments give broad visibility across many assets quickly, whereas penetration testing actively exploits weaknesses to prove real-world impact.",
          "th": "การประเมินช่องโหว่ให้ภาพรวมจุดอ่อนครอบคลุมหลายระบบอย่างรวดเร็ว ต่างจากการทดสอบเจาะระบบที่ทดลองโจมตีจริงเพื่อพิสูจน์ผลกระทบ"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Security assessments",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-017-term-penetration-testing",
        "targetId": "MATCH-CC26-017-target-penetration-testing",
        "term": {
          "en": "Penetration Testing",
          "th": "การทดสอบเจาะระบบ (Penetration Testing)"
        },
        "description": {
          "en": "Simulates authorized attacks to actively exploit weaknesses and evaluate real impact.",
          "th": "จำลองการโจมตีที่ได้รับอนุญาตเพื่อทดลองเจาะช่องโหว่และประเมินผลกระทบจริง"
        },
        "explanation": {
          "en": "Penetration testing validates whether discovered flaws can be chained to reach sensitive assets under defined rules of engagement and written authorization.",
          "th": "การทดสอบเจาะระบบยืนยันว่าช่องโหว่สามารถถูกใช้โจมตีจริงได้หรือไม่ ภายใต้ขอบเขต กติกา และการอนุญาตเป็นลายลักษณ์อักษร"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Penetration testing",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-017-term-threat-modeling",
        "targetId": "MATCH-CC26-017-target-threat-modeling",
        "term": {
          "en": "Threat Modeling",
          "th": "การสร้างแบบจำลองภัยคุกคาม (Threat Modeling)"
        },
        "description": {
          "en": "Systematically identifies potential design threats and mitigations before building a system.",
          "th": "ระบุภัยคุกคามเชิงสถาปัตยกรรมและแนวทางป้องกันอย่างเป็นระบบตั้งแต่ขั้นตอนออกแบบ"
        },
        "explanation": {
          "en": "Frameworks like STRIDE help architects uncover spoofing, tampering, or privilege escalation flaws during design when fixes are far less costly.",
          "th": "กรอบแนวคิดเช่น STRIDE ช่วยให้ผู้ออกแบบพบความเสี่ยงตั้งแต่ก่อนเขียนโค้ด ทำให้แก้ไขได้ประหยัดและมีประสิทธิภาพกว่าการแก้หลังใช้งานจริง"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Secure design: Threat Modeling",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-018",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-018-term-preventive-control",
        "targetId": "MATCH-CC26-018-target-preventive-control",
        "term": {
          "en": "Preventive Control",
          "th": "มาตรการควบคุมเชิงป้องกัน (Preventive Control)"
        },
        "description": {
          "en": "Blocks or stops an unauthorized action before a security incident occurs.",
          "th": "สกัดกั้นหรือหยุดยั้งการกระทำที่ไม่ได้รับอนุญาตก่อนที่จะเกิดเหตุความปลอดภัย"
        },
        "explanation": {
          "en": "Preventive controls—such as firewalls, door locks, and MFA—aim to keep threats from succeeding in the first place.",
          "th": "มาตรการเชิงป้องกัน เช่น ไฟร์วอลล์ กุญแจประตู และ MFA มุ่งหยุดยั้งภัยคุกคามไม่ให้เกิดผลสำเร็จตั้งแต่ต้น"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control functions: Preventive",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-018-term-detective-control",
        "targetId": "MATCH-CC26-018-target-detective-control",
        "term": {
          "en": "Detective Control",
          "th": "มาตรการควบคุมเชิงตรวจจับ (Detective Control)"
        },
        "description": {
          "en": "Identifies and records unauthorized activity during or after an event.",
          "th": "ค้นหาและบันทึกกิจกรรมที่ไม่ได้รับอนุญาตในระหว่างหรือภายหลังที่เหตุการณ์เกิดขึ้น"
        },
        "explanation": {
          "en": "Detective controls such as IDS, SIEM alerts, and CCTV cameras do not block an attack themselves but provide visibility for rapid response.",
          "th": "มาตรการเชิงตรวจจับ เช่น IDS การแจ้งเตือน SIEM และกล้องวงจรปิด ไม่ได้ขวางการโจมตีโดยตรงแต่ช่วยให้รับรู้และตอบสนองได้ทันท่วงที"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control functions: Detective",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-018-term-corrective-control",
        "targetId": "MATCH-CC26-018-target-corrective-control",
        "term": {
          "en": "Corrective Control",
          "th": "มาตรการควบคุมเชิงแก้ไข (Corrective Control)"
        },
        "description": {
          "en": "Restores systems and mitigates damage after an incident has occurred.",
          "th": "แก้ไขความเสียหายและฟื้นฟูระบบให้กลับสู่สภาพปลอดภัยหลังจากเกิดเหตุการณ์แล้ว"
        },
        "explanation": {
          "en": "Corrective controls include patching an exploited flaw, quarantining malware, and restoring clean data from verified backups.",
          "th": "มาตรการเชิงแก้ไข ได้แก่ การแพตช์ช่องโหว่ที่ถูกโจมตี การกักกันมัลแวร์ และการกู้คืนข้อมูลที่สะอาดจากชุดสำรอง"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control functions: Corrective",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-018-term-deterrent-control",
        "targetId": "MATCH-CC26-018-target-deterrent-control",
        "term": {
          "en": "Deterrent Control",
          "th": "มาตรการควบคุมเชิงป้องปราม (Deterrent Control)"
        },
        "description": {
          "en": "Discourages potential attackers from attempting an unauthorized action.",
          "th": "ยับยั้งหรือทำให้ผู้ที่คิดจะกระทำผิดเกิดความลังเลและไม่กล้าลงมือ"
        },
        "explanation": {
          "en": "Warning banners, visible security signs, and lighting deter casual intruders by increasing the perceived risk of getting caught.",
          "th": "ป้ายเตือน ไฟส่องสว่าง และแบนเนอร์แจ้งเตือนทางกฎหมายช่วยป้องปรามผู้บุกรุกโดยเพิ่มความรู้สึกเสี่ยงที่จะถูกจับได้"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control functions: Deterrent",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-018-term-administrative-control",
        "targetId": "MATCH-CC26-018-target-administrative-control",
        "term": {
          "en": "Administrative Control",
          "th": "มาตรการควบคุมเชิงบริหารจัดการ (Administrative Control)"
        },
        "description": {
          "en": "Establishes policies, procedures, and training to guide human behavior.",
          "th": "กำหนดนโยบาย ขั้นตอนปฏิบัติ และการอบรมเพื่อกำกับพฤติกรรมของบุคลากร"
        },
        "explanation": {
          "en": "Administrative controls govern people and processes—including background checks and security awareness—distinct from technical software or physical barriers.",
          "th": "มาตรการเชิงบริหารจัดการเน้นการกำกับคนและกระบวนการ เช่น การตรวจสอบประวัติและการอบรม ต่างจากมาตรการเชิงเทคนิคและกายภาพ"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control categories: Administrative",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Control functions explain WHEN a control acts: Preventive stops before, Detective spots during/after, Corrective fixes damage, Deterrent discourages.",
      "th": "แยกประเภทมาตรการตามจังหวะการทำงาน: Preventive ป้องกันก่อนเกิด, Detective ตรวจจับ, Corrective แก้ไข, Deterrent ยับยั้งใจ"
    }
  },
  {
    "id": "MATCH-CC26-019",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.2",
      "3.2",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-019-term-residual-risk",
        "targetId": "MATCH-CC26-019-target-residual-risk",
        "term": {
          "en": "Residual Risk",
          "th": "ความเสี่ยงคงเหลือ (Residual Risk)"
        },
        "description": {
          "en": "Represents the level of risk remaining after security controls are applied.",
          "th": "ระดับความเสี่ยงที่ยังคงหลงเหลืออยู่หลังจากนำมาตรการควบคุมมาใช้งานแล้ว"
        },
        "explanation": {
          "en": "Security controls rarely eliminate 100% of risk; management must evaluate whether residual risk falls within organizational risk appetite and formally accept or treat it.",
          "th": "มาตรการควบคุมแทบไม่เคยลบความเสี่ยงได้ทั้งหมด ผู้บริหารต้องพิจารณาว่าความเสี่ยงคงเหลืออยู่ในระดับที่องค์กรยอมรับได้หรือไม่"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk concepts: Residual Risk",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-019-term-mtd",
        "targetId": "MATCH-CC26-019-target-mtd",
        "term": {
          "en": "Maximum Tolerable Downtime (MTD)",
          "th": "ระยะเวลาหยุดชะงักสูงสุดที่ยอมรับได้ (MTD)"
        },
        "description": {
          "en": "Defines the longest outage a business process can endure before severe harm.",
          "th": "กำหนดช่วงเวลาหยุดชะงักนานที่สุดที่กระบวนการธุรกิจทนได้ก่อนเกิดความเสียหายรุนแรง"
        },
        "explanation": {
          "en": "MTD is determined during a BIA and sets an upper bound: total recovery (RTO plus work recovery time) must stay within MTD.",
          "th": "MTD ได้จากการวิเคราะห์ BIA และเป็นเพดานสูงสุดที่เวลากู้คืนรวม (RTO + WRT) ต้องไม่เกินกว่านี้"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Continuity metrics: MTD",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-019-term-biometrics",
        "targetId": "MATCH-CC26-019-target-biometrics",
        "term": {
          "en": "Biometrics",
          "th": "การยืนยันตัวตนด้วยชีวมิติ (Biometrics)"
        },
        "description": {
          "en": "Verifies identity using unique physical or behavioral characteristics of a person.",
          "th": "ยืนยันตัวตนโดยใช้ลักษณะทางกายภาพหรือพฤติกรรมเฉพาะตัวของบุคคล"
        },
        "explanation": {
          "en": "Biometrics represent the \"something you are\" factor (such as fingerprints or facial geometry). Unlike passwords, compromised biometric traits cannot simply be reset.",
          "th": "ชีวมิติคือปัจจัยประเภท \"สิ่งที่คุณเป็น\" เช่น ลายนิ้วมือหรือใบหน้า แต่มีข้อจำกัดคือไม่สามารถเปลี่ยนใหม่ได้ง่ายเหมือนรหัสผ่านหากรั่วไหล"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication factors: Biometrics",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-019-term-nat",
        "targetId": "MATCH-CC26-019-target-nat",
        "term": {
          "en": "Network Address Translation (NAT)",
          "th": "การแปลงที่อยู่เครือข่าย (NAT)"
        },
        "description": {
          "en": "Maps private internal IP addresses to public IP addresses at a network boundary.",
          "th": "แปลงที่อยู่ IP ส่วนตัวภายในให้เป็นที่อยู่ IP สาธารณะบริเวณขอบเขตเครือข่าย"
        },
        "explanation": {
          "en": "NAT conserves IPv4 addresses and hides internal addressing schemes from external hosts, though it is not a replacement for dedicated firewall filtering.",
          "th": "NAT ช่วยประหยัดหมายเลข IPv4 และซ่อนโครงสร้าง IP ภายในจากภายนอก แต่ไม่สามารถใช้แทนไฟร์วอลล์ในการกรองภัยคุกคามได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "IP addressing: NAT",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-019-term-dlp",
        "targetId": "MATCH-CC26-019-target-dlp",
        "term": {
          "en": "Data Loss Prevention (DLP)",
          "th": "ระบบป้องกันการรั่วไหลของข้อมูล (DLP)"
        },
        "description": {
          "en": "Detects and blocks unauthorized transfer of sensitive data outside approved boundaries.",
          "th": "ตรวจจับและสกัดกั้นการส่งออกข้อมูลอ่อนไหวออกนอกขอบเขตที่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "DLP inspects data in motion, at rest, or on endpoints against content policies—stopping actions like emailing unencrypted customer records to personal accounts.",
          "th": "DLP ตรวจสอบข้อมูลระหว่างส่ง ขณะจัดเก็บ และบนเครื่องลูกข่ายตามนโยบาย เพื่อป้องกันการส่งข้อมูลลับออกนอกองค์กรโดยมิชอบ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data protection: DLP",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-020",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      2,
      5
    ],
    "objectives": [
      "2.2",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-020-term-hot-site",
        "targetId": "MATCH-CC26-020-target-hot-site",
        "term": {
          "en": "Hot Site",
          "th": "สถานที่สำรองแบบพร้อมใช้ทันที (Hot Site)"
        },
        "description": {
          "en": "Maintains fully equipped, continuously updated systems for rapid disaster failover.",
          "th": "มีอุปกรณ์ครบครันและอัปเดตข้อมูลต่อเนื่องเพื่อให้สลับระบบทำงานต่อได้รวดเร็วเมื่อเกิดภัยพิบัติ"
        },
        "explanation": {
          "en": "Hot sites deliver the shortest recovery times (lowest RTO) among physical recovery sites, but they carry the highest ongoing facility and maintenance cost.",
          "th": "Hot Site ให้เวลากู้คืนสั้นที่สุดในกลุ่มสถานที่สำรอง แต่มีต้นทุนการจัดเตรียมและบำรุงรักษาสูงที่สุดเช่นกัน"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Recovery sites: Hot Site",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-020-term-warm-site",
        "targetId": "MATCH-CC26-020-target-warm-site",
        "term": {
          "en": "Warm Site",
          "th": "สถานที่สำรองแบบพร้อมบางส่วน (Warm Site)"
        },
        "description": {
          "en": "Provides space, power, and partial hardware requiring data restoration before operations.",
          "th": "มีพื้นที่ ไฟฟ้า และฮาร์ดแวร์บางส่วน แต่ต้องกู้คืนข้อมูลและตั้งค่าเพิ่มเติมก่อนใช้งาน"
        },
        "explanation": {
          "en": "Warm sites balance cost and recovery speed, taking longer to bring online than hot sites because current data and some software must be loaded.",
          "th": "Warm Site สร้างสมดุลระหว่างต้นทุนกับความเร็วในการกู้คืน โดยใช้เวลาเตรียมข้อมูลและระบบนานกว่า Hot Site แต่เร็วกว่า Cold Site"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Recovery sites: Warm Site",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-020-term-cold-site",
        "targetId": "MATCH-CC26-020-target-cold-site",
        "term": {
          "en": "Cold Site",
          "th": "สถานที่สำรองแบบเย็น (Cold Site)"
        },
        "description": {
          "en": "Offers basic facility space and utilities without preinstalled IT hardware or data.",
          "th": "มีเพียงพื้นที่อาคารและสาธารณูปโภคพื้นฐานโดยยังไม่ได้ติดตั้งฮาร์ดแวร์ไอทีหรือข้อมูล"
        },
        "explanation": {
          "en": "Cold sites are the least expensive option to maintain, but procuring and configuring servers makes them the slowest recovery choice.",
          "th": "Cold Site มีค่าบำรุงรักษาต่ำที่สุด แต่ใช้เวลากู้คืนนานที่สุดเพราะต้องนำอุปกรณ์มาติดตั้งและกู้ข้อมูลใหม่ทั้งหมด"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Recovery sites: Cold Site",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-020-term-eol",
        "targetId": "MATCH-CC26-020-target-eol",
        "term": {
          "en": "End of Life (EOL)",
          "th": "การสิ้นสุดอายุผลิตภัณฑ์ (EOL)"
        },
        "description": {
          "en": "Marks the point when a vendor stops selling and producing a product.",
          "th": "ช่วงเวลาที่ผู้ผลิตยุติการจำหน่ายและการผลิตผลิตภัณฑ์รุ่นนั้น"
        },
        "explanation": {
          "en": "EOL signals that a product is being phased out; organizations should plan replacement early before security updates also end at End of Support.",
          "th": "EOL บ่งชี้ว่าผู้ผลิตหยุดจำหน่ายสินค้าแล้ว องค์กรควรวางแผนเปลี่ยนระบบก่อนที่จะหมดการอัปเดตแพตช์ความปลอดภัยในช่วง End of Support"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset lifecycle: EOL",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-020-term-eos",
        "targetId": "MATCH-CC26-020-target-eos",
        "term": {
          "en": "End of Support (EOS)",
          "th": "การสิ้นสุดการสนับสนุน (EOS)"
        },
        "description": {
          "en": "Marks the date when a vendor stops providing security patches and updates.",
          "th": "วันที่ผู้ผลิตยุติการออกแพตช์ความปลอดภัยและการอัปเดตให้แก่ผลิตภัณฑ์"
        },
        "explanation": {
          "en": "Running systems past EOS exposes organizations to unpatched vulnerabilities, requiring upgrades or strong compensating controls such as strict network isolation.",
          "th": "การใช้งานระบบที่เลยระยะ EOS ทำให้เสี่ยงต่อช่องโหว่ที่ไม่มีแพตช์แก้ไข จึงต้องอัปเกรดหรือใช้มาตรการชดเชยอย่างการแยกเครือข่ายเข้มงวด"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset lifecycle: EOS",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-021",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      5
    ],
    "objectives": [
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-021-term-clear",
        "targetId": "MATCH-CC26-021-target-clear",
        "term": {
          "en": "Clear",
          "th": "การล้างข้อมูลเชิงตรรกะ (Clear)"
        },
        "description": {
          "en": "Overwrites or logically sanitizes storage against standard interface recovery.",
          "th": "เขียนทับหรือล้างข้อมูลเชิงตรรกะเพื่อป้องกันการกู้คืนผ่านอินเทอร์เฟซปกติ"
        },
        "explanation": {
          "en": "Clear allows media reuse within controlled environments when protecting against basic recovery tools, though it may not defeat advanced forensic lab techniques.",
          "th": "Clear ใช้เทคนิคเชิงตรรกะและนำสื่อกลับมาใช้ใหม่ได้ในขอบเขตที่ควบคุม แต่ไม่เพียงพอหากต้องป้องกันการกู้ข้อมูลระดับห้องปฏิบัติการ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data sanitization: Clear",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-021-term-purge",
        "targetId": "MATCH-CC26-021-target-purge",
        "term": {
          "en": "Purge",
          "th": "การล้างข้อมูลระดับสูง (Purge)"
        },
        "description": {
          "en": "Renders data recovery infeasible even with state-of-the-art laboratory techniques.",
          "th": "ทำให้การกู้คืนข้อมูลไม่สามารถทำได้ในทางปฏิบัติแม้ใช้เทคนิคห้องปฏิบัติการขั้นสูง"
        },
        "explanation": {
          "en": "Purge methods—such as dedicated firmware secure erase or cryptographic erase when prerequisites are met—protect sensitive media even if it leaves organizational control.",
          "th": "Purge เช่น Secure Erase หรือการลบกุญแจเข้ารหัสตามเงื่อนไข ช่วยปกป้องข้อมูลอ่อนไหวได้สูงแม้สื่อจะถูกส่งออกนอกองค์กร"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data sanitization: Purge",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-021-term-destroy",
        "targetId": "MATCH-CC26-021-target-destroy",
        "term": {
          "en": "Destroy",
          "th": "การทำลายสื่อจัดเก็บ (Destroy)"
        },
        "description": {
          "en": "Physically ruins storage media so neither data nor device can be reused.",
          "th": "ทำลายสื่อจัดเก็บทางกายภาพจนไม่สามารถกู้ข้อมูลหรือนำอุปกรณ์กลับมาใช้ใหม่ได้"
        },
        "explanation": {
          "en": "Physical destruction—such as shredding, pulverizing, or incineration—provides the highest assurance when media will be disposed of rather than reused.",
          "th": "การทำลายทางกายภาพ เช่น การบดย่อยหรือเผา ให้ความมั่นใจสูงสุดเมื่อไม่ต้องการนำสื่อจัดเก็บกลับมาใช้งานอีก"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data sanitization: Destroy",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-021-term-data-at-rest",
        "targetId": "MATCH-CC26-021-target-data-at-rest",
        "term": {
          "en": "Data at Rest",
          "th": "ข้อมูลขณะจัดเก็บ (Data at Rest)"
        },
        "description": {
          "en": "Refers to inactive information stored on disks, databases, backups, or cloud volumes.",
          "th": "ข้อมูลที่ถูกจัดเก็บนิ่งอยู่บนดิสก์ ฐานข้อมูล ชุดสำรอง หรือพื้นที่เก็บข้อมูลคลาวด์"
        },
        "explanation": {
          "en": "Data at rest is protected primarily through full-disk or database encryption, strong physical security, and strict storage access controls.",
          "th": "ข้อมูลขณะจัดเก็บปกป้องหลักด้วยการเข้ารหัสดิสก์หรือฐานข้อมูล การควบคุมสิทธิ์เข้าถึง และการรักษาความปลอดภัยทางกายภาพ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data states: At Rest",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-021-term-data-in-transit",
        "targetId": "MATCH-CC26-021-target-data-in-transit",
        "term": {
          "en": "Data in Transit",
          "th": "ข้อมูลระหว่างส่ง (Data in Transit)"
        },
        "description": {
          "en": "Refers to information actively moving across networks or communication links.",
          "th": "ข้อมูลที่กำลังเคลื่อนที่หรือถูกส่งผ่านเครือข่ายและช่องทางการสื่อสาร"
        },
        "explanation": {
          "en": "Data in transit (data in motion) faces interception and modification risks and is safeguarded using protocols like TLS, IPsec, and SSH.",
          "th": "ข้อมูลระหว่างส่งเสี่ยงต่อการดักฟังและแก้ไขระหว่างทาง จึงต้องป้องกันด้วยโปรโตคอลเข้ารหัสเช่น TLS, IPsec หรือ SSH"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data states: In Transit",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "NIST SP 800-88 sanitization rises in strength: Clear (logical overwrite), Purge (lab-resistant), Destroy (media physically unusable).",
      "th": "ระดับการทำลายข้อมูลตาม NIST SP 800-88: Clear ล้างเชิงตรรกะ, Purge ต้านการกู้ระดับห้องแล็บ, Destroy ทำลายสื่อทางกายภาพ"
    }
  },
  {
    "id": "MATCH-CC26-022",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      2,
      5
    ],
    "objectives": [
      "2.1",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-022-term-nist-csf-govern",
        "targetId": "MATCH-CC26-022-target-nist-csf-govern",
        "term": {
          "en": "NIST CSF Govern",
          "th": "ฟังก์ชัน Govern ใน NIST CSF 2.0"
        },
        "description": {
          "en": "Establishes organizational cybersecurity strategy, policies, roles, and risk appetite.",
          "th": "กำหนดกลยุทธ์ นโยบาย บทบาทความรับผิดชอบ และระดับความเสี่ยงที่องค์กรยอมรับได้"
        },
        "explanation": {
          "en": "Added in NIST CSF 2.0, Govern sits at the center of the framework to align leadership oversight and risk management decisions with business objectives.",
          "th": "Govern เป็นฟังก์ชันที่เพิ่มใน NIST CSF 2.0 เพื่อเชื่อมโยงการกำกับดูแลของผู้บริหาร นโยบาย และความเสี่ยงไซเบอร์เข้ากับเป้าหมายธุรกิจ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "NIST CSF 2.0: Govern",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-022-term-nist-csf-identify",
        "targetId": "MATCH-CC26-022-target-nist-csf-identify",
        "term": {
          "en": "NIST CSF Identify",
          "th": "ฟังก์ชัน Identify ใน NIST CSF"
        },
        "description": {
          "en": "Catalogs organizational assets, systems, and cybersecurity risks to guide priorities.",
          "th": "จัดทำทะเบียนสินทรัพย์ ระบบ และระบุความเสี่ยงไซเบอร์ขององค์กรเพื่อจัดลำดับความสำคัญ"
        },
        "explanation": {
          "en": "Identify builds visibility into what systems and data exist so organizations know what must be protected first.",
          "th": "Identify สร้างความชัดเจนว่าองค์กรมีสินทรัพย์และข้อมูลใดบ้าง เพื่อให้วางแผนปกป้องได้อย่างตรงจุด"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "NIST CSF 2.0: Identify",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-022-term-nist-csf-detect",
        "targetId": "MATCH-CC26-022-target-nist-csf-detect",
        "term": {
          "en": "NIST CSF Detect",
          "th": "ฟังก์ชัน Detect ใน NIST CSF"
        },
        "description": {
          "en": "Monitors environments continuously to discover anomalies and potential security compromises.",
          "th": "เฝ้าระวังสภาพแวดล้อมอย่างต่อเนื่องเพื่อค้นหาความผิดปกติและสัญญาณการบุกรุก"
        },
        "explanation": {
          "en": "Detect relies on logging, SIEM correlation, and alerting so adverse cybersecurity events are found quickly before attackers expand access.",
          "th": "Detect อาศัยการเก็บล็อก การเชื่อมโยงเหตุการณ์ และการแจ้งเตือน เพื่อพบการบุกรุกได้เร็วที่สุดก่อนเกิดความเสียหายลุกลาม"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "NIST CSF 2.0: Detect",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-022-term-asset-inventory",
        "targetId": "MATCH-CC26-022-target-asset-inventory",
        "term": {
          "en": "Asset Inventory",
          "th": "ทะเบียนสินทรัพย์ (Asset Inventory)"
        },
        "description": {
          "en": "Maintains an accurate list of organizational hardware, software, and data assets.",
          "th": "จัดทำและดูแลรายการฮาร์ดแวร์ ซอฟต์แวร์ และข้อมูลทั้งหมดขององค์กรให้เป็นปัจจุบัน"
        },
        "explanation": {
          "en": "You cannot protect what you do not know you have; an accurate asset inventory supports vulnerability management, patching, and incident scoping.",
          "th": "องค์กรไม่สามารถปกป้องสิ่งที่ตนเองไม่รู้ว่ามีอยู่ ทะเบียนสินทรัพย์ที่ถูกต้องเป็นพื้นฐานของการจัดการช่องโหว่และรับมือเหตุการณ์"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset Lifecycle Management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-022-term-cmdb",
        "targetId": "MATCH-CC26-022-target-cmdb",
        "term": {
          "en": "Configuration Management Database (CMDB)",
          "th": "ฐานข้อมูลการจัดการค่าตั้งระบบ (CMDB)"
        },
        "description": {
          "en": "Stores configuration items alongside their technical attributes and service dependencies.",
          "th": "จัดเก็บรายการองค์ประกอบระบบพร้อมคุณลักษณะเชิงเทคนิคและความสัมพันธ์ระหว่างบริการ"
        },
        "explanation": {
          "en": "A CMDB goes beyond a basic asset list by mapping relationships between servers, applications, and business services to support impact analysis during changes or outages.",
          "th": "CMDB ต่อยอดจากทะเบียนสินทรัพย์ทั่วไปด้วยการเชื่อมโยงความสัมพันธ์ระหว่างระบบและบริการ ช่วยประเมินผลกระทบเมื่อมีการเปลี่ยนแปลงหรือระบบล่ม"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Configuration Management: CMDB",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-023",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-023-term-tcp",
        "targetId": "MATCH-CC26-023-target-tcp",
        "term": {
          "en": "Transmission Control Protocol (TCP)",
          "th": "โปรโตคอลควบคุมการส่งข้อมูล (TCP)"
        },
        "description": {
          "en": "Provides connection-oriented, reliable, ordered data delivery with error recovery.",
          "th": "ส่งข้อมูลแบบมีการสร้างการเชื่อมต่อที่เชื่อถือได้ เรียงลำดับถูกต้อง และส่งซ้ำเมื่อสูญหาย"
        },
        "explanation": {
          "en": "TCP uses a three-way handshake, sequence numbers, and acknowledgments to ensure complete delivery for services such as HTTPS, SSH, and email.",
          "th": "TCP ใช้ Three-way Handshake และหมายเลขลำดับเพื่อรับประกันความครบถ้วนของข้อมูล เหมาะกับ HTTPS, SSH และอีเมล"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Transport protocols: TCP",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-023-term-udp",
        "targetId": "MATCH-CC26-023-target-udp",
        "term": {
          "en": "User Datagram Protocol (UDP)",
          "th": "โปรโตคอลส่งเดตาแกรมผู้ใช้ (UDP)"
        },
        "description": {
          "en": "Sends lightweight, connectionless datagrams without delivery guarantees or retransmission.",
          "th": "ส่งชุดข้อมูลแบบไม่ต้องสร้างการเชื่อมต่อโดยไม่มีการรับประกันการถึงปลายทางหรือส่งซ้ำ"
        },
        "explanation": {
          "en": "UDP minimizes latency and overhead, making it well suited for DNS queries, streaming media, and VoIP where speed matters more than retransmission.",
          "th": "UDP มีโอเวอร์เฮดต่ำและรวดเร็ว เหมาะกับบริการอย่าง DNS การสตรีมมิง และ VoIP ที่ต้องการความหน่วงต่ำมากกว่าการส่งซ้ำ"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Transport protocols: UDP",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-023-term-dns",
        "targetId": "MATCH-CC26-023-target-dns",
        "term": {
          "en": "Domain Name System (DNS)",
          "th": "ระบบแปลงชื่อโดเมน (DNS)"
        },
        "description": {
          "en": "Translates human-readable domain names into numerical IP addresses.",
          "th": "แปลงชื่อโดเมนที่มนุษย์อ่านเข้าใจให้เป็นหมายเลขที่อยู่ IP ของเครือข่าย"
        },
        "explanation": {
          "en": "DNS acts as the internet's directory service; attackers target it via spoofing or tunneling, making DNS filtering and DNSSEC valuable defenses.",
          "th": "DNS ทำหน้าที่เสมือนสมุดโทรศัพท์ของอินเทอร์เน็ตและมักตกเป็นเป้าโจมตี เช่น DNS Spoofing จึงต้องมีการกรองและตรวจสอบอย่างเหมาะสม"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network protocols: DNS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-023-term-dhcp",
        "targetId": "MATCH-CC26-023-target-dhcp",
        "term": {
          "en": "Dynamic Host Configuration Protocol (DHCP)",
          "th": "โปรโตคอลแจกจ่ายค่าตั้งเครือข่ายอัตโนมัติ (DHCP)"
        },
        "description": {
          "en": "Automatically assigns IP addresses and network configuration settings to joining devices.",
          "th": "แจกจ่ายหมายเลข IP และการตั้งค่าเครือข่ายให้อุปกรณ์ที่เชื่อมต่อเข้ามาโดยอัตโนมัติ"
        },
        "explanation": {
          "en": "DHCP simplifies host onboarding by leasing IP addresses, subnet masks, and default gateways, though rogue DHCP servers can redirect traffic if switch protections are absent.",
          "th": "DHCP ลดงานตั้งค่า IP ด้วยมือ แต่หากไม่มีระบบป้องกันบนสวิตช์ ผู้โจมตีอาจตั้งเซิร์ฟเวอร์ DHCP ปลอมเพื่อดักเส้นทางทราฟฟิกได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network protocols: DHCP",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-023-term-switch",
        "targetId": "MATCH-CC26-023-target-switch",
        "term": {
          "en": "Network Switch",
          "th": "สวิตช์เครือข่าย (Network Switch)"
        },
        "description": {
          "en": "Forwards Ethernet frames within a local network using hardware MAC addresses.",
          "th": "ส่งต่อเฟรมอีเทอร์เน็ตภายในเครือข่ายท้องถิ่นโดยอ้างอิงที่อยู่ MAC ของอุปกรณ์"
        },
        "explanation": {
          "en": "A Layer 2 switch isolates collision domains per port and learns device MAC addresses, contrasting with a hub that broadcasts frames to every port.",
          "th": "สวิตช์ชั้น 2 แยกโดเมนการชนกันของสัญญาณต่อพอร์ตและเรียนรู้ MAC Address ต่างจากฮับที่ส่งสัญญาณออกทุกพอร์ตพร้อมกัน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network devices: Switch",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Remember the two transport protocols: TCP guarantees ordered, reliable delivery with handshakes; UDP is fast and connectionless.",
      "th": "แยกโปรโตคอลชั้นขนส่งให้ชัด: TCP เชื่อมต่อและรับประกันความถูกต้องตามลำดับ ส่วน UDP ไม่ต้องสร้างการเชื่อมต่อและเน้นความเร็ว"
    }
  },
  {
    "id": "MATCH-CC26-024",
    "difficulty": "easy-medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.1",
      "4.2",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-024-term-inherent-risk",
        "targetId": "MATCH-CC26-024-target-inherent-risk",
        "term": {
          "en": "Inherent Risk",
          "th": "ความเสี่ยงตั้งต้น (Inherent Risk)"
        },
        "description": {
          "en": "Measures the raw risk exposure present before any security controls exist.",
          "th": "ระดับความเสี่ยงดิบที่มีอยู่ตามธรรมชาติก่อนนำมาตรการควบคุมใด ๆ มาใช้"
        },
        "explanation": {
          "en": "Assessing inherent risk establishes a baseline so organizations can select proportional controls and measure how much risk those controls actually reduce.",
          "th": "การประเมินความเสี่ยงตั้งต้นช่วยกำหนดจุดตั้งต้นให้องค์กรเลือกมาตรการที่คุ้มค่าและวัดได้ว่ามาตรการช่วยลดความเสี่ยงลงเท่าใด"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk concepts: Inherent Risk",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-024-term-iso-27001",
        "targetId": "MATCH-CC26-024-target-iso-27001",
        "term": {
          "en": "ISO/IEC 27001",
          "th": "มาตรฐาน ISO/IEC 27001"
        },
        "description": {
          "en": "Specifies certifiable requirements for establishing and maintaining an ISMS.",
          "th": "กำหนดข้อกำหนดที่รับรองมาตรฐานได้สำหรับการจัดตั้งและดูแลระบบบริหารความปลอดภัยสารสนเทศ (ISMS)"
        },
        "explanation": {
          "en": "Organizations obtain third-party certification against ISO/IEC 27001 to demonstrate structured information security governance, whereas ISO/IEC 27002 provides control guidance only.",
          "th": "องค์กรสามารถขอรับรองมาตรฐานจากผู้ตรวจประเมินภายนอกตาม ISO/IEC 27001 ได้ ต่างจาก ISO/IEC 27002 ที่เป็นแนวทางปฏิบัติของมาตรการควบคุมเท่านั้น"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Security standards: ISO 27001",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-024-term-federated-identity",
        "targetId": "MATCH-CC26-024-target-federated-identity",
        "term": {
          "en": "Federated Identity",
          "th": "ระบบตัวตนแบบสหพันธ์ (Federated Identity)"
        },
        "description": {
          "en": "Allows users from one organization to access systems across separate security domains.",
          "th": "ช่วยให้ผู้ใช้จากองค์กรหนึ่งเข้าถึงระบบของอีกองค์กรหรือโดเมนความปลอดภัยอื่นที่เชื่อถือกันได้"
        },
        "explanation": {
          "en": "Federation uses open standards such as SAML or OpenID Connect to link identity providers with external partner services without duplicating user passwords.",
          "th": "Federated Identity ใช้มาตรฐานอย่าง SAML หรือ OpenID Connect เพื่อเชื่อมความเชื่อถือข้ามองค์กรโดยไม่ต้องสร้างรหัสผ่านซ้ำในหลายระบบ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "IAM concepts: Federation",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-024-term-defense-in-depth",
        "targetId": "MATCH-CC26-024-target-defense-in-depth",
        "term": {
          "en": "Defense in Depth",
          "th": "การป้องกันเชิงลึกหลายชั้น (Defense in Depth)"
        },
        "description": {
          "en": "Layers multiple independent security controls so one failure does not expose assets.",
          "th": "วางมาตรการความปลอดภัยอิสระซ้อนทับกันหลายชั้นเพื่อไม่ให้จุดล้มเหลวเดียวเปิดเผยทรัพย์สิน"
        },
        "explanation": {
          "en": "Defense in depth combines administrative, physical, network, endpoint, and data controls to slow attackers and increase chances of detection.",
          "th": "Defense in Depth ผสานมาตรการหลายระดับตั้งแต่บริหารจัดการ กายภาพ เครือข่าย เครื่องลูกข่าย และข้อมูล เพื่อชะลอและตรวจจับผู้โจมตี"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Architecture: Defense in Depth",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-024-term-containment",
        "targetId": "MATCH-CC26-024-target-containment",
        "term": {
          "en": "Containment",
          "th": "การควบคุมขอบเขตเหตุการณ์ (Containment)"
        },
        "description": {
          "en": "Limits the spread and impact of an active security incident.",
          "th": "จำกัดการลุกลามและความเสียหายของเหตุการณ์ความปลอดภัยที่กำลังเกิดขึ้น"
        },
        "explanation": {
          "en": "Containment actions—such as isolating an infected host or blocking a malicious account—buy time for forensic investigation before eradication and recovery begin.",
          "th": "การควบคุมเหตุ เช่น แยกเครื่องที่ติดมัลแวร์หรือระงับบัญชีที่ถูกยึด ช่วยหยุดความเสียหายเพิ่มเติมก่อนเข้าสู่ขั้นกำจัดและกู้คืน"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response: Containment",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-025",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      3,
      4,
      5
    ],
    "objectives": [
      "3.2",
      "4.2",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-025-term-zero-trust",
        "targetId": "MATCH-CC26-025-target-zero-trust",
        "term": {
          "en": "Zero Trust Architecture (ZTA)",
          "th": "สถาปัตยกรรมความเชื่อถือเป็นศูนย์ (Zero Trust)"
        },
        "description": {
          "en": "Requires explicit verification for every access request regardless of network location.",
          "th": "บังคับให้ตรวจสอบและยืนยันสิทธิ์ทุกคำขอเข้าถึงโดยไม่เชื่อถือเพียงเพราะอยู่ในเครือข่ายภายใน"
        },
        "explanation": {
          "en": "Zero Trust replaces implicit perimeter trust with continuous identity, device, and contextual checks paired with least privilege and micro-segmentation.",
          "th": "Zero Trust ยกเลิกความเชื่อถืออัตโนมัติในเครือข่ายภายใน โดยตรวจสอบตัวตน อุปกรณ์ และบริบททุกครั้งร่วมกับหลักสิทธิ์น้อยที่สุด"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Architecture: Zero Trust",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-025-term-pdp",
        "targetId": "MATCH-CC26-025-target-pdp",
        "term": {
          "en": "Policy Decision Point (PDP)",
          "th": "จุดตัดสินใจตามนโยบาย (PDP)"
        },
        "description": {
          "en": "Evaluates access requests against security policies to permit or deny access.",
          "th": "ประเมินคำขอเข้าถึงเทียบกับนโยบายความปลอดภัยเพื่อตัดสินใจอนุญาตหรือปฏิเสธ"
        },
        "explanation": {
          "en": "In Zero Trust architectures (NIST SP 800-207), the PDP makes the authorization decision based on identity, device posture, and risk signals, then instructs the PEP.",
          "th": "ใน Zero Trust (NIST SP 800-207) ตัว PDP ทำหน้าที่คำนวณและตัดสินสิทธิ์จากตัวตนและบริบท แล้วส่งคำสั่งไปยัง PEP เพื่อบังคับใช้"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Zero Trust components: PDP",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-025-term-pep",
        "targetId": "MATCH-CC26-025-target-pep",
        "term": {
          "en": "Policy Enforcement Point (PEP)",
          "th": "จุดบังคับใช้นโยบาย (PEP)"
        },
        "description": {
          "en": "Enables, monitors, or terminates connections based on policy decisions.",
          "th": "เปิด ควบคุม เฝ้าระวัง หรือตัดการเชื่อมต่อตามผลการตัดสินใจด้านนโยบาย"
        },
        "explanation": {
          "en": "The PEP acts as the gatekeeper between subjects and protected resources, enforcing allow or deny instructions issued by the Policy Decision Point.",
          "th": "PEP ทำหน้าที่เป็นด่านหน้าคอยบังคับใช้คำสั่งอนุญาตหรือปฏิเสธที่ได้รับจาก PDP เพื่อควบคุมการเชื่อมต่อสู่ทรัพยากร"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Zero Trust components: PEP",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-025-term-risk-based-auth",
        "targetId": "MATCH-CC26-025-target-risk-based-auth",
        "term": {
          "en": "Risk-Based Authentication",
          "th": "การยืนยันตัวตนตามระดับความเสี่ยง (Risk-Based Authentication)"
        },
        "description": {
          "en": "Adjusts authentication requirements dynamically based on contextual login risk signals.",
          "th": "ปรับระดับความเข้มงวดของการยืนยันตัวตนแบบไดนามิกตามสัญญาณความเสี่ยงของบริบทการล็อกอิน"
        },
        "explanation": {
          "en": "If a sign-in comes from an unfamiliar country or unmanaged device, risk-based authentication prompts for step-up MFA or blocks access automatically.",
          "th": "หากพบการล็อกอินจากประเทศผิดปกติหรืออุปกรณ์ที่ไม่รู้จัก ระบบจะขอการยืนยันตัวตนเพิ่มเติม (Step-up MFA) หรือบล็อกโดยอัตโนมัติ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Adaptive authentication",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-025-term-configuration-drift",
        "targetId": "MATCH-CC26-025-target-configuration-drift",
        "term": {
          "en": "Configuration Drift",
          "th": "การคลาดเคลื่อนของค่าตั้งระบบ (Configuration Drift)"
        },
        "description": {
          "en": "Occurs when system settings gradually deviate from an approved security baseline.",
          "th": "เกิดขึ้นเมื่อการตั้งค่าของระบบค่อย ๆ เบี่ยงเบนไปจากค่าตั้งต้นความปลอดภัยที่อนุมัติไว้"
        },
        "explanation": {
          "en": "Unapproved manual tweaks and emergency fixes cause configuration drift, introducing hidden vulnerabilities unless detected via automated compliance scanning.",
          "th": "การปรับแก้ค่าด้วยมือโดยไม่ผ่านการควบคุมทำให้ระบบคลาดเคลื่อนจาก Baseline และเกิดช่องโหว่แฝง จึงต้องตรวจจับอย่างต่อเนื่อง"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Configuration drift",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-026",
    "difficulty": "easy",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      5
    ],
    "objectives": [
      "1.5",
      "2.1",
      "2.4",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-026-term-code-of-ethics",
        "targetId": "MATCH-CC26-026-target-code-of-ethics",
        "term": {
          "en": "ISC2 Code of Ethics",
          "th": "จรรยาบรรณวิชาชีพ ISC2 (Code of Ethics)"
        },
        "description": {
          "en": "Establishes mandatory professional canons prioritizing public protection and ethical conduct.",
          "th": "กำหนดหลักจรรยาบรรณวิชาชีพที่บังคับปฏิบัติโดยยึดการปกป้องสังคมและความซื่อสัตย์เป็นสำคัญ"
        },
        "explanation": {
          "en": "ISC2 members commit to four mandatory canons: protect society, act honorably, provide diligent service, and advance the profession.",
          "th": "สมาชิก ISC2 ต้องยึดหลักจรรยาบรรณ 4 ประการ ได้แก่ ปกป้องสังคม ประพฤติสุจริต บริการอย่างรอบคอบ และพัฒนาวิชาชีพ"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "Professional ethics",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-026-term-cobit",
        "targetId": "MATCH-CC26-026-target-cobit",
        "term": {
          "en": "COBIT",
          "th": "กรอบการกำกับดูแลไอที COBIT"
        },
        "description": {
          "en": "Aligns enterprise IT governance and management with organizational business objectives.",
          "th": "เชื่อมโยงการกำกับดูแลและบริหารเทคโนโลยีสารสนเทศระดับองค์กรให้สอดคล้องเป้าหมายธุรกิจ"
        },
        "explanation": {
          "en": "COBIT helps boards and executives oversee enterprise IT value delivery, resource optimization, and risk governance across the organization.",
          "th": "COBIT ช่วยให้คณะกรรมการและผู้บริหารกำกับดูแลการสร้างคุณค่าและการบริหารความเสี่ยงด้านไอทีให้สอดคล้องกับเป้าหมายธุรกิจ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Governance frameworks: COBIT",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-026-term-mttd",
        "targetId": "MATCH-CC26-026-target-mttd",
        "term": {
          "en": "Mean Time to Detect (MTTD)",
          "th": "เวลาเฉลี่ยในการตรวจจับเหตุ (MTTD)"
        },
        "description": {
          "en": "Measures the average time from when an incident starts until discovery.",
          "th": "วัดระยะเวลาเฉลี่ยตั้งแต่เหตุการณ์ความปลอดภัยเริ่มต้นขึ้นจนกระทั่งตรวจพบ"
        },
        "explanation": {
          "en": "Lower MTTD indicates stronger monitoring and alerting effectiveness, reducing dwell time before attackers can escalate privileges or exfiltrate data.",
          "th": "ค่า MTTD ที่ต่ำสะท้อนประสิทธิภาพการเฝ้าระวังและแจ้งเตือนที่ดี ช่วยลดเวลาที่ผู้โจมตีแฝงตัวอยู่ในระบบ"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Incident metrics: MTTD",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-026-term-mttr",
        "targetId": "MATCH-CC26-026-target-mttr",
        "term": {
          "en": "Mean Time to Respond (MTTR)",
          "th": "เวลาเฉลี่ยในการตอบสนองหรือกู้คืน (MTTR)"
        },
        "description": {
          "en": "Measures the average time taken to contain or restore services after detection.",
          "th": "วัดระยะเวลาเฉลี่ยที่ใช้ในการควบคุมเหตุหรือฟื้นฟูบริการหลังจากตรวจพบเหตุการณ์"
        },
        "explanation": {
          "en": "Organizations must define consistent start and end events for MTTR (such as detection to containment or restoration) before comparing team performance.",
          "th": "องค์กรต้องกำหนดจุดเริ่มต้นและจุดสิ้นสุดของ MTTR ให้เป็นมาตรฐานเดียวกันก่อนนำมาเปรียบเทียบผลงานระหว่างทีม"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Incident metrics: MTTR",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-026-term-tabletop-exercise",
        "targetId": "MATCH-CC26-026-target-tabletop-exercise",
        "term": {
          "en": "Tabletop Exercise",
          "th": "การฝึกซ้อมบนโต๊ะ (Tabletop Exercise)"
        },
        "description": {
          "en": "Walks response teams through a simulated incident scenario via structured discussion.",
          "th": "จำลองสถานการณ์เหตุการณ์ผ่านการอภิปรายร่วมกันของทีมรับมือโดยไม่กระทบระบบจริง"
        },
        "explanation": {
          "en": "Tabletop exercises test decision-making, roles, and communication plans safely at low cost, though they do not validate hands-on technical tools.",
          "th": "Tabletop Exercise ทดสอบการตัดสินใจ บทบาท และการสื่อสารได้อย่างปลอดภัยและประหยัด แต่ไม่ได้ทดสอบการทำงานเชิงเทคนิคของระบบจริง"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response exercises",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-027",
    "difficulty": "hard",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.4",
      "3.1",
      "4.2",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-027-term-secondary-risk",
        "targetId": "MATCH-CC26-027-target-secondary-risk",
        "term": {
          "en": "Secondary Risk",
          "th": "ความเสี่ยงทุติยภูมิ (Secondary Risk)"
        },
        "description": {
          "en": "Emerges as a new risk directly introduced by implementing a security control.",
          "th": "ความเสี่ยงรูปแบบใหม่ที่เกิดขึ้นโดยตรงจากการนำมาตรการควบคุมเดิมมาใช้งาน"
        },
        "explanation": {
          "en": "For example, encrypting databases reduces disclosure risk but introduces the secondary risk of permanent data loss if decryption keys are lost.",
          "th": "ตัวอย่างเช่น การเข้ารหัสฐานข้อมูลช่วยลดความเสี่ยงข้อมูลรั่ว แต่ก่อให้เกิดความเสี่ยงทุติยภูมิคือสูญเสียข้อมูลถาวรหากทำกุญแจหาย"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk concepts: Secondary Risk",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-027-term-kci",
        "targetId": "MATCH-CC26-027-target-kci",
        "term": {
          "en": "Key Control Indicator (KCI)",
          "th": "ตัวชี้วัดประสิทธิผลการควบคุม (KCI)"
        },
        "description": {
          "en": "Evaluates whether an implemented security safeguard operates effectively as intended.",
          "th": "ประเมินว่ามาตรการควบคุมความปลอดภัยที่นำมาใช้ทำงานได้ผลตามวัตถุประสงค์จริงหรือไม่"
        },
        "explanation": {
          "en": "KCIs test real control outcomes—such as percentage of terminated accounts disabled on time—rather than merely counting meetings or installed agents.",
          "th": "KCI วัดผลลัพธ์จริงของมาตรการควบคุม เช่น ร้อยละบัญชีพนักงานออกที่ถูกปิดทันเวลา ไม่ใช่นับเพียงจำนวนเอกสารหรือการประชุม"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Security metrics: KCI",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-027-term-privilege-creep",
        "targetId": "MATCH-CC26-027-target-privilege-creep",
        "term": {
          "en": "Privilege Creep",
          "th": "การสะสมสิทธิ์เกินจำเป็น (Privilege Creep)"
        },
        "description": {
          "en": "Accumulates excess user permissions over time as roles and projects change.",
          "th": "การที่ผู้ใช้สะสมสิทธิ์เข้าถึงเกินความจำเป็นเมื่อเปลี่ยนบทบาทหรือย้ายโครงการหลายครั้ง"
        },
        "explanation": {
          "en": "When movers receive new permissions without revoking old ones, accounts violate least privilege; periodic access reviews detect and remove accumulated excess rights.",
          "th": "เมื่อพนักงานย้ายงานแล้วได้รับสิทธิ์ใหม่โดยไม่ได้ถอนสิทธิ์เก่าจะเกิดการสะสมสิทธิ์เกินจำเป็น ต้องตรวจแก้ด้วยการทบทวนสิทธิ์เป็นระยะ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Identity lifecycle risks",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-027-term-east-west-traffic",
        "targetId": "MATCH-CC26-027-target-east-west-traffic",
        "term": {
          "en": "East-West Traffic",
          "th": "ทราฟฟิกแนวขวางภายในเครือข่าย (East-West Traffic)"
        },
        "description": {
          "en": "Flows laterally between internal servers, workloads, or network segments.",
          "th": "การรับส่งทราฟฟิกแนวขวางระหว่างเซิร์ฟเวอร์ เวิร์กโหลด หรือส่วนเครือข่ายภายในด้วยกัน"
        },
        "explanation": {
          "en": "Attackers exploit unmonitored east-west traffic for lateral movement after an initial breach; micro-segmentation and internal inspection are built to restrict it.",
          "th": "ผู้โจมตีมักอาศัยทราฟฟิกแนวขวางที่ไม่ได้ตรวจสอบเพื่อลุกลามข้ามเครื่องภายใน Micro-segmentation จึงถูกออกแบบมาเพื่อควบคุมเส้นทางนี้"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Network traffic patterns",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-027-term-false-negative",
        "targetId": "MATCH-CC26-027-target-false-negative",
        "term": {
          "en": "False Negative",
          "th": "ผลลบลวง (False Negative)"
        },
        "description": {
          "en": "Occurs when a security control fails to detect an actual malicious event.",
          "th": "เกิดขึ้นเมื่อระบบตรวจจับไม่สามารถแจ้งเตือนหรือตรวจพบเหตุการณ์อันตรายที่เกิดขึ้นจริง"
        },
        "explanation": {
          "en": "False negatives are particularly dangerous because real intrusions proceed unnoticed, whereas false positives generate unnecessary alerts that contribute to analyst fatigue.",
          "th": "False Negative มีความเสี่ยงสูงเพราะปล่อยให้การโจมตีจริงเล็ดลอดโดยไม่มีการแจ้งเตือน ต่างจาก False Positive ที่แจ้งเตือนผิดพลาดจากเหตุปกติ"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Detection accuracy: False Negative",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Watch fine distinctions: Secondary Risk is created by a control itself, False Negative misses a real threat, and Eradication removes root causes after Containment.",
      "th": "จับจุดต่างระดับลึก: Secondary Risk เกิดจากมาตรการที่นำมาใช้, False Negative พลาดภัยจริง และ Eradication กำจัดต้นตอหลังขั้น Containment"
    }
  },
  {
    "id": "MATCH-CC26-028",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-028-term-threat",
        "targetId": "MATCH-CC26-028-target-threat",
        "term": {
          "en": "Threat",
          "th": "ภัยคุกคาม (Threat)"
        },
        "description": {
          "en": "Any potential event or actor capable of harming an information asset.",
          "th": "เหตุการณ์หรือผู้กระทำใด ๆ ที่มีศักยภาพก่อให้เกิดความเสียหายต่อสินทรัพย์สารสนเทศ"
        },
        "explanation": {
          "en": "Threats include cybercriminals, insider mistakes, malware, and natural disasters; a threat becomes risk only when it can exploit a vulnerability on an asset.",
          "th": "ภัยคุกคามครอบคลุมทั้งผู้โจมตี ความผิดพลาดของคน มัลแวร์ และภัยธรรมชาติ โดยจะกลายเป็นความเสี่ยงเมื่อมีช่องโหว่ที่ถูกโจมตีได้"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk fundamentals: Threat",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-028-term-vulnerability",
        "targetId": "MATCH-CC26-028-target-vulnerability",
        "term": {
          "en": "Vulnerability",
          "th": "ช่องโหว่ (Vulnerability)"
        },
        "description": {
          "en": "A weakness in a system, process, or control that a threat can exploit.",
          "th": "จุดอ่อนในระบบ กระบวนการ หรือมาตรการควบคุมที่ภัยคุกคามสามารถใช้ประโยชน์ได้"
        },
        "explanation": {
          "en": "Examples include unpatched software, weak passwords, or unlocked server doors; reducing vulnerabilities through patching and hardening lowers likelihood of compromise.",
          "th": "ตัวอย่างช่องโหว่ เช่น ซอฟต์แวร์ไม่แพตช์ รหัสผ่านอ่อน หรือประตูห้องเซิร์ฟเวอร์ไม่ล็อก การอุดช่องโหว่ช่วยลดโอกาสการถูกเจาะระบบ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk fundamentals: Vulnerability",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-028-term-sle",
        "targetId": "MATCH-CC26-028-target-sle",
        "term": {
          "en": "Single Loss Expectancy (SLE)",
          "th": "ความเสียหายคาดการณ์ต่อครั้ง (SLE)"
        },
        "description": {
          "en": "Estimates the monetary loss resulting from one occurrence of a risk event.",
          "th": "ประมาณการมูลค่าความเสียหายทางการเงินที่เกิดขึ้นจากเหตุความเสี่ยงหนึ่งครั้ง"
        },
        "explanation": {
          "en": "SLE equals Asset Value multiplied by Exposure Factor (AV × EF), expressing financial impact before considering how frequently the event occurs per year.",
          "th": "SLE คำนวณจากมูลค่าสินทรัพย์คูณสัดส่วนความเสียหาย (AV × EF) เพื่อบอกผลกระทบต่อเหตุการณ์หนึ่งครั้งก่อนนำความถี่รายปีมาคูณ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Quantitative risk: SLE",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-028-term-ale",
        "targetId": "MATCH-CC26-028-target-ale",
        "term": {
          "en": "Annualized Loss Expectancy (ALE)",
          "th": "ความเสียหายคาดการณ์รายปี (ALE)"
        },
        "description": {
          "en": "Estimates the expected financial loss from a threat over one full year.",
          "th": "ประมาณการมูลค่าความเสียหายทางการเงินที่คาดว่าจะเกิดจากภัยคุกคามตลอดหนึ่งปี"
        },
        "explanation": {
          "en": "ALE equals SLE multiplied by Annualized Rate of Occurrence (ARO), helping management compare yearly risk cost against the annual cost of a safeguard.",
          "th": "ALE เท่ากับ SLE คูณอัตราการเกิดต่อปี (ARO) ช่วยให้ผู้บริหารเทียบต้นทุนความเสียหายรายปีกับงบประมาณของมาตรการป้องกัน"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Quantitative risk: ALE",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-028-term-risk-acceptance",
        "targetId": "MATCH-CC26-028-target-risk-acceptance",
        "term": {
          "en": "Risk Acceptance",
          "th": "การยอมรับความเสี่ยง (Risk Acceptance)"
        },
        "description": {
          "en": "Formally chooses to retain a risk without adding new mitigating controls.",
          "th": "ตัดสินใจอย่างเป็นทางการที่จะรับความเสี่ยงไว้เองโดยไม่เพิ่มมาตรการลดความเสี่ยงใหม่"
        },
        "explanation": {
          "en": "Risk acceptance is appropriate only when residual risk is within organizational tolerance and formally documented and approved by the designated risk owner.",
          "th": "การยอมรับความเสี่ยงเหมาะสมเมื่อระดับความเสี่ยงอยู่ในเกณฑ์ที่ยอมรับได้ และต้องบันทึกพร้อมได้รับอนุมัติจากเจ้าของความเสี่ยงอย่างเป็นทางการ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk treatment: Acceptance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Remember quantitative risk formulas: SLE = AV × EF, and ALE = SLE × ARO.",
      "th": "จำสูตรคำนวณความเสี่ยงเชิงปริมาณ: SLE = AV × EF และ ALE = SLE × ARO"
    }
  },
  {
    "id": "MATCH-CC26-029",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "2.4",
      "3.2",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-029-term-privacy",
        "targetId": "MATCH-CC26-029-target-privacy",
        "term": {
          "en": "Data Privacy",
          "th": "ความเป็นส่วนตัวของข้อมูล (Data Privacy)"
        },
        "description": {
          "en": "Governs lawful collection, use, sharing, and protection of personal information.",
          "th": "กำกับดูแลการเก็บ ใช้ เปิดเผย และคุ้มครองข้อมูลส่วนบุคคลอย่างถูกต้องตามกฎหมายและเหมาะสม"
        },
        "explanation": {
          "en": "Privacy goes beyond technical confidentiality to include consent, purpose limitation, data minimization, and individual rights over personally identifiable information (PII).",
          "th": "ความเป็นส่วนตัวครอบคลุมมากกว่าการรักษาความลับเชิงเทคนิค โดยรวมถึงความยินยอม การจำกัดวัตถุประสงค์ และสิทธิ์ของเจ้าของข้อมูลส่วนบุคคล"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Privacy principles",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-029-term-scorecard",
        "targetId": "MATCH-CC26-029-target-scorecard",
        "term": {
          "en": "Security Scorecard",
          "th": "บัตรคะแนนความปลอดภัย (Security Scorecard)"
        },
        "description": {
          "en": "Compares periodic security performance metrics against approved organizational targets.",
          "th": "เปรียบเทียบผลการดำเนินงานด้านความปลอดภัยตามรอบเวลากับเป้าหมายที่องค์กรอนุมัติ"
        },
        "explanation": {
          "en": "Scorecards summarize monthly or quarterly alignment with strategic goals (such as patch SLA targets), whereas operational dashboards track live alerts.",
          "th": "Scorecard สรุปผลงานรายเดือนหรือรายไตรมาสเทียบกับเป้าหมายเชิงกลยุทธ์ ต่างจาก Dashboard ที่แสดงสถานะการแจ้งเตือนแบบเรียลไทม์"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Security reporting: Scorecard",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-029-term-salt",
        "targetId": "MATCH-CC26-029-target-salt",
        "term": {
          "en": "Password Salt",
          "th": "ค่าสุ่มเติมก่อนแฮช (Password Salt)"
        },
        "description": {
          "en": "Adds a unique random value to each password before hashing storage.",
          "th": "เพิ่มค่าสุ่มที่ไม่ซ้ำกันเข้าไปในรหัสผ่านแต่ละรายการก่อนทำการแฮชเพื่อจัดเก็บ"
        },
        "explanation": {
          "en": "Salting ensures two users with identical passwords produce completely different hashes, thwarting precomputed rainbow tables and bulk lookup attacks.",
          "th": "Salt ทำให้รหัสผ่านที่เหมือนกันได้ค่าแฮชต่างกัน ป้องกันการใช้ตารางแฮชที่คำนวณล่วงหน้า (Rainbow Table) ในการแกะรหัสผ่าน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Credential protection: Salt",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-029-term-ddos",
        "targetId": "MATCH-CC26-029-target-ddos",
        "term": {
          "en": "Distributed Denial of Service (DDoS)",
          "th": "การโจมตีปฏิเสธการให้บริการแบบกระจาย (DDoS)"
        },
        "description": {
          "en": "Floods a target service with traffic from many compromised sources simultaneously.",
          "th": "ระดมส่งทราฟฟิกจำนวนมหาศาลจากหลายแหล่งที่ถูกควบคุมพร้อมกันเพื่อทำให้บริการล่ม"
        },
        "explanation": {
          "en": "DDoS attacks directly threaten availability by exhausting bandwidth, server memory, or application connections; rate limiting and CDN scrubbing help absorb traffic.",
          "th": "DDoS มุ่งทำลายความพร้อมใช้งาน (Availability) ด้วยการทำให้แบนด์วิดท์หรือทรัพยากรระบบเต็ม ป้องกันได้ด้วย Rate Limiting และบริการกรองทราฟฟิก"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network threats: DDoS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-029-term-hsm",
        "targetId": "MATCH-CC26-029-target-hsm",
        "term": {
          "en": "Hardware Security Module (HSM)",
          "th": "โมดูลฮาร์ดแวร์รักษาความปลอดภัย (HSM)"
        },
        "description": {
          "en": "Dedicated tamper-resistant hardware device that securely generates and stores cryptographic keys.",
          "th": "อุปกรณ์ฮาร์ดแวร์เฉพาะทางที่ทนต่อการงัดแงะสำหรับสร้างและจัดเก็บกุญแจเข้ารหัสอย่างปลอดภัย"
        },
        "explanation": {
          "en": "HSMs protect high-value private keys—such as Certificate Authority signing keys—so keys never leave protected hardware memory in plaintext.",
          "th": "HSM ปกป้องกุญแจส่วนตัวมูลค่าสูง เช่น กุญแจลงนามของ CA ไม่ให้หลุดออกจากหน่วยความจำฮาร์ดแวร์ที่ปลอดภัยในรูปข้อความธรรมดา"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptographic hardware: HSM",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-030",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      5
    ],
    "objectives": [
      "1.1",
      "2.1",
      "2.2",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-030-term-shadow-ai",
        "targetId": "MATCH-CC26-030-target-shadow-ai",
        "term": {
          "en": "Shadow AI",
          "th": "การใช้งาน AI นอกการอนุมัติ (Shadow AI)"
        },
        "description": {
          "en": "Involves employees using unapproved AI tools with organizational work data.",
          "th": "เกิดขึ้นเมื่อพนักงานนำเครื่องมือ AI ที่ไม่ได้รับอนุมัติมาใช้งานร่วมกับข้อมูลขององค์กร"
        },
        "explanation": {
          "en": "Shadow AI creates data leakage, privacy, and compliance risks when confidential documents are pasted into unmanaged external prompts.",
          "th": "Shadow AI ก่อให้เกิดความเสี่ยงข้อมูลรั่วไหลและการละเมิดข้อกำหนดเมื่อพนักงานนำเอกสารลับไปป้อนในบริการ AI ภายนอกที่ไม่ได้รับการกำกับ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "AI Governance: Shadow AI",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-030-term-ai-hallucination",
        "targetId": "MATCH-CC26-030-target-ai-hallucination",
        "term": {
          "en": "AI Hallucination",
          "th": "การสร้างข้อมูลเท็จของ AI (Hallucination)"
        },
        "description": {
          "en": "Occurs when a generative AI produces confident yet fabricated facts or citations.",
          "th": "เกิดขึ้นเมื่อ AI สร้างข้อมูลหรือแหล่งอ้างอิงที่แต่งขึ้นอย่างมั่นใจแต่ไม่เป็นความจริง"
        },
        "explanation": {
          "en": "Because generative models predict plausible text rather than verifying truth, human review and authoritative source checking are essential before relying on AI output.",
          "th": "เนื่องจากโมเดลภาษาสร้างข้อความตามความน่าจะเป็น ไม่ใช่การยืนยันข้อเท็จจริง จึงต้องมีคนตรวจสอบแหล่งอ้างอิงก่อนนำไปใช้ตัดสินใจเสมอ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "AI Risks: Hallucination",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-030-term-data-poisoning",
        "targetId": "MATCH-CC26-030-target-data-poisoning",
        "term": {
          "en": "Data Poisoning",
          "th": "การปนเปื้อนข้อมูลฝึก AI (Data Poisoning)"
        },
        "description": {
          "en": "Corrupts machine learning training datasets to manipulate future model behavior.",
          "th": "จงใจปนเปื้อนหรือบิดเบือนชุดข้อมูลฝึกสอนเพื่อควบคุมพฤติกรรมของโมเดลในอนาคต"
        },
        "explanation": {
          "en": "Poisoned training data can implant hidden backdoors or bias classifier decisions, making training-data provenance and integrity controls vital.",
          "th": "ข้อมูลฝึกที่ถูกปนเปื้อนอาจฝังช่องทางลับหรือทำให้โมเดลตัดสินใจผิดพลาด จึงต้องตรวจสอบแหล่งที่มาและความครบถ้วนของชุดข้อมูลฝึก"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "AI Security: Data Poisoning",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-030-term-prompt-injection",
        "targetId": "MATCH-CC26-030-target-prompt-injection",
        "term": {
          "en": "Prompt Injection",
          "th": "การฉีดคำสั่งผ่านพรอมต์ (Prompt Injection)"
        },
        "description": {
          "en": "Crafts deceptive text inputs to override an AI assistant's intended instructions.",
          "th": "ออกแบบข้อความป้อนเข้าที่หลอกลวงเพื่อแทรกแซงหรือข้ามคำสั่งตั้งต้นของผู้ช่วย AI"
        },
        "explanation": {
          "en": "Prompt injection can trick LLM-integrated applications into leaking hidden system prompts, bypassing safety filters, or invoking unauthorized backend tools.",
          "th": "Prompt Injection สามารถหลอกให้แอปที่เชื่อมกับ LLM เปิดเผยข้อมูลลับหรือเรียกใช้งานเครื่องมือหลังบ้านนอกเหนือสิทธิ์ที่กำหนด"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "AI Security: Prompt Injection",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-030-term-model-drift",
        "targetId": "MATCH-CC26-030-target-model-drift",
        "term": {
          "en": "Model Drift",
          "th": "การเสื่อมประสิทธิภาพของโมเดล (Model Drift)"
        },
        "description": {
          "en": "Degrades AI prediction accuracy over time as real-world data patterns shift.",
          "th": "ความแม่นยำในการทำนายของโมเดล AI ลดลงตามเวลาเมื่อรูปแบบข้อมูลในโลกจริงเปลี่ยนแปลง"
        },
        "explanation": {
          "en": "Continuous monitoring and approved fallback workflows (such as manual review) protect operations when an AI fraud or security detector drifts below thresholds.",
          "th": "การเฝ้าระวังต่อเนื่องและมีขั้นตอนสำรอง เช่น การให้คนตรวจสอบ ช่วยลดความเสี่ยงเมื่อโมเดลตรวจจับความผิดปกติเริ่มแม่นยำลดลง"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "AI Resilience: Model Drift",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-031",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.1",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-031-term-vestibule",
        "targetId": "MATCH-CC26-031-target-vestibule",
        "term": {
          "en": "Access Control Vestibule",
          "th": "ห้องกั้นควบคุมการเข้าออกสองชั้น (Access Control Vestibule)"
        },
        "description": {
          "en": "Uses two interlocking doors to prevent unauthorized tailgating into sensitive rooms.",
          "th": "ใช้ประตูสองชั้นที่ทำงานสัมพันธ์กันเพื่อป้องกันการเดินตามเข้าพื้นที่สำคัญโดยไม่ได้รับสิทธิ์"
        },
        "explanation": {
          "en": "Also called a mantrap, the outer door must close and lock before the inner door unlocks, ensuring each individual authenticates separately.",
          "th": "หรือที่เรียกว่า Mantrap โดยประตูชั้นนอกต้องปิดล็อกก่อนประตูชั้นในจึงจะเปิด ช่วยให้ตรวจสอบตัวตนได้ทีละคนอย่างเข้มงวด"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Physical access controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-031-term-bollard",
        "targetId": "MATCH-CC26-031-target-bollard",
        "term": {
          "en": "Bollards",
          "th": "เสากั้นยานพาหนะ (Bollards)"
        },
        "description": {
          "en": "Reinforced physical posts that stop vehicles from ramming a building perimeter.",
          "th": "เสาแข็งแรงบริเวณรอบอาคารเพื่อสกัดกั้นไม่ให้ยานพาหนะพุ่งชนเข้าสู่พื้นที่"
        },
        "explanation": {
          "en": "Bollards serve as a physical preventive control protecting data center walls, lobbies, and pedestrian entry points from vehicle-borne attacks.",
          "th": "Bollards เป็นมาตรการป้องกันทางกายภาพที่ช่วยปกป้องผนังศูนย์ข้อมูลและทางเข้าอาคารจากการพุ่งชนด้วยยานพาหนะ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Perimeter physical security",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-031-term-visitor-log",
        "targetId": "MATCH-CC26-031-target-visitor-log",
        "term": {
          "en": "Visitor Log",
          "th": "สมุดลงทะเบียนผู้มาเยือน (Visitor Log)"
        },
        "description": {
          "en": "Records guest identities, entry times, hosts, and exit times at facilities.",
          "th": "บันทึกชื่อผู้มาเยือน เวลาเข้าออก และชื่อผู้รับรองเมื่อเข้าสู่สถานที่ขององค์กร"
        },
        "explanation": {
          "en": "Visitor logs combined with visible temporary badges and escort policies provide accountability and audit trails for non-employee facility access.",
          "th": "สมุดลงทะเบียนร่วมกับบัตรผู้มาเยือนและนโยบายผู้ติดตามช่วยสร้างความรับผิดชอบและหลักฐานตรวจสอบการเข้าพื้นที่ของบุคคลภายนอก"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical visitor management",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-031-term-smart-card",
        "targetId": "MATCH-CC26-031-target-smart-card",
        "term": {
          "en": "Smart Card",
          "th": "สมาร์ตการ์ด (Smart Card)"
        },
        "description": {
          "en": "Physical token with an embedded microchip used for cryptographic authentication.",
          "th": "บัตรกายภาพที่ฝังไมโครชิปภายในสำหรับยืนยันตัวตนทางวิทยาการรหัสลับ"
        },
        "explanation": {
          "en": "A smart card satisfies the \"something you have\" authentication factor and is often paired with a PIN to form strong multi-factor authentication.",
          "th": "สมาร์ตการ์ดเป็นปัจจัยประเภท \"สิ่งที่คุณมี\" และมักใช้ร่วมกับรหัส PIN เพื่อสร้างการยืนยันตัวตนแบบหลายปัจจัยที่แข็งแกร่ง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication tokens",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-031-term-cctv",
        "targetId": "MATCH-CC26-031-target-cctv",
        "term": {
          "en": "Closed-Circuit Television (CCTV)",
          "th": "ระบบกล้องวงจรปิด (CCTV)"
        },
        "description": {
          "en": "Monitors and records physical facility activity to deter and investigate intrusions.",
          "th": "เฝ้าสังเกตและบันทึกภาพกิจกรรมในสถานที่จริงเพื่อป้องปรามและใช้ตรวจสอบการบุกรุก"
        },
        "explanation": {
          "en": "CCTV acts primarily as a detective and deterrent physical control; recorded footage provides vital evidence after unauthorized physical entry.",
          "th": "กล้องวงจรปิดทำหน้าที่ทั้งตรวจจับและป้องปรามทางกายภาพ โดยภาพที่บันทึกไว้เป็นหลักฐานสำคัญหลังเกิดการบุกรุกสถานที่"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Physical surveillance",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Physical access controls layer from outer perimeter to room entry: Bollards stop vehicles, Mantraps stop tailgating, Badges authenticate people.",
      "th": "มาตรการกายภาพวางซ้อนเป็นชั้น: Bollards กันรถพุ่งชน, Access Control Vestibule กันการเดินตาม, บัตรเข้าออกยืนยันตัวตน"
    }
  },
  {
    "id": "MATCH-CC26-032",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      2,
      5
    ],
    "objectives": [
      "2.4",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-032-term-eradication",
        "targetId": "MATCH-CC26-032-target-eradication",
        "term": {
          "en": "Eradication",
          "th": "การกำจัดต้นตอเหตุการณ์ (Eradication)"
        },
        "description": {
          "en": "Removes malware, compromised accounts, and root causes from affected systems.",
          "th": "กำจัดมัลแวร์ บัญชีที่ถูกยึด และต้นตอของปัญหาออกจากระบบที่ได้รับผลกระทบ"
        },
        "explanation": {
          "en": "Eradication follows containment to ensure adversaries cannot regain entry via leftover persistence mechanisms before systems return to production.",
          "th": "Eradication ทำต่อจากขั้นควบคุมเหตุ เพื่อลบช่องทางแฝงตัวและอุดจุดอ่อนต้นเหตุไม่ให้ผู้โจมตีกลับเข้ามาซ้ำได้ก่อนกู้คืนระบบ"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response: Eradication",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-032-term-recovery-phase",
        "targetId": "MATCH-CC26-032-target-recovery-phase",
        "term": {
          "en": "Recovery",
          "th": "การฟื้นฟูระบบหลังเหตุการณ์ (Recovery)"
        },
        "description": {
          "en": "Restores clean systems to normal operations and validates their security readiness.",
          "th": "นำระบบที่สะอาดกลับมาให้บริการตามปกติพร้อมตรวจสอบความพร้อมและความปลอดภัย"
        },
        "explanation": {
          "en": "During recovery, teams rebuild from trusted media or verified backups, monitor closely for reinfection, and confirm business operations function safely.",
          "th": "ในขั้น Recovery ทีมงานจะกู้ระบบจากชุดสำรองที่เชื่อถือได้ เฝ้าระวังอาการผิดปกติซ้ำ และยืนยันว่าบริการทำงานได้อย่างปลอดภัย"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response: Recovery",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-032-term-lessons-learned",
        "targetId": "MATCH-CC26-032-target-lessons-learned",
        "term": {
          "en": "Lessons Learned",
          "th": "การถอดบทเรียนหลังเหตุการณ์ (Lessons Learned)"
        },
        "description": {
          "en": "Reviews an incident afterward to identify root causes and strengthen future defenses.",
          "th": "ทบทวนเหตุการณ์หลังจัดการเสร็จสิ้นเพื่อหาสาเหตุรากเหง้าและปรับปรุงการป้องกันในอนาคต"
        },
        "explanation": {
          "en": "Post-incident reviews update playbooks, detection rules, and training without blame so the organization responds faster and reduces future risk.",
          "th": "การทบทวนหลังเหตุการณ์ช่วยปรับปรุงคู่มือรับมือ กฎตรวจจับ และการอบรม เพื่อลดความเสี่ยงและรับมือเหตุครั้งต่อไปได้ดียิ่งขึ้น"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response: Lessons Learned",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-032-term-csirt",
        "targetId": "MATCH-CC26-032-target-csirt",
        "term": {
          "en": "Computer Security Incident Response Team (CSIRT)",
          "th": "ทีมตอบสนองเหตุการณ์ความปลอดภัยไซเบอร์ (CSIRT)"
        },
        "description": {
          "en": "Cross-functional group responsible for coordinating and executing incident response activities.",
          "th": "กลุ่มบุคลากรสหสาขาที่รับผิดชอบประสานงานและดำเนินการรับมือเหตุการณ์ความปลอดภัยไซเบอร์"
        },
        "explanation": {
          "en": "A CSIRT spans technical analysts, incident commanders, legal, PR, HR, and executives so technical containment aligns with legal and business obligations.",
          "th": "CSIRT ประกอบด้วยนักวิเคราะห์เทคนิค ผู้นำเหตุการณ์ ฝ่ายกฎหมาย ประชาสัมพันธ์ บุคคล และผู้บริหาร เพื่อรับมือครบทั้งด้านเทคนิคและธุรกิจ"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response roles",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-032-term-dashboard",
        "targetId": "MATCH-CC26-032-target-dashboard",
        "term": {
          "en": "Operational Dashboard",
          "th": "แดชบอร์ดปฏิบัติการ (Operational Dashboard)"
        },
        "description": {
          "en": "Displays live, real-time security alerts and current operational status.",
          "th": "แสดงการแจ้งเตือนความปลอดภัยและสถานะการดำเนินงานปัจจุบันแบบเรียลไทม์"
        },
        "explanation": {
          "en": "SOC analysts use live dashboards during shifts to track active alerts and queue health, contrasting with monthly scorecards or annual audit reports.",
          "th": "นักวิเคราะห์ SOC ใช้แดชบอร์ดสดระหว่างเข้ากะเพื่อดูการแจ้งเตือนที่กำลังเกิด ต่างจาก Scorecard รายเดือนหรือรายงานตรวจประจำปี"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Security reporting: Dashboard",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-033",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      2
    ],
    "objectives": [
      "2.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-033-term-full-backup",
        "targetId": "MATCH-CC26-033-target-full-backup",
        "term": {
          "en": "Full Backup",
          "th": "การสำรองข้อมูลแบบเต็ม (Full Backup)"
        },
        "description": {
          "en": "Copies all selected data completely into a single standalone backup set.",
          "th": "คัดลอกข้อมูลทั้งหมดที่เลือกเก็บไว้ในชุดสำรองเพียงชุดเดียวอย่างครบถ้วน"
        },
        "explanation": {
          "en": "Full backups provide the simplest, fastest single-set restoration but require the longest backup window and greatest storage capacity.",
          "th": "Full Backup กู้คืนได้ง่ายและเร็วที่สุดจากชุดเดียว แต่ใช้เวลาในการสำรองนานและเปลืองพื้นที่จัดเก็บมากที่สุด"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Backup strategies: Full",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-033-term-differential-backup",
        "targetId": "MATCH-CC26-033-target-differential-backup",
        "term": {
          "en": "Differential Backup",
          "th": "การสำรองข้อมูลแบบส่วนต่าง (Differential Backup)"
        },
        "description": {
          "en": "Copies all data modified since the most recent full backup.",
          "th": "คัดลอกข้อมูลทั้งหมดที่มีการเปลี่ยนแปลงนับตั้งแต่การสำรองแบบเต็มครั้งล่าสุด"
        },
        "explanation": {
          "en": "Restoring from differential backups requires only the last full backup plus the latest differential set, balancing restore speed against growing daily backup size.",
          "th": "การกู้คืนใช้เพียงชุด Full ล่าสุดคู่กับชุด Differential ล่าสุดเพียงชุดเดียว ทำให้กู้คืนเร็วกว่าแบบ Incremental"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Backup strategies: Differential",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-033-term-incremental-backup",
        "targetId": "MATCH-CC26-033-target-incremental-backup",
        "term": {
          "en": "Incremental Backup",
          "th": "การสำรองข้อมูลแบบส่วนเพิ่ม (Incremental Backup)"
        },
        "description": {
          "en": "Copies only data changed since the last backup of any kind.",
          "th": "คัดลอกเฉพาะข้อมูลที่เปลี่ยนแปลงนับจากการสำรองครั้งก่อนหน้าไม่ว่าแบบใด"
        },
        "explanation": {
          "en": "Incremental backups run quickly and save storage, but restoration takes longer because the last full backup plus every subsequent incremental set are needed.",
          "th": "Incremental สำรองได้เร็วและประหยัดพื้นที่ที่สุด แต่กู้คืนช้ากว่าเพราะต้องใช้ชุด Full ล่าสุดร่วมกับชุด Incremental ทุกชุดที่ตามมาตามลำดับ"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Backup strategies: Incremental",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-033-term-wrt",
        "targetId": "MATCH-CC26-033-target-wrt",
        "term": {
          "en": "Work Recovery Time (WRT)",
          "th": "เวลาตรวจสอบและเตรียมงานกลับสู่ปกติ (WRT)"
        },
        "description": {
          "en": "Measures time needed to verify recovered systems and backlog before resuming business.",
          "th": "วัดเวลาที่ใช้ในการตรวจสอบความถูกต้องของระบบที่กู้คืนและข้อมูลค้างก่อนเริ่มงานธุรกิจ"
        },
        "explanation": {
          "en": "WRT occurs after IT systems are restored (RTO); total disruption equals RTO + WRT and must not exceed Maximum Tolerable Downtime (MTD).",
          "th": "WRT เกิดขึ้นหลังกู้ระบบไอทีเสร็จ (RTO) โดยระยะเวลาหยุดธุรกิจทั้งหมดคือ RTO + WRT ซึ่งต้องไม่เกิน MTD"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Continuity metrics: WRT",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-033-term-failover",
        "targetId": "MATCH-CC26-033-target-failover",
        "term": {
          "en": "Failover",
          "th": "การสลับไปยังระบบสำรอง (Failover)"
        },
        "description": {
          "en": "Automatically or manually switches operations to a redundant standby system during failure.",
          "th": "สลับการทำงานไปยังระบบสำรองที่เตรียมไว้โดยอัตโนมัติหรือด้วยมือเมื่อระบบหลักขัดข้อง"
        },
        "explanation": {
          "en": "Failover minimizes service interruption for high-availability workloads, though synchronous failover alone cannot undo replicated accidental deletions without versioned backups.",
          "th": "Failover ช่วยลดเวลาหยุดชะงักของระบบสำคัญ แต่ไม่ทดแทนการสำรองหลายเวอร์ชันหากเกิดการลบข้อมูลโดยไม่ตั้งใจแล้วถูกจำลองตามไป"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Resilience: Failover",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ],
    "examTip": {
      "en": "Match backup strategies by what they copy: Full copies everything, Differential copies changes since last Full, Incremental copies changes since last backup of any type.",
      "th": "แยกวิธีสำรองข้อมูล: Full สำรองทั้งหมด, Differential สำรองเฉพาะส่วนที่เปลี่ยนจาก Full ล่าสุด, Incremental สำรองส่วนที่เปลี่ยนจากครั้งก่อนหน้า"
    }
  },
  {
    "id": "MATCH-CC26-034",
    "difficulty": "medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.2",
      "3.2",
      "4.1",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-034-term-risk-appetite",
        "targetId": "MATCH-CC26-034-target-risk-appetite",
        "term": {
          "en": "Risk Appetite",
          "th": "ระดับความเสี่ยงที่องค์กรยินดีรับ (Risk Appetite)"
        },
        "description": {
          "en": "Defines the broad amount and type of risk an organization willingly accepts.",
          "th": "กำหนดขอบเขตและระดับความเสี่ยงโดยรวมที่องค์กรเต็มใจยอมรับเพื่อบรรลุเป้าหมาย"
        },
        "explanation": {
          "en": "Senior leadership establishes risk appetite to guide strategic decisions, whereas risk tolerance defines acceptable variance around specific operational targets.",
          "th": "ผู้บริหารระดับสูงกำหนด Risk Appetite เพื่อเป็นกรอบตัดสินใจเชิงกลยุทธ์ ส่วน Risk Tolerance กำหนดช่วงเบี่ยงเบนที่ยอมรับได้เฉพาะเรื่อง"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk governance: Appetite",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-034-term-iso-22301",
        "targetId": "MATCH-CC26-034-target-iso-22301",
        "term": {
          "en": "ISO 22301",
          "th": "มาตรฐานความต่อเนื่องทางธุรกิจ ISO 22301"
        },
        "description": {
          "en": "Specifies requirements for establishing and maintaining a business continuity management system.",
          "th": "กำหนดข้อกำหนดสำหรับการจัดตั้งและดูแลระบบบริหารความต่อเนื่องทางธุรกิจ (BCMS)"
        },
        "explanation": {
          "en": "ISO 22301 focuses on organizational resilience and continuity during disruptions, distinguishing it from ISO/IEC 27001 (information security) and ISO 31000 (risk guidelines).",
          "th": "ISO 22301 มุ่งเน้นระบบบริหารความต่อเนื่องทางธุรกิจ ต่างจาก ISO/IEC 27001 (ISMS) และ ISO 31000 (แนวทางบริหารความเสี่ยง)"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Standards: ISO 22301",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-034-term-fido2",
        "targetId": "MATCH-CC26-034-target-fido2",
        "term": {
          "en": "FIDO2 / WebAuthn",
          "th": "มาตรฐานยืนยันตัวตน FIDO2 / WebAuthn"
        },
        "description": {
          "en": "Provides origin-bound cryptographic authentication that resists fake login websites.",
          "th": "ยืนยันตัวตนทางวิทยาการรหัสลับแบบผูกกับโดเมนจริงเพื่อต้านทานหน้าล็อกอินปลอม"
        },
        "explanation": {
          "en": "Because FIDO2/WebAuthn signs challenges bound to the legitimate website origin, attackers operating proxy phishing pages cannot replay credentials like they can with SMS OTPs.",
          "th": "FIDO2/WebAuthn ผูกการยืนยันทางคณิตศาสตร์กับต้นทางเว็บไซต์จริง ทำให้หน้าเว็บปลอมไม่สามารถดักใช้ซ้ำได้เหมือนรหัส SMS OTP"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Phishing-resistant MFA",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-034-term-ngfw",
        "targetId": "MATCH-CC26-034-target-ngfw",
        "term": {
          "en": "Next-Generation Firewall (NGFW)",
          "th": "ไฟร์วอลล์ยุคใหม่ (NGFW)"
        },
        "description": {
          "en": "Combines stateful filtering with deep packet inspection and application-layer awareness.",
          "th": "ผสานการกรองแบบติดตามสถานะเข้ากับการตรวจสอบเนื้อหาแพ็กเก็ตเชิงลึกและระบุแอปพลิเคชัน"
        },
        "explanation": {
          "en": "An NGFW inspects traffic beyond ports and IP addresses—identifying specific applications, integrating IPS, and decrypting TLS where authorized.",
          "th": "NGFW ตรวจสอบลึกกว่าระดับพอร์ตและไอพี โดยแยกแยะแอปพลิเคชันจริงและผสานความสามารถ IPS เพื่อตรวจจับภัยในชั้นแอปพลิเคชัน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Firewalls: NGFW",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-034-term-patch-management",
        "targetId": "MATCH-CC26-034-target-patch-management",
        "term": {
          "en": "Patch Management",
          "th": "การจัดการแพตช์ความปลอดภัย (Patch Management)"
        },
        "description": {
          "en": "Discovers, prioritizes, tests, deploys, and verifies software updates to close flaws.",
          "th": "ค้นหา จัดลำดับความสำคัญ ทดสอบ ติดตั้ง และตรวจสอบอัปเดตซอฟต์แวร์เพื่ออุดช่องโหว่"
        },
        "explanation": {
          "en": "Risk-based patch management tests fixes before production rollout to avoid breaking services while prioritizing actively exploited or internet-facing vulnerabilities.",
          "th": "การจัดการแพตช์ตามความเสี่ยงต้องทดสอบก่อนติดตั้งจริงเพื่อลดผลกระทบ และจัดลำดับอุดช่องโหว่สำคัญหรือระบบที่เปิดสู่อินเทอร์เน็ตก่อน"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset protection: Patching",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-035",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1",
      "4.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-035-term-waf",
        "targetId": "MATCH-CC26-035-target-waf",
        "term": {
          "en": "Web Application Firewall (WAF)",
          "th": "ไฟร์วอลล์สำหรับเว็บแอปพลิเคชัน (WAF)"
        },
        "description": {
          "en": "Filters HTTP and HTTPS requests to block web attacks like SQL injection.",
          "th": "กรองคำขอ HTTP และ HTTPS เพื่อสกัดกั้นการโจมตีเว็บเช่น SQL Injection หรือ XSS"
        },
        "explanation": {
          "en": "A WAF operates at OSI Layer 7 specifically for web traffic, protecting web applications and APIs from attacks that port-based network firewalls miss.",
          "th": "WAF ทำงานที่ชั้นแอปพลิเคชัน (Layer 7) เพื่อปกป้องเว็บและ API จากการโจมตีระดับเนื้อหาคำขอที่ไฟร์วอลล์เครือข่ายทั่วไปตรวจไม่พบ"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Application security: WAF",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-035-term-proxy-server",
        "targetId": "MATCH-CC26-035-target-proxy-server",
        "term": {
          "en": "Proxy Server",
          "th": "พร็อกซีเซิร์ฟเวอร์ (Proxy Server)"
        },
        "description": {
          "en": "Acts as an intermediary forwarding requests between internal clients and external servers.",
          "th": "ทำหน้าที่เป็นตัวกลางรับส่งคำขอระหว่างเครื่องลูกข่ายภายในกับเซิร์ฟเวอร์ภายนอก"
        },
        "explanation": {
          "en": "Proxies hide client IP addresses, enforce acceptable-use URL filtering, cache responses, and inspect outbound web traffic for policy violations.",
          "th": "พร็อกซีช่วยซ่อนไอพีของเครื่องลูกข่าย กรองเว็บไซต์ตามนโยบาย แคชข้อมูล และตรวจสอบทราฟฟิกขาออกก่อนถึงอินเทอร์เน็ต"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network intermediaries: Proxy",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-035-term-load-balancer",
        "targetId": "MATCH-CC26-035-target-load-balancer",
        "term": {
          "en": "Load Balancer",
          "th": "ตัวกระจายภาระงานเครือข่าย (Load Balancer)"
        },
        "description": {
          "en": "Distributes incoming network traffic evenly across multiple backend servers for resilience.",
          "th": "กระจายทราฟฟิกขาเข้าอย่างสมดุลไปยังเซิร์ฟเวอร์หลังบ้านหลายเครื่องเพื่อความเสถียร"
        },
        "explanation": {
          "en": "Load balancers strengthen availability by preventing single-server overload and routing traffic away from unhealthy nodes automatically.",
          "th": "Load Balancer เพิ่มความพร้อมใช้งานด้วยการป้องกันไม่ให้เซิร์ฟเวอร์ใดรับภาระเกินกำลัง และเลี่ยงเครื่องที่ขัดข้องอัตโนมัติ"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Resilient architecture",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-035-term-packet-filter",
        "targetId": "MATCH-CC26-035-target-packet-filter",
        "term": {
          "en": "Stateless Packet Filter",
          "th": "ตัวกรองแพ็กเก็ตแบบไม่จำสถานะ (Stateless Packet Filter)"
        },
        "description": {
          "en": "Inspects each packet header independently using static IP and port rules.",
          "th": "ตรวจสอบส่วนหัวของแพ็กเก็ตแต่ละชุดแยกอิสระตามกฎ IP และพอร์ตที่กำหนดไว้ตายตัว"
        },
        "explanation": {
          "en": "Stateless packet filters are fast and lightweight but lack connection-state context, making them less capable against spoofed session traffic than stateful firewalls.",
          "th": "Stateless Packet Filter ทำงานเร็วแต่ไม่ติดตามบริบทการเชื่อมต่อ จึงป้องกันการปลอมแปลงเซสชันได้น้อยกว่า Stateful Firewall"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Firewalls: Stateless",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-035-term-network-segmentation",
        "targetId": "MATCH-CC26-035-target-network-segmentation",
        "term": {
          "en": "Network Segmentation",
          "th": "การแบ่งส่วนเครือข่าย (Network Segmentation)"
        },
        "description": {
          "en": "Divides a flat network into isolated zones to reduce breach blast radius.",
          "th": "แบ่งเครือข่ายแบนราบออกเป็นโซนย่อยที่แยกควบคุมกันเพื่อลดขอบเขตความเสียหายเมื่อถูกเจาะ"
        },
        "explanation": {
          "en": "Enforced segmentation restricts lateral movement between workstations, application servers, and databases—whereas a flat network exposes every host once one is breached.",
          "th": "การแบ่งส่วนเครือข่ายที่มีการบังคับใช้นโยบายช่วยจำกัดการลุกลามระหว่างเครื่องผู้ใช้ แอป และฐานข้อมูล ต่างจากเครือข่ายแบนราบที่เชื่อมถึงกันหมด"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Network segmentation",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Separate network security tools by where and how they inspect: WAF protects HTTP/web apps, Proxy mediates outbound/inbound requests, Load Balancer distributes traffic.",
      "th": "แยกอุปกรณ์เครือข่ายตามหน้าที่: WAF ปกป้องเว็บแอป, Proxy เป็นตัวกลางรับส่งคำขอ, Load Balancer กระจายภาระงาน"
    }
  },
  {
    "id": "MATCH-CC26-036",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      2,
      3
    ],
    "objectives": [
      "2.3",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-036-term-credential-stuffing",
        "targetId": "MATCH-CC26-036-target-credential-stuffing",
        "term": {
          "en": "Credential Stuffing",
          "th": "การนำข้อมูลรับรองที่รั่วมาลองสวมสิทธิ์ (Credential Stuffing)"
        },
        "description": {
          "en": "Replays username and password pairs leaked from one breach on other sites.",
          "th": "นำคู่ชื่อผู้ใช้และรหัสผ่านที่รั่วไหลจากเหตุหนึ่งไปทดลองล็อกอินกับบริการอื่นโดยอัตโนมัติ"
        },
        "explanation": {
          "en": "Credential stuffing succeeds when users reuse passwords across websites; unique passwords per service and MFA directly neutralize this attack.",
          "th": "Credential Stuffing อาศัยพฤติกรรมการใช้รหัสผ่านซ้ำข้ามเว็บไซต์ ป้องกันได้ดีที่สุดด้วยการใช้รหัสไม่ซ้ำแต่ละบริการร่วมกับ MFA"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Password attacks: Stuffing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-036-term-password-spraying",
        "targetId": "MATCH-CC26-036-target-password-spraying",
        "term": {
          "en": "Password Spraying",
          "th": "การหว่านรหัสผ่านยอดนิยมหลายบัญชี (Password Spraying)"
        },
        "description": {
          "en": "Tries a few common passwords across many accounts to avoid lockout thresholds.",
          "th": "ลองใช้รหัสผ่านยอดนิยมไม่กี่รหัสกับบัญชีจำนวนมากพร้อมกันเพื่อหลีกเลี่ยงการถูกล็อกบัญชี"
        },
        "explanation": {
          "en": "Unlike brute-forcing one user repeatedly, spraying tests one password per account at a time to slip past standard failed-login lockout counters.",
          "th": "ต่างจากการสุ่มเดาหลายครั้งในบัญชีเดียว Password Spraying ลองรหัสไม่กี่คำข้ามหลายบัญชีเพื่อเลี่ยงเกณฑ์ล็อกบัญชีเมื่อใส่ผิดซ้ำ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Password attacks: Spraying",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-036-term-brute-force",
        "targetId": "MATCH-CC26-036-target-brute-force",
        "term": {
          "en": "Brute-Force Attack",
          "th": "การโจมตีแบบเดาสุ่มทุกความเป็นไปได้ (Brute-Force Attack)"
        },
        "description": {
          "en": "Systematically tries every possible password or key combination until one succeeds.",
          "th": "ทดลองสุ่มทุกรูปแบบที่เป็นไปได้ของรหัสผ่านหรือกุญแจอย่างเป็นระบบจนกว่าจะถูกต้อง"
        },
        "explanation": {
          "en": "Long passwords, rate limiting, account lockout policies, and slow password hashing algorithms dramatically increase the time required for brute-force attacks.",
          "th": "รหัสผ่านที่ยาว การจำกัดอัตราการลอง การล็อกบัญชี และอัลกอริทึมแฮชรหัสที่ทำงานช้าช่วยลดโอกาสสำเร็จของ Brute-Force ได้มาก"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Password attacks: Brute-Force",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-036-term-account-lockout",
        "targetId": "MATCH-CC26-036-target-account-lockout",
        "term": {
          "en": "Account Lockout Policy",
          "th": "นโยบายล็อกบัญชีชั่วคราว (Account Lockout Policy)"
        },
        "description": {
          "en": "Temporarily suspends login attempts after a set number of consecutive failures.",
          "th": "ระงับความพยายามเข้าสู่ระบบชั่วคราวเมื่อกรอกรหัสผ่านผิดติดต่อกันเกินจำนวนที่กำหนด"
        },
        "explanation": {
          "en": "Account lockout slows online password guessing, though thresholds must be tuned carefully to prevent attackers from causing denial of service against legitimate users.",
          "th": "การล็อกบัญชีช่วยชะลอการเดารหัสออนไลน์ แต่ต้องตั้งเกณฑ์ให้เหมาะสมเพื่อไม่ให้ผู้โจมตีใช้กลั่นแกล้งล็อกบัญชีผู้ใช้จริง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-036-term-password-manager",
        "targetId": "MATCH-CC26-036-target-password-manager",
        "term": {
          "en": "Password Manager",
          "th": "โปรแกรมจัดการรหัสผ่าน (Password Manager)"
        },
        "description": {
          "en": "Securely generates and stores unique complex passwords in an encrypted vault.",
          "th": "สร้างและจัดเก็บรหัสผ่านที่ซับซ้อนและไม่ซ้ำกันไว้ในคลังที่เข้ารหัสอย่างปลอดภัย"
        },
        "explanation": {
          "en": "Password managers help employees maintain strong, unique credentials for every service without relying on memorization or unsafe sticky notes.",
          "th": "Password Manager ช่วยให้ผู้ใช้มีรหัสผ่านยาวและไม่ซ้ำในทุกบริการโดยไม่ต้องจำเองทั้งหมดหรือจดไว้ในที่เสี่ยง"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Password hygiene",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-037",
    "difficulty": "medium",
    "domainScope": "single-domain",
    "domains": [
      5
    ],
    "objectives": [
      "5.2",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-037-term-cab",
        "targetId": "MATCH-CC26-037-target-cab",
        "term": {
          "en": "Change Advisory Board (CAB)",
          "th": "คณะกรรมการพิจารณาการเปลี่ยนแปลง (CAB)"
        },
        "description": {
          "en": "Reviews high-impact change requests to evaluate risk, schedule, and rollback readiness.",
          "th": "พิจารณาคำขอเปลี่ยนแปลงที่มีผลกระทบสูงเพื่อประเมินความเสี่ยง ตารางเวลา และแผนย้อนกลับ"
        },
        "explanation": {
          "en": "A CAB brings IT, security, and business stakeholders together before risky production changes; routine pre-approved standard changes typically bypass full CAB review.",
          "th": "CAB รวมผู้เกี่ยวข้องด้านไอที ความปลอดภัย และธุรกิจเพื่อตรวจความเสี่ยงก่อนปรับแก้ระบบสำคัญ ส่วนการเปลี่ยนแปลงมาตรฐานที่อนุมัติล่วงหน้ามักไม่ต้องรอประชุม CAB"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Change governance: CAB",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-037-term-rollback-plan",
        "targetId": "MATCH-CC26-037-target-rollback-plan",
        "term": {
          "en": "Rollback Plan",
          "th": "แผนย้อนกลับระบบ (Rollback Plan)"
        },
        "description": {
          "en": "Defines verified steps to revert a failed change back to its stable state.",
          "th": "กำหนดขั้นตอนที่ตรวจสอบแล้วสำหรับย้อนการเปลี่ยนแปลงที่ล้มเหลวกลับสู่สถานะเดิมที่เสถียร"
        },
        "explanation": {
          "en": "Every controlled production change should document a tested rollback procedure so teams can restore availability quickly if an update triggers unexpected errors.",
          "th": "การเปลี่ยนแปลงระบบจริงควรมีแผนย้อนกลับที่ทดสอบแล้ว เพื่อให้กู้ความพร้อมใช้งานได้ทันท่วงทีหากอัปเดตเกิดปัญหา"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Change governance: Rollback",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-037-term-security-event",
        "targetId": "MATCH-CC26-037-target-security-event",
        "term": {
          "en": "Security Event",
          "th": "เหตุการณ์ด้านความปลอดภัย (Security Event)"
        },
        "description": {
          "en": "Any observable occurrence logged within a system, application, or network.",
          "th": "เหตุการณ์ใด ๆ ที่สังเกตและบันทึกได้ในระบบ แอปพลิเคชัน หรือเครือข่าย"
        },
        "explanation": {
          "en": "Events include routine logins, firewall permits, and file accesses; most events are benign, and only anomalous patterns escalate into alerts or confirmed incidents.",
          "th": "Event ครอบคลุมทุกสิ่งที่ระบบบันทึกไว้ เช่น การล็อกอินปกติ ส่วนใหญ่ไม่เป็นอันตรายและไม่ใช่ทุก Event ที่จะกลายเป็น Alert หรือ Incident"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "SecOps triage: Event",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-037-term-security-alert",
        "targetId": "MATCH-CC26-037-target-security-alert",
        "term": {
          "en": "Security Alert",
          "th": "การแจ้งเตือนด้านความปลอดภัย (Security Alert)"
        },
        "description": {
          "en": "A notification triggered when monitoring detects suspicious or policy-violating activity.",
          "th": "ข้อความแจ้งเตือนที่ระบบสร้างขึ้นเมื่อตรวจพบกิจกรรมน่าสงสัยหรือผิดนโยบาย"
        },
        "explanation": {
          "en": "Alerts require analyst triage to determine whether they are false positives or true security incidents needing formal response.",
          "th": "Alert เป็นสัญญาณที่ต้องให้นักวิเคราะห์คัดกรองเพื่อแยกแยะว่าเป็นผลบวกลวงหรือเป็นเหตุการณ์ความปลอดภัยจริงที่ต้องรับมือ"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "SecOps triage: Alert",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-037-term-security-incident",
        "targetId": "MATCH-CC26-037-target-security-incident",
        "term": {
          "en": "Security Incident",
          "th": "อุบัติการณ์ด้านความปลอดภัย (Security Incident)"
        },
        "description": {
          "en": "A confirmed event that jeopardizes confidentiality, integrity, availability, or security policy.",
          "th": "เหตุการณ์ที่ยืนยันแล้วว่ากระทบต่อความลับ ความถูกต้อง ความพร้อมใช้งาน หรือละเมิดนโยบายความปลอดภัย"
        },
        "explanation": {
          "en": "Unlike routine events or unverified alerts, a confirmed incident activates the Incident Response Plan for structured containment, eradication, and recovery.",
          "th": "ต่างจาก Event ทั่วไปหรือ Alert ที่ยังไม่ยืนยัน เมื่อยืนยันว่าเป็น Incident จะเริ่มดำเนินการตามแผนตอบสนองเหตุการณ์อย่างเป็นระบบ"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "SecOps triage: Incident",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-038",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      5
    ],
    "objectives": [
      "5.2",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-038-term-blue-team",
        "targetId": "MATCH-CC26-038-target-blue-team",
        "term": {
          "en": "Blue Team",
          "th": "ทีมป้องกันความปลอดภัย (Blue Team)"
        },
        "description": {
          "en": "Defends organizational systems through monitoring, hardening, triage, and incident response.",
          "th": "ปกป้องระบบองค์กรด้วยการเฝ้าระวัง ปรับแต่งให้ปลอดภัย คัดกรองแจ้งเตือน และตอบสนองเหตุการณ์"
        },
        "explanation": {
          "en": "Blue teams operate SIEMs, EDR tools, firewalls, and detection rules to defend assets continuously and remediate confirmed threats.",
          "th": "Blue Team ดูแลเครื่องมืออย่าง SIEM, EDR และไฟร์วอลล์ เพื่อตรวจจับ ป้องกัน และรับมือภัยคุกคามอย่างต่อเนื่อง"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Security teams: Blue Team",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-038-term-red-team",
        "targetId": "MATCH-CC26-038-target-red-team",
        "term": {
          "en": "Red Team",
          "th": "ทีมจำลองการโจมตี (Red Team)"
        },
        "description": {
          "en": "Conducts authorized adversary emulation to test organizational detection and response.",
          "th": "จำลองพฤติกรรมผู้โจมตีจริงภายใต้การอนุญาตเพื่อทดสอบความสามารถในการตรวจจับและรับมือ"
        },
        "explanation": {
          "en": "Red teams use realistic tactics and techniques (such as MITRE ATT&CK TTPs) against defined objectives to uncover gaps missed by routine vulnerability scans.",
          "th": "Red Team จำลองยุทธวิธีผู้โจมตีจริงตามเป้าหมายที่กำหนด เพื่อทดสอบความพร้อมของทีมป้องกันและค้นหาช่องว่างที่การสแกนทั่วไปมองไม่เห็น"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Security teams: Red Team",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-038-term-threat-hunting",
        "targetId": "MATCH-CC26-038-target-threat-hunting",
        "term": {
          "en": "Threat Hunting",
          "th": "การออกล่าภัยคุกคามเชิงรุก (Threat Hunting)"
        },
        "description": {
          "en": "Proactively searches networks and endpoints for hidden threats that evaded alerts.",
          "th": "ค้นหาภัยคุกคามที่แฝงตัวอยู่ในเครือข่ายและเครื่องลูกข่ายเชิงรุกโดยไม่รอสัญญาณแจ้งเตือน"
        },
        "explanation": {
          "en": "Threat hunters form hypotheses using threat intelligence and inspect raw telemetry to uncover stealthy persistence before major damage occurs.",
          "th": "Threat Hunting เริ่มจากสมมติฐานและข่าวกรองภัยคุกคามเพื่อตรวจหาร่องรอยผู้บุกรุกที่หลบเลี่ยงระบบแจ้งเตือนอัตโนมัติได้"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Proactive SecOps",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-038-term-soc",
        "targetId": "MATCH-CC26-038-target-soc",
        "term": {
          "en": "Security Operations Center (SOC)",
          "th": "ศูนย์ปฏิบัติการด้านความปลอดภัยไซเบอร์ (SOC)"
        },
        "description": {
          "en": "Centralized team and facility monitoring, analyzing, and responding to security threats.",
          "th": "ศูนย์รวมทีมงานและเครื่องมือสำหรับเฝ้าระวัง วิเคราะห์ และตอบสนองต่อภัยคุกคามไซเบอร์ตลอดเวลา"
        },
        "explanation": {
          "en": "A SOC coordinates tiered analysts, SIEM telemetry, and incident response playbooks to detect and contain threats rapidly across the enterprise.",
          "th": "SOC ประสานงานนักวิเคราะห์หลายระดับ เครื่องมือเฝ้าระวัง และคู่มือรับมือ เพื่อให้ตรวจจับและควบคุมเหตุไซเบอร์ได้รวดเร็ว"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "SecOps organization: SOC",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-038-term-ioc",
        "targetId": "MATCH-CC26-038-target-ioc",
        "term": {
          "en": "Indicator of Compromise (IoC)",
          "th": "ตัวบ่งชี้การถูกบุกรุก (IoC)"
        },
        "description": {
          "en": "Forensic artifact such as a malicious hash or IP signaling potential intrusion.",
          "th": "ร่องรอยหลักฐานเชิงเทคนิค เช่น ค่าแฮชไฟล์หรือไอพีอันตรายที่บ่งชี้ว่าอาจมีการบุกรุก"
        },
        "explanation": {
          "en": "IoCs provide concrete observable clues for SIEM rules and endpoint searches, though attackers can quickly rotate indicators compared to behavioral TTPs.",
          "th": "IoC เป็นเบาะแสเชิงเทคนิคที่ใช้ค้นหาและตั้งกฎแจ้งเตือนได้ทันที แต่ผู้โจมตีสามารถเปลี่ยนไอพีหรือค่าแฮชใหม่ได้ง่ายกว่าการเปลี่ยนพฤติกรรม"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Threat intelligence: IoC",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Distinguish threat testing teams cleanly: Blue defends, Red emulates adversaries, and Threat Hunting proactively searches for hidden intrusions.",
      "th": "แยกบทบาทด้านปฏิบัติการให้ชัด: Blue Team ป้องกัน, Red Team จำลองผู้โจมตี, Threat Hunting ออกล่าภัยที่แฝงตัวอยู่เชิงรุก"
    }
  },
  {
    "id": "MATCH-CC26-039",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "2.3",
      "3.1",
      "4.1",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-039-term-pii",
        "targetId": "MATCH-CC26-039-target-pii",
        "term": {
          "en": "Personally Identifiable Information (PII)",
          "th": "ข้อมูลส่วนบุคคลที่ระบุตัวตนได้ (PII)"
        },
        "description": {
          "en": "Any data that can directly or indirectly identify a specific living individual.",
          "th": "ข้อมูลใด ๆ ที่สามารถระบุตัวตนของบุคคลหนึ่งได้ทั้งโดยตรงหรือโดยอ้อม"
        },
        "explanation": {
          "en": "Examples include national ID numbers, full names paired with birthdates, and financial account details; privacy laws mandate strict handling and minimization of PII.",
          "th": "ตัวอย่างเช่น เลขบัตรประชาชน ชื่อพร้อมวันเกิด และข้อมูลบัญชีการเงิน ซึ่งกฎหมายคุ้มครองข้อมูลส่วนบุคคลกำหนดให้จัดเก็บและใช้อย่างรัดกุม"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Data privacy: PII",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-039-term-role-based-training",
        "targetId": "MATCH-CC26-039-target-role-based-training",
        "term": {
          "en": "Role-Based Training",
          "th": "การอบรมความปลอดภัยตามบทบาทงาน (Role-Based Training)"
        },
        "description": {
          "en": "Tailors security education to the specific threats faced by a job function.",
          "th": "ออกแบบเนื้อหาการอบรมความปลอดภัยให้ตรงกับภัยคุกคามเฉพาะของแต่ละตำแหน่งหน้าที่"
        },
        "explanation": {
          "en": "Finance staff learn payment-fraud verification while developers learn secure coding, addressing practical risks that generic annual orientation cannot cover alone.",
          "th": "ฝ่ายการเงินฝึกตรวจจับการปลอมใบแจ้งหนี้ ขณะที่นักพัฒนาเรียนรู้การเขียนโค้ดปลอดภัย ทำให้แก้ความเสี่ยงได้ตรงจุดกว่าการอบรมทั่วไป"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Security awareness",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-039-term-rbac-least-priv-review",
        "targetId": "MATCH-CC26-039-target-rbac-least-priv-review",
        "term": {
          "en": "Dormant Account",
          "th": "บัญชีที่ไม่มีการใช้งาน (Dormant Account)"
        },
        "description": {
          "en": "An active user account left unused for an extended period of time.",
          "th": "บัญชีผู้ใช้ที่ยังคงเปิดใช้งานอยู่แต่ไม่มีการล็อกอินหรือใช้งานเป็นเวลานาน"
        },
        "explanation": {
          "en": "Attackers target dormant accounts because owners rarely notice suspicious sign-ins; automated inactivity alerts and regular access reviews disable them safely.",
          "th": "ผู้โจมตีมักเล็งบัญชีที่ถูกทิ้งร้างเพราะเจ้าของไม่สังเกตเห็นการใช้งานผิดปกติ การตรวจจับบัญชีที่ไม่เคลื่อนไหวช่วยลดความเสี่ยงนี้"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Identity hygiene",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-039-term-ssid",
        "targetId": "MATCH-CC26-039-target-ssid",
        "term": {
          "en": "Service Set Identifier (SSID)",
          "th": "ชื่อเครือข่ายไร้สาย (SSID)"
        },
        "description": {
          "en": "Human-readable name identifying a specific wireless local area network.",
          "th": "ชื่อที่อ่านเข้าใจได้สำหรับระบุเครือข่ายไร้สายท้องถิ่น (Wi-Fi)"
        },
        "explanation": {
          "en": "Hiding an SSID broadcast provides minimal security because wireless frames still reveal it; strong encryption like WPA3 is what actually protects Wi-Fi traffic.",
          "th": "การซ่อนชื่อ SSID ไม่ถือเป็นมาตรการป้องกันที่แท้จริงเพราะดักดูจากเฟรมไร้สายได้ การเข้ารหัสอย่าง WPA3 ต่างหากที่ปกป้องการเชื่อมต่อ"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Wireless networking: SSID",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-039-term-cve",
        "targetId": "MATCH-CC26-039-target-cve",
        "term": {
          "en": "Common Vulnerabilities and Exposures (CVE)",
          "th": "รหัสอ้างอิงช่องโหว่มาตรฐาน (CVE)"
        },
        "description": {
          "en": "Assigns a unique public identifier to each cataloged software security flaw.",
          "th": "กำหนดรหัสอ้างอิงสาธารณะที่ไม่ซ้ำกันให้แก่ช่องโหว่ด้านความปลอดภัยของซอฟต์แวร์แต่ละรายการ"
        },
        "explanation": {
          "en": "A CVE ID lets security teams, scanners, and vendors refer to the exact same vulnerability consistently; it names the flaw rather than scoring its severity.",
          "th": "รหัส CVE ช่วยให้ทีมความปลอดภัยและผู้ผลิตอ้างถึงช่องโหว่เดียวกันได้ตรงกัน โดยเป็นเพียงรหัสระบุชื่อช่องโหว่ไม่ใช่คะแนนความรุนแรง"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Vulnerability management: CVE",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-040",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      5
    ],
    "objectives": [
      "1.2",
      "2.4",
      "5.2",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-040-term-cvss",
        "targetId": "MATCH-CC26-040-target-cvss",
        "term": {
          "en": "Common Vulnerability Scoring System (CVSS)",
          "th": "ระบบให้คะแนนความรุนแรงช่องโหว่ (CVSS)"
        },
        "description": {
          "en": "Rates the technical severity of software vulnerabilities on a standardized scale.",
          "th": "ประเมินระดับความรุนแรงเชิงเทคนิคของช่องโหว่ซอฟต์แวร์ด้วยมาตราส่วนมาตรฐาน"
        },
        "explanation": {
          "en": "CVSS scores range from 0.0 to 10.0 to help triage technical severity, but organizations must also factor in asset criticality and active exploitation to measure true risk.",
          "th": "คะแนน CVSS (0.0–10.0) ช่วยจัดระดับความรุนแรงเชิงเทคนิค แต่ยังต้องพิจารณาร่วมกับความสำคัญของสินทรัพย์และบริบทองค์กรเพื่อประเมินความเสี่ยงจริง"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Vulnerability severity: CVSS",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-040-term-false-positive",
        "targetId": "MATCH-CC26-040-target-false-positive",
        "term": {
          "en": "False Positive",
          "th": "ผลบวกลวง (False Positive)"
        },
        "description": {
          "en": "Triggers a security alert on benign activity that is not an actual threat.",
          "th": "เกิดการแจ้งเตือนความปลอดภัยต่อกิจกรรมปกติที่ไม่ได้เป็นภัยคุกคามจริง"
        },
        "explanation": {
          "en": "Excessive false positives waste SOC analyst time and cause alert fatigue, raising the risk that genuine alerts get overlooked; tuning detection rules reduces noise.",
          "th": "False Positive ที่มากเกินไปทำให้นักวิเคราะห์เสียเวลาและเกิดอาการล้าต่อการแจ้งเตือน จึงต้องปรับจูนกฎตรวจจับอย่างสม่ำเสมอ"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Detection accuracy: False Positive",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-040-term-leading-indicator",
        "targetId": "MATCH-CC26-040-target-leading-indicator",
        "term": {
          "en": "Leading Indicator",
          "th": "ตัวชี้วัดนำ (Leading Indicator)"
        },
        "description": {
          "en": "Provides an early warning of rising security risk before an incident occurs.",
          "th": "ให้สัญญาณเตือนล่วงหน้าถึงความเสี่ยงที่เพิ่มขึ้นก่อนที่เหตุเสียหายจะเกิดขึ้นจริง"
        },
        "explanation": {
          "en": "Tracking overdue critical patches or overdue restore tests surfaces control gaps early so management can act before an outage or breach happens.",
          "th": "การติดตามแพตช์สำคัญที่เลยกำหนดหรือการทดสอบกู้คืนที่ค้างอยู่ช่วยเตือนให้แก้ไขก่อนเกิดเหตุขัดข้องหรือการรั่วไหลจริง"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Metrics: Leading Indicator",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-040-term-lagging-indicator",
        "targetId": "MATCH-CC26-040-target-lagging-indicator",
        "term": {
          "en": "Lagging Indicator",
          "th": "ตัวชี้วัดตาม (Lagging Indicator)"
        },
        "description": {
          "en": "Measures security outcomes or incident losses that have already occurred.",
          "th": "วัดผลลัพธ์ด้านความปลอดภัยหรือความเสียหายจากเหตุการณ์ที่เกิดขึ้นแล้วในอดีต"
        },
        "explanation": {
          "en": "Total annual breach losses and confirmed incidents last quarter are lagging indicators; they show historical performance but cannot warn in advance by themselves.",
          "th": "ยอดความเสียหายจากเหตุรั่วไหลปีที่ผ่านมาเป็นตัวชี้วัดตามที่สะท้อนผลในอดีต ใช้สรุปผลได้แต่ไม่ได้เตือนภัยล่วงหน้า"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Metrics: Lagging Indicator",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-040-term-qualitative-risk",
        "targetId": "MATCH-CC26-040-target-qualitative-risk",
        "term": {
          "en": "Qualitative Risk Assessment",
          "th": "การประเมินความเสี่ยงเชิงคุณภาพ (Qualitative Risk Assessment)"
        },
        "description": {
          "en": "Evaluates risk using descriptive scales such as Low, Medium, and High.",
          "th": "ประเมินความเสี่ยงด้วยระดับคำบรรยาย เช่น ต่ำ ปานกลาง และสูง"
        },
        "explanation": {
          "en": "Qualitative assessment is faster and requires less financial data than quantitative modeling, relying on expert judgment and defined rating criteria.",
          "th": "การประเมินเชิงคุณภาพทำได้รวดเร็วและไม่ต้องใช้ตัวเลขทางการเงินละเอียดเท่าเชิงปริมาณ โดยอาศัยเกณฑ์ระดับและวิจารณญาณผู้เชี่ยวชาญ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk assessment methods",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-041",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1",
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-041-term-wpa3",
        "targetId": "MATCH-CC26-041-target-wpa3",
        "term": {
          "en": "WPA3",
          "th": "มาตรฐานความปลอดภัยไร้สาย WPA3"
        },
        "description": {
          "en": "Modern Wi-Fi security standard providing stronger encryption and offline guessing resistance.",
          "th": "มาตรฐานความปลอดภัย Wi-Fi สมัยใหม่ที่เข้ารหัสแข็งแกร่งและต้านการเดารหัสแบบออฟไลน์ได้ดีกว่าเดิม"
        },
        "explanation": {
          "en": "WPA3 replaces older WPA2 handshakes with Simultaneous Authentication of Equals (SAE) and adds forward secrecy to protect captured wireless traffic.",
          "th": "WPA3 ใช้กลไก SAE แทนการจับมือแบบเดิมใน WPA2 พร้อม Forward Secrecy ช่วยป้องกันการดักจับแล้วนำไปแกะรหัสภายหลัง"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Wireless security: WPA3",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-041-term-ipv6",
        "targetId": "MATCH-CC26-041-target-ipv6",
        "term": {
          "en": "IPv6",
          "th": "โปรโตคอลอินเทอร์เน็ตเวอร์ชัน 6 (IPv6)"
        },
        "description": {
          "en": "Uses 128-bit addresses to solve IPv4 address exhaustion on modern networks.",
          "th": "ใช้หมายเลขที่อยู่ขนาด 128 บิตเพื่อแก้ปัญหาการขาดแคลนหมายเลขของ IPv4 บนเครือข่ายสมัยใหม่"
        },
        "explanation": {
          "en": "IPv6 vastly expands available IP addresses using hexadecimal notation and simplifies header structure compared to 32-bit IPv4.",
          "th": "IPv6 ขยายพื้นที่หมายเลข IP มหาศาลด้วยเลขฐานสิบหกและปรับโครงสร้างส่วนหัวให้ทันสมัยกว่า IPv4 ขนาด 32 บิต"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "IP addressing: IPv6",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-041-term-private-cloud",
        "targetId": "MATCH-CC26-041-target-private-cloud",
        "term": {
          "en": "Private Cloud",
          "th": "คลาวด์ส่วนตัว (Private Cloud)"
        },
        "description": {
          "en": "Dedicates cloud computing infrastructure exclusively to a single organization.",
          "th": "จัดสรรโครงสร้างพื้นฐานคลาวด์ไว้ใช้งานเฉพาะสำหรับองค์กรเดียวเท่านั้น"
        },
        "explanation": {
          "en": "Private clouds offer greater control over customization and compliance boundaries than multi-tenant public clouds, at higher capital or operational cost.",
          "th": "Private Cloud ให้การควบคุมด้านการตั้งค่าและข้อกำหนดสูงกว่าคลาวด์สาธารณะที่ใช้ร่วมกันหลายองค์กร แต่มีต้นทุนดูแลสูงกว่า"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud deployment: Private Cloud",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-041-term-public-cloud",
        "targetId": "MATCH-CC26-041-target-public-cloud",
        "term": {
          "en": "Public Cloud",
          "th": "คลาวด์สาธารณะ (Public Cloud)"
        },
        "description": {
          "en": "Delivers shared, on-demand cloud services over the internet to multiple customers.",
          "th": "ให้บริการคลาวด์แบบแบ่งปันทรัพยากรตามความต้องการผ่านอินเทอร์เน็ตแก่ลูกค้าหลายองค์กร"
        },
        "explanation": {
          "en": "Public clouds provide rapid elasticity and pay-as-you-go pricing across multi-tenant infrastructure secured logically between customers.",
          "th": "Public Cloud ให้ความยืดหยุ่นในการขยายทรัพยากรและคิดค่าใช้จ่ายตามการใช้งานจริงบนโครงสร้างพื้นฐานที่แยกผู้เช่าเชิงตรรกะ"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud deployment: Public Cloud",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-041-term-casb",
        "targetId": "MATCH-CC26-041-target-casb",
        "term": {
          "en": "Cloud Access Security Broker (CASB)",
          "th": "ตัวกลางควบคุมความปลอดภัยคลาวด์ (CASB)"
        },
        "description": {
          "en": "Enforces security policies and visibility between enterprise users and cloud services.",
          "th": "บังคับใช้นโยบายความปลอดภัยและเพิ่มการมองเห็นการใช้งานระหว่างผู้ใช้กับบริการคลาวด์"
        },
        "explanation": {
          "en": "A CASB helps organizations discover shadow IT cloud apps, enforce DLP rules, and monitor risky cloud access patterns across SaaS platforms.",
          "th": "CASB ช่วยค้นหาแอปคลาวด์ที่ใช้นอกการอนุมัติ บังคับใช้กฎป้องกันข้อมูลรั่ว และติดตามพฤติกรรมเสี่ยงบนบริการ SaaS"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud security tools: CASB",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Classify cloud & wireless essentials clearly: WPA3 secures Wi-Fi, IPv6 expands address space to 128 bits, and Private Cloud is dedicated to one organization.",
      "th": "จำพื้นฐานเครือข่ายและคลาวด์ให้แม่น: WPA3 ปกป้อง Wi-Fi, IPv6 ใช้แอดเดรส 128 บิต และ Private Cloud ใช้เฉพาะองค์กรเดียว"
    }
  },
  {
    "id": "MATCH-CC26-042",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      3,
      5
    ],
    "objectives": [
      "3.2",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-042-term-tpm",
        "targetId": "MATCH-CC26-042-target-tpm",
        "term": {
          "en": "Trusted Platform Module (TPM)",
          "th": "ชิปความปลอดภัยบนเมนบอร์ด (TPM)"
        },
        "description": {
          "en": "Embedded hardware chip on a device motherboard that secures keys and boot integrity.",
          "th": "ชิปฮาร์ดแวร์ฝังบนเมนบอร์ดของอุปกรณ์สำหรับปกป้องกุญแจและตรวจสอบความสมบูรณ์ตอนเปิดเครื่อง"
        },
        "explanation": {
          "en": "TPMs support full-disk encryption (such as BitLocker) and measured boot on individual laptops or servers, whereas HSMs serve enterprise-scale cryptographic workloads.",
          "th": "TPM สนับสนุนการเข้ารหัสดิสก์และการตรวจสอบการบูตบนเครื่องแต่ละเครื่อง ต่างจาก HSM ที่เป็นอุปกรณ์เฉพาะทางระดับศูนย์ข้อมูล"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptographic hardware: TPM",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-042-term-data-in-use",
        "targetId": "MATCH-CC26-042-target-data-in-use",
        "term": {
          "en": "Data in Use",
          "th": "ข้อมูลขณะประมวลผล (Data in Use)"
        },
        "description": {
          "en": "Refers to active information currently loaded in system memory or CPU registers.",
          "th": "ข้อมูลที่กำลังถูกโหลดอยู่ในหน่วยความจำหลักหรือหน่วยประมวลผลเพื่อใช้งาน"
        },
        "explanation": {
          "en": "Because encrypted data normally must be decrypted to process, securing data in use relies on endpoint hardening, memory isolation, and confidential computing.",
          "th": "เนื่องจากข้อมูลมักต้องถูกถอดรหัสขณะประมวลผล การปกป้องข้อมูลสถานะนี้จึงต้องพึ่งความมั่นคงของเครื่องลูกข่ายและการแยกหน่วยความจำ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data states: In Use",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-042-term-cryptographic-erase",
        "targetId": "MATCH-CC26-042-target-cryptographic-erase",
        "term": {
          "en": "Cryptographic Erase (CE)",
          "th": "การทำลายข้อมูลด้วยการลบกุญแจเข้ารหัส (Cryptographic Erase)"
        },
        "description": {
          "en": "Sanitizes encrypted media by securely destroying the keys needed to decrypt it.",
          "th": "ทำให้ข้อมูลที่เข้ารหัสไว้ไม่สามารถกู้คืนได้โดยทำลายกุญแจที่ใช้ถอดรหัสอย่างปลอดภัย"
        },
        "explanation": {
          "en": "Cryptographic erase is fast and particularly useful for SSDs and cloud volumes, provided strong encryption was active before data was written and key destruction is verified.",
          "th": "Cryptographic Erase ทำงานเร็วและเหมาะกับ SSD หรือคลาวด์ โดยมีเงื่อนไขว่าข้อมูลต้องถูกเข้ารหัสอย่างเหมาะสมตั้งแต่ต้นและยืนยันการลบกุญแจได้"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Sanitization: Crypto Erase",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-042-term-data-custodian",
        "targetId": "MATCH-CC26-042-target-data-custodian",
        "term": {
          "en": "Data Custodian",
          "th": "ผู้ดูแลรักษาข้อมูล (Data Custodian)"
        },
        "description": {
          "en": "Implements technical safeguards, backups, and day-to-day handling controls for data.",
          "th": "นำมาตรการเชิงเทคนิค การสำรองข้อมูล และการดูแลประจำวันมาปฏิบัติเพื่อปกป้องข้อมูล"
        },
        "explanation": {
          "en": "While the Data Owner decides classification and who should have access, the Data Custodian (often IT operations) configures permissions and maintains storage security.",
          "th": "ขณะที่เจ้าของข้อมูลตัดสินใจชั้นความลับและสิทธิ์เข้าถึง ผู้ดูแลข้อมูล (มักเป็นฝ่ายไอที) จะลงมือตั้งค่าสิทธิ์และดูแลระบบจัดเก็บประจำวัน"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data governance roles",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-042-term-need-to-know",
        "targetId": "MATCH-CC26-042-target-need-to-know",
        "term": {
          "en": "Need-to-Know",
          "th": "หลักการรู้เท่าที่จำเป็น (Need-to-Know)"
        },
        "description": {
          "en": "Restricts access to specific sensitive information strictly to authorized job requirements.",
          "th": "จำกัดการเข้าถึงข้อมูลอ่อนไหวเฉพาะผู้ที่มีความจำเป็นต้องใช้ข้อมูลนั้นจริงตามหน้าที่"
        },
        "explanation": {
          "en": "Even if a user holds a high security clearance, need-to-know prevents viewing confidential projects they are not assigned to work on.",
          "th": "แม้ผู้ใช้จะมีระดับสิทธิ์ความลับสูง แต่หลัก Need-to-Know จะไม่อนุญาตให้เปิดดูข้อมูลโครงการลับที่ตนไม่ได้รับมอบหมายให้รับผิดชอบ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access control principles",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-043",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      2
    ],
    "objectives": [
      "2.1",
      "2.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-043-term-iso-31000",
        "targetId": "MATCH-CC26-043-target-iso-31000",
        "term": {
          "en": "ISO 31000",
          "th": "มาตรฐานแนวทางบริหารความเสี่ยง ISO 31000"
        },
        "description": {
          "en": "Provides general principles and guidelines for managing enterprise-wide risk.",
          "th": "ให้หลักการและแนวทางทั่วไปสำหรับการบริหารความเสี่ยงในระดับองค์กร"
        },
        "explanation": {
          "en": "ISO 31000 offers adaptable risk-management guidance applicable to any industry and is not a certifiable management-system standard like ISO/IEC 27001.",
          "th": "ISO 31000 เป็นแนวทางบริหารความเสี่ยงที่ประยุกต์ใช้ได้ทุกอุตสาหกรรม โดยไม่ใช่มาตรฐานสำหรับขอรับรองใบประกาศเหมือน ISO/IEC 27001"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Risk frameworks: ISO 31000",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-043-term-iso-27002",
        "targetId": "MATCH-CC26-043-target-iso-27002",
        "term": {
          "en": "ISO/IEC 27002",
          "th": "แนวทางมาตรการควบคุม ISO/IEC 27002"
        },
        "description": {
          "en": "Offers detailed guidance on selecting and implementing information security controls.",
          "th": "ให้คำแนะนำเชิงลึกในการเลือกและนำมาตรการควบคุมความมั่นคงปลอดภัยสารสนเทศไปปฏิบัติ"
        },
        "explanation": {
          "en": "ISO/IEC 27002 complements ISO/IEC 27001 by explaining how to implement organizational, people, physical, and technological controls effectively.",
          "th": "ISO/IEC 27002 เสริมการทำงานของ ISO/IEC 27001 โดยอธิบายรายละเอียดการนำมาตรการควบคุมแต่ละด้านไปปฏิบัติจริง"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Security guidance: ISO 27002",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-043-term-cis-controls",
        "targetId": "MATCH-CC26-043-target-cis-controls",
        "term": {
          "en": "CIS Controls",
          "th": "มาตรการป้องกัน CIS Controls"
        },
        "description": {
          "en": "Provides a prioritized set of practical safeguards against common cyber attacks.",
          "th": "นำเสนอชุดมาตรการป้องกันเชิงปฏิบัติที่จัดลำดับความสำคัญเพื่อรับมือภัยไซเบอร์ที่พบบ่อย"
        },
        "explanation": {
          "en": "CIS Controls group safeguards into Implementation Groups (IG1–IG3) so small and large organizations can focus first on foundational cyber hygiene.",
          "th": "CIS Controls จัดกลุ่มมาตรการตามระดับความพร้อม (IG1–IG3) ช่วยให้องค์กรทุกขนาดเริ่มเสริมความปลอดภัยจากจุดที่คุ้มค่าที่สุดก่อน"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Security safeguards: CIS Controls",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-043-term-nist-ai-rmf",
        "targetId": "MATCH-CC26-043-target-nist-ai-rmf",
        "term": {
          "en": "NIST AI RMF",
          "th": "กรอบบริหารความเสี่ยง AI ของ NIST (AI RMF)"
        },
        "description": {
          "en": "Guides organizations in governing, mapping, measuring, and managing AI system risks.",
          "th": "แนะแนวทางองค์กรในการกำกับดูแล ทำแผนที่ ประเมิน และจัดการความเสี่ยงของระบบ AI"
        },
        "explanation": {
          "en": "The NIST AI Risk Management Framework organizes trustworthy AI practices into four core functions: Govern, Map, Measure, and Manage.",
          "th": "NIST AI RMF แบ่งการบริหารความเสี่ยงของระบบ AI ออกเป็น 4 ฟังก์ชันหลัก ได้แก่ Govern, Map, Measure และ Manage"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "AI Governance: NIST AI RMF",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-043-term-good-faith-reporting",
        "targetId": "MATCH-CC26-043-target-good-faith-reporting",
        "term": {
          "en": "Good-Faith Reporting Culture",
          "th": "วัฒนธรรมการรายงานโดยสุจริต (Good-Faith Reporting)"
        },
        "description": {
          "en": "Encourages employees to report security mistakes promptly without fear of punishment.",
          "th": "ส่งเสริมให้พนักงานรีบแจ้งเหตุผิดพลาดด้านความปลอดภัยทันทีโดยไม่กลัวการถูกลงโทษ"
        },
        "explanation": {
          "en": "When staff fear blame for clicking a phishing link, they hide incidents and delay containment; non-punitive reporting speeds up SOC response.",
          "th": "หากพนักงานกลัวถูกลงโทษเมื่อเผลอคลิกลิงก์ปลอม พวกเขาจะปกปิดเหตุจนล่าช้า วัฒนธรรมรายงานโดยสุจริตช่วยให้ทีมรับมือได้เร็วขึ้น"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Security culture",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ],
    "examTip": {
      "en": "Compare governance standards by scope: ISO 31000 = risk guidance, ISO/IEC 27002 = security control guidance, CIS Controls = prioritized practical safeguards.",
      "th": "แยกกรอบและมาตรฐานตามขอบเขต: ISO 31000 แนวทางความเสี่ยง, ISO 27002 แนวทางมาตรการควบคุม, CIS Controls มาตรการป้องกันจัดลำดับความสำคัญ"
    }
  },
  {
    "id": "MATCH-CC26-044",
    "difficulty": "easy-medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.4",
      "2.1",
      "3.2",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-044-term-physical-control",
        "targetId": "MATCH-CC26-044-target-physical-control",
        "term": {
          "en": "Physical Control",
          "th": "มาตรการควบคุมทางกายภาพ (Physical Control)"
        },
        "description": {
          "en": "Uses tangible barriers or mechanisms to restrict entry to facilities and hardware.",
          "th": "ใช้สิ่งกีดขวางหรืออุปกรณ์ทางกายภาพเพื่อจำกัดการเข้าถึงอาคารและฮาร์ดแวร์"
        },
        "explanation": {
          "en": "Locks, fences, security guards, and badge-controlled server rooms are physical controls preventing theft, tampering, or unauthorized facility access.",
          "th": "กุญแจ รั้ว เจ้าหน้าที่รักษาความปลอดภัย และห้องเซิร์ฟเวอร์ล็อกบัตรเป็นมาตรการทางกายภาพเพื่อกันการโจรกรรมและบุกรุก"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control categories: Physical",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-044-term-nist-csf-profile",
        "targetId": "MATCH-CC26-044-target-nist-csf-profile",
        "term": {
          "en": "NIST CSF Target Profile",
          "th": "โปรไฟล์เป้าหมายใน NIST CSF (Target Profile)"
        },
        "description": {
          "en": "Describes the desired future cybersecurity outcomes an organization aims to achieve.",
          "th": "อธิบายผลลัพธ์ด้านความมั่นคงปลอดภัยไซเบอร์ในอนาคตที่องค์กรต้องการบรรลุ"
        },
        "explanation": {
          "en": "Comparing a Current Profile against a Target Profile reveals concrete capability gaps that guide budgeting and improvement roadmaps.",
          "th": "การเปรียบเทียบ Current Profile กับ Target Profile ช่วยให้เห็นช่องว่างด้านความปลอดภัยและจัดทำแผนพัฒนาได้อย่างชัดเจน"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "NIST CSF Profiles",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-044-term-mfa-fatigue",
        "targetId": "MATCH-CC26-044-target-mfa-fatigue",
        "term": {
          "en": "MFA Fatigue Attack",
          "th": "การโจมตีแบบส่งคำขอยืนยันซ้ำจนล้า (MFA Fatigue)"
        },
        "description": {
          "en": "Bombards a user with repeated push notifications until they approve login.",
          "th": "ส่งการแจ้งเตือนขอยืนยันตัวตนซ้ำ ๆ อย่างต่อเนื่องจนผู้ใช้รำคาญและเผลอกดอนุมัติ"
        },
        "explanation": {
          "en": "Also called prompt bombing, MFA fatigue exploits stolen passwords paired with simple push prompts; number matching and FIDO2 keys strongly mitigate it.",
          "th": "MFA Fatigue อาศัยรหัสผ่านที่หลุดมาส่งป๊อปอัปอนุมัติซ้ำ ๆ ป้องกันได้ดีด้วย Number Matching หรือคีย์ FIDO2"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "MFA threats",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-044-term-iot",
        "targetId": "MATCH-CC26-044-target-iot",
        "term": {
          "en": "Internet of Things (IoT)",
          "th": "อุปกรณ์อินเทอร์เน็ตของสรรพสิ่ง (IoT)"
        },
        "description": {
          "en": "Network-connected embedded devices such as sensors, cameras, and smart appliances.",
          "th": "อุปกรณ์ฝังตัวที่เชื่อมต่อเครือข่าย เช่น เซ็นเซอร์ กล้อง และอุปกรณ์อัจฉริยะต่าง ๆ"
        },
        "explanation": {
          "en": "IoT devices often ship with default credentials and limited patching support, making dedicated network segmentation and credential changes essential.",
          "th": "อุปกรณ์ IoT มักมาพร้อมรหัสผ่านเริ่มต้นและอัปเดตแพตช์ได้จำกัด จึงควรแยกเครือข่ายเฉพาะและเปลี่ยนรหัสผ่านทันที"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Connected devices: IoT",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-044-term-data-classification",
        "targetId": "MATCH-CC26-044-target-data-classification",
        "term": {
          "en": "Data Classification",
          "th": "การจัดระดับชั้นความลับข้อมูล (Data Classification)"
        },
        "description": {
          "en": "Categorizes information by sensitivity so appropriate protection controls are applied.",
          "th": "จัดแบ่งประเภทข้อมูลตามระดับความอ่อนไหวเพื่อให้เลือกใช้มาตรการปกป้องได้อย่างเหมาะสม"
        },
        "explanation": {
          "en": "Labeling data (such as Public, Internal, Confidential, Restricted) prevents under-protecting critical assets and avoids wasting budget over-securing public files.",
          "th": "การจำแนกชั้นข้อมูล เช่น สาธารณะ ภายใน ลับ ช่วยให้คุ้มครองข้อมูลสำคัญอย่างเพียงพอและใช้งบประมาณอย่างคุ้มค่า"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data handling: Classification",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-045",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      4,
      5
    ],
    "objectives": [
      "1.4",
      "4.3",
      "5.2",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-045-term-stride",
        "targetId": "MATCH-CC26-045-target-stride",
        "term": {
          "en": "STRIDE",
          "th": "แบบจำลองภัยคุกคาม STRIDE"
        },
        "description": {
          "en": "Categorizes architectural threats into six classes such as spoofing and tampering.",
          "th": "จำแนกภัยคุกคามเชิงสถาปัตยกรรมออกเป็น 6 กลุ่ม เช่น การปลอมตัวและการแก้ไขข้อมูล"
        },
        "explanation": {
          "en": "STRIDE stands for Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege, mapping directly to security properties.",
          "th": "STRIDE ย่อมาจาก Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service และ Elevation of Privilege เพื่อชี้ช่องโหว่ตั้งแต่ขั้นออกแบบ"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Threat modeling: STRIDE",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-045-term-mitre-attack",
        "targetId": "MATCH-CC26-045-target-mitre-attack",
        "term": {
          "en": "MITRE ATT&CK",
          "th": "ฐานความรู้ยุทธวิธีและเทคนิค MITRE ATT&CK"
        },
        "description": {
          "en": "Catalogs real-world adversary tactics, techniques, and procedures to guide defense.",
          "th": "รวบรวมยุทธวิธี เทคนิค และกระบวนการของผู้โจมตีจากเหตุการณ์จริงเพื่อใช้วางแผนป้องกัน"
        },
        "explanation": {
          "en": "Blue, Red, and Purple teams map detection rules and emulation exercises to MITRE ATT&CK techniques to expose monitoring blind spots.",
          "th": "ทีมป้องกันและทีมทดสอบใช้ MITRE ATT&CK เป็นภาษากลางในการวางแผนทดสอบและปิดช่องโหว่การตรวจจับของระบบเฝ้าระวัง"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Threat intelligence: ATT&CK",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-045-term-security-group",
        "targetId": "MATCH-CC26-045-target-security-group",
        "term": {
          "en": "Cloud Security Group",
          "th": "กลุ่มความปลอดภัยบนคลาวด์ (Cloud Security Group)"
        },
        "description": {
          "en": "Acts as a stateful virtual firewall controlling traffic at the instance level.",
          "th": "ทำหน้าที่เป็นไฟร์วอลล์เสมือนแบบติดตามสถานะเพื่อควบคุมทราฟฟิกระดับเครื่องอินสแตนซ์"
        },
        "explanation": {
          "en": "In cloud platforms like AWS, security groups evaluate allow rules statefully—automatically permitting return traffic for allowed requests—unlike stateless Network ACLs.",
          "th": "บนคลาวด์อย่าง AWS ตัว Security Group ทำงานแบบ Stateful และอนุญาตทราฟฟิกตอบกลับโดยอัตโนมัติ ต่างจาก Network ACL ที่ทำงานระดับซับเน็ตแบบ Stateless"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud controls: Security Group",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-045-term-network-acl",
        "targetId": "MATCH-CC26-045-target-network-acl",
        "term": {
          "en": "Cloud Network ACL (NACL)",
          "th": "รายการควบคุมเครือข่ายระดับซับเน็ต (Network ACL)"
        },
        "description": {
          "en": "Acts as a stateless subnet firewall evaluating numbered allow and deny rules.",
          "th": "ทำหน้าที่เป็นไฟร์วอลล์ระดับซับเน็ตแบบไม่จำสถานะซึ่งประเมินกฎอนุญาตและปฏิเสธตามลำดับเลข"
        },
        "explanation": {
          "en": "Because a cloud NACL is stateless, both inbound and outbound rules must be explicitly configured; it also supports explicit deny rules to block malicious IPs.",
          "th": "เนื่องจาก NACL เป็นแบบ Stateless จึงต้องตั้งกฎทั้งขาเข้าและขาออกแยกกัน และสามารถระบุกฎปฏิเสธ (Deny) เพื่อบล็อกไอพีอันตรายได้โดยตรง"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud controls: NACL",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-045-term-technical-control",
        "targetId": "MATCH-CC26-045-target-technical-control",
        "term": {
          "en": "Technical Control",
          "th": "มาตรการควบคุมเชิงเทคนิค (Technical Control)"
        },
        "description": {
          "en": "Uses hardware or software mechanisms to enforce security rules automatically.",
          "th": "ใช้กลไกฮาร์ดแวร์หรือซอฟต์แวร์ในการบังคับใช้กฎความปลอดภัยโดยอัตโนมัติ"
        },
        "explanation": {
          "en": "Also called logical controls, technical controls include encryption, firewalls, EDR, and MFA—complementing administrative policies and physical locks.",
          "th": "หรือที่เรียกว่า Logical Control ได้แก่ การเข้ารหัส ไฟร์วอลล์ EDR และ MFA ซึ่งทำงานร่วมกับนโยบายบริหารและมาตรการกายภาพ"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control categories: Technical",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-046",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "2.3",
      "3.1",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-046-term-identification",
        "targetId": "MATCH-CC26-046-target-identification",
        "term": {
          "en": "Identification",
          "th": "การระบุตัวตน (Identification)"
        },
        "description": {
          "en": "Claims a unique identity such as a username before verification occurs.",
          "th": "แสดงตัวตนที่ไม่ซ้ำกัน เช่น ชื่อผู้ใช้ ก่อนเข้าสู่ขั้นตอนการตรวจสอบยืนยัน"
        },
        "explanation": {
          "en": "Identification answers \"Who do you claim to be?\" using a user ID or badge number; it does not prove identity until authentication succeeds.",
          "th": "Identification คือการแจ้งว่าตนเองคือใคร เช่น การกรอก Username แต่ยังไม่ใช่การพิสูจน์ตัวตนจนกว่าจะผ่านขั้น Authentication"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "AAA: Identification",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-046-term-shoulder-surfing",
        "targetId": "MATCH-CC26-046-target-shoulder-surfing",
        "term": {
          "en": "Shoulder Surfing",
          "th": "การแอบมองข้อมูลผ่านไหล่ (Shoulder Surfing)"
        },
        "description": {
          "en": "Observes passwords or confidential screens directly by looking near a user.",
          "th": "แอบสังเกตรหัสผ่านหรือข้อมูลลับบนหน้าจอโดยตรงจากการมองใกล้ตัวผู้ใช้"
        },
        "explanation": {
          "en": "Privacy screen filters, careful workstation placement, and awareness in public spaces protect against visual observation attacks.",
          "th": "แผ่นฟิล์มกันมองข้าง การจัดวางหน้าจอ และความระมัดระวังในที่สาธารณะช่วยป้องกันการแอบดูข้อมูลได้"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Physical social engineering",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-046-term-directory-service",
        "targetId": "MATCH-CC26-046-target-directory-service",
        "term": {
          "en": "Directory Service",
          "th": "บริการไดเรกทอรี (Directory Service)"
        },
        "description": {
          "en": "Centralized repository storing user accounts, groups, devices, and access attributes.",
          "th": "คลังข้อมูลส่วนกลางที่จัดเก็บบัญชีผู้ใช้ กลุ่ม อุปกรณ์ และคุณสมบัติด้านสิทธิ์เข้าถึง"
        },
        "explanation": {
          "en": "Enterprise directory services (such as Active Directory or LDAP directories) enable consistent authentication and policy enforcement across organizational systems.",
          "th": "บริการไดเรกทอรีเช่น Active Directory หรือ LDAP ช่วยจัดการบัญชีและบังคับใช้นโยบายสิทธิ์ได้อย่างเป็นระบบทั่วองค์กร"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "IAM infrastructure",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-046-term-mac-address",
        "targetId": "MATCH-CC26-046-target-mac-address",
        "term": {
          "en": "MAC Address",
          "th": "หมายเลขประจำตัวอุปกรณ์เครือข่าย (MAC Address)"
        },
        "description": {
          "en": "Hardware identifier burned into a network interface card for Layer 2 delivery.",
          "th": "หมายเลขประจำตัวฮาร์ดแวร์ของการ์ดเครือข่ายที่ใช้รับส่งเฟรมในชั้น Layer 2"
        },
        "explanation": {
          "en": "Switches use MAC addresses within a local broadcast domain; because MAC addresses can be spoofed in software, MAC filtering alone is a weak security control.",
          "th": "สวิตช์ใช้ MAC Address ในการส่งเฟรมภายในเครือข่ายท้องถิ่น แต่สามารถปลอมแปลงด้วยซอฟต์แวร์ได้ จึงไม่ควรพึ่งการกรอง MAC เพียงอย่างเดียว"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network addressing: MAC",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-046-term-data-retention",
        "targetId": "MATCH-CC26-046-target-data-retention",
        "term": {
          "en": "Data Retention Policy",
          "th": "นโยบายการเก็บรักษาข้อมูล (Data Retention Policy)"
        },
        "description": {
          "en": "Specifies how long records must be kept before lawful archival or disposal.",
          "th": "กำหนดระยะเวลาที่ต้องเก็บรักษาข้อมูลก่อนดำเนินการจัดเก็บถาวรหรือทำลายอย่างถูกต้อง"
        },
        "explanation": {
          "en": "Retention schedules balance legal, audit, and business obligations against the privacy and breach risk of holding obsolete sensitive data indefinitely.",
          "th": "นโยบายการเก็บข้อมูลช่วยสร้างสมดุลระหว่างข้อกำหนดทางกฎหมายกับความเสี่ยงด้านความเป็นส่วนตัวจากการเก็บข้อมูลเก่าเกินจำเป็น"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data lifecycle: Retention",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-047",
    "difficulty": "hard",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.3",
      "3.1",
      "4.2",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-047-term-risk-capacity",
        "targetId": "MATCH-CC26-047-target-risk-capacity",
        "term": {
          "en": "Risk Capacity",
          "th": "ขีดความสามารถรองรับความเสี่ยง (Risk Capacity)"
        },
        "description": {
          "en": "Defines the maximum total risk an organization can absorb without failing.",
          "th": "กำหนดเพดานความเสี่ยงสูงสุดที่องค์กรสามารถแบกรับได้ก่อนเกิดความเสียหายขั้นวิกฤต"
        },
        "explanation": {
          "en": "Risk capacity is an objective ceiling set by financial and operational resources; risk appetite should always stay safely below risk capacity.",
          "th": "Risk Capacity คือเพดานสูงสุดตามกำลังทรัพย์และศักยภาพขององค์กร ซึ่งระดับความเสี่ยงที่ยินดีรับ (Risk Appetite) ควรต่ำกว่าเพดานนี้เสมอ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk governance: Capacity",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-047-term-piggybacking",
        "targetId": "MATCH-CC26-047-target-piggybacking",
        "term": {
          "en": "Piggybacking",
          "th": "การขอผ่านประตูร่วมกับผู้มีสิทธิ์ (Piggybacking)"
        },
        "description": {
          "en": "Enters a restricted door with the authorized person's awareness or unwitting help.",
          "th": "เข้าพื้นที่จำกัดสิทธิ์โดยอาศัยความช่วยเหลือหรือการเปิดประตูให้จากผู้ที่มีสิทธิ์"
        },
        "explanation": {
          "en": "Unlike tailgating—where an intruder sneaks behind someone unaware—piggybacking tricks an authorized employee into politely holding the door open.",
          "th": "ต่างจาก Tailgating ที่ลอบตามโดยไม่รู้ตัว Piggybacking อาศัยมารยาทหรือการหลอกให้พนักงานที่มีสิทธิ์ช่วยเปิดประตูค้างไว้ให้เข้าด้วย"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Physical intrusion: Piggybacking",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-047-term-kerberos",
        "targetId": "MATCH-CC26-047-target-kerberos",
        "term": {
          "en": "Kerberos",
          "th": "โปรโตคอลยืนยันตัวตน Kerberos"
        },
        "description": {
          "en": "Authenticates users on trusted networks using encrypted tickets without resending passwords.",
          "th": "ยืนยันตัวตนบนเครือข่ายด้วยตั๋วที่เข้ารหัสโดยไม่ต้องส่งรหัสผ่านซ้ำไปมาในเครือข่าย"
        },
        "explanation": {
          "en": "Kerberos uses a Key Distribution Center (KDC) to issue time-limited tickets for mutual authentication, requiring synchronized clocks across participating systems.",
          "th": "Kerberos ใช้ศูนย์แจกจ่ายกุญแจ (KDC) ออกตั๋วที่มีอายุจำกัดเพื่อยืนยันตัวตนสองทาง และต้องตั้งเวลาของระบบให้ตรงกัน"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Authentication protocols",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-047-term-ieee-8021q",
        "targetId": "MATCH-CC26-047-target-ieee-8021q",
        "term": {
          "en": "IEEE 802.1Q Tagging",
          "th": "การติดแท็กเฟรม IEEE 802.1Q"
        },
        "description": {
          "en": "Inserts a VLAN identifier into Ethernet frames crossing switch trunk links.",
          "th": "แทรกหมายเลขระบุ VLAN ลงในเฟรมอีเทอร์เน็ตที่ส่งผ่านลิงก์ Trunk ระหว่างสวิตช์"
        },
        "explanation": {
          "en": "802.1Q tags let one physical trunk carry traffic for multiple isolated VLANs; misconfigured native VLANs can invite VLAN-hopping attacks.",
          "th": "แท็ก 802.1Q ช่วยให้สายเชื่อมต่อเส้นเดียวส่งทราฟฟิกได้หลาย VLAN แยกจากกัน แต่ต้องตั้งค่าอย่างรัดกุมเพื่อป้องกัน VLAN Hopping"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "VLAN architecture: 802.1Q",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-047-term-degaussing",
        "targetId": "MATCH-CC26-047-target-degaussing",
        "term": {
          "en": "Degaussing",
          "th": "การล้างสนามแม่เหล็ก (Degaussing)"
        },
        "description": {
          "en": "Destroys data on magnetic storage media using a powerful magnetic field.",
          "th": "ทำลายข้อมูลบนสื่อจัดเก็บแบบแม่เหล็กโดยใช้สนามแม่เหล็กความเข้มสูง"
        },
        "explanation": {
          "en": "Degaussing is effective for magnetic tapes and traditional hard drives (often rendering them unusable), but it is completely ineffective on solid-state drives (SSDs).",
          "th": "Degaussing ใช้ได้ผลกับเทปแม่เหล็กและฮาร์ดดิสก์จานหมุน แต่ใช้ล้างข้อมูลบน SSD ไม่ได้เพราะ SSD ไม่ได้เก็บข้อมูลด้วยแม่เหล็ก"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Media sanitization: Degaussing",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Precision check: Piggybacking involves consent (unlike Tailgating), Degaussing fails on SSDs, and Risk Capacity is the absolute survival limit above Risk Appetite.",
      "th": "จุดต่างระดับยาก: Piggybacking ได้รับความยินยอมจากผู้ถือบัตร (ต่างจาก Tailgating), Degaussing ใช้กับ SSD ไม่ได้ และ Risk Capacity คือเพดานสูงสุดที่องค์กรรับไหว"
    }
  },
  {
    "id": "MATCH-CC26-048",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.1",
      "1.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-048-term-data-minimization",
        "targetId": "MATCH-CC26-048-target-data-minimization",
        "term": {
          "en": "Data Minimization",
          "th": "การเก็บข้อมูลเท่าที่จำเป็น (Data Minimization)"
        },
        "description": {
          "en": "Collects and retains only the minimum personal data needed for a stated purpose.",
          "th": "เก็บรวบรวมและคงไว้เฉพาะข้อมูลส่วนบุคคลเท่าที่จำเป็นต่อวัตถุประสงค์ที่ระบุไว้"
        },
        "explanation": {
          "en": "Limiting personal data collection shrinks breach exposure and supports privacy regulations like GDPR by avoiding unnecessary copies of sensitive records.",
          "th": "การเก็บข้อมูลส่วนบุคคลเท่าที่จำเป็นช่วยลดผลกระทบเมื่อเกิดเหตุรั่วไหลและสอดคล้องกับกฎหมายคุ้มครองข้อมูลอย่าง GDPR"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Privacy: Data Minimization",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-048-term-gdpr",
        "targetId": "MATCH-CC26-048-target-gdpr",
        "term": {
          "en": "General Data Protection Regulation (GDPR)",
          "th": "กฎหมายคุ้มครองข้อมูลส่วนบุคคลสหภาพยุโรป (GDPR)"
        },
        "description": {
          "en": "European Union law governing personal data protection, consent, and breach reporting.",
          "th": "กฎหมายของสหภาพยุโรปที่กำกับการคุ้มครองข้อมูลส่วนบุคคล ความยินยอม และการแจ้งเหตุรั่วไหล"
        },
        "explanation": {
          "en": "GDPR applies to any organization processing personal data of EU residents, granting rights such as access, correction, and erasure under strict penalties.",
          "th": "GDPR บังคับใช้กับทุกองค์กรที่ประมวลผลข้อมูลผู้พำนักในสหภาพยุโรป พร้อมกำหนดสิทธิ์ของเจ้าของข้อมูลและบทลงโทษที่เข้มงวด"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Privacy regulations: GDPR",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-048-term-hipaa",
        "targetId": "MATCH-CC26-048-target-hipaa",
        "term": {
          "en": "HIPAA",
          "th": "กฎหมายคุ้มครองข้อมูลสุขภาพสหรัฐฯ (HIPAA)"
        },
        "description": {
          "en": "United States regulation safeguarding the privacy and security of protected health information.",
          "th": "กฎหมายสหรัฐอเมริกาที่กำกับดูแลความเป็นส่วนตัวและความปลอดภัยของข้อมูลสุขภาพส่วนบุคคล"
        },
        "explanation": {
          "en": "HIPAA requires healthcare providers and business associates to apply administrative, physical, and technical safeguards to electronic protected health information (ePHI).",
          "th": "HIPAA กำหนดให้สถานพยาบาลและคู่ค้าต้องใช้มาตรการบริหาร กายภาพ และเทคนิคเพื่อคุ้มครองข้อมูลสุขภาพอิเล็กทรอนิกส์ (ePHI)"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Regulations: HIPAA",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-048-term-pci-dss",
        "targetId": "MATCH-CC26-048-target-pci-dss",
        "term": {
          "en": "PCI DSS",
          "th": "มาตรฐานความปลอดภัยข้อมูลบัตรชำระเงิน (PCI DSS)"
        },
        "description": {
          "en": "Industry security standard protecting cardholder data during storage, processing, and transmission.",
          "th": "มาตรฐานอุตสาหกรรมที่ปกป้องข้อมูลผู้ถือบัตรชำระเงินทั้งขณะจัดเก็บ ประมวลผล และส่งผ่าน"
        },
        "explanation": {
          "en": "PCI DSS is a contractual payment-industry requirement rather than a national statute, mandating controls like encryption, network segmentation, and vulnerability testing.",
          "th": "PCI DSS เป็นข้อกำหนดตามสัญญาของอุตสาหกรรมบัตรชำระเงิน ไม่ใช่กฎหมายรัฐ โดยบังคับใช้การเข้ารหัส การแบ่งเครือข่าย และการทดสอบช่องโหว่"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Industry standards: PCI DSS",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-048-term-anonymization",
        "targetId": "MATCH-CC26-048-target-anonymization",
        "term": {
          "en": "Anonymization",
          "th": "การทำให้ข้อมูลไม่สามารถระบุตัวตนได้ (Anonymization)"
        },
        "description": {
          "en": "Irreversibly strips identifying attributes so data can no longer be linked to individuals.",
          "th": "ลบองค์ประกอบระบุตัวตนออกอย่างถาวรจนไม่สามารถเชื่อมโยงข้อมูลกลับไปยังบุคคลได้อีก"
        },
        "explanation": {
          "en": "True anonymization prevents re-identification even with auxiliary keys, unlike pseudonymization which replaces identifiers with reversible tokens.",
          "th": "การทำ Anonymization ที่แท้จริงไม่สามารถย้อนกลับมาระบุตัวบุคคลได้ ต่างจาก Pseudonymization ที่ใช้รหัสแทนและสามารถเชื่อมกลับได้ด้วยตารางอ้างอิง"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Privacy techniques: Anonymization",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Privacy laws protect personal data through clear principles: Consent asks permission, Minimization collects only what is needed, and Anonymization strips identifiers.",
      "th": "หลักการคุ้มครองข้อมูลส่วนบุคคล: Consent ขอความยินยอม, Data Minimization เก็บเท่าที่จำเป็น, Anonymization ลบข้อมูลระบุตัวตนออกถาวร"
    }
  },
  {
    "id": "MATCH-CC26-049",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.1",
      "4.1",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-049-term-exposure-factor",
        "targetId": "MATCH-CC26-049-target-exposure-factor",
        "term": {
          "en": "Exposure Factor (EF)",
          "th": "สัดส่วนความเสียหายต่อสินทรัพย์ (Exposure Factor)"
        },
        "description": {
          "en": "Represents the percentage of an asset's value lost in a single incident.",
          "th": "สัดส่วนร้อยละของมูลค่าสินทรัพย์ที่สูญเสียไปจากเหตุการณ์ความเสี่ยงหนึ่งครั้ง"
        },
        "explanation": {
          "en": "Expressed as a decimal from 0.0 to 1.0 (for example, 0.25 for 25% loss), EF multiplies with Asset Value to produce Single Loss Expectancy (SLE).",
          "th": "แสดงเป็นทศนิยม 0.0 ถึง 1.0 (เช่น 0.25 สำหรับความเสียหาย 25%) เพื่อนำไปคูณมูลค่าสินทรัพย์หาค่า SLE"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Quantitative risk: EF",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-049-term-aro",
        "targetId": "MATCH-CC26-049-target-aro",
        "term": {
          "en": "Annualized Rate of Occurrence (ARO)",
          "th": "อัตราการเกิดเหตุการณ์ต่อปี (ARO)"
        },
        "description": {
          "en": "Estimates how many times a specific threat event is expected each year.",
          "th": "ประมาณการจำนวนครั้งที่คาดว่าภัยคุกคามหนึ่งจะเกิดขึ้นภายในระยะเวลาหนึ่งปี"
        },
        "explanation": {
          "en": "An event expected once every five years has an ARO of 0.2, while one happening twice yearly has an ARO of 2.0; multiplying ARO by SLE gives ALE.",
          "th": "เหตุการณ์ที่เกิดหนึ่งครั้งในห้าปีมีค่า ARO = 0.2 ส่วนเหตุที่เกิดปีละสองครั้งมีค่า ARO = 2.0 เมื่อคูณกับ SLE จะได้ ALE"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Quantitative risk: ARO",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-049-term-service-account",
        "targetId": "MATCH-CC26-049-target-service-account",
        "term": {
          "en": "Service Account",
          "th": "บัญชีสำหรับบริการและแอปพลิเคชัน (Service Account)"
        },
        "description": {
          "en": "Non-human identity used by software, scripts, or automation to access resources.",
          "th": "ตัวตนที่ไม่ใช่บุคคลซึ่งซอฟต์แวร์ สคริปต์ หรือระบบอัตโนมัติใช้สำหรับเข้าถึงทรัพยากร"
        },
        "explanation": {
          "en": "Service accounts—including AI agent identities—should never be shared by humans, must follow least privilege, and require automated secret rotation.",
          "th": "Service Account รวมถึงบัญชีของระบบ AI ไม่ควรถูกนำมาใช้ล็อกอินโดยคน ต้องได้รับสิทธิ์เท่าที่จำเป็น และหมุนเวียนกุญแจอย่างสม่ำเสมอ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Non-human identities",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-049-term-dnssec",
        "targetId": "MATCH-CC26-049-target-dnssec",
        "term": {
          "en": "DNSSEC",
          "th": "ส่วนขยายความปลอดภัย DNSSEC"
        },
        "description": {
          "en": "Digitally signs DNS records so resolvers can verify authentic domain answers.",
          "th": "ลงนามดิจิทัลบนระเบียน DNS เพื่อให้ตัวแปลชื่อสามารถตรวจสอบความถูกต้องของคำตอบได้"
        },
        "explanation": {
          "en": "DNSSEC defends against DNS cache poisoning and spoofed redirection by validating cryptographic signatures; it ensures integrity rather than encrypting queries.",
          "th": "DNSSEC ป้องกันการปลอมคำตอบ DNS ด้วยลายเซ็นดิจิทัล โดยเน้นความถูกต้องและแหล่งที่มา ไม่ได้เข้ารหัสซ่อนเนื้อหาคำค้น"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Protocol security: DNSSEC",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-049-term-playbooks",
        "targetId": "MATCH-CC26-049-target-playbooks",
        "term": {
          "en": "Incident Response Playbook",
          "th": "คู่มือปฏิบัติการรับมือเหตุการณ์เฉพาะทาง (Playbook)"
        },
        "description": {
          "en": "Provides concrete, repeatable response steps tailored to a specific threat type.",
          "th": "ระบุขั้นตอนการรับมือแบบเจาะจงและทำซ้ำได้สำหรับภัยคุกคามแต่ละประเภทโดยเฉพาะ"
        },
        "explanation": {
          "en": "While an IRP defines broad organizational governance and roles, playbooks give analysts exact checklists for specific incidents such as ransomware or phishing.",
          "th": "ขณะที่ IRP กำหนดโครงสร้างและบทบาทภาพรวม Playbook จะลงรายละเอียดขั้นตอนเฉพาะหน้าสำหรับแต่ละภัย เช่น แรนซัมแวร์หรือฟิชชิง"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Incident response playbooks",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-050",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      2,
      5
    ],
    "objectives": [
      "2.2",
      "5.2",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-050-term-ransomware",
        "targetId": "MATCH-CC26-050-target-ransomware",
        "term": {
          "en": "Ransomware",
          "th": "มัลแวร์เรียกค่าไถ่ (Ransomware)"
        },
        "description": {
          "en": "Encrypts victim files or locks systems and demands payment for restoration.",
          "th": "เข้ารหัสไฟล์หรือล็อกระบบของเหยื่อเพื่อเรียกร้องค่าไถ่แลกกับการกู้คืนข้อมูล"
        },
        "explanation": {
          "en": "Ransomware threatens availability and often confidentiality via double extortion; offline immutable backups, EDR, patching, and segmentation are primary defenses.",
          "th": "แรนซัมแวร์กระทบทั้งความพร้อมใช้และความลับหากมีการขู่เปิดเผยข้อมูล การสำรองข้อมูลแบบออฟไลน์และแพตช์สม่ำเสมอคือเกราะป้องกันสำคัญ"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Malware threats: Ransomware",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-050-term-immutable-backup",
        "targetId": "MATCH-CC26-050-target-immutable-backup",
        "term": {
          "en": "Immutable Backup",
          "th": "ชุดสำรองข้อมูลที่แก้ไขไม่ได้ (Immutable Backup)"
        },
        "description": {
          "en": "Locks backup copies in write-once state so attackers cannot alter or delete them.",
          "th": "ล็อกชุดข้อมูลสำรองไม่ให้แก้ไขหรือลบได้เพื่อป้องกันไม่ให้ผู้โจมตีทำลายไฟล์สำรอง"
        },
        "explanation": {
          "en": "Immutable backups defend recovery data against ransomware actors who attempt to wipe online backup repositories before encrypting production servers.",
          "th": "Immutable Backup ปกป้องข้อมูลสำรองจากการถูกลบหรือเข้ารหัสซ้ำโดยกลุ่มแรนซัมแวร์ที่เจาะเข้ามาในระบบสำรองออนไลน์"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Resilient backups",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-050-term-incident-commander",
        "targetId": "MATCH-CC26-050-target-incident-commander",
        "term": {
          "en": "Incident Commander",
          "th": "ผู้บัญชาการเหตุการณ์ (Incident Commander)"
        },
        "description": {
          "en": "Leads overall response coordination, prioritization, and cross-team decisions during an incident.",
          "th": "เป็นผู้นำในการประสานงาน จัดลำดับความสำคัญ และตัดสินใจข้ามทีมระหว่างเกิดเหตุการณ์"
        },
        "explanation": {
          "en": "The Incident Commander keeps technical responders, legal counsel, communications, and executives aligned so conflicting actions do not disrupt containment or evidence.",
          "th": "ผู้บัญชาการเหตุการณ์ช่วยประสานทีมเทคนิค กฎหมาย ประชาสัมพันธ์ และผู้บริหารให้ตัดสินใจไปในทิศทางเดียวกันไม่ขัดขวางกันเอง"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "CSIRT roles: Incident Commander",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-050-term-legal-counsel",
        "targetId": "MATCH-CC26-050-target-legal-counsel",
        "term": {
          "en": "Legal Counsel (in IR)",
          "th": "ที่ปรึกษากฎหมายในทีมรับมือเหตุ (Legal Counsel)"
        },
        "description": {
          "en": "Advises on regulatory breach notifications, evidence preservation, and liability obligations.",
          "th": "ให้คำปรึกษาด้านกฎหมาย การแจ้งเหตุละเมิดต่อหน่วยงานกำกับ การเก็บหลักฐาน และความรับผิดชอบ"
        },
        "explanation": {
          "en": "Involving legal counsel early helps protect privilege, meet statutory notification deadlines, and coordinate appropriately with law enforcement.",
          "th": "การดึงฝ่ายกฎหมายเข้าร่วมแต่เนิ่น ๆ ช่วยให้ปฏิบัติตามกำหนดเวลาแจ้งเหตุละเมิดและรักษากระบวนการหลักฐานให้ถูกต้องตามกฎหมาย"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "CSIRT roles: Legal",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-050-term-evidence-preservation",
        "targetId": "MATCH-CC26-050-target-evidence-preservation",
        "term": {
          "en": "Forensic Imaging",
          "th": "การทำสำเนาหลักฐานระดับบิต (Forensic Imaging)"
        },
        "description": {
          "en": "Creates a bit-for-bit verified copy of storage media for safe investigation.",
          "th": "สร้างสำเนาสื่อจัดเก็บแบบบิตต่อบิตพร้อมตรวจสอบค่าแฮชเพื่อใช้สืบสวนโดยไม่แตะต้นฉบับ"
        },
        "explanation": {
          "en": "Investigators analyze the verified forensic image rather than the original drive, using cryptographic hashes and write blockers to prove integrity.",
          "th": "ผู้ตรวจสอบจะวิเคราะห์จากสำเนาที่ได้ค่าแฮชตรงกับต้นฉบับและใช้ตัวป้องกันการเขียนทับ เพื่อรักษาหลักฐานเดิมให้บริสุทธิ์"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Digital forensics",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-051",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      2
    ],
    "objectives": [
      "2.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-051-term-control-owner",
        "targetId": "MATCH-CC26-051-target-control-owner",
        "term": {
          "en": "Control Owner",
          "th": "เจ้าของมาตรการควบคุม (Control Owner)"
        },
        "description": {
          "en": "Accountable for operating, maintaining, and monitoring an assigned security control.",
          "th": "รับผิดชอบโดยตรงในการดำเนินงาน บำรุงรักษา และติดตามประสิทธิผลของมาตรการที่ได้รับมอบหมาย"
        },
        "explanation": {
          "en": "Assigning a named control owner ensures someone regularly reviews alerts, updates rules, and supplies audit evidence that the control works.",
          "th": "การระบุเจ้าของมาตรการชัดเจนช่วยให้มีผู้ดูแลปรับปรุงและจัดเตรียมหลักฐานยืนยันการทำงานของมาตรการเมื่อถูกตรวจสอบ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Governance roles: Control Owner",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-051-term-risk-owner",
        "targetId": "MATCH-CC26-051-target-risk-owner",
        "term": {
          "en": "Risk Owner",
          "th": "เจ้าของความเสี่ยง (Risk Owner)"
        },
        "description": {
          "en": "Holds formal authority to decide how an identified business risk is treated.",
          "th": "มีอำนาจหน้าที่อย่างเป็นทางการในการตัดสินใจแนวทางจัดการความเสี่ยงทางธุรกิจที่ระบุไว้"
        },
        "explanation": {
          "en": "Security teams and AI GRC tools advise on risks, but only the designated business risk owner can formally approve risk acceptance under policy.",
          "th": "ทีมความปลอดภัยและเครื่องมือช่วยวิเคราะห์ข้อมูลได้ แต่เจ้าของความเสี่ยงที่กำหนดตามนโยบายเท่านั้นที่มีอำนาจอนุมัติการยอมรับความเสี่ยง"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Governance roles: Risk Owner",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-051-term-external-auditor",
        "targetId": "MATCH-CC26-051-target-external-auditor",
        "term": {
          "en": "External Auditor",
          "th": "ผู้ตรวจสอบอิสระภายนอก (External Auditor)"
        },
        "description": {
          "en": "Independently evaluates controls and compliance evidence without operating internal systems.",
          "th": "ประเมินมาตรการควบคุมและหลักฐานการปฏิบัติตามข้อกำหนดอย่างอิสระโดยไม่ได้เป็นผู้ดูแลระบบเอง"
        },
        "explanation": {
          "en": "Independence allows external auditors to provide objective assurance to customers, boards, and regulators—for example, during ISO/IEC 27001 certification.",
          "th": "ความเป็นอิสระทำให้ผู้ตรวจสอบภายนอกสามารถรับรองความน่าเชื่อถือต่อลูกค้าและหน่วยงานกำกับได้อย่างเป็นกลาง"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Governance roles: Auditor",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-051-term-grc",
        "targetId": "MATCH-CC26-051-target-grc",
        "term": {
          "en": "Governance, Risk, and Compliance (GRC)",
          "th": "การกำกับดูแล บริหารความเสี่ยง และปฏิบัติตามข้อกำหนด (GRC)"
        },
        "description": {
          "en": "Integrates business goals, risk management, and regulatory obligations into coordinated decisions.",
          "th": "บูรณาการเป้าหมายธุรกิจ การบริหารความเสี่ยง และข้อกำหนดทางกฎหมายเข้าสู่การตัดสินใจร่วมกัน"
        },
        "explanation": {
          "en": "Integrated GRC breaks down silos between security, legal, and business units so organizations manage risk efficiently instead of duplicating checklists.",
          "th": "GRC แบบบูรณาการช่วยลดการทำงานแยกส่วนระหว่างฝ่ายธุรกิจ ความปลอดภัย และกฎหมาย ทำให้บริหารความเสี่ยงและข้อกำหนดได้สอดคล้องกัน"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "GRC foundations",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-051-term-vendor-risk-assessment",
        "targetId": "MATCH-CC26-051-target-vendor-risk-assessment",
        "term": {
          "en": "Vendor Risk Assessment",
          "th": "การประเมินความเสี่ยงผู้ขาย (Vendor Risk Assessment)"
        },
        "description": {
          "en": "Evaluates a third-party supplier's security posture before and during engagement.",
          "th": "ประเมินความพร้อมด้านความปลอดภัยของคู่ค้าภายนอกทั้งก่อนเริ่มสัญญาและระหว่างใช้งาน"
        },
        "explanation": {
          "en": "Because third-party breaches can expose organizational data, vendor assessments review audits, data handling, and incident notification clauses prior to onboarding.",
          "th": "เนื่องจากเหตุรั่วไหลจากคู่ค้ากระทบองค์กรได้โดยตรง จึงต้องตรวจความมั่นคงและเงื่อนไขสัญญาของคู่ค้าตั้งแต่ก่อนใช้งานและทบทวนสม่ำเสมอ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Third-party governance",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ],
    "examTip": {
      "en": "Distinguish governance terms by ownership: Risk Owner is accountable for risk decisions, Control Owner operates a control, and Auditor evaluates independently.",
      "th": "แยกบทบาทการกำกับดูแล: Risk Owner รับผิดชอบตัดสินใจความเสี่ยง, Control Owner ดูแลมาตรการ, Auditor ประเมินอย่างอิสระ"
    }
  },
  {
    "id": "MATCH-CC26-052",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-052-term-ipsec",
        "targetId": "MATCH-CC26-052-target-ipsec",
        "term": {
          "en": "IPsec",
          "th": "โปรโตคอลความปลอดภัย IPsec"
        },
        "description": {
          "en": "Authenticates and encrypts IP packets at OSI Layer 3 for VPN tunnels.",
          "th": "ยืนยันตัวตนและเข้ารหัสแพ็กเก็ต IP ในชั้น Layer 3 เพื่อสร้างอุโมงค์ VPN"
        },
        "explanation": {
          "en": "IPsec commonly secures site-to-site and remote-access VPN links, operating in tunnel mode (encrypting the entire packet) or transport mode (payload only).",
          "th": "IPsec นิยมใช้เชื่อม VPN ระหว่างสาขาและการเข้าถึงระยะไกล โดยเลือกได้ทั้งโหมด Tunnel ที่เข้ารหัสทั้งแพ็กเก็ตหรือโหมด Transport"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "VPN protocols: IPsec",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-052-term-ssh",
        "targetId": "MATCH-CC26-052-target-ssh",
        "term": {
          "en": "Secure Shell (SSH)",
          "th": "โปรโตคอลเชื่อมต่อระยะไกลเข้ารหัส (SSH)"
        },
        "description": {
          "en": "Provides encrypted command-line remote administration and secure file transfers.",
          "th": "ให้บริการเข้าควบคุมระบบระยะไกลผ่านบรรทัดคำสั่งและถ่ายโอนไฟล์แบบเข้ารหัส"
        },
        "explanation": {
          "en": "SSH replaces insecure cleartext protocols like Telnet, protecting administrative credentials and commands on TCP port 22 using keys or strong authentication.",
          "th": "SSH เข้ามาแทนที่ Telnet ที่ส่งข้อมูลไม่เข้ารหัส ช่วยปกป้องรหัสผ่านและคำสั่งผู้ดูแลระบบผ่านพอร์ต TCP 22"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Secure administration: SSH",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-052-term-sftp",
        "targetId": "MATCH-CC26-052-target-sftp",
        "term": {
          "en": "Secure File Transfer Protocol (SFTP)",
          "th": "โปรโตคอลถ่ายโอนไฟล์ปลอดภัย (SFTP)"
        },
        "description": {
          "en": "Transfers files securely inside an encrypted SSH session instead of plaintext FTP.",
          "th": "ถ่ายโอนไฟล์อย่างปลอดภัยภายในเซสชัน SSH ที่เข้ารหัสแทนการใช้ FTP แบบไม่เข้ารหัส"
        },
        "explanation": {
          "en": "Plaintext FTP exposes usernames, passwords, and file contents to network sniffing; SFTP encrypts both authentication and file payloads.",
          "th": "FTP ปกติส่งชื่อผู้ใช้ รหัสผ่าน และไฟล์โดยไม่เข้ารหัส ส่วน SFTP เข้ารหัสทั้งการยืนยันตัวตนและเนื้อหาไฟล์ผ่าน SSH"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Secure file transfer",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-052-term-key-rotation",
        "targetId": "MATCH-CC26-052-target-key-rotation",
        "term": {
          "en": "Cryptographic Key Rotation",
          "th": "การหมุนเวียนกุญแจเข้ารหัส (Key Rotation)"
        },
        "description": {
          "en": "Replaces active encryption keys periodically to limit data exposed if compromised.",
          "th": "เปลี่ยนกุญแจเข้ารหัสที่ใช้งานอยู่ตามรอบเวลาเพื่อจำกัดปริมาณข้อมูลที่เสี่ยงหากกุญแจรั่ว"
        },
        "explanation": {
          "en": "Regular key rotation reduces the blast radius of an undetected key leak and supports cryptographic lifecycle compliance without waiting for a confirmed breach.",
          "th": "การหมุนเวียนกุญแจตามกำหนดช่วยลดขอบเขตข้อมูลที่อาจถูกถอดรหัสหากกุญแจเดิมหลุดรั่วออกไปโดยไม่รู้ตัว"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Key management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-052-term-certificate-authority",
        "targetId": "MATCH-CC26-052-target-certificate-authority",
        "term": {
          "en": "Certificate Authority (CA)",
          "th": "หน่วยงานออกใบรับรองดิจิทัล (Certificate Authority)"
        },
        "description": {
          "en": "Trusted entity that validates identities and digitally signs public-key certificates.",
          "th": "หน่วยงานที่เชื่อถือได้ซึ่งตรวจสอบตัวตนและลงนามดิจิทัลบนใบรับรองกุญแจสาธารณะ"
        },
        "explanation": {
          "en": "Browsers and operating systems trust a site's TLS certificate because it chains up to a trusted root CA that verified the domain holder.",
          "th": "เบราว์เซอร์เชื่อถือใบรับรอง TLS ของเว็บไซต์เพราะสามารถตรวจสอบสายความน่าเชื่อถือย้อนกลับไปยัง CA ที่ยืนยันตัวตนเจ้าของโดเมนได้"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "PKI roles: CA",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-053",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.1",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-053-term-session-timeout",
        "targetId": "MATCH-CC26-053-target-session-timeout",
        "term": {
          "en": "Idle Session Timeout",
          "th": "การตัดเซสชันอัตโนมัติเมื่อไม่ใช้งาน (Session Timeout)"
        },
        "description": {
          "en": "Automatically logs out an inactive user session after a set period.",
          "th": "ออกจากระบบให้อัตโนมัติเมื่อผู้ใช้ปล่อยเซสชันทิ้งไว้โดยไม่มีการใช้งานเกินเวลาที่กำหนด"
        },
        "explanation": {
          "en": "Idle session timeouts limit unauthorized access if a user steps away from an unlocked workstation or shared terminal.",
          "th": "การตัดเซสชันอัตโนมัติช่วยลดโอกาสที่ผู้อื่นจะมาแอบใช้บัญชีเมื่อผู้ใช้ลุกออกจากเครื่องโดยไม่ได้ล็อกหน้าจอ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Session security",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-053-term-knowledge-factor",
        "targetId": "MATCH-CC26-053-target-knowledge-factor",
        "term": {
          "en": "Knowledge Factor",
          "th": "ปัจจัยประเภทสิ่งที่รู้ (Knowledge Factor)"
        },
        "description": {
          "en": "Authenticates a user based on secret information memorized, such as a password.",
          "th": "ยืนยันตัวตนจากข้อมูลลับที่ผู้ใช้จดจำไว้ เช่น รหัสผ่านหรือรหัส PIN"
        },
        "explanation": {
          "en": "Knowledge factors (\"something you know\") are easy to deploy but vulnerable to phishing, reuse, and guessing unless paired with another factor category.",
          "th": "ปัจจัยประเภทสิ่งที่รู้ใช้งานสะดวกแต่เสี่ยงต่อการถูกฟิชชิงและใช้ซ้ำ จึงควรใช้ร่วมกับปัจจัยประเภทอื่น"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication factors",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-053-term-possession-factor",
        "targetId": "MATCH-CC26-053-target-possession-factor",
        "term": {
          "en": "Possession Factor",
          "th": "ปัจจัยประเภทสิ่งที่มี (Possession Factor)"
        },
        "description": {
          "en": "Authenticates a user through a physical item owned, such as a security key.",
          "th": "ยืนยันตัวตนด้วยวัตถุหรืออุปกรณ์ที่ผู้ใช้ครอบครอง เช่น กุญแจฮาร์ดแวร์หรือสมาร์ตการ์ด"
        },
        "explanation": {
          "en": "Possession factors (\"something you have\") include hardware tokens, smart cards, and authenticator apps tied to a registered device.",
          "th": "ปัจจัยประเภทสิ่งที่มี เช่น โทเค็นฮาร์ดแวร์ สมาร์ตการ์ด หรือแอปสร้างรหัสบนอุปกรณ์ที่ลงทะเบียนไว้ ช่วยเสริมความปลอดภัยเหนือรหัสผ่าน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication factors",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-053-term-inherence-factor",
        "targetId": "MATCH-CC26-053-target-inherence-factor",
        "term": {
          "en": "Inherence Factor",
          "th": "ปัจจัยประเภทสิ่งที่เป็น (Inherence Factor)"
        },
        "description": {
          "en": "Authenticates a user using biological or behavioral traits unique to them.",
          "th": "ยืนยันตัวตนด้วยลักษณะทางชีวภาพหรือพฤติกรรมเฉพาะตัวของบุคคลนั้น"
        },
        "explanation": {
          "en": "Inherence factors (\"something you are\") cover fingerprints, iris scans, and facial recognition, evaluated via false acceptance and false rejection rates.",
          "th": "ปัจจัยประเภทสิ่งที่เป็น เช่น ลายนิ้วมือ ม่านตา หรือใบหน้า ช่วยยืนยันตัวตนได้สะดวกแต่ต้องคำนึงถึงความแม่นยำและความเป็นส่วนตัว"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication factors",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-053-term-orphan-account",
        "targetId": "MATCH-CC26-053-target-orphan-account",
        "term": {
          "en": "Orphaned Account",
          "th": "บัญชีไร้เจ้าของ (Orphaned Account)"
        },
        "description": {
          "en": "An active account remaining in a system after its owner leaves or changes roles.",
          "th": "บัญชีที่ยังคงเปิดใช้งานอยู่ในระบบแม้เจ้าของบัญชีจะลาออกหรือพ้นหน้าที่ไปแล้ว"
        },
        "explanation": {
          "en": "Orphaned accounts result from failed deprovisioning and create stealthy footholds for attackers or former insiders because no active employee monitors them.",
          "th": "บัญชีไร้เจ้าของเกิดจากความบกพร่องในขั้นตอน Deprovisioning และเป็นช่องทางเสี่ยงสูงเพราะไม่มีผู้รับผิดชอบคอยสังเกตความผิดปกติ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Identity lifecycle gaps",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Keep IAM authentication concepts straight: MFA mixes factor types, Passwordless uses cryptographic keys/biometrics, and Session Timeout ends idle logins.",
      "th": "แยกแนวคิดยืนยันตัวตนให้ชัด: MFA ผสานต่างประเภทปัจจัย, Passwordless เลิกใช้รหัสผ่าน, Session Timeout ตัดเซสชันที่ปล่อยทิ้งไว้"
    }
  },
  {
    "id": "MATCH-CC26-054",
    "difficulty": "medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.4",
      "3.1",
      "4.2",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-054-term-risk-tolerance",
        "targetId": "MATCH-CC26-054-target-risk-tolerance",
        "term": {
          "en": "Risk Tolerance",
          "th": "ช่วงความเบี่ยงเบนความเสี่ยงที่ยอมรับได้ (Risk Tolerance)"
        },
        "description": {
          "en": "Defines the acceptable operational variance around a specific risk appetite target.",
          "th": "กำหนดขอบเขตความคลาดเคลื่อนเชิงปฏิบัติการที่ยอมรับได้รอบเป้าหมายความเสี่ยงที่ตั้งไว้"
        },
        "explanation": {
          "en": "While risk appetite is broad strategic intent, risk tolerance translates it into measurable boundaries—such as allowing a 5% patch-delay variance on non-critical servers.",
          "th": "ขณะที่ Risk Appetite เป็นทิศทางภาพรวม Risk Tolerance แปลงเป็นเกณฑ์วัดผลเฉพาะจุดว่าอนุญาตให้เบี่ยงเบนได้มากน้อยเพียงใด"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk governance: Tolerance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-054-term-executive-report",
        "targetId": "MATCH-CC26-054-target-executive-report",
        "term": {
          "en": "Executive Risk Report",
          "th": "รายงานความเสี่ยงสำหรับผู้บริหาร (Executive Risk Report)"
        },
        "description": {
          "en": "Translates technical threats into business impact and funding recommendations for leadership.",
          "th": "แปลงภัยคุกคามเชิงเทคนิคให้เป็นผลกระทบทางธุรกิจและข้อเสนอการจัดสรรงบสำหรับผู้บริหาร"
        },
        "explanation": {
          "en": "Boards and executives need concise strategic impact and risk-reduction options—not raw firewall logs or packet captures—to approve security investments.",
          "th": "คณะกรรมการต้องการภาพรวมผลกระทบธุรกิจและความคุ้มค่าของการลงทุน ไม่ใช่ล็อกไฟร์วอลล์ดิบ เพื่อตัดสินใจอนุมัติงบประมาณ"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Security reporting",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-054-term-saml",
        "targetId": "MATCH-CC26-054-target-saml",
        "term": {
          "en": "Security Assertion Markup Language (SAML)",
          "th": "มาตรฐานแลกเปลี่ยนข้อมูลยืนยันตัวตน SAML"
        },
        "description": {
          "en": "XML-based federation standard exchanging authentication assertions between identity providers and apps.",
          "th": "มาตรฐานฐาน XML สำหรับแลกเปลี่ยนหลักฐานยืนยันตัวตนระหว่างผู้ให้บริการตัวตนและแอปพลิเคชัน"
        },
        "explanation": {
          "en": "SAML powers enterprise web SSO by letting an Identity Provider sign XML assertions trusted by Service Providers without sharing user passwords.",
          "th": "SAML นิยมใช้ในระบบ SSO ระดับองค์กร โดยให้ IdP ออกข้อความยืนยันที่ลงนามแล้วแก่แอปพลิเคชันโดยไม่ต้องส่งรหัสผ่านจริง"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Federation protocols: SAML",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-054-term-zero-day",
        "targetId": "MATCH-CC26-054-target-zero-day",
        "term": {
          "en": "Zero-Day Vulnerability",
          "th": "ช่องโหว่ซีโรเดย์ (Zero-Day Vulnerability)"
        },
        "description": {
          "en": "A newly discovered software flaw with no vendor patch currently available.",
          "th": "ช่องโหว่ซอฟต์แวร์ที่เพิ่งถูกค้นพบและยังไม่มีแพตช์แก้ไขจากผู้ผลิตในขณะนั้น"
        },
        "explanation": {
          "en": "Because patching is unavailable initially, organizations defend against zero-day exploits using WAF virtual patching, EDR behavioral detection, and network segmentation.",
          "th": "เมื่อยังไม่มีแพตช์แก้ไข องค์กรต้องลดความเสี่ยงด้วยมาตรการชดเชย เช่น กฎ WAF การตรวจจับพฤติกรรม EDR และการแบ่งส่วนเครือข่าย"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Vulnerability threats",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-054-term-chain-of-evidence-hash",
        "targetId": "MATCH-CC26-054-target-chain-of-evidence-hash",
        "term": {
          "en": "Cryptographic Hash Verification",
          "th": "การตรวจสอบความสมบูรณ์ด้วยค่าแฮช (Hash Verification)"
        },
        "description": {
          "en": "Compares a newly computed file digest against an original baseline hash.",
          "th": "เปรียบเทียบค่าแฮชของไฟล์ที่คำนวณใหม่กับค่าแฮชอ้างอิงเดิมเพื่อตรวจการเปลี่ยนแปลง"
        },
        "explanation": {
          "en": "Forensic analysts hash evidence immediately at collection and re-verify before court presentation to prove digital artifacts were never altered.",
          "th": "ผู้ตรวจสอบดิจิทัลคำนวณค่าแฮชทันทีที่เก็บหลักฐานและตรวจซ้ำภายหลัง เพื่อพิสูจน์ว่าไฟล์หลักฐานไม่ถูกเปลี่ยนแปลงแม้แต่บิตเดียว"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Forensic integrity",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-055",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1",
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-055-term-hub",
        "targetId": "MATCH-CC26-055-target-hub",
        "term": {
          "en": "Network Hub",
          "th": "ฮับเครือข่าย (Network Hub)"
        },
        "description": {
          "en": "Broadcasts incoming electrical signals blindly out to every connected port.",
          "th": "ส่งต่อสัญญาณเครือข่ายที่รับเข้ามาออกไปยังทุกพอร์ตที่เชื่อมต่อโดยไม่แยกปลายทาง"
        },
        "explanation": {
          "en": "Operating at OSI Layer 1, a hub places all connected devices in one shared collision domain, making eavesdropping easy compared to a Layer 2 switch.",
          "th": "ฮับทำงานในชั้น Physical (Layer 1) และรวมทุกพอร์ตไว้ในโดเมนการชนกันเดียวกัน ทำให้ดักฟังข้อมูลได้ง่ายกว่าสวิตช์ชั้น 2"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network devices: Hub",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-055-term-layer-3-switch",
        "targetId": "MATCH-CC26-055-target-layer-3-switch",
        "term": {
          "en": "Layer 3 Switch",
          "th": "สวิตช์ชั้น 3 (Layer 3 Switch)"
        },
        "description": {
          "en": "Performs high-speed hardware switching alongside inter-VLAN IP packet routing.",
          "th": "ทำหน้าที่ทั้งสวิตช์ความเร็วสูงในชั้น 2 และหาเส้นทางแพ็กเก็ต IP ข้าม VLAN ในชั้น 3"
        },
        "explanation": {
          "en": "Layer 3 switches accelerate internal inter-VLAN routing in campus backbones, though perimeter firewalls are still used for deep security inspection.",
          "th": "สวิตช์ชั้น 3 ช่วยเราต์ทราฟฟิกข้าม VLAN ภายในองค์กรได้รวดเร็ว แต่ยังต้องใช้ไฟร์วอลล์สำหรับกรองความปลอดภัยเชิงลึก"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network devices: L3 Switch",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-055-term-serverless",
        "targetId": "MATCH-CC26-055-target-serverless",
        "term": {
          "en": "Function as a Service (FaaS)",
          "th": "บริการฟังก์ชันแบบไร้เซิร์ฟเวอร์ (FaaS)"
        },
        "description": {
          "en": "Executes event-driven code functions automatically without managing underlying servers.",
          "th": "รันโค้ดฟังก์ชันตามเหตุการณ์ที่เกิดขึ้นโดยอัตโนมัติโดยไม่ต้องจัดการเซิร์ฟเวอร์พื้นฐาน"
        },
        "explanation": {
          "en": "FaaS (serverless computing) scales automatically per request and shifts server patching to the cloud provider, while developers remain responsible for code and IAM permissions.",
          "th": "FaaS ขยายตัวอัตโนมัติตามคำขอและให้ผู้ให้บริการดูแลเซิร์ฟเวอร์ แต่ผู้พัฒนายังคงรับผิดชอบความปลอดภัยของโค้ดและสิทธิ์ของฟังก์ชัน"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud service models: FaaS",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-055-term-security-of-cloud",
        "targetId": "MATCH-CC26-055-target-security-of-cloud",
        "term": {
          "en": "Security OF the Cloud",
          "th": "ความปลอดภัยของโครงสร้างคลาวด์ (Security OF the Cloud)"
        },
        "description": {
          "en": "Covers physical facilities, hardware, and virtualization infrastructure managed by the provider.",
          "th": "ครอบคลุมศูนย์ข้อมูลทางกายภาพ ฮาร์ดแวร์ และระบบเสมือนที่ผู้ให้บริการคลาวด์เป็นผู้ดูแล"
        },
        "explanation": {
          "en": "Under the Shared Responsibility Model, the cloud provider is always responsible for securing the underlying global infrastructure across IaaS, PaaS, and SaaS.",
          "th": "ภายใต้ Shared Responsibility Model ผู้ให้บริการคลาวด์รับผิดชอบดูแลโครงสร้างพื้นฐานกายภาพและแพลตฟอร์มฐานเสมอในทุกรูปแบบบริการ"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud accountability",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-055-term-security-in-cloud",
        "targetId": "MATCH-CC26-055-target-security-in-cloud",
        "term": {
          "en": "Security IN the Cloud",
          "th": "ความปลอดภัยภายในคลาวด์ (Security IN the Cloud)"
        },
        "description": {
          "en": "Covers customer data, identities, access policies, and workload configurations in cloud.",
          "th": "ครอบคลุมข้อมูลของลูกค้า ตัวตน นโยบายสิทธิ์ และการตั้งค่าเวิร์กโหลดที่ใช้งานบนคลาวด์"
        },
        "explanation": {
          "en": "Customers remain accountable for protecting their own data, IAM roles, encryption choices, and application configurations regardless of cloud service model.",
          "th": "ลูกค้ายังคงรับผิดชอบข้อมูล การตั้งค่าสิทธิ์ IAM และการปกป้องเวิร์กโหลดของตนเองเสมอไม่ว่าจะเลือกใช้ IaaS, PaaS หรือ SaaS"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud accountability",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-056",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      3
    ],
    "objectives": [
      "1.3",
      "2.3",
      "3.1",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-056-term-oauth",
        "targetId": "MATCH-CC26-056-target-oauth",
        "term": {
          "en": "OAuth 2.0",
          "th": "กรอบการมอบอำนาจการเข้าถึง OAuth 2.0"
        },
        "description": {
          "en": "Grants third-party apps limited token-based resource access without sharing user passwords.",
          "th": "อนุญาตให้แอปภายนอกเข้าถึงทรัพยากรแบบจำกัดสิทธิ์ด้วยโทเค็นโดยไม่ต้องให้รหัสผ่านผู้ใช้"
        },
        "explanation": {
          "en": "OAuth 2.0 is an authorization delegation framework—not an authentication protocol by itself—whereas OpenID Connect builds an identity layer on top of OAuth 2.0.",
          "th": "OAuth 2.0 เป็นกรอบการมอบอำนาจเข้าถึงทรัพยากร ไม่ใช่โปรโตคอลยืนยันตัวตนโดยตรง ส่วน OpenID Connect ต่อยอดชั้นยืนยันตัวตนบน OAuth 2.0"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Authorization protocols: OAuth",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-056-term-oidc",
        "targetId": "MATCH-CC26-056-target-oidc",
        "term": {
          "en": "OpenID Connect (OIDC)",
          "th": "โปรโตคอลยืนยันตัวตน OpenID Connect (OIDC)"
        },
        "description": {
          "en": "Adds a lightweight JSON identity authentication layer on top of OAuth 2.0.",
          "th": "เพิ่มชั้นการยืนยันตัวตนรูปแบบ JSON ที่เบาและทันสมัยบนพื้นฐานของ OAuth 2.0"
        },
        "explanation": {
          "en": "OIDC issues signed ID Tokens (JWTs) so modern web and mobile applications can verify user identity cleanly across federated identity providers.",
          "th": "OIDC ออก ID Token รูปแบบ JWT ที่ลงนามแล้ว เพื่อให้เว็บและแอปมือถือยุคใหม่ยืนยันตัวตนผู้ใช้ข้ามระบบได้อย่างปลอดภัย"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Federation protocols: OIDC",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-056-term-rbac-sod-conflict",
        "targetId": "MATCH-CC26-056-target-rbac-sod-conflict",
        "term": {
          "en": "Toxic Combination",
          "th": "ชุดสิทธิ์ขัดแย้งที่อันตราย (Toxic Combination)"
        },
        "description": {
          "en": "A pair of permissions that enables one user to execute and hide fraud.",
          "th": "ชุดสิทธิ์ที่ขัดแย้งกันซึ่งเปิดโอกาสให้ผู้ใช้คนเดียวทำทุจริตและปกปิดร่องรอยได้เอง"
        },
        "explanation": {
          "en": "For example, holding both vendor-creation and invoice-approval permissions creates a toxic combination that violates Separation of Duties.",
          "th": "ตัวอย่างเช่น การมีทั้งสิทธิ์เพิ่มรายชื่อผู้ขายและสิทธิ์อนุมัติจ่ายเงินในบัญชีเดียว ถือเป็นชุดสิทธิ์ขัดแย้งที่ละเมิด Separation of Duties"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "SoD enforcement",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-056-term-phishing-simulation",
        "targetId": "MATCH-CC26-056-target-phishing-simulation",
        "term": {
          "en": "Phishing Simulation",
          "th": "การจำลองการโจมตีฟิชชิง (Phishing Simulation)"
        },
        "description": {
          "en": "Sends authorized mock deceptive emails to measure and improve employee vigilance.",
          "th": "ส่งอีเมลจำลองหลอกลวงภายใต้การอนุญาตเพื่อวัดผลและพัฒนาความระมัดระวังของพนักงาน"
        },
        "explanation": {
          "en": "Measuring click rates and reporting rates over time evaluates real behavioral improvement far more accurately than counting training attendance alone.",
          "th": "การวัดอัตราการคลิกและอัตราการแจ้งเหตุจากการจำลองช่วยสะท้อนพฤติกรรมจริงได้ดีกว่าการนับเพียงจำนวนผู้เข้าอบรม"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Awareness measurement",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-056-term-acceptable-use-policy",
        "targetId": "MATCH-CC26-056-target-acceptable-use-policy",
        "term": {
          "en": "Acceptable Use Policy (AUP)",
          "th": "นโยบายการใช้งานอย่างเหมาะสม (AUP)"
        },
        "description": {
          "en": "Defines permitted and prohibited employee behaviors when using organizational IT resources.",
          "th": "กำหนดขอบเขตการใช้งานที่อนุญาตและข้อห้ามสำหรับพนักงานในการใช้ทรัพยากรไอทีขององค์กร"
        },
        "explanation": {
          "en": "AUPs clarify expectations around email, web browsing, personal devices, and external AI tools, providing a documented basis for enforcement and awareness.",
          "th": "AUP ระบุกฎกติกาการใช้อีเมล อินเทอร์เน็ต อุปกรณ์ และเครื่องมือ AI อย่างชัดเจน เพื่อใช้สื่อสารและบังคับใช้อย่างเป็นธรรม"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Governance policies: AUP",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-057",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      4,
      5
    ],
    "objectives": [
      "1.1",
      "4.2",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-057-term-crypto-agility",
        "targetId": "MATCH-CC26-057-target-crypto-agility",
        "term": {
          "en": "Cryptographic Agility",
          "th": "ความคล่องตัวด้านการเข้ารหัส (Cryptographic Agility)"
        },
        "description": {
          "en": "Designs systems so cryptographic algorithms can be swapped without full redesign.",
          "th": "ออกแบบระบบให้สามารถเปลี่ยนอัลกอริทึมเข้ารหัสใหม่ได้โดยไม่ต้องรื้อออกแบบแอปทั้งหมด"
        },
        "explanation": {
          "en": "Cryptographic agility helps organizations transition smoothly away from weakened ciphers (such as SHA-1 or legacy TLS) toward modern or post-quantum algorithms.",
          "th": "ความคล่องตัวด้านการเข้ารหัสช่วยให้องค์กรเปลี่ยนจากอัลกอริทึมที่ล้าสมัยไปสู่มาตรฐานใหม่ได้รวดเร็วและลดต้นทุนการแก้ไขระบบ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptographic design",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-057-term-tokenization",
        "targetId": "MATCH-CC26-057-target-tokenization",
        "term": {
          "en": "Tokenization",
          "th": "การแทนที่ข้อมูลด้วยโทเค็น (Tokenization)"
        },
        "description": {
          "en": "Replaces sensitive data with non-sensitive surrogate tokens mapped in a secure vault.",
          "th": "แทนที่ข้อมูลอ่อนไหวด้วยค่าโทเค็นที่ไม่มีความหมายในตัวเองโดยเก็บความเชื่อมโยงไว้ในคลังปลอดภัย"
        },
        "explanation": {
          "en": "Unlike encryption, tokens have no mathematical link to the original card number, helping reduce PCI DSS audit scope on downstream payment systems.",
          "th": "ต่างจากการเข้ารหัส โทเค็นไม่มีความสัมพันธ์ทางคณิตศาสตร์กับหมายเลขบัตรจริง จึงช่วยลดขอบเขตระบบที่ต้องตรวจตาม PCI DSS ได้"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data protection: Tokenization",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-057-term-pseudonymization",
        "targetId": "MATCH-CC26-057-target-pseudonymization",
        "term": {
          "en": "Pseudonymization",
          "th": "การใช้นามแฝงแทนข้อมูลระบุตัวตน (Pseudonymization)"
        },
        "description": {
          "en": "Substitutes direct personal identifiers with reversible aliases stored separately from mappings.",
          "th": "แทนที่ข้อมูลระบุตัวบุคคลด้วยรหัสนามแฝงที่เชื่อมกลับได้เมื่อมีข้อมูลอ้างอิงที่แยกเก็บไว้ต่างหาก"
        },
        "explanation": {
          "en": "Pseudonymization reduces privacy risk during analytics while allowing authorized re-identification when legally needed; unlike anonymization, it remains personal data under GDPR.",
          "th": "Pseudonymization ลดความเสี่ยงในการวิเคราะห์ข้อมูลแต่ยังสามารถเชื่อมกลับไปยังบุคคลได้หากมีกุญแจแยกเก็บ จึงยังคงอยู่ภายใต้กฎหมายข้อมูลส่วนบุคคล"
        },
        "domain": 1,
        "objective": "1.1",
        "topic": "Privacy techniques: Pseudonymization",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-057-term-blast-radius",
        "targetId": "MATCH-CC26-057-target-blast-radius",
        "term": {
          "en": "Blast Radius",
          "th": "รัศมีขอบเขตความเสียหาย (Blast Radius)"
        },
        "description": {
          "en": "Represents the total systems, accounts, or data impacted by a single compromise.",
          "th": "ขอบเขตของระบบ บัญชี หรือข้อมูลทั้งหมดที่ได้รับผลกระทบจากการถูกบุกรุกหนึ่งจุด"
        },
        "explanation": {
          "en": "Network segmentation, least privilege, and micro-segmentation all aim to shrink blast radius so one compromised endpoint cannot jeopardize the entire enterprise.",
          "th": "การแบ่งส่วนเครือข่าย หลักสิทธิ์น้อยที่สุด และ Micro-segmentation ล้วนมีเป้าหมายเพื่อจำกัดรัศมีเสียหายไม่ให้ลุกลามทั้งองค์กร"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Resilience: Blast Radius",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-057-term-lateral-movement",
        "targetId": "MATCH-CC26-057-target-lateral-movement",
        "term": {
          "en": "Lateral Movement",
          "th": "การเคลื่อนที่แนวขวางในเครือข่าย (Lateral Movement)"
        },
        "description": {
          "en": "Techniques attackers use to pivot from an initial foothold to other internal hosts.",
          "th": "เทคนิคที่ผู้โจมตีใช้ขยายการบุกรุกจากเครื่องแรกที่ยึดได้ไปยังระบบภายในเครื่องอื่น"
        },
        "explanation": {
          "en": "After compromising one workstation, adversaries harvest credentials or abuse flat networks to move laterally toward domain controllers and sensitive databases.",
          "th": "หลังเจาะเครื่องลูกข่ายได้ ผู้โจมตีจะขโมยข้อมูลรับรองหรือใช้เครือข่ายที่เปิดโล่งเพื่อขยับไปยังเซิร์ฟเวอร์สำคัญและฐานข้อมูล"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Attack progression",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-058",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-058-term-osi-physical",
        "targetId": "MATCH-CC26-058-target-osi-physical",
        "term": {
          "en": "OSI Physical Layer (Layer 1)",
          "th": "ชั้นกายภาพในแบบจำลอง OSI (Layer 1)"
        },
        "description": {
          "en": "Transmits raw binary bits over cables, fiber optics, or radio frequencies.",
          "th": "ส่งสัญญาณบิตดิบผ่านสายทองแดง ใยแก้วนำแสง หรือคลื่นความถี่วิทยุ"
        },
        "explanation": {
          "en": "Layer 1 covers physical connectors, repeaters, and hubs; physical wiretapping and cable cuts directly target this layer.",
          "th": "Layer 1 ครอบคลุมสายสัญญาณและฮับ การตัดสายหรือดักสัญญาณทางกายภาพเกิดขึ้นในชั้นนี้โดยตรง"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "OSI Model: Layer 1",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-058-term-osi-data-link",
        "targetId": "MATCH-CC26-058-target-osi-data-link",
        "term": {
          "en": "OSI Data Link Layer (Layer 2)",
          "th": "ชั้นเชื่อมโยงข้อมูลในแบบจำลอง OSI (Layer 2)"
        },
        "description": {
          "en": "Delivers frames between adjacent nodes on a local network using MAC addresses.",
          "th": "ส่งเฟรมข้อมูลระหว่างโหนดที่เชื่อมต่อกันบนเครือข่ายท้องถิ่นโดยใช้ MAC Address"
        },
        "explanation": {
          "en": "Switches, Ethernet, ARP, and VLAN tagging operate at Layer 2, where attacks like ARP spoofing and MAC flooding occur.",
          "th": "สวิตช์ อีเทอร์เน็ต ARP และ VLAN ทำงานในชั้นนี้ ซึ่งเป็นจุดที่เกิดการโจมตีอย่าง ARP Spoofing และ MAC Flooding"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "OSI Model: Layer 2",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-058-term-osi-network",
        "targetId": "MATCH-CC26-058-target-osi-network",
        "term": {
          "en": "OSI Network Layer (Layer 3)",
          "th": "ชั้นเครือข่ายในแบบจำลอง OSI (Layer 3)"
        },
        "description": {
          "en": "Handles logical IP addressing and packet routing across interconnected networks.",
          "th": "จัดการที่อยู่ IP เชิงตรรกะและการเลือกเส้นทางแพ็กเก็ตข้ามเครือข่ายที่เชื่อมต่อกัน"
        },
        "explanation": {
          "en": "Routers, IPv4/IPv6, ICMP, and IPsec operate at Layer 3 to move packets from source subnets to destination networks.",
          "th": "เราเตอร์ IPv4/IPv6, ICMP และ IPsec ทำงานในชั้นนี้เพื่อส่งแพ็กเก็ตข้ามซับเน็ตจนถึงเครือข่ายปลายทาง"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "OSI Model: Layer 3",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-058-term-osi-transport",
        "targetId": "MATCH-CC26-058-target-osi-transport",
        "term": {
          "en": "OSI Transport Layer (Layer 4)",
          "th": "ชั้นขนส่งในแบบจำลอง OSI (Layer 4)"
        },
        "description": {
          "en": "Manages end-to-end host communication, port numbers, and session reliability.",
          "th": "จัดการการสื่อสารปลายทางถึงปลายทาง หมายเลขพอร์ต และความเชื่อถือได้ของการส่งข้อมูล"
        },
        "explanation": {
          "en": "TCP and UDP operate at Layer 4, matching incoming traffic to the right application service via source and destination ports.",
          "th": "TCP และ UDP ทำงานในชั้นขนส่ง โดยใช้หมายเลขพอร์ตแยกแยะว่าข้อมูลควรส่งไปยังบริการหรือแอปพลิเคชันใด"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "OSI Model: Layer 4",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-058-term-osi-application",
        "targetId": "MATCH-CC26-058-target-osi-application",
        "term": {
          "en": "OSI Application Layer (Layer 7)",
          "th": "ชั้นแอปพลิเคชันในแบบจำลอง OSI (Layer 7)"
        },
        "description": {
          "en": "Provides network services directly to user applications such as web and email.",
          "th": "ให้บริการโปรโตคอลเครือข่ายโดยตรงแก่แอปพลิเคชันของผู้ใช้ เช่น เว็บและอีเมล"
        },
        "explanation": {
          "en": "Protocols like HTTPS, DNS, and SMTP function at Layer 7, where WAFs and NGFWs inspect application payloads for web and API threats.",
          "th": "โปรโตคอลอย่าง HTTPS, DNS และ SMTP ทำงานที่ชั้น 7 ซึ่งเป็นจุดที่ WAF และ NGFW ตรวจสอบเนื้อหาการโจมตีระดับแอปพลิเคชัน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "OSI Model: Layer 7",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Map OSI layers by unit and job: Layer 2 = Frames/MAC, Layer 3 = Packets/IP, Layer 4 = Segments/TCP-UDP, Layer 7 = Application services.",
      "th": "จำชั้น OSI ตามหน้าที่หลัก: Layer 2 เฟรม/MAC, Layer 3 แพ็กเก็ต/IP, Layer 4 เซกเมนต์/TCP-UDP, Layer 7 แอปพลิเคชัน"
    }
  },
  {
    "id": "MATCH-CC26-059",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.4",
      "2.3",
      "3.1",
      "4.1",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-059-term-recovery-control",
        "targetId": "MATCH-CC26-059-target-recovery-control",
        "term": {
          "en": "Recovery Control",
          "th": "มาตรการควบคุมเชิงกู้คืน (Recovery Control)"
        },
        "description": {
          "en": "Rebuilds systems and restores normal operations following a disruptive security event.",
          "th": "สร้างระบบขึ้นมาใหม่และฟื้นฟูการทำงานให้กลับสู่ภาวะปกติหลังเหตุขัดข้องด้านความปลอดภัย"
        },
        "explanation": {
          "en": "Recovery controls—such as off-site backups, hot sites, and system imaging—extend corrective controls to restore full business capability after major disasters.",
          "th": "มาตรการเชิงกู้คืน เช่น ชุดสำรองนอกสถานที่และไซต์สำรอง ช่วยฟื้นฟูการทำงานเต็มรูปแบบหลังเกิดเหตุรุนแรง"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Control functions: Recovery",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-059-term-security-awareness",
        "targetId": "MATCH-CC26-059-target-security-awareness",
        "term": {
          "en": "Security Awareness Program",
          "th": "โครงการสร้างความตระหนักรู้ด้านความปลอดภัย (Security Awareness)"
        },
        "description": {
          "en": "Educates all personnel to recognize threats and follow safe daily security habits.",
          "th": "ให้ความรู้แก่บุคลากรทุกคนเพื่อให้รู้จักสังเกตภัยคุกคามและปฏิบัติงานอย่างปลอดภัยทุกวัน"
        },
        "explanation": {
          "en": "Ongoing awareness reduces human-factor risk such as phishing clicks and tailgating; effectiveness is measured by behavioral change rather than completion counts alone.",
          "th": "การสร้างความตระหนักรู้อย่างต่อเนื่องช่วยลดความผิดพลาดจากคน โดยควรวัดผลจากพฤติกรรมที่เปลี่ยนไปจริงไม่ใช่เพียงยอดเข้าเรียน"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Security awareness",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-059-term-identity-lifecycle",
        "targetId": "MATCH-CC26-059-target-identity-lifecycle",
        "term": {
          "en": "Joiner-Mover-Leaver (JML) Process",
          "th": "กระบวนการจัดการตัวตนตามวงจรพนักงาน (JML)"
        },
        "description": {
          "en": "Coordinates account creation, role updates, and access revocation throughout employment.",
          "th": "ประสานงานการสร้างบัญชี ปรับสิทธิ์เมื่อย้ายตำแหน่ง และเพิกถอนสิทธิ์เมื่อสิ้นสุดการจ้างงาน"
        },
        "explanation": {
          "en": "Linking HR records to automated JML workflows prevents both delayed onboarding and dangerous orphaned accounts after termination.",
          "th": "การเชื่อมข้อมูลฝ่ายบุคคลกับกระบวนการ JML ช่วยให้ปรับสิทธิ์เมื่อย้ายงานและปิดบัญชีเมื่อลาออกได้อย่างทันท่วงที"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Identity lifecycle: JML",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-059-term-arp",
        "targetId": "MATCH-CC26-059-target-arp",
        "term": {
          "en": "Address Resolution Protocol (ARP)",
          "th": "โปรโตคอลแปลง IP เป็น MAC (ARP)"
        },
        "description": {
          "en": "Resolves a known IPv4 address to its corresponding local hardware MAC address.",
          "th": "ค้นหาที่อยู่ MAC ของอุปกรณ์บนเครือข่ายท้องถิ่นจากหมายเลข IPv4 ที่ทราบ"
        },
        "explanation": {
          "en": "Because standard ARP lacks authentication, attackers can send forged replies (ARP spoofing) to intercept local traffic via man-in-the-middle positioning.",
          "th": "เนื่องจาก ARP มาตรฐานไม่มีการยืนยันตัวตน ผู้โจมตีจึงปลอมคำตอบ (ARP Spoofing) เพื่อดักจับทราฟฟิกภายในเครือข่ายท้องถิ่นได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network protocols: ARP",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-059-term-triage",
        "targetId": "MATCH-CC26-059-target-triage",
        "term": {
          "en": "Alert Triage",
          "th": "การคัดกรองและจัดลำดับแจ้งเตือน (Alert Triage)"
        },
        "description": {
          "en": "Assesses incoming security alerts quickly to determine validity, severity, and priority.",
          "th": "ประเมินการแจ้งเตือนความปลอดภัยที่เข้ามาอย่างรวดเร็วเพื่อแยกแยะความจริงและจัดลำดับความสำคัญ"
        },
        "explanation": {
          "en": "Tier 1 SOC analysts perform triage to filter false positives and escalate credible high-impact alerts promptly for deep investigation.",
          "th": "นักวิเคราะห์ SOC ระดับต้นคัดกรองแจ้งเตือนเพื่อตัดผลบวกลวงและยกระดับเหตุน่าสงสัยร้ายแรงให้ทีมสืบสวนต่อทันที"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "SOC operations: Triage",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-060",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      2,
      5
    ],
    "objectives": [
      "2.1",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-060-term-threat-intel-strategic",
        "targetId": "MATCH-CC26-060-target-threat-intel-strategic",
        "term": {
          "en": "Strategic Threat Intelligence",
          "th": "ข่าวกรองภัยคุกคามเชิงกลยุทธ์ (Strategic TI)"
        },
        "description": {
          "en": "Summarizes high-level threat trends and business risks for executive decision-makers.",
          "th": "สรุปแนวโน้มภัยคุกคามภาพรวมและผลกระทบธุรกิจเพื่อสนับสนุนการตัดสินใจของผู้บริหาร"
        },
        "explanation": {
          "en": "Strategic intelligence avoids raw packet details, helping boards understand geopolitical, industry, and long-term adversary trends when allocating budgets.",
          "th": "ข่าวกรองเชิงกลยุทธ์นำเสนอภาพใหญ่และแนวโน้มภัยระยะยาวในระดับอุตสาหกรรม เพื่อช่วยให้ผู้บริหารวางแผนงบประมาณได้อย่างเหมาะสม"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Threat intelligence types",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-060-term-threat-intel-tactical",
        "targetId": "MATCH-CC26-060-target-threat-intel-tactical",
        "term": {
          "en": "Tactical Threat Intelligence",
          "th": "ข่าวกรองภัยคุกคามเชิงยุทธวิธี (Tactical TI)"
        },
        "description": {
          "en": "Details attacker tactics, techniques, and procedures to improve defensive detections.",
          "th": "อธิบายยุทธวิธี เทคนิค และกระบวนการของผู้โจมตีเพื่อนำมาปรับปรุงระบบป้องกันและตรวจจับ"
        },
        "explanation": {
          "en": "SOC engineers and defenders use tactical intelligence—often mapped to MITRE ATT&CK—to harden controls and tune SIEM correlation rules.",
          "th": "วิศวกรความปลอดภัยใช้ข่าวกรองเชิงยุทธวิธีเพื่อทำความเข้าใจวิธีโจมตีและปรับปรุงกฎการตรวจจับใน SIEM และ EDR"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Threat intelligence types",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-060-term-threat-intel-technical",
        "targetId": "MATCH-CC26-060-target-threat-intel-technical",
        "term": {
          "en": "Technical Threat Intelligence",
          "th": "ข่าวกรองภัยคุกคามเชิงเทคนิค (Technical TI)"
        },
        "description": {
          "en": "Provides specific technical indicators such as malicious domains, IPs, and file hashes.",
          "th": "ให้ข้อมูลตัวบ่งชี้เชิงเทคนิคเฉพาะเจาะจง เช่น โดเมน ไอพี และค่าแฮชไฟล์อันตราย"
        },
        "explanation": {
          "en": "Technical feeds can be ingested automatically by firewalls, EDRs, and SIEMs for rapid blocking, though indicators expire quickly as attackers rotate infrastructure.",
          "th": "ข้อมูลเชิงเทคนิคสามารถนำเข้าสู่ไฟร์วอลล์และ SIEM เพื่อบล็อกได้ทันที แต่อายุการใช้งานสั้นเพราะผู้โจมตีเปลี่ยนโดเมนและไอพีบ่อย"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Threat intelligence types",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-060-term-threat-intel-operational",
        "targetId": "MATCH-CC26-060-target-threat-intel-operational",
        "term": {
          "en": "Operational Threat Intelligence",
          "th": "ข่าวกรองภัยคุกคามเชิงปฏิบัติการ (Operational TI)"
        },
        "description": {
          "en": "Explains the timing, targeting, and intent behind specific active threat campaigns.",
          "th": "อธิบายจังหวะเวลา เป้าหมาย และเจตนาของแคมเปญการโจมตีเฉพาะที่กำลังเกิดขึ้น"
        },
        "explanation": {
          "en": "Operational intelligence helps incident responders anticipate an adversary's next steps during an ongoing campaign targeting their sector.",
          "th": "ข่าวกรองเชิงปฏิบัติการช่วยให้ทีมรับมือคาดการณ์ความเคลื่อนไหวและเป้าหมายของกลุ่มโจมตีที่กำลังมุ่งเป้ามายังอุตสาหกรรมของตน"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Threat intelligence types",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-060-term-isac",
        "targetId": "MATCH-CC26-060-target-isac",
        "term": {
          "en": "Information Sharing and Analysis Center (ISAC)",
          "th": "ศูนย์แลกเปลี่ยนและวิเคราะห์ข้อมูลภัยคุกคาม (ISAC)"
        },
        "description": {
          "en": "Sector-specific community sharing actionable threat intelligence among member organizations.",
          "th": "เครือข่ายความร่วมมือเฉพาะอุตสาหกรรมสำหรับแบ่งปันข่าวกรองภัยคุกคามระหว่างองค์กรสมาชิก"
        },
        "explanation": {
          "en": "ISACs (such as FS-ISAC for finance or H-ISAC for healthcare) let peers warn each other quickly about active attacks targeting their shared industry.",
          "th": "ISAC เช่น กลุ่มธนาคารหรือสาธารณสุขช่วยให้องค์กรในอุตสาหกรรมเดียวกันแจ้งเตือนภัยที่กำลังระบาดได้อย่างรวดเร็ว"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Threat sharing communities",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-061",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      5
    ],
    "objectives": [
      "5.1",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-061-term-alm-acquire",
        "targetId": "MATCH-CC26-061-target-alm-acquire",
        "term": {
          "en": "Asset Acquisition Stage",
          "th": "ขั้นตอนจัดหาและลงทะเบียนสินทรัพย์ (Acquire)"
        },
        "description": {
          "en": "Procures approved assets, applies tags, assigns owners, and registers inventory records.",
          "th": "จัดซื้อสินทรัพย์ที่อนุมัติ ติดป้ายระบุตัวตน กำหนดเจ้าของ และบันทึกเข้าทะเบียนสินทรัพย์"
        },
        "explanation": {
          "en": "Registering assets immediately at acquisition ensures no unmanaged shadow hardware enters the environment without an accountable owner.",
          "th": "การขึ้นทะเบียนทันทีตอนจัดซื้อช่วยป้องกันอุปกรณ์นอกระบบที่ไม่มีเจ้าของรับผิดชอบหลุดเข้ามาในองค์กร"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset Lifecycle: Acquire",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-061-term-alm-deploy",
        "targetId": "MATCH-CC26-061-target-alm-deploy",
        "term": {
          "en": "Asset Deployment Stage",
          "th": "ขั้นตอนติดตั้งและปรับแต่งสินทรัพย์ (Deploy)"
        },
        "description": {
          "en": "Applies approved security baselines, hardening, EDR agents, and access controls before go-live.",
          "th": "ตั้งค่าตามค่าตั้งต้นความปลอดภัย ติดตั้ง EDR และกำหนดสิทธิ์เข้าถึงก่อนเปิดใช้งานจริง"
        },
        "explanation": {
          "en": "Hardening systems during deployment removes default passwords and unnecessary services before the asset touches production networks.",
          "th": "การปรับแต่งความปลอดภัยก่อนเปิดใช้งานช่วยลบรหัสผ่านเริ่มต้นและปิดบริการที่ไม่จำเป็นก่อนเชื่อมเข้าเครือข่ายจริง"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset Lifecycle: Deploy",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-061-term-alm-dispose",
        "targetId": "MATCH-CC26-061-target-alm-dispose",
        "term": {
          "en": "Asset Disposal Stage",
          "th": "ขั้นตอนปลดระวางและทำลายสินทรัพย์ (Dispose)"
        },
        "description": {
          "en": "Decommissions retired assets, sanitizes storage media, and updates inventory records.",
          "th": "ปลดระวางอุปกรณ์ที่เลิกใช้ ทำลายข้อมูลบนสื่อจัดเก็บอย่างเหมาะสม และอัปเดตทะเบียนสินทรัพย์"
        },
        "explanation": {
          "en": "Proper disposal prevents sensitive residual data from leaking on resold drives and keeps retired assets out of vulnerability scan noise.",
          "th": "การปลดระวางอย่างถูกต้องป้องกันข้อมูลลับหลุดไปกับอุปกรณ์เก่าและทำให้ทะเบียนสินทรัพย์ถูกต้องเป็นปัจจุบัน"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Asset Lifecycle: Dispose",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-061-term-system-hardening",
        "targetId": "MATCH-CC26-061-target-system-hardening",
        "term": {
          "en": "System Hardening",
          "th": "การเสริมความมั่นคงให้ระบบ (System Hardening)"
        },
        "description": {
          "en": "Reduces attack surface by disabling unnecessary services, ports, and default accounts.",
          "th": "ลดพื้นผิวการโจมตีโดยปิดบริการ พอร์ต และบัญชีเริ่มต้นที่ไม่จำเป็นต่อการใช้งาน"
        },
        "explanation": {
          "en": "Hardening follows approved baselines (such as CIS Benchmarks) so every deployed server exposes only what the business genuinely needs.",
          "th": "การทำ Hardening ตามเกณฑ์มาตรฐานช่วยลดจุดอ่อนที่ผู้โจมตีจะใช้เจาะระบบโดยเปิดเฉพาะบริการที่จำเป็นจริงเท่านั้น"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Configuration management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-061-term-media-sanitization",
        "targetId": "MATCH-CC26-061-target-media-sanitization",
        "term": {
          "en": "Media Sanitization",
          "th": "การล้างทำลายข้อมูลบนสื่อจัดเก็บ (Media Sanitization)"
        },
        "description": {
          "en": "Renders target data inaccessible on storage media before reuse or disposal.",
          "th": "ทำให้ข้อมูลบนสื่อจัดเก็บไม่สามารถเข้าถึงหรือกู้คืนได้ก่อนนำสื่อกลับมาใช้ใหม่หรือทิ้ง"
        },
        "explanation": {
          "en": "NIST SP 800-88 matches sanitization strength (Clear, Purge, or Destroy) to data sensitivity, media technology (HDD vs. SSD), and disposal destination.",
          "th": "การเลือกวิธีทำลายข้อมูลต้องเหมาะสมกับชั้นความลับ ประเภทสื่อ (HDD หรือ SSD) และปลายทางของอุปกรณ์ตามแนวทาง NIST SP 800-88"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data sanitization",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Separate Asset Lifecycle stages cleanly: Acquire tags/registers, Deploy hardens, Maintain patches, Monitor checks drift, Dispose sanitizes.",
      "th": "จำวงจรสินทรัพย์: Acquire ลงทะเบียน, Deploy ปรับแต่งปลอดภัย, Maintain แพตช์, Monitor ตรวจค่าคลาดเคลื่อน, Dispose ทำลายข้อมูลและปลดระวาง"
    }
  },
  {
    "id": "MATCH-CC26-062",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      4,
      5
    ],
    "objectives": [
      "4.3",
      "5.4",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-062-term-sql-injection",
        "targetId": "MATCH-CC26-062-target-sql-injection",
        "term": {
          "en": "SQL Injection (SQLi)",
          "th": "การฉีดคำสั่งฐานข้อมูล (SQL Injection)"
        },
        "description": {
          "en": "Inserts malicious database commands through untrusted application input fields.",
          "th": "แทรกคำสั่งฐานข้อมูลอันตรายผ่านช่องรับข้อมูลของแอปพลิเคชันที่ไม่ได้ตรวจสอบอย่างเหมาะสม"
        },
        "explanation": {
          "en": "Parameterized queries (prepared statements) and strict input validation prevent user input from altering backend SQL query logic.",
          "th": "การใช้ Parameterized Queries และการตรวจสอบข้อมูลนำเข้าอย่างเข้มงวดช่วยป้องกันไม่ให้ข้อความผู้ใช้กลายเป็นคำสั่งฐานข้อมูล"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Application threats: SQLi",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-062-term-xss",
        "targetId": "MATCH-CC26-062-target-xss",
        "term": {
          "en": "Cross-Site Scripting (XSS)",
          "th": "การฝังสคริปต์ข้ามไซต์ (Cross-Site Scripting)"
        },
        "description": {
          "en": "Injects malicious scripts into web pages that execute inside victims' browsers.",
          "th": "ฝังสคริปต์อันตรายลงในหน้าเว็บเพื่อให้ทำงานภายในเบราว์เซอร์ของผู้ใช้งาน"
        },
        "explanation": {
          "en": "XSS can steal session cookies or perform unauthorized actions as the logged-in user; output encoding and Content Security Policy (CSP) mitigate it.",
          "th": "XSS อาจขโมยคุกกี้เซสชันหรือสั่งงานในนามผู้ใช้ ป้องกันด้วยการเข้ารหัสผลลัพธ์ (Output Encoding) และกำหนด Content Security Policy"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Application threats: XSS",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-062-term-shift-left",
        "targetId": "MATCH-CC26-062-target-shift-left",
        "term": {
          "en": "Shift-Left Security",
          "th": "การดึงความปลอดภัยมาไว้ช่วงต้น (Shift-Left Security)"
        },
        "description": {
          "en": "Integrates security testing and threat modeling early in software development.",
          "th": "ผสานการทดสอบความปลอดภัยและการวิเคราะห์ภัยคุกคามตั้งแต่ช่วงต้นของการพัฒนาซอฟต์แวร์"
        },
        "explanation": {
          "en": "Catching design and coding flaws during planning or coding via threat modeling and SAST is significantly cheaper and safer than fixing them after release.",
          "th": "การพบช่องโหว่ตั้งแต่ขั้นออกแบบหรือเขียนโค้ดด้วย Threat Modeling และ SAST ประหยัดเวลาและปลอดภัยกว่าการตามแก้หลังปล่อยระบบจริง"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Secure SDLC",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-062-term-devsecops",
        "targetId": "MATCH-CC26-062-target-devsecops",
        "term": {
          "en": "DevSecOps",
          "th": "แนวทางพัฒนาและปฏิบัติการพร้อมความปลอดภัย (DevSecOps)"
        },
        "description": {
          "en": "Embeds automated security controls throughout continuous development and operations pipelines.",
          "th": "ฝังมาตรการและการตรวจสอบความปลอดภัยอัตโนมัติลงในทุกขั้นตอนของสายงานพัฒนาและปฏิบัติการ"
        },
        "explanation": {
          "en": "DevSecOps automates SAST, dependency scanning, and configuration checks inside CI/CD pipelines so security scales with rapid software delivery.",
          "th": "DevSecOps ทำให้การตรวจโค้ด ช่องโหว่ไลบรารี และการตั้งค่าทำงานอัตโนมัติใน CI/CD เพื่อให้ความปลอดภัยก้าวทันความเร็วในการพัฒนา"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud-native security",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-062-term-change-request",
        "targetId": "MATCH-CC26-062-target-change-request",
        "term": {
          "en": "Request for Change (RFC)",
          "th": "คำขอเปลี่ยนแปลงระบบ (Request for Change)"
        },
        "description": {
          "en": "Formally documents proposed system modifications, rationale, risk, and rollback plans.",
          "th": "บันทึกข้อเสนอการปรับแก้ระบบ เหตุผล ผลกระทบความเสี่ยง และแผนย้อนกลับอย่างเป็นทางการ"
        },
        "explanation": {
          "en": "Submitting an RFC initiates controlled change management so reviewers can assess security impact before approving production work.",
          "th": "การยื่น RFC เป็นจุดเริ่มต้นของการควบคุมการเปลี่ยนแปลงเพื่อให้ผู้เกี่ยวข้องประเมินความเสี่ยงก่อนอนุมัติแก้ไขระบบจริง"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Change management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-063",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-063-term-canon-1",
        "targetId": "MATCH-CC26-063-target-canon-1",
        "term": {
          "en": "Canon I: Protect Society",
          "th": "จรรยาบรรณข้อ 1: ปกป้องสังคมและสาธารณประโยชน์"
        },
        "description": {
          "en": "Prioritizes public safety, the common good, and critical infrastructure protection.",
          "th": "ยึดความปลอดภัยของสังคม สาธารณประโยชน์ และโครงสร้างพื้นฐานสำคัญเป็นลำดับแรก"
        },
        "explanation": {
          "en": "Canon I holds the highest priority in the ISC2 Code of Ethics whenever ethical duties appear to conflict—public safety outweighs employer convenience.",
          "th": "จรรยาบรรณข้อ 1 มีความสำคัญสูงสุดเหนือข้ออื่นเมื่อเกิดความขัดแย้ง โดยความปลอดภัยของสาธารณะต้องมาก่อนประโยชน์ส่วนบุคคลหรือองค์กร"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "ISC2 Ethics: Canon I",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-063-term-canon-2",
        "targetId": "MATCH-CC26-063-target-canon-2",
        "term": {
          "en": "Canon II: Act Honorably",
          "th": "จรรยาบรรณข้อ 2: ประพฤติอย่างซื่อสัตย์สุจริตและเป็นธรรม"
        },
        "description": {
          "en": "Requires honest, responsible, and lawful conduct in all professional activities.",
          "th": "กำหนดให้ปฏิบัติหน้าที่ด้วยความซื่อสัตย์ ยุติธรรม รับผิดชอบ และถูกต้องตามกฎหมาย"
        },
        "explanation": {
          "en": "Acting honorably includes avoiding conflicts of interest, never fabricating audit results, and reporting security flaws truthfully.",
          "th": "การประพฤติสุจริตรวมถึงการหลีกเลี่ยงผลประโยชน์ทับซ้อน ไม่ปลอมแปลงผลตรวจ และรายงานข้อเท็จจริงอย่างตรงไปตรงมา"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "ISC2 Ethics: Canon II",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-063-term-canon-3",
        "targetId": "MATCH-CC26-063-target-canon-3",
        "term": {
          "en": "Canon III: Provide Diligent Service",
          "th": "จรรยาบรรณข้อ 3: ให้บริการอย่างรอบคอบและเชี่ยวชาญ"
        },
        "description": {
          "en": "Commits practitioners to deliver competent, conscientious work to principals and employers.",
          "th": "มุ่งมั่นให้บริการแก่ผู้ว่าจ้างและองค์กรด้วยความเอาใจใส่ รอบคอบ และตามขีดความสามารถ"
        },
        "explanation": {
          "en": "Providing diligent service means maintaining competence, working within one's expertise, and keeping employers accurately informed about security risks.",
          "th": "การบริการอย่างรอบคอบหมายถึงการทำงานตามมาตรฐานวิชาชีพ ไม่รับงานเกินความรู้ความสามารถ และสื่อสารความเสี่ยงอย่างชัดเจน"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "ISC2 Ethics: Canon III",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-063-term-canon-4",
        "targetId": "MATCH-CC26-063-target-canon-4",
        "term": {
          "en": "Canon IV: Advance the Profession",
          "th": "จรรยาบรรณข้อ 4: ส่งเสริมและปกป้องวิชาชีพ"
        },
        "description": {
          "en": "Supports continuous learning, mentorship, and upholding the cybersecurity profession's integrity.",
          "th": "สนับสนุนการเรียนรู้ต่อเนื่อง การถ่ายทอดความรู้ และการรักษาเกียรติภูมิของวิชาชีพไซเบอร์"
        },
        "explanation": {
          "en": "Practitioners fulfill Canon IV by sharing defensive knowledge responsibly, mentoring newcomers, and maintaining continuing professional education.",
          "th": "ผู้ประกอบวิชาชีพปฏิบัติตามข้อนี้ด้วยการพัฒนาความรู้ต่อเนื่อง ช่วยเหลือเพื่อนร่วมอาชีพ และแบ่งปันแนวทางป้องกันอย่างรับผิดชอบ"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "ISC2 Ethics: Canon IV",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-063-term-ethics-complaint",
        "targetId": "MATCH-CC26-063-target-ethics-complaint",
        "term": {
          "en": "Ethics Peer Review Process",
          "th": "กระบวนการพิจารณาข้อร้องเรียนจรรยาบรรณ"
        },
        "description": {
          "en": "Investigates reported violations of mandatory professional canons and applies sanctions.",
          "th": "ตรวจสอบข้อร้องเรียนการละเมิดจรรยาบรรณวิชาชีพและพิจารณามาตรการลงโทษตามระเบียบ"
        },
        "explanation": {
          "en": "Certification holders are bound by the ISC2 Code of Ethics as a condition of certification; substantiated violations can result in revocation.",
          "th": "ผู้ถือใบรับรองต้องปฏิบัติตามจรรยาบรรณเป็นเงื่อนไขสำคัญ หากพิสูจน์ได้ว่าละเมิดอาจนำไปสู่การเพิกถอนใบรับรอง"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "Professional accountability",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Remember the four ISC2 Code of Ethics Canons in priority order: 1) Protect society, 2) Act honorably, 3) Provide diligent service, 4) Advance the profession.",
      "th": "จำลำดับหลักจรรยาบรรณ ISC2 ทั้ง 4 ข้อ: 1) ปกป้องสังคม, 2) ประพฤติสุจริต, 3) บริการอย่างรอบคอบ, 4) พัฒนาวิชาชีพ"
    }
  },
  {
    "id": "MATCH-CC26-064",
    "difficulty": "easy-medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.3",
      "2.4",
      "3.2",
      "4.1",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-064-term-governance-oversight",
        "targetId": "MATCH-CC26-064-target-governance-oversight",
        "term": {
          "en": "Board Security Oversight",
          "th": "การกำกับดูแลความปลอดภัยระดับคณะกรรมการ"
        },
        "description": {
          "en": "Reviews enterprise cyber risk posture and approves strategic security funding.",
          "th": "ทบทวนภาพรวมความเสี่ยงไซเบอร์ระดับองค์กรและอนุมัติงบประมาณด้านความปลอดภัยเชิงกลยุทธ์"
        },
        "explanation": {
          "en": "Senior leadership and boards do not configure firewalls directly; they set risk appetite, demand clear accountability, and ensure adequate security resources.",
          "th": "คณะกรรมการไม่ได้ลงมือตั้งค่าอุปกรณ์เอง แต่ทำหน้าที่กำหนดทิศทางความเสี่ยง กำกับความรับผิดชอบ และจัดสรรทรัพยากรอย่างเหมาะสม"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Security governance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-064-term-metric-normalization",
        "targetId": "MATCH-CC26-064-target-metric-normalization",
        "term": {
          "en": "Rate Normalization",
          "th": "การปรับฐานอัตราเพื่อเปรียบเทียบ (Rate Normalization)"
        },
        "description": {
          "en": "Divides raw counts by population size to compare groups of different sizes.",
          "th": "หารจำนวนดิบด้วยขนาดกลุ่มประชากรเพื่อให้เปรียบเทียบทีมหรือสาขาที่มีขนาดต่างกันได้อย่างเป็นธรรม"
        },
        "explanation": {
          "en": "Comparing 20 unpatched hosts out of 100 (20%) against 30 out of 300 (10%) requires normalized rates rather than misleading raw totals.",
          "th": "การเทียบเครื่องไม่แพตช์ 20 จาก 100 (20%) กับ 30 จาก 300 (10%) ต้องใช้ร้อยละแทนยอดดิบเพื่อไม่ให้ตีความคลาดเคลื่อน"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Metric consistency",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-064-term-rule-based-ac",
        "targetId": "MATCH-CC26-064-target-rule-based-ac",
        "term": {
          "en": "Rule-Based Access Control",
          "th": "การควบคุมการเข้าถึงตามกฎเกณฑ์ (Rule-Based AC)"
        },
        "description": {
          "en": "Applies explicit system-defined allow or deny conditions such as time or IP.",
          "th": "บังคับใช้เงื่อนไขอนุญาตหรือปฏิเสธที่ระบบกำหนดไว้ชัดเจน เช่น ช่วงเวลาหรือช่วงไอพี"
        },
        "explanation": {
          "en": "Rule-based controls automatically evaluate fixed rules—such as blocking VPN logins outside approved regions—without depending solely on user job titles.",
          "th": "การควบคุมตามกฎประเมินเงื่อนไขที่กำหนดไว้ล่วงหน้าโดยอัตโนมัติ เช่น บล็อกการเข้าถึงนอกช่วงเวลาหรือนอกภูมิภาคที่อนุญาต"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access control models",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-064-term-ics-scada",
        "targetId": "MATCH-CC26-064-target-ics-scada",
        "term": {
          "en": "Industrial Control System (ICS)",
          "th": "ระบบควบคุมอุตสาหกรรม (ICS / SCADA)"
        },
        "description": {
          "en": "Monitors and controls physical operational equipment such as power grids or factories.",
          "th": "เฝ้าระวังและควบคุมเครื่องจักรหรือกระบวนการกายภาพ เช่น โรงไฟฟ้าและสายการผลิต"
        },
        "explanation": {
          "en": "In ICS/OT environments, physical safety and continuous availability often take top priority, requiring strict IT/OT network segmentation and careful patch testing.",
          "th": "ในระบบควบคุมอุตสาหกรรม ความปลอดภัยทางกายภาพและความต่อเนื่องเป็นสิ่งสำคัญสูงสุด จึงต้องแยกเครือข่าย IT/OT และทดสอบแพตช์อย่างระมัดระวัง"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "OT/ICS security",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-064-term-vulnerability-scanner",
        "targetId": "MATCH-CC26-064-target-vulnerability-scanner",
        "term": {
          "en": "Credentialed Vulnerability Scan",
          "th": "การสแกนช่องโหว่แบบใช้ข้อมูลรับรอง (Credentialed Scan)"
        },
        "description": {
          "en": "Authenticates into target hosts to inspect installed patches and local settings accurately.",
          "th": "ล็อกอินเข้าสู่เครื่องเป้าหมายเพื่อตรวจสอบแพตช์ที่ติดตั้งและการตั้งค่าภายในได้อย่างแม่นยำ"
        },
        "explanation": {
          "en": "Credentialed scans reveal missing OS patches and insecure local configurations that unauthenticated network scans cannot see from the outside, with fewer false positives.",
          "th": "การสแกนแบบใช้สิทธิ์เข้าถึงช่วยให้เห็นแพตช์ที่ขาดและการตั้งค่าภายในที่การสแกนจากภายนอกมองไม่เห็น พร้อมลดผลบวกลวง"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Vulnerability scanning",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-065",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      3
    ],
    "objectives": [
      "1.4",
      "2.3",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-065-term-bec",
        "targetId": "MATCH-CC26-065-target-bec",
        "term": {
          "en": "Business Email Compromise (BEC)",
          "th": "การปลอมแปลงอีเมลธุรกิจเพื่อหลอกโอนเงิน (BEC)"
        },
        "description": {
          "en": "Impersonates executives or vendors via email to trick staff into fraudulent wire transfers.",
          "th": "แอบอ้างเป็นผู้บริหารหรือคู่ค้าทางอีเมลเพื่อหลอกให้พนักงานโอนเงินไปยังบัญชีมิจฉาชีพ"
        },
        "explanation": {
          "en": "BEC relies on social engineering and urgency rather than malware attachments; out-of-band phone verification and dual payment approval are key defenses.",
          "th": "BEC มักไม่แนบมัลแวร์แต่อาศัยความน่าเชื่อถือและความเร่งด่วน การยืนยันผ่านช่องทางอิสระและการอนุมัติสองคนคือเกราะป้องกันหลัก"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering: BEC",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-065-term-dual-control",
        "targetId": "MATCH-CC26-065-target-dual-control",
        "term": {
          "en": "Dual Control",
          "th": "การควบคุมโดยผู้ปฏิบัติงานสองคนพร้อมกัน (Dual Control)"
        },
        "description": {
          "en": "Requires two authorized individuals acting together to execute a high-risk operation.",
          "th": "กำหนดให้ผู้มีสิทธิ์สองคนต้องดำเนินการร่วมกันพร้อมกันจึงจะทำคำสั่งเสี่ยงสูงสำเร็จได้"
        },
        "explanation": {
          "en": "Also called two-person integrity, dual control protects vault openings, cryptographic key ceremonies, and high-value wire releases against unilateral abuse.",
          "th": "Dual Control ช่วยปกป้องขั้นตอนวิกฤต เช่น การเปิดคลังกุญแจหรือการอนุมัติโอนเงินก้อนใหญ่ ไม่ให้คนเดียวสั่งการได้โดยลำพัง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access controls: Dual Control",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-065-term-job-rotation",
        "targetId": "MATCH-CC26-065-target-job-rotation",
        "term": {
          "en": "Job Rotation",
          "th": "การหมุนเวียนหน้าที่งาน (Job Rotation)"
        },
        "description": {
          "en": "Periodically reassigns employees across duties to detect hidden fraud and reduce single-person dependency.",
          "th": "สลับสับเปลี่ยนหน้าที่ของพนักงานตามรอบเวลาเพื่อช่วยตรวจพบการทุจริตและลดการพึ่งพาคนเดียว"
        },
        "explanation": {
          "en": "Rotating duties exposes concealed errors or unauthorized schemes when a fresh colleague steps into the role, while also strengthening operational continuity.",
          "th": "การหมุนเวียนงานช่วยเปิดโปงความผิดปกติที่อาจถูกซ่อนไว้เมื่อมีผู้อื่นมารับช่วงต่อ และยังช่วยให้มีผู้ทำงานแทนกันได้"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Administrative controls",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-065-term-mandatory-vacation",
        "targetId": "MATCH-CC26-065-target-mandatory-vacation",
        "term": {
          "en": "Mandatory Vacation",
          "th": "การบังคับลาพักร้อนต่อเนื่อง (Mandatory Vacation)"
        },
        "description": {
          "en": "Requires employees in sensitive roles to take uninterrupted leave while others cover tasks.",
          "th": "กำหนดให้พนักงานในตำแหน่งอ่อนไหวต้องหยุดพักร้อนต่อเนื่องโดยให้ผู้อื่นปฏิบัติหน้าที่แทน"
        },
        "explanation": {
          "en": "Mandatory vacation prevents an insider from staying present continuously to hide ongoing fraud and allows independent review of their accounts and records.",
          "th": "การบังคับลาพักร้อนพร้อมให้ผู้อื่นดูแลงานแทนช่วยตรวจพบพฤติกรรมทุจริตที่ผู้กระทำต้องคอยเฝ้าปกปิดอยู่ตลอดเวลา"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Administrative controls",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-065-term-out-of-band",
        "targetId": "MATCH-CC26-065-target-out-of-band",
        "term": {
          "en": "Out-of-Band Verification",
          "th": "การยืนยันผ่านช่องทางอิสระแยกต่างหาก (Out-of-Band)"
        },
        "description": {
          "en": "Confirms a sensitive request using a separate, independently trusted communication channel.",
          "th": "ยืนยันความถูกต้องของคำขอสำคัญผ่านช่องทางสื่อสารอื่นที่แยกอิสระและเชื่อถือได้"
        },
        "explanation": {
          "en": "Calling a supplier on their previously verified directory phone number—never the number inside a suspicious email—defeats spoofed bank-change requests.",
          "th": "การโทรหาคู่ค้าด้วยเบอร์เดิมที่บันทึกไว้อย่างเป็นทางการแทนเบอร์ในอีเมลน่าสงสัย ช่วยสกัดการหลอกเปลี่ยนบัญชีรับเงินได้ผลดี"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Fraud verification",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-066",
    "difficulty": "easy",
    "domainScope": "cross-domain",
    "domains": [
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "2.3",
      "3.2",
      "4.1",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-066-term-full-disk-encryption",
        "targetId": "MATCH-CC26-066-target-full-disk-encryption",
        "term": {
          "en": "Full-Disk Encryption (FDE)",
          "th": "การเข้ารหัสดิสก์ทั้งลูก (Full-Disk Encryption)"
        },
        "description": {
          "en": "Encrypts an entire storage drive to protect data if a laptop is stolen.",
          "th": "เข้ารหัสข้อมูลทั้งหมดบนไดรฟ์จัดเก็บเพื่อปกป้องข้อมูลหากโน้ตบุ๊กถูกขโมยหรือสูญหาย"
        },
        "explanation": {
          "en": "FDE protects data at rest when a powered-off device is lost or stolen, though it does not protect files once an authorized user logs in and unlocks the disk.",
          "th": "FDE ปกป้องข้อมูลขณะจัดเก็บเมื่อเครื่องหายหรือถูกขโมยในสภาพปิดเครื่อง แต่ไม่ได้ป้องกันการเข้าถึงหลังจากผู้ใช้ล็อกอินปลดล็อกดิสก์แล้ว"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Data at rest: FDE",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-066-term-https",
        "targetId": "MATCH-CC26-066-target-https",
        "term": {
          "en": "HTTPS",
          "th": "โปรโตคอลเว็บเข้ารหัส HTTPS"
        },
        "description": {
          "en": "Secures HTTP web communications by encapsulating traffic inside a TLS encrypted session.",
          "th": "ปกป้องการรับส่งข้อมูลเว็บ HTTP ด้วยการห่อหุ้มทราฟฟิกไว้ภายในเซสชันเข้ารหัส TLS"
        },
        "explanation": {
          "en": "HTTPS authenticates the web server via digital certificates and prevents eavesdropping or tampering across public Wi-Fi and internet links.",
          "th": "HTTPS ยืนยันตัวตนของเว็บเซิร์ฟเวอร์ด้วยใบรับรองดิจิทัลและป้องกันการดักฟังหรือแก้ไขข้อมูลระหว่างทางผ่านอินเทอร์เน็ต"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Secure web protocols",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-066-term-phishing",
        "targetId": "MATCH-CC26-066-target-phishing",
        "term": {
          "en": "Generic Phishing",
          "th": "ฟิชชิงแบบหว่านทั่วไป (Generic Phishing)"
        },
        "description": {
          "en": "Sends broad, untargeted deceptive messages to large groups hoping some recipients comply.",
          "th": "ส่งข้อความหลอกลวงแบบกว้างไม่เจาะจงไปยังคนจำนวนมากเพื่อหวังให้มีผู้หลงเชื่อ"
        },
        "explanation": {
          "en": "Generic phishing casts a wide net using common lures like fake password resets, contrasting with spear phishing (tailored to a person) and whaling (senior executives).",
          "th": "ฟิชชิงทั่วไปส่งเป็นวงกว้างด้วยข้อความมาตรฐาน ต่างจาก Spear Phishing ที่ปรับเฉพาะบุคคล และ Whaling ที่มุ่งผู้บริหารระดับสูง"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Social engineering: Phishing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-066-term-biometric-far",
        "targetId": "MATCH-CC26-066-target-biometric-far",
        "term": {
          "en": "False Acceptance Rate (FAR)",
          "th": "อัตราการยอมรับผิดพลาด (False Acceptance Rate)"
        },
        "description": {
          "en": "Measures how often a biometric system wrongly grants access to an unauthorized person.",
          "th": "วัดความถี่ที่ระบบชีวมิติอนุญาตให้ผู้ที่ไม่มีสิทธิ์ผ่านการยืนยันตัวตนเข้าไปโดยผิดพลาด"
        },
        "explanation": {
          "en": "A high FAR represents a direct security failure (impostors get in), whereas False Rejection Rate (FRR) measures usability friction against legitimate users.",
          "th": "ค่า FAR สูงถือเป็นจุดอ่อนด้านความปลอดภัยโดยตรงเพราะปล่อยให้ผู้แอบอ้างผ่านได้ ต่างจาก FRR ที่เป็นการปฏิเสธผู้ใช้ตัวจริงโดยผิดพลาด"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Biometric accuracy",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-066-term-biometric-frr",
        "targetId": "MATCH-CC26-066-target-biometric-frr",
        "term": {
          "en": "False Rejection Rate (FRR)",
          "th": "อัตราการปฏิเสธผิดพลาด (False Rejection Rate)"
        },
        "description": {
          "en": "Measures how often a biometric system wrongly denies access to a legitimate user.",
          "th": "วัดความถี่ที่ระบบชีวมิติปฏิเสธการเข้าถึงของผู้ใช้ที่มีสิทธิ์ตัวจริงโดยผิดพลาด"
        },
        "explanation": {
          "en": "Tuning biometric sensitivity too strictly lowers FAR but raises FRR; the Crossover Error Rate (CER) marks where FAR and FRR are equal.",
          "th": "การตั้งความเข้มงวดสูงเกินไปช่วยลด FAR แต่อาจเพิ่ม FRR ทำให้ผู้ใช้จริงเข้าใช้งานลำบาก โดยมีจุดสมดุลที่เรียกว่า Crossover Error Rate"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Biometric accuracy",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ]
  },
  {
    "id": "MATCH-CC26-067",
    "difficulty": "hard",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.3",
      "2.4",
      "3.2",
      "4.1",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-067-term-compliance-vs-security",
        "targetId": "MATCH-CC26-067-target-compliance-vs-security",
        "term": {
          "en": "Audit Scope Gap",
          "th": "ช่องว่างนอกขอบเขตการตรวจสอบ (Audit Scope Gap)"
        },
        "description": {
          "en": "A real threat outside an audit boundary that still requires formal risk treatment.",
          "th": "ภัยคุกคามจริงที่อยู่นอกขอบเขตการตรวจตามข้อกำหนดแต่ยังต้องประเมินและจัดการความเสี่ยง"
        },
        "explanation": {
          "en": "Passing a compliance audit verifies only controls within the audit scope; organizations must still assess and treat newly discovered threats through risk management.",
          "th": "การผ่านการตรวจ Compliance ยืนยันเฉพาะรายการในขอบเขตตรวจเท่านั้น องค์กรจึงต้องนำภัยที่พบนอกขอบเขตเข้าสู่กระบวนการบริหารความเสี่ยงเสมอ"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Compliance vs. Security",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-067-term-scope-consistency",
        "targetId": "MATCH-CC26-067-target-scope-consistency",
        "term": {
          "en": "Population Consistency",
          "th": "ความสอดคล้องของกลุ่มประชากรที่วัด (Population Consistency)"
        },
        "description": {
          "en": "Ensures comparable scope and denominators before claiming security metrics improved or worsened.",
          "th": "ทำให้ขอบเขตและตัวหารตรงกันก่อนสรุปว่าตัวชี้วัดความปลอดภัยดีขึ้นหรือแย่ลง"
        },
        "explanation": {
          "en": "If a patch report excludes offline laptops or suddenly adds 500 newly discovered hosts, analysts must recalculate on a consistent baseline before drawing conclusions.",
          "th": "หากรายงานแพตช์ตัดเครื่องออฟไลน์ออกหรือเพิ่งเพิ่มเครื่องที่ค้นพบใหม่ 500 เครื่อง ต้องคำนวณเทียบฐานเดียวกันก่อนสรุปแนวโน้ม"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "Metric integrity",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-067-term-rbac-vs-abac-context",
        "targetId": "MATCH-CC26-067-target-rbac-vs-abac-context",
        "term": {
          "en": "Contextual Access Policy",
          "th": "นโยบายเข้าถึงตามบริบท (Contextual Access Policy)"
        },
        "description": {
          "en": "Restricts resource access dynamically using device posture, location, and session risk.",
          "th": "จำกัดการเข้าถึงทรัพยากรแบบไดนามิกโดยพิจารณาความพร้อมอุปกรณ์ ตำแหน่ง และความเสี่ยงเซสชัน"
        },
        "explanation": {
          "en": "Contextual policies go beyond static role membership so even an authorized manager is blocked if connecting from a compromised or non-compliant device.",
          "th": "นโยบายตามบริบทตรวจสอบมากกว่าบทบาทคงที่ ทำให้แม้ผู้บริหารมีสิทธิ์ตามตำแหน่งก็ยังถูกบล็อกได้หากใช้อุปกรณ์ที่เสี่ยงหรือไม่ผ่านเกณฑ์"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Context-aware IAM",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-067-term-split-tunnel-vpn",
        "targetId": "MATCH-CC26-067-target-split-tunnel-vpn",
        "term": {
          "en": "Split-Tunnel VPN",
          "th": "การตั้งค่า VPN แบบแยกเส้นทาง (Split-Tunnel VPN)"
        },
        "description": {
          "en": "Routes corporate traffic through an encrypted VPN while sending internet traffic directly.",
          "th": "ส่งเฉพาะทราฟฟิกองค์กรผ่านอุโมงค์ VPN เข้ารหัส แต่ปล่อยทราฟฟิกอินเทอร์เน็ตออกโดยตรง"
        },
        "explanation": {
          "en": "Split tunneling saves corporate bandwidth, but direct internet traffic bypasses enterprise firewall and DLP inspection unless endpoint controls compensate.",
          "th": "Split-Tunnel ช่วยประหยัดแบนด์วิดท์องค์กร แต่ทราฟฟิกที่ออกอินเทอร์เน็ตโดยตรงจะข้ามไฟร์วอลล์และ DLP ขององค์กร จึงต้องมีมาตรการบนเครื่องลูกข่ายเสริม"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "VPN architecture trade-offs",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-067-term-order-of-volatility",
        "targetId": "MATCH-CC26-067-target-order-of-volatility",
        "term": {
          "en": "Order of Volatility",
          "th": "ลำดับความเสื่อมสลายของหลักฐานดิจิทัล (Order of Volatility)"
        },
        "description": {
          "en": "Prioritizes collecting fragile evidence such as RAM before persistent disk storage.",
          "th": "จัดลำดับเก็บพยานหลักฐานที่สูญหายง่ายเช่นหน่วยความจำ RAM ก่อนข้อมูลถาวรบนดิสก์"
        },
        "explanation": {
          "en": "Powering off a compromised host destroys volatile memory containing running malware and encryption keys; forensic teams capture memory and network state first.",
          "th": "การปิดเครื่องทันทีทำให้หลักฐานใน RAM เช่น มัลแวร์ที่รันอยู่และกุญแจหายไปถาวร ทีมนิติวิทยาศาสตร์จึงต้องเก็บข้อมูลที่สลายตัวเร็วที่สุดก่อน"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Digital forensics: Volatility",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Master subtle exam traps: Compliance does not equal complete security, Scope changes distort metric trends, and Split-tunnel VPN bypasses corporate inspection.",
      "th": "จับกับดักข้อสอบขั้นสูง: ผ่าน Compliance ไม่เท่ากับปลอดภัยครบทุกภัย, ขอบเขตเปลี่ยนทำให้ตัวชี้วัดเพี้ยน และ Split-Tunnel VPN ข้ามการตรวจขององค์กร"
    }
  },
  {
    "id": "MATCH-CC26-068",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-068-term-malware",
        "targetId": "MATCH-CC26-068-target-malware",
        "term": {
          "en": "Malware",
          "th": "มัลแวร์ (Malware)"
        },
        "description": {
          "en": "Software intentionally designed to harm, disrupt, or gain unauthorized access to systems.",
          "th": "ซอฟต์แวร์ที่สร้างขึ้นโดยเจตนาเพื่อทำลาย รบกวน หรือเข้าถึงระบบโดยไม่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "Malware (malicious software) is the umbrella term covering viruses, worms, Trojans, ransomware, spyware, and rootkits designed to compromise confidentiality, integrity, or availability.",
          "th": "Malware (ซอฟต์แวร์ประสงค์ร้าย) เป็นคำรวมของซอฟต์แวร์ที่สร้างขึ้นเพื่อทำอันตรายต่อระบบ เช่น ไวรัส เวิร์ม โทรจัน แรนซัมแวร์ และสปายแวร์"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malicious Software Overview",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-068-term-virus",
        "targetId": "MATCH-CC26-068-target-virus",
        "term": {
          "en": "Virus",
          "th": "ไวรัสคอมพิวเตอร์ (Virus)"
        },
        "description": {
          "en": "Malicious code that attaches to host files and spreads when users execute them.",
          "th": "โค้ดประสงค์ร้ายที่แฝงตัวในไฟล์โฮสต์และแพร่กระจายเมื่อผู้ใช้สั่งรันไฟล์นั้น"
        },
        "explanation": {
          "en": "A computer virus requires a host file or document and typically depends on human interaction—such as opening an infected file—to execute and replicate.",
          "th": "ไวรัสคอมพิวเตอร์ต้องแฝงตัวอยู่ในไฟล์หรือโปรแกรมอื่น และมักต้องอาศัยการเปิดใช้งานจากผู้ใช้เพื่อให้โค้ดทำงานและแพร่กระจายต่อไป"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-068-term-worm",
        "targetId": "MATCH-CC26-068-target-worm",
        "term": {
          "en": "Worm",
          "th": "เวิร์ม (Worm)"
        },
        "description": {
          "en": "Self-replicating malicious program that spreads automatically across networks without user action.",
          "th": "โปรแกรมประสงค์ร้ายที่จำลองตัวเองและแพร่กระจายผ่านเครือข่ายโดยอัตโนมัติโดยไม่ต้องอาศัยผู้ใช้"
        },
        "explanation": {
          "en": "Unlike a virus, a worm is standalone and exploits network vulnerabilities to propagate rapidly across hosts without needing a host file or user click.",
          "th": "ต่างจากไวรัสตรงที่เวิร์มทำงานได้ด้วยตัวเองและอาศัยช่องโหว่เครือข่ายแพร่กระจายไปยังเครื่องอื่นได้อย่างรวดเร็วโดยไม่ต้องให้ผู้ใช้กดเปิดไฟล์"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-068-term-trojan-horse",
        "targetId": "MATCH-CC26-068-target-trojan-horse",
        "term": {
          "en": "Trojan Horse",
          "th": "ม้าโทรจัน (Trojan Horse)"
        },
        "description": {
          "en": "Malicious software disguised as a legitimate application to trick users into running it.",
          "th": "ซอฟต์แวร์ประสงค์ร้ายที่ปลอมตัวเป็นโปรแกรมปกติเพื่อหลอกให้ผู้ใช้ติดตั้งหรือเปิดใช้งาน"
        },
        "explanation": {
          "en": "A Trojan Horse does not self-replicate like a virus or worm; instead, it relies on social deception by posing as useful software while concealing a backdoor or malicious payload.",
          "th": "ม้าโทรจันไม่แพร่กระจายตัวเองแบบไวรัสหรือเวิร์ม แต่หลอกให้ผู้ใช้เชื่อว่าเป็นโปรแกรมปกติเพื่อซ่อนช่องทางลับหรือคำสั่งอันตรายไว้เบื้องหลัง"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-068-term-spyware",
        "targetId": "MATCH-CC26-068-target-spyware",
        "term": {
          "en": "Spyware",
          "th": "สปายแวร์ (Spyware)"
        },
        "description": {
          "en": "Covert software that monitors user activity and collects sensitive data without consent.",
          "th": "ซอฟต์แวร์ที่แอบติดตามการใช้งานและเก็บข้อมูลสำคัญของผู้ใช้โดยไม่ได้รับความยินยอม"
        },
        "explanation": {
          "en": "Spyware operates silently in the background to capture browsing habits, credentials, or personal information and transmit them to an unauthorized third party.",
          "th": "สปายแวร์ทำงานแบบซ่อนเร้นเพื่อดักเก็บพฤติกรรมการใช้งาน รหัสผ่าน หรือข้อมูลส่วนบุคคล แล้วส่งต่อไปยังบุคคลภายนอกโดยไม่ให้ผู้ใช้รู้ตัว"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "A virus needs a host file and user action, a worm spreads on its own over networks, a Trojan disguises itself as useful software, and spyware secretly monitors activity.",
      "th": "Virus ต้องอาศัยไฟล์โฮสต์และการเปิดใช้งาน, Worm แพร่กระจายเองผ่านเครือข่าย, Trojan ปลอมเป็นโปรแกรมปกติ ส่วน Spyware แอบเก็บข้อมูลการใช้งาน"
    }
  },
  {
    "id": "MATCH-CC26-069",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.2",
      "4.2",
      "5.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-069-term-exploit",
        "targetId": "MATCH-CC26-069-target-exploit",
        "term": {
          "en": "Exploit",
          "th": "โค้ดหรือวิธีเจาะช่องโหว่ (Exploit)"
        },
        "description": {
          "en": "Code or technique that takes advantage of a software flaw to compromise a system.",
          "th": "โค้ดหรือเทคนิคที่ใช้ประโยชน์จากข้อบกพร่องของซอฟต์แวร์เพื่อเข้าควบคุมหรือโจมตีระบบ"
        },
        "explanation": {
          "en": "An exploit turns a passive vulnerability into an active compromise; patching removes the underlying flaw so the exploit no longer works.",
          "th": "Exploit คือเครื่องมือหรือวิธีที่นำช่องโหว่มาใช้โจมตีจริง การติดตั้งแพตช์จึงช่วยปิดข้อบกพร่องเพื่อไม่ให้การเจาะช่องโหว่ทำงานได้"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk Terminology",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-069-term-backup-rotation",
        "targetId": "MATCH-CC26-069-target-backup-rotation",
        "term": {
          "en": "Backup Rotation",
          "th": "แผนการหมุนเวียนชุดสำรองข้อมูล (Backup Rotation)"
        },
        "description": {
          "en": "Schedule defining how long backup copies are kept and when media are reused.",
          "th": "ตารางกำหนดระยะเวลาเก็บรักษาชุดสำรองข้อมูลและรอบการนำสื่อเก็บข้อมูลกลับมาใช้ใหม่"
        },
        "explanation": {
          "en": "Schemes like Grandfather-Father-Son (GFS) maintain daily, weekly, and monthly restore points so organizations can recover from delayed-discovery incidents.",
          "th": "แผนหมุนเวียนอย่าง Grandfather-Father-Son (GFS) ช่วยคงจุดกู้คืนรายวัน รายสัปดาห์ และรายเดือน ทำให้กู้ข้อมูลย้อนหลังได้แม้ตรวจพบเหตุการณ์ช้า"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Backup Strategy",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-069-term-audit-trail",
        "targetId": "MATCH-CC26-069-target-audit-trail",
        "term": {
          "en": "Audit Trail",
          "th": "ร่องรอยการตรวจสอบ (Audit Trail)"
        },
        "description": {
          "en": "Chronological record of system activities showing who performed actions and when.",
          "th": "บันทึกเหตุการณ์ในระบบตามลำดับเวลาที่ระบุได้ว่าใครทำอะไรและเกิดขึ้นเมื่อใด"
        },
        "explanation": {
          "en": "Audit trails enforce accountability by providing tamper-resistant logs needed for compliance audits, anomaly detection, and forensic investigations.",
          "th": "ร่องรอยการตรวจสอบช่วยยืนยันความรับผิดชอบของแต่ละบัญชี และเป็นหลักฐานสำคัญสำหรับการตรวจสอบมาตรฐานและการสืบสวนย้อนหลัง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Accountability & Auditing",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-069-term-firewall-rule",
        "targetId": "MATCH-CC26-069-target-firewall-rule",
        "term": {
          "en": "Firewall Rule",
          "th": "กฎไฟร์วอลล์ (Firewall Rule)"
        },
        "description": {
          "en": "Policy statement specifying whether matching network traffic is allowed or blocked.",
          "th": "ข้อกำหนดนโยบายที่ระบุว่าจะอนุญาตหรือปิดกั้นทราฟฟิกเครือข่ายที่ตรงตามเงื่อนไข"
        },
        "explanation": {
          "en": "Firewall rules are typically evaluated top-down until a match occurs, ending with an implicit deny rule to block all unspecified traffic.",
          "th": "กฎไฟร์วอลล์มักถูกประเมินจากบนลงล่างจนกว่าจะพบเงื่อนไขที่ตรงกัน และปิดท้ายด้วยกฎปฏิเสธโดยปริยายเพื่อบล็อกทราฟฟิกที่ไม่ได้รับอนุญาต"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Traffic Filtering",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-069-term-security-patch",
        "targetId": "MATCH-CC26-069-target-security-patch",
        "term": {
          "en": "Security Patch",
          "th": "แพตช์ความปลอดภัย (Security Patch)"
        },
        "description": {
          "en": "Vendor software update released specifically to fix an identified security flaw.",
          "th": "อัปเดตซอฟต์แวร์จากผู้พัฒนาที่ออกเพื่อแก้ไขข้อบกพร่องด้านความปลอดภัยที่ถูกตรวจพบโดยเฉพาะ"
        },
        "explanation": {
          "en": "Timely testing and deployment of security patches closes known vulnerabilities before attackers can weaponize them in the wild.",
          "th": "การทดสอบและติดตั้งแพตช์ความปลอดภัยอย่างเหมาะสมช่วยปิดช่องโหว่ที่ทราบแล้วก่อนที่ผู้โจมตีจะนำไปใช้เจาะระบบ"
        },
        "domain": 5,
        "objective": "5.4",
        "topic": "Patch Management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Each domain contributes a building block: Exploits target weaknesses (D1), Backup Rotation protects recovery history (D2), Audit Trails record actions (D3), Firewall Rules filter traffic (D4), and Security Patches fix flaws (D5).",
      "th": "ทุกโดเมนทำงานร่วมกัน: Exploit ใช้เจาะช่องโหว่ (D1), Backup Rotation จัดรอบสำรองข้อมูล (D2), Audit Trail บันทึกการใช้งาน (D3), Firewall Rule กรองทราฟฟิก (D4) และ Security Patch อุดช่องโหว่ (D5)"
    }
  },
  {
    "id": "MATCH-CC26-070",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      3,
      4
    ],
    "objectives": [
      "3.2",
      "4.1",
      "4.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-070-term-totp",
        "targetId": "MATCH-CC26-070-target-totp",
        "term": {
          "en": "Time-Based One-Time Password (TOTP)",
          "th": "รหัสผ่านใช้ครั้งเดียวตามเวลา (TOTP)"
        },
        "description": {
          "en": "Short-lived numeric login code generated from a shared secret and current clock time.",
          "th": "รหัสตัวเลขแบบอายุสั้นที่ใช้เข้าสู่ระบบซึ่งสร้างจากคีย์ลับร่วมกับเวลาปัจจุบัน"
        },
        "explanation": {
          "en": "Authenticator apps generate 6-digit codes every 30 seconds using a synchronized clock and shared seed, offering stronger protection than SMS-based codes.",
          "th": "แอปยืนยันตัวตนสร้างรหัส 6 หลักเปลี่ยนทุก 30 วินาทีจากคีย์ลับและเวลาปัจจุบัน จึงปลอดภัยกว่าการส่งรหัสผ่านทาง SMS ที่เสี่ยงถูกสลับซิม"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "MFA Methods",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-070-term-hardware-security-key",
        "targetId": "MATCH-CC26-070-target-hardware-security-key",
        "term": {
          "en": "Hardware Security Key",
          "th": "กุญแจความปลอดภัยแบบฮาร์ดแวร์ (Hardware Security Key)"
        },
        "description": {
          "en": "Physical USB or NFC device that performs cryptographic authentication during login.",
          "th": "อุปกรณ์ USB หรือ NFC แบบพกพาที่ใช้การเข้ารหัสเพื่อยืนยันตัวตนระหว่างการเข้าสู่ระบบ"
        },
        "explanation": {
          "en": "Hardware security keys bind authentication to the legitimate website domain using public-key cryptography, effectively neutralizing phishing proxy attacks.",
          "th": "กุญแจความปลอดภัยแบบฮาร์ดแวร์ผูกการยืนยันตัวตนเข้ากับโดเมนของเว็บไซต์จริงด้วยการเข้ารหัสแบบอสมมาตร จึงป้องกันการฟิชชิ่งดักรหัสผ่านได้อย่างมีประสิทธิภาพ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Phishing-Resistant MFA",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-070-term-captive-portal",
        "targetId": "MATCH-CC26-070-target-captive-portal",
        "term": {
          "en": "Captive Portal",
          "th": "หน้าเว็บลงทะเบียนเข้าใช้งานเครือข่าย (Captive Portal)"
        },
        "description": {
          "en": "Web page that intercepts guest Wi-Fi users to require login or policy acceptance.",
          "th": "หน้าเว็บที่ดักผู้ใช้ Wi-Fi สาธารณะเพื่อให้เข้าสู่ระบบหรือยอมรับเงื่อนไขก่อนออกอินเทอร์เน็ต"
        },
        "explanation": {
          "en": "Captive portals are widely used in hotels, airports, and guest networks to display acceptable use terms or collect guest credentials before granting network access.",
          "th": "หน้าลงทะเบียนเครือข่ายมักใช้ในโรงแรมหรือเครือข่ายแขก เพื่อให้ผู้ใช้งานกดยอมรับนโยบายหรือยืนยันตัวตนก่อนได้รับสิทธิ์เชื่อมต่ออินเทอร์เน็ต"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Wireless Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-070-term-rogue-ap",
        "targetId": "MATCH-CC26-070-target-rogue-ap",
        "term": {
          "en": "Rogue Access Point",
          "th": "จุดเชื่อมต่อไร้สายที่ไม่ได้รับอนุญาต (Rogue Access Point)"
        },
        "description": {
          "en": "Unauthorized wireless transmitter connected to a corporate network without approval.",
          "th": "อุปกรณ์กระจายสัญญาณไร้สายที่ถูกนำมาเสียบเข้าเครือข่ายองค์กรโดยไม่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "Even a well-meaning employee plugging a personal router into an office jack creates a rogue AP that bypasses corporate wireless security controls.",
          "th": "แม้พนักงานจะแอบนำเราเตอร์ส่วนตัวมาเสียบเพื่อใช้งานเอง ก็ถือเป็น Rogue AP ที่เปิดช่องโหว่ให้ข้ามผ่านมาตรการรักษาความปลอดภัยไร้สายขององค์กรได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Wireless Threats",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-070-term-evil-twin",
        "targetId": "MATCH-CC26-070-target-evil-twin",
        "term": {
          "en": "Evil Twin Attack",
          "th": "การโจมตีแบบจุดเชื่อมต่อปลอม (Evil Twin Attack)"
        },
        "description": {
          "en": "Fraudulent Wi-Fi hotspot mimicking a legitimate network name to intercept user traffic.",
          "th": "ฮอตสปอต Wi-Fi ปลอมที่ตั้งชื่อเลียนแบบเครือข่ายจริงเพื่อหลอกให้ผู้ใช้เชื่อมต่อและดักข้อมูล"
        },
        "explanation": {
          "en": "Attackers broadcast a stronger signal with the same SSID as a trusted public or office Wi-Fi network, capturing credentials or performing man-in-the-middle interception.",
          "th": "ผู้โจมตีจะปล่อยสัญญาณแรงกว่าโดยตั้งชื่อ SSID เหมือนเครือข่ายที่เชื่อถือได้ เพื่อหลอกให้อุปกรณ์เชื่อมต่อเข้ามาและดักเก็บข้อมูลรับรองหรือทราฟฟิก"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Wireless Threats",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "A Rogue AP is an unauthorized wireless point plugged into your network, whereas an Evil Twin impersonates a legitimate Wi-Fi SSID to intercept victims' traffic.",
      "th": "Rogue AP คือจุดกระจายสัญญาณเถื่อนที่แอบเสียบในเครือข่ายองค์กร ส่วน Evil Twin คือการปลอมชื่อ Wi-Fi ให้เหมือนของจริงเพื่อหลอกดักข้อมูล"
    }
  },
  {
    "id": "MATCH-CC26-071",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-071-term-perimeter-fence",
        "targetId": "MATCH-CC26-071-target-perimeter-fence",
        "term": {
          "en": "Perimeter Fence",
          "th": "รั้วรอบพื้นที่ (Perimeter Fence)"
        },
        "description": {
          "en": "Physical barrier surrounding a property to deter trespassers and channel entry.",
          "th": "สิ่งกีดขวางทางกายภาพรอบพื้นที่เพื่อป้องปรามผู้บุกรุกและบังคับให้เข้าออกตามจุดที่กำหนด"
        },
        "explanation": {
          "en": "A perimeter fence defines property boundaries, deters casual trespassers, and funnels personnel and vehicles toward controlled gates.",
          "th": "รั้วรอบพื้นที่ช่วยกำหนดขอบเขต ป้องปรามผู้ไม่หวังดี และบังคับให้บุคคลและยานพาหนะต้องผ่านจุดตรวจที่กำหนด"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Perimeter Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-071-term-security-lighting",
        "targetId": "MATCH-CC26-071-target-security-lighting",
        "term": {
          "en": "Security Lighting",
          "th": "แสงสว่างเพื่อความปลอดภัย (Security Lighting)"
        },
        "description": {
          "en": "Illumination around buildings and entryways that discourages intrusion and improves visibility.",
          "th": "การติดตั้งไฟส่องสว่างรอบอาคารและทางเข้าเพื่อป้องปรามการบุกรุกและเพิ่มทัศนวิสัยในการตรวจตรา"
        },
        "explanation": {
          "en": "Security lighting acts as a deterrent control and enhances the effectiveness of security guards and CCTV cameras during dark hours.",
          "th": "แสงสว่างเพื่อความปลอดภัยทำหน้าที่ป้องปรามผู้บุกรุก และช่วยให้เจ้าหน้าที่และกล้องวงจรปิดมองเห็นความผิดปกติในเวลากลางคืนได้ชัดเจนขึ้น"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Deterrent Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-071-term-motion-detector",
        "targetId": "MATCH-CC26-071-target-motion-detector",
        "term": {
          "en": "Motion Detector",
          "th": "เซนเซอร์ตรวจจับความเคลื่อนไหว (Motion Detector)"
        },
        "description": {
          "en": "Electronic sensor that triggers an alert when movement occurs inside a monitored zone.",
          "th": "อุปกรณ์เซนเซอร์อิเล็กทรอนิกส์ที่ส่งสัญญาณแจ้งเตือนเมื่อพบการเคลื่อนไหวในพื้นที่ที่เฝ้าระวัง"
        },
        "explanation": {
          "en": "Motion detectors (such as passive infrared or ultrasonic sensors) serve as detective physical controls inside restricted rooms after hours.",
          "th": "เซนเซอร์ตรวจจับความเคลื่อนไหว เช่น อินฟราเรดหรืออัลตราโซนิก เป็นการควบคุมเชิงตรวจจับที่ช่วยแจ้งเตือนเมื่อมีผู้บุกรุกเข้าสู่ห้องหวงห้ามหลังเวลาทำการ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Intrusion Detection",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-071-term-access-badge",
        "targetId": "MATCH-CC26-071-target-access-badge",
        "term": {
          "en": "Access Badge",
          "th": "บัตรผ่านเข้าออก (Access Badge)"
        },
        "description": {
          "en": "Physical credential worn by personnel to display identity and unlock electronic doors.",
          "th": "บัตรประจำตัวที่ใช้แสดงตัวตนและแตะเปิดประตูระบบอิเล็กทรอนิกส์ภายในอาคาร"
        },
        "explanation": {
          "en": "Access badges combine visual identification (photo and color-coded status) with RFID or proximity chips to enforce facility access control.",
          "th": "บัตรผ่านเข้าออกช่วยยืนยันตัวตนทั้งด้วยสายตาและชิปอิเล็กทรอนิกส์เพื่อควบคุมการเปิดประตูเข้าสู่พื้นที่ต่าง ๆ ในอาคาร"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Access Credentials",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-071-term-security-guard",
        "targetId": "MATCH-CC26-071-target-security-guard",
        "term": {
          "en": "Security Guard",
          "th": "เจ้าหน้าที่รักษาความปลอดภัย (Security Guard)"
        },
        "description": {
          "en": "Trained personnel stationed at facilities to inspect visitors and respond to physical threats.",
          "th": "บุคลากรที่ผ่านการฝึกอบรมประจำสถานที่เพื่อตรวจผู้มาติดต่อและรับมือเหตุคุกคามทางกายภาพ"
        },
        "explanation": {
          "en": "Security guards provide adaptable human judgment that automated controls cannot replicate, such as verifying unexpected visitors and responding immediately to alarms.",
          "th": "เจ้าหน้าที่รักษาความปลอดภัยสามารถใช้วิจารณญาณประเมินสถานการณ์เฉพาะหน้า ตรวจสอบผู้มาติดต่อ และเข้าไประงับเหตุเมื่อสัญญาณเตือนภัยดังขึ้นได้ทันที"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Security Operations",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Physical controls work in layers: fences and lighting protect the perimeter, badges verify identity at doors, sensors detect movement, and guards provide human judgment.",
      "th": "การควบคุมทางกายภาพทำงานเป็นชั้น ตั้งแต่รั้วและไฟส่องสว่างรอบนอก บัตรผ่านที่ประตู เซนเซอร์ตรวจจับการเคลื่อนไหว ไปจนถึงเจ้าหน้าที่รักษาความปลอดภัย"
    }
  },
  {
    "id": "MATCH-CC26-072",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      4
    ],
    "objectives": [
      "1.2",
      "4.2",
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-072-term-asset-value",
        "targetId": "MATCH-CC26-072-target-asset-value",
        "term": {
          "en": "Asset Value (AV)",
          "th": "มูลค่าสินทรัพย์ (Asset Value)"
        },
        "description": {
          "en": "Monetary worth assigned to an asset when calculating potential financial loss.",
          "th": "มูลค่าทางการเงินที่กำหนดให้แก่สินทรัพย์เพื่อใช้คำนวณความเสียหายที่อาจเกิดขึ้น"
        },
        "explanation": {
          "en": "Asset Value (AV) is multiplied by the Exposure Factor (EF) to compute Single Loss Expectancy (SLE) in quantitative risk analysis.",
          "th": "มูลค่าสินทรัพย์ (AV) ใช้คูณกับสัดส่วนความเสียหาย (EF) เพื่อหาค่าความเสียหายต่อครั้ง (SLE) ในการประเมินความเสี่ยงเชิงปริมาณ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Quantitative Risk Analysis",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-072-term-quantitative-risk-assessment",
        "targetId": "MATCH-CC26-072-target-quantitative-risk-assessment",
        "term": {
          "en": "Quantitative Risk Assessment",
          "th": "การประเมินความเสี่ยงเชิงปริมาณ (Quantitative Risk Assessment)"
        },
        "description": {
          "en": "Risk analysis method that expresses potential losses using numerical monetary values.",
          "th": "วิธีวิเคราะห์ความเสี่ยงที่แสดงผลความเสียหายที่อาจเกิดขึ้นเป็นตัวเลขมูลค่าทางการเงิน"
        },
        "explanation": {
          "en": "Quantitative risk assessment uses objective financial formulas such as SLE and ALE to support cost-benefit comparisons for security controls, contrasting with qualitative rating scales.",
          "th": "การประเมินความเสี่ยงเชิงปริมาณใช้สูตรคำนวณตัวเลขอย่าง SLE และ ALE เพื่อเทียบความคุ้มค่าของการลงทุนควบคุมความปลอดภัย ต่างจากเชิงคุณภาพที่ใช้ระดับสูง-กลาง-ต่ำ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk Analysis Methods",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-072-term-north-south-traffic",
        "targetId": "MATCH-CC26-072-target-north-south-traffic",
        "term": {
          "en": "North-South Traffic",
          "th": "ทราฟฟิกแนวตั้งเข้าออกขอบเขต (North-South Traffic)"
        },
        "description": {
          "en": "Network data flowing between external networks and internal data center systems.",
          "th": "ข้อมูลเครือข่ายที่ไหลผ่านเข้าออกระหว่างเครือข่ายภายนอกกับระบบภายในศูนย์ข้อมูล"
        },
        "explanation": {
          "en": "North-South traffic crosses the network perimeter and is inspected by boundary firewalls, whereas East-West traffic moves laterally between internal workloads.",
          "th": "ทราฟฟิกแนวตั้งวิ่งเข้าออกผ่านขอบเขตเครือข่ายและถูกตรวจโดยไฟร์วอลล์รอบนอก ต่างจาก East-West ที่วิ่งเชื่อมกันภายในศูนย์ข้อมูล"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Network Traffic Flows",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-072-term-jump-host",
        "targetId": "MATCH-CC26-072-target-jump-host",
        "term": {
          "en": "Jump Host",
          "th": "เครื่องทางผ่านสำหรับผู้ดูแลระบบ (Jump Host)"
        },
        "description": {
          "en": "Hardened intermediary server used by administrators to access isolated security zones.",
          "th": "เซิร์ฟเวอร์ตัวกลางที่ปรับแต่งให้มั่นคงสูงซึ่งผู้ดูแลระบบใช้ผ่านเข้าสู่โซนเครือข่ายแยกส่วน"
        },
        "explanation": {
          "en": "Also called a bastion host, a jump host concentrates and logs administrative logins so production servers do not accept direct management connections from user workstations.",
          "th": "หรือที่เรียกว่า Bastion Host ทำหน้าที่รวมจุดเชื่อมต่อและบันทึกการใช้งานของผู้ดูแลระบบ ทำให้เซิร์ฟเวอร์ผลิตจริงไม่ต้องเปิดพอร์ตบริหารจัดการตรงจากเครื่องพนักงาน"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Administrative Access Architecture",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-072-term-vpc",
        "targetId": "MATCH-CC26-072-target-vpc",
        "term": {
          "en": "Virtual Private Cloud (VPC)",
          "th": "เครือข่ายคลาวด์ส่วนตัวเสมือน (VPC)"
        },
        "description": {
          "en": "Logically isolated virtual network environment provisioned within a public cloud.",
          "th": "สภาพแวดล้อมเครือข่ายเสมือนที่ถูกแยกส่วนเชิงตรรกะภายในผู้ให้บริการคลาวด์สาธารณะ"
        },
        "explanation": {
          "en": "A VPC lets cloud customers define private IP ranges, subnets, route tables, and security gateways to isolate their workloads from other cloud tenants.",
          "th": "VPC ช่วยให้ลูกค้าคลาวด์กำหนดช่วงไอพีส่วนตัว ซับเน็ต ตารางเส้นทาง และเกตเวย์ความปลอดภัยเพื่อแยกเวิร์กโหลดออกจากผู้เช่ารายอื่นบนคลาวด์สาธารณะ"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud Networking",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Remember Quantitative Risk math: SLE = AV × EF, and ALE = SLE × ARO. For network architecture, North-South crosses the perimeter while a Jump Host controls admin access.",
      "th": "จำสูตรประเมินความเสี่ยงเชิงปริมาณ: SLE = AV × EF และ ALE = SLE × ARO ส่วนในเครือข่าย North-South คือทราฟฟิกเข้าออกขอบเขต และ Jump Host ใช้ควบคุมการเข้าถึงของผู้ดูแลระบบ"
    }
  },
  {
    "id": "MATCH-CC26-073",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-073-term-smtp",
        "targetId": "MATCH-CC26-073-target-smtp",
        "term": {
          "en": "Simple Mail Transfer Protocol (SMTP)",
          "th": "โปรโตคอลส่งอีเมล (SMTP)"
        },
        "description": {
          "en": "Standard network protocol used to send and relay email messages between servers.",
          "th": "โปรโตคอลเครือข่ายมาตรฐานสำหรับส่งและส่งต่อข้อความอีเมลระหว่างเซิร์ฟเวอร์"
        },
        "explanation": {
          "en": "SMTP transmits outgoing email from clients to mail servers and relays mail between servers, typically over port 25 or submission port 587 with TLS.",
          "th": "SMTP ใช้ส่งอีเมลขาออกและส่งต่อระหว่างเมลเซิร์ฟเวอร์ โดยทั่วไปใช้พอร์ต 25 หรือพอร์ต 587 ร่วมกับการเข้ารหัส TLS"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Protocols",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-073-term-ntp",
        "targetId": "MATCH-CC26-073-target-ntp",
        "term": {
          "en": "Network Time Protocol (NTP)",
          "th": "โปรโตคอลซิงก์เวลาเครือข่าย (NTP)"
        },
        "description": {
          "en": "Protocol that synchronizes system clocks across computers and network devices.",
          "th": "โปรโตคอลที่ปรับเทียบเวลาของเครื่องคอมพิวเตอร์และอุปกรณ์เครือข่ายให้ตรงกัน"
        },
        "explanation": {
          "en": "NTP (UDP port 123) keeps clocks synchronized across enterprise systems, which is critical for correlating SIEM logs, Kerberos tickets, and forensic timelines.",
          "th": "NTP (UDP พอร์ต 123) ทำหน้าที่ซิงก์เวลาให้ตรงกันทั่วทั้งองค์กร ซึ่งเป็นสิ่งสำคัญมากสำหรับการเทียบเวลาล็อกใน SIEM การยืนยันตัวตน Kerberos และการสืบสวนเหตุการณ์"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Protocols",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-073-term-icmp",
        "targetId": "MATCH-CC26-073-target-icmp",
        "term": {
          "en": "Internet Control Message Protocol (ICMP)",
          "th": "โปรโตคอลข้อความควบคุมเครือข่าย (ICMP)"
        },
        "description": {
          "en": "Network layer protocol used for error reporting and connectivity diagnostics like ping.",
          "th": "โปรโตคอลระดับเครือข่ายที่ใช้แจ้งข้อผิดพลาดและตรวจสอบการเชื่อมต่อเช่นคำสั่ง ping"
        },
        "explanation": {
          "en": "ICMP carries diagnostic and error messages such as Echo Request/Reply (ping) and Destination Unreachable rather than user application data.",
          "th": "ICMP ใช้ส่งข้อความแจ้งข้อผิดพลาดและทดสอบการเข้าถึงเครือข่าย เช่น ping และ traceroute ไม่ได้ใช้ส่งข้อมูลแอปพลิเคชันของผู้ใช้โดยตรง"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Protocols",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-073-term-rdp",
        "targetId": "MATCH-CC26-073-target-rdp",
        "term": {
          "en": "Remote Desktop Protocol (RDP)",
          "th": "โปรโตคอลควบคุมหน้าจอระยะไกล (RDP)"
        },
        "description": {
          "en": "Protocol allowing users to view and control a remote computer graphical interface.",
          "th": "โปรโตคอลที่อนุญาตให้ผู้ใช้มองเห็นและควบคุมหน้าจอแบบกราฟิกของเครื่องระยะไกล"
        },
        "explanation": {
          "en": "RDP (commonly TCP port 3389) enables graphical remote administration, so exposing it directly to the internet without a VPN or gateway poses high brute-force and ransomware risks.",
          "th": "RDP (มักใช้ TCP พอร์ต 3389) ใช้ควบคุมเครื่องระยะไกลแบบหน้าจอกราฟิก จึงไม่ควรเปิดสู่สาธารณะโดยตรงโดยไม่มี VPN หรือเกตเวย์ป้องกันการสุ่มเดารหัสผ่าน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Protocols",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-073-term-snmp",
        "targetId": "MATCH-CC26-073-target-snmp",
        "term": {
          "en": "Simple Network Management Protocol (SNMP)",
          "th": "โปรโตคอลจัดการอุปกรณ์เครือข่าย (SNMP)"
        },
        "description": {
          "en": "Protocol used to monitor performance metrics and configure network infrastructure devices.",
          "th": "โปรโตคอลสำหรับติดตามสถานะการทำงานและจัดการตั้งค่าอุปกรณ์โครงสร้างพื้นฐานเครือข่าย"
        },
        "explanation": {
          "en": "SNMP collects telemetry and traps from routers, switches, and servers; SNMPv3 is recommended because earlier versions transmit community strings in plaintext.",
          "th": "SNMP ใช้ดึงข้อมูลสถานะและรับการแจ้งเตือนจากเราเตอร์ สวิตช์ และเซิร์ฟเวอร์ ควรใช้ SNMPv3 เพราะเวอร์ชันก่อนหน้าส่งข้อมูลตรวจสอบสิทธิ์แบบไม่เข้ารหัส"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Protocols",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Memorize core protocol roles: SMTP sends email, NTP synchronizes clocks, ICMP sends network diagnostics, RDP provides graphical remote desktops, and SNMP monitors network devices.",
      "th": "จำหน้าที่โปรโตคอลหลักให้แม่น: SMTP ส่งอีเมล, NTP ซิงก์เวลา, ICMP ตรวจสถานะเครือข่าย, RDP คุมหน้าจอระยะไกล และ SNMP เฝ้าติดตามอุปกรณ์เครือข่าย"
    }
  },
  {
    "id": "MATCH-CC26-074",
    "difficulty": "medium",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-074-term-ups",
        "targetId": "MATCH-CC26-074-target-ups",
        "term": {
          "en": "Uninterruptible Power Supply (UPS)",
          "th": "เครื่องสำรองไฟฟ้าฉุกเฉิน (UPS)"
        },
        "description": {
          "en": "Battery device providing immediate short-term power during an electrical outage.",
          "th": "อุปกรณ์แบตเตอรี่ที่จ่ายไฟสำรองระยะสั้นได้ทันทีเมื่อเกิดเหตุไฟฟ้าดับ"
        },
        "explanation": {
          "en": "A UPS bridges brief power interruptions, protects against voltage spikes, and keeps servers running until a generator takes over or graceful shutdown completes.",
          "th": "UPS ช่วยพยุงระบบในช่วงไฟดับสั้น ๆ ป้องกันไฟกระชาก และรักษาระบบให้ทำงานต่อจนกว่าเครื่องปั่นไฟจะติดหรือปิดระบบได้อย่างปลอดภัย"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Environmental Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-074-term-backup-generator",
        "targetId": "MATCH-CC26-074-target-backup-generator",
        "term": {
          "en": "Backup Generator",
          "th": "เครื่องกำเนิดไฟฟ้าสำรอง (Backup Generator)"
        },
        "description": {
          "en": "Fuel-powered equipment supplying extended electricity when utility power fails.",
          "th": "เครื่องจักรใช้น้ำมันเชื้อเพลิงที่ผลิตไฟฟ้าสำรองระยะยาวเมื่อระบบไฟฟ้าหลักขัดข้อง"
        },
        "explanation": {
          "en": "Generators take seconds to spin up after an outage, so data centers pair them with a UPS to maintain continuous power for hours or days.",
          "th": "เครื่องกำเนิดไฟฟ้าใช้เวลาไม่กี่วินาทีในการสตาร์ต ศูนย์ข้อมูลจึงใช้งานคู่กับ UPS เพื่อให้ไฟฟ้าไม่สะดุดและเดินระบบต่อเนื่องได้เป็นชั่วโมงหรือหลายวัน"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Environmental Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-074-term-hvac-system",
        "targetId": "MATCH-CC26-074-target-hvac-system",
        "term": {
          "en": "HVAC System",
          "th": "ระบบปรับอากาศและควบคุมความชื้น (HVAC)"
        },
        "description": {
          "en": "Environmental equipment regulating data center temperature, airflow, and humidity levels.",
          "th": "ระบบควบคุมอุณหภูมิ การไหลเวียนอากาศ และระดับความชื้นภายในศูนย์ข้อมูล"
        },
        "explanation": {
          "en": "Proper HVAC operation prevents overheating from high temperature, corrosion from excessive humidity, and electrostatic discharge (ESD) from overly dry air.",
          "th": "ระบบ HVAC ที่เหมาะสมช่วยป้องกันอุปกรณ์ร้อนเกินไป ป้องกันการกัดกร่อนจากความชื้นสูง และป้องกันไฟฟ้าสถิตจากอากาศที่แห้งเกินไป"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Environmental Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-074-term-clean-agent-fire-suppression",
        "targetId": "MATCH-CC26-074-target-clean-agent-fire-suppression",
        "term": {
          "en": "Clean-Agent Fire Suppression",
          "th": "ระบบดับเพลิงด้วยสารสะอาด (Clean-Agent Fire Suppression)"
        },
        "description": {
          "en": "Gas-based fire control system that extinguishes flames without damaging electronics.",
          "th": "ระบบควบคุมอัคคีภัยแบบก๊าซที่ดับไฟได้โดยไม่ทิ้งคราบและไม่ทำลายอุปกรณ์อิเล็กทรอนิกส์"
        },
        "explanation": {
          "en": "Clean agents such as FM-200 or Novec 1230 extinguish server-room fires rapidly without water or conductive residue, while remaining safer for occupants than legacy Halon.",
          "th": "สารดับเพลิงสะอาดอย่าง FM-200 หรือ Novec 1230 ช่วยดับไฟในห้องเซิร์ฟเวอร์โดยไม่ทำลายวงจรไฟฟ้าเหมือนน้ำ และปลอดภัยต่อคนมากกว่าก๊าซฮาลอนรุ่นเก่า"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Fire Safety Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-074-term-faraday-cage",
        "targetId": "MATCH-CC26-074-target-faraday-cage",
        "term": {
          "en": "Faraday Cage",
          "th": "กรงฟาราเดย์ (Faraday Cage)"
        },
        "description": {
          "en": "Conductive enclosure that blocks external electromagnetic signals and wireless interference.",
          "th": "โครงสร้างหรือตู้โลหะนำไฟฟ้าที่ปิดกั้นสัญญาณแม่เหล็กไฟฟ้าและคลื่นไร้สายจากภายนอก"
        },
        "explanation": {
          "en": "Faraday cages and pouches prevent remote wiping of seized mobile evidence and block unauthorized RF eavesdropping or electromagnetic emanations.",
          "th": "กรงหรือซองฟาราเดย์ช่วยป้องกันการสั่งล้างข้อมูลระยะไกลบนมือถือของกลาง และป้องกันการดักรับคลื่นแม่เหล็กไฟฟ้าจากอุปกรณ์ความลับสูง"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical & Electromagnetic Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "A UPS bridges short outages or buys time for safe shutdown/generator startup, whereas a generator sustains prolonged power loss; clean-agent fire systems protect electronics without water damage.",
      "th": "UPS สำรองไฟระยะสั้นเพื่อให้ปิดเครื่องปลอดภัยหรือรอเครื่องปั่นไฟเริ่มทำงาน ส่วนเครื่องปั่นไฟจ่ายไฟระยะยาว และระบบดับเพลิงสารสะอาดช่วยดับไฟโดยไม่ทำลายอุปกรณ์อิเล็กทรอนิกส์"
    }
  },
  {
    "id": "MATCH-CC26-075",
    "difficulty": "easy",
    "domainScope": "cross-domain",
    "domains": [
      1,
      3
    ],
    "objectives": [
      "1.4",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-075-term-data-subject",
        "targetId": "MATCH-CC26-075-target-data-subject",
        "term": {
          "en": "Data Subject",
          "th": "เจ้าของข้อมูลส่วนบุคคล (Data Subject)"
        },
        "description": {
          "en": "Individual person whose personal data is collected, stored, or processed.",
          "th": "บุคคลธรรมดาซึ่งข้อมูลส่วนบุคคลของตนถูกเก็บรวบรวม จัดเก็บ หรือประมวลผล"
        },
        "explanation": {
          "en": "Under privacy regulations such as GDPR, the data subject is the identifiable natural person who holds rights such as access, rectification, and erasure.",
          "th": "ตามกฎหมายคุ้มครองข้อมูลอย่าง GDPR เจ้าของข้อมูลส่วนบุคคลคือบุคคลที่ระบุตัวตนได้และมีสิทธิ์ขอเข้าถึง แก้ไข หรือลบข้อมูลของตน"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Privacy Roles",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-075-term-data-controller",
        "targetId": "MATCH-CC26-075-target-data-controller",
        "term": {
          "en": "Data Controller",
          "th": "ผู้ควบคุมข้อมูลส่วนบุคคล (Data Controller)"
        },
        "description": {
          "en": "Organization that determines the purposes and means of processing personal data.",
          "th": "องค์กรที่เป็นผู้กำหนดวัตถุประสงค์และวิธีการในการประมวลผลข้อมูลส่วนบุคคล"
        },
        "explanation": {
          "en": "The data controller decides why personal data is collected and how it will be used, bearing primary legal accountability for regulatory compliance.",
          "th": "ผู้ควบคุมข้อมูลเป็นผู้ตัดสินใจว่าจะเก็บข้อมูลส่วนบุคคลไปเพื่ออะไรและใช้อย่างไร จึงมีความรับผิดชอบหลักตามกฎหมายคุ้มครองข้อมูล"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Privacy Roles",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-075-term-data-processor",
        "targetId": "MATCH-CC26-075-target-data-processor",
        "term": {
          "en": "Data Processor",
          "th": "ผู้ประมวลผลข้อมูลส่วนบุคคล (Data Processor)"
        },
        "description": {
          "en": "Entity that processes personal data strictly on behalf of another organization.",
          "th": "หน่วยงานหรือผู้ให้บริการที่ประมวลผลข้อมูลส่วนบุคคลตามคำสั่งขององค์กรอื่นเท่านั้น"
        },
        "explanation": {
          "en": "A cloud payroll provider or hosting vendor acting under documented instructions from the controller is a data processor and must safeguard data per contractual terms.",
          "th": "ผู้ให้บริการภายนอก เช่น ระบบเงินเดือนหรือคลาวด์ ที่ประมวลผลข้อมูลตามคำสั่งของผู้ควบคุมข้อมูล ถือเป็นผู้ประมวลผลข้อมูลและต้องรักษาความปลอดภัยตามสัญญา"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Privacy Roles",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-075-term-authentication-factor",
        "targetId": "MATCH-CC26-075-target-authentication-factor",
        "term": {
          "en": "Authentication Factor",
          "th": "ปัจจัยการยืนยันตัวตน (Authentication Factor)"
        },
        "description": {
          "en": "Category of evidence used to prove a claimed identity during login.",
          "th": "ประเภทของหลักฐานที่ใช้พิสูจน์ตัวตนที่กล่าวอ้างระหว่างการเข้าสู่ระบบ"
        },
        "explanation": {
          "en": "Authentication factors fall into three primary categories: something you know (knowledge), something you have (possession), and something you are (inherence).",
          "th": "ปัจจัยการยืนยันตัวตนแบ่งออกเป็น 3 กลุ่มหลัก ได้แก่ สิ่งที่รู้ (Knowledge) สิ่งที่มี (Possession) และสิ่งที่เป็นตัวตน (Inherence)"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication Fundamentals",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-075-term-password-complexity-policy",
        "targetId": "MATCH-CC26-075-target-password-complexity-policy",
        "term": {
          "en": "Password Complexity Policy",
          "th": "นโยบายความซับซ้อนของรหัสผ่าน (Password Complexity Policy)"
        },
        "description": {
          "en": "Rule requiring user secrets to meet minimum length and character criteria.",
          "th": "ข้อกำหนดที่บังคับให้รหัสผ่านของผู้ใช้มีความยาวและลักษณะอักขระตามเกณฑ์ขั้นต่ำ"
        },
        "explanation": {
          "en": "Modern guidance prioritizes length and screening against breached password lists over frequent arbitrary character-change rules that encourage predictable patterns.",
          "th": "แนวทางสมัยใหม่ให้ความสำคัญกับความยาวและการตรวจเทียบกับรายการรหัสผ่านที่เคยรั่วไหล มากกว่าการบังคับเปลี่ยนรหัสผ่านบ่อย ๆ จนผู้ใช้ตั้งแบบเดาง่าย"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Credential Governance",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "In privacy law, the Data Subject is the individual, the Data Controller decides why and how data is used, and the Data Processor acts on the controller's instructions.",
      "th": "ในกฎหมายคุ้มครองข้อมูล Data Subject คือเจ้าของข้อมูล, Data Controller คือผู้กำหนดวัตถุประสงค์และวิธีใช้ข้อมูล ส่วน Data Processor คือผู้ประมวลผลตามคำสั่ง"
    }
  },
  {
    "id": "MATCH-CC26-076",
    "difficulty": "easy-medium",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.4"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-076-term-copyright",
        "targetId": "MATCH-CC26-076-target-copyright",
        "term": {
          "en": "Copyright",
          "th": "ลิขสิทธิ์ (Copyright)"
        },
        "description": {
          "en": "Legal protection for original creative works such as software code, books, and music.",
          "th": "การคุ้มครองทางกฎหมายสำหรับงานสร้างสรรค์ต้นฉบับ เช่น ซอร์สโค้ด หนังสือ และดนตรี"
        },
        "explanation": {
          "en": "Copyright protects the specific expression of an idea—not the underlying concept itself—granting the creator exclusive rights to copy and distribute the work.",
          "th": "ลิขสิทธิ์คุ้มครองรูปแบบการแสดงออกของงานสร้างสรรค์ ไม่ใช่ตัวแนวคิดพื้นฐาน โดยให้สิทธิ์เจ้าของในการทำซ้ำและเผยแพร่แต่เพียงผู้เดียว"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Intellectual Property Law",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-076-term-patent",
        "targetId": "MATCH-CC26-076-target-patent",
        "term": {
          "en": "Patent",
          "th": "สิทธิบัตร (Patent)"
        },
        "description": {
          "en": "Government grant giving an inventor exclusive rights to a novel invention for a limited period.",
          "th": "สิทธิ์ที่รัฐมอบให้ผู้ประดิษฐ์เพื่อผูกขาดการใช้ประโยชน์จากสิ่งประดิษฐ์ใหม่ในระยะเวลาจำกัด"
        },
        "explanation": {
          "en": "Patents require public disclosure of how the invention works in exchange for exclusive legal protection against unauthorized manufacturing or use.",
          "th": "สิทธิบัตรต้องเปิดเผยรายละเอียดสิ่งประดิษฐ์ต่อสาธารณะ เพื่อแลกกับสิทธิ์ทางกฎหมายในการห้ามผู้อื่นผลิตหรือใช้งานโดยไม่ได้รับอนุญาตในช่วงเวลาที่กำหนด"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Intellectual Property Law",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-076-term-trademark",
        "targetId": "MATCH-CC26-076-target-trademark",
        "term": {
          "en": "Trademark",
          "th": "เครื่องหมายการค้า (Trademark)"
        },
        "description": {
          "en": "Legally registered word, symbol, or logo distinguishing a brand in the marketplace.",
          "th": "คำ สัญลักษณ์ หรือโลโก้ที่จดทะเบียนตามกฎหมายเพื่อแยกแยะแบรนด์สินค้าและบริการในตลาด"
        },
        "explanation": {
          "en": "Trademarks protect brand identity and prevent consumer confusion, remaining valid as long as the mark is actively used and renewed.",
          "th": "เครื่องหมายการค้าช่วยคุ้มครองอัตลักษณ์ของแบรนด์และป้องกันผู้บริโภคสับสน โดยคงความคุ้มครองได้ตราบเท่าที่ยังใช้งานและต่ออายุตามกำหนด"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Intellectual Property Law",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-076-term-trade-secret",
        "targetId": "MATCH-CC26-076-target-trade-secret",
        "term": {
          "en": "Trade Secret",
          "th": "ความลับทางการค้า (Trade Secret)"
        },
        "description": {
          "en": "Confidential business formula, process, or strategy providing competitive advantage if kept secret.",
          "th": "สูตร ขั้นตอน หรือกลยุทธ์ทางธุรกิจที่เป็นความลับซึ่งสร้างความได้เปรียบทางการแข่งขันตราบที่ยังปิดลับอยู่"
        },
        "explanation": {
          "en": "Unlike patents, trade secrets are never publicly disclosed and can last indefinitely as long as the organization takes reasonable steps to maintain secrecy.",
          "th": "ต่างจากสิทธิบัตรตรงที่ความลับทางการค้าไม่ต้องเปิดเผยต่อสาธารณะและคุ้มครองได้ไม่จำกัดเวลา ตราบใดที่องค์กรมีมาตรการรักษาความลับอย่างเหมาะสม"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Intellectual Property Law",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-076-term-intellectual-property",
        "targetId": "MATCH-CC26-076-target-intellectual-property",
        "term": {
          "en": "Intellectual Property (IP)",
          "th": "ทรัพย์สินทางปัญญา (IP)"
        },
        "description": {
          "en": "Intangible creations of the human mind protected by legal rights and ownership.",
          "th": "ผลงานสร้างสรรค์ที่จับต้องไม่ได้ซึ่งเกิดจากความคิดและได้รับความคุ้มครองสิทธิ์ตามกฎหมาย"
        },
        "explanation": {
          "en": "Intellectual property encompasses copyrights, patents, trademarks, and trade secrets, representing high-value intangible assets that security programs must safeguard.",
          "th": "ทรัพย์สินทางปัญญาครอบคลุมทั้งลิขสิทธิ์ สิทธิบัตร เครื่องหมายการค้า และความลับทางการค้า ถือเป็นสินทรัพย์มูลค่าสูงที่องค์กรต้องปกป้องจากการรั่วไหล"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Intellectual Property Law",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Distinguish IP protections: Copyright protects creative works, Patent protects inventions, Trademark protects brand identifiers, and Trade Secret protects confidential business advantage.",
      "th": "แยกการคุ้มครองทรัพย์สินทางปัญญาให้ชัด: Copyright คุ้มครองงานสร้างสรรค์, Patent คุ้มครองสิ่งประดิษฐ์, Trademark คุ้มครองตราสินค้า และ Trade Secret คุ้มครองความลับทางการค้า"
    }
  },
  {
    "id": "MATCH-CC26-077",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      3
    ],
    "objectives": [
      "1.4",
      "2.2",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-077-term-nda",
        "targetId": "MATCH-CC26-077-target-nda",
        "term": {
          "en": "Non-Disclosure Agreement (NDA)",
          "th": "ข้อตกลงรักษาความลับ (NDA)"
        },
        "description": {
          "en": "Legally binding contract prohibiting parties from sharing confidential information.",
          "th": "สัญญาที่มีผลผูกพันทางกฎหมายห้ามคู่สัญญาเปิดเผยข้อมูลที่เป็นความลับ"
        },
        "explanation": {
          "en": "Organizations require employees, contractors, and vendors to sign NDAs before accessing proprietary data or security architectures.",
          "th": "องค์กรให้พนักงาน ผู้รับเหมา และคู่ค้าลงนามใน NDA ก่อนเข้าถึงข้อมูลลับหรือสถาปัตยกรรมความปลอดภัยเพื่อสร้างข้อผูกพันทางกฎหมาย"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Security Agreements",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-077-term-sla",
        "targetId": "MATCH-CC26-077-target-sla",
        "term": {
          "en": "Service Level Agreement (SLA)",
          "th": "ข้อตกลงระดับการให้บริการ (SLA)"
        },
        "description": {
          "en": "Contractual commitment specifying measurable service uptime, response times, and penalties.",
          "th": "ข้อผูกพันตามสัญญาที่ระบุเป้าหมายความพร้อมใช้งาน เวลาตอบสนอง และบทปรับที่วัดผลได้"
        },
        "explanation": {
          "en": "An SLA defines concrete operational expectations—such as 99.9% availability or a 4-hour hardware replacement window—between a customer and an external vendor.",
          "th": "SLA กำหนดเกณฑ์วัดผลบริการที่ชัดเจน เช่น ความพร้อมใช้ 99.9% หรือเวลาเปลี่ยนอุปกรณ์ภายใน 4 ชั่วโมง พร้อมเงื่อนไขชดเชยหากทำไม่ได้ตามตกลง"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Vendor & Service Governance",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-077-term-mou",
        "targetId": "MATCH-CC26-077-target-mou",
        "term": {
          "en": "Memorandum of Understanding (MOU)",
          "th": "บันทึกความเข้าใจ (MOU)"
        },
        "description": {
          "en": "Formal document expressing shared goals and cooperation without strict legal penalties.",
          "th": "เอกสารทางการที่แสดงเจตนารมณ์และกรอบความร่วมมือร่วมกันโดยทั่วไปไม่มีบทลงโทษทางกฎหมายเคร่งครัด"
        },
        "explanation": {
          "en": "An MOU outlines mutual expectations and responsibilities between partnering organizations or departments, typically serving as a non-binding precursor to a formal contract.",
          "th": "MOU ใช้กำหนดกรอบความร่วมมือและความเข้าใจร่วมกันระหว่างหน่วยงานหรือพันธมิตร โดยทั่วไปเป็นเอกสารแสดงเจตจำนงที่ยืดหยุ่นกว่าสัญญาที่มีบทปรับ"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Governance Agreements",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-077-term-vertical-privilege-escalation",
        "targetId": "MATCH-CC26-077-target-vertical-privilege-escalation",
        "term": {
          "en": "Vertical Privilege Escalation",
          "th": "การยกระดับสิทธิ์แนวตั้ง (Vertical Privilege Escalation)"
        },
        "description": {
          "en": "Attack in which a low-level user gains higher administrative or root permissions.",
          "th": "การโจมตีที่ผู้ใช้ระดับทั่วไปสามารถยกระดับสิทธิ์ขึ้นมาเป็นผู้ดูแลระบบหรือสิทธิ์ระดับสูงสุดได้"
        },
        "explanation": {
          "en": "Vertical privilege escalation moves upward in the permission hierarchy, such as exploiting a kernel vulnerability to convert a standard user session into administrator access.",
          "th": "การยกระดับสิทธิ์แนวตั้งคือการไต่ระดับสิทธิ์ขึ้นไปสูงกว่าเดิม เช่น อาศัยช่องโหว่ระบบปฏิบัติการเปลี่ยนบัญชีผู้ใช้ทั่วไปให้ได้สิทธิ์แอดมิน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Privilege Abuse",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-077-term-horizontal-privilege-escalation",
        "targetId": "MATCH-CC26-077-target-horizontal-privilege-escalation",
        "term": {
          "en": "Horizontal Privilege Escalation",
          "th": "การยกระดับสิทธิ์แนวนอน (Horizontal Privilege Escalation)"
        },
        "description": {
          "en": "Attack in which a user accesses resources belonging to another peer-level account.",
          "th": "การโจมตีที่ผู้ใช้สามารถเข้าถึงข้อมูลหรือบัญชีของผู้อื่นที่มีระดับสิทธิ์เท่าเทียมกัน"
        },
        "explanation": {
          "en": "Horizontal privilege escalation occurs when an attacker manipulates an object identifier (such as an invoice URL) to view another customer's records without gaining admin status.",
          "th": "การยกระดับสิทธิ์แนวนอนเกิดขึ้นเมื่อผู้โจมตีเข้าถึงข้อมูลของบัญชีระดับเดียวกันของผู้อื่น เช่น เปลี่ยนหมายเลขใบแจ้งหนี้ในลิงก์เพื่อดูข้อมูลลูกค้าคนอื่น"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Privilege Abuse",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Compare agreements and privilege abuse: NDAs protect secrets, SLAs commit to measurable service metrics, MOUs state non-binding intent; vertical escalation gains higher rank while horizontal escalation accesses peer accounts.",
      "th": "เทียบสัญญาและการยกระดับสิทธิ์: NDA คุ้มครองความลับ, SLA ผูกมัดระดับบริการที่วัดผลได้, MOU แสดงเจตนารมณ์ร่วม; Vertical คือยกระดับสิทธิ์สูงขึ้น ส่วน Horizontal คือเข้าถึงบัญชีระดับเดียวกันของผู้อื่น"
    }
  },
  {
    "id": "MATCH-CC26-078",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-078-term-rootkit",
        "targetId": "MATCH-CC26-078-target-rootkit",
        "term": {
          "en": "Rootkit",
          "th": "รูตคิต (Rootkit)"
        },
        "description": {
          "en": "Stealthy malicious toolkit that conceals unauthorized presence deep within an operating system.",
          "th": "ชุดเครื่องมือประสงค์ร้ายที่ซ่อนการมีอยู่ของผู้บุกรุกไว้ลึกในระดับระบบปฏิบัติการ"
        },
        "explanation": {
          "en": "A rootkit modifies core OS or kernel components so antivirus tools and administrators cannot see hidden processes, files, or backdoors.",
          "th": "รูตคิตดัดแปลงองค์ประกอบหลักของระบบปฏิบัติการหรือเคอร์เนล เพื่อซ่อนโปรเซส ไฟล์ หรือช่องทางลับไม่ให้แอนติไวรัสและผู้ดูแลระบบมองเห็น"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-078-term-keylogger",
        "targetId": "MATCH-CC26-078-target-keylogger",
        "term": {
          "en": "Keylogger",
          "th": "คีย์ล็อกเกอร์ (Keylogger)"
        },
        "description": {
          "en": "Hardware device or software that covertly records every key pressed by a user.",
          "th": "อุปกรณ์ฮาร์ดแวร์หรือซอฟต์แวร์ที่แอบบันทึกทุกปุ่มที่ผู้ใช้กดบนแป้นพิมพ์"
        },
        "explanation": {
          "en": "Keyloggers capture passwords, PINs, and private messages directly from keyboard input; MFA helps limit damage even if a password is stolen.",
          "th": "คีย์ล็อกเกอร์ดักเก็บทั้งรหัสผ่าน รหัส PIN และข้อความส่วนตัวจากการกดแป้นพิมพ์ การเปิดใช้ MFA จึงช่วยลดความเสียหายแม้รหัสผ่านรั่วไหล"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-078-term-logic-bomb",
        "targetId": "MATCH-CC26-078-target-logic-bomb",
        "term": {
          "en": "Logic Bomb",
          "th": "ลอจิกบอมบ์ (Logic Bomb)"
        },
        "description": {
          "en": "Hidden malicious code that remains dormant until a specific date or event triggers it.",
          "th": "โค้ดประสงค์ร้ายที่ซ่อนตัวเงียบอยู่จนกว่าจะถึงวันที่หรือเงื่อนไขเหตุการณ์ที่ตั้งไว้จึงทำงาน"
        },
        "explanation": {
          "en": "Disgruntled insiders sometimes plant logic bombs programmed to erase files if their name disappears from payroll or on a future date.",
          "th": "ผู้ไม่หวังดีภายในอาจฝังลอจิกบอมบ์ให้ลบไฟล์สำคัญเมื่อบัญชีของตนถูกถอดออกจากระบบเงินเดือน หรือเมื่อถึงวันที่กำหนดไว้"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-078-term-botnet",
        "targetId": "MATCH-CC26-078-target-botnet",
        "term": {
          "en": "Botnet",
          "th": "บอตเน็ต (Botnet)"
        },
        "description": {
          "en": "Network of compromised computers remotely controlled together by an attacker.",
          "th": "เครือข่ายของคอมพิวเตอร์ที่ถูกยึดครองและสั่งการควบคุมระยะไกลพร้อมกันโดยผู้โจมตี"
        },
        "explanation": {
          "en": "Attackers harness botnets—collections of infected \"zombie\" machines managed via command-and-control (C2) servers—to launch DDoS floods or spam campaigns.",
          "th": "ผู้โจมตีใช้บอตเน็ตซึ่งรวมเครื่องเหยื่อจำนวนมากผ่านเซิร์ฟเวอร์ควบคุม (C2) เพื่อระดมยิง DDoS หรือส่งอีเมลสแปมเป็นวงกว้าง"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware & Attack Infrastructure",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-078-term-adware",
        "targetId": "MATCH-CC26-078-target-adware",
        "term": {
          "en": "Adware",
          "th": "แอดแวร์ (Adware)"
        },
        "description": {
          "en": "Software that automatically displays intrusive promotional banners or pop-ups on a device.",
          "th": "ซอฟต์แวร์ที่แสดงป้ายโฆษณาหรือหน้าต่างป๊อปอัปจำนวนมากโดยอัตโนมัติบนอุปกรณ์"
        },
        "explanation": {
          "en": "While some adware is merely unwanted nuisance software bundled with free downloads, malicious variants redirect browsers to phishing or drive-by download sites.",
          "th": "แอดแวร์บางส่วนอาจเพียงสร้างความรำคาญจากการแถมมากับโปรแกรมฟรี แต่สายพันธุ์อันตรายสามารถเปลี่ยนเส้นทางเบราว์เซอร์ไปยังเว็บฟิชชิ่งได้"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Malware Types",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Recognize specialized malware behaviors: Rootkits hide deep in the OS, Keyloggers capture keystrokes, Logic Bombs wait for a trigger, Botnets link compromised zombies, and Adware pushes unwanted ads.",
      "th": "จำพฤติกรรมมัลแวร์เฉพาะทาง: Rootkit ซ่อนตัวลึกในระบบ, Keylogger ดักการกดแป้นพิมพ์, Logic Bomb รอเงื่อนไขจุดชนวน, Botnet รวมเครื่องเหยื่อสั่งการพร้อมกัน และ Adware แสดงโฆษณาไม่พึงประสงค์"
    }
  },
  {
    "id": "MATCH-CC26-079",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.3",
      "3.2",
      "4.1",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-079-term-threat-actor",
        "targetId": "MATCH-CC26-079-target-threat-actor",
        "term": {
          "en": "Threat Actor",
          "th": "ผู้ก่อภัยคุกคาม (Threat Actor)"
        },
        "description": {
          "en": "Individual or group responsible for attempting or carrying out a cyberattack.",
          "th": "บุคคลหรือกลุ่มบุคคลที่พยายามหรือลงมือดำเนินการโจมตีทางไซเบอร์"
        },
        "explanation": {
          "en": "Threat actors range from nation-state groups and cybercriminals to hacktivists and malicious insiders, each with distinct motives and capabilities.",
          "th": "ผู้ก่อภัยคุกคามมีตั้งแต่กลุ่มระดับรัฐ อาชญากรไซเบอร์ นักเคลื่อนไหว ไปจนถึงคนในองค์กร โดยแต่ละกลุ่มมีแรงจูงใจและศักยภาพแตกต่างกัน"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Threat Landscape",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-079-term-security-awareness-training",
        "targetId": "MATCH-CC26-079-target-security-awareness-training",
        "term": {
          "en": "Security Awareness Training",
          "th": "การฝึกอบรมสร้างความตระหนักด้านความปลอดภัย (Security Awareness Training)"
        },
        "description": {
          "en": "Regular employee education teaching staff to recognize threats and follow safe practices.",
          "th": "การให้ความรู้แก่พนักงานอย่างสม่ำเสมอเพื่อให้รู้เท่าทันภัยคุกคามและปฏิบัติตนอย่างปลอดภัย"
        },
        "explanation": {
          "en": "Ongoing security awareness training reduces human-error risks such as clicking phishing links, mishandling sensitive data, or letting strangers tailgate.",
          "th": "การฝึกอบรมความตระหนักอย่างต่อเนื่องช่วยลดความเสี่ยงจากความผิดพลาดของมนุษย์ เช่น การคลิกลิงก์ฟิชชิ่ง หรือการปล่อยบุคคลภายนอกเดินตามเข้าอาคาร"
        },
        "domain": 2,
        "objective": "2.3",
        "topic": "Security Awareness",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-079-term-password-expiration",
        "targetId": "MATCH-CC26-079-target-password-expiration",
        "term": {
          "en": "Password Expiration",
          "th": "การหมดอายุของรหัสผ่าน (Password Expiration)"
        },
        "description": {
          "en": "Policy forcing users to replace their login secret after a set time interval.",
          "th": "นโยบายที่กำหนดให้ผู้ใช้ต้องเปลี่ยนรหัสผ่านใหม่เมื่อครบระยะเวลาที่กำหนด"
        },
        "explanation": {
          "en": "While legacy policies mandated 90-day rotation, current NIST SP 800-63 guidance recommends requiring changes only upon suspected compromise to avoid weak incremental passwords.",
          "th": "แม้เดิมมักบังคับเปลี่ยนทุก 90 วัน แต่แนวทาง NIST SP 800-63 สมัยใหม่แนะนำให้เปลี่ยนเมื่อสงสัยว่ารหัสผ่านรั่วไหล เพื่อลดพฤติกรรมตั้งรหัสผ่านง่ายลง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Credential Management",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-079-term-wap",
        "targetId": "MATCH-CC26-079-target-wap",
        "term": {
          "en": "Wireless Access Point (WAP)",
          "th": "จุดเชื่อมต่อเครือข่ายไร้สาย (WAP)"
        },
        "description": {
          "en": "Networking hardware bridging Wi-Fi devices onto a wired local area network.",
          "th": "อุปกรณ์เครือข่ายที่ทำหน้าที่เชื่อมอุปกรณ์ Wi-Fi เข้าสู่ระบบเครือข่ายแบบมีสาย"
        },
        "explanation": {
          "en": "A WAP broadcasts wireless SSIDs and enforces Wi-Fi encryption (such as WPA3-Enterprise) to connect laptops and mobile devices securely to internal switches.",
          "th": "WAP ทำหน้าที่กระจายสัญญาณ Wi-Fi และบังคับใช้การเข้ารหัสไร้สาย เช่น WPA3 เพื่อเชื่อมอุปกรณ์ไร้สายเข้าสู่สวิตช์เครือข่ายภายในอย่างปลอดภัย"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Wireless Networking",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-079-term-antivirus-software",
        "targetId": "MATCH-CC26-079-target-antivirus-software",
        "term": {
          "en": "Antivirus Software",
          "th": "ซอฟต์แวร์แอนติไวรัส (Antivirus Software)"
        },
        "description": {
          "en": "Endpoint tool that scans files and processes to detect and quarantine malicious code.",
          "th": "เครื่องมือบนอุปกรณ์ปลายทางที่สแกนไฟล์และโปรเซสเพื่อตรวจจับและกักกันโค้ดประสงค์ร้าย"
        },
        "explanation": {
          "en": "Antivirus software relies on malware signatures and heuristic analysis to stop known threats, while modern EDR adds deeper behavioral telemetry and investigation.",
          "th": "ซอฟต์แวร์แอนติไวรัสใช้ฐานข้อมูลลายเซ็นมัลแวร์และการวิเคราะห์พฤติกรรมเบื้องต้นเพื่อหยุดภัยคุกคามที่รู้จัก ส่วน EDR จะเพิ่มการเฝ้าระวังเชิงลึกมากขึ้น"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Endpoint Protection",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Trace the defense chain across domains: Threat Actors initiate attacks (D1), Awareness Training empowers people (D2), Password Expiration limits old credential reuse (D3), WAPs connect wireless clients (D4), and Antivirus detects malicious files (D5).",
      "th": "มองภาพรวมการป้องกันทั้ง 5 โดเมน: Threat Actor คือผู้ก่อเหตุ (D1), การอบรมช่วยสร้างภูมิคุ้มกันคน (D2), อายุรหัสผ่านจำกัดการใช้รหัสเดิม (D3), WAP เชื่อมต่อไร้สาย (D4) และแอนติไวรัสตรวจจับไฟล์อันตราย (D5)"
    }
  },
  {
    "id": "MATCH-CC26-080",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      3
    ],
    "objectives": [
      "1.4",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-080-term-sox",
        "targetId": "MATCH-CC26-080-target-sox",
        "term": {
          "en": "Sarbanes-Oxley Act (SOX)",
          "th": "กฎหมายซาร์เบนส์-อ็อกซ์ลีย์ (SOX)"
        },
        "description": {
          "en": "U.S. law mandating internal financial reporting controls for publicly traded companies.",
          "th": "กฎหมายสหรัฐที่บังคับให้บริษัทมหาชนมีมาตรการควบคุมภายในเพื่อความถูกต้องของรายงานทางการเงิน"
        },
        "explanation": {
          "en": "SOX requires strict integrity controls, change tracking, and auditability over IT systems supporting corporate financial disclosures to prevent accounting fraud.",
          "th": "SOX กำหนดให้ระบบไอทีที่เกี่ยวข้องกับงบการเงินของบริษัทมหาชนต้องมีการควบคุมความถูกต้อง การเปลี่ยนแปลง และหลักฐานการตรวจสอบอย่างเข้มงวด"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Regulatory Compliance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-080-term-glba",
        "targetId": "MATCH-CC26-080-target-glba",
        "term": {
          "en": "Gramm-Leach-Bliley Act (GLBA)",
          "th": "กฎหมายคุ้มครองข้อมูลสถาบันการเงิน (GLBA)"
        },
        "description": {
          "en": "U.S. regulation requiring financial institutions to safeguard customer personal financial records.",
          "th": "กฎหมายสหรัฐที่บังคับให้สถาบันการเงินต้องปกป้องข้อมูลทางการเงินส่วนบุคคลของลูกค้า"
        },
        "explanation": {
          "en": "GLBA requires banks, insurers, and lenders to explain data-sharing practices and maintain a written information security program protecting nonpublic personal financial information.",
          "th": "GLBA บังคับให้ธนาคารและสถาบันการเงินเปิดเผยนโยบายการแบ่งปันข้อมูลและจัดทำแผนรักษาความปลอดภัยข้อมูลทางการเงินส่วนบุคคลของลูกค้า"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Regulatory Compliance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-080-term-ccpa",
        "targetId": "MATCH-CC26-080-target-ccpa",
        "term": {
          "en": "California Consumer Privacy Act (CCPA)",
          "th": "กฎหมายคุ้มครองความเป็นส่วนตัวผู้บริโภคแคลิฟอร์เนีย (CCPA)"
        },
        "description": {
          "en": "State privacy statute granting residents rights to know, delete, or opt out of data sales.",
          "th": "กฎหมายความเป็นส่วนตัวระดับรัฐที่ให้สิทธิ์ผู้อยู่อาศัยขอดู ลบ หรือปฏิเสธการขายข้อมูลส่วนบุคคล"
        },
        "explanation": {
          "en": "CCPA (expanded by CPRA) empowers California consumers to request disclosure or deletion of collected personal data and opt out of third-party data sharing.",
          "th": "CCPA (และส่วนขยาย CPRA) ให้สิทธิ์ผู้บริโภคในรัฐแคลิฟอร์เนียขอดู ลบ และสั่งระงับการนำข้อมูลส่วนบุคคลไปจำหน่ายหรือแบ่งปันให้บุคคลที่สาม"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Privacy Regulations",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-080-term-credential-vault",
        "targetId": "MATCH-CC26-080-target-credential-vault",
        "term": {
          "en": "Credential Vault",
          "th": "ตู้นิรภัยจัดเก็บข้อมูลรับรอง (Credential Vault)"
        },
        "description": {
          "en": "Encrypted repository that securely stores, rotates, and audits privileged account secrets.",
          "th": "คลังเก็บข้อมูลแบบเข้ารหัสที่จัดเก็บ หมุนเวียน และตรวจสอบการใช้งานรหัสผ่านหรือคีย์สิทธิ์สูงอย่างปลอดภัย"
        },
        "explanation": {
          "en": "Credential vaults eliminate hardcoded passwords and plaintext spreadsheets by checking out temporary privileged secrets and rotating them automatically after use.",
          "th": "ตู้นิรภัยเก็บข้อมูลรับรองช่วยลดการฝังรหัสผ่านไว้ในโค้ดหรือไฟล์เอกสาร โดยให้เบิกรหัสผ่านสิทธิ์สูงชั่วคราวและหมุนเปลี่ยนอัตโนมัติหลังใช้งาน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Privileged Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-080-term-session-token",
        "targetId": "MATCH-CC26-080-target-session-token",
        "term": {
          "en": "Session Token",
          "th": "โทเค็นเซสชัน (Session Token)"
        },
        "description": {
          "en": "Temporary random value issued after login to prove an ongoing authenticated session.",
          "th": "ค่าสุ่มชั่วคราวที่ระบบออกให้หลังเข้าสู่ระบบเพื่อยืนยันสถานะการใช้งานที่ผ่านการพิสูจน์ตัวตนแล้ว"
        },
        "explanation": {
          "en": "Session tokens prevent users from re-entering credentials on every page request, so they must be transmitted over TLS and protected against theft or replay.",
          "th": "โทเค็นเซสชันทำให้ผู้ใช้ไม่ต้องกรอกรหัสผ่านซ้ำทุกหน้า แต่ต้องส่งผ่าน TLS และป้องกันการขโมยเพราะผู้ที่ได้โทเค็นไปอาจสวมรอยใช้งานแทนได้"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Session Management",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Match US laws to their industries: SOX = public company financial reporting, GLBA = financial institutions & customer financial privacy, CCPA = California consumer privacy rights.",
      "th": "จับคู่กฎหมายสหรัฐกับภาคธุรกิจให้แม่น: SOX = รายงานการเงินบริษัทมหาชน, GLBA = สถาบันการเงินและความลับข้อมูลการเงินลูกค้า, CCPA = สิทธิ์ความเป็นส่วนตัวของผู้บริโภครัฐแคลิฟอร์เนีย"
    }
  },
  {
    "id": "MATCH-CC26-081",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-081-term-implicit-deny",
        "targetId": "MATCH-CC26-081-target-implicit-deny",
        "term": {
          "en": "Implicit Deny",
          "th": "การปฏิเสธโดยปริยาย (Implicit Deny)"
        },
        "description": {
          "en": "Default security stance blocking any access or traffic not explicitly permitted.",
          "th": "หลักการตั้งค่าพื้นฐานที่ปฏิเสธการเข้าถึงหรือทราฟฟิกทั้งหมดที่ไม่ได้รับอนุญาตอย่างชัดแจ้ง"
        },
        "explanation": {
          "en": "Implicit deny sits at the bottom of ACLs and firewall rulebases: if no prior rule grants access, the request is automatically rejected.",
          "th": "การปฏิเสธโดยปริยายอยู่ท้ายสุดของรายการ ACL และไฟร์วอลล์ หากไม่มีกฎข้อใดอนุญาตไว้ก่อนหน้า คำขอนั้นจะถูกปฏิเสธโดยอัตโนมัติ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access Control Principles",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-081-term-explicit-deny",
        "targetId": "MATCH-CC26-081-target-explicit-deny",
        "term": {
          "en": "Explicit Deny",
          "th": "การปฏิเสธอย่างชัดแจ้ง (Explicit Deny)"
        },
        "description": {
          "en": "Deliberately written rule that blocks a specific subject even if another rule grants access.",
          "th": "กฎที่เขียนระบุไว้อย่างชัดเจนเพื่อห้ามบุคคลหรือกลุ่มเฉพาะเข้าถึง แม้จะมีกฎอื่นอนุญาตไว้ก็ตาม"
        },
        "explanation": {
          "en": "In access control evaluations, an explicit deny takes precedence over allow permissions to ensure restricted users cannot inherit unintended access through group memberships.",
          "th": "ในการประเมินสิทธิ์ การปฏิเสธอย่างชัดแจ้งมีลำดับความสำคัญสูงกว่าสิทธิ์อนุญาต เพื่อป้องกันไม่ให้ผู้ใช้ได้รับสิทธิ์เกินความตั้งใจจากการอยู่ในหลายกลุ่ม"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access Control Principles",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-081-term-default-allow",
        "targetId": "MATCH-CC26-081-target-default-allow",
        "term": {
          "en": "Default Allow",
          "th": "การอนุญาตโดยค่าเริ่มต้น (Default Allow)"
        },
        "description": {
          "en": "Permissive configuration allowing all actions unless specifically blocked by a rule.",
          "th": "การตั้งค่าแบบเปิดกว้างที่อนุญาตทุกการกระทำเว้นแต่จะมีกฎระบุปิดกั้นไว้เฉพาะรายการ"
        },
        "explanation": {
          "en": "Default allow (blocklisting) is weaker than default deny (allowlisting) because any newly introduced threat or unknown service is permitted until blocked.",
          "th": "การอนุญาตโดยค่าเริ่มต้นมีความเสี่ยงสูงกว่าการปฏิเสธโดยปริยาย เพราะบริการหรือภัยคุกคามใหม่ ๆ จะผ่านเข้ามาได้จนกว่าจะถูกเพิ่มลงรายการบล็อก"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access Control Principles",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-081-term-identity-lifecycle",
        "targetId": "MATCH-CC26-081-target-identity-lifecycle",
        "term": {
          "en": "Identity Lifecycle",
          "th": "วงจรชีวิตของอัตลักษณ์ผู้ใช้ (Identity Lifecycle)"
        },
        "description": {
          "en": "End-to-end management of user accounts from onboarding through role changes to removal.",
          "th": "การบริหารจัดการบัญชีผู้ใช้ตั้งแต่เริ่มสร้าง ปรับเปลี่ยนตามตำแหน่ง จนถึงการปิดและลบออก"
        },
        "explanation": {
          "en": "Managing the full identity lifecycle ensures timely provisioning, periodic recertification, privilege adjustment on transfers, and prompt revocation upon departure.",
          "th": "การดูแลวงจรชีวิตอัตลักษณ์ครบวงจรช่วยให้สร้างบัญชีได้ตรงเวลา ทบทวนสิทธิ์สม่ำเสมอ ปรับสิทธิ์เมื่อย้ายแผนก และเพิกถอนสิทธิ์ทันทีเมื่อลาออก"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Identity Governance",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-081-term-shared-account",
        "targetId": "MATCH-CC26-081-target-shared-account",
        "term": {
          "en": "Shared Account",
          "th": "บัญชีใช้งานร่วมกัน (Shared Account)"
        },
        "description": {
          "en": "Single login credential used by multiple individuals, weakening individual accountability.",
          "th": "บัญชีเข้าสู่ระบบเพียงบัญชีเดียวที่มีผู้ใช้หลายคนใช้ร่วมกัน ส่งผลให้ความรับผิดชอบรายบุคคลลดลง"
        },
        "explanation": {
          "en": "Shared accounts make it impossible to tell from logs which person performed an action, violating non-repudiation and auditability standards.",
          "th": "บัญชีใช้งานร่วมกันทำให้ไม่สามารถระบุจากล็อกได้ว่าใครเป็นผู้สั่งงานจริง จึงขัดต่อหลักการตรวจสอบย้อนกลับและความรับผิดชอบส่วนบุคคล"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Account Governance",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Remember rule precedence: Explicit Deny always overrides an Allow rule, Implicit Deny blocks anything not matched at the end, and Shared Accounts destroy individual accountability.",
      "th": "จำลำดับความสำคัญของสิทธิ์: Explicit Deny ชนะสิทธิ์อนุญาตเสมอ, Implicit Deny บล็อกทุกอย่างที่ไม่ได้ระบุไว้ และ Shared Account ทำลายความสามารถในการระบุตัวผู้กระทำ"
    }
  },
  {
    "id": "MATCH-CC26-082",
    "difficulty": "easy-medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.2",
      "4.1",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-082-term-likelihood",
        "targetId": "MATCH-CC26-082-target-likelihood",
        "term": {
          "en": "Likelihood",
          "th": "โอกาสในการเกิดเหตุ (Likelihood)"
        },
        "description": {
          "en": "Probability that a specific threat will successfully exploit a vulnerability over time.",
          "th": "ความน่าจะเป็นที่ภัยคุกคามเฉพาะอย่างจะสามารถเจาะช่องโหว่ได้สำเร็จภายในช่วงเวลาหนึ่ง"
        },
        "explanation": {
          "en": "Risk assessments combine likelihood and business impact to prioritize which vulnerabilities require immediate mitigation versus lower-priority treatment.",
          "th": "การประเมินความเสี่ยงจะพิจารณาโอกาสในการเกิดเหตุควบคู่กับระดับผลกระทบ เพื่อจัดลำดับความสำคัญว่าช่องโหว่ใดควรเร่งแก้ไขก่อน"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk Analysis Components",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-082-term-parallel-test",
        "targetId": "MATCH-CC26-082-target-parallel-test",
        "term": {
          "en": "Parallel Test",
          "th": "การทดสอบแบบคู่ขนาน (Parallel Test)"
        },
        "description": {
          "en": "Recovery exercise running backup systems alongside live production without disrupting operations.",
          "th": "การซ้อมกู้คืนที่เปิดระบบสำรองทำงานควบคู่ไปกับระบบจริงโดยไม่หยุดการให้บริการหลัก"
        },
        "explanation": {
          "en": "A parallel test validates real system processing at the recovery site and compares outputs against production, offering higher realism than a simulation without full-interruption risk.",
          "th": "การทดสอบแบบคู่ขนานช่วยพิสูจน์ว่าระบบสำรองประมวลผลได้จริงโดยเทียบผลลัพธ์กับระบบหลัก จึงสมจริงกว่าการจำลองแต่ไม่เสี่ยงเท่าการตัดระบบจริงทั้งหมด"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "BCP & DRP Testing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-082-term-access-control-matrix",
        "targetId": "MATCH-CC26-082-target-access-control-matrix",
        "term": {
          "en": "Access Control Matrix",
          "th": "ตารางเมทริกซ์ควบคุมการเข้าถึง (Access Control Matrix)"
        },
        "description": {
          "en": "Grid mapping every subject to its allowed operations on each protected object.",
          "th": "ตารางที่จับคู่ผู้ขอเข้าถึงแต่ละรายเข้ากับสิทธิ์การดำเนินการที่ได้รับบนทรัพยากรแต่ละชิ้น"
        },
        "explanation": {
          "en": "Rows of an access control matrix represent capability lists (what a subject can do), while columns represent access control lists (who can access an object).",
          "th": "แถวของตารางเมทริกซ์แสดงสิทธิ์ที่ผู้ใช้รายหนึ่งมี (Capability List) ส่วนคอลัมน์แสดงรายชื่อผู้ที่เข้าถึงทรัพยากรชิ้นนั้นได้ (ACL)"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access Control Models",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-082-term-mitm-attack",
        "targetId": "MATCH-CC26-082-target-mitm-attack",
        "term": {
          "en": "Man-in-the-Middle (MitM) Attack",
          "th": "การโจมตีแบบแทรกกลาง (MitM Attack)"
        },
        "description": {
          "en": "Attack secretly intercepting and potentially altering communications between two trusting parties.",
          "th": "การโจมตีที่แอบแทรกตัวอยู่ตรงกลางเพื่อดักฟังหรือดัดแปลงข้อมูลระหว่างคู่สื่อสารสองฝ่าย"
        },
        "explanation": {
          "en": "MitM attacks exploit unencrypted links or spoofed ARP/DNS responses; mutual authentication and properly validated TLS certificates defend against interception.",
          "th": "การโจมตีแบบแทรกกลางอาศัยการเชื่อมต่อที่ไม่เข้ารหัสหรือการปลอมเส้นทาง การใช้ TLS พร้อมตรวจสอบใบรับรองอย่างถูกต้องช่วยป้องกันการดักแปลงข้อมูลได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Attacks",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-082-term-sandboxing",
        "targetId": "MATCH-CC26-082-target-sandboxing",
        "term": {
          "en": "Sandboxing",
          "th": "การแยกทดสอบในพื้นที่ปิด (Sandboxing)"
        },
        "description": {
          "en": "Executing suspicious files or untrusted code inside an isolated environment to observe behavior.",
          "th": "การสั่งรันไฟล์น่าสงสัยหรือโค้ดที่ไม่น่าเชื่อถือภายในสภาพแวดล้อมปิดแยกเพื่อสังเกตพฤติกรรม"
        },
        "explanation": {
          "en": "Sandboxing lets security tools detonate unknown attachments safely without endangering host operating systems or corporate networks.",
          "th": "พื้นที่ปิดแยกช่วยให้ระบบความปลอดภัยทดลองเปิดไฟล์แนบต้องสงสัยได้อย่างปลอดภัยเพื่อดูพฤติกรรมก่อน โดยไม่ให้กระทบเครื่องจริงหรือเครือข่ายองค์กร"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Malware Analysis & Containment",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "A Parallel Test runs recovery systems alongside live production without stopping business; Sandboxing runs untrusted code in an isolated environment; MitM intercepts communications between two parties.",
      "th": "Parallel Test ทดสอบระบบสำรองควบคู่กับระบบจริงโดยไม่หยุดธุรกิจ, Sandboxing รันไฟล์น่าสงสัยในพื้นที่ปิดแยก และ MitM แทรกกลางดักหรือดัดแปลงการสื่อสาร"
    }
  },
  {
    "id": "MATCH-CC26-083",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-083-term-star-topology",
        "targetId": "MATCH-CC26-083-target-star-topology",
        "term": {
          "en": "Star Topology",
          "th": "โทโพโลยีแบบดาว (Star Topology)"
        },
        "description": {
          "en": "Network layout where every end device connects directly to a central switch or hub.",
          "th": "โครงสร้างเครือข่ายที่อุปกรณ์ปลายทางทุกเครื่องเชื่อมตรงเข้าสู่อุปกรณ์ศูนย์กลางเพียงจุดเดียว"
        },
        "explanation": {
          "en": "Star topology simplifies troubleshooting because one broken cable affects only a single endpoint, though the central switch becomes a single point of failure unless redundant.",
          "th": "โทโพโลยีแบบดาวดูแลแก้ไขปัญหาได้ง่ายเพราะสายที่ขาดกระทบเพียงเครื่องเดียว แต่จุดศูนย์กลางจะเป็นจุดล้มเหลวเดียวหากไม่มีอุปกรณ์สำรอง"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Topologies",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-083-term-mesh-topology",
        "targetId": "MATCH-CC26-083-target-mesh-topology",
        "term": {
          "en": "Mesh Topology",
          "th": "โทโพโลยีแบบตาข่าย (Mesh Topology)"
        },
        "description": {
          "en": "Network layout where nodes connect via multiple redundant paths for high resilience.",
          "th": "โครงสร้างเครือข่ายที่โหนดเชื่อมต่อกันด้วยหลายเส้นทางสำรองเพื่อความทนทานสูง"
        },
        "explanation": {
          "en": "Full or partial mesh topologies eliminate single points of failure by allowing traffic to reroute automatically if one link fails, at higher cabling and management cost.",
          "th": "โทโพโลยีแบบตาข่ายช่วยลดจุดล้มเหลวเดียวเพราะทราฟฟิกสลับไปใช้เส้นทางสำรองได้อัตโนมัติเมื่อสายใดสายหนึ่งขาด แม้จะมีต้นทุนและโครงสร้างซับซ้อนกว่า"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Topologies",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-083-term-ipv4-address",
        "targetId": "MATCH-CC26-083-target-ipv4-address",
        "term": {
          "en": "IPv4 Address",
          "th": "ที่อยู่ไอพีเวอร์ชัน 4 (IPv4 Address)"
        },
        "description": {
          "en": "32-bit numerical identifier written as four decimal octets to locate a network host.",
          "th": "หมายเลขระบุตัวตนขนาด 32 บิตที่เขียนเป็นตัวเลขฐานสิบสี่ชุดเพื่อระบุตำแหน่งโฮสต์บนเครือข่าย"
        },
        "explanation": {
          "en": "IPv4 provides roughly 4.3 billion addresses (such as 192.168.1.10), prompting widespread use of NAT and migration toward 128-bit IPv6.",
          "th": "IPv4 มีจำนวนที่อยู่ประมาณ 4.3 พันล้านหมายเลข จึงต้องใช้ NAT ช่วยประหยัดและทยอยเปลี่ยนผ่านไปสู่ IPv6 ขนาด 128 บิต"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "IP Addressing",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-083-term-subnet-mask",
        "targetId": "MATCH-CC26-083-target-subnet-mask",
        "term": {
          "en": "Subnet Mask",
          "th": "ซับเน็ตมาสก์ (Subnet Mask)"
        },
        "description": {
          "en": "Bit pattern that separates the network portion from the host portion of an IP address.",
          "th": "รูปแบบบิตที่ใช้แยกส่วนหมายเลขเครือข่ายออกจากส่วนหมายเลขโฮสต์ในที่อยู่ไอพี"
        },
        "explanation": {
          "en": "Devices use the subnet mask (e.g., 255.255.255.0 or /24) to decide whether a destination IP resides on the same local subnet or must be sent to a router.",
          "th": "อุปกรณ์ใช้ซับเน็ตมาสก์ (เช่น 255.255.255.0 หรือ /24) เพื่อตัดสินใจว่าปลายทางอยู่ในเครือข่ายย่อยเดียวกันหรือต้องส่งต่อผ่านเราเตอร์"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "IP Addressing",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-083-term-default-gateway",
        "targetId": "MATCH-CC26-083-target-default-gateway",
        "term": {
          "en": "Default Gateway",
          "th": "เกตเวย์เริ่มต้น (Default Gateway)"
        },
        "description": {
          "en": "Router interface forwarding packets from a local subnet toward external networks.",
          "th": "พอร์ตของเราเตอร์ที่ทำหน้าที่ส่งต่อแพ็กเก็ตจากเครือข่ายย่อยภายในออกไปยังเครือข่ายภายนอก"
        },
        "explanation": {
          "en": "When a host sends traffic to an IP outside its own subnet, it delivers the frame to the default gateway router to forward toward the destination.",
          "th": "เมื่อโฮสต์ต้องการส่งข้อมูลไปยังไอพีที่อยู่นอกซับเน็ตของตน ระบบจะส่งแพ็กเก็ตไปยังเกตเวย์เริ่มต้นเพื่อหาเส้นทางส่งออกสู่ภายนอก"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Routing Basics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Star connects through one central switch; Mesh provides redundant paths; Subnet Mask splits network and host bits; Default Gateway sends traffic off the local subnet.",
      "th": "Star เชื่อมผ่านจุดศูนย์กลางเดียว, Mesh มีเส้นทางสำรองหลายสาย, Subnet Mask แยกส่วนเครือข่ายกับโฮสต์ ส่วน Default Gateway ส่งทราฟฟิกออกนอกเครือข่ายย่อย"
    }
  },
  {
    "id": "MATCH-CC26-084",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      4
    ],
    "objectives": [
      "1.2",
      "2.4",
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-084-term-risk-matrix",
        "targetId": "MATCH-CC26-084-target-risk-matrix",
        "term": {
          "en": "Risk Matrix",
          "th": "ตารางเมทริกซ์ความเสี่ยง (Risk Matrix)"
        },
        "description": {
          "en": "Visual grid plotting likelihood against impact to categorize and prioritize risk levels.",
          "th": "ตารางภาพที่นำโอกาสเกิดเหตุและระดับผลกระทบมาพล็อตตัดกันเพื่อจัดกลุ่มและลำดับความสำคัญของความเสี่ยง"
        },
        "explanation": {
          "en": "Risk matrices communicate qualitative risk ratings (Low, Medium, High, Critical) clearly to executives so mitigation budgets focus on the highest-priority exposures.",
          "th": "ตารางเมทริกซ์ความเสี่ยงช่วยสื่อสารระดับความเสี่ยงเชิงคุณภาพให้ผู้บริหารเข้าใจได้ง่าย เพื่อให้จัดสรรงบประมาณแก้ไขจุดที่เสี่ยงสูงก่อน"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Qualitative Risk Tools",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-084-term-hitl",
        "targetId": "MATCH-CC26-084-target-hitl",
        "term": {
          "en": "Human-in-the-Loop (HITL)",
          "th": "การมีมนุษย์ร่วมกำกับและตัดสินใจ (Human-in-the-Loop)"
        },
        "description": {
          "en": "Control requiring human review and approval before high-impact automated AI actions execute.",
          "th": "มาตรการที่กำหนดให้มนุษย์ตรวจสอบและอนุมัติก่อนที่ระบบ AI จะดำเนินการที่มีผลกระทบสูง"
        },
        "explanation": {
          "en": "Human-in-the-Loop oversight mitigates AI hallucinations, bias, and unsafe autonomous actions in critical workflows like medical, legal, or security-response decisions.",
          "th": "การมีมนุษย์ร่วมกำกับช่วยลดความเสี่ยงจากอาการหลอนหรืออคติของ AI ในกระบวนการสำคัญ เช่น การแพทย์ กฎหมาย หรือการสั่งปิดกั้นระบบความปลอดภัย"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "AI Risk Controls",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-084-term-ai-output-filtering",
        "targetId": "MATCH-CC26-084-target-ai-output-filtering",
        "term": {
          "en": "AI Output Filtering",
          "th": "การกรองผลลัพธ์ของระบบ AI (AI Output Filtering)"
        },
        "description": {
          "en": "Automated guardrail inspecting model responses to block sensitive leakage or unsafe content.",
          "th": "กลไกตรวจสอบผลลัพธ์ของโมเดลอัตโนมัติเพื่อปิดกั้นข้อมูลลับรั่วไหลหรือเนื้อหาที่ไม่ปลอดภัย"
        },
        "explanation": {
          "en": "Output filters scan AI-generated answers before delivery to strip PII, credentials, prompt-injected instructions, or policy-violating statements.",
          "th": "ตัวกรองผลลัพธ์ช่วยตรวจสอบคำตอบที่ AI สร้างก่อนส่งถึงผู้ใช้ เพื่อป้องกันข้อมูลส่วนบุคคล รหัสผ่าน หรือคำสั่งอันตรายหลุดออกไป"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "AI Security Guardrails",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-084-term-multi-tenancy",
        "targetId": "MATCH-CC26-084-target-multi-tenancy",
        "term": {
          "en": "Multi-Tenancy",
          "th": "การใช้งานร่วมกันหลายผู้เช่า (Multi-Tenancy)"
        },
        "description": {
          "en": "Cloud architecture where multiple independent customers share underlying physical infrastructure safely.",
          "th": "สถาปัตยกรรมคลาวด์ที่ลูกค้าอิสระหลายรายใช้งานโครงสร้างพื้นฐานฮาร์ดแวร์ชุดเดียวกันร่วมกันอย่างปลอดภัย"
        },
        "explanation": {
          "en": "Multi-tenancy drives cloud cost efficiency through shared hardware, making hypervisor security, IAM boundaries, and tenant encryption critical to prevent cross-tenant exposure.",
          "th": "การใช้งานร่วมกันหลายผู้เช่าช่วยลดต้นทุนคลาวด์ จึงต้องอาศัยความมั่นคงของไฮเปอร์ไวเซอร์ การแยกสิทธิ์ และการเข้ารหัสเพื่อไม่ให้ข้อมูลปะปนข้ามองค์กร"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud Architecture & Risks",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-084-term-containerization",
        "targetId": "MATCH-CC26-084-target-containerization",
        "term": {
          "en": "Containerization",
          "th": "การบรรจุแอปพลิเคชันแบบคอนเทนเนอร์ (Containerization)"
        },
        "description": {
          "en": "Packaging software and dependencies into lightweight isolated units sharing the host OS kernel.",
          "th": "การบรรจุซอฟต์แวร์พร้อมไลบรารีที่จำเป็นไว้ในหน่วยแยกส่วนน้ำหนักเบาซึ่งใช้เคอร์เนลระบบปฏิบัติการโฮสต์ร่วมกัน"
        },
        "explanation": {
          "en": "Containers start faster and consume less overhead than full virtual machines, but because they share the host kernel, container image scanning and least-privilege runtime settings are vital.",
          "th": "คอนเทนเนอร์ทำงานเร็วและประหยัดทรัพยากรมากกว่า VM เต็มรูปแบบ แต่เนื่องจากใช้เคอร์เนลร่วมกันจึงต้องสแกนอิมเมจและจำกัดสิทธิ์การทำงานอย่างเข้มงวด"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud-Native Virtualization",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "For AI governance, HITL keeps human judgment over high-stakes decisions while Output Filtering catches unsafe responses; in cloud, Multi-Tenancy shares hardware across customers while Containerization packages apps sharing the host OS kernel.",
      "th": "ในธรรมาภิบาล AI, HITL ให้คนตรวจสอบการตัดสินใจสำคัญ ส่วน Output Filtering กรองผลลัพธ์ไม่ปลอดภัย; บนคลาวด์ Multi-Tenancy คือการใช้โครงสร้างร่วมกันหลายคน ส่วน Containerization บรรจุแอปให้รันบนเคอร์เนลร่วมกัน"
    }
  },
  {
    "id": "MATCH-CC26-085",
    "difficulty": "easy",
    "domainScope": "cross-domain",
    "domains": [
      1,
      3
    ],
    "objectives": [
      "1.4",
      "3.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-085-term-security-framework",
        "targetId": "MATCH-CC26-085-target-security-framework",
        "term": {
          "en": "Security Framework",
          "th": "กรอบแนวทางความปลอดภัย (Security Framework)"
        },
        "description": {
          "en": "Structured collection of best practices guiding how an organization manages cybersecurity.",
          "th": "ชุดแนวปฏิบัติที่ดีอย่างเป็นระบบที่ใช้ชี้นำการบริหารจัดการความมั่นคงปลอดภัยไซเบอร์ขององค์กร"
        },
        "explanation": {
          "en": "Frameworks like NIST CSF or ISO/IEC 27001 give organizations a repeatable blueprint for identifying risks, deploying controls, and measuring maturity.",
          "th": "กรอบแนวทางอย่าง NIST CSF หรือ ISO/IEC 27001 ช่วยให้องค์กรมีแบบแผนที่เป็นระบบในการระบุความเสี่ยง วางมาตรการควบคุม และวัดระดับวุฒิภาวะ"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Governance Frameworks",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-085-term-compliance-requirement",
        "targetId": "MATCH-CC26-085-target-compliance-requirement",
        "term": {
          "en": "Compliance Requirement",
          "th": "ข้อกำหนดการปฏิบัติตามกฎระเบียบ (Compliance Requirement)"
        },
        "description": {
          "en": "Mandatory legal, regulatory, or contractual obligation an organization must satisfy.",
          "th": "ข้อผูกพันภาคบังคับตามกฎหมาย ระเบียบข้อบังคับ หรือสัญญาที่องค์กรต้องปฏิบัติตาม"
        },
        "explanation": {
          "en": "Compliance requirements carry legal penalties, fines, or loss of business privileges if violated, whereas security frameworks are voluntary unless mandated.",
          "th": "ข้อกำหนดการปฏิบัติตามกฎระเบียบมีผลบังคับพร้อมบทลงโทษหรือค่าปรับหากฝ่าฝืน ต่างจากกรอบแนวทางทั่วไปที่เป็นความสมัครใจเว้นแต่กฎหมายบังคับ"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Compliance Governance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-085-term-badge-reader",
        "targetId": "MATCH-CC26-085-target-badge-reader",
        "term": {
          "en": "Badge Reader",
          "th": "เครื่องอ่านบัตรผ่าน (Badge Reader)"
        },
        "description": {
          "en": "Electronic scanner mounted beside doors to validate credentials before unlocking entry.",
          "th": "อุปกรณ์สแกนอิเล็กทรอนิกส์ที่ติดตั้งข้างประตูเพื่อตรวจสอบสิทธิ์ของบัตรก่อนปลดล็อกทางเข้า"
        },
        "explanation": {
          "en": "Badge readers verify proximity, smart-card, or magnetic credentials against an access control server and record entry timestamps in facility logs.",
          "th": "เครื่องอ่านบัตรตรวจสอบข้อมูลบัตรกับระบบควบคุมการเข้าถึงก่อนปลดล็อกประตู พร้อมบันทึกรายการและเวลาเข้าออกไว้ตรวจสอบย้อนหลัง"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-085-term-turnstile",
        "targetId": "MATCH-CC26-085-target-turnstile",
        "term": {
          "en": "Turnstile",
          "th": "ประตูหมุนกั้นทางเข้า (Turnstile)"
        },
        "description": {
          "en": "Mechanical waist-high or full-height gate allowing only one person through per credential.",
          "th": "ประตูกั้นเชิงกลแบบครึ่งตัวหรือเต็มความสูงที่อนุญาตให้ผ่านได้ทีละหนึ่งคนต่อการแตะบัตรหนึ่งครั้ง"
        },
        "explanation": {
          "en": "Turnstiles physically prevent tailgating and piggybacking at lobby entrances by rotating just enough for a single authorized individual.",
          "th": "ประตูหมุนช่วยป้องกันการเดินแทรกตามหลัง (Tailgating/Piggybacking) บริเวณทางเข้าอาคารโดยหมุนให้ผ่านได้ทีละหนึ่งคนต่อสิทธิ์หนึ่งครั้ง"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-085-term-cipher-lock",
        "targetId": "MATCH-CC26-085-target-cipher-lock",
        "term": {
          "en": "Cipher Lock",
          "th": "กลอนรหัสกดปุ่ม (Cipher Lock)"
        },
        "description": {
          "en": "Door lock opened by entering a numeric combination on a mounted keypad.",
          "th": "กลอนประตูที่เปิดได้ด้วยการกดรหัสตัวเลขที่กำหนดบนแป้นกดข้างประตู"
        },
        "explanation": {
          "en": "Cipher locks offer convenient keyless entry for low-to-moderate sensitivity rooms, though shared PINs reduce individual accountability and risk shoulder surfing.",
          "th": "กลอนรหัสกดปุ่มสะดวกเพราะไม่ต้องพกกุญแจ แต่หากใช้รหัสเดียวกันหลายคนจะระบุตัวผู้เข้าออกไม่ได้และเสี่ยงถูกแอบมองรหัส"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Security Frameworks give voluntary structured guidance (e.g., NIST CSF), Compliance Requirements are mandatory legal/contractual obligations, and physical door controls (readers, turnstiles, cipher locks) enforce facility entry.",
      "th": "Security Framework เป็นแนวทางเชิงโครงสร้าง ส่วน Compliance Requirement เป็นข้อบังคับที่ต้องปฏิบัติตาม และอุปกรณ์หน้าประตูช่วยควบคุมการเข้าอาคารทางกายภาพ"
    }
  },
  {
    "id": "MATCH-CC26-086",
    "difficulty": "easy-medium",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-086-term-on-demand-self-service",
        "targetId": "MATCH-CC26-086-target-on-demand-self-service",
        "term": {
          "en": "On-Demand Self-Service",
          "th": "การขอใช้บริการด้วยตนเองตามต้องการ (On-Demand Self-Service)"
        },
        "description": {
          "en": "Cloud capability allowing customers to provision computing resources automatically without human interaction.",
          "th": "คุณสมบัติคลาวด์ที่ให้ลูกค้าสั่งสร้างทรัพยากรประมวลผลได้เองอัตโนมัติโดยไม่ต้องรอเจ้าหน้าที่"
        },
        "explanation": {
          "en": "Through web portals or APIs, users can launch servers or storage in minutes without contacting provider staff, speeding deployment while requiring strong IAM guardrails.",
          "th": "ลูกค้าสามารถเปิดใช้เซิร์ฟเวอร์หรือพื้นที่เก็บข้อมูลได้ภายในไม่กี่นาทีผ่านพอร์ทัลหรือ API โดยไม่ต้องรอคนอนุมัติ จึงต้องมีการคุมสิทธิ์ IAM ที่รัดกุม"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "NIST Cloud Characteristics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-086-term-broad-network-access",
        "targetId": "MATCH-CC26-086-target-broad-network-access",
        "term": {
          "en": "Broad Network Access",
          "th": "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง (Broad Network Access)"
        },
        "description": {
          "en": "Availability of cloud services over standard networks from diverse client platforms.",
          "th": "ความสามารถในการเข้าถึงบริการคลาวด์ผ่านเครือข่ายมาตรฐานจากอุปกรณ์หลากหลายประเภท"
        },
        "explanation": {
          "en": "Broad network access enables users to reach cloud applications from laptops, tablets, or phones via standard protocols, increasing reliance on TLS and strong authentication.",
          "th": "การเข้าถึงได้จากหลากหลายอุปกรณ์ผ่านเครือข่ายมาตรฐานช่วยเพิ่มความคล่องตัว แต่ทำให้ต้องให้ความสำคัญกับการเข้ารหัส TLS และการยืนยันตัวตนที่เข้มแข็ง"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "NIST Cloud Characteristics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-086-term-resource-pooling",
        "targetId": "MATCH-CC26-086-target-resource-pooling",
        "term": {
          "en": "Resource Pooling",
          "th": "การรวมกลุ่มทรัพยากรเพื่อใช้งานร่วมกัน (Resource Pooling)"
        },
        "description": {
          "en": "Cloud model sharing physical compute and storage across multiple customers dynamically.",
          "th": "รูปแบบคลาวด์ที่แบ่งปันฮาร์ดแวร์ประมวลผลและพื้นที่จัดเก็บร่วมกันระหว่างลูกค้าหลายรายแบบไดนามิก"
        },
        "explanation": {
          "en": "Providers pool underlying hardware and assign virtual resources on demand, making strong logical isolation between tenants essential to prevent data leakage.",
          "th": "ผู้ให้บริการรวมฮาร์ดแวร์พื้นฐานมาแบ่งสรรเป็นทรัพยากรเสมือนตามความต้องการ จึงต้องมีการแยกส่วนเชิงตรรกะระหว่างผู้เช่าอย่างเข้มงวด"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "NIST Cloud Characteristics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-086-term-rapid-elasticity",
        "targetId": "MATCH-CC26-086-target-rapid-elasticity",
        "term": {
          "en": "Rapid Elasticity",
          "th": "ความยืดหยุ่นในการขยายและลดทรัพยากรอย่างรวดเร็ว (Rapid Elasticity)"
        },
        "description": {
          "en": "Ability of cloud workloads to scale capacity up or down quickly as demand changes.",
          "th": "ความสามารถของระบบคลาวด์ในการเพิ่มหรือลดกำลังทรัพยากรได้อย่างรวดเร็วตามปริมาณการใช้งาน"
        },
        "explanation": {
          "en": "Rapid elasticity handles traffic spikes automatically and scales back during quiet periods, helping preserve availability while controlling operating costs.",
          "th": "ความยืดหยุ่นรวดเร็วช่วยให้ระบบรองรับทราฟฟิกที่พุ่งสูงได้อัตโนมัติและลดขนาดกลับเมื่อใช้งานน้อย ช่วยรักษาความพร้อมใช้และคุมค่าใช้จ่าย"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "NIST Cloud Characteristics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-086-term-measured-service",
        "targetId": "MATCH-CC26-086-target-measured-service",
        "term": {
          "en": "Measured Service",
          "th": "บริการที่วัดปริมาณการใช้งานได้ (Measured Service)"
        },
        "description": {
          "en": "Automated metering of cloud resource consumption for transparent monitoring and billing.",
          "th": "การตรวจวัดปริมาณการใช้ทรัพยากรคลาวด์โดยอัตโนมัติเพื่อความโปร่งใสในการติดตามและคิดค่าบริการ"
        },
        "explanation": {
          "en": "Measured service tracks compute hours, storage gigabytes, and bandwidth usage, enabling pay-as-you-go billing and alerting teams to anomalous usage spikes like cryptojacking.",
          "th": "การวัดปริมาณการใช้งานช่วยให้คิดค่าบริการตามจริง และยังช่วยตรวจจับความผิดปกติเมื่อมีการใช้ทรัพยากรพุ่งสูงผิดปกติ เช่น การแอบขุดคริปโต"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "NIST Cloud Characteristics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "NIST SP 800-145 defines five essential cloud characteristics: Self-Service (no human ticket), Broad Network Access (any standard device), Resource Pooling (shared multi-tenant pool), Rapid Elasticity (auto scale up/down), and Measured Service (pay-as-you-go).",
      "th": "NIST SP 800-145 นิยาม 5 คุณสมบัติหลักของคลาวด์: Self-Service กดเปิดเองได้, Broad Network Access เข้าถึงผ่านเครือข่ายได้หลากอุปกรณ์, Resource Pooling แบ่งปันทรัพยากร, Rapid Elasticity ขยาย-ลดเร็ว และ Measured Service คิดตามการใช้งานจริง"
    }
  },
  {
    "id": "MATCH-CC26-087",
    "difficulty": "hard",
    "domainScope": "cross-domain",
    "domains": [
      1,
      3,
      4,
      5
    ],
    "objectives": [
      "1.3",
      "3.2",
      "4.2",
      "5.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-087-term-control-gap",
        "targetId": "MATCH-CC26-087-target-control-gap",
        "term": {
          "en": "Control Gap",
          "th": "ช่องว่างของมาตรการควบคุม (Control Gap)"
        },
        "description": {
          "en": "Difference between required security safeguards and the protections currently operating.",
          "th": "ความแตกต่างระหว่างมาตรการความปลอดภัยที่จำเป็นต้องมีกับมาตรการที่ใช้งานจริงในปัจจุบัน"
        },
        "explanation": {
          "en": "Identifying control gaps during assessments or audits allows governance teams to prioritize remediation plans before threats exploit missing or ineffective safeguards.",
          "th": "การระบุช่องว่างของมาตรการควบคุมระหว่างการประเมินหรือตรวจสอบ ช่วยให้ทีมจัดลำดับการปรับปรุงก่อนที่ภัยคุกคามจะฉวยโอกาสจากจุดที่ยังขาดการป้องกัน"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Control Assessment",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-087-term-cer",
        "targetId": "MATCH-CC26-087-target-cer",
        "term": {
          "en": "Crossover Error Rate (CER)",
          "th": "อัตราความผิดพลาดจุดตัด (CER)"
        },
        "description": {
          "en": "Accuracy benchmark where biometric false acceptance and false rejection rates become equal.",
          "th": "เกณฑ์วัดความแม่นยำของระบบชีวมิติที่จุดซึ่งอัตราการรับผิดพลาดและการปฏิเสธผิดพลาดเท่ากัน"
        },
        "explanation": {
          "en": "Also known as the Equal Error Rate (EER), a lower CER indicates a more accurate biometric authentication system overall.",
          "th": "หรือเรียกว่า Equal Error Rate (EER) ยิ่งค่าจุดตัดนี้ต่ำเท่าไร ยิ่งแสดงว่าระบบยืนยันตัวตนด้วยชีวมิติมีความแม่นยำโดยรวมสูงมากขึ้นเท่านั้น"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Biometric Performance",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-087-term-zsp",
        "targetId": "MATCH-CC26-087-target-zsp",
        "term": {
          "en": "Zero Standing Privileges (ZSP)",
          "th": "หลักการไม่มีสิทธิ์ระดับสูงค้างถาวร (ZSP)"
        },
        "description": {
          "en": "Access strategy eliminating permanent administrative rights in favor of temporary elevation.",
          "th": "แนวทางควบคุมสิทธิ์ที่ยกเลิกการให้สิทธิ์ผู้ดูแลระบบแบบถาวรแล้วเปลี่ยนเป็นการขอใช้ชั่วคราวเมื่อจำเป็น"
        },
        "explanation": {
          "en": "By keeping privileged accounts at zero permanent admin permissions until an approved just-in-time request occurs, ZSP drastically shrinks the blast radius of credential theft.",
          "th": "การไม่ปล่อยให้มีสิทธิ์ผู้ดูแลระบบค้างอยู่ถาวรและให้ขอเบิกสิทธิ์ชั่วคราวตามงานช่วยลดความเสียหายอย่างมากหากบัญชีถูกขโมย"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Modern Privileged Access",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-087-term-ztna",
        "targetId": "MATCH-CC26-087-target-ztna",
        "term": {
          "en": "Zero Trust Network Access (ZTNA)",
          "th": "การเข้าถึงเครือข่ายแบบไม่ไว้ใจโดยปริยาย (ZTNA)"
        },
        "description": {
          "en": "Remote access model granting verified users per-application connectivity rather than full network entry.",
          "th": "รูปแบบการเข้าถึงระยะไกลที่อนุญาตให้ผู้ใช้ที่ผ่านการตรวจสอบเชื่อมต่อได้เฉพาะแอปที่จำเป็น ไม่ใช่ทั้งเครือข่าย"
        },
        "explanation": {
          "en": "Unlike traditional VPNs that place users on the internal subnet, ZTNA continuously verifies identity and device posture and brokers isolated connections to specific applications.",
          "th": "ต่างจาก VPN แบบดั้งเดิมที่เปิดทางเข้าสู่เครือข่ายภายในกว้าง ๆ โดย ZTNA จะตรวจตัวตนและสภาพอุปกรณ์ต่อเนื่องแล้วเชื่อมให้เฉพาะแอปที่ได้รับอนุญาตเท่านั้น"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Zero Trust Networking",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-087-term-write-blocker",
        "targetId": "MATCH-CC26-087-target-write-blocker",
        "term": {
          "en": "Write Blocker",
          "th": "อุปกรณ์ป้องกันการเขียนทับข้อมูล (Write Blocker)"
        },
        "description": {
          "en": "Forensic tool allowing read-only inspection of seized storage media to preserve evidence.",
          "th": "เครื่องมือทางนิติวิทยาศาสตร์ดิจิทัลที่อนุญาตให้อ่านสื่อเก็บข้อมูลของกลางได้อย่างเดียวเพื่อคงสภาพหลักฐาน"
        },
        "explanation": {
          "en": "Hardware or software write blockers ensure the operating system cannot alter timestamps or metadata on original storage drives while creating a bit-for-bit forensic image.",
          "th": "อุปกรณ์หรือซอฟต์แวร์ป้องกันการเขียนทับช่วยให้ระบบไม่เผลอแก้ไขเวลาหรือเมทาดาทาบนไดรฟ์ต้นฉบับขณะทำสำเนาหลักฐานแบบบิตต่อบิต"
        },
        "domain": 5,
        "objective": "5.3",
        "topic": "Digital Forensics Preservation",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Master precision exam terms: CER is where FAR equals FRR (lower = more accurate); ZSP removes permanent admin rights; ZTNA grants per-app verified access; a Write Blocker preserves original evidence integrity during imaging.",
      "th": "จำคำศัพท์เชิงลึกสำหรับข้อสอบ: CER คือจุดที่ FAR เท่ากับ FRR (ยิ่งต่ำยิ่งแม่น), ZSP คือไม่ให้สิทธิ์แอดมินค้างถาวร, ZTNA ให้สิทธิ์เข้าถึงเฉพาะแอปหลังยืนยันตัวตน และ Write Blocker ป้องกันการเขียนทับสื่อของกลางขณะทำสำเนา"
    }
  },
  {
    "id": "MATCH-CC26-088",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.3",
      "1.4",
      "1.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-088-term-ciso",
        "targetId": "MATCH-CC26-088-target-ciso",
        "term": {
          "en": "Chief Information Security Officer (CISO)",
          "th": "ผู้บริหารสูงสุดด้านความมั่นคงปลอดภัยสารสนเทศ (CISO)"
        },
        "description": {
          "en": "Senior executive responsible for leading an organization's enterprise cybersecurity strategy and program.",
          "th": "ผู้บริหารระดับสูงที่รับผิดชอบการกำหนดทิศทางและนำแผนงานความมั่นคงปลอดภัยไซเบอร์ขององค์กร"
        },
        "explanation": {
          "en": "The CISO aligns security investments with business risk appetite, advises the board, and oversees security governance, risk management, and incident readiness.",
          "th": "CISO ทำหน้าที่เชื่อมโยงการลงทุนด้านความปลอดภัยให้สอดคล้องกับความเสี่ยงที่องค์กรยอมรับได้ รายงานต่อคณะกรรมการ และกำกับดูแลภาพรวมความมั่นคงปลอดภัย"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Security Leadership",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-088-term-security-governance",
        "targetId": "MATCH-CC26-088-target-security-governance",
        "term": {
          "en": "Security Governance",
          "th": "ธรรมาภิบาลความมั่นคงปลอดภัย (Security Governance)"
        },
        "description": {
          "en": "Framework of accountability and oversight aligning security strategy with business objectives.",
          "th": "กรอบความรับผิดชอบและการกำกับดูแลที่เชื่อมโยงกลยุทธ์ความปลอดภัยให้สอดคล้องกับเป้าหมายธุรกิจ"
        },
        "explanation": {
          "en": "Security governance establishes clear leadership roles, policies, compliance oversight, and risk-informed decision-making across the enterprise.",
          "th": "ธรรมาภิบาลความมั่นคงปลอดภัยกำหนดบทบาทความรับผิดชอบ นโยบาย และการตัดสินใจบนฐานความเสี่ยงให้สอดรับกับทิศทางขององค์กร"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Governance Fundamentals",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-088-term-whistleblowing",
        "targetId": "MATCH-CC26-088-target-whistleblowing",
        "term": {
          "en": "Whistleblowing",
          "th": "การแจ้งเบาะแสการกระทำผิด (Whistleblowing)"
        },
        "description": {
          "en": "Reporting unethical, illegal, or unsafe organizational practices through protected channels.",
          "th": "การรายงานพฤติกรรมที่ผิดจริยธรรม ผิดกฎหมาย หรือไม่ปลอดภัยในองค์กรผ่านช่องทางที่ได้รับการคุ้มครอง"
        },
        "explanation": {
          "en": "Protected whistleblowing channels allow employees to escalate serious misconduct or concealed risks ethically without fear of retaliation.",
          "th": "ช่องทางแจ้งเบาะแสที่ปลอดภัยช่วยให้บุคลากรรายงานการทุจริตหรือความเสี่ยงร้ายแรงที่ถูกปกปิดได้อย่างถูกต้องตามจริยธรรมโดยไม่ต้องกลัวการกลั่นแกล้ง"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "Professional Ethics",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-088-term-conflict-of-interest",
        "targetId": "MATCH-CC26-088-target-conflict-of-interest",
        "term": {
          "en": "Conflict of Interest",
          "th": "ผลประโยชน์ทับซ้อน (Conflict of Interest)"
        },
        "description": {
          "en": "Situation where personal or financial ties could bias professional security judgment.",
          "th": "สถานการณ์ที่ความสัมพันธ์ส่วนตัวหรือผลประโยชน์ทางการเงินอาจทำให้การตัดสินใจทางวิชาชีพขาดความเป็นกลาง"
        },
        "explanation": {
          "en": "Under the ISC2 Code of Ethics, security professionals must disclose and avoid conflicts of interest so vendor selection and audit findings remain impartial.",
          "th": "ตามจรรยาบรรณ ISC2 ผู้เชี่ยวชาญต้องเปิดเผยและหลีกเลี่ยงผลประโยชน์ทับซ้อน เพื่อให้การคัดเลือกคู่ค้าและการตรวจสอบมีความเที่ยงธรรม"
        },
        "domain": 1,
        "objective": "1.5",
        "topic": "Professional Ethics",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-088-term-background-check",
        "targetId": "MATCH-CC26-088-target-background-check",
        "term": {
          "en": "Background Check",
          "th": "การตรวจสอบประวัติบุคลากร (Background Check)"
        },
        "description": {
          "en": "Pre-employment screening verifying a candidate's identity, credentials, and past conduct.",
          "th": "การคัดกรองก่อนจ้างงานเพื่อตรวจสอบตัวตน วุฒิการศึกษา และประวัติความประพฤติของผู้สมัคร"
        },
        "explanation": {
          "en": "Background checks act as a preventive administrative control to reduce insider threat risk before granting new hires access to sensitive systems or facilities.",
          "th": "การตรวจสอบประวัติเป็นการควบคุมเชิงบริหารแบบป้องกันที่ช่วยลดความเสี่ยงจากภัยคุกคามภายในก่อนมอบสิทธิ์เข้าถึงข้อมูลหรือพื้นที่สำคัญให้พนักงานใหม่"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Personnel Security Controls",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Security Governance aligns cybersecurity with business objectives under executive leadership like the CISO, while Background Checks, Conflict of Interest policies, and Whistleblowing channels uphold workforce integrity.",
      "th": "Security Governance เชื่อมความปลอดภัยเข้ากับเป้าหมายธุรกิจภายใต้การนำของ CISO ส่วน Background Check การจัดการผลประโยชน์ทับซ้อน และการแจ้งเบาะแสช่วยรักษามาตรฐานจริยธรรมบุคลากร"
    }
  },
  {
    "id": "MATCH-CC26-089",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.2",
      "4.1",
      "5.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-089-term-attack-surface",
        "targetId": "MATCH-CC26-089-target-attack-surface",
        "term": {
          "en": "Attack Surface",
          "th": "พื้นผิวการโจมตี (Attack Surface)"
        },
        "description": {
          "en": "Total set of exposed systems, services, accounts, and interfaces an attacker could target.",
          "th": "ผลรวมของระบบ บริการ บัญชี และช่องทางเชื่อมต่อทั้งหมดที่เปิดรับและอาจถูกผู้โจมตีพุ่งเป้าได้"
        },
        "explanation": {
          "en": "Hardening, disabling unused ports, and removing dormant accounts shrink an organization's attack surface and lower the likelihood of successful intrusion.",
          "th": "การปรับแต่งระบบให้มั่นคง การปิดพอร์ตที่ไม่ใช้ และการลบบัญชีค้างช่วยลดพื้นผิวการโจมตีและลดโอกาสการถูกเจาะระบบ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Exposure Management",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-089-term-walkthrough-test",
        "targetId": "MATCH-CC26-089-target-walkthrough-test",
        "term": {
          "en": "Walkthrough Test",
          "th": "การซ้อมทบทวนแผนทีละขั้นตอน (Walkthrough Test)"
        },
        "description": {
          "en": "Guided discussion where team members step through recovery procedures to spot gaps.",
          "th": "การประชุมทบทวนที่ทีมงานไล่เรียงขั้นตอนแผนกู้คืนทีละขั้นร่วมกันเพื่อหาจุดบกพร่อง"
        },
        "explanation": {
          "en": "Slightly more interactive than an individual checklist review, a walkthrough brings stakeholders together to verify roles and dependencies without touching live systems.",
          "th": "การซ้อมทบทวนทีละขั้นตอนมีความร่วมมือมากกว่าการตรวจเช็กลิสต์เดี่ยว โดยทีมงานมาร่วมไล่บทบาทและความเชื่อมโยงของแผนโดยไม่กระทบระบบจริง"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "BCP & DRP Testing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-089-term-biometric-enrollment",
        "targetId": "MATCH-CC26-089-target-biometric-enrollment",
        "term": {
          "en": "Biometric Enrollment",
          "th": "การลงทะเบียนข้อมูลชีวมิติ (Biometric Enrollment)"
        },
        "description": {
          "en": "Initial process of capturing a user's biological trait and storing a mathematical template.",
          "th": "ขั้นตอนเริ่มต้นในการเก็บลักษณะทางชีวภาพของผู้ใช้แล้วแปลงจัดเก็บเป็นแม่แบบทางคณิตศาสตร์"
        },
        "explanation": {
          "en": "During enrollment, systems store a protected mathematical representation rather than a raw photograph or fingerprint image so future scans can be compared securely.",
          "th": "ระหว่างการลงทะเบียน ระบบจะแปลงลักษณะทางชีวภาพเป็นแม่แบบทางคณิตศาสตร์ที่ได้รับการป้องกัน แทนที่จะเก็บภาพลายนิ้วมือดิบโดยตรง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Biometric Authentication",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-089-term-private-ip-address",
        "targetId": "MATCH-CC26-089-target-private-ip-address",
        "term": {
          "en": "Private IP Address",
          "th": "ที่อยู่ไอพีส่วนบุคคลภายใน (Private IP Address)"
        },
        "description": {
          "en": "Internal RFC 1918 address range used inside local networks and not routable publicly.",
          "th": "ช่วงหมายเลขไอพีภายในตามมาตรฐาน RFC 1918 ที่ใช้ในเครือข่ายส่วนตัวและไม่สามารถวิ่งตรงบนอินเทอร์เน็ตสาธารณะได้"
        },
        "explanation": {
          "en": "Private ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) conserve public IPv4 addresses and require NAT when internal hosts communicate with the public internet.",
          "th": "ช่วงไอพีภายใน (10.x.x.x, 172.16-31.x.x, 192.168.x.x) ช่วยประหยัดไอพีสาธารณะและต้องผ่าน NAT เมื่อเครื่องภายในออกสู่อินเทอร์เน็ต"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "IP Addressing",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-089-term-honeypot",
        "targetId": "MATCH-CC26-089-target-honeypot",
        "term": {
          "en": "Honeypot",
          "th": "ฮันนีพ็อต (Honeypot)"
        },
        "description": {
          "en": "Decoy system deliberately deployed to attract attackers and study their intrusion methods.",
          "th": "ระบบล่อลวงที่ตั้งใจวางไว้เพื่อดึงดูดผู้โจมตีและศึกษารูปแบบวิธีการบุกรุก"
        },
        "explanation": {
          "en": "A honeypot holds no legitimate production traffic, so any interaction with it provides high-confidence early warning and threat intelligence on attacker techniques.",
          "th": "เนื่องจากฮันนีพ็อตไม่มีการใช้งานจริงจากพนักงาน การเชื่อมต่อใด ๆ ที่เข้ามาจึงเป็นสัญญาณเตือนการบุกรุกที่มีความแม่นยำสูงและช่วยให้ศึกษาเทคนิคผู้โจมตีได้"
        },
        "domain": 5,
        "objective": "5.2",
        "topic": "Deception & Detection",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Connect terms across domains: shrink Attack Surface (D1), rehearse plans in a Walkthrough (D2), record Biometric Enrollment templates safely (D3), use RFC 1918 Private IP Addresses internally (D4), and lure attackers with a Honeypot (D5).",
      "th": "เชื่อมโยงทั้ง 5 โดเมน: ลด Attack Surface (D1), ทบทวนแผนผ่าน Walkthrough (D2), เก็บแม่แบบชีวมิติอย่างปลอดภัย (D3), ใช้ Private IP ภายใน (D4) และล่อผู้โจมตีด้วย Honeypot (D5)"
    }
  },
  {
    "id": "MATCH-CC26-090",
    "difficulty": "easy-medium",
    "domainScope": "cross-domain",
    "domains": [
      3,
      4
    ],
    "objectives": [
      "3.2",
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-090-term-iga",
        "targetId": "MATCH-CC26-090-target-iga",
        "term": {
          "en": "Identity Governance and Administration (IGA)",
          "th": "การกำกับดูแลและบริหารอัตลักษณ์ (IGA)"
        },
        "description": {
          "en": "Program automating identity lifecycle workflows, entitlement reviews, and access compliance.",
          "th": "ระบบและกระบวนการอัตโนมัติที่ดูแลวงจรชีวิตบัญชี การทบทวนสิทธิ์ และการปฏิบัติตามนโยบายการเข้าถึง"
        },
        "explanation": {
          "en": "IGA coordinates provisioning, access recertification, separation-of-duties checks, and audit reporting across enterprise applications.",
          "th": "IGA ช่วยเชื่อมโยงการสร้างบัญชี การทบทวนสิทธิ์ตามรอบ การตรวจจับสิทธิ์ขัดแย้ง และการจัดทำรายงานตรวจสอบทั่วทั้งองค์กร"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Identity Governance",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-090-term-ldap",
        "targetId": "MATCH-CC26-090-target-ldap",
        "term": {
          "en": "Lightweight Directory Access Protocol (LDAP)",
          "th": "โปรโตคอลเข้าถึงไดเรกทอรีแบบเบา (LDAP)"
        },
        "description": {
          "en": "Protocol used to query and update user and resource records in a directory.",
          "th": "โปรโตคอลที่ใช้สืบค้นและปรับปรุงข้อมูลบัญชีผู้ใช้และทรัพยากรในระบบไดเรกทอรี"
        },
        "explanation": {
          "en": "LDAP (TCP port 389) powers directory lookups such as Active Directory queries; organizations should enforce LDAPS (port 636) or StartTLS to encrypt credentials in transit.",
          "th": "LDAP (พอร์ต 389) ใช้ค้นหาข้อมูลในไดเรกทอรีอย่าง Active Directory ควรใช้ LDAPS (พอร์ต 636) หรือ StartTLS เพื่อเข้ารหัสข้อมูลรับรองระหว่างส่ง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Directory Protocols",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-090-term-type-1-hypervisor",
        "targetId": "MATCH-CC26-090-target-type-1-hypervisor",
        "term": {
          "en": "Type 1 Hypervisor",
          "th": "ไฮเปอร์ไวเซอร์แบบที่ 1 (Type 1 Hypervisor)"
        },
        "description": {
          "en": "Bare-metal virtualization layer running directly on physical server hardware without a host OS.",
          "th": "ชั้นจำลองเครื่องเสมือนที่ทำงานโดยตรงบนฮาร์ดแวร์เซิร์ฟเวอร์โดยไม่ต้องผ่านระบบปฏิบัติการโฮสต์"
        },
        "explanation": {
          "en": "Type 1 hypervisors (such as ESXi, Hyper-V, or KVM) offer superior performance, isolation, and smaller attack surface for enterprise data centers and public clouds.",
          "th": "ไฮเปอร์ไวเซอร์แบบที่ 1 รันตรงบนฮาร์ดแวร์ จึงมีประสิทธิภาพสูง แยกส่วนปลอดภัยกว่า และมีพื้นผิวการโจมตีเล็กกว่า เหมาะกับศูนย์ข้อมูลและคลาวด์"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Virtualization Architecture",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-090-term-type-2-hypervisor",
        "targetId": "MATCH-CC26-090-target-type-2-hypervisor",
        "term": {
          "en": "Type 2 Hypervisor",
          "th": "ไฮเปอร์ไวเซอร์แบบที่ 2 (Type 2 Hypervisor)"
        },
        "description": {
          "en": "Hosted virtualization software running as an application on top of an existing OS.",
          "th": "ซอฟต์แวร์จำลองเครื่องเสมือนที่ติดตั้งและทำงานเป็นแอปพลิเคชันทับบนระบบปฏิบัติการหลักที่มีอยู่"
        },
        "explanation": {
          "en": "Type 2 hypervisors (such as VirtualBox or VMware Workstation) are convenient for developer laptops and testing labs but inherit risks from the underlying host OS.",
          "th": "ไฮเปอร์ไวเซอร์แบบที่ 2 สะดวกสำหรับการทดลองบนเครื่องส่วนตัว แต่มีภาระทรัพยากรมากกว่าและได้รับผลกระทบหากระบบปฏิบัติการโฮสต์ถูกโจมตี"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Virtualization Architecture",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-090-term-virtual-machine",
        "targetId": "MATCH-CC26-090-target-virtual-machine",
        "term": {
          "en": "Virtual Machine (VM)",
          "th": "เครื่องคอมพิวเตอร์เสมือน (VM)"
        },
        "description": {
          "en": "Software-emulated computer running its own complete guest operating system and applications.",
          "th": "คอมพิวเตอร์จำลองด้วยซอฟต์แวร์ที่รันระบบปฏิบัติการเกสต์และแอปพลิเคชันเต็มรูปแบบของตัวเอง"
        },
        "explanation": {
          "en": "Each VM carries its own guest OS kernel, providing stronger isolation than containers while requiring independent OS patching, hardening, and backup management.",
          "th": "VM แต่ละเครื่องมีระบบปฏิบัติการและเคอร์เนลของตนเอง จึงแยกส่วนได้ชัดเจนกว่าคอนเทนเนอร์ แต่ก็ต้องดูแลแพตช์และสำรองข้อมูลแยกแต่ละเครื่องด้วย"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Virtualization Basics",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Type 1 (Bare-Metal) hypervisors run directly on physical hardware for enterprise/cloud performance, whereas Type 2 (Hosted) hypervisors run on top of a host OS for desktop labs.",
      "th": "Type 1 Hypervisor รันตรงบนฮาร์ดแวร์สำหรับศูนย์ข้อมูลและคลาวด์ ส่วน Type 2 Hypervisor รันทับบนระบบปฏิบัติการโฮสต์ เหมาะกับเครื่องพัฒนาหรือห้องทดลอง"
    }
  },
  {
    "id": "MATCH-CC26-091",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      3
    ],
    "objectives": [
      "3.1",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-091-term-passphrase",
        "targetId": "MATCH-CC26-091-target-passphrase",
        "term": {
          "en": "Passphrase",
          "th": "วลีรหัสผ่าน (Passphrase)"
        },
        "description": {
          "en": "Long sequence of multiple words used instead of a short traditional login secret.",
          "th": "ชุดคำหลายคำที่นำมาเรียงต่อกันเป็นรหัสผ่านแบบยาวแทนรหัสผ่านสั้นแบบดั้งเดิม"
        },
        "explanation": {
          "en": "Passphrases are easier for humans to remember than cryptic short strings while providing significantly greater resistance to brute-force guessing because of their length.",
          "th": "วลีรหัสผ่านจำได้ง่ายกว่าอักขระสุ่มสั้น ๆ แต่มีความต้านทานการสุ่มเดาสูงกว่ามากเนื่องจากมีจำนวนอักขระยาวกว่า"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication Credentials",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-091-term-pin",
        "targetId": "MATCH-CC26-091-target-pin",
        "term": {
          "en": "Personal Identification Number (PIN)",
          "th": "รหัสประจำตัวแบบตัวเลข (PIN)"
        },
        "description": {
          "en": "Short numeric code commonly paired with a payment card or hardware device.",
          "th": "รหัสตัวเลขแบบสั้นที่มักใช้งานควบคู่กับบัตรชำระเงินหรืออุปกรณ์ส่วนตัว"
        },
        "explanation": {
          "en": "A PIN works best as a knowledge factor combined with a possession factor (such as a smart card or smartphone) and strict lockout limits to prevent guessing.",
          "th": "รหัสตัวเลขแบบสั้นควรใช้ร่วมกับสิ่งที่พกพา เช่น บัตรหรือโทรศัพท์ และตั้งจำนวนครั้งในการกรอกผิดเพื่อป้องกันการสุ่มเดา"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Authentication Credentials",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-091-term-deadbolt-lock",
        "targetId": "MATCH-CC26-091-target-deadbolt-lock",
        "term": {
          "en": "Deadbolt Lock",
          "th": "กลอนตายนิรภัย (Deadbolt Lock)"
        },
        "description": {
          "en": "Heavy-duty mechanical door bolt requiring a key or thumb-turn rather than a spring latch.",
          "th": "กลอนประตูเชิงกลแบบแข็งแรงที่ต้องใช้กุญแจหรือบิดเปิดแทนกลอนสปริงทั่วไป"
        },
        "explanation": {
          "en": "Deadbolt locks resist forced entry and shim attacks far better than spring-loaded latches, providing reliable physical protection for server closets and offices.",
          "th": "กลอนตายนิรภัยทนทานต่อการงัดแงะและการสอดแผ่นงัดได้ดีกว่ากลอนสปริง จึงเหมาะสำหรับประตูห้องอุปกรณ์หรือสำนักงานสำคัญ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Locking Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-091-term-cable-lock",
        "targetId": "MATCH-CC26-091-target-cable-lock",
        "term": {
          "en": "Cable Lock",
          "th": "สายเคเบิลล็อกอุปกรณ์ (Cable Lock)"
        },
        "description": {
          "en": "Steel tether securing a laptop or monitor to a desk to deter opportunistic theft.",
          "th": "สายสลิงเหล็กที่ใช้ยึดแล็ปท็อปหรือจอมอนิเตอร์ติดกับโต๊ะทำงานเพื่อป้องปรามการขโมยฉับพลัน"
        },
        "explanation": {
          "en": "Cable locks attach to built-in security slots on workstations, acting as a simple deterrent physical control in open offices, kiosks, and shared spaces.",
          "th": "สายเคเบิลล็อกยึดเข้ากับช่องนิรภัยของเครื่อง ช่วยป้องปรามการหยิบฉวยอุปกรณ์แบบฉับพลันในสำนักงานเปิดหรือพื้นที่สาธารณะ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Asset Protection",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-091-term-privacy-screen",
        "targetId": "MATCH-CC26-091-target-privacy-screen",
        "term": {
          "en": "Privacy Screen",
          "th": "แผ่นกรองแสงกันแอบมองหน้าจอ (Privacy Screen)"
        },
        "description": {
          "en": "Optical filter placed over a display so only someone directly in front can read it.",
          "th": "แผ่นฟิล์มกรองแสงที่ติดบนหน้าจอเพื่อให้มองเห็นเนื้อหาได้เฉพาะผู้ที่นั่งอยู่ตรงหน้าเท่านั้น"
        },
        "explanation": {
          "en": "Privacy screens darken the display from side viewing angles, directly countering shoulder surfing when employees work on sensitive information in public or open offices.",
          "th": "แผ่นกรองแสงทำให้ภาพมืดลงเมื่อมองจากด้านข้าง จึงช่วยป้องกันการแอบมองหน้าจอเมื่อต้องทำงานกับข้อมูลสำคัญในที่สาธารณะหรือโต๊ะทำงานเปิด"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Visual Privacy Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Passphrases build high entropy through length, PINs are short numeric codes often paired with a card or device, and physical endpoint controls (locks, privacy screens) guard devices in public or shared spaces.",
      "th": "Passphrase เพิ่มความแข็งแรงด้วยความยาว, PIN เป็นรหัสตัวเลขสั้นที่มักใช้คู่กับบัตรหรืออุปกรณ์ ส่วนตัวล็อกและแผ่นกรองแสงช่วยปกป้องอุปกรณ์ทางกายภาพในพื้นที่ใช้งานร่วม"
    }
  },
  {
    "id": "MATCH-CC26-092",
    "difficulty": "easy-medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.2",
      "4.2",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-092-term-third-party-risk",
        "targetId": "MATCH-CC26-092-target-third-party-risk",
        "term": {
          "en": "Third-Party Risk",
          "th": "ความเสี่ยงจากบุคคลภายนอกหรือคู่ค้า (Third-Party Risk)"
        },
        "description": {
          "en": "Exposure introduced by outsourcing services, software, or data access to external vendors.",
          "th": "ความเสี่ยงที่เกิดขึ้นจากการว่าจ้างบริการ ซอฟต์แวร์ หรือให้สิทธิ์เข้าถึงข้อมูลแก่ผู้ให้บริการภายนอก"
        },
        "explanation": {
          "en": "Organizations can outsource IT operations, but they can never outsource ultimate accountability for breaches caused by insecure third-party vendors.",
          "th": "องค์กรสามารถจ้างภายนอกดูแลงานไอทีได้ แต่ไม่สามารถโอนความรับผิดชอบสูงสุดต่อลูกค้าและกฎหมายเมื่อคู่ค้าเกิดเหตุข้อมูลรั่วไหลได้"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Vendor Risk Management",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-092-term-full-interruption-test",
        "targetId": "MATCH-CC26-092-target-full-interruption-test",
        "term": {
          "en": "Full-Interruption Test",
          "th": "การทดสอบแบบตัดระบบจริงเต็มรูปแบบ (Full-Interruption Test)"
        },
        "description": {
          "en": "Recovery test that shuts down primary operations to verify complete switchover to backups.",
          "th": "การซ้อมกู้คืนที่ปิดการทำงานของระบบหลักจริงเพื่อพิสูจน์การสลับไปใช้ระบบสำรองแบบเต็มรูปแบบ"
        },
        "explanation": {
          "en": "A full-interruption test provides the highest confidence in disaster recovery readiness, but it carries the greatest risk of business disruption and requires careful scheduling.",
          "th": "การทดสอบแบบตัดระบบจริงให้ความมั่นใจสูงสุดว่าแผนกู้คืนใช้งานได้จริง แต่มีความเสี่ยงต่อการหยุดชะงักสูงสุดจึงต้องวางแผนอย่างรอบคอบ"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "BCP & DRP Testing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-092-term-location-based-access-control",
        "targetId": "MATCH-CC26-092-target-location-based-access-control",
        "term": {
          "en": "Location-Based Access Control",
          "th": "การควบคุมการเข้าถึงตามตำแหน่งที่ตั้ง (Location-Based Access Control)"
        },
        "description": {
          "en": "Policy restricting system logins based on geographic region or approved network coordinates.",
          "th": "นโยบายที่จำกัดสิทธิ์การเข้าสู่ระบบโดยอิงจากภูมิภาคทางภูมิศาสตร์หรือเครือข่ายที่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "Geofencing and IP geolocation policies block logins from unexpected countries or high-risk regions unless an employee has an approved travel exception.",
          "th": "การจำกัดสิทธิ์ตามตำแหน่งหรือภูมิภาคช่วยบล็อกการล็อกอินจากประเทศที่องค์กรไม่มีการดำเนินงาน เว้นแต่จะมีการอนุมัติข้อยกเว้นการเดินทาง"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Contextual Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-092-term-cdn",
        "targetId": "MATCH-CC26-092-target-cdn",
        "term": {
          "en": "Content Delivery Network (CDN)",
          "th": "เครือข่ายกระจายเนื้อหา (CDN)"
        },
        "description": {
          "en": "Geographically distributed edge servers that cache web content closer to users.",
          "th": "กลุ่มเซิร์ฟเวอร์กระจายตามภูมิภาคที่เก็บสำเนาเนื้อหาเว็บไว้ใกล้ผู้ใช้งานเพื่อเพิ่มความเร็วและรองรับโหลด"
        },
        "explanation": {
          "en": "Besides lowering latency, CDNs protect availability by absorbing large volumetric DDoS floods at the network edge before traffic reaches origin servers.",
          "th": "นอกจากช่วยให้โหลดเว็บเร็วขึ้นแล้ว CDN ยังช่วยปกป้องความพร้อมใช้งานด้วยการซับแรงโจมตี DDoS ปริมาณมหาศาลที่ขอบเครือข่ายก่อนถึงเซิร์ฟเวอร์หลัก"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Edge Resilience",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-092-term-fuzzing",
        "targetId": "MATCH-CC26-092-target-fuzzing",
        "term": {
          "en": "Fuzzing",
          "th": "การทดสอบด้วยการป้อนข้อมูลผิดรูป (Fuzzing)"
        },
        "description": {
          "en": "Automated testing technique sending random or malformed inputs to uncover software crashes.",
          "th": "เทคนิคการทดสอบอัตโนมัติที่ส่งข้อมูลสุ่มหรือผิดรูปแบบเข้าสู่โปรแกรมเพื่อค้นหาจุดแครชและช่องโหว่"
        },
        "explanation": {
          "en": "Fuzzing reveals memory corruption, input validation flaws, and unexpected error states that static inspection or standard functional tests often miss.",
          "th": "การป้อนข้อมูลผิดรูปช่วยเปิดเผยข้อบกพร่องด้านการตรวจสอบอินพุตและปัญหาหน่วยความจำที่การทดสอบใช้งานปกติมักมองไม่เห็น"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Application Security Testing",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "A Full-Interruption Test shuts down live operations to verify failover (highest realism and highest risk), CDN caches content at edge nodes and absorbs volumetric floods, and Fuzzing feeds malformed inputs to uncover software crashes.",
      "th": "Full-Interruption Test ตัดระบบจริงเพื่อทดสอบการสลับระบบ (สมจริงสุดแต่เสี่ยงสุด), CDN กระจายเนื้อหาใกล้ผู้ใช้และช่วยซับแรงโจมตี DDoS ส่วน Fuzzing ป้อนข้อมูลผิดรูปเพื่อหาบั๊กและช่องโหว่"
    }
  },
  {
    "id": "MATCH-CC26-093",
    "difficulty": "easy",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1",
      "4.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-093-term-dos",
        "targetId": "MATCH-CC26-093-target-dos",
        "term": {
          "en": "Denial of Service (DoS)",
          "th": "การโจมตีให้ระบบหยุดให้บริการ (DoS)"
        },
        "description": {
          "en": "Attack overwhelming a target system or link so legitimate users cannot access it.",
          "th": "การโจมตีที่ทำให้ระบบหรือแบนด์วิดท์เป้าหมายล้นจนผู้ใช้ตัวจริงไม่สามารถเข้าใช้งานได้"
        },
        "explanation": {
          "en": "A DoS attack targets availability from a single source (unlike a DDoS from many distributed hosts) by exhausting bandwidth, CPU, or connection tables.",
          "th": "การโจมตีแบบ DoS มุ่งทำลายความพร้อมใช้งานโดยยิงโหลดเกินกำลังจากแหล่งเดียว ต่างจาก DDoS ที่ระดมยิงจากหลายเครื่องพร้อมกัน"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Availability Attacks",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-093-term-spoofing",
        "targetId": "MATCH-CC26-093-target-spoofing",
        "term": {
          "en": "Spoofing",
          "th": "การปลอมแปลงตัวตนหรือต้นทาง (Spoofing)"
        },
        "description": {
          "en": "Falsifying a source address, email header, or identity to appear as a trusted entity.",
          "th": "การปลอมแปลงที่อยู่ต้นทาง ส่วนหัวอีเมล หรือตัวตนเพื่อให้ดูเหมือนมาจากแหล่งที่เชื่อถือได้"
        },
        "explanation": {
          "en": "Attackers use IP, MAC, ARP, or email spoofing to bypass naive filters, impersonate executives, or redirect traffic toward malicious systems.",
          "th": "ผู้โจมตีปลอมแปลงไอพี แอดเดรส MAC หรือผู้ส่งอีเมลเพื่อหลบเลี่ยงตัวกรอง แอบอ้างผู้บริหาร หรือเบี่ยงเบนเส้นทางทราฟฟิก"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Attacks",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-093-term-packet-sniffing",
        "targetId": "MATCH-CC26-093-target-packet-sniffing",
        "term": {
          "en": "Packet Sniffing",
          "th": "การดักจับแพ็กเก็ตเครือข่าย (Packet Sniffing)"
        },
        "description": {
          "en": "Capturing and inspecting network traffic frames as they travel across a shared link.",
          "th": "การดักจับและตรวจสอบแพ็กเก็ตข้อมูลที่วิ่งผ่านสายหรือคลื่นเครือข่ายที่ใช้ร่วมกัน"
        },
        "explanation": {
          "en": "While administrators use packet capture legitimately for troubleshooting, attackers exploit unencrypted protocols via sniffing to harvest plaintext passwords and session data.",
          "th": "แม้ผู้ดูแลระบบจะใช้จับแพ็กเก็ตเพื่อวิเคราะห์ปัญหา แต่ผู้โจมตีสามารถแอบดักจับข้อมูลที่ไม่เข้ารหัสเพื่อขโมยรหัสผ่านและข้อมูลสำคัญได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Eavesdropping",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-093-term-port-scanning",
        "targetId": "MATCH-CC26-093-target-port-scanning",
        "term": {
          "en": "Port Scanning",
          "th": "การสแกนพอร์ตเครือข่าย (Port Scanning)"
        },
        "description": {
          "en": "Probing network hosts to discover open TCP or UDP ports and running services.",
          "th": "การส่งสัญญาณตรวจสอบเครื่องบนเครือข่ายเพื่อค้นหาพอร์ต TCP หรือ UDP ที่เปิดอยู่และบริการที่รันอยู่"
        },
        "explanation": {
          "en": "Both defenders (during audits) and attackers (during reconnaissance) use port scanning to map exposed network services and identify potential entry points.",
          "th": "ทั้งฝ่ายป้องกันและผู้โจมตีใช้การสแกนพอร์ตเพื่อสำรวจว่ามีบริการใดเปิดรับการเชื่อมต่ออยู่บ้าง เพื่อประเมินพื้นผิวการโจมตีของระบบ"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Network Reconnaissance",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-093-term-firewall",
        "targetId": "MATCH-CC26-093-target-firewall",
        "term": {
          "en": "Firewall",
          "th": "ไฟร์วอลล์ (Firewall)"
        },
        "description": {
          "en": "Network security device or software filtering incoming and outgoing traffic based on policy.",
          "th": "อุปกรณ์หรือซอฟต์แวร์รักษาความปลอดภัยเครือข่ายที่กรองทราฟฟิกเข้าและออกตามนโยบายที่กำหนด"
        },
        "explanation": {
          "en": "Firewalls enforce trust boundaries between zones—such as the internet, DMZ, and internal network—allowing authorized communications while blocking unwanted traffic.",
          "th": "ไฟร์วอลล์ทำหน้าที่บังคับใช้ขอบเขตความน่าเชื่อถือระหว่างโซนเครือข่าย โดยอนุญาตเฉพาะการสื่อสารที่ตรงตามกฎและปิดกั้นทราฟฟิกที่ไม่พึงประสงค์"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Perimeter Defense",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "DoS disrupts availability, Spoofing fakes identity, Sniffing captures traffic in transit, Port Scanning maps open services, and Firewalls enforce network boundary rules.",
      "th": "DoS ทำให้ระบบล่ม, Spoofing ปลอมตัวตนต้นทาง, Packet Sniffing แอบดักจับทราฟฟิก, Port Scanning สแกนหาพอร์ตเปิด และ Firewall กรองทราฟฟิกตามนโยบาย"
    }
  },
  {
    "id": "MATCH-CC26-094",
    "difficulty": "medium",
    "domainScope": "single-domain",
    "domains": [
      4
    ],
    "objectives": [
      "4.1",
      "4.2",
      "4.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-094-term-sase",
        "targetId": "MATCH-CC26-094-target-sase",
        "term": {
          "en": "Secure Access Service Edge (SASE)",
          "th": "สถาปัตยกรรมความปลอดภัยขอบเครือข่ายบนคลาวด์ (SASE)"
        },
        "description": {
          "en": "Cloud-delivered architecture combining wide-area networking with integrated security services at the edge.",
          "th": "สถาปัตยกรรมบนคลาวด์ที่ผสานระบบเครือข่าย WAN เข้ากับบริการความปลอดภัยหลายชั้นที่ขอบเครือข่าย"
        },
        "explanation": {
          "en": "SASE converges SD-WAN, ZTNA, CASB, secure web gateways, and firewall-as-a-service so remote users and branch offices receive consistent policy enforcement everywhere.",
          "th": "SASE รวม SD-WAN, ZTNA, CASB และไฟร์วอลล์บนคลาวด์เข้าด้วยกัน เพื่อให้พนักงานระยะไกลและสาขาได้รับการบังคับใช้นโยบายความปลอดภัยมาตรฐานเดียวกันทุกที่"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Modern Cloud Network Security",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-094-term-bgp",
        "targetId": "MATCH-CC26-094-target-bgp",
        "term": {
          "en": "Border Gateway Protocol (BGP)",
          "th": "โปรโตคอลเส้นทางระหว่างเครือข่ายอิสระ (BGP)"
        },
        "description": {
          "en": "Core internet routing protocol exchanging reachability paths between autonomous networks.",
          "th": "โปรโตคอลหาเส้นทางหลักของอินเทอร์เน็ตที่แลกเปลี่ยนข้อมูลเส้นทางระหว่างเครือข่ายอิสระขนาดใหญ่"
        },
        "explanation": {
          "en": "BGP steers traffic across ISPs and enterprise edge routers; misconfigurations or BGP hijacking can reroute global internet traffic through unauthorized networks.",
          "th": "BGP ควบคุมการส่งเส้นทางระหว่างผู้ให้บริการอินเทอร์เน็ตและองค์กรขนาดใหญ่ หากตั้งค่าผิดหรือถูกยึดเส้นทาง (BGP Hijacking) ทราฟฟิกอาจถูกเบี่ยงไปเครือข่ายผู้โจมตี"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Internet Routing",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-094-term-dns-poisoning",
        "targetId": "MATCH-CC26-094-target-dns-poisoning",
        "term": {
          "en": "DNS Poisoning",
          "th": "การวางยาแคชระบบแปลงชื่อโดเมน (DNS Poisoning)"
        },
        "description": {
          "en": "Attack injecting falsified IP mappings into a name resolver to redirect users.",
          "th": "การโจมตีที่ฉีดข้อมูลจับคู่ชื่อโดเมนกับไอพีปลอมเข้าสู่ระบบแปลงชื่อเพื่อเบี่ยงเส้นทางผู้ใช้"
        },
        "explanation": {
          "en": "When a DNS cache is poisoned, users typing a legitimate domain name are silently sent to a fraudulent server; DNSSEC protects against forged responses.",
          "th": "เมื่อแคช DNS ถูกปลอมแปลง ผู้ใช้ที่พิมพ์ชื่อเว็บถูกต้องจะถูกพาไปยังเซิร์ฟเวอร์ปลอมโดยไม่รู้ตัว มาตรฐาน DNSSEC ช่วยป้องกันการปลอมคำตอบเหล่านี้ได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "DNS Security",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-094-term-syn-flood",
        "targetId": "MATCH-CC26-094-target-syn-flood",
        "term": {
          "en": "SYN Flood Attack",
          "th": "การโจมตีแบบยิงคำขอเปิดการเชื่อมต่อซ้ำ (SYN Flood)"
        },
        "description": {
          "en": "Attack sending excessive initial TCP handshake requests without completing connections to exhaust resources.",
          "th": "การโจมตีที่ส่งคำขอเริ่มจับมือ TCP จำนวนมหาศาลโดยไม่ตอบกลับขั้นตอนสุดท้ายเพื่อผลาญทรัพยากรเซิร์ฟเวอร์"
        },
        "explanation": {
          "en": "By leaving thousands of half-open TCP connections waiting for final ACK packets, a SYN flood fills server connection queues and blocks legitimate users; SYN cookies help mitigate it.",
          "th": "การเปิดการเชื่อมต่อค้างไว้ครึ่งทางจำนวนมากทำให้คิวเชื่อมต่อของเซิร์ฟเวอร์เต็มจนผู้ใช้จริงเข้าไม่ได้ เทคนิค SYN Cookies ช่วยบรรเทาการโจมตีนี้ได้"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Transport Layer Attacks",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-094-term-full-tunnel-vpn",
        "targetId": "MATCH-CC26-094-target-full-tunnel-vpn",
        "term": {
          "en": "Full-Tunnel VPN",
          "th": "วีพีเอ็นแบบส่งผ่านอุโมงค์ทั้งหมด (Full-Tunnel VPN)"
        },
        "description": {
          "en": "Remote connection routing all client internet and corporate traffic through the encrypted tunnel.",
          "th": "การเชื่อมต่อระยะไกลที่บังคับส่งทราฟฟิกทั้งองค์กรและอินเทอร์เน็ตทั่วไปของเครื่องลูกข่ายผ่านอุโมงค์เข้ารหัสทั้งหมด"
        },
        "explanation": {
          "en": "Compared with a split-tunnel VPN, a full-tunnel VPN ensures every packet receives corporate firewall and DLP inspection, at the cost of higher central bandwidth demand.",
          "th": "เทียบกับ Split-Tunnel แล้ว Full-Tunnel VPN ทำให้ทราฟฟิกทุกแพ็กเก็ตผ่านการตรวจของไฟร์วอลล์และ DLP องค์กร แต่ใช้แบนด์วิดท์ส่วนกลางสูงกว่า"
        },
        "domain": 4,
        "objective": "4.2",
        "topic": "Remote Access Architecture",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      }
    ],
    "examTip": {
      "en": "Differentiate network defenses and attacks: SASE unifies cloud security with SD-WAN, BGP routes between autonomous systems, DNS Poisoning corrupts name-to-IP mappings, SYN Flood exhausts half-open TCP handshakes, and Full-Tunnel VPN routes ALL traffic through the corporate tunnel.",
      "th": "แยกแยะการป้องกันและการโจมตีเครือข่าย: SASE รวมความปลอดภัยคลาวด์กับ SD-WAN, BGP หาเส้นทางระหว่างเครือข่ายอิสระ, DNS Poisoning ปลอมผลแปลงชื่อโดเมน, SYN Flood ยิงขอเปิด TCP ค้างไว้ และ Full-Tunnel VPN ส่งทราฟฟิกทั้งหมดผ่านอุโมงค์องค์กร"
    }
  },
  {
    "id": "MATCH-CC26-095",
    "difficulty": "easy",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2
    ],
    "objectives": [
      "1.2",
      "2.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-095-term-risk-assessment",
        "targetId": "MATCH-CC26-095-target-risk-assessment",
        "term": {
          "en": "Risk Assessment",
          "th": "การประเมินความเสี่ยง (Risk Assessment)"
        },
        "description": {
          "en": "Structured process of identifying threats, vulnerabilities, likelihood, and potential business impact.",
          "th": "กระบวนการที่เป็นระบบในการระบุภัยคุกคาม ช่องโหว่ โอกาสเกิด และผลกระทบทางธุรกิจที่อาจเกิดขึ้น"
        },
        "explanation": {
          "en": "Risk assessment gives decision-makers an evidence-based understanding of current risk exposure before selecting controls or risk treatment options.",
          "th": "การประเมินความเสี่ยงช่วยให้ผู้บริหารเห็นภาพรวมความเสี่ยงอย่างมีหลักฐาน ก่อนตัดสินใจเลือกมาตรการควบคุมหรือวิธีจัดการความเสี่ยง"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk Management Process",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-095-term-risk-treatment",
        "targetId": "MATCH-CC26-095-target-risk-treatment",
        "term": {
          "en": "Risk Treatment",
          "th": "การจัดการความเสี่ยง (Risk Treatment)"
        },
        "description": {
          "en": "Selecting and implementing a response option—mitigate, transfer, avoid, or accept—for evaluated risk.",
          "th": "การเลือกและดำเนินการตามแนวทางตอบสนองความเสี่ยงที่ประเมินแล้ว ได้แก่ ลด โอน หลีกเลี่ยง หรือยอมรับ"
        },
        "explanation": {
          "en": "After risk assessment quantifies or ranks exposure, risk treatment aligns each risk with the organization's risk appetite through one of the four classic strategies.",
          "th": "หลังจากประเมินความเสี่ยงแล้ว การจัดการความเสี่ยงจะเลือกใช้หนึ่งในสี่กลยุทธ์หลักให้สอดคล้องกับระดับความเสี่ยงที่องค์กรยอมรับได้"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk Management Process",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-095-term-crisis-communication-plan",
        "targetId": "MATCH-CC26-095-target-crisis-communication-plan",
        "term": {
          "en": "Crisis Communication Plan",
          "th": "แผนการสื่อสารในภาวะวิกฤต (Crisis Communication Plan)"
        },
        "description": {
          "en": "Predefined procedures for notifying employees, customers, regulators, and media during major disruptions.",
          "th": "ขั้นตอนที่กำหนดไว้ล่วงหน้าสำหรับการแจ้งเตือนพนักงาน ลูกค้า หน่วยงานกำกับ และสื่อมวลชนเมื่อเกิดวิกฤตร้ายแรง"
        },
        "explanation": {
          "en": "A crisis communication plan designates authorized spokespeople and backup contact channels so organizations deliver accurate, coordinated updates when normal email or phones fail.",
          "th": "แผนสื่อสารภาวะวิกฤตกำหนดผู้แถลงข่าวอย่างเป็นทางการและช่องทางติดต่อสำรอง เพื่อให้สื่อสารได้อย่างแม่นยำและเป็นเอกภาพแม้อีเมลหรือโทรศัพท์หลักใช้งานไม่ได้"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Business Continuity Communications",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-095-term-mobile-recovery-site",
        "targetId": "MATCH-CC26-095-target-mobile-recovery-site",
        "term": {
          "en": "Mobile Recovery Site",
          "th": "ศูนย์กู้คืนแบบเคลื่อนที่ (Mobile Recovery Site)"
        },
        "description": {
          "en": "Self-contained trailer equipped with power, servers, and workstations transported to a disaster location.",
          "th": "รถพ่วงหรือตู้คอนเทนเนอร์ที่มีไฟฟ้า เซิร์ฟเวอร์ และโต๊ะทำงานครบชุดซึ่งขนย้ายไปยังพื้นที่เกิดภัยได้"
        },
        "explanation": {
          "en": "Mobile sites provide flexible temporary operations when fixed buildings are damaged, though deployment depends on road access, parking space, and utility hookups.",
          "th": "ศูนย์กู้คืนแบบเคลื่อนที่ให้ความยืดหยุ่นเมื่ออาคารหลักเสียหาย แต่ต้องคำนึงถึงเส้นทางขนส่ง พื้นที่จอด และการเชื่อมต่อสาธารณูปโภค"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Alternate Recovery Facilities",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-095-term-reciprocal-agreement",
        "targetId": "MATCH-CC26-095-target-reciprocal-agreement",
        "term": {
          "en": "Reciprocal Agreement",
          "th": "ข้อตกลงช่วยเหลือด้านสถานที่ซึ่งกันและกัน (Reciprocal Agreement)"
        },
        "description": {
          "en": "Mutual arrangement where two organizations agree to share computing facilities during a disaster.",
          "th": "ข้อตกลงร่วมกันระหว่างสององค์กรในการแบ่งปันพื้นที่และระบบคอมพิวเตอร์ให้ใช้งานเมื่อฝ่ายใดฝ่ายหนึ่งประสบภัย"
        },
        "explanation": {
          "en": "Reciprocal agreements cost little upfront, but they are difficult to enforce and fail if both organizations are hit by the same regional disaster or lack spare capacity.",
          "th": "ข้อตกลงลักษณะนี้มีต้นทุนเริ่มต้นต่ำ แต่มักมีข้อจำกัดด้านความจุสำรอง การรักษาความลับ และใช้งานไม่ได้หากทั้งสององค์กรประสบภัยภูมิภาคเดียวกัน"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "Alternate Recovery Facilities",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      }
    ],
    "examTip": {
      "en": "Risk Assessment identifies and rates risks before Risk Treatment decides how to handle them; for recovery, Mobile Sites roll in on trailers while Reciprocal Agreements share facilities with a partner.",
      "th": "Risk Assessment คือการระบุและประเมินความเสี่ยงก่อนเข้าสู่ Risk Treatment ที่เลือกวิธีจัดการ ส่วนด้านกู้คืน Mobile Site คือศูนย์เคลื่อนที่ และ Reciprocal Agreement คือข้อตกลงสลับใช้พื้นที่กับพันธมิตร"
    }
  },
  {
    "id": "MATCH-CC26-096",
    "difficulty": "easy-medium",
    "domainScope": "single-domain",
    "domains": [
      1
    ],
    "objectives": [
      "1.2",
      "1.3"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-096-term-control-effectiveness",
        "targetId": "MATCH-CC26-096-target-control-effectiveness",
        "term": {
          "en": "Control Effectiveness",
          "th": "ประสิทธิผลของมาตรการควบคุม (Control Effectiveness)"
        },
        "description": {
          "en": "Degree to which an implemented safeguard actually reduces risk as intended.",
          "th": "ระดับที่มาตรการควบคุมที่ติดตั้งไว้สามารถลดความเสี่ยงได้จริงตามวัตถุประสงค์ที่กำหนด"
        },
        "explanation": {
          "en": "Having a control on paper is insufficient; testing and metrics confirm whether the safeguard operates reliably and genuinely lowers residual risk.",
          "th": "การมีมาตรการควบคุมเพียงในเอกสารยังไม่พอ ต้องมีการทดสอบและตัวชี้วัดยืนยันว่ามาตรการนั้นทำงานได้จริงและลดความเสี่ยงคงเหลือได้ตามเป้า"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Control Evaluation",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-096-term-security-audit",
        "targetId": "MATCH-CC26-096-target-security-audit",
        "term": {
          "en": "Security Audit",
          "th": "การตรวจสอบความมั่นคงปลอดภัย (Security Audit)"
        },
        "description": {
          "en": "Independent systematic examination evaluating whether controls meet defined standards and policies.",
          "th": "การตรวจสอบอย่างอิสระและเป็นระบบเพื่อประเมินว่ามาตรการควบคุมเป็นไปตามมาตรฐานและนโยบายที่กำหนดหรือไม่"
        },
        "explanation": {
          "en": "Security audits gather objective evidence through interviews, configuration checks, and log reviews to verify compliance and uncover control deficiencies.",
          "th": "การตรวจสอบความมั่นคงปลอดภัยรวบรวมหลักฐานเชิงประจักษ์ผ่านการสัมภาษณ์ ตรวจการตั้งค่า และตรวจล็อก เพื่อยืนยันการปฏิบัติตามเกณฑ์และชี้จุดบกพร่อง"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Assurance & Auditing",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-096-term-threat-landscape",
        "targetId": "MATCH-CC26-096-target-threat-landscape",
        "term": {
          "en": "Threat Landscape",
          "th": "ภูมิทัศน์ภัยคุกคาม (Threat Landscape)"
        },
        "description": {
          "en": "Overall collection of current and emerging cyber threats facing an organization or sector.",
          "th": "ภาพรวมของภัยคุกคามทางไซเบอร์ทั้งในปัจจุบันและที่กำลังเกิดขึ้นใหม่ซึ่งองค์กรหรืออุตสาหกรรมกำลังเผชิญ"
        },
        "explanation": {
          "en": "Tracking changes in the threat landscape—such as evolving ransomware tactics or AI-assisted phishing—helps leaders update risk assessments and defensive priorities.",
          "th": "การติดตามภูมิทัศน์ภัยคุกคามที่เปลี่ยนแปลงอยู่เสมอช่วยให้ผู้บริหารปรับปรุงการประเมินความเสี่ยงและจัดลำดับมาตรการป้องกันได้ทันสถานการณ์"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Threat Analysis",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-096-term-impact-rating",
        "targetId": "MATCH-CC26-096-target-impact-rating",
        "term": {
          "en": "Impact Rating",
          "th": "ระดับความรุนแรงของผลกระทบ (Impact Rating)"
        },
        "description": {
          "en": "Assessment score estimating the severity of business harm if a threat succeeds.",
          "th": "คะแนนหรือระดับประเมินความรุนแรงของความเสียหายต่อธุรกิจหากภัยคุกคามเกิดขึ้นสำเร็จ"
        },
        "explanation": {
          "en": "Impact ratings consider financial loss, operational downtime, regulatory penalties, safety, and reputational damage alongside likelihood when ranking risks.",
          "th": "ระดับผลกระทบพิจารณาทั้งความเสียหายทางการเงิน การหยุดชะงักของงาน ค่าปรับตามกฎหมาย ความปลอดภัย และชื่อเสียง ควบคู่กับโอกาสเกิดเหตุ"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Risk Analysis Components",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-096-term-directive-control",
        "targetId": "MATCH-CC26-096-target-directive-control",
        "term": {
          "en": "Directive Control",
          "th": "การควบคุมเชิงชี้นำ (Directive Control)"
        },
        "description": {
          "en": "Safeguard that specifies acceptable behavior through policies, signs, or formal instructions.",
          "th": "มาตรการที่กำหนดและชี้นำพฤติกรรมที่เหมาะสมผ่านนโยบาย ป้ายแจ้งเตือน หรือคำสั่งอย่างเป็นทางการ"
        },
        "explanation": {
          "en": "Examples include \"Authorized Personnel Only\" signs and data-handling policies; directive controls instruct people what is expected, often paired with preventive or detective controls.",
          "th": "ตัวอย่างเช่น ป้าย \"เฉพาะเจ้าหน้าที่ที่ได้รับอนุญาต\" หรือนโยบายจัดการข้อมูล ทำหน้าที่บอกแนวทางปฏิบัติที่ถูกต้อง โดยมักใช้คู่กับมาตรการป้องกันหรือตรวจจับ"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Security Control Categories",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      }
    ],
    "examTip": {
      "en": "Directive Controls guide compliant behavior via policies and signs; Security Audits independently verify compliance and Control Effectiveness; Impact Rating measures consequence severity.",
      "th": "Directive Control ชี้นำให้ปฏิบัติตามข้อกำหนดผ่านนโยบายหรือป้ายแจ้งเตือน, Security Audit ตรวจสอบความถูกต้องอย่างอิสระเพื่อยืนยันประสิทธิผลการควบคุม และ Impact Rating วัดระดับความรุนแรงของผลกระทบ"
    }
  },
  {
    "id": "MATCH-CC26-097",
    "difficulty": "medium",
    "domainScope": "cross-domain",
    "domains": [
      1,
      2,
      3,
      5
    ],
    "objectives": [
      "1.4",
      "2.2",
      "3.2",
      "5.1"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-097-term-coppa",
        "targetId": "MATCH-CC26-097-target-coppa",
        "term": {
          "en": "Children's Online Privacy Protection Act (COPPA)",
          "th": "กฎหมายคุ้มครองความเป็นส่วนตัวเด็กออนไลน์ (COPPA)"
        },
        "description": {
          "en": "U.S. law restricting websites from collecting personal data from children under age 13.",
          "th": "กฎหมายสหรัฐที่จำกัดไม่ให้เว็บไซต์เก็บข้อมูลส่วนบุคคลของเด็กอายุต่ำกว่า 13 ปีโดยไม่ได้รับความยินยอมจากผู้ปกครอง"
        },
        "explanation": {
          "en": "COPPA requires verifiable parental consent, clear privacy notices, and strict data minimization whenever online services target or knowingly collect data from young children.",
          "th": "COPPA บังคับให้ขอความยินยอมจากผู้ปกครองที่ตรวจสอบได้ แสดงประกาศความเป็นส่วนตัวชัดเจน และเก็บข้อมูลเด็กให้น้อยที่สุดเท่าที่จำเป็น"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Privacy Regulations",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-097-term-supply-chain-risk",
        "targetId": "MATCH-CC26-097-target-supply-chain-risk",
        "term": {
          "en": "Supply Chain Risk",
          "th": "ความเสี่ยงในห่วงโซ่อุปทาน (Supply Chain Risk)"
        },
        "description": {
          "en": "Exposure arising from compromised third-party hardware, software libraries, or upstream vendor updates.",
          "th": "ความเสี่ยงที่เกิดจากฮาร์ดแวร์ ซอฟต์แวร์ไลบรารี หรืออัปเดตจากคู่ค้าต้นน้ำถูกแทรกแซง"
        },
        "explanation": {
          "en": "Attackers increasingly target software build pipelines or trusted vendor updates to infect thousands of downstream customers simultaneously.",
          "th": "ผู้โจมตีมักเจาะกระบวนการผลิตซอฟต์แวร์หรือช่องทางอัปเดตของคู่ค้าที่เชื่อถือได้ เพื่อกระจายมัลแวร์ไปยังลูกค้าปลายทางจำนวนมากในคราวเดียว"
        },
        "domain": 2,
        "objective": "2.2",
        "topic": "Supply Chain Governance",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-097-term-break-glass-account",
        "targetId": "MATCH-CC26-097-target-break-glass-account",
        "term": {
          "en": "Break-Glass Account",
          "th": "บัญชีฉุกเฉินกรณีวิกฤต (Break-Glass Account)"
        },
        "description": {
          "en": "Highly monitored emergency administrative login reserved for use when normal identity systems fail.",
          "th": "บัญชีผู้ดูแลระบบฉุกเฉินที่มีการเฝ้าระวังเข้มงวดและสงวนไว้ใช้เมื่อระบบยืนยันตัวตนปกติล่มเท่านั้น"
        },
        "explanation": {
          "en": "Break-glass credentials are stored offline or in sealed vaults, trigger immediate security alerts whenever used, and require mandatory password rotation afterward.",
          "th": "บัญชีฉุกเฉินจะถูกเก็บอย่างปลอดภัยนอกระบบปกติ แจ้งเตือนทีมความปลอดภัยทันทีที่มีการใช้งาน และต้องเปลี่ยนรหัสผ่านใหม่ทุกครั้งหลังใช้งานเสร็จ"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Emergency Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-097-term-key-escrow",
        "targetId": "MATCH-CC26-097-target-key-escrow",
        "term": {
          "en": "Key Escrow",
          "th": "การฝากเก็บรักษากุญแจเข้ารหัสกับบุคคลที่สาม (Key Escrow)"
        },
        "description": {
          "en": "Arrangement storing backup decryption keys with a trusted party for authorized recovery.",
          "th": "กระบวนการฝากสำรองกุญแจถอดรหัสไว้กับฝ่ายที่เชื่อถือได้เพื่อให้สามารถกู้คืนข้อมูลได้เมื่อได้รับอนุญาต"
        },
        "explanation": {
          "en": "Key escrow prevents permanent data loss if an employee departs or loses a key, while requiring strict split-custody controls so the escrowed key itself is not abused.",
          "th": "การฝากกุญแจช่วยป้องกันข้อมูลสูญหายถาวรหากพนักงานลาออกหรือทำคีย์หาย แต่ต้องมีการควบคุมแบบแบ่งความรับผิดชอบเพื่อไม่ให้กุญแจสำรองถูกนำไปใช้ในทางมิชอบ"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Cryptographic Key Management",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      },
      {
        "termId": "MATCH-CC26-097-term-crl",
        "targetId": "MATCH-CC26-097-target-crl",
        "term": {
          "en": "Certificate Revocation List (CRL)",
          "th": "รายชื่อใบรับรองดิจิทัลที่ถูกเพิกถอน (CRL)"
        },
        "description": {
          "en": "Signed file published by an issuing authority listing digital certificates invalidated before expiry.",
          "th": "ไฟล์ที่มีลายเซ็นดิจิทัลซึ่งหน่วยงานออกใบรับรองเผยแพร่เพื่อระบุใบรับรองที่ถูกยกเลิกก่อนหมดอายุ"
        },
        "explanation": {
          "en": "If a private key is compromised, the CA adds the certificate serial number to the CRL (or serves real-time status via OCSP) so browsers stop trusting it.",
          "th": "หากกุญแจส่วนตัวรั่วไหล หน่วยงาน CA จะเพิ่มหมายเลขใบรับรองลงใน CRL (หรือตรวจสอบแบบเรียลไทม์ผ่าน OCSP) เพื่อให้เบราว์เซอร์หยุดเชื่อถือใบรับรองนั้น"
        },
        "domain": 5,
        "objective": "5.1",
        "topic": "Public Key Infrastructure",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "COPPA protects children under 13 online, Supply Chain Risk stems from upstream components/vendors, Break-Glass Accounts handle rare emergencies under heavy auditing, Key Escrow enables authorized key recovery, and CRLs list revoked certificates.",
      "th": "COPPA คุ้มครองเด็กอายุต่ำกว่า 13 ปีออนไลน์, Supply Chain Risk มาจากชิ้นส่วนหรือคู่ค้าต้นน้ำ, Break-Glass ใช้เฉพาะเหตุฉุกเฉินพร้อมบันทึกเข้มงวด, Key Escrow เก็บสำรองกุญแจสำหรับกู้คืน และ CRL แสดงรายชื่อใบรับรองที่ถูกเพิกถอน"
    }
  },
  {
    "id": "MATCH-CC26-098",
    "difficulty": "easy",
    "domainScope": "cross-domain",
    "domains": [
      1,
      3
    ],
    "objectives": [
      "1.3",
      "1.4",
      "3.1",
      "3.2"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-098-term-security-control",
        "targetId": "MATCH-CC26-098-target-security-control",
        "term": {
          "en": "Security Control",
          "th": "มาตรการควบคุมความปลอดภัย (Security Control)"
        },
        "description": {
          "en": "Safeguard or countermeasure implemented to avoid, detect, or minimize security risks.",
          "th": "มาตรการป้องกันหรือรับมือที่นำมาใช้เพื่อหลีกเลี่ยง ตรวจจับ หรือลดความเสี่ยงด้านความปลอดภัย"
        },
        "explanation": {
          "en": "Security controls are grouped by type (administrative, technical, physical) and function (preventive, detective, corrective, deterrent, compensating, recovery).",
          "th": "มาตรการควบคุมความปลอดภัยแบ่งได้ทั้งตามประเภท (บริหาร เทคนิค กายภาพ) และตามหน้าที่ (ป้องกัน ตรวจจับ แก้ไข ป้องปราม ชดเชย กู้คืน)"
        },
        "domain": 1,
        "objective": "1.3",
        "topic": "Control Fundamentals",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-098-term-privacy-notice",
        "targetId": "MATCH-CC26-098-target-privacy-notice",
        "term": {
          "en": "Privacy Notice",
          "th": "ประกาศแจ้งความเป็นส่วนตัว (Privacy Notice)"
        },
        "description": {
          "en": "Public statement informing individuals what personal data is collected and how it is used.",
          "th": "ประกาศสาธารณะที่แจ้งให้บุคคลทราบว่ามีการเก็บข้อมูลส่วนบุคคลใดบ้างและนำไปใช้อย่างไร"
        },
        "explanation": {
          "en": "Transparent privacy notices fulfill core fair-information principles under laws like GDPR and CCPA by letting data subjects understand retention, sharing, and opt-out rights.",
          "th": "ประกาศความเป็นส่วนตัวที่โปร่งใสช่วยให้เจ้าของข้อมูลทราบถึงวัตถุประสงค์ ระยะเวลาเก็บ การแบ่งปัน และสิทธิ์ของตนตามกฎหมายอย่าง GDPR และ CCPA"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Privacy Governance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-098-term-account-provisioning-approval",
        "targetId": "MATCH-CC26-098-target-account-provisioning-approval",
        "term": {
          "en": "Account Provisioning Approval",
          "th": "การอนุมัติสร้างบัญชีผู้ใช้ (Account Provisioning Approval)"
        },
        "description": {
          "en": "Formal manager or owner sign-off required before creating a user account or granting privileges.",
          "th": "การอนุมัติอย่างเป็นทางการจากผู้จัดการหรือเจ้าของระบบก่อนสร้างบัญชีหรือมอบสิทธิ์ให้ผู้ใช้"
        },
        "explanation": {
          "en": "Requiring documented approval before provisioning prevents unauthorized accounts, enforces least privilege from day one, and leaves an auditable governance record.",
          "th": "การบังคับให้มีผู้อนุมัติก่อนเปิดบัญชีช่วยป้องกันบัญชีเถื่อน บังคับใช้หลักสิทธิ์เท่าที่จำเป็นตั้งแต่วันแรก และมีหลักฐานตรวจสอบย้อนหลังได้"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Access Provisioning",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-098-term-role-assignment",
        "targetId": "MATCH-CC26-098-target-role-assignment",
        "term": {
          "en": "Role Assignment",
          "th": "การกำหนดบทบาทสิทธิ์ (Role Assignment)"
        },
        "description": {
          "en": "Mapping a user to a predefined job group that carries standardized system permissions.",
          "th": "การจัดสรรผู้ใช้เข้าสู่กลุ่มตำแหน่งงานที่กำหนดไว้ล่วงหน้าซึ่งมีชุดสิทธิ์มาตรฐานรองรับ"
        },
        "explanation": {
          "en": "Assigning permissions via roles rather than individual user tweaks simplifies administration, improves consistency, and makes periodic access reviews much faster.",
          "th": "การมอบสิทธิ์ผ่านบทบาทงานแทนการปรับรายบุคคลช่วยให้บริหารจัดการง่าย มีมาตรฐานเดียวกัน และทบทวนสิทธิ์ตามรอบได้รวดเร็วขึ้น"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Role-Based Administration",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-098-term-clean-desk-policy",
        "targetId": "MATCH-CC26-098-target-clean-desk-policy",
        "term": {
          "en": "Clean Desk Policy",
          "th": "นโยบายโต๊ะทำงานสะอาดปลอดเอกสารลับ (Clean Desk Policy)"
        },
        "description": {
          "en": "Workplace rule requiring employees to lock away sensitive papers and media when unattended.",
          "th": "กฎระเบียบในที่ทำงานที่กำหนดให้พนักงานเก็บเอกสารสำคัญและสื่อบันทึกข้อมูลเข้าที่ล็อกเมื่อไม่อยู่ที่โต๊ะ"
        },
        "explanation": {
          "en": "A clean desk policy prevents cleaning crews, visitors, or unauthorized coworkers from viewing or taking printed passwords, contracts, or removable drives left in the open.",
          "th": "นโยบายโต๊ะทำงานสะอาดช่วยป้องกันไม่ให้ผู้มาติดต่อหรือผู้ไม่มีสิทธิ์มองเห็นหรือหยิบฉวยเอกสารลับ รหัสผ่าน หรือแฟลชไดรฟ์ที่วางทิ้งไว้บนโต๊ะ"
        },
        "domain": 3,
        "objective": "3.1",
        "topic": "Physical Workplace Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      }
    ],
    "examTip": {
      "en": "Security Controls reduce risk, Privacy Notices inform individuals how personal data is used, Approval and Role Assignment govern logical access, and Clean Desk Policies stop casual physical viewing of papers.",
      "th": "Security Control ช่วยลดความเสี่ยง, Privacy Notice แจ้งวิธีใช้ข้อมูลแก่เจ้าของข้อมูล, การอนุมัติและกำหนดบทบาทคุมสิทธิ์เชิงตรรกะ และ Clean Desk Policy ป้องกันข้อมูลเอกสารรั่วไหลบนโต๊ะทำงาน"
    }
  },
  {
    "id": "MATCH-CC26-099",
    "difficulty": "easy",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.2",
      "2.1",
      "3.2",
      "4.1",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-099-term-insider-threat",
        "targetId": "MATCH-CC26-099-target-insider-threat",
        "term": {
          "en": "Insider Threat",
          "th": "ภัยคุกคามจากบุคคลภายใน (Insider Threat)"
        },
        "description": {
          "en": "Security danger posed by employees, contractors, or partners who hold authorized internal access.",
          "th": "อันตรายด้านความปลอดภัยที่เกิดจากพนักงาน ผู้รับเหมา หรือคู่ค้าที่มีสิทธิ์เข้าถึงระบบภายในอยู่แล้ว"
        },
        "explanation": {
          "en": "Insider threats can be malicious (sabotage or data theft) or accidental (phishing mistakes or misconfigurations), making least privilege and monitoring essential.",
          "th": "ภัยคุกคามจากคนในอาจเกิดจากเจตนาร้ายหรือความประมาทโดยไม่ตั้งใจ การจำกัดสิทธิ์เท่าที่จำเป็นและการเฝ้าระวังพฤติกรรมจึงสำคัญมาก"
        },
        "domain": 1,
        "objective": "1.2",
        "topic": "Threat Categories",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-099-term-checklist-review",
        "targetId": "MATCH-CC26-099-target-checklist-review",
        "term": {
          "en": "Checklist Review",
          "th": "การทบทวนแผนด้วยรายการตรวจสอบ (Checklist Review)"
        },
        "description": {
          "en": "Simplest continuity review where staff read recovery plans individually to verify completeness.",
          "th": "การทบทวนแผนความต่อเนื่องแบบพื้นฐานที่สุดโดยให้เจ้าหน้าที่อ่านเอกสารแผนเพื่อตรวจสอบความครบถ้วน"
        },
        "explanation": {
          "en": "A checklist review is inexpensive and causes zero operational disruption, catching outdated contact numbers or missing steps before more intensive exercises.",
          "th": "การตรวจด้วยเช็กลิสต์ใช้ต้นทุนต่ำและไม่กระทบระบบจริง เหมาะสำหรับตรวจเบอร์ติดต่อหรือขั้นตอนที่ล้าสมัยก่อนขยับไปสู่การซ้อมระดับสูงขึ้น"
        },
        "domain": 2,
        "objective": "2.1",
        "topic": "BCP & DRP Testing",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-099-term-account-recovery",
        "targetId": "MATCH-CC26-099-target-account-recovery",
        "term": {
          "en": "Account Recovery",
          "th": "กระบวนการกู้คืนบัญชีผู้ใช้ (Account Recovery)"
        },
        "description": {
          "en": "Verified workflow enabling locked-out users to regain access without weakening authentication security.",
          "th": "ขั้นตอนที่ผ่านการยืนยันตัวตนเพื่อให้ผู้ใช้ที่ถูกล็อกหรือลืมรหัสผ่านกลับเข้าใช้งานได้โดยไม่ลดทอนความปลอดภัย"
        },
        "explanation": {
          "en": "Weak account recovery (like guessable security questions) lets attackers bypass strong passwords and MFA, so help desks must verify identity strictly before resetting credentials.",
          "th": "ขั้นตอนกู้คืนบัญชีที่หละหลวม เช่น คำถามกันลืมที่เดาง่าย อาจทำให้ผู้โจมตีข้ามผ่าน MFA ได้ จึงต้องตรวจสอบตัวตนอย่างเข้มงวดก่อนรีเซ็ตรหัสผ่าน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Identity Support Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-099-term-wireless-encryption",
        "targetId": "MATCH-CC26-099-target-wireless-encryption",
        "term": {
          "en": "Wireless Encryption",
          "th": "การเข้ารหัสสัญญาณไร้สาย (Wireless Encryption)"
        },
        "description": {
          "en": "Cryptographic protection scrambling Wi-Fi radio traffic to prevent unauthorized eavesdropping.",
          "th": "การป้องกันเชิงรหัสลับที่แปลงข้อมูลคลื่นวิทยุ Wi-Fi เพื่อป้องกันการแอบดักฟังโดยไม่ได้รับอนุญาต"
        },
        "explanation": {
          "en": "Modern wireless networks should use WPA3 (or at minimum WPA2-AES) and avoid deprecated WEP or TKIP standards that attackers can crack rapidly.",
          "th": "เครือข่ายไร้สายสมัยใหม่ควรใช้ WPA3 หรืออย่างน้อย WPA2-AES และหลีกเลี่ยงมาตรฐานเก่าอย่าง WEP ที่ถูกถอดรหัสได้ง่าย"
        },
        "domain": 4,
        "objective": "4.1",
        "topic": "Wireless Security",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-099-term-vulnerability-scanner",
        "targetId": "MATCH-CC26-099-target-vulnerability-scanner",
        "term": {
          "en": "Vulnerability Scanner",
          "th": "เครื่องมือสแกนหาช่องโหว่ (Vulnerability Scanner)"
        },
        "description": {
          "en": "Automated tool probing systems and applications to identify known security weaknesses.",
          "th": "เครื่องมืออัตโนมัติที่ตรวจสอบระบบและแอปพลิเคชันเพื่อค้นหาช่องโหว่ด้านความปลอดภัยที่ทราบอยู่แล้ว"
        },
        "explanation": {
          "en": "Vulnerability scanners compare installed software versions and settings against CVE databases to generate prioritized remediation reports without exploiting targets.",
          "th": "เครื่องมือสแกนช่องโหว่เทียบเวอร์ชันซอฟต์แวร์และการตั้งค่ากับฐานข้อมูล CVE เพื่อออกรายงานจัดลำดับการแก้ไขโดยไม่ได้เจาะเข้ายึดระบบ"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Security Assessment Tools",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "A classic all-domains fundamentals mix: Insider Threats originate within the organization (D1), Checklist Reviews verify plans on paper (D2), Account Recovery verifies identity safely (D3), Wireless Encryption protects Wi-Fi frames (D4), and Vulnerability Scanners find known flaws (D5).",
      "th": "ทบทวนพื้นฐานครบทั้ง 5 โดเมน: Insider Threat เกิดจากคนใน (D1), Checklist Review ตรวจเอกสารแผน (D2), Account Recovery กู้คืนบัญชีอย่างปลอดภัย (D3), Wireless Encryption เข้ารหัส Wi-Fi (D4) และ Vulnerability Scanner ค้นหาช่องโหว่ที่รู้จัก (D5)"
    }
  },
  {
    "id": "MATCH-CC26-100",
    "difficulty": "easy-medium",
    "domainScope": "mixed-domains",
    "domains": [
      1,
      2,
      3,
      4,
      5
    ],
    "objectives": [
      "1.4",
      "2.4",
      "3.2",
      "4.3",
      "5.5"
    ],
    "instruction": {
      "en": "Match each term to its corresponding description.",
      "th": "จับคู่แต่ละคำกับคำอธิบายที่ตรงกัน"
    },
    "pairs": [
      {
        "termId": "MATCH-CC26-100-term-data-breach-notification",
        "targetId": "MATCH-CC26-100-target-data-breach-notification",
        "term": {
          "en": "Data Breach Notification",
          "th": "การแจ้งเหตุข้อมูลรั่วไหล (Data Breach Notification)"
        },
        "description": {
          "en": "Mandatory reporting to regulators or affected individuals after unauthorized personal data exposure.",
          "th": "การแจ้งรายงานตามข้อบังคับต่อหน่วยงานกำกับดูแลหรือผู้ได้รับผลกระทบเมื่อข้อมูลส่วนบุคคลรั่วไหล"
        },
        "explanation": {
          "en": "Regulations such as GDPR (72-hour supervisory window) and HIPAA specify strict timelines and required details for breach notifications following confirmed exposure.",
          "th": "กฎหมายอย่าง GDPR (ภายใน 72 ชั่วโมง) และ HIPAA กำหนดกรอบเวลาและรายละเอียดที่องค์กรต้องแจ้งเตือนอย่างเคร่งครัดหลังยืนยันเหตุข้อมูลรั่วไหล"
        },
        "domain": 1,
        "objective": "1.4",
        "topic": "Incident & Privacy Compliance",
        "sources": [
          "ISC2 Update 2026/Domain 1/Domain 1.md",
          "content/isc2-cc-2026/reading/domain-1.md"
        ]
      },
      {
        "termId": "MATCH-CC26-100-term-ai-governance-policy",
        "targetId": "MATCH-CC26-100-target-ai-governance-policy",
        "term": {
          "en": "AI Governance Policy",
          "th": "นโยบายธรรมาภิบาลปัญญาประดิษฐ์ (AI Governance Policy)"
        },
        "description": {
          "en": "Organizational rules defining approved AI tools, permitted data inputs, and oversight duties.",
          "th": "กฎระเบียบองค์กรที่กำหนดเครื่องมือ AI ที่ได้รับอนุญาต ข้อมูลที่ป้อนได้ และหน้าที่การกำกับดูแล"
        },
        "explanation": {
          "en": "Clear AI governance policies curb Shadow AI by stating which tools are vetted, prohibiting confidential or PII prompts in public models, and assigning risk ownership.",
          "th": "นโยบายธรรมาภิบาล AI ที่ชัดเจนช่วยลดปัญหา Shadow AI โดยระบุเครื่องมือที่ผ่านการรับรอง ห้ามป้อนข้อมูลลับหรือ PII ลงโมเดลสาธารณะ และกำหนดผู้รับผิดชอบความเสี่ยง"
        },
        "domain": 2,
        "objective": "2.4",
        "topic": "AI Governance",
        "sources": [
          "ISC2 Update 2026/Domain 2/Domain 2.md",
          "content/isc2-cc-2026/reading/domain-2.md"
        ]
      },
      {
        "termId": "MATCH-CC26-100-term-time-of-day-restriction",
        "targetId": "MATCH-CC26-100-target-time-of-day-restriction",
        "term": {
          "en": "Time-of-Day Restriction",
          "th": "การจำกัดช่วงเวลาเข้าใช้งาน (Time-of-Day Restriction)"
        },
        "description": {
          "en": "Access rule permitting user logins only during approved business hours or shifts.",
          "th": "กฎการควบคุมการเข้าถึงที่อนุญาตให้ผู้ใช้เข้าสู่ระบบได้เฉพาะช่วงเวลาทำการหรือกะงานที่กำหนดเท่านั้น"
        },
        "explanation": {
          "en": "Time-of-day restrictions reduce the window for unauthorized after-hours misuse or compromised-account activity while aligning system access with actual work schedules.",
          "th": "การจำกัดช่วงเวลาล็อกอินช่วยลดโอกาสการเข้าถึงโดยมิชอบนอกเวลาทำการหรือการใช้บัญชีที่ถูกขโมยในช่วงที่เจ้าของบัญชีไม่ได้ปฏิบัติงาน"
        },
        "domain": 3,
        "objective": "3.2",
        "topic": "Contextual Access Controls",
        "sources": [
          "ISC2 Update 2026/Domain 3/Domain 3.md",
          "content/isc2-cc-2026/reading/domain-3.md"
        ]
      },
      {
        "termId": "MATCH-CC26-100-term-cloud-misconfiguration",
        "targetId": "MATCH-CC26-100-target-cloud-misconfiguration",
        "term": {
          "en": "Cloud Misconfiguration",
          "th": "การตั้งค่าคลาวด์ผิดพลาด (Cloud Misconfiguration)"
        },
        "description": {
          "en": "Insecure cloud setting—such as public storage or overly permissive IAM—exposing customer assets.",
          "th": "การตั้งค่าบริการคลาวด์ที่ไม่ปลอดภัย เช่น เปิดถังเก็บข้อมูลเป็นสาธารณะหรือให้สิทธิ์ IAM กว้างเกินไปจนข้อมูลรั่วไหล"
        },
        "explanation": {
          "en": "Cloud misconfigurations are a leading cause of cloud data breaches and fall squarely under the customer's \"Security IN the Cloud\" responsibility.",
          "th": "การตั้งค่าคลาวด์ผิดพลาดเป็นสาเหตุอันดับต้น ๆ ของข้อมูลรั่วไหลบนคลาวด์ และเป็นความรับผิดชอบโดยตรงของลูกค้าภายใต้ส่วน Security IN the Cloud"
        },
        "domain": 4,
        "objective": "4.3",
        "topic": "Cloud Risk Management",
        "sources": [
          "ISC2 Update 2026/Domain 4/Domain 4.md",
          "content/isc2-cc-2026/reading/domain-4.md"
        ]
      },
      {
        "termId": "MATCH-CC26-100-term-roe",
        "targetId": "MATCH-CC26-100-target-roe",
        "term": {
          "en": "Rules of Engagement (RoE)",
          "th": "กฎและขอบเขตการทดสอบเจาะระบบ (Rules of Engagement)"
        },
        "description": {
          "en": "Signed authorization document defining approved targets, methods, timing, and limits for security testing.",
          "th": "เอกสารอนุญาตที่ลงนามซึ่งกำหนดเป้าหมาย วิธีการ ช่วงเวลา และข้อจำกัดของการทดสอบความปลอดภัยอย่างชัดเจน"
        },
        "explanation": {
          "en": "Before any penetration test begins, written Rules of Engagement establish legal authorization, out-of-scope systems, emergency contacts, and escalation protocols.",
          "th": "ก่อนเริ่มการทดสอบเจาะระบบทุกครั้ง เอกสาร RoE ที่มีผู้มีอำนาจลงนามจะกำหนดสิทธิ์ทางกฎหมาย ระบบที่ห้ามแตะ และขั้นตอนติดต่อฉุกเฉินอย่างชัดเจน"
        },
        "domain": 5,
        "objective": "5.5",
        "topic": "Authorized Security Testing",
        "sources": [
          "ISC2 Update 2026/Domain 5/Domain 5.md",
          "content/isc2-cc-2026/reading/domain-5.md"
        ]
      }
    ],
    "examTip": {
      "en": "Final 5-domain exam check: notify regulators/victims per Data Breach Notification rules (D1), set approved use with an AI Governance Policy (D2), restrict off-hours logins with Time-of-Day Restrictions (D3), prevent Cloud Misconfiguration (D4), and define testing boundaries in Rules of Engagement (D5).",
      "th": "สรุปครบ 5 โดเมนก่อนสอบ: แจ้งเหตุรั่วไหลตามกฎหมาย (D1), กำกับ AI ด้วยนโยบาย (D2), จำกัดเวลาล็อกอินนอกเวลา (D3), ป้องกันการตั้งค่าคลาวด์ผิดพลาด (D4) และกำหนดขอบเขตการทดสอบใน RoE (D5)"
    }
  }
];
