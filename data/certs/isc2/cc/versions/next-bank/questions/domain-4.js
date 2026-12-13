/**
 * ISC2 CC September 2026 - Domain 4: Networking and Cloud Security Concepts
 * 200 practice questions: 171 existing plus 29 user-supplied Easy items.
 * D4-V2-001..130 map to IDs 1134..1263; reviewed source records are under
 * content/isc2-cc-2026/questions/domain4-v2-reviewed/.
 * Bilingual/technical model desk review; qualified human acceptance is not claimed.
 * These are not actual ISC2 examination questions.
 */

const questions = [
  {
    "id": 1316,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company needs to automatically assign IP addresses to new computers. Which protocol should it use?",
    "options": [
      "DNS",
      "NTP",
      "DHCP",
      "SNMP"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.\nB. Incorrect: NTP synchronizes device clocks. This does not meet the specific requirement in the question.\nC. Correct: The computers need automatic address assignment. DHCP supplies IP addresses and related network settings.\nD. Incorrect: SNMP monitors and manages network devices, including reading interface counters. This does not meet the specific requirement in the question.",
    "short_explanation_en": "The computers need automatic address assignment. DHCP supplies IP addresses and related network settings.",
    "question_th": "บริษัทต้องการแจก IP ให้คอมพิวเตอร์ใหม่โดยอัตโนมัติ ควรใช้โปรโตคอลใด?",
    "options_th": [
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address",
      "NTP — ปรับเวลาอุปกรณ์ให้ตรงกัน",
      "DHCP — แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ",
      "SNMP — ตรวจสอบและจัดการอุปกรณ์เครือข่าย"
    ],
    "explanation_th": "A. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "The computers need automatic address assignment. DHCP supplies IP addresses and related network settings.",
        "th": "DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "NTP synchronizes device clocks. This does not meet the specific requirement in the question.",
          "text_th": "NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "SNMP monitors and manages network devices, including reading interface counters. This does not meet the specific requirement in the question.",
          "text_th": "SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "DHCP automatically assigns IP addresses and other network configuration.",
        "th": "DHCP = แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ"
      }
    },
    "keywords": "DHCP (ดีเอชซีพี) — แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ"
  },
  {
    "id": 1317,
    "dom": 4,
    "difficulty": "easy",
    "question": "An employee needs to securely transfer files over SSH. Which protocol should be used?",
    "options": [
      "HTTP",
      "SFTP",
      "Telnet",
      "FTP"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Plain HTTP carries web data without built-in TLS protection. This does not meet the specific requirement in the question.\nB. Correct: The requirement explicitly says file transfer over SSH, which identifies SFTP.\nC. Incorrect: Telnet provides remote terminal access without built-in encryption. This does not meet the specific requirement in the question.\nD. Incorrect: Basic FTP transfers files without built-in encryption. This does not meet the specific requirement in the question.",
    "short_explanation_en": "The requirement explicitly says file transfer over SSH, which identifies SFTP.",
    "question_th": "พนักงานต้องการส่งไฟล์อย่างปลอดภัยผ่าน SSH ควรใช้โปรโตคอลใด?",
    "options_th": [
      "HTTP — รับส่งข้อมูลเว็บโดยไม่มี TLS ในตัว",
      "SFTP — ส่งไฟล์ผ่าน SSH อย่างปลอดภัย",
      "Telnet — เข้าถึงเทอร์มินัลระยะไกลแบบไม่เข้ารหัส",
      "FTP — ส่งไฟล์แบบทั่วไปโดยไม่มีการเข้ารหัสในตัว"
    ],
    "explanation_th": "A. ผิด: HTTP: รับส่งข้อมูลเว็บโดยไม่มี TLS ในตัว ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: SFTP: ส่งไฟล์ผ่าน SSH อย่างปลอดภัย จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: Telnet: เข้าถึงเทอร์มินัลระยะไกลแบบไม่เข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: FTP: ส่งไฟล์แบบทั่วไปโดยไม่มีการเข้ารหัสในตัว ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "The requirement explicitly says file transfer over SSH, which identifies SFTP.",
        "th": "SFTP: ส่งไฟล์ผ่าน SSH อย่างปลอดภัย จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Plain HTTP carries web data without built-in TLS protection. This does not meet the specific requirement in the question.",
          "text_th": "HTTP: รับส่งข้อมูลเว็บโดยไม่มี TLS ในตัว ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Telnet provides remote terminal access without built-in encryption. This does not meet the specific requirement in the question.",
          "text_th": "Telnet: เข้าถึงเทอร์มินัลระยะไกลแบบไม่เข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Basic FTP transfers files without built-in encryption. This does not meet the specific requirement in the question.",
          "text_th": "FTP: ส่งไฟล์แบบทั่วไปโดยไม่มีการเข้ารหัสในตัว ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "SFTP transfers files securely over SSH.",
        "th": "SFTP = ส่งไฟล์ผ่าน SSH อย่างปลอดภัย"
      }
    },
    "keywords": "SFTP (เอสเอฟทีพี) — ส่งไฟล์ผ่าน SSH อย่างปลอดภัย"
  },
  {
    "id": 1318,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company uses a cloud reserved exclusively for its own organization. Which cloud model is this?",
    "options": [
      "Public Cloud",
      "Private Cloud",
      "Community Cloud",
      "Hybrid Cloud"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A public cloud is provisioned for open use by the general public. This does not meet the specific requirement in the question.\nB. Correct: Exclusive use by one organization defines a private cloud, regardless of whether it is on or off premises.\nC. Incorrect: A community cloud is reserved for organizations with shared concerns, such as compliance needs. This does not meet the specific requirement in the question.\nD. Incorrect: A hybrid cloud connects distinct cloud infrastructures to support data or application portability. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Exclusive use by one organization defines a private cloud, regardless of whether it is on or off premises.",
    "question_th": "บริษัทใช้คลาวด์ที่สงวนไว้เฉพาะองค์กรตนเอง เป็นคลาวด์รูปแบบใด?",
    "options_th": [
      "Public Cloud — คลาวด์เปิดให้ประชาชนทั่วไปใช้บริการ",
      "Private Cloud — คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ",
      "Community Cloud — คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน",
      "Hybrid Cloud — คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป"
    ],
    "explanation_th": "A. ผิด: Public Cloud: คลาวด์เปิดให้ประชาชนทั่วไปใช้บริการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: Private Cloud: คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: Community Cloud: คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Hybrid Cloud: คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Exclusive use by one organization defines a private cloud, regardless of whether it is on or off premises.",
        "th": "Private Cloud: คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A public cloud is provisioned for open use by the general public. This does not meet the specific requirement in the question.",
          "text_th": "Public Cloud: คลาวด์เปิดให้ประชาชนทั่วไปใช้บริการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "A community cloud is reserved for organizations with shared concerns, such as compliance needs. This does not meet the specific requirement in the question.",
          "text_th": "Community Cloud: คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "A hybrid cloud connects distinct cloud infrastructures to support data or application portability. This does not meet the specific requirement in the question.",
          "text_th": "Hybrid Cloud: คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A private cloud is provisioned for exclusive use by a single organization.",
        "th": "Private Cloud = คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ"
      }
    },
    "keywords": "Private Cloud (ไพรเวต คลาวด์) — คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ"
  },
  {
    "id": 677,
    "dom": 4,
    "question": "An inventory scanner finds a listener on TCP port 3389 on a server that should provide only an internal web application. The scanner labels it RDP using the port number alone. What should the review conclude before deciding whether the exposure is justified?",
    "options": [
      "Retain the listener because registered service ports are approved by default",
      "Approve the listener once the server is patched, without checking its service purpose",
      "Confirm the listening process and business need; the port is a clue rather than proof",
      "Record a successful RDP compromise because the port accepts connections"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. 3389 is a conventional RDP assignment, but services can use custom ports. Process/configuration evidence and authorized need determine the finding and required restriction. Option A is incorrect: Registration identifies conventional use, not this organization's business authorization. Option B is incorrect: Patching reduces known vulnerabilities but does not establish that this listener is needed or authorized. Option D is incorrect: A listener does not establish a vulnerability, authentication bypass or successful compromise.",
    "short_explanation_en": "Confirm service identity and business need; a registered port alone proves neither safety nor compromise.",
    "question_th": "เครื่องมือสำรวจพบ Listener บน TCP Port 3389 ของเซิร์ฟเวอร์ที่ควรให้บริการเพียงเว็บแอปภายใน เครื่องมือติดป้ายว่า RDP จากเลข Port อย่างเดียว การทบทวนควรสรุปอย่างไรก่อนตัดสินว่าการเปิดบริการนี้มีเหตุผลรองรับหรือไม่?",
    "options_th": [
      "คง Listener ไว้เพราะ Port ที่จดทะเบียนได้รับอนุมัติโดยปริยาย",
      "อนุมัติ Listener เมื่อ Patch เซิร์ฟเวอร์แล้วโดยไม่ตรวจวัตถุประสงค์บริการ",
      "ตรวจ Process ที่เปิดรับและความจำเป็นทางธุรกิจ เลข Port เป็นเบาะแสไม่ใช่ข้อพิสูจน์",
      "บันทึกว่า RDP ถูกบุกรุกสำเร็จเพราะ Port รับการเชื่อมต่อ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: 3389 เป็น Port ที่กำหนดให้ RDP ตามปกติ แต่บริการอาจใช้ Port ที่เปลี่ยนได้ ต้องมีหลักฐาน Process/การตั้งค่าและความจำเป็นที่อนุมัติเพื่อตัดสินผลกับข้อจำกัดที่ต้องใช้\n- ข้อ A ไม่ถูกต้อง: การจดทะเบียนบอกการใช้ตามปกติ ไม่ใช่การอนุมัติงานขององค์กรนี้\n- ข้อ B ไม่ถูกต้อง: การ Patch ลดช่องโหว่ที่รู้จัก แต่ไม่ได้ยืนยันว่า Listener นี้จำเป็นหรือได้รับอนุญาต\n- ข้อ D ไม่ถูกต้อง: การมี Listener ไม่ได้ยืนยันช่องโหว่ การข้ามการยืนยันตัวตน หรือการบุกรุกสำเร็จ",
    "explanation_detail": {
      "correct": {
        "en": "3389 is a conventional RDP assignment, but services can use custom ports. Process/configuration evidence and authorized need determine the finding and required restriction.",
        "th": "3389 เป็น Port ที่กำหนดให้ RDP ตามปกติ แต่บริการอาจใช้ Port ที่เปลี่ยนได้ ต้องมีหลักฐาน Process/การตั้งค่าและความจำเป็นที่อนุมัติเพื่อตัดสินผลกับข้อจำกัดที่ต้องใช้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Registration identifies conventional use, not this organization's business authorization.",
          "text_th": "การจดทะเบียนบอกการใช้ตามปกติ ไม่ใช่การอนุมัติงานขององค์กรนี้"
        },
        {
          "letter": "B",
          "text_en": "Patching reduces known vulnerabilities but does not establish that this listener is needed or authorized.",
          "text_th": "การ Patch ลดช่องโหว่ที่รู้จัก แต่ไม่ได้ยืนยันว่า Listener นี้จำเป็นหรือได้รับอนุญาต"
        },
        {
          "letter": "D",
          "text_en": "A listener does not establish a vulnerability, authentication bypass or successful compromise.",
          "text_th": "การมี Listener ไม่ได้ยืนยันช่องโหว่ การข้ามการยืนยันตัวตน หรือการบุกรุกสำเร็จ"
        }
      ]
    }
  },
  {
    "id": 1319,
    "dom": 4,
    "difficulty": "easy",
    "question": "A team wants to detect suspicious network traffic and generate alerts without blocking traffic. Which control is best?",
    "options": [
      "IPS",
      "NAT",
      "VPN",
      "IDS"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An IPS detects intrusions and can actively block offending traffic. This does not meet the specific requirement in the question.\nB. Incorrect: NAT translates IP addresses rather than providing intrusion detection or access authentication. This does not meet the specific requirement in the question.\nC. Incorrect: A VPN provides a private connection over a network; a remote-access VPN can provide an encrypted tunnel. This does not meet the specific requirement in the question.\nD. Correct: The requirement is detection and alerting without blocking traffic. An IDS fits this role.",
    "short_explanation_en": "The requirement is detection and alerting without blocking traffic. An IDS fits this role.",
    "question_th": "ทีมต้องการตรวจจับทราฟฟิกน่าสงสัยและแจ้งเตือนโดยไม่ปิดกั้น มาตรการใดเหมาะที่สุด?",
    "options_th": [
      "IPS — ตรวจจับและสามารถปิดกั้นการบุกรุก",
      "NAT — แปลงหมายเลข IP",
      "VPN — สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส",
      "IDS — ตรวจจับการบุกรุกและแจ้งเตือน"
    ],
    "explanation_th": "A. ผิด: IPS: ตรวจจับและสามารถปิดกั้นการบุกรุก ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: NAT: แปลงหมายเลข IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: VPN: สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: IDS: ตรวจจับการบุกรุกและแจ้งเตือน จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "The requirement is detection and alerting without blocking traffic. An IDS fits this role.",
        "th": "IDS: ตรวจจับการบุกรุกและแจ้งเตือน จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An IPS detects intrusions and can actively block offending traffic. This does not meet the specific requirement in the question.",
          "text_th": "IPS: ตรวจจับและสามารถปิดกั้นการบุกรุก ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "NAT translates IP addresses rather than providing intrusion detection or access authentication. This does not meet the specific requirement in the question.",
          "text_th": "NAT: แปลงหมายเลข IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "A VPN provides a private connection over a network; a remote-access VPN can provide an encrypted tunnel. This does not meet the specific requirement in the question.",
          "text_th": "VPN: สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "An IDS detects suspicious activity and generates alerts rather than acting as an inline blocking control.",
        "th": "IDS = ตรวจจับการบุกรุกและแจ้งเตือน"
      }
    },
    "keywords": "IDS (ไอดีเอส) — ตรวจจับการบุกรุกและแจ้งเตือน"
  },
  {
    "id": 1320,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company wants to separate guest and employee networks logically on a managed switch. Which technology should it use?",
    "options": [
      "NTP",
      "TLS",
      "VLAN",
      "DNS"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: NTP synchronizes device clocks. This does not meet the specific requirement in the question.\nB. Incorrect: TLS encrypts and protects data in transit between communicating endpoints. This does not meet the specific requirement in the question.\nC. Correct: VLANs logically separate guest and employee LAN traffic on a managed switch. Policies such as ACLs or firewall rules are still needed to control permitted communication between VLANs.\nD. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
    "short_explanation_en": "VLANs logically separate guest and employee LAN traffic on a managed switch. Policies such as ACLs or firewall rules are still needed to control permitted communication between VLANs.",
    "question_th": "บริษัทต้องการแยกเครือข่ายแขกและพนักงานทางตรรกะบนสวิตช์ ควรใช้เทคโนโลยีใด?",
    "options_th": [
      "NTP — ปรับเวลาอุปกรณ์ให้ตรงกัน",
      "TLS — ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส",
      "VLAN — แบ่งเครือข่าย LAN ทางตรรกะ",
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address"
    ],
    "explanation_th": "A. ผิด: NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: TLS: ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: VLAN: แบ่งเครือข่าย LAN ทางตรรกะ จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "VLANs logically separate guest and employee LAN traffic on a managed switch. Policies such as ACLs or firewall rules are still needed to control permitted communication between VLANs.",
        "th": "VLAN: แบ่งเครือข่าย LAN ทางตรรกะ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NTP synchronizes device clocks. This does not meet the specific requirement in the question.",
          "text_th": "NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "TLS encrypts and protects data in transit between communicating endpoints. This does not meet the specific requirement in the question.",
          "text_th": "TLS: ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A VLAN logically separates a switched LAN into distinct broadcast domains.",
        "th": "VLAN = แบ่งเครือข่าย LAN ทางตรรกะ"
      }
    },
    "keywords": "VLAN (วีแลน) — แบ่งเครือข่าย LAN ทางตรรกะ"
  },
  {
    "id": 1231,
    "dom": 4,
    "question": "A switch forwards traffic to the wrong local port after a device moves. Which response or conclusion BEST fits this situation?",
    "options": [
      "Check public DNS",
      "Check TCP retransmission",
      "Check cloud billing",
      "Check MAC address table"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Public DNS translates names to IP addresses. It does not map a local Ethernet destination to a switch port.\nB. Incorrect: TCP retransmission may result from delivery failures, but it does not control which physical switch port receives an Ethernet frame.\nC. Incorrect: Cloud billing records resource usage and charges. It contains no local MAC-to-port forwarding state to correct.\nD. Correct: The switch forwards known unicast frames using its MAC-address-to-port table within the VLAN. A stale or static entry can still point to the old port; verify the entry and how it is learned.",
    "short_explanation_en": "The switch forwards known unicast frames using its MAC-address-to-port table within the VLAN. A stale or static entry can still point to the old port; verify the entry and how it is learned.",
    "question_th": "หลังย้ายอุปกรณ์ไปยังพอร์ตใหม่ สวิตช์ส่งข้อมูลไปยังพอร์ตภายใน LAN ที่ไม่ถูกต้อง ควรตรวจสอบสิ่งใดก่อน?",
    "options_th": [
      "DNS สาธารณะ",
      "การส่งข้อมูลซ้ำของ TCP",
      "ค่าใช้บริการคลาวด์",
      "ตารางที่อยู่ MAC ของสวิตช์"
    ],
    "explanation_th": "A. ผิด: DNS สาธารณะแปลงชื่อเป็นที่อยู่ IP ไม่ได้จับคู่ปลายทางอีเทอร์เน็ตกับพอร์ตบนสวิตช์ภายใน\nB. ผิด: การส่งซ้ำของ TCP อาจเป็นผลจากส่งข้อมูลไม่สำเร็จ แต่ไม่ได้ควบคุมว่าพอร์ตสวิตช์ใดจะรับเฟรมอีเทอร์เน็ต\nC. ผิด: ข้อมูลค่าใช้บริการคลาวด์บันทึกการใช้ทรัพยากรและค่าใช้จ่าย ไม่ได้เก็บสถานะการส่งต่อที่จับคู่ MAC กับพอร์ตภายในให้แก้ไข\nD. ถูก: สวิตช์ส่งต่อเฟรมยูนิแคสต์ที่ทราบปลายทางตามตารางจับคู่ MAC กับพอร์ตภายใน VLAN รายการที่ค้างอยู่หรือกำหนดแบบคงที่อาจยังชี้พอร์ตเดิม จึงควรตรวจรายการและวิธีที่สวิตช์เรียนรู้รายการนั้น",
    "explanation_detail": {
      "correct": {
        "en": "The switch forwards known unicast frames using its MAC-address-to-port table within the VLAN. A stale or static entry can still point to the old port; verify the entry and how it is learned.",
        "th": "สวิตช์ส่งต่อเฟรมยูนิแคสต์ที่ทราบปลายทางตามตารางจับคู่ MAC กับพอร์ตภายใน VLAN รายการที่ค้างอยู่หรือกำหนดแบบคงที่อาจยังชี้พอร์ตเดิม จึงควรตรวจรายการและวิธีที่สวิตช์เรียนรู้รายการนั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Public DNS translates names to IP addresses. It does not map a local Ethernet destination to a switch port.",
          "text_th": "DNS สาธารณะแปลงชื่อเป็นที่อยู่ IP ไม่ได้จับคู่ปลายทางอีเทอร์เน็ตกับพอร์ตบนสวิตช์ภายใน"
        },
        {
          "letter": "B",
          "text_en": "TCP retransmission may result from delivery failures, but it does not control which physical switch port receives an Ethernet frame.",
          "text_th": "การส่งซ้ำของ TCP อาจเป็นผลจากส่งข้อมูลไม่สำเร็จ แต่ไม่ได้ควบคุมว่าพอร์ตสวิตช์ใดจะรับเฟรมอีเทอร์เน็ต"
        },
        {
          "letter": "C",
          "text_en": "Cloud billing records resource usage and charges. It contains no local MAC-to-port forwarding state to correct.",
          "text_th": "ข้อมูลค่าใช้บริการคลาวด์บันทึกการใช้ทรัพยากรและค่าใช้จ่าย ไม่ได้เก็บสถานะการส่งต่อที่จับคู่ MAC กับพอร์ตภายในให้แก้ไข"
        }
      ],
      "exam_tip": {
        "en": "A switch learns source MAC addresses but selects the forwarding port using the destination MAC address.",
        "th": "สวิตช์เรียนรู้ที่อยู่ MAC จากต้นทางของเฟรม แต่เลือกพอร์ตส่งต่อจากที่อยู่ MAC ปลายทาง"
      }
    }
  },
  {
    "id": 1321,
    "dom": 4,
    "difficulty": "easy",
    "question": "A user enters a website name and needs its IP address. Which service performs this task?",
    "options": [
      "DNS",
      "SNMP",
      "DHCP",
      "NTP"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: DNS resolves the website name to an IP address record that the client can use.\nB. Incorrect: SNMP monitors and manages network devices, including reading interface counters. This does not meet the specific requirement in the question.\nC. Incorrect: DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.\nD. Incorrect: NTP synchronizes device clocks. This does not meet the specific requirement in the question.",
    "short_explanation_en": "DNS resolves the website name to an IP address record that the client can use.",
    "question_th": "ผู้ใช้ป้อนชื่อเว็บไซต์และต้องการหมายเลข IP บริการใดทำหน้าที่นี้?",
    "options_th": [
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address",
      "SNMP — ตรวจสอบและจัดการอุปกรณ์เครือข่าย",
      "DHCP — แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ",
      "NTP — ปรับเวลาอุปกรณ์ให้ตรงกัน"
    ],
    "explanation_th": "A. ถูก: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "DNS resolves the website name to an IP address record that the client can use.",
        "th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SNMP monitors and manages network devices, including reading interface counters. This does not meet the specific requirement in the question.",
          "text_th": "SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.",
          "text_th": "DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "NTP synchronizes device clocks. This does not meet the specific requirement in the question.",
          "text_th": "NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "DNS resolves domain names to records, including IP address records.",
        "th": "DNS = แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address"
      }
    },
    "keywords": "DNS (ดีเอ็นเอส) — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address"
  },
  {
    "id": 1322,
    "dom": 4,
    "difficulty": "easy",
    "question": "Logs from two servers show different times for the same event. Which protocol helps synchronize their clocks?",
    "options": [
      "NTP",
      "DHCP",
      "Syslog",
      "DNS"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: NTP synchronizes the server clocks so their event timestamps can be compared.\nB. Incorrect: DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.\nC. Incorrect: Syslog carries system event messages to logging systems. This does not meet the specific requirement in the question.\nD. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
    "short_explanation_en": "NTP synchronizes the server clocks so their event timestamps can be compared.",
    "question_th": "ล็อกจากสองเซิร์ฟเวอร์แสดงเวลาต่างกันสำหรับเหตุการณ์เดียวกัน โปรโตคอลใดช่วยปรับเวลาให้ตรงกัน?",
    "options_th": [
      "NTP — ปรับเวลาอุปกรณ์ให้ตรงกัน",
      "DHCP — แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ",
      "Syslog — ส่งข้อความเหตุการณ์ของระบบ",
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address"
    ],
    "explanation_th": "A. ถูก: NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Syslog: ส่งข้อความเหตุการณ์ของระบบ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "NTP synchronizes the server clocks so their event timestamps can be compared.",
        "th": "NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.",
          "text_th": "DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Syslog carries system event messages to logging systems. This does not meet the specific requirement in the question.",
          "text_th": "Syslog: ส่งข้อความเหตุการณ์ของระบบ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "NTP synchronizes device clocks.",
        "th": "NTP = ปรับเวลาอุปกรณ์ให้ตรงกัน"
      }
    },
    "keywords": "NTP (เอ็นทีพี) — ปรับเวลาอุปกรณ์ให้ตรงกัน"
  },
  {
    "id": 1323,
    "dom": 4,
    "difficulty": "easy",
    "question": "An administrator wants to collect interface counters from routers. Which protocol is designed for this?",
    "options": [
      "NTP",
      "SNMP",
      "DNS",
      "SFTP"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: NTP synchronizes device clocks. This does not meet the specific requirement in the question.\nB. Correct: SNMP supports querying management information such as interface counters on routers.\nC. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.\nD. Incorrect: SFTP transfers files securely over SSH. This does not meet the specific requirement in the question.",
    "short_explanation_en": "SNMP supports querying management information such as interface counters on routers.",
    "question_th": "ผู้ดูแลต้องการรวบรวมค่าตัวนับของอินเทอร์เฟซจากเราเตอร์ โปรโตคอลใดออกแบบมาสำหรับงานนี้?",
    "options_th": [
      "NTP — ปรับเวลาอุปกรณ์ให้ตรงกัน",
      "SNMP — ตรวจสอบและจัดการอุปกรณ์เครือข่าย",
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address",
      "SFTP — ส่งไฟล์ผ่าน SSH อย่างปลอดภัย"
    ],
    "explanation_th": "A. ผิด: NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: SFTP: ส่งไฟล์ผ่าน SSH อย่างปลอดภัย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "SNMP supports querying management information such as interface counters on routers.",
        "th": "SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NTP synchronizes device clocks. This does not meet the specific requirement in the question.",
          "text_th": "NTP: ปรับเวลาอุปกรณ์ให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "SFTP transfers files securely over SSH. This does not meet the specific requirement in the question.",
          "text_th": "SFTP: ส่งไฟล์ผ่าน SSH อย่างปลอดภัย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "SNMP monitors and manages network devices, including reading interface counters.",
        "th": "SNMP = ตรวจสอบและจัดการอุปกรณ์เครือข่าย"
      }
    },
    "keywords": "SNMP (เอสเอ็นเอ็มพี) — ตรวจสอบและจัดการอุปกรณ์เครือข่าย"
  },
  {
    "id": 1176,
    "dom": 4,
    "question": "A stateful firewall denies unsolicited inbound traffic. An internal client starts an authorized HTTPS connection. How should valid replies be handled?",
    "options": [
      "Deny all replies",
      "Open all ephemeral ports permanently",
      "Allow replies matching tracked state",
      "Allow every packet from port 443"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Denying valid replies would break the authorized outbound connection.\nB. Incorrect: Permanently opening all ephemeral ports is broader than necessary.\nC. Correct: Allow replies that match the state of the internally initiated HTTPS connection.\nD. Incorrect: Source port 443 alone does not prove a packet belongs to an authorized session.",
    "short_explanation_en": "Allow replies that match the state of the internally initiated HTTPS connection.",
    "question_th": "ไฟร์วอลล์แบบ stateful ปฏิเสธทราฟฟิกขาเข้าที่ไม่ได้ร้องขอ ไคลเอนต์ภายในเริ่มการเชื่อมต่อ HTTPS ที่ได้รับอนุญาต ควรจัดการแพ็กเก็ตตอบกลับที่ถูกต้องอย่างไร?",
    "options_th": [
      "ปฏิเสธการตอบกลับทั้งหมด",
      "เปิดพอร์ตชั่วคราว (ephemeral ports) ทั้งหมดไว้อย่างถาวร",
      "อนุญาตการตอบกลับที่ตรงกับสถานะการเชื่อมต่อที่ติดตามไว้",
      "อนุญาตทุกแพ็กเก็ตที่ส่งมาจากพอร์ต 443"
    ],
    "explanation_th": "A. ผิด — การปฏิเสธการตอบกลับที่ถูกต้องทำให้การเชื่อมต่อขาออกที่อนุญาตใช้งานไม่ได้\nB. ผิด — การเปิด ephemeral ports ทั้งหมดอย่างถาวรให้สิทธิ์กว้างเกินกว่าที่การเชื่อมต่อนี้ต้องใช้\nC. ถูก — อนุญาตแพ็กเก็ตตอบกลับที่ตรงกับสถานะของการเชื่อมต่อ HTTPS ซึ่งไคลเอนต์ภายในเริ่มไว้\nD. ผิด — พอร์ตต้นทาง 443 เพียงอย่างเดียวไม่พิสูจน์ว่าแพ็กเก็ตเป็นส่วนหนึ่งของเซสชันที่อนุญาต",
    "explanation_detail": {
      "correct": {
        "en": "Allow replies that match the state of the internally initiated HTTPS connection.",
        "th": "อนุญาตแพ็กเก็ตตอบกลับที่ตรงกับสถานะของการเชื่อมต่อ HTTPS ซึ่งไคลเอนต์ภายในเริ่มไว้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Denying valid replies would break the authorized outbound connection.",
          "text_th": "การปฏิเสธการตอบกลับที่ถูกต้องทำให้การเชื่อมต่อขาออกที่อนุญาตใช้งานไม่ได้"
        },
        {
          "letter": "B",
          "text_en": "Permanently opening all ephemeral ports is broader than necessary.",
          "text_th": "การเปิด ephemeral ports ทั้งหมดอย่างถาวรให้สิทธิ์กว้างเกินกว่าที่การเชื่อมต่อนี้ต้องใช้"
        },
        {
          "letter": "D",
          "text_en": "Source port 443 alone does not prove a packet belongs to an authorized session.",
          "text_th": "พอร์ตต้นทาง 443 เพียงอย่างเดียวไม่พิสูจน์ว่าแพ็กเก็ตเป็นส่วนหนึ่งของเซสชันที่อนุญาต"
        }
      ],
      "exam_tip": {
        "en": "A stateful firewall validates connection context rather than trusting a source port alone.",
        "th": "ไฟร์วอลล์แบบ stateful ตรวจบริบทของการเชื่อมต่อ ไม่เชื่อถือเพียงหมายเลขพอร์ตต้นทาง"
      }
    }
  },
  {
    "id": 1324,
    "dom": 4,
    "difficulty": "easy",
    "question": "A firewall needs to forward event messages to a central log server. Which protocol is commonly used?",
    "options": [
      "SNMP",
      "Syslog",
      "ARP",
      "DHCP"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: SNMP monitors and manages network devices, including reading interface counters. This does not meet the specific requirement in the question.\nB. Correct: Syslog commonly forwards device event messages to a central logging server.\nC. Incorrect: ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.\nD. Incorrect: DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Syslog commonly forwards device event messages to a central logging server.",
    "question_th": "ไฟร์วอลล์ต้องส่งข้อความเหตุการณ์ไปยังเซิร์ฟเวอร์ล็อกกลาง มักใช้โปรโตคอลใด?",
    "options_th": [
      "SNMP — ตรวจสอบและจัดการอุปกรณ์เครือข่าย",
      "Syslog — ส่งข้อความเหตุการณ์ของระบบ",
      "ARP — ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น",
      "DHCP — แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ"
    ],
    "explanation_th": "A. ผิด: SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: Syslog: ส่งข้อความเหตุการณ์ของระบบ จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Syslog commonly forwards device event messages to a central logging server.",
        "th": "Syslog: ส่งข้อความเหตุการณ์ของระบบ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SNMP monitors and manages network devices, including reading interface counters. This does not meet the specific requirement in the question.",
          "text_th": "SNMP: ตรวจสอบและจัดการอุปกรณ์เครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.",
          "text_th": "ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.",
          "text_th": "DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Syslog carries system event messages to logging systems.",
        "th": "Syslog = ส่งข้อความเหตุการณ์ของระบบ"
      }
    },
    "keywords": "Syslog (ซิสล็อก) — ส่งข้อความเหตุการณ์ของระบบ"
  },
  {
    "id": 1325,
    "dom": 4,
    "difficulty": "easy",
    "question": "Two different IP networks need to communicate. Which device forwards packets between them?",
    "options": [
      "Repeater",
      "Hub",
      "Router",
      "Layer 2 Switch"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A repeater regenerates signals to extend transmission distance. This does not meet the specific requirement in the question.\nB. Incorrect: A hub repeats incoming signals to other ports without selecting a destination by MAC address. This does not meet the specific requirement in the question.\nC. Correct: A router forwards IP packets between different networks.\nD. Incorrect: A Layer 2 switch forwards Ethernet frames using destination MAC addresses. This does not meet the specific requirement in the question.",
    "short_explanation_en": "A router forwards IP packets between different networks.",
    "question_th": "เครือข่าย IP สองเครือข่ายต้องสื่อสารกัน อุปกรณ์ใดส่งต่อแพ็กเก็ตระหว่างเครือข่าย?",
    "options_th": [
      "Repeater — ทวนสัญญาณเพื่อขยายระยะทาง",
      "Hub — กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC",
      "Router — ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP",
      "Layer 2 Switch — ส่งต่อเฟรมตาม MAC Address"
    ],
    "explanation_th": "A. ผิด: Repeater: ทวนสัญญาณเพื่อขยายระยะทาง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Hub: กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: Router: ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: Layer 2 Switch: ส่งต่อเฟรมตาม MAC Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A router forwards IP packets between different networks.",
        "th": "Router: ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A repeater regenerates signals to extend transmission distance. This does not meet the specific requirement in the question.",
          "text_th": "Repeater: ทวนสัญญาณเพื่อขยายระยะทาง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "A hub repeats incoming signals to other ports without selecting a destination by MAC address. This does not meet the specific requirement in the question.",
          "text_th": "Hub: กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "A Layer 2 switch forwards Ethernet frames using destination MAC addresses. This does not meet the specific requirement in the question.",
          "text_th": "Layer 2 Switch: ส่งต่อเฟรมตาม MAC Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A router forwards IP packets between different networks.",
        "th": "Router = ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP"
      }
    },
    "keywords": "Router (เราเตอร์) — ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP"
  },
  {
    "id": 1172,
    "dom": 4,
    "question": "A service account needs access to one API but currently reaches all internal APIs. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add VPN tunnel only",
      "Use shared admin token",
      "Scope access to required API",
      "Trust all internal APIs"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A VPN tunnel alone does not scope which APIs the service account may use.\nB. Incorrect: A shared administrative token grants excessive and poorly attributable access.\nC. Correct: Limit the service account to the required API to apply least privilege.\nD. Incorrect: Internal APIs should not be automatically trusted or universally accessible.",
    "short_explanation_en": "Limit the service account to the required API to apply least privilege.",
    "question_th": "บัญชีบริการต้องเข้าถึง API เพียงตัวเดียว แต่ปัจจุบันเข้าถึง API ภายในได้ทั้งหมด ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มเฉพาะอุโมงค์ VPN",
      "ใช้โทเคนผู้ดูแลร่วมกัน",
      "จำกัดสิทธิ์ไว้ที่ API ที่ต้องใช้",
      "เชื่อถือ API ภายในทั้งหมด"
    ],
    "explanation_th": "A. ผิด — อุโมงค์ VPN เพียงอย่างเดียวไม่ได้จำกัดว่าบัญชีบริการเรียกใช้ API ตัวใดได้\nB. ผิด — โทเคนผู้ดูแลร่วมให้สิทธิ์เกินจำเป็นและทำให้ระบุผู้ใช้สิทธิ์ได้ยาก\nC. ถูก — จำกัดบัญชีบริการให้ใช้เฉพาะ API ที่จำเป็นตามหลักสิทธิ์เท่าที่จำเป็น\nD. ผิด — API ภายในไม่ควรถูกเชื่อถือหรือเปิดให้เข้าถึงทั้งหมดโดยอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Limit the service account to the required API to apply least privilege.",
        "th": "จำกัดบัญชีบริการให้ใช้เฉพาะ API ที่จำเป็นตามหลักสิทธิ์เท่าที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A VPN tunnel alone does not scope which APIs the service account may use.",
          "text_th": "อุโมงค์ VPN เพียงอย่างเดียวไม่ได้จำกัดว่าบัญชีบริการเรียกใช้ API ตัวใดได้"
        },
        {
          "letter": "B",
          "text_en": "A shared administrative token grants excessive and poorly attributable access.",
          "text_th": "โทเคนผู้ดูแลร่วมให้สิทธิ์เกินจำเป็นและทำให้ระบุผู้ใช้สิทธิ์ได้ยาก"
        },
        {
          "letter": "D",
          "text_en": "Internal APIs should not be automatically trusted or universally accessible.",
          "text_th": "API ภายในไม่ควรถูกเชื่อถือหรือเปิดให้เข้าถึงทั้งหมดโดยอัตโนมัติ"
        }
      ],
      "exam_tip": {
        "en": "Apply least privilege to service identities as well as human accounts.",
        "th": "ใช้หลักสิทธิ์เท่าที่จำเป็นกับบัญชีบริการด้วย ไม่ใช่เฉพาะบัญชีบุคคล"
      }
    }
  },
  {
    "id": 1326,
    "dom": 4,
    "difficulty": "easy",
    "question": "Computers on the same Ethernet LAN exchange frames using MAC addresses. Which device forwards frames based on MAC addresses?",
    "options": [
      "Hub",
      "Layer 2 Switch",
      "Router",
      "Repeater"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A hub repeats incoming signals to other ports without selecting a destination by MAC address. This does not meet the specific requirement in the question.\nB. Correct: A Layer 2 switch uses MAC address information to forward Ethernet frames within a LAN.\nC. Incorrect: A router forwards IP packets between different networks. This does not meet the specific requirement in the question.\nD. Incorrect: A repeater regenerates signals to extend transmission distance. This does not meet the specific requirement in the question.",
    "short_explanation_en": "A Layer 2 switch uses MAC address information to forward Ethernet frames within a LAN.",
    "question_th": "คอมพิวเตอร์ใน Ethernet LAN เดียวกันแลกเปลี่ยนเฟรมโดยใช้ MAC Address อุปกรณ์ใดส่งต่อเฟรมตาม MAC Address?",
    "options_th": [
      "Hub — กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC",
      "Layer 2 Switch — ส่งต่อเฟรมตาม MAC Address",
      "Router — ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP",
      "Repeater — ทวนสัญญาณเพื่อขยายระยะทาง"
    ],
    "explanation_th": "A. ผิด: Hub: กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: Layer 2 Switch: ส่งต่อเฟรมตาม MAC Address จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: Router: ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Repeater: ทวนสัญญาณเพื่อขยายระยะทาง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A Layer 2 switch uses MAC address information to forward Ethernet frames within a LAN.",
        "th": "Layer 2 Switch: ส่งต่อเฟรมตาม MAC Address จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A hub repeats incoming signals to other ports without selecting a destination by MAC address. This does not meet the specific requirement in the question.",
          "text_th": "Hub: กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "A router forwards IP packets between different networks. This does not meet the specific requirement in the question.",
          "text_th": "Router: ส่งต่อแพ็กเก็ตระหว่างเครือข่าย IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "A repeater regenerates signals to extend transmission distance. This does not meet the specific requirement in the question.",
          "text_th": "Repeater: ทวนสัญญาณเพื่อขยายระยะทาง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A Layer 2 switch forwards Ethernet frames using destination MAC addresses.",
        "th": "Layer 2 Switch = ส่งต่อเฟรมตาม MAC Address"
      }
    },
    "keywords": "Layer 2 Switch (เลเยอร์ทู สวิตช์) — ส่งต่อเฟรมตาม MAC Address"
  },
  {
    "id": 1327,
    "dom": 4,
    "difficulty": "easy",
    "question": "A file download requires ordered delivery and retransmission of lost data. Which transport protocol provides this?",
    "options": [
      "ARP",
      "UDP",
      "IP",
      "TCP"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.\nB. Incorrect: UDP sends datagrams without built-in guarantees of delivery, ordering, or retransmission. This does not meet the specific requirement in the question.\nC. Incorrect: IP addresses and forwards packets across networks without guaranteeing delivery. This does not meet the specific requirement in the question.\nD. Correct: TCP provides ordered delivery and retransmits lost data, meeting the file download requirements.",
    "short_explanation_en": "TCP provides ordered delivery and retransmits lost data, meeting the file download requirements.",
    "question_th": "การดาวน์โหลดไฟล์ต้องการข้อมูลตามลำดับและส่งข้อมูลที่สูญหายใหม่ โปรโตคอลขนส่งใดมีคุณสมบัตินี้?",
    "options_th": [
      "ARP — ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น",
      "UDP — ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง",
      "IP — ระบุที่อยู่และส่งแพ็กเก็ตข้ามเครือข่ายโดยไม่รับประกันการส่งถึง",
      "TCP — ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย"
    ],
    "explanation_th": "A. ผิด: ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: UDP: ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: IP: ระบุที่อยู่และส่งแพ็กเก็ตข้ามเครือข่ายโดยไม่รับประกันการส่งถึง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: TCP: ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "TCP provides ordered delivery and retransmits lost data, meeting the file download requirements.",
        "th": "TCP: ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.",
          "text_th": "ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "UDP sends datagrams without built-in guarantees of delivery, ordering, or retransmission. This does not meet the specific requirement in the question.",
          "text_th": "UDP: ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "IP addresses and forwards packets across networks without guaranteeing delivery. This does not meet the specific requirement in the question.",
          "text_th": "IP: ระบุที่อยู่และส่งแพ็กเก็ตข้ามเครือข่ายโดยไม่รับประกันการส่งถึง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "TCP provides a reliable, ordered byte stream with retransmission of lost data.",
        "th": "TCP = ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย"
      }
    },
    "keywords": "TCP (ทีซีพี) — ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย"
  },
  {
    "id": 1328,
    "dom": 4,
    "difficulty": "easy",
    "question": "A live audio application prefers low delay and can tolerate some lost packets. Which transport protocol is a suitable choice?",
    "options": [
      "TCP",
      "ARP",
      "UDP",
      "DNS"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: TCP provides a reliable, ordered byte stream with retransmission of lost data. This does not meet the specific requirement in the question.\nB. Incorrect: ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.\nC. Correct: UDP is suitable when low delay is preferred and some loss is tolerable, because it does not require built-in retransmission or ordered delivery. Application design still determines actual latency and recovery.\nD. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
    "short_explanation_en": "UDP is suitable when low delay is preferred and some loss is tolerable, because it does not require built-in retransmission or ordered delivery. Application design still determines actual latency and recovery.",
    "question_th": "แอปเสียงสดต้องการความหน่วงต่ำและยอมรับแพ็กเก็ตสูญหายบางส่วนได้ โปรโตคอลขนส่งใดเหมาะสม?",
    "options_th": [
      "TCP — ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย",
      "ARP — ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น",
      "UDP — ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง",
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address"
    ],
    "explanation_th": "A. ผิด: TCP: ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: UDP: ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "UDP is suitable when low delay is preferred and some loss is tolerable, because it does not require built-in retransmission or ordered delivery. Application design still determines actual latency and recovery.",
        "th": "UDP: ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "TCP provides a reliable, ordered byte stream with retransmission of lost data. This does not meet the specific requirement in the question.",
          "text_th": "TCP: ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.",
          "text_th": "ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "UDP sends datagrams without built-in guarantees of delivery, ordering, or retransmission.",
        "th": "UDP = ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง"
      }
    },
    "keywords": "UDP (ยูดีพี) — ส่งดาตาแกรมโดยไม่รับประกันลำดับหรือการส่งถึง"
  },
  {
    "id": 687,
    "dom": 4,
    "question": "Two application workloads share a large server segment. Only workload A needs the database service; workload B must not reach it. Managed host agents can enforce workload-specific rules, but the organization has no software-defined networking platform. Which approach BEST meets the stated need?",
    "options": [
      "Block both workloads from the database so they have identical permissions",
      "Permit the entire segment until a software-defined networking product is purchased",
      "Allow both workloads because sharing a segment establishes a shared business need",
      "Use the managed agents to permit A's required service and deny B's database path"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Granular workload policy can be implemented with endpoint agents/firewalls. The available enforcement can meet the scoped requirement without waiting for a specific product category. Option A is incorrect: This unnecessarily removes workload A's required service; the goal is differentiated permitted flows. Option B is incorrect: The stated host agents already supply an enforcement option; SDN is not the sole prerequisite for granular policy. Option C is incorrect: Network proximity does not establish that B needs the database; the stem explicitly says otherwise.",
    "short_explanation_en": "Micro-segmentation is a granular policy goal with multiple enforcement options, including host agents.",
    "question_th": "Workload แอปสองชุดอยู่ใน Server Segment ขนาดใหญ่เดียวกัน มีเพียง A ที่ต้องใช้บริการฐานข้อมูล ส่วน B ต้องเข้าไม่ได้ Host Agent ที่บริหารจัดการบังคับกฎเฉพาะ Workload ได้ แต่องค์กรไม่มี Platform SDN แนวทางใดตรงตามความต้องการที่สุด?",
    "options_th": [
      "ปิดทั้งสอง Workload ไม่ให้ใช้ฐานข้อมูลเพื่อให้มีสิทธิ์เหมือนกัน",
      "อนุญาตทั้ง Segment จนกว่าจะซื้อ SDN",
      "อนุญาตทั้งสองเพราะอยู่ Segment เดียวกันจึงมีความจำเป็นร่วม",
      "ใช้ Agent ที่บริหารจัดการอนุญาตบริการที่ A ต้องใช้และปฏิเสธเส้นทางฐานข้อมูลของ B"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: นโยบายละเอียดระดับ Workload ทำผ่าน Endpoint Agent/Firewall ได้ กลไกที่มีอยู่ทำตามความต้องการแบบจำกัดได้โดยไม่ต้องรอสินค้าเฉพาะประเภท\n- ข้อ A ไม่ถูกต้อง: วิธีนี้ตัดบริการจำเป็นของ A โดยไม่จำเป็น เป้าหมายคือแยกสิ่งที่อนุญาตตาม Workload\n- ข้อ B ไม่ถูกต้อง: Host Agent ที่ระบุให้ทางเลือกบังคับใช้ได้แล้ว SDN ไม่ใช่เงื่อนไขเดียวสำหรับนโยบายละเอียด\n- ข้อ C ไม่ถูกต้อง: ความใกล้กันในเครือข่ายไม่ยืนยันว่า B ต้องใช้ฐานข้อมูล และโจทย์ระบุว่าไม่ต้องใช้",
    "explanation_detail": {
      "correct": {
        "en": "Granular workload policy can be implemented with endpoint agents/firewalls. The available enforcement can meet the scoped requirement without waiting for a specific product category.",
        "th": "นโยบายละเอียดระดับ Workload ทำผ่าน Endpoint Agent/Firewall ได้ กลไกที่มีอยู่ทำตามความต้องการแบบจำกัดได้โดยไม่ต้องรอสินค้าเฉพาะประเภท"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This unnecessarily removes workload A's required service; the goal is differentiated permitted flows.",
          "text_th": "วิธีนี้ตัดบริการจำเป็นของ A โดยไม่จำเป็น เป้าหมายคือแยกสิ่งที่อนุญาตตาม Workload"
        },
        {
          "letter": "B",
          "text_en": "The stated host agents already supply an enforcement option; SDN is not the sole prerequisite for granular policy.",
          "text_th": "Host Agent ที่ระบุให้ทางเลือกบังคับใช้ได้แล้ว SDN ไม่ใช่เงื่อนไขเดียวสำหรับนโยบายละเอียด"
        },
        {
          "letter": "C",
          "text_en": "Network proximity does not establish that B needs the database; the stem explicitly says otherwise.",
          "text_th": "ความใกล้กันในเครือข่ายไม่ยืนยันว่า B ต้องใช้ฐานข้อมูล และโจทย์ระบุว่าไม่ต้องใช้"
        }
      ]
    }
  },
  {
    "id": 1329,
    "dom": 4,
    "difficulty": "easy",
    "question": "A website needs to protect data in transit between the browser and server. Which protocol provides encryption for HTTPS?",
    "options": [
      "TCP",
      "DNS",
      "ARP",
      "TLS"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: TCP provides a reliable, ordered byte stream with retransmission of lost data. This does not meet the specific requirement in the question.\nB. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.\nC. Incorrect: ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.\nD. Correct: HTTPS uses TLS to encrypt and protect communication between the browser and web server.",
    "short_explanation_en": "HTTPS uses TLS to encrypt and protect communication between the browser and web server.",
    "question_th": "เว็บไซต์ต้องปกป้องข้อมูลระหว่างเบราว์เซอร์และเซิร์ฟเวอร์ โปรโตคอลใดให้การเข้ารหัสสำหรับ HTTPS?",
    "options_th": [
      "TCP — ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย",
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address",
      "ARP — ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น",
      "TLS — ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส"
    ],
    "explanation_th": "A. ผิด: TCP: ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: TLS: ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "HTTPS uses TLS to encrypt and protect communication between the browser and web server.",
        "th": "TLS: ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "TCP provides a reliable, ordered byte stream with retransmission of lost data. This does not meet the specific requirement in the question.",
          "text_th": "TCP: ส่งข้อมูลแบบเชื่อถือได้ตามลำดับและส่งซ้ำเมื่อสูญหาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "ARP resolves an IPv4 address to a link-layer address on a local network. This does not meet the specific requirement in the question.",
          "text_th": "ARP: ค้นหา MAC Address ที่สัมพันธ์กับ IPv4 ในเครือข่ายท้องถิ่น ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "TLS encrypts and protects data in transit between communicating endpoints.",
        "th": "TLS = ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส"
      }
    },
    "keywords": "TLS (ทีแอลเอส) — ป้องกันข้อมูลระหว่างการสื่อสารด้วยการเข้ารหัส"
  },
  {
    "id": 1330,
    "dom": 4,
    "difficulty": "easy",
    "question": "A firewall must recognize reply packets belonging to an existing connection. Which type of firewall tracks connection state?",
    "options": [
      "Hub",
      "Stateless Firewall",
      "Stateful Firewall",
      "Repeater"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: A hub repeats incoming signals to other ports without selecting a destination by MAC address. This does not meet the specific requirement in the question.\nB. Incorrect: A stateless firewall evaluates packets against rules without tracking connection state. This does not meet the specific requirement in the question.\nC. Correct: A stateful firewall keeps connection state, allowing it to recognize reply packets associated with existing connections.\nD. Incorrect: A repeater regenerates signals to extend transmission distance. This does not meet the specific requirement in the question.",
    "short_explanation_en": "A stateful firewall keeps connection state, allowing it to recognize reply packets associated with existing connections.",
    "question_th": "ไฟร์วอลล์ต้องรู้จักแพ็กเก็ตตอบกลับของการเชื่อมต่อเดิม ไฟร์วอลล์ประเภทใดติดตามสถานะการเชื่อมต่อ?",
    "options_th": [
      "Hub — กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC",
      "Stateless Firewall — กรองแพ็กเก็ตแต่ละรายการตามกฎโดยไม่ติดตามสถานะ",
      "Stateful Firewall — กรองทราฟฟิกโดยติดตามสถานะการเชื่อมต่อ",
      "Repeater — ทวนสัญญาณเพื่อขยายระยะทาง"
    ],
    "explanation_th": "A. ผิด: Hub: กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Stateless Firewall: กรองแพ็กเก็ตแต่ละรายการตามกฎโดยไม่ติดตามสถานะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: Stateful Firewall: กรองทราฟฟิกโดยติดตามสถานะการเชื่อมต่อ จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: Repeater: ทวนสัญญาณเพื่อขยายระยะทาง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A stateful firewall keeps connection state, allowing it to recognize reply packets associated with existing connections.",
        "th": "Stateful Firewall: กรองทราฟฟิกโดยติดตามสถานะการเชื่อมต่อ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A hub repeats incoming signals to other ports without selecting a destination by MAC address. This does not meet the specific requirement in the question.",
          "text_th": "Hub: กระจายสัญญาณไปยังพอร์ตอื่นโดยไม่เลือกตาม MAC ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "A stateless firewall evaluates packets against rules without tracking connection state. This does not meet the specific requirement in the question.",
          "text_th": "Stateless Firewall: กรองแพ็กเก็ตแต่ละรายการตามกฎโดยไม่ติดตามสถานะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "A repeater regenerates signals to extend transmission distance. This does not meet the specific requirement in the question.",
          "text_th": "Repeater: ทวนสัญญาณเพื่อขยายระยะทาง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A stateful firewall tracks connections and recognizes traffic belonging to an established connection.",
        "th": "Stateful Firewall = กรองทราฟฟิกโดยติดตามสถานะการเชื่อมต่อ"
      }
    },
    "keywords": "Stateful Firewall (สเตตฟูล ไฟร์วอลล์) — กรองทราฟฟิกโดยติดตามสถานะการเชื่อมต่อ"
  },
  {
    "id": 1180,
    "dom": 4,
    "question": "A compromised workstation scans servers in the same internal network. Which response or conclusion BEST fits this situation?",
    "options": [
      "Encrypt backups only",
      "Add public DNS records",
      "Increase internet bandwidth",
      "Restrict internal flows"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Backup encryption does not restrict scanning between live internal hosts.; B. Incorrect — Public DNS records do not control internal lateral traffic.; C. Incorrect — Internet bandwidth does not restrict internal connections.; D. Correct — Restrict internal flows to reduce lateral movement from the compromised workstation.",
    "short_explanation_en": "Restrict internal flows to reduce lateral movement from the compromised workstation.",
    "question_th": "เวิร์กสเตชันที่ถูกบุกรุกสแกนเซิร์ฟเวอร์ในเครือข่ายภายในเดียวกัน ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เข้ารหัสข้อมูลสำรองเพียงอย่างเดียว",
      "เพิ่มระเบียน DNS สาธารณะ",
      "เพิ่มแบนด์วิดท์อินเทอร์เน็ต",
      "จำกัดการสื่อสารภายในเครือข่าย"
    ],
    "explanation_th": "A. ผิด — การเข้ารหัสข้อมูลสำรองไม่ได้จำกัดการสแกนระหว่างเครื่องที่กำลังใช้งานในเครือข่ายภายใน; B. ผิด — ระเบียน DNS สาธารณะไม่ได้ควบคุมการสื่อสารระหว่างเครื่องภายใน; C. ผิด — แบนด์วิดท์อินเทอร์เน็ตที่เพิ่มขึ้นไม่ได้จำกัดการเชื่อมต่อภายใน; D. ถูก — ควรจำกัดการสื่อสารภายในเพื่อลดโอกาสที่ผู้โจมตีจะเคลื่อนย้ายจากเวิร์กสเตชันที่ถูกบุกรุกไปยังระบบอื่น",
    "explanation_detail": {
      "correct": {
        "en": "Restrict internal flows to reduce lateral movement from the compromised workstation.",
        "th": "ควรจำกัดการสื่อสารภายในเพื่อลดโอกาสที่ผู้โจมตีจะเคลื่อนย้ายจากเวิร์กสเตชันที่ถูกบุกรุกไปยังระบบอื่น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Backup encryption does not restrict scanning between live internal hosts.",
          "text_th": "การเข้ารหัสข้อมูลสำรองไม่ได้จำกัดการสแกนระหว่างเครื่องที่กำลังใช้งานในเครือข่ายภายใน"
        },
        {
          "letter": "B",
          "text_en": "Public DNS records do not control internal lateral traffic.",
          "text_th": "ระเบียน DNS สาธารณะไม่ได้ควบคุมการสื่อสารระหว่างเครื่องภายใน"
        },
        {
          "letter": "C",
          "text_en": "Internet bandwidth does not restrict internal connections.",
          "text_th": "แบนด์วิดท์อินเทอร์เน็ตที่เพิ่มขึ้นไม่ได้จำกัดการเชื่อมต่อภายใน"
        }
      ],
      "exam_tip": {
        "en": "Limit east-west traffic to reduce the reach of a compromised internal host.",
        "th": "จำกัดทราฟฟิกระหว่างระบบภายในเพื่อลดขอบเขตที่เครื่องที่ถูกบุกรุกจะเข้าถึงได้"
      }
    }
  },
  {
    "id": 1331,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company wants to host a public web server in a separate network zone. Which architecture is designed for this purpose?",
    "options": [
      "NAT",
      "VPN",
      "DNS",
      "DMZ"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: NAT translates IP addresses rather than providing intrusion detection or access authentication. This does not meet the specific requirement in the question.\nB. Incorrect: A VPN provides a private connection over a network; a remote-access VPN can provide an encrypted tunnel. This does not meet the specific requirement in the question.\nC. Incorrect: DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.\nD. Correct: A DMZ separates a public-facing web server from internal network zones. Firewall policy controls traffic between these zones.",
    "short_explanation_en": "A DMZ separates a public-facing web server from internal network zones. Firewall policy controls traffic between these zones.",
    "question_th": "บริษัทต้องการวางเว็บเซิร์ฟเวอร์สาธารณะในเขตเครือข่ายแยก สถาปัตยกรรมใดออกแบบมาสำหรับจุดประสงค์นี้?",
    "options_th": [
      "NAT — แปลงหมายเลข IP",
      "VPN — สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส",
      "DNS — แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address",
      "DMZ — เขตเครือข่ายแยกสำหรับบริการที่เปิดให้ภายนอกเข้าถึง"
    ],
    "explanation_th": "A. ผิด: NAT: แปลงหมายเลข IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: VPN: สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: DMZ: เขตเครือข่ายแยกสำหรับบริการที่เปิดให้ภายนอกเข้าถึง จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "A DMZ separates a public-facing web server from internal network zones. Firewall policy controls traffic between these zones.",
        "th": "DMZ: เขตเครือข่ายแยกสำหรับบริการที่เปิดให้ภายนอกเข้าถึง จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NAT translates IP addresses rather than providing intrusion detection or access authentication. This does not meet the specific requirement in the question.",
          "text_th": "NAT: แปลงหมายเลข IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "A VPN provides a private connection over a network; a remote-access VPN can provide an encrypted tunnel. This does not meet the specific requirement in the question.",
          "text_th": "VPN: สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "DNS resolves domain names to records, including IP address records. This does not meet the specific requirement in the question.",
          "text_th": "DNS: แปลงชื่อโดเมนเป็นข้อมูล เช่น IP Address ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A DMZ is a separate network zone commonly used for publicly accessible services.",
        "th": "DMZ = เขตเครือข่ายแยกสำหรับบริการที่เปิดให้ภายนอกเข้าถึง"
      }
    },
    "keywords": "DMZ (ดีเอ็มแซด) — เขตเครือข่ายแยกสำหรับบริการที่เปิดให้ภายนอกเข้าถึง"
  },
  {
    "id": 1332,
    "dom": 4,
    "difficulty": "easy",
    "question": "An employee works remotely and needs an encrypted tunnel to the corporate network. Which technology is most suitable?",
    "options": [
      "VPN",
      "IDS",
      "DHCP",
      "VLAN"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A remote-access VPN can provide the encrypted tunnel required to reach the corporate network.\nB. Incorrect: An IDS detects suspicious activity and generates alerts rather than acting as an inline blocking control. This does not meet the specific requirement in the question.\nC. Incorrect: DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.\nD. Incorrect: A VLAN logically separates a switched LAN into distinct broadcast domains. This does not meet the specific requirement in the question.",
    "short_explanation_en": "A remote-access VPN can provide the encrypted tunnel required to reach the corporate network.",
    "question_th": "พนักงานทำงานระยะไกลและต้องการอุโมงค์เข้ารหัสไปยังเครือข่ายองค์กร เทคโนโลยีใดเหมาะสมที่สุด?",
    "options_th": [
      "VPN — สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส",
      "IDS — ตรวจจับการบุกรุกและแจ้งเตือน",
      "DHCP — แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ",
      "VLAN — แบ่งเครือข่าย LAN ทางตรรกะ"
    ],
    "explanation_th": "A. ถูก: VPN: สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: IDS: ตรวจจับการบุกรุกและแจ้งเตือน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: VLAN: แบ่งเครือข่าย LAN ทางตรรกะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A remote-access VPN can provide the encrypted tunnel required to reach the corporate network.",
        "th": "VPN: สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An IDS detects suspicious activity and generates alerts rather than acting as an inline blocking control. This does not meet the specific requirement in the question.",
          "text_th": "IDS: ตรวจจับการบุกรุกและแจ้งเตือน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "DHCP automatically assigns IP addresses and other network configuration. This does not meet the specific requirement in the question.",
          "text_th": "DHCP: แจกหมายเลข IP และค่าตั้งเครือข่ายอัตโนมัติ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "A VLAN logically separates a switched LAN into distinct broadcast domains. This does not meet the specific requirement in the question.",
          "text_th": "VLAN: แบ่งเครือข่าย LAN ทางตรรกะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A VPN provides a private connection over a network; a remote-access VPN can provide an encrypted tunnel.",
        "th": "VPN = สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส"
      }
    },
    "keywords": "VPN (วีพีเอ็น) — สร้างการเชื่อมต่อส่วนตัวผ่านเครือข่าย เช่น อุโมงค์เข้ารหัส"
  },
  {
    "id": 1333,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company wants to use a modern Wi-Fi security standard on supported devices. Which option is most appropriate?",
    "options": [
      "MAC Filtering",
      "WPA3",
      "WEP",
      "Open Wi-Fi"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: MAC filtering restricts access by device address; it does not provide strong wireless encryption or prevent address spoofing. This does not meet the specific requirement in the question.\nB. Correct: Among the listed options, WPA3 is the modern Wi-Fi security standard for supported devices; WEP is obsolete and the other options do not provide equivalent wireless protection.\nC. Incorrect: WEP is an obsolete wireless protection scheme with known weaknesses. This does not meet the specific requirement in the question.\nD. Incorrect: Open Wi-Fi does not use WPA protection; merely being open does not provide secure authentication. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Among the listed options, WPA3 is the modern Wi-Fi security standard for supported devices; WEP is obsolete and the other options do not provide equivalent wireless protection.",
    "question_th": "บริษัทต้องการใช้มาตรฐานความปลอดภัย Wi-Fi สมัยใหม่บนอุปกรณ์ที่รองรับ ตัวเลือกใดเหมาะสมที่สุด?",
    "options_th": [
      "MAC Filtering — กรองอุปกรณ์ตาม MAC Address ซึ่งปลอมแปลงได้",
      "WPA3 — มาตรฐานความปลอดภัย Wi-Fi รุ่นใหม่",
      "WEP — มาตรฐานเข้ารหัส Wi-Fi เก่าที่ไม่ปลอดภัย",
      "Open Wi-Fi — เครือข่าย Wi-Fi แบบเปิดที่ไม่มีการป้องกันแบบ WPA"
    ],
    "explanation_th": "A. ผิด: MAC Filtering: กรองอุปกรณ์ตาม MAC Address ซึ่งปลอมแปลงได้ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: WPA3: มาตรฐานความปลอดภัย Wi-Fi รุ่นใหม่ จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: WEP: มาตรฐานเข้ารหัส Wi-Fi เก่าที่ไม่ปลอดภัย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Open Wi-Fi: เครือข่าย Wi-Fi แบบเปิดที่ไม่มีการป้องกันแบบ WPA ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Among the listed options, WPA3 is the modern Wi-Fi security standard for supported devices; WEP is obsolete and the other options do not provide equivalent wireless protection.",
        "th": "WPA3: มาตรฐานความปลอดภัย Wi-Fi รุ่นใหม่ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "MAC filtering restricts access by device address; it does not provide strong wireless encryption or prevent address spoofing. This does not meet the specific requirement in the question.",
          "text_th": "MAC Filtering: กรองอุปกรณ์ตาม MAC Address ซึ่งปลอมแปลงได้ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "WEP is an obsolete wireless protection scheme with known weaknesses. This does not meet the specific requirement in the question.",
          "text_th": "WEP: มาตรฐานเข้ารหัส Wi-Fi เก่าที่ไม่ปลอดภัย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Open Wi-Fi does not use WPA protection; merely being open does not provide secure authentication. This does not meet the specific requirement in the question.",
          "text_th": "Open Wi-Fi: เครือข่าย Wi-Fi แบบเปิดที่ไม่มีการป้องกันแบบ WPA ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "WPA3 is a modern Wi-Fi security standard for compatible devices.",
        "th": "WPA3 = มาตรฐานความปลอดภัย Wi-Fi รุ่นใหม่"
      }
    },
    "keywords": "WPA3 (ดับเบิลยูพีเอทรี) — มาตรฐานความปลอดภัย Wi-Fi รุ่นใหม่"
  },
  {
    "id": 1192,
    "dom": 4,
    "question": "An inbound packet has source port 443 but matches no tracked connection on a stateful firewall. No rule permits this new inbound connection. Under a default-deny policy, which response is BEST?",
    "options": [
      "Allow based on source port",
      "Treat as authenticated",
      "Create permanent exception",
      "Deny under default-deny policy"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — A source port alone does not establish authorized connection state.; B. Incorrect — A source port does not authenticate the sender.; C. Incorrect — A permanent exception would bypass the intended connection policy.; D. Correct — Under the stated default-deny policy, reject traffic that lacks an allowed rule or valid tracked state.",
    "short_explanation_en": "Under the stated default-deny policy, reject traffic that lacks an allowed rule or valid tracked state.",
    "question_th": "แพ็กเก็ตขาเข้ามีพอร์ตต้นทาง 443 แต่ไม่ตรงกับการเชื่อมต่อใดที่ไฟร์วอลล์แบบติดตามสถานะบันทึกไว้ และไม่มีกฎอนุญาตการเชื่อมต่อขาเข้าใหม่นี้ ภายใต้นโยบายปฏิเสธโดยปริยาย ข้อใดเหมาะสมที่สุด?",
    "options_th": [
      "อนุญาตโดยดูพอร์ตต้นทาง",
      "ถือว่าผู้ส่งผ่านการยืนยันตัวตนแล้ว",
      "สร้างข้อยกเว้นถาวร",
      "ปฏิเสธตามนโยบายปฏิเสธโดยปริยาย"
    ],
    "explanation_th": "A. ผิด — พอร์ตต้นทางเพียงอย่างเดียวไม่ได้แสดงว่าแพ็กเก็ตเป็นส่วนหนึ่งของการเชื่อมต่อที่ได้รับอนุญาต; B. ผิด — หมายเลขพอร์ตต้นทางไม่ได้ยืนยันตัวตนผู้ส่ง; C. ผิด — ข้อยกเว้นถาวรจะเลี่ยงนโยบายควบคุมการเชื่อมต่อที่กำหนดไว้; D. ถูก — เมื่อไม่มีทั้งกฎอนุญาตและสถานะการเชื่อมต่อที่ถูกต้อง นโยบายปฏิเสธโดยปริยายกำหนดให้ปฏิเสธแพ็กเก็ตนี้",
    "explanation_detail": {
      "correct": {
        "en": "Under the stated default-deny policy, reject traffic that lacks an allowed rule or valid tracked state.",
        "th": "เมื่อไม่มีทั้งกฎอนุญาตและสถานะการเชื่อมต่อที่ถูกต้อง นโยบายปฏิเสธโดยปริยายกำหนดให้ปฏิเสธแพ็กเก็ตนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A source port alone does not establish authorized connection state.",
          "text_th": "พอร์ตต้นทางเพียงอย่างเดียวไม่ได้แสดงว่าแพ็กเก็ตเป็นส่วนหนึ่งของการเชื่อมต่อที่ได้รับอนุญาต"
        },
        {
          "letter": "B",
          "text_en": "A source port does not authenticate the sender.",
          "text_th": "หมายเลขพอร์ตต้นทางไม่ได้ยืนยันตัวตนผู้ส่ง"
        },
        {
          "letter": "C",
          "text_en": "A permanent exception would bypass the intended connection policy.",
          "text_th": "ข้อยกเว้นถาวรจะเลี่ยงนโยบายควบคุมการเชื่อมต่อที่กำหนดไว้"
        }
      ],
      "exam_tip": {
        "en": "Untracked traffic may be a permitted new connection; check policy as well as state.",
        "th": "ทราฟฟิกที่ยังไม่มีสถานะอาจเป็นการเชื่อมต่อใหม่ที่ได้รับอนุญาต จึงต้องตรวจทั้งนโยบายและสถานะ"
      }
    }
  },
  {
    "id": 1334,
    "dom": 4,
    "difficulty": "easy",
    "question": "A developer uploads application code while the cloud provider manages the operating system and runtime. Which service model is this?",
    "options": [
      "PaaS",
      "SaaS",
      "Private Cloud",
      "IaaS"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The developer deploys application code while the provider manages the OS and runtime. This is Platform as a Service (PaaS).\nB. Incorrect: SaaS provides a ready-to-use application managed by the provider. This does not meet the specific requirement in the question.\nC. Incorrect: A private cloud is provisioned for exclusive use by a single organization. This does not meet the specific requirement in the question.\nD. Incorrect: IaaS provides infrastructure such as virtual machines while the customer manages guest operating systems. This does not meet the specific requirement in the question.",
    "short_explanation_en": "The developer deploys application code while the provider manages the OS and runtime. This is Platform as a Service (PaaS).",
    "question_th": "นักพัฒนาอัปโหลดโค้ดโดยผู้ให้บริการคลาวด์ดูแลระบบปฏิบัติการและรันไทม์ เป็นบริการรูปแบบใด?",
    "options_th": [
      "PaaS — บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์",
      "SaaS — บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล",
      "Private Cloud — คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ",
      "IaaS — บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS"
    ],
    "explanation_th": "A. ถูก: PaaS: บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์ จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: SaaS: บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Private Cloud: คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: IaaS: บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "The developer deploys application code while the provider manages the OS and runtime. This is Platform as a Service (PaaS).",
        "th": "PaaS: บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SaaS provides a ready-to-use application managed by the provider. This does not meet the specific requirement in the question.",
          "text_th": "SaaS: บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "A private cloud is provisioned for exclusive use by a single organization. This does not meet the specific requirement in the question.",
          "text_th": "Private Cloud: คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "IaaS provides infrastructure such as virtual machines while the customer manages guest operating systems. This does not meet the specific requirement in the question.",
          "text_th": "IaaS: บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "PaaS lets customers deploy applications while the provider manages the operating system and runtime.",
        "th": "PaaS = บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์"
      }
    },
    "keywords": "PaaS (แพส) — บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์"
  },
  {
    "id": 1335,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company rents virtual machines and manages their guest operating systems. Which service model is this?",
    "options": [
      "PaaS",
      "Community Cloud",
      "IaaS",
      "SaaS"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: PaaS lets customers deploy applications while the provider manages the operating system and runtime. This does not meet the specific requirement in the question.\nB. Incorrect: A community cloud is reserved for organizations with shared concerns, such as compliance needs. This does not meet the specific requirement in the question.\nC. Correct: The company rents virtual machines but manages their guest operating systems. This is Infrastructure as a Service (IaaS).\nD. Incorrect: SaaS provides a ready-to-use application managed by the provider. This does not meet the specific requirement in the question.",
    "short_explanation_en": "The company rents virtual machines but manages their guest operating systems. This is Infrastructure as a Service (IaaS).",
    "question_th": "บริษัทเช่าเครื่องเสมือนและดูแลระบบปฏิบัติการภายในเอง เป็นบริการรูปแบบใด?",
    "options_th": [
      "PaaS — บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์",
      "Community Cloud — คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน",
      "IaaS — บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS",
      "SaaS — บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล"
    ],
    "explanation_th": "A. ผิด: PaaS: บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Community Cloud: คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: IaaS: บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: SaaS: บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "The company rents virtual machines but manages their guest operating systems. This is Infrastructure as a Service (IaaS).",
        "th": "IaaS: บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "PaaS lets customers deploy applications while the provider manages the operating system and runtime. This does not meet the specific requirement in the question.",
          "text_th": "PaaS: บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "A community cloud is reserved for organizations with shared concerns, such as compliance needs. This does not meet the specific requirement in the question.",
          "text_th": "Community Cloud: คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "SaaS provides a ready-to-use application managed by the provider. This does not meet the specific requirement in the question.",
          "text_th": "SaaS: บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "IaaS provides infrastructure such as virtual machines while the customer manages guest operating systems.",
        "th": "IaaS = บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS"
      }
    },
    "keywords": "IaaS (ไอแอส) — บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS"
  },
  {
    "id": 1256,
    "dom": 4,
    "question": "Endpoint protection misses a malicious connection. A network control blocks it. What does this demonstrate?",
    "question_th": "การป้องกันบนอุปกรณ์ปลายทางตรวจไม่พบการเชื่อมต่อที่เป็นอันตราย แต่การควบคุมบนเครือข่ายปิดกั้นได้ เหตุการณ์นี้แสดงหลักการใด?",
    "options": [
      "All controls should use identical detection logic",
      "Network controls guarantee all threats are blocked",
      "Complementary layers can reduce the impact of one control failing",
      "Endpoint protection is no longer necessary"
    ],
    "options_th": [
      "ทุกการควบคุมควรใช้ตรรกะตรวจจับเหมือนกันทั้งหมด",
      "การควบคุมเครือข่ายรับประกันว่าปิดกั้นภัยคุกคามได้ทุกชนิด",
      "ชั้นการป้องกันที่เสริมกันช่วยลดผลกระทบเมื่อการควบคุมหนึ่งล้มเหลว",
      "ไม่จำเป็นต้องมีการป้องกันบนอุปกรณ์ปลายทางอีกต่อไป"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Identical logic can create common blind spots across layers. Complementary observations and methods can catch failures that all-identical controls would repeat.\nB. Incorrect: Blocking one malicious connection demonstrates one successful detection or policy action, not a guarantee that network controls detect every threat.\nC. Correct: This is defense in depth: a network layer compensates for a missed endpoint detection. Complementary layers reduce dependence on any single control, though none guarantees complete protection.\nD. Incorrect: Endpoint protection can observe host activity unavailable to network controls, including local execution and some decrypted data. One miss does not eliminate its value.",
    "short_explanation_en": "This is defense in depth: a network layer compensates for a missed endpoint detection. Complementary layers reduce dependence on any single control, though none guarantees complete protection.",
    "explanation_th": "A. ผิด: ตรรกะเหมือนกันทั้งหมดอาจสร้างจุดบอดร่วมกันหลายชั้น การใช้ข้อมูลสังเกตและวิธีที่เสริมกันช่วยจับสิ่งที่การควบคุมเหมือนกันอาจพลาดซ้ำ\nB. ผิด: การปิดกั้นการเชื่อมต่ออันตรายครั้งหนึ่งแสดงความสำเร็จเฉพาะกรณี ไม่ได้เป็นหลักประกันว่าการควบคุมเครือข่ายตรวจพบภัยคุกคามทุกชนิด\nC. ถูก: นี่คือการป้องกันหลายชั้น โดยชั้นเครือข่ายชดเชยสิ่งที่ปลายทางตรวจพลาด ชั้นที่เสริมกันช่วยลดการพึ่งพาการควบคุมเพียงตัวเดียว แม้ไม่มีตัวใดรับประกันการป้องกันได้สมบูรณ์\nD. ผิด: การป้องกันปลายทางมองเห็นกิจกรรมบนโฮสต์ที่การควบคุมเครือข่ายอาจไม่เห็น เช่น การทำงานของโปรแกรมภายในและข้อมูลบางส่วนหลังถอดรหัส การพลาดครั้งเดียวไม่ได้ทำให้หมดประโยชน์",
    "explanation_detail": {
      "correct": {
        "en": "This is defense in depth: a network layer compensates for a missed endpoint detection. Complementary layers reduce dependence on any single control, though none guarantees complete protection.",
        "th": "นี่คือการป้องกันหลายชั้น โดยชั้นเครือข่ายชดเชยสิ่งที่ปลายทางตรวจพลาด ชั้นที่เสริมกันช่วยลดการพึ่งพาการควบคุมเพียงตัวเดียว แม้ไม่มีตัวใดรับประกันการป้องกันได้สมบูรณ์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Identical logic can create common blind spots across layers. Complementary observations and methods can catch failures that all-identical controls would repeat.",
          "text_th": "ตรรกะเหมือนกันทั้งหมดอาจสร้างจุดบอดร่วมกันหลายชั้น การใช้ข้อมูลสังเกตและวิธีที่เสริมกันช่วยจับสิ่งที่การควบคุมเหมือนกันอาจพลาดซ้ำ"
        },
        {
          "letter": "B",
          "text_en": "Blocking one malicious connection demonstrates one successful detection or policy action, not a guarantee that network controls detect every threat.",
          "text_th": "การปิดกั้นการเชื่อมต่ออันตรายครั้งหนึ่งแสดงความสำเร็จเฉพาะกรณี ไม่ได้เป็นหลักประกันว่าการควบคุมเครือข่ายตรวจพบภัยคุกคามทุกชนิด"
        },
        {
          "letter": "D",
          "text_en": "Endpoint protection can observe host activity unavailable to network controls, including local execution and some decrypted data. One miss does not eliminate its value.",
          "text_th": "การป้องกันปลายทางมองเห็นกิจกรรมบนโฮสต์ที่การควบคุมเครือข่ายอาจไม่เห็น เช่น การทำงานของโปรแกรมภายในและข้อมูลบางส่วนหลังถอดรหัส การพลาดครั้งเดียวไม่ได้ทำให้หมดประโยชน์"
        }
      ],
      "exam_tip": {
        "en": "Defense in depth relies on complementary coverage and managed failure modes, not a promise that any one layer is perfect.",
        "th": "การป้องกันหลายชั้นอาศัยขอบเขตที่เสริมกันและการจัดการกรณีล้มเหลว ไม่ใช่การรับรองว่าชั้นใดชั้นหนึ่งสมบูรณ์แบบ"
      }
    }
  },
  {
    "id": 1336,
    "dom": 4,
    "difficulty": "easy",
    "question": "Employees use a provider-managed online email application. Which service model is this?",
    "options": [
      "IaaS",
      "Hybrid Cloud",
      "PaaS",
      "SaaS"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: IaaS provides infrastructure such as virtual machines while the customer manages guest operating systems. This does not meet the specific requirement in the question.\nB. Incorrect: A hybrid cloud connects distinct cloud infrastructures to support data or application portability. This does not meet the specific requirement in the question.\nC. Incorrect: PaaS lets customers deploy applications while the provider manages the operating system and runtime. This does not meet the specific requirement in the question.\nD. Correct: Employees use a provider-managed email application rather than managing its runtime or operating system. This is Software as a Service (SaaS).",
    "short_explanation_en": "Employees use a provider-managed email application rather than managing its runtime or operating system. This is Software as a Service (SaaS).",
    "question_th": "พนักงานใช้แอปอีเมลออนไลน์ที่ผู้ให้บริการดูแล เป็นบริการรูปแบบใด?",
    "options_th": [
      "IaaS — บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS",
      "Hybrid Cloud — คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป",
      "PaaS — บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์",
      "SaaS — บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล"
    ],
    "explanation_th": "A. ผิด: IaaS: บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Hybrid Cloud: คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: PaaS: บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: SaaS: บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Employees use a provider-managed email application rather than managing its runtime or operating system. This is Software as a Service (SaaS).",
        "th": "SaaS: บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "IaaS provides infrastructure such as virtual machines while the customer manages guest operating systems. This does not meet the specific requirement in the question.",
          "text_th": "IaaS: บริการโครงสร้างพื้นฐานที่ลูกค้าดูแล guest OS ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "A hybrid cloud connects distinct cloud infrastructures to support data or application portability. This does not meet the specific requirement in the question.",
          "text_th": "Hybrid Cloud: คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "PaaS lets customers deploy applications while the provider manages the operating system and runtime. This does not meet the specific requirement in the question.",
          "text_th": "PaaS: บริการแพลตฟอร์มที่ผู้ให้บริการดูแล OS และรันไทม์ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "SaaS provides a ready-to-use application managed by the provider.",
        "th": "SaaS = บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล"
      }
    },
    "keywords": "SaaS (แซส) — บริการแอปพลิเคชันสำเร็จรูปที่ผู้ให้บริการดูแล"
  },
  {
    "id": 1337,
    "dom": 4,
    "difficulty": "easy",
    "question": "Several hospitals share a cloud reserved for organizations with common compliance needs. Which deployment model is this?",
    "options": [
      "Community Cloud",
      "Hybrid Cloud",
      "Private Cloud",
      "Public Cloud"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A cloud reserved for several hospitals with shared compliance concerns is a community cloud.\nB. Incorrect: A hybrid cloud connects distinct cloud infrastructures to support data or application portability. This does not meet the specific requirement in the question.\nC. Incorrect: A private cloud is provisioned for exclusive use by a single organization. This does not meet the specific requirement in the question.\nD. Incorrect: A public cloud is provisioned for open use by the general public. This does not meet the specific requirement in the question.",
    "short_explanation_en": "A cloud reserved for several hospitals with shared compliance concerns is a community cloud.",
    "question_th": "โรงพยาบาลหลายแห่งใช้คลาวด์ร่วมกันที่สงวนไว้สำหรับองค์กรที่มีข้อกำหนดร่วมกัน เป็นคลาวด์รูปแบบใด?",
    "options_th": [
      "Community Cloud — คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน",
      "Hybrid Cloud — คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป",
      "Private Cloud — คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ",
      "Public Cloud — คลาวด์เปิดให้ประชาชนทั่วไปใช้บริการ"
    ],
    "explanation_th": "A. ถูก: Community Cloud: คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: Hybrid Cloud: คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Private Cloud: คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Public Cloud: คลาวด์เปิดให้ประชาชนทั่วไปใช้บริการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "A cloud reserved for several hospitals with shared compliance concerns is a community cloud.",
        "th": "Community Cloud: คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A hybrid cloud connects distinct cloud infrastructures to support data or application portability. This does not meet the specific requirement in the question.",
          "text_th": "Hybrid Cloud: คลาวด์ต่างรูปแบบที่เชื่อมโยงกันเพื่อเคลื่อนย้ายข้อมูลหรือแอป ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "A private cloud is provisioned for exclusive use by a single organization. This does not meet the specific requirement in the question.",
          "text_th": "Private Cloud: คลาวด์สำหรับองค์กรเดียวโดยเฉพาะ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "A public cloud is provisioned for open use by the general public. This does not meet the specific requirement in the question.",
          "text_th": "Public Cloud: คลาวด์เปิดให้ประชาชนทั่วไปใช้บริการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "A community cloud is reserved for organizations with shared concerns, such as compliance needs.",
        "th": "Community Cloud = คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน"
      }
    },
    "keywords": "Community Cloud (คอมมิวนิตี คลาวด์) — คลาวด์สำหรับกลุ่มองค์กรที่มีข้อกังวลร่วมกัน"
  },
  {
    "id": 1338,
    "dom": 4,
    "difficulty": "easy",
    "question": "A cloud application adds capacity during busy periods and releases it afterward. Which cloud characteristic is demonstrated?",
    "options": [
      "Broad Network Access",
      "Measured Service",
      "Resource Pooling",
      "Rapid Elasticity"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Broad network access makes cloud services accessible over networks using varied client devices. This does not meet the specific requirement in the question.\nB. Incorrect: Measured service meters and reports resource usage, supporting usage-based billing. This does not meet the specific requirement in the question.\nC. Incorrect: Resource pooling shares provider resources among multiple consumers. This does not meet the specific requirement in the question.\nD. Correct: Adding capacity when demand grows and releasing it afterward demonstrates rapid elasticity.",
    "short_explanation_en": "Adding capacity when demand grows and releasing it afterward demonstrates rapid elasticity.",
    "question_th": "แอปคลาวด์เพิ่มทรัพยากรช่วงงานหนาแน่นและคืนทรัพยากรภายหลัง แสดงคุณลักษณะคลาวด์ใด?",
    "options_th": [
      "Broad Network Access — เข้าถึงบริการผ่านเครือข่ายจากอุปกรณ์หลากหลาย",
      "Measured Service — วัดและรายงานการใช้ทรัพยากร",
      "Resource Pooling — รวมทรัพยากรเพื่อจัดสรรให้ผู้ใช้หลายราย",
      "Rapid Elasticity — เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ"
    ],
    "explanation_th": "A. ผิด: Broad Network Access: เข้าถึงบริการผ่านเครือข่ายจากอุปกรณ์หลากหลาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Measured Service: วัดและรายงานการใช้ทรัพยากร ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Resource Pooling: รวมทรัพยากรเพื่อจัดสรรให้ผู้ใช้หลายราย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: Rapid Elasticity: เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Adding capacity when demand grows and releasing it afterward demonstrates rapid elasticity.",
        "th": "Rapid Elasticity: เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Broad network access makes cloud services accessible over networks using varied client devices. This does not meet the specific requirement in the question.",
          "text_th": "Broad Network Access: เข้าถึงบริการผ่านเครือข่ายจากอุปกรณ์หลากหลาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "Measured service meters and reports resource usage, supporting usage-based billing. This does not meet the specific requirement in the question.",
          "text_th": "Measured Service: วัดและรายงานการใช้ทรัพยากร ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Resource pooling shares provider resources among multiple consumers. This does not meet the specific requirement in the question.",
          "text_th": "Resource Pooling: รวมทรัพยากรเพื่อจัดสรรให้ผู้ใช้หลายราย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Rapid elasticity expands or releases resources quickly as demand changes.",
        "th": "Rapid Elasticity = เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ"
      }
    },
    "keywords": "Rapid Elasticity (แรพิด อีแลสติซิตี) — เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ"
  },
  {
    "id": 670,
    "dom": 4,
    "question": "A training diagram labels IP forwarding as OSI Layer 3 and as the Internet layer in a four-layer TCP/IP model. A reviewer says one label must be wrong because the layer numbers do not match. Which response is MOST accurate?",
    "options": [
      "Compare the described functions within each named model",
      "The different labels indicate that IP forwarding changes the application data format",
      "The TCP/IP diagram must add separate session and presentation layers",
      "Both models must number IP forwarding as Layer 3"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The models group communication functions differently. IP forwarding can be described consistently without requiring identical layer numbers or a one-to-one mapping. Option B is incorrect: Routing packets between networks is distinct from representing application data; different labels do not change the function. Option C is incorrect: This would impose the OSI structure on a different reference model rather than explain its grouping. Option D is incorrect: Layer numbering belongs to the named model; matching numbers are not required for comparable functions.",
    "short_explanation_en": "Compare layer functions in the named model rather than assuming layer numbers are interchangeable.",
    "question_th": "แผนภาพฝึกอบรมระบุการส่งต่อ IP ว่าอยู่ที่ OSI Layer 3 และอยู่ที่ Internet Layer ในแบบจำลอง TCP/IP สี่ชั้น ผู้ทบทวนบอกว่าป้ายหนึ่งต้องผิดเพราะเลขชั้นไม่ตรงกัน คำอธิบายใดถูกต้องที่สุด?",
    "options_th": [
      "เปรียบเทียบหน้าที่ที่อธิบายภายในแบบจำลองแต่ละแบบ",
      "ป้ายที่ต่างกันแสดงว่าการส่งต่อ IP เปลี่ยนรูปแบบข้อมูลของแอป",
      "แผนภาพ TCP/IP ต้องเพิ่ม Session และ Presentation แยกเป็นชั้น",
      "ทั้งสองแบบจำลองต้องกำหนดการส่งต่อ IP เป็นชั้นที่ 3"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: แบบจำลองจัดกลุ่มหน้าที่การสื่อสารต่างกัน จึงอธิบายการส่งต่อ IP ได้สอดคล้องกันโดยไม่ต้องมีเลขชั้นตรงกันหรือเทียบแบบหนึ่งต่อหนึ่ง\n- ข้อ B ไม่ถูกต้อง: การส่ง Packet ระหว่างเครือข่ายต่างจากการจัดรูปแบบข้อมูลแอป ป้ายที่ต่างกันไม่ได้เปลี่ยนหน้าที่จริง\n- ข้อ C ไม่ถูกต้อง: การเพิ่มเช่นนี้เป็นการบังคับโครงสร้าง OSI ให้แบบจำลองอื่น แทนที่จะอธิบายการจัดกลุ่มของแบบจำลองนั้น\n- ข้อ D ไม่ถูกต้อง: เลขชั้นขึ้นกับแบบจำลองที่ระบุ หน้าที่ที่เทียบกันได้ไม่จำเป็นต้องมีเลขตรงกัน",
    "explanation_detail": {
      "correct": {
        "en": "The models group communication functions differently. IP forwarding can be described consistently without requiring identical layer numbers or a one-to-one mapping.",
        "th": "แบบจำลองจัดกลุ่มหน้าที่การสื่อสารต่างกัน จึงอธิบายการส่งต่อ IP ได้สอดคล้องกันโดยไม่ต้องมีเลขชั้นตรงกันหรือเทียบแบบหนึ่งต่อหนึ่ง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Routing packets between networks is distinct from representing application data; different labels do not change the function.",
          "text_th": "การส่ง Packet ระหว่างเครือข่ายต่างจากการจัดรูปแบบข้อมูลแอป ป้ายที่ต่างกันไม่ได้เปลี่ยนหน้าที่จริง"
        },
        {
          "letter": "C",
          "text_en": "This would impose the OSI structure on a different reference model rather than explain its grouping.",
          "text_th": "การเพิ่มเช่นนี้เป็นการบังคับโครงสร้าง OSI ให้แบบจำลองอื่น แทนที่จะอธิบายการจัดกลุ่มของแบบจำลองนั้น"
        },
        {
          "letter": "D",
          "text_en": "Layer numbering belongs to the named model; matching numbers are not required for comparable functions.",
          "text_th": "เลขชั้นขึ้นกับแบบจำลองที่ระบุ หน้าที่ที่เทียบกันได้ไม่จำเป็นต้องมีเลขตรงกัน"
        }
      ]
    }
  },
  {
    "id": 1339,
    "dom": 4,
    "difficulty": "easy",
    "question": "A cloud provider records how much storage each customer uses for billing. Which characteristic is demonstrated?",
    "options": [
      "Measured Service",
      "Rapid Elasticity",
      "Resource Pooling",
      "Broad Network Access"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Metering each customer's storage use for billing demonstrates measured service.\nB. Incorrect: Rapid elasticity expands or releases resources quickly as demand changes. This does not meet the specific requirement in the question.\nC. Incorrect: Resource pooling shares provider resources among multiple consumers. This does not meet the specific requirement in the question.\nD. Incorrect: Broad network access makes cloud services accessible over networks using varied client devices. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Metering each customer's storage use for billing demonstrates measured service.",
    "question_th": "ผู้ให้บริการคลาวด์บันทึกปริมาณพื้นที่จัดเก็บที่ลูกค้าใช้เพื่อคิดค่าบริการ แสดงคุณลักษณะใด?",
    "options_th": [
      "Measured Service — วัดและรายงานการใช้ทรัพยากร",
      "Rapid Elasticity — เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ",
      "Resource Pooling — รวมทรัพยากรเพื่อจัดสรรให้ผู้ใช้หลายราย",
      "Broad Network Access — เข้าถึงบริการผ่านเครือข่ายจากอุปกรณ์หลากหลาย"
    ],
    "explanation_th": "A. ถูก: Measured Service: วัดและรายงานการใช้ทรัพยากร จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: Rapid Elasticity: เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Resource Pooling: รวมทรัพยากรเพื่อจัดสรรให้ผู้ใช้หลายราย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Broad Network Access: เข้าถึงบริการผ่านเครือข่ายจากอุปกรณ์หลากหลาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Metering each customer's storage use for billing demonstrates measured service.",
        "th": "Measured Service: วัดและรายงานการใช้ทรัพยากร จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Rapid elasticity expands or releases resources quickly as demand changes. This does not meet the specific requirement in the question.",
          "text_th": "Rapid Elasticity: เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Resource pooling shares provider resources among multiple consumers. This does not meet the specific requirement in the question.",
          "text_th": "Resource Pooling: รวมทรัพยากรเพื่อจัดสรรให้ผู้ใช้หลายราย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Broad network access makes cloud services accessible over networks using varied client devices. This does not meet the specific requirement in the question.",
          "text_th": "Broad Network Access: เข้าถึงบริการผ่านเครือข่ายจากอุปกรณ์หลากหลาย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Measured service meters and reports resource usage, supporting usage-based billing.",
        "th": "Measured Service = วัดและรายงานการใช้ทรัพยากร"
      }
    },
    "keywords": "Measured Service (เมเชิร์ด เซอร์วิส) — วัดและรายงานการใช้ทรัพยากร"
  },
  {
    "id": 1340,
    "dom": 4,
    "difficulty": "easy",
    "question": "An employee is already on the internal network but must still prove identity and authorization before accessing an application. Which security approach does this illustrate?",
    "options": [
      "NAT",
      "Zero Trust",
      "Implicit Trust",
      "Open Wi-Fi"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: NAT translates IP addresses rather than providing intrusion detection or access authentication. This does not meet the specific requirement in the question.\nB. Correct: Internal network location does not automatically grant access. Verifying identity and authorization before resource access reflects Zero Trust.\nC. Incorrect: Implicit trust assumes a user or device is trustworthy, for example because it is on an internal network. This does not meet the specific requirement in the question.\nD. Incorrect: Open Wi-Fi does not use WPA protection; merely being open does not provide secure authentication. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Internal network location does not automatically grant access. Verifying identity and authorization before resource access reflects Zero Trust.",
    "question_th": "พนักงานอยู่ในเครือข่ายภายในแล้วแต่ยังต้องยืนยันตัวตนและสิทธิ์ก่อนเข้าถึงแอป แสดงแนวทางความปลอดภัยใด?",
    "options_th": [
      "NAT — แปลงหมายเลข IP",
      "Zero Trust — ไม่ให้ความไว้วางใจโดยปริยายและตรวจสอบสิทธิ์เข้าถึงทรัพยากร",
      "Implicit Trust — ไว้วางใจโดยปริยาย เช่น จากตำแหน่งเครือข่าย",
      "Open Wi-Fi — เครือข่าย Wi-Fi แบบเปิดที่ไม่มีการป้องกันแบบ WPA"
    ],
    "explanation_th": "A. ผิด: NAT: แปลงหมายเลข IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ถูก: Zero Trust: ไม่ให้ความไว้วางใจโดยปริยายและตรวจสอบสิทธิ์เข้าถึงทรัพยากร จึงตรงกับงานที่โจทย์ระบุ\nC. ผิด: Implicit Trust: ไว้วางใจโดยปริยาย เช่น จากตำแหน่งเครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Open Wi-Fi: เครือข่าย Wi-Fi แบบเปิดที่ไม่มีการป้องกันแบบ WPA ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Internal network location does not automatically grant access. Verifying identity and authorization before resource access reflects Zero Trust.",
        "th": "Zero Trust: ไม่ให้ความไว้วางใจโดยปริยายและตรวจสอบสิทธิ์เข้าถึงทรัพยากร จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NAT translates IP addresses rather than providing intrusion detection or access authentication. This does not meet the specific requirement in the question.",
          "text_th": "NAT: แปลงหมายเลข IP ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Implicit trust assumes a user or device is trustworthy, for example because it is on an internal network. This does not meet the specific requirement in the question.",
          "text_th": "Implicit Trust: ไว้วางใจโดยปริยาย เช่น จากตำแหน่งเครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Open Wi-Fi does not use WPA protection; merely being open does not provide secure authentication. This does not meet the specific requirement in the question.",
          "text_th": "Open Wi-Fi: เครือข่าย Wi-Fi แบบเปิดที่ไม่มีการป้องกันแบบ WPA ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Zero Trust grants no implicit trust solely from network location and evaluates access to resources.",
        "th": "Zero Trust = ไม่ให้ความไว้วางใจโดยปริยายและตรวจสอบสิทธิ์เข้าถึงทรัพยากร"
      }
    },
    "keywords": "Zero Trust (ซีโร ทรัสต์) — ไม่ให้ความไว้วางใจโดยปริยายและตรวจสอบสิทธิ์เข้าถึงทรัพยากร"
  },
  {
    "id": 1169,
    "dom": 4,
    "question": "A developer creates a VM through a portal without contacting provider staff. Which response or conclusion BEST fits this situation?",
    "options": [
      "Broad network access",
      "On-demand self-service",
      "Measured service",
      "Resource pooling"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Broad network access describes access mechanisms rather than independent provisioning.\nB. Correct: On-demand self-service lets a consumer provision capabilities without provider staff interaction.\nC. Incorrect: Measured service concerns usage measurement and reporting.\nD. Incorrect: Resource pooling concerns shared resource allocation across consumers.",
    "short_explanation_en": "On-demand self-service lets a consumer provision capabilities without provider staff interaction.",
    "question_th": "นักพัฒนาสร้าง VM ผ่านพอร์ทัลโดยไม่ต้องติดต่อเจ้าหน้าที่ผู้ให้บริการ สอดคล้องกับคุณลักษณะใดของคลาวด์?",
    "options_th": [
      "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง (Broad network access)",
      "การจัดสรรด้วยตนเองตามต้องการ (On-demand self-service)",
      "บริการที่วัดการใช้งานได้ (Measured service)",
      "การรวมทรัพยากรเป็นกองกลาง (Resource pooling)"
    ],
    "explanation_th": "A. ผิด — Broad network access อธิบายกลไกการเข้าถึง ไม่ได้เน้นการจัดสรรโดยไม่ต้องติดต่อเจ้าหน้าที่\nB. ถูก — On-demand self-service ทำให้ผู้ใช้จัดสรรความสามารถของบริการได้โดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการให้\nC. ผิด — Measured service เกี่ยวข้องกับการวัดและรายงานการใช้งาน ไม่ใช่ขั้นตอนสร้าง VM ด้วยตนเอง\nD. ผิด — Resource pooling เกี่ยวข้องกับการจัดสรรทรัพยากรร่วมให้ผู้ใช้หลายราย ไม่ใช่การไม่ต้องติดต่อเจ้าหน้าที่",
    "explanation_detail": {
      "correct": {
        "en": "On-demand self-service lets a consumer provision capabilities without provider staff interaction.",
        "th": "On-demand self-service ทำให้ผู้ใช้จัดสรรความสามารถของบริการได้โดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการให้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Broad network access describes access mechanisms rather than independent provisioning.",
          "text_th": "Broad network access อธิบายกลไกการเข้าถึง ไม่ได้เน้นการจัดสรรโดยไม่ต้องติดต่อเจ้าหน้าที่"
        },
        {
          "letter": "C",
          "text_en": "Measured service concerns usage measurement and reporting.",
          "text_th": "Measured service เกี่ยวข้องกับการวัดและรายงานการใช้งาน ไม่ใช่ขั้นตอนสร้าง VM ด้วยตนเอง"
        },
        {
          "letter": "D",
          "text_en": "Resource pooling concerns shared resource allocation across consumers.",
          "text_th": "Resource pooling เกี่ยวข้องกับการจัดสรรทรัพยากรร่วมให้ผู้ใช้หลายราย ไม่ใช่การไม่ต้องติดต่อเจ้าหน้าที่"
        }
      ],
      "exam_tip": {
        "en": "Provisioning without provider staff interaction is on-demand self-service.",
        "th": "การจัดสรรทรัพยากรโดยไม่ต้องติดต่อเจ้าหน้าที่ผู้ให้บริการคือ On-demand self-service"
      }
    }
  },
  {
    "id": 1341,
    "dom": 4,
    "difficulty": "easy",
    "question": "A company uses a firewall, endpoint protection and access controls together. Which principle is illustrated?",
    "options": [
      "Implicit Trust",
      "Single Point of Failure",
      "Rapid Elasticity",
      "Defense in Depth"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Implicit trust assumes a user or device is trustworthy, for example because it is on an internal network. This does not meet the specific requirement in the question.\nB. Incorrect: A single point of failure is one component whose failure can stop a system. This does not meet the specific requirement in the question.\nC. Incorrect: Rapid elasticity expands or releases resources quickly as demand changes. This does not meet the specific requirement in the question.\nD. Correct: Using firewall, endpoint protection, and access controls together creates multiple defensive layers, illustrating defense in depth.",
    "short_explanation_en": "Using firewall, endpoint protection, and access controls together creates multiple defensive layers, illustrating defense in depth.",
    "question_th": "บริษัทใช้ไฟร์วอลล์ การป้องกันเครื่องปลายทาง และการควบคุมการเข้าถึงร่วมกัน แสดงหลักการใด?",
    "options_th": [
      "Implicit Trust — ไว้วางใจโดยปริยาย เช่น จากตำแหน่งเครือข่าย",
      "Single Point of Failure — จุดเดียวที่ขัดข้องแล้วทำให้ระบบหยุดทำงาน",
      "Rapid Elasticity — เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ",
      "Defense in Depth — ใช้มาตรการป้องกันหลายชั้นร่วมกัน"
    ],
    "explanation_th": "A. ผิด: Implicit Trust: ไว้วางใจโดยปริยาย เช่น จากตำแหน่งเครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Single Point of Failure: จุดเดียวที่ขัดข้องแล้วทำให้ระบบหยุดทำงาน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Rapid Elasticity: เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ถูก: Defense in Depth: ใช้มาตรการป้องกันหลายชั้นร่วมกัน จึงตรงกับงานที่โจทย์ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Using firewall, endpoint protection, and access controls together creates multiple defensive layers, illustrating defense in depth.",
        "th": "Defense in Depth: ใช้มาตรการป้องกันหลายชั้นร่วมกัน จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Implicit trust assumes a user or device is trustworthy, for example because it is on an internal network. This does not meet the specific requirement in the question.",
          "text_th": "Implicit Trust: ไว้วางใจโดยปริยาย เช่น จากตำแหน่งเครือข่าย ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "A single point of failure is one component whose failure can stop a system. This does not meet the specific requirement in the question.",
          "text_th": "Single Point of Failure: จุดเดียวที่ขัดข้องแล้วทำให้ระบบหยุดทำงาน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Rapid elasticity expands or releases resources quickly as demand changes. This does not meet the specific requirement in the question.",
          "text_th": "Rapid Elasticity: เพิ่มหรือลดทรัพยากรอย่างรวดเร็วตามความต้องการ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Defense in depth combines multiple layers of protective controls.",
        "th": "Defense in Depth = ใช้มาตรการป้องกันหลายชั้นร่วมกัน"
      }
    },
    "keywords": "Defense in Depth (ดีเฟนซ์ อิน เดปธ์) — ใช้มาตรการป้องกันหลายชั้นร่วมกัน"
  },
  {
    "id": 1342,
    "dom": 4,
    "difficulty": "easy",
    "question": "An industrial controller cannot be patched safely until scheduled maintenance. The team restricts access in the meantime. What does this temporary action represent?",
    "options": [
      "Mitigation",
      "Risk Acceptance",
      "Remediation",
      "Failover"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Restricting access reduces exposure while the vulnerability remains unpatched. This is mitigation through a temporary compensating measure, rather than remediation of the flaw.\nB. Incorrect: Risk acceptance is an authorized decision to retain a risk. This does not meet the specific requirement in the question.\nC. Incorrect: Remediation fixes a vulnerability or its underlying cause. This does not meet the specific requirement in the question.\nD. Incorrect: Failover switches service to a backup system when the primary system fails. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Restricting access reduces exposure while the vulnerability remains unpatched. This is mitigation through a temporary compensating measure, rather than remediation of the flaw.",
    "question_th": "อุปกรณ์ควบคุมอุตสาหกรรมยังแพตช์อย่างปลอดภัยไม่ได้จนกว่าจะถึงช่วงบำรุงรักษา ทีมจึงจำกัดการเข้าถึงชั่วคราว การดำเนินการชั่วคราวนี้คืออะไร?",
    "options_th": [
      "Mitigation — ลดความเสี่ยงหรือผลกระทบโดยอาจยังไม่แก้ช่องโหว่",
      "Risk Acceptance — ยอมรับความเสี่ยงโดยผู้มีอำนาจตัดสินใจ",
      "Remediation — แก้ไขช่องโหว่หรือต้นเหตุ",
      "Failover — สลับการทำงานไปยังระบบสำรอง"
    ],
    "explanation_th": "A. ถูก: Mitigation: ลดความเสี่ยงหรือผลกระทบโดยอาจยังไม่แก้ช่องโหว่ จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: Risk Acceptance: ยอมรับความเสี่ยงโดยผู้มีอำนาจตัดสินใจ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Remediation: แก้ไขช่องโหว่หรือต้นเหตุ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Failover: สลับการทำงานไปยังระบบสำรอง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Restricting access reduces exposure while the vulnerability remains unpatched. This is mitigation through a temporary compensating measure, rather than remediation of the flaw.",
        "th": "Mitigation: ลดความเสี่ยงหรือผลกระทบโดยอาจยังไม่แก้ช่องโหว่ จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Risk acceptance is an authorized decision to retain a risk. This does not meet the specific requirement in the question.",
          "text_th": "Risk Acceptance: ยอมรับความเสี่ยงโดยผู้มีอำนาจตัดสินใจ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Remediation fixes a vulnerability or its underlying cause. This does not meet the specific requirement in the question.",
          "text_th": "Remediation: แก้ไขช่องโหว่หรือต้นเหตุ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Failover switches service to a backup system when the primary system fails. This does not meet the specific requirement in the question.",
          "text_th": "Failover: สลับการทำงานไปยังระบบสำรอง ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Mitigation reduces risk or impact and may leave the underlying vulnerability unresolved.",
        "th": "Mitigation = ลดความเสี่ยงหรือผลกระทบโดยอาจยังไม่แก้ช่องโหว่"
      }
    },
    "keywords": "Mitigation (มิทิเกชัน) — ลดความเสี่ยงหรือผลกระทบโดยอาจยังไม่แก้ช่องโหว่"
  },
  {
    "id": 1343,
    "dom": 4,
    "difficulty": "easy",
    "question": "A backup server takes over when the primary server fails. What is this process called?",
    "options": [
      "Failover",
      "Segmentation",
      "Encryption",
      "Load Balancing"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: When the backup server takes over from a failed primary, the process is failover.\nB. Incorrect: Segmentation divides networks into parts to control communication between them. This does not meet the specific requirement in the question.\nC. Incorrect: Encryption protects data against unauthorized reading. This does not meet the specific requirement in the question.\nD. Incorrect: Load balancing distributes work across systems rather than specifically describing takeover after failure. This does not meet the specific requirement in the question.",
    "short_explanation_en": "When the backup server takes over from a failed primary, the process is failover.",
    "question_th": "เซิร์ฟเวอร์สำรองรับงานแทนเมื่อเซิร์ฟเวอร์หลักขัดข้อง กระบวนการนี้เรียกว่าอะไร?",
    "options_th": [
      "Failover — สลับการทำงานไปยังระบบสำรอง",
      "Segmentation — แบ่งเครือข่ายออกเป็นส่วนเพื่อควบคุมการสื่อสาร",
      "Encryption — เข้ารหัสข้อมูลเพื่อป้องกันการอ่านโดยไม่ได้รับอนุญาต",
      "Load Balancing — กระจายภาระงานระหว่างระบบ"
    ],
    "explanation_th": "A. ถูก: Failover: สลับการทำงานไปยังระบบสำรอง จึงตรงกับงานที่โจทย์ระบุ\nB. ผิด: Segmentation: แบ่งเครือข่ายออกเป็นส่วนเพื่อควบคุมการสื่อสาร ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ผิด: Encryption: เข้ารหัสข้อมูลเพื่อป้องกันการอ่านโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nD. ผิด: Load Balancing: กระจายภาระงานระหว่างระบบ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "When the backup server takes over from a failed primary, the process is failover.",
        "th": "Failover: สลับการทำงานไปยังระบบสำรอง จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Segmentation divides networks into parts to control communication between them. This does not meet the specific requirement in the question.",
          "text_th": "Segmentation: แบ่งเครือข่ายออกเป็นส่วนเพื่อควบคุมการสื่อสาร ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "C",
          "text_en": "Encryption protects data against unauthorized reading. This does not meet the specific requirement in the question.",
          "text_th": "Encryption: เข้ารหัสข้อมูลเพื่อป้องกันการอ่านโดยไม่ได้รับอนุญาต ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Load balancing distributes work across systems rather than specifically describing takeover after failure. This does not meet the specific requirement in the question.",
          "text_th": "Load Balancing: กระจายภาระงานระหว่างระบบ ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Failover switches service to a backup system when the primary system fails.",
        "th": "Failover = สลับการทำงานไปยังระบบสำรอง"
      }
    },
    "keywords": "Failover (เฟลโอเวอร์) — สลับการทำงานไปยังระบบสำรอง"
  },
  {
    "id": 1246,
    "dom": 4,
    "question": "A port-based firewall permits TCP 443. An unauthorized application also uses that port. What is the best improvement?",
    "question_th": "ไฟร์วอลล์ที่กรองตามพอร์ตอนุญาต TCP 443 แต่แอปพลิเคชันที่ไม่ได้รับอนุญาตก็ใช้พอร์ตนี้ด้วย ควรปรับปรุงอย่างไร?",
    "options": [
      "Assume port 443 identifies the approved app",
      "Use application-aware policy where supported",
      "Change only the DNS resolver",
      "Allow all encrypted traffic"
    ],
    "options_th": [
      "ถือว่าพอร์ต 443 ระบุแอปพลิเคชันที่อนุมัติแล้วเสมอ",
      "ใช้นโยบายที่ตรวจจำแนกแอปพลิเคชันได้ หากระบบรองรับ",
      "เปลี่ยนเฉพาะตัวแก้ชื่อ DNS",
      "อนุญาตข้อมูลที่เข้ารหัสทั้งหมด"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A port number is a convention that software can reuse. Seeing TCP 443 does not prove that the traffic belongs to the approved application.\nB. Correct: Application-aware controls can use protocol behavior and other supported signals beyond port numbers to enforce application policy. Encrypted traffic may require additional visibility, so capability and coverage must be validated.\nC. Incorrect: Changing the DNS resolver does not distinguish two applications that connect on the same allowed port, especially if they use known addresses.\nD. Incorrect: Encryption protects a connection's contents but does not make its application authorized. Allowing all encrypted traffic expands the bypass.",
    "short_explanation_en": "Application-aware controls can use protocol behavior and other supported signals beyond port numbers to enforce application policy. Encrypted traffic may require additional visibility, so capability and coverage must be validated.",
    "explanation_th": "A. ผิด: หมายเลขพอร์ตเป็นข้อตกลงที่ซอฟต์แวร์อื่นนำไปใช้ได้ การพบ TCP 443 จึงไม่ได้พิสูจน์ว่าข้อมูลมาจากแอปพลิเคชันที่อนุมัติ\nB. ถูก: การควบคุมที่จำแนกแอปพลิเคชันได้ใช้พฤติกรรมโปรโตคอลและสัญญาณที่รองรับเพิ่มเติมจากพอร์ตเพื่อบังคับนโยบาย ข้อมูลที่เข้ารหัสอาจต้องมีการมองเห็นเพิ่ม จึงต้องตรวจสอบความสามารถและขอบเขตที่ครอบคลุม\nC. ผิด: การเปลี่ยนตัวแก้ชื่อ DNS ไม่ได้แยกสองแอปพลิเคชันที่เชื่อมต่อผ่านพอร์ตเดียวกัน โดยเฉพาะเมื่อใช้ที่อยู่ที่ทราบอยู่แล้ว\nD. ผิด: การเข้ารหัสปกป้องเนื้อหาการเชื่อมต่อ แต่ไม่ได้ทำให้แอปพลิเคชันนั้นได้รับอนุญาต การเปิดข้อมูลเข้ารหัสทั้งหมดจึงขยายช่องทางเลี่ยงนโยบาย",
    "explanation_detail": {
      "correct": {
        "en": "Application-aware controls can use protocol behavior and other supported signals beyond port numbers to enforce application policy. Encrypted traffic may require additional visibility, so capability and coverage must be validated.",
        "th": "การควบคุมที่จำแนกแอปพลิเคชันได้ใช้พฤติกรรมโปรโตคอลและสัญญาณที่รองรับเพิ่มเติมจากพอร์ตเพื่อบังคับนโยบาย ข้อมูลที่เข้ารหัสอาจต้องมีการมองเห็นเพิ่ม จึงต้องตรวจสอบความสามารถและขอบเขตที่ครอบคลุม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A port number is a convention that software can reuse. Seeing TCP 443 does not prove that the traffic belongs to the approved application.",
          "text_th": "หมายเลขพอร์ตเป็นข้อตกลงที่ซอฟต์แวร์อื่นนำไปใช้ได้ การพบ TCP 443 จึงไม่ได้พิสูจน์ว่าข้อมูลมาจากแอปพลิเคชันที่อนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "Changing the DNS resolver does not distinguish two applications that connect on the same allowed port, especially if they use known addresses.",
          "text_th": "การเปลี่ยนตัวแก้ชื่อ DNS ไม่ได้แยกสองแอปพลิเคชันที่เชื่อมต่อผ่านพอร์ตเดียวกัน โดยเฉพาะเมื่อใช้ที่อยู่ที่ทราบอยู่แล้ว"
        },
        {
          "letter": "D",
          "text_en": "Encryption protects a connection's contents but does not make its application authorized. Allowing all encrypted traffic expands the bypass.",
          "text_th": "การเข้ารหัสปกป้องเนื้อหาการเชื่อมต่อ แต่ไม่ได้ทำให้แอปพลิเคชันนั้นได้รับอนุญาต การเปิดข้อมูลเข้ารหัสทั้งหมดจึงขยายช่องทางเลี่ยงนโยบาย"
        }
      ],
      "exam_tip": {
        "en": "A port indicates a possible service, not trustworthy application identity. Verify the enforcement system's actual visibility.",
        "th": "พอร์ตบ่งชี้บริการที่อาจใช้ ไม่ใช่ตัวตนแอปพลิเคชันที่เชื่อถือได้ ควรตรวจว่าระบบบังคับนโยบายมองเห็นอะไรได้จริง"
      }
    }
  },
  {
    "id": 1344,
    "dom": 4,
    "difficulty": "easy",
    "question": "A new smart camera still uses its factory-set password. Which action directly reduces the risk of unauthorized login?",
    "options": [
      "Hide SSID",
      "Increase Bandwidth",
      "Change Default Password",
      "Enable NTP"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Hiding an SSID suppresses its usual broadcast but does not secure the camera login credentials. This does not meet the specific requirement in the question.\nB. Incorrect: Increasing bandwidth raises network capacity rather than fixing weak login credentials. This does not meet the specific requirement in the question.\nC. Correct: Replacing the known factory-set password with a strong unique password directly addresses the unauthorized login risk described.\nD. Incorrect: Enabling NTP synchronizes time rather than changing insecure login credentials. This does not meet the specific requirement in the question.",
    "short_explanation_en": "Replacing the known factory-set password with a strong unique password directly addresses the unauthorized login risk described.",
    "question_th": "กล้องอัจฉริยะใหม่ยังใช้รหัสผ่านจากโรงงาน การดำเนินการใดลดความเสี่ยงการเข้าสู่ระบบโดยไม่ได้รับอนุญาตโดยตรง?",
    "options_th": [
      "Hide SSID — ซ่อนชื่อเครือข่าย Wi-Fi ซึ่งไม่ใช่การยืนยันตัวตน",
      "Increase Bandwidth — เพิ่มความจุการรับส่งข้อมูล",
      "Change Default Password — เปลี่ยนรหัสผ่านจากโรงงานเป็นรหัสที่ปลอดภัย",
      "Enable NTP — เปิดการปรับเวลาให้ตรงกัน"
    ],
    "explanation_th": "A. ผิด: Hide SSID: ซ่อนชื่อเครือข่าย Wi-Fi ซึ่งไม่ใช่การยืนยันตัวตน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nB. ผิด: Increase Bandwidth: เพิ่มความจุการรับส่งข้อมูล ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม\nC. ถูก: Change Default Password: เปลี่ยนรหัสผ่านจากโรงงานเป็นรหัสที่ปลอดภัย จึงตรงกับงานที่โจทย์ระบุ\nD. ผิด: Enable NTP: เปิดการปรับเวลาให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม",
    "explanation_detail": {
      "correct": {
        "en": "Replacing the known factory-set password with a strong unique password directly addresses the unauthorized login risk described.",
        "th": "Change Default Password: เปลี่ยนรหัสผ่านจากโรงงานเป็นรหัสที่ปลอดภัย จึงตรงกับงานที่โจทย์ระบุ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Hiding an SSID suppresses its usual broadcast but does not secure the camera login credentials. This does not meet the specific requirement in the question.",
          "text_th": "Hide SSID: ซ่อนชื่อเครือข่าย Wi-Fi ซึ่งไม่ใช่การยืนยันตัวตน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "B",
          "text_en": "Increasing bandwidth raises network capacity rather than fixing weak login credentials. This does not meet the specific requirement in the question.",
          "text_th": "Increase Bandwidth: เพิ่มความจุการรับส่งข้อมูล ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        },
        {
          "letter": "D",
          "text_en": "Enabling NTP synchronizes time rather than changing insecure login credentials. This does not meet the specific requirement in the question.",
          "text_th": "Enable NTP: เปิดการปรับเวลาให้ตรงกัน ซึ่งไม่ใช่หน้าที่หรือคุณสมบัติหลักที่โจทย์ถาม"
        }
      ],
      "exam_tip": {
        "en": "Changing a factory-set password to a strong unique password directly reduces unauthorized login risk.",
        "th": "Change Default Password = เปลี่ยนรหัสผ่านจากโรงงานเป็นรหัสที่ปลอดภัย"
      }
    },
    "keywords": "Change Default Password (เชนจ์ ดีฟอลต์ พาสเวิร์ด) — เปลี่ยนรหัสผ่านจากโรงงานเป็นรหัสที่ปลอดภัย"
  },
  {
    "id": 1175,
    "dom": 4,
    "question": "A firewall and monitoring system depend on the same administrator credential. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add identical shared credential",
      "Separate administration and privileges",
      "Disable monitoring",
      "Increase firewall speed"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Reusing the same credential preserves the shared compromise path.\nB. Correct: Separate administrative credentials and privileges to reduce common failure across controls.\nC. Incorrect: Disabling monitoring removes a defense rather than improves independence.\nD. Incorrect: Firewall speed does not separate administrative trust.",
    "short_explanation_en": "Separate administrative credentials and privileges to reduce common failure across controls.",
    "question_th": "ไฟร์วอลล์และระบบเฝ้าติดตามใช้ข้อมูลรับรองผู้ดูแลเดียวกัน ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มข้อมูลรับรองร่วมที่เหมือนเดิม",
      "แยกการดูแลและสิทธิ์ออกจากกัน",
      "ปิดระบบเฝ้าติดตาม",
      "เพิ่มความเร็วไฟร์วอลล์"
    ],
    "explanation_th": "A. ผิด — การใช้ข้อมูลรับรองเดิมร่วมกันยังคงช่องทางที่การยึดบัญชีเดียวกระทบทั้งสองระบบ\nB. ถูก — แยกข้อมูลรับรองและสิทธิ์ผู้ดูแลเพื่อลดโอกาสที่การยึดบัญชีเดียวจะกระทบมาตรการควบคุมหลายตัวพร้อมกัน\nC. ผิด — การปิดการเฝ้าติดตามตัดการป้องกันหนึ่งชั้น ไม่ได้ทำให้มาตรการเป็นอิสระขึ้น\nD. ผิด — ความเร็วไฟร์วอลล์ไม่แยกขอบเขตความเชื่อถือด้านการดูแลระบบ",
    "explanation_detail": {
      "correct": {
        "en": "Separate administrative credentials and privileges to reduce common failure across controls.",
        "th": "แยกข้อมูลรับรองและสิทธิ์ผู้ดูแลเพื่อลดโอกาสที่การยึดบัญชีเดียวจะกระทบมาตรการควบคุมหลายตัวพร้อมกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Reusing the same credential preserves the shared compromise path.",
          "text_th": "การใช้ข้อมูลรับรองเดิมร่วมกันยังคงช่องทางที่การยึดบัญชีเดียวกระทบทั้งสองระบบ"
        },
        {
          "letter": "C",
          "text_en": "Disabling monitoring removes a defense rather than improves independence.",
          "text_th": "การปิดการเฝ้าติดตามตัดการป้องกันหนึ่งชั้น ไม่ได้ทำให้มาตรการเป็นอิสระขึ้น"
        },
        {
          "letter": "D",
          "text_en": "Firewall speed does not separate administrative trust.",
          "text_th": "ความเร็วไฟร์วอลล์ไม่แยกขอบเขตความเชื่อถือด้านการดูแลระบบ"
        }
      ],
      "exam_tip": {
        "en": "Independent controls need independent administrative trust boundaries as well as separate products.",
        "th": "มาตรการที่เป็นอิสระควรแยกขอบเขตความเชื่อถือของผู้ดูแลด้วย ไม่ใช่มีเพียงผลิตภัณฑ์คนละตัว"
      }
    }
  },
  {
    "id": 682,
    "dom": 4,
    "question": "A production controller has a known vulnerability. An immediate restart would interrupt a safety-critical process. The operations owner authorizes a tested update during the next safe maintenance window and permits temporary network restrictions now. Which interim plan BEST follows those constraints?",
    "options": [
      "Restart immediately because network-connected controllers follow the same update schedule as laptops",
      "Restrict unnecessary paths, monitor the controller, and track the owner and scheduled update",
      "Keep current connectivity and defer assigning remediation responsibility until the maintenance window",
      "Close the vulnerability finding once a separate VLAN is assigned"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Authorized compensating controls reduce exposure while the vulnerability remains owned and tracked for tested remediation within the safe operational window. Option A is incorrect: This ignores the stated physical-process consequence and the authorized safe-maintenance plan. Option C is incorrect: The approved temporary restrictions are available now; leaving exposure and ownership unaddressed wastes that permitted risk reduction. Option D is incorrect: Segmentation can reduce exposure but does not repair vulnerable controller software; remediation must remain tracked.",
    "short_explanation_en": "OT compensating measures reduce exposure while safe, owned and tested remediation remains necessary.",
    "question_th": "ตัวควบคุม Production มีช่องโหว่ที่ทราบแล้ว การ Restart ทันทีจะขัดจังหวะกระบวนการสำคัญต่อความปลอดภัย เจ้าของงานอนุมัติให้อัปเดตที่ทดสอบแล้วในช่วงบำรุงรักษาที่ปลอดภัยถัดไป และอนุญาตข้อจำกัดเครือข่ายชั่วคราวขณะนี้ แผนระหว่างรอใดเหมาะสมที่สุดตามเงื่อนไข?",
    "options_th": [
      "Restart ทันทีเพราะ Controller ที่เชื่อมเครือข่ายใช้กำหนดอัปเดตเดียวกับ Laptop",
      "จำกัดเส้นทางที่ไม่จำเป็น ติดตาม Controller และบันทึกผู้รับผิดชอบกับกำหนดอัปเดต",
      "คงการเชื่อมต่อเดิมและรอกำหนดผู้รับผิดชอบเมื่อถึงช่วงบำรุงรักษา",
      "ปิดผลตรวจช่องโหว่เมื่อกำหนด VLAN แยกแล้ว"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: มาตรการชดเชยที่อนุมัติลดการเปิดเผยระหว่างที่ยังมีช่องโหว่ โดยมีผู้รับผิดชอบและติดตามการแก้ไขที่ทดสอบแล้วในช่วงปฏิบัติการที่ปลอดภัย\n- ข้อ A ไม่ถูกต้อง: วิธีนี้ละเลยผลต่อกระบวนการกายภาพที่ระบุและแผนบำรุงรักษาปลอดภัยที่อนุมัติ\n- ข้อ C ไม่ถูกต้อง: สามารถจำกัดชั่วคราวตามอนุมัติได้แล้ว การปล่อยการเปิดเผยและผู้รับผิดชอบค้างไว้ทำให้ไม่ได้ลดความเสี่ยงที่ทำได้\n- ข้อ D ไม่ถูกต้อง: Segmentation ลดการเปิดเผยได้ แต่ไม่ได้แก้ซอฟต์แวร์ Controller ที่มีช่องโหว่ จึงต้องติดตามการแก้ไขต่อ",
    "explanation_detail": {
      "correct": {
        "en": "Authorized compensating controls reduce exposure while the vulnerability remains owned and tracked for tested remediation within the safe operational window.",
        "th": "มาตรการชดเชยที่อนุมัติลดการเปิดเผยระหว่างที่ยังมีช่องโหว่ โดยมีผู้รับผิดชอบและติดตามการแก้ไขที่ทดสอบแล้วในช่วงปฏิบัติการที่ปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This ignores the stated physical-process consequence and the authorized safe-maintenance plan.",
          "text_th": "วิธีนี้ละเลยผลต่อกระบวนการกายภาพที่ระบุและแผนบำรุงรักษาปลอดภัยที่อนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "The approved temporary restrictions are available now; leaving exposure and ownership unaddressed wastes that permitted risk reduction.",
          "text_th": "สามารถจำกัดชั่วคราวตามอนุมัติได้แล้ว การปล่อยการเปิดเผยและผู้รับผิดชอบค้างไว้ทำให้ไม่ได้ลดความเสี่ยงที่ทำได้"
        },
        {
          "letter": "D",
          "text_en": "Segmentation can reduce exposure but does not repair vulnerable controller software; remediation must remain tracked.",
          "text_th": "Segmentation ลดการเปิดเผยได้ แต่ไม่ได้แก้ซอฟต์แวร์ Controller ที่มีช่องโหว่ จึงต้องติดตามการแก้ไขต่อ"
        }
      ]
    }
  },
  {
    "id": 1244,
    "dom": 4,
    "question": "A firewall allows HTTPS to a web server. The team wants to block a specific unsafe HTTP request while allowing normal requests. Which control is best suited?",
    "question_th": "ไฟร์วอลล์อนุญาต HTTPS ไปยังเว็บเซิร์ฟเวอร์ ทีมต้องการปิดกั้นคำขอ HTTP ที่เป็นอันตรายบางรายการโดยยังให้คำขอปกติผ่านได้ การควบคุมใดเหมาะสมที่สุด?",
    "options": [
      "A rule blocking all TCP 443 traffic",
      "A web application firewall with appropriate decrypted HTTPS inspection",
      "A VLAN for DNS servers",
      "A rule allowing only TCP 443"
    ],
    "options_th": [
      "กฎปิดกั้นข้อมูล TCP พอร์ต 443 ทั้งหมด",
      "ไฟร์วอลล์เว็บแอปพลิเคชัน (WAF) ที่ตรวจเนื้อหา HTTPS หลังถอดรหัสได้อย่างเหมาะสม",
      "VLAN สำหรับเซิร์ฟเวอร์ DNS",
      "กฎอนุญาตเฉพาะ TCP พอร์ต 443"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Blocking all TCP 443 traffic would block legitimate HTTPS requests as well as unsafe ones, violating the requirement to preserve normal access.\nB. Correct: A WAF can apply HTTP-aware rules to individual requests. For HTTPS it must see decrypted content, for example by terminating TLS or using an authorized inspection arrangement.\nC. Incorrect: A DNS-server VLAN organizes and isolates DNS infrastructure; it does not inspect HTTP request parameters or payloads sent to the web application.\nD. Incorrect: A port-only allow rule admits traffic based on the transport port. It cannot distinguish a malicious HTTP request from a legitimate request on the same port.",
    "short_explanation_en": "A WAF can apply HTTP-aware rules to individual requests. For HTTPS it must see decrypted content, for example by terminating TLS or using an authorized inspection arrangement.",
    "explanation_th": "A. ผิด: การปิดกั้น TCP 443 ทั้งหมดปิดกั้นทั้งคำขอ HTTPS ปกติและคำขออันตราย จึงขัดกับความต้องการให้การใช้งานปกติผ่านได้\nB. ถูก: WAF ใช้กฎที่เข้าใจ HTTP กับคำขอแต่ละรายการได้ สำหรับ HTTPS ต้องมองเห็นเนื้อหาหลังถอดรหัส เช่น ยุติการเชื่อมต่อ TLS ที่ WAF หรือใช้รูปแบบการตรวจสอบที่ได้รับอนุญาต\nC. ผิด: VLAN ของเซิร์ฟเวอร์ DNS จัดกลุ่มและแยกระบบ DNS ไม่ได้ตรวจพารามิเตอร์หรือเนื้อหาของคำขอ HTTP ที่ส่งไปยังเว็บแอปพลิเคชัน\nD. ผิด: กฎอนุญาตที่ดูเพียงพอร์ตตัดสินจากพอร์ตขนส่ง จึงแยกคำขอ HTTP อันตรายออกจากคำขอปกติที่ใช้พอร์ตเดียวกันไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "A WAF can apply HTTP-aware rules to individual requests. For HTTPS it must see decrypted content, for example by terminating TLS or using an authorized inspection arrangement.",
        "th": "WAF ใช้กฎที่เข้าใจ HTTP กับคำขอแต่ละรายการได้ สำหรับ HTTPS ต้องมองเห็นเนื้อหาหลังถอดรหัส เช่น ยุติการเชื่อมต่อ TLS ที่ WAF หรือใช้รูปแบบการตรวจสอบที่ได้รับอนุญาต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Blocking all TCP 443 traffic would block legitimate HTTPS requests as well as unsafe ones, violating the requirement to preserve normal access.",
          "text_th": "การปิดกั้น TCP 443 ทั้งหมดปิดกั้นทั้งคำขอ HTTPS ปกติและคำขออันตราย จึงขัดกับความต้องการให้การใช้งานปกติผ่านได้"
        },
        {
          "letter": "C",
          "text_en": "A DNS-server VLAN organizes and isolates DNS infrastructure; it does not inspect HTTP request parameters or payloads sent to the web application.",
          "text_th": "VLAN ของเซิร์ฟเวอร์ DNS จัดกลุ่มและแยกระบบ DNS ไม่ได้ตรวจพารามิเตอร์หรือเนื้อหาของคำขอ HTTP ที่ส่งไปยังเว็บแอปพลิเคชัน"
        },
        {
          "letter": "D",
          "text_en": "A port-only allow rule admits traffic based on the transport port. It cannot distinguish a malicious HTTP request from a legitimate request on the same port.",
          "text_th": "กฎอนุญาตที่ดูเพียงพอร์ตตัดสินจากพอร์ตขนส่ง จึงแยกคำขอ HTTP อันตรายออกจากคำขอปกติที่ใช้พอร์ตเดียวกันไม่ได้"
        }
      ],
      "exam_tip": {
        "en": "Match inspection depth to the decision: HTTP content decisions need application visibility, including a valid decryption point for HTTPS.",
        "th": "เลือกระดับการตรวจให้ตรงกับสิ่งที่ต้องตัดสิน การตัดสินจากเนื้อหา HTTP ต้องมองเห็นระดับแอปพลิเคชัน รวมถึงมีจุดถอดรหัส HTTPS ที่เหมาะสม"
      }
    }
  },
  {
    "id": 1258,
    "dom": 4,
    "question": "A team can create cloud resources without provider staff, but capacity must be increased manually. Which characteristic is demonstrated by the creation process?",
    "question_th": "ทีมสร้างทรัพยากรคลาวด์ได้เองโดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการ แต่ต้องสั่งเพิ่มความจุด้วยตนเอง กระบวนการสร้างทรัพยากรดังกล่าวแสดงคุณลักษณะใด?",
    "options": [
      "Measured service",
      "Rapid elasticity",
      "Resource pooling",
      "On-demand self-service"
    ],
    "options_th": [
      "บริการที่วัดการใช้งานได้ (Measured service)",
      "การยืดและหดทรัพยากรอย่างรวดเร็ว (Rapid elasticity)",
      "การรวมทรัพยากรเพื่อใช้ร่วมกัน (Resource pooling)",
      "การจัดสรรบริการด้วยตนเองเมื่อต้องการ (On-demand self-service)"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Measured service concerns monitoring, controlling and reporting resource use. Creating resources without provider staff does not demonstrate metering.\nB. Incorrect: Rapid elasticity concerns scaling resources out and in quickly to match demand. It can be manual or automatic; the creation process described specifically demonstrates independence from provider staff, not scaling speed.\nC. Incorrect: Resource pooling concerns a provider serving multiple consumers from pooled resources. The scenario does not state how resources are shared or assigned across tenants.\nD. Correct: On-demand self-service lets consumers provision capabilities themselves without human interaction with provider staff for each request. That directly matches the resource-creation process.",
    "short_explanation_en": "On-demand self-service lets consumers provision capabilities themselves without human interaction with provider staff for each request. That directly matches the resource-creation process.",
    "explanation_th": "A. ผิด: Measured service เกี่ยวกับการวัด ควบคุม และรายงานการใช้ทรัพยากร การสร้างทรัพยากรโดยไม่ต้องใช้เจ้าหน้าที่ผู้ให้บริการไม่ได้แสดงว่ามีการวัดการใช้\nB. ผิด: Rapid elasticity เกี่ยวกับการเพิ่มและลดทรัพยากรอย่างรวดเร็วให้ตรงความต้องการ ซึ่งทำได้ทั้งด้วยตนเองหรืออัตโนมัติ แต่กระบวนการสร้างในโจทย์ชี้เฉพาะการไม่ต้องพึ่งเจ้าหน้าที่ ไม่ได้แสดงความเร็วในการปรับขนาด\nC. ผิด: Resource pooling เกี่ยวกับการที่ผู้ให้บริการใช้ทรัพยากรรวมรองรับผู้ใช้หลายราย โจทย์ไม่ได้บอกวิธีแบ่งหรือจัดสรรทรัพยากรระหว่างผู้เช่า\nD. ถูก: On-demand self-service ให้ผู้ใช้จัดสรรความสามารถได้เองโดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการในแต่ละคำขอ จึงตรงกับกระบวนการสร้างทรัพยากรในโจทย์โดยตรง",
    "explanation_detail": {
      "correct": {
        "en": "On-demand self-service lets consumers provision capabilities themselves without human interaction with provider staff for each request. That directly matches the resource-creation process.",
        "th": "On-demand self-service ให้ผู้ใช้จัดสรรความสามารถได้เองโดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการในแต่ละคำขอ จึงตรงกับกระบวนการสร้างทรัพยากรในโจทย์โดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Measured service concerns monitoring, controlling and reporting resource use. Creating resources without provider staff does not demonstrate metering.",
          "text_th": "Measured service เกี่ยวกับการวัด ควบคุม และรายงานการใช้ทรัพยากร การสร้างทรัพยากรโดยไม่ต้องใช้เจ้าหน้าที่ผู้ให้บริการไม่ได้แสดงว่ามีการวัดการใช้"
        },
        {
          "letter": "B",
          "text_en": "Rapid elasticity concerns scaling resources out and in quickly to match demand. It can be manual or automatic; the creation process described specifically demonstrates independence from provider staff, not scaling speed.",
          "text_th": "Rapid elasticity เกี่ยวกับการเพิ่มและลดทรัพยากรอย่างรวดเร็วให้ตรงความต้องการ ซึ่งทำได้ทั้งด้วยตนเองหรืออัตโนมัติ แต่กระบวนการสร้างในโจทย์ชี้เฉพาะการไม่ต้องพึ่งเจ้าหน้าที่ ไม่ได้แสดงความเร็วในการปรับขนาด"
        },
        {
          "letter": "C",
          "text_en": "Resource pooling concerns a provider serving multiple consumers from pooled resources. The scenario does not state how resources are shared or assigned across tenants.",
          "text_th": "Resource pooling เกี่ยวกับการที่ผู้ให้บริการใช้ทรัพยากรรวมรองรับผู้ใช้หลายราย โจทย์ไม่ได้บอกวิธีแบ่งหรือจัดสรรทรัพยากรระหว่างผู้เช่า"
        }
      ],
      "exam_tip": {
        "en": "Read the action being classified: self-provisioning shows self-service; fast expansion and contraction show elasticity. Manual scaling alone does not disprove elasticity.",
        "th": "ดูว่ากำลังจำแนกการกระทำใด การจัดสรรเองแสดง self-service ส่วนการเพิ่มลดอย่างรวดเร็วแสดง elasticity การสั่งปรับขนาดด้วยตนเองไม่ได้หักล้าง elasticity"
      }
    }
  },
  {
    "id": 1191,
    "dom": 4,
    "question": "A provider dynamically allocates shared compute resources to different tenants. Which response or conclusion BEST fits this situation?",
    "options": [
      "Measured service",
      "On-demand self-service",
      "Broad network access",
      "Resource pooling"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Measured service concerns usage accounting rather than shared allocation.; B. Incorrect — On-demand self-service concerns consumer provisioning without provider interaction.; C. Incorrect — Broad network access concerns standard access methods.; D. Correct — Resource pooling dynamically allocates shared provider resources among multiple consumers.",
    "short_explanation_en": "Resource pooling dynamically allocates shared provider resources among multiple consumers.",
    "question_th": "ผู้ให้บริการจัดสรรทรัพยากรประมวลผลที่ใช้ร่วมกันให้ผู้เช่าหลายรายแบบปรับเปลี่ยนตามความต้องการ ข้อใดตรงกับลักษณะนี้มากที่สุด?",
    "options_th": [
      "การวัดการใช้บริการ (Measured service)",
      "การจัดหาบริการด้วยตนเองตามต้องการ (On-demand self-service)",
      "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง (Broad network access)",
      "การรวมทรัพยากรเพื่อใช้ร่วมกัน (Resource pooling)"
    ],
    "explanation_th": "A. ผิด — Measured service เน้นการวัดและบันทึกการใช้งาน มากกว่าการจัดสรรทรัพยากรร่วม; B. ผิด — On-demand self-service เน้นให้ผู้ใช้จัดหาทรัพยากรได้เองโดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการแต่ละครั้ง; C. ผิด — Broad network access เน้นการเข้าถึงผ่านกลไกเครือข่ายมาตรฐาน; D. ถูก — Resource pooling คือการนำทรัพยากรผู้ให้บริการมาใช้ร่วมกันและจัดสรรให้ผู้ใช้หลายรายแบบปรับเปลี่ยนได้",
    "explanation_detail": {
      "correct": {
        "en": "Resource pooling dynamically allocates shared provider resources among multiple consumers.",
        "th": "Resource pooling คือการนำทรัพยากรผู้ให้บริการมาใช้ร่วมกันและจัดสรรให้ผู้ใช้หลายรายแบบปรับเปลี่ยนได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Measured service concerns usage accounting rather than shared allocation.",
          "text_th": "Measured service เน้นการวัดและบันทึกการใช้งาน มากกว่าการจัดสรรทรัพยากรร่วม"
        },
        {
          "letter": "B",
          "text_en": "On-demand self-service concerns consumer provisioning without provider interaction.",
          "text_th": "On-demand self-service เน้นให้ผู้ใช้จัดหาทรัพยากรได้เองโดยไม่ต้องให้เจ้าหน้าที่ผู้ให้บริการดำเนินการแต่ละครั้ง"
        },
        {
          "letter": "C",
          "text_en": "Broad network access concerns standard access methods.",
          "text_th": "Broad network access เน้นการเข้าถึงผ่านกลไกเครือข่ายมาตรฐาน"
        }
      ],
      "exam_tip": {
        "en": "Pooling concerns shared allocation; elasticity concerns expansion and contraction.",
        "th": "Resource pooling เน้นการจัดสรรทรัพยากรร่วม ส่วน elasticity เน้นการขยายและลดขนาด"
      }
    }
  },
  {
    "id": 680,
    "dom": 4,
    "question": "Two approved Bluetooth devices support both a Just Works method without man-in-the-middle protection and an authenticated numeric-comparison method. Policy requires verifying the intended peer during pairing. Staff can compare the displayed values. Which setup meets that requirement?",
    "options": [
      "Use either method once the device name matches the inventory name",
      "Use Just Works and rely on encryption after pairing to verify the peer",
      "Use numeric comparison and verify matching values on the intended devices",
      "Use Just Works with reduced discovery time instead of comparing displayed values"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The supported authenticated method and actual comparison provide the required intended-peer verification. This answer depends on the capabilities and method properties explicitly supplied. Option A is incorrect: A recognizable name is not cryptographic assurance of the intended peer and does not satisfy the required verification. Option B is incorrect: Post-pairing encryption does not supply the peer-authentication protection missing from the stated association method. Option D is incorrect: Reducing discovery exposure is useful but does not add the missing authenticated-pairing property.",
    "short_explanation_en": "Encrypted Bluetooth communication and authenticated pairing are different properties; use the method required by policy.",
    "question_th": "อุปกรณ์ Bluetooth ที่อนุมัติสองเครื่องรองรับทั้ง Just Works ที่ไม่มีการป้องกัน Man-in-the-Middle และ Numeric Comparison แบบยืนยันตัวตน นโยบายกำหนดให้ตรวจสอบอุปกรณ์ที่ต้องการขณะจับคู่ เจ้าหน้าที่สามารถเทียบค่าที่แสดงได้ การตั้งค่าใดตรงตามข้อกำหนด?",
    "options_th": [
      "ใช้วิธีใดก็ได้เมื่อชื่ออุปกรณ์ตรงกับทะเบียน",
      "ใช้ Just Works แล้วอาศัยการเข้ารหัสหลังจับคู่เพื่อยืนยันอุปกรณ์",
      "ใช้ Numeric Comparison และตรวจว่าค่าบนอุปกรณ์ที่ต้องการตรงกัน",
      "ใช้ Just Works โดยลดเวลาที่เปิดให้ค้นพบแทนการเทียบค่าบนจอ"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: วิธียืนยันตัวตนที่รองรับร่วมกับการเทียบค่าจริงให้การตรวจอุปกรณ์ตามข้อกำหนด คำตอบขึ้นกับความสามารถและคุณสมบัติวิธีที่โจทย์ระบุชัด\n- ข้อ A ไม่ถูกต้อง: ชื่อที่รู้จักไม่ใช่หลักฐานยืนยันอุปกรณ์เชิงเข้ารหัส และไม่ทำตามการตรวจที่กำหนด\n- ข้อ B ไม่ถูกต้อง: การเข้ารหัสหลังจับคู่ไม่ได้เพิ่มการยืนยันอุปกรณ์ที่วิธีจับคู่ตามโจทย์ขาดอยู่\n- ข้อ D ไม่ถูกต้อง: การลดเวลาค้นพบช่วยลดการเปิดเผย แต่ไม่เพิ่มคุณสมบัติยืนยันตัวตนที่ขาดอยู่ขณะจับคู่",
    "explanation_detail": {
      "correct": {
        "en": "The supported authenticated method and actual comparison provide the required intended-peer verification. This answer depends on the capabilities and method properties explicitly supplied.",
        "th": "วิธียืนยันตัวตนที่รองรับร่วมกับการเทียบค่าจริงให้การตรวจอุปกรณ์ตามข้อกำหนด คำตอบขึ้นกับความสามารถและคุณสมบัติวิธีที่โจทย์ระบุชัด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A recognizable name is not cryptographic assurance of the intended peer and does not satisfy the required verification.",
          "text_th": "ชื่อที่รู้จักไม่ใช่หลักฐานยืนยันอุปกรณ์เชิงเข้ารหัส และไม่ทำตามการตรวจที่กำหนด"
        },
        {
          "letter": "B",
          "text_en": "Post-pairing encryption does not supply the peer-authentication protection missing from the stated association method.",
          "text_th": "การเข้ารหัสหลังจับคู่ไม่ได้เพิ่มการยืนยันอุปกรณ์ที่วิธีจับคู่ตามโจทย์ขาดอยู่"
        },
        {
          "letter": "D",
          "text_en": "Reducing discovery exposure is useful but does not add the missing authenticated-pairing property.",
          "text_th": "การลดเวลาค้นพบช่วยลดการเปิดเผย แต่ไม่เพิ่มคุณสมบัติยืนยันตัวตนที่ขาดอยู่ขณะจับคู่"
        }
      ]
    }
  },
  {
    "id": 1210,
    "dom": 4,
    "question": "An application automatically adds capacity during a sale and removes it afterward. Which characteristic is shown?",
    "options": [
      "Rapid elasticity",
      "Resource pooling",
      "Broad network access",
      "Measured service"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Rapid elasticity expands and contracts capacity in response to demand.; B. Incorrect — Resource pooling concerns shared resource allocation rather than the described demand response.; C. Incorrect — Broad network access concerns standard client access mechanisms.; D. Incorrect — Measured service concerns usage monitoring rather than automatic scaling.",
    "short_explanation_en": "Rapid elasticity expands and contracts capacity in response to demand.",
    "question_th": "แอปพลิเคชันเพิ่มขีดความสามารถโดยอัตโนมัติระหว่างกิจกรรมลดราคาและลดลงเมื่อกิจกรรมสิ้นสุด แสดงลักษณะใด?",
    "options_th": [
      "การปรับขนาดอย่างยืดหยุ่นรวดเร็ว (Rapid elasticity)",
      "การรวมทรัพยากรเพื่อใช้ร่วมกัน (Resource pooling)",
      "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง (Broad network access)",
      "การวัดการใช้บริการ (Measured service)"
    ],
    "explanation_th": "A. ถูก — Rapid elasticity คือการขยายและลดขีดความสามารถตามความต้องการ; B. ผิด — Resource pooling เน้นการจัดสรรทรัพยากรร่วม ไม่ใช่การปรับตามความต้องการที่โจทย์ระบุ; C. ผิด — Broad network access เน้นกลไกมาตรฐานที่ไคลเอนต์ใช้เข้าถึงบริการ; D. ผิด — Measured service เน้นการติดตามการใช้ ไม่ใช่การปรับขนาดโดยอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Rapid elasticity expands and contracts capacity in response to demand.",
        "th": "Rapid elasticity คือการขยายและลดขีดความสามารถตามความต้องการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Resource pooling concerns shared resource allocation rather than the described demand response.",
          "text_th": "Resource pooling เน้นการจัดสรรทรัพยากรร่วม ไม่ใช่การปรับตามความต้องการที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Broad network access concerns standard client access mechanisms.",
          "text_th": "Broad network access เน้นกลไกมาตรฐานที่ไคลเอนต์ใช้เข้าถึงบริการ"
        },
        {
          "letter": "D",
          "text_en": "Measured service concerns usage monitoring rather than automatic scaling.",
          "text_th": "Measured service เน้นการติดตามการใช้ ไม่ใช่การปรับขนาดโดยอัตโนมัติ"
        }
      ],
      "exam_tip": {
        "en": "Elasticity includes releasing capacity when demand falls, as well as adding it when demand rises.",
        "th": "Elasticity รวมทั้งการคืนทรัพยากรเมื่อความต้องการลดลงและการเพิ่มเมื่อความต้องการสูงขึ้น"
      }
    }
  },
  {
    "id": 1229,
    "dom": 4,
    "question": "A live sensor sends independent readings every second. Old readings lose value quickly. Which transport is most suitable when occasional loss is acceptable?",
    "options": [
      "TLS over TCP",
      "TCP",
      "UDP",
      "SFTP"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: TLS over TCP adds confidentiality and integrity to a reliable byte stream, but TCP may delay newer data while recovering missing earlier bytes. Those guarantees are not the stated priority.\nB. Incorrect: TCP recovers losses and delivers bytes in order. Waiting for old missing data is less useful when each new reading stands alone and stale readings quickly lose value.\nC. Correct: UDP sends independent datagrams without transport-level retransmission or ordered delivery. It suits these loss-tolerant readings, although the application must handle loss, traffic rate and any required security.\nD. Incorrect: SFTP is a file-transfer protocol over SSH, not a lightweight transport choice for independent sensor messages. Its reliable transfer semantics add unnecessary overhead here.",
    "short_explanation_en": "UDP sends independent datagrams without transport-level retransmission or ordered delivery. It suits these loss-tolerant readings, although the application must handle loss, traffic rate and any required security.",
    "question_th": "เซนเซอร์ส่งค่าที่วัดได้แต่ละค่าอย่างเป็นอิสระทุกวินาที โดยค่าเก่าหมดประโยชน์อย่างรวดเร็ว หากยอมรับการสูญหายของข้อมูลบางส่วนได้ ควรใช้โปรโตคอลขนส่งใด?",
    "options_th": [
      "TLS ที่ทำงานบน TCP",
      "TCP",
      "UDP",
      "SFTP"
    ],
    "explanation_th": "A. ผิด: TLS บน TCP เพิ่มการรักษาความลับและความถูกต้องให้สตรีมที่ส่งอย่างเชื่อถือได้ แต่ TCP อาจหน่วงข้อมูลใหม่ขณะกู้ไบต์ก่อนหน้าที่หายไป ซึ่งไม่ใช่สิ่งที่โจทย์ให้ความสำคัญ\nB. ผิด: TCP กู้ข้อมูลที่สูญหายและส่งมอบไบต์ตามลำดับ การรอข้อมูลเก่าที่หายไปจึงไม่คุ้มเมื่อแต่ละค่าที่วัดได้เป็นอิสระและค่าเก่าหมดประโยชน์เร็ว\nC. ถูก: UDP ส่งดาตาแกรมอิสระโดยไม่ส่งซ้ำหรือรับประกันลำดับในชั้นขนส่ง จึงเหมาะกับค่าที่วัดได้ซึ่งยอมสูญหายบางส่วนได้ แต่แอปพลิเคชันต้องจัดการการสูญหาย อัตราการส่ง และความปลอดภัยที่จำเป็น\nD. ผิด: SFTP เป็นโปรโตคอลถ่ายโอนไฟล์ผ่าน SSH ไม่ใช่ตัวเลือกขนส่งที่เบาสำหรับข้อความเซนเซอร์อิสระ ลักษณะการถ่ายโอนอย่างเชื่อถือได้จึงเพิ่มภาระที่ไม่จำเป็นในสถานการณ์นี้",
    "explanation_detail": {
      "correct": {
        "en": "UDP sends independent datagrams without transport-level retransmission or ordered delivery. It suits these loss-tolerant readings, although the application must handle loss, traffic rate and any required security.",
        "th": "UDP ส่งดาตาแกรมอิสระโดยไม่ส่งซ้ำหรือรับประกันลำดับในชั้นขนส่ง จึงเหมาะกับค่าที่วัดได้ซึ่งยอมสูญหายบางส่วนได้ แต่แอปพลิเคชันต้องจัดการการสูญหาย อัตราการส่ง และความปลอดภัยที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "TLS over TCP adds confidentiality and integrity to a reliable byte stream, but TCP may delay newer data while recovering missing earlier bytes. Those guarantees are not the stated priority.",
          "text_th": "TLS บน TCP เพิ่มการรักษาความลับและความถูกต้องให้สตรีมที่ส่งอย่างเชื่อถือได้ แต่ TCP อาจหน่วงข้อมูลใหม่ขณะกู้ไบต์ก่อนหน้าที่หายไป ซึ่งไม่ใช่สิ่งที่โจทย์ให้ความสำคัญ"
        },
        {
          "letter": "B",
          "text_en": "TCP recovers losses and delivers bytes in order. Waiting for old missing data is less useful when each new reading stands alone and stale readings quickly lose value.",
          "text_th": "TCP กู้ข้อมูลที่สูญหายและส่งมอบไบต์ตามลำดับ การรอข้อมูลเก่าที่หายไปจึงไม่คุ้มเมื่อแต่ละค่าที่วัดได้เป็นอิสระและค่าเก่าหมดประโยชน์เร็ว"
        },
        {
          "letter": "D",
          "text_en": "SFTP is a file-transfer protocol over SSH, not a lightweight transport choice for independent sensor messages. Its reliable transfer semantics add unnecessary overhead here.",
          "text_th": "SFTP เป็นโปรโตคอลถ่ายโอนไฟล์ผ่าน SSH ไม่ใช่ตัวเลือกขนส่งที่เบาสำหรับข้อความเซนเซอร์อิสระ ลักษณะการถ่ายโอนอย่างเชื่อถือได้จึงเพิ่มภาระที่ไม่จำเป็นในสถานการณ์นี้"
        }
      ],
      "exam_tip": {
        "en": "Choose transport from delivery needs. UDP removes built-in reliability, but does not guarantee low latency or provide encryption by itself.",
        "th": "เลือกโปรโตคอลขนส่งตามความต้องการส่งมอบข้อมูล UDP ไม่มีความเชื่อถือได้ในตัว แต่ก็ไม่ได้รับประกันความหน่วงต่ำหรือเข้ารหัสให้เอง"
      }
    }
  },
  {
    "id": 1205,
    "dom": 4,
    "question": "A guest copies an approved device MAC address and joins a filtered wireless network. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add more MAC entries",
      "Hide network name",
      "Use strong authentication beyond MAC filtering",
      "Change channel"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — More MAC entries do not prevent copying an approved address.; B. Incorrect — A hidden network name does not authenticate a connecting device.; C. Correct — Use strong authentication beyond MAC filtering because MAC addresses can be spoofed.; D. Incorrect — Changing the radio channel does not stop MAC spoofing.",
    "short_explanation_en": "Use strong authentication beyond MAC filtering because MAC addresses can be spoofed.",
    "question_th": "ผู้มาเยือนคัดลอกที่อยู่ MAC ของอุปกรณ์ที่ได้รับอนุญาตและเข้าเครือข่ายไร้สายที่กรอง MAC ได้ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มรายการ MAC ที่อนุญาต",
      "ซ่อนชื่อเครือข่าย",
      "ใช้การยืนยันตัวตนที่รัดกุมนอกเหนือจากการกรอง MAC",
      "เปลี่ยนช่องสัญญาณ"
    ],
    "explanation_th": "A. ผิด — การเพิ่มรายการ MAC ไม่ได้ป้องกันการคัดลอกที่อยู่ที่อนุญาตอยู่แล้ว; B. ผิด — การซ่อนชื่อเครือข่ายไม่ได้ยืนยันตัวตนอุปกรณ์ที่เชื่อมต่อ; C. ถูก — ควรใช้การยืนยันตัวตนที่รัดกุมนอกเหนือจากการกรอง MAC เพราะที่อยู่ MAC ปลอมแปลงได้; D. ผิด — การเปลี่ยนช่องสัญญาณวิทยุไม่ได้หยุดการปลอม MAC",
    "explanation_detail": {
      "correct": {
        "en": "Use strong authentication beyond MAC filtering because MAC addresses can be spoofed.",
        "th": "ควรใช้การยืนยันตัวตนที่รัดกุมนอกเหนือจากการกรอง MAC เพราะที่อยู่ MAC ปลอมแปลงได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More MAC entries do not prevent copying an approved address.",
          "text_th": "การเพิ่มรายการ MAC ไม่ได้ป้องกันการคัดลอกที่อยู่ที่อนุญาตอยู่แล้ว"
        },
        {
          "letter": "B",
          "text_en": "A hidden network name does not authenticate a connecting device.",
          "text_th": "การซ่อนชื่อเครือข่ายไม่ได้ยืนยันตัวตนอุปกรณ์ที่เชื่อมต่อ"
        },
        {
          "letter": "D",
          "text_en": "Changing the radio channel does not stop MAC spoofing.",
          "text_th": "การเปลี่ยนช่องสัญญาณวิทยุไม่ได้หยุดการปลอม MAC"
        }
      ],
      "exam_tip": {
        "en": "An observable, spoofable MAC address is not a strong authentication credential.",
        "th": "ที่อยู่ MAC ที่สังเกตและปลอมแปลงได้ไม่ใช่ข้อมูลรับรองที่ใช้ยืนยันตัวตนอย่างรัดกุม"
      }
    }
  },
  {
    "id": 674,
    "dom": 4,
    "question": "A stateful firewall permits a workstation to initiate TCP connections to an approved web server on destination port 443. It permits established replies and denies other new inbound connections. The workstation uses source port 51514. Which incoming traffic does this policy permit?",
    "options": [
      "A new connection from any server to workstation port 51514",
      "A new connection from the approved server to any high-numbered workstation port",
      "A new connection from the approved web server to workstation port 443",
      "A reply matching the tracked connection from server port 443 to workstation port 51514"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. The reverse endpoint relationship and tracked connection state satisfy the stated established-reply rule. This does not open that destination port to unrelated initiations. Option A is incorrect: A matching destination port alone does not make a new initiation an established reply. Option B is incorrect: An ephemeral-port range does not grant inbound permission; the policy requires matching established state. Option C is incorrect: Approving outbound web access does not authorize the server to initiate an unrelated inbound connection.",
    "short_explanation_en": "An established reply is permitted by connection context, not by opening every ephemeral port.",
    "question_th": "Stateful Firewall อนุญาตให้เครื่องทำงานเริ่ม TCP ไปยังเว็บเซิร์ฟเวอร์ที่อนุมัติที่ Destination Port 443 อนุญาตข้อมูลตอบกลับของการเชื่อมต่อที่มีอยู่ และปฏิเสธการเริ่มเชื่อมต่อขาเข้าอื่น เครื่องทำงานใช้ Source Port 51514 นโยบายนี้อนุญาตทราฟฟิกขาเข้าใด?",
    "options_th": [
      "การเชื่อมต่อใหม่จากเซิร์ฟเวอร์ใดก็ได้ไปยัง Port 51514 ของเครื่องทำงาน",
      "การเชื่อมต่อใหม่จากเซิร์ฟเวอร์ที่อนุมัติไปยัง Port หมายเลขสูงใดก็ได้ของเครื่องทำงาน",
      "การเชื่อมต่อใหม่จากเว็บเซิร์ฟเวอร์ที่อนุมัติไปยัง Port 443 ของเครื่องทำงาน",
      "ข้อมูลตอบกลับที่ตรงกับการเชื่อมต่อที่ติดตาม จาก Port 443 ของเซิร์ฟเวอร์ไปยัง Port 51514 ของเครื่องทำงาน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: คู่ปลายทางที่สลับด้านและสถานะที่ติดตามตรงกับกฎตอบกลับที่ระบุ ไม่ได้เปิด Destination Port นี้ให้การเริ่มเชื่อมต่ออื่น\n- ข้อ A ไม่ถูกต้อง: Destination Port ที่ตรงกันอย่างเดียวไม่ได้ทำให้การเริ่มเชื่อมต่อใหม่เป็นข้อมูลตอบกลับที่มีสถานะ\n- ข้อ B ไม่ถูกต้อง: ช่วง Ephemeral Port ไม่ได้ให้สิทธิ์ขาเข้า นโยบายต้องการสถานะการเชื่อมต่อที่ตรงกัน\n- ข้อ C ไม่ถูกต้อง: การอนุมัติให้เข้าถึงเว็บขาออกไม่ได้อนุญาตให้เซิร์ฟเวอร์เริ่มการเชื่อมต่อขาเข้าอื่น",
    "explanation_detail": {
      "correct": {
        "en": "The reverse endpoint relationship and tracked connection state satisfy the stated established-reply rule. This does not open that destination port to unrelated initiations.",
        "th": "คู่ปลายทางที่สลับด้านและสถานะที่ติดตามตรงกับกฎตอบกลับที่ระบุ ไม่ได้เปิด Destination Port นี้ให้การเริ่มเชื่อมต่ออื่น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A matching destination port alone does not make a new initiation an established reply.",
          "text_th": "Destination Port ที่ตรงกันอย่างเดียวไม่ได้ทำให้การเริ่มเชื่อมต่อใหม่เป็นข้อมูลตอบกลับที่มีสถานะ"
        },
        {
          "letter": "B",
          "text_en": "An ephemeral-port range does not grant inbound permission; the policy requires matching established state.",
          "text_th": "ช่วง Ephemeral Port ไม่ได้ให้สิทธิ์ขาเข้า นโยบายต้องการสถานะการเชื่อมต่อที่ตรงกัน"
        },
        {
          "letter": "C",
          "text_en": "Approving outbound web access does not authorize the server to initiate an unrelated inbound connection.",
          "text_th": "การอนุมัติให้เข้าถึงเว็บขาออกไม่ได้อนุญาตให้เซิร์ฟเวอร์เริ่มการเชื่อมต่อขาเข้าอื่น"
        }
      ]
    }
  },
  {
    "id": 1174,
    "dom": 4,
    "question": "An IDS detects malicious traffic but does not block it. The organization requires active blocking. Which option is most appropriate?",
    "options": [
      "Rename IDS",
      "Use passive capture only",
      "Consider inline IPS with tested rules",
      "Increase DNS cache"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Renaming the IDS does not add blocking capability.\nB. Incorrect: Passive capture observes traffic without inline blocking.\nC. Correct: Consider an inline IPS when active blocking is required, and test its rules to reduce false blocking of legitimate activity.\nD. Incorrect: DNS caching does not enable intrusion prevention.",
    "short_explanation_en": "Consider an inline IPS when active blocking is required, and test its rules to reduce false blocking of legitimate activity.",
    "question_th": "IDS ตรวจพบทราฟฟิกอันตรายแต่ไม่ได้บล็อก และองค์กรต้องการให้บล็อกได้ ควรพิจารณาข้อใดจึงเหมาะสมที่สุด?",
    "options_th": [
      "เปลี่ยนชื่อ IDS",
      "ใช้เพียงการจับทราฟฟิกแบบพาสซีฟ",
      "พิจารณา IPS ที่วางในเส้นทางทราฟฟิก พร้อมกฎที่ทดสอบแล้ว",
      "เพิ่มแคช DNS"
    ],
    "explanation_th": "A. ผิด — การเปลี่ยนชื่อ IDS ไม่ได้เพิ่มความสามารถบล็อก\nB. ผิด — การจับทราฟฟิกแบบพาสซีฟใช้สังเกตข้อมูล ไม่ได้บล็อกในเส้นทางทราฟฟิก\nC. ถูก — เมื่อจำเป็นต้องบล็อก ให้พิจารณา IPS แบบ inline และทดสอบกฎเพื่อลดการบล็อกกิจกรรมปกติผิดพลาด\nD. ผิด — การเพิ่มแคช DNS ไม่ได้เพิ่มความสามารถป้องกันการบุกรุก",
    "explanation_detail": {
      "correct": {
        "en": "Consider an inline IPS when active blocking is required, and test its rules to reduce false blocking of legitimate activity.",
        "th": "เมื่อจำเป็นต้องบล็อก ให้พิจารณา IPS แบบ inline และทดสอบกฎเพื่อลดการบล็อกกิจกรรมปกติผิดพลาด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Renaming the IDS does not add blocking capability.",
          "text_th": "การเปลี่ยนชื่อ IDS ไม่ได้เพิ่มความสามารถบล็อก"
        },
        {
          "letter": "B",
          "text_en": "Passive capture observes traffic without inline blocking.",
          "text_th": "การจับทราฟฟิกแบบพาสซีฟใช้สังเกตข้อมูล ไม่ได้บล็อกในเส้นทางทราฟฟิก"
        },
        {
          "letter": "D",
          "text_en": "DNS caching does not enable intrusion prevention.",
          "text_th": "การเพิ่มแคช DNS ไม่ได้เพิ่มความสามารถป้องกันการบุกรุก"
        }
      ],
      "exam_tip": {
        "en": "Inline prevention can stop traffic, but rules need testing for false positives and operational impact.",
        "th": "การป้องกันแบบ inline หยุดทราฟฟิกได้ แต่ต้องทดสอบกฎเรื่องการบล็อกผิดและผลกระทบต่อการทำงาน"
      }
    }
  },
  {
    "id": 1181,
    "dom": 4,
    "question": "Two clouds fail over automatically but share one identity service. Both become inaccessible when it fails. What should improve?",
    "options": [
      "Add a third cloud with same identity",
      "Add application servers",
      "Faster failover only",
      "Identity resilience and recovery tests"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — A third cloud sharing the same identity service retains the dependency.; B. Incorrect — Additional application servers do not restore a failed identity dependency.; C. Incorrect — Faster failover does not solve an identity failure common to both clouds.; D. Correct — Improve identity-service resilience and test recovery across the cloud failover design.",
    "short_explanation_en": "Improve identity-service resilience and test recovery across the cloud failover design.",
    "question_th": "ระบบบนคลาวด์สองแห่งสลับไปทำงานทดแทนกันโดยอัตโนมัติ แต่ใช้บริการยืนยันตัวตนร่วมกัน เมื่อบริการนี้ล่มจึงเข้าใช้ระบบทั้งสองแห่งไม่ได้ ควรปรับปรุงอะไร?",
    "options_th": [
      "เพิ่มคลาวด์แห่งที่สามที่ใช้บริการยืนยันตัวตนเดิม",
      "เพิ่มเซิร์ฟเวอร์แอปพลิเคชัน",
      "เพิ่มความเร็วในการสลับระบบเพียงอย่างเดียว",
      "เพิ่มความทนทานของบริการยืนยันตัวตนและทดสอบการกู้คืน"
    ],
    "explanation_th": "A. ผิด — คลาวด์แห่งที่สามยังพึ่งบริการยืนยันตัวตนเดิม จึงยังได้รับผลกระทบจากการล่มร่วมกัน; B. ผิด — เซิร์ฟเวอร์แอปพลิเคชันที่เพิ่มขึ้นไม่ได้กู้บริการยืนยันตัวตนที่ล่ม; C. ผิด — การสลับระบบเร็วขึ้นไม่แก้การล่มของบริการยืนยันตัวตนที่ทั้งสองคลาวด์ต้องใช้; D. ถูก — ควรเพิ่มความทนทานของบริการยืนยันตัวตนและทดสอบการกู้คืนร่วมกับแผนสลับระบบคลาวด์",
    "explanation_detail": {
      "correct": {
        "en": "Improve identity-service resilience and test recovery across the cloud failover design.",
        "th": "ควรเพิ่มความทนทานของบริการยืนยันตัวตนและทดสอบการกู้คืนร่วมกับแผนสลับระบบคลาวด์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A third cloud sharing the same identity service retains the dependency.",
          "text_th": "คลาวด์แห่งที่สามยังพึ่งบริการยืนยันตัวตนเดิม จึงยังได้รับผลกระทบจากการล่มร่วมกัน"
        },
        {
          "letter": "B",
          "text_en": "Additional application servers do not restore a failed identity dependency.",
          "text_th": "เซิร์ฟเวอร์แอปพลิเคชันที่เพิ่มขึ้นไม่ได้กู้บริการยืนยันตัวตนที่ล่ม"
        },
        {
          "letter": "C",
          "text_en": "Faster failover does not solve an identity failure common to both clouds.",
          "text_th": "การสลับระบบเร็วขึ้นไม่แก้การล่มของบริการยืนยันตัวตนที่ทั้งสองคลาวด์ต้องใช้"
        }
      ],
      "exam_tip": {
        "en": "Redundant workloads can still fail together when they share a critical dependency.",
        "th": "ระบบงานที่มีสำรองยังล่มพร้อมกันได้หากพึ่งพาบริการสำคัญร่วมกัน"
      }
    }
  },
  {
    "id": 1199,
    "dom": 4,
    "question": "Two Bluetooth devices display a matching numeric code during pairing. Which response or conclusion BEST fits this situation?",
    "options": [
      "Disable encryption",
      "Accept without checking",
      "Verify the code on both devices",
      "Use Just Works instead"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — Disabling encryption weakens protection without verifying the peer.; B. Incorrect — Accepting without comparison defeats the numeric-comparison check.; C. Correct — Verify that both devices display the same code before accepting pairing.; D. Incorrect — Switching to Just Works removes the numeric verification rather than uses it.",
    "short_explanation_en": "Verify that both devices display the same code before accepting pairing.",
    "question_th": "อุปกรณ์ Bluetooth สองเครื่องแสดงรหัสตัวเลขตรงกันระหว่างการจับคู่ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ปิดการเข้ารหัส",
      "ยอมรับโดยไม่ตรวจสอบ",
      "ตรวจสอบรหัสบนอุปกรณ์ทั้งสองเครื่อง",
      "เปลี่ยนไปใช้ Just Works"
    ],
    "explanation_th": "A. ผิด — การปิดการเข้ารหัสลดการป้องกันโดยไม่ได้ตรวจสอบว่าเป็นอุปกรณ์คู่สื่อสารที่ต้องการ; B. ผิด — การกดยอมรับโดยไม่เปรียบเทียบทำให้ไม่ได้ใช้ประโยชน์จากการตรวจสอบตัวเลข; C. ถูก — ควรตรวจว่าตัวเลขที่แสดงบนอุปกรณ์ทั้งสองเครื่องตรงกันก่อนยอมรับการจับคู่; D. ผิด — การเปลี่ยนเป็น Just Works ตัดขั้นตอนตรวจตัวเลขออกแทนที่จะใช้ขั้นตอนนี้ช่วยตรวจสอบคู่สื่อสาร",
    "explanation_detail": {
      "correct": {
        "en": "Verify that both devices display the same code before accepting pairing.",
        "th": "ควรตรวจว่าตัวเลขที่แสดงบนอุปกรณ์ทั้งสองเครื่องตรงกันก่อนยอมรับการจับคู่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling encryption weakens protection without verifying the peer.",
          "text_th": "การปิดการเข้ารหัสลดการป้องกันโดยไม่ได้ตรวจสอบว่าเป็นอุปกรณ์คู่สื่อสารที่ต้องการ"
        },
        {
          "letter": "B",
          "text_en": "Accepting without comparison defeats the numeric-comparison check.",
          "text_th": "การกดยอมรับโดยไม่เปรียบเทียบทำให้ไม่ได้ใช้ประโยชน์จากการตรวจสอบตัวเลข"
        },
        {
          "letter": "D",
          "text_en": "Switching to Just Works removes the numeric verification rather than uses it.",
          "text_th": "การเปลี่ยนเป็น Just Works ตัดขั้นตอนตรวจตัวเลขออกแทนที่จะใช้ขั้นตอนนี้ช่วยตรวจสอบคู่สื่อสาร"
        }
      ],
      "exam_tip": {
        "en": "Numeric Comparison needs user verification to help resist man-in-the-middle pairing attacks.",
        "th": "Numeric Comparison ต้องให้ผู้ใช้ตรวจตัวเลขเพื่อช่วยต้านการโจมตีแทรกกลางระหว่างจับคู่"
      }
    }
  },
  {
    "id": 1170,
    "dom": 4,
    "question": "Guest and payroll VLANs are separate but routing permits all traffic. What best reduces risk?",
    "options": [
      "Increase link speed",
      "Restrict inter-VLAN access",
      "Add a second switch",
      "Rename guest VLAN"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Link speed does not enforce isolation between VLANs.\nB. Correct: Restrict inter-VLAN access to the necessary flows; VLAN separation alone is insufficient when routing allows everything.\nC. Incorrect: A second switch does not correct permissive routing policy by itself.\nD. Incorrect: Renaming a VLAN does not enforce access restrictions.",
    "short_explanation_en": "Restrict inter-VLAN access to the necessary flows; VLAN separation alone is insufficient when routing allows everything.",
    "question_th": "VLAN ของแขกและระบบเงินเดือนแยกกัน แต่การกำหนดเส้นทางอนุญาตทราฟฟิกทั้งหมด สิ่งใดลดความเสี่ยงได้ดีที่สุด?",
    "options_th": [
      "เพิ่มความเร็วลิงก์",
      "จำกัดการเข้าถึงระหว่าง VLAN",
      "เพิ่มสวิตช์อีกเครื่อง",
      "เปลี่ยนชื่อ VLAN ของแขก"
    ],
    "explanation_th": "A. ผิด — ความเร็วลิงก์ไม่บังคับการแยกสิทธิ์ระหว่าง VLAN\nB. ถูก — ต้องจำกัดการสื่อสารข้าม VLAN ให้เหลือเฉพาะที่จำเป็น เพราะการแยก VLAN อย่างเดียวไม่พอเมื่อยังอนุญาตเส้นทางทุกแบบ\nC. ผิด — สวิตช์เพิ่มอีกเครื่องไม่แก้นโยบายกำหนดเส้นทางที่เปิดกว้างด้วยตัวมันเอง\nD. ผิด — ชื่อ VLAN ที่เปลี่ยนไปไม่ได้เปลี่ยนกฎอนุญาตการเข้าถึง",
    "explanation_detail": {
      "correct": {
        "en": "Restrict inter-VLAN access to the necessary flows; VLAN separation alone is insufficient when routing allows everything.",
        "th": "ต้องจำกัดการสื่อสารข้าม VLAN ให้เหลือเฉพาะที่จำเป็น เพราะการแยก VLAN อย่างเดียวไม่พอเมื่อยังอนุญาตเส้นทางทุกแบบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Link speed does not enforce isolation between VLANs.",
          "text_th": "ความเร็วลิงก์ไม่บังคับการแยกสิทธิ์ระหว่าง VLAN"
        },
        {
          "letter": "C",
          "text_en": "A second switch does not correct permissive routing policy by itself.",
          "text_th": "สวิตช์เพิ่มอีกเครื่องไม่แก้นโยบายกำหนดเส้นทางที่เปิดกว้างด้วยตัวมันเอง"
        },
        {
          "letter": "D",
          "text_en": "Renaming a VLAN does not enforce access restrictions.",
          "text_th": "ชื่อ VLAN ที่เปลี่ยนไปไม่ได้เปลี่ยนกฎอนุญาตการเข้าถึง"
        }
      ],
      "exam_tip": {
        "en": "VLANs establish logical boundaries; routing policy determines which traffic may cross them.",
        "th": "VLAN สร้างขอบเขตเชิงตรรกะ ส่วนนโยบายที่จุดกำหนดเส้นทางตัดสินว่าทราฟฟิกใดข้ามได้"
      }
    }
  },
  {
    "id": 702,
    "dom": 4,
    "question": "An organization uses a provider-managed cloud platform for AI development. Policy prohibits development workloads from reading sensitive production datasets. The provider manages compute; the organization controls tenant network rules and dataset roles. Development and production are now in separate network zones. Which evidence is still needed to support compliance with the policy?",
    "options": [
      "Provider confirmation of compute maintenance without checking tenant controls",
      "Rapid elasticity tests instead of verification of network and dataset controls",
      "A valid development login as sufficient evidence of production dataset authorization",
      "Verification that effective network and dataset controls prevent development reads of the sensitive production datasets"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Verify the intended isolation and resource permissions, not just zone names. Legitimate cloud API reachability can remain while dataset permissions deny the prohibited reads. Provider-managed compute does not implement these customer-controlled policies. Option A is incorrect: Compute maintenance does not determine the customer's permitted network paths or dataset-role permissions. Option B is incorrect: Capacity scaling does not demonstrate enforcement of the required development/production access boundary. Option C is incorrect: A valid development identity does not grant production data rights and conflicts with the explicit prohibition.",
    "short_explanation_en": "Managed AI infrastructure still needs effective customer network isolation and dataset authorization controls.",
    "question_th": "องค์กรใช้ Cloud Platform ที่ผู้ให้บริการบริหารสำหรับพัฒนา AI นโยบายห้าม Development Workload อ่านชุดข้อมูล Production ที่สำคัญ ผู้ให้บริการดูแล Compute ส่วนองค์กรควบคุมกฎเครือข่าย Tenant และ Dataset Role ขณะนี้แยก Development กับ Production เป็นคนละ Zone แล้ว ยังต้องมีหลักฐานใดเพื่อสนับสนุนว่าทำตามนโยบาย?",
    "options_th": [
      "การยืนยันการดูแล Compute จากผู้ให้บริการโดยไม่ตรวจกฎ Tenant",
      "การทดสอบ Rapid Elasticity แทนการตรวจกฎเครือข่ายและข้อมูล",
      "การ Login Development ที่ถูกต้องเพียงพอยืนยันสิทธิ์ชุดข้อมูล Production",
      "การตรวจว่ามาตรการเครือข่ายและข้อมูลที่มีผลจริงป้องกัน Development อ่านชุดข้อมูล Production ที่สำคัญ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ต้องตรวจการแยกและสิทธิ์ทรัพยากรตามที่ตั้งใจ ไม่ใช่เพียงชื่อ Zone เส้นทาง Cloud API ที่จำเป็นอาจยังเปิดได้ขณะที่สิทธิ์ชุดข้อมูลปฏิเสธการอ่านที่ห้าม ผู้ให้บริการดูแล Compute ไม่ได้กำหนดนโยบายเหล่านี้ที่ลูกค้าควบคุมแทนลูกค้า\n- ข้อ A ไม่ถูกต้อง: การดูแล Compute ไม่ได้กำหนดเส้นทางเครือข่ายหรือสิทธิ์ Dataset Role ที่ลูกค้าควบคุม\n- ข้อ B ไม่ถูกต้อง: การขยายความจุไม่ได้แสดงการบังคับขอบเขตสิทธิ์ Development/Production ที่กำหนด\n- ข้อ C ไม่ถูกต้อง: ตัวตน Development ที่ถูกต้องไม่ได้ให้สิทธิ์ข้อมูล Production และขัดกับข้อห้ามที่ระบุ",
    "explanation_detail": {
      "correct": {
        "en": "Verify the intended isolation and resource permissions, not just zone names. Legitimate cloud API reachability can remain while dataset permissions deny the prohibited reads. Provider-managed compute does not implement these customer-controlled policies.",
        "th": "ต้องตรวจการแยกและสิทธิ์ทรัพยากรตามที่ตั้งใจ ไม่ใช่เพียงชื่อ Zone เส้นทาง Cloud API ที่จำเป็นอาจยังเปิดได้ขณะที่สิทธิ์ชุดข้อมูลปฏิเสธการอ่านที่ห้าม ผู้ให้บริการดูแล Compute ไม่ได้กำหนดนโยบายเหล่านี้ที่ลูกค้าควบคุมแทนลูกค้า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Compute maintenance does not determine the customer's permitted network paths or dataset-role permissions.",
          "text_th": "การดูแล Compute ไม่ได้กำหนดเส้นทางเครือข่ายหรือสิทธิ์ Dataset Role ที่ลูกค้าควบคุม"
        },
        {
          "letter": "B",
          "text_en": "Capacity scaling does not demonstrate enforcement of the required development/production access boundary.",
          "text_th": "การขยายความจุไม่ได้แสดงการบังคับขอบเขตสิทธิ์ Development/Production ที่กำหนด"
        },
        {
          "letter": "C",
          "text_en": "A valid development identity does not grant production data rights and conflicts with the explicit prohibition.",
          "text_th": "ตัวตน Development ที่ถูกต้องไม่ได้ให้สิทธิ์ข้อมูล Production และขัดกับข้อห้ามที่ระบุ"
        }
      ]
    }
  },
  {
    "id": 1183,
    "dom": 4,
    "question": "A server listens on TCP 3389, but the inventory does not list remote desktop services. Which response or conclusion BEST fits this situation?",
    "options": [
      "Verify process and business need",
      "Change DNS record",
      "Assume confirmed malware",
      "Approve by port alone"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Verify the listening process and its business need; a port number is a clue rather than proof of service identity or approval.; B. Incorrect — A DNS change does not identify or authorize the listening process.; C. Incorrect — An unexpected listening port alone does not confirm malware.; D. Incorrect — A familiar port number does not establish that a service is approved.",
    "short_explanation_en": "Verify the listening process and its business need; a port number is a clue rather than proof of service identity or approval.",
    "question_th": "เซิร์ฟเวอร์เปิดรับการเชื่อมต่อที่ TCP พอร์ต 3389 แต่บัญชีรายการระบบไม่ได้ระบุว่ามีบริการเดสก์ท็อประยะไกล ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ตรวจสอบโพรเซสที่เปิดพอร์ตและความจำเป็นทางธุรกิจ",
      "เปลี่ยนระเบียน DNS",
      "สรุปว่าเป็นมัลแวร์แน่นอน",
      "อนุมัติโดยดูจากหมายเลขพอร์ตเพียงอย่างเดียว"
    ],
    "explanation_th": "A. ถูก — ควรตรวจสอบโพรเซสที่เปิดพอร์ตและความจำเป็นทางธุรกิจ หมายเลขพอร์ตเป็นเพียงเบาะแส ไม่ใช่หลักฐานยืนยันชนิดบริการหรือการอนุมัติใช้งาน; B. ผิด — การเปลี่ยน DNS ไม่ได้ระบุว่าโพรเซสใดเปิดพอร์ตหรือได้รับอนุญาตหรือไม่; C. ผิด — พอร์ตที่ไม่คาดหมายเพียงอย่างเดียวยังไม่ยืนยันว่าเป็นมัลแวร์; D. ผิด — หมายเลขพอร์ตที่คุ้นเคยไม่ได้พิสูจน์ว่าบริการได้รับอนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Verify the listening process and its business need; a port number is a clue rather than proof of service identity or approval.",
        "th": "ควรตรวจสอบโพรเซสที่เปิดพอร์ตและความจำเป็นทางธุรกิจ หมายเลขพอร์ตเป็นเพียงเบาะแส ไม่ใช่หลักฐานยืนยันชนิดบริการหรือการอนุมัติใช้งาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A DNS change does not identify or authorize the listening process.",
          "text_th": "การเปลี่ยน DNS ไม่ได้ระบุว่าโพรเซสใดเปิดพอร์ตหรือได้รับอนุญาตหรือไม่"
        },
        {
          "letter": "C",
          "text_en": "An unexpected listening port alone does not confirm malware.",
          "text_th": "พอร์ตที่ไม่คาดหมายเพียงอย่างเดียวยังไม่ยืนยันว่าเป็นมัลแวร์"
        },
        {
          "letter": "D",
          "text_en": "A familiar port number does not establish that a service is approved.",
          "text_th": "หมายเลขพอร์ตที่คุ้นเคยไม่ได้พิสูจน์ว่าบริการได้รับอนุมัติ"
        }
      ],
      "exam_tip": {
        "en": "Treat well-known port numbers as investigation clues and verify the actual process.",
        "th": "ใช้หมายเลขพอร์ตมาตรฐานเป็นเบาะแสและตรวจสอบโพรเซสที่ให้บริการจริง"
      }
    }
  },
  {
    "id": 1220,
    "dom": 4,
    "question": "A sensor at the internet gateway misses traffic between internal servers. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add internal monitoring coverage",
      "Use external DNS",
      "Increase gateway logging only",
      "Change public IP"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Add internal monitoring to observe east-west traffic between internal servers.; B. Incorrect — External DNS does not add visibility to internal server traffic.; C. Incorrect — More gateway logging cannot reveal flows that never traverse the gateway.; D. Incorrect — Changing the public IP does not change internal monitoring coverage.",
    "short_explanation_en": "Add internal monitoring to observe east-west traffic between internal servers.",
    "question_th": "เซนเซอร์ที่เกตเวย์อินเทอร์เน็ตตรวจไม่พบทราฟฟิกระหว่างเซิร์ฟเวอร์ภายใน ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มจุดตรวจติดตามให้ครอบคลุมเครือข่ายภายใน",
      "ใช้ DNS ภายนอก",
      "เพิ่มเฉพาะการบันทึกล็อกที่เกตเวย์",
      "เปลี่ยน IP สาธารณะ"
    ],
    "explanation_th": "A. ถูก — ควรเพิ่มการตรวจติดตามภายในเพื่อให้เห็นทราฟฟิกระหว่างเซิร์ฟเวอร์ภายในหรือ east-west traffic; B. ผิด — DNS ภายนอกไม่ได้เพิ่มการมองเห็นทราฟฟิกระหว่างเซิร์ฟเวอร์ภายใน; C. ผิด — ล็อกที่เกตเวย์เพิ่มขึ้นไม่สามารถแสดงการสื่อสารที่ไม่ผ่านเกตเวย์นั้นได้; D. ผิด — การเปลี่ยน IP สาธารณะไม่ได้เพิ่มความครอบคลุมของการตรวจติดตามภายใน",
    "explanation_detail": {
      "correct": {
        "en": "Add internal monitoring to observe east-west traffic between internal servers.",
        "th": "ควรเพิ่มการตรวจติดตามภายในเพื่อให้เห็นทราฟฟิกระหว่างเซิร์ฟเวอร์ภายในหรือ east-west traffic"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "External DNS does not add visibility to internal server traffic.",
          "text_th": "DNS ภายนอกไม่ได้เพิ่มการมองเห็นทราฟฟิกระหว่างเซิร์ฟเวอร์ภายใน"
        },
        {
          "letter": "C",
          "text_en": "More gateway logging cannot reveal flows that never traverse the gateway.",
          "text_th": "ล็อกที่เกตเวย์เพิ่มขึ้นไม่สามารถแสดงการสื่อสารที่ไม่ผ่านเกตเวย์นั้นได้"
        },
        {
          "letter": "D",
          "text_en": "Changing the public IP does not change internal monitoring coverage.",
          "text_th": "การเปลี่ยน IP สาธารณะไม่ได้เพิ่มความครอบคลุมของการตรวจติดตามภายใน"
        }
      ],
      "exam_tip": {
        "en": "Place sensors where the traffic of interest actually traverses.",
        "th": "วางเซนเซอร์ในจุดที่ทราฟฟิกที่ต้องการตรวจผ่านจริง"
      }
    }
  },
  {
    "id": 1158,
    "dom": 4,
    "question": "A partner uses explicit FTPS with its control connection on TCP 21 and requires encrypted commands and file data. What should the team require?",
    "options": [
      "Encrypt filenames only",
      "Use SSH keys on FTPS",
      "Permit plain FTP fallback",
      "Require TLS for control and data channels"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Encrypting filenames alone leaves file contents and control exchanges insufficiently protected.\nB. Incorrect: FTPS uses TLS rather than SSH transport, so SSH keys do not configure FTPS channel protection.\nC. Incorrect: Plain FTP fallback would violate the encryption requirement.\nD. Correct: Require TLS on the control channel and PROT P protection on data channels; encrypting the control channel alone does not encrypt file contents automatically.",
    "short_explanation_en": "Require TLS on the control channel and PROT P protection on data channels; encrypting the control channel alone does not encrypt file contents automatically.",
    "question_th": "คู่ค้าใช้ explicit FTPS โดยเริ่มการเชื่อมต่อควบคุมที่ TCP 21 และต้องการเข้ารหัสทั้งคำสั่งและข้อมูลไฟล์ ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "เข้ารหัสเฉพาะชื่อไฟล์",
      "ใช้กุญแจ SSH กับ FTPS",
      "อนุญาตให้ถอยกลับไปใช้ FTP แบบไม่เข้ารหัส",
      "บังคับใช้ TLS กับทั้งช่องควบคุมและช่องข้อมูล"
    ],
    "explanation_th": "A. ผิด — เข้ารหัสเพียงชื่อไฟล์ยังไม่ปกป้องเนื้อหาไฟล์และคำสั่งตามข้อกำหนด\nB. ผิด — FTPS ใช้ TLS ไม่ใช่การขนส่งด้วย SSH การใช้กุญแจ SSH จึงไม่ใช่วิธีตั้งค่าการปกป้องช่อง FTPS\nC. ผิด — การถอยกลับไปใช้ FTP แบบไม่เข้ารหัสขัดกับข้อกำหนดที่ให้เข้ารหัส\nD. ถูก — ต้องใช้ TLS กับช่องควบคุมและขอการปกป้องช่องข้อมูลด้วย PROT P เพราะการเข้ารหัสช่องควบคุมไม่ได้ทำให้ข้อมูลไฟล์เข้ารหัสโดยอัตโนมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Require TLS on the control channel and PROT P protection on data channels; encrypting the control channel alone does not encrypt file contents automatically.",
        "th": "ต้องใช้ TLS กับช่องควบคุมและขอการปกป้องช่องข้อมูลด้วย PROT P เพราะการเข้ารหัสช่องควบคุมไม่ได้ทำให้ข้อมูลไฟล์เข้ารหัสโดยอัตโนมัติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Encrypting filenames alone leaves file contents and control exchanges insufficiently protected.",
          "text_th": "เข้ารหัสเพียงชื่อไฟล์ยังไม่ปกป้องเนื้อหาไฟล์และคำสั่งตามข้อกำหนด"
        },
        {
          "letter": "B",
          "text_en": "FTPS uses TLS rather than SSH transport, so SSH keys do not configure FTPS channel protection.",
          "text_th": "FTPS ใช้ TLS ไม่ใช่การขนส่งด้วย SSH การใช้กุญแจ SSH จึงไม่ใช่วิธีตั้งค่าการปกป้องช่อง FTPS"
        },
        {
          "letter": "C",
          "text_en": "Plain FTP fallback would violate the encryption requirement.",
          "text_th": "การถอยกลับไปใช้ FTP แบบไม่เข้ารหัสขัดกับข้อกำหนดที่ให้เข้ารหัส"
        }
      ],
      "exam_tip": {
        "en": "Explicit FTPS negotiates control-channel TLS and data-channel protection separately.",
        "th": "Explicit FTPS เจรจา TLS ของช่องควบคุมและการปกป้องช่องข้อมูลแยกกัน"
      }
    }
  },
  {
    "id": 686,
    "dom": 4,
    "question": "Guest devices are in VLAN 20 and payroll servers are in VLAN 30. A router forwards traffic between them using a permit-all policy. An authorized test from the guest VLAN reaches the payroll service, although guests have no business need for it. Which change MOST directly corrects this exposure?",
    "options": [
      "Create an additional guest subnet with the same unrestricted forwarding policy",
      "Change the guest VLAN identifier while retaining permit-all routing",
      "Replace the permit-all rule with the approved inter-VLAN traffic restrictions",
      "Rename the payroll VLAN as a protected zone without changing forwarding"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. Different VLANs already provide Layer 2 separation. The demonstrated exposure is the permissive routed path, so enforcing the required Layer 3 policy directly addresses it. Option A is incorrect: Another subnet does not fix an overbroad Layer 3 access policy. Option B is incorrect: Renumbering does not restrict the routed path that caused the exposure. Option D is incorrect: A zone label cannot enforce a restriction while the effective policy still permits the traffic.",
    "short_explanation_en": "VLAN separation needs appropriate enforcement on any routed path between the VLANs.",
    "question_th": "อุปกรณ์ Guest อยู่ VLAN 20 และเซิร์ฟเวอร์เงินเดือนอยู่ VLAN 30 Router ส่งทราฟฟิกระหว่างกันด้วยนโยบายอนุญาตทั้งหมด การทดสอบที่ได้รับอนุมัติจาก Guest เข้าบริการเงินเดือนได้ ทั้งที่ไม่มีความจำเป็นทางธุรกิจ การเปลี่ยนใดแก้การเปิดเผยนี้ได้ตรงที่สุด?",
    "options_th": [
      "สร้าง Subnet Guest เพิ่มโดยใช้ Forwarding ที่ไม่จำกัดเช่นเดิม",
      "เปลี่ยนเลข VLAN ของ Guest แต่คง Routing ที่อนุญาตทั้งหมด",
      "แทนกฎอนุญาตทั้งหมดด้วยข้อจำกัดทราฟฟิกระหว่าง VLAN ที่อนุมัติ",
      "เปลี่ยนชื่อ VLAN เงินเดือนเป็น Protected Zone โดยไม่แก้ Forwarding"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: VLAN ต่างกันแยกระดับ Layer 2 แล้ว การเปิดเผยเกิดจากเส้นทาง Routing ที่อนุญาตกว้าง จึงต้องบังคับนโยบาย Layer 3 ที่จำเป็นเพื่อแก้ตรงจุด\n- ข้อ A ไม่ถูกต้อง: Subnet เพิ่มไม่ได้แก้นโยบายเข้าถึงระดับ Layer 3 ที่กว้างเกินไป\n- ข้อ B ไม่ถูกต้อง: การเปลี่ยนเลขไม่ได้จำกัดเส้นทาง Routing ที่ทำให้เข้าถึงได้\n- ข้อ D ไม่ถูกต้อง: ป้ายชื่อ Zone บังคับข้อจำกัดไม่ได้เมื่อนโยบายที่มีผลยังอนุญาตทราฟฟิก",
    "explanation_detail": {
      "correct": {
        "en": "Different VLANs already provide Layer 2 separation. The demonstrated exposure is the permissive routed path, so enforcing the required Layer 3 policy directly addresses it.",
        "th": "VLAN ต่างกันแยกระดับ Layer 2 แล้ว การเปิดเผยเกิดจากเส้นทาง Routing ที่อนุญาตกว้าง จึงต้องบังคับนโยบาย Layer 3 ที่จำเป็นเพื่อแก้ตรงจุด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Another subnet does not fix an overbroad Layer 3 access policy.",
          "text_th": "Subnet เพิ่มไม่ได้แก้นโยบายเข้าถึงระดับ Layer 3 ที่กว้างเกินไป"
        },
        {
          "letter": "B",
          "text_en": "Renumbering does not restrict the routed path that caused the exposure.",
          "text_th": "การเปลี่ยนเลขไม่ได้จำกัดเส้นทาง Routing ที่ทำให้เข้าถึงได้"
        },
        {
          "letter": "D",
          "text_en": "A zone label cannot enforce a restriction while the effective policy still permits the traffic.",
          "text_th": "ป้ายชื่อ Zone บังคับข้อจำกัดไม่ได้เมื่อนโยบายที่มีผลยังอนุญาตทราฟฟิก"
        }
      ]
    }
  },
  {
    "id": 1211,
    "dom": 4,
    "question": "A standby environment exists but nobody has tested switching under load. Which response or conclusion BEST fits this situation?",
    "options": [
      "Review invoice",
      "Assume standby is sufficient",
      "Increase backup retention only",
      "Test failover and recovery"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — An invoice does not verify successful recovery under load.; B. Incorrect — The existence of standby resources does not prove they can take over.; C. Incorrect — Backup retention alone does not validate failover behavior.; D. Correct — Test failover and recovery under representative load to verify operational readiness.",
    "short_explanation_en": "Test failover and recovery under representative load to verify operational readiness.",
    "question_th": "มีสภาพแวดล้อมสำรองพร้อมอยู่แล้ว แต่ยังไม่มีใครทดสอบการสลับระบบภายใต้ภาระงาน ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ตรวจสอบใบแจ้งหนี้",
      "ถือว่ามีระบบสำรองก็เพียงพอ",
      "เพิ่มระยะเวลาเก็บข้อมูลสำรองเพียงอย่างเดียว",
      "ทดสอบการสลับระบบและการกู้คืน"
    ],
    "explanation_th": "A. ผิด — ใบแจ้งหนี้ไม่ได้ยืนยันว่าระบบกู้คืนและรับภาระงานได้; B. ผิด — การมีทรัพยากรสำรองไม่ได้พิสูจน์ว่าสามารถรับงานแทนได้จริง; C. ผิด — ระยะเวลาเก็บข้อมูลสำรองเพียงอย่างเดียวไม่ได้ยืนยันพฤติกรรมเมื่อสลับระบบ; D. ถูก — ควรทดสอบการสลับระบบและการกู้คืนภายใต้ภาระงานที่เป็นตัวแทนของการใช้งานจริง เพื่อยืนยันความพร้อม",
    "explanation_detail": {
      "correct": {
        "en": "Test failover and recovery under representative load to verify operational readiness.",
        "th": "ควรทดสอบการสลับระบบและการกู้คืนภายใต้ภาระงานที่เป็นตัวแทนของการใช้งานจริง เพื่อยืนยันความพร้อม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An invoice does not verify successful recovery under load.",
          "text_th": "ใบแจ้งหนี้ไม่ได้ยืนยันว่าระบบกู้คืนและรับภาระงานได้"
        },
        {
          "letter": "B",
          "text_en": "The existence of standby resources does not prove they can take over.",
          "text_th": "การมีทรัพยากรสำรองไม่ได้พิสูจน์ว่าสามารถรับงานแทนได้จริง"
        },
        {
          "letter": "C",
          "text_en": "Backup retention alone does not validate failover behavior.",
          "text_th": "ระยะเวลาเก็บข้อมูลสำรองเพียงอย่างเดียวไม่ได้ยืนยันพฤติกรรมเมื่อสลับระบบ"
        }
      ],
      "exam_tip": {
        "en": "Validate recovery with representative load and dependencies, not just the existence of standby resources.",
        "th": "ยืนยันการกู้คืนด้วยภาระงานที่ใกล้เคียงของจริงและบริการที่ต้องพึ่งพา ไม่ใช่ดูเพียงว่ามีทรัพยากรสำรอง"
      }
    }
  },
  {
    "id": 1165,
    "dom": 4,
    "question": "A router can reach two networks but policy allows a guest to reach a restricted server. Which response or conclusion BEST fits this situation?",
    "options": [
      "Apply routing-boundary ACL",
      "Increase route metric only",
      "Remove DNS cache",
      "Add switch capacity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: An ACL at the routing boundary can restrict guest access to the server while retaining required routes.\nB. Incorrect: Changing a route metric alone does not define which guests may access the server.\nC. Incorrect: Removing cached names does not enforce network authorization.\nD. Incorrect: Switch capacity does not restrict access between routed networks.",
    "short_explanation_en": "An ACL at the routing boundary can restrict guest access to the server while retaining required routes.",
    "question_th": "เราเตอร์เข้าถึงได้ทั้งสองเครือข่าย แต่นโยบายปัจจุบันเปิดให้ผู้ใช้เครือข่ายแขกเข้าถึงเซิร์ฟเวอร์ที่จำกัดสิทธิ์ได้ ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ใช้ ACL ที่ขอบเขตการกำหนดเส้นทาง",
      "เพิ่มค่า route metric เพียงอย่างเดียว",
      "ล้างแคช DNS",
      "เพิ่มขีดความสามารถของสวิตช์"
    ],
    "explanation_th": "A. ถูก — ACL ที่ขอบเขตระหว่างเครือข่ายสามารถจำกัดการเข้าถึงเซิร์ฟเวอร์จากเครือข่ายแขก โดยยังคงเส้นทางที่จำเป็นไว้\nB. ผิด — การเปลี่ยน route metric อย่างเดียวไม่ได้กำหนดว่าผู้ใช้เครือข่ายแขกคนใดมีสิทธิ์เข้าถึงเซิร์ฟเวอร์\nC. ผิด — การล้างชื่อที่แคชไว้ไม่บังคับสิทธิ์เข้าถึงเครือข่าย\nD. ผิด — ขีดความสามารถสวิตช์ไม่ใช่กฎจำกัดการเข้าถึงระหว่างเครือข่ายที่มีเส้นทางถึงกัน",
    "explanation_detail": {
      "correct": {
        "en": "An ACL at the routing boundary can restrict guest access to the server while retaining required routes.",
        "th": "ACL ที่ขอบเขตระหว่างเครือข่ายสามารถจำกัดการเข้าถึงเซิร์ฟเวอร์จากเครือข่ายแขก โดยยังคงเส้นทางที่จำเป็นไว้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Changing a route metric alone does not define which guests may access the server.",
          "text_th": "การเปลี่ยน route metric อย่างเดียวไม่ได้กำหนดว่าผู้ใช้เครือข่ายแขกคนใดมีสิทธิ์เข้าถึงเซิร์ฟเวอร์"
        },
        {
          "letter": "C",
          "text_en": "Removing cached names does not enforce network authorization.",
          "text_th": "การล้างชื่อที่แคชไว้ไม่บังคับสิทธิ์เข้าถึงเครือข่าย"
        },
        {
          "letter": "D",
          "text_en": "Switch capacity does not restrict access between routed networks.",
          "text_th": "ขีดความสามารถสวิตช์ไม่ใช่กฎจำกัดการเข้าถึงระหว่างเครือข่ายที่มีเส้นทางถึงกัน"
        }
      ],
      "exam_tip": {
        "en": "Reachability and authorization differ: routing provides a path, while ACLs constrain its use.",
        "th": "การมีเส้นทางถึงกันกับการมีสิทธิ์เข้าถึงเป็นคนละเรื่อง เราเตอร์สร้างเส้นทาง ส่วน ACL จำกัดการใช้เส้นทางนั้น"
      }
    }
  },
  {
    "id": 1164,
    "dom": 4,
    "question": "Two hosts in different subnets can reach their local switches but not each other. What should be verified first?",
    "options": [
      "Gateway and routing configuration",
      "NTP source",
      "DNS cache only",
      "Ethernet frame size only"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Communication between subnets requires correct gateways and routing; check these before unrelated services.\nB. Incorrect: NTP synchronizes time rather than provides inter-subnet forwarding.\nC. Incorrect: DNS caching alone does not establish a route between hosts.\nD. Incorrect: Frame size can affect traffic but does not establish the required gateway and routing configuration.",
    "short_explanation_en": "Communication between subnets requires correct gateways and routing; check these before unrelated services.",
    "question_th": "โฮสต์สองเครื่องอยู่ต่างเครือข่ายย่อย แต่ละเครื่องเข้าถึงสวิตช์ในเครือข่ายของตนได้ แต่สื่อสารถึงกันไม่ได้ ควรตรวจอะไรเป็นอันดับแรก?",
    "options_th": [
      "ค่าตั้งเกตเวย์และการกำหนดเส้นทาง",
      "แหล่งเวลา NTP",
      "เฉพาะแคช DNS",
      "เฉพาะขนาดเฟรม Ethernet"
    ],
    "explanation_th": "A. ถูก — การสื่อสารระหว่างเครือข่ายย่อยต้องมีเกตเวย์และเส้นทางที่ถูกต้อง จึงควรตรวจส่วนนี้ก่อนบริการที่ไม่ทำหน้าที่ส่งต่อ\nB. ผิด — NTP ทำให้นาฬิกาตรงกัน ไม่ได้ส่งต่อแพ็กเก็ตระหว่างเครือข่ายย่อย\nC. ผิด — แคช DNS เพียงอย่างเดียวไม่สร้างเส้นทางระหว่างโฮสต์\nD. ผิด — ขนาดเฟรมอาจมีผลต่อทราฟฟิกบางกรณี แต่ไม่ได้สร้างค่าตั้งเกตเวย์และเส้นทางที่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "Communication between subnets requires correct gateways and routing; check these before unrelated services.",
        "th": "การสื่อสารระหว่างเครือข่ายย่อยต้องมีเกตเวย์และเส้นทางที่ถูกต้อง จึงควรตรวจส่วนนี้ก่อนบริการที่ไม่ทำหน้าที่ส่งต่อ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "NTP synchronizes time rather than provides inter-subnet forwarding.",
          "text_th": "NTP ทำให้นาฬิกาตรงกัน ไม่ได้ส่งต่อแพ็กเก็ตระหว่างเครือข่ายย่อย"
        },
        {
          "letter": "C",
          "text_en": "DNS caching alone does not establish a route between hosts.",
          "text_th": "แคช DNS เพียงอย่างเดียวไม่สร้างเส้นทางระหว่างโฮสต์"
        },
        {
          "letter": "D",
          "text_en": "Frame size can affect traffic but does not establish the required gateway and routing configuration.",
          "text_th": "ขนาดเฟรมอาจมีผลต่อทราฟฟิกบางกรณี แต่ไม่ได้สร้างค่าตั้งเกตเวย์และเส้นทางที่จำเป็น"
        }
      ],
      "exam_tip": {
        "en": "After checking local connectivity, verify Layer 3 forwarding for failures between subnets.",
        "th": "เมื่อยืนยันการเชื่อมต่อเฉพาะที่แล้ว ให้ตรวจการส่งต่อ Layer 3 หากปัญหาเกิดระหว่างเครือข่ายย่อย"
      }
    }
  },
  {
    "id": 691,
    "dom": 4,
    "question": "A cloud service has two documented capabilities: users provision an approved test environment through a portal without staff handling each request, and the service adds or releases capacity as workload demand changes. Which pairing correctly describes these capabilities?",
    "options": [
      "Measured service for the portal; resource pooling for capacity changes",
      "On-demand self-service for the portal; rapid elasticity for capacity changes",
      "Resource pooling for the portal; measured service for capacity changes",
      "Rapid elasticity for the portal; broad network access for capacity changes"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Consumer provisioning without manual provider handling illustrates self-service. Adding and releasing capacity with demand illustrates elasticity, a separate characteristic. Option A is incorrect: Metering does not establish self-service, and pooling does not specifically describe demand-responsive capacity adjustment. Option C is incorrect: Shared resource allocation and usage measurement do not describe the stated request workflow and demand-responsive capacity behavior. Option D is incorrect: The portal example concerns automated consumer provisioning, while broad network access concerns access mechanisms rather than adding/releasing capacity.",
    "short_explanation_en": "Self-service describes provisioning interaction; elasticity describes capacity changing with demand.",
    "question_th": "บริการ Cloud มีความสามารถสองอย่างที่บันทึกไว้ ผู้ใช้จัดเตรียมสภาพแวดล้อมทดสอบที่อนุมัติผ่าน Portal โดยไม่ต้องให้เจ้าหน้าที่ดำเนินการทุกคำขอ และบริการเพิ่มหรือคืนความจุตามความต้องการ Workload คู่คุณลักษณะใดอธิบายได้ถูกต้อง?",
    "options_th": [
      "Measured Service สำหรับ Portal และ Resource Pooling สำหรับการเปลี่ยนความจุ",
      "On-demand Self-service สำหรับ Portal และ Rapid Elasticity สำหรับการเปลี่ยนความจุ",
      "Resource Pooling สำหรับ Portal และ Measured Service สำหรับการเปลี่ยนความจุ",
      "Rapid Elasticity สำหรับ Portal และ Broad Network Access สำหรับการเปลี่ยนความจุ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ผู้ใช้จัดเตรียมโดยไม่ต้องมีผู้ให้บริการดำเนินการทุกครั้งแสดง Self-service ส่วนการเพิ่ม/คืนความจุตามงานแสดง Elasticity ซึ่งเป็นอีกคุณลักษณะหนึ่ง\n- ข้อ A ไม่ถูกต้อง: การวัดไม่ยืนยัน Self-service และ Pooling ไม่ได้ระบุการปรับความจุตามความต้องการโดยเฉพาะ\n- ข้อ C ไม่ถูกต้อง: การจัดสรรทรัพยากรร่วมกับการวัดการใช้ไม่ได้อธิบายขั้นตอนร้องขอและการเปลี่ยนความจุตามงานที่ระบุ\n- ข้อ D ไม่ถูกต้อง: ตัวอย่าง Portal เกี่ยวกับการจัดเตรียมโดยผู้ใช้อัตโนมัติ ส่วน Broad Network Access เกี่ยวกับกลไกเข้าถึง ไม่ใช่เพิ่ม/คืนความจุ",
    "explanation_detail": {
      "correct": {
        "en": "Consumer provisioning without manual provider handling illustrates self-service. Adding and releasing capacity with demand illustrates elasticity, a separate characteristic.",
        "th": "ผู้ใช้จัดเตรียมโดยไม่ต้องมีผู้ให้บริการดำเนินการทุกครั้งแสดง Self-service ส่วนการเพิ่ม/คืนความจุตามงานแสดง Elasticity ซึ่งเป็นอีกคุณลักษณะหนึ่ง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Metering does not establish self-service, and pooling does not specifically describe demand-responsive capacity adjustment.",
          "text_th": "การวัดไม่ยืนยัน Self-service และ Pooling ไม่ได้ระบุการปรับความจุตามความต้องการโดยเฉพาะ"
        },
        {
          "letter": "C",
          "text_en": "Shared resource allocation and usage measurement do not describe the stated request workflow and demand-responsive capacity behavior.",
          "text_th": "การจัดสรรทรัพยากรร่วมกับการวัดการใช้ไม่ได้อธิบายขั้นตอนร้องขอและการเปลี่ยนความจุตามงานที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "The portal example concerns automated consumer provisioning, while broad network access concerns access mechanisms rather than adding/releasing capacity.",
          "text_th": "ตัวอย่าง Portal เกี่ยวกับการจัดเตรียมโดยผู้ใช้อัตโนมัติ ส่วน Broad Network Access เกี่ยวกับกลไกเข้าถึง ไม่ใช่เพิ่ม/คืนความจุ"
        }
      ]
    }
  },
  {
    "id": 1182,
    "dom": 4,
    "question": "A firewall permits HTTPS but an application exposes records to unauthorized users. Which response or conclusion BEST fits this situation?",
    "options": [
      "Enforce application access checks",
      "Increase firewall throughput",
      "Add identical port rule",
      "Enable NAT only"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Application authorization must check whether each user may access the requested records.; B. Incorrect — Firewall throughput does not determine record-level permissions.; C. Incorrect — Another HTTPS port rule does not enforce application authorization.; D. Incorrect — NAT translates addresses rather than authorizes access to records.",
    "short_explanation_en": "Application authorization must check whether each user may access the requested records.",
    "question_th": "ไฟร์วอลล์อนุญาต HTTPS แต่แอปพลิเคชันเปิดเผยระเบียนข้อมูลแก่ผู้ใช้ที่ไม่มีสิทธิ์ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "บังคับใช้การตรวจสิทธิ์เข้าถึงในแอปพลิเคชัน",
      "เพิ่มอัตราการรับส่งข้อมูลของไฟร์วอลล์",
      "เพิ่มกฎพอร์ตที่เหมือนเดิมอีกหนึ่งกฎ",
      "เปิดใช้ NAT เพียงอย่างเดียว"
    ],
    "explanation_th": "A. ถูก — แอปพลิเคชันต้องตรวจว่าผู้ใช้แต่ละคนมีสิทธิ์เข้าถึงระเบียนข้อมูลที่ร้องขอหรือไม่; B. ผิด — อัตราการรับส่งข้อมูลของไฟร์วอลล์ไม่ได้กำหนดสิทธิ์เข้าถึงระเบียนข้อมูล; C. ผิด — การเพิ่มกฎอนุญาตพอร์ต HTTPS ซ้ำไม่ได้ทำให้แอปพลิเคชันตรวจสิทธิ์ของผู้ใช้; D. ผิด — NAT แปลงที่อยู่เครือข่าย ไม่ได้อนุญาตหรือปฏิเสธสิทธิ์เข้าถึงระเบียนข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Application authorization must check whether each user may access the requested records.",
        "th": "แอปพลิเคชันต้องตรวจว่าผู้ใช้แต่ละคนมีสิทธิ์เข้าถึงระเบียนข้อมูลที่ร้องขอหรือไม่"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Firewall throughput does not determine record-level permissions.",
          "text_th": "อัตราการรับส่งข้อมูลของไฟร์วอลล์ไม่ได้กำหนดสิทธิ์เข้าถึงระเบียนข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "Another HTTPS port rule does not enforce application authorization.",
          "text_th": "การเพิ่มกฎอนุญาตพอร์ต HTTPS ซ้ำไม่ได้ทำให้แอปพลิเคชันตรวจสิทธิ์ของผู้ใช้"
        },
        {
          "letter": "D",
          "text_en": "NAT translates addresses rather than authorizes access to records.",
          "text_th": "NAT แปลงที่อยู่เครือข่าย ไม่ได้อนุญาตหรือปฏิเสธสิทธิ์เข้าถึงระเบียนข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "An allowed network connection still needs application-level authorization.",
        "th": "แม้เครือข่ายจะอนุญาตการเชื่อมต่อ แอปพลิเคชันยังต้องตรวจสิทธิ์เข้าถึง"
      }
    }
  },
  {
    "id": 1250,
    "dom": 4,
    "question": "A Bluetooth headset is no longer being paired but remains discoverable. What is the best simple precaution?",
    "question_th": "หูฟัง Bluetooth ไม่จำเป็นต้องจับคู่กับอุปกรณ์ใหม่แล้ว แต่ยังเปิดให้ค้นพบได้ ข้อควรปฏิบัติง่าย ๆ ใดเหมาะสมที่สุด?",
    "options": [
      "Disable discoverability when not needed",
      "Keep pairing mode enabled for convenience",
      "Increase Bluetooth transmit power",
      "Delete the Wi-Fi profile"
    ],
    "options_th": [
      "ปิดโหมดให้ค้นพบเมื่อไม่จำเป็น",
      "เปิดโหมดจับคู่ค้างไว้เพื่อความสะดวก",
      "เพิ่มกำลังส่ง Bluetooth",
      "ลบโปรไฟล์ Wi-Fi"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Turning off discoverability when new pairing is unnecessary reduces exposure to unsolicited discovery and pairing attempts. It is a precaution, not a replacement for secure pairing and authentication.\nB. Incorrect: Keeping pairing mode enabled leaves the device available for unnecessary pairing attempts. Convenience does not justify that additional exposure when pairing is complete.\nC. Incorrect: Increasing transmit power can extend the radio range in which others can interact with the device. It does not remove the needlessly discoverable state.\nD. Incorrect: A Wi-Fi profile controls connections to a different radio technology. Deleting it does not change the headset's Bluetooth discovery or pairing state.",
    "short_explanation_en": "Turning off discoverability when new pairing is unnecessary reduces exposure to unsolicited discovery and pairing attempts. It is a precaution, not a replacement for secure pairing and authentication.",
    "explanation_th": "A. ถูก: การปิดโหมดให้ค้นพบเมื่อไม่ต้องจับคู่ใหม่ลดการเปิดรับการค้นหาและความพยายามจับคู่ที่ไม่ต้องการ เป็นข้อควรปฏิบัติหนึ่งซึ่งไม่ทดแทนการจับคู่และพิสูจน์ตัวตนอย่างปลอดภัย\nB. ผิด: การเปิดโหมดจับคู่ค้างไว้ทำให้อุปกรณ์เปิดรับความพยายามจับคู่ที่ไม่จำเป็น ความสะดวกไม่ได้ทำให้การเปิดรับเพิ่มเหมาะสมเมื่อจับคู่เสร็จแล้ว\nC. ผิด: การเพิ่มกำลังส่งอาจขยายระยะที่ผู้อื่นโต้ตอบกับอุปกรณ์ได้ และไม่ได้ยกเลิกสถานะที่เปิดให้ค้นพบโดยไม่จำเป็น\nD. ผิด: โปรไฟล์ Wi-Fi ควบคุมการเชื่อมต่อของเทคโนโลยีวิทยุอีกชนิด การลบจึงไม่เปลี่ยนสถานะค้นพบหรือจับคู่ Bluetooth ของหูฟัง",
    "explanation_detail": {
      "correct": {
        "en": "Turning off discoverability when new pairing is unnecessary reduces exposure to unsolicited discovery and pairing attempts. It is a precaution, not a replacement for secure pairing and authentication.",
        "th": "การปิดโหมดให้ค้นพบเมื่อไม่ต้องจับคู่ใหม่ลดการเปิดรับการค้นหาและความพยายามจับคู่ที่ไม่ต้องการ เป็นข้อควรปฏิบัติหนึ่งซึ่งไม่ทดแทนการจับคู่และพิสูจน์ตัวตนอย่างปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Keeping pairing mode enabled leaves the device available for unnecessary pairing attempts. Convenience does not justify that additional exposure when pairing is complete.",
          "text_th": "การเปิดโหมดจับคู่ค้างไว้ทำให้อุปกรณ์เปิดรับความพยายามจับคู่ที่ไม่จำเป็น ความสะดวกไม่ได้ทำให้การเปิดรับเพิ่มเหมาะสมเมื่อจับคู่เสร็จแล้ว"
        },
        {
          "letter": "C",
          "text_en": "Increasing transmit power can extend the radio range in which others can interact with the device. It does not remove the needlessly discoverable state.",
          "text_th": "การเพิ่มกำลังส่งอาจขยายระยะที่ผู้อื่นโต้ตอบกับอุปกรณ์ได้ และไม่ได้ยกเลิกสถานะที่เปิดให้ค้นพบโดยไม่จำเป็น"
        },
        {
          "letter": "D",
          "text_en": "A Wi-Fi profile controls connections to a different radio technology. Deleting it does not change the headset's Bluetooth discovery or pairing state.",
          "text_th": "โปรไฟล์ Wi-Fi ควบคุมการเชื่อมต่อของเทคโนโลยีวิทยุอีกชนิด การลบจึงไม่เปลี่ยนสถานะค้นพบหรือจับคู่ Bluetooth ของหูฟัง"
        }
      ],
      "exam_tip": {
        "en": "Discoverability and authorization differ: being hard to discover is not proof that unauthorized connections are impossible.",
        "th": "การค้นพบอุปกรณ์และการอนุญาตสิทธิ์เป็นคนละเรื่อง การค้นหาได้ยากไม่ได้พิสูจน์ว่าไม่มีใครเชื่อมต่อโดยไม่ได้รับอนุญาตได้"
      }
    }
  },
  {
    "id": 1200,
    "dom": 4,
    "question": "A signature-based IDS misses a new attack pattern. Which response or conclusion BEST fits this situation?",
    "options": [
      "Increase log retention only",
      "Complement with anomaly detection",
      "Assume traffic is safe",
      "Remove all signatures"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — More log retention does not add detection of previously unknown patterns.; B. Correct — Complement signature matching with anomaly detection to identify suspicious deviations requiring investigation.; C. Incorrect — Missing a signature match does not prove traffic is safe.; D. Incorrect — Removing all signatures discards useful known-pattern detection.",
    "short_explanation_en": "Complement signature matching with anomaly detection to identify suspicious deviations requiring investigation.",
    "question_th": "IDS ที่ตรวจจับจากลายเซ็นพลาดรูปแบบการโจมตีใหม่ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มระยะเวลาเก็บล็อกเพียงอย่างเดียว",
      "เสริมด้วยการตรวจจับความผิดปกติ",
      "ถือว่าทราฟฟิกปลอดภัย",
      "ลบลายเซ็นทั้งหมด"
    ],
    "explanation_th": "A. ผิด — การเก็บล็อกนานขึ้นไม่ได้เพิ่มกลไกตรวจจับรูปแบบที่ยังไม่รู้จักโดยตรง; B. ถูก — ควรเสริมการจับคู่ลายเซ็นด้วยการตรวจจับพฤติกรรมที่เบี่ยงเบนและนำไปตรวจสอบต่อ; C. ผิด — การไม่มีลายเซ็นตรงกันไม่ได้พิสูจน์ว่าทราฟฟิกปลอดภัย; D. ผิด — การลบลายเซ็นทั้งหมดทำให้สูญเสียความสามารถตรวจจับรูปแบบที่รู้จักและยังมีประโยชน์",
    "explanation_detail": {
      "correct": {
        "en": "Complement signature matching with anomaly detection to identify suspicious deviations requiring investigation.",
        "th": "ควรเสริมการจับคู่ลายเซ็นด้วยการตรวจจับพฤติกรรมที่เบี่ยงเบนและนำไปตรวจสอบต่อ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More log retention does not add detection of previously unknown patterns.",
          "text_th": "การเก็บล็อกนานขึ้นไม่ได้เพิ่มกลไกตรวจจับรูปแบบที่ยังไม่รู้จักโดยตรง"
        },
        {
          "letter": "C",
          "text_en": "Missing a signature match does not prove traffic is safe.",
          "text_th": "การไม่มีลายเซ็นตรงกันไม่ได้พิสูจน์ว่าทราฟฟิกปลอดภัย"
        },
        {
          "letter": "D",
          "text_en": "Removing all signatures discards useful known-pattern detection.",
          "text_th": "การลบลายเซ็นทั้งหมดทำให้สูญเสียความสามารถตรวจจับรูปแบบที่รู้จักและยังมีประโยชน์"
        }
      ],
      "exam_tip": {
        "en": "Combine detection methods; an anomaly is evidence to investigate, not proof of attack.",
        "th": "ใช้วิธีตรวจจับร่วมกัน ความผิดปกติเป็นข้อมูลให้ตรวจสอบต่อ ไม่ใช่หลักฐานยืนยันการโจมตีทันที"
      }
    }
  },
  {
    "id": 700,
    "dom": 4,
    "question": "An application is deployed at two cloud providers, but both copies depend on one identity service and one database at the first provider. A report claims provider count alone demonstrates automatic failover during that provider's outage. Which evidence is MOST relevant to verifying the claim?",
    "options": [
      "A larger resource reservation at the second provider without changing dependencies",
      "A tested recovery path showing usable identity and data when the first provider is unavailable",
      "Separate logos and account numbers for the two providers",
      "A successful normal-day login through the first provider's identity service"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. The claim depends on operational dependencies, not provider count. Testing the stated outage with the necessary identity/data path supplies relevant failover evidence. Option A is incorrect: Additional capacity does not establish access to required identity and data during the stated outage. Option C is incorrect: Different providers confirm multi-provider use, not independence from the named identity/database outage. Option D is incorrect: Normal operation with the dependency available does not demonstrate operation when that dependency fails.",
    "short_explanation_en": "Multiple cloud providers do not prove recovery; verify the dependencies needed during the claimed outage.",
    "question_th": "แอป Deploy ที่ผู้ให้บริการ Cloud สองราย แต่ทั้งสองสำเนาพึ่ง Identity Service เดียวและฐานข้อมูลเดียวที่รายแรก รายงานอ้างว่าจำนวนผู้ให้บริการอย่างเดียวพิสูจน์ Automatic Failover เมื่อรายแรกหยุดทำงาน หลักฐานใดเกี่ยวข้องที่สุดในการตรวจข้ออ้างนี้?",
    "options_th": [
      "การจองทรัพยากรเพิ่มที่รายที่สองโดยไม่แก้ความพึ่งพา",
      "เส้นทางกู้คืนที่ทดสอบแล้วว่าใช้ Identity และข้อมูลได้เมื่อรายแรกไม่พร้อม",
      "Logo และหมายเลขบัญชีแยกกันของผู้ให้บริการสองราย",
      "การ Login สำเร็จในวันปกติผ่าน Identity Service ของรายแรก"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: ข้ออ้างขึ้นกับความพึ่งพาด้านปฏิบัติการ ไม่ใช่จำนวนผู้ให้บริการ การทดสอบเหตุที่ระบุพร้อมเส้นทาง Identity/ข้อมูลที่จำเป็นให้หลักฐาน Failover ที่เกี่ยวข้อง\n- ข้อ A ไม่ถูกต้อง: ความจุเพิ่มไม่ได้ยืนยันว่าจะเข้าถึง Identity กับข้อมูลที่จำเป็นได้เมื่อเกิดการหยุดทำงานตามโจทย์\n- ข้อ C ไม่ถูกต้อง: ผู้ให้บริการต่างกันยืนยันการใช้หลายราย ไม่ได้ยืนยันว่าเป็นอิสระจาก Identity/ฐานข้อมูลที่หยุดทำงาน\n- ข้อ D ไม่ถูกต้อง: การทำงานปกติเมื่อส่วนที่พึ่งพายังพร้อมไม่แสดงการทำงานเมื่อส่วนนั้นล้มเหลว",
    "explanation_detail": {
      "correct": {
        "en": "The claim depends on operational dependencies, not provider count. Testing the stated outage with the necessary identity/data path supplies relevant failover evidence.",
        "th": "ข้ออ้างขึ้นกับความพึ่งพาด้านปฏิบัติการ ไม่ใช่จำนวนผู้ให้บริการ การทดสอบเหตุที่ระบุพร้อมเส้นทาง Identity/ข้อมูลที่จำเป็นให้หลักฐาน Failover ที่เกี่ยวข้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Additional capacity does not establish access to required identity and data during the stated outage.",
          "text_th": "ความจุเพิ่มไม่ได้ยืนยันว่าจะเข้าถึง Identity กับข้อมูลที่จำเป็นได้เมื่อเกิดการหยุดทำงานตามโจทย์"
        },
        {
          "letter": "C",
          "text_en": "Different providers confirm multi-provider use, not independence from the named identity/database outage.",
          "text_th": "ผู้ให้บริการต่างกันยืนยันการใช้หลายราย ไม่ได้ยืนยันว่าเป็นอิสระจาก Identity/ฐานข้อมูลที่หยุดทำงาน"
        },
        {
          "letter": "D",
          "text_en": "Normal operation with the dependency available does not demonstrate operation when that dependency fails.",
          "text_th": "การทำงานปกติเมื่อส่วนที่พึ่งพายังพร้อมไม่แสดงการทำงานเมื่อส่วนนั้นล้มเหลว"
        }
      ]
    }
  },
  {
    "id": 1152,
    "dom": 4,
    "question": "A Bluetooth accessory is no longer authorized but remains paired. Which response or conclusion BEST fits this situation?",
    "options": [
      "Remove obsolete pairing",
      "Disable discoverability only",
      "Increase radio power",
      "Rename accessory"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Remove the obsolete pairing and its stored keys to revoke the accessory's previously established trust.\nB. Incorrect: Disabling discoverability alone does not revoke an existing pairing.\nC. Incorrect: Increasing radio power does not revoke authorization.\nD. Incorrect: Renaming the accessory does not remove its pairing credentials.",
    "short_explanation_en": "Remove the obsolete pairing and its stored keys to revoke the accessory's previously established trust.",
    "question_th": "อุปกรณ์เสริม Bluetooth ไม่ได้รับอนุญาตให้ใช้งานแล้ว แต่ยังมีการจับคู่ค้างอยู่ ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ลบการจับคู่ที่ไม่ใช้งานแล้ว",
      "ปิดเฉพาะโหมดให้ค้นพบอุปกรณ์",
      "เพิ่มกำลังส่งวิทยุ",
      "เปลี่ยนชื่ออุปกรณ์เสริม"
    ],
    "explanation_th": "A. ถูก — ลบการจับคู่ที่หมดสิทธิ์เพื่อถอนความเชื่อถือและกุญแจที่บันทึกไว้สำหรับอุปกรณ์นั้น\nB. ผิด — การปิดโหมดให้ค้นพบไม่ได้ลบข้อมูลการจับคู่เดิม จึงไม่ถอนความเชื่อถือที่มีอยู่\nC. ผิด — กำลังส่งที่เพิ่มขึ้นไม่ถอนสิทธิ์ของอุปกรณ์\nD. ผิด — การเปลี่ยนชื่อไม่ได้ลบกุญแจหรือข้อมูลรับรองที่ใช้จับคู่",
    "explanation_detail": {
      "correct": {
        "en": "Remove the obsolete pairing and its stored keys to revoke the accessory's previously established trust.",
        "th": "ลบการจับคู่ที่หมดสิทธิ์เพื่อถอนความเชื่อถือและกุญแจที่บันทึกไว้สำหรับอุปกรณ์นั้น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Disabling discoverability alone does not revoke an existing pairing.",
          "text_th": "การปิดโหมดให้ค้นพบไม่ได้ลบข้อมูลการจับคู่เดิม จึงไม่ถอนความเชื่อถือที่มีอยู่"
        },
        {
          "letter": "C",
          "text_en": "Increasing radio power does not revoke authorization.",
          "text_th": "กำลังส่งที่เพิ่มขึ้นไม่ถอนสิทธิ์ของอุปกรณ์"
        },
        {
          "letter": "D",
          "text_en": "Renaming the accessory does not remove its pairing credentials.",
          "text_th": "การเปลี่ยนชื่อไม่ได้ลบกุญแจหรือข้อมูลรับรองที่ใช้จับคู่"
        }
      ],
      "exam_tip": {
        "en": "Discoverability and existing Bluetooth trust are different: revoke obsolete pairings explicitly.",
        "th": "การเปิดให้ค้นพบกับความเชื่อถือจากการจับคู่ Bluetooth เป็นคนละเรื่อง ต้องลบการจับคู่ที่หมดสิทธิ์โดยตรง"
      }
    }
  },
  {
    "id": 1153,
    "dom": 4,
    "question": "An SNMP deployment sends management data without encryption and the team needs confidentiality. Which response or conclusion BEST fits this situation?",
    "options": [
      "SNMPv2c",
      "NTP",
      "SNMPv3 authPriv",
      "Plain Syslog"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: SNMPv2c community strings do not provide encrypted management traffic.\nB. Incorrect: NTP provides time synchronization rather than encrypted SNMP management.\nC. Correct: SNMPv3 authPriv provides both message authentication and privacy through encryption.\nD. Incorrect: Plain Syslog does not provide encrypted SNMP management.",
    "short_explanation_en": "SNMPv3 authPriv provides both message authentication and privacy through encryption.",
    "question_th": "ระบบ SNMP ส่งข้อมูลจัดการโดยไม่เข้ารหัส และทีมต้องการรักษาความลับของข้อมูล ควรเลือกข้อใดจึงเหมาะสมที่สุด?",
    "options_th": [
      "SNMPv2c",
      "NTP",
      "SNMPv3 ระดับ authPriv",
      "Syslog แบบไม่เข้ารหัส"
    ],
    "explanation_th": "A. ผิด — Community string ของ SNMPv2c ไม่ได้เข้ารหัสทราฟฟิกจัดการ\nB. ผิด — NTP ใช้ซิงโครไนซ์เวลา ไม่ได้เพิ่มการเข้ารหัสให้ข้อมูลจัดการ SNMP\nC. ถูก — ระดับ authPriv ของ SNMPv3 ให้ทั้งการยืนยันแหล่งที่มาและความถูกต้องของข้อความและความเป็นส่วนตัวด้วยการเข้ารหัส\nD. ผิด — Syslog แบบไม่เข้ารหัสไม่ให้ความลับและไม่ใช่การจัดการ SNMP ที่เข้ารหัส",
    "explanation_detail": {
      "correct": {
        "en": "SNMPv3 authPriv provides both message authentication and privacy through encryption.",
        "th": "ระดับ authPriv ของ SNMPv3 ให้ทั้งการยืนยันแหล่งที่มาและความถูกต้องของข้อความและความเป็นส่วนตัวด้วยการเข้ารหัส"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SNMPv2c community strings do not provide encrypted management traffic.",
          "text_th": "Community string ของ SNMPv2c ไม่ได้เข้ารหัสทราฟฟิกจัดการ"
        },
        {
          "letter": "B",
          "text_en": "NTP provides time synchronization rather than encrypted SNMP management.",
          "text_th": "NTP ใช้ซิงโครไนซ์เวลา ไม่ได้เพิ่มการเข้ารหัสให้ข้อมูลจัดการ SNMP"
        },
        {
          "letter": "D",
          "text_en": "Plain Syslog does not provide encrypted SNMP management.",
          "text_th": "Syslog แบบไม่เข้ารหัสไม่ให้ความลับและไม่ใช่การจัดการ SNMP ที่เข้ารหัส"
        }
      ],
      "exam_tip": {
        "en": "SNMPv3 needs the authPriv security level for encryption; the version number alone is insufficient.",
        "th": "SNMPv3 ต้องใช้ระดับ authPriv จึงมีการเข้ารหัส การระบุเพียงเวอร์ชันยังไม่เพียงพอ"
      }
    }
  },
  {
    "id": 1207,
    "dom": 4,
    "question": "A dashboard tracks storage and compute consumption for usage reporting. Which response or conclusion BEST fits this situation?",
    "options": [
      "Broad network access",
      "Resource pooling",
      "Rapid elasticity",
      "Measured service"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Broad network access describes how clients connect rather than consumption reporting.; B. Incorrect — Resource pooling describes shared allocation rather than usage measurement.; C. Incorrect — Rapid elasticity describes changing capacity rather than reporting consumption.; D. Correct — Measured service monitors and reports resource consumption such as storage and compute usage.",
    "short_explanation_en": "Measured service monitors and reports resource consumption such as storage and compute usage.",
    "question_th": "แดชบอร์ดติดตามการใช้พื้นที่จัดเก็บและทรัพยากรประมวลผลเพื่อจัดทำรายงานการใช้งาน ข้อใดตรงกับลักษณะนี้มากที่สุด?",
    "options_th": [
      "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง (Broad network access)",
      "การรวมทรัพยากรเพื่อใช้ร่วมกัน (Resource pooling)",
      "การปรับขนาดอย่างยืดหยุ่นรวดเร็ว (Rapid elasticity)",
      "การวัดการใช้บริการ (Measured service)"
    ],
    "explanation_th": "A. ผิด — Broad network access อธิบายวิธีที่ไคลเอนต์เชื่อมต่อ ไม่ใช่การรายงานปริมาณการใช้งาน; B. ผิด — Resource pooling อธิบายการจัดสรรทรัพยากรร่วม ไม่ใช่การวัดการใช้งาน; C. ผิด — Rapid elasticity อธิบายการเปลี่ยนขนาดทรัพยากร ไม่ใช่การรายงานปริมาณการใช้; D. ถูก — Measured service ติดตามและรายงานการใช้ทรัพยากร เช่น พื้นที่จัดเก็บและทรัพยากรประมวลผล",
    "explanation_detail": {
      "correct": {
        "en": "Measured service monitors and reports resource consumption such as storage and compute usage.",
        "th": "Measured service ติดตามและรายงานการใช้ทรัพยากร เช่น พื้นที่จัดเก็บและทรัพยากรประมวลผล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Broad network access describes how clients connect rather than consumption reporting.",
          "text_th": "Broad network access อธิบายวิธีที่ไคลเอนต์เชื่อมต่อ ไม่ใช่การรายงานปริมาณการใช้งาน"
        },
        {
          "letter": "B",
          "text_en": "Resource pooling describes shared allocation rather than usage measurement.",
          "text_th": "Resource pooling อธิบายการจัดสรรทรัพยากรร่วม ไม่ใช่การวัดการใช้งาน"
        },
        {
          "letter": "C",
          "text_en": "Rapid elasticity describes changing capacity rather than reporting consumption.",
          "text_th": "Rapid elasticity อธิบายการเปลี่ยนขนาดทรัพยากร ไม่ใช่การรายงานปริมาณการใช้"
        }
      ],
      "exam_tip": {
        "en": "Measured service includes monitoring and reporting, not just billing.",
        "th": "Measured service ครอบคลุมการติดตามและรายงานการใช้ ไม่ได้จำกัดแค่การคิดค่าบริการ"
      }
    }
  },
  {
    "id": 681,
    "dom": 4,
    "question": "A managed workstation must continue using two approved Bluetooth peripherals. A third peripheral has been transferred outside the organization, but its pairing remains stored on the workstation. Which action MOST directly removes the obsolete device trust while preserving required use?",
    "options": [
      "Remove the transferred peripheral's stored pairing under the device-management procedure",
      "Change the workstation's display name while retaining all pairings",
      "Disable the Bluetooth radio throughout working hours",
      "Turn off discoverability but retain the transferred peripheral's pairing"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Removing the obsolete association withdraws that stored pairing relationship without disrupting the two approved peripherals still required. Option B is incorrect: A display-name change does not revoke the stored trust association with the transferred device. Option C is incorrect: This stops the two required peripherals as well and does not provide the targeted removal requested. Option D is incorrect: Discoverability concerns discovery; changing it does not itself remove an existing stored pairing.",
    "short_explanation_en": "Discovery settings and removal of an existing Bluetooth pairing address different exposure conditions.",
    "question_th": "เครื่องทำงานที่บริหารจัดการยังต้องใช้ Bluetooth Peripheral ที่อนุมัติสองเครื่อง ส่วนเครื่องที่สามถูกส่งต่อออกนอกองค์กรแล้วแต่ยังเก็บการจับคู่ไว้บนเครื่องทำงาน การกระทำใดถอนความเชื่อถือของอุปกรณ์ที่หมดความจำเป็นได้ตรงที่สุดโดยคงการใช้งานที่ต้องมี?",
    "options_th": [
      "ลบการจับคู่ที่เก็บไว้ของ Peripheral ที่ส่งต่อ ตามขั้นตอนจัดการอุปกรณ์",
      "เปลี่ยนชื่อที่แสดงของเครื่องทำงานโดยคงการจับคู่ทั้งหมด",
      "ปิดวิทยุ Bluetooth ตลอดเวลาทำงาน",
      "ปิดการเปิดให้ค้นพบแต่เก็บการจับคู่ของ Peripheral ที่ส่งต่อไว้"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การถอน Association ที่หมดความจำเป็นยกเลิกความสัมพันธ์การจับคู่ที่เก็บไว้ โดยไม่กระทบ Peripheral อีกสองเครื่องที่ยังจำเป็น\n- ข้อ B ไม่ถูกต้อง: การเปลี่ยนชื่อที่แสดงไม่ได้ถอนความสัมพันธ์ความเชื่อถือที่เก็บไว้กับอุปกรณ์ที่ส่งต่อ\n- ข้อ C ไม่ถูกต้อง: วิธีนี้หยุด Peripheral ที่จำเป็นอีกสองเครื่องด้วย และไม่ได้ถอนเฉพาะความสัมพันธ์ตามที่ต้องการ\n- ข้อ D ไม่ถูกต้อง: Discoverability เกี่ยวกับการค้นพบ การเปลี่ยนค่านี้ไม่ได้ลบการจับคู่ที่เก็บอยู่",
    "explanation_detail": {
      "correct": {
        "en": "Removing the obsolete association withdraws that stored pairing relationship without disrupting the two approved peripherals still required.",
        "th": "การถอน Association ที่หมดความจำเป็นยกเลิกความสัมพันธ์การจับคู่ที่เก็บไว้ โดยไม่กระทบ Peripheral อีกสองเครื่องที่ยังจำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A display-name change does not revoke the stored trust association with the transferred device.",
          "text_th": "การเปลี่ยนชื่อที่แสดงไม่ได้ถอนความสัมพันธ์ความเชื่อถือที่เก็บไว้กับอุปกรณ์ที่ส่งต่อ"
        },
        {
          "letter": "C",
          "text_en": "This stops the two required peripherals as well and does not provide the targeted removal requested.",
          "text_th": "วิธีนี้หยุด Peripheral ที่จำเป็นอีกสองเครื่องด้วย และไม่ได้ถอนเฉพาะความสัมพันธ์ตามที่ต้องการ"
        },
        {
          "letter": "D",
          "text_en": "Discoverability concerns discovery; changing it does not itself remove an existing stored pairing.",
          "text_th": "Discoverability เกี่ยวกับการค้นพบ การเปลี่ยนค่านี้ไม่ได้ลบการจับคู่ที่เก็บอยู่"
        }
      ]
    }
  },
  {
    "id": 1262,
    "dom": 4,
    "question": "A cloud provider manages a PaaS runtime. The customer inadvertently configures the application to let websites from any origin read API responses intended only for approved websites. What is the best response?",
    "question_th": "ผู้ให้บริการคลาวด์ดูแลรันไทม์ PaaS แต่ลูกค้าตั้งค่าแอปพลิเคชันโดยไม่ตั้งใจให้เว็บไซต์จากทุก origin อ่านผลตอบกลับ API ที่ควรจำกัดเฉพาะเว็บไซต์ที่อนุมัติได้ ควรดำเนินการอย่างไร?",
    "options": [
      "Review and restrict the customer-controlled application configuration",
      "Assume the managed runtime validates all application access",
      "Switch to IaaS without changing configuration",
      "Request a physical network upgrade"
    ],
    "options_th": [
      "ทบทวนและจำกัดการตั้งค่าแอปพลิเคชันส่วนที่ลูกค้าควบคุม",
      "ถือว่ารันไทม์ที่ผู้ให้บริการดูแลตรวจสิทธิ์แอปพลิเคชันทั้งหมดแล้ว",
      "เปลี่ยนเป็น IaaS โดยไม่แก้การตั้งค่า",
      "ขอให้อัปเกรดเครือข่ายกายภาพ"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The customer should correct the overly broad application-controlled origin policy and verify separate authentication and authorization. A managed PaaS runtime does not determine the intended sharing policy for every customer application.\nB. Incorrect: Operating and patching the runtime does not automatically correct customer-written application policy. The provider cannot infer which external websites the business intends to allow.\nC. Incorrect: Moving to IaaS while preserving the configuration preserves the overly broad origin policy and adds customer infrastructure management duties.\nD. Incorrect: A physical network upgrade changes infrastructure capacity or performance. It does not narrow the application's browser-origin policy.",
    "short_explanation_en": "The customer should correct the overly broad application-controlled origin policy and verify separate authentication and authorization. A managed PaaS runtime does not determine the intended sharing policy for every customer application.",
    "explanation_th": "A. ถูก: ลูกค้าควรแก้นโยบาย origin ที่แอปพลิเคชันควบคุมและเปิดกว้างเกินไป พร้อมตรวจการพิสูจน์ตัวตนและอนุญาตสิทธิ์แยกต่างหาก รันไทม์ PaaS ที่มีผู้ดูแลไม่ได้รู้เจตนาการแบ่งปันข้อมูลของแอปพลิเคชันลูกค้าทุกตัว\nB. ผิด: การดำเนินงานและแพตช์รันไทม์ไม่ได้แก้นโยบายแอปพลิเคชันที่ลูกค้ากำหนดโดยอัตโนมัติ ผู้ให้บริการไม่อาจอนุมานได้ว่าธุรกิจตั้งใจอนุญาตเว็บไซต์ภายนอกใด\nC. ผิด: การย้ายไป IaaS โดยคงการตั้งค่าเดิมยังคงนโยบาย origin ที่กว้างเกินไป พร้อมเพิ่มหน้าที่จัดการโครงสร้างพื้นฐานให้ลูกค้า\nD. ผิด: การอัปเกรดเครือข่ายกายภาพเปลี่ยนความจุหรือประสิทธิภาพโครงสร้างพื้นฐาน ไม่ได้จำกัดนโยบาย origin ของเบราว์เซอร์ที่แอปพลิเคชันกำหนด",
    "explanation_detail": {
      "correct": {
        "en": "The customer should correct the overly broad application-controlled origin policy and verify separate authentication and authorization. A managed PaaS runtime does not determine the intended sharing policy for every customer application.",
        "th": "ลูกค้าควรแก้นโยบาย origin ที่แอปพลิเคชันควบคุมและเปิดกว้างเกินไป พร้อมตรวจการพิสูจน์ตัวตนและอนุญาตสิทธิ์แยกต่างหาก รันไทม์ PaaS ที่มีผู้ดูแลไม่ได้รู้เจตนาการแบ่งปันข้อมูลของแอปพลิเคชันลูกค้าทุกตัว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Operating and patching the runtime does not automatically correct customer-written application policy. The provider cannot infer which external websites the business intends to allow.",
          "text_th": "การดำเนินงานและแพตช์รันไทม์ไม่ได้แก้นโยบายแอปพลิเคชันที่ลูกค้ากำหนดโดยอัตโนมัติ ผู้ให้บริการไม่อาจอนุมานได้ว่าธุรกิจตั้งใจอนุญาตเว็บไซต์ภายนอกใด"
        },
        {
          "letter": "C",
          "text_en": "Moving to IaaS while preserving the configuration preserves the overly broad origin policy and adds customer infrastructure management duties.",
          "text_th": "การย้ายไป IaaS โดยคงการตั้งค่าเดิมยังคงนโยบาย origin ที่กว้างเกินไป พร้อมเพิ่มหน้าที่จัดการโครงสร้างพื้นฐานให้ลูกค้า"
        },
        {
          "letter": "D",
          "text_en": "A physical network upgrade changes infrastructure capacity or performance. It does not narrow the application's browser-origin policy.",
          "text_th": "การอัปเกรดเครือข่ายกายภาพเปลี่ยนความจุหรือประสิทธิภาพโครงสร้างพื้นฐาน ไม่ได้จำกัดนโยบาย origin ของเบราว์เซอร์ที่แอปพลิเคชันกำหนด"
        }
      ],
      "exam_tip": {
        "en": "CORS governs browser cross-origin response sharing; it is not user authentication and does not stop non-browser clients from sending requests.",
        "th": "CORS ควบคุมการแบ่งปันผลตอบกลับข้าม origin ในเบราว์เซอร์ ไม่ใช่การพิสูจน์ตัวตนผู้ใช้ และไม่ได้ห้ามไคลเอนต์ที่ไม่ใช่เบราว์เซอร์ส่งคำขอ"
      }
    }
  },
  {
    "id": 1202,
    "dom": 4,
    "question": "Two public providers host separate applications with no portability integration. Which response or conclusion BEST fits this situation?",
    "options": [
      "Community cloud",
      "Private cloud",
      "Always hybrid",
      "Multi-cloud, not necessarily hybrid"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Using two public providers does not establish a restricted community cloud.; B. Incorrect — Public-provider use does not establish exclusive private-cloud infrastructure.; C. Incorrect — Multiple providers alone do not establish a hybrid composition with portability integration.; D. Correct — This is multi-cloud use; distinct providers without the stated integration are not necessarily hybrid cloud.",
    "short_explanation_en": "This is multi-cloud use; distinct providers without the stated integration are not necessarily hybrid cloud.",
    "question_th": "องค์กรใช้ผู้ให้บริการคลาวด์สาธารณะสองรายโฮสต์แอปพลิเคชันแยกกัน โดยไม่มีการเชื่อมประสานให้ย้ายข้อมูลหรือแอปพลิเคชันระหว่างกันได้ ข้อใดเป็นข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "คลาวด์ชุมชน (Community cloud)",
      "คลาวด์ส่วนตัว (Private cloud)",
      "เป็น Hybrid cloud เสมอ",
      "เป็น Multi-cloud แต่อาจไม่ใช่ Hybrid cloud"
    ],
    "explanation_th": "A. ผิด — การใช้คลาวด์สาธารณะสองรายไม่ได้แสดงว่าเป็นคลาวด์ที่สงวนให้ชุมชนเฉพาะ; B. ผิด — การใช้บริการสาธารณะไม่ได้แสดงว่าโครงสร้างคลาวด์ถูกสงวนให้ใช้งานโดยองค์กรเดียว; C. ผิด — การมีผู้ให้บริการหลายรายเพียงอย่างเดียวไม่ได้พิสูจน์ว่ามีการเชื่อมประสานเพื่อให้ย้ายข้อมูลหรือแอปพลิเคชันระหว่างคลาวด์ตามลักษณะ Hybrid; D. ถูก — สถานการณ์นี้เป็นการใช้หลายคลาวด์ แต่การไม่มีการเชื่อมประสานดังกล่าวยังไม่เพียงพอให้สรุปว่าเป็น Hybrid cloud",
    "explanation_detail": {
      "correct": {
        "en": "This is multi-cloud use; distinct providers without the stated integration are not necessarily hybrid cloud.",
        "th": "สถานการณ์นี้เป็นการใช้หลายคลาวด์ แต่การไม่มีการเชื่อมประสานดังกล่าวยังไม่เพียงพอให้สรุปว่าเป็น Hybrid cloud"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Using two public providers does not establish a restricted community cloud.",
          "text_th": "การใช้คลาวด์สาธารณะสองรายไม่ได้แสดงว่าเป็นคลาวด์ที่สงวนให้ชุมชนเฉพาะ"
        },
        {
          "letter": "B",
          "text_en": "Public-provider use does not establish exclusive private-cloud infrastructure.",
          "text_th": "การใช้บริการสาธารณะไม่ได้แสดงว่าโครงสร้างคลาวด์ถูกสงวนให้ใช้งานโดยองค์กรเดียว"
        },
        {
          "letter": "C",
          "text_en": "Multiple providers alone do not establish a hybrid composition with portability integration.",
          "text_th": "การมีผู้ให้บริการหลายรายเพียงอย่างเดียวไม่ได้พิสูจน์ว่ามีการเชื่อมประสานเพื่อให้ย้ายข้อมูลหรือแอปพลิเคชันระหว่างคลาวด์ตามลักษณะ Hybrid"
        }
      ],
      "exam_tip": {
        "en": "Provider count alone does not establish a NIST hybrid-cloud composition.",
        "th": "จำนวนผู้ให้บริการเพียงอย่างเดียวไม่ได้ยืนยันว่าเป็น Hybrid cloud ตามนิยาม NIST"
      }
    }
  },
  {
    "id": 1217,
    "dom": 4,
    "question": "A controller has a vulnerability but restarting now risks physical safety. What is the best immediate response?",
    "options": [
      "Restrict exposure and plan safe remediation",
      "Restart immediately",
      "Wait without controls",
      "Close the finding"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Reduce exposure with compensating restrictions and plan remediation that preserves physical safety.; B. Incorrect — An immediate restart may create the physical safety risk stated in the scenario.; C. Incorrect — Waiting without controls leaves avoidable exposure.; D. Incorrect — Closing the finding does not remove the vulnerability.",
    "short_explanation_en": "Reduce exposure with compensating restrictions and plan remediation that preserves physical safety.",
    "question_th": "อุปกรณ์ควบคุมมีช่องโหว่ แต่การรีสตาร์ตตอนนี้เสี่ยงต่อความปลอดภัยทางกายภาพ ควรตอบสนองทันทีอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "จำกัดการเปิดรับความเสี่ยงและวางแผนแก้ไขอย่างปลอดภัย",
      "รีสตาร์ตทันที",
      "รอโดยไม่มีมาตรการควบคุม",
      "ปิดประเด็นช่องโหว่"
    ],
    "explanation_th": "A. ถูก — ควรใช้ข้อจำกัดเป็นมาตรการชดเชยเพื่อลดการเปิดรับความเสี่ยง และวางแผนแก้ไขโดยรักษาความปลอดภัยทางกายภาพ; B. ผิด — การรีสตาร์ตทันทีอาจก่ออันตรายทางกายภาพตามเงื่อนไขที่โจทย์ระบุ; C. ผิด — การรอโดยไม่มีมาตรการควบคุมปล่อยให้มีการเปิดรับความเสี่ยงที่ลดลงได้; D. ผิด — การปิดประเด็นไม่ได้ทำให้ช่องโหว่หายไป",
    "explanation_detail": {
      "correct": {
        "en": "Reduce exposure with compensating restrictions and plan remediation that preserves physical safety.",
        "th": "ควรใช้ข้อจำกัดเป็นมาตรการชดเชยเพื่อลดการเปิดรับความเสี่ยง และวางแผนแก้ไขโดยรักษาความปลอดภัยทางกายภาพ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An immediate restart may create the physical safety risk stated in the scenario.",
          "text_th": "การรีสตาร์ตทันทีอาจก่ออันตรายทางกายภาพตามเงื่อนไขที่โจทย์ระบุ"
        },
        {
          "letter": "C",
          "text_en": "Waiting without controls leaves avoidable exposure.",
          "text_th": "การรอโดยไม่มีมาตรการควบคุมปล่อยให้มีการเปิดรับความเสี่ยงที่ลดลงได้"
        },
        {
          "letter": "D",
          "text_en": "Closing the finding does not remove the vulnerability.",
          "text_th": "การปิดประเด็นไม่ได้ทำให้ช่องโหว่หายไป"
        }
      ],
      "exam_tip": {
        "en": "In OT, coordinate remediation with safety and operational constraints while reducing exposure.",
        "th": "ในระบบ OT ให้ประสานการแก้ไขกับข้อจำกัดด้านความปลอดภัยและการปฏิบัติงาน พร้อมลดการเปิดรับความเสี่ยง"
      }
    }
  },
  {
    "id": 1077,
    "dom": 4,
    "question": "An application receives the expected IP address from an authenticated DNS response for a service name. Its subsequent connection to that address times out. What does this evidence establish?",
    "options": [
      "The DNS lookup failed because the connection timed out",
      "Name resolution succeeded, but service connectivity has not been demonstrated",
      "The service is reachable because its name resolved correctly",
      "The destination must be running an incorrect application protocol"
    ],
    "correct_idx": 1,
    "explanation": "Obtaining the expected address completes the stated name lookup. Connection failure still needs separate reachability/service investigation.\n\nA: The evidence explicitly records successful resolution before the connection attempt.\nC: A valid address answer does not demonstrate a successful connection.\nD: A timeout alone does not determine the destination's protocol or exact cause.",
    "short_explanation_en": "Obtaining the expected address completes the stated name lookup. Connection failure still needs separate reachability/service investigation.",
    "question_th": "แอปพลิเคชันได้รับที่อยู่ IP ที่คาดไว้จากคำตอบ DNS ที่ตรวจสอบแหล่งที่มาได้สำหรับชื่อบริการ จากนั้นการเชื่อมต่อไปยังที่อยู่นั้นหมดเวลา หลักฐานนี้ยืนยันอะไร?",
    "options_th": [
      "การค้นหา DNS ล้มเหลวเพราะการเชื่อมต่อหมดเวลา",
      "การแปลงชื่อสำเร็จ แต่ยังไม่ได้แสดงว่าติดต่อบริการได้",
      "เข้าถึงบริการได้เพราะชื่อแปลงเป็นที่อยู่ถูกต้อง",
      "ปลายทางต้องใช้โปรโตคอลแอปพลิเคชันผิดชนิด"
    ],
    "explanation_th": "ได้รับที่อยู่ที่คาดไว้จึงเสร็จการค้นหาชื่อตามโจทย์ ส่วนการเชื่อมต่อล้มเหลวยังต้องตรวจการเข้าถึงหรือบริการแยกต่างหาก\n\nA: หลักฐานระบุชัดว่าการแปลงชื่อสำเร็จก่อนพยายามเชื่อมต่อ\nC: คำตอบที่อยู่ถูกต้องไม่ได้แสดงว่าการเชื่อมต่อสำเร็จ\nD: การหมดเวลาเพียงอย่างเดียวไม่ได้ระบุโปรโตคอลของปลายทางหรือสาเหตุแน่นอน",
    "explanation_detail": {
      "correct": {
        "en": "Obtaining the expected address completes the stated name lookup. Connection failure still needs separate reachability/service investigation.",
        "th": "ได้รับที่อยู่ที่คาดไว้จึงเสร็จการค้นหาชื่อตามโจทย์ ส่วนการเชื่อมต่อล้มเหลวยังต้องตรวจการเข้าถึงหรือบริการแยกต่างหาก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The evidence explicitly records successful resolution before the connection attempt.",
          "text_th": "หลักฐานระบุชัดว่าการแปลงชื่อสำเร็จก่อนพยายามเชื่อมต่อ"
        },
        {
          "letter": "C",
          "text_en": "A valid address answer does not demonstrate a successful connection.",
          "text_th": "คำตอบที่อยู่ถูกต้องไม่ได้แสดงว่าการเชื่อมต่อสำเร็จ"
        },
        {
          "letter": "D",
          "text_en": "A timeout alone does not determine the destination's protocol or exact cause.",
          "text_th": "การหมดเวลาเพียงอย่างเดียวไม่ได้ระบุโปรโตคอลของปลายทางหรือสาเหตุแน่นอน"
        }
      ]
    }
  },
  {
    "id": 1257,
    "dom": 4,
    "question": "An AI-based network detector flags a large transfer during an approved backup. What is the best response before declaring an incident?",
    "question_th": "ระบบตรวจจับบนเครือข่ายที่ใช้ AI แจ้งเตือนการถ่ายโอนข้อมูลขนาดใหญ่ระหว่างการสำรองข้อมูลที่อนุมัติไว้แล้ว ควรทำสิ่งใดก่อนประกาศว่าเป็นเหตุการณ์ความปลอดภัย?",
    "options": [
      "Check the alert against approved activity and other evidence",
      "Disable all anomaly detection",
      "Ignore every future backup alert",
      "Declare a breach from the alert alone"
    ],
    "options_th": [
      "ตรวจเทียบการแจ้งเตือนกับกิจกรรมที่อนุมัติและหลักฐานอื่น",
      "ปิดระบบตรวจจับความผิดปกติทั้งหมด",
      "ละเลยการแจ้งเตือนการสำรองข้อมูลทุกครั้งในอนาคต",
      "ประกาศว่าข้อมูลรั่วไหลจากการแจ้งเตือนเพียงอย่างเดียว"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Correlate the transfer's time, endpoints, account and volume with the approved backup and other evidence. A large transfer may be normal, but a coincident backup window does not by itself rule out misuse.\nB. Incorrect: Disabling all anomaly detection removes coverage for unrelated suspicious activity. Investigating and tuning the specific pattern is more proportionate.\nC. Incorrect: Ignoring all future backup alerts can hide exfiltration disguised as backups or abuse of a backup account. Any tuning should remain scoped and reviewed.\nD. Incorrect: An anomaly alert is an indicator needing validation, not conclusive evidence of a breach. Declaring one without context can misclassify legitimate operations.",
    "short_explanation_en": "Correlate the transfer's time, endpoints, account and volume with the approved backup and other evidence. A large transfer may be normal, but a coincident backup window does not by itself rule out misuse.",
    "explanation_th": "A. ถูก: เทียบเวลา ต้นทางปลายทาง บัญชี และปริมาณข้อมูลกับงานสำรองที่อนุมัติและหลักฐานอื่น การถ่ายโอนขนาดใหญ่อาจเป็นเรื่องปกติ แต่การเกิดในช่วงสำรองข้อมูลเพียงอย่างเดียวก็ไม่ได้ตัดความเป็นไปได้ของการใช้ในทางมิชอบ\nB. ผิด: การปิดตรวจความผิดปกติทั้งหมดทำให้สูญเสียการตรวจจับกิจกรรมน่าสงสัยอื่น ควรสืบตรวจและปรับแต่งรูปแบบเฉพาะอย่างได้สัดส่วน\nC. ผิด: การละเลยการแจ้งเตือนสำรองข้อมูลในอนาคตทั้งหมดอาจซ่อนการขโมยข้อมูลที่ปลอมเป็นงานสำรองหรือการใช้บัญชีสำรองในทางมิชอบ การปรับแต่งควรจำกัดขอบเขตและมีการทบทวน\nD. ผิด: การแจ้งเตือนความผิดปกติเป็นสิ่งบ่งชี้ที่ต้องตรวจสอบ ไม่ใช่หลักฐานยืนยันการรั่วไหล การประกาศโดยไม่ดูบริบทอาจจัดกิจกรรมปกติเป็นเหตุผิดประเภท",
    "explanation_detail": {
      "correct": {
        "en": "Correlate the transfer's time, endpoints, account and volume with the approved backup and other evidence. A large transfer may be normal, but a coincident backup window does not by itself rule out misuse.",
        "th": "เทียบเวลา ต้นทางปลายทาง บัญชี และปริมาณข้อมูลกับงานสำรองที่อนุมัติและหลักฐานอื่น การถ่ายโอนขนาดใหญ่อาจเป็นเรื่องปกติ แต่การเกิดในช่วงสำรองข้อมูลเพียงอย่างเดียวก็ไม่ได้ตัดความเป็นไปได้ของการใช้ในทางมิชอบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Disabling all anomaly detection removes coverage for unrelated suspicious activity. Investigating and tuning the specific pattern is more proportionate.",
          "text_th": "การปิดตรวจความผิดปกติทั้งหมดทำให้สูญเสียการตรวจจับกิจกรรมน่าสงสัยอื่น ควรสืบตรวจและปรับแต่งรูปแบบเฉพาะอย่างได้สัดส่วน"
        },
        {
          "letter": "C",
          "text_en": "Ignoring all future backup alerts can hide exfiltration disguised as backups or abuse of a backup account. Any tuning should remain scoped and reviewed.",
          "text_th": "การละเลยการแจ้งเตือนสำรองข้อมูลในอนาคตทั้งหมดอาจซ่อนการขโมยข้อมูลที่ปลอมเป็นงานสำรองหรือการใช้บัญชีสำรองในทางมิชอบ การปรับแต่งควรจำกัดขอบเขตและมีการทบทวน"
        },
        {
          "letter": "D",
          "text_en": "An anomaly alert is an indicator needing validation, not conclusive evidence of a breach. Declaring one without context can misclassify legitimate operations.",
          "text_th": "การแจ้งเตือนความผิดปกติเป็นสิ่งบ่งชี้ที่ต้องตรวจสอบ ไม่ใช่หลักฐานยืนยันการรั่วไหล การประกาศโดยไม่ดูบริบทอาจจัดกิจกรรมปกติเป็นเหตุผิดประเภท"
        }
      ],
      "exam_tip": {
        "en": "Treat detector output as evidence to investigate. Correlation separates a false positive from an attack using an apparently legitimate workflow.",
        "th": "ใช้ผลของระบบตรวจจับเป็นหลักฐานสำหรับสืบตรวจ การเชื่อมโยงข้อมูลช่วยแยกการแจ้งเตือนผิดออกจากการโจมตีที่ใช้กระบวนงานดูเหมือนถูกต้อง"
      }
    }
  },
  {
    "id": 1190,
    "dom": 4,
    "question": "Two departments need separate broadcast domains while using the same physical switch. Which response or conclusion BEST fits this situation?",
    "options": [
      "TLS",
      "DNS aliases",
      "Separate VLANs",
      "PAT"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — TLS protects sessions rather than separates Layer 2 broadcast domains.; B. Incorrect — DNS aliases name systems rather than create broadcast boundaries.; C. Correct — Separate VLANs create distinct Layer 2 broadcast domains on shared physical switching infrastructure.; D. Incorrect — PAT translates addresses and ports rather than separates switch broadcast domains.",
    "short_explanation_en": "Separate VLANs create distinct Layer 2 broadcast domains on shared physical switching infrastructure.",
    "question_th": "สองแผนกต้องการบรอดแคสต์โดเมนแยกกันโดยใช้สวิตช์กายภาพตัวเดียวกัน ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "TLS",
      "ชื่อแฝง DNS",
      "แยก VLAN",
      "PAT"
    ],
    "explanation_th": "A. ผิด — TLS ป้องกันการสื่อสารเป็นเซสชัน ไม่ได้แยกบรอดแคสต์โดเมนในชั้นที่ 2; B. ผิด — ชื่อแฝง DNS ใช้ตั้งชื่อระบบ ไม่ได้สร้างขอบเขตบรอดแคสต์; C. ถูก — VLAN แยกบรอดแคสต์โดเมนในชั้นที่ 2 บนโครงสร้างสวิตช์กายภาพที่ใช้ร่วมกันได้; D. ผิด — PAT แปลงที่อยู่และพอร์ต ไม่ได้แยกบรอดแคสต์โดเมนของสวิตช์",
    "explanation_detail": {
      "correct": {
        "en": "Separate VLANs create distinct Layer 2 broadcast domains on shared physical switching infrastructure.",
        "th": "VLAN แยกบรอดแคสต์โดเมนในชั้นที่ 2 บนโครงสร้างสวิตช์กายภาพที่ใช้ร่วมกันได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "TLS protects sessions rather than separates Layer 2 broadcast domains.",
          "text_th": "TLS ป้องกันการสื่อสารเป็นเซสชัน ไม่ได้แยกบรอดแคสต์โดเมนในชั้นที่ 2"
        },
        {
          "letter": "B",
          "text_en": "DNS aliases name systems rather than create broadcast boundaries.",
          "text_th": "ชื่อแฝง DNS ใช้ตั้งชื่อระบบ ไม่ได้สร้างขอบเขตบรอดแคสต์"
        },
        {
          "letter": "D",
          "text_en": "PAT translates addresses and ports rather than separates switch broadcast domains.",
          "text_th": "PAT แปลงที่อยู่และพอร์ต ไม่ได้แยกบรอดแคสต์โดเมนของสวิตช์"
        }
      ],
      "exam_tip": {
        "en": "A VLAN creates a Layer 2 boundary; inter-VLAN access still needs policy.",
        "th": "VLAN สร้างขอบเขตในชั้นที่ 2 และยังต้องกำหนดนโยบายการเข้าถึงระหว่าง VLAN"
      }
    }
  },
  {
    "id": 1226,
    "dom": 4,
    "question": "A switch delivers frames inside a LAN, but traffic to another subnet fails. Which function should be checked?",
    "options": [
      "IP routing",
      "MAC learning",
      "Data encoding",
      "Session management"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Communication between IP subnets requires routing. Check the host gateway, routes and router or Layer 3 switch forwarding before assuming local switching is faulty.\nB. Incorrect: MAC learning maps addresses to switch ports within a VLAN. Successful local delivery suggests checking the separate routing function for the cross-subnet failure.\nC. Incorrect: Data encoding represents bits on a physical medium. A general encoding failure would also affect local communication and does not specifically explain the subnet boundary.\nD. Incorrect: Session management handles application communication state; it does not choose the network path needed to reach another IP subnet.",
    "short_explanation_en": "Communication between IP subnets requires routing. Check the host gateway, routes and router or Layer 3 switch forwarding before assuming local switching is faulty.",
    "question_th": "สวิตช์ส่งต่อเฟรมภายใน LAN ได้ แต่การรับส่งข้อมูลไปยังเครือข่ายย่อยอื่นล้มเหลว ควรตรวจสอบการทำงานใด?",
    "options_th": [
      "การกำหนดเส้นทาง IP",
      "การเรียนรู้ที่อยู่ MAC",
      "การเข้ารหัสสัญญาณข้อมูล",
      "การจัดการเซสชัน"
    ],
    "explanation_th": "A. ถูก: การสื่อสารข้ามเครือข่ายย่อย IP ต้องอาศัยการกำหนดเส้นทาง จึงควรตรวจสอบเกตเวย์ของโฮสต์ ตารางเส้นทาง และการส่งต่อของเราเตอร์หรือสวิตช์เลเยอร์ 3 ก่อนสรุปว่าการสวิตช์ภายในเสีย\nB. ผิด: การเรียนรู้ MAC จับคู่ที่อยู่กับพอร์ตสวิตช์ภายใน VLAN เมื่อการส่งภายในสำเร็จ แต่ข้ามเครือข่ายย่อยไม่ได้ ควรตรวจการกำหนดเส้นทางซึ่งเป็นอีกหน้าที่หนึ่ง\nC. ผิด: การเข้ารหัสสัญญาณข้อมูลใช้แทนบิตบนสื่อกายภาพ หากมีปัญหาทั่วไปในส่วนนี้ การสื่อสารภายในก็มักได้รับผลด้วย จึงไม่ตรงกับปัญหาที่เกิดเฉพาะเมื่อข้ามเครือข่ายย่อย\nD. ผิด: การจัดการเซสชันดูแลสถานะการสื่อสารของแอปพลิเคชัน ไม่ได้เลือกเส้นทางเครือข่ายที่ใช้ไปยังเครือข่ายย่อย IP อื่น",
    "explanation_detail": {
      "correct": {
        "en": "Communication between IP subnets requires routing. Check the host gateway, routes and router or Layer 3 switch forwarding before assuming local switching is faulty.",
        "th": "การสื่อสารข้ามเครือข่ายย่อย IP ต้องอาศัยการกำหนดเส้นทาง จึงควรตรวจสอบเกตเวย์ของโฮสต์ ตารางเส้นทาง และการส่งต่อของเราเตอร์หรือสวิตช์เลเยอร์ 3 ก่อนสรุปว่าการสวิตช์ภายในเสีย"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "MAC learning maps addresses to switch ports within a VLAN. Successful local delivery suggests checking the separate routing function for the cross-subnet failure.",
          "text_th": "การเรียนรู้ MAC จับคู่ที่อยู่กับพอร์ตสวิตช์ภายใน VLAN เมื่อการส่งภายในสำเร็จ แต่ข้ามเครือข่ายย่อยไม่ได้ ควรตรวจการกำหนดเส้นทางซึ่งเป็นอีกหน้าที่หนึ่ง"
        },
        {
          "letter": "C",
          "text_en": "Data encoding represents bits on a physical medium. A general encoding failure would also affect local communication and does not specifically explain the subnet boundary.",
          "text_th": "การเข้ารหัสสัญญาณข้อมูลใช้แทนบิตบนสื่อกายภาพ หากมีปัญหาทั่วไปในส่วนนี้ การสื่อสารภายในก็มักได้รับผลด้วย จึงไม่ตรงกับปัญหาที่เกิดเฉพาะเมื่อข้ามเครือข่ายย่อย"
        },
        {
          "letter": "D",
          "text_en": "Session management handles application communication state; it does not choose the network path needed to reach another IP subnet.",
          "text_th": "การจัดการเซสชันดูแลสถานะการสื่อสารของแอปพลิเคชัน ไม่ได้เลือกเส้นทางเครือข่ายที่ใช้ไปยังเครือข่ายย่อย IP อื่น"
        }
      ],
      "exam_tip": {
        "en": "Local frame delivery uses MAC addresses; delivery between subnets depends on IP routes.",
        "th": "การส่งเฟรมภายในอาศัยที่อยู่ MAC ส่วนการส่งข้ามเครือข่ายย่อยอาศัยเส้นทาง IP"
      }
    }
  },
  {
    "id": 1238,
    "dom": 4,
    "question": "An IPsec tunnel encrypts traffic between two office gateways. A device on the destination LAN captures readable application data. What is the best conclusion?",
    "question_th": "อุโมงค์ IPsec เข้ารหัสข้อมูลระหว่างเกตเวย์สำนักงานสองแห่ง แต่อุปกรณ์บน LAN ปลายทางจับข้อมูลแอปพลิเคชันแล้วอ่านได้ ควรสรุปอย่างไร?",
    "options": [
      "Treat all LAN traffic as encrypted",
      "Use application-level encryption if end-to-end confidentiality is required",
      "Increase IPsec key length only",
      "Switch to a different private IP range"
    ],
    "options_th": [
      "ถือว่าข้อมูลทั้งหมดบน LAN ถูกเข้ารหัสอยู่แล้ว",
      "ใช้การเข้ารหัสในระดับแอปพลิเคชัน หากต้องรักษาความลับจากต้นทางถึงปลายทาง",
      "เพิ่มความยาวกุญแจ IPsec เพียงอย่างเดียว",
      "เปลี่ยนไปใช้ช่วงที่อยู่ IP ส่วนตัวอื่น"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Gateway-to-gateway IPsec does not automatically protect the LAN segments outside the tunnel endpoints. Assuming those segments are encrypted ignores where decryption occurs.\nB. Correct: The destination gateway decrypts the IPsec tunnel before forwarding onto its LAN. Application encryption such as TLS between the application endpoints can maintain confidentiality across those LAN segments as well.\nC. Incorrect: A longer IPsec key strengthens protection within the tunnel but does not extend the tunnel beyond its gateways or encrypt the LAN-side plaintext.\nD. Incorrect: Changing the private IP range changes addressing, not where encryption terminates. An observer on the same plaintext segment can still read the data.",
    "short_explanation_en": "The destination gateway decrypts the IPsec tunnel before forwarding onto its LAN. Application encryption such as TLS between the application endpoints can maintain confidentiality across those LAN segments as well.",
    "explanation_th": "A. ผิด: IPsec ระหว่างเกตเวย์ไม่ได้ปกป้องส่วน LAN ที่อยู่นอกปลายอุโมงค์โดยอัตโนมัติ การถือว่าทั้ง LAN เข้ารหัสแล้วเป็นการมองข้ามจุดที่มีการถอดรหัส\nB. ถูก: เกตเวย์ปลายทางถอดรหัสอุโมงค์ IPsec ก่อนส่งข้อมูลต่อใน LAN การเข้ารหัสแอปพลิเคชัน เช่น TLS ระหว่างปลายทางของแอปพลิเคชัน ช่วยคงความลับตลอดส่วน LAN เหล่านั้นด้วย\nC. ผิด: กุญแจ IPsec ที่ยาวขึ้นเพิ่มความแข็งแรงภายในอุโมงค์ แต่ไม่ได้ขยายปลายอุโมงค์พ้นเกตเวย์หรือเข้ารหัสข้อความชัดบนฝั่ง LAN\nD. ผิด: การเปลี่ยนช่วง IP ส่วนตัวเปลี่ยนเพียงที่อยู่ ไม่ได้เปลี่ยนจุดสิ้นสุดการเข้ารหัส ผู้ดักสังเกตในส่วนที่เป็นข้อความชัดยังอ่านข้อมูลได้",
    "explanation_detail": {
      "correct": {
        "en": "The destination gateway decrypts the IPsec tunnel before forwarding onto its LAN. Application encryption such as TLS between the application endpoints can maintain confidentiality across those LAN segments as well.",
        "th": "เกตเวย์ปลายทางถอดรหัสอุโมงค์ IPsec ก่อนส่งข้อมูลต่อใน LAN การเข้ารหัสแอปพลิเคชัน เช่น TLS ระหว่างปลายทางของแอปพลิเคชัน ช่วยคงความลับตลอดส่วน LAN เหล่านั้นด้วย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Gateway-to-gateway IPsec does not automatically protect the LAN segments outside the tunnel endpoints. Assuming those segments are encrypted ignores where decryption occurs.",
          "text_th": "IPsec ระหว่างเกตเวย์ไม่ได้ปกป้องส่วน LAN ที่อยู่นอกปลายอุโมงค์โดยอัตโนมัติ การถือว่าทั้ง LAN เข้ารหัสแล้วเป็นการมองข้ามจุดที่มีการถอดรหัส"
        },
        {
          "letter": "C",
          "text_en": "A longer IPsec key strengthens protection within the tunnel but does not extend the tunnel beyond its gateways or encrypt the LAN-side plaintext.",
          "text_th": "กุญแจ IPsec ที่ยาวขึ้นเพิ่มความแข็งแรงภายในอุโมงค์ แต่ไม่ได้ขยายปลายอุโมงค์พ้นเกตเวย์หรือเข้ารหัสข้อความชัดบนฝั่ง LAN"
        },
        {
          "letter": "D",
          "text_en": "Changing the private IP range changes addressing, not where encryption terminates. An observer on the same plaintext segment can still read the data.",
          "text_th": "การเปลี่ยนช่วง IP ส่วนตัวเปลี่ยนเพียงที่อยู่ ไม่ได้เปลี่ยนจุดสิ้นสุดการเข้ารหัส ผู้ดักสังเกตในส่วนที่เป็นข้อความชัดยังอ่านข้อมูลได้"
        }
      ],
      "exam_tip": {
        "en": "Encryption protects only the path between its endpoints. Draw those endpoints before claiming end-to-end confidentiality.",
        "th": "การเข้ารหัสปกป้องเฉพาะเส้นทางระหว่างจุดเริ่มและจุดสิ้นสุด ระบุสองจุดนี้ก่อนสรุปว่ารักษาความลับได้ตลอดทาง"
      }
    }
  },
  {
    "id": 1079,
    "dom": 4,
    "question": "An assessor needs visibility into application-to-database flows between internal workload segments. The existing sensor sees only traffic entering or leaving the organization at its internet edge. Which additional observation point best addresses this gap?",
    "options": [
      "Another sensor receiving only the same internet-edge traffic",
      "A monitoring point that receives the relevant internal workload-to-workload flows",
      "A report of public DNS queries made by external clients",
      "An inventory of the organization's public IP addresses"
    ],
    "correct_idx": 1,
    "explanation": "The specified flows are east-west traffic inside the environment. An internet-edge-only view does not necessarily observe them.\n\nA: Duplicating the existing observation scope does not expose internal-only flows.\nC: Those queries do not show the internal application-to-database exchanges.\nD: An address inventory is not observation of the required internal traffic.",
    "short_explanation_en": "The specified flows are east-west traffic inside the environment. An internet-edge-only view does not necessarily observe them.",
    "question_th": "ผู้ประเมินต้องมองเห็นการไหลจากแอปพลิเคชันไปฐานข้อมูลระหว่างส่วนเครือข่ายของเวิร์กโหลดภายใน เซนเซอร์เดิมเห็นเฉพาะทราฟฟิกที่เข้าหรือออกองค์กรผ่านขอบอินเทอร์เน็ต จุดสังเกตเพิ่มเติมใดเติมช่องว่างนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "เซนเซอร์อีกตัวที่รับเฉพาะทราฟฟิกขอบอินเทอร์เน็ตชุดเดิม",
      "จุดเฝ้าระวังที่ได้รับการไหลระหว่างเวิร์กโหลดภายในที่เกี่ยวข้อง",
      "รายงานคำถาม DNS สาธารณะจากไคลเอนต์ภายนอก",
      "ทะเบียนที่อยู่ IP สาธารณะขององค์กร"
    ],
    "explanation_th": "การไหลที่ระบุเป็นทราฟฟิก East-west ภายในสภาพแวดล้อม การมองจากขอบอินเทอร์เน็ตอย่างเดียวไม่จำเป็นต้องเห็นการไหลเหล่านี้\n\nA: การซ้ำขอบเขตสังเกตเดิมไม่ได้ทำให้เห็นการไหลที่อยู่ภายในเท่านั้น\nC: คำถามเหล่านั้นไม่ได้แสดงการแลกเปลี่ยนภายในจากแอปพลิเคชันไปฐานข้อมูล\nD: ทะเบียนที่อยู่ไม่ใช่การสังเกตทราฟฟิกภายในที่ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "The specified flows are east-west traffic inside the environment. An internet-edge-only view does not necessarily observe them.",
        "th": "การไหลที่ระบุเป็นทราฟฟิก East-west ภายในสภาพแวดล้อม การมองจากขอบอินเทอร์เน็ตอย่างเดียวไม่จำเป็นต้องเห็นการไหลเหล่านี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Duplicating the existing observation scope does not expose internal-only flows.",
          "text_th": "การซ้ำขอบเขตสังเกตเดิมไม่ได้ทำให้เห็นการไหลที่อยู่ภายในเท่านั้น"
        },
        {
          "letter": "C",
          "text_en": "Those queries do not show the internal application-to-database exchanges.",
          "text_th": "คำถามเหล่านั้นไม่ได้แสดงการแลกเปลี่ยนภายในจากแอปพลิเคชันไปฐานข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "An address inventory is not observation of the required internal traffic.",
          "text_th": "ทะเบียนที่อยู่ไม่ใช่การสังเกตทราฟฟิกภายในที่ต้องการ"
        }
      ]
    }
  },
  {
    "id": 1171,
    "dom": 4,
    "question": "A database accepts connections from all workloads despite a narrow business requirement. Which response or conclusion BEST fits this situation?",
    "options": [
      "Allow all authenticated hosts",
      "Use perimeter NAT",
      "Add database replicas only",
      "Default deny with specific workload exceptions"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Authentication alone does not justify database access for every host.\nB. Incorrect: Perimeter NAT does not enforce workload-specific database permissions.\nC. Incorrect: Replicas improve capacity or availability rather than narrow access.\nD. Correct: Default-deny policy with explicit workload exceptions limits database access to business requirements.",
    "short_explanation_en": "Default-deny policy with explicit workload exceptions limits database access to business requirements.",
    "question_th": "ฐานข้อมูลรับการเชื่อมต่อจากทุกเวิร์กโหลด ทั้งที่ความต้องการทางธุรกิจจำกัดกว่านั้นมาก แนวทางใดเหมาะสมที่สุด?",
    "options_th": [
      "อนุญาตทุกโฮสต์ที่ผ่านการพิสูจน์ตัวตน",
      "ใช้ NAT ที่ขอบเครือข่าย",
      "เพิ่มเฉพาะสำเนาฐานข้อมูล",
      "ปฏิเสธโดยปริยาย พร้อมข้อยกเว้นเฉพาะเวิร์กโหลดที่ต้องใช้"
    ],
    "explanation_th": "A. ผิด — การพิสูจน์ตัวตนสำเร็จไม่ได้หมายความว่าทุกโฮสต์มีความจำเป็นหรือมีสิทธิ์ใช้ฐานข้อมูล\nB. ผิด — NAT ที่ขอบเครือข่ายไม่ได้บังคับสิทธิ์เข้าถึงฐานข้อมูลแยกตามเวิร์กโหลด\nC. ผิด — สำเนาฐานข้อมูลช่วยด้านขีดความสามารถหรือความพร้อมใช้ ไม่ได้ลดขอบเขตสิทธิ์\nD. ถูก — การปฏิเสธโดยปริยายแล้วอนุญาตเฉพาะเวิร์กโหลดที่จำเป็นช่วยจำกัดการเข้าถึงให้ตรงความต้องการทางธุรกิจ",
    "explanation_detail": {
      "correct": {
        "en": "Default-deny policy with explicit workload exceptions limits database access to business requirements.",
        "th": "การปฏิเสธโดยปริยายแล้วอนุญาตเฉพาะเวิร์กโหลดที่จำเป็นช่วยจำกัดการเข้าถึงให้ตรงความต้องการทางธุรกิจ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Authentication alone does not justify database access for every host.",
          "text_th": "การพิสูจน์ตัวตนสำเร็จไม่ได้หมายความว่าทุกโฮสต์มีความจำเป็นหรือมีสิทธิ์ใช้ฐานข้อมูล"
        },
        {
          "letter": "B",
          "text_en": "Perimeter NAT does not enforce workload-specific database permissions.",
          "text_th": "NAT ที่ขอบเครือข่ายไม่ได้บังคับสิทธิ์เข้าถึงฐานข้อมูลแยกตามเวิร์กโหลด"
        },
        {
          "letter": "C",
          "text_en": "Replicas improve capacity or availability rather than narrow access.",
          "text_th": "สำเนาฐานข้อมูลช่วยด้านขีดความสามารถหรือความพร้อมใช้ ไม่ได้ลดขอบเขตสิทธิ์"
        }
      ],
      "exam_tip": {
        "en": "Authentication identifies a caller; authorization must still restrict access to required resources.",
        "th": "การพิสูจน์ตัวตนระบุว่าใครเรียกใช้ แต่ยังต้องกำหนดสิทธิ์ให้เข้าถึงเฉพาะทรัพยากรที่จำเป็น"
      }
    }
  },
  {
    "id": 1168,
    "dom": 4,
    "question": "A DMZ is implemented with one firewall and three interfaces. Which response or conclusion BEST fits this situation?",
    "options": [
      "Verify zone rules and assess firewall resilience",
      "Assume no single point of failure",
      "Merge all zones",
      "Require two firewalls for any DMZ"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A three-interface firewall can implement a DMZ; verify zone rules and assess the shared firewall's resilience.\nB. Incorrect: One firewall may remain a single point of failure despite having multiple zones.\nC. Incorrect: Merging the zones removes the intended separation.\nD. Incorrect: A DMZ does not universally require two firewalls; architecture and risk determine the design.",
    "short_explanation_en": "A three-interface firewall can implement a DMZ; verify zone rules and assess the shared firewall's resilience.",
    "question_th": "เครือข่าย DMZ ใช้ไฟร์วอลล์หนึ่งเครื่องที่มีสามอินเทอร์เฟซ ควรดำเนินการหรือสรุปอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ตรวจสอบกฎระหว่างโซนและประเมินความทนทานต่อความขัดข้องของไฟร์วอลล์",
      "สรุปว่าไม่มีจุดล้มเหลวเพียงจุดเดียว",
      "รวมทุกโซนเข้าด้วยกัน",
      "กำหนดว่าทุก DMZ ต้องมีไฟร์วอลล์สองเครื่อง"
    ],
    "explanation_th": "A. ถูก — ไฟร์วอลล์สามอินเทอร์เฟซทำ DMZ ได้ แต่ต้องตรวจการแบ่งโซนและประเมินความทนทานของไฟร์วอลล์ที่ทุกโซนพึ่งพาร่วมกัน\nB. ผิด — การมีหลายโซนไม่ได้ทำให้ไฟร์วอลล์เครื่องเดียวพ้นจากการเป็นจุดล้มเหลวร่วม\nC. ผิด — การรวมโซนทำลายการแยกที่ต้องการจาก DMZ\nD. ผิด — DMZ ไม่ได้ต้องมีไฟร์วอลล์สองเครื่องเสมอไป ต้องออกแบบตามสถาปัตยกรรมและความเสี่ยง",
    "explanation_detail": {
      "correct": {
        "en": "A three-interface firewall can implement a DMZ; verify zone rules and assess the shared firewall's resilience.",
        "th": "ไฟร์วอลล์สามอินเทอร์เฟซทำ DMZ ได้ แต่ต้องตรวจการแบ่งโซนและประเมินความทนทานของไฟร์วอลล์ที่ทุกโซนพึ่งพาร่วมกัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "One firewall may remain a single point of failure despite having multiple zones.",
          "text_th": "การมีหลายโซนไม่ได้ทำให้ไฟร์วอลล์เครื่องเดียวพ้นจากการเป็นจุดล้มเหลวร่วม"
        },
        {
          "letter": "C",
          "text_en": "Merging the zones removes the intended separation.",
          "text_th": "การรวมโซนทำลายการแยกที่ต้องการจาก DMZ"
        },
        {
          "letter": "D",
          "text_en": "A DMZ does not universally require two firewalls; architecture and risk determine the design.",
          "text_th": "DMZ ไม่ได้ต้องมีไฟร์วอลล์สองเครื่องเสมอไป ต้องออกแบบตามสถาปัตยกรรมและความเสี่ยง"
        }
      ],
      "exam_tip": {
        "en": "Network separation and high availability are separate design requirements.",
        "th": "การแบ่งแยกเครือข่ายกับความพร้อมใช้งานสูงเป็นข้อกำหนดการออกแบบคนละด้าน"
      }
    }
  },
  {
    "id": 1185,
    "dom": 4,
    "question": "A client connects to an implicit FTPS service using an SFTP client. Which response or conclusion BEST fits this situation?",
    "options": [
      "Disable certificate checks",
      "Use a compatible FTPS client",
      "Change password only",
      "Increase TCP window"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — Disabling certificate checks does not make SFTP compatible with FTPS.; B. Correct — Use an FTPS client compatible with the server's implicit TLS mode.; C. Incorrect — A password change does not resolve incompatible protocols.; D. Incorrect — TCP window size does not reconcile SSH-based SFTP with TLS-based FTPS.",
    "short_explanation_en": "Use an FTPS client compatible with the server's implicit TLS mode.",
    "question_th": "ไคลเอนต์พยายามเชื่อมต่อบริการ FTPS แบบ implicit ด้วยโปรแกรมไคลเอนต์ SFTP ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ปิดการตรวจสอบใบรับรอง",
      "ใช้ไคลเอนต์ FTPS ที่รองรับโหมดของเซิร์ฟเวอร์",
      "เปลี่ยนรหัสผ่านเพียงอย่างเดียว",
      "เพิ่มขนาดหน้าต่าง TCP"
    ],
    "explanation_th": "A. ผิด — การปิดตรวจใบรับรองไม่ได้ทำให้ SFTP สื่อสารกับ FTPS ได้; B. ถูก — ต้องใช้ไคลเอนต์ FTPS ที่รองรับ TLS แบบ implicit ตามที่เซิร์ฟเวอร์ใช้; C. ผิด — การเปลี่ยนรหัสผ่านไม่ได้แก้ความเข้ากันไม่ได้ของโปรโตคอล; D. ผิด — ขนาดหน้าต่าง TCP ไม่ได้ทำให้ SFTP ซึ่งใช้ SSH สื่อสารกับ FTPS ซึ่งใช้ TLS ได้",
    "explanation_detail": {
      "correct": {
        "en": "Use an FTPS client compatible with the server's implicit TLS mode.",
        "th": "ต้องใช้ไคลเอนต์ FTPS ที่รองรับ TLS แบบ implicit ตามที่เซิร์ฟเวอร์ใช้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling certificate checks does not make SFTP compatible with FTPS.",
          "text_th": "การปิดตรวจใบรับรองไม่ได้ทำให้ SFTP สื่อสารกับ FTPS ได้"
        },
        {
          "letter": "C",
          "text_en": "A password change does not resolve incompatible protocols.",
          "text_th": "การเปลี่ยนรหัสผ่านไม่ได้แก้ความเข้ากันไม่ได้ของโปรโตคอล"
        },
        {
          "letter": "D",
          "text_en": "TCP window size does not reconcile SSH-based SFTP with TLS-based FTPS.",
          "text_th": "ขนาดหน้าต่าง TCP ไม่ได้ทำให้ SFTP ซึ่งใช้ SSH สื่อสารกับ FTPS ซึ่งใช้ TLS ได้"
        }
      ],
      "exam_tip": {
        "en": "SFTP uses SSH; FTPS uses FTP secured with TLS.",
        "th": "SFTP ใช้ SSH ส่วน FTPS คือ FTP ที่ใช้ TLS เพื่อรักษาความปลอดภัย"
      }
    }
  },
  {
    "id": 673,
    "dom": 4,
    "question": "A remote employee's encrypted VPN terminates at the corporate gateway. From that gateway to a payroll server, the application uses an unencrypted connection across a separately administered network. The requirement is confidentiality on both network segments. Which proposal BEST meets it?",
    "options": [
      "Add approved encrypted protection covering the gateway-to-server segment",
      "Assign a private address to the payroll server instead of protecting the second segment",
      "Increase VPN encryption strength while leaving the second segment unchanged",
      "Restrict VPN use to payroll staff while retaining the unencrypted second segment"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The current tunnel protects only its stated path. An appropriate additional protected channel must cover the exposed segment to satisfy confidentiality on both paths. Option B is incorrect: Private addressing does not encrypt traffic crossing the separately administered network. Option C is incorrect: Stronger protection inside the existing tunnel does not extend its endpoint to the payroll server. Option D is incorrect: Restricting users can be useful but does not satisfy the explicit network-confidentiality requirement on that segment.",
    "short_explanation_en": "Evaluate where a VPN terminates and protect any additional network segment required by the data policy.",
    "question_th": "VPN ที่เข้ารหัสของพนักงานระยะไกลสิ้นสุดที่ Gateway องค์กร จาก Gateway ไปเซิร์ฟเวอร์เงินเดือน แอปใช้การเชื่อมต่อที่ไม่เข้ารหัสผ่านเครือข่ายที่บริหารแยกกัน ข้อกำหนดต้องรักษาความลับทั้งสองช่วงเครือข่าย ข้อเสนอใดเหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มการป้องกันแบบเข้ารหัสที่อนุมัติให้ครอบคลุมช่วง Gateway ถึงเซิร์ฟเวอร์",
      "กำหนด Private Address ให้เซิร์ฟเวอร์เงินเดือนแทนการป้องกันช่วงที่สอง",
      "เพิ่มความแข็งแกร่งการเข้ารหัส VPN โดยคงช่วงที่สองไว้เดิม",
      "จำกัด VPN ให้เฉพาะเจ้าหน้าที่เงินเดือนโดยคงช่วงที่สองที่ไม่เข้ารหัส"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Tunnel ปัจจุบันป้องกันเฉพาะเส้นทางที่ระบุ ต้องมีช่องทางป้องกันเพิ่มเติมที่เหมาะสมครอบคลุมช่วงที่เปิดเผยจึงรักษาความลับได้ทั้งสองช่วง\n- ข้อ B ไม่ถูกต้อง: Private Address ไม่ได้เข้ารหัสทราฟฟิกที่ผ่านเครือข่ายที่บริหารแยกกัน\n- ข้อ C ไม่ถูกต้อง: การป้องกันที่แข็งแกร่งขึ้นใน Tunnel เดิมไม่ได้ขยายปลายทางไปถึงเซิร์ฟเวอร์เงินเดือน\n- ข้อ D ไม่ถูกต้อง: การจำกัดผู้ใช้มีประโยชน์ แต่ไม่ทำให้ช่วงเครือข่ายนั้นมี Confidentiality ตามข้อกำหนด",
    "explanation_detail": {
      "correct": {
        "en": "The current tunnel protects only its stated path. An appropriate additional protected channel must cover the exposed segment to satisfy confidentiality on both paths.",
        "th": "Tunnel ปัจจุบันป้องกันเฉพาะเส้นทางที่ระบุ ต้องมีช่องทางป้องกันเพิ่มเติมที่เหมาะสมครอบคลุมช่วงที่เปิดเผยจึงรักษาความลับได้ทั้งสองช่วง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Private addressing does not encrypt traffic crossing the separately administered network.",
          "text_th": "Private Address ไม่ได้เข้ารหัสทราฟฟิกที่ผ่านเครือข่ายที่บริหารแยกกัน"
        },
        {
          "letter": "C",
          "text_en": "Stronger protection inside the existing tunnel does not extend its endpoint to the payroll server.",
          "text_th": "การป้องกันที่แข็งแกร่งขึ้นใน Tunnel เดิมไม่ได้ขยายปลายทางไปถึงเซิร์ฟเวอร์เงินเดือน"
        },
        {
          "letter": "D",
          "text_en": "Restricting users can be useful but does not satisfy the explicit network-confidentiality requirement on that segment.",
          "text_th": "การจำกัดผู้ใช้มีประโยชน์ แต่ไม่ทำให้ช่วงเครือข่ายนั้นมี Confidentiality ตามข้อกำหนด"
        }
      ]
    }
  },
  {
    "id": 1206,
    "dom": 4,
    "question": "An application fails over successfully but its database is unavailable in the second region. Which response or conclusion BEST fits this situation?",
    "options": [
      "Measure application startup only",
      "Disable failover",
      "Validate database recovery and dependencies",
      "Add more front ends"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — Application startup alone does not demonstrate database availability.; B. Incorrect — Disabling failover does not restore the missing dependency.; C. Correct — Validate database recovery and dependent services so the complete application can operate in the second region.; D. Incorrect — Additional front ends do not recover the unavailable database.",
    "short_explanation_en": "Validate database recovery and dependent services so the complete application can operate in the second region.",
    "question_th": "แอปพลิเคชันสลับไปทำงานทดแทนได้สำเร็จ แต่ฐานข้อมูลใช้ไม่ได้ในภูมิภาคที่สอง ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "วัดเฉพาะเวลาเริ่มแอปพลิเคชัน",
      "ปิดการสลับระบบ",
      "ตรวจสอบการกู้คืนฐานข้อมูลและบริการที่ต้องพึ่งพา",
      "เพิ่มส่วนหน้าระบบ"
    ],
    "explanation_th": "A. ผิด — การเริ่มแอปพลิเคชันได้เพียงอย่างเดียวไม่ได้แสดงว่าฐานข้อมูลพร้อมใช้งาน; B. ผิด — การปิดการสลับระบบไม่ได้กู้บริการที่จำเป็นซึ่งยังขาดอยู่; C. ถูก — ควรตรวจสอบการกู้คืนฐานข้อมูลและบริการที่ต้องพึ่งพา เพื่อให้แอปพลิเคชันทั้งระบบทำงานได้ในภูมิภาคที่สอง; D. ผิด — การเพิ่มส่วนหน้าระบบไม่ได้กู้ฐานข้อมูลที่ยังใช้ไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "Validate database recovery and dependent services so the complete application can operate in the second region.",
        "th": "ควรตรวจสอบการกู้คืนฐานข้อมูลและบริการที่ต้องพึ่งพา เพื่อให้แอปพลิเคชันทั้งระบบทำงานได้ในภูมิภาคที่สอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Application startup alone does not demonstrate database availability.",
          "text_th": "การเริ่มแอปพลิเคชันได้เพียงอย่างเดียวไม่ได้แสดงว่าฐานข้อมูลพร้อมใช้งาน"
        },
        {
          "letter": "B",
          "text_en": "Disabling failover does not restore the missing dependency.",
          "text_th": "การปิดการสลับระบบไม่ได้กู้บริการที่จำเป็นซึ่งยังขาดอยู่"
        },
        {
          "letter": "D",
          "text_en": "Additional front ends do not recover the unavailable database.",
          "text_th": "การเพิ่มส่วนหน้าระบบไม่ได้กู้ฐานข้อมูลที่ยังใช้ไม่ได้"
        }
      ],
      "exam_tip": {
        "en": "Test recovery of the complete service, including data and dependencies.",
        "th": "ทดสอบการกู้คืนบริการทั้งระบบ รวมข้อมูลและบริการที่ต้องพึ่งพา"
      }
    }
  },
  {
    "id": 1154,
    "dom": 4,
    "question": "An encrypted session passes a network signature sensor without payload visibility. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add DNS aliases",
      "Disable encryption everywhere",
      "Use appropriate endpoint or application telemetry",
      "Assume no threats"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: DNS aliases do not expose encrypted payloads to the sensor.\nB. Incorrect: Disabling encryption everywhere introduces unnecessary confidentiality risks.\nC. Correct: Use appropriate endpoint or application telemetry to inspect data before encryption or after decryption and fill the network sensor visibility gap.\nD. Incorrect: Lack of payload visibility does not demonstrate absence of threats.",
    "short_explanation_en": "Use appropriate endpoint or application telemetry to inspect data before encryption or after decryption and fill the network sensor visibility gap.",
    "question_th": "เซสชันที่เข้ารหัสผ่านเซนเซอร์ตรวจจับลายเซ็นบนเครือข่าย แต่เซนเซอร์มองไม่เห็นเนื้อหาข้อมูล แนวทางใดเหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มนามแฝง DNS",
      "ปิดการเข้ารหัสทุกจุด",
      "ใช้ข้อมูลตรวจติดตามจากอุปกรณ์ปลายทางหรือแอปพลิเคชันที่เหมาะสม",
      "สรุปว่าไม่มีภัยคุกคาม"
    ],
    "explanation_th": "A. ผิด — นามแฝง DNS ไม่ทำให้เซนเซอร์มองเห็นเนื้อหาที่เข้ารหัส\nB. ผิด — การปิดการเข้ารหัสทุกจุดเพิ่มความเสี่ยงต่อความลับโดยไม่จำเป็น\nC. ถูก — เลือกข้อมูลตรวจติดตามจากอุปกรณ์ปลายทางหรือแอปพลิเคชันซึ่งตรวจข้อมูลได้ก่อนเข้ารหัสหรือหลังถอดรหัส เพื่อเติมส่วนที่เซนเซอร์เครือข่ายมองไม่เห็น\nD. ผิด — การมองไม่เห็นเนื้อหาไม่ใช่หลักฐานว่าไม่มีภัยคุกคาม",
    "explanation_detail": {
      "correct": {
        "en": "Use appropriate endpoint or application telemetry to inspect data before encryption or after decryption and fill the network sensor visibility gap.",
        "th": "เลือกข้อมูลตรวจติดตามจากอุปกรณ์ปลายทางหรือแอปพลิเคชันซึ่งตรวจข้อมูลได้ก่อนเข้ารหัสหรือหลังถอดรหัส เพื่อเติมส่วนที่เซนเซอร์เครือข่ายมองไม่เห็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DNS aliases do not expose encrypted payloads to the sensor.",
          "text_th": "นามแฝง DNS ไม่ทำให้เซนเซอร์มองเห็นเนื้อหาที่เข้ารหัส"
        },
        {
          "letter": "B",
          "text_en": "Disabling encryption everywhere introduces unnecessary confidentiality risks.",
          "text_th": "การปิดการเข้ารหัสทุกจุดเพิ่มความเสี่ยงต่อความลับโดยไม่จำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Lack of payload visibility does not demonstrate absence of threats.",
          "text_th": "การมองไม่เห็นเนื้อหาไม่ใช่หลักฐานว่าไม่มีภัยคุกคาม"
        }
      ],
      "exam_tip": {
        "en": "Place visibility where plaintext or relevant behavior is available, while preserving necessary encryption.",
        "th": "เก็บข้อมูลตรวจจับ ณ จุดที่เห็นข้อมูลก่อนเข้ารหัส หลังถอดรหัส หรือพฤติกรรมที่เกี่ยวข้อง พร้อมคงการเข้ารหัสที่จำเป็น"
      }
    }
  },
  {
    "id": 1248,
    "dom": 4,
    "question": "A guest Wi-Fi network uses strong encryption but guests can reach internal printers and file servers. What should change?",
    "question_th": "Wi-Fi สำหรับผู้มาเยือนใช้การเข้ารหัสที่รัดกุม แต่ผู้มาเยือนยังเข้าถึงเครื่องพิมพ์และไฟล์เซิร์ฟเวอร์ภายในได้ ควรเปลี่ยนแปลงสิ่งใด?",
    "options": [
      "Hide the guest SSID",
      "Increase Wi-Fi encryption strength only",
      "Increase access point signal strength",
      "Enforce guest network isolation with firewall rules"
    ],
    "options_th": [
      "ซ่อน SSID ของเครือข่ายผู้มาเยือน",
      "เพิ่มความแข็งแรงการเข้ารหัส Wi-Fi เพียงอย่างเดียว",
      "เพิ่มกำลังสัญญาณของจุดเชื่อมต่อ",
      "บังคับแยกเครือข่ายผู้มาเยือนด้วยกฎไฟร์วอลล์"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A hidden SSID does not restrict where an authenticated guest can send traffic. The unwanted internal routes remain usable.\nB. Incorrect: Stronger wireless encryption protects the radio link; it does not authorize or deny access to printers and file servers after connection.\nC. Incorrect: More signal strength changes coverage and may increase the area in which the network is reachable. It does not block guest-to-internal traffic.\nD. Correct: Put guests in a separate network zone and enforce firewall rules denying unnecessary internal access while permitting approved services, such as internet access. Encryption and segmentation serve different purposes.",
    "short_explanation_en": "Put guests in a separate network zone and enforce firewall rules denying unnecessary internal access while permitting approved services, such as internet access. Encryption and segmentation serve different purposes.",
    "explanation_th": "A. ผิด: SSID ที่ซ่อนไม่ได้จำกัดปลายทางที่ผู้มาเยือนซึ่งเชื่อมต่อแล้วส่งข้อมูลไปได้ เส้นทางภายในที่ไม่ต้องการจึงยังใช้งานได้\nB. ผิด: การเข้ารหัสไร้สายที่แข็งแรงขึ้นปกป้องลิงก์วิทยุ ไม่ได้อนุญาตหรือปฏิเสธการเข้าถึงเครื่องพิมพ์และไฟล์เซิร์ฟเวอร์หลังเชื่อมต่อแล้ว\nC. ผิด: กำลังสัญญาณมากขึ้นเปลี่ยนพื้นที่ครอบคลุมและอาจเพิ่มพื้นที่ที่เข้าถึงเครือข่ายได้ แต่ไม่ได้ปิดกั้นข้อมูลจากผู้มาเยือนไปยังภายใน\nD. ถูก: แยกผู้มาเยือนเป็นโซนเครือข่ายต่างหากและใช้กฎไฟร์วอลล์ปฏิเสธการเข้าถึงภายในที่ไม่จำเป็น พร้อมอนุญาตบริการที่อนุมัติ เช่น อินเทอร์เน็ต การเข้ารหัสและการแยกส่วนเครือข่ายมีหน้าที่ต่างกัน",
    "explanation_detail": {
      "correct": {
        "en": "Put guests in a separate network zone and enforce firewall rules denying unnecessary internal access while permitting approved services, such as internet access. Encryption and segmentation serve different purposes.",
        "th": "แยกผู้มาเยือนเป็นโซนเครือข่ายต่างหากและใช้กฎไฟร์วอลล์ปฏิเสธการเข้าถึงภายในที่ไม่จำเป็น พร้อมอนุญาตบริการที่อนุมัติ เช่น อินเทอร์เน็ต การเข้ารหัสและการแยกส่วนเครือข่ายมีหน้าที่ต่างกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A hidden SSID does not restrict where an authenticated guest can send traffic. The unwanted internal routes remain usable.",
          "text_th": "SSID ที่ซ่อนไม่ได้จำกัดปลายทางที่ผู้มาเยือนซึ่งเชื่อมต่อแล้วส่งข้อมูลไปได้ เส้นทางภายในที่ไม่ต้องการจึงยังใช้งานได้"
        },
        {
          "letter": "B",
          "text_en": "Stronger wireless encryption protects the radio link; it does not authorize or deny access to printers and file servers after connection.",
          "text_th": "การเข้ารหัสไร้สายที่แข็งแรงขึ้นปกป้องลิงก์วิทยุ ไม่ได้อนุญาตหรือปฏิเสธการเข้าถึงเครื่องพิมพ์และไฟล์เซิร์ฟเวอร์หลังเชื่อมต่อแล้ว"
        },
        {
          "letter": "C",
          "text_en": "More signal strength changes coverage and may increase the area in which the network is reachable. It does not block guest-to-internal traffic.",
          "text_th": "กำลังสัญญาณมากขึ้นเปลี่ยนพื้นที่ครอบคลุมและอาจเพิ่มพื้นที่ที่เข้าถึงเครือข่ายได้ แต่ไม่ได้ปิดกั้นข้อมูลจากผู้มาเยือนไปยังภายใน"
        }
      ],
      "exam_tip": {
        "en": "Wireless link security does not define resource access. Test guest isolation against actual internal destinations.",
        "th": "ความปลอดภัยของลิงก์ไร้สายไม่ได้กำหนดสิทธิ์เข้าทรัพยากร ควรทดสอบการแยกผู้มาเยือนกับปลายทางภายในจริง"
      }
    }
  },
  {
    "id": 693,
    "dom": 4,
    "question": "A team moves its own application from IaaS virtual machines to a PaaS service. The service agreement assigns host operating-system maintenance to the provider; the team still deploys its application code. Which update BEST reflects the changed security boundary?",
    "options": [
      "Use provider evidence for the managed OS and retain customer code and access-control checks",
      "Classify the application as SaaS solely because the service has a browser console",
      "Remove application-code security checks because the platform is now managed",
      "Continue treating the team as the patch operator for the provider-managed host OS"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. PaaS transfers the stated platform maintenance while retaining customer application/data/access duties. Assurance should follow the actual component responsibilities. Option B is incorrect: A management interface does not determine the service model; the team still deploys its own application onto the platform. Option C is incorrect: Managing the platform does not remove the team's responsibility for the code it deploys. Option D is incorrect: This contradicts the explicit new service boundary; OS assurance needs suitable provider evidence rather than assuming the team operates it.",
    "short_explanation_en": "A service-model change moves some control ownership; remap evidence without discarding retained customer duties.",
    "question_th": "ทีมย้ายแอปที่พัฒนาเองจาก VM แบบ IaaS ไป PaaS ข้อตกลงบริการกำหนดให้ผู้ให้บริการดูแล Host OS แต่ทีมยัง Deploy Code แอปเอง การปรับใดสะท้อนขอบเขตความปลอดภัยที่เปลี่ยนไปได้ดีที่สุด?",
    "options_th": [
      "ใช้หลักฐานผู้ให้บริการสำหรับ OS ที่บริหารให้ และคงการตรวจ Code กับการควบคุมสิทธิ์ของลูกค้า",
      "จัดแอปเป็น SaaS เพียงเพราะบริการมี Browser Console",
      "ยกเลิกการตรวจความปลอดภัย Code แอปเพราะ Platform มีผู้ดูแลแล้ว",
      "คงให้ทีมเป็นผู้ Patch Host OS ที่ผู้ให้บริการบริหาร"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: PaaS โอนการดูแล Platform ตามที่ระบุ แต่ลูกค้ายังดูแลแอป/ข้อมูล/สิทธิ์ การประเมินจึงควรตามหน้าที่จริงของแต่ละส่วนประกอบ\n- ข้อ B ไม่ถูกต้อง: หน้าจอบริหารไม่ได้กำหนด Service Model ทีมยัง Deploy แอปเองบน Platform\n- ข้อ C ไม่ถูกต้อง: การดูแล Platform ไม่ได้ถอนหน้าที่ของทีมต่อ Code ที่ตน Deploy\n- ข้อ D ไม่ถูกต้อง: วิธีนี้ขัดกับขอบเขตบริการใหม่ที่ระบุ การประเมิน OS ต้องใช้หลักฐานผู้ให้บริการที่เหมาะสม ไม่ใช่สรุปว่าทีมเป็นผู้ดำเนินการ",
    "explanation_detail": {
      "correct": {
        "en": "PaaS transfers the stated platform maintenance while retaining customer application/data/access duties. Assurance should follow the actual component responsibilities.",
        "th": "PaaS โอนการดูแล Platform ตามที่ระบุ แต่ลูกค้ายังดูแลแอป/ข้อมูล/สิทธิ์ การประเมินจึงควรตามหน้าที่จริงของแต่ละส่วนประกอบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A management interface does not determine the service model; the team still deploys its own application onto the platform.",
          "text_th": "หน้าจอบริหารไม่ได้กำหนด Service Model ทีมยัง Deploy แอปเองบน Platform"
        },
        {
          "letter": "C",
          "text_en": "Managing the platform does not remove the team's responsibility for the code it deploys.",
          "text_th": "การดูแล Platform ไม่ได้ถอนหน้าที่ของทีมต่อ Code ที่ตน Deploy"
        },
        {
          "letter": "D",
          "text_en": "This contradicts the explicit new service boundary; OS assurance needs suitable provider evidence rather than assuming the team operates it.",
          "text_th": "วิธีนี้ขัดกับขอบเขตบริการใหม่ที่ระบุ การประเมิน OS ต้องใช้หลักฐานผู้ให้บริการที่เหมาะสม ไม่ใช่สรุปว่าทีมเป็นผู้ดำเนินการ"
        }
      ]
    }
  },
  {
    "id": 1243,
    "dom": 4,
    "question": "A vendor needs occasional remote access to a factory controller. Which approach best limits exposure while allowing maintenance?",
    "question_th": "ผู้ให้บริการภายนอกต้องเข้าถึงตัวควบคุมในโรงงานจากระยะไกลเป็นครั้งคราว วิธีใดจำกัดการเปิดรับได้ดีที่สุดและยังบำรุงรักษาได้?",
    "options": [
      "Shared employee account for the vendor",
      "Approved time-limited access through a monitored gateway",
      "Direct public access with a password",
      "Permanent unrestricted vendor VPN access"
    ],
    "options_th": [
      "ให้ผู้ให้บริการใช้บัญชีพนักงานร่วมกัน",
      "อนุมัติสิทธิ์แบบจำกัดเวลาผ่านเกตเวย์ที่มีการเฝ้าติดตาม",
      "เปิดให้เข้าถึงโดยตรงจากอินเทอร์เน็ตโดยใช้รหัสผ่าน",
      "ให้ผู้ให้บริการใช้ VPN แบบไม่จำกัดสิทธิ์อย่างถาวร"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A shared employee account obscures which vendor individual performed an action and makes revocation difficult without affecting other users.\nB. Correct: Approved, time-limited access through a monitored gateway confines remote maintenance to the needed window and controlled path. Unique identities, least privilege and strong authentication further protect that access.\nC. Incorrect: Direct public access exposes the controller's service to internet attacks. A password alone does not provide the controlled gateway, restricted window or monitoring required.\nD. Incorrect: A permanent unrestricted VPN gives broader and longer access than occasional maintenance needs. Encryption does not make excessive authorization appropriate.",
    "short_explanation_en": "Approved, time-limited access through a monitored gateway confines remote maintenance to the needed window and controlled path. Unique identities, least privilege and strong authentication further protect that access.",
    "explanation_th": "A. ผิด: บัญชีพนักงานที่ใช้ร่วมกันทำให้ระบุไม่ได้ว่าบุคลากรของผู้ให้บริการรายใดทำอะไร และเพิกถอนสิทธิ์ได้ยากโดยไม่กระทบผู้ใช้อื่น\nB. ถูก: สิทธิ์ที่อนุมัติแบบจำกัดเวลาผ่านเกตเวย์ที่เฝ้าติดตามช่วยจำกัดงานบำรุงรักษาให้อยู่ในช่วงเวลาและเส้นทางที่ควบคุมได้ ควรใช้ตัวตนเฉพาะบุคคล สิทธิ์เท่าที่จำเป็น และการพิสูจน์ตัวตนที่รัดกุมประกอบด้วย\nC. ผิด: การเปิดเข้าถึงโดยตรงจากอินเทอร์เน็ตทำให้บริการของตัวควบคุมรับการโจมตีสาธารณะ รหัสผ่านอย่างเดียวไม่ให้เส้นทางผ่านเกตเวย์ ช่วงเวลาจำกัด หรือการเฝ้าติดตามตามต้องการ\nD. ผิด: VPN ที่ไม่จำกัดสิทธิ์อย่างถาวรให้การเข้าถึงกว้างและนานเกินกว่างานบำรุงรักษาเป็นครั้งคราว การเข้ารหัสไม่ได้ทำให้การให้สิทธิ์เกินจำเป็นเหมาะสมขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "Approved, time-limited access through a monitored gateway confines remote maintenance to the needed window and controlled path. Unique identities, least privilege and strong authentication further protect that access.",
        "th": "สิทธิ์ที่อนุมัติแบบจำกัดเวลาผ่านเกตเวย์ที่เฝ้าติดตามช่วยจำกัดงานบำรุงรักษาให้อยู่ในช่วงเวลาและเส้นทางที่ควบคุมได้ ควรใช้ตัวตนเฉพาะบุคคล สิทธิ์เท่าที่จำเป็น และการพิสูจน์ตัวตนที่รัดกุมประกอบด้วย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A shared employee account obscures which vendor individual performed an action and makes revocation difficult without affecting other users.",
          "text_th": "บัญชีพนักงานที่ใช้ร่วมกันทำให้ระบุไม่ได้ว่าบุคลากรของผู้ให้บริการรายใดทำอะไร และเพิกถอนสิทธิ์ได้ยากโดยไม่กระทบผู้ใช้อื่น"
        },
        {
          "letter": "C",
          "text_en": "Direct public access exposes the controller's service to internet attacks. A password alone does not provide the controlled gateway, restricted window or monitoring required.",
          "text_th": "การเปิดเข้าถึงโดยตรงจากอินเทอร์เน็ตทำให้บริการของตัวควบคุมรับการโจมตีสาธารณะ รหัสผ่านอย่างเดียวไม่ให้เส้นทางผ่านเกตเวย์ ช่วงเวลาจำกัด หรือการเฝ้าติดตามตามต้องการ"
        },
        {
          "letter": "D",
          "text_en": "A permanent unrestricted VPN gives broader and longer access than occasional maintenance needs. Encryption does not make excessive authorization appropriate.",
          "text_th": "VPN ที่ไม่จำกัดสิทธิ์อย่างถาวรให้การเข้าถึงกว้างและนานเกินกว่างานบำรุงรักษาเป็นครั้งคราว การเข้ารหัสไม่ได้ทำให้การให้สิทธิ์เกินจำเป็นเหมาะสมขึ้น"
        }
      ],
      "exam_tip": {
        "en": "For OT remote maintenance, control who connects, to what, by which path and for how long; preserve operational safety and auditability.",
        "th": "สำหรับการบำรุงรักษา OT ระยะไกล ให้ควบคุมว่าใครเชื่อมต่อ ไปที่ใด ผ่านเส้นทางใด และนานเท่าไร พร้อมรักษาความปลอดภัยในการปฏิบัติงานและการตรวจสอบย้อนหลัง"
      }
    }
  },
  {
    "id": 1189,
    "dom": 4,
    "question": "An employee authenticates successfully but requests a resource outside their role. Which response or conclusion BEST fits this situation?",
    "options": [
      "Grant permanent admin",
      "Allow because internal",
      "Deny unauthorized resource request",
      "Allow because MFA passed"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — Permanent administrator access exceeds the user's role.; B. Incorrect — Internal network location does not grant authorization.; C. Correct — Deny the resource request when the employee lacks the required role permissions.; D. Incorrect — Successful MFA authenticates the user but does not grant every resource permission.",
    "short_explanation_en": "Deny the resource request when the employee lacks the required role permissions.",
    "question_th": "พนักงานยืนยันตัวตนสำเร็จ แต่ร้องขอทรัพยากรที่อยู่นอกสิทธิ์ตามบทบาทของตน ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ให้สิทธิ์ผู้ดูแลระบบแบบถาวร",
      "อนุญาตเพราะอยู่ในเครือข่ายภายใน",
      "ปฏิเสธคำขอเข้าถึงทรัพยากรที่ไม่มีสิทธิ์",
      "อนุญาตเพราะผ่าน MFA แล้ว"
    ],
    "explanation_th": "A. ผิด — สิทธิ์ผู้ดูแลระบบแบบถาวรเกินกว่าบทบาทของผู้ใช้; B. ผิด — การอยู่ในเครือข่ายภายในไม่ได้ทำให้ได้รับสิทธิ์เข้าถึง; C. ถูก — ควรปฏิเสธคำขอเมื่อพนักงานไม่มีสิทธิ์ตามบทบาทที่จำเป็นต่อทรัพยากรนั้น; D. ผิด — MFA ที่สำเร็จยืนยันตัวตนของผู้ใช้ แต่ไม่ได้ให้สิทธิ์เข้าถึงทรัพยากรทุกชนิด",
    "explanation_detail": {
      "correct": {
        "en": "Deny the resource request when the employee lacks the required role permissions.",
        "th": "ควรปฏิเสธคำขอเมื่อพนักงานไม่มีสิทธิ์ตามบทบาทที่จำเป็นต่อทรัพยากรนั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Permanent administrator access exceeds the user's role.",
          "text_th": "สิทธิ์ผู้ดูแลระบบแบบถาวรเกินกว่าบทบาทของผู้ใช้"
        },
        {
          "letter": "B",
          "text_en": "Internal network location does not grant authorization.",
          "text_th": "การอยู่ในเครือข่ายภายในไม่ได้ทำให้ได้รับสิทธิ์เข้าถึง"
        },
        {
          "letter": "D",
          "text_en": "Successful MFA authenticates the user but does not grant every resource permission.",
          "text_th": "MFA ที่สำเร็จยืนยันตัวตนของผู้ใช้ แต่ไม่ได้ให้สิทธิ์เข้าถึงทรัพยากรทุกชนิด"
        }
      ],
      "exam_tip": {
        "en": "Successful MFA does not replace resource-level authorization.",
        "th": "การผ่าน MFA ไม่ได้ทดแทนการตรวจสิทธิ์ต่อทรัพยากร"
      }
    }
  },
  {
    "id": 1139,
    "dom": 4,
    "question": "A team must send event messages continuously and transfer a compressed archive nightly. Which protocols fit these tasks, respectively?",
    "options": [
      "SFTP and NTP",
      "NTP and Syslog",
      "Syslog and SFTP",
      "SNMP and DNS"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: SFTP transfers files and NTP synchronizes time; this does not match the required order.\nB. Incorrect: NTP synchronizes clocks rather than sending event messages, and Syslog does not transfer the nightly archive.\nC. Correct: Syslog sends event messages and SFTP securely transfers the archive over SSH.\nD. Incorrect: SNMP monitors or manages devices and DNS resolves names, rather than providing this pairing.",
    "short_explanation_en": "Syslog sends event messages and SFTP securely transfers the archive over SSH.",
    "question_th": "ทีมต้องส่งข้อความเหตุการณ์อย่างต่อเนื่อง และถ่ายโอนไฟล์เก็บถาวรที่บีบอัดแล้วทุกคืน คู่โพรโทคอลใดตรงกับงานทั้งสองตามลำดับ?",
    "options_th": [
      "SFTP และ NTP",
      "NTP และ Syslog",
      "Syslog และ SFTP",
      "SNMP และ DNS"
    ],
    "explanation_th": "A. ผิด — SFTP ใช้ถ่ายโอนไฟล์ ส่วน NTP ใช้ซิงโครไนซ์เวลา จึงไม่ตรงกับงานส่งเหตุการณ์และถ่ายโอนไฟล์ตามลำดับ\nB. ผิด — NTP ทำให้นาฬิกาตรงกัน ไม่รองรับงานแรกที่ต้องส่งข้อความเหตุการณ์ และ Syslog ไม่ใช่โพรโทคอลถ่ายโอนไฟล์เก็บถาวร\nC. ถูก — Syslog ใช้ส่งข้อความเหตุการณ์ ส่วน SFTP ใช้ถ่ายโอนไฟล์ผ่าน SSH จึงตรงกับงานทั้งสอง\nD. ผิด — SNMP ใช้ตรวจสอบหรือจัดการอุปกรณ์ ส่วน DNS ใช้แปลงชื่อ จึงไม่ใช่คู่สำหรับส่งบันทึกเหตุการณ์และไฟล์เก็บถาวร",
    "explanation_detail": {
      "correct": {
        "en": "Syslog sends event messages and SFTP securely transfers the archive over SSH.",
        "th": "Syslog ใช้ส่งข้อความเหตุการณ์ ส่วน SFTP ใช้ถ่ายโอนไฟล์ผ่าน SSH จึงตรงกับงานทั้งสอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SFTP transfers files and NTP synchronizes time; this does not match the required order.",
          "text_th": "SFTP ใช้ถ่ายโอนไฟล์ ส่วน NTP ใช้ซิงโครไนซ์เวลา จึงไม่ตรงกับงานส่งเหตุการณ์และถ่ายโอนไฟล์ตามลำดับ"
        },
        {
          "letter": "B",
          "text_en": "NTP synchronizes clocks rather than sending event messages, and Syslog does not transfer the nightly archive.",
          "text_th": "NTP ทำให้นาฬิกาตรงกัน ไม่รองรับงานแรกที่ต้องส่งข้อความเหตุการณ์ และ Syslog ไม่ใช่โพรโทคอลถ่ายโอนไฟล์เก็บถาวร"
        },
        {
          "letter": "D",
          "text_en": "SNMP monitors or manages devices and DNS resolves names, rather than providing this pairing.",
          "text_th": "SNMP ใช้ตรวจสอบหรือจัดการอุปกรณ์ ส่วน DNS ใช้แปลงชื่อ จึงไม่ใช่คู่สำหรับส่งบันทึกเหตุการณ์และไฟล์เก็บถาวร"
        }
      ],
      "exam_tip": {
        "en": "Match each protocol to its function: logs, file transfer, name resolution, or time synchronization.",
        "th": "จับคู่โพรโทคอลกับหน้าที่ให้ถูก เช่น ส่งบันทึกเหตุการณ์ ถ่ายโอนไฟล์ แปลงชื่อ หรือซิงโครไนซ์เวลา"
      }
    }
  },
  {
    "id": 1078,
    "dom": 4,
    "question": "A central monitoring service receives complete logs from its servers, but their clocks differ by several minutes. Forwarding is working, and an approved time source is available. Which service should be configured to address clock alignment?",
    "options": [
      "NTP against the approved time source",
      "DNS against the approved name resolver",
      "SNMP polling of interface counters",
      "SFTP delivery of additional log copies"
    ],
    "correct_idx": 0,
    "explanation": "NTP supplies time synchronization. It supports correlation but alone does not establish the integrity or authenticity of every log record.\n\nB: Name resolution does not synchronize the server clocks.\nC: Management counter collection does not by itself correct time settings.\nD: Copying logs does not fix the already-stated clock disagreement.",
    "short_explanation_en": "NTP supplies time synchronization. It supports correlation but alone does not establish the integrity or authenticity of every log record.",
    "question_th": "บริการเฝ้าระวังส่วนกลางได้รับบันทึกครบจากเซิร์ฟเวอร์ แต่นาฬิกาของเซิร์ฟเวอร์คลาดกันหลายนาที การส่งต่อบันทึกทำงานปกติ และมีแหล่งเวลาที่อนุมัติแล้ว ควรตั้งค่าบริการใดเพื่อทำเวลาให้ตรงกัน?",
    "options_th": [
      "NTP โดยใช้แหล่งเวลาที่อนุมัติ",
      "DNS โดยใช้ตัวแปลงชื่อที่อนุมัติ",
      "SNMP เพื่อดึงค่าตัวนับอินเทอร์เฟซ",
      "SFTP เพื่อส่งสำเนาบันทึกเพิ่ม"
    ],
    "explanation_th": "NTP ทำให้เวลาตรงกัน ช่วยเชื่อมโยงเหตุการณ์ แต่เพียงอย่างเดียวไม่ได้ยืนยันความถูกต้องครบถ้วนหรือแหล่งที่มาของทุกระเบียน\n\nB: การแปลงชื่อไม่ได้ทำให้นาฬิกาเซิร์ฟเวอร์ตรงกัน\nC: การเก็บตัวนับเพื่อจัดการระบบไม่ได้แก้การตั้งเวลาด้วยตัวเอง\nD: การคัดลอกบันทึกไม่ได้แก้เวลาที่ไม่ตรงกันตามโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "NTP supplies time synchronization. It supports correlation but alone does not establish the integrity or authenticity of every log record.",
        "th": "NTP ทำให้เวลาตรงกัน ช่วยเชื่อมโยงเหตุการณ์ แต่เพียงอย่างเดียวไม่ได้ยืนยันความถูกต้องครบถ้วนหรือแหล่งที่มาของทุกระเบียน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Name resolution does not synchronize the server clocks.",
          "text_th": "การแปลงชื่อไม่ได้ทำให้นาฬิกาเซิร์ฟเวอร์ตรงกัน"
        },
        {
          "letter": "C",
          "text_en": "Management counter collection does not by itself correct time settings.",
          "text_th": "การเก็บตัวนับเพื่อจัดการระบบไม่ได้แก้การตั้งเวลาด้วยตัวเอง"
        },
        {
          "letter": "D",
          "text_en": "Copying logs does not fix the already-stated clock disagreement.",
          "text_th": "การคัดลอกบันทึกไม่ได้แก้เวลาที่ไม่ตรงกันตามโจทย์"
        }
      ]
    }
  },
  {
    "id": 1204,
    "dom": 4,
    "question": "A customer needs to install and patch a custom operating system. Which response or conclusion BEST fits this situation?",
    "options": [
      "Community cloud",
      "IaaS",
      "SaaS",
      "PaaS"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — Community cloud describes who shares the cloud rather than who manages its OS.; B. Correct — IaaS gives the customer control of guest operating systems, including installation and patching.; C. Incorrect — SaaS provides a managed application rather than customer control of its OS.; D. Incorrect — PaaS manages the underlying platform rather than allowing the described custom OS administration.",
    "short_explanation_en": "IaaS gives the customer control of guest operating systems, including installation and patching.",
    "question_th": "ลูกค้าต้องการติดตั้งและลงแพตช์ระบบปฏิบัติการที่ปรับแต่งเอง ข้อใดเหมาะสมที่สุด?",
    "options_th": [
      "Community cloud",
      "IaaS",
      "SaaS",
      "PaaS"
    ],
    "explanation_th": "A. ผิด — Community cloud ระบุว่ากลุ่มใดใช้คลาวด์ร่วมกัน ไม่ได้กำหนดว่าใครดูแลระบบปฏิบัติการ; B. ถูก — IaaS ให้ลูกค้าควบคุมระบบปฏิบัติการของเครื่องเสมือน รวมถึงการติดตั้งและลงแพตช์; C. ผิด — SaaS ให้แอปพลิเคชันที่ผู้ให้บริการดูแล ไม่ได้ให้ลูกค้าควบคุมระบบปฏิบัติการเบื้องหลัง; D. ผิด — PaaS ให้แพลตฟอร์มที่ผู้ให้บริการดูแล จึงไม่ใช่การให้ลูกค้าจัดการระบบปฏิบัติการที่ปรับแต่งเองตามโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "IaaS gives the customer control of guest operating systems, including installation and patching.",
        "th": "IaaS ให้ลูกค้าควบคุมระบบปฏิบัติการของเครื่องเสมือน รวมถึงการติดตั้งและลงแพตช์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Community cloud describes who shares the cloud rather than who manages its OS.",
          "text_th": "Community cloud ระบุว่ากลุ่มใดใช้คลาวด์ร่วมกัน ไม่ได้กำหนดว่าใครดูแลระบบปฏิบัติการ"
        },
        {
          "letter": "C",
          "text_en": "SaaS provides a managed application rather than customer control of its OS.",
          "text_th": "SaaS ให้แอปพลิเคชันที่ผู้ให้บริการดูแล ไม่ได้ให้ลูกค้าควบคุมระบบปฏิบัติการเบื้องหลัง"
        },
        {
          "letter": "D",
          "text_en": "PaaS manages the underlying platform rather than allowing the described custom OS administration.",
          "text_th": "PaaS ให้แพลตฟอร์มที่ผู้ให้บริการดูแล จึงไม่ใช่การให้ลูกค้าจัดการระบบปฏิบัติการที่ปรับแต่งเองตามโจทย์"
        }
      ],
      "exam_tip": {
        "en": "Choose a service model by the control required; deployment models describe a different dimension.",
        "th": "เลือกแบบจำลองบริการตามระดับการควบคุมที่ต้องการ ส่วนแบบจำลองการติดตั้งคลาวด์เป็นอีกมิติหนึ่ง"
      }
    }
  },
  {
    "id": 1160,
    "dom": 4,
    "question": "An access point has a known firmware flaw despite using WPA3. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add MAC filtering only",
      "Increase WPA3 password length only",
      "Apply verified firmware update",
      "Change SSID"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: MAC filtering does not remediate a firmware vulnerability.\nB. Incorrect: A longer WPA3 password does not fix vulnerable access-point firmware.\nC. Correct: Apply a firmware update whose source and suitability have been verified to address the known flaw, then verify operation.\nD. Incorrect: Changing the SSID does not correct firmware code.",
    "short_explanation_en": "Apply a firmware update whose source and suitability have been verified to address the known flaw, then verify operation.",
    "question_th": "จุดเชื่อมต่อไร้สายมีช่องโหว่เฟิร์มแวร์ที่ทราบแล้ว แม้จะใช้ WPA3 ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มเฉพาะการกรองที่อยู่ MAC",
      "เพิ่มความยาวรหัสผ่าน WPA3 เพียงอย่างเดียว",
      "ติดตั้งเฟิร์มแวร์อัปเดตที่ตรวจสอบแล้ว",
      "เปลี่ยนชื่อเครือข่าย SSID"
    ],
    "explanation_th": "A. ผิด — การกรอง MAC ไม่แก้โค้ดเฟิร์มแวร์ที่มีช่องโหว่\nB. ผิด — รหัสผ่าน WPA3 ที่ยาวขึ้นไม่แก้ช่องโหว่ในเฟิร์มแวร์ของจุดเชื่อมต่อ\nC. ถูก — ติดตั้งอัปเดตที่ตรวจสอบแหล่งที่มาและความเหมาะสมแล้วเพื่อแก้ช่องโหว่ จากนั้นยืนยันว่าระบบทำงานถูกต้อง\nD. ผิด — การเปลี่ยน SSID ไม่ได้แก้โค้ดเฟิร์มแวร์",
    "explanation_detail": {
      "correct": {
        "en": "Apply a firmware update whose source and suitability have been verified to address the known flaw, then verify operation.",
        "th": "ติดตั้งอัปเดตที่ตรวจสอบแหล่งที่มาและความเหมาะสมแล้วเพื่อแก้ช่องโหว่ จากนั้นยืนยันว่าระบบทำงานถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "MAC filtering does not remediate a firmware vulnerability.",
          "text_th": "การกรอง MAC ไม่แก้โค้ดเฟิร์มแวร์ที่มีช่องโหว่"
        },
        {
          "letter": "B",
          "text_en": "A longer WPA3 password does not fix vulnerable access-point firmware.",
          "text_th": "รหัสผ่าน WPA3 ที่ยาวขึ้นไม่แก้ช่องโหว่ในเฟิร์มแวร์ของจุดเชื่อมต่อ"
        },
        {
          "letter": "D",
          "text_en": "Changing the SSID does not correct firmware code.",
          "text_th": "การเปลี่ยน SSID ไม่ได้แก้โค้ดเฟิร์มแวร์"
        }
      ],
      "exam_tip": {
        "en": "Wireless encryption does not replace firmware vulnerability remediation.",
        "th": "การเข้ารหัสเครือข่ายไร้สายใช้แทนการแก้ช่องโหว่เฟิร์มแวร์ไม่ได้"
      }
    }
  },
  {
    "id": 1140,
    "dom": 4,
    "question": "An SDN controller defines policies but a test shows blocked flows are still allowed. Which response or conclusion BEST fits this situation?",
    "options": [
      "Disable tests",
      "Increase bandwidth",
      "Approve controller screenshot",
      "Check data-plane enforcement"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Disabling tests removes evidence without fixing the permitted flows.\nB. Incorrect: Bandwidth does not determine whether access policy is enforced.\nC. Incorrect: A controller screenshot shows intended configuration rather than actual forwarding behavior.\nD. Correct: Verify that data-plane devices implement the controller policy and actually reject prohibited flows.",
    "short_explanation_en": "Verify that data-plane devices implement the controller policy and actually reject prohibited flows.",
    "question_th": "ตัวควบคุม SDN กำหนดนโยบายแล้ว แต่ผลทดสอบพบว่าทราฟฟิกที่นโยบายห้ามยังผ่านได้ ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ปิดการทดสอบ",
      "เพิ่มแบนด์วิดท์",
      "อนุมัติโดยอาศัยภาพหน้าจอตัวควบคุม",
      "ตรวจการบังคับใช้นโยบายใน data plane"
    ],
    "explanation_th": "A. ผิด — การปิดการทดสอบทำให้ขาดหลักฐาน แต่ไม่ได้หยุดทราฟฟิกที่ควรถูกปฏิเสธ\nB. ผิด — แบนด์วิดท์ที่มากขึ้นไม่ทำให้อุปกรณ์บังคับใช้นโยบายเข้าถึงได้ถูกต้อง\nC. ผิด — ภาพหน้าจอแสดงค่าที่ตั้งใจตั้งไว้ ไม่ยืนยันพฤติกรรมการส่งต่อจริง\nD. ถูก — ต้องตรวจว่าอุปกรณ์ใน data plane ใช้กฎที่ตัวควบคุมกำหนดจริง และทดสอบว่าปฏิเสธทราฟฟิกที่ห้ามได้",
    "explanation_detail": {
      "correct": {
        "en": "Verify that data-plane devices implement the controller policy and actually reject prohibited flows.",
        "th": "ต้องตรวจว่าอุปกรณ์ใน data plane ใช้กฎที่ตัวควบคุมกำหนดจริง และทดสอบว่าปฏิเสธทราฟฟิกที่ห้ามได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling tests removes evidence without fixing the permitted flows.",
          "text_th": "การปิดการทดสอบทำให้ขาดหลักฐาน แต่ไม่ได้หยุดทราฟฟิกที่ควรถูกปฏิเสธ"
        },
        {
          "letter": "B",
          "text_en": "Bandwidth does not determine whether access policy is enforced.",
          "text_th": "แบนด์วิดท์ที่มากขึ้นไม่ทำให้อุปกรณ์บังคับใช้นโยบายเข้าถึงได้ถูกต้อง"
        },
        {
          "letter": "C",
          "text_en": "A controller screenshot shows intended configuration rather than actual forwarding behavior.",
          "text_th": "ภาพหน้าจอแสดงค่าที่ตั้งใจตั้งไว้ ไม่ยืนยันพฤติกรรมการส่งต่อจริง"
        }
      ],
      "exam_tip": {
        "en": "An SDN policy in the controller needs data-plane implementation and traffic testing.",
        "th": "นโยบาย SDN ในตัวควบคุมต้องถูกนำไปบังคับใช้ใน data plane และยืนยันด้วยการทดสอบทราฟฟิก"
      }
    }
  },
  {
    "id": 1075,
    "dom": 4,
    "question": "A real-time sensor application sends independent samples. Late samples have no value, occasional loss is acceptable, and the application handles any recovery it needs. The design does not require transport-layer ordered retransmission. Which transport best matches these stated needs?",
    "options": [
      "TCP, because retransmitting every missing sample is required here",
      "UDP, which does not itself require reliable ordered delivery",
      "TCP, because choosing it supplies payload encryption",
      "UDP, because it guarantees every sample arrives within a deadline"
    ],
    "correct_idx": 1,
    "explanation": "UDP fits the stated datagram tradeoff. The application must provide any needed recovery and security; UDP is not a confidentiality service.\n\nA: The scenario explicitly does not require transport-level ordered retransmission of late samples.\nC: TCP does not by itself supply confidentiality.\nD: UDP provides no such delivery or timing guarantee.",
    "short_explanation_en": "UDP fits the stated datagram tradeoff. The application must provide any needed recovery and security; UDP is not a confidentiality service.",
    "question_th": "แอปพลิเคชันเซนเซอร์เวลาจริงส่งตัวอย่างที่เป็นอิสระกัน ตัวอย่างที่มาช้าไม่มีประโยชน์ ยอมให้สูญหายบางครั้งได้ และแอปพลิเคชันจัดการการกู้คืนที่ต้องการเอง การออกแบบไม่ต้องการการส่งซ้ำแบบเรียงลำดับจากชั้นขนส่ง โปรโตคอลขนส่งใดตรงความต้องการที่ระบุที่สุด?",
    "options_th": [
      "TCP เพราะกรณีนี้ต้องส่งซ้ำทุกตัวอย่างที่หาย",
      "UDP ซึ่งไม่ได้กำหนดให้ต้องส่งถึงอย่างเชื่อถือได้ตามลำดับด้วยตัวเอง",
      "TCP เพราะเลือกแล้วจะได้การเข้ารหัสเพย์โหลด",
      "UDP เพราะรับประกันว่าทุกตัวอย่างถึงภายในกำหนด"
    ],
    "explanation_th": "UDP ตรงการแลกเปลี่ยนแบบเดตาแกรมตามที่ระบุ แอปพลิเคชันต้องจัดการการกู้คืนและความปลอดภัยที่ต้องการ ส่วน UDP ไม่ใช่บริการรักษาความลับ\n\nA: โจทย์ระบุชัดว่าไม่ต้องการให้ชั้นขนส่งส่งซ้ำตามลำดับสำหรับตัวอย่างที่มาช้า\nC: TCP ไม่ได้ให้การรักษาความลับด้วยตัวเอง\nD: UDP ไม่รับประกันการส่งถึงหรือเวลาตามที่อ้าง",
    "explanation_detail": {
      "correct": {
        "en": "UDP fits the stated datagram tradeoff. The application must provide any needed recovery and security; UDP is not a confidentiality service.",
        "th": "UDP ตรงการแลกเปลี่ยนแบบเดตาแกรมตามที่ระบุ แอปพลิเคชันต้องจัดการการกู้คืนและความปลอดภัยที่ต้องการ ส่วน UDP ไม่ใช่บริการรักษาความลับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The scenario explicitly does not require transport-level ordered retransmission of late samples.",
          "text_th": "โจทย์ระบุชัดว่าไม่ต้องการให้ชั้นขนส่งส่งซ้ำตามลำดับสำหรับตัวอย่างที่มาช้า"
        },
        {
          "letter": "C",
          "text_en": "TCP does not by itself supply confidentiality.",
          "text_th": "TCP ไม่ได้ให้การรักษาความลับด้วยตัวเอง"
        },
        {
          "letter": "D",
          "text_en": "UDP provides no such delivery or timing guarantee.",
          "text_th": "UDP ไม่รับประกันการส่งถึงหรือเวลาตามที่อ้าง"
        }
      ]
    }
  },
  {
    "id": 1218,
    "dom": 4,
    "question": "Logs arrive at the SIEM but server clocks differ. Which change addresses the actual problem?",
    "options": [
      "Increase Syslog capacity",
      "Synchronize with approved NTP",
      "Use SFTP copies",
      "Poll SNMP more often"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — Messages already arrive; collection capacity does not correct clock drift.; B. Correct — Synchronize systems with an approved NTP source to correct inconsistent event timestamps.; C. Incorrect — Copying logs with SFTP does not synchronize their source clocks.; D. Incorrect — More SNMP polling does not adjust server time.",
    "short_explanation_en": "Synchronize systems with an approved NTP source to correct inconsistent event timestamps.",
    "question_th": "ล็อกส่งถึง SIEM แล้ว แต่นาฬิกาของเซิร์ฟเวอร์แต่ละเครื่องไม่ตรงกัน การเปลี่ยนแปลงใดแก้ปัญหาที่แท้จริง?",
    "options_th": [
      "เพิ่มความสามารถรับข้อมูล Syslog",
      "ซิงก์เวลากับแหล่ง NTP ที่ได้รับอนุมัติ",
      "ใช้ SFTP คัดลอกล็อก",
      "สอบถาม SNMP ให้ถี่ขึ้น"
    ],
    "explanation_th": "A. ผิด — ข้อความส่งมาถึงแล้ว ความสามารถรับข้อมูลที่เพิ่มขึ้นไม่ได้แก้นาฬิกาที่คลาดเคลื่อน; B. ถูก — ควรซิงก์เวลากับแหล่ง NTP ที่ได้รับอนุมัติ เพื่อแก้เวลาที่บันทึกเหตุการณ์ไม่สอดคล้องกัน; C. ผิด — การคัดลอกล็อกด้วย SFTP ไม่ได้ซิงก์นาฬิกาของระบบต้นทาง; D. ผิด — การสอบถาม SNMP ถี่ขึ้นไม่ได้ปรับเวลาของเซิร์ฟเวอร์",
    "explanation_detail": {
      "correct": {
        "en": "Synchronize systems with an approved NTP source to correct inconsistent event timestamps.",
        "th": "ควรซิงก์เวลากับแหล่ง NTP ที่ได้รับอนุมัติ เพื่อแก้เวลาที่บันทึกเหตุการณ์ไม่สอดคล้องกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Messages already arrive; collection capacity does not correct clock drift.",
          "text_th": "ข้อความส่งมาถึงแล้ว ความสามารถรับข้อมูลที่เพิ่มขึ้นไม่ได้แก้นาฬิกาที่คลาดเคลื่อน"
        },
        {
          "letter": "C",
          "text_en": "Copying logs with SFTP does not synchronize their source clocks.",
          "text_th": "การคัดลอกล็อกด้วย SFTP ไม่ได้ซิงก์นาฬิกาของระบบต้นทาง"
        },
        {
          "letter": "D",
          "text_en": "More SNMP polling does not adjust server time.",
          "text_th": "การสอบถาม SNMP ถี่ขึ้นไม่ได้ปรับเวลาของเซิร์ฟเวอร์"
        }
      ],
      "exam_tip": {
        "en": "Reliable event correlation needs consistent source-system clocks as well as successful log delivery.",
        "th": "การเชื่อมโยงเหตุการณ์อย่างเชื่อถือได้ต้องอาศัยทั้งนาฬิกาต้นทางที่ตรงกันและการส่งล็อกสำเร็จ"
      }
    }
  },
  {
    "id": 1213,
    "dom": 4,
    "question": "A NAT gateway translates addresses but an unwanted inbound flow is still permitted by policy. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add address translations",
      "Change subnet label",
      "Increase DNS TTL",
      "Restrict firewall policy"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — More address translations do not correct the permissive access policy.; B. Incorrect — A subnet label does not enforce restrictions.; C. Incorrect — DNS TTL does not enforce inbound authorization.; D. Correct — Restrict the firewall policy; address translation alone does not provide the required access enforcement.",
    "short_explanation_en": "Restrict the firewall policy; address translation alone does not provide the required access enforcement.",
    "question_th": "เกตเวย์ NAT แปลงที่อยู่แล้ว แต่นโยบายยังอนุญาตทราฟฟิกขาเข้าที่ไม่ต้องการ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มรายการแปลงที่อยู่",
      "เปลี่ยนป้ายชื่อซับเน็ต",
      "เพิ่มค่า TTL ของ DNS",
      "ปรับนโยบายไฟร์วอลล์ให้จำกัดการเข้าถึง"
    ],
    "explanation_th": "A. ผิด — รายการแปลงที่อยู่ที่เพิ่มขึ้นไม่ได้แก้นโยบายการเข้าถึงที่อนุญาตกว้างเกินไป; B. ผิด — ป้ายชื่อซับเน็ตไม่ได้บังคับข้อจำกัดการสื่อสาร; C. ผิด — TTL ของ DNS ไม่ได้บังคับสิทธิ์การเชื่อมต่อขาเข้า; D. ถูก — ควรจำกัดนโยบายไฟร์วอลล์ การแปลงที่อยู่เพียงอย่างเดียวไม่ได้บังคับข้อจำกัดการเข้าถึงตามที่ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "Restrict the firewall policy; address translation alone does not provide the required access enforcement.",
        "th": "ควรจำกัดนโยบายไฟร์วอลล์ การแปลงที่อยู่เพียงอย่างเดียวไม่ได้บังคับข้อจำกัดการเข้าถึงตามที่ต้องการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More address translations do not correct the permissive access policy.",
          "text_th": "รายการแปลงที่อยู่ที่เพิ่มขึ้นไม่ได้แก้นโยบายการเข้าถึงที่อนุญาตกว้างเกินไป"
        },
        {
          "letter": "B",
          "text_en": "A subnet label does not enforce restrictions.",
          "text_th": "ป้ายชื่อซับเน็ตไม่ได้บังคับข้อจำกัดการสื่อสาร"
        },
        {
          "letter": "C",
          "text_en": "DNS TTL does not enforce inbound authorization.",
          "text_th": "TTL ของ DNS ไม่ได้บังคับสิทธิ์การเชื่อมต่อขาเข้า"
        }
      ],
      "exam_tip": {
        "en": "Address translation and traffic authorization are distinct functions, even on the same gateway.",
        "th": "การแปลงที่อยู่และการอนุญาตทราฟฟิกเป็นคนละหน้าที่ แม้อยู่บนเกตเวย์เครื่องเดียวกัน"
      }
    }
  },
  {
    "id": 1254,
    "dom": 4,
    "question": "A managed laptop is compliant, but its user requests a database outside their job role. What should a zero trust policy do?",
    "question_th": "แล็ปท็อปที่องค์กรจัดการผ่านเกณฑ์ความปลอดภัยแล้ว แต่ผู้ใช้ขอเข้าฐานข้อมูลที่อยู่นอกหน้าที่งานของตน นโยบาย Zero Trust ควรตัดสินอย่างไร?",
    "options": [
      "Deny access unless the user has appropriate authorization",
      "Allow because the request is internal",
      "Allow because the device is compliant",
      "Grant a permanent exception"
    ],
    "options_th": [
      "ปฏิเสธ เว้นแต่ผู้ใช้มีสิทธิ์เข้าถึงที่เหมาะสม",
      "อนุญาตเพราะเป็นคำขอจากเครือข่ายภายใน",
      "อนุญาตเพราะอุปกรณ์ผ่านเกณฑ์แล้ว",
      "ให้ข้อยกเว้นถาวร"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Device compliance is one input to policy, not permission to every resource. The user must also have a legitimate authorized need for this database; otherwise access is denied.\nB. Incorrect: Zero trust does not grant implicit trust from an internal network location. An internal request still needs resource-specific authorization.\nC. Incorrect: A compliant device may be used by someone with no business need for the database. Endpoint health does not establish that user's entitlement.\nD. Incorrect: A permanent exception bypasses the missing authorization without a justified need or review. Exceptions should be governed, scoped and time-limited when warranted.",
    "short_explanation_en": "Device compliance is one input to policy, not permission to every resource. The user must also have a legitimate authorized need for this database; otherwise access is denied.",
    "explanation_th": "A. ถูก: การที่อุปกรณ์ผ่านเกณฑ์เป็นข้อมูลหนึ่งสำหรับตัดสินนโยบาย ไม่ใช่สิทธิ์เข้าทุกทรัพยากร ผู้ใช้ต้องมีความจำเป็นและสิทธิ์ที่ถูกต้องสำหรับฐานข้อมูลนี้ด้วย มิฉะนั้นต้องปฏิเสธ\nB. ผิด: Zero Trust ไม่ให้ความเชื่อถือโดยอัตโนมัติจากการอยู่ในเครือข่ายภายใน คำขอภายในยังต้องมีสิทธิ์เฉพาะทรัพยากร\nC. ผิด: อุปกรณ์ที่ผ่านเกณฑ์อาจถูกใช้โดยผู้ที่ไม่มีความจำเป็นต้องใช้ฐานข้อมูล สถานะความปลอดภัยของเครื่องไม่ได้สร้างสิทธิ์ของผู้ใช้นั้น\nD. ผิด: ข้อยกเว้นถาวรข้ามเงื่อนไขสิทธิ์ที่ขาดไปโดยไม่มีความจำเป็นหรือการทบทวนรองรับ หากจำเป็นต้องยกเว้น ควรควบคุมขอบเขตและกำหนดเวลาตามกระบวนการ",
    "explanation_detail": {
      "correct": {
        "en": "Device compliance is one input to policy, not permission to every resource. The user must also have a legitimate authorized need for this database; otherwise access is denied.",
        "th": "การที่อุปกรณ์ผ่านเกณฑ์เป็นข้อมูลหนึ่งสำหรับตัดสินนโยบาย ไม่ใช่สิทธิ์เข้าทุกทรัพยากร ผู้ใช้ต้องมีความจำเป็นและสิทธิ์ที่ถูกต้องสำหรับฐานข้อมูลนี้ด้วย มิฉะนั้นต้องปฏิเสธ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Zero trust does not grant implicit trust from an internal network location. An internal request still needs resource-specific authorization.",
          "text_th": "Zero Trust ไม่ให้ความเชื่อถือโดยอัตโนมัติจากการอยู่ในเครือข่ายภายใน คำขอภายในยังต้องมีสิทธิ์เฉพาะทรัพยากร"
        },
        {
          "letter": "C",
          "text_en": "A compliant device may be used by someone with no business need for the database. Endpoint health does not establish that user's entitlement.",
          "text_th": "อุปกรณ์ที่ผ่านเกณฑ์อาจถูกใช้โดยผู้ที่ไม่มีความจำเป็นต้องใช้ฐานข้อมูล สถานะความปลอดภัยของเครื่องไม่ได้สร้างสิทธิ์ของผู้ใช้นั้น"
        },
        {
          "letter": "D",
          "text_en": "A permanent exception bypasses the missing authorization without a justified need or review. Exceptions should be governed, scoped and time-limited when warranted.",
          "text_th": "ข้อยกเว้นถาวรข้ามเงื่อนไขสิทธิ์ที่ขาดไปโดยไม่มีความจำเป็นหรือการทบทวนรองรับ หากจำเป็นต้องยกเว้น ควรควบคุมขอบเขตและกำหนดเวลาตามกระบวนการ"
        }
      ],
      "exam_tip": {
        "en": "Evaluate subject authorization, device state and resource policy together; success on one factor does not satisfy all others.",
        "th": "ประเมินสิทธิ์ของผู้ขอ สถานะอุปกรณ์ และนโยบายทรัพยากรร่วมกัน การผ่านเงื่อนไขหนึ่งไม่ได้ทำให้ผ่านทุกเงื่อนไข"
      }
    }
  },
  {
    "id": 685,
    "dom": 4,
    "question": "A DMZ web service may send required requests to an internal application, which may query a database. All other new connections between these zones are denied. The team confirms that the rules match this policy. Which assessment of the remaining protection needs is MOST appropriate?",
    "options": [
      "Encrypting the inter-zone connections would remove the need for application-request validation",
      "Default denial of other connections also validates requests carried on the permitted paths",
      "A clean known-signature scan at the perimeter would establish authorization for internal calls",
      "An attack could abuse the permitted application path if application controls fail"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Segmentation constrains paths but does not establish that every permitted request is authorized or safe. Application/data controls and monitoring remain relevant on required paths. Option A is incorrect: Encryption protects communication in transit but can also carry a malicious request; application-level validation and authorization remain separate needs. Option B is incorrect: A network permission decision does not itself validate the content or resource authorization of each application request. Option C is incorrect: Recognizing known attack patterns does not establish that each permitted internal call is authorized, nor exclude unfamiliar abuse.",
    "short_explanation_en": "Segmentation limits reachability; application controls still protect requests on necessary paths.",
    "question_th": "เว็บใน DMZ ส่งคำขอที่จำเป็นไปยังแอปภายในได้ และแอป Query ฐานข้อมูลได้ การเริ่มเชื่อมต่ออื่นระหว่าง Zone ถูกปฏิเสธ ทีมตรวจแล้วว่ากฎตรงตามนโยบายนี้ การประเมินความต้องการป้องกันที่เหลือใดเหมาะสมที่สุด?",
    "options_th": [
      "การเข้ารหัสระหว่าง Zone จะทำให้ไม่ต้องตรวจยืนยันคำขอของแอป",
      "การปฏิเสธการเชื่อมต่ออื่นโดยปริยายตรวจยืนยันคำขอบนเส้นทางที่อนุญาตด้วย",
      "ผลตรวจ Signature ที่ขอบเครือข่ายซึ่งไม่พบการโจมตีจะยืนยันสิทธิ์ของคำขอภายใน",
      "การโจมตีอาจใช้เส้นทางแอปที่อนุญาตหากมาตรการของแอปล้มเหลว"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: Segmentation จำกัดเส้นทาง แต่ไม่ได้ยืนยันว่าทุกคำขอที่ผ่านได้รับอนุญาตหรือปลอดภัย มาตรการแอป/ข้อมูลและการติดตามยังจำเป็นบนเส้นทางที่ต้องใช้\n- ข้อ A ไม่ถูกต้อง: การเข้ารหัสป้องกันการสื่อสารระหว่างทางแต่ยังส่งคำขออันตรายได้ การตรวจคำขอและ Authorization ระดับแอปยังเป็นความต้องการแยกต่างหาก\n- ข้อ B ไม่ถูกต้อง: การตัดสินอนุญาตระดับเครือข่ายไม่ได้ตรวจเนื้อหาหรือสิทธิ์ทรัพยากรของทุกคำขอในแอปในตัว\n- ข้อ C ไม่ถูกต้อง: การตรวจรูปแบบโจมตีที่รู้จักไม่ได้ยืนยันว่าทุกคำขอภายในที่ผ่านได้รับอนุญาต หรือขจัดการใช้ผิดที่ไม่เคยรู้จัก",
    "explanation_detail": {
      "correct": {
        "en": "Segmentation constrains paths but does not establish that every permitted request is authorized or safe. Application/data controls and monitoring remain relevant on required paths.",
        "th": "Segmentation จำกัดเส้นทาง แต่ไม่ได้ยืนยันว่าทุกคำขอที่ผ่านได้รับอนุญาตหรือปลอดภัย มาตรการแอป/ข้อมูลและการติดตามยังจำเป็นบนเส้นทางที่ต้องใช้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Encryption protects communication in transit but can also carry a malicious request; application-level validation and authorization remain separate needs.",
          "text_th": "การเข้ารหัสป้องกันการสื่อสารระหว่างทางแต่ยังส่งคำขออันตรายได้ การตรวจคำขอและ Authorization ระดับแอปยังเป็นความต้องการแยกต่างหาก"
        },
        {
          "letter": "B",
          "text_en": "A network permission decision does not itself validate the content or resource authorization of each application request.",
          "text_th": "การตัดสินอนุญาตระดับเครือข่ายไม่ได้ตรวจเนื้อหาหรือสิทธิ์ทรัพยากรของทุกคำขอในแอปในตัว"
        },
        {
          "letter": "C",
          "text_en": "Recognizing known attack patterns does not establish that each permitted internal call is authorized, nor exclude unfamiliar abuse.",
          "text_th": "การตรวจรูปแบบโจมตีที่รู้จักไม่ได้ยืนยันว่าทุกคำขอภายในที่ผ่านได้รับอนุญาต หรือขจัดการใช้ผิดที่ไม่เคยรู้จัก"
        }
      ]
    }
  },
  {
    "id": 1237,
    "dom": 4,
    "question": "A company requires all remote internet traffic to pass through its corporate security gateway. Which VPN configuration meets this requirement?",
    "question_th": "องค์กรกำหนดให้ข้อมูลที่พนักงานระยะไกลส่งไปยังอินเทอร์เน็ตทั้งหมดต้องผ่านเกตเวย์ความปลอดภัยขององค์กร การตั้งค่า VPN ใดตรงตามข้อกำหนดนี้?",
    "options": [
      "Full tunnel",
      "Site-to-site tunnel for branches only",
      "Split tunnel",
      "Application proxy for payroll only"
    ],
    "options_th": [
      "ส่งข้อมูลทั้งหมดผ่านอุโมงค์ VPN (Full tunnel)",
      "ใช้อุโมงค์แบบไซต์ถึงไซต์สำหรับสำนักงานสาขาเท่านั้น",
      "แยกส่งเฉพาะบางข้อมูลผ่านอุโมงค์ VPN (Split tunnel)",
      "ใช้พร็อกซีเฉพาะแอปพลิเคชันเงินเดือน"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Full tunneling sends the remote client's internet traffic through the VPN so it can traverse the corporate security gateway. Routing and IPv4/IPv6 coverage must be configured to prevent bypass.\nB. Incorrect: A branch-only site-to-site tunnel carries traffic between branch gateways. It does not make a remote employee's internet traffic use the corporate gateway.\nC. Incorrect: Split tunneling sends selected destinations through the VPN and allows other traffic to leave directly, which conflicts with the all-internet-traffic requirement.\nD. Incorrect: A payroll-only proxy handles that application's traffic, leaving other internet applications outside its path.",
    "short_explanation_en": "Full tunneling sends the remote client's internet traffic through the VPN so it can traverse the corporate security gateway. Routing and IPv4/IPv6 coverage must be configured to prevent bypass.",
    "explanation_th": "A. ถูก: Full tunnel ส่งข้อมูลอินเทอร์เน็ตของไคลเอนต์ระยะไกลผ่าน VPN เพื่อให้ผ่านเกตเวย์ความปลอดภัยขององค์กร ต้องกำหนดเส้นทางและครอบคลุมทั้ง IPv4/IPv6 ที่ใช้เพื่อป้องกันเส้นทางเลี่ยง\nB. ผิด: อุโมงค์ไซต์ถึงไซต์สำหรับสาขาขนส่งข้อมูลระหว่างเกตเวย์สาขา ไม่ได้ทำให้ข้อมูลอินเทอร์เน็ตของพนักงานระยะไกลผ่านเกตเวย์องค์กร\nC. ผิด: Split tunnel ส่งเฉพาะปลายทางที่เลือกผ่าน VPN และให้ข้อมูลอื่นออกอินเทอร์เน็ตโดยตรง จึงขัดกับข้อกำหนดให้ข้อมูลอินเทอร์เน็ตทั้งหมดผ่านองค์กร\nD. ผิด: พร็อกซีเฉพาะระบบเงินเดือนจัดการเพียงข้อมูลของแอปพลิเคชันนั้น แอปพลิเคชันอินเทอร์เน็ตอื่นจึงไม่จำเป็นต้องผ่านพร็อกซีนี้",
    "explanation_detail": {
      "correct": {
        "en": "Full tunneling sends the remote client's internet traffic through the VPN so it can traverse the corporate security gateway. Routing and IPv4/IPv6 coverage must be configured to prevent bypass.",
        "th": "Full tunnel ส่งข้อมูลอินเทอร์เน็ตของไคลเอนต์ระยะไกลผ่าน VPN เพื่อให้ผ่านเกตเวย์ความปลอดภัยขององค์กร ต้องกำหนดเส้นทางและครอบคลุมทั้ง IPv4/IPv6 ที่ใช้เพื่อป้องกันเส้นทางเลี่ยง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A branch-only site-to-site tunnel carries traffic between branch gateways. It does not make a remote employee's internet traffic use the corporate gateway.",
          "text_th": "อุโมงค์ไซต์ถึงไซต์สำหรับสาขาขนส่งข้อมูลระหว่างเกตเวย์สาขา ไม่ได้ทำให้ข้อมูลอินเทอร์เน็ตของพนักงานระยะไกลผ่านเกตเวย์องค์กร"
        },
        {
          "letter": "C",
          "text_en": "Split tunneling sends selected destinations through the VPN and allows other traffic to leave directly, which conflicts with the all-internet-traffic requirement.",
          "text_th": "Split tunnel ส่งเฉพาะปลายทางที่เลือกผ่าน VPN และให้ข้อมูลอื่นออกอินเทอร์เน็ตโดยตรง จึงขัดกับข้อกำหนดให้ข้อมูลอินเทอร์เน็ตทั้งหมดผ่านองค์กร"
        },
        {
          "letter": "D",
          "text_en": "A payroll-only proxy handles that application's traffic, leaving other internet applications outside its path.",
          "text_th": "พร็อกซีเฉพาะระบบเงินเดือนจัดการเพียงข้อมูลของแอปพลิเคชันนั้น แอปพลิเคชันอินเทอร์เน็ตอื่นจึงไม่จำเป็นต้องผ่านพร็อกซีนี้"
        }
      ],
      "exam_tip": {
        "en": "The full-versus-split distinction is about which traffic enters the tunnel, not the strength of the encryption.",
        "th": "ความแตกต่างระหว่าง full tunnel และ split tunnel อยู่ที่ข้อมูลใดเข้าอุโมงค์ ไม่ใช่ความแข็งแรงของการเข้ารหัส"
      }
    }
  },
  {
    "id": 1242,
    "dom": 4,
    "question": "An IoT vendor ends security updates for a device that remains necessary for now. Which plan best handles the risk?",
    "question_th": "ผู้ผลิต IoT ยุติการออกอัปเดตความปลอดภัยให้อุปกรณ์หนึ่ง แต่ยังจำเป็นต้องใช้อุปกรณ์นี้ในขณะนี้ แผนใดจัดการความเสี่ยงได้ดีที่สุด?",
    "options": [
      "Treat the last update as permanent protection",
      "Limit connectivity and plan replacement",
      "Move the device to a public network",
      "Disable alerts for the device"
    ],
    "options_th": [
      "ถือว่าอัปเดตครั้งสุดท้ายป้องกันได้ตลอดไป",
      "จำกัดการเชื่อมต่อและวางแผนเปลี่ยนอุปกรณ์",
      "ย้ายอุปกรณ์ไปเครือข่ายสาธารณะ",
      "ปิดการแจ้งเตือนของอุปกรณ์"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: The last update fixes only known issues covered at that time. New vulnerabilities may remain unpatched after support ends.\nB. Correct: Restricting connectivity and monitoring provide interim risk reduction, while a replacement plan addresses the longer-term lack of security fixes. Continued use still requires explicit risk assessment.\nC. Incorrect: A public network may make an unsupported device reachable by more attackers. Moving it there does not restore vendor patch support.\nD. Incorrect: Disabling alerts removes evidence of exploitation and abnormal behavior. It suppresses visibility without reducing the underlying vulnerability.",
    "short_explanation_en": "Restricting connectivity and monitoring provide interim risk reduction, while a replacement plan addresses the longer-term lack of security fixes. Continued use still requires explicit risk assessment.",
    "explanation_th": "A. ผิด: อัปเดตครั้งสุดท้ายแก้ได้เฉพาะปัญหาที่ครอบคลุมในขณะนั้น ช่องโหว่ใหม่อาจไม่ได้รับการแก้ไขหลังสิ้นสุดการสนับสนุน\nB. ถูก: การจำกัดการเชื่อมต่อและเฝ้าติดตามช่วยลดความเสี่ยงชั่วคราว ส่วนแผนเปลี่ยนอุปกรณ์แก้ปัญหาการไม่มีอัปเดตระยะยาว การใช้งานต่อยังต้องผ่านการประเมินความเสี่ยงอย่างชัดเจน\nC. ผิด: เครือข่ายสาธารณะอาจทำให้อุปกรณ์ที่หมดการสนับสนุนถูกเข้าถึงโดยผู้โจมตีมากขึ้น การย้ายเครือข่ายไม่ได้ทำให้ผู้ผลิตกลับมาออกแพตช์\nD. ผิด: การปิดการแจ้งเตือนทำให้มองไม่เห็นหลักฐานการใช้ช่องโหว่และพฤติกรรมผิดปกติ เป็นการลดการมองเห็นโดยไม่ได้ลดช่องโหว่ที่มีอยู่",
    "explanation_detail": {
      "correct": {
        "en": "Restricting connectivity and monitoring provide interim risk reduction, while a replacement plan addresses the longer-term lack of security fixes. Continued use still requires explicit risk assessment.",
        "th": "การจำกัดการเชื่อมต่อและเฝ้าติดตามช่วยลดความเสี่ยงชั่วคราว ส่วนแผนเปลี่ยนอุปกรณ์แก้ปัญหาการไม่มีอัปเดตระยะยาว การใช้งานต่อยังต้องผ่านการประเมินความเสี่ยงอย่างชัดเจน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The last update fixes only known issues covered at that time. New vulnerabilities may remain unpatched after support ends.",
          "text_th": "อัปเดตครั้งสุดท้ายแก้ได้เฉพาะปัญหาที่ครอบคลุมในขณะนั้น ช่องโหว่ใหม่อาจไม่ได้รับการแก้ไขหลังสิ้นสุดการสนับสนุน"
        },
        {
          "letter": "C",
          "text_en": "A public network may make an unsupported device reachable by more attackers. Moving it there does not restore vendor patch support.",
          "text_th": "เครือข่ายสาธารณะอาจทำให้อุปกรณ์ที่หมดการสนับสนุนถูกเข้าถึงโดยผู้โจมตีมากขึ้น การย้ายเครือข่ายไม่ได้ทำให้ผู้ผลิตกลับมาออกแพตช์"
        },
        {
          "letter": "D",
          "text_en": "Disabling alerts removes evidence of exploitation and abnormal behavior. It suppresses visibility without reducing the underlying vulnerability.",
          "text_th": "การปิดการแจ้งเตือนทำให้มองไม่เห็นหลักฐานการใช้ช่องโหว่และพฤติกรรมผิดปกติ เป็นการลดการมองเห็นโดยไม่ได้ลดช่องโหว่ที่มีอยู่"
        }
      ],
      "exam_tip": {
        "en": "End of support is a lifecycle risk: combine temporary containment with a dated migration or replacement plan.",
        "th": "การสิ้นสุดการสนับสนุนเป็นความเสี่ยงตลอดอายุอุปกรณ์ ควรใช้การจำกัดความเสี่ยงชั่วคราวควบคู่กับแผนย้ายหรือเปลี่ยนที่มีกรอบเวลา"
      }
    }
  },
  {
    "id": 1260,
    "dom": 4,
    "question": "A SaaS customer discovers that former employees can still open shared documents. The provider operates the application normally. Who should first correct the tenant's sharing permissions?",
    "question_th": "ลูกค้า SaaS พบว่าอดีตพนักงานยังเปิดเอกสารที่แบ่งปันไว้ได้ โดยแอปพลิเคชันของผู้ให้บริการทำงานตามปกติ ใครควรแก้สิทธิ์แบ่งปันในสภาพแวดล้อมของลูกค้าก่อน?",
    "options": [
      "The customer tenant administrator",
      "The internet service provider",
      "The provider's hardware team",
      "The provider's hypervisor team"
    ],
    "options_th": [
      "ผู้ดูแลระบบเทแนนต์ของลูกค้า",
      "ผู้ให้บริการอินเทอร์เน็ต",
      "ทีมฮาร์ดแวร์ของผู้ให้บริการ SaaS",
      "ทีมไฮเปอร์ไวเซอร์ของผู้ให้บริการ SaaS"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The customer tenant administrator controls the tenant's identities and sharing configuration. They should remove inappropriate sharing and former-employee access, escalating to the provider if a platform fault prevents correction.\nB. Incorrect: The ISP provides connectivity, not document-sharing authorization within the SaaS tenant. Changing internet service cannot correct those permissions.\nC. Incorrect: The provider's hardware team maintains physical infrastructure. A tenant sharing-permission error is normally outside that team's control and responsibility.\nD. Incorrect: Hypervisor management isolates and operates virtual infrastructure. It does not set the customer's application-level document-sharing permissions.",
    "short_explanation_en": "The customer tenant administrator controls the tenant's identities and sharing configuration. They should remove inappropriate sharing and former-employee access, escalating to the provider if a platform fault prevents correction.",
    "explanation_th": "A. ถูก: ผู้ดูแลเทแนนต์ของลูกค้าควบคุมตัวตนและการตั้งค่าแบ่งปันของเทแนนต์ จึงควรลบการแบ่งปันที่ไม่เหมาะสมและสิทธิ์ของอดีตพนักงานก่อน หากข้อผิดพลาดแพลตฟอร์มขัดขวางการแก้ไขจึงส่งต่อผู้ให้บริการ\nB. ผิด: ผู้ให้บริการอินเทอร์เน็ตให้การเชื่อมต่อ ไม่ได้กำหนดสิทธิ์แบ่งปันเอกสารในเทแนนต์ SaaS การเปลี่ยนบริการอินเทอร์เน็ตจึงแก้สิทธิ์เหล่านี้ไม่ได้\nC. ผิด: ทีมฮาร์ดแวร์ของผู้ให้บริการดูแลโครงสร้างกายภาพ ข้อผิดพลาดสิทธิ์แบ่งปันในเทแนนต์จึงโดยปกติไม่อยู่ในอำนาจและหน้าที่ของทีมนี้\nD. ผิด: การจัดการไฮเปอร์ไวเซอร์ดูแลและแยกโครงสร้างเสมือน ไม่ได้ตั้งสิทธิ์แบ่งปันเอกสารในระดับแอปพลิเคชันให้ลูกค้า",
    "explanation_detail": {
      "correct": {
        "en": "The customer tenant administrator controls the tenant's identities and sharing configuration. They should remove inappropriate sharing and former-employee access, escalating to the provider if a platform fault prevents correction.",
        "th": "ผู้ดูแลเทแนนต์ของลูกค้าควบคุมตัวตนและการตั้งค่าแบ่งปันของเทแนนต์ จึงควรลบการแบ่งปันที่ไม่เหมาะสมและสิทธิ์ของอดีตพนักงานก่อน หากข้อผิดพลาดแพลตฟอร์มขัดขวางการแก้ไขจึงส่งต่อผู้ให้บริการ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "The ISP provides connectivity, not document-sharing authorization within the SaaS tenant. Changing internet service cannot correct those permissions.",
          "text_th": "ผู้ให้บริการอินเทอร์เน็ตให้การเชื่อมต่อ ไม่ได้กำหนดสิทธิ์แบ่งปันเอกสารในเทแนนต์ SaaS การเปลี่ยนบริการอินเทอร์เน็ตจึงแก้สิทธิ์เหล่านี้ไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "The provider's hardware team maintains physical infrastructure. A tenant sharing-permission error is normally outside that team's control and responsibility.",
          "text_th": "ทีมฮาร์ดแวร์ของผู้ให้บริการดูแลโครงสร้างกายภาพ ข้อผิดพลาดสิทธิ์แบ่งปันในเทแนนต์จึงโดยปกติไม่อยู่ในอำนาจและหน้าที่ของทีมนี้"
        },
        {
          "letter": "D",
          "text_en": "Hypervisor management isolates and operates virtual infrastructure. It does not set the customer's application-level document-sharing permissions.",
          "text_th": "การจัดการไฮเปอร์ไวเซอร์ดูแลและแยกโครงสร้างเสมือน ไม่ได้ตั้งสิทธิ์แบ่งปันเอกสารในระดับแอปพลิเคชันให้ลูกค้า"
        }
      ],
      "exam_tip": {
        "en": "SaaS transfers much application operation to the provider, while customers still govern their identities, data and available sharing controls.",
        "th": "SaaS ย้ายงานดำเนินการแอปพลิเคชันจำนวนมากไปยังผู้ให้บริการ แต่ลูกค้ายังต้องกำกับตัวตน ข้อมูล และการควบคุมการแบ่งปันที่ตนตั้งค่าได้"
      }
    }
  },
  {
    "id": 1209,
    "dom": 4,
    "question": "A SaaS administrator gives every employee administrator rights. Which party should correct the configuration?",
    "options": [
      "ISP",
      "Provider hardware team",
      "Data center guard",
      "Customer administrator"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — The ISP does not administer application user roles.; B. Incorrect — Provider hardware staff do not assign the customer's user privileges.; C. Incorrect — A data-center guard does not manage SaaS application permissions.; D. Correct — The customer administrator must correct customer-controlled user permissions and apply least privilege.",
    "short_explanation_en": "The customer administrator must correct customer-controlled user permissions and apply least privilege.",
    "question_th": "ผู้ดูแล SaaS ให้สิทธิ์ผู้ดูแลระบบแก่พนักงานทุกคน ใครควรแก้ไขการตั้งค่านี้?",
    "options_th": [
      "ผู้ให้บริการอินเทอร์เน็ต (ISP)",
      "ทีมฮาร์ดแวร์ของผู้ให้บริการ",
      "เจ้าหน้าที่รักษาความปลอดภัยศูนย์ข้อมูล",
      "ผู้ดูแลระบบของลูกค้า"
    ],
    "explanation_th": "A. ผิด — ISP ไม่ได้ดูแลบทบาทผู้ใช้ในแอปพลิเคชัน; B. ผิด — ทีมฮาร์ดแวร์ของผู้ให้บริการไม่ได้กำหนดสิทธิ์ผู้ใช้ของลูกค้า; C. ผิด — เจ้าหน้าที่รักษาความปลอดภัยศูนย์ข้อมูลไม่ได้จัดการสิทธิ์ในแอปพลิเคชัน SaaS; D. ถูก — ผู้ดูแลระบบของลูกค้าต้องแก้สิทธิ์ผู้ใช้ในส่วนที่ลูกค้าควบคุมและให้สิทธิ์เท่าที่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "The customer administrator must correct customer-controlled user permissions and apply least privilege.",
        "th": "ผู้ดูแลระบบของลูกค้าต้องแก้สิทธิ์ผู้ใช้ในส่วนที่ลูกค้าควบคุมและให้สิทธิ์เท่าที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The ISP does not administer application user roles.",
          "text_th": "ISP ไม่ได้ดูแลบทบาทผู้ใช้ในแอปพลิเคชัน"
        },
        {
          "letter": "B",
          "text_en": "Provider hardware staff do not assign the customer's user privileges.",
          "text_th": "ทีมฮาร์ดแวร์ของผู้ให้บริการไม่ได้กำหนดสิทธิ์ผู้ใช้ของลูกค้า"
        },
        {
          "letter": "C",
          "text_en": "A data-center guard does not manage SaaS application permissions.",
          "text_th": "เจ้าหน้าที่รักษาความปลอดภัยศูนย์ข้อมูลไม่ได้จัดการสิทธิ์ในแอปพลิเคชัน SaaS"
        }
      ],
      "exam_tip": {
        "en": "SaaS customers still manage their users and customer-controlled access settings.",
        "th": "ลูกค้า SaaS ยังต้องดูแลผู้ใช้และการตั้งค่าสิทธิ์ในส่วนที่ตนควบคุม"
      }
    }
  },
  {
    "id": 690,
    "dom": 4,
    "question": "After an approved firewall change, guest clients should reach the Internet but not an internal reporting service. Server clients should still reach that service. Which validation provides the BEST evidence that the change meets both security and business requirements?",
    "options": [
      "Test guest Internet access, guest denial to reporting, and server access to reporting",
      "Confirm Internet access from a guest client and close the change",
      "Check that the new rule description contains the approved change number",
      "Confirm the reporting service rejects one guest request without testing approved clients"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The three tests check the explicitly permitted and prohibited paths. Together they evaluate effective restriction and preservation of required service. Option B is incorrect: This checks one permitted path but neither the required denial nor continued reporting access from servers. Option C is incorrect: A traceable description is useful documentation but does not demonstrate effective permitted or denied traffic. Option D is incorrect: A denial alone could also result from breaking the service for every client; it does not prove legitimate access remains.",
    "short_explanation_en": "Validate both allowed and denied flows so containment does not silently break required service.",
    "question_th": "หลังเปลี่ยน Firewall ตามอนุมัติ Guest ควรเข้า Internet ได้แต่เข้า Reporting Service ภายในไม่ได้ ส่วน Server Client ต้องยังใช้บริการนี้ได้ การตรวจใดให้หลักฐานดีที่สุดว่าการเปลี่ยนตรงทั้งความปลอดภัยและงานธุรกิจ?",
    "options_th": [
      "ทดสอบ Guest ไป Internet, Guest ถูกปฏิเสธจากรายงาน และ Server เข้ารายงานได้",
      "ยืนยันว่า Guest เข้า Internet ได้แล้วปิดการเปลี่ยนแปลง",
      "ตรวจว่าคำอธิบายกฎใหม่มีเลขการเปลี่ยนแปลงที่อนุมัติ",
      "ยืนยันว่า Reporting Service ปฏิเสธ Guest หนึ่งคำขอโดยไม่ทดสอบ Client ที่อนุมัติ"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: ทั้งสามการทดสอบตรวจเส้นทางอนุญาตและห้ามตามที่ระบุ จึงประเมินทั้งข้อจำกัดที่มีผลจริงและการคงบริการจำเป็น\n- ข้อ B ไม่ถูกต้อง: วิธีนี้ตรวจเส้นทางอนุญาตหนึ่งเส้น แต่ไม่ตรวจสิ่งที่ต้องห้ามหรือการใช้รายงานจาก Server ต่อไป\n- ข้อ C ไม่ถูกต้อง: คำอธิบายที่ตรวจย้อนกลับได้มีประโยชน์ด้านเอกสาร แต่ไม่แสดงการอนุญาตหรือปฏิเสธทราฟฟิกที่มีผลจริง\n- ข้อ D ไม่ถูกต้อง: การปฏิเสธอย่างเดียวอาจเกิดจากบริการเสียสำหรับทุก Client จึงไม่พิสูจน์ว่างานที่ถูกต้องยังใช้ได้",
    "explanation_detail": {
      "correct": {
        "en": "The three tests check the explicitly permitted and prohibited paths. Together they evaluate effective restriction and preservation of required service.",
        "th": "ทั้งสามการทดสอบตรวจเส้นทางอนุญาตและห้ามตามที่ระบุ จึงประเมินทั้งข้อจำกัดที่มีผลจริงและการคงบริการจำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "This checks one permitted path but neither the required denial nor continued reporting access from servers.",
          "text_th": "วิธีนี้ตรวจเส้นทางอนุญาตหนึ่งเส้น แต่ไม่ตรวจสิ่งที่ต้องห้ามหรือการใช้รายงานจาก Server ต่อไป"
        },
        {
          "letter": "C",
          "text_en": "A traceable description is useful documentation but does not demonstrate effective permitted or denied traffic.",
          "text_th": "คำอธิบายที่ตรวจย้อนกลับได้มีประโยชน์ด้านเอกสาร แต่ไม่แสดงการอนุญาตหรือปฏิเสธทราฟฟิกที่มีผลจริง"
        },
        {
          "letter": "D",
          "text_en": "A denial alone could also result from breaking the service for every client; it does not prove legitimate access remains.",
          "text_th": "การปฏิเสธอย่างเดียวอาจเกิดจากบริการเสียสำหรับทุก Client จึงไม่พิสูจน์ว่างานที่ถูกต้องยังใช้ได้"
        }
      ]
    }
  },
  {
    "id": 1245,
    "dom": 4,
    "question": "A broad allow rule is evaluated before a specific deny rule in a first-match firewall. Restricted traffic still passes. What should change?",
    "question_th": "ไฟร์วอลล์ใช้กฎแรกที่ตรงกับข้อมูล โดยประเมินกฎอนุญาตแบบกว้างก่อนกฎปฏิเสธแบบเฉพาะ ทำให้ข้อมูลที่ต้องจำกัดยังผ่านได้ ควรแก้ไขอย่างไร?",
    "options": [
      "Change the server IP without updating rules",
      "Enable logging on the broad allow only",
      "Place the specific deny before the broad allow and test",
      "Add another deny below the allow"
    ],
    "options_th": [
      "เปลี่ยน IP ของเซิร์ฟเวอร์โดยไม่ปรับกฎ",
      "เปิดบันทึกล็อกเฉพาะกฎอนุญาตแบบกว้าง",
      "ย้ายกฎปฏิเสธแบบเฉพาะไว้ก่อนกฎอนุญาตแบบกว้าง แล้วทดสอบ",
      "เพิ่มกฎปฏิเสธอีกข้อไว้ใต้กฎอนุญาต"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Changing the server IP without updating policy may break legitimate access and does not fix the first-match ordering that shadows the deny rule.\nB. Incorrect: Logging can show that the broad allow matched, but it does not change the allow decision or cause the later deny rule to be evaluated.\nC. Correct: In a first-match rule set, evaluation stops at the first match. Putting the specific deny before the broad allow prevents the allow from shadowing it; testing confirms both restricted and legitimate traffic behave correctly.\nD. Incorrect: Another deny below the broad allow is also unreachable for traffic already allowed by the first matching rule. Repetition does not change precedence.",
    "short_explanation_en": "In a first-match rule set, evaluation stops at the first match. Putting the specific deny before the broad allow prevents the allow from shadowing it; testing confirms both restricted and legitimate traffic behave correctly.",
    "explanation_th": "A. ผิด: การเปลี่ยน IP โดยไม่ปรับนโยบายอาจทำให้การเข้าถึงที่ถูกต้องเสีย และไม่ได้แก้ลำดับกฎแบบตรงข้อแรกที่ทำให้กฎปฏิเสธไม่ถูกใช้\nB. ผิด: ล็อกอาจแสดงว่าข้อมูลตรงกับกฎอนุญาตแบบกว้าง แต่ไม่เปลี่ยนผลอนุญาตหรือทำให้ระบบประเมินกฎปฏิเสธที่อยู่ถัดลงไป\nC. ถูก: ชุดกฎแบบตรงข้อแรกหยุดประเมินเมื่อพบกฎที่ตรง การวางกฎปฏิเสธเฉพาะไว้ก่อนกฎอนุญาตกว้างจึงป้องกันการถูกบัง และการทดสอบยืนยันได้ว่าทั้งข้อมูลที่จำกัดและข้อมูลปกติได้รับการจัดการถูกต้อง\nD. ผิด: กฎปฏิเสธที่เพิ่มใต้กฎอนุญาตกว้างก็ยังไม่ถูกประเมินสำหรับข้อมูลที่อนุญาตไปแล้ว การเพิ่มกฎซ้ำไม่ได้เปลี่ยนลำดับความสำคัญ",
    "explanation_detail": {
      "correct": {
        "en": "In a first-match rule set, evaluation stops at the first match. Putting the specific deny before the broad allow prevents the allow from shadowing it; testing confirms both restricted and legitimate traffic behave correctly.",
        "th": "ชุดกฎแบบตรงข้อแรกหยุดประเมินเมื่อพบกฎที่ตรง การวางกฎปฏิเสธเฉพาะไว้ก่อนกฎอนุญาตกว้างจึงป้องกันการถูกบัง และการทดสอบยืนยันได้ว่าทั้งข้อมูลที่จำกัดและข้อมูลปกติได้รับการจัดการถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Changing the server IP without updating policy may break legitimate access and does not fix the first-match ordering that shadows the deny rule.",
          "text_th": "การเปลี่ยน IP โดยไม่ปรับนโยบายอาจทำให้การเข้าถึงที่ถูกต้องเสีย และไม่ได้แก้ลำดับกฎแบบตรงข้อแรกที่ทำให้กฎปฏิเสธไม่ถูกใช้"
        },
        {
          "letter": "B",
          "text_en": "Logging can show that the broad allow matched, but it does not change the allow decision or cause the later deny rule to be evaluated.",
          "text_th": "ล็อกอาจแสดงว่าข้อมูลตรงกับกฎอนุญาตแบบกว้าง แต่ไม่เปลี่ยนผลอนุญาตหรือทำให้ระบบประเมินกฎปฏิเสธที่อยู่ถัดลงไป"
        },
        {
          "letter": "D",
          "text_en": "Another deny below the broad allow is also unreachable for traffic already allowed by the first matching rule. Repetition does not change precedence.",
          "text_th": "กฎปฏิเสธที่เพิ่มใต้กฎอนุญาตกว้างก็ยังไม่ถูกประเมินสำหรับข้อมูลที่อนุญาตไปแล้ว การเพิ่มกฎซ้ำไม่ได้เปลี่ยนลำดับความสำคัญ"
        }
      ],
      "exam_tip": {
        "en": "For first-match policies, inspect overlapping rules and their order, then test allowed and denied examples.",
        "th": "สำหรับนโยบายที่ใช้กฎแรกที่ตรง ให้ตรวจการทับซ้อนและลำดับกฎ แล้วทดสอบตัวอย่างทั้งที่ควรอนุญาตและควรปฏิเสธ"
      }
    }
  },
  {
    "id": 1187,
    "dom": 4,
    "question": "A storage bucket containing private records uses encryption at rest but permits anonymous reads. Which response or conclusion BEST fits this situation?",
    "options": [
      "Correct bucket access policy",
      "Review physical locks only",
      "Rotate key only",
      "Increase storage capacity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Correct the bucket's access policy to prevent unauthorized anonymous reads.; B. Incorrect — Physical locks do not correct a cloud bucket's anonymous access policy.; C. Incorrect — Rotating a key alone does not revoke permitted anonymous reads.; D. Incorrect — Storage capacity does not restrict access.",
    "short_explanation_en": "Correct the bucket's access policy to prevent unauthorized anonymous reads.",
    "question_th": "บักเก็ตจัดเก็บระเบียนข้อมูลส่วนตัวมีการเข้ารหัสข้อมูลขณะจัดเก็บ แต่อนุญาตให้อ่านข้อมูลแบบไม่ระบุตัวตน ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "แก้ไขนโยบายสิทธิ์เข้าถึงบักเก็ต",
      "ตรวจสอบเฉพาะกุญแจล็อกทางกายภาพ",
      "เปลี่ยนกุญแจเข้ารหัสเพียงอย่างเดียว",
      "เพิ่มความจุจัดเก็บข้อมูล"
    ],
    "explanation_th": "A. ถูก — ควรแก้นโยบายสิทธิ์ของบักเก็ตเพื่อป้องกันการอ่านแบบไม่ระบุตัวตนโดยไม่มีสิทธิ์; B. ผิด — กุญแจล็อกทางกายภาพไม่ได้แก้นโยบายของบักเก็ตคลาวด์ที่เปิดให้อ่านได้; C. ผิด — การเปลี่ยนกุญแจเพียงอย่างเดียวไม่ได้เพิกถอนสิทธิ์อ่านแบบไม่ระบุตัวตนที่นโยบายยังอนุญาต; D. ผิด — ความจุที่เพิ่มขึ้นไม่ได้จำกัดผู้ที่เข้าถึงข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Correct the bucket's access policy to prevent unauthorized anonymous reads.",
        "th": "ควรแก้นโยบายสิทธิ์ของบักเก็ตเพื่อป้องกันการอ่านแบบไม่ระบุตัวตนโดยไม่มีสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Physical locks do not correct a cloud bucket's anonymous access policy.",
          "text_th": "กุญแจล็อกทางกายภาพไม่ได้แก้นโยบายของบักเก็ตคลาวด์ที่เปิดให้อ่านได้"
        },
        {
          "letter": "C",
          "text_en": "Rotating a key alone does not revoke permitted anonymous reads.",
          "text_th": "การเปลี่ยนกุญแจเพียงอย่างเดียวไม่ได้เพิกถอนสิทธิ์อ่านแบบไม่ระบุตัวตนที่นโยบายยังอนุญาต"
        },
        {
          "letter": "D",
          "text_en": "Storage capacity does not restrict access.",
          "text_th": "ความจุที่เพิ่มขึ้นไม่ได้จำกัดผู้ที่เข้าถึงข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Encryption at rest and access authorization address different risks.",
        "th": "การเข้ารหัสข้อมูลขณะจัดเก็บและการควบคุมสิทธิ์เข้าถึงจัดการความเสี่ยงต่างกัน"
      }
    }
  },
  {
    "id": 1214,
    "dom": 4,
    "question": "A stateless firewall allows outbound HTTPS but blocks replies. Which property explains this?",
    "options": [
      "TCP requires UDP replies",
      "Packets are evaluated independently",
      "DNS changes source ports",
      "TLS hides destination IP"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — TCP replies use TCP rather than requiring UDP.; B. Correct — A stateless firewall evaluates packets independently and does not automatically recognize return traffic as established state.; C. Incorrect — DNS does not determine the TCP reply-state behavior described.; D. Incorrect — TLS does not hide the routing IP headers from this firewall.",
    "short_explanation_en": "A stateless firewall evaluates packets independently and does not automatically recognize return traffic as established state.",
    "question_th": "ไฟร์วอลล์แบบไม่ติดตามสถานะอนุญาต HTTPS ขาออก แต่บล็อกแพ็กเก็ตตอบกลับ คุณสมบัติใดอธิบายปัญหานี้?",
    "options_th": [
      "TCP ต้องได้รับคำตอบผ่าน UDP",
      "ประเมินแพ็กเก็ตแต่ละรายการแยกกัน",
      "DNS เปลี่ยนพอร์ตต้นทาง",
      "TLS ซ่อน IP ปลายทาง"
    ],
    "explanation_th": "A. ผิด — แพ็กเก็ตตอบกลับของการเชื่อมต่อ TCP ใช้ TCP ไม่ได้บังคับให้ใช้ UDP; B. ถูก — ไฟร์วอลล์แบบไม่ติดตามสถานะตรวจแพ็กเก็ตแต่ละรายการแยกกัน จึงไม่รู้โดยอัตโนมัติว่าทราฟฟิกตอบกลับเป็นส่วนหนึ่งของการเชื่อมต่อที่สร้างไว้; C. ผิด — DNS ไม่ได้กำหนดพฤติกรรมการติดตามสถานะของแพ็กเก็ตตอบกลับ TCP; D. ผิด — TLS ไม่ได้ซ่อนส่วนหัว IP ที่ไฟร์วอลล์นี้ใช้ตรวจและกำหนดเส้นทาง",
    "explanation_detail": {
      "correct": {
        "en": "A stateless firewall evaluates packets independently and does not automatically recognize return traffic as established state.",
        "th": "ไฟร์วอลล์แบบไม่ติดตามสถานะตรวจแพ็กเก็ตแต่ละรายการแยกกัน จึงไม่รู้โดยอัตโนมัติว่าทราฟฟิกตอบกลับเป็นส่วนหนึ่งของการเชื่อมต่อที่สร้างไว้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "TCP replies use TCP rather than requiring UDP.",
          "text_th": "แพ็กเก็ตตอบกลับของการเชื่อมต่อ TCP ใช้ TCP ไม่ได้บังคับให้ใช้ UDP"
        },
        {
          "letter": "C",
          "text_en": "DNS does not determine the TCP reply-state behavior described.",
          "text_th": "DNS ไม่ได้กำหนดพฤติกรรมการติดตามสถานะของแพ็กเก็ตตอบกลับ TCP"
        },
        {
          "letter": "D",
          "text_en": "TLS does not hide the routing IP headers from this firewall.",
          "text_th": "TLS ไม่ได้ซ่อนส่วนหัว IP ที่ไฟร์วอลล์นี้ใช้ตรวจและกำหนดเส้นทาง"
        }
      ],
      "exam_tip": {
        "en": "Stateless filtering needs rules that explicitly accommodate the required return traffic.",
        "th": "การกรองแบบไม่ติดตามสถานะต้องมีกฎที่รองรับทราฟฟิกตอบกลับที่จำเป็นอย่างชัดเจน"
      }
    }
  },
  {
    "id": 676,
    "dom": 4,
    "question": "A partner endpoint accepts FTP upgraded with TLS using an AUTH command on its normal FTP control connection. A deployment team tries an SFTP-only client, which expects SSH transport. Which change addresses the protocol mismatch?",
    "options": [
      "Disable TLS on the partner endpoint and transfer the files in plain FTP",
      "Keep the SFTP-only client and change only its destination port",
      "Use an approved client supporting the endpoint's FTP-with-TLS negotiation",
      "Treat FTPS and SFTP as interchangeable names for the same transport"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. The server explicitly uses FTP/TLS negotiation rather than SSH. A client speaking that protocol addresses the mismatch; a port change alone cannot convert SFTP into FTPS. Option A is incorrect: This removes the stated protected-transfer mechanism instead of providing a compatible secure client. Option B is incorrect: Changing the port does not make an SSH-based client speak FTP with TLS negotiation. Option D is incorrect: FTPS adds TLS to FTP; SFTP uses SSH. Similar purposes do not imply wire-protocol compatibility.",
    "short_explanation_en": "Choose compatible secure-transfer protocols; FTPS and SFTP are different even when both protect files in transit.",
    "question_th": "ปลายทางของคู่ค้ารองรับ FTP ที่ยกระดับเป็น TLS ด้วยคำสั่ง AUTH บนการเชื่อมต่อควบคุม FTP ปกติ ทีมติดตั้งใช้ Client ที่รองรับเฉพาะ SFTP ซึ่งคาดหวัง SSH Transport การเปลี่ยนใดแก้ความไม่ตรงกันของ Protocol?",
    "options_th": [
      "ปิด TLS ของปลายทางคู่ค้าแล้วส่งไฟล์ด้วย FTP ที่ไม่เข้ารหัส",
      "คง Client ที่รองรับเฉพาะ SFTP แล้วเปลี่ยนเฉพาะ Destination Port",
      "ใช้ Client ที่อนุมัติและรองรับการเจรจา FTP พร้อม TLS ของปลายทาง",
      "ถือว่า FTPS และ SFTP เป็นชื่อที่ใช้แทนกันของ Transport เดียวกัน"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: เซิร์ฟเวอร์ระบุการเจรจา FTP/TLS แทน SSH การใช้ Client ที่สื่อสาร Protocol นั้นแก้ความไม่ตรงกันได้ การเปลี่ยน Port อย่างเดียวแปลง SFTP เป็น FTPS ไม่ได้\n- ข้อ A ไม่ถูกต้อง: วิธีนี้ยกเลิกการป้องกันที่ระบุ แทนที่จะใช้ Client ที่รองรับการส่งอย่างปลอดภัย\n- ข้อ B ไม่ถูกต้อง: การเปลี่ยน Port ไม่ทำให้ Client ที่ใช้ SSH สื่อสารแบบ FTP พร้อมเจรจา TLS ได้\n- ข้อ D ไม่ถูกต้อง: FTPS เพิ่ม TLS ให้ FTP ส่วน SFTP ใช้ SSH วัตถุประสงค์คล้ายกันไม่ได้แปลว่า Protocol ที่ใช้สื่อสารเข้ากันได้",
    "explanation_detail": {
      "correct": {
        "en": "The server explicitly uses FTP/TLS negotiation rather than SSH. A client speaking that protocol addresses the mismatch; a port change alone cannot convert SFTP into FTPS.",
        "th": "เซิร์ฟเวอร์ระบุการเจรจา FTP/TLS แทน SSH การใช้ Client ที่สื่อสาร Protocol นั้นแก้ความไม่ตรงกันได้ การเปลี่ยน Port อย่างเดียวแปลง SFTP เป็น FTPS ไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This removes the stated protected-transfer mechanism instead of providing a compatible secure client.",
          "text_th": "วิธีนี้ยกเลิกการป้องกันที่ระบุ แทนที่จะใช้ Client ที่รองรับการส่งอย่างปลอดภัย"
        },
        {
          "letter": "B",
          "text_en": "Changing the port does not make an SSH-based client speak FTP with TLS negotiation.",
          "text_th": "การเปลี่ยน Port ไม่ทำให้ Client ที่ใช้ SSH สื่อสารแบบ FTP พร้อมเจรจา TLS ได้"
        },
        {
          "letter": "D",
          "text_en": "FTPS adds TLS to FTP; SFTP uses SSH. Similar purposes do not imply wire-protocol compatibility.",
          "text_th": "FTPS เพิ่ม TLS ให้ FTP ส่วน SFTP ใช้ SSH วัตถุประสงค์คล้ายกันไม่ได้แปลว่า Protocol ที่ใช้สื่อสารเข้ากันได้"
        }
      ]
    }
  },
  {
    "id": 1247,
    "dom": 4,
    "question": "Employees use a shared Wi-Fi password. A former contractor knows it. Which change best supports individual revocation?",
    "question_th": "พนักงานใช้รหัสผ่าน Wi-Fi ร่วมกัน และอดีตผู้รับเหมาทราบรหัสผ่านนี้ การเปลี่ยนแปลงใดรองรับการเพิกถอนสิทธิ์เป็นรายบุคคลได้ดีที่สุด?",
    "options": [
      "Enterprise Wi-Fi with individual authentication",
      "Change the radio channel",
      "Use a longer shared password permanently",
      "Hide the network name"
    ],
    "options_th": [
      "ใช้ Wi-Fi แบบองค์กรที่พิสูจน์ตัวตนแยกเป็นรายบุคคล",
      "เปลี่ยนช่องสัญญาณวิทยุ",
      "ใช้รหัสผ่านร่วมที่ยาวขึ้นตลอดไป",
      "ซ่อนชื่อเครือข่าย"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Enterprise Wi-Fi with individual identities, such as 802.1X/EAP backed by per-user credentials or certificates, permits revoking the former contractor without replacing every user's shared secret.\nB. Incorrect: Changing radio channels can reduce interference. Anyone who retains valid shared credentials can still authenticate on the new channel.\nC. Incorrect: A longer shared password may resist guessing, but it remains one secret for everyone. Individual revocation still requires changing and redistributing that shared secret.\nD. Incorrect: Hiding the SSID does not revoke credentials or provide per-user identity; wireless activity can still reveal the network name.",
    "short_explanation_en": "Enterprise Wi-Fi with individual identities, such as 802.1X/EAP backed by per-user credentials or certificates, permits revoking the former contractor without replacing every user's shared secret.",
    "explanation_th": "A. ถูก: Wi-Fi แบบองค์กรที่มีตัวตนรายบุคคล เช่น 802.1X/EAP ที่ใช้ข้อมูลรับรองหรือใบรับรองแยกตามผู้ใช้ ช่วยเพิกถอนสิทธิ์อดีตผู้รับเหมาได้โดยไม่ต้องเปลี่ยนความลับร่วมของผู้ใช้ทุกคน\nB. ผิด: การเปลี่ยนช่องวิทยุอาจลดสัญญาณรบกวน แต่ผู้ที่ยังมีข้อมูลรับรองร่วมที่ถูกต้องก็ยังพิสูจน์ตัวตนผ่านช่องใหม่ได้\nC. ผิด: รหัสผ่านร่วมที่ยาวขึ้นอาจเดายากกว่าเดิม แต่ทุกคนยังใช้ความลับเดียวกัน การเพิกถอนรายบุคคลจึงยังต้องเปลี่ยนและแจกจ่ายความลับร่วมนั้นใหม่\nD. ผิด: การซ่อน SSID ไม่ได้เพิกถอนข้อมูลรับรองหรือสร้างตัวตนรายบุคคล และกิจกรรมไร้สายยังอาจเปิดเผยชื่อเครือข่ายได้",
    "explanation_detail": {
      "correct": {
        "en": "Enterprise Wi-Fi with individual identities, such as 802.1X/EAP backed by per-user credentials or certificates, permits revoking the former contractor without replacing every user's shared secret.",
        "th": "Wi-Fi แบบองค์กรที่มีตัวตนรายบุคคล เช่น 802.1X/EAP ที่ใช้ข้อมูลรับรองหรือใบรับรองแยกตามผู้ใช้ ช่วยเพิกถอนสิทธิ์อดีตผู้รับเหมาได้โดยไม่ต้องเปลี่ยนความลับร่วมของผู้ใช้ทุกคน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Changing radio channels can reduce interference. Anyone who retains valid shared credentials can still authenticate on the new channel.",
          "text_th": "การเปลี่ยนช่องวิทยุอาจลดสัญญาณรบกวน แต่ผู้ที่ยังมีข้อมูลรับรองร่วมที่ถูกต้องก็ยังพิสูจน์ตัวตนผ่านช่องใหม่ได้"
        },
        {
          "letter": "C",
          "text_en": "A longer shared password may resist guessing, but it remains one secret for everyone. Individual revocation still requires changing and redistributing that shared secret.",
          "text_th": "รหัสผ่านร่วมที่ยาวขึ้นอาจเดายากกว่าเดิม แต่ทุกคนยังใช้ความลับเดียวกัน การเพิกถอนรายบุคคลจึงยังต้องเปลี่ยนและแจกจ่ายความลับร่วมนั้นใหม่"
        },
        {
          "letter": "D",
          "text_en": "Hiding the SSID does not revoke credentials or provide per-user identity; wireless activity can still reveal the network name.",
          "text_th": "การซ่อน SSID ไม่ได้เพิกถอนข้อมูลรับรองหรือสร้างตัวตนรายบุคคล และกิจกรรมไร้สายยังอาจเปิดเผยชื่อเครือข่ายได้"
        }
      ],
      "exam_tip": {
        "en": "Individual revocation requires individually managed identities or credentials, not merely a stronger common secret.",
        "th": "การเพิกถอนสิทธิ์เป็นรายบุคคลต้องอาศัยตัวตนหรือข้อมูลรับรองที่จัดการแยกกัน ไม่ใช่เพียงทำความลับร่วมให้แข็งแรงขึ้น"
      }
    }
  },
  {
    "id": 1143,
    "dom": 4,
    "question": "An IaaS provider patches the hypervisor. An audit finds a vulnerable guest OS. What evidence is still needed?",
    "options": [
      "Cloud billing report",
      "Hypervisor patch report only",
      "Physical access report",
      "Verified guest OS remediation"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Billing reports do not demonstrate operating-system patching.\nB. Incorrect: A hypervisor patch report does not demonstrate guest OS remediation.\nC. Incorrect: Physical access evidence does not verify guest OS fixes.\nD. Correct: Verify guest OS remediation separately; IaaS hypervisor maintenance does not patch the customer's guest OS.",
    "short_explanation_en": "Verify guest OS remediation separately; IaaS hypervisor maintenance does not patch the customer's guest OS.",
    "question_th": "ผู้ให้บริการ IaaS ติดตั้งแพตช์ให้ hypervisor แล้ว แต่การตรวจประเมินพบช่องโหว่ในระบบปฏิบัติการของเครื่องเสมือน (guest OS) ยังต้องมีหลักฐานใด?",
    "options_th": [
      "รายงานค่าใช้จ่ายคลาวด์",
      "รายงานแพตช์ hypervisor เพียงอย่างเดียว",
      "รายงานการเข้าถึงพื้นที่ทางกายภาพ",
      "หลักฐานยืนยันการแก้ไขช่องโหว่ของ guest OS"
    ],
    "explanation_th": "A. ผิด — รายงานค่าใช้จ่ายไม่แสดงว่าระบบปฏิบัติการได้รับการแก้ไขช่องโหว่\nB. ผิด — แพตช์ hypervisor ไม่ยืนยันว่า guest OS ได้รับการแก้ไขด้วย เพราะเป็นคนละชั้นของระบบ\nC. ผิด — หลักฐานการเข้าถึงพื้นที่ทางกายภาพไม่ยืนยันผลแก้ช่องโหว่ใน guest OS\nD. ถูก — ต้องยืนยันการแก้ไข guest OS แยกต่างหาก เพราะการบำรุงรักษา hypervisor ของ IaaS ไม่ได้ติดตั้งแพตช์ให้ระบบปฏิบัติการของลูกค้า",
    "explanation_detail": {
      "correct": {
        "en": "Verify guest OS remediation separately; IaaS hypervisor maintenance does not patch the customer's guest OS.",
        "th": "ต้องยืนยันการแก้ไข guest OS แยกต่างหาก เพราะการบำรุงรักษา hypervisor ของ IaaS ไม่ได้ติดตั้งแพตช์ให้ระบบปฏิบัติการของลูกค้า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Billing reports do not demonstrate operating-system patching.",
          "text_th": "รายงานค่าใช้จ่ายไม่แสดงว่าระบบปฏิบัติการได้รับการแก้ไขช่องโหว่"
        },
        {
          "letter": "B",
          "text_en": "A hypervisor patch report does not demonstrate guest OS remediation.",
          "text_th": "แพตช์ hypervisor ไม่ยืนยันว่า guest OS ได้รับการแก้ไขด้วย เพราะเป็นคนละชั้นของระบบ"
        },
        {
          "letter": "C",
          "text_en": "Physical access evidence does not verify guest OS fixes.",
          "text_th": "หลักฐานการเข้าถึงพื้นที่ทางกายภาพไม่ยืนยันผลแก้ช่องโหว่ใน guest OS"
        }
      ],
      "exam_tip": {
        "en": "In IaaS, distinguish provider hypervisor maintenance from customer guest OS maintenance.",
        "th": "สำหรับ IaaS ให้แยกการบำรุงรักษา hypervisor ของผู้ให้บริการออกจาก guest OS ที่ลูกค้าดูแล"
      }
    }
  },
  {
    "id": 1235,
    "dom": 4,
    "question": "Two branch offices need continuous private communication over the internet. Employees should not have to start individual tunnels. Which design fits best?",
    "question_th": "สำนักงานสาขาสองแห่งต้องสื่อสารผ่านอินเทอร์เน็ตอย่างต่อเนื่องโดยรักษาความลับของข้อมูล และพนักงานไม่ควรต้องเปิดอุโมงค์ VPN แยกเป็นรายบุคคล การออกแบบใดเหมาะสมที่สุด?",
    "options": [
      "Remote-access VPN per employee",
      "Separate VLANs at each office",
      "Site-to-site VPN between gateways",
      "Public HTTPS portal only"
    ],
    "options_th": [
      "ใช้ VPN สำหรับเข้าถึงระยะไกลแยกตามพนักงานแต่ละคน",
      "สร้าง VLAN แยกกันภายในแต่ละสำนักงาน",
      "ใช้ VPN แบบไซต์ถึงไซต์ระหว่างเกตเวย์",
      "ใช้เฉพาะพอร์ทัล HTTPS สาธารณะ"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Per-user remote-access VPNs connect individual clients and require client sessions. They do not directly meet the requirement for gateway-managed communication between office networks.\nB. Incorrect: Local VLANs separate broadcast domains at each site. They do not create an encrypted connection across the internet between the sites.\nC. Correct: A site-to-site VPN terminates at the office gateways and carries permitted traffic between their networks. Users need not establish separate client tunnels for that office-to-office path.\nD. Incorrect: An HTTPS portal protects access to the applications it exposes. It does not by itself provide a general gateway-to-gateway connection for the two office networks.",
    "short_explanation_en": "A site-to-site VPN terminates at the office gateways and carries permitted traffic between their networks. Users need not establish separate client tunnels for that office-to-office path.",
    "explanation_th": "A. ผิด: VPN สำหรับเข้าถึงระยะไกลรายบุคคลเชื่อมต่อไคลเอนต์แต่ละเครื่องและต้องมีเซสชันของไคลเอนต์ จึงไม่ตรงกับความต้องการให้เกตเวย์จัดการการเชื่อมระหว่างเครือข่ายสำนักงาน\nB. ผิด: VLAN ภายในแยกบรอดแคสต์โดเมนของแต่ละแห่ง ไม่ได้สร้างการเชื่อมต่อที่เข้ารหัสผ่านอินเทอร์เน็ตระหว่างสองสำนักงาน\nC. ถูก: VPN แบบไซต์ถึงไซต์มีปลายอุโมงค์ที่เกตเวย์ของสำนักงานและขนส่งข้อมูลที่อนุญาตระหว่างเครือข่าย พนักงานจึงไม่ต้องเปิดอุโมงค์ไคลเอนต์ส่วนตัวสำหรับเส้นทางระหว่างสำนักงานนี้\nD. ผิด: พอร์ทัล HTTPS ปกป้องการเข้าถึงแอปพลิเคชันที่พอร์ทัลให้บริการ ไม่ได้สร้างการเชื่อมต่อเกตเวย์ถึงเกตเวย์สำหรับเครือข่ายสำนักงานทั้งสองโดยตัวมันเอง",
    "explanation_detail": {
      "correct": {
        "en": "A site-to-site VPN terminates at the office gateways and carries permitted traffic between their networks. Users need not establish separate client tunnels for that office-to-office path.",
        "th": "VPN แบบไซต์ถึงไซต์มีปลายอุโมงค์ที่เกตเวย์ของสำนักงานและขนส่งข้อมูลที่อนุญาตระหว่างเครือข่าย พนักงานจึงไม่ต้องเปิดอุโมงค์ไคลเอนต์ส่วนตัวสำหรับเส้นทางระหว่างสำนักงานนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Per-user remote-access VPNs connect individual clients and require client sessions. They do not directly meet the requirement for gateway-managed communication between office networks.",
          "text_th": "VPN สำหรับเข้าถึงระยะไกลรายบุคคลเชื่อมต่อไคลเอนต์แต่ละเครื่องและต้องมีเซสชันของไคลเอนต์ จึงไม่ตรงกับความต้องการให้เกตเวย์จัดการการเชื่อมระหว่างเครือข่ายสำนักงาน"
        },
        {
          "letter": "B",
          "text_en": "Local VLANs separate broadcast domains at each site. They do not create an encrypted connection across the internet between the sites.",
          "text_th": "VLAN ภายในแยกบรอดแคสต์โดเมนของแต่ละแห่ง ไม่ได้สร้างการเชื่อมต่อที่เข้ารหัสผ่านอินเทอร์เน็ตระหว่างสองสำนักงาน"
        },
        {
          "letter": "D",
          "text_en": "An HTTPS portal protects access to the applications it exposes. It does not by itself provide a general gateway-to-gateway connection for the two office networks.",
          "text_th": "พอร์ทัล HTTPS ปกป้องการเข้าถึงแอปพลิเคชันที่พอร์ทัลให้บริการ ไม่ได้สร้างการเชื่อมต่อเกตเวย์ถึงเกตเวย์สำหรับเครือข่ายสำนักงานทั้งสองโดยตัวมันเอง"
        }
      ],
      "exam_tip": {
        "en": "Site-to-site joins networks at gateways; remote access joins an individual client to a protected environment.",
        "th": "VPN แบบไซต์ถึงไซต์เชื่อมเครือข่ายที่เกตเวย์ ส่วน VPN สำหรับเข้าถึงระยะไกลเชื่อมไคลเอนต์แต่ละรายเข้ากับสภาพแวดล้อมที่ปกป้องไว้"
      }
    }
  },
  {
    "id": 683,
    "dom": 4,
    "question": "A camera sends recordings to an internal recorder, obtains time from an approved time server, and receives signed updates through a managed update gateway. It needs no direct Internet access. Testing finds it can also contact finance servers. Which policy BEST matches its documented functions?",
    "options": [
      "Permit recording traffic but block both time and update services",
      "Permit only the recorder, approved time and update services; deny unrelated paths",
      "Block all camera communications until the device can run workstation antivirus",
      "Permit access to the entire internal network because the camera has signed firmware"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. This preserves every stated operational and maintenance dependency while removing unnecessary reachability, including finance and direct Internet paths. Option A is incorrect: Those services are explicit required dependencies. Removing them unnecessarily undermines operation and supported maintenance. Option C is incorrect: This breaks required recording and maintenance without using the available scoped network control; constrained-device protection need not copy workstation tooling. Option D is incorrect: Signed software updates do not establish a business need for finance-server access.",
    "short_explanation_en": "IoT flow restrictions should preserve documented operation and maintenance while excluding unnecessary destinations.",
    "question_th": "กล้องส่งภาพบันทึกไปยัง Recorder ภายใน รับเวลาจาก Time Server ที่อนุมัติ และรับ Signed Update ผ่าน Managed Update Gateway โดยไม่ต้องเข้า Internet โดยตรง การทดสอบพบว่ายังติดต่อเซิร์ฟเวอร์การเงินได้ นโยบายใดตรงกับหน้าที่ที่บันทึกไว้ที่สุด?",
    "options_th": [
      "อนุญาตการบันทึก แต่ปิดทั้งบริการเวลาและอัปเดต",
      "อนุญาตเฉพาะ Recorder บริการเวลาและอัปเดตที่อนุมัติ และปฏิเสธเส้นทางอื่น",
      "ปิดการสื่อสารกล้องทั้งหมดจนกว่าจะติดตั้ง Antivirus แบบเครื่องทำงานได้",
      "อนุญาตทั้งเครือข่ายภายในเพราะกล้องใช้ Firmware ที่ลงนาม"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: วิธีนี้คงความพึ่งพาด้านงานและบำรุงรักษาที่ระบุทั้งหมด พร้อมถอนการเข้าถึงที่ไม่จำเป็น รวมถึงการเงินและ Internet โดยตรง\n- ข้อ A ไม่ถูกต้อง: บริการเหล่านั้นเป็นความพึ่งพาที่โจทย์ระบุว่าจำเป็น การตัดออกกระทบการทำงานและการบำรุงรักษาโดยไม่จำเป็น\n- ข้อ C ไม่ถูกต้อง: วิธีนี้ทำให้งานบันทึกและบำรุงรักษาหยุด โดยไม่ใช้การควบคุมเครือข่ายแบบจำกัดที่มีอยู่ การป้องกันอุปกรณ์จำกัดทรัพยากรไม่ต้องใช้เครื่องมือเหมือนเครื่องทำงาน\n- ข้อ D ไม่ถูกต้อง: การอัปเดตซอฟต์แวร์ที่ลงนามไม่ได้ยืนยันความจำเป็นให้เข้าถึงเซิร์ฟเวอร์การเงิน",
    "explanation_detail": {
      "correct": {
        "en": "This preserves every stated operational and maintenance dependency while removing unnecessary reachability, including finance and direct Internet paths.",
        "th": "วิธีนี้คงความพึ่งพาด้านงานและบำรุงรักษาที่ระบุทั้งหมด พร้อมถอนการเข้าถึงที่ไม่จำเป็น รวมถึงการเงินและ Internet โดยตรง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Those services are explicit required dependencies. Removing them unnecessarily undermines operation and supported maintenance.",
          "text_th": "บริการเหล่านั้นเป็นความพึ่งพาที่โจทย์ระบุว่าจำเป็น การตัดออกกระทบการทำงานและการบำรุงรักษาโดยไม่จำเป็น"
        },
        {
          "letter": "C",
          "text_en": "This breaks required recording and maintenance without using the available scoped network control; constrained-device protection need not copy workstation tooling.",
          "text_th": "วิธีนี้ทำให้งานบันทึกและบำรุงรักษาหยุด โดยไม่ใช้การควบคุมเครือข่ายแบบจำกัดที่มีอยู่ การป้องกันอุปกรณ์จำกัดทรัพยากรไม่ต้องใช้เครื่องมือเหมือนเครื่องทำงาน"
        },
        {
          "letter": "D",
          "text_en": "Signed software updates do not establish a business need for finance-server access.",
          "text_th": "การอัปเดตซอฟต์แวร์ที่ลงนามไม่ได้ยืนยันความจำเป็นให้เข้าถึงเซิร์ฟเวอร์การเงิน"
        }
      ]
    }
  },
  {
    "id": 1161,
    "dom": 4,
    "question": "One engineer can change firewall rules and approve their own changes. Which response or conclusion BEST fits this situation?",
    "options": [
      "Require independent approval",
      "Use shared account",
      "Give broader privileges",
      "Remove change logs"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Independent approval separates changing firewall rules from authorizing the same change.\nB. Incorrect: Shared accounts weaken accountability and do not separate approval duties.\nC. Incorrect: Broader privileges increase the conflict rather than separate duties.\nD. Incorrect: Removing logs reduces evidence and accountability.",
    "short_explanation_en": "Independent approval separates changing firewall rules from authorizing the same change.",
    "question_th": "วิศวกรคนเดียวแก้กฎไฟร์วอลล์และอนุมัติการเปลี่ยนแปลงของตนเองได้ ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "กำหนดให้มีผู้อนุมัติที่เป็นอิสระจากผู้แก้ไข",
      "ใช้บัญชีร่วมกัน",
      "เพิ่มสิทธิ์ให้กว้างขึ้น",
      "ลบบันทึกการเปลี่ยนแปลง"
    ],
    "explanation_th": "A. ถูก — การอนุมัติโดยบุคคลอื่นแยกหน้าที่แก้กฎออกจากหน้าที่อนุมัติการเปลี่ยนแปลงเดียวกัน\nB. ผิด — บัญชีร่วมลดการระบุความรับผิดชอบและไม่ได้แยกหน้าที่อนุมัติ\nC. ผิด — สิทธิ์ที่กว้างขึ้นเพิ่มความขัดแย้งของหน้าที่ แทนที่จะแยกหน้าที่\nD. ผิด — การลบบันทึกลดหลักฐานและความสามารถตรวจสอบว่าใครเปลี่ยนแปลงอะไร",
    "explanation_detail": {
      "correct": {
        "en": "Independent approval separates changing firewall rules from authorizing the same change.",
        "th": "การอนุมัติโดยบุคคลอื่นแยกหน้าที่แก้กฎออกจากหน้าที่อนุมัติการเปลี่ยนแปลงเดียวกัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Shared accounts weaken accountability and do not separate approval duties.",
          "text_th": "บัญชีร่วมลดการระบุความรับผิดชอบและไม่ได้แยกหน้าที่อนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "Broader privileges increase the conflict rather than separate duties.",
          "text_th": "สิทธิ์ที่กว้างขึ้นเพิ่มความขัดแย้งของหน้าที่ แทนที่จะแยกหน้าที่"
        },
        {
          "letter": "D",
          "text_en": "Removing logs reduces evidence and accountability.",
          "text_th": "การลบบันทึกลดหลักฐานและความสามารถตรวจสอบว่าใครเปลี่ยนแปลงอะไร"
        }
      ],
      "exam_tip": {
        "en": "Separation of duties prevents one person from both making and independently approving a sensitive change.",
        "th": "การแบ่งแยกหน้าที่ป้องกันไม่ให้คนเดียวทำการเปลี่ยนแปลงที่สำคัญและเป็นผู้อนุมัติอิสระให้ตนเอง"
      }
    }
  },
  {
    "id": 1225,
    "dom": 4,
    "question": "A public web server needs database access, but internet users do not need direct database access. Which design is best?",
    "options": [
      "Place database in public subnet",
      "Place the web server in a DMZ with restricted flows to the database",
      "Use DNS filtering only",
      "Allow all DMZ traffic internally"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Placing the database in a public subnet does not establish the required boundary; private placement and explicit access rules better limit direct internet exposure.\nB. Correct: A DMZ separates the public web server from internal systems. Firewall rules can allow only the required web-server-to-database flow while blocking direct internet access to the database.\nC. Incorrect: DNS filtering controls name resolution, not all packet paths. A client could use a known IP address unless network access is also restricted.\nD. Incorrect: Allowing every DMZ flow internally gives a compromised public server broad reach into internal systems, defeating the intended separation.",
    "short_explanation_en": "A DMZ separates the public web server from internal systems. Firewall rules can allow only the required web-server-to-database flow while blocking direct internet access to the database.",
    "question_th": "เว็บเซิร์ฟเวอร์ที่ให้บริการสาธารณะต้องเข้าถึงฐานข้อมูล แต่ผู้ใช้อินเทอร์เน็ตไม่จำเป็นต้องเข้าถึงฐานข้อมูลโดยตรง ควรออกแบบเครือข่ายอย่างไร?",
    "options_th": [
      "วางฐานข้อมูลในเครือข่ายย่อยสาธารณะ",
      "วางเว็บเซิร์ฟเวอร์ใน DMZ และจำกัดการเชื่อมต่อไปยังฐานข้อมูล",
      "ใช้การกรอง DNS เพียงอย่างเดียว",
      "อนุญาตการรับส่งข้อมูลทั้งหมดจาก DMZ เข้าสู่เครือข่ายภายใน"
    ],
    "explanation_th": "A. ผิด: การวางฐานข้อมูลในเครือข่ายย่อยสาธารณะไม่ได้สร้างขอบเขตการเข้าถึงตามต้องการ การวางในส่วนภายในและกำหนดกฎอนุญาตเฉพาะช่วยจำกัดการเปิดรับจากอินเทอร์เน็ตได้เหมาะกว่า\nB. ถูก: DMZ แยกเว็บเซิร์ฟเวอร์สาธารณะออกจากระบบภายใน กฎไฟร์วอลล์จึงอนุญาตเฉพาะการเชื่อมต่อที่จำเป็นจากเว็บเซิร์ฟเวอร์ไปฐานข้อมูล และปิดกั้นการเข้าถึงฐานข้อมูลโดยตรงจากอินเทอร์เน็ตได้\nC. ผิด: การกรอง DNS ควบคุมการแปลงชื่อ ไม่ได้ควบคุมเส้นทางแพ็กเก็ตทั้งหมด ผู้ใช้ยังอาจเชื่อมต่อด้วย IP ที่ทราบอยู่แล้วได้หากไม่มีการจำกัดระดับเครือข่าย\nD. ผิด: การเปิดทุกการเชื่อมต่อจาก DMZ เข้าภายในทำให้เว็บเซิร์ฟเวอร์ที่ถูกยึดสามารถเข้าถึงระบบภายในได้กว้าง จึงทำลายประโยชน์ของการแยกโซน",
    "explanation_detail": {
      "correct": {
        "en": "A DMZ separates the public web server from internal systems. Firewall rules can allow only the required web-server-to-database flow while blocking direct internet access to the database.",
        "th": "DMZ แยกเว็บเซิร์ฟเวอร์สาธารณะออกจากระบบภายใน กฎไฟร์วอลล์จึงอนุญาตเฉพาะการเชื่อมต่อที่จำเป็นจากเว็บเซิร์ฟเวอร์ไปฐานข้อมูล และปิดกั้นการเข้าถึงฐานข้อมูลโดยตรงจากอินเทอร์เน็ตได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Placing the database in a public subnet does not establish the required boundary; private placement and explicit access rules better limit direct internet exposure.",
          "text_th": "การวางฐานข้อมูลในเครือข่ายย่อยสาธารณะไม่ได้สร้างขอบเขตการเข้าถึงตามต้องการ การวางในส่วนภายในและกำหนดกฎอนุญาตเฉพาะช่วยจำกัดการเปิดรับจากอินเทอร์เน็ตได้เหมาะกว่า"
        },
        {
          "letter": "C",
          "text_en": "DNS filtering controls name resolution, not all packet paths. A client could use a known IP address unless network access is also restricted.",
          "text_th": "การกรอง DNS ควบคุมการแปลงชื่อ ไม่ได้ควบคุมเส้นทางแพ็กเก็ตทั้งหมด ผู้ใช้ยังอาจเชื่อมต่อด้วย IP ที่ทราบอยู่แล้วได้หากไม่มีการจำกัดระดับเครือข่าย"
        },
        {
          "letter": "D",
          "text_en": "Allowing every DMZ flow internally gives a compromised public server broad reach into internal systems, defeating the intended separation.",
          "text_th": "การเปิดทุกการเชื่อมต่อจาก DMZ เข้าภายในทำให้เว็บเซิร์ฟเวอร์ที่ถูกยึดสามารถเข้าถึงระบบภายในได้กว้าง จึงทำลายประโยชน์ของการแยกโซน"
        }
      ],
      "exam_tip": {
        "en": "A DMZ needs controlled paths on both sides; placement alone is not an access policy.",
        "th": "DMZ ต้องมีกฎควบคุมเส้นทางทั้งด้านอินเทอร์เน็ตและด้านภายใน การวางเครื่องไว้ในโซนอย่างเดียวไม่ใช่นโยบายควบคุมการเข้าถึง"
      }
    }
  },
  {
    "id": 1136,
    "dom": 4,
    "question": "An engineer maps OSI Network layer to a four-layer TCP/IP model. Which mapping is appropriate?",
    "options": [
      "Internet",
      "Application",
      "Link",
      "Transport"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: The TCP/IP Internet layer handles IP addressing and routing, corresponding to OSI Network functions.\nB. Incorrect: Application handles application services rather than IP routing.\nC. Incorrect: Link handles delivery over the local network link.\nD. Incorrect: Transport handles end-to-end transport protocols such as TCP and UDP.",
    "short_explanation_en": "The TCP/IP Internet layer handles IP addressing and routing, corresponding to OSI Network functions.",
    "question_th": "วิศวกรต้องเทียบชั้น Network ของแบบจำลอง OSI กับแบบจำลอง TCP/IP แบบสี่ชั้น ควรเทียบกับชั้นใด?",
    "options_th": [
      "Internet",
      "Application",
      "Link",
      "Transport"
    ],
    "explanation_th": "A. ถูก — ชั้น Internet ของ TCP/IP จัดการที่อยู่ IP และการกำหนดเส้นทาง จึงสอดคล้องกับหน้าที่ของชั้น Network ใน OSI\nB. ผิด — ชั้น Application ให้บริการระดับแอปพลิเคชัน ไม่ได้ทำหน้าที่กำหนดเส้นทาง IP\nC. ผิด — ชั้น Link จัดการการส่งข้อมูลผ่านลิงก์เครือข่ายเฉพาะที่ ไม่ใช่การส่งข้ามเครือข่ายด้วย IP\nD. ผิด — ชั้น Transport ให้บริการขนส่งข้อมูลระหว่างปลายทาง เช่น TCP และ UDP ไม่ใช่ชั้นที่เทียบกับ Network",
    "explanation_detail": {
      "correct": {
        "en": "The TCP/IP Internet layer handles IP addressing and routing, corresponding to OSI Network functions.",
        "th": "ชั้น Internet ของ TCP/IP จัดการที่อยู่ IP และการกำหนดเส้นทาง จึงสอดคล้องกับหน้าที่ของชั้น Network ใน OSI"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Application handles application services rather than IP routing.",
          "text_th": "ชั้น Application ให้บริการระดับแอปพลิเคชัน ไม่ได้ทำหน้าที่กำหนดเส้นทาง IP"
        },
        {
          "letter": "C",
          "text_en": "Link handles delivery over the local network link.",
          "text_th": "ชั้น Link จัดการการส่งข้อมูลผ่านลิงก์เครือข่ายเฉพาะที่ ไม่ใช่การส่งข้ามเครือข่ายด้วย IP"
        },
        {
          "letter": "D",
          "text_en": "Transport handles end-to-end transport protocols such as TCP and UDP.",
          "text_th": "ชั้น Transport ให้บริการขนส่งข้อมูลระหว่างปลายทาง เช่น TCP และ UDP ไม่ใช่ชั้นที่เทียบกับ Network"
        }
      ],
      "exam_tip": {
        "en": "In the four-layer TCP/IP model, IP belongs to Internet and TCP/UDP belong to Transport.",
        "th": "ใน TCP/IP แบบสี่ชั้น IP อยู่ชั้น Internet ส่วน TCP และ UDP อยู่ชั้น Transport"
      }
    }
  },
  {
    "id": 1080,
    "dom": 4,
    "question": "A resource policy requires reevaluation of an ongoing session when verified endpoint protection stops, and suspension of resource access until compliance is restored. During a session, that change is confirmed. The VPN remains connected. Which action follows the policy's Zero Trust approach?",
    "options": [
      "Reevaluate the session and suspend the resource access as the policy specifies",
      "Keep resource access unchanged until the VPN disconnects",
      "Wait until the next login before evaluating the confirmed change",
      "Require a fresh VPN login while leaving resource access available until it succeeds"
    ],
    "correct_idx": 0,
    "explanation": "Ongoing authorization can respond to relevant verified context changes. The surviving VPN connection does not override the explicit resource policy.\n\nB: Network admission is not sufficient to override the supplied reevaluation rule.\nC: The stated rule applies during the ongoing session, not only at login.\nD: VPN reauthentication does not implement the required resource suspension; continued access leaves the confirmed policy condition untreated.",
    "short_explanation_en": "Ongoing authorization can respond to relevant verified context changes. The surviving VPN connection does not override the explicit resource policy.",
    "question_th": "นโยบายทรัพยากรกำหนดให้ประเมินเซสชันที่กำลังใช้งานใหม่เมื่อยืนยันได้ว่าการป้องกันเครื่องปลายทางหยุดทำงาน และระงับสิทธิ์เข้าถึงทรัพยากรจนกลับมาผ่านข้อกำหนด ระหว่างเซสชันยืนยันการเปลี่ยนแปลงนี้แล้ว แต่ VPN ยังเชื่อมต่ออยู่ การดำเนินการใดเป็นไปตามแนวทาง Zero Trust ของนโยบาย?",
    "options_th": [
      "ประเมินเซสชันใหม่และระงับการเข้าถึงทรัพยากรตามที่นโยบายกำหนด",
      "คงสิทธิ์ทรัพยากรไว้จนกว่า VPN จะตัดการเชื่อมต่อ",
      "รอการเข้าสู่ระบบครั้งถัดไปก่อนประเมินการเปลี่ยนแปลงที่ยืนยันแล้ว",
      "ให้เข้าสู่ VPN ใหม่โดยคงสิทธิ์ทรัพยากรไว้จนกว่าจะสำเร็จ"
    ],
    "explanation_th": "การอนุญาตระหว่างใช้งานตอบสนองต่อการเปลี่ยนบริบทที่เกี่ยวข้องและยืนยันแล้วได้ การที่ VPN ยังเชื่อมต่อไม่ได้ยกเลิกนโยบายทรัพยากรที่ระบุ\n\nB: การอนุญาตเข้าเครือข่ายไม่พอที่จะข้ามกฎประเมินใหม่ตามที่ให้มา\nC: กฎที่ระบุใช้ระหว่างเซสชันที่กำลังใช้งาน ไม่ใช่เฉพาะตอนเข้าสู่ระบบ\nD: การพิสูจน์ตัวตน VPN ใหม่ไม่ได้ทำตามการระงับทรัพยากรที่กำหนด การคงสิทธิ์ทำให้เงื่อนไขละเมิดนโยบายที่ยืนยันแล้วยังไม่ถูกจัดการ",
    "explanation_detail": {
      "correct": {
        "en": "Ongoing authorization can respond to relevant verified context changes. The surviving VPN connection does not override the explicit resource policy.",
        "th": "การอนุญาตระหว่างใช้งานตอบสนองต่อการเปลี่ยนบริบทที่เกี่ยวข้องและยืนยันแล้วได้ การที่ VPN ยังเชื่อมต่อไม่ได้ยกเลิกนโยบายทรัพยากรที่ระบุ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Network admission is not sufficient to override the supplied reevaluation rule.",
          "text_th": "การอนุญาตเข้าเครือข่ายไม่พอที่จะข้ามกฎประเมินใหม่ตามที่ให้มา"
        },
        {
          "letter": "C",
          "text_en": "The stated rule applies during the ongoing session, not only at login.",
          "text_th": "กฎที่ระบุใช้ระหว่างเซสชันที่กำลังใช้งาน ไม่ใช่เฉพาะตอนเข้าสู่ระบบ"
        },
        {
          "letter": "D",
          "text_en": "VPN reauthentication does not implement the required resource suspension; continued access leaves the confirmed policy condition untreated.",
          "text_th": "การพิสูจน์ตัวตน VPN ใหม่ไม่ได้ทำตามการระงับทรัพยากรที่กำหนด การคงสิทธิ์ทำให้เงื่อนไขละเมิดนโยบายที่ยืนยันแล้วยังไม่ถูกจัดการ"
        }
      ]
    }
  },
  {
    "id": 1223,
    "dom": 4,
    "question": "Two workloads share a VLAN but only one needs database access. Which control is most precise?",
    "options": [
      "Add perimeter firewall only",
      "Allow the entire VLAN",
      "Workload-specific access rules",
      "Block internet access only"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — A perimeter firewall alone may not inspect traffic between workloads inside the same VLAN.; B. Incorrect — Allowing the whole VLAN grants unnecessary database access.; C. Correct — Workload-specific rules restrict database access to the individual workload that needs it.; D. Incorrect — Blocking internet access alone does not restrict internal east-west database traffic.",
    "short_explanation_en": "Workload-specific rules restrict database access to the individual workload that needs it.",
    "question_th": "ระบบงานสองระบบอยู่ใน VLAN เดียวกัน แต่มีเพียงระบบเดียวที่จำเป็นต้องเข้าถึงฐานข้อมูล การควบคุมใดจำกัดการเข้าถึงได้เจาะจงที่สุด?",
    "options_th": [
      "เพิ่มเฉพาะไฟร์วอลล์ที่ขอบเครือข่าย",
      "อนุญาตทั้ง VLAN",
      "ใช้กฎเข้าถึงเฉพาะแต่ละระบบงาน",
      "บล็อกเฉพาะการเข้าถึงอินเทอร์เน็ต"
    ],
    "explanation_th": "A. ผิด — ไฟร์วอลล์ที่ขอบเครือข่ายเพียงอย่างเดียวอาจไม่ได้ตรวจทราฟฟิกระหว่างระบบงานใน VLAN เดียวกัน; B. ผิด — การอนุญาตทั้ง VLAN ให้สิทธิ์เข้าถึงฐานข้อมูลเกินความจำเป็น; C. ถูก — กฎเฉพาะระบบงานจำกัดสิทธิ์เข้าถึงฐานข้อมูลให้เฉพาะระบบที่จำเป็นต้องใช้ได้; D. ผิด — การบล็อกอินเทอร์เน็ตเพียงอย่างเดียวไม่ได้จำกัดการสื่อสารกับฐานข้อมูลภายใน",
    "explanation_detail": {
      "correct": {
        "en": "Workload-specific rules restrict database access to the individual workload that needs it.",
        "th": "กฎเฉพาะระบบงานจำกัดสิทธิ์เข้าถึงฐานข้อมูลให้เฉพาะระบบที่จำเป็นต้องใช้ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A perimeter firewall alone may not inspect traffic between workloads inside the same VLAN.",
          "text_th": "ไฟร์วอลล์ที่ขอบเครือข่ายเพียงอย่างเดียวอาจไม่ได้ตรวจทราฟฟิกระหว่างระบบงานใน VLAN เดียวกัน"
        },
        {
          "letter": "B",
          "text_en": "Allowing the whole VLAN grants unnecessary database access.",
          "text_th": "การอนุญาตทั้ง VLAN ให้สิทธิ์เข้าถึงฐานข้อมูลเกินความจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Blocking internet access alone does not restrict internal east-west database traffic.",
          "text_th": "การบล็อกอินเทอร์เน็ตเพียงอย่างเดียวไม่ได้จำกัดการสื่อสารกับฐานข้อมูลภายใน"
        }
      ],
      "exam_tip": {
        "en": "Use workload-level least privilege when a VLAN boundary is too broad.",
        "th": "ใช้หลักสิทธิ์เท่าที่จำเป็นในระดับระบบงานเมื่อขอบเขต VLAN กว้างเกินไป"
      }
    }
  },
  {
    "id": 1259,
    "dom": 4,
    "question": "Several tenants use the same cloud hardware. Each tenant must be prevented from reading another tenant's data. Which combination best explains the design?",
    "question_th": "ผู้เช่าหลายรายใช้ฮาร์ดแวร์คลาวด์ชุดเดียวกัน แต่ต้องป้องกันไม่ให้แต่ละรายอ่านข้อมูลของอีกราย แนวคิดคู่ใดอธิบายการออกแบบนี้ได้ดีที่สุด?",
    "options": [
      "Measured service with billing alerts",
      "Rapid elasticity without access checks",
      "Resource pooling with tenant isolation",
      "Broad network access with public accounts"
    ],
    "options_th": [
      "บริการที่วัดการใช้งานได้ร่วมกับการแจ้งเตือนค่าใช้จ่าย",
      "การยืดและหดทรัพยากรอย่างรวดเร็วโดยไม่ตรวจสิทธิ์",
      "การรวมทรัพยากรเพื่อใช้ร่วมกัน พร้อมการแยกผู้เช่า",
      "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวางพร้อมบัญชีสาธารณะ"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Metering and billing alerts track consumption and cost. They do not enforce a boundary preventing one tenant from reading another's data.\nB. Incorrect: Elasticity concerns changing capacity. Scaling without access checks does not provide the tenant separation required for confidentiality.\nC. Correct: Resource pooling explains the shared hardware serving multiple consumers. Tenant isolation adds the logical and access-control boundaries needed to protect each tenant's data despite that sharing.\nD. Incorrect: Broad network access describes access through standard network mechanisms. Public accounts do not establish tenant authorization or protect data boundaries.",
    "short_explanation_en": "Resource pooling explains the shared hardware serving multiple consumers. Tenant isolation adds the logical and access-control boundaries needed to protect each tenant's data despite that sharing.",
    "explanation_th": "A. ผิด: การวัดการใช้และการแจ้งเตือนค่าใช้จ่ายติดตามปริมาณกับต้นทุน ไม่ได้บังคับขอบเขตป้องกันผู้เช่ารายหนึ่งอ่านข้อมูลของอีกราย\nB. ผิด: Elasticity เกี่ยวกับการเปลี่ยนความจุ การปรับขนาดโดยไม่ตรวจสิทธิ์ไม่ได้แยกผู้เช่าเพื่อรักษาความลับตามที่ต้องการ\nC. ถูก: Resource pooling อธิบายฮาร์ดแวร์ที่รวมไว้รองรับผู้ใช้หลายราย ส่วนการแยกผู้เช่าเพิ่มขอบเขตเชิงตรรกะและการควบคุมสิทธิ์ที่จำเป็นเพื่อปกป้องข้อมูลของแต่ละรายแม้ใช้ทรัพยากรร่วมกัน\nD. ผิด: Broad network access อธิบายการเข้าถึงผ่านกลไกเครือข่ายมาตรฐาน การใช้บัญชีสาธารณะไม่ได้สร้างสิทธิ์แยกตามผู้เช่าหรือปกป้องขอบเขตข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Resource pooling explains the shared hardware serving multiple consumers. Tenant isolation adds the logical and access-control boundaries needed to protect each tenant's data despite that sharing.",
        "th": "Resource pooling อธิบายฮาร์ดแวร์ที่รวมไว้รองรับผู้ใช้หลายราย ส่วนการแยกผู้เช่าเพิ่มขอบเขตเชิงตรรกะและการควบคุมสิทธิ์ที่จำเป็นเพื่อปกป้องข้อมูลของแต่ละรายแม้ใช้ทรัพยากรร่วมกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Metering and billing alerts track consumption and cost. They do not enforce a boundary preventing one tenant from reading another's data.",
          "text_th": "การวัดการใช้และการแจ้งเตือนค่าใช้จ่ายติดตามปริมาณกับต้นทุน ไม่ได้บังคับขอบเขตป้องกันผู้เช่ารายหนึ่งอ่านข้อมูลของอีกราย"
        },
        {
          "letter": "B",
          "text_en": "Elasticity concerns changing capacity. Scaling without access checks does not provide the tenant separation required for confidentiality.",
          "text_th": "Elasticity เกี่ยวกับการเปลี่ยนความจุ การปรับขนาดโดยไม่ตรวจสิทธิ์ไม่ได้แยกผู้เช่าเพื่อรักษาความลับตามที่ต้องการ"
        },
        {
          "letter": "D",
          "text_en": "Broad network access describes access through standard network mechanisms. Public accounts do not establish tenant authorization or protect data boundaries.",
          "text_th": "Broad network access อธิบายการเข้าถึงผ่านกลไกเครือข่ายมาตรฐาน การใช้บัญชีสาธารณะไม่ได้สร้างสิทธิ์แยกตามผู้เช่าหรือปกป้องขอบเขตข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Shared physical resources and isolated tenant data can coexist, but pooling itself is not proof that isolation is correctly enforced.",
        "th": "ทรัพยากรกายภาพที่ใช้ร่วมกันและข้อมูลผู้เช่าที่แยกกันอยู่ร่วมกันได้ แต่การรวมทรัพยากรไม่ได้พิสูจน์ในตัวว่าบังคับการแยกได้ถูกต้อง"
      }
    }
  },
  {
    "id": 1159,
    "dom": 4,
    "question": "Users access a cloud application from laptops and phones through standard network mechanisms. Which response or conclusion BEST fits this situation?",
    "options": [
      "Rapid elasticity",
      "Broad network access",
      "Resource pooling",
      "Measured service"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Rapid elasticity describes capacity adjustment rather than access from different client types.\nB. Correct: Broad network access provides cloud capabilities through standard mechanisms usable by different client devices.\nC. Incorrect: Resource pooling describes shared provider resources rather than client access methods.\nD. Incorrect: Measured service describes monitoring and reporting consumption.",
    "short_explanation_en": "Broad network access provides cloud capabilities through standard mechanisms usable by different client devices.",
    "question_th": "ผู้ใช้เข้าถึงแอปพลิเคชันคลาวด์จากแล็ปท็อปและโทรศัพท์ผ่านกลไกเครือข่ายมาตรฐาน สอดคล้องกับคุณลักษณะใดของคลาวด์?",
    "options_th": [
      "การยืดหดทรัพยากรอย่างรวดเร็ว (Rapid elasticity)",
      "การเข้าถึงผ่านเครือข่ายอย่างกว้างขวาง (Broad network access)",
      "การรวมทรัพยากรเป็นกองกลาง (Resource pooling)",
      "บริการที่วัดการใช้งานได้ (Measured service)"
    ],
    "explanation_th": "A. ผิด — Rapid elasticity คือการปรับเพิ่มหรือลดขีดความสามารถ ไม่ใช่การเข้าถึงจากอุปกรณ์หลายประเภท\nB. ถูก — Broad network access คือการให้เข้าถึงความสามารถคลาวด์ผ่านกลไกมาตรฐานที่อุปกรณ์ไคลเอนต์ต่างประเภทใช้งานได้\nC. ผิด — Resource pooling คือการจัดสรรทรัพยากรร่วมของผู้ให้บริการ ไม่ใช่วิธีเข้าถึงจากไคลเอนต์\nD. ผิด — Measured service เกี่ยวกับการวัดและรายงานการใช้ทรัพยากร ไม่ใช่ชนิดอุปกรณ์ที่เข้าใช้",
    "explanation_detail": {
      "correct": {
        "en": "Broad network access provides cloud capabilities through standard mechanisms usable by different client devices.",
        "th": "Broad network access คือการให้เข้าถึงความสามารถคลาวด์ผ่านกลไกมาตรฐานที่อุปกรณ์ไคลเอนต์ต่างประเภทใช้งานได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Rapid elasticity describes capacity adjustment rather than access from different client types.",
          "text_th": "Rapid elasticity คือการปรับเพิ่มหรือลดขีดความสามารถ ไม่ใช่การเข้าถึงจากอุปกรณ์หลายประเภท"
        },
        {
          "letter": "C",
          "text_en": "Resource pooling describes shared provider resources rather than client access methods.",
          "text_th": "Resource pooling คือการจัดสรรทรัพยากรร่วมของผู้ให้บริการ ไม่ใช่วิธีเข้าถึงจากไคลเอนต์"
        },
        {
          "letter": "D",
          "text_en": "Measured service describes monitoring and reporting consumption.",
          "text_th": "Measured service เกี่ยวกับการวัดและรายงานการใช้ทรัพยากร ไม่ใช่ชนิดอุปกรณ์ที่เข้าใช้"
        }
      ],
      "exam_tip": {
        "en": "Standard network access from heterogeneous clients indicates broad network access.",
        "th": "การเข้าถึงผ่านเครือข่ายด้วยกลไกมาตรฐานจากไคลเอนต์ต่างประเภทบ่งชี้ Broad network access"
      }
    }
  },
  {
    "id": 684,
    "dom": 4,
    "question": "A proposed design uses one multi-interface firewall with separate Internet, DMZ, and internal interfaces. Rules allow public HTTPS to the DMZ web server and deny direct Internet access to the internal database. A reviewer rejects it solely because a DMZ must use two firewall appliances. Which assessment is MOST accurate?",
    "options": [
      "Move the database into the DMZ so the firewall no longer needs an internal boundary",
      "Reject it because using a single appliance makes all three zones one broadcast domain",
      "Accept it as fully resilient because three interfaces provide three independent firewalls",
      "A single-appliance DMZ can implement the boundaries; verify policy and assess resilience separately"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. A multi-interface firewall is a valid DMZ architecture. Effective restrictions need verification, while common-appliance failure and availability are separate design considerations. Option A is incorrect: This changes the stated separation goal rather than evaluating whether the proposed boundaries enforce it. Option B is incorrect: One firewall can have distinct interfaces/zones; appliance count does not determine that all networks share one broadcast domain. Option C is incorrect: Separate interfaces do not create independent appliances or prove high availability.",
    "short_explanation_en": "Judge DMZ policy boundaries and resilience explicitly; two firewall appliances are not a universal definition.",
    "question_th": "แบบเครือข่ายใช้ Firewall หลาย Interface ตัวเดียว แยก Internet, DMZ และภายใน กฎอนุญาต HTTPS สาธารณะไปยังเว็บใน DMZ และห้าม Internet เข้าฐานข้อมูลภายในโดยตรง ผู้ทบทวนปฏิเสธเพียงเพราะ DMZ ต้องมี Firewall สองเครื่อง การประเมินใดถูกต้องที่สุด?",
    "options_th": [
      "ย้ายฐานข้อมูลเข้า DMZ เพื่อไม่ต้องมีขอบเขตภายในที่ Firewall",
      "ปฏิเสธเพราะใช้เครื่องเดียวทำให้ทั้งสาม Zone เป็น Broadcast Domain เดียว",
      "ยอมรับว่าทนต่อความล้มเหลวครบถ้วนเพราะสาม Interface คือ Firewall อิสระสามตัว",
      "DMZ แบบเครื่องเดียวทำขอบเขตได้ ควรตรวจกฎและประเมินความทนต่อความล้มเหลวแยกกัน"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: Firewall หลาย Interface เป็นสถาปัตยกรรม DMZ ที่ใช้ได้ ต้องตรวจข้อจำกัดที่มีผลจริง ส่วนความล้มเหลวของเครื่องร่วมและ Availability เป็นประเด็นออกแบบอีกด้าน\n- ข้อ A ไม่ถูกต้อง: วิธีนี้เปลี่ยนเป้าหมายการแยกที่กำหนด แทนที่จะประเมินว่าขอบเขตที่เสนอทำตามเป้าหมายหรือไม่\n- ข้อ B ไม่ถูกต้อง: Firewall ตัวเดียวมี Interface/Zone แยกได้ จำนวนเครื่องไม่ได้กำหนดว่าทุกเครือข่ายต้องมี Broadcast Domain เดียว\n- ข้อ C ไม่ถูกต้อง: Interface แยกไม่ได้สร้างอุปกรณ์อิสระหรือพิสูจน์ High Availability",
    "explanation_detail": {
      "correct": {
        "en": "A multi-interface firewall is a valid DMZ architecture. Effective restrictions need verification, while common-appliance failure and availability are separate design considerations.",
        "th": "Firewall หลาย Interface เป็นสถาปัตยกรรม DMZ ที่ใช้ได้ ต้องตรวจข้อจำกัดที่มีผลจริง ส่วนความล้มเหลวของเครื่องร่วมและ Availability เป็นประเด็นออกแบบอีกด้าน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "This changes the stated separation goal rather than evaluating whether the proposed boundaries enforce it.",
          "text_th": "วิธีนี้เปลี่ยนเป้าหมายการแยกที่กำหนด แทนที่จะประเมินว่าขอบเขตที่เสนอทำตามเป้าหมายหรือไม่"
        },
        {
          "letter": "B",
          "text_en": "One firewall can have distinct interfaces/zones; appliance count does not determine that all networks share one broadcast domain.",
          "text_th": "Firewall ตัวเดียวมี Interface/Zone แยกได้ จำนวนเครื่องไม่ได้กำหนดว่าทุกเครือข่ายต้องมี Broadcast Domain เดียว"
        },
        {
          "letter": "C",
          "text_en": "Separate interfaces do not create independent appliances or prove high availability.",
          "text_th": "Interface แยกไม่ได้สร้างอุปกรณ์อิสระหรือพิสูจน์ High Availability"
        }
      ]
    }
  },
  {
    "id": 1193,
    "dom": 4,
    "question": "An office hides its SSID but uses weak authentication. What is the best improvement?",
    "options": [
      "Change channel only",
      "Increase signal strength",
      "Use strong WPA2 or WPA3 authentication",
      "Hide the SSID again"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — A channel change does not strengthen authentication.; B. Incorrect — Stronger radio signals do not improve credential security.; C. Correct — Use strong WPA2 or WPA3 authentication; hiding an SSID does not substitute for access security.; D. Incorrect — Hiding the SSID again does not address weak authentication.",
    "short_explanation_en": "Use strong WPA2 or WPA3 authentication; hiding an SSID does not substitute for access security.",
    "question_th": "สำนักงานซ่อนชื่อเครือข่าย SSID แต่ใช้การยืนยันตัวตนที่อ่อนแอ ควรปรับปรุงอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "เปลี่ยนช่องสัญญาณเพียงอย่างเดียว",
      "เพิ่มความแรงสัญญาณ",
      "ใช้การยืนยันตัวตน WPA2 หรือ WPA3 ที่รัดกุม",
      "ซ่อน SSID อีกครั้ง"
    ],
    "explanation_th": "A. ผิด — การเปลี่ยนช่องสัญญาณไม่ได้เพิ่มความรัดกุมของการยืนยันตัวตน; B. ผิด — สัญญาณวิทยุที่แรงขึ้นไม่ได้เพิ่มความปลอดภัยของข้อมูลรับรอง; C. ถูก — ควรใช้การยืนยันตัวตน WPA2 หรือ WPA3 ที่รัดกุม การซ่อน SSID ไม่อาจทดแทนการควบคุมการเข้าถึง; D. ผิด — การซ่อน SSID ซ้ำไม่ได้แก้การยืนยันตัวตนที่อ่อนแอ",
    "explanation_detail": {
      "correct": {
        "en": "Use strong WPA2 or WPA3 authentication; hiding an SSID does not substitute for access security.",
        "th": "ควรใช้การยืนยันตัวตน WPA2 หรือ WPA3 ที่รัดกุม การซ่อน SSID ไม่อาจทดแทนการควบคุมการเข้าถึง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A channel change does not strengthen authentication.",
          "text_th": "การเปลี่ยนช่องสัญญาณไม่ได้เพิ่มความรัดกุมของการยืนยันตัวตน"
        },
        {
          "letter": "B",
          "text_en": "Stronger radio signals do not improve credential security.",
          "text_th": "สัญญาณวิทยุที่แรงขึ้นไม่ได้เพิ่มความปลอดภัยของข้อมูลรับรอง"
        },
        {
          "letter": "D",
          "text_en": "Hiding the SSID again does not address weak authentication.",
          "text_th": "การซ่อน SSID ซ้ำไม่ได้แก้การยืนยันตัวตนที่อ่อนแอ"
        }
      ],
      "exam_tip": {
        "en": "Hidden SSIDs do not replace strong wireless authentication and secure configuration.",
        "th": "การซ่อน SSID ทดแทนการยืนยันตัวตนไร้สายที่รัดกุมและการตั้งค่าที่ปลอดภัยไม่ได้"
      }
    }
  },
  {
    "id": 1233,
    "dom": 4,
    "question": "A consortium uses a community cloud and asks whether SaaS can run on it. Which conclusion best fits?",
    "options": [
      "Yes, deployment and service models describe different dimensions",
      "SaaS replaces community model",
      "No, SaaS requires public cloud",
      "Only IaaS supports shared clouds"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Community describes who the infrastructure serves; SaaS describes delivering a finished application. These independent dimensions can coexist as SaaS on a community cloud.\nB. Incorrect: SaaS does not replace the community deployment model. Calling a service SaaS does not change which organizations share the cloud.\nC. Incorrect: SaaS is not limited to public deployment. Provider-operated applications can also be delivered through other deployment models.\nD. Incorrect: IaaS is one service model, not a prerequisite for shared infrastructure. Shared clouds may deliver platform or software services as well.",
    "short_explanation_en": "Community describes who the infrastructure serves; SaaS describes delivering a finished application. These independent dimensions can coexist as SaaS on a community cloud.",
    "question_th": "กลุ่มองค์กรใช้คลาวด์ร่วมกันแบบชุมชน และต้องการทราบว่าสามารถให้บริการ SaaS บนคลาวด์นี้ได้หรือไม่ ข้อสรุปใดถูกต้องที่สุด?",
    "options_th": [
      "ได้ เพราะรูปแบบการติดตั้งใช้งานและรูปแบบบริการอธิบายคนละมิติ",
      "SaaS เข้ามาแทนรูปแบบคลาวด์ชุมชน",
      "ไม่ได้ เพราะ SaaS ต้องใช้คลาวด์สาธารณะเท่านั้น",
      "มีเพียง IaaS ที่รองรับคลาวด์ที่ใช้ร่วมกัน"
    ],
    "explanation_th": "A. ถูก: คลาวด์ชุมชนบอกว่าโครงสร้างรองรับผู้ใช้กลุ่มใด ส่วน SaaS บอกการส่งมอบแอปพลิเคชันสำเร็จรูป ทั้งสองเป็นคนละมิติ จึงให้บริการ SaaS บนคลาวด์ชุมชนได้\nB. ผิด: SaaS ไม่ได้แทนที่รูปแบบการติดตั้งใช้งานแบบชุมชน การเรียกบริการว่า SaaS ไม่ได้เปลี่ยนว่ามีองค์กรใดใช้คลาวด์ร่วมกัน\nC. ผิด: SaaS ไม่ได้จำกัดว่าต้องติดตั้งบนคลาวด์สาธารณะ แอปพลิเคชันที่ผู้ให้บริการดำเนินการให้สามารถส่งมอบผ่านรูปแบบการติดตั้งอื่นได้\nD. ผิด: IaaS เป็นรูปแบบบริการหนึ่ง ไม่ใช่เงื่อนไขบังคับของโครงสร้างที่ใช้ร่วมกัน คลาวด์ร่วมสามารถให้บริการแพลตฟอร์มหรือซอฟต์แวร์ได้เช่นกัน",
    "explanation_detail": {
      "correct": {
        "en": "Community describes who the infrastructure serves; SaaS describes delivering a finished application. These independent dimensions can coexist as SaaS on a community cloud.",
        "th": "คลาวด์ชุมชนบอกว่าโครงสร้างรองรับผู้ใช้กลุ่มใด ส่วน SaaS บอกการส่งมอบแอปพลิเคชันสำเร็จรูป ทั้งสองเป็นคนละมิติ จึงให้บริการ SaaS บนคลาวด์ชุมชนได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SaaS does not replace the community deployment model. Calling a service SaaS does not change which organizations share the cloud.",
          "text_th": "SaaS ไม่ได้แทนที่รูปแบบการติดตั้งใช้งานแบบชุมชน การเรียกบริการว่า SaaS ไม่ได้เปลี่ยนว่ามีองค์กรใดใช้คลาวด์ร่วมกัน"
        },
        {
          "letter": "C",
          "text_en": "SaaS is not limited to public deployment. Provider-operated applications can also be delivered through other deployment models.",
          "text_th": "SaaS ไม่ได้จำกัดว่าต้องติดตั้งบนคลาวด์สาธารณะ แอปพลิเคชันที่ผู้ให้บริการดำเนินการให้สามารถส่งมอบผ่านรูปแบบการติดตั้งอื่นได้"
        },
        {
          "letter": "D",
          "text_en": "IaaS is one service model, not a prerequisite for shared infrastructure. Shared clouds may deliver platform or software services as well.",
          "text_th": "IaaS เป็นรูปแบบบริการหนึ่ง ไม่ใช่เงื่อนไขบังคับของโครงสร้างที่ใช้ร่วมกัน คลาวด์ร่วมสามารถให้บริการแพลตฟอร์มหรือซอฟต์แวร์ได้เช่นกัน"
        }
      ],
      "exam_tip": {
        "en": "Classify cloud deployment and service independently: community plus SaaS is a valid combination.",
        "th": "จำแนกรูปแบบการติดตั้งคลาวด์และรูปแบบบริการแยกกัน คลาวด์ชุมชนร่วมกับ SaaS เป็นการผสมที่เป็นไปได้"
      }
    }
  },
  {
    "id": 1186,
    "dom": 4,
    "question": "An HTTPS user is authenticated but can read another customer's records without authorization. Which control needs improvement?",
    "options": [
      "Application authorization",
      "DNS resolution",
      "TLS encryption",
      "TCP reliability"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Application authorization must restrict each customer to records they are permitted to read.; B. Incorrect — DNS resolves service names rather than record permissions.; C. Incorrect — TLS protects transport but does not decide which records a user may access.; D. Incorrect — TCP reliability does not enforce application access rights.",
    "short_explanation_en": "Application authorization must restrict each customer to records they are permitted to read.",
    "question_th": "ผู้ใช้ HTTPS ยืนยันตัวตนสำเร็จแล้ว แต่กลับอ่านระเบียนข้อมูลของลูกค้าคนอื่นที่ตนไม่มีสิทธิ์เข้าถึงได้ ควรปรับปรุงการควบคุมใด?",
    "options_th": [
      "การตรวจสิทธิ์เข้าถึงในแอปพลิเคชัน",
      "การแปลงชื่อด้วย DNS",
      "การเข้ารหัส TLS",
      "ความเชื่อถือได้ในการส่งข้อมูลของ TCP"
    ],
    "explanation_th": "A. ถูก — แอปพลิเคชันต้องจำกัดให้ลูกค้าแต่ละคนอ่านได้เฉพาะระเบียนข้อมูลที่ตนมีสิทธิ์; B. ผิด — DNS แปลงชื่อบริการเป็นที่อยู่ ไม่ได้ตัดสินสิทธิ์เข้าถึงระเบียนข้อมูล; C. ผิด — TLS ป้องกันข้อมูลระหว่างส่ง แต่ไม่ได้ตัดสินว่าผู้ใช้มีสิทธิ์อ่านระเบียนใด; D. ผิด — กลไกส่งข้อมูลอย่างเชื่อถือได้ของ TCP ไม่ได้บังคับใช้สิทธิ์เข้าถึงของแอปพลิเคชัน",
    "explanation_detail": {
      "correct": {
        "en": "Application authorization must restrict each customer to records they are permitted to read.",
        "th": "แอปพลิเคชันต้องจำกัดให้ลูกค้าแต่ละคนอ่านได้เฉพาะระเบียนข้อมูลที่ตนมีสิทธิ์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "DNS resolves service names rather than record permissions.",
          "text_th": "DNS แปลงชื่อบริการเป็นที่อยู่ ไม่ได้ตัดสินสิทธิ์เข้าถึงระเบียนข้อมูล"
        },
        {
          "letter": "C",
          "text_en": "TLS protects transport but does not decide which records a user may access.",
          "text_th": "TLS ป้องกันข้อมูลระหว่างส่ง แต่ไม่ได้ตัดสินว่าผู้ใช้มีสิทธิ์อ่านระเบียนใด"
        },
        {
          "letter": "D",
          "text_en": "TCP reliability does not enforce application access rights.",
          "text_th": "กลไกส่งข้อมูลอย่างเชื่อถือได้ของ TCP ไม่ได้บังคับใช้สิทธิ์เข้าถึงของแอปพลิเคชัน"
        }
      ],
      "exam_tip": {
        "en": "Authentication establishes identity; authorization decides permitted resources.",
        "th": "การยืนยันตัวตนระบุว่าเป็นใคร ส่วนการตรวจสิทธิ์กำหนดว่าเข้าถึงทรัพยากรใดได้"
      }
    }
  },
  {
    "id": 694,
    "dom": 4,
    "question": "An IaaS guest-OS vulnerability ticket is marked resolved after the provider announces a hypervisor patch. The customer administers the guest OS, and no guest update or version check is recorded. Which evidence is needed to substantiate resolution of this specific ticket?",
    "options": [
      "A report showing that the VM's storage remains encrypted",
      "Confirmation that the VM can restart after the hypervisor maintenance",
      "The provider's hypervisor maintenance notice with the VM's account number attached",
      "Verification that the affected guest-OS component has been remediated"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Evidence must concern the affected component, such as a verified guest update/version or validated fix. Provider hypervisor maintenance addresses a different layer and cannot by itself close this guest finding. Option A is incorrect: Storage encryption is a different control and does not demonstrate guest-OS vulnerability remediation. Option B is incorrect: Restart success establishes an operational result, not removal of the specific guest-OS weakness. Option C is incorrect: Identifying the account does not change the layer addressed by the notice; it still does not demonstrate a guest-OS fix.",
    "short_explanation_en": "Remediation evidence must address the affected cloud component; a host-layer patch does not prove a guest-OS fix.",
    "question_th": "Ticket ช่องโหว่ Guest OS ใน IaaS ถูกระบุว่าแก้แล้วหลังผู้ให้บริการประกาศ Patch Hypervisor ลูกค้าบริหาร Guest OS และไม่มีบันทึกอัปเดตหรือตรวจ Version ของ Guest ต้องมีหลักฐานใดเพื่อยืนยันการแก้ไข Ticket นี้?",
    "options_th": [
      "รายงานว่า Storage ของ VM ยังเข้ารหัสอยู่",
      "การยืนยันว่า VM Restart ได้หลังบำรุงรักษา Hypervisor",
      "ประกาศบำรุงรักษา Hypervisor ของผู้ให้บริการพร้อมแนบหมายเลขบัญชี VM",
      "การตรวจยืนยันว่าส่วนประกอบ Guest OS ที่มีปัญหาได้รับการแก้ไข"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: หลักฐานต้องตรงกับส่วนประกอบที่มีปัญหา เช่น ตรวจอัปเดต/Version ของ Guest หรือยืนยันผลแก้ไข การดูแล Hypervisor เป็นอีกชั้นจึงปิดผลตรวจ Guest นี้ด้วยตัวมันเองไม่ได้\n- ข้อ A ไม่ถูกต้อง: การเข้ารหัส Storage เป็นคนละมาตรการและไม่แสดงการแก้ช่องโหว่ Guest OS\n- ข้อ B ไม่ถูกต้อง: การ Restart สำเร็จยืนยันผลด้านการทำงาน ไม่ใช่การแก้จุดอ่อนเฉพาะของ Guest OS\n- ข้อ C ไม่ถูกต้อง: การระบุบัญชีไม่ได้เปลี่ยนชั้นที่ประกาศนั้นแก้ไข จึงยังไม่แสดงการแก้ Guest OS",
    "explanation_detail": {
      "correct": {
        "en": "Evidence must concern the affected component, such as a verified guest update/version or validated fix. Provider hypervisor maintenance addresses a different layer and cannot by itself close this guest finding.",
        "th": "หลักฐานต้องตรงกับส่วนประกอบที่มีปัญหา เช่น ตรวจอัปเดต/Version ของ Guest หรือยืนยันผลแก้ไข การดูแล Hypervisor เป็นอีกชั้นจึงปิดผลตรวจ Guest นี้ด้วยตัวมันเองไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Storage encryption is a different control and does not demonstrate guest-OS vulnerability remediation.",
          "text_th": "การเข้ารหัส Storage เป็นคนละมาตรการและไม่แสดงการแก้ช่องโหว่ Guest OS"
        },
        {
          "letter": "B",
          "text_en": "Restart success establishes an operational result, not removal of the specific guest-OS weakness.",
          "text_th": "การ Restart สำเร็จยืนยันผลด้านการทำงาน ไม่ใช่การแก้จุดอ่อนเฉพาะของ Guest OS"
        },
        {
          "letter": "C",
          "text_en": "Identifying the account does not change the layer addressed by the notice; it still does not demonstrate a guest-OS fix.",
          "text_th": "การระบุบัญชีไม่ได้เปลี่ยนชั้นที่ประกาศนั้นแก้ไข จึงยังไม่แสดงการแก้ Guest OS"
        }
      ]
    }
  },
  {
    "id": 1194,
    "dom": 4,
    "question": "A router reports link failures, but the team also needs interface counters to calculate utilization. Which service should collect the counters?",
    "options": [
      "NTP synchronization",
      "SNMP polling",
      "SFTP archive transfer",
      "Syslog forwarding"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — NTP synchronizes time rather than collects interface counters.; B. Correct — SNMP polling retrieves interface counters, such as octet counts, whose changes over time can be used to calculate utilization.; C. Incorrect — SFTP transfers files rather than queries live device counters.; D. Incorrect — Syslog forwards event messages rather than polling interface traffic counters.",
    "short_explanation_en": "SNMP polling retrieves interface counters, such as octet counts, whose changes over time can be used to calculate utilization.",
    "question_th": "เราเตอร์รายงานเหตุการณ์ลิงก์ขัดข้อง แต่ทีมต้องการเก็บค่าตัวนับเพื่อนำมาคำนวณการใช้แบนด์วิดท์ของอินเทอร์เฟซด้วย ควรใช้บริการใดเก็บค่าตัวนับ?",
    "options_th": [
      "การซิงก์เวลาด้วย NTP",
      "การสอบถามข้อมูลด้วย SNMP",
      "การถ่ายโอนไฟล์เก็บถาวรด้วย SFTP",
      "การส่งต่อข้อความ Syslog"
    ],
    "explanation_th": "A. ผิด — NTP ใช้ซิงก์เวลา ไม่ได้เก็บค่าตัวนับของอินเทอร์เฟซ; B. ถูก — การสอบถามด้วย SNMP อ่านค่าตัวนับสำหรับการจัดการอุปกรณ์ เช่น จำนวนไบต์ของอินเทอร์เฟซเพื่อนำมาคำนวณอัตราการใช้งาน; C. ผิด — SFTP ถ่ายโอนไฟล์ ไม่ได้สอบถามค่าตัวนับปัจจุบันจากอุปกรณ์; D. ผิด — Syslog ส่งต่อข้อความเหตุการณ์ ไม่ใช่การสอบถามค่าตัวนับเพื่อคำนวณการใช้แบนด์วิดท์",
    "explanation_detail": {
      "correct": {
        "en": "SNMP polling retrieves interface counters, such as octet counts, whose changes over time can be used to calculate utilization.",
        "th": "การสอบถามด้วย SNMP อ่านค่าตัวนับสำหรับการจัดการอุปกรณ์ เช่น จำนวนไบต์ของอินเทอร์เฟซเพื่อนำมาคำนวณอัตราการใช้งาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NTP synchronizes time rather than collects interface counters.",
          "text_th": "NTP ใช้ซิงก์เวลา ไม่ได้เก็บค่าตัวนับของอินเทอร์เฟซ"
        },
        {
          "letter": "C",
          "text_en": "SFTP transfers files rather than queries live device counters.",
          "text_th": "SFTP ถ่ายโอนไฟล์ ไม่ได้สอบถามค่าตัวนับปัจจุบันจากอุปกรณ์"
        },
        {
          "letter": "D",
          "text_en": "Syslog forwards event messages rather than polling interface traffic counters.",
          "text_th": "Syslog ส่งต่อข้อความเหตุการณ์ ไม่ใช่การสอบถามค่าตัวนับเพื่อคำนวณการใช้แบนด์วิดท์"
        }
      ],
      "exam_tip": {
        "en": "SNMP counters support rate calculations; Syslog records events and NTP aligns time.",
        "th": "ตัวนับ SNMP ใช้คำนวณอัตราการใช้งาน ส่วน Syslog บันทึกเหตุการณ์และ NTP ทำเวลาให้ตรงกัน"
      }
    }
  },
  {
    "id": 1227,
    "dom": 4,
    "question": "Employees need a ready-to-use email application, not a development platform. Which response or conclusion BEST fits this situation?",
    "options": [
      "Hybrid cloud",
      "SaaS",
      "IaaS",
      "PaaS"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Hybrid cloud describes a composition of deployment infrastructures. It does not by itself supply a ready-to-use email application.\nB. Correct: SaaS provides access to a provider-operated application, so employees can use email without developing the application or managing its underlying platform.\nC. Incorrect: IaaS supplies computing, storage and networking resources. The customer would still need to install and operate the email software.\nD. Incorrect: PaaS provides a platform on which customers deploy applications; it is aimed at building or hosting software rather than simply consuming finished email.",
    "short_explanation_en": "SaaS provides access to a provider-operated application, so employees can use email without developing the application or managing its underlying platform.",
    "question_th": "พนักงานต้องการแอปพลิเคชันอีเมลที่พร้อมใช้งาน โดยไม่ต้องการแพลตฟอร์มสำหรับพัฒนาแอปพลิเคชัน รูปแบบใดเหมาะสมที่สุด?",
    "options_th": [
      "คลาวด์ผสม (Hybrid cloud)",
      "ซอฟต์แวร์ในรูปแบบบริการ (SaaS)",
      "โครงสร้างพื้นฐานในรูปแบบบริการ (IaaS)",
      "แพลตฟอร์มในรูปแบบบริการ (PaaS)"
    ],
    "explanation_th": "A. ผิด: คลาวด์ผสมบอกการประกอบโครงสร้างคลาวด์หลายแบบเข้าด้วยกัน ไม่ได้ระบุว่าจะมีแอปพลิเคชันอีเมลพร้อมใช้ให้พนักงาน\nB. ถูก: SaaS ให้ผู้ใช้เข้าถึงแอปพลิเคชันที่ผู้ให้บริการดำเนินการให้ พนักงานจึงใช้อีเมลได้โดยไม่ต้องพัฒนาแอปพลิเคชันหรือดูแลแพลตฟอร์มที่รองรับเอง\nC. ผิด: IaaS ให้ทรัพยากรประมวลผล พื้นที่จัดเก็บ และเครือข่าย ลูกค้ายังต้องติดตั้งและดำเนินการซอฟต์แวร์อีเมลเอง\nD. ผิด: PaaS ให้แพลตฟอร์มสำหรับนำแอปพลิเคชันของลูกค้าขึ้นใช้งาน เหมาะกับการพัฒนาหรือโฮสต์ซอฟต์แวร์ มากกว่าการใช้อีเมลสำเร็จรูป",
    "explanation_detail": {
      "correct": {
        "en": "SaaS provides access to a provider-operated application, so employees can use email without developing the application or managing its underlying platform.",
        "th": "SaaS ให้ผู้ใช้เข้าถึงแอปพลิเคชันที่ผู้ให้บริการดำเนินการให้ พนักงานจึงใช้อีเมลได้โดยไม่ต้องพัฒนาแอปพลิเคชันหรือดูแลแพลตฟอร์มที่รองรับเอง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Hybrid cloud describes a composition of deployment infrastructures. It does not by itself supply a ready-to-use email application.",
          "text_th": "คลาวด์ผสมบอกการประกอบโครงสร้างคลาวด์หลายแบบเข้าด้วยกัน ไม่ได้ระบุว่าจะมีแอปพลิเคชันอีเมลพร้อมใช้ให้พนักงาน"
        },
        {
          "letter": "C",
          "text_en": "IaaS supplies computing, storage and networking resources. The customer would still need to install and operate the email software.",
          "text_th": "IaaS ให้ทรัพยากรประมวลผล พื้นที่จัดเก็บ และเครือข่าย ลูกค้ายังต้องติดตั้งและดำเนินการซอฟต์แวร์อีเมลเอง"
        },
        {
          "letter": "D",
          "text_en": "PaaS provides a platform on which customers deploy applications; it is aimed at building or hosting software rather than simply consuming finished email.",
          "text_th": "PaaS ให้แพลตฟอร์มสำหรับนำแอปพลิเคชันของลูกค้าขึ้นใช้งาน เหมาะกับการพัฒนาหรือโฮสต์ซอฟต์แวร์ มากกว่าการใช้อีเมลสำเร็จรูป"
        }
      ],
      "exam_tip": {
        "en": "Ask what the customer consumes: infrastructure, an application platform, or a finished application.",
        "th": "พิจารณาว่าลูกค้าใช้สิ่งใด ได้แก่ โครงสร้างพื้นฐาน แพลตฟอร์มสำหรับแอปพลิเคชัน หรือแอปพลิเคชันสำเร็จรูป"
      }
    }
  },
  {
    "id": 1135,
    "dom": 4,
    "question": "Several independent hospitals share a restricted cloud with common compliance requirements. Which deployment model fits?",
    "options": [
      "Hybrid cloud",
      "Public cloud",
      "Community cloud",
      "Private cloud"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Hybrid cloud combines distinct cloud infrastructures; shared requirements alone do not establish this.\nB. Incorrect: Public cloud is available for general public use.\nC. Correct: Community cloud serves organizations with shared concerns such as compliance requirements.\nD. Incorrect: Private cloud is reserved for one organization rather than several independent hospitals.",
    "short_explanation_en": "Community cloud serves organizations with shared concerns such as compliance requirements.",
    "question_th": "โรงพยาบาลหลายแห่งซึ่งเป็นคนละองค์กรใช้คลาวด์ที่จำกัดผู้ใช้ร่วมกัน โดยมีข้อกำหนดด้านการปฏิบัติตามกฎระเบียบเหมือนกัน เป็นคลาวด์รูปแบบใด?",
    "options_th": [
      "คลาวด์แบบผสม (Hybrid cloud)",
      "คลาวด์สาธารณะ (Public cloud)",
      "คลาวด์ชุมชน (Community cloud)",
      "คลาวด์ส่วนตัว (Private cloud)"
    ],
    "explanation_th": "A. ผิด — Hybrid cloud ต้องเป็นการประกอบกันของโครงสร้างพื้นฐานคลาวด์ที่แตกต่างกัน การมีข้อกำหนดร่วมกันเพียงอย่างเดียวไม่แสดงลักษณะนี้\nB. ผิด — Public cloud เปิดให้บุคคลทั่วไปใช้บริการ ต่างจากคลาวด์ที่จำกัดไว้ให้กลุ่มโรงพยาบาลนี้\nC. ถูก — Community cloud จัดไว้ให้ชุมชนของหลายองค์กรที่มีความต้องการร่วมกัน เช่น ข้อกำหนดด้านการปฏิบัติตามกฎระเบียบ\nD. ผิด — Private cloud จัดไว้สำหรับองค์กรเดียว ไม่ตรงกับโรงพยาบาลหลายองค์กรที่ใช้ร่วมกัน",
    "explanation_detail": {
      "correct": {
        "en": "Community cloud serves organizations with shared concerns such as compliance requirements.",
        "th": "Community cloud จัดไว้ให้ชุมชนของหลายองค์กรที่มีความต้องการร่วมกัน เช่น ข้อกำหนดด้านการปฏิบัติตามกฎระเบียบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Hybrid cloud combines distinct cloud infrastructures; shared requirements alone do not establish this.",
          "text_th": "Hybrid cloud ต้องเป็นการประกอบกันของโครงสร้างพื้นฐานคลาวด์ที่แตกต่างกัน การมีข้อกำหนดร่วมกันเพียงอย่างเดียวไม่แสดงลักษณะนี้"
        },
        {
          "letter": "B",
          "text_en": "Public cloud is available for general public use.",
          "text_th": "Public cloud เปิดให้บุคคลทั่วไปใช้บริการ ต่างจากคลาวด์ที่จำกัดไว้ให้กลุ่มโรงพยาบาลนี้"
        },
        {
          "letter": "D",
          "text_en": "Private cloud is reserved for one organization rather than several independent hospitals.",
          "text_th": "Private cloud จัดไว้สำหรับองค์กรเดียว ไม่ตรงกับโรงพยาบาลหลายองค์กรที่ใช้ร่วมกัน"
        }
      ],
      "exam_tip": {
        "en": "Classify a deployment by who the infrastructure is reserved for, not by how sensitive its data is.",
        "th": "จำแนกรูปแบบการติดตั้งจากกลุ่มองค์กรที่มีสิทธิ์ใช้โครงสร้างพื้นฐาน ไม่ใช่ความอ่อนไหวของข้อมูล"
      }
    }
  },
  {
    "id": 1163,
    "dom": 4,
    "question": "A patch was installed during an approved shutdown, but the controller has not been tested. Which response or conclusion BEST fits this situation?",
    "options": [
      "Close finding from installer message alone",
      "Skip operational checks",
      "Verify remediation and safe operation",
      "Remove monitoring"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: An installer success message alone does not verify remediation or safe controller behavior.\nB. Incorrect: Skipping operational checks leaves safety and effectiveness unverified.\nC. Correct: Verify that the patch resolves the flaw and that the controller operates safely after the approved shutdown.\nD. Incorrect: Removing monitoring reduces visibility into post-patch problems.",
    "short_explanation_en": "Verify that the patch resolves the flaw and that the controller operates safely after the approved shutdown.",
    "question_th": "ติดตั้งแพตช์ให้ตัวควบคุมระหว่างการหยุดระบบที่อนุมัติแล้ว แต่ยังไม่ได้ทดสอบตัวควบคุม ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ปิดประเด็นจากข้อความติดตั้งสำเร็จเพียงอย่างเดียว",
      "ข้ามการตรวจการทำงาน",
      "ยืนยันการแก้ช่องโหว่และการทำงานที่ปลอดภัย",
      "ยกเลิกการเฝ้าติดตาม"
    ],
    "explanation_th": "A. ผิด — ข้อความติดตั้งสำเร็จอย่างเดียวไม่ยืนยันว่าช่องโหว่หายไปหรือว่าตัวควบคุมทำงานปลอดภัย\nB. ผิด — การข้ามการตรวจทำให้ไม่ทราบทั้งประสิทธิผลของแพตช์และความปลอดภัยของการทำงาน\nC. ถูก — ต้องยืนยันว่าแพตช์แก้ช่องโหว่และตัวควบคุมทำงานได้อย่างปลอดภัยหลังติดตั้งในช่วงหยุดระบบที่อนุมัติ\nD. ผิด — การยกเลิกการเฝ้าติดตามลดโอกาสพบปัญหาที่เกิดหลังติดตั้งแพตช์",
    "explanation_detail": {
      "correct": {
        "en": "Verify that the patch resolves the flaw and that the controller operates safely after the approved shutdown.",
        "th": "ต้องยืนยันว่าแพตช์แก้ช่องโหว่และตัวควบคุมทำงานได้อย่างปลอดภัยหลังติดตั้งในช่วงหยุดระบบที่อนุมัติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An installer success message alone does not verify remediation or safe controller behavior.",
          "text_th": "ข้อความติดตั้งสำเร็จอย่างเดียวไม่ยืนยันว่าช่องโหว่หายไปหรือว่าตัวควบคุมทำงานปลอดภัย"
        },
        {
          "letter": "B",
          "text_en": "Skipping operational checks leaves safety and effectiveness unverified.",
          "text_th": "การข้ามการตรวจทำให้ไม่ทราบทั้งประสิทธิผลของแพตช์และความปลอดภัยของการทำงาน"
        },
        {
          "letter": "D",
          "text_en": "Removing monitoring reduces visibility into post-patch problems.",
          "text_th": "การยกเลิกการเฝ้าติดตามลดโอกาสพบปัญหาที่เกิดหลังติดตั้งแพตช์"
        }
      ],
      "exam_tip": {
        "en": "For operational controllers, patch validation includes both vulnerability remediation and safe process operation.",
        "th": "สำหรับตัวควบคุมในงานปฏิบัติการ การตรวจผลแพตช์ต้องครอบคลุมทั้งการแก้ช่องโหว่และการทำงานของกระบวนการอย่างปลอดภัย"
      }
    }
  },
  {
    "id": 698,
    "dom": 4,
    "question": "A public-cloud service supports standard network clients and pools infrastructure among tenants. Its agreement assigns physical-network operation to the provider and tenant inbound-rule configuration to the customer. Which conclusion follows?",
    "options": [
      "Shared security requires provider and customer to configure half of every rule",
      "These cloud characteristics coexist with the customer's responsibility for its inbound rules",
      "Broad network access requires the customer to allow inbound connections from every network",
      "Pooling automatically validates the customer's inbound rules"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Standard network access and shared allocation do not erase the stated control boundary. The customer must configure its rules despite provider operation of the underlying network. Option A is incorrect: Shared responsibility is allocated by components and controls, not an equal split of each task. Option C is incorrect: Broad network access describes access capabilities, not unrestricted authorization to customer resources. Option D is incorrect: Sharing infrastructure does not establish that tenant-specific rules match the customer's approved traffic policy.",
    "short_explanation_en": "Cloud characteristics do not determine authorization or erase the component-specific responsibility boundary.",
    "question_th": "บริการ Public Cloud รองรับ Network Client มาตรฐานและใช้ Infrastructure ร่วมระหว่าง Tenant ข้อตกลงให้ผู้ให้บริการดูแล Physical Network และลูกค้าตั้งกฎขาเข้าของ Tenant ข้อสรุปใดถูกต้อง?",
    "options_th": [
      "Shared Security ต้องให้ผู้ให้บริการกับลูกค้าตั้งกฎคนละครึ่งทุกข้อ",
      "คุณลักษณะ Cloud เหล่านี้อยู่ร่วมกับหน้าที่ลูกค้าในการตั้งกฎขาเข้าของตน",
      "Broad Network Access กำหนดให้ลูกค้าอนุญาตขาเข้าจากทุกเครือข่าย",
      "Pooling ตรวจยืนยันกฎขาเข้าของลูกค้าโดยอัตโนมัติ"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การเข้าผ่านเครือข่ายมาตรฐานและการจัดสรรร่วมไม่ได้ลบขอบเขตควบคุมที่ระบุ ลูกค้าต้องตั้งกฎแม้ผู้ให้บริการดูแลเครือข่ายพื้นฐาน\n- ข้อ A ไม่ถูกต้อง: Shared Responsibility แบ่งตามส่วนประกอบและมาตรการ ไม่ใช่แบ่งทุกงานเท่ากัน\n- ข้อ C ไม่ถูกต้อง: Broad Network Access อธิบายความสามารถในการเข้าถึง ไม่ใช่สิทธิ์ไม่จำกัดต่อทรัพยากรลูกค้า\n- ข้อ D ไม่ถูกต้อง: การใช้ Infrastructure ร่วมไม่ได้ยืนยันว่ากฎ Tenant ตรงกับนโยบายทราฟฟิกที่ลูกค้าอนุมัติ",
    "explanation_detail": {
      "correct": {
        "en": "Standard network access and shared allocation do not erase the stated control boundary. The customer must configure its rules despite provider operation of the underlying network.",
        "th": "การเข้าผ่านเครือข่ายมาตรฐานและการจัดสรรร่วมไม่ได้ลบขอบเขตควบคุมที่ระบุ ลูกค้าต้องตั้งกฎแม้ผู้ให้บริการดูแลเครือข่ายพื้นฐาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Shared responsibility is allocated by components and controls, not an equal split of each task.",
          "text_th": "Shared Responsibility แบ่งตามส่วนประกอบและมาตรการ ไม่ใช่แบ่งทุกงานเท่ากัน"
        },
        {
          "letter": "C",
          "text_en": "Broad network access describes access capabilities, not unrestricted authorization to customer resources.",
          "text_th": "Broad Network Access อธิบายความสามารถในการเข้าถึง ไม่ใช่สิทธิ์ไม่จำกัดต่อทรัพยากรลูกค้า"
        },
        {
          "letter": "D",
          "text_en": "Sharing infrastructure does not establish that tenant-specific rules match the customer's approved traffic policy.",
          "text_th": "การใช้ Infrastructure ร่วมไม่ได้ยืนยันว่ากฎ Tenant ตรงกับนโยบายทราฟฟิกที่ลูกค้าอนุมัติ"
        }
      ]
    }
  },
  {
    "id": 1155,
    "dom": 4,
    "question": "A public cloud customer stores private records with strict access controls. Which response or conclusion BEST fits this situation?",
    "options": [
      "Public cloud can contain private data",
      "It becomes hybrid cloud",
      "It becomes private cloud",
      "It becomes community cloud"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Public cloud describes service availability, not public readability of all customer data; private records can remain access-controlled.\nB. Incorrect: Private customer records alone do not establish a hybrid composition.\nC. Incorrect: Restricted data access does not make a generally available cloud infrastructure private.\nD. Incorrect: Private records alone do not create a community cloud.",
    "short_explanation_en": "Public cloud describes service availability, not public readability of all customer data; private records can remain access-controlled.",
    "question_th": "ลูกค้าคลาวด์สาธารณะเก็บข้อมูลที่ต้องจำกัดการเข้าถึงไว้โดยใช้การควบคุมสิทธิ์อย่างเข้มงวด ข้อสรุปใดถูกต้องที่สุด?",
    "options_th": [
      "คลาวด์สาธารณะสามารถเก็บข้อมูลที่ไม่เปิดเผยต่อสาธารณะได้",
      "คลาวด์นั้นกลายเป็น Hybrid cloud",
      "คลาวด์นั้นกลายเป็น Private cloud",
      "คลาวด์นั้นกลายเป็น Community cloud"
    ],
    "explanation_th": "A. ถูก — คำว่า Public cloud หมายถึงบริการที่เปิดให้บุคคลทั่วไปใช้ ไม่ได้หมายความว่าทุกคนอ่านข้อมูลของลูกค้าได้ ข้อมูลยังจำกัดสิทธิ์ได้\nB. ผิด — ข้อมูลที่ไม่เปิดเผยของลูกค้าเพียงอย่างเดียวไม่ทำให้เกิดการประกอบคลาวด์แบบ Hybrid\nC. ผิด — การจำกัดสิทธิ์ข้อมูลไม่ได้ทำให้โครงสร้างพื้นฐานที่เปิดให้ทั่วไปใช้กลายเป็น Private cloud\nD. ผิด — การเก็บข้อมูลที่ไม่เปิดเผยไม่ได้สร้าง Community cloud สำหรับกลุ่มองค์กร",
    "explanation_detail": {
      "correct": {
        "en": "Public cloud describes service availability, not public readability of all customer data; private records can remain access-controlled.",
        "th": "คำว่า Public cloud หมายถึงบริการที่เปิดให้บุคคลทั่วไปใช้ ไม่ได้หมายความว่าทุกคนอ่านข้อมูลของลูกค้าได้ ข้อมูลยังจำกัดสิทธิ์ได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Private customer records alone do not establish a hybrid composition.",
          "text_th": "ข้อมูลที่ไม่เปิดเผยของลูกค้าเพียงอย่างเดียวไม่ทำให้เกิดการประกอบคลาวด์แบบ Hybrid"
        },
        {
          "letter": "C",
          "text_en": "Restricted data access does not make a generally available cloud infrastructure private.",
          "text_th": "การจำกัดสิทธิ์ข้อมูลไม่ได้ทำให้โครงสร้างพื้นฐานที่เปิดให้ทั่วไปใช้กลายเป็น Private cloud"
        },
        {
          "letter": "D",
          "text_en": "Private records alone do not create a community cloud.",
          "text_th": "การเก็บข้อมูลที่ไม่เปิดเผยไม่ได้สร้าง Community cloud สำหรับกลุ่มองค์กร"
        }
      ],
      "exam_tip": {
        "en": "Cloud deployment type and data-access policy are separate properties.",
        "th": "รูปแบบการติดตั้งคลาวด์กับนโยบายเข้าถึงข้อมูลเป็นคนละคุณสมบัติ"
      }
    }
  },
  {
    "id": 1228,
    "dom": 4,
    "question": "A file arrives intact over TCP, but a network observer can read it. What is missing?",
    "options": [
      "Retransmission",
      "Flow control",
      "Sequence numbers",
      "Encryption in transit"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Retransmission recovers lost data. It improves reliable delivery but does not conceal file contents from an observer.\nB. Incorrect: Flow control keeps a sender from overrunning a receiver. It manages volume rather than protecting data confidentiality.\nC. Incorrect: TCP sequence numbers support ordered delivery and loss recovery. They do not encrypt the application payload.\nD. Correct: TCP reliability does not provide confidentiality. Encryption in transit, such as properly configured TLS, protects file contents from passive network observation.",
    "short_explanation_en": "TCP reliability does not provide confidentiality. Encryption in transit, such as properly configured TLS, protects file contents from passive network observation.",
    "question_th": "ไฟล์ถูกส่งผ่าน TCP มาถึงครบถ้วน แต่ผู้ที่ดักสังเกตการรับส่งข้อมูลบนเครือข่ายอ่านเนื้อหาได้ สิ่งใดที่ยังขาดอยู่?",
    "options_th": [
      "การส่งข้อมูลซ้ำ",
      "การควบคุมการไหลของข้อมูล",
      "หมายเลขลำดับข้อมูล",
      "การเข้ารหัสข้อมูลระหว่างส่ง"
    ],
    "explanation_th": "A. ผิด: การส่งซ้ำช่วยกู้ข้อมูลที่สูญหายและเพิ่มความเชื่อถือได้ในการส่ง แต่ไม่ได้ซ่อนเนื้อหาไฟล์จากผู้ดักสังเกต\nB. ผิด: การควบคุมการไหลป้องกันผู้ส่งส่งข้อมูลเกินที่ผู้รับรองรับได้ เป็นการจัดการปริมาณข้อมูล ไม่ใช่การรักษาความลับ\nC. ผิด: หมายเลขลำดับของ TCP ช่วยเรียงข้อมูลและกู้คืนข้อมูลที่สูญหาย ไม่ได้เข้ารหัสเนื้อหาที่แอปพลิเคชันส่ง\nD. ถูก: ความเชื่อถือได้ของ TCP ไม่ได้ทำให้ข้อมูลเป็นความลับ การเข้ารหัสระหว่างส่ง เช่น TLS ที่กำหนดค่าอย่างเหมาะสม ช่วยป้องกันผู้ดักสังเกตบนเครือข่ายอ่านเนื้อหาไฟล์",
    "explanation_detail": {
      "correct": {
        "en": "TCP reliability does not provide confidentiality. Encryption in transit, such as properly configured TLS, protects file contents from passive network observation.",
        "th": "ความเชื่อถือได้ของ TCP ไม่ได้ทำให้ข้อมูลเป็นความลับ การเข้ารหัสระหว่างส่ง เช่น TLS ที่กำหนดค่าอย่างเหมาะสม ช่วยป้องกันผู้ดักสังเกตบนเครือข่ายอ่านเนื้อหาไฟล์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Retransmission recovers lost data. It improves reliable delivery but does not conceal file contents from an observer.",
          "text_th": "การส่งซ้ำช่วยกู้ข้อมูลที่สูญหายและเพิ่มความเชื่อถือได้ในการส่ง แต่ไม่ได้ซ่อนเนื้อหาไฟล์จากผู้ดักสังเกต"
        },
        {
          "letter": "B",
          "text_en": "Flow control keeps a sender from overrunning a receiver. It manages volume rather than protecting data confidentiality.",
          "text_th": "การควบคุมการไหลป้องกันผู้ส่งส่งข้อมูลเกินที่ผู้รับรองรับได้ เป็นการจัดการปริมาณข้อมูล ไม่ใช่การรักษาความลับ"
        },
        {
          "letter": "C",
          "text_en": "TCP sequence numbers support ordered delivery and loss recovery. They do not encrypt the application payload.",
          "text_th": "หมายเลขลำดับของ TCP ช่วยเรียงข้อมูลและกู้คืนข้อมูลที่สูญหาย ไม่ได้เข้ารหัสเนื้อหาที่แอปพลิเคชันส่ง"
        }
      ],
      "exam_tip": {
        "en": "Distinguish reliable transport from cryptographic confidentiality; a TCP checksum is also not proof against deliberate alteration.",
        "th": "แยกความเชื่อถือได้ในการขนส่งออกจากการรักษาความลับด้วยการเข้ารหัส และอย่าถือว่า checksum ของ TCP ป้องกันการแก้ไขโดยเจตนาได้"
      }
    }
  },
  {
    "id": 1150,
    "dom": 4,
    "question": "Two security tools share one privileged account. That account is compromised. What improves independence?",
    "options": [
      "Add another tool using same account",
      "Disable alerts",
      "Increase password length only",
      "Separate least-privilege credentials"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Another tool using the same compromised account retains the shared dependency.\nB. Incorrect: Disabling alerts reduces detection rather than administrative coupling.\nC. Incorrect: A longer password does not separate privileges once the shared account is compromised.\nD. Correct: Separate least-privilege credentials reduce the shared administrative failure path.",
    "short_explanation_en": "Separate least-privilege credentials reduce the shared administrative failure path.",
    "question_th": "เครื่องมือรักษาความปลอดภัยสองตัวใช้บัญชีสิทธิ์สูงร่วมกัน และบัญชีนั้นถูกยึดครองแล้ว สิ่งใดช่วยให้เครื่องมือทั้งสองเป็นอิสระต่อกันมากขึ้น?",
    "options_th": [
      "เพิ่มเครื่องมืออีกตัวที่ใช้บัญชีเดิม",
      "ปิดการแจ้งเตือน",
      "เพิ่มความยาวรหัสผ่านเพียงอย่างเดียว",
      "แยกข้อมูลรับรองโดยให้สิทธิ์เท่าที่แต่ละเครื่องมือต้องใช้"
    ],
    "explanation_th": "A. ผิด — เครื่องมือใหม่ที่ใช้บัญชีซึ่งถูกยึดครองยังเสี่ยงจากจุดร่วมเดิม\nB. ผิด — การปิดการแจ้งเตือนลดความสามารถตรวจจับ ไม่ได้แยกการจัดการของเครื่องมือ\nC. ผิด — รหัสผ่านที่ยาวขึ้นเพียงอย่างเดียวไม่แยกสิทธิ์หรือขอบเขตความเสียหายจากบัญชีร่วมที่ถูกยึดครอง\nD. ถูก — การแยกข้อมูลรับรองและให้สิทธิ์เท่าที่จำเป็นลดโอกาสที่การยึดบัญชีเดียวจะกระทบทั้งสองเครื่องมือ",
    "explanation_detail": {
      "correct": {
        "en": "Separate least-privilege credentials reduce the shared administrative failure path.",
        "th": "การแยกข้อมูลรับรองและให้สิทธิ์เท่าที่จำเป็นลดโอกาสที่การยึดบัญชีเดียวจะกระทบทั้งสองเครื่องมือ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Another tool using the same compromised account retains the shared dependency.",
          "text_th": "เครื่องมือใหม่ที่ใช้บัญชีซึ่งถูกยึดครองยังเสี่ยงจากจุดร่วมเดิม"
        },
        {
          "letter": "B",
          "text_en": "Disabling alerts reduces detection rather than administrative coupling.",
          "text_th": "การปิดการแจ้งเตือนลดความสามารถตรวจจับ ไม่ได้แยกการจัดการของเครื่องมือ"
        },
        {
          "letter": "C",
          "text_en": "A longer password does not separate privileges once the shared account is compromised.",
          "text_th": "รหัสผ่านที่ยาวขึ้นเพียงอย่างเดียวไม่แยกสิทธิ์หรือขอบเขตความเสียหายจากบัญชีร่วมที่ถูกยึดครอง"
        }
      ],
      "exam_tip": {
        "en": "Defense in depth is weakened when multiple controls share one privileged compromise path.",
        "th": "การป้องกันหลายชั้นอ่อนแอลงเมื่อหลายมาตรการมีช่องทางถูกยึดผ่านบัญชีสิทธิ์สูงเดียวกัน"
      }
    }
  },
  {
    "id": 696,
    "dom": 4,
    "question": "A research organization has its own private cloud. It also uses a separate community cloud reserved for participating research institutions with shared security requirements. The two remain distinct but are linked by technology enabling application and data portability. Which description BEST fits the combined arrangement?",
    "options": [
      "Public cloud because data can move between organizations",
      "Unconnected cloud use because hybrid requires a public/private pair",
      "Hybrid cloud composed of distinct private and community infrastructures",
      "A single private cloud because all participants have security requirements"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. NIST hybrid composition can combine distinct private, community or public infrastructures with portability-enabling integration. It need not include a public cloud in every case. Option A is incorrect: The described community is restricted to participants; data portability does not establish open public use. Option B is incorrect: The stem explicitly supplies portability integration, and NIST's definition is broader than the common public/private example. Option D is incorrect: The infrastructures remain distinct and one serves a defined community of organizations, rather than exclusive use by the single research organization.",
    "short_explanation_en": "Hybrid describes integrated distinct cloud infrastructures, not exclusively a public/private pair.",
    "question_th": "องค์กรวิจัยมี Private Cloud ของตนและใช้ Community Cloud อีกชุดที่สงวนให้สถาบันวิจัยสมาชิกซึ่งมีข้อกำหนดความปลอดภัยร่วมกัน ทั้งสองยังแยกกันแต่เชื่อมด้วยเทคโนโลยีให้ย้ายแอปและข้อมูลได้ คำอธิบายใดตรงกับรูปแบบรวมที่สุด?",
    "options_th": [
      "Public Cloud เพราะข้อมูลเคลื่อนระหว่างองค์กรได้",
      "การใช้ Cloud ที่ไม่เชื่อมกัน เพราะ Hybrid ต้องเป็นคู่ Public/Private",
      "Hybrid Cloud ที่ประกอบด้วย Private และ Community Infrastructure ที่แยกกัน",
      "Private Cloud ชุดเดียวเพราะทุกสมาชิกมีข้อกำหนดความปลอดภัย"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: องค์ประกอบ Hybrid ตาม NIST รวม Private, Community หรือ Public ที่แยกกันด้วยการเชื่อมให้ย้ายงานได้ ไม่จำเป็นต้องมี Public Cloud ทุกกรณี\n- ข้อ A ไม่ถูกต้อง: Community ที่ระบุจำกัดเฉพาะสมาชิก การย้ายข้อมูลไม่ได้แสดงว่าเปิดให้สาธารณะใช้\n- ข้อ B ไม่ถูกต้อง: โจทย์ระบุการเชื่อมเพื่อย้ายงานชัดเจน และนิยาม NIST กว้างกว่าตัวอย่าง Public/Private ที่พบบ่อย\n- ข้อ D ไม่ถูกต้อง: Infrastructure ยังแยกกัน และชุดหนึ่งให้บริการชุมชนองค์กรที่กำหนด ไม่ใช่ให้เฉพาะองค์กรวิจัยเดียว",
    "explanation_detail": {
      "correct": {
        "en": "NIST hybrid composition can combine distinct private, community or public infrastructures with portability-enabling integration. It need not include a public cloud in every case.",
        "th": "องค์ประกอบ Hybrid ตาม NIST รวม Private, Community หรือ Public ที่แยกกันด้วยการเชื่อมให้ย้ายงานได้ ไม่จำเป็นต้องมี Public Cloud ทุกกรณี"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The described community is restricted to participants; data portability does not establish open public use.",
          "text_th": "Community ที่ระบุจำกัดเฉพาะสมาชิก การย้ายข้อมูลไม่ได้แสดงว่าเปิดให้สาธารณะใช้"
        },
        {
          "letter": "B",
          "text_en": "The stem explicitly supplies portability integration, and NIST's definition is broader than the common public/private example.",
          "text_th": "โจทย์ระบุการเชื่อมเพื่อย้ายงานชัดเจน และนิยาม NIST กว้างกว่าตัวอย่าง Public/Private ที่พบบ่อย"
        },
        {
          "letter": "D",
          "text_en": "The infrastructures remain distinct and one serves a defined community of organizations, rather than exclusive use by the single research organization.",
          "text_th": "Infrastructure ยังแยกกัน และชุดหนึ่งให้บริการชุมชนองค์กรที่กำหนด ไม่ใช่ให้เฉพาะองค์กรวิจัยเดียว"
        }
      ]
    }
  },
  {
    "id": 1167,
    "dom": 4,
    "question": "A team needs secure interactive remote shell administration of a Linux server and does not need file transfer. Which option fits?",
    "options": [
      "SSH",
      "SFTP only",
      "FTPS",
      "SNMP trap"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: SSH provides secure interactive remote shell administration of the Linux server.\nB. Incorrect: SFTP alone supplies file transfer rather than the requested interactive administration.\nC. Incorrect: FTPS secures file transfer rather than interactive shell access.\nD. Incorrect: An SNMP trap sends an event notification rather than an administrative shell.",
    "short_explanation_en": "SSH provides secure interactive remote shell administration of the Linux server.",
    "question_th": "ทีมต้องดูแลเซิร์ฟเวอร์ Linux ผ่านเชลล์ระยะไกลอย่างปลอดภัย โดยไม่ต้องถ่ายโอนไฟล์ ควรใช้สิ่งใด?",
    "options_th": [
      "SSH",
      "เฉพาะ SFTP",
      "FTPS",
      "SNMP trap"
    ],
    "explanation_th": "A. ถูก — SSH ให้การเข้าถึงเชลล์แบบโต้ตอบที่ปลอดภัยสำหรับดูแลเซิร์ฟเวอร์ Linux จากระยะไกล\nB. ผิด — SFTP เพียงอย่างเดียวให้บริการถ่ายโอนไฟล์ ไม่ใช่เชลล์แบบโต้ตอบที่โจทย์ต้องการ\nC. ผิด — FTPS ปกป้องการถ่ายโอนไฟล์ ไม่ได้ให้เชลล์ระยะไกลแบบโต้ตอบ\nD. ผิด — SNMP trap ส่งการแจ้งเหตุการณ์ ไม่ได้เปิดเชลล์ให้ดูแลระบบ",
    "explanation_detail": {
      "correct": {
        "en": "SSH provides secure interactive remote shell administration of the Linux server.",
        "th": "SSH ให้การเข้าถึงเชลล์แบบโต้ตอบที่ปลอดภัยสำหรับดูแลเซิร์ฟเวอร์ Linux จากระยะไกล"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "SFTP alone supplies file transfer rather than the requested interactive administration.",
          "text_th": "SFTP เพียงอย่างเดียวให้บริการถ่ายโอนไฟล์ ไม่ใช่เชลล์แบบโต้ตอบที่โจทย์ต้องการ"
        },
        {
          "letter": "C",
          "text_en": "FTPS secures file transfer rather than interactive shell access.",
          "text_th": "FTPS ปกป้องการถ่ายโอนไฟล์ ไม่ได้ให้เชลล์ระยะไกลแบบโต้ตอบ"
        },
        {
          "letter": "D",
          "text_en": "An SNMP trap sends an event notification rather than an administrative shell.",
          "text_th": "SNMP trap ส่งการแจ้งเหตุการณ์ ไม่ได้เปิดเชลล์ให้ดูแลระบบ"
        }
      ],
      "exam_tip": {
        "en": "SSH supports remote shells; SFTP and FTPS are file-transfer mechanisms.",
        "th": "SSH รองรับเชลล์ระยะไกล ส่วน SFTP และ FTPS ใช้ถ่ายโอนไฟล์"
      }
    }
  },
  {
    "id": 1149,
    "dom": 4,
    "question": "A firewall rule refers to TCP ports. Which OSI layer provides the information used by this rule?",
    "options": [
      "Transport",
      "Application",
      "Network",
      "Data Link"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: TCP port numbers belong to the Transport layer, OSI Layer 4.\nB. Incorrect: Application describes application services rather than TCP port fields.\nC. Incorrect: Network supplies IP addressing and routing information.\nD. Incorrect: Data Link supplies local-link framing and MAC addressing.",
    "short_explanation_en": "TCP port numbers belong to the Transport layer, OSI Layer 4.",
    "question_th": "กฎไฟร์วอลล์อ้างอิงหมายเลขพอร์ต TCP ข้อมูลที่กฎนี้ใช้เป็นของชั้นใดใน OSI?",
    "options_th": [
      "Transport",
      "Application",
      "Network",
      "Data Link"
    ],
    "explanation_th": "A. ถูก — หมายเลขพอร์ต TCP อยู่ในชั้น Transport หรือ OSI Layer 4\nB. ผิด — ชั้น Application เกี่ยวข้องกับบริการของแอปพลิเคชัน ไม่ใช่ตำแหน่งของฟิลด์พอร์ตในส่วนหัว TCP\nC. ผิด — ชั้น Network ให้ข้อมูลที่อยู่ IP และการกำหนดเส้นทาง ไม่ใช่หมายเลขพอร์ต TCP\nD. ผิด — ชั้น Data Link จัดการเฟรมและที่อยู่ MAC บนลิงก์เฉพาะที่ ไม่ใช่พอร์ต TCP",
    "explanation_detail": {
      "correct": {
        "en": "TCP port numbers belong to the Transport layer, OSI Layer 4.",
        "th": "หมายเลขพอร์ต TCP อยู่ในชั้น Transport หรือ OSI Layer 4"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Application describes application services rather than TCP port fields.",
          "text_th": "ชั้น Application เกี่ยวข้องกับบริการของแอปพลิเคชัน ไม่ใช่ตำแหน่งของฟิลด์พอร์ตในส่วนหัว TCP"
        },
        {
          "letter": "C",
          "text_en": "Network supplies IP addressing and routing information.",
          "text_th": "ชั้น Network ให้ข้อมูลที่อยู่ IP และการกำหนดเส้นทาง ไม่ใช่หมายเลขพอร์ต TCP"
        },
        {
          "letter": "D",
          "text_en": "Data Link supplies local-link framing and MAC addressing.",
          "text_th": "ชั้น Data Link จัดการเฟรมและที่อยู่ MAC บนลิงก์เฉพาะที่ ไม่ใช่พอร์ต TCP"
        }
      ],
      "exam_tip": {
        "en": "IP addresses indicate Layer 3; TCP/UDP ports indicate Layer 4.",
        "th": "ที่อยู่ IP เป็นข้อมูล Layer 3 ส่วนพอร์ต TCP/UDP เป็นข้อมูล Layer 4"
      }
    }
  },
  {
    "id": 1195,
    "dom": 4,
    "question": "A network path works, but a TCP connection cannot be established to the application port. At which OSI layer does this failed connection-establishment mechanism operate?",
    "options": [
      "Physical",
      "Transport",
      "Data Link",
      "Presentation"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — The scenario says the network path works; the reported failure concerns the TCP connection.; B. Correct — TCP connection establishment and port information belong to the Transport layer.; C. Incorrect — Data Link handles local frames rather than TCP connection establishment.; D. Incorrect — Presentation functions do not establish a TCP transport connection.",
    "short_explanation_en": "TCP connection establishment and port information belong to the Transport layer.",
    "question_th": "เส้นทางเครือข่ายใช้งานได้ แต่ไม่สามารถสร้างการเชื่อมต่อ TCP ไปยังพอร์ตของแอปพลิเคชันได้ กลไกการสร้างการเชื่อมต่อที่ล้มเหลวนี้อยู่ในชั้นใดของแบบจำลอง OSI?",
    "options_th": [
      "ชั้นกายภาพ (Physical)",
      "ชั้นขนส่ง (Transport)",
      "ชั้นเชื่อมโยงข้อมูล (Data Link)",
      "ชั้นนำเสนอ (Presentation)"
    ],
    "explanation_th": "A. ผิด — โจทย์ระบุว่าเส้นทางเครือข่ายใช้งานได้ ส่วนกลไกที่ถามคือการสร้างการเชื่อมต่อ TCP ไม่ใช่การส่งสัญญาณทางกายภาพ; B. ถูก — การสร้างการเชื่อมต่อ TCP และหมายเลขพอร์ตเป็นหน้าที่ของชั้นขนส่ง; C. ผิด — ชั้นเชื่อมโยงข้อมูลจัดการเฟรมบนลิงก์ ไม่ได้สร้างการเชื่อมต่อ TCP; D. ผิด — หน้าที่ของชั้นนำเสนอไม่ได้รวมการสร้างการเชื่อมต่อ TCP",
    "explanation_detail": {
      "correct": {
        "en": "TCP connection establishment and port information belong to the Transport layer.",
        "th": "การสร้างการเชื่อมต่อ TCP และหมายเลขพอร์ตเป็นหน้าที่ของชั้นขนส่ง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The scenario says the network path works; the reported failure concerns the TCP connection.",
          "text_th": "โจทย์ระบุว่าเส้นทางเครือข่ายใช้งานได้ ส่วนกลไกที่ถามคือการสร้างการเชื่อมต่อ TCP ไม่ใช่การส่งสัญญาณทางกายภาพ"
        },
        {
          "letter": "C",
          "text_en": "Data Link handles local frames rather than TCP connection establishment.",
          "text_th": "ชั้นเชื่อมโยงข้อมูลจัดการเฟรมบนลิงก์ ไม่ได้สร้างการเชื่อมต่อ TCP"
        },
        {
          "letter": "D",
          "text_en": "Presentation functions do not establish a TCP transport connection.",
          "text_th": "หน้าที่ของชั้นนำเสนอไม่ได้รวมการสร้างการเชื่อมต่อ TCP"
        }
      ],
      "exam_tip": {
        "en": "Classify the failed mechanism separately from investigating its underlying cause.",
        "th": "แยกการระบุชั้นของกลไกที่ล้มเหลวออกจากการสืบหาสาเหตุที่แท้จริง"
      }
    }
  },
  {
    "id": 1081,
    "dom": 4,
    "question": "Several independent research institutes need a cloud environment reserved for their consortium. They share specified security and governance concerns, and access is restricted to participating institutes rather than the general public or one institute alone. Which deployment model best matches this requirement?",
    "options": [
      "Community cloud",
      "Private cloud for one institute exclusively",
      "Public cloud open for general use",
      "Hybrid cloud merely because several institutes are members"
    ],
    "correct_idx": 0,
    "explanation": "A community cloud serves a defined community of organizations with shared concerns. It need not be restricted to one organization's exclusive use.\n\nB: Exclusive use by one organization does not meet the described multi-organization community scope.\nC: General public availability differs from the stated restriction to the consortium.\nD: Multiple participating organizations do not by themselves establish a composition of distinct cloud infrastructures.",
    "short_explanation_en": "A community cloud serves a defined community of organizations with shared concerns. It need not be restricted to one organization's exclusive use.",
    "question_th": "สถาบันวิจัยอิสระหลายแห่งต้องการสภาพแวดล้อมคลาวด์สงวนไว้ให้กลุ่มความร่วมมือของตน สถาบันมีข้อกังวลด้านความปลอดภัยและการกำกับดูแลที่ระบุร่วมกัน และจำกัดการเข้าถึงให้สถาบันที่เข้าร่วม ไม่ใช่สาธารณะทั่วไปหรือสถาบันเดียว โมเดลนำคลาวด์ไปใช้ใดตรงความต้องการที่สุด?",
    "options_th": [
      "Community cloud",
      "Private cloud สำหรับสถาบันเดียวโดยเฉพาะ",
      "Public cloud ที่เปิดให้ใช้ทั่วไป",
      "Hybrid cloud เพียงเพราะมีหลายสถาบันเป็นสมาชิก"
    ],
    "explanation_th": "Community cloud ให้บริการกลุ่มองค์กรที่กำหนดและมีข้อกังวลร่วมกัน ไม่จำเป็นต้องจำกัดเฉพาะองค์กรเดียว\n\nB: การใช้เฉพาะองค์กรเดียวไม่ตรงขอบเขตหลายองค์กรในกลุ่มตามที่อธิบาย\nC: การเปิดต่อสาธารณะต่างจากข้อจำกัดเฉพาะกลุ่มความร่วมมือที่ระบุ\nD: หลายองค์กรเข้าร่วมไม่ได้แสดงด้วยตัวเองว่ามีการประกอบโครงสร้างคลาวด์ต่างชนิดเข้าด้วยกัน",
    "explanation_detail": {
      "correct": {
        "en": "A community cloud serves a defined community of organizations with shared concerns. It need not be restricted to one organization's exclusive use.",
        "th": "Community cloud ให้บริการกลุ่มองค์กรที่กำหนดและมีข้อกังวลร่วมกัน ไม่จำเป็นต้องจำกัดเฉพาะองค์กรเดียว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Exclusive use by one organization does not meet the described multi-organization community scope.",
          "text_th": "การใช้เฉพาะองค์กรเดียวไม่ตรงขอบเขตหลายองค์กรในกลุ่มตามที่อธิบาย"
        },
        {
          "letter": "C",
          "text_en": "General public availability differs from the stated restriction to the consortium.",
          "text_th": "การเปิดต่อสาธารณะต่างจากข้อจำกัดเฉพาะกลุ่มความร่วมมือที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Multiple participating organizations do not by themselves establish a composition of distinct cloud infrastructures.",
          "text_th": "หลายองค์กรเข้าร่วมไม่ได้แสดงด้วยตัวเองว่ามีการประกอบโครงสร้างคลาวด์ต่างชนิดเข้าด้วยกัน"
        }
      ]
    }
  },
  {
    "id": 1146,
    "dom": 4,
    "question": "A VPN session remains connected after endpoint protection stops. Policy requires compliant devices. What should happen?",
    "options": [
      "Trust the existing VPN",
      "Reevaluate and suspend resource access",
      "Wait until next login",
      "Allow internal resources automatically"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An established VPN session does not prove continued endpoint compliance.\nB. Correct: Reevaluate device posture and suspend resource access when the required protection stops.\nC. Incorrect: Waiting until the next login leaves a currently noncompliant device authorized.\nD. Incorrect: Internal location does not automatically justify access under Zero Trust.",
    "short_explanation_en": "Reevaluate device posture and suspend resource access when the required protection stops.",
    "question_th": "เซสชัน VPN ยังเชื่อมต่ออยู่หลังระบบป้องกันบนอุปกรณ์ปลายทางหยุดทำงาน นโยบายกำหนดให้ใช้อุปกรณ์ที่เป็นไปตามข้อกำหนดเท่านั้น ควรทำอย่างไร?",
    "options_th": [
      "เชื่อถือเซสชัน VPN เดิมต่อไป",
      "ประเมินใหม่และระงับการเข้าถึงทรัพยากร",
      "รอจนเข้าสู่ระบบครั้งถัดไป",
      "อนุญาตทรัพยากรภายในโดยอัตโนมัติ"
    ],
    "explanation_th": "A. ผิด — การเชื่อมต่อ VPN ที่มีอยู่ไม่ได้พิสูจน์ว่าอุปกรณ์ยังคงเป็นไปตามข้อกำหนด\nB. ถูก — ต้องประเมินสถานะอุปกรณ์ใหม่ และระงับการเข้าถึงเมื่อระบบป้องกันที่นโยบายกำหนดหยุดทำงาน\nC. ผิด — การรอเข้าสู่ระบบครั้งหน้าเปิดให้อุปกรณ์ที่ขณะนี้ไม่เป็นไปตามข้อกำหนดยังเข้าถึงทรัพยากรได้\nD. ผิด — การอยู่ในเครือข่ายภายในไม่ใช่เหตุให้เชื่อถือโดยอัตโนมัติตามแนวคิด Zero Trust",
    "explanation_detail": {
      "correct": {
        "en": "Reevaluate device posture and suspend resource access when the required protection stops.",
        "th": "ต้องประเมินสถานะอุปกรณ์ใหม่ และระงับการเข้าถึงเมื่อระบบป้องกันที่นโยบายกำหนดหยุดทำงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An established VPN session does not prove continued endpoint compliance.",
          "text_th": "การเชื่อมต่อ VPN ที่มีอยู่ไม่ได้พิสูจน์ว่าอุปกรณ์ยังคงเป็นไปตามข้อกำหนด"
        },
        {
          "letter": "C",
          "text_en": "Waiting until the next login leaves a currently noncompliant device authorized.",
          "text_th": "การรอเข้าสู่ระบบครั้งหน้าเปิดให้อุปกรณ์ที่ขณะนี้ไม่เป็นไปตามข้อกำหนดยังเข้าถึงทรัพยากรได้"
        },
        {
          "letter": "D",
          "text_en": "Internal location does not automatically justify access under Zero Trust.",
          "text_th": "การอยู่ในเครือข่ายภายในไม่ใช่เหตุให้เชื่อถือโดยอัตโนมัติตามแนวคิด Zero Trust"
        }
      ],
      "exam_tip": {
        "en": "Device compliance can change during a session; access decisions should respond to current posture.",
        "th": "สถานะการปฏิบัติตามข้อกำหนดของอุปกรณ์เปลี่ยนระหว่างเซสชันได้ การตัดสินสิทธิ์ควรตอบสนองต่อสถานะปัจจุบัน"
      }
    }
  },
  {
    "id": 1178,
    "dom": 4,
    "question": "A backup application must receive every byte in order before restoring a file. Which protocol provides the appropriate transport service?",
    "options": [
      "IP alone",
      "DNS",
      "TCP",
      "UDP alone"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: IP alone does not ensure reliable, ordered delivery of every byte.\nB. Incorrect: DNS resolves names rather than guarantees file delivery.\nC. Correct: TCP provides reliable, ordered byte-stream transport, but the application must still verify that the file transfer completed before restoring it.\nD. Incorrect: UDP alone does not guarantee delivery or ordering.",
    "short_explanation_en": "TCP provides reliable, ordered byte-stream transport, but the application must still verify that the file transfer completed before restoring it.",
    "question_th": "แอปพลิเคชันสำรองข้อมูลต้องได้รับไบต์ครบและเรียงลำดับก่อนกู้คืนไฟล์ โพรโทคอลใดให้บริการขนส่งที่ตรงกับความต้องการนี้?",
    "options_th": [
      "IP เพียงอย่างเดียว",
      "DNS",
      "TCP",
      "UDP เพียงอย่างเดียว"
    ],
    "explanation_th": "A. ผิด — IP เพียงอย่างเดียวไม่รับรองการส่งข้อมูลครบและเรียงลำดับ\nB. ผิด — DNS ใช้แปลงชื่อ ไม่ได้ให้บริการส่งไฟล์ครบตามลำดับ\nC. ถูก — TCP ให้บริการสตรีมไบต์ที่เชื่อถือได้และเรียงลำดับ แต่แอปพลิเคชันยังต้องตรวจว่าการถ่ายโอนไฟล์เสร็จสมบูรณ์ก่อนกู้คืน\nD. ผิด — UDP เพียงอย่างเดียวไม่รับรองการส่งถึงหรือการเรียงลำดับข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "TCP provides reliable, ordered byte-stream transport, but the application must still verify that the file transfer completed before restoring it.",
        "th": "TCP ให้บริการสตรีมไบต์ที่เชื่อถือได้และเรียงลำดับ แต่แอปพลิเคชันยังต้องตรวจว่าการถ่ายโอนไฟล์เสร็จสมบูรณ์ก่อนกู้คืน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "IP alone does not ensure reliable, ordered delivery of every byte.",
          "text_th": "IP เพียงอย่างเดียวไม่รับรองการส่งข้อมูลครบและเรียงลำดับ"
        },
        {
          "letter": "B",
          "text_en": "DNS resolves names rather than guarantees file delivery.",
          "text_th": "DNS ใช้แปลงชื่อ ไม่ได้ให้บริการส่งไฟล์ครบตามลำดับ"
        },
        {
          "letter": "D",
          "text_en": "UDP alone does not guarantee delivery or ordering.",
          "text_th": "UDP เพียงอย่างเดียวไม่รับรองการส่งถึงหรือการเรียงลำดับข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "TCP provides ordered reliable transport, but applications must handle connection failure and verify transfer completion.",
        "th": "TCP ให้บริการขนส่งที่เชื่อถือได้และเรียงลำดับ แต่แอปพลิเคชันยังต้องจัดการการเชื่อมต่อที่ล้มเหลวและยืนยันว่าถ่ายโอนเสร็จ"
      }
    }
  },
  {
    "id": 1134,
    "dom": 4,
    "question": "After a migration, a host sends packets for destinations outside its subnet to an obsolete router address. What should be corrected?",
    "options": [
      "Rotate TLS keys",
      "Change MAC aging",
      "Change NTP interval",
      "Correct default gateway"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: TLS keys protect secure sessions, not gateway selection.\nB. Incorrect: MAC aging controls switch table entries, not the host default route.\nC. Incorrect: NTP intervals affect clock synchronization, not routing.\nD. Correct: The default gateway identifies the router used for remote destinations when no more-specific route applies; replace the obsolete address.",
    "short_explanation_en": "The default gateway identifies the router used for remote destinations when no more-specific route applies; replace the obsolete address.",
    "question_th": "หลังย้ายระบบ โฮสต์ยังส่งแพ็กเก็ตที่มีปลายทางอยู่นอกเครือข่ายย่อยไปยังที่อยู่เราเตอร์เก่า ควรแก้ไขข้อใดจึงเหมาะสมที่สุด?",
    "options_th": [
      "เปลี่ยนกุญแจ TLS",
      "เปลี่ยนระยะเวลาหมดอายุของรายการ MAC",
      "เปลี่ยนช่วงเวลาซิงโครไนซ์ NTP",
      "แก้ไขเกตเวย์เริ่มต้น"
    ],
    "explanation_th": "A. ผิด — กุญแจ TLS ใช้ปกป้องเซสชันที่เข้ารหัส การเปลี่ยนกุญแจไม่แก้การเลือกเกตเวย์ของโฮสต์\nB. ผิด — ระยะเวลาหมดอายุของรายการ MAC ควบคุมตารางของสวิตช์ ไม่ได้แก้เส้นทางเริ่มต้นของโฮสต์\nC. ผิด — ช่วงเวลา NTP มีผลต่อการซิงโครไนซ์นาฬิกา ไม่ได้เปลี่ยนเส้นทางส่งแพ็กเก็ต\nD. ถูก — เกตเวย์เริ่มต้นระบุเราเตอร์สำหรับไปยังเครือข่ายปลายทางเมื่อไม่มีเส้นทางที่เจาะจงกว่า จึงต้องแก้ที่อยู่เก่าให้ถูกต้อง",
    "explanation_detail": {
      "correct": {
        "en": "The default gateway identifies the router used for remote destinations when no more-specific route applies; replace the obsolete address.",
        "th": "เกตเวย์เริ่มต้นระบุเราเตอร์สำหรับไปยังเครือข่ายปลายทางเมื่อไม่มีเส้นทางที่เจาะจงกว่า จึงต้องแก้ที่อยู่เก่าให้ถูกต้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "TLS keys protect secure sessions, not gateway selection.",
          "text_th": "กุญแจ TLS ใช้ปกป้องเซสชันที่เข้ารหัส การเปลี่ยนกุญแจไม่แก้การเลือกเกตเวย์ของโฮสต์"
        },
        {
          "letter": "B",
          "text_en": "MAC aging controls switch table entries, not the host default route.",
          "text_th": "ระยะเวลาหมดอายุของรายการ MAC ควบคุมตารางของสวิตช์ ไม่ได้แก้เส้นทางเริ่มต้นของโฮสต์"
        },
        {
          "letter": "C",
          "text_en": "NTP intervals affect clock synchronization, not routing.",
          "text_th": "ช่วงเวลา NTP มีผลต่อการซิงโครไนซ์นาฬิกา ไม่ได้เปลี่ยนเส้นทางส่งแพ็กเก็ต"
        }
      ],
      "exam_tip": {
        "en": "Check the host route table and default gateway when traffic to remote subnets goes to the wrong router.",
        "th": "เมื่อทราฟฟิกไปต่างเครือข่ายย่อยถูกส่งไปผิดเราเตอร์ ให้ตรวจตารางเส้นทางและเกตเวย์เริ่มต้นของโฮสต์"
      }
    }
  },
  {
    "id": 678,
    "dom": 4,
    "question": "Company workstations support the approved WPA3 configuration. One required scanner supports only an approved WPA2 mode and needs access only to its scanning gateway. Policy permits a restricted compatibility network. Which proposal BEST preserves the requirement with limited exposure?",
    "options": [
      "Switch the workstation network to open access and hide its SSID",
      "Place the scanner on the production network with the same broad access as every workstation",
      "Use the approved restricted WPA2 network for the scanner and retain WPA3 for workstations",
      "Add the scanner's MAC address to the workstation network and disable encryption"
    ],
    "correct_idx": 2,
    "explanation": "Option C is correct. This meets the approved compatibility exception, limits the scanner to its required gateway and retains the approved WPA3 configuration for workstations. Option A is incorrect: Hiding an SSID does not replace encryption/authentication and would weaken all workstation access. Option B is incorrect: The stated business need is only the scanning gateway; broad production access is unnecessary under the allowed restricted design. Option D is incorrect: MAC filtering is not a replacement for the supported security modes and unnecessarily exposes the wider network.",
    "short_explanation_en": "Handle authorized wireless compatibility with supported protection and scoped access rather than weakening the whole network.",
    "question_th": "เครื่องทำงานองค์กรรองรับการตั้งค่า WPA3 ที่อนุมัติ แต่เครื่องสแกนที่จำเป็นรองรับเฉพาะโหมด WPA2 ที่อนุมัติและต้องติดต่อเพียง Scanning Gateway นโยบายอนุญาตเครือข่ายรองรับอุปกรณ์เก่าที่จำกัดสิทธิ์ ข้อเสนอใดรักษาความต้องการนี้และจำกัดการเปิดเผยได้เหมาะสมที่สุด?",
    "options_th": [
      "เปลี่ยนเครือข่ายเครื่องทำงานเป็นแบบเปิดและซ่อน SSID",
      "วางเครื่องสแกนบนเครือข่าย Production พร้อมสิทธิ์กว้างเท่าเครื่องทำงานทุกเครื่อง",
      "ใช้เครือข่าย WPA2 ที่อนุมัติและจำกัดสำหรับเครื่องสแกน และคง WPA3 ให้เครื่องทำงาน",
      "เพิ่ม MAC Address ของเครื่องสแกนในเครือข่ายเครื่องทำงานแล้วปิดการเข้ารหัส"
    ],
    "explanation_th": "ข้อ C ถูกต้อง: วิธีนี้ตรงข้อยกเว้นความเข้ากันได้ที่อนุมัติ จำกัดเครื่องสแกนให้เข้าถึง Gateway ที่จำเป็น และคงการตั้งค่า WPA3 ที่อนุมัติสำหรับเครื่องทำงาน\n- ข้อ A ไม่ถูกต้อง: การซ่อน SSID ไม่ทดแทนการเข้ารหัส/ยืนยันตัวตน และจะทำให้เครื่องทำงานทั้งหมดมีการป้องกันลดลง\n- ข้อ B ไม่ถูกต้อง: ความจำเป็นที่ระบุคือ Scanning Gateway เท่านั้น การเข้าถึง Production แบบกว้างไม่จำเป็นเมื่ออนุญาตแบบจำกัดแล้ว\n- ข้อ D ไม่ถูกต้อง: การกรอง MAC ไม่ทดแทนโหมดความปลอดภัยที่รองรับ และเปิดเผยเครือข่ายหลักโดยไม่จำเป็น",
    "explanation_detail": {
      "correct": {
        "en": "This meets the approved compatibility exception, limits the scanner to its required gateway and retains the approved WPA3 configuration for workstations.",
        "th": "วิธีนี้ตรงข้อยกเว้นความเข้ากันได้ที่อนุมัติ จำกัดเครื่องสแกนให้เข้าถึง Gateway ที่จำเป็น และคงการตั้งค่า WPA3 ที่อนุมัติสำหรับเครื่องทำงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Hiding an SSID does not replace encryption/authentication and would weaken all workstation access.",
          "text_th": "การซ่อน SSID ไม่ทดแทนการเข้ารหัส/ยืนยันตัวตน และจะทำให้เครื่องทำงานทั้งหมดมีการป้องกันลดลง"
        },
        {
          "letter": "B",
          "text_en": "The stated business need is only the scanning gateway; broad production access is unnecessary under the allowed restricted design.",
          "text_th": "ความจำเป็นที่ระบุคือ Scanning Gateway เท่านั้น การเข้าถึง Production แบบกว้างไม่จำเป็นเมื่ออนุญาตแบบจำกัดแล้ว"
        },
        {
          "letter": "D",
          "text_en": "MAC filtering is not a replacement for the supported security modes and unnecessarily exposes the wider network.",
          "text_th": "การกรอง MAC ไม่ทดแทนโหมดความปลอดภัยที่รองรับ และเปิดเผยเครือข่ายหลักโดยไม่จำเป็น"
        }
      ]
    }
  },
  {
    "id": 1236,
    "dom": 4,
    "question": "A VPN user can connect successfully but cannot reach an approved internal server. Other VPN users can reach it. What should be checked first?",
    "question_th": "ผู้ใช้เชื่อมต่อ VPN ได้สำเร็จ แต่เข้าเซิร์ฟเวอร์ภายในที่ได้รับอนุมัติให้ใช้ไม่ได้ ขณะที่ผู้ใช้ VPN คนอื่นเข้าได้ ควรตรวจสอบสิ่งใดก่อน?",
    "options": [
      "Allow all VPN users unrestricted access",
      "The user's VPN access policy and routes",
      "Restart the internal server",
      "Replace the VPN encryption algorithm"
    ],
    "options_th": [
      "ให้ผู้ใช้ VPN ทุกคนเข้าถึงได้โดยไม่จำกัด",
      "นโยบายสิทธิ์เข้าถึง VPN และเส้นทางของผู้ใช้รายนั้น",
      "เริ่มการทำงานของเซิร์ฟเวอร์ภายในใหม่",
      "เปลี่ยนอัลกอริทึมเข้ารหัสของ VPN"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Removing restrictions for everyone expands access unnecessarily and hides the original policy or routing fault instead of diagnosing it.\nB. Correct: A working tunnel establishes connectivity to the VPN gateway, not authorization or routes to every internal host. Comparing this user's policy, group membership and assigned routes with a working user targets the differing conditions.\nC. Incorrect: Other VPN users reach the server, so a general server outage is less likely. Restarting it would disrupt working users before checking the affected user's access.\nD. Incorrect: Successful VPN establishment makes an incompatible encryption algorithm an unlikely first explanation for access failing to only this internal destination.",
    "short_explanation_en": "A working tunnel establishes connectivity to the VPN gateway, not authorization or routes to every internal host. Comparing this user's policy, group membership and assigned routes with a working user targets the differing conditions.",
    "explanation_th": "A. ผิด: การยกเลิกข้อจำกัดสำหรับทุกคนขยายสิทธิ์เกินจำเป็น และกลบปัญหานโยบายหรือเส้นทางเดิมแทนการหาสาเหตุ\nB. ถูก: อุโมงค์ที่เชื่อมต่อได้แสดงว่าเข้าถึงเกตเวย์ VPN ได้ ไม่ได้ยืนยันว่ามีสิทธิ์หรือเส้นทางถึงทุกโฮสต์ภายใน การเทียบนโยบาย กลุ่มผู้ใช้ และเส้นทางที่ได้รับกับผู้ใช้ที่เข้าได้ ช่วยตรวจความแตกต่างที่เป็นไปได้\nC. ผิด: ผู้ใช้ VPN คนอื่นเข้าเซิร์ฟเวอร์ได้ จึงมีโอกาสน้อยที่จะเป็นการล่มของเซิร์ฟเวอร์ทั้งหมด การเริ่มใหม่จะกระทบผู้ใช้ที่ใช้งานได้ก่อนตรวจสิทธิ์ของรายที่มีปัญหา\nD. ผิด: เมื่อเชื่อม VPN ได้สำเร็จแล้ว อัลกอริทึมเข้ารหัสที่เข้ากันไม่ได้จึงไม่ใช่สาเหตุแรกที่ควรสงสัยเมื่อเข้าไม่ได้เฉพาะปลายทางภายในนี้",
    "explanation_detail": {
      "correct": {
        "en": "A working tunnel establishes connectivity to the VPN gateway, not authorization or routes to every internal host. Comparing this user's policy, group membership and assigned routes with a working user targets the differing conditions.",
        "th": "อุโมงค์ที่เชื่อมต่อได้แสดงว่าเข้าถึงเกตเวย์ VPN ได้ ไม่ได้ยืนยันว่ามีสิทธิ์หรือเส้นทางถึงทุกโฮสต์ภายใน การเทียบนโยบาย กลุ่มผู้ใช้ และเส้นทางที่ได้รับกับผู้ใช้ที่เข้าได้ ช่วยตรวจความแตกต่างที่เป็นไปได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Removing restrictions for everyone expands access unnecessarily and hides the original policy or routing fault instead of diagnosing it.",
          "text_th": "การยกเลิกข้อจำกัดสำหรับทุกคนขยายสิทธิ์เกินจำเป็น และกลบปัญหานโยบายหรือเส้นทางเดิมแทนการหาสาเหตุ"
        },
        {
          "letter": "C",
          "text_en": "Other VPN users reach the server, so a general server outage is less likely. Restarting it would disrupt working users before checking the affected user's access.",
          "text_th": "ผู้ใช้ VPN คนอื่นเข้าเซิร์ฟเวอร์ได้ จึงมีโอกาสน้อยที่จะเป็นการล่มของเซิร์ฟเวอร์ทั้งหมด การเริ่มใหม่จะกระทบผู้ใช้ที่ใช้งานได้ก่อนตรวจสิทธิ์ของรายที่มีปัญหา"
        },
        {
          "letter": "D",
          "text_en": "Successful VPN establishment makes an incompatible encryption algorithm an unlikely first explanation for access failing to only this internal destination.",
          "text_th": "เมื่อเชื่อม VPN ได้สำเร็จแล้ว อัลกอริทึมเข้ารหัสที่เข้ากันไม่ได้จึงไม่ใช่สาเหตุแรกที่ควรสงสัยเมื่อเข้าไม่ได้เฉพาะปลายทางภายในนี้"
        }
      ],
      "exam_tip": {
        "en": "Troubleshoot tunnel establishment, route selection and resource authorization as separate steps.",
        "th": "แยกการตรวจสอบการสร้างอุโมงค์ การเลือกเส้นทาง และสิทธิ์เข้าถึงทรัพยากรออกเป็นคนละขั้นตอน"
      }
    }
  },
  {
    "id": 1141,
    "dom": 4,
    "question": "An AI team claims compliance because its cloud provider is certified, but dataset access has not been reviewed. Which response or conclusion BEST fits this situation?",
    "options": [
      "Move data without review",
      "Verify dataset permissions and audit evidence",
      "Accept certification alone",
      "Increase training speed"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Moving data without review does not establish compliant access controls.\nB. Correct: Check dataset permissions and audit evidence for the customer-controlled workload; provider certification alone is insufficient.\nC. Incorrect: Provider certification does not demonstrate that customer dataset permissions are correct.\nD. Incorrect: Training speed does not establish compliance or protect dataset access.",
    "short_explanation_en": "Check dataset permissions and audit evidence for the customer-controlled workload; provider certification alone is insufficient.",
    "question_th": "ทีม AI อ้างว่าปฏิบัติตามข้อกำหนดแล้วเพราะผู้ให้บริการคลาวด์ได้รับการรับรอง แต่ยังไม่ได้ทบทวนสิทธิ์เข้าถึงชุดข้อมูล ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ย้ายข้อมูลโดยไม่ทบทวน",
      "ตรวจสิทธิ์เข้าถึงชุดข้อมูลและหลักฐานการตรวจประเมิน",
      "ยอมรับใบรับรองเพียงอย่างเดียว",
      "เพิ่มความเร็วในการฝึกโมเดล"
    ],
    "explanation_th": "A. ผิด — การย้ายข้อมูลโดยไม่ทบทวนไม่ได้พิสูจน์ว่าการควบคุมสิทธิ์เข้าถึงเป็นไปตามข้อกำหนด\nB. ถูก — ต้องตรวจสิทธิ์และหลักฐานของเวิร์กโหลดที่ลูกค้าควบคุม เพราะใบรับรองผู้ให้บริการเพียงอย่างเดียวไม่พิสูจน์การตั้งค่าของลูกค้า\nC. ผิด — การรับรองผู้ให้บริการไม่ยืนยันว่าสิทธิ์เข้าถึงชุดข้อมูลของลูกค้าถูกต้อง\nD. ผิด — ความเร็วในการฝึกโมเดลไม่ใช่หลักฐานการปฏิบัติตามข้อกำหนดหรือการปกป้องชุดข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "Check dataset permissions and audit evidence for the customer-controlled workload; provider certification alone is insufficient.",
        "th": "ต้องตรวจสิทธิ์และหลักฐานของเวิร์กโหลดที่ลูกค้าควบคุม เพราะใบรับรองผู้ให้บริการเพียงอย่างเดียวไม่พิสูจน์การตั้งค่าของลูกค้า"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Moving data without review does not establish compliant access controls.",
          "text_th": "การย้ายข้อมูลโดยไม่ทบทวนไม่ได้พิสูจน์ว่าการควบคุมสิทธิ์เข้าถึงเป็นไปตามข้อกำหนด"
        },
        {
          "letter": "C",
          "text_en": "Provider certification does not demonstrate that customer dataset permissions are correct.",
          "text_th": "การรับรองผู้ให้บริการไม่ยืนยันว่าสิทธิ์เข้าถึงชุดข้อมูลของลูกค้าถูกต้อง"
        },
        {
          "letter": "D",
          "text_en": "Training speed does not establish compliance or protect dataset access.",
          "text_th": "ความเร็วในการฝึกโมเดลไม่ใช่หลักฐานการปฏิบัติตามข้อกำหนดหรือการปกป้องชุดข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Provider assurance must be supplemented with evidence for customer-controlled access settings.",
        "th": "หลักฐานรับรองของผู้ให้บริการต้องมีหลักฐานการตั้งค่าสิทธิ์ที่ลูกค้าควบคุมประกอบด้วย"
      }
    }
  },
  {
    "id": 1232,
    "dom": 4,
    "question": "All log timestamps are synchronized. An auditor needs evidence that a stored log came from its claimed source and was not changed. What helps most?",
    "options": [
      "Digital signatures verified with the claimed source's trusted public key",
      "More NTP servers",
      "More log copies",
      "Matching DNS records"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Verifying a log signature with a trusted public key associated with the claimed source provides evidence of origin and detects changes after signing. It does not prove the original logged event was truthful.\nB. Incorrect: NTP improves clock synchronization and event ordering. It does not cryptographically bind stored log contents to a source or reveal later modification.\nC. Incorrect: Copies improve redundancy and may help comparisons, but multiple copies alone do not establish a trusted original or cryptographic proof of source.\nD. Incorrect: DNS records associate names with network information; matching records do not authenticate the bytes in a stored log.",
    "short_explanation_en": "Verifying a log signature with a trusted public key associated with the claimed source provides evidence of origin and detects changes after signing. It does not prove the original logged event was truthful.",
    "question_th": "เวลาที่บันทึกในล็อกทั้งหมดได้รับการซิงโครไนซ์แล้ว ผู้ตรวจสอบต้องการหลักฐานว่าล็อกที่จัดเก็บมาจากแหล่งที่อ้างไว้และไม่ถูกแก้ไข วิธีใดช่วยได้มากที่สุด?",
    "options_th": [
      "ตรวจสอบลายมือชื่อดิจิทัลโดยใช้กุญแจสาธารณะที่เชื่อถือได้ของแหล่งที่มา",
      "เพิ่มเซิร์ฟเวอร์ NTP",
      "เพิ่มสำเนาล็อก",
      "ตรวจให้ระเบียน DNS ตรงกัน"
    ],
    "explanation_th": "A. ถูก: การตรวจลายมือชื่อของล็อกด้วยกุญแจสาธารณะที่เชื่อถือได้และผูกกับแหล่งที่อ้างไว้ ช่วยยืนยันแหล่งกำเนิดและตรวจพบการแก้ไขหลังลงนาม แต่ไม่ได้พิสูจน์ว่าเหตุการณ์ที่บันทึกตั้งแต่แรกเป็นจริง\nB. ผิด: NTP ช่วยซิงโครไนซ์นาฬิกาและเรียงลำดับเหตุการณ์ แต่ไม่ได้ผูกเนื้อหาล็อกที่จัดเก็บกับแหล่งกำเนิดด้วยการเข้ารหัสลับหรือตรวจการแก้ไขภายหลัง\nC. ผิด: สำเนาเพิ่มความซ้ำซ้อนและอาจใช้เปรียบเทียบได้ แต่การมีหลายสำเนาเพียงอย่างเดียวไม่ได้ระบุต้นฉบับที่เชื่อถือได้หรือให้หลักฐานทางการเข้ารหัสลับว่าใครเป็นแหล่งกำเนิด\nD. ผิด: ระเบียน DNS เชื่อมโยงชื่อกับข้อมูลเครือข่าย การที่ระเบียนตรงกันจึงไม่ได้รับรองเนื้อหาไบต์ในล็อกที่จัดเก็บ",
    "explanation_detail": {
      "correct": {
        "en": "Verifying a log signature with a trusted public key associated with the claimed source provides evidence of origin and detects changes after signing. It does not prove the original logged event was truthful.",
        "th": "การตรวจลายมือชื่อของล็อกด้วยกุญแจสาธารณะที่เชื่อถือได้และผูกกับแหล่งที่อ้างไว้ ช่วยยืนยันแหล่งกำเนิดและตรวจพบการแก้ไขหลังลงนาม แต่ไม่ได้พิสูจน์ว่าเหตุการณ์ที่บันทึกตั้งแต่แรกเป็นจริง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "NTP improves clock synchronization and event ordering. It does not cryptographically bind stored log contents to a source or reveal later modification.",
          "text_th": "NTP ช่วยซิงโครไนซ์นาฬิกาและเรียงลำดับเหตุการณ์ แต่ไม่ได้ผูกเนื้อหาล็อกที่จัดเก็บกับแหล่งกำเนิดด้วยการเข้ารหัสลับหรือตรวจการแก้ไขภายหลัง"
        },
        {
          "letter": "C",
          "text_en": "Copies improve redundancy and may help comparisons, but multiple copies alone do not establish a trusted original or cryptographic proof of source.",
          "text_th": "สำเนาเพิ่มความซ้ำซ้อนและอาจใช้เปรียบเทียบได้ แต่การมีหลายสำเนาเพียงอย่างเดียวไม่ได้ระบุต้นฉบับที่เชื่อถือได้หรือให้หลักฐานทางการเข้ารหัสลับว่าใครเป็นแหล่งกำเนิด"
        },
        {
          "letter": "D",
          "text_en": "DNS records associate names with network information; matching records do not authenticate the bytes in a stored log.",
          "text_th": "ระเบียน DNS เชื่อมโยงชื่อกับข้อมูลเครือข่าย การที่ระเบียนตรงกันจึงไม่ได้รับรองเนื้อหาไบต์ในล็อกที่จัดเก็บ"
        }
      ],
      "exam_tip": {
        "en": "Signatures support integrity and source authentication only when the verification key is trusted and the signing key is protected.",
        "th": "ลายมือชื่อดิจิทัลช่วยยืนยันความถูกต้องและแหล่งกำเนิดเมื่อเชื่อถือกุญแจตรวจสอบได้และปกป้องกุญแจลงนามอย่างเหมาะสม"
      }
    }
  },
  {
    "id": 1074,
    "dom": 4,
    "question": "Two IP subnets must communicate according to an existing access policy. The current device is a Layer 2 switch that forwards frames within a subnet but provides no inter-subnet function. Which capability is needed to forward traffic between the subnets?",
    "options": [
      "Additional MAC-based frame forwarding within the existing subnet",
      "DNS name resolution for the receiving hosts",
      "Address leasing for hosts on each subnet",
      "IP routing between the subnets"
    ],
    "correct_idx": 3,
    "explanation": "Routing provides inter-network packet forwarding. A multilayer device could supply it, but the stated Layer 2 switch does not.\n\nA: More within-subnet switching does not supply inter-subnet routing.\nB: DNS maps names to addresses; it does not forward packets between subnets.\nC: Address assignment does not itself provide the required forwarding path.",
    "short_explanation_en": "Routing provides inter-network packet forwarding. A multilayer device could supply it, but the stated Layer 2 switch does not.",
    "question_th": "ซับเน็ต IP สองวงต้องสื่อสารกันตามนโยบายเข้าถึงที่มีอยู่ อุปกรณ์ปัจจุบันเป็นสวิตช์ Layer 2 ที่ส่งเฟรมภายในซับเน็ตแต่ไม่มีหน้าที่ข้ามซับเน็ต ต้องเพิ่มความสามารถใดเพื่อส่งทราฟฟิกระหว่างซับเน็ต?",
    "options_th": [
      "การส่งต่อเฟรมตาม MAC เพิ่มภายในซับเน็ตเดิม",
      "การแปลงชื่อ DNS ให้โฮสต์ปลายทาง",
      "การให้เช่าที่อยู่แก่โฮสต์ในแต่ละซับเน็ต",
      "การกำหนดเส้นทาง IP ระหว่างซับเน็ต"
    ],
    "explanation_th": "Routing ส่งแพ็กเก็ตข้ามเครือข่าย อุปกรณ์หลายเลเยอร์ทำหน้าที่นี้ได้ แต่สวิตช์ Layer 2 ตามโจทย์ไม่มีความสามารถนี้\n\nA: การสวิตช์ภายในซับเน็ตเพิ่มเติมไม่ได้ให้การกำหนดเส้นทางข้ามซับเน็ต\nB: DNS แปลงชื่อเป็นที่อยู่ ไม่ได้ส่งแพ็กเก็ตข้ามซับเน็ต\nC: การกำหนดที่อยู่ไม่ได้ให้เส้นทางส่งต่อที่ต้องการด้วยตัวเอง",
    "explanation_detail": {
      "correct": {
        "en": "Routing provides inter-network packet forwarding. A multilayer device could supply it, but the stated Layer 2 switch does not.",
        "th": "Routing ส่งแพ็กเก็ตข้ามเครือข่าย อุปกรณ์หลายเลเยอร์ทำหน้าที่นี้ได้ แต่สวิตช์ Layer 2 ตามโจทย์ไม่มีความสามารถนี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "More within-subnet switching does not supply inter-subnet routing.",
          "text_th": "การสวิตช์ภายในซับเน็ตเพิ่มเติมไม่ได้ให้การกำหนดเส้นทางข้ามซับเน็ต"
        },
        {
          "letter": "B",
          "text_en": "DNS maps names to addresses; it does not forward packets between subnets.",
          "text_th": "DNS แปลงชื่อเป็นที่อยู่ ไม่ได้ส่งแพ็กเก็ตข้ามซับเน็ต"
        },
        {
          "letter": "C",
          "text_en": "Address assignment does not itself provide the required forwarding path.",
          "text_th": "การกำหนดที่อยู่ไม่ได้ให้เส้นทางส่งต่อที่ต้องการด้วยตัวเอง"
        }
      ]
    }
  },
  {
    "id": 1234,
    "dom": 4,
    "question": "A remote employee connects through hotel Wi-Fi to an internal payroll application. Which control protects traffic across the untrusted network?",
    "question_th": "พนักงานที่ทำงานจากระยะไกลเชื่อมต่อแอปพลิเคชันเงินเดือนภายในผ่าน Wi-Fi ของโรงแรม การควบคุมใดปกป้องข้อมูลขณะผ่านเครือข่ายที่ไม่น่าเชื่อถือนี้?",
    "options": [
      "Use an authenticated encrypted VPN",
      "Use a DNS cache",
      "Use a private IP address only",
      "Use a hidden Wi-Fi SSID"
    ],
    "options_th": [
      "ใช้ VPN ที่มีการพิสูจน์ตัวตนและเข้ารหัส",
      "ใช้แคช DNS",
      "ใช้เพียงที่อยู่ IP ส่วนตัว",
      "ซ่อนชื่อเครือข่าย Wi-Fi (SSID)"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: An authenticated encrypted VPN protects traffic between its endpoints across the hotel network and internet. Authentication validates the VPN peer; encryption prevents passive reading along that path.\nB. Incorrect: A DNS cache stores previous name-resolution results. It neither encrypts payroll traffic nor authenticates the connection carrying it.\nC. Incorrect: Private addressing is an addressing convention, not cryptographic protection. Data can still be observed on an untrusted path unless that path is encrypted.\nD. Incorrect: Hiding an SSID does not encrypt network traffic, and the employee does not control the hotel access point. A hidden network name is not a confidentiality control.",
    "short_explanation_en": "An authenticated encrypted VPN protects traffic between its endpoints across the hotel network and internet. Authentication validates the VPN peer; encryption prevents passive reading along that path.",
    "explanation_th": "A. ถูก: VPN ที่มีการพิสูจน์ตัวตนและเข้ารหัสปกป้องข้อมูลระหว่างปลายอุโมงค์ผ่านเครือข่ายโรงแรมและอินเทอร์เน็ต การพิสูจน์ตัวตนตรวจสอบคู่สื่อสาร VPN ส่วนการเข้ารหัสป้องกันการอ่านข้อมูลที่ดักได้ระหว่างทาง\nB. ผิด: แคช DNS เก็บผลการแปลงชื่อที่เคยค้นไว้ ไม่ได้เข้ารหัสข้อมูลเงินเดือนหรือพิสูจน์ตัวตนของการเชื่อมต่อที่ขนส่งข้อมูลนั้น\nC. ผิด: ที่อยู่ IP ส่วนตัวเป็นการจัดประเภทที่อยู่ ไม่ใช่การป้องกันด้วยการเข้ารหัสลับ ข้อมูลยังถูกอ่านบนเส้นทางที่ไม่น่าเชื่อถือได้หากไม่มีการเข้ารหัส\nD. ผิด: การซ่อน SSID ไม่ได้เข้ารหัสข้อมูล และพนักงานไม่ได้ควบคุมจุดเชื่อมต่อของโรงแรม ชื่อเครือข่ายที่ซ่อนจึงไม่ใช่มาตรการรักษาความลับของข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "An authenticated encrypted VPN protects traffic between its endpoints across the hotel network and internet. Authentication validates the VPN peer; encryption prevents passive reading along that path.",
        "th": "VPN ที่มีการพิสูจน์ตัวตนและเข้ารหัสปกป้องข้อมูลระหว่างปลายอุโมงค์ผ่านเครือข่ายโรงแรมและอินเทอร์เน็ต การพิสูจน์ตัวตนตรวจสอบคู่สื่อสาร VPN ส่วนการเข้ารหัสป้องกันการอ่านข้อมูลที่ดักได้ระหว่างทาง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A DNS cache stores previous name-resolution results. It neither encrypts payroll traffic nor authenticates the connection carrying it.",
          "text_th": "แคช DNS เก็บผลการแปลงชื่อที่เคยค้นไว้ ไม่ได้เข้ารหัสข้อมูลเงินเดือนหรือพิสูจน์ตัวตนของการเชื่อมต่อที่ขนส่งข้อมูลนั้น"
        },
        {
          "letter": "C",
          "text_en": "Private addressing is an addressing convention, not cryptographic protection. Data can still be observed on an untrusted path unless that path is encrypted.",
          "text_th": "ที่อยู่ IP ส่วนตัวเป็นการจัดประเภทที่อยู่ ไม่ใช่การป้องกันด้วยการเข้ารหัสลับ ข้อมูลยังถูกอ่านบนเส้นทางที่ไม่น่าเชื่อถือได้หากไม่มีการเข้ารหัส"
        },
        {
          "letter": "D",
          "text_en": "Hiding an SSID does not encrypt network traffic, and the employee does not control the hotel access point. A hidden network name is not a confidentiality control.",
          "text_th": "การซ่อน SSID ไม่ได้เข้ารหัสข้อมูล และพนักงานไม่ได้ควบคุมจุดเชื่อมต่อของโรงแรม ชื่อเครือข่ายที่ซ่อนจึงไม่ใช่มาตรการรักษาความลับของข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Identify the encryption endpoints: a remote-access VPN protects the path to its gateway; sensitive applications may also need TLS beyond it.",
        "th": "ระบุปลายทางของการเข้ารหัสให้ชัด VPN สำหรับเข้าถึงระยะไกลปกป้องเส้นทางถึงเกตเวย์ของ VPN และแอปพลิเคชันอ่อนไหวอาจยังต้องใช้ TLS ต่อจากจุดนั้น"
      }
    }
  },
  {
    "id": 1173,
    "dom": 4,
    "question": "A payroll server needs access from only the HR application, not all HR workstations. Which response or conclusion BEST fits this situation?",
    "options": [
      "Hide server hostname",
      "Allow only required application flows",
      "Use larger subnet",
      "Allow entire HR network"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Hiding a hostname does not enforce access controls.\nB. Correct: Permit only the required HR application flows rather than all HR workstations.\nC. Incorrect: A larger subnet does not narrow access to the payroll server.\nD. Incorrect: Allowing the entire HR network exceeds the stated application requirement.",
    "short_explanation_en": "Permit only the required HR application flows rather than all HR workstations.",
    "question_th": "เซิร์ฟเวอร์เงินเดือนต้องรับการเข้าถึงจากแอปพลิเคชัน HR เท่านั้น ไม่ใช่จากเครื่องทำงาน HR ทุกเครื่อง ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ซ่อนชื่อโฮสต์เซิร์ฟเวอร์",
      "อนุญาตเฉพาะทราฟฟิกแอปพลิเคชันที่จำเป็น",
      "ใช้เครือข่ายย่อยที่ใหญ่ขึ้น",
      "อนุญาตเครือข่าย HR ทั้งหมด"
    ],
    "explanation_th": "A. ผิด — การซ่อนชื่อโฮสต์ไม่ได้บังคับสิทธิ์เข้าถึงเซิร์ฟเวอร์\nB. ถูก — อนุญาตเฉพาะการสื่อสารที่แอปพลิเคชัน HR ต้องใช้ แทนการเปิดให้ทุกเครื่องในฝ่าย HR\nC. ผิด — เครือข่ายย่อยที่ใหญ่ขึ้นไม่ได้ลดขอบเขตผู้เข้าถึงเซิร์ฟเวอร์เงินเดือน\nD. ผิด — การอนุญาต HR ทั้งเครือข่ายกว้างเกินข้อกำหนดที่ต้องการเพียงแอปพลิเคชัน",
    "explanation_detail": {
      "correct": {
        "en": "Permit only the required HR application flows rather than all HR workstations.",
        "th": "อนุญาตเฉพาะการสื่อสารที่แอปพลิเคชัน HR ต้องใช้ แทนการเปิดให้ทุกเครื่องในฝ่าย HR"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Hiding a hostname does not enforce access controls.",
          "text_th": "การซ่อนชื่อโฮสต์ไม่ได้บังคับสิทธิ์เข้าถึงเซิร์ฟเวอร์"
        },
        {
          "letter": "C",
          "text_en": "A larger subnet does not narrow access to the payroll server.",
          "text_th": "เครือข่ายย่อยที่ใหญ่ขึ้นไม่ได้ลดขอบเขตผู้เข้าถึงเซิร์ฟเวอร์เงินเดือน"
        },
        {
          "letter": "D",
          "text_en": "Allowing the entire HR network exceeds the stated application requirement.",
          "text_th": "การอนุญาต HR ทั้งเครือข่ายกว้างเกินข้อกำหนดที่ต้องการเพียงแอปพลิเคชัน"
        }
      ],
      "exam_tip": {
        "en": "Authorize the required application flow rather than an entire department's network.",
        "th": "ให้สิทธิ์ตามการสื่อสารของแอปพลิเคชันที่จำเป็น แทนการเปิดสิทธิ์ให้ทั้งเครือข่ายของแผนก"
      }
    }
  },
  {
    "id": 1251,
    "dom": 4,
    "question": "A development VLAN and production VLAN exist, but routing permits all traffic between them. What is the best next step?",
    "question_th": "มี VLAN แยกสำหรับระบบพัฒนาและระบบผลิตแล้ว แต่การกำหนดเส้นทางยังอนุญาตข้อมูลทุกชนิดระหว่างสอง VLAN ควรทำสิ่งใดต่อไป?",
    "options": [
      "Encrypt backups only",
      "Use more VLAN IDs without filtering",
      "Rename the VLANs",
      "Enforce required inter-zone flows with access rules"
    ],
    "options_th": [
      "เข้ารหัสเฉพาะข้อมูลสำรอง",
      "เพิ่มหมายเลข VLAN โดยไม่กรองข้อมูล",
      "เปลี่ยนชื่อ VLAN",
      "ใช้กฎควบคุมการเข้าถึงเพื่ออนุญาตเฉพาะการสื่อสารข้ามโซนที่จำเป็น"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Encrypting backups protects stored copies, not traffic between development and production. The unrestricted routed access remains.\nB. Incorrect: More VLAN IDs create additional logical segments, but unrestricted routing can still connect them. Separation needs an enforced policy at the routing boundary.\nC. Incorrect: VLAN names are administrative labels. Renaming them does not change packet forwarding or filtering permissions.\nD. Correct: Enforce least-privilege inter-zone rules at a firewall or suitable Layer 3 control, allowing only approved sources, destinations and services between development and production.",
    "short_explanation_en": "Enforce least-privilege inter-zone rules at a firewall or suitable Layer 3 control, allowing only approved sources, destinations and services between development and production.",
    "explanation_th": "A. ผิด: การเข้ารหัสข้อมูลสำรองปกป้องสำเนาที่จัดเก็บ ไม่ได้ควบคุมข้อมูลระหว่างระบบพัฒนาและระบบผลิต การเข้าถึงผ่านเส้นทางที่ไม่จำกัดจึงยังอยู่\nB. ผิด: หมายเลข VLAN เพิ่มทำให้มีส่วนเครือข่ายเชิงตรรกะเพิ่ม แต่หากกำหนดเส้นทางแบบไม่จำกัดก็ยังติดต่อกันได้ การแยกต้องมีนโยบายที่บังคับตรงขอบเขตการกำหนดเส้นทาง\nC. ผิด: ชื่อ VLAN เป็นป้ายสำหรับจัดการ การเปลี่ยนชื่อไม่ได้เปลี่ยนการส่งต่อแพ็กเก็ตหรือสิทธิ์ในการกรองข้อมูล\nD. ถูก: บังคับกฎข้ามโซนตามสิทธิ์เท่าที่จำเป็นด้วยไฟร์วอลล์หรือการควบคุมเลเยอร์ 3 ที่เหมาะสม โดยอนุญาตเฉพาะต้นทาง ปลายทาง และบริการที่อนุมัติระหว่างระบบพัฒนาและระบบผลิต",
    "explanation_detail": {
      "correct": {
        "en": "Enforce least-privilege inter-zone rules at a firewall or suitable Layer 3 control, allowing only approved sources, destinations and services between development and production.",
        "th": "บังคับกฎข้ามโซนตามสิทธิ์เท่าที่จำเป็นด้วยไฟร์วอลล์หรือการควบคุมเลเยอร์ 3 ที่เหมาะสม โดยอนุญาตเฉพาะต้นทาง ปลายทาง และบริการที่อนุมัติระหว่างระบบพัฒนาและระบบผลิต"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Encrypting backups protects stored copies, not traffic between development and production. The unrestricted routed access remains.",
          "text_th": "การเข้ารหัสข้อมูลสำรองปกป้องสำเนาที่จัดเก็บ ไม่ได้ควบคุมข้อมูลระหว่างระบบพัฒนาและระบบผลิต การเข้าถึงผ่านเส้นทางที่ไม่จำกัดจึงยังอยู่"
        },
        {
          "letter": "B",
          "text_en": "More VLAN IDs create additional logical segments, but unrestricted routing can still connect them. Separation needs an enforced policy at the routing boundary.",
          "text_th": "หมายเลข VLAN เพิ่มทำให้มีส่วนเครือข่ายเชิงตรรกะเพิ่ม แต่หากกำหนดเส้นทางแบบไม่จำกัดก็ยังติดต่อกันได้ การแยกต้องมีนโยบายที่บังคับตรงขอบเขตการกำหนดเส้นทาง"
        },
        {
          "letter": "C",
          "text_en": "VLAN names are administrative labels. Renaming them does not change packet forwarding or filtering permissions.",
          "text_th": "ชื่อ VLAN เป็นป้ายสำหรับจัดการ การเปลี่ยนชื่อไม่ได้เปลี่ยนการส่งต่อแพ็กเก็ตหรือสิทธิ์ในการกรองข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "VLANs divide Layer 2 domains; inter-VLAN access still depends on routing and filtering policy.",
        "th": "VLAN แยกโดเมนเลเยอร์ 2 ส่วนสิทธิ์ข้าม VLAN ยังขึ้นกับนโยบายกำหนดเส้นทางและกรองข้อมูล"
      }
    }
  },
  {
    "id": 689,
    "dom": 4,
    "question": "A proposed Zero Trust design retains VPNs and network firewalls. It also requires explicit policy decisions for resource sessions using requester and device context, rather than granting access because a device is inside the network. Which assessment is MOST accurate?",
    "options": [
      "The retained VPNs and firewalls can complement the resource-access decisions",
      "Placing a resource in an internal VLAN makes the context checks unnecessary",
      "Zero Trust requires removing both VPNs and firewalls before resource checks are useful",
      "Successful VPN connection should replace the proposed resource-access decisions"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Zero Trust rejects implicit trust from location; it does not require discarding network protections. Those controls can coexist with explicit session/resource authorization. Option B is incorrect: An internal network location is precisely the kind of implicit trust the stated design avoids. Option C is incorrect: There is no such universal removal requirement; resource-centric decisions can supplement existing boundaries. Option D is incorrect: Reachability through a protected tunnel does not itself authorize a session to each resource.",
    "short_explanation_en": "Zero Trust can retain network defenses while refusing to equate network location with resource authorization.",
    "question_th": "แบบ Zero Trust ที่เสนอคง VPN กับ Network Firewall ไว้ และกำหนดให้ตัดสินตามนโยบายสำหรับ Session ที่เข้าทรัพยากรโดยใช้บริบทผู้ร้องขอกับอุปกรณ์ แทนการให้สิทธิ์เพียงเพราะอยู่ภายในเครือข่าย การประเมินใดถูกต้องที่สุด?",
    "options_th": [
      "VPN และ Firewall ที่คงไว้สามารถเสริมการตัดสินสิทธิ์เข้าทรัพยากรได้",
      "การวางทรัพยากรใน VLAN ภายในทำให้ไม่ต้องตรวจบริบท",
      "Zero Trust ต้องถอดทั้ง VPN และ Firewall ก่อนการตรวจทรัพยากรจึงมีประโยชน์",
      "การเชื่อม VPN สำเร็จควรแทนการตัดสินสิทธิ์เข้าทรัพยากรที่เสนอ"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: Zero Trust ไม่ให้ความเชื่อถือโดยปริยายจากตำแหน่ง แต่ไม่ได้กำหนดให้ถอดการป้องกันเครือข่าย มาตรการเหล่านี้ใช้ร่วมกับ Authorization ที่ชัดเจนต่อ Session/ทรัพยากรได้\n- ข้อ B ไม่ถูกต้อง: ตำแหน่งเครือข่ายภายในคือความเชื่อถือโดยปริยายที่แบบนี้ตั้งใจหลีกเลี่ยง\n- ข้อ C ไม่ถูกต้อง: ไม่มีข้อกำหนดสากลให้ถอดเช่นนั้น การตัดสินที่เน้นทรัพยากรเสริมขอบเขตที่มีอยู่ได้\n- ข้อ D ไม่ถูกต้อง: การเข้าถึงผ่าน Tunnel ที่ป้องกันไม่ได้ให้สิทธิ์ Session ต่อทรัพยากรแต่ละรายการในตัว",
    "explanation_detail": {
      "correct": {
        "en": "Zero Trust rejects implicit trust from location; it does not require discarding network protections. Those controls can coexist with explicit session/resource authorization.",
        "th": "Zero Trust ไม่ให้ความเชื่อถือโดยปริยายจากตำแหน่ง แต่ไม่ได้กำหนดให้ถอดการป้องกันเครือข่าย มาตรการเหล่านี้ใช้ร่วมกับ Authorization ที่ชัดเจนต่อ Session/ทรัพยากรได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An internal network location is precisely the kind of implicit trust the stated design avoids.",
          "text_th": "ตำแหน่งเครือข่ายภายในคือความเชื่อถือโดยปริยายที่แบบนี้ตั้งใจหลีกเลี่ยง"
        },
        {
          "letter": "C",
          "text_en": "There is no such universal removal requirement; resource-centric decisions can supplement existing boundaries.",
          "text_th": "ไม่มีข้อกำหนดสากลให้ถอดเช่นนั้น การตัดสินที่เน้นทรัพยากรเสริมขอบเขตที่มีอยู่ได้"
        },
        {
          "letter": "D",
          "text_en": "Reachability through a protected tunnel does not itself authorize a session to each resource.",
          "text_th": "การเข้าถึงผ่าน Tunnel ที่ป้องกันไม่ได้ให้สิทธิ์ Session ต่อทรัพยากรแต่ละรายการในตัว"
        }
      ]
    }
  },
  {
    "id": 1224,
    "dom": 4,
    "question": "A private cloud and public cloud remain distinct but support moving applications between them. Which model fits?",
    "options": [
      "Hybrid cloud",
      "Private cloud only",
      "Community cloud",
      "SaaS"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: A hybrid cloud combines distinct cloud infrastructures using technology that enables application or data portability, matching the linked private and public clouds.\nB. Incorrect: Private cloud alone describes infrastructure for one organization; it does not describe this composition that also includes a public cloud.\nC. Incorrect: Community cloud serves a community with shared concerns, such as compliance requirements; it does not specifically mean linked private and public clouds.\nD. Incorrect: SaaS describes consuming a provider-operated application. It identifies a service model, not how multiple cloud infrastructures are combined.",
    "short_explanation_en": "A hybrid cloud combines distinct cloud infrastructures using technology that enables application or data portability, matching the linked private and public clouds.",
    "question_th": "คลาวด์ส่วนตัวและคลาวด์สาธารณะยังคงเป็นโครงสร้างที่แยกจากกัน แต่เชื่อมโยงกันเพื่อรองรับการย้ายแอปพลิเคชันระหว่างกัน ลักษณะนี้ตรงกับรูปแบบใด?",
    "options_th": [
      "คลาวด์ผสม (Hybrid cloud)",
      "คลาวด์ส่วนตัวเพียงอย่างเดียว",
      "คลาวด์ชุมชน (Community cloud)",
      "ซอฟต์แวร์ในรูปแบบบริการ (SaaS)"
    ],
    "explanation_th": "A. ถูก: คลาวด์ผสมประกอบด้วยโครงสร้างคลาวด์ที่ยังแยกจากกัน แต่เชื่อมโยงด้วยเทคโนโลยีที่ช่วยย้ายแอปพลิเคชันหรือข้อมูลได้ จึงตรงกับการเชื่อมคลาวด์ส่วนตัวและคลาวด์สาธารณะในโจทย์\nB. ผิด: คลาวด์ส่วนตัวเพียงอย่างเดียวเป็นโครงสร้างที่ใช้เฉพาะองค์กรเดียว จึงอธิบายองค์ประกอบที่มีคลาวด์สาธารณะร่วมอยู่ด้วยไม่ได้\nC. ผิด: คลาวด์ชุมชนรองรับกลุ่มองค์กรที่มีความต้องการร่วมกัน เช่น ข้อกำหนดการกำกับดูแล ไม่ได้หมายถึงการเชื่อมคลาวด์ส่วนตัวเข้ากับคลาวด์สาธารณะโดยเฉพาะ\nD. ผิด: SaaS อธิบายการใช้แอปพลิเคชันที่ผู้ให้บริการดำเนินการให้ เป็นรูปแบบบริการ จึงไม่บอกวิธีรวมโครงสร้างคลาวด์หลายแห่งเข้าด้วยกัน",
    "explanation_detail": {
      "correct": {
        "en": "A hybrid cloud combines distinct cloud infrastructures using technology that enables application or data portability, matching the linked private and public clouds.",
        "th": "คลาวด์ผสมประกอบด้วยโครงสร้างคลาวด์ที่ยังแยกจากกัน แต่เชื่อมโยงด้วยเทคโนโลยีที่ช่วยย้ายแอปพลิเคชันหรือข้อมูลได้ จึงตรงกับการเชื่อมคลาวด์ส่วนตัวและคลาวด์สาธารณะในโจทย์"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Private cloud alone describes infrastructure for one organization; it does not describe this composition that also includes a public cloud.",
          "text_th": "คลาวด์ส่วนตัวเพียงอย่างเดียวเป็นโครงสร้างที่ใช้เฉพาะองค์กรเดียว จึงอธิบายองค์ประกอบที่มีคลาวด์สาธารณะร่วมอยู่ด้วยไม่ได้"
        },
        {
          "letter": "C",
          "text_en": "Community cloud serves a community with shared concerns, such as compliance requirements; it does not specifically mean linked private and public clouds.",
          "text_th": "คลาวด์ชุมชนรองรับกลุ่มองค์กรที่มีความต้องการร่วมกัน เช่น ข้อกำหนดการกำกับดูแล ไม่ได้หมายถึงการเชื่อมคลาวด์ส่วนตัวเข้ากับคลาวด์สาธารณะโดยเฉพาะ"
        },
        {
          "letter": "D",
          "text_en": "SaaS describes consuming a provider-operated application. It identifies a service model, not how multiple cloud infrastructures are combined.",
          "text_th": "SaaS อธิบายการใช้แอปพลิเคชันที่ผู้ให้บริการดำเนินการให้ เป็นรูปแบบบริการ จึงไม่บอกวิธีรวมโครงสร้างคลาวด์หลายแห่งเข้าด้วยกัน"
        }
      ],
      "exam_tip": {
        "en": "Separate deployment models (who uses and combines the cloud) from service models (what capability is delivered).",
        "th": "แยกรูปแบบการติดตั้งใช้งานคลาวด์ ซึ่งบอกผู้ใช้และการประกอบโครงสร้าง ออกจากรูปแบบบริการ ซึ่งบอกความสามารถที่ส่งมอบ"
      }
    }
  },
  {
    "id": 1144,
    "dom": 4,
    "question": "Virtual machines move between hosts and must retain their individual access policies. Which response or conclusion BEST fits this situation?",
    "options": [
      "Shared administrator account",
      "Identity-based workload policy",
      "Public DNS aliases",
      "Fixed physical port rules only"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: A shared administrator account broadens access without preserving individual workload policy.\nB. Correct: Identity-based policy can follow each workload when it moves between physical hosts, provided the enforcement system supports it.\nC. Incorrect: DNS aliases do not enforce workload access rules.\nD. Incorrect: Rules tied only to a fixed physical port may not follow a migrated workload.",
    "short_explanation_en": "Identity-based policy can follow each workload when it moves between physical hosts, provided the enforcement system supports it.",
    "question_th": "เครื่องเสมือนย้ายระหว่างโฮสต์และต้องคงนโยบายเข้าถึงเฉพาะของแต่ละเครื่องไว้ แนวทางใดเหมาะสมที่สุด?",
    "options_th": [
      "ใช้บัญชีผู้ดูแลระบบร่วมกัน",
      "ผูกนโยบายกับอัตลักษณ์ของเวิร์กโหลด",
      "ใช้นามแฝง DNS สาธารณะ",
      "ใช้เฉพาะกฎที่ผูกกับพอร์ตทางกายภาพแบบตายตัว"
    ],
    "explanation_th": "A. ผิด — บัญชีผู้ดูแลร่วมเพิ่มสิทธิ์ที่ใช้ร่วมกัน แต่ไม่ทำให้นโยบายเฉพาะของแต่ละเวิร์กโหลดติดตามเครื่องไป\nB. ถูก — นโยบายที่ผูกกับอัตลักษณ์ของเวิร์กโหลดสามารถติดตามเวิร์กโหลดเมื่อย้ายโฮสต์ได้ หากระบบบังคับใช้นโยบายรองรับ\nC. ผิด — นามแฝง DNS ใช้ระบุชื่อ ไม่ได้บังคับกฎเข้าถึงเวิร์กโหลด\nD. ผิด — กฎที่ผูกเฉพาะพอร์ตทางกายภาพเดิมอาจไม่ติดตามเครื่องเสมือนเมื่อย้ายไปโฮสต์อื่น",
    "explanation_detail": {
      "correct": {
        "en": "Identity-based policy can follow each workload when it moves between physical hosts, provided the enforcement system supports it.",
        "th": "นโยบายที่ผูกกับอัตลักษณ์ของเวิร์กโหลดสามารถติดตามเวิร์กโหลดเมื่อย้ายโฮสต์ได้ หากระบบบังคับใช้นโยบายรองรับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A shared administrator account broadens access without preserving individual workload policy.",
          "text_th": "บัญชีผู้ดูแลร่วมเพิ่มสิทธิ์ที่ใช้ร่วมกัน แต่ไม่ทำให้นโยบายเฉพาะของแต่ละเวิร์กโหลดติดตามเครื่องไป"
        },
        {
          "letter": "C",
          "text_en": "DNS aliases do not enforce workload access rules.",
          "text_th": "นามแฝง DNS ใช้ระบุชื่อ ไม่ได้บังคับกฎเข้าถึงเวิร์กโหลด"
        },
        {
          "letter": "D",
          "text_en": "Rules tied only to a fixed physical port may not follow a migrated workload.",
          "text_th": "กฎที่ผูกเฉพาะพอร์ตทางกายภาพเดิมอาจไม่ติดตามเครื่องเสมือนเมื่อย้ายไปโฮสต์อื่น"
        }
      ],
      "exam_tip": {
        "en": "Bind mobile workload policy to stable workload identity and verify enforcement after migration.",
        "th": "ผูกนโยบายของเวิร์กโหลดที่ย้ายได้กับอัตลักษณ์ที่คงที่ และตรวจการบังคับใช้หลังย้าย"
      }
    }
  },
  {
    "id": 1162,
    "dom": 4,
    "question": "A provider compliance report covers its infrastructure but not customer application settings. Which response or conclusion BEST fits this situation?",
    "options": [
      "Change cloud region only",
      "Increase compute resources",
      "Accept report for all controls",
      "Collect customer-side configuration evidence"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: A region change alone does not prove secure application settings.\nB. Incorrect: Compute capacity does not demonstrate configuration controls.\nC. Incorrect: A provider report cannot substantiate controls outside its stated scope.\nD. Correct: Collect evidence for customer-controlled settings separately from provider infrastructure assurance.",
    "short_explanation_en": "Collect evidence for customer-controlled settings separately from provider infrastructure assurance.",
    "question_th": "รายงานการปฏิบัติตามข้อกำหนดของผู้ให้บริการครอบคลุมโครงสร้างพื้นฐานของผู้ให้บริการ แต่ไม่ครอบคลุมค่าตั้งแอปพลิเคชันของลูกค้า ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "เปลี่ยนภูมิภาคคลาวด์เพียงอย่างเดียว",
      "เพิ่มทรัพยากรประมวลผล",
      "ยอมรับรายงานเป็นหลักฐานของทุกการควบคุม",
      "รวบรวมหลักฐานค่าตั้งที่ลูกค้าควบคุม"
    ],
    "explanation_th": "A. ผิด — การเปลี่ยนภูมิภาคอย่างเดียวไม่พิสูจน์ว่าตั้งค่าแอปพลิเคชันอย่างปลอดภัย\nB. ผิด — ทรัพยากรประมวลผลมากขึ้นไม่ได้เป็นหลักฐานของการควบคุมค่าตั้ง\nC. ผิด — รายงานไม่สามารถยืนยันการควบคุมที่อยู่นอกขอบเขตที่รายงานระบุ\nD. ถูก — ต้องรวบรวมหลักฐานค่าตั้งที่ลูกค้าควบคุม แยกจากหลักฐานรับรองโครงสร้างพื้นฐานของผู้ให้บริการ",
    "explanation_detail": {
      "correct": {
        "en": "Collect evidence for customer-controlled settings separately from provider infrastructure assurance.",
        "th": "ต้องรวบรวมหลักฐานค่าตั้งที่ลูกค้าควบคุม แยกจากหลักฐานรับรองโครงสร้างพื้นฐานของผู้ให้บริการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A region change alone does not prove secure application settings.",
          "text_th": "การเปลี่ยนภูมิภาคอย่างเดียวไม่พิสูจน์ว่าตั้งค่าแอปพลิเคชันอย่างปลอดภัย"
        },
        {
          "letter": "B",
          "text_en": "Compute capacity does not demonstrate configuration controls.",
          "text_th": "ทรัพยากรประมวลผลมากขึ้นไม่ได้เป็นหลักฐานของการควบคุมค่าตั้ง"
        },
        {
          "letter": "C",
          "text_en": "A provider report cannot substantiate controls outside its stated scope.",
          "text_th": "รายงานไม่สามารถยืนยันการควบคุมที่อยู่นอกขอบเขตที่รายงานระบุ"
        }
      ],
      "exam_tip": {
        "en": "Read the scope of assurance reports and obtain evidence for controls outside that scope.",
        "th": "อ่านขอบเขตรายงานรับรองและจัดหาหลักฐานของการควบคุมที่อยู่นอกขอบเขตนั้น"
      }
    }
  },
  {
    "id": 1253,
    "dom": 4,
    "question": "A workload changes IP addresses during scaling. Static rules no longer identify it correctly. Which segmentation approach is best if supported?",
    "question_th": "เวิร์กโหลดเปลี่ยนที่อยู่ IP ระหว่างการเพิ่มหรือลดจำนวนอินสแตนซ์ ทำให้กฎแบบคงที่ระบุเวิร์กโหลดไม่ถูกต้อง หากระบบรองรับ ควรใช้แนวทางแบ่งส่วนเครือข่ายใด?",
    "options": [
      "Use only the host's old IP address",
      "Allow the entire cloud address range",
      "Disable scaling to avoid all rule changes",
      "Policy based on verified workload identity or securely controlled labels"
    ],
    "options_th": [
      "ใช้เฉพาะที่อยู่ IP เดิมของโฮสต์",
      "อนุญาตที่อยู่ทั้งช่วงของคลาวด์",
      "ปิดการปรับขนาดเพื่อหลีกเลี่ยงการเปลี่ยนกฎทั้งหมด",
      "ใช้นโยบายอิงตัวตนเวิร์กโหลดที่ตรวจสอบแล้ว หรือป้ายกำกับที่ควบคุมอย่างเชื่อถือได้"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The old address may no longer belong to the workload and could later belong to another instance. Keeping it can both break access and authorize the wrong endpoint.\nB. Incorrect: Allowing the entire cloud range includes many unrelated workloads. It compensates for changing addresses by giving much broader access than required.\nC. Incorrect: Disabling scaling sacrifices required elasticity to preserve brittle rules. A supported dynamic policy can preserve both scaling and appropriate segmentation.\nD. Correct: Identity-based or trustworthy label-based policy follows the workload's authorized role as addresses change. Identity verification and protected label assignment are necessary to prevent another workload claiming that role.",
    "short_explanation_en": "Identity-based or trustworthy label-based policy follows the workload's authorized role as addresses change. Identity verification and protected label assignment are necessary to prevent another workload claiming that role.",
    "explanation_th": "A. ผิด: ที่อยู่เดิมอาจไม่เป็นของเวิร์กโหลดนั้นแล้วและภายหลังอาจถูกจัดสรรให้อินสแตนซ์อื่น การใช้ต่อจึงทำให้ทั้งเข้าไม่ได้และอาจให้สิทธิ์ผิดปลายทาง\nB. ผิด: การอนุญาตทั้งช่วงที่อยู่คลาวด์รวมเวิร์กโหลดอื่นจำนวนมาก เป็นการชดเชย IP ที่เปลี่ยนด้วยสิทธิ์ที่กว้างเกินจำเป็น\nC. ผิด: การปิดการปรับขนาดสละความยืดหยุ่นที่ต้องใช้เพื่อรักษากฎที่เปราะบาง นโยบายแบบปรับตามเวิร์กโหลดที่ระบบรองรับช่วยคงทั้งการปรับขนาดและการแบ่งส่วนที่เหมาะสมได้\nD. ถูก: นโยบายอิงตัวตนหรือป้ายกำกับที่เชื่อถือได้ติดตามบทบาทที่อนุญาตของเวิร์กโหลดแม้ IP เปลี่ยน ต้องตรวจสอบตัวตนและปกป้องการกำหนดป้ายเพื่อป้องกันเวิร์กโหลดอื่นอ้างบทบาทนั้น",
    "explanation_detail": {
      "correct": {
        "en": "Identity-based or trustworthy label-based policy follows the workload's authorized role as addresses change. Identity verification and protected label assignment are necessary to prevent another workload claiming that role.",
        "th": "นโยบายอิงตัวตนหรือป้ายกำกับที่เชื่อถือได้ติดตามบทบาทที่อนุญาตของเวิร์กโหลดแม้ IP เปลี่ยน ต้องตรวจสอบตัวตนและปกป้องการกำหนดป้ายเพื่อป้องกันเวิร์กโหลดอื่นอ้างบทบาทนั้น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The old address may no longer belong to the workload and could later belong to another instance. Keeping it can both break access and authorize the wrong endpoint.",
          "text_th": "ที่อยู่เดิมอาจไม่เป็นของเวิร์กโหลดนั้นแล้วและภายหลังอาจถูกจัดสรรให้อินสแตนซ์อื่น การใช้ต่อจึงทำให้ทั้งเข้าไม่ได้และอาจให้สิทธิ์ผิดปลายทาง"
        },
        {
          "letter": "B",
          "text_en": "Allowing the entire cloud range includes many unrelated workloads. It compensates for changing addresses by giving much broader access than required.",
          "text_th": "การอนุญาตทั้งช่วงที่อยู่คลาวด์รวมเวิร์กโหลดอื่นจำนวนมาก เป็นการชดเชย IP ที่เปลี่ยนด้วยสิทธิ์ที่กว้างเกินจำเป็น"
        },
        {
          "letter": "C",
          "text_en": "Disabling scaling sacrifices required elasticity to preserve brittle rules. A supported dynamic policy can preserve both scaling and appropriate segmentation.",
          "text_th": "การปิดการปรับขนาดสละความยืดหยุ่นที่ต้องใช้เพื่อรักษากฎที่เปราะบาง นโยบายแบบปรับตามเวิร์กโหลดที่ระบบรองรับช่วยคงทั้งการปรับขนาดและการแบ่งส่วนที่เหมาะสมได้"
        }
      ],
      "exam_tip": {
        "en": "Dynamic policy should follow verified identity or controlled attributes; a self-asserted label alone is not trusted identity.",
        "th": "นโยบายแบบปรับตามสถานะควรอิงตัวตนที่ตรวจสอบแล้วหรือคุณลักษณะที่ควบคุมได้ ป้ายที่อุปกรณ์ประกาศเองเพียงอย่างเดียวไม่ใช่ตัวตนที่เชื่อถือได้"
      }
    }
  },
  {
    "id": 692,
    "dom": 4,
    "question": "A service meters storage and processing use and provides usage reports. An analyst concludes that the definition of measured service rules out subscription commitments, request charges, or other billing dimensions. Which assessment is MOST accurate?",
    "options": [
      "Any subscription commitment means the service cannot have measured usage",
      "Usage measurement supports visibility and control; the actual pricing terms must be examined separately",
      "A usage report proves the bill contains only processing duration",
      "Measured service requires every customer to receive the same effective unit price"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Measured service describes monitoring, controlling and reporting resource use. It does not impose one tariff; provider/plan terms can contain other billing dimensions. Option A is incorrect: A contractual commitment can coexist with usage measurement; these describe different aspects of the service. Option C is incorrect: A report is evidence of measurement, not evidence that every other charge dimension is absent. Option D is incorrect: Usage monitoring and reporting do not require identical commercial terms or rates for every consumer.",
    "short_explanation_en": "Measured service establishes metering and reporting, not a universal price formula.",
    "question_th": "บริการวัดการใช้ Storage และการประมวลผลพร้อมรายงานการใช้ นักวิเคราะห์สรุปว่านิยาม Measured Service ห้ามมีค่าผูกพันแบบ Subscription ค่าคำขอ หรือมิติคิดค่าใช้จ่ายอื่น การประเมินใดถูกต้องที่สุด?",
    "options_th": [
      "การมีข้อผูกพัน Subscription ทำให้บริการวัดการใช้ไม่ได้",
      "การวัดการใช้ช่วยให้เห็นและควบคุมการใช้ ส่วนเงื่อนไขราคาจริงต้องตรวจแยก",
      "รายงานการใช้พิสูจน์ว่าค่าใช้จ่ายมีเพียงเวลาประมวลผล",
      "Measured Service กำหนดให้ลูกค้าทุกรายได้ราคาต่อหน่วยที่มีผลเท่ากัน"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: Measured Service อธิบายการติดตาม ควบคุมและรายงานการใช้ทรัพยากร ไม่ได้บังคับสูตรราคาเดียว เงื่อนไขผู้ให้บริการ/Plan อาจมีมิติคิดค่าใช้จ่ายอื่น\n- ข้อ A ไม่ถูกต้อง: ข้อผูกพันตามสัญญาอยู่ร่วมกับการวัดการใช้ได้ เพราะอธิบายคนละด้านของบริการ\n- ข้อ C ไม่ถูกต้อง: รายงานเป็นหลักฐานการวัด ไม่ใช่หลักฐานว่าไม่มีมิติคิดค่าใช้จ่ายอื่น\n- ข้อ D ไม่ถูกต้อง: การติดตามและรายงานการใช้ไม่ได้กำหนดให้ผู้ใช้ทุกรายมีเงื่อนไขการค้าหรืออัตราเดียวกัน",
    "explanation_detail": {
      "correct": {
        "en": "Measured service describes monitoring, controlling and reporting resource use. It does not impose one tariff; provider/plan terms can contain other billing dimensions.",
        "th": "Measured Service อธิบายการติดตาม ควบคุมและรายงานการใช้ทรัพยากร ไม่ได้บังคับสูตรราคาเดียว เงื่อนไขผู้ให้บริการ/Plan อาจมีมิติคิดค่าใช้จ่ายอื่น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A contractual commitment can coexist with usage measurement; these describe different aspects of the service.",
          "text_th": "ข้อผูกพันตามสัญญาอยู่ร่วมกับการวัดการใช้ได้ เพราะอธิบายคนละด้านของบริการ"
        },
        {
          "letter": "C",
          "text_en": "A report is evidence of measurement, not evidence that every other charge dimension is absent.",
          "text_th": "รายงานเป็นหลักฐานการวัด ไม่ใช่หลักฐานว่าไม่มีมิติคิดค่าใช้จ่ายอื่น"
        },
        {
          "letter": "D",
          "text_en": "Usage monitoring and reporting do not require identical commercial terms or rates for every consumer.",
          "text_th": "การติดตามและรายงานการใช้ไม่ได้กำหนดให้ผู้ใช้ทุกรายมีเงื่อนไขการค้าหรืออัตราเดียวกัน"
        }
      ]
    }
  },
  {
    "id": 1137,
    "dom": 4,
    "question": "A company has two departments using one exclusive cloud. Which response or conclusion BEST fits this situation?",
    "options": [
      "Hybrid cloud",
      "Public cloud",
      "Community cloud",
      "Private cloud"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Two departments in one exclusive cloud do not establish a hybrid composition.\nB. Incorrect: Public cloud is available to the general public, unlike the exclusive cloud described.\nC. Incorrect: Community cloud serves a community of organizations, not simply departments of one company.\nD. Correct: Private cloud can serve multiple departments while remaining exclusive to one organization.",
    "short_explanation_en": "Private cloud can serve multiple departments while remaining exclusive to one organization.",
    "question_th": "บริษัทหนึ่งมีสองแผนกใช้คลาวด์เดียวกัน ซึ่งสงวนไว้ให้บริษัทนี้โดยเฉพาะ คลาวด์นี้ตรงกับรูปแบบใด?",
    "options_th": [
      "คลาวด์แบบผสม (Hybrid cloud)",
      "คลาวด์สาธารณะ (Public cloud)",
      "คลาวด์ชุมชน (Community cloud)",
      "คลาวด์ส่วนตัว (Private cloud)"
    ],
    "explanation_th": "A. ผิด — การมีสองแผนกใช้คลาวด์เดียวกันไม่แสดงว่ามีการประกอบโครงสร้างพื้นฐานคลาวด์ต่างรูปแบบเข้าด้วยกัน\nB. ผิด — Public cloud เปิดให้บุคคลทั่วไปใช้ ต่างจากคลาวด์ที่สงวนให้บริษัทนี้\nC. ผิด — Community cloud รองรับหลายองค์กรที่มีความต้องการร่วมกัน ไม่ใช่เพียงหลายแผนกในบริษัทเดียว\nD. ถูก — Private cloud รองรับหลายแผนกได้ ตราบใดที่สงวนการใช้ไว้ให้เพียงองค์กรเดียว",
    "explanation_detail": {
      "correct": {
        "en": "Private cloud can serve multiple departments while remaining exclusive to one organization.",
        "th": "Private cloud รองรับหลายแผนกได้ ตราบใดที่สงวนการใช้ไว้ให้เพียงองค์กรเดียว"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Two departments in one exclusive cloud do not establish a hybrid composition.",
          "text_th": "การมีสองแผนกใช้คลาวด์เดียวกันไม่แสดงว่ามีการประกอบโครงสร้างพื้นฐานคลาวด์ต่างรูปแบบเข้าด้วยกัน"
        },
        {
          "letter": "B",
          "text_en": "Public cloud is available to the general public, unlike the exclusive cloud described.",
          "text_th": "Public cloud เปิดให้บุคคลทั่วไปใช้ ต่างจากคลาวด์ที่สงวนให้บริษัทนี้"
        },
        {
          "letter": "C",
          "text_en": "Community cloud serves a community of organizations, not simply departments of one company.",
          "text_th": "Community cloud รองรับหลายองค์กรที่มีความต้องการร่วมกัน ไม่ใช่เพียงหลายแผนกในบริษัทเดียว"
        }
      ],
      "exam_tip": {
        "en": "Multiple business units within one organization can still use a private cloud.",
        "th": "การมีหลายหน่วยงานภายในองค์กรเดียวใช้บริการร่วมกันยังเป็น Private cloud ได้"
      }
    }
  },
  {
    "id": 1215,
    "dom": 4,
    "question": "A host agent stops enforcing workload rules after an update. Which response or conclusion BEST fits this situation?",
    "options": [
      "Add VLAN names",
      "Trust dashboard policy alone",
      "Verify enforcement and isolate if needed",
      "Increase CPU allocation"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — VLAN names do not restore host-agent enforcement.; B. Incorrect — Dashboard policy alone does not prove that the host agent enforces it.; C. Correct — Verify actual enforcement and isolate affected workloads if necessary while correcting the failed control.; D. Incorrect — CPU allocation does not demonstrate enforcement of workload rules.",
    "short_explanation_en": "Verify actual enforcement and isolate affected workloads if necessary while correcting the failed control.",
    "question_th": "เอเจนต์บนโฮสต์หยุดบังคับใช้กฎควบคุมระบบงานหลังอัปเดต ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มชื่อ VLAN",
      "เชื่อเฉพาะนโยบายที่แสดงบนแดชบอร์ด",
      "ตรวจสอบการบังคับใช้จริงและแยกระบบที่ได้รับผลกระทบหากจำเป็น",
      "เพิ่ม CPU ที่จัดสรร"
    ],
    "explanation_th": "A. ผิด — ชื่อ VLAN ไม่ได้ทำให้เอเจนต์กลับมาบังคับใช้กฎ; B. ผิด — การมีนโยบายบนแดชบอร์ดเพียงอย่างเดียวไม่ได้พิสูจน์ว่าเอเจนต์บังคับใช้นโยบายนั้นจริง; C. ถูก — ควรตรวจสอบการบังคับใช้จริงและแยกระบบงานที่ได้รับผลกระทบหากจำเป็น ระหว่างแก้การควบคุมที่ขัดข้อง; D. ผิด — CPU ที่เพิ่มขึ้นไม่ได้ยืนยันว่ากฎของระบบงานถูกบังคับใช้แล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Verify actual enforcement and isolate affected workloads if necessary while correcting the failed control.",
        "th": "ควรตรวจสอบการบังคับใช้จริงและแยกระบบงานที่ได้รับผลกระทบหากจำเป็น ระหว่างแก้การควบคุมที่ขัดข้อง"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "VLAN names do not restore host-agent enforcement.",
          "text_th": "ชื่อ VLAN ไม่ได้ทำให้เอเจนต์กลับมาบังคับใช้กฎ"
        },
        {
          "letter": "B",
          "text_en": "Dashboard policy alone does not prove that the host agent enforces it.",
          "text_th": "การมีนโยบายบนแดชบอร์ดเพียงอย่างเดียวไม่ได้พิสูจน์ว่าเอเจนต์บังคับใช้นโยบายนั้นจริง"
        },
        {
          "letter": "D",
          "text_en": "CPU allocation does not demonstrate enforcement of workload rules.",
          "text_th": "CPU ที่เพิ่มขึ้นไม่ได้ยืนยันว่ากฎของระบบงานถูกบังคับใช้แล้ว"
        }
      ],
      "exam_tip": {
        "en": "Verify effective controls at the enforcement point after changes.",
        "th": "หลังการเปลี่ยนแปลง ให้ตรวจว่าการควบคุมทำงานจริง ณ จุดบังคับใช้"
      }
    }
  },
  {
    "id": 1151,
    "dom": 4,
    "question": "A log collector receives sensitive event messages over unencrypted UDP. Which response or conclusion BEST fits this situation?",
    "options": [
      "SNMP traps only",
      "Syslog over TLS",
      "Plain FTP",
      "More NTP peers"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: SNMP traps alone do not secure the existing Syslog message transport.\nB. Correct: Properly configured Syslog over TLS protects message confidentiality and integrity in transit between TLS peers.\nC. Incorrect: Plain FTP does not protect confidentiality and is not a secure Syslog transport.\nD. Incorrect: NTP peers synchronize clocks rather than protect log content.",
    "short_explanation_en": "Properly configured Syslog over TLS protects message confidentiality and integrity in transit between TLS peers.",
    "question_th": "ระบบรวบรวมบันทึกได้รับข้อความเหตุการณ์ที่อ่อนไหวผ่าน UDP โดยไม่เข้ารหัส แนวทางใดเหมาะสมที่สุด?",
    "options_th": [
      "ใช้เพียง SNMP traps",
      "ใช้ Syslog ผ่าน TLS",
      "ใช้ FTP แบบไม่เข้ารหัส",
      "เพิ่มแหล่งเวลา NTP"
    ],
    "explanation_th": "A. ผิด — SNMP traps เพียงอย่างเดียวไม่ได้เพิ่มความปลอดภัยให้การขนส่งข้อความ Syslog ที่ใช้อยู่\nB. ถูก — Syslog ผ่าน TLS ปกป้องความลับและความถูกต้องของข้อความระหว่างส่งระหว่างคู่เชื่อมต่อ TLS เมื่อกำหนดค่าอย่างเหมาะสม\nC. ผิด — FTP แบบไม่เข้ารหัสไม่รักษาความลับ และไม่ใช่ช่องทางขนส่ง Syslog ที่ปลอดภัย\nD. ผิด — แหล่งเวลา NTP ช่วยซิงโครไนซ์นาฬิกา ไม่ได้ปกป้องเนื้อหาบันทึกระหว่างส่ง",
    "explanation_detail": {
      "correct": {
        "en": "Properly configured Syslog over TLS protects message confidentiality and integrity in transit between TLS peers.",
        "th": "Syslog ผ่าน TLS ปกป้องความลับและความถูกต้องของข้อความระหว่างส่งระหว่างคู่เชื่อมต่อ TLS เมื่อกำหนดค่าอย่างเหมาะสม"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SNMP traps alone do not secure the existing Syslog message transport.",
          "text_th": "SNMP traps เพียงอย่างเดียวไม่ได้เพิ่มความปลอดภัยให้การขนส่งข้อความ Syslog ที่ใช้อยู่"
        },
        {
          "letter": "C",
          "text_en": "Plain FTP does not protect confidentiality and is not a secure Syslog transport.",
          "text_th": "FTP แบบไม่เข้ารหัสไม่รักษาความลับ และไม่ใช่ช่องทางขนส่ง Syslog ที่ปลอดภัย"
        },
        {
          "letter": "D",
          "text_en": "NTP peers synchronize clocks rather than protect log content.",
          "text_th": "แหล่งเวลา NTP ช่วยซิงโครไนซ์นาฬิกา ไม่ได้ปกป้องเนื้อหาบันทึกระหว่างส่ง"
        }
      ],
      "exam_tip": {
        "en": "Use a secure logging transport and validate TLS peer configuration; timestamps alone do not protect logs.",
        "th": "ใช้ช่องทางส่งบันทึกที่ปลอดภัยและตรวจการตั้งค่าคู่สื่อสาร TLS เพราะการมีเวลาที่ตรงกันอย่างเดียวไม่ปกป้องบันทึก"
      }
    }
  },
  {
    "id": 697,
    "dom": 4,
    "question": "A cloud storage service encrypts newly uploaded objects by default. The customer controls an access policy that currently allows unauthenticated reads of a confidential dataset. The provider confirms that encryption is operating as documented. Which response BEST addresses the demonstrated exposure?",
    "options": [
      "Correct the customer-controlled policy and verify that only approved readers can retrieve the data",
      "Ask the provider to enable default encryption and leave the access policy unchanged",
      "Treat provider-managed storage as evidence that customer access configuration is outside scope",
      "Move the dataset to another region while retaining the same anonymous-read policy"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Encryption at rest does not decide who is authorized to read through the service. Correcting and testing the access policy addresses the retained customer duty and the observed exposure. Option B is incorrect: Encryption is already enabled and does not correct the policy permitting unauthorized reads. Option C is incorrect: The service boundary explicitly leaves the access policy under customer control. Option D is incorrect: A location change does not withdraw the permission that causes the stated disclosure.",
    "short_explanation_en": "Provider encryption and customer access authorization are separate controls; default encryption does not fix public sharing.",
    "question_th": "บริการ Cloud Storage เข้ารหัส Object ที่อัปโหลดใหม่โดยปริยาย ลูกค้าควบคุม Access Policy ที่ขณะนี้อนุญาตให้อ่านชุดข้อมูลลับโดยไม่ยืนยันตัวตน ผู้ให้บริการยืนยันว่าการเข้ารหัสทำงานตามเอกสาร การตอบสนองใดแก้การเปิดเผยที่พบได้ดีที่สุด?",
    "options_th": [
      "แก้นโยบายที่ลูกค้าควบคุมและตรวจว่าเฉพาะผู้อ่านที่อนุมัติเรียกข้อมูลได้",
      "ขอให้ผู้ให้บริการเปิดการเข้ารหัสโดยปริยายและคง Access Policy เดิม",
      "ถือว่าผู้ให้บริการดูแล Storage จึงไม่ต้องพิจารณาการตั้งค่าสิทธิ์ของลูกค้า",
      "ย้ายข้อมูลไปอีก Region โดยคงนโยบายอ่านแบบไม่ยืนยันตัวตน"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การเข้ารหัสขณะเก็บไม่ได้ตัดสินว่าใครมีสิทธิ์อ่านผ่านบริการ การแก้และทดสอบ Access Policy ตรงกับหน้าที่ที่ลูกค้ายังมีและแก้การเปิดเผยที่พบ\n- ข้อ B ไม่ถูกต้อง: การเข้ารหัสเปิดอยู่แล้ว และไม่ได้แก้นโยบายที่อนุญาตการอ่านโดยไม่มีสิทธิ์\n- ข้อ C ไม่ถูกต้อง: ขอบเขตบริการระบุชัดว่าลูกค้าควบคุม Access Policy\n- ข้อ D ไม่ถูกต้อง: การเปลี่ยนตำแหน่งไม่ได้ถอนสิทธิ์ที่ทำให้เปิดเผยตามโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Encryption at rest does not decide who is authorized to read through the service. Correcting and testing the access policy addresses the retained customer duty and the observed exposure.",
        "th": "การเข้ารหัสขณะเก็บไม่ได้ตัดสินว่าใครมีสิทธิ์อ่านผ่านบริการ การแก้และทดสอบ Access Policy ตรงกับหน้าที่ที่ลูกค้ายังมีและแก้การเปิดเผยที่พบ"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Encryption is already enabled and does not correct the policy permitting unauthorized reads.",
          "text_th": "การเข้ารหัสเปิดอยู่แล้ว และไม่ได้แก้นโยบายที่อนุญาตการอ่านโดยไม่มีสิทธิ์"
        },
        {
          "letter": "C",
          "text_en": "The service boundary explicitly leaves the access policy under customer control.",
          "text_th": "ขอบเขตบริการระบุชัดว่าลูกค้าควบคุม Access Policy"
        },
        {
          "letter": "D",
          "text_en": "A location change does not withdraw the permission that causes the stated disclosure.",
          "text_th": "การเปลี่ยนตำแหน่งไม่ได้ถอนสิทธิ์ที่ทำให้เปิดเผยตามโจทย์"
        }
      ]
    }
  },
  {
    "id": 1142,
    "dom": 4,
    "question": "A Layer 2 switch learns a server MAC address in one VLAN. Devices in a newly created, different VLAN need access to that server. What additional function is required?",
    "options": [
      "A new DNS record",
      "Inter-VLAN routing with access rules",
      "More MAC entries",
      "A faster switch port"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: DNS naming does not create a route between VLANs.\nB. Correct: Cross-VLAN communication needs Layer 3 routing with appropriate access rules.\nC. Incorrect: Additional MAC entries do not provide inter-VLAN routing.\nD. Incorrect: A faster port does not remove logical network boundaries.",
    "short_explanation_en": "Cross-VLAN communication needs Layer 3 routing with appropriate access rules.",
    "question_th": "สวิตช์ Layer 2 เรียนรู้ที่อยู่ MAC ของเซิร์ฟเวอร์ใน VLAN หนึ่งแล้ว อุปกรณ์ในอีก VLAN ที่เพิ่งสร้างต้องเข้าถึงเซิร์ฟเวอร์นั้น จำเป็นต้องมีหน้าที่เพิ่มเติมใด?",
    "options_th": [
      "ระเบียน DNS ใหม่",
      "การกำหนดเส้นทางระหว่าง VLAN พร้อมกฎควบคุมการเข้าถึง",
      "รายการ MAC เพิ่มเติม",
      "พอร์ตสวิตช์ที่เร็วขึ้น"
    ],
    "explanation_th": "A. ผิด — DNS ช่วยแปลงชื่อ แต่ไม่สร้างเส้นทางระหว่าง VLAN\nB. ถูก — การสื่อสารข้าม VLAN ต้องใช้การกำหนดเส้นทาง Layer 3 และควรกำหนดกฎอนุญาตให้เหมาะกับการเข้าถึงที่ต้องการ\nC. ผิด — การเพิ่มรายการ MAC ไม่ได้เพิ่มความสามารถกำหนดเส้นทางข้าม VLAN ให้สวิตช์ Layer 2\nD. ผิด — พอร์ตที่เร็วขึ้นไม่ทำให้ขอบเขตเครือข่ายเชิงตรรกะระหว่าง VLAN หายไป",
    "explanation_detail": {
      "correct": {
        "en": "Cross-VLAN communication needs Layer 3 routing with appropriate access rules.",
        "th": "การสื่อสารข้าม VLAN ต้องใช้การกำหนดเส้นทาง Layer 3 และควรกำหนดกฎอนุญาตให้เหมาะกับการเข้าถึงที่ต้องการ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DNS naming does not create a route between VLANs.",
          "text_th": "DNS ช่วยแปลงชื่อ แต่ไม่สร้างเส้นทางระหว่าง VLAN"
        },
        {
          "letter": "C",
          "text_en": "Additional MAC entries do not provide inter-VLAN routing.",
          "text_th": "การเพิ่มรายการ MAC ไม่ได้เพิ่มความสามารถกำหนดเส้นทางข้าม VLAN ให้สวิตช์ Layer 2"
        },
        {
          "letter": "D",
          "text_en": "A faster port does not remove logical network boundaries.",
          "text_th": "พอร์ตที่เร็วขึ้นไม่ทำให้ขอบเขตเครือข่ายเชิงตรรกะระหว่าง VLAN หายไป"
        }
      ],
      "exam_tip": {
        "en": "MAC learning supports switching within a VLAN; routing is needed between VLANs.",
        "th": "การเรียนรู้ MAC รองรับการสวิตช์ภายใน VLAN ส่วนการสื่อสารระหว่าง VLAN ต้องมีการกำหนดเส้นทาง"
      }
    }
  },
  {
    "id": 1212,
    "dom": 4,
    "question": "An IDS flags unusual internal traffic without a known signature match. What should an analyst conclude?",
    "options": [
      "Dismiss the alert",
      "Declare confirmed compromise",
      "Disable baseline monitoring",
      "Investigate the anomaly"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Absence of a known signature does not justify dismissing an anomaly.; B. Incorrect — An unusual pattern alone does not confirm compromise.; C. Incorrect — Disabling baseline monitoring removes useful behavioral visibility.; D. Correct — Investigate the anomaly and gather evidence before deciding whether it is malicious.",
    "short_explanation_en": "Investigate the anomaly and gather evidence before deciding whether it is malicious.",
    "question_th": "IDS แจ้งเตือนทราฟฟิกภายในที่ผิดปกติโดยไม่มีลายเซ็นที่รู้จักตรงกัน นักวิเคราะห์ควรสรุปอย่างไร?",
    "options_th": [
      "ละเลยการแจ้งเตือน",
      "ประกาศว่ายืนยันการบุกรุกแล้ว",
      "ปิดการตรวจเทียบกับพฤติกรรมปกติ",
      "ตรวจสอบความผิดปกติ"
    ],
    "explanation_th": "A. ผิด — การไม่มีลายเซ็นตรงกันไม่ได้เป็นเหตุให้ละเลยความผิดปกติ; B. ผิด — รูปแบบที่ผิดปกติเพียงอย่างเดียวยังไม่ยืนยันว่าระบบถูกบุกรุก; C. ผิด — การปิดการตรวจเทียบกับพฤติกรรมปกติทำให้สูญเสียข้อมูลพฤติกรรมที่ช่วยวิเคราะห์; D. ถูก — ควรตรวจสอบความผิดปกติและรวบรวมหลักฐานก่อนตัดสินว่าเป็นกิจกรรมมุ่งร้ายหรือไม่",
    "explanation_detail": {
      "correct": {
        "en": "Investigate the anomaly and gather evidence before deciding whether it is malicious.",
        "th": "ควรตรวจสอบความผิดปกติและรวบรวมหลักฐานก่อนตัดสินว่าเป็นกิจกรรมมุ่งร้ายหรือไม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Absence of a known signature does not justify dismissing an anomaly.",
          "text_th": "การไม่มีลายเซ็นตรงกันไม่ได้เป็นเหตุให้ละเลยความผิดปกติ"
        },
        {
          "letter": "B",
          "text_en": "An unusual pattern alone does not confirm compromise.",
          "text_th": "รูปแบบที่ผิดปกติเพียงอย่างเดียวยังไม่ยืนยันว่าระบบถูกบุกรุก"
        },
        {
          "letter": "C",
          "text_en": "Disabling baseline monitoring removes useful behavioral visibility.",
          "text_th": "การปิดการตรวจเทียบกับพฤติกรรมปกติทำให้สูญเสียข้อมูลพฤติกรรมที่ช่วยวิเคราะห์"
        }
      ],
      "exam_tip": {
        "en": "An anomaly alert warrants investigation; benign changes can also depart from a baseline.",
        "th": "การเตือนความผิดปกติควรนำไปตรวจสอบ เพราะการเปลี่ยนแปลงที่ไม่เป็นอันตรายก็อาจต่างจากพฤติกรรมปกติ"
      }
    }
  },
  {
    "id": 1157,
    "dom": 4,
    "question": "A provider secures GPU hosts but an AI training subnet can reach unrelated production systems. Which response or conclusion BEST fits this situation?",
    "options": [
      "Restrict training network flows",
      "Accept provider host report alone",
      "Encrypt model files only",
      "Add GPU capacity"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Restrict the customer workload's network paths so AI training cannot reach unrelated production systems.\nB. Incorrect: Provider GPU host security does not prove correct customer subnet isolation.\nC. Incorrect: File encryption does not restrict network paths to production systems.\nD. Incorrect: More GPU capacity does not enforce segmentation.",
    "short_explanation_en": "Restrict the customer workload's network paths so AI training cannot reach unrelated production systems.",
    "question_th": "ผู้ให้บริการรักษาความปลอดภัยให้โฮสต์ GPU แล้ว แต่เครือข่ายย่อยสำหรับฝึก AI ยังเข้าถึงระบบใช้งานจริงที่ไม่เกี่ยวข้องได้ ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "จำกัดเส้นทางทราฟฟิกของเครือข่ายฝึกโมเดล",
      "ยอมรับรายงานความปลอดภัยโฮสต์ของผู้ให้บริการเพียงอย่างเดียว",
      "เข้ารหัสไฟล์โมเดลเพียงอย่างเดียว",
      "เพิ่มกำลังประมวลผล GPU"
    ],
    "explanation_th": "A. ถูก — จำกัดเส้นทางเครือข่ายของเวิร์กโหลดที่ลูกค้าควบคุม ไม่ให้ระบบฝึก AI เข้าถึงระบบใช้งานจริงที่ไม่เกี่ยวข้อง\nB. ผิด — ความปลอดภัยของโฮสต์ GPU ฝั่งผู้ให้บริการไม่พิสูจน์ว่าการแยกเครือข่ายย่อยของลูกค้าถูกต้อง\nC. ผิด — การเข้ารหัสไฟล์ไม่ได้จำกัดเส้นทางเครือข่ายไปยังระบบใช้งานจริง\nD. ผิด — GPU ที่มากขึ้นไม่ได้บังคับการแบ่งแยกเครือข่าย",
    "explanation_detail": {
      "correct": {
        "en": "Restrict the customer workload's network paths so AI training cannot reach unrelated production systems.",
        "th": "จำกัดเส้นทางเครือข่ายของเวิร์กโหลดที่ลูกค้าควบคุม ไม่ให้ระบบฝึก AI เข้าถึงระบบใช้งานจริงที่ไม่เกี่ยวข้อง"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Provider GPU host security does not prove correct customer subnet isolation.",
          "text_th": "ความปลอดภัยของโฮสต์ GPU ฝั่งผู้ให้บริการไม่พิสูจน์ว่าการแยกเครือข่ายย่อยของลูกค้าถูกต้อง"
        },
        {
          "letter": "C",
          "text_en": "File encryption does not restrict network paths to production systems.",
          "text_th": "การเข้ารหัสไฟล์ไม่ได้จำกัดเส้นทางเครือข่ายไปยังระบบใช้งานจริง"
        },
        {
          "letter": "D",
          "text_en": "More GPU capacity does not enforce segmentation.",
          "text_th": "GPU ที่มากขึ้นไม่ได้บังคับการแบ่งแยกเครือข่าย"
        }
      ],
      "exam_tip": {
        "en": "Host hardening and workload network segmentation address different risks and require separate evidence.",
        "th": "การเสริมความปลอดภัยโฮสต์กับการแบ่งแยกเครือข่ายเวิร์กโหลดแก้ความเสี่ยงต่างด้านและต้องมีหลักฐานแยกกัน"
      }
    }
  },
  {
    "id": 671,
    "dom": 4,
    "question": "A test capture shows a TCP application retransmitting lost data and delivering it in order. The test contains no TLS or other encryption, and the application payload is readable in the capture. Which conclusion is supported?",
    "options": [
      "The capture demonstrates transport reliability but not payload confidentiality",
      "Ordered delivery demonstrates that the application authorized every recipient",
      "Switching to UDP would provide the confidentiality missing from TCP",
      "The retransmissions demonstrate that TCP encrypted the original payload"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. Retransmission and ordering demonstrate TCP behavior. Readable unencrypted content shows that this reliability mechanism does not itself provide confidentiality. Option B is incorrect: Transport ordering does not establish application authorization or whether each recipient should see the data. Option C is incorrect: UDP supplies datagram transport, not native payload encryption. A suitable secure channel is a separate requirement. Option D is incorrect: Retransmission addresses loss, not encryption; the stated capture exposes the payload.",
    "short_explanation_en": "Reliable transport and confidential communication require different evidence.",
    "question_th": "ข้อมูลจับ Packet ระหว่างทดสอบแสดงว่าแอป TCP ส่งข้อมูลที่สูญหายซ้ำและส่งถึงตามลำดับ การทดสอบไม่มี TLS หรือการเข้ารหัสอื่น และอ่าน Payload ของแอปได้ ข้อสรุปใดมีหลักฐานรองรับ?",
    "options_th": [
      "ข้อมูลจับ Packet แสดงความเชื่อถือได้ระดับ Transport แต่ไม่แสดงความลับของ Payload",
      "การส่งถึงตามลำดับแสดงว่าแอปอนุญาตผู้รับทุกรายอย่างถูกต้อง",
      "การเปลี่ยนเป็น UDP จะให้ความลับที่ TCP ขาด",
      "การส่งซ้ำแสดงว่า TCP เข้ารหัส Payload เดิม"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: การส่งซ้ำและเรียงลำดับแสดงพฤติกรรม TCP ส่วนเนื้อหาที่อ่านได้และไม่เข้ารหัสแสดงว่ากลไกความเชื่อถือได้นี้ไม่ได้ให้ Confidentiality ในตัว\n- ข้อ B ไม่ถูกต้อง: ลำดับข้อมูลระดับ Transport ไม่ได้ยืนยัน Authorization ของแอปหรือสิทธิ์ที่ผู้รับควรมี\n- ข้อ C ไม่ถูกต้อง: UDP ให้การส่ง Datagram ไม่ได้เข้ารหัส Payload ในตัว ช่องทางที่ปลอดภัยเป็นความต้องการอีกส่วนหนึ่ง\n- ข้อ D ไม่ถูกต้อง: การส่งซ้ำจัดการข้อมูลสูญหาย ไม่ใช่เข้ารหัส และข้อมูลที่จับได้ยังเปิดเผย Payload",
    "explanation_detail": {
      "correct": {
        "en": "Retransmission and ordering demonstrate TCP behavior. Readable unencrypted content shows that this reliability mechanism does not itself provide confidentiality.",
        "th": "การส่งซ้ำและเรียงลำดับแสดงพฤติกรรม TCP ส่วนเนื้อหาที่อ่านได้และไม่เข้ารหัสแสดงว่ากลไกความเชื่อถือได้นี้ไม่ได้ให้ Confidentiality ในตัว"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Transport ordering does not establish application authorization or whether each recipient should see the data.",
          "text_th": "ลำดับข้อมูลระดับ Transport ไม่ได้ยืนยัน Authorization ของแอปหรือสิทธิ์ที่ผู้รับควรมี"
        },
        {
          "letter": "C",
          "text_en": "UDP supplies datagram transport, not native payload encryption. A suitable secure channel is a separate requirement.",
          "text_th": "UDP ให้การส่ง Datagram ไม่ได้เข้ารหัส Payload ในตัว ช่องทางที่ปลอดภัยเป็นความต้องการอีกส่วนหนึ่ง"
        },
        {
          "letter": "D",
          "text_en": "Retransmission addresses loss, not encryption; the stated capture exposes the payload.",
          "text_th": "การส่งซ้ำจัดการข้อมูลสูญหาย ไม่ใช่เข้ารหัส และข้อมูลที่จับได้ยังเปิดเผย Payload"
        }
      ]
    }
  },
  {
    "id": 1179,
    "dom": 4,
    "question": "A client receives a TLS certificate that does not match the hostname it is connecting to. Which response or conclusion BEST fits this situation?",
    "options": [
      "Change source port",
      "Reject and investigate the certificate",
      "Ignore the hostname",
      "Increase TCP timeout"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — Changing the source port does not correct certificate identity.; B. Correct — Reject the hostname mismatch and investigate whether the connection reaches the intended authenticated service.; C. Incorrect — Ignoring the mismatch defeats an important server-identity check.; D. Incorrect — Increasing a TCP timeout does not fix certificate identity.",
    "short_explanation_en": "Reject the hostname mismatch and investigate whether the connection reaches the intended authenticated service.",
    "question_th": "ไคลเอนต์ได้รับใบรับรอง TLS ที่ไม่ครอบคลุมชื่อโฮสต์ที่กำลังเชื่อมต่อ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เปลี่ยนพอร์ตต้นทาง",
      "ปฏิเสธการเชื่อมต่อและตรวจสอบใบรับรอง",
      "ละเลยการตรวจชื่อโฮสต์",
      "เพิ่มระยะเวลารอของ TCP"
    ],
    "explanation_th": "A. ผิด — การเปลี่ยนพอร์ตต้นทางไม่ได้แก้ข้อมูลระบุตัวตนในใบรับรอง; B. ถูก — ควรปฏิเสธเมื่อชื่อโฮสต์ไม่ตรงและตรวจสอบว่ากำลังเชื่อมต่อถึงบริการที่ต้องการจริงหรือไม่; C. ผิด — การละเลยชื่อที่ไม่ตรงทำให้ข้ามขั้นตอนสำคัญในการตรวจตัวตนของเซิร์ฟเวอร์; D. ผิด — การเพิ่มระยะเวลารอของ TCP ไม่ได้แก้ความไม่ตรงกันของตัวตนในใบรับรอง",
    "explanation_detail": {
      "correct": {
        "en": "Reject the hostname mismatch and investigate whether the connection reaches the intended authenticated service.",
        "th": "ควรปฏิเสธเมื่อชื่อโฮสต์ไม่ตรงและตรวจสอบว่ากำลังเชื่อมต่อถึงบริการที่ต้องการจริงหรือไม่"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Changing the source port does not correct certificate identity.",
          "text_th": "การเปลี่ยนพอร์ตต้นทางไม่ได้แก้ข้อมูลระบุตัวตนในใบรับรอง"
        },
        {
          "letter": "C",
          "text_en": "Ignoring the mismatch defeats an important server-identity check.",
          "text_th": "การละเลยชื่อที่ไม่ตรงทำให้ข้ามขั้นตอนสำคัญในการตรวจตัวตนของเซิร์ฟเวอร์"
        },
        {
          "letter": "D",
          "text_en": "Increasing a TCP timeout does not fix certificate identity.",
          "text_th": "การเพิ่มระยะเวลารอของ TCP ไม่ได้แก้ความไม่ตรงกันของตัวตนในใบรับรอง"
        }
      ],
      "exam_tip": {
        "en": "Validate the intended service identity as well as the certificate trust chain.",
        "th": "ตรวจทั้งตัวตนของบริการที่ต้องการเชื่อมต่อและสายโซ่ความเชื่อถือของใบรับรอง"
      }
    }
  },
  {
    "id": 1177,
    "dom": 4,
    "question": "A partner requires SSH-based file transfer using the standard port. A firewall currently permits only TCP 21. What should change?",
    "options": [
      "Permit UDP 22",
      "Enable explicit FTPS on 21",
      "Permit authorized SFTP on TCP 22",
      "Keep plain FTP"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: SSH-based SFTP normally uses TCP, not UDP, on port 22.\nB. Incorrect: Explicit FTPS uses TLS rather than the required SSH transport.\nC. Correct: Permit authorized SFTP over TCP 22 to support the required SSH-based file transfer.\nD. Incorrect: Plain FTP on TCP 21 does not meet the SSH requirement.",
    "short_explanation_en": "Permit authorized SFTP over TCP 22 to support the required SSH-based file transfer.",
    "question_th": "คู่ค้าต้องถ่ายโอนไฟล์ผ่าน SSH โดยใช้พอร์ตมาตรฐาน แต่ปัจจุบันไฟร์วอลล์อนุญาตเฉพาะ TCP 21 ควรเปลี่ยนอะไร?",
    "options_th": [
      "อนุญาต UDP 22",
      "เปิด explicit FTPS ที่พอร์ต 21",
      "อนุญาต SFTP ที่ได้รับอนุมัติผ่าน TCP 22",
      "คง FTP แบบไม่เข้ารหัสไว้"
    ],
    "explanation_th": "A. ผิด — SFTP ที่ทำงานผ่าน SSH ปกติใช้ TCP ไม่ใช่ UDP ที่พอร์ต 22\nB. ผิด — Explicit FTPS ใช้ TLS ไม่ใช่การขนส่งผ่าน SSH ตามที่กำหนด\nC. ถูก — อนุญาต SFTP ผ่าน TCP 22 สำหรับคู่สื่อสารที่ได้รับอนุมัติ เพื่อรองรับการถ่ายโอนไฟล์ผ่าน SSH ตามข้อกำหนด\nD. ผิด — FTP แบบไม่เข้ารหัสที่ TCP 21 ไม่เป็นไปตามข้อกำหนดให้ใช้ SSH",
    "explanation_detail": {
      "correct": {
        "en": "Permit authorized SFTP over TCP 22 to support the required SSH-based file transfer.",
        "th": "อนุญาต SFTP ผ่าน TCP 22 สำหรับคู่สื่อสารที่ได้รับอนุมัติ เพื่อรองรับการถ่ายโอนไฟล์ผ่าน SSH ตามข้อกำหนด"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "SSH-based SFTP normally uses TCP, not UDP, on port 22.",
          "text_th": "SFTP ที่ทำงานผ่าน SSH ปกติใช้ TCP ไม่ใช่ UDP ที่พอร์ต 22"
        },
        {
          "letter": "B",
          "text_en": "Explicit FTPS uses TLS rather than the required SSH transport.",
          "text_th": "Explicit FTPS ใช้ TLS ไม่ใช่การขนส่งผ่าน SSH ตามที่กำหนด"
        },
        {
          "letter": "D",
          "text_en": "Plain FTP on TCP 21 does not meet the SSH requirement.",
          "text_th": "FTP แบบไม่เข้ารหัสที่ TCP 21 ไม่เป็นไปตามข้อกำหนดให้ใช้ SSH"
        }
      ],
      "exam_tip": {
        "en": "SFTP uses SSH, usually TCP 22; FTPS uses TLS and is a different protocol.",
        "th": "SFTP ใช้ SSH ซึ่งโดยปกติอยู่บน TCP 22 ส่วน FTPS ใช้ TLS และเป็นคนละโพรโทคอล"
      }
    }
  },
  {
    "id": 1145,
    "dom": 4,
    "question": "A vendor owns a cloud reserved for one company. The equipment is off premises. Which model applies?",
    "options": [
      "Community cloud",
      "Hybrid cloud",
      "Public cloud",
      "Private cloud"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: The cloud is reserved for one company, rather than a community of organizations.\nB. Incorrect: An off-premises location alone does not establish hybrid cloud.\nC. Incorrect: Vendor ownership does not imply general public availability.\nD. Correct: Exclusive use by one organization defines private cloud; ownership and location can vary.",
    "short_explanation_en": "Exclusive use by one organization defines private cloud; ownership and location can vary.",
    "question_th": "ผู้ขายเป็นเจ้าของคลาวด์ที่สงวนไว้ให้บริษัทเดียว โดยอุปกรณ์อยู่ภายนอกสถานที่ของบริษัท เป็นคลาวด์รูปแบบใด?",
    "options_th": [
      "คลาวด์ชุมชน (Community cloud)",
      "คลาวด์แบบผสม (Hybrid cloud)",
      "คลาวด์สาธารณะ (Public cloud)",
      "คลาวด์ส่วนตัว (Private cloud)"
    ],
    "explanation_th": "A. ผิด — คลาวด์นี้สงวนไว้ให้บริษัทเดียว ไม่ใช่ชุมชนของหลายองค์กร\nB. ผิด — การอยู่นอกสถานที่เพียงอย่างเดียวไม่แสดงว่ามีการประกอบคลาวด์ต่างรูปแบบเข้าด้วยกัน\nC. ผิด — ผู้ขายเป็นเจ้าของไม่ได้หมายความว่าโครงสร้างพื้นฐานเปิดให้บุคคลทั่วไปใช้\nD. ถูก — Private cloud นิยามจากการสงวนให้หนึ่งองค์กรใช้ โดยเจ้าของและสถานที่ติดตั้งอาจแตกต่างกันได้",
    "explanation_detail": {
      "correct": {
        "en": "Exclusive use by one organization defines private cloud; ownership and location can vary.",
        "th": "Private cloud นิยามจากการสงวนให้หนึ่งองค์กรใช้ โดยเจ้าของและสถานที่ติดตั้งอาจแตกต่างกันได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The cloud is reserved for one company, rather than a community of organizations.",
          "text_th": "คลาวด์นี้สงวนไว้ให้บริษัทเดียว ไม่ใช่ชุมชนของหลายองค์กร"
        },
        {
          "letter": "B",
          "text_en": "An off-premises location alone does not establish hybrid cloud.",
          "text_th": "การอยู่นอกสถานที่เพียงอย่างเดียวไม่แสดงว่ามีการประกอบคลาวด์ต่างรูปแบบเข้าด้วยกัน"
        },
        {
          "letter": "C",
          "text_en": "Vendor ownership does not imply general public availability.",
          "text_th": "ผู้ขายเป็นเจ้าของไม่ได้หมายความว่าโครงสร้างพื้นฐานเปิดให้บุคคลทั่วไปใช้"
        }
      ],
      "exam_tip": {
        "en": "Private cloud can be owned by a third party and located off premises.",
        "th": "Private cloud อาจเป็นของบุคคลภายนอกและตั้งอยู่นอกสถานที่ขององค์กรได้"
      }
    }
  },
  {
    "id": 675,
    "dom": 4,
    "question": "A gateway permits TCP port 443 to a customer portal. It checks packet headers and connection state but does not decrypt application traffic. A manager asks whether this proves that uploaded application requests contain no malicious instructions. What is the BEST response?",
    "options": [
      "Changing the allowed port to an uncommon number would provide the missing inspection",
      "It establishes an allowed path, but content assurance needs suitable application-layer controls",
      "It proves the content is safe if the connection completes its TCP handshake",
      "It proves the content is safe because port 443 is assigned to HTTPS"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Header and connection-state checks do not establish whether application requests contain malicious instructions. Suitable authorized application-layer or endpoint validation is needed for that separate content-assurance goal. Option A is incorrect: Changing a port number does not add the missing application-content inspection. Option C is incorrect: A completed handshake establishes transport state, not whether application instructions are malicious. Option D is incorrect: A registered port does not prove the actual application content or its safety.",
    "short_explanation_en": "Allowed ports and established state do not establish the safety of application content.",
    "question_th": "Gateway อนุญาต TCP Port 443 ไปยัง Portal ลูกค้า โดยตรวจ Header และสถานะการเชื่อมต่อ แต่ไม่ถอดรหัสทราฟฟิกแอป ผู้จัดการถามว่าสิ่งนี้พิสูจน์หรือไม่ว่าคำขออัปโหลดของแอปไม่มีคำสั่งอันตราย คำตอบใดเหมาะสมที่สุด?",
    "options_th": [
      "การเปลี่ยน Port ที่อนุญาตเป็นเลขที่ไม่ค่อยใช้จะให้การตรวจที่ขาดอยู่",
      "ยืนยันเส้นทางที่อนุญาต แต่การประเมินเนื้อหาต้องใช้มาตรการระดับแอปที่เหมาะสม",
      "พิสูจน์ว่าเนื้อหาปลอดภัยหาก TCP Handshake สำเร็จ",
      "พิสูจน์ว่าเนื้อหาปลอดภัย เพราะ Port 443 กำหนดให้ HTTPS"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การตรวจ Header และสถานะการเชื่อมต่อไม่ได้ยืนยันว่าคำขอแอปมีคำสั่งอันตรายหรือไม่ ต้องใช้การตรวจระดับแอปหรือ Endpoint ที่เหมาะสมและได้รับอนุญาตเพื่อประเมินเนื้อหาแยกต่างหาก\n- ข้อ A ไม่ถูกต้อง: การเปลี่ยนหมายเลข Port ไม่ได้เพิ่มการตรวจเนื้อหาแอปที่ขาดอยู่\n- ข้อ C ไม่ถูกต้อง: Handshake ที่สำเร็จแสดงสถานะ Transport ไม่ได้บอกว่าคำสั่งในแอปเป็นอันตรายหรือไม่\n- ข้อ D ไม่ถูกต้อง: Port ที่จดทะเบียนไม่ได้พิสูจน์เนื้อหาจริงของแอปหรือความปลอดภัยของเนื้อหา",
    "explanation_detail": {
      "correct": {
        "en": "Header and connection-state checks do not establish whether application requests contain malicious instructions. Suitable authorized application-layer or endpoint validation is needed for that separate content-assurance goal.",
        "th": "การตรวจ Header และสถานะการเชื่อมต่อไม่ได้ยืนยันว่าคำขอแอปมีคำสั่งอันตรายหรือไม่ ต้องใช้การตรวจระดับแอปหรือ Endpoint ที่เหมาะสมและได้รับอนุญาตเพื่อประเมินเนื้อหาแยกต่างหาก"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Changing a port number does not add the missing application-content inspection.",
          "text_th": "การเปลี่ยนหมายเลข Port ไม่ได้เพิ่มการตรวจเนื้อหาแอปที่ขาดอยู่"
        },
        {
          "letter": "C",
          "text_en": "A completed handshake establishes transport state, not whether application instructions are malicious.",
          "text_th": "Handshake ที่สำเร็จแสดงสถานะ Transport ไม่ได้บอกว่าคำสั่งในแอปเป็นอันตรายหรือไม่"
        },
        {
          "letter": "D",
          "text_en": "A registered port does not prove the actual application content or its safety.",
          "text_th": "Port ที่จดทะเบียนไม่ได้พิสูจน์เนื้อหาจริงของแอปหรือความปลอดภัยของเนื้อหา"
        }
      ]
    }
  },
  {
    "id": 1221,
    "dom": 4,
    "question": "A laptop has a valid IP address but cannot resolve hostnames. Direct IP connections work. Which service should be checked?",
    "options": [
      "DHCP",
      "DNS",
      "NTP",
      "SNMP"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — DHCP distributes network settings, potentially including DNS server addresses, but it does not directly resolve queried hostnames.; B. Correct — DNS resolves hostnames; working direct-IP connections point to checking name resolution.; C. Incorrect — NTP synchronizes clocks rather than resolves names.; D. Incorrect — SNMP monitors or manages devices rather than resolves hostnames.",
    "short_explanation_en": "DNS resolves hostnames; working direct-IP connections point to checking name resolution.",
    "question_th": "แล็ปท็อปมีที่อยู่ IP ที่ถูกต้อง แต่แปลงชื่อโฮสต์เป็นที่อยู่ไม่ได้ ขณะที่เชื่อมต่อด้วย IP โดยตรงได้ ควรตรวจสอบบริการใด?",
    "options_th": [
      "DHCP",
      "DNS",
      "NTP",
      "SNMP"
    ],
    "explanation_th": "A. ผิด — DHCP แจกจ่ายค่าตั้งเครือข่าย ไม่ได้ตอบคำขอแปลงชื่อโดยตรง แม้อาจแจกค่าตั้ง DNS ได้; B. ถูก — DNS ทำหน้าที่แปลงชื่อโฮสต์ การเชื่อมต่อด้วย IP โดยตรงได้จึงชี้ว่าควรตรวจการแปลงชื่อ; C. ผิด — NTP ซิงก์นาฬิกา ไม่ได้แปลงชื่อโฮสต์; D. ผิด — SNMP ใช้ตรวจติดตามหรือจัดการอุปกรณ์ ไม่ได้แปลงชื่อโฮสต์",
    "explanation_detail": {
      "correct": {
        "en": "DNS resolves hostnames; working direct-IP connections point to checking name resolution.",
        "th": "DNS ทำหน้าที่แปลงชื่อโฮสต์ การเชื่อมต่อด้วย IP โดยตรงได้จึงชี้ว่าควรตรวจการแปลงชื่อ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DHCP distributes network settings, potentially including DNS server addresses, but it does not directly resolve queried hostnames.",
          "text_th": "DHCP แจกจ่ายค่าตั้งเครือข่าย ไม่ได้ตอบคำขอแปลงชื่อโดยตรง แม้อาจแจกค่าตั้ง DNS ได้"
        },
        {
          "letter": "C",
          "text_en": "NTP synchronizes clocks rather than resolves names.",
          "text_th": "NTP ซิงก์นาฬิกา ไม่ได้แปลงชื่อโฮสต์"
        },
        {
          "letter": "D",
          "text_en": "SNMP monitors or manages devices rather than resolves hostnames.",
          "text_th": "SNMP ใช้ตรวจติดตามหรือจัดการอุปกรณ์ ไม่ได้แปลงชื่อโฮสต์"
        }
      ],
      "exam_tip": {
        "en": "Direct-IP success helps isolate name-resolution problems; then check DNS settings and responses.",
        "th": "การเชื่อมต่อผ่าน IP ได้ช่วยแยกปัญหาการแปลงชื่อ จากนั้นตรวจค่าตั้งและคำตอบ DNS"
      }
    }
  },
  {
    "id": 1222,
    "dom": 4,
    "question": "A vendor requires remote maintenance access to an industrial network for two hours. Which response or conclusion BEST fits this situation?",
    "options": [
      "Permanent unrestricted VPN",
      "Direct public controller access",
      "Shared administrator password",
      "Time-limited monitored access"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Permanent unrestricted access exceeds the two-hour maintenance requirement.; B. Incorrect — Direct public controller exposure creates unnecessary risk.; C. Incorrect — A shared administrator password weakens accountability and does not limit the access window.; D. Correct — Provide time-limited monitored maintenance access to reduce exposure while supporting the authorized task.",
    "short_explanation_en": "Provide time-limited monitored maintenance access to reduce exposure while supporting the authorized task.",
    "question_th": "ผู้ขายต้องเข้าบำรุงรักษาเครือข่ายอุตสาหกรรมจากระยะไกลเป็นเวลาสองชั่วโมง ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "VPN แบบถาวรที่ไม่จำกัดการเข้าถึง",
      "เปิดให้อุปกรณ์ควบคุมถูกเข้าถึงโดยตรงจากอินเทอร์เน็ต",
      "ใช้รหัสผ่านผู้ดูแลระบบร่วมกัน",
      "ให้เข้าถึงแบบจำกัดเวลาและมีการติดตามตรวจสอบ"
    ],
    "explanation_th": "A. ผิด — การเข้าถึงแบบถาวรโดยไม่จำกัดขอบเขตเกินกว่าความจำเป็นในการบำรุงรักษาสองชั่วโมง; B. ผิด — การเปิดอุปกรณ์ควบคุมให้เข้าถึงโดยตรงจากอินเทอร์เน็ตสร้างความเสี่ยงที่ไม่จำเป็น; C. ผิด — รหัสผ่านผู้ดูแลระบบร่วมกันลดความสามารถระบุผู้กระทำและไม่ได้จำกัดช่วงเวลาเข้าถึง; D. ถูก — ควรให้เข้าถึงเพื่อบำรุงรักษาแบบจำกัดเวลาและมีการติดตามตรวจสอบ เพื่อลดการเปิดรับความเสี่ยงขณะที่ยังทำงานที่อนุญาตได้",
    "explanation_detail": {
      "correct": {
        "en": "Provide time-limited monitored maintenance access to reduce exposure while supporting the authorized task.",
        "th": "ควรให้เข้าถึงเพื่อบำรุงรักษาแบบจำกัดเวลาและมีการติดตามตรวจสอบ เพื่อลดการเปิดรับความเสี่ยงขณะที่ยังทำงานที่อนุญาตได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Permanent unrestricted access exceeds the two-hour maintenance requirement.",
          "text_th": "การเข้าถึงแบบถาวรโดยไม่จำกัดขอบเขตเกินกว่าความจำเป็นในการบำรุงรักษาสองชั่วโมง"
        },
        {
          "letter": "B",
          "text_en": "Direct public controller exposure creates unnecessary risk.",
          "text_th": "การเปิดอุปกรณ์ควบคุมให้เข้าถึงโดยตรงจากอินเทอร์เน็ตสร้างความเสี่ยงที่ไม่จำเป็น"
        },
        {
          "letter": "C",
          "text_en": "A shared administrator password weakens accountability and does not limit the access window.",
          "text_th": "รหัสผ่านผู้ดูแลระบบร่วมกันลดความสามารถระบุผู้กระทำและไม่ได้จำกัดช่วงเวลาเข้าถึง"
        }
      ],
      "exam_tip": {
        "en": "Constrain vendor remote access by task, time, privilege and monitoring.",
        "th": "จำกัดการเข้าถึงระยะไกลของผู้ขายตามงาน เวลา และสิทธิ์ พร้อมติดตามตรวจสอบ"
      }
    }
  },
  {
    "id": 1249,
    "dom": 4,
    "question": "A laptop sees a Wi-Fi network with the corporate SSID but an unexpected authentication-server certificate. What should the user do?",
    "question_th": "แล็ปท็อปพบเครือข่าย Wi-Fi ที่ใช้ SSID ขององค์กร แต่ใบรับรองของเซิร์ฟเวอร์พิสูจน์ตัวตนไม่ตรงกับที่คาดไว้ ผู้ใช้ควรทำอย่างไร?",
    "options": [
      "Accept because the SSID matches",
      "Accept if signal is stronger",
      "Disable certificate validation",
      "Reject the connection and verify with IT"
    ],
    "options_th": [
      "ยอมรับเพราะ SSID ตรงกัน",
      "ยอมรับหากสัญญาณแรงกว่า",
      "ปิดการตรวจสอบใบรับรอง",
      "ปฏิเสธการเชื่อมต่อและตรวจสอบกับฝ่ายไอที"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An attacker can copy a corporate SSID. A matching network name does not validate the authentication server's identity or certificate.\nB. Incorrect: Signal strength reflects radio conditions, not server identity. A nearby rogue access point can have a stronger signal than a legitimate one.\nC. Incorrect: Disabling certificate validation removes a safeguard against connecting to an impersonated authentication server and may expose credentials.\nD. Correct: Reject the unexpected certificate and verify the approved server identity and certificate with IT. It could be a legitimate change or a rogue network, and accepting blindly prevents that distinction.",
    "short_explanation_en": "Reject the unexpected certificate and verify the approved server identity and certificate with IT. It could be a legitimate change or a rogue network, and accepting blindly prevents that distinction.",
    "explanation_th": "A. ผิด: ผู้โจมตีเลียนแบบ SSID ขององค์กรได้ ชื่อเครือข่ายที่ตรงกันจึงไม่ได้ยืนยันตัวตนหรือใบรับรองของเซิร์ฟเวอร์พิสูจน์ตัวตน\nB. ผิด: ความแรงสัญญาณสะท้อนสภาพวิทยุ ไม่ใช่ตัวตนเซิร์ฟเวอร์ จุดเชื่อมต่อปลอมที่อยู่ใกล้อาจส่งสัญญาณแรงกว่าของจริงได้\nC. ผิด: การปิดตรวจใบรับรองตัดมาตรการป้องกันการเชื่อมต่อเซิร์ฟเวอร์พิสูจน์ตัวตนที่ถูกปลอมแปลง และอาจเปิดเผยข้อมูลรับรอง\nD. ถูก: ปฏิเสธใบรับรองที่ไม่ตรงคาดและตรวจสอบตัวตนเซิร์ฟเวอร์กับใบรับรองที่องค์กรอนุมัติผ่านฝ่ายไอที อาจเป็นการเปลี่ยนแปลงที่ถูกต้องหรือเครือข่ายปลอมก็ได้ การกดยอมรับทันทีทำให้แยกสองกรณีนี้ไม่ได้",
    "explanation_detail": {
      "correct": {
        "en": "Reject the unexpected certificate and verify the approved server identity and certificate with IT. It could be a legitimate change or a rogue network, and accepting blindly prevents that distinction.",
        "th": "ปฏิเสธใบรับรองที่ไม่ตรงคาดและตรวจสอบตัวตนเซิร์ฟเวอร์กับใบรับรองที่องค์กรอนุมัติผ่านฝ่ายไอที อาจเป็นการเปลี่ยนแปลงที่ถูกต้องหรือเครือข่ายปลอมก็ได้ การกดยอมรับทันทีทำให้แยกสองกรณีนี้ไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An attacker can copy a corporate SSID. A matching network name does not validate the authentication server's identity or certificate.",
          "text_th": "ผู้โจมตีเลียนแบบ SSID ขององค์กรได้ ชื่อเครือข่ายที่ตรงกันจึงไม่ได้ยืนยันตัวตนหรือใบรับรองของเซิร์ฟเวอร์พิสูจน์ตัวตน"
        },
        {
          "letter": "B",
          "text_en": "Signal strength reflects radio conditions, not server identity. A nearby rogue access point can have a stronger signal than a legitimate one.",
          "text_th": "ความแรงสัญญาณสะท้อนสภาพวิทยุ ไม่ใช่ตัวตนเซิร์ฟเวอร์ จุดเชื่อมต่อปลอมที่อยู่ใกล้อาจส่งสัญญาณแรงกว่าของจริงได้"
        },
        {
          "letter": "C",
          "text_en": "Disabling certificate validation removes a safeguard against connecting to an impersonated authentication server and may expose credentials.",
          "text_th": "การปิดตรวจใบรับรองตัดมาตรการป้องกันการเชื่อมต่อเซิร์ฟเวอร์พิสูจน์ตัวตนที่ถูกปลอมแปลง และอาจเปิดเผยข้อมูลรับรอง"
        }
      ],
      "exam_tip": {
        "en": "For certificate-based enterprise Wi-Fi authentication, validate the expected server name and trust chain; do not use the SSID as proof.",
        "th": "เมื่อ Wi-Fi องค์กรใช้ใบรับรองสำหรับพิสูจน์ตัวตน ให้ตรวจชื่อเซิร์ฟเวอร์ที่คาดไว้และสายโซ่ความเชื่อถือ อย่าใช้ SSID เป็นหลักฐานยืนยัน"
      }
    }
  },
  {
    "id": 688,
    "dom": 4,
    "question": "A service has a firewall, endpoint protection, and a monitoring system. A review finds that the same shared administrator credential can disable all three through one management console. Which finding BEST describes the design concern?",
    "options": [
      "Adding a fourth tool under the same unrestricted console would remove the dependency",
      "A common administration compromise could undermine several defensive layers",
      "The controls have become redundant copies because they protect the same service",
      "The presence of three tools establishes high availability despite the shared credential"
    ],
    "correct_idx": 1,
    "explanation": "Option B is correct. Several controls do not prove independent failure boundaries. The stated shared credential/console creates a concrete path that could disable multiple layers. Option A is incorrect: Another layer controlled through the same compromise path does not remove that shared administrative dependency. Option C is incorrect: Different defensive functions can complement each other. The concern is their shared administration dependency, not that they protect one service. Option D is incorrect: Availability and independent management require separate design evidence; counting tools does not establish them.",
    "short_explanation_en": "Layered defenses can share a failure dependency; evaluate administration paths as well as control count.",
    "question_th": "บริการมี Firewall, Endpoint Protection และระบบติดตาม การทบทวนพบว่าข้อมูลยืนยันตัวตนผู้ดูแลแบบใช้ร่วมชุดเดียวปิดทั้งสามได้ผ่าน Management Console เดียว ผลตรวจใดอธิบายข้อกังวลของแบบนี้ได้เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มเครื่องมือที่สี่ใต้ Console เดิมที่มีสิทธิ์ไม่จำกัดจะลบความพึ่งพานี้",
      "การยึดช่องทางบริหารร่วมอาจทำให้การป้องกันหลายชั้นเสียผลพร้อมกัน",
      "มาตรการกลายเป็นสำเนาซ้ำซ้อนเพราะป้องกันบริการเดียวกัน",
      "การมีสามเครื่องมือยืนยัน High Availability แม้ใช้ Credential ร่วม"
    ],
    "explanation_th": "ข้อ B ถูกต้อง: การมีหลายมาตรการไม่ได้พิสูจน์ว่ามีขอบเขตความล้มเหลวอิสระ Credential/Console ร่วมที่ระบุสร้างช่องทางปิดหลายชั้นได้\n- ข้อ A ไม่ถูกต้อง: การเพิ่มชั้นที่ควบคุมผ่านช่องทางถูกยึดเดียวกันไม่ได้ลบความพึ่งพาด้านบริหารร่วม\n- ข้อ C ไม่ถูกต้อง: หน้าที่ป้องกันที่ต่างกันเสริมกันได้ ปัญหาคือความพึ่งพาด้านบริหารร่วม ไม่ใช่การป้องกันบริการเดียวกัน\n- ข้อ D ไม่ถูกต้อง: Availability และการบริหารที่เป็นอิสระต้องมีหลักฐานออกแบบแยก การนับเครื่องมือไม่ยืนยันคุณสมบัตินี้",
    "explanation_detail": {
      "correct": {
        "en": "Several controls do not prove independent failure boundaries. The stated shared credential/console creates a concrete path that could disable multiple layers.",
        "th": "การมีหลายมาตรการไม่ได้พิสูจน์ว่ามีขอบเขตความล้มเหลวอิสระ Credential/Console ร่วมที่ระบุสร้างช่องทางปิดหลายชั้นได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Another layer controlled through the same compromise path does not remove that shared administrative dependency.",
          "text_th": "การเพิ่มชั้นที่ควบคุมผ่านช่องทางถูกยึดเดียวกันไม่ได้ลบความพึ่งพาด้านบริหารร่วม"
        },
        {
          "letter": "C",
          "text_en": "Different defensive functions can complement each other. The concern is their shared administration dependency, not that they protect one service.",
          "text_th": "หน้าที่ป้องกันที่ต่างกันเสริมกันได้ ปัญหาคือความพึ่งพาด้านบริหารร่วม ไม่ใช่การป้องกันบริการเดียวกัน"
        },
        {
          "letter": "D",
          "text_en": "Availability and independent management require separate design evidence; counting tools does not establish them.",
          "text_th": "Availability และการบริหารที่เป็นอิสระต้องมีหลักฐานออกแบบแยก การนับเครื่องมือไม่ยืนยันคุณสมบัตินี้"
        }
      ]
    }
  },
  {
    "id": 1239,
    "dom": 4,
    "question": "A smart camera needs to send video to one recorder but has no business need to contact employee laptops. Which design best reduces risk?",
    "question_th": "กล้องอัจฉริยะต้องส่งวิดีโอไปยังเครื่องบันทึกเพียงเครื่องเดียว และไม่มีความจำเป็นทางธุรกิจต้องติดต่อแล็ปท็อปของพนักงาน การออกแบบใดลดความเสี่ยงได้ดีที่สุด?",
    "options": [
      "Place cameras and laptops in one unrestricted VLAN",
      "Isolate cameras and allow only required flows",
      "Give cameras public IP addresses",
      "Encrypt video but allow all network paths"
    ],
    "options_th": [
      "วางกล้องและแล็ปท็อปใน VLAN เดียวกันโดยไม่จำกัดการสื่อสาร",
      "แยกเครือข่ายกล้องและอนุญาตเฉพาะการเชื่อมต่อที่จำเป็น",
      "กำหนดที่อยู่ IP สาธารณะให้กล้อง",
      "เข้ารหัสวิดีโอแต่เปิดทุกเส้นทางเครือข่าย"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An unrestricted shared VLAN gives cameras unnecessary reach to employee devices. A compromised camera could use that reach for lateral movement.\nB. Correct: Segmentation with rules permitting the required recorder connection limits the camera's network reach. Denying unnecessary laptop and other flows reduces lateral-movement opportunities.\nC. Incorrect: Public addresses do not enforce least privilege and may enable internet exposure if routing and filtering allow it. They do not restrict camera-to-laptop access.\nD. Incorrect: Encrypting video protects that stream's contents, but unrestricted network paths still let a compromised camera probe or attack unrelated devices.",
    "short_explanation_en": "Segmentation with rules permitting the required recorder connection limits the camera's network reach. Denying unnecessary laptop and other flows reduces lateral-movement opportunities.",
    "explanation_th": "A. ผิด: VLAN ร่วมที่ไม่จำกัดการสื่อสารทำให้กล้องเข้าถึงเครื่องพนักงานเกินจำเป็น หากกล้องถูกยึด ผู้โจมตีอาจใช้เส้นทางนี้เคลื่อนย้ายไปโจมตีเครื่องอื่น\nB. ถูก: การแยกส่วนเครือข่ายพร้อมกฎที่อนุญาตการเชื่อมต่อไปยังเครื่องบันทึกเท่าที่จำเป็นช่วยจำกัดการเข้าถึงของกล้อง การปิดกั้นการติดต่อแล็ปท็อปและเส้นทางที่ไม่จำเป็นลดโอกาสโจมตีต่อไปยังระบบอื่น\nC. ผิด: ที่อยู่สาธารณะไม่ได้บังคับสิทธิ์เท่าที่จำเป็น และอาจเปิดรับจากอินเทอร์เน็ตหากเส้นทางและกฎอนุญาต ทั้งยังไม่ได้จำกัดการเข้าถึงแล็ปท็อปจากกล้อง\nD. ผิด: การเข้ารหัสวิดีโอปกป้องเนื้อหาสตรีมนั้น แต่เส้นทางเครือข่ายที่เปิดทั้งหมดทำให้กล้องที่ถูกยึดยังสำรวจหรือโจมตีอุปกรณ์อื่นได้",
    "explanation_detail": {
      "correct": {
        "en": "Segmentation with rules permitting the required recorder connection limits the camera's network reach. Denying unnecessary laptop and other flows reduces lateral-movement opportunities.",
        "th": "การแยกส่วนเครือข่ายพร้อมกฎที่อนุญาตการเชื่อมต่อไปยังเครื่องบันทึกเท่าที่จำเป็นช่วยจำกัดการเข้าถึงของกล้อง การปิดกั้นการติดต่อแล็ปท็อปและเส้นทางที่ไม่จำเป็นลดโอกาสโจมตีต่อไปยังระบบอื่น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An unrestricted shared VLAN gives cameras unnecessary reach to employee devices. A compromised camera could use that reach for lateral movement.",
          "text_th": "VLAN ร่วมที่ไม่จำกัดการสื่อสารทำให้กล้องเข้าถึงเครื่องพนักงานเกินจำเป็น หากกล้องถูกยึด ผู้โจมตีอาจใช้เส้นทางนี้เคลื่อนย้ายไปโจมตีเครื่องอื่น"
        },
        {
          "letter": "C",
          "text_en": "Public addresses do not enforce least privilege and may enable internet exposure if routing and filtering allow it. They do not restrict camera-to-laptop access.",
          "text_th": "ที่อยู่สาธารณะไม่ได้บังคับสิทธิ์เท่าที่จำเป็น และอาจเปิดรับจากอินเทอร์เน็ตหากเส้นทางและกฎอนุญาต ทั้งยังไม่ได้จำกัดการเข้าถึงแล็ปท็อปจากกล้อง"
        },
        {
          "letter": "D",
          "text_en": "Encrypting video protects that stream's contents, but unrestricted network paths still let a compromised camera probe or attack unrelated devices.",
          "text_th": "การเข้ารหัสวิดีโอปกป้องเนื้อหาสตรีมนั้น แต่เส้นทางเครือข่ายที่เปิดทั้งหมดทำให้กล้องที่ถูกยึดยังสำรวจหรือโจมตีอุปกรณ์อื่นได้"
        }
      ],
      "exam_tip": {
        "en": "For IoT, define who the device must communicate with, then enforce that small set of flows.",
        "th": "สำหรับ IoT ให้ระบุว่าอุปกรณ์จำเป็นต้องสื่อสารกับใคร แล้วบังคับให้สื่อสารได้เฉพาะเส้นทางกลุ่มเล็กนั้น"
      }
    }
  },
  {
    "id": 1216,
    "dom": 4,
    "question": "A team moves from IaaS to PaaS. A flaw remains in its own application code. Who should fix it?",
    "options": [
      "Hardware vendor",
      "Provider OS team",
      "Customer application team",
      "Network carrier"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — A hardware vendor does not maintain the customer's application code.; B. Incorrect — A provider OS team maintains its platform scope rather than the customer's code.; C. Correct — The customer application team remains responsible for its own application code in PaaS.; D. Incorrect — A network carrier does not correct customer application logic.",
    "short_explanation_en": "The customer application team remains responsible for its own application code in PaaS.",
    "question_th": "ทีมย้ายจาก IaaS ไปใช้ PaaS แต่ยังมีช่องโหว่ในโค้ดแอปพลิเคชันที่ทีมพัฒนาเอง ใครควรแก้ไข?",
    "options_th": [
      "ผู้ขายฮาร์ดแวร์",
      "ทีมระบบปฏิบัติการของผู้ให้บริการ",
      "ทีมแอปพลิเคชันของลูกค้า",
      "ผู้ให้บริการโครงข่าย"
    ],
    "explanation_th": "A. ผิด — ผู้ขายฮาร์ดแวร์ไม่ได้บำรุงรักษาโค้ดแอปพลิเคชันของลูกค้า; B. ผิด — ทีมระบบปฏิบัติการของผู้ให้บริการดูแลส่วนแพลตฟอร์มในขอบเขตของตน ไม่ใช่โค้ดของลูกค้า; C. ถูก — ใน PaaS ทีมแอปพลิเคชันของลูกค้ายังคงรับผิดชอบโค้ดที่ตนพัฒนา; D. ผิด — ผู้ให้บริการโครงข่ายไม่ได้แก้ตรรกะในแอปพลิเคชันของลูกค้า",
    "explanation_detail": {
      "correct": {
        "en": "The customer application team remains responsible for its own application code in PaaS.",
        "th": "ใน PaaS ทีมแอปพลิเคชันของลูกค้ายังคงรับผิดชอบโค้ดที่ตนพัฒนา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A hardware vendor does not maintain the customer's application code.",
          "text_th": "ผู้ขายฮาร์ดแวร์ไม่ได้บำรุงรักษาโค้ดแอปพลิเคชันของลูกค้า"
        },
        {
          "letter": "B",
          "text_en": "A provider OS team maintains its platform scope rather than the customer's code.",
          "text_th": "ทีมระบบปฏิบัติการของผู้ให้บริการดูแลส่วนแพลตฟอร์มในขอบเขตของตน ไม่ใช่โค้ดของลูกค้า"
        },
        {
          "letter": "D",
          "text_en": "A network carrier does not correct customer application logic.",
          "text_th": "ผู้ให้บริการโครงข่ายไม่ได้แก้ตรรกะในแอปพลิเคชันของลูกค้า"
        }
      ],
      "exam_tip": {
        "en": "Moving to PaaS changes platform duties but does not transfer ownership of customer-written code.",
        "th": "การย้ายไป PaaS เปลี่ยนหน้าที่ดูแลแพลตฟอร์ม แต่ไม่ได้โอนความรับผิดชอบโค้ดที่ลูกค้าเขียนเอง"
      }
    }
  },
  {
    "id": 1148,
    "dom": 4,
    "question": "A Bluetooth device uses Just Works pairing in a sensitive area. Which concern remains?",
    "options": [
      "Lack of protection against active MITM during pairing",
      "Guaranteed device identity",
      "No radio communication",
      "No possible encryption"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Just Works pairing provides no protection against active man-in-the-middle attacks because it does not authenticate the peer in a way that resists such attacks; encryption can still be used.\nB. Incorrect: Just Works does not guarantee the identity of the intended peer.\nC. Incorrect: Bluetooth still uses radio communication with this pairing method.\nD. Incorrect: Just Works can support encryption; encryption and authenticated pairing are separate properties.",
    "short_explanation_en": "Just Works pairing provides no protection against active man-in-the-middle attacks because it does not authenticate the peer in a way that resists such attacks; encryption can still be used.",
    "question_th": "อุปกรณ์ Bluetooth ใช้การจับคู่แบบ Just Works ในพื้นที่ที่มีความอ่อนไหวด้านความปลอดภัย ยังมีข้อกังวลใด?",
    "options_th": [
      "ไม่มีการป้องกันการโจมตีคนกลางแบบแอ็กทีฟ (MITM) ระหว่างจับคู่",
      "รับประกันอัตลักษณ์ของอุปกรณ์",
      "ไม่มีการสื่อสารด้วยคลื่นวิทยุ",
      "ไม่สามารถเข้ารหัสได้เลย"
    ],
    "explanation_th": "A. ถูก — Just Works ไม่ให้การป้องกัน MITM แบบแอ็กทีฟ เพราะไม่มีการยืนยันคู่สื่อสารที่รองรับการป้องกันประเภทนี้ แม้การเชื่อมต่ออาจเข้ารหัสได้\nB. ผิด — Just Works ไม่รับประกันว่าอุปกรณ์ที่จับคู่เป็นคู่สื่อสารที่ผู้ใช้ตั้งใจเลือก\nC. ผิด — Bluetooth ยังสื่อสารด้วยคลื่นวิทยุ ไม่ว่าจับคู่ด้วยวิธีนี้หรือวิธีอื่น\nD. ผิด — Just Works รองรับการเข้ารหัสได้ การเข้ารหัสกับการยืนยันคู่สื่อสารเป็นคุณสมบัติคนละด้าน",
    "explanation_detail": {
      "correct": {
        "en": "Just Works pairing provides no protection against active man-in-the-middle attacks because it does not authenticate the peer in a way that resists such attacks; encryption can still be used.",
        "th": "Just Works ไม่ให้การป้องกัน MITM แบบแอ็กทีฟ เพราะไม่มีการยืนยันคู่สื่อสารที่รองรับการป้องกันประเภทนี้ แม้การเชื่อมต่ออาจเข้ารหัสได้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Just Works does not guarantee the identity of the intended peer.",
          "text_th": "Just Works ไม่รับประกันว่าอุปกรณ์ที่จับคู่เป็นคู่สื่อสารที่ผู้ใช้ตั้งใจเลือก"
        },
        {
          "letter": "C",
          "text_en": "Bluetooth still uses radio communication with this pairing method.",
          "text_th": "Bluetooth ยังสื่อสารด้วยคลื่นวิทยุ ไม่ว่าจับคู่ด้วยวิธีนี้หรือวิธีอื่น"
        },
        {
          "letter": "D",
          "text_en": "Just Works can support encryption; encryption and authenticated pairing are separate properties.",
          "text_th": "Just Works รองรับการเข้ารหัสได้ การเข้ารหัสกับการยืนยันคู่สื่อสารเป็นคุณสมบัติคนละด้าน"
        }
      ],
      "exam_tip": {
        "en": "Encrypted Bluetooth traffic does not by itself prove authenticated, MITM-resistant pairing.",
        "th": "ทราฟฟิก Bluetooth ที่เข้ารหัสไม่ได้พิสูจน์ว่าการจับคู่ยืนยันคู่สื่อสารและป้องกัน MITM ได้"
      }
    }
  },
  {
    "id": 679,
    "dom": 4,
    "question": "A procurement report says an access point is secure because it supports a recent Wi-Fi generation, hides its network name, and allows a list of MAC addresses. Which additional evidence is MOST relevant to evaluating protection of the wireless connection?",
    "options": [
      "The advertised maximum data rate",
      "The number of client entries in the MAC allowlist",
      "A successful connectivity test from an approved client to its gateway",
      "The supported authentication/encryption mode actually configured and the maintained firmware"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Wireless protection depends on actual security configuration and implementation maintenance. Generation, SSID visibility and MAC restrictions do not substitute for those controls. Option A is incorrect: A nominal throughput capability does not establish authentication or encryption settings. Option B is incorrect: The size of an allowlist does not overcome the limits of using observable/copyable MAC identifiers. Option C is incorrect: Connectivity demonstrates a working path but does not establish which authentication/encryption mode protects it or whether the implementation is maintained.",
    "short_explanation_en": "Wi-Fi generation and network-name hiding do not establish the configured authentication and encryption.",
    "question_th": "รายงานจัดซื้อระบุว่า Access Point ปลอดภัยเพราะรองรับ Wi-Fi รุ่นใหม่ ซ่อนชื่อเครือข่าย และอนุญาตตามรายชื่อ MAC Address หลักฐานเพิ่มเติมใดเกี่ยวข้องที่สุดกับการประเมินการป้องกันการเชื่อมต่อไร้สาย?",
    "options_th": [
      "อัตรารับส่งข้อมูลสูงสุดที่โฆษณา",
      "จำนวน Client ในรายชื่อ MAC ที่อนุญาต",
      "ผลทดสอบเชื่อมต่อจาก Client ที่อนุมัติไปยัง Gateway ได้สำเร็จ",
      "โหมดการยืนยันตัวตน/เข้ารหัสที่ใช้จริงและรองรับ พร้อม Firmware ที่ดูแลอัปเดต"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การป้องกันไร้สายขึ้นกับการตั้งค่าความปลอดภัยจริงและการดูแลซอฟต์แวร์ รุ่น Wi-Fi การมองเห็น SSID และการกรอง MAC ไม่ทดแทนมาตรการเหล่านี้\n- ข้อ A ไม่ถูกต้อง: ความสามารถรับส่งตามที่ระบุไม่ได้ยืนยันการตั้งค่ายืนยันตัวตนหรือการเข้ารหัส\n- ข้อ B ไม่ถูกต้อง: ขนาดรายชื่อที่อนุญาตไม่ได้แก้ข้อจำกัดของ MAC ซึ่งสังเกตและคัดลอกได้\n- ข้อ C ไม่ถูกต้อง: การเชื่อมต่อสำเร็จแสดงว่าเส้นทางทำงาน แต่ไม่ยืนยันโหมดยืนยันตัวตน/เข้ารหัสที่ป้องกันเส้นทางหรือการดูแลซอฟต์แวร์",
    "explanation_detail": {
      "correct": {
        "en": "Wireless protection depends on actual security configuration and implementation maintenance. Generation, SSID visibility and MAC restrictions do not substitute for those controls.",
        "th": "การป้องกันไร้สายขึ้นกับการตั้งค่าความปลอดภัยจริงและการดูแลซอฟต์แวร์ รุ่น Wi-Fi การมองเห็น SSID และการกรอง MAC ไม่ทดแทนมาตรการเหล่านี้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A nominal throughput capability does not establish authentication or encryption settings.",
          "text_th": "ความสามารถรับส่งตามที่ระบุไม่ได้ยืนยันการตั้งค่ายืนยันตัวตนหรือการเข้ารหัส"
        },
        {
          "letter": "B",
          "text_en": "The size of an allowlist does not overcome the limits of using observable/copyable MAC identifiers.",
          "text_th": "ขนาดรายชื่อที่อนุญาตไม่ได้แก้ข้อจำกัดของ MAC ซึ่งสังเกตและคัดลอกได้"
        },
        {
          "letter": "C",
          "text_en": "Connectivity demonstrates a working path but does not establish which authentication/encryption mode protects it or whether the implementation is maintained.",
          "text_th": "การเชื่อมต่อสำเร็จแสดงว่าเส้นทางทำงาน แต่ไม่ยืนยันโหมดยืนยันตัวตน/เข้ารหัสที่ป้องกันเส้นทางหรือการดูแลซอฟต์แวร์"
        }
      ]
    }
  },
  {
    "id": 1166,
    "dom": 4,
    "question": "Two redundant servers use the same power supply. Which response or conclusion BEST fits this situation?",
    "options": [
      "Provide independent power paths",
      "Change hostname",
      "Add another server on same supply",
      "Increase disk space"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct: Independent power paths reduce the common power failure dependency between redundant servers.\nB. Incorrect: A hostname change does not change the power dependency.\nC. Incorrect: Another server on the same supply remains exposed to the same failure.\nD. Incorrect: Disk capacity does not provide independent power.",
    "short_explanation_en": "Independent power paths reduce the common power failure dependency between redundant servers.",
    "question_th": "เซิร์ฟเวอร์สองเครื่องที่ทำงานสำรองกันใช้แหล่งจ่ายไฟเดียวกัน ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "จัดให้มีเส้นทางจ่ายไฟที่เป็นอิสระต่อกัน",
      "เปลี่ยนชื่อโฮสต์",
      "เพิ่มเซิร์ฟเวอร์อีกเครื่องบนแหล่งจ่ายไฟเดิม",
      "เพิ่มพื้นที่ดิสก์"
    ],
    "explanation_th": "A. ถูก — เส้นทางจ่ายไฟที่เป็นอิสระช่วยลดการพึ่งพาจุดร่วมซึ่งอาจทำให้เซิร์ฟเวอร์ทั้งสองหยุดพร้อมกัน\nB. ผิด — การเปลี่ยนชื่อไม่ได้เปลี่ยนการพึ่งพาแหล่งจ่ายไฟ\nC. ผิด — เครื่องใหม่บนแหล่งจ่ายเดิมยังเสี่ยงต่อเหตุขัดข้องเดียวกัน\nD. ผิด — พื้นที่ดิสก์ที่เพิ่มขึ้นไม่ได้ทำให้มีไฟจากแหล่งอิสระ",
    "explanation_detail": {
      "correct": {
        "en": "Independent power paths reduce the common power failure dependency between redundant servers.",
        "th": "เส้นทางจ่ายไฟที่เป็นอิสระช่วยลดการพึ่งพาจุดร่วมซึ่งอาจทำให้เซิร์ฟเวอร์ทั้งสองหยุดพร้อมกัน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "A hostname change does not change the power dependency.",
          "text_th": "การเปลี่ยนชื่อไม่ได้เปลี่ยนการพึ่งพาแหล่งจ่ายไฟ"
        },
        {
          "letter": "C",
          "text_en": "Another server on the same supply remains exposed to the same failure.",
          "text_th": "เครื่องใหม่บนแหล่งจ่ายเดิมยังเสี่ยงต่อเหตุขัดข้องเดียวกัน"
        },
        {
          "letter": "D",
          "text_en": "Disk capacity does not provide independent power.",
          "text_th": "พื้นที่ดิสก์ที่เพิ่มขึ้นไม่ได้ทำให้มีไฟจากแหล่งอิสระ"
        }
      ],
      "exam_tip": {
        "en": "Redundancy requires checking shared dependencies, including upstream power paths.",
        "th": "การทำระบบสำรองต้องตรวจจุดพึ่งพาร่วมด้วย รวมถึงเส้นทางจ่ายไฟต้นทาง"
      }
    }
  },
  {
    "id": 1208,
    "dom": 4,
    "question": "A dual-stack server blocks unwanted IPv4 traffic but accepts the same traffic over IPv6. What should be done?",
    "options": [
      "Add IPv4 NAT",
      "Increase IPv4 logging",
      "Change DNS TTL",
      "Apply and test equivalent IPv6 rules"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — IPv4 NAT does not enforce IPv6 policy.; B. Incorrect — More IPv4 logging does not block the unwanted IPv6 traffic.; C. Incorrect — DNS TTL does not control network access.; D. Correct — Apply and test equivalent restrictions for IPv6 to close the dual-stack policy gap.",
    "short_explanation_en": "Apply and test equivalent restrictions for IPv6 to close the dual-stack policy gap.",
    "question_th": "เซิร์ฟเวอร์ที่รองรับทั้ง IPv4 และ IPv6 บล็อกทราฟฟิก IPv4 ที่ไม่ต้องการ แต่กลับยอมรับทราฟฟิกแบบเดียวกันผ่าน IPv6 ควรทำอย่างไร?",
    "options_th": [
      "เพิ่ม NAT สำหรับ IPv4",
      "เพิ่มการบันทึกล็อก IPv4",
      "เปลี่ยนค่า TTL ของ DNS",
      "ใช้และทดสอบกฎ IPv6 ที่บังคับข้อจำกัดเทียบเท่ากัน"
    ],
    "explanation_th": "A. ผิด — NAT สำหรับ IPv4 ไม่ได้บังคับใช้นโยบาย IPv6; B. ผิด — การเก็บล็อก IPv4 เพิ่มขึ้นไม่ได้บล็อกทราฟฟิก IPv6 ที่ไม่ต้องการ; C. ผิด — ค่า TTL ของ DNS ไม่ได้ควบคุมสิทธิ์เข้าถึงเครือข่าย; D. ถูก — ควรใช้และทดสอบข้อจำกัดที่เทียบเท่ากันสำหรับ IPv6 เพื่อปิดช่องว่างของนโยบายในระบบที่รองรับสองโปรโตคอล",
    "explanation_detail": {
      "correct": {
        "en": "Apply and test equivalent restrictions for IPv6 to close the dual-stack policy gap.",
        "th": "ควรใช้และทดสอบข้อจำกัดที่เทียบเท่ากันสำหรับ IPv6 เพื่อปิดช่องว่างของนโยบายในระบบที่รองรับสองโปรโตคอล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "IPv4 NAT does not enforce IPv6 policy.",
          "text_th": "NAT สำหรับ IPv4 ไม่ได้บังคับใช้นโยบาย IPv6"
        },
        {
          "letter": "B",
          "text_en": "More IPv4 logging does not block the unwanted IPv6 traffic.",
          "text_th": "การเก็บล็อก IPv4 เพิ่มขึ้นไม่ได้บล็อกทราฟฟิก IPv6 ที่ไม่ต้องการ"
        },
        {
          "letter": "C",
          "text_en": "DNS TTL does not control network access.",
          "text_th": "ค่า TTL ของ DNS ไม่ได้ควบคุมสิทธิ์เข้าถึงเครือข่าย"
        }
      ],
      "exam_tip": {
        "en": "Apply equivalent security outcomes to every enabled IP protocol, adapting rules to protocol differences.",
        "th": "บังคับผลลัพธ์ด้านความปลอดภัยให้เทียบเท่ากันในทุกโปรโตคอล IP ที่เปิดใช้ โดยปรับกฎให้เหมาะกับแต่ละโปรโตคอล"
      }
    }
  },
  {
    "id": 1138,
    "dom": 4,
    "question": "New IPv4 clients receive an incorrect gateway automatically after joining a network. What should the team review?",
    "options": [
      "Review NTP stratum",
      "Review DHCP options",
      "Review Syslog severity",
      "Review TLS cipher"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: NTP stratum describes time-source hierarchy, not gateway assignment.\nB. Correct: IPv4 DHCP options distribute network settings; router option 3 supplies the gateway list, so check the supplied values.\nC. Incorrect: Syslog severity classifies event messages, not client network configuration.\nD. Incorrect: TLS ciphers protect sessions rather than distribute gateway settings.",
    "short_explanation_en": "IPv4 DHCP options distribute network settings; router option 3 supplies the gateway list, so check the supplied values.",
    "question_th": "ไคลเอนต์ IPv4 ที่เพิ่งเชื่อมต่อเครือข่ายได้รับค่าเกตเวย์ที่ผิดโดยอัตโนมัติ ควรตรวจสอบข้อใดจึงเหมาะสมที่สุด?",
    "options_th": [
      "ตรวจลำดับชั้นแหล่งเวลา NTP (stratum)",
      "ตรวจตัวเลือก DHCP",
      "ตรวจระดับความรุนแรงของข้อความ Syslog",
      "ตรวจชุดรหัสลับ TLS"
    ],
    "explanation_th": "A. ผิด — NTP stratum แสดงลำดับชั้นของแหล่งเวลา ไม่ได้กำหนดเกตเวย์ให้ไคลเอนต์\nB. ถูก — ตัวเลือก DHCP แจกค่าตั้งเครือข่าย IPv4 รวมถึงรายการเราเตอร์ใน option 3 จึงควรตรวจค่าที่เซิร์ฟเวอร์ส่งให้ไคลเอนต์\nC. ผิด — ระดับความรุนแรงของ Syslog ใช้จัดประเภทข้อความเหตุการณ์ ไม่ได้กำหนดค่าตั้งเครือข่ายของไคลเอนต์\nD. ผิด — ชุดรหัสลับ TLS ใช้ปกป้องเซสชัน ไม่ได้แจกค่าเกตเวย์",
    "explanation_detail": {
      "correct": {
        "en": "IPv4 DHCP options distribute network settings; router option 3 supplies the gateway list, so check the supplied values.",
        "th": "ตัวเลือก DHCP แจกค่าตั้งเครือข่าย IPv4 รวมถึงรายการเราเตอร์ใน option 3 จึงควรตรวจค่าที่เซิร์ฟเวอร์ส่งให้ไคลเอนต์"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NTP stratum describes time-source hierarchy, not gateway assignment.",
          "text_th": "NTP stratum แสดงลำดับชั้นของแหล่งเวลา ไม่ได้กำหนดเกตเวย์ให้ไคลเอนต์"
        },
        {
          "letter": "C",
          "text_en": "Syslog severity classifies event messages, not client network configuration.",
          "text_th": "ระดับความรุนแรงของ Syslog ใช้จัดประเภทข้อความเหตุการณ์ ไม่ได้กำหนดค่าตั้งเครือข่ายของไคลเอนต์"
        },
        {
          "letter": "D",
          "text_en": "TLS ciphers protect sessions rather than distribute gateway settings.",
          "text_th": "ชุดรหัสลับ TLS ใช้ปกป้องเซสชัน ไม่ได้แจกค่าเกตเวย์"
        }
      ],
      "exam_tip": {
        "en": "For IPv4 DHCP, inspect router option 3 when automatically assigned gateways are wrong.",
        "th": "หากเกตเวย์ที่แจกอัตโนมัติให้ IPv4 ผิด ให้ตรวจ router option 3 ของ DHCP"
      }
    }
  },
  {
    "id": 1197,
    "dom": 4,
    "question": "An office upgrades to Wi-Fi 6 but retains weak shared credentials. Which response or conclusion BEST fits this situation?",
    "options": [
      "Increase channel width",
      "Assume Wi-Fi 6 fixes access",
      "Improve authentication configuration",
      "Hide SSID only"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — Channel width changes radio performance rather than access authentication.; B. Incorrect — Wi-Fi 6 capability does not automatically correct weak credentials.; C. Correct — Improve the authentication configuration; radio generation alone does not establish secure access.; D. Incorrect — Hiding an SSID does not strengthen weak credentials.",
    "short_explanation_en": "Improve the authentication configuration; radio generation alone does not establish secure access.",
    "question_th": "สำนักงานอัปเกรดเป็น Wi-Fi 6 แต่ยังใช้ข้อมูลรับรองร่วมกันที่อ่อนแอ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "เพิ่มความกว้างช่องสัญญาณ",
      "ถือว่า Wi-Fi 6 แก้ปัญหาการเข้าถึงแล้ว",
      "ปรับปรุงการตั้งค่าการยืนยันตัวตน",
      "ซ่อน SSID เพียงอย่างเดียว"
    ],
    "explanation_th": "A. ผิด — ความกว้างช่องสัญญาณส่งผลต่อสมรรถนะทางวิทยุ ไม่ได้เพิ่มความรัดกุมของการยืนยันตัวตน; B. ผิด — ความสามารถของ Wi-Fi 6 ไม่ได้แก้ข้อมูลรับรองที่อ่อนแอโดยอัตโนมัติ; C. ถูก — ควรปรับปรุงการยืนยันตัวตน รุ่นของเทคโนโลยีวิทยุเพียงอย่างเดียวไม่ได้ทำให้การเข้าถึงปลอดภัย; D. ผิด — การซ่อน SSID ไม่ได้ทำให้ข้อมูลรับรองที่อ่อนแอรัดกุมขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "Improve the authentication configuration; radio generation alone does not establish secure access.",
        "th": "ควรปรับปรุงการยืนยันตัวตน รุ่นของเทคโนโลยีวิทยุเพียงอย่างเดียวไม่ได้ทำให้การเข้าถึงปลอดภัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Channel width changes radio performance rather than access authentication.",
          "text_th": "ความกว้างช่องสัญญาณส่งผลต่อสมรรถนะทางวิทยุ ไม่ได้เพิ่มความรัดกุมของการยืนยันตัวตน"
        },
        {
          "letter": "B",
          "text_en": "Wi-Fi 6 capability does not automatically correct weak credentials.",
          "text_th": "ความสามารถของ Wi-Fi 6 ไม่ได้แก้ข้อมูลรับรองที่อ่อนแอโดยอัตโนมัติ"
        },
        {
          "letter": "D",
          "text_en": "Hiding an SSID does not strengthen weak credentials.",
          "text_th": "การซ่อน SSID ไม่ได้ทำให้ข้อมูลรับรองที่อ่อนแอรัดกุมขึ้น"
        }
      ],
      "exam_tip": {
        "en": "A newer radio standard does not compensate for weak authentication settings.",
        "th": "มาตรฐานวิทยุรุ่นใหม่ไม่ได้ชดเชยการตั้งค่าการยืนยันตัวตนที่อ่อนแอ"
      }
    }
  },
  {
    "id": 672,
    "dom": 4,
    "question": "A dual-stack server denies an external test connection over IPv4 but accepts the same unauthorized service connection over IPv6. The IPv4 firewall rule is correct. Which change BEST addresses the demonstrated gap while retaining approved dual-stack service?",
    "options": [
      "Add another IPv4 deny rule for the same service",
      "Treat IPv6 IPsec capability as evidence that the accepted connection is authorized",
      "Remove the public IPv6 DNS record while leaving the IPv6 service rules unchanged",
      "Apply the approved service restrictions to IPv6 and test allowed and denied paths"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Both enabled address families need effective policy. Correcting and testing the IPv6 rules closes the observed path without removing the required dual-stack service. Option A is incorrect: The working IPv4 restriction does not address the demonstrated IPv6 path. Option B is incorrect: Implementation support does not establish IPsec use or service authorization, and IPv6 does not automatically protect this connection. Option C is incorrect: Removing a DNS record does not enforce the service restriction against a party that knows or discovers the address.",
    "short_explanation_en": "Secure and verify every enabled address-family path; IPv6 support is not automatic protection.",
    "question_th": "เซิร์ฟเวอร์ Dual Stack ปฏิเสธการทดสอบเชื่อมต่อจากภายนอกผ่าน IPv4 แต่ยอมรับการเชื่อมต่อบริการเดียวกันที่ไม่ได้รับอนุญาตผ่าน IPv6 กฎ Firewall ของ IPv4 ถูกต้อง การเปลี่ยนใดแก้ช่องว่างที่พบได้เหมาะสมที่สุดโดยคงบริการ Dual Stack ที่อนุมัติ?",
    "options_th": [
      "เพิ่มกฎปฏิเสธ IPv4 อีกข้อสำหรับบริการเดิม",
      "ใช้ความสามารถ IPsec ของ IPv6 เป็นหลักฐานว่าการเชื่อมต่อนั้นได้รับอนุญาต",
      "ลบระเบียน DNS สาธารณะของ IPv6 โดยคงกฎบริการ IPv6 ไว้เดิม",
      "บังคับข้อจำกัดบริการที่อนุมัติกับ IPv6 และทดสอบทั้งเส้นทางที่อนุญาตและปฏิเสธ"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: ทั้งสอง Address Family ที่เปิดใช้งานต้องมีนโยบายที่มีผลจริง การแก้และทดสอบกฎ IPv6 ปิดช่องทางที่พบโดยไม่ยกเลิกบริการ Dual Stack ที่จำเป็น\n- ข้อ A ไม่ถูกต้อง: ข้อจำกัด IPv4 ทำงานแล้ว แต่ไม่ได้แก้เส้นทาง IPv6 ที่ตรวจพบ\n- ข้อ B ไม่ถูกต้อง: การรองรับไม่ได้ยืนยันการใช้ IPsec หรือสิทธิ์ใช้บริการ และ IPv6 ไม่ได้ป้องกันการเชื่อมต่อนี้โดยอัตโนมัติ\n- ข้อ C ไม่ถูกต้อง: การลบระเบียน DNS ไม่ได้บังคับข้อจำกัดบริการต่อผู้ที่รู้หรือค้นพบที่อยู่แล้ว",
    "explanation_detail": {
      "correct": {
        "en": "Both enabled address families need effective policy. Correcting and testing the IPv6 rules closes the observed path without removing the required dual-stack service.",
        "th": "ทั้งสอง Address Family ที่เปิดใช้งานต้องมีนโยบายที่มีผลจริง การแก้และทดสอบกฎ IPv6 ปิดช่องทางที่พบโดยไม่ยกเลิกบริการ Dual Stack ที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "The working IPv4 restriction does not address the demonstrated IPv6 path.",
          "text_th": "ข้อจำกัด IPv4 ทำงานแล้ว แต่ไม่ได้แก้เส้นทาง IPv6 ที่ตรวจพบ"
        },
        {
          "letter": "B",
          "text_en": "Implementation support does not establish IPsec use or service authorization, and IPv6 does not automatically protect this connection.",
          "text_th": "การรองรับไม่ได้ยืนยันการใช้ IPsec หรือสิทธิ์ใช้บริการ และ IPv6 ไม่ได้ป้องกันการเชื่อมต่อนี้โดยอัตโนมัติ"
        },
        {
          "letter": "C",
          "text_en": "Removing a DNS record does not enforce the service restriction against a party that knows or discovers the address.",
          "text_th": "การลบระเบียน DNS ไม่ได้บังคับข้อจำกัดบริการต่อผู้ที่รู้หรือค้นพบที่อยู่แล้ว"
        }
      ]
    }
  },
  {
    "id": 1263,
    "dom": 4,
    "question": "A cloud service agreement lists provider and customer security tasks. A new feature changes which settings the customer can control. What should the team do before launch?",
    "question_th": "ข้อตกลงบริการคลาวด์ระบุงานความปลอดภัยของผู้ให้บริการและลูกค้าไว้ ฟีเจอร์ใหม่เปลี่ยนว่าการตั้งค่าใดอยู่ในอำนาจควบคุมของลูกค้า ทีมควรทำสิ่งใดก่อนเปิดใช้งาน?",
    "options": [
      "Assign physical data center security to the customer",
      "Reuse the old responsibility list without review",
      "Assign every security task to the provider",
      "Review the responsibility boundary and assign control owners"
    ],
    "options_th": [
      "กำหนดให้ลูกค้าดูแลความปลอดภัยกายภาพของศูนย์ข้อมูล",
      "นำรายการความรับผิดชอบเดิมมาใช้โดยไม่ทบทวน",
      "กำหนดให้งานความปลอดภัยทุกอย่างเป็นหน้าที่ผู้ให้บริการ",
      "ทบทวนขอบเขตความรับผิดชอบและกำหนดผู้รับผิดชอบแต่ละการควบคุม"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: Physical data-center security normally remains with the cloud provider. Moving it to the customer does not address the actual application or service settings changed by the feature.\nB. Incorrect: The old list may no longer match who can configure and operate the changed controls. Reusing it without review risks unowned or duplicated tasks.\nC. Incorrect: Cloud security is shared according to the service and agreement. Assigning everything to the provider ignores customer-controlled settings, identities and data obligations.\nD. Correct: Reassess the actual provider/customer boundary for the new feature, document ownership for each affected control and verify that owners can perform it before launch. This prevents responsibility gaps.",
    "short_explanation_en": "Reassess the actual provider/customer boundary for the new feature, document ownership for each affected control and verify that owners can perform it before launch. This prevents responsibility gaps.",
    "explanation_th": "A. ผิด: ความปลอดภัยกายภาพศูนย์ข้อมูลโดยปกติยังเป็นหน้าที่ผู้ให้บริการคลาวด์ การย้ายหน้าที่นี้ให้ลูกค้าไม่ได้แก้การตั้งค่าแอปพลิเคชันหรือบริการที่ฟีเจอร์เปลี่ยนจริง\nB. ผิด: รายการเดิมอาจไม่ตรงกับผู้ที่ตั้งค่าและดำเนินการควบคุมที่เปลี่ยนแล้ว การใช้ต่อโดยไม่ทบทวนเสี่ยงทำให้งานไม่มีผู้รับผิดชอบหรือมีหน้าที่ซ้ำซ้อน\nC. ผิด: ความปลอดภัยคลาวด์แบ่งหน้าที่ตามบริการและข้อตกลง การโยนทั้งหมดให้ผู้ให้บริการละเลยการตั้งค่าที่ลูกค้าควบคุมและหน้าที่ด้านตัวตนกับข้อมูล\nD. ถูก: ประเมินขอบเขตหน้าที่ผู้ให้บริการกับลูกค้าที่เกิดขึ้นจริงสำหรับฟีเจอร์ใหม่ บันทึกผู้รับผิดชอบการควบคุมที่กระทบแต่ละข้อ และตรวจว่าทำหน้าที่ได้ก่อนเปิดใช้ เพื่อป้องกันช่องว่างความรับผิดชอบ",
    "explanation_detail": {
      "correct": {
        "en": "Reassess the actual provider/customer boundary for the new feature, document ownership for each affected control and verify that owners can perform it before launch. This prevents responsibility gaps.",
        "th": "ประเมินขอบเขตหน้าที่ผู้ให้บริการกับลูกค้าที่เกิดขึ้นจริงสำหรับฟีเจอร์ใหม่ บันทึกผู้รับผิดชอบการควบคุมที่กระทบแต่ละข้อ และตรวจว่าทำหน้าที่ได้ก่อนเปิดใช้ เพื่อป้องกันช่องว่างความรับผิดชอบ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Physical data-center security normally remains with the cloud provider. Moving it to the customer does not address the actual application or service settings changed by the feature.",
          "text_th": "ความปลอดภัยกายภาพศูนย์ข้อมูลโดยปกติยังเป็นหน้าที่ผู้ให้บริการคลาวด์ การย้ายหน้าที่นี้ให้ลูกค้าไม่ได้แก้การตั้งค่าแอปพลิเคชันหรือบริการที่ฟีเจอร์เปลี่ยนจริง"
        },
        {
          "letter": "B",
          "text_en": "The old list may no longer match who can configure and operate the changed controls. Reusing it without review risks unowned or duplicated tasks.",
          "text_th": "รายการเดิมอาจไม่ตรงกับผู้ที่ตั้งค่าและดำเนินการควบคุมที่เปลี่ยนแล้ว การใช้ต่อโดยไม่ทบทวนเสี่ยงทำให้งานไม่มีผู้รับผิดชอบหรือมีหน้าที่ซ้ำซ้อน"
        },
        {
          "letter": "C",
          "text_en": "Cloud security is shared according to the service and agreement. Assigning everything to the provider ignores customer-controlled settings, identities and data obligations.",
          "text_th": "ความปลอดภัยคลาวด์แบ่งหน้าที่ตามบริการและข้อตกลง การโยนทั้งหมดให้ผู้ให้บริการละเลยการตั้งค่าที่ลูกค้าควบคุมและหน้าที่ด้านตัวตนกับข้อมูล"
        }
      ],
      "exam_tip": {
        "en": "Responsibility follows the service, contract and actual control capability; reassess it when features or service models change.",
        "th": "ความรับผิดชอบขึ้นกับบริการ ข้อตกลง และอำนาจควบคุมที่มีจริง จึงต้องประเมินใหม่เมื่อฟีเจอร์หรือรูปแบบบริการเปลี่ยน"
      }
    }
  },
  {
    "id": 1196,
    "dom": 4,
    "question": "A new service is not listed in an approved default-deny policy. Which response or conclusion BEST fits this situation?",
    "options": [
      "Review need and approve narrow rule",
      "Permit temporarily without review",
      "Remove default deny",
      "Allow entire subnet"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — Review the business need and approve only a narrowly scoped exception to default deny.; B. Incorrect — Unreviewed temporary permission bypasses the approval requirement.; C. Incorrect — Removing default deny unnecessarily broadens access.; D. Incorrect — Allowing an entire subnet is broader than a specific service requirement.",
    "short_explanation_en": "Review the business need and approve only a narrowly scoped exception to default deny.",
    "question_th": "บริการใหม่ยังไม่อยู่ในนโยบายปฏิเสธโดยปริยายที่ได้รับอนุมัติ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ทบทวนความจำเป็นและอนุมัติกฎที่จำกัดขอบเขต",
      "อนุญาตชั่วคราวโดยไม่ทบทวน",
      "ยกเลิกการปฏิเสธโดยปริยาย",
      "อนุญาตทั้งซับเน็ต"
    ],
    "explanation_th": "A. ถูก — ควรทบทวนความจำเป็นทางธุรกิจและอนุมัติเฉพาะข้อยกเว้นที่จำกัดขอบเขตตามความจำเป็น; B. ผิด — การอนุญาตชั่วคราวโดยไม่ทบทวนข้ามกระบวนการอนุมัติ; C. ผิด — การยกเลิกการปฏิเสธโดยปริยายเปิดการเข้าถึงกว้างเกินจำเป็น; D. ผิด — การอนุญาตทั้งซับเน็ตกว้างกว่าความจำเป็นของบริการเฉพาะ",
    "explanation_detail": {
      "correct": {
        "en": "Review the business need and approve only a narrowly scoped exception to default deny.",
        "th": "ควรทบทวนความจำเป็นทางธุรกิจและอนุมัติเฉพาะข้อยกเว้นที่จำกัดขอบเขตตามความจำเป็น"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Unreviewed temporary permission bypasses the approval requirement.",
          "text_th": "การอนุญาตชั่วคราวโดยไม่ทบทวนข้ามกระบวนการอนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "Removing default deny unnecessarily broadens access.",
          "text_th": "การยกเลิกการปฏิเสธโดยปริยายเปิดการเข้าถึงกว้างเกินจำเป็น"
        },
        {
          "letter": "D",
          "text_en": "Allowing an entire subnet is broader than a specific service requirement.",
          "text_th": "การอนุญาตทั้งซับเน็ตกว้างกว่าความจำเป็นของบริการเฉพาะ"
        }
      ],
      "exam_tip": {
        "en": "Keep default deny and allow only reviewed, necessary flows.",
        "th": "คงการปฏิเสธโดยปริยายและอนุญาตเฉพาะการสื่อสารที่ผ่านการทบทวนและจำเป็น"
      }
    }
  },
  {
    "id": 1219,
    "dom": 4,
    "question": "A developer wants to deploy code without managing the runtime platform. Which response or conclusion BEST fits this situation?",
    "options": [
      "PaaS",
      "IaaS with unmanaged VM",
      "SaaS email",
      "Private cloud alone"
    ],
    "correct_idx": 0,
    "explanation": "A. Correct — PaaS provides a managed runtime platform on which the customer deploys code.; B. Incorrect — An unmanaged IaaS VM leaves runtime and OS administration to the customer.; C. Incorrect — SaaS email is a ready-to-use application rather than a platform for deploying the developer's code.; D. Incorrect — Private cloud describes deployment scope rather than managed runtime capabilities.",
    "short_explanation_en": "PaaS provides a managed runtime platform on which the customer deploys code.",
    "question_th": "นักพัฒนาต้องการนำโค้ดขึ้นใช้งานโดยไม่ต้องดูแลแพลตฟอร์มรันไทม์เอง ข้อใดเหมาะสมที่สุด?",
    "options_th": [
      "PaaS",
      "IaaS ที่ใช้ VM แบบไม่มีผู้ดูแลให้",
      "บริการอีเมลแบบ SaaS",
      "การเป็น Private cloud เพียงอย่างเดียว"
    ],
    "explanation_th": "A. ถูก — PaaS จัดเตรียมแพลตฟอร์มรันไทม์ที่มีผู้ให้บริการดูแล เพื่อให้ลูกค้านำโค้ดขึ้นใช้งาน; B. ผิด — VM แบบไม่มีผู้ดูแลให้ใน IaaS ยังคงให้ลูกค้าดูแลระบบปฏิบัติการและรันไทม์เอง; C. ผิด — อีเมล SaaS เป็นแอปพลิเคชันพร้อมใช้ ไม่ใช่แพลตฟอร์มสำหรับนำโค้ดของนักพัฒนาขึ้นใช้งาน; D. ผิด — Private cloud ระบุขอบเขตผู้ใช้โครงสร้างคลาวด์ ไม่ได้ยืนยันว่ามีบริการดูแลรันไทม์ให้",
    "explanation_detail": {
      "correct": {
        "en": "PaaS provides a managed runtime platform on which the customer deploys code.",
        "th": "PaaS จัดเตรียมแพลตฟอร์มรันไทม์ที่มีผู้ให้บริการดูแล เพื่อให้ลูกค้านำโค้ดขึ้นใช้งาน"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "An unmanaged IaaS VM leaves runtime and OS administration to the customer.",
          "text_th": "VM แบบไม่มีผู้ดูแลให้ใน IaaS ยังคงให้ลูกค้าดูแลระบบปฏิบัติการและรันไทม์เอง"
        },
        {
          "letter": "C",
          "text_en": "SaaS email is a ready-to-use application rather than a platform for deploying the developer's code.",
          "text_th": "อีเมล SaaS เป็นแอปพลิเคชันพร้อมใช้ ไม่ใช่แพลตฟอร์มสำหรับนำโค้ดของนักพัฒนาขึ้นใช้งาน"
        },
        {
          "letter": "D",
          "text_en": "Private cloud describes deployment scope rather than managed runtime capabilities.",
          "text_th": "Private cloud ระบุขอบเขตผู้ใช้โครงสร้างคลาวด์ ไม่ได้ยืนยันว่ามีบริการดูแลรันไทม์ให้"
        }
      ],
      "exam_tip": {
        "en": "PaaS supplies the managed application platform; the customer still maintains deployed code.",
        "th": "PaaS ให้แพลตฟอร์มแอปพลิเคชันที่มีผู้ดูแล ส่วนลูกค้ายังดูแลโค้ดที่นำขึ้นใช้งาน"
      }
    }
  },
  {
    "id": 1076,
    "dom": 4,
    "question": "A small office uses private IPv4 addresses and PAT to share one public address. Policy must also restrict which external services users may contact. Which assessment correctly separates these needs?",
    "options": [
      "PAT automatically enforces the organization's approved-service list",
      "Private addressing proves outbound destinations are authorized",
      "PAT supplies address/port translation; access-control rules must enforce the service restrictions",
      "Adding more translated public addresses creates the required service policy"
    ],
    "correct_idx": 2,
    "explanation": "Translation and authorization are different functions, even when one device implements both. The stated policy needs explicit enforcement.\n\nA: Address translation does not know the organization's unstated approved-service policy.\nB: An address range does not establish which services a user is permitted to contact.\nD: Changing translation capacity does not define or enforce service authorization.",
    "short_explanation_en": "Translation and authorization are different functions, even when one device implements both. The stated policy needs explicit enforcement.",
    "question_th": "สำนักงานเล็กใช้ที่อยู่ IPv4 ส่วนตัวและ PAT เพื่อใช้ที่อยู่สาธารณะหนึ่งหมายเลขร่วมกัน นโยบายยังต้องจำกัดบริการภายนอกที่ผู้ใช้ติดต่อได้ ข้อใดแยกความต้องการทั้งสองได้ถูกต้อง?",
    "options_th": [
      "PAT บังคับรายการบริการที่องค์กรอนุมัติโดยอัตโนมัติ",
      "การใช้ที่อยู่ส่วนตัวยืนยันว่าปลายทางขาออกได้รับอนุญาต",
      "PAT แปลงที่อยู่และพอร์ต ส่วนกฎควบคุมสิทธิ์ต้องบังคับข้อจำกัดบริการ",
      "เพิ่มที่อยู่สาธารณะสำหรับแปลงแล้วจะสร้างนโยบายบริการที่ต้องการ"
    ],
    "explanation_th": "การแปลงที่อยู่และการอนุญาตเป็นคนละหน้าที่ แม้อุปกรณ์เดียวทำทั้งสองได้ นโยบายที่ระบุต้องมีกฎบังคับชัดเจน\n\nA: การแปลงที่อยู่ไม่ได้รู้รายการบริการที่อนุมัติขององค์กรซึ่งยังไม่ได้กำหนดให้กลไก\nB: ช่วงที่อยู่ไม่ได้ยืนยันว่าผู้ใช้ได้รับสิทธิ์ติดต่อบริการใด\nD: การเพิ่มขนาดการแปลงไม่ได้กำหนดหรือบังคับสิทธิ์ใช้บริการ",
    "explanation_detail": {
      "correct": {
        "en": "Translation and authorization are different functions, even when one device implements both. The stated policy needs explicit enforcement.",
        "th": "การแปลงที่อยู่และการอนุญาตเป็นคนละหน้าที่ แม้อุปกรณ์เดียวทำทั้งสองได้ นโยบายที่ระบุต้องมีกฎบังคับชัดเจน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Address translation does not know the organization's unstated approved-service policy.",
          "text_th": "การแปลงที่อยู่ไม่ได้รู้รายการบริการที่อนุมัติขององค์กรซึ่งยังไม่ได้กำหนดให้กลไก"
        },
        {
          "letter": "B",
          "text_en": "An address range does not establish which services a user is permitted to contact.",
          "text_th": "ช่วงที่อยู่ไม่ได้ยืนยันว่าผู้ใช้ได้รับสิทธิ์ติดต่อบริการใด"
        },
        {
          "letter": "D",
          "text_en": "Changing translation capacity does not define or enforce service authorization.",
          "text_th": "การเพิ่มขนาดการแปลงไม่ได้กำหนดหรือบังคับสิทธิ์ใช้บริการ"
        }
      ]
    }
  },
  {
    "id": 1230,
    "dom": 4,
    "question": "A cloud AI workload uses encrypted storage but every developer can read sensitive training data. What should change?",
    "options": [
      "Increase encryption key length only",
      "Review provider uptime only",
      "Restrict dataset access by role",
      "Add compute capacity"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Longer encryption keys do not remove permissions from users whom the storage service already allows to read decrypted data.\nB. Incorrect: Provider uptime concerns availability, whereas the problem is that too many identities can access sensitive data.\nC. Correct: Role-based least privilege limits dataset reads to people whose work requires them. Storage encryption protects stored data but does not replace authorization for legitimate service access.\nD. Incorrect: More compute capacity may improve processing performance; it leaves the excessive dataset read permissions unchanged.",
    "short_explanation_en": "Role-based least privilege limits dataset reads to people whose work requires them. Storage encryption protects stored data but does not replace authorization for legitimate service access.",
    "question_th": "งาน AI บนคลาวด์ใช้พื้นที่จัดเก็บที่เข้ารหัสแล้ว แต่นักพัฒนาทุกคนยังอ่านข้อมูลฝึกสอนที่มีความอ่อนไหวได้ ควรปรับปรุงสิ่งใด?",
    "options_th": [
      "เพิ่มความยาวกุญแจเข้ารหัสเพียงอย่างเดียว",
      "ทบทวนเฉพาะเวลาที่ผู้ให้บริการพร้อมใช้งาน",
      "จำกัดสิทธิ์เข้าถึงชุดข้อมูลตามบทบาทหน้าที่",
      "เพิ่มทรัพยากรประมวลผล"
    ],
    "explanation_th": "A. ผิด: การเพิ่มความยาวกุญแจไม่ได้เพิกถอนสิทธิ์ของผู้ใช้ที่ระบบจัดเก็บอนุญาตให้อ่านข้อมูลหลังถอดรหัสแล้ว\nB. ผิด: เวลาที่ผู้ให้บริการพร้อมใช้งานเกี่ยวกับความพร้อมใช้ของระบบ แต่ปัญหานี้เกิดจากการให้ตัวตนจำนวนมากเกินไปเข้าถึงข้อมูลอ่อนไหว\nC. ถูก: การให้สิทธิ์ตามบทบาทเท่าที่จำเป็นจำกัดการอ่านชุดข้อมูลไว้เฉพาะผู้ที่ต้องใช้ในการทำงาน การเข้ารหัสพื้นที่จัดเก็บปกป้องข้อมูลที่เก็บอยู่ แต่ไม่ทดแทนการอนุญาตสิทธิ์เมื่อเข้าผ่านบริการตามปกติ\nD. ผิด: ทรัพยากรประมวลผลที่มากขึ้นอาจเพิ่มประสิทธิภาพงาน แต่ไม่ได้ลดสิทธิ์อ่านชุดข้อมูลที่ให้กว้างเกินไป",
    "explanation_detail": {
      "correct": {
        "en": "Role-based least privilege limits dataset reads to people whose work requires them. Storage encryption protects stored data but does not replace authorization for legitimate service access.",
        "th": "การให้สิทธิ์ตามบทบาทเท่าที่จำเป็นจำกัดการอ่านชุดข้อมูลไว้เฉพาะผู้ที่ต้องใช้ในการทำงาน การเข้ารหัสพื้นที่จัดเก็บปกป้องข้อมูลที่เก็บอยู่ แต่ไม่ทดแทนการอนุญาตสิทธิ์เมื่อเข้าผ่านบริการตามปกติ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Longer encryption keys do not remove permissions from users whom the storage service already allows to read decrypted data.",
          "text_th": "การเพิ่มความยาวกุญแจไม่ได้เพิกถอนสิทธิ์ของผู้ใช้ที่ระบบจัดเก็บอนุญาตให้อ่านข้อมูลหลังถอดรหัสแล้ว"
        },
        {
          "letter": "B",
          "text_en": "Provider uptime concerns availability, whereas the problem is that too many identities can access sensitive data.",
          "text_th": "เวลาที่ผู้ให้บริการพร้อมใช้งานเกี่ยวกับความพร้อมใช้ของระบบ แต่ปัญหานี้เกิดจากการให้ตัวตนจำนวนมากเกินไปเข้าถึงข้อมูลอ่อนไหว"
        },
        {
          "letter": "D",
          "text_en": "More compute capacity may improve processing performance; it leaves the excessive dataset read permissions unchanged.",
          "text_th": "ทรัพยากรประมวลผลที่มากขึ้นอาจเพิ่มประสิทธิภาพงาน แต่ไม่ได้ลดสิทธิ์อ่านชุดข้อมูลที่ให้กว้างเกินไป"
        }
      ],
      "exam_tip": {
        "en": "Encryption and authorization solve different problems; check who can obtain plaintext through normal service operations.",
        "th": "การเข้ารหัสและการอนุญาตสิทธิ์แก้ปัญหาคนละด้าน ตรวจสอบด้วยว่าใครอ่านข้อมูลที่ถอดรหัสผ่านการใช้งานบริการตามปกติได้"
      }
    }
  },
  {
    "id": 1184,
    "dom": 4,
    "question": "A client expects TLS immediately on connection, but the server waits for an AUTH TLS command. What is the likely issue?",
    "options": [
      "DNS cache issue",
      "NTP drift",
      "Implicit versus explicit FTPS mismatch",
      "SFTP key mismatch"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — DNS caching does not explain disagreement about when TLS begins.; B. Incorrect — Clock drift does not explain this TLS negotiation sequence.; C. Correct — Implicit FTPS starts TLS immediately, whereas explicit FTPS upgrades with AUTH TLS; align client and server modes.; D. Incorrect — SFTP uses SSH rather than the described FTPS negotiation.",
    "short_explanation_en": "Implicit FTPS starts TLS immediately, whereas explicit FTPS upgrades with AUTH TLS; align client and server modes.",
    "question_th": "ไคลเอนต์คาดว่าจะเริ่ม TLS ทันทีที่เชื่อมต่อ แต่เซิร์ฟเวอร์รอคำสั่ง AUTH TLS ปัญหาน่าจะเกิดจากอะไร?",
    "options_th": [
      "ปัญหาแคช DNS",
      "ความคลาดเคลื่อนของเวลา NTP",
      "การตั้งค่า FTPS แบบ implicit และ explicit ไม่ตรงกัน",
      "กุญแจ SFTP ไม่ตรงกัน"
    ],
    "explanation_th": "A. ผิด — แคช DNS ไม่ได้อธิบายว่าทำไมทั้งสองฝ่ายคาดว่าจะเริ่ม TLS คนละจังหวะ; B. ผิด — นาฬิกาคลาดเคลื่อนไม่ได้อธิบายลำดับการเริ่ม TLS ที่ต่างกันนี้; C. ถูก — FTPS แบบ implicit เริ่ม TLS ทันที ส่วนแบบ explicit ขอเปลี่ยนเป็น TLS ด้วย AUTH TLS จึงต้องตั้งโหมดของทั้งสองฝ่ายให้ตรงกัน; D. ผิด — SFTP ใช้ SSH ไม่ใช่การเจรจา FTPS ที่ใช้ AUTH TLS ตามโจทย์",
    "explanation_detail": {
      "correct": {
        "en": "Implicit FTPS starts TLS immediately, whereas explicit FTPS upgrades with AUTH TLS; align client and server modes.",
        "th": "FTPS แบบ implicit เริ่ม TLS ทันที ส่วนแบบ explicit ขอเปลี่ยนเป็น TLS ด้วย AUTH TLS จึงต้องตั้งโหมดของทั้งสองฝ่ายให้ตรงกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "DNS caching does not explain disagreement about when TLS begins.",
          "text_th": "แคช DNS ไม่ได้อธิบายว่าทำไมทั้งสองฝ่ายคาดว่าจะเริ่ม TLS คนละจังหวะ"
        },
        {
          "letter": "B",
          "text_en": "Clock drift does not explain this TLS negotiation sequence.",
          "text_th": "นาฬิกาคลาดเคลื่อนไม่ได้อธิบายลำดับการเริ่ม TLS ที่ต่างกันนี้"
        },
        {
          "letter": "D",
          "text_en": "SFTP uses SSH rather than the described FTPS negotiation.",
          "text_th": "SFTP ใช้ SSH ไม่ใช่การเจรจา FTPS ที่ใช้ AUTH TLS ตามโจทย์"
        }
      ],
      "exam_tip": {
        "en": "Match both the file-transfer protocol and the TLS startup mode.",
        "th": "ตรวจให้ตรงกันทั้งโปรโตคอลถ่ายโอนไฟล์และโหมดเริ่ม TLS"
      }
    }
  },
  {
    "id": 1198,
    "dom": 4,
    "question": "A capture shows correct IP addresses but an incorrect destination MAC on the local link. To which OSI layer does this incorrect address field belong?",
    "options": [
      "Session",
      "Network",
      "Transport",
      "Data Link"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — Session functions do not supply local Ethernet destination addressing.; B. Incorrect — Correct IP addresses do not resolve a wrong local MAC address.; C. Incorrect — Transport port and reliability functions do not select the local frame destination.; D. Correct — MAC addressing and local frame delivery belong to the Data Link layer.",
    "short_explanation_en": "MAC addressing and local frame delivery belong to the Data Link layer.",
    "question_th": "ข้อมูลที่จับได้แสดงที่อยู่ IP ถูกต้อง แต่ MAC ปลายทางบนลิงก์ภายในไม่ถูกต้อง ข้อมูลที่อยู่ MAC ที่ผิดนี้อยู่ในชั้นใดของแบบจำลอง OSI?",
    "options_th": [
      "ชั้นเซสชัน (Session)",
      "ชั้นเครือข่าย (Network)",
      "ชั้นขนส่ง (Transport)",
      "ชั้นเชื่อมโยงข้อมูล (Data Link)"
    ],
    "explanation_th": "A. ผิด — หน้าที่ของชั้นเซสชันไม่ได้กำหนดที่อยู่ปลายทางของเฟรม Ethernet บนลิงก์; B. ผิด — แม้ IP ในชั้นเครือข่ายจะถูกต้อง ก็ไม่ได้ทำให้ MAC ปลายทางบนลิงก์ถูกต้องตามไปด้วย; C. ผิด — พอร์ตและกลไกความเชื่อถือได้ในชั้นขนส่งไม่ได้เลือก MAC ปลายทางของเฟรม; D. ถูก — การใช้ที่อยู่ MAC และการส่งเฟรมบนลิงก์เป็นหน้าที่ของชั้นเชื่อมโยงข้อมูล",
    "explanation_detail": {
      "correct": {
        "en": "MAC addressing and local frame delivery belong to the Data Link layer.",
        "th": "การใช้ที่อยู่ MAC และการส่งเฟรมบนลิงก์เป็นหน้าที่ของชั้นเชื่อมโยงข้อมูล"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Session functions do not supply local Ethernet destination addressing.",
          "text_th": "หน้าที่ของชั้นเซสชันไม่ได้กำหนดที่อยู่ปลายทางของเฟรม Ethernet บนลิงก์"
        },
        {
          "letter": "B",
          "text_en": "Correct IP addresses do not resolve a wrong local MAC address.",
          "text_th": "แม้ IP ในชั้นเครือข่ายจะถูกต้อง ก็ไม่ได้ทำให้ MAC ปลายทางบนลิงก์ถูกต้องตามไปด้วย"
        },
        {
          "letter": "C",
          "text_en": "Transport port and reliability functions do not select the local frame destination.",
          "text_th": "พอร์ตและกลไกความเชื่อถือได้ในชั้นขนส่งไม่ได้เลือก MAC ปลายทางของเฟรม"
        }
      ],
      "exam_tip": {
        "en": "IP identifies network-layer destinations; Ethernet frames use link-layer MAC addresses.",
        "th": "IP ระบุปลายทางในชั้นเครือข่าย ส่วนเฟรม Ethernet ใช้ที่อยู่ MAC ในชั้นเชื่อมโยงข้อมูล"
      }
    }
  },
  {
    "id": 699,
    "dom": 4,
    "question": "A function service manages the underlying servers. Its documented model requires the customer to rebuild and redeploy customer-supplied container images when their bundled libraries need updates. A vulnerable library is found in such an image. Which response BEST follows that boundary?",
    "options": [
      "The customer updates the image, tests it, and redeploys it through the approved process",
      "The customer restricts network access and closes the finding without replacing the library",
      "The customer closes the finding because function services do not expose server administration",
      "The customer waits for physical-server patching to replace the bundled library"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. The stated model explicitly leaves the supplied image lifecycle with the customer. Abstracting server management does not transfer this code/dependency responsibility. Option B is incorrect: Network restrictions may reduce exposure but do not remove the vulnerable dependency or complete the stated image-update obligation. Option C is incorrect: A hidden server-management interface does not remove the vulnerable dependency or the explicit update obligation. Option D is incorrect: Patching underlying servers does not replace the library packaged in the customer's supplied image.",
    "short_explanation_en": "Serverless abstraction does not remove documented customer code, dependency or image-lifecycle duties.",
    "question_th": "บริการ Function ดูแล Server พื้นฐานให้ เอกสารกำหนดให้ลูกค้า Rebuild และ Redeploy Container Image ที่ลูกค้าจัดหาเมื่อ Library ภายในต้องอัปเดต มีการพบ Library ที่มีช่องโหว่ใน Image ดังกล่าว การตอบสนองใดตรงกับขอบเขตนี้ที่สุด?",
    "options_th": [
      "ลูกค้าอัปเดต Image ทดสอบและ Redeploy ตามขั้นตอนที่อนุมัติ",
      "ลูกค้าจำกัดเครือข่ายแล้วปิดผลตรวจโดยไม่แทน Library",
      "ลูกค้าปิดผลตรวจเพราะบริการ Function ไม่เปิดให้บริหาร Server",
      "ลูกค้ารอ Patch Physical Server เพื่อให้แทน Library ภายใน Image"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: รูปแบบที่ระบุให้ลูกค้าดูแลวงจร Image ที่จัดหา การซ่อนงานบริหาร Server ไม่ได้โอนหน้าที่ Code/Dependency ส่วนนี้\n- ข้อ B ไม่ถูกต้อง: การจำกัดเครือข่ายลดการเปิดเผยได้ แต่ไม่ลบ Dependency ที่มีช่องโหว่หรือทำหน้าที่อัปเดต Image ตามที่ระบุให้เสร็จ\n- ข้อ C ไม่ถูกต้อง: การไม่เปิดหน้าบริหาร Server ไม่ได้ลบ Dependency ที่มีช่องโหว่หรือหน้าที่อัปเดตที่ระบุ\n- ข้อ D ไม่ถูกต้อง: การ Patch Server พื้นฐานไม่ได้แทน Library ที่บรรจุใน Image ของลูกค้า",
    "explanation_detail": {
      "correct": {
        "en": "The stated model explicitly leaves the supplied image lifecycle with the customer. Abstracting server management does not transfer this code/dependency responsibility.",
        "th": "รูปแบบที่ระบุให้ลูกค้าดูแลวงจร Image ที่จัดหา การซ่อนงานบริหาร Server ไม่ได้โอนหน้าที่ Code/Dependency ส่วนนี้"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Network restrictions may reduce exposure but do not remove the vulnerable dependency or complete the stated image-update obligation.",
          "text_th": "การจำกัดเครือข่ายลดการเปิดเผยได้ แต่ไม่ลบ Dependency ที่มีช่องโหว่หรือทำหน้าที่อัปเดต Image ตามที่ระบุให้เสร็จ"
        },
        {
          "letter": "C",
          "text_en": "A hidden server-management interface does not remove the vulnerable dependency or the explicit update obligation.",
          "text_th": "การไม่เปิดหน้าบริหาร Server ไม่ได้ลบ Dependency ที่มีช่องโหว่หรือหน้าที่อัปเดตที่ระบุ"
        },
        {
          "letter": "D",
          "text_en": "Patching underlying servers does not replace the library packaged in the customer's supplied image.",
          "text_th": "การ Patch Server พื้นฐานไม่ได้แทน Library ที่บรรจุใน Image ของลูกค้า"
        }
      ]
    }
  },
  {
    "id": 1156,
    "dom": 4,
    "question": "A legitimate software rollout causes a sudden increase in anomaly alerts. Which response or conclusion BEST fits this situation?",
    "options": [
      "Declare all hosts compromised",
      "Validate activity and tune baseline carefully",
      "Ignore future anomalies",
      "Disable all alerts"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: An alert increase during a rollout is insufficient to declare every host compromised.\nB. Correct: Validate the rollout activity and carefully tune the baseline to reduce false positives while retaining detection.\nC. Incorrect: Ignoring future anomalies removes useful warning signals.\nD. Incorrect: Disabling all alerts sacrifices detection rather than distinguishing legitimate change.",
    "short_explanation_en": "Validate the rollout activity and carefully tune the baseline to reduce false positives while retaining detection.",
    "question_th": "การทยอยติดตั้งซอฟต์แวร์ที่ได้รับอนุญาตทำให้การแจ้งเตือนความผิดปกติเพิ่มขึ้นอย่างรวดเร็ว ควรดำเนินการอย่างไรจึงเหมาะสมที่สุด?",
    "options_th": [
      "ประกาศว่าทุกโฮสต์ถูกบุกรุก",
      "ตรวจสอบกิจกรรมและปรับค่าฐานอย่างระมัดระวัง",
      "ละเลยความผิดปกติในอนาคต",
      "ปิดการแจ้งเตือนทั้งหมด"
    ],
    "explanation_th": "A. ผิด — จำนวนแจ้งเตือนที่เพิ่มขึ้นขณะติดตั้งซอฟต์แวร์ยังไม่พอให้สรุปว่าทุกโฮสต์ถูกบุกรุก\nB. ถูก — ตรวจว่ากิจกรรมตรงกับการติดตั้งที่ได้รับอนุญาต แล้วปรับค่าฐานอย่างระมัดระวังเพื่อลดการแจ้งเตือนผิดโดยยังรักษาความสามารถตรวจจับ\nC. ผิด — การละเลยความผิดปกติครั้งต่อไปทำให้สูญเสียสัญญาณเตือนที่อาจมีประโยชน์\nD. ผิด — การปิดทั้งหมดตัดความสามารถตรวจจับ แทนที่จะแยกกิจกรรมปกติที่เปลี่ยนไปออกจากภัยคุกคาม",
    "explanation_detail": {
      "correct": {
        "en": "Validate the rollout activity and carefully tune the baseline to reduce false positives while retaining detection.",
        "th": "ตรวจว่ากิจกรรมตรงกับการติดตั้งที่ได้รับอนุญาต แล้วปรับค่าฐานอย่างระมัดระวังเพื่อลดการแจ้งเตือนผิดโดยยังรักษาความสามารถตรวจจับ"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An alert increase during a rollout is insufficient to declare every host compromised.",
          "text_th": "จำนวนแจ้งเตือนที่เพิ่มขึ้นขณะติดตั้งซอฟต์แวร์ยังไม่พอให้สรุปว่าทุกโฮสต์ถูกบุกรุก"
        },
        {
          "letter": "C",
          "text_en": "Ignoring future anomalies removes useful warning signals.",
          "text_th": "การละเลยความผิดปกติครั้งต่อไปทำให้สูญเสียสัญญาณเตือนที่อาจมีประโยชน์"
        },
        {
          "letter": "D",
          "text_en": "Disabling all alerts sacrifices detection rather than distinguishing legitimate change.",
          "text_th": "การปิดทั้งหมดตัดความสามารถตรวจจับ แทนที่จะแยกกิจกรรมปกติที่เปลี่ยนไปออกจากภัยคุกคาม"
        }
      ],
      "exam_tip": {
        "en": "Validate a baseline change before tuning anomaly detection; legitimate change can produce false positives.",
        "th": "ตรวจยืนยันการเปลี่ยนแปลงก่อนปรับค่าฐานของการตรวจจับความผิดปกติ เพราะกิจกรรมที่ได้รับอนุญาตอาจทำให้แจ้งเตือนผิดได้"
      }
    }
  },
  {
    "id": 1252,
    "dom": 4,
    "question": "A firewall zone contains public web servers. One server needs HTTPS access to an internal API. Which rule is most appropriate?",
    "question_th": "โซนไฟร์วอลล์หนึ่งมีเว็บเซิร์ฟเวอร์สาธารณะอยู่หลายเครื่อง โดยมีเครื่องหนึ่งต้องเข้าถึง API ภายในผ่าน HTTPS กฎใดเหมาะสมที่สุด?",
    "options": [
      "Permit all ports from the web server to the API",
      "Permit the entire public zone to the internal network",
      "Permit the specific web server to the API on the required port",
      "Block the web server from every internal resource"
    ],
    "options_th": [
      "อนุญาตทุกพอร์ตจากเว็บเซิร์ฟเวอร์เครื่องนั้นไปยัง API",
      "อนุญาตทั้งโซนสาธารณะเข้าถึงเครือข่ายภายใน",
      "อนุญาตเฉพาะเว็บเซิร์ฟเวอร์เครื่องนั้นไปยัง API ผ่านพอร์ตที่จำเป็น",
      "ปิดกั้นเว็บเซิร์ฟเวอร์เครื่องนั้นจากทรัพยากรภายในทุกอย่าง"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: All ports expose unnecessary services on the API host. The stated requirement is only the HTTPS service, so the rule should be narrower.\nB. Incorrect: Allowing the entire public zone to the internal network grants access to unrelated servers and destinations, increasing the consequences of a public server compromise.\nC. Correct: A rule scoped to the required web-server source, API destination and HTTPS port meets the business need while minimizing other cross-zone access. Application authentication is still required.\nD. Incorrect: Blocking every internal resource also blocks the approved API connection. Least privilege permits justified access rather than denying all business use.",
    "short_explanation_en": "A rule scoped to the required web-server source, API destination and HTTPS port meets the business need while minimizing other cross-zone access. Application authentication is still required.",
    "explanation_th": "A. ผิด: การอนุญาตทุกพอร์ตเปิดบริการบนโฮสต์ API เกินจำเป็น ข้อกำหนดต้องการเพียงบริการ HTTPS จึงควรใช้กฎที่แคบกว่า\nB. ผิด: การอนุญาตทั้งโซนสาธารณะเข้าภายในให้สิทธิ์เซิร์ฟเวอร์และปลายทางที่ไม่เกี่ยวข้องด้วย ทำให้ผลกระทบจากการยึดเซิร์ฟเวอร์สาธารณะรุนแรงขึ้น\nC. ถูก: กฎที่ระบุต้นทางเป็นเว็บเซิร์ฟเวอร์ที่ต้องใช้ ปลายทางเป็น API และพอร์ต HTTPS ที่จำเป็นตอบโจทย์งานพร้อมจำกัดการเข้าถึงข้ามโซนอื่น ทั้งนี้ยังต้องพิสูจน์ตัวตนในระดับแอปพลิเคชันด้วย\nD. ผิด: การปิดกั้นทรัพยากรภายในทุกอย่างปิดกั้น API ที่ได้รับอนุมัติด้วย หลักสิทธิ์เท่าที่จำเป็นให้การเข้าถึงที่มีเหตุผลรองรับ ไม่ใช่ปฏิเสธการใช้งานทางธุรกิจทั้งหมด",
    "explanation_detail": {
      "correct": {
        "en": "A rule scoped to the required web-server source, API destination and HTTPS port meets the business need while minimizing other cross-zone access. Application authentication is still required.",
        "th": "กฎที่ระบุต้นทางเป็นเว็บเซิร์ฟเวอร์ที่ต้องใช้ ปลายทางเป็น API และพอร์ต HTTPS ที่จำเป็นตอบโจทย์งานพร้อมจำกัดการเข้าถึงข้ามโซนอื่น ทั้งนี้ยังต้องพิสูจน์ตัวตนในระดับแอปพลิเคชันด้วย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "All ports expose unnecessary services on the API host. The stated requirement is only the HTTPS service, so the rule should be narrower.",
          "text_th": "การอนุญาตทุกพอร์ตเปิดบริการบนโฮสต์ API เกินจำเป็น ข้อกำหนดต้องการเพียงบริการ HTTPS จึงควรใช้กฎที่แคบกว่า"
        },
        {
          "letter": "B",
          "text_en": "Allowing the entire public zone to the internal network grants access to unrelated servers and destinations, increasing the consequences of a public server compromise.",
          "text_th": "การอนุญาตทั้งโซนสาธารณะเข้าภายในให้สิทธิ์เซิร์ฟเวอร์และปลายทางที่ไม่เกี่ยวข้องด้วย ทำให้ผลกระทบจากการยึดเซิร์ฟเวอร์สาธารณะรุนแรงขึ้น"
        },
        {
          "letter": "D",
          "text_en": "Blocking every internal resource also blocks the approved API connection. Least privilege permits justified access rather than denying all business use.",
          "text_th": "การปิดกั้นทรัพยากรภายในทุกอย่างปิดกั้น API ที่ได้รับอนุมัติด้วย หลักสิทธิ์เท่าที่จำเป็นให้การเข้าถึงที่มีเหตุผลรองรับ ไม่ใช่ปฏิเสธการใช้งานทางธุรกิจทั้งหมด"
        }
      ],
      "exam_tip": {
        "en": "Scope a network allow rule by source, destination and required service, then add the application's own authorization.",
        "th": "จำกัดกฎอนุญาตเครือข่ายด้วยต้นทาง ปลายทาง และบริการที่จำเป็น พร้อมใช้การอนุญาตสิทธิ์ของแอปพลิเคชันเอง"
      }
    }
  },
  {
    "id": 1241,
    "dom": 4,
    "question": "A sensor cannot support the organization's endpoint agent. What is the best way to reduce its network exposure?",
    "question_th": "เซนเซอร์ไม่รองรับเอเจนต์ความปลอดภัยบนปลายทางที่องค์กรใช้ วิธีใดเหมาะสมที่สุดในการลดการเปิดรับของอุปกรณ์บนเครือข่าย?",
    "options": [
      "Install the unsupported agent anyway",
      "Allow any device with the same vendor name",
      "Restrict its network connections and monitor them",
      "Exempt its entire segment from monitoring"
    ],
    "options_th": [
      "ฝืนติดตั้งเอเจนต์ที่อุปกรณ์ไม่รองรับ",
      "อนุญาตอุปกรณ์ใดก็ได้ที่แสดงชื่อผู้ผลิตเดียวกัน",
      "จำกัดและเฝ้าติดตามการเชื่อมต่อเครือข่ายของเซนเซอร์",
      "ยกเว้นเครือข่ายส่วนนั้นทั้งหมดจากการเฝ้าติดตาม"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Installing unsupported software may fail or impair the sensor's operation. It is not a dependable substitute for controls the device can actually support.\nB. Incorrect: A displayed vendor name is not strong device identity and says nothing about authorized behavior. Broadly trusting it expands access rather than limiting exposure.\nC. Correct: Use network controls to allow only required peers and services, and monitor the allowed traffic for unexpected behavior. These compensating measures reduce exposure when an endpoint agent cannot run.\nD. Incorrect: Exempting the entire segment removes visibility, including for devices that could be monitored. It makes abnormal traffic harder to detect.",
    "short_explanation_en": "Use network controls to allow only required peers and services, and monitor the allowed traffic for unexpected behavior. These compensating measures reduce exposure when an endpoint agent cannot run.",
    "explanation_th": "A. ผิด: การติดตั้งซอฟต์แวร์ที่ไม่รองรับอาจล้มเหลวหรือรบกวนการทำงานของเซนเซอร์ จึงไม่ใช่มาตรการที่เชื่อถือได้แทนการป้องกันที่ใช้งานได้จริง\nB. ผิด: ชื่อผู้ผลิตที่อุปกรณ์แสดงไม่ใช่หลักฐานตัวตนที่รัดกุม และไม่ได้บอกว่าพฤติกรรมใดได้รับอนุญาต การเชื่อถือชื่ออย่างกว้างขวางจึงเพิ่มการเข้าถึงแทนการลดการเปิดรับ\nC. ถูก: ใช้มาตรการเครือข่ายอนุญาตเฉพาะคู่สื่อสารและบริการที่จำเป็น พร้อมเฝ้าติดตามการรับส่งข้อมูลเพื่อหาพฤติกรรมผิดคาด มาตรการทดแทนนี้ช่วยลดการเปิดรับเมื่อเรียกใช้เอเจนต์บนอุปกรณ์ไม่ได้\nD. ผิด: การยกเว้นทั้งส่วนเครือข่ายทำให้สูญเสียการมองเห็น รวมถึงอุปกรณ์ที่สามารถติดตามได้อยู่แล้ว ส่งผลให้ตรวจพบข้อมูลผิดปกติได้ยากขึ้น",
    "explanation_detail": {
      "correct": {
        "en": "Use network controls to allow only required peers and services, and monitor the allowed traffic for unexpected behavior. These compensating measures reduce exposure when an endpoint agent cannot run.",
        "th": "ใช้มาตรการเครือข่ายอนุญาตเฉพาะคู่สื่อสารและบริการที่จำเป็น พร้อมเฝ้าติดตามการรับส่งข้อมูลเพื่อหาพฤติกรรมผิดคาด มาตรการทดแทนนี้ช่วยลดการเปิดรับเมื่อเรียกใช้เอเจนต์บนอุปกรณ์ไม่ได้"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Installing unsupported software may fail or impair the sensor's operation. It is not a dependable substitute for controls the device can actually support.",
          "text_th": "การติดตั้งซอฟต์แวร์ที่ไม่รองรับอาจล้มเหลวหรือรบกวนการทำงานของเซนเซอร์ จึงไม่ใช่มาตรการที่เชื่อถือได้แทนการป้องกันที่ใช้งานได้จริง"
        },
        {
          "letter": "B",
          "text_en": "A displayed vendor name is not strong device identity and says nothing about authorized behavior. Broadly trusting it expands access rather than limiting exposure.",
          "text_th": "ชื่อผู้ผลิตที่อุปกรณ์แสดงไม่ใช่หลักฐานตัวตนที่รัดกุม และไม่ได้บอกว่าพฤติกรรมใดได้รับอนุญาต การเชื่อถือชื่ออย่างกว้างขวางจึงเพิ่มการเข้าถึงแทนการลดการเปิดรับ"
        },
        {
          "letter": "D",
          "text_en": "Exempting the entire segment removes visibility, including for devices that could be monitored. It makes abnormal traffic harder to detect.",
          "text_th": "การยกเว้นทั้งส่วนเครือข่ายทำให้สูญเสียการมองเห็น รวมถึงอุปกรณ์ที่สามารถติดตามได้อยู่แล้ว ส่งผลให้ตรวจพบข้อมูลผิดปกติได้ยากขึ้น"
        }
      ],
      "exam_tip": {
        "en": "Compensating controls should address the missing protection and fit the device's operational constraints.",
        "th": "มาตรการทดแทนควรชดเชยการป้องกันที่ขาดไปและสอดคล้องกับข้อจำกัดการทำงานของอุปกรณ์"
      }
    }
  },
  {
    "id": 695,
    "dom": 4,
    "question": "A cloud infrastructure is provisioned for the exclusive use of one organization. A third party owns the hardware and operates it off premises. An audit note says it cannot be a private cloud because the organization does not own the data center. Which assessment is correct under the NIST deployment definitions?",
    "options": [
      "The arrangement can be private cloud because exclusive use does not require in-house ownership or location",
      "Third-party ownership makes it community cloud even with one consuming organization",
      "The hardware arrangement makes it hybrid without any second cloud infrastructure",
      "Off-premises operation makes it public regardless of exclusive use"
    ],
    "correct_idx": 0,
    "explanation": "Option A is correct. NIST permits private infrastructure to be owned/operated by the organization, a third party or a combination and to exist on or off premises. Exclusive use is the relevant stated property. Option B is incorrect: Community cloud involves a specific community with shared concerns, not merely an external operator. Option C is incorrect: Hybrid requires a composition of distinct cloud infrastructures with the relevant integration, not just outsourced ownership. Option D is incorrect: Private cloud can be off premises. Physical location alone does not determine deployment classification.",
    "short_explanation_en": "Private-cloud classification concerns exclusive use; third-party ownership and off-premises operation are permitted.",
    "question_th": "Cloud Infrastructure จัดไว้ให้ใช้งานเฉพาะองค์กรเดียว บุคคลที่สามเป็นเจ้าของ Hardware และดำเนินการนอกสถานที่ บันทึก Audit ระบุว่าเป็น Private Cloud ไม่ได้เพราะองค์กรไม่ได้เป็นเจ้าของ Data Center การประเมินใดถูกต้องตามนิยาม Deployment ของ NIST?",
    "options_th": [
      "รูปแบบนี้เป็น Private Cloud ได้ เพราะการใช้เฉพาะองค์กรไม่บังคับให้เป็นเจ้าของเองหรือตั้งภายใน",
      "การเป็นเจ้าของโดยบุคคลที่สามทำให้เป็น Community แม้มีองค์กรผู้ใช้เพียงรายเดียว",
      "การจัด Hardware แบบนี้ทำให้เป็น Hybrid แม้ไม่มี Cloud Infrastructure ชุดที่สอง",
      "การอยู่นอกสถานที่ทำให้เป็น Public โดยไม่ต้องพิจารณาการใช้เฉพาะองค์กร"
    ],
    "explanation_th": "ข้อ A ถูกต้อง: NIST อนุญาตให้ Private Infrastructure มีองค์กร บุคคลที่สาม หรือร่วมกันเป็นเจ้าของ/ผู้ดำเนินการ และอยู่ภายในหรือภายนอกได้ คุณสมบัติที่เกี่ยวข้องในโจทย์คือการใช้เฉพาะองค์กร\n- ข้อ B ไม่ถูกต้อง: Community Cloud เกี่ยวกับชุมชนเฉพาะที่มีประเด็นร่วม ไม่ใช่เพียงมีผู้ดำเนินการภายนอก\n- ข้อ C ไม่ถูกต้อง: Hybrid ต้องมีองค์ประกอบของ Cloud Infrastructure ที่แยกกันพร้อมการเชื่อมที่เกี่ยวข้อง ไม่ใช่เพียงจ้างภายนอกเป็นเจ้าของ\n- ข้อ D ไม่ถูกต้อง: Private Cloud อยู่นอกสถานที่ได้ ตำแหน่งกายภาพอย่างเดียวไม่ได้กำหนด Deployment",
    "explanation_detail": {
      "correct": {
        "en": "NIST permits private infrastructure to be owned/operated by the organization, a third party or a combination and to exist on or off premises. Exclusive use is the relevant stated property.",
        "th": "NIST อนุญาตให้ Private Infrastructure มีองค์กร บุคคลที่สาม หรือร่วมกันเป็นเจ้าของ/ผู้ดำเนินการ และอยู่ภายในหรือภายนอกได้ คุณสมบัติที่เกี่ยวข้องในโจทย์คือการใช้เฉพาะองค์กร"
      },
      "incorrect": [
        {
          "letter": "B",
          "text_en": "Community cloud involves a specific community with shared concerns, not merely an external operator.",
          "text_th": "Community Cloud เกี่ยวกับชุมชนเฉพาะที่มีประเด็นร่วม ไม่ใช่เพียงมีผู้ดำเนินการภายนอก"
        },
        {
          "letter": "C",
          "text_en": "Hybrid requires a composition of distinct cloud infrastructures with the relevant integration, not just outsourced ownership.",
          "text_th": "Hybrid ต้องมีองค์ประกอบของ Cloud Infrastructure ที่แยกกันพร้อมการเชื่อมที่เกี่ยวข้อง ไม่ใช่เพียงจ้างภายนอกเป็นเจ้าของ"
        },
        {
          "letter": "D",
          "text_en": "Private cloud can be off premises. Physical location alone does not determine deployment classification.",
          "text_th": "Private Cloud อยู่นอกสถานที่ได้ ตำแหน่งกายภาพอย่างเดียวไม่ได้กำหนด Deployment"
        }
      ]
    }
  },
  {
    "id": 1188,
    "dom": 4,
    "question": "A firewall allows TCP 990 for implicit FTPS but file transfers still fail after login. Which response or conclusion BEST fits this situation?",
    "options": [
      "Disable NTP",
      "Verify negotiated data-channel rules",
      "Open UDP 990",
      "Replace DNS resolver"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect — NTP does not define FTPS file-data connections.; B. Correct — FTPS uses separate control and data channels; verify rules for the negotiated data connections.; C. Incorrect — Implicit FTPS control uses TCP; opening UDP 990 does not fix its data path.; D. Incorrect — Changing DNS does not fix blocked negotiated data connections after successful login.",
    "short_explanation_en": "FTPS uses separate control and data channels; verify rules for the negotiated data connections.",
    "question_th": "ไฟร์วอลล์อนุญาต TCP พอร์ต 990 สำหรับ FTPS แบบ implicit แต่การถ่ายโอนไฟล์ยังล้มเหลวหลังเข้าสู่ระบบสำเร็จ ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "ปิด NTP",
      "ตรวจสอบกฎที่รองรับช่องทางข้อมูลตามที่เจรจากัน",
      "เปิด UDP พอร์ต 990",
      "เปลี่ยนตัวแก้ชื่อ DNS"
    ],
    "explanation_th": "A. ผิด — NTP ไม่ได้กำหนดการเชื่อมต่อที่ FTPS ใช้ส่งข้อมูลไฟล์; B. ถูก — FTPS ใช้ช่องทางควบคุมและช่องทางข้อมูลแยกกัน จึงควรตรวจสอบกฎสำหรับการเชื่อมต่อข้อมูลที่เจรจากัน; C. ผิด — ช่องทางควบคุม FTPS แบบ implicit ใช้ TCP การเปิด UDP 990 จึงไม่แก้เส้นทางข้อมูล; D. ผิด — การเปลี่ยน DNS ไม่ได้แก้การบล็อกการเชื่อมต่อข้อมูลที่เจรจากันหลังเข้าสู่ระบบได้แล้ว",
    "explanation_detail": {
      "correct": {
        "en": "FTPS uses separate control and data channels; verify rules for the negotiated data connections.",
        "th": "FTPS ใช้ช่องทางควบคุมและช่องทางข้อมูลแยกกัน จึงควรตรวจสอบกฎสำหรับการเชื่อมต่อข้อมูลที่เจรจากัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "NTP does not define FTPS file-data connections.",
          "text_th": "NTP ไม่ได้กำหนดการเชื่อมต่อที่ FTPS ใช้ส่งข้อมูลไฟล์"
        },
        {
          "letter": "C",
          "text_en": "Implicit FTPS control uses TCP; opening UDP 990 does not fix its data path.",
          "text_th": "ช่องทางควบคุม FTPS แบบ implicit ใช้ TCP การเปิด UDP 990 จึงไม่แก้เส้นทางข้อมูล"
        },
        {
          "letter": "D",
          "text_en": "Changing DNS does not fix blocked negotiated data connections after successful login.",
          "text_th": "การเปลี่ยน DNS ไม่ได้แก้การบล็อกการเชื่อมต่อข้อมูลที่เจรจากันหลังเข้าสู่ระบบได้แล้ว"
        }
      ],
      "exam_tip": {
        "en": "Successful FTPS login proves the control path works, not the separate data path.",
        "th": "การเข้าสู่ระบบ FTPS สำเร็จยืนยันว่าช่องทางควบคุมใช้ได้ แต่ยังไม่ยืนยันว่าช่องทางข้อมูลใช้ได้"
      }
    }
  },
  {
    "id": 1203,
    "dom": 4,
    "question": "Many employees share one public IPv4 address while browsing. Which mechanism distinguishes their connections?",
    "options": [
      "Static NAT",
      "VLAN",
      "PAT",
      "DNS"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect — Static one-to-one NAT alone does not multiplex many simultaneous clients onto one address.; B. Incorrect — VLANs divide broadcast domains rather than distinguish shared-address transport connections.; C. Correct — PAT uses translated port mappings to distinguish connections sharing a public IPv4 address.; D. Incorrect — DNS resolves names rather than multiplexes client connections.",
    "short_explanation_en": "PAT uses translated port mappings to distinguish connections sharing a public IPv4 address.",
    "question_th": "พนักงานหลายคนใช้ที่อยู่ IPv4 สาธารณะเดียวกันขณะท่องเว็บ กลไกใดใช้แยกแยะการเชื่อมต่อของแต่ละคน?",
    "options_th": [
      "NAT แบบคงที่ (Static NAT)",
      "VLAN",
      "PAT",
      "DNS"
    ],
    "explanation_th": "A. ผิด — NAT แบบคงที่ที่จับคู่ที่อยู่หนึ่งต่อหนึ่งเพียงอย่างเดียวไม่ได้รวมไคลเอนต์หลายรายที่เชื่อมต่อพร้อมกันให้ใช้ที่อยู่เดียว; B. ผิด — VLAN แบ่งบรอดแคสต์โดเมน ไม่ได้แยกการเชื่อมต่อในชั้นขนส่งที่ใช้ที่อยู่สาธารณะร่วมกัน; C. ถูก — PAT ใช้รายการจับคู่พอร์ตที่แปลงแล้วเพื่อแยกการเชื่อมต่อหลายรายการที่ใช้ที่อยู่ IPv4 สาธารณะเดียวกัน; D. ผิด — DNS แปลงชื่อเป็นที่อยู่ ไม่ได้รวมและแยกการเชื่อมต่อของไคลเอนต์ที่ใช้ที่อยู่เดียว",
    "explanation_detail": {
      "correct": {
        "en": "PAT uses translated port mappings to distinguish connections sharing a public IPv4 address.",
        "th": "PAT ใช้รายการจับคู่พอร์ตที่แปลงแล้วเพื่อแยกการเชื่อมต่อหลายรายการที่ใช้ที่อยู่ IPv4 สาธารณะเดียวกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Static one-to-one NAT alone does not multiplex many simultaneous clients onto one address.",
          "text_th": "NAT แบบคงที่ที่จับคู่ที่อยู่หนึ่งต่อหนึ่งเพียงอย่างเดียวไม่ได้รวมไคลเอนต์หลายรายที่เชื่อมต่อพร้อมกันให้ใช้ที่อยู่เดียว"
        },
        {
          "letter": "B",
          "text_en": "VLANs divide broadcast domains rather than distinguish shared-address transport connections.",
          "text_th": "VLAN แบ่งบรอดแคสต์โดเมน ไม่ได้แยกการเชื่อมต่อในชั้นขนส่งที่ใช้ที่อยู่สาธารณะร่วมกัน"
        },
        {
          "letter": "D",
          "text_en": "DNS resolves names rather than multiplexes client connections.",
          "text_th": "DNS แปลงชื่อเป็นที่อยู่ ไม่ได้รวมและแยกการเชื่อมต่อของไคลเอนต์ที่ใช้ที่อยู่เดียว"
        }
      ],
      "exam_tip": {
        "en": "PAT, also called NAPT, maps addresses and transport ports to support shared public IPv4 use.",
        "th": "PAT หรือ NAPT จับคู่ทั้งที่อยู่และพอร์ตชั้นขนส่งเพื่อให้ใช้ IPv4 สาธารณะร่วมกันได้"
      }
    }
  },
  {
    "id": 1255,
    "dom": 4,
    "question": "A user was approved to access a sensitive application this morning. Later the account shows a high-risk sign-in. What should happen?",
    "question_th": "ผู้ใช้ได้รับอนุมัติเข้าแอปพลิเคชันอ่อนไหวในช่วงเช้า ต่อมาพบการเข้าสู่ระบบที่มีความเสี่ยงสูงจากบัญชีเดียวกัน ควรดำเนินการอย่างไร?",
    "options": [
      "Disable the firewall for that user",
      "Trust all sessions from the same account",
      "Reevaluate access and apply policy-based restrictions",
      "Keep access until the next annual review"
    ],
    "options_th": [
      "ปิดไฟร์วอลล์สำหรับผู้ใช้รายนั้น",
      "เชื่อถือทุกเซสชันที่มาจากบัญชีเดียวกัน",
      "ประเมินสิทธิ์เข้าถึงใหม่และใช้ข้อจำกัดตามนโยบาย",
      "คงสิทธิ์ไว้จนถึงการทบทวนประจำปีครั้งถัดไป"
    ],
    "correct_idx": 2,
    "explanation": "A. Incorrect: Disabling a firewall removes protection during a possible compromise. It does not investigate or reduce the account's newly observed risk.\nB. Incorrect: A stolen credential can produce sessions under the same account name. Earlier approval therefore cannot justify trusting every later session.\nC. Correct: Reevaluate access using the new risk signal. Policy may require stronger authentication, restricted access or session termination while the suspicious activity is investigated.\nD. Incorrect: An annual review is too slow to respond to an active high-risk sign-in. Access decisions must be able to change when relevant risk changes.",
    "short_explanation_en": "Reevaluate access using the new risk signal. Policy may require stronger authentication, restricted access or session termination while the suspicious activity is investigated.",
    "explanation_th": "A. ผิด: การปิดไฟร์วอลล์ลดการป้องกันในช่วงที่อาจเกิดการยึดบัญชี ไม่ได้ตรวจสอบหรือลดความเสี่ยงใหม่ที่พบบนบัญชี\nB. ผิด: ข้อมูลรับรองที่ถูกขโมยใช้สร้างเซสชันภายใต้ชื่อบัญชีเดียวกันได้ การอนุมัติก่อนหน้าจึงไม่ใช่เหตุผลให้เชื่อถือทุกเซสชันภายหลัง\nC. ถูก: ประเมินการเข้าถึงใหม่โดยใช้สัญญาณความเสี่ยงล่าสุด นโยบายอาจกำหนดให้พิสูจน์ตัวตนเพิ่ม จำกัดสิทธิ์ หรือยุติเซสชันระหว่างตรวจสอบกิจกรรมที่น่าสงสัย\nD. ผิด: การรอทบทวนรายปีช้าเกินไปสำหรับการเข้าสู่ระบบที่มีความเสี่ยงสูงซึ่งกำลังเกิดขึ้น การตัดสินสิทธิ์ต้องปรับได้เมื่อความเสี่ยงที่เกี่ยวข้องเปลี่ยนไป",
    "explanation_detail": {
      "correct": {
        "en": "Reevaluate access using the new risk signal. Policy may require stronger authentication, restricted access or session termination while the suspicious activity is investigated.",
        "th": "ประเมินการเข้าถึงใหม่โดยใช้สัญญาณความเสี่ยงล่าสุด นโยบายอาจกำหนดให้พิสูจน์ตัวตนเพิ่ม จำกัดสิทธิ์ หรือยุติเซสชันระหว่างตรวจสอบกิจกรรมที่น่าสงสัย"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling a firewall removes protection during a possible compromise. It does not investigate or reduce the account's newly observed risk.",
          "text_th": "การปิดไฟร์วอลล์ลดการป้องกันในช่วงที่อาจเกิดการยึดบัญชี ไม่ได้ตรวจสอบหรือลดความเสี่ยงใหม่ที่พบบนบัญชี"
        },
        {
          "letter": "B",
          "text_en": "A stolen credential can produce sessions under the same account name. Earlier approval therefore cannot justify trusting every later session.",
          "text_th": "ข้อมูลรับรองที่ถูกขโมยใช้สร้างเซสชันภายใต้ชื่อบัญชีเดียวกันได้ การอนุมัติก่อนหน้าจึงไม่ใช่เหตุผลให้เชื่อถือทุกเซสชันภายหลัง"
        },
        {
          "letter": "D",
          "text_en": "An annual review is too slow to respond to an active high-risk sign-in. Access decisions must be able to change when relevant risk changes.",
          "text_th": "การรอทบทวนรายปีช้าเกินไปสำหรับการเข้าสู่ระบบที่มีความเสี่ยงสูงซึ่งกำลังเกิดขึ้น การตัดสินสิทธิ์ต้องปรับได้เมื่อความเสี่ยงที่เกี่ยวข้องเปลี่ยนไป"
        }
      ],
      "exam_tip": {
        "en": "Zero trust authorization is dynamic: prior access is evidence, not an unlimited grant for future sessions.",
        "th": "การอนุญาตสิทธิ์แบบ Zero Trust ปรับตามสถานะ การเข้าได้ก่อนหน้าเป็นข้อมูลประกอบ ไม่ใช่การให้สิทธิ์ไม่จำกัดแก่เซสชันในอนาคต"
      }
    }
  },
  {
    "id": 701,
    "dom": 4,
    "question": "A learning-based network monitor alerts because wireless sensors are sending data to a destination not seen in their normal pattern. A separate signature check finds no known attack pattern. Which interpretation is MOST appropriate for the analyst's report?",
    "options": [
      "The missing signature match establishes that the new destination is authorized",
      "The behavioral alert is invalid because security detection requires a matching signature",
      "The new destination alone establishes that every sensor is compromised",
      "The alert shows a baseline deviation that needs context, not a confirmed compromise"
    ],
    "correct_idx": 3,
    "explanation": "Option D is correct. Behavioral analysis can flag activity beyond known signatures. A legitimate change or malicious activity could explain the deviation, so the observed path and approved activity need assessment under procedure. Option A is incorrect: A signature check recognizes known patterns; absence of a match does not validate authorization or exclude unfamiliar threats. Option B is incorrect: Anomaly/learning-based detection can identify deviations without a known signature, although false positives and missed detections remain possible. Option C is incorrect: A deviation is not proof of malicious intent or compromise of every device.",
    "short_explanation_en": "Behavioral and signature evidence are complementary; an unusual flow needs context rather than an automatic compromise conclusion.",
    "question_th": "เครื่องมือติดตามเครือข่ายแบบเรียนรู้แจ้งเตือนเพราะ Wireless Sensor ส่งข้อมูลไปปลายทางที่ไม่เคยพบในรูปแบบปกติ การตรวจ Signature อีกชุดไม่พบรูปแบบโจมตีที่รู้จัก การตีความใดเหมาะสมที่สุดสำหรับรายงานของนักวิเคราะห์?",
    "options_th": [
      "การไม่ตรง Signature ยืนยันว่าปลายทางใหม่ได้รับอนุญาต",
      "การแจ้งพฤติกรรมใช้ไม่ได้เพราะการตรวจภัยต้องตรง Signature",
      "ปลายทางใหม่เพียงอย่างเดียวยืนยันว่า Sensor ทุกตัวถูกบุกรุก",
      "การแจ้งเตือนแสดงความเบี่ยงเบนจากค่าฐานที่ต้องตรวจบริบท ไม่ใช่ยืนยันการบุกรุก"
    ],
    "explanation_th": "ข้อ D ถูกต้อง: การวิเคราะห์พฤติกรรมพบสิ่งที่เกิน Signature ที่รู้จักได้ ความเปลี่ยนแปลงที่ถูกต้องหรือการโจมตีต่างอธิบายความเบี่ยงเบนได้ จึงต้องประเมินเส้นทางที่พบกับงานที่อนุมัติตามขั้นตอน\n- ข้อ A ไม่ถูกต้อง: การตรวจ Signature รู้จักรูปแบบที่กำหนด การไม่ตรงไม่ได้ยืนยันสิทธิ์หรือตัดความเป็นไปได้ของภัยที่ไม่คุ้นเคย\n- ข้อ B ไม่ถูกต้อง: การตรวจ Anomaly/แบบเรียนรู้พบความเบี่ยงเบนโดยไม่มี Signature ที่รู้จักได้ แต่ยังมีการแจ้งผิดและพลาดได้\n- ข้อ C ไม่ถูกต้อง: ความเบี่ยงเบนไม่ใช่หลักฐานเจตนาร้ายหรือการบุกรุกอุปกรณ์ทุกตัว",
    "explanation_detail": {
      "correct": {
        "en": "Behavioral analysis can flag activity beyond known signatures. A legitimate change or malicious activity could explain the deviation, so the observed path and approved activity need assessment under procedure.",
        "th": "การวิเคราะห์พฤติกรรมพบสิ่งที่เกิน Signature ที่รู้จักได้ ความเปลี่ยนแปลงที่ถูกต้องหรือการโจมตีต่างอธิบายความเบี่ยงเบนได้ จึงต้องประเมินเส้นทางที่พบกับงานที่อนุมัติตามขั้นตอน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A signature check recognizes known patterns; absence of a match does not validate authorization or exclude unfamiliar threats.",
          "text_th": "การตรวจ Signature รู้จักรูปแบบที่กำหนด การไม่ตรงไม่ได้ยืนยันสิทธิ์หรือตัดความเป็นไปได้ของภัยที่ไม่คุ้นเคย"
        },
        {
          "letter": "B",
          "text_en": "Anomaly/learning-based detection can identify deviations without a known signature, although false positives and missed detections remain possible.",
          "text_th": "การตรวจ Anomaly/แบบเรียนรู้พบความเบี่ยงเบนโดยไม่มี Signature ที่รู้จักได้ แต่ยังมีการแจ้งผิดและพลาดได้"
        },
        {
          "letter": "C",
          "text_en": "A deviation is not proof of malicious intent or compromise of every device.",
          "text_th": "ความเบี่ยงเบนไม่ใช่หลักฐานเจตนาร้ายหรือการบุกรุกอุปกรณ์ทุกตัว"
        }
      ]
    }
  },
  {
    "id": 1261,
    "dom": 4,
    "question": "An IaaS customer enables disk encryption but leaves a database port open to the internet. What should the team do?",
    "question_th": "ลูกค้า IaaS เปิดการเข้ารหัสดิสก์แล้ว แต่ยังเปิดพอร์ตฐานข้อมูลให้เข้าถึงจากอินเทอร์เน็ตได้ ทีมควรดำเนินการอย่างไร?",
    "options": [
      "Ask the provider to replace physical disks",
      "Restrict database network access to approved sources",
      "Rotate disk encryption keys only",
      "Rely on encrypted storage to block connections"
    ],
    "options_th": [
      "ขอให้ผู้ให้บริการเปลี่ยนดิสก์กายภาพ",
      "จำกัดการเข้าถึงฐานข้อมูลผ่านเครือข่ายให้เฉพาะต้นทางที่อนุมัติ",
      "หมุนเปลี่ยนกุญแจเข้ารหัสดิสก์เพียงอย่างเดียว",
      "พึ่งการเข้ารหัสพื้นที่จัดเก็บเพื่อปิดกั้นการเชื่อมต่อ"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Replacing physical disks does not change the database listener, firewall or security-group rules that expose the port.\nB. Correct: Restrict ingress to approved sources using the appropriate network controls and retain database authentication. Disk encryption protects data at rest, not exposure of a running database service.\nC. Incorrect: Rotating storage keys can address key-management needs, but it leaves the public database port open and reachable.\nD. Incorrect: The running database can access its decrypted storage and serve network requests. Encrypted storage therefore does not function as a network connection filter.",
    "short_explanation_en": "Restrict ingress to approved sources using the appropriate network controls and retain database authentication. Disk encryption protects data at rest, not exposure of a running database service.",
    "explanation_th": "A. ผิด: การเปลี่ยนดิสก์กายภาพไม่เปลี่ยนการเปิดรับของฐานข้อมูล กฎไฟร์วอลล์ หรือกฎกลุ่มความปลอดภัยที่เปิดพอร์ตไว้\nB. ถูก: จำกัดข้อมูลขาเข้าให้เฉพาะต้นทางที่อนุมัติด้วยการควบคุมเครือข่ายที่เหมาะสม พร้อมคงการพิสูจน์ตัวตนฐานข้อมูลไว้ การเข้ารหัสดิสก์ปกป้องข้อมูลที่จัดเก็บ ไม่ได้ลดการเปิดรับของบริการฐานข้อมูลที่กำลังทำงาน\nC. ผิด: การหมุนเปลี่ยนกุญแจจัดเก็บช่วยด้านการจัดการกุญแจ แต่ยังคงเปิดพอร์ตฐานข้อมูลให้เข้าถึงจากสาธารณะได้\nD. ผิด: ฐานข้อมูลที่ทำงานเข้าถึงข้อมูลหลังถอดรหัสและตอบคำขอเครือข่ายได้ การเข้ารหัสพื้นที่จัดเก็บจึงไม่ได้ทำหน้าที่กรองการเชื่อมต่อเครือข่าย",
    "explanation_detail": {
      "correct": {
        "en": "Restrict ingress to approved sources using the appropriate network controls and retain database authentication. Disk encryption protects data at rest, not exposure of a running database service.",
        "th": "จำกัดข้อมูลขาเข้าให้เฉพาะต้นทางที่อนุมัติด้วยการควบคุมเครือข่ายที่เหมาะสม พร้อมคงการพิสูจน์ตัวตนฐานข้อมูลไว้ การเข้ารหัสดิสก์ปกป้องข้อมูลที่จัดเก็บ ไม่ได้ลดการเปิดรับของบริการฐานข้อมูลที่กำลังทำงาน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Replacing physical disks does not change the database listener, firewall or security-group rules that expose the port.",
          "text_th": "การเปลี่ยนดิสก์กายภาพไม่เปลี่ยนการเปิดรับของฐานข้อมูล กฎไฟร์วอลล์ หรือกฎกลุ่มความปลอดภัยที่เปิดพอร์ตไว้"
        },
        {
          "letter": "C",
          "text_en": "Rotating storage keys can address key-management needs, but it leaves the public database port open and reachable.",
          "text_th": "การหมุนเปลี่ยนกุญแจจัดเก็บช่วยด้านการจัดการกุญแจ แต่ยังคงเปิดพอร์ตฐานข้อมูลให้เข้าถึงจากสาธารณะได้"
        },
        {
          "letter": "D",
          "text_en": "The running database can access its decrypted storage and serve network requests. Encrypted storage therefore does not function as a network connection filter.",
          "text_th": "ฐานข้อมูลที่ทำงานเข้าถึงข้อมูลหลังถอดรหัสและตอบคำขอเครือข่ายได้ การเข้ารหัสพื้นที่จัดเก็บจึงไม่ได้ทำหน้าที่กรองการเชื่อมต่อเครือข่าย"
        }
      ],
      "exam_tip": {
        "en": "Protect data at rest, traffic in transit and service access separately; storage encryption is not a firewall rule.",
        "th": "ปกป้องข้อมูลที่จัดเก็บ ข้อมูลระหว่างส่ง และการเข้าถึงบริการแยกกัน การเข้ารหัสพื้นที่จัดเก็บไม่ใช่กฎไฟร์วอลล์"
      }
    }
  },
  {
    "id": 1240,
    "dom": 4,
    "question": "A building sensor still uses the vendor's default password. Its network is isolated. What should the team do next?",
    "question_th": "เซนเซอร์ในอาคารยังใช้รหัสผ่านเริ่มต้นจากผู้ผลิต แม้อยู่ในเครือข่ายที่แยกไว้แล้ว ทีมควรทำสิ่งใดต่อไป?",
    "options": [
      "Remove isolation after changing the IP",
      "Keep the password because the VLAN is separate",
      "Increase log retention only",
      "Change default credentials and keep isolation"
    ],
    "options_th": [
      "ยกเลิกการแยกเครือข่ายหลังเปลี่ยนที่อยู่ IP",
      "คงรหัสผ่านเดิมเพราะแยก VLAN แล้ว",
      "เพิ่มระยะเวลาเก็บล็อกเพียงอย่างเดียว",
      "เปลี่ยนข้อมูลรับรองเริ่มต้นและคงการแยกเครือข่ายไว้"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect: An IP-address change does not remove the weak credential. Removing isolation would increase exposure while the authentication problem remains.\nB. Incorrect: A separate VLAN limits some network reach but does not stop an attacker who can reach the sensor from using a known default password.\nC. Incorrect: Longer log retention may support investigation after misuse; it does not prevent login with the default credentials.\nD. Correct: Replace default credentials with strong device-appropriate credentials and preserve segmentation. Authentication and network isolation address different attack paths and should work together.",
    "short_explanation_en": "Replace default credentials with strong device-appropriate credentials and preserve segmentation. Authentication and network isolation address different attack paths and should work together.",
    "explanation_th": "A. ผิด: การเปลี่ยนที่อยู่ IP ไม่ได้แก้ข้อมูลรับรองที่อ่อนแอ การยกเลิกการแยกเครือข่ายกลับเพิ่มการเปิดรับในขณะที่ปัญหาการพิสูจน์ตัวตนยังอยู่\nB. ผิด: VLAN แยกช่วยจำกัดการเข้าถึงบางเส้นทาง แต่ไม่ป้องกันผู้โจมตีที่เข้าถึงเซนเซอร์ได้จากการใช้รหัสผ่านเริ่มต้นที่ทราบอยู่แล้ว\nC. ผิด: การเก็บล็อกนานขึ้นอาจช่วยสืบสวนหลังถูกใช้งานผิดวัตถุประสงค์ แต่ไม่ได้ป้องกันการเข้าสู่ระบบด้วยข้อมูลรับรองเริ่มต้น\nD. ถูก: เปลี่ยนข้อมูลรับรองเริ่มต้นเป็นข้อมูลรับรองที่รัดกุมและเหมาะกับอุปกรณ์ พร้อมคงการแยกเครือข่ายไว้ การพิสูจน์ตัวตนและการแยกเครือข่ายจัดการเส้นทางโจมตีต่างกัน จึงควรใช้ร่วมกัน",
    "explanation_detail": {
      "correct": {
        "en": "Replace default credentials with strong device-appropriate credentials and preserve segmentation. Authentication and network isolation address different attack paths and should work together.",
        "th": "เปลี่ยนข้อมูลรับรองเริ่มต้นเป็นข้อมูลรับรองที่รัดกุมและเหมาะกับอุปกรณ์ พร้อมคงการแยกเครือข่ายไว้ การพิสูจน์ตัวตนและการแยกเครือข่ายจัดการเส้นทางโจมตีต่างกัน จึงควรใช้ร่วมกัน"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "An IP-address change does not remove the weak credential. Removing isolation would increase exposure while the authentication problem remains.",
          "text_th": "การเปลี่ยนที่อยู่ IP ไม่ได้แก้ข้อมูลรับรองที่อ่อนแอ การยกเลิกการแยกเครือข่ายกลับเพิ่มการเปิดรับในขณะที่ปัญหาการพิสูจน์ตัวตนยังอยู่"
        },
        {
          "letter": "B",
          "text_en": "A separate VLAN limits some network reach but does not stop an attacker who can reach the sensor from using a known default password.",
          "text_th": "VLAN แยกช่วยจำกัดการเข้าถึงบางเส้นทาง แต่ไม่ป้องกันผู้โจมตีที่เข้าถึงเซนเซอร์ได้จากการใช้รหัสผ่านเริ่มต้นที่ทราบอยู่แล้ว"
        },
        {
          "letter": "C",
          "text_en": "Longer log retention may support investigation after misuse; it does not prevent login with the default credentials.",
          "text_th": "การเก็บล็อกนานขึ้นอาจช่วยสืบสวนหลังถูกใช้งานผิดวัตถุประสงค์ แต่ไม่ได้ป้องกันการเข้าสู่ระบบด้วยข้อมูลรับรองเริ่มต้น"
        }
      ],
      "exam_tip": {
        "en": "One control does not cancel another: segmentation reduces reach, while secure credentials protect access once a device is reached.",
        "th": "การมีมาตรการหนึ่งไม่ทำให้อีกมาตรการหมดความจำเป็น การแยกเครือข่ายลดเส้นทางเข้าถึง ส่วนข้อมูลรับรองที่ปลอดภัยปกป้องเมื่อมีผู้เข้าถึงอุปกรณ์ได้แล้ว"
      }
    }
  },
  {
    "id": 1201,
    "dom": 4,
    "question": "An ICS patch is delayed until a maintenance window and network restrictions are applied. Which response or conclusion BEST fits this situation?",
    "options": [
      "Mark vulnerability fixed",
      "Remove restrictions",
      "Ignore maintenance plan",
      "Record mitigation and track remediation"
    ],
    "correct_idx": 3,
    "explanation": "A. Incorrect — A mitigation does not mean the vulnerable software has been fixed.; B. Incorrect — Removing restrictions restores exposure during the patch delay.; C. Incorrect — Ignoring the maintenance plan leaves permanent remediation untracked.; D. Correct — Record the compensating mitigation and track safe permanent remediation through the maintenance window.",
    "short_explanation_en": "Record the compensating mitigation and track safe permanent remediation through the maintenance window.",
    "question_th": "ระบบควบคุมอุตสาหกรรม (ICS) เลื่อนการติดตั้งแพตช์ไปยังช่วงเวลาบำรุงรักษาและได้จำกัดการเข้าถึงผ่านเครือข่ายแล้ว ข้อใดเป็นการตอบสนองหรือข้อสรุปที่เหมาะสมที่สุด?",
    "options_th": [
      "บันทึกว่าช่องโหว่ถูกแก้ไขแล้ว",
      "ยกเลิกข้อจำกัดเครือข่าย",
      "ละเลยแผนบำรุงรักษา",
      "บันทึกมาตรการลดความเสี่ยงและติดตามการแก้ไขถาวร"
    ],
    "explanation_th": "A. ผิด — มาตรการลดความเสี่ยงไม่ได้หมายความว่าซอฟต์แวร์ที่มีช่องโหว่ได้รับการแก้ไขแล้ว; B. ผิด — การยกเลิกข้อจำกัดทำให้ระบบกลับมาเปิดรับความเสี่ยงในช่วงที่รอแพตช์; C. ผิด — การละเลยแผนบำรุงรักษาทำให้ขาดการติดตามการแก้ไขถาวร; D. ถูก — ควรบันทึกมาตรการชดเชยที่ใช้ลดความเสี่ยงและติดตามการแก้ไขถาวรอย่างปลอดภัยในช่วงบำรุงรักษา",
    "explanation_detail": {
      "correct": {
        "en": "Record the compensating mitigation and track safe permanent remediation through the maintenance window.",
        "th": "ควรบันทึกมาตรการชดเชยที่ใช้ลดความเสี่ยงและติดตามการแก้ไขถาวรอย่างปลอดภัยในช่วงบำรุงรักษา"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "A mitigation does not mean the vulnerable software has been fixed.",
          "text_th": "มาตรการลดความเสี่ยงไม่ได้หมายความว่าซอฟต์แวร์ที่มีช่องโหว่ได้รับการแก้ไขแล้ว"
        },
        {
          "letter": "B",
          "text_en": "Removing restrictions restores exposure during the patch delay.",
          "text_th": "การยกเลิกข้อจำกัดทำให้ระบบกลับมาเปิดรับความเสี่ยงในช่วงที่รอแพตช์"
        },
        {
          "letter": "C",
          "text_en": "Ignoring the maintenance plan leaves permanent remediation untracked.",
          "text_th": "การละเลยแผนบำรุงรักษาทำให้ขาดการติดตามการแก้ไขถาวร"
        }
      ],
      "exam_tip": {
        "en": "Track temporary mitigation separately from permanent vulnerability remediation.",
        "th": "ติดตามมาตรการลดความเสี่ยงชั่วคราวแยกจากการแก้ช่องโหว่ถาวร"
      }
    }
  },
  {
    "id": 1147,
    "dom": 4,
    "question": "An application needs only outbound HTTPS to one approved service. Which response or conclusion BEST fits this situation?",
    "options": [
      "Disable connection tracking",
      "Limit destination and port",
      "Allow all outbound traffic",
      "Open inbound 443 to all"
    ],
    "correct_idx": 1,
    "explanation": "A. Incorrect: Disabling connection tracking does not limit access to the approved service.\nB. Correct: Restrict outbound access to the required destination and port to apply least privilege.\nC. Incorrect: Allowing all outbound traffic exceeds the application requirement.\nD. Incorrect: Opening inbound HTTPS does not implement the required outbound restriction.",
    "short_explanation_en": "Restrict outbound access to the required destination and port to apply least privilege.",
    "question_th": "แอปพลิเคชันต้องใช้เพียง HTTPS ขาออกไปยังบริการที่อนุมัติหนึ่งแห่ง แนวทางใดเหมาะสมที่สุด?",
    "options_th": [
      "ปิดการติดตามสถานะการเชื่อมต่อ",
      "จำกัดปลายทางและพอร์ต",
      "อนุญาตทราฟฟิกขาออกทั้งหมด",
      "เปิดขาเข้าพอร์ต 443 ให้ทุกแหล่ง"
    ],
    "explanation_th": "A. ผิด — การปิดการติดตามสถานะไม่ได้จำกัดการเชื่อมต่อให้เหลือเฉพาะบริการที่อนุมัติ\nB. ถูก — จำกัดการเข้าถึงขาออกให้ตรงปลายทางและพอร์ตที่ต้องใช้ เพื่อลดสิทธิ์ให้เหลือเท่าที่จำเป็น\nC. ผิด — การอนุญาตขาออกทั้งหมดเกินความจำเป็นของแอปพลิเคชัน\nD. ผิด — การเปิด HTTPS ขาเข้าไม่ได้บังคับข้อจำกัดขาออกที่โจทย์ต้องการ",
    "explanation_detail": {
      "correct": {
        "en": "Restrict outbound access to the required destination and port to apply least privilege.",
        "th": "จำกัดการเข้าถึงขาออกให้ตรงปลายทางและพอร์ตที่ต้องใช้ เพื่อลดสิทธิ์ให้เหลือเท่าที่จำเป็น"
      },
      "incorrect": [
        {
          "letter": "A",
          "text_en": "Disabling connection tracking does not limit access to the approved service.",
          "text_th": "การปิดการติดตามสถานะไม่ได้จำกัดการเชื่อมต่อให้เหลือเฉพาะบริการที่อนุมัติ"
        },
        {
          "letter": "C",
          "text_en": "Allowing all outbound traffic exceeds the application requirement.",
          "text_th": "การอนุญาตขาออกทั้งหมดเกินความจำเป็นของแอปพลิเคชัน"
        },
        {
          "letter": "D",
          "text_en": "Opening inbound HTTPS does not implement the required outbound restriction.",
          "text_th": "การเปิด HTTPS ขาเข้าไม่ได้บังคับข้อจำกัดขาออกที่โจทย์ต้องการ"
        }
      ],
      "exam_tip": {
        "en": "Least-privilege egress rules constrain destination and service, with return traffic handled appropriately.",
        "th": "กฎขาออกตามหลักสิทธิ์เท่าที่จำเป็นจำกัดทั้งปลายทางและบริการ พร้อมจัดการทราฟฟิกตอบกลับอย่างเหมาะสม"
      }
    }
  }
];

export default questions;
