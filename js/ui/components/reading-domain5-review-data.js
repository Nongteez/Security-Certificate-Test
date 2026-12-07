export const domain5ReviewData = {
  "comparisons": [
    {
      "term": "Symmetric vs. Asymmetric Encryption",
      "text": "Symmetric ใช้กุญแจลับร่วมกันและเหมาะกับข้อมูลปริมาณมาก เช่น AES ส่วน Asymmetric ใช้คู่กุญแจสำหรับงานที่อัลกอริทึมรองรับ เช่น การตั้งกุญแจหรือการลงลายมือชื่อ การยืนยันตัวตนของคู่สื่อสารยังจำเป็น"
    },
    {
      "term": "Hashing vs. Encryption",
      "text": "Hashing สร้าง Digest ทางเดียวเพื่อเทียบความสมบูรณ์กับค่าอ้างอิงที่เชื่อถือได้ ส่วน Encryption คุ้มครองความลับและถอดกลับด้วยกุญแจตามแบบที่ใช้"
    },
    {
      "term": "TPM vs. HSM",
      "text": "TPM สนับสนุนความเชื่อถือของแพลตฟอร์ม (Measured Boot / BitLocker) มีได้ทั้ง Discrete, Integrated และ Firmware; HSM ปกป้องและใช้งานกุญแจของแอป/บริการ รูปแบบ การรับรอง และการป้องกันขึ้นกับโมดูล / TPM: platform trust; HSM: application/service key operations, with module-specific capabilities and validation."
    },
    {
      "term": "Data at Rest vs. Data in Transit vs. Data in Use",
      "text": "At Rest ปกป้องด้วย Full Disk Encryption; In Transit ปกป้องด้วย TLS/IPsec; In Use ปกป้องด้วย Secure Enclaves และ Memory Isolation"
    },
    {
      "term": "Clear vs. Purge vs. Destroy",
      "text": "Clear มุ่งต้านการกู้แบบง่าย; Purge มุ่งให้การกู้ระดับแล็บไม่อาจทำได้ในทางปฏิบัติ; Destroy เพิ่มการทำให้สื่อใช้จัดเก็บต่อไม่ได้ ทุกวิธีต้องเหมาะกับสื่อและตรวจผล / Clear targets simple recovery; Purge targets infeasible advanced recovery; Destroy also makes the media unusable. Match the method to the media and assess the outcome."
    },
    {
      "term": "Event vs. Alert vs. Incident",
      "text": "Event คือสิ่งที่สังเกตได้ทั้งปกติและผิดปกติ Alert คือสัญญาณให้ตรวจต่อ ส่วน Incident คือเหตุที่กระทบหรือคุกคามความลับ ความสมบูรณ์ หรือความพร้อมใช้ตามเกณฑ์ขององค์กร"
    },
    {
      "term": "False Positive vs. False Negative",
      "text": "False Positive คือแจ้งเตือนผิดทั้งที่ไม่มีภัย ทำให้เกิด Alert Fatigue; False Negative คือมีภัยจริงแต่ตรวจไม่พบ ซึ่งอาจทำให้ภัยดำเนินต่อ แต่ต้องประเมินผลกระทบเทียบกับการเตือนผิดตามบริบท"
    },
    {
      "term": "Tabletop Exercise (TTX) vs. Technical Testing",
      "text": "TTX ซ้อมการตัดสินใจผ่านการอภิปราย มีความเสี่ยงทางเทคนิคโดยตรงต่ำ ส่วน Technical Testing ตรวจความสามารถจริงด้วยการลงมือทดสอบในสภาพแวดล้อมที่อนุญาต เช่น Cyber Range หรือ Staging"
    },
    {
      "term": "Containment vs. Eradication",
      "text": "Containment จำกัดการลาม เช่น จำกัดเครือข่ายของเครื่องที่ได้รับผล Eradication กำจัดต้นเหตุ เช่น มัลแวร์และช่องทางที่ทำให้กลับมาได้ ส่วน Recovery คืนบริการและเฝ้าดูผล"
    },
    {
      "term": "EOL vs. EOS",
      "text": "ความหมายของ End of Life (EOL), End of Support (EOS) และ End of Sale ขึ้นกับผู้ผลิต ตรวจรอบสนับสนุนและแพตช์ของรุ่น เมื่อใช้มาตรการหลักไม่ได้ ให้ประเมินมาตรการชดเชยและแผนย้ายระบบ"
    },
    {
      "term": "Patch Management vs. Change Management",
      "text": "Patch Management คือกระบวนการอัปเดตระบบ 5 ขั้นตอน; Change Management คือการกำกับการเปลี่ยนแปลงตั้งแต่ขอ ประเมิน อนุมัติ จนทบทวน มีแบบจำลอง 7 ขั้นในบท 5.4"
    },
    {
      "term": "SAST vs. DAST",
      "text": "SAST คือการสแกนซอร์สโค้ดในระยะเริ่มต้น (Shift-Left) โดยโปรแกรมไม่ต้องทำงาน; DAST คือการทดสอบแอปพลิเคชันจากภายนอกขณะกำลังทำงานจริง"
    }
  ],
  "traps": [
    "บนคลาวด์หรือไดรฟ์เสมือน CE / Crypto-shredding อาจเหมาะเมื่อครบเงื่อนไขการเข้ารหัสและการล้างกุญแจรวมสำเนา ไม่ใช่คำตอบอัตโนมัติเพียงเพราะเข้าไม่ถึงฮาร์ดแวร์ / For cloud or virtual storage, consider CE only when encryption and key-sanitization conditions are met; lack of physical access alone does not make it sufficient.",
    "ถ้าข้อสอบถามถึงวิธีการกำจัดข้อมูลบนฮาร์ดดิสก์จานแม่เหล็กด้วยสนามแม่เหล็กเข้มข้น คำตอบคือ Degaussing แต่ห้ามตอบข้อนี้หากสื่อบันทึกเป็น SSD",
    "False Negative คือภัยจริงที่ตรวจไม่พบ ส่วน False Positive อาจสร้างภาระหรือหยุดบริการผิดพลาดได้ ต้องประเมินผลกระทบของทั้งสองตามบริบท (Assess both error types by context)",
    "เมื่อยืนยันเหตุ Ransomware แล้วและเป้าหมายคือหยุดการลาม ให้เลือก **Containment** ตามแผนและอำนาจอนุมัติ พิจารณาผลกระทบและการเก็บหลักฐานตามความเร่งด่วน",
    "**CAB** ประเมินความเสี่ยง ผลกระทบ และให้คำแนะนำ ส่วน **Change Authority** อนุมัติตามอำนาจที่องค์กรกำหนด CAB จะมีอำนาจอนุมัติเมื่อได้รับมอบหมาย",
    "ถ้าข้อสอบถามถึงเครื่องมือตรวจหาช่องโหว่ซอร์สโค้ดตั้งแต่ระยะเริ่มพัฒนา (Shift-Left) คำตอบคือ SAST (Static Application Security Testing)",
    "ถ้าข้อสอบถามถึงการเดินตามหลังพนักงานผ่านประตูความปลอดภัย คำตอบคือ Tailgating หรือ Piggybacking",
    "ลายมือชื่อดิจิทัลใช้ Private Key ลงนาม และใช้ Public Key ที่สัมพันธ์กันและเชื่อถือได้ตรวจเอกสารกับลายมือชื่อ ไม่ใช่สูตรทั่วไปว่าเข้ารหัสแฮชแล้วถอดรหัสด้วย Public Key / Sign with the private key; verify the document and signature with the corresponding trusted public key. Signing alone provides no confidentiality."
  ],
  "cues": [
    {
      "term": "Encryption",
      "text": "ปกป้องความลับ (Confidentiality) ด้วยการแปลง Plaintext &rarr; Ciphertext"
    },
    {
      "term": "Hash",
      "text": "การตรวจสอบความสมบูรณ์ทางเดียว (One-way Integrity Check) ไม่สามารถถอดรหัสกลับได้"
    },
    {
      "term": "Digital Signature",
      "text": "ตรวจความสมบูรณ์และสนับสนุนหลักฐานแหล่งที่มาเมื่อเชื่อถือ Public Key และการควบคุม Private Key ไม่คุ้มครองความลับ / Integrity and origin evidence depend on trusted key association and custody; no confidentiality."
    },
    {
      "term": "HSM",
      "text": "อุปกรณ์ฮาร์ดแวร์ความปลอดภัยสูงเฉพาะทางสำหรับจัดเก็บและประมวลผลกุญแจเข้ารหัสลับ"
    },
    {
      "term": "Logging",
      "text": "การบันทึกเหตุการณ์ (Record Events) ลงในแฟ้มข้อมูล"
    },
    {
      "term": "Monitoring",
      "text": "การเฝ้าสังเกตและประเมินพฤติกรรม (Observe &amp; Evaluate) จากข้อมูล Log"
    },
    {
      "term": "SIEM",
      "text": "รวม Log จากทุกแหล่งและทำ Event Correlation เพื่อตรวจจับภัยคุกคาม"
    },
    {
      "term": "DLP",
      "text": "ควบคุมและป้องกันการรั่วไหลของข้อมูลความลับออกนอกองค์กร"
    },
    {
      "term": "SNMP Trap",
      "text": "อุปกรณ์เครือข่ายส่งข้อความเตือนฉับพลันหาเซิร์ฟเวอร์บริหารจัดการโดยไม่ต้องรอถาม"
    },
    {
      "term": "Triage",
      "text": "การคัดกรองและจัดลำดับความเร่งด่วนของการแจ้งเตือนภัย"
    },
    {
      "term": "Event Correlation",
      "text": "การเชื่อมเหตุการณ์ที่สัมพันธ์กันเพื่อสร้างสมมติฐานให้ตรวจสอบ"
    },
    {
      "term": "CTI (Cyber Threat Intelligence)",
      "text": "ข่าวกรองภัยคุกคามที่ผ่านการวิเคราะห์เพื่อใช้ตัดสินใจ"
    },
    {
      "term": "IOC (Indicator of Compromise)",
      "text": "ร่องรอยทางดิจิทัลที่อาจบ่งชี้การบุกรุกและต้องตรวจบริบท"
    },
    {
      "term": "MITRE Tactic",
      "text": "ทำไม (WHY / Attacker's Tactical Goal)"
    },
    {
      "term": "MITRE Technique",
      "text": "อย่างไร (HOW / Specific Method Used)"
    },
    {
      "term": "IR Preparation",
      "text": "การเตรียมความพร้อมล่วงหน้า (นโยบาย, ทีม CSIRT, Playbook, เครื่องมือ)"
    },
    {
      "term": "Detection &amp; Analysis",
      "text": "การตรวจจับ ยืนยันภัย และประเมินขอบเขตความเสียหาย"
    },
    {
      "term": "Containment",
      "text": "การจำกัดวงความเสียหายและหยุดยั้งการแพร่กระจาย (ดึงสาย LAN, กักกันโฮสต์)"
    },
    {
      "term": "Eradication",
      "text": "การกำจัดต้นตอ มัลแวร์ แบ็คดอร์ และอุดช่องโหว่ความปลอดภัย"
    },
    {
      "term": "Recovery",
      "text": "การกู้คืนระบบงานและข้อมูลจาก Clean Backup กลับมาให้บริการอย่างปลอดภัย"
    },
    {
      "term": "Post-Incident Review",
      "text": "การประชุมถอดบทเรียน (Lessons Learned) เพื่อปรับปรุงแผน IRP"
    },
    {
      "term": "Tabletop Exercise",
      "text": "การฝึกซ้อมแผนแบบอภิปรายจำลองสถานการณ์ในห้องประชุม (Discussion-based)"
    },
    {
      "term": "Technical Testing",
      "text": "การลงมือปฏิบัติทดสอบมาตรการและระบบงานจริงในสภาพแวดล้อมควบคุม"
    },
    {
      "term": "Asset Lifecycle",
      "text": "วงจรชีวิตสินทรัพย์ตั้งแต่ Plan &rarr; Acquire &rarr; Deploy &rarr; Maintain / Monitor (ทำคู่ขนานและวนซ้ำได้) &rarr; Dispose"
    },
    {
      "term": "EOL / EOS",
      "text": "ตรวจคำนิยามของผู้ผลิตและช่วงเวลาที่ผลิตภัณฑ์แต่ละรุ่นได้รับบริการหรือแพตช์"
    },
    {
      "term": "Compensating Controls",
      "text": "มาตรการควบคุมชดเชยเพื่อบรรเทาความเสี่ยงเมื่อไม่สามารถใช้มาตรการหลักได้"
    },
    {
      "term": "Baseline",
      "text": "ค่าการตั้งค่าความมั่นคงปลอดภัยขั้นต่ำที่ได้รับอนุมัติ (Desired State)"
    },
    {
      "term": "Configuration Drift",
      "text": "ค่าจริงต่างจาก Approved Baseline อาจเกิดทันทีหรือสะสม แม้จากการเปลี่ยนที่อนุมัติแต่ยังไม่ได้ปรับ Baseline"
    },
    {
      "term": "Patch Management",
      "text": "กระบวนการอุดช่องโหว่ 5 ขั้นตอน (Identify &rarr; Assess &rarr; Test &rarr; Deploy &rarr; Verify)"
    },
    {
      "term": "Change Management",
      "text": "แบบจำลองควบคุมการเปลี่ยนแปลง 7 ขั้น โดยผู้มีอำนาจอนุมัติตามนโยบายและ CAB ให้คำแนะนำ"
    },
    {
      "term": "Blue Team",
      "text": "ฝ่ายตั้งรับ เฝ้าระวัง และตอบสนองต่อเหตุการณ์ (Defenders)"
    },
    {
      "term": "Red Team",
      "text": "ฝ่ายรุก จำลองบทบาทเป็นแฮกเกอร์จริงเพื่อทดสอบระบบ (Attackers)"
    },
    {
      "term": "Purple Team",
      "text": "ผสานความร่วมมือระหว่าง Red และ Blue เพื่อยกระดับการตรวจจับ"
    },
    {
      "term": "Vulnerability Scanning",
      "text": "การใช้เครื่องมืออัตโนมัติตรวจหาช่องโหว่ที่รู้จัก (Known Weaknesses)"
    },
    {
      "term": "Penetration Testing",
      "text": "การจำลองการโจมตีที่ได้รับอนุญาตเพื่อพิสูจน์การเจาะระบบได้จริง (Exploitability)"
    },
    {
      "term": "SAST",
      "text": "การสแกนวิเคราะห์ซอร์สโค้ดโดยไม่ต้องรันโปรแกรม (White-box / At Rest)"
    },
    {
      "term": "DAST",
      "text": "การทดสอบแอปพลิเคชันขณะกำลังทำงานจริงผ่านเครือข่าย (Black-box / In Runtime)"
    },
    {
      "term": "Threat Modeling",
      "text": "การวิเคราะห์ภัยคุกคามในระยะออกแบบระบบ (Design Phase) ก่อนเขียนโค้ด"
    },
    {
      "term": "Physical Pentest",
      "text": "การทดสอบความแข็งแกร่งของมาตรการควบคุมทางกายภาพ (รั้ว ประตู ล็อค)"
    },
    {
      "term": "Phishing",
      "text": "การหลอกลวงผ่านการสื่อสาร (อีเมล, SMS) เพื่อให้เหยื่อเปิดเผยข้อมูล"
    },
    {
      "term": "Tailgating",
      "text": "การแอบเดินตามหลังผู้มีสิทธิ์ผ่านประตูความปลอดภัยเข้าสู่พื้นที่หวงห้าม"
    },
    {
      "term": "Impersonation",
      "text": "การแอบอ้างสวมรอยเป็นบุคคลอื่น (เช่น ช่างไอที) เพื่อขอเข้าถึงระบบ"
    }
  ],
  "cases": [
    {
      "id": "1",
      "html": "\r\n<h5>01 · Data Sanitization &amp; NIST SP 800-88</h5>\r\n<p>โรงพยาบาลจะบริจาค SSD ที่เคยเก็บข้อมูลผู้ป่วย ต้องการให้การกู้ข้อมูลระดับแล็บไม่อาจทำได้ในทางปฏิบัติและให้ไดรฟ์ยังใช้ต่อได้ โดยต้องตรวจวิธีที่รุ่นนั้นรองรับและยอมรับผลตามนโยบายก่อนส่งต่อ / A hospital plans to donate a patient-data SSD. It needs infeasible advanced recovery while retaining usability, subject to a supported technique and an accepted sanitization outcome.</p>\r\n<p><strong>ตาม NIST SP 800-88 Rev. 2 วิธีใดตรงกับเป้าหมายของกรณีนี้? / Which sanitization method matches this case's goal?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Purge (ใช้เทคนิคที่เหมาะกับ SSD และตรวจผลแล้ว / SSD-appropriate technique with verified and validated results)</strong></p><p>Purge ตรงกับเป้าหมายการกู้ระดับแล็บและการใช้สื่อต่อ ต้องเลือกเทคนิคที่ SSD รองรับ โดย CE ใช้ได้เมื่อครบเงื่อนไขการเข้ารหัสและกุญแจ การ Degauss ไม่ใช้กับ SSD และชื่อ Secure Erase อย่างเดียวไม่พิสูจน์ผล ต้อง Verification และ Validation ก่อนยอมรับ / Purge matches the advanced-recovery goal while aiming to retain usability. Select a supported SSD technique; CE requires appropriate encryption and key conditions. Degaussing is unsuitable for SSDs, and a Secure Erase label alone is not proof. Verify completion and validate effectiveness.</p></details>\r\n"
    },
    {
      "id": "2",
      "html": "\r\n<h5>02 · Data States &amp; Cryptographic Controls</h5>\r\n<p>ธนาคารพาณิชย์กำหนดนโยบายความมั่นคงปลอดภัยว่า หากเครื่องคอมพิวเตอร์แล็ปท็อปของพนักงานสูญหายหรือถูกขโมย ผู้ที่ได้เครื่องไปจะต้องไม่สามารถอ่านไฟล์เอกสารสัญญาหรือข้อมูลบัญชีลูกค้าที่บันทึกอยู่บนฮาร์ดดิสก์ได้เลย แม้จะถอดฮาร์ดดิสก์ไปต่อกับคอมพิวเตอร์เครื่องอื่นก็ตาม</p>\r\n<p><strong>มาตรการควบคุมความมั่นคงปลอดภัยข้อมูลในสถานะใด (Data State) และเทคโนโลยีใดที่ตอบโจทย์ความต้องการนี้โดยตรง?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Data at Rest Protection — Full Disk Encryption (FDE / BitLocker)</strong></p><p>ข้อมูลที่ถูกบันทึกลงบนไดรฟ์จัดอยู่ในสถานะ Data at Rest (ข้อมูลขณะพักหรือจัดเก็บ) การป้องกันที่ตรงจุดที่สุดคือ Full Disk Encryption (FDE) เช่น BitLocker หรือการใช้ Self-Encrypting Drives (SED) ซึ่งจะเข้ารหัสทั้งไดรฟ์ด้วยอัลกอริทึมที่แข็งแกร่ง (AES) ทำให้หากไม่มีกุญแจถอดรหัส ข้อมูลในสื่อบันทึกจะไม่สามารถเปิดอ่านได้เลย</p></details>\r\n"
    },
    {
      "id": "3",
      "html": "\r\n<h5>03 · Hybrid Cryptography &amp; Key Exchange</h5>\r\n<p>ในการออกแบบระบบโอนถ่ายไฟล์ความลับทางธุรกิจขนาดใหญ่ (10 GB) ข้ามเครือข่ายอินเทอร์เน็ต ทีมวิศวกรต้องการทั้งความเร็วในการประมวลผลสูง และความปลอดภัยสูงสุดในการส่งมอบกุญแจลับระหว่างต้นทางและปลายทางโดยที่ไม่มีกุญแจหลุดออกไประหว่างทาง</p>\r\n<p><strong>สถาปัตยกรรมการเข้ารหัสแบบใดที่นำข้อดีของการเข้ารหัสแบบสมมาตร (Symmetric) และแบบอสมมาตร (Asymmetric) มารวมกันเพื่อตอบโจทย์นี้?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Hybrid Encryption (การเข้ารหัสแบบผสมผสาน)</strong></p><p>Hybrid Encryption นำจุดเด่นของทั้งสองระบบมาประสานกัน: ใช้กลไกอสมมาตรที่มีการยืนยันตัวตนสำหรับตั้งกุญแจเซสชัน อาจส่งกุญแจแบบ RSA ในบางแบบหรือร่วมสร้างความลับด้วย ECDHE จากนั้นใช้กลไกสมมาตร เช่น AES-GCM สำหรับไฟล์ขนาดใหญ่ ประสิทธิภาพขึ้นกับกลไกและระบบ</p></details>\r\n"
    },
    {
      "id": "4",
      "html": "\r\n<h5>04 · Hardware Security Modules (HSM) vs. TPM</h5>\r\n<p>ศูนย์ข้อมูลของสถาบันการเงินต้องการระบบสร้าง ปกป้อง และบริหาร Root CA Keys และ Financial Transaction Keys สำหรับบริการหลายระบบ โดยต้องเลือกรุ่นที่รองรับภาระงานและมีใบรับรอง FIPS 140-3 ตรงตามข้อกำหนดของกรณีนี้ / A financial institution needs shared CA/payment-key operations and must select a module whose capacity and FIPS 140-3 validation meet this case's requirements.</p>\r\n<p><strong>อุปกรณ์รักษาความมั่นคงปลอดภัยระดับฮาร์ดแวร์ชนิดใดที่เหมาะสมที่สุดสำหรับศูนย์ข้อมูลแห่งนี้?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Hardware Security Module (HSM)</strong></p><p>HSM เหมาะกับงานกุญแจของบริการในกรณีนี้ แต่ต้องตรวจความสามารถและใบรับรองของโมดูลที่เลือก ส่วน TPM เน้นความเชื่อถือและกุญแจของแพลตฟอร์ม ไม่ได้จำกัดเฉพาะชิปแยกบนเมนบอร์ด / An HSM fits this service-key use case; verify the selected module's capabilities and certificate. A TPM focuses on platform trust and keys and need not be a discrete motherboard chip.</p></details>\r\n"
    },
    {
      "id": "5",
      "html": "\r\n<h5>05 · SIEM &amp; Log Correlation</h5>\r\n<p>ระบบไฟร์วอลล์ตรวจพบการพยายามเชื่อมต่อผิดปกติจากอินเทอร์เน็ต แต่บันทึกเป็นเหตุการณ์ระดับต่ำ ขณะเดียวกันเครื่องเซิร์ฟเวอร์ Active Directory บันทึกการล็อกอินล้มเหลวติดต่อกัน 50 ครั้ง และเครื่องปลายทางของฝ่ายบัญชีตรวจพบการรันคำสั่ง PowerShell ที่น่าสงสัย</p>\r\n<p><strong>ระบบความมั่นคงปลอดภัยใดทำหน้าที่รวบรวมบันทึกเหตุการณ์ (Log Aggregation) จากอุปกรณ์ที่หลากหลายเหล่านี้มาวิเคราะห์ความสัมพันธ์ (Event Correlation) เพื่อแจ้งเตือนการโจมตีภาพรวม?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>SIEM (Security Information and Event Management)</strong></p><p>SIEM ทำหน้าที่รวบรวมข้อมูล Log จากแหล่งข้อมูลที่หลากหลาย (Firewall, AD, Endpoint, Network Devices) เข้าสู่ศูนย์กลาง และใช้กฎเกณฑ์ความสัมพันธ์ (Correlation Rules) ตรวจจับรูปแบบพฤติกรรมที่หากมองแยกกันจะไม่พบความผิดปกติ แล้วสร้างสมมติฐานให้ตรวจซ้ำด้วยเวลา ตัวตน เครื่องต้นทาง และหลักฐานประกอบ</p></details>\r\n"
    },
    {
      "id": "6",
      "html": "\r\n<h5>06 · Security Alert Triage &amp; Alert Fatigue</h5>\r\n<p>เจ้าหน้าที่ศูนย์เฝ้าระวังความมั่นคงปลอดภัย (SOC) ได้รับการแจ้งเตือนจากระบบตรวจจับมากกว่า 5,000 ครั้งต่อวัน โดยพบว่ามากกว่า 95% เป็นการแจ้งเตือนกิจกรรมปกติของระบบ ส่งผลให้นักวิเคราะห์ทำงานหนักเกินไปและมองข้ามการแจ้งเตือนภัยคุกคามจริงที่แฝงเข้ามา</p>\r\n<p><strong>การเตือนกิจกรรมปกติว่าเป็นภัย (False Positive) สะสมทำให้เกิดอะไร และเหตุใดต้องประเมินผลกระทบของ False Positive กับ False Negative ตามบริบท?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>False Positive ที่สะสมอาจทำให้ Alert Fatigue; False Negative คือภัยจริงที่ไม่ถูกตรวจพบ ความรุนแรงของทั้งสองขึ้นกับผลกระทบและบริบท</strong></p><p>False Positive ที่สะสมอาจทำให้เจ้าหน้าที่ล้าและพลาดสัญญาณสำคัญ ขณะที่ False Negative ปล่อยให้ภัยจริงดำเนินต่อโดยไม่ถูกตรวจพบ ทั้งสองอาจรุนแรงได้ ต้องพิจารณาผลกระทบ ความเชื่อมั่น และความสำคัญของระบบ / False positives can cause fatigue or unnecessary disruption; false negatives leave real threats undetected. Assess impact and context rather than assuming one type is always worst.</p></details>\r\n"
    },
    {
      "id": "7",
      "html": "\r\n<h5>07 · MITRE ATT&amp;CK Taxonomy: Tactics vs. Techniques</h5>\r\n<p>ในรายงานการวิเคราะห์ภัยคุกคามขั้นสูง ผู้เชี่ยวชาญระบุว่า \"ผู้โจมตีพยายามดำเนินการในเป้าหมาย Lateral Movement (การเคลื่อนที่ในแนวราบ) โดยใช้วิธีการ Pass-the-Hash เพื่อขยายขอบเขตการเข้าถึงเซิร์ฟเวอร์เครื่องอื่นในโดเมน\"</p>\r\n<p><strong>ตามโครงสร้างของ MITRE ATT&amp;CK Framework คำว่า \"Lateral Movement\" และ \"Pass-the-Hash\" จัดอยู่ในหมวดหมู่ใดตามลำดับ?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Lateral Movement คือ Tactic ส่วน Pass the Hash (T1550.002) เป็น Sub-technique ของ Use Alternate Authentication Material (T1550)</strong></p><p>ใน MITRE ATT&amp;CK: Tactics คือ \"ทำไม\" หรือเป้าหมายทางยุทธวิธีของศัตรู (เช่น Initial Access, Persistence, Lateral Movement, Exfiltration) ส่วน Techniques คือ \"ทำอย่างไร\" หรือเทคนิควิธีการเฉพาะที่ศัตรูใช้เพื่อให้บรรลุเป้าหมายทางยุทธวิธีนั้น Phishing เป็นตัวอย่าง Technique ส่วน Pass the Hash และ DLL Side-Loading เป็นตัวอย่างที่จำแนกแบบเจาะจงถึงระดับ Sub-technique</p></details>\r\n"
    },
    {
      "id": "8",
      "html": "\r\n<h5>08 · Incident Response Lifecycle: Containment</h5>\r\n<p>ศูนย์ SOC ตรวจพบว่าคอมพิวเตอร์ของฝ่ายทรัพยากรบุคคลเครื่องหนึ่งติดมัลแวร์เรียกค่าไถ่ (Ransomware) และกำลังพยายามเข้ารหัสไฟล์แชร์ในเครือข่าย เจ้าหน้าที่จึงตัดการเชื่อมต่อสาย LAN และปิดสัญญาณ Wi-Fi ของเครื่องดังกล่าวทันที ก่อนที่จะเริ่มกระบวนการสแกนและลบมัลแวร์</p>\r\n<p><strong>การตัดการเชื่อมต่อเครือข่ายเพื่อหยุดยั้งการแพร่กระจายของมัลแวร์ จัดอยู่ในขั้นตอนใดของวงจรการตอบสนองต่อเหตุการณ์ความมั่นคงปลอดภัย (Incident Response Lifecycle)?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Containment (การควบคุมและจำกัดขอบเขตความเสียหาย)</strong></p><p>ขั้นตอน Containment มีเป้าหมายเพื่อจำกัดรัศมีความเสียหาย (Blast Radius) และป้องกันไม่ให้ภัยคุกคามลุกลามไปยังระบบอื่น เช่น การกักกันโฮสต์ (Isolate Host) หรือปิดพอร์ตเชื่อมต่อ Eradication กำจัดต้นเหตุ และ Recovery คืนบริการจากข้อมูลสำรองที่ตรวจแล้ว กิจกรรมอาจคาบเกี่ยวหรือย้อนกลับตามผลตรวจและขอบเขตเหตุ</p></details>\r\n"
    },
    {
      "id": "9",
      "html": "\r\n<h5>09 · Incident Response Exercises: Tabletop vs. Technical</h5>\r\n<p>ผู้บริหารระดับสูง ฝ่ายกฎหมาย ฝ่ายประชาสัมพันธ์ และทีมไอที นัดประชุมร่วมกันในห้องประชุมใหญ่เพื่อจำลองสถานการณ์สมมุติว่าบริษัทถูกขโมยฐานข้อมูลลูกค้าและถูกขู่กรรโชก โดยผู้เข้าร่วมประชุมได้ร่วมกันหารือถึงบทบาทหน้าที่ ช่องทางการสื่อสาร และกระบวนการตัดสินใจตามแผน IRP โดยไม่มีการแตะต้องระบบคอมพิวเตอร์จริง</p>\r\n<p><strong>การฝึกซ้อมแผนการตอบสนองต่อเหตุการณ์ในรูปแบบการอภิปรายจำลองสถานการณ์เช่นนี้ เรียกว่าอะไร?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Tabletop Exercise (TTX) — การฝึกซ้อมบนโต๊ะหรือการซ้อมแบบจำลองการอภิปราย</strong></p><p>Tabletop Exercise (TTX) เป็นการฝึกซ้อมตามสถานการณ์จำลองเชิงอภิปราย (Discussion-based) ในห้องประชุม เพื่อทดสอบความเข้าใจในบทบาท อำนาจการตัดสินใจ และขั้นตอนประสานงานตามแผน IRP โดยมีความเสี่ยงทางเทคนิคต่อบริการจริงโดยตรงต่ำ ส่วน Technical Testing / Simulation ให้ทีมลงมือในสภาพแวดล้อมทดสอบที่ได้รับอนุญาต</p></details>\r\n"
    },
    {
      "id": "10",
      "html": "\r\n<h5>10 · Asset Protection &amp; EOL Compensating Controls</h5>\r\n<p>โรงงานผลิตแห่งหนึ่งมีเครื่องควบคุมสายการผลิตที่ใช้ระบบปฏิบัติการรุ่นเก่าซึ่งผู้ผลิตประกาศสิ้นสุดการสนับสนุน (End of Support - EOS) และไม่มีแพตช์ความปลอดภัยอีกต่อไป แต่โรงงานยังไม่สามารถเปลี่ยนเครื่องใหม่ได้เนื่องจากมูลค่าเครื่องจักรสูงมาก</p>\r\n<p><strong>มาตรการควบคุมชดเชย (Compensating Control) ใดที่มีประสิทธิภาพสูงสุดในการปกป้องอุปกรณ์ EOS นี้จากการถูกโจมตีผ่านเครือข่าย?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>Network Segmentation / Isolation (การแบ่งแยกเครือข่ายและกักกันระบบอย่างเข้มงวด)</strong></p><p>เมื่ออุปกรณ์เข้าสู่สภาวะ EOL/EOS และไม่สามารถอัปเดตแพตช์ความปลอดภัยได้ องค์กรต้องบังคับใช้ Compensating Controls โดยในกรณีนี้การแบ่งโซนร่วมกับ ACL หรือ Firewall และจำกัดทางเข้าช่วยลดการเปิดรับภัย การมี VLAN อย่างเดียวไม่บังคับนโยบายและยังต้องแก้ต้นเหตุหรือย้ายระบบ</p></details>\r\n"
    },
    {
      "id": "11",
      "html": "\r\n<h5>11 · Patch Management &amp; Change Advisory Board (CAB)</h5>\r\n<p>ผู้ดูแลระบบเซิร์ฟเวอร์ได้รับแจ้งช่องโหว่วิกฤตระดับ 9.8 บนเว็บแอปพลิเคชัน จึงรีบทดสอบแพตช์บนเซิร์ฟเวอร์ทดสอบ (Staging Environment) จากนั้นจัดทำเอกสารคำขอเปลี่ยนแปลง (RFC) พร้อมแผนการย้อนกลับ (Rollback Plan) เพื่อเสนอต่อคณะกรรมการเพื่อขออนุมัติติดตั้งในช่วงเวลาบำรุงรักษาระบบ (Maintenance Window)</p>\r\n<p><strong>คณะกรรมการใดช่วยประเมินผลกระทบ ความเสี่ยง และแผนย้อนกลับเพื่อเสนอความเห็นต่อผู้มีอำนาจอนุมัติ?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>CAB (Change Advisory Board) — คณะกรรมการที่ปรึกษาการเปลี่ยนแปลง</strong></p><p>CAB เป็นคณะกรรมการสหสาขาวิชาชีพที่ทำหน้าที่ประเมินคำขอเปลี่ยนแปลง (Request for Change - RFC) ในแง่ของความเสี่ยงต่อธุรกิจ ผลกระทบต่อระบบงาน และความพร้อมของแผนย้อนกลับ (Rollback Plan) จากนั้นผู้ที่เป็น Change Authority ตามนโยบายตัดสินใจอนุมัติหรือปฏิเสธ</p></details>\r\n"
    },
    {
      "id": "12",
      "html": "\r\n<h5>12 · Security Testing: SAST vs. DAST</h5>\r\n<p>ในกระบวนการพัฒนาซอฟต์แวร์ตามแนวคิด DevSecOps ทีมพัฒนาต้องการตรวจหาช่องโหว่ความปลอดภัย เช่น ข้อผิดพลาดในการเขียนโปรแกรม (Insecure Coding Practices) และข้อบกพร่อง SQL Injection ตั้งแต่ระยะเริ่มต้นที่เขียนโค้ดเสร็จ โดยไม่จำเป็นต้องคอมไพล์หรือเปิดให้แอปพลิเคชันทำงาน</p>\r\n<p><strong>เครื่องมือและวิธีการทดสอบความมั่นคงปลอดภัยของแอปพลิเคชันแบบใดที่ตอบโจทย์การทดสอบซอร์สโค้ดในระยะต้นนี้?</strong></p>\r\n<details class=\"re-self-check\"><summary>ดูคำตอบและเหตุผล</summary><p><strong>SAST (Static Application Security Testing) — การทดสอบความปลอดภัยของแอปพลิเคชันแบบสถิต</strong></p><p>SAST เป็นการทดสอบแบบ White-box ที่วิเคราะห์ซอร์สโค้ด (Source Code) หรือไบนารีโดยตรงในขณะที่โปรแกรมยังไม่ทำงาน (At Rest) สอดคล้องกับแนวคิด \"Shift-Left\" ที่ตรวจพบช่องโหว่ได้ตั้งแต่เนิ่น ๆ ต่างจาก DAST ที่เป็นการทดสอบแบบ Black-box ซึ่งต้องรอให้แอปพลิเคชันรันทำงานจริงเพื่อทดสอบการตอบสนองผ่านเครือข่าย</p></details>\r\n"
    }
  ],
  "integrated": [
    "\r\n<summary>A · Account Compromise (การถูกยึดครองบัญชีและการวิเคราะห์แบบบูรณาการ)</summary>\r\n- **สถานการณ์:** ตรวจพบการพยายามล็อกอินล้มเหลวหลายสิบครั้ง ตามด้วยการล็อกอินสำเร็จ การยกระดับสิทธิ์ผ่าน PowerShell และการเข้าถึงไฟล์ข้อมูลการเงินลับ\r\n- **ขั้นตอนการวิเคราะห์และรับมือ:**\r\n  1. *Authentication Logs* เป็นหลักฐานเริ่มต้นของสมมติฐานการเดารหัสผ่าน\r\n  2. *SIEM Event Correlation* เชื่อมกิจกรรมทั้ง 4 ตามบัญชี โฮสต์ และเวลาเพื่อสร้างสมมติฐาน แล้วตรวจว่าได้รับอนุญาตหรือไม่\r\n  3. *Triage* ตรวจบทบาท ขอบเขต และผลกระทบ การเข้าถึงสิทธิ์ผู้ดูแลเป็นปัจจัยหนึ่ง ให้ระดับ P1 เมื่อหลักฐานและเกณฑ์ขององค์กรรองรับ\r\n  4. *Containment:* เมื่ออนุมัติและประเมินผลแล้ว ระงับบัญชีหรือตัดเซสชันที่เกี่ยวข้องเพื่อจำกัดเหตุ\r\n  5. *Eradication:* บังคับรีเซ็ตรหัสผ่าน เปิดใช้งาน MFA และลบสคริปต์อันตราย\r\n  6. *Recovery:* คืนสิทธิ์การใช้งานที่ปลอดภัย และตรวจสอบความถูกต้องของไฟล์\r\n  7. *Post-Incident Review:* ปรับปรุงนโยบายรหัสผ่านและสร้างกฎ SIEM ตรวจจับการสุ่มรหัสผ่าน\r\n\r\n",
    "\r\n<summary>B · EOL Server ถูกพบช่องโหว่วิกฤต (Legacy Server Vulnerability Management)</summary>\r\n- **สถานการณ์:** เซิร์ฟเวอร์ฐานข้อมูลเก่าของระบบบัญชีหมดอายุการสนับสนุน (EOS) ผู้ผลิตไม่ทำแพตช์อุดช่องโหว่อีกต่อไป แต่ยังไม่สามารถเปลี่ยนเครื่องได้เนื่องจากความซับซ้อนของซอฟต์แวร์\r\n- **ขั้นตอนการวิเคราะห์และรับมือ:**\r\n  1. *Asset Inventory* ชี้เป้าว่าระบบนี้เป็นสินทรัพย์ที่มีความสำคัญทางธุรกิจสูง\r\n  2. *Compensating Controls:* ดำเนินการตัดขาดเซิร์ฟเวอร์ออกจากอินเทอร์เน็ตทันที (Network Segmentation) และอนุญาตให้เฉพาะเครื่องเซิร์ฟเวอร์แอปพลิเคชันที่ระบุไอพีไว้เข้าถึงได้เท่านั้น\r\n  3. เพิ่มระดับการเฝ้าระวัง *Enhanced Logging &amp; Monitoring* ส่ง Log ตรงเข้า SIEM ตลอด 24 ชั่วโมง\r\n  4. นำแผนการย้ายระบบ (Migration Plan) เข้าสู่กระบวนการ *Change Management* เพื่อวางกรอบเวลาปลดระวางถาวร\r\n\r\n",
    "\r\n<summary>C · Deployment ทำให้เกิด Configuration Drift บนไฟร์วอลล์ (Firewall Drift Remediation)</summary>\r\n- **สถานการณ์:** มีการเปิดพอร์ตบริการทดสอบบนไฟร์วอลล์สู่สาธารณะเพื่อแก้ปัญหาด่วน แต่วิศวกรลืมปิดพอร์ตหลังจากทดสอบเสร็จ\r\n- **ขั้นตอนการวิเคราะห์และรับมือ:**\r\n  1. *Configuration Baseline* ระบุไว้ชัดเจนว่าพอร์ตดังกล่าวต้องปิดใช้งานสู่ภายนอก\r\n  2. การตรวจสอบ *Configuration Audit* อัตโนมัติตรวจพบความเบี่ยงเบน (Configuration Drift)\r\n  3. ตรวจสอบระบบ *Change Management* พบว่าไม่มีเอกสาร RFC อนุมัติการเปิดพอร์ตนี้\r\n  4. ดำเนินการปิดพอร์ตดังกล่าวให้กลับคืนสู่ค่ามาตรฐานความปลอดภัยทันที\r\n  5. บันทึกรายงานข้อผิดพลาดและทบทวนระเบียบวินัยการเปลี่ยนแปลงระบบ\r\n\r\n",
    "\r\n<summary>D · การทดสอบความปลอดภัยของ Web Application ก่อน Go-Live (SDLC Security Testing)</summary>\r\n- **สถานการณ์:** ธนาคารเตรียมเปิดตัวแอปพลิเคชัน Mobile Banking ตัวใหม่\r\n- **ขั้นตอนการวิเคราะห์และรับมือ:**\r\n  1. *Threat Modeling:* ดำเนินการตั้งแต่ช่วงออกแบบ (Design Phase) เพื่อระบุความเสี่ยง Account Takeover และ Credential Theft\r\n  2. *SAST:* สแกนซอร์สโค้ดในระหว่างพัฒนา เพื่อค้นหาจุดบกพร่อง Insecure Coding และ Hardcoded Secrets\r\n  3. *DAST:* ทดสอบแอปพลิเคชันขณะรันบน Staging เพื่อตรวจสอบ Session Management และ Input Validation\r\n  4. *Vulnerability Scanning:* ตรวจสอบเวอร์ชันของ Web Server และ Open Source Libraries\r\n  5. *Penetration Testing:* ว่าจ้างผู้เชี่ยวชาญอิสระเจาะระบบตามขอบเขตที่ได้รับอนุญาตเพื่อพิสูจน์การบุกรุกจริง\r\n\r\n",
    "\r\n<summary>E · การฝึกซ้อมแบบ Purple Team เมื่อระบบตรวจจับไม่พบ (Collaborative Retesting)</summary>\r\n- **สถานการณ์:** Red Team จำลองการขโมยรหัสผ่าน (Credential Dumping) แต่ Blue Team ไม่พบการแจ้งเตือนบน SIEM\r\n- **ขั้นตอนการวิเคราะห์และรับมือ:**\r\n  1. Red Team ชี้แจงลำดับคำสั่งและเวลาที่ใช้โจมตีให้ Blue Team ทราบ\r\n  2. ทั้งสองทีมตรวจสอบ Log พบว่าเครื่องปลายทางไม่ได้เปิดการบันทึก Audit Process Creation\r\n  3. Blue Team เปิดใช้งานการบันทึก Log และเขียนกฎ Correlation Rule ดักจับพฤติกรรมบน SIEM\r\n  4. Red Team ทำการจำลองการโจมตีซ้ำ (Retest)\r\n  5. Blue Team ยืนยันว่าหน้าจอ SIEM มีการแจ้งเตือน Alert เกิดขึ้นอย่างถูกต้องและรวดเร็ว\r\n\r\n"
  ],
  "processes": [
    {
      "term": "Incident Response Teaching Model (6 กิจกรรม):",
      "text": " Preparation &rarr; Detection &amp; Analysis &rarr; Containment &rarr; Eradication &rarr; Recovery &rarr; Post-Incident Review เป็นภาพช่วยเรียน กิจกรรมอาจคาบเกี่ยวหรือย้อนกลับ ไม่ใช่ลำดับมาตรฐานบังคับ / A learning aid; activities can overlap or be revisited, rather than a mandatory standard sequence."
    },
    {
      "term": "Patch Management Process (5 ขั้นตอน):",
      "text": " Identify &rarr; Assess &rarr; Test &rarr; Deploy &rarr; Verify"
    },
    {
      "term": "Change Management Process (7 ขั้นตอน):",
      "text": " Request &rarr; Assess &rarr; Review &amp; Approve (Change Authority ตามนโยบาย) &rarr; Schedule &rarr; Test &rarr; Implement &rarr; Post-Implementation Review (PIR)"
    },
    {
      "term": "Asset Lifecycle Management (6 ขั้นตอน):",
      "text": " Plan &rarr; Acquire &rarr; Deploy &rarr; Maintain &amp; Monitor (ทำคู่ขนานตลอดอายุการใช้งาน) &rarr; Dispose"
    },
    {
      "term": "Purple Team Collaborative Loop (5 ขั้นตอน):",
      "text": " Simulate Attack &rarr; Observe Detection &rarr; Identify Gaps &rarr; Improve Controls &rarr; Retest &amp; Validate"
    }
  ]
};
