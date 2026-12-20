// Handcrafted bilingual definitions for Domain 5 Vocabulary 300 — Objectives 5.1, 5.2, and 5.3 (102 new terms).
// Tuple format: [definition_en, explanation_th, example_en, example_th, exam_relevance?, exam_relevance_th?, confused_with?]
export const defsA = {
  // === 5.1 Data Security (38) ===
  V003: [
    'A data classification level for information approved for unrestricted external release with minimal confidentiality impact.',
    'ระดับชั้นข้อมูลที่องค์กรอนุมัติให้เปิดเผยต่อสาธารณะได้โดยทั่วไป แม้อาจยังต้องปกป้องความครบถ้วน (Integrity) ของข้อมูลที่เผยแพร่',
    'Published product brochures and press releases are classified as Public.',
    'โบรชัวร์สินค้าและข่าวประชาสัมพันธ์ที่เผยแพร่แล้วจัดอยู่ในชั้น Public',
    'Public data does not require confidentiality restrictions, but unauthorized alteration can still harm organizational trust.',
    'ข้อมูล Public ไม่ต้องจำกัดความลับ แต่การแก้ไขโดยไม่ได้รับอนุญาตยังกระทบความน่าเชื่อถือได้',
    ['Internal']
  ],
  V004: [
    'A data classification level for information intended for use within the organization rather than general public disclosure.',
    'ระดับชั้นข้อมูลสำหรับใช้งานภายในองค์กร ไม่ควรเปิดเผยต่อสาธารณะทั่วไป แม้ผลกระทบหากรั่วไหลจะต่ำกว่าข้อมูลชั้นลับ',
    'Internal HR policies and office announcements are restricted to employees under the Internal classification.',
    'นโยบายภายในและประกาศสำนักงานจำกัดให้เฉพาะพนักงานเข้าถึงภายใต้ชั้น Internal',
    'Internal is distinct from Public (open release) and Confidential/Restricted (higher sensitivity requiring stricter controls).',
    'แยก Internal ออกจาก Public ที่เปิดเผยได้ทั่วไป และ Confidential/Restricted ที่อ่อนไหวกว่า',
    ['Public', 'Confidential']
  ],
  V005: [
    'A data classification level for sensitive business or personal information whose unauthorized disclosure could cause significant harm.',
    'ระดับชั้นข้อมูลลับที่จำกัดเฉพาะผู้มีสิทธิ์และจำเป็นต้องใช้งาน หากรั่วไหลอาจก่อความเสียหายสำคัญต่อองค์กรหรือบุคคล',
    'Customer contracts and unpublished financial forecasts are classified as Confidential.',
    'สัญญาลูกค้าและประมาณการทางการเงินที่ยังไม่เผยแพร่จัดเป็นข้อมูลชั้น Confidential',
    'Classification labels vary by organization; always follow the sensitivity hierarchy stated in the scenario.',
    'ชื่อระดับชั้นข้อมูลแต่ละองค์กรอาจต่างกัน ให้ยึดลำดับความอ่อนไหวตามที่โจทย์ระบุ',
    ['Internal', 'Restricted']
  ],
  V006: [
    'A high-sensitivity classification level for strictly controlled information whose exposure could cause severe legal, regulatory, or operational harm.',
    'ระดับชั้นข้อมูลที่มีความอ่อนไหวสูงสุด ต้องควบคุมการเข้าถึงและการจัดการอย่างเข้มงวดที่สุด เพราะหากรั่วไหลอาจเกิดความเสียหายร้ายแรง',
    'Payment card data and cryptographic root keys are stored under the Restricted classification.',
    'ข้อมูลบัตรชำระเงินและกุญแจรากของการเข้ารหัสจัดเก็บภายใต้ชั้น Restricted',
    'Restricted data typically requires strong access controls, encryption, monitoring, and verified sanitization at disposal.',
    'ข้อมูลชั้น Restricted มักต้องใช้การคุมสิทธิ์เข้มงวด การเข้ารหัส การเฝ้าระวัง และการทำลายที่ตรวจยืนยันผลได้',
    ['Confidential']
  ],
  V007: [
    'The accountable business leader or role responsible for determining data classification, acceptable use, and protection requirements.',
    'ผู้มีอำนาจรับผิดชอบทางธุรกิจซึ่งกำหนดชั้นความลับ วัตถุประสงค์การใช้งาน และเกณฑ์การปกป้องข้อมูล รวมถึงอนุมัติสิทธิ์เข้าถึง',
    'The finance director, as data owner, classifies payroll records and approves access requests.',
    'ผู้อำนวยการฝ่ายการเงินในฐานะ Data Owner เป็นผู้จัดชั้นข้อมูลเงินเดือนและอนุมัติคำขอเข้าถึง',
    'Distinguish Data Owner (decides classification and access policy) from Data Custodian (implements day-to-day technical safeguards).',
    'แยก Data Owner (ผู้กำหนดชั้นข้อมูลและนโยบายสิทธิ์) ออกจาก Data Custodian (ผู้ดูแลและปฏิบัติตามมาตรการทางเทคนิค)',
    ['Data custodian', 'Asset owner']
  ],
  V008: [
    'The operational or technical role responsible for storing, backing up, securing, and maintaining data according to the data owner\'s requirements.',
    'ผู้ดูแลข้อมูลเชิงปฏิบัติการหรือเทคนิค ทำหน้าที่จัดเก็บ สำรอง รักษาความปลอดภัย และดูแลข้อมูลให้เป็นไปตามเกณฑ์ที่ Data Owner กำหนด',
    'Database administrators act as data custodians by applying encryption and running scheduled backups.',
    'ผู้ดูแลฐานข้อมูลทำหน้าที่เป็น Data Custodian โดยตั้งค่าการเข้ารหัสและสำรองข้อมูลตามกำหนด',
    'Custodians execute controls defined by owners; they do not unilaterally reclassify business data.',
    'Data Custodian ปฏิบัติตามมาตรการที่เจ้าของข้อมูลกำหนด ไม่เปลี่ยนชั้นข้อมูลทางธุรกิจเองโดยพลการ',
    ['Data owner']
  ],
  V009: [
    'Policies and procedures governing how data is collected, stored, transmitted, shared, masked, retained, and disposed of throughout its lifecycle.',
    'นโยบายและขั้นตอนการจัดการข้อมูลอย่างเหมาะสมตลอดวงจรชีวิต ตั้งแต่จัดเก็บ ส่งต่อ แบ่งปัน ปกปิด จนถึงกำจัดเมื่อหมดอายุ',
    'Data handling rules prohibit copying Restricted files onto unencrypted removable drives.',
    'ข้อกำหนดการจัดการข้อมูลห้ามคัดลอกไฟล์ชั้น Restricted ลงสื่อพกพาที่ไม่ได้เข้ารหัส',
    'Match handling safeguards to the data\'s classification level and lifecycle stage.',
    'เลือกวิธีจัดการให้สอดคล้องกับชั้นความลับและช่วงวงจรชีวิตของข้อมูล'
  ],
  V011: [
    'The controlled removal or destruction of data and storage media when retention requirements end and no legal hold applies.',
    'การกำจัดข้อมูลหรือสื่อจัดเก็บอย่างปลอดภัยและเป็นขั้นตอนเมื่อหมดความจำเป็นตามรอบเก็บรักษาและไม่มีคำสั่งระงับการลบ',
    'Expired archive tapes undergo documented data disposal after confirming no active legal hold.',
    'เทปสำรองที่หมดอายุผ่านกระบวนการกำจัดข้อมูลพร้อมบันทึกหลักฐานหลังตรวจแล้วว่าไม่มี Legal Hold',
    'Check retention schedules and active legal holds before disposal; ordinary file deletion is not secure sanitization.',
    'ตรวจรอบการเก็บและ Legal Hold ก่อนกำจัด และการลบไฟล์ทั่วไปไม่เท่ากับการทำลายข้อมูลอย่างปลอดภัย',
    ['Data retention', 'Sanitization']
  ],
  V012: [
    'Data stored persistently on physical or cloud storage media such as hard drives, SSDs, databases, backups, or object buckets.',
    'ข้อมูลที่จัดเก็บอยู่บนสื่อหรือแหล่งเก็บข้อมูล เช่น ฮาร์ดดิสก์ SSD ฐานข้อมูล ไฟล์สำรอง หรือคลาวด์สตอเรจ',
    'Full-disk encryption helps protect data at rest on a lost or stolen laptop when the device is powered off and keys remain protected.',
    'การเข้ารหัสทั้งดิสก์ช่วยปกป้องข้อมูลที่จัดเก็บอยู่บนแล็ปท็อปที่สูญหายเมื่อปิดเครื่องและกุญแจถูกปกป้องไว้',
    'Distinguish Data at Rest (stored), Data in Transit (moving over a network), and Data in Use (actively processed in memory).',
    'แยก Data at Rest (จัดเก็บอยู่) ออกจาก Data in Transit (ระหว่างส่งผ่าน) และ Data in Use (ระหว่างประมวลผล)',
    ['Data in transit', 'Data in use']
  ],
  V013: [
    'Data actively moving across a network or communication channel, such as between a client, server, API, or cloud service.',
    'ข้อมูลที่กำลังส่งผ่านเครือข่ายหรือช่องทางสื่อสาร เช่น ระหว่างเครื่องผู้ใช้ เว็บเซิร์ฟเวอร์ API หรือบริการคลาวด์',
    'Enabling TLS protects customer credentials as data in transit across public networks.',
    'การเปิดใช้ TLS ช่วยปกป้องข้อมูลรับรองของลูกค้าระหว่างส่งผ่านเครือข่ายสาธารณะ',
    'Protect data in transit with protocols such as TLS, HTTPS, SSH, SFTP, or IPsec VPN rather than disk encryption alone.',
    'ปกป้องข้อมูลระหว่างส่งด้วยโปรโตคอลอย่าง TLS, HTTPS, SSH, SFTP หรือ VPN ไม่ใช่เพียงการเข้ารหัสดิสก์',
    ['Data at rest', 'Data in use']
  ],
  V014: [
    'Data actively being read, processed, rendered, or modified in system memory (RAM), CPU registers, or an application interface.',
    'ข้อมูลที่กำลังถูกอ่าน ประมวลผล แสดงผล หรือแก้ไขในหน่วยความจำ (RAM) ซีพียู หรือหน้าจอแอปพลิเคชัน',
    'Strict memory isolation, access controls, and screen privacy help reduce exposure of data in use.',
    'การแยกหน่วยความจำ การคุมสิทธิ์ และแผ่นกันมองหน้าจอช่วยลดความเสี่ยงของข้อมูลระหว่างประมวลผล',
    'Full-disk encryption protects stored media, not data already decrypted and displayed in memory during active processing.',
    'การเข้ารหัสดิสก์ปกป้องสื่อที่จัดเก็บ ไม่ได้ปกป้องข้อมูลที่ถูกถอดรหัสมาใช้งานในหน่วยความจำแล้วทั้งหมด',
    ['Data at rest', 'Data in transit']
  ],
  V016: [
    'Permanently replacing sensitive values in a separate copy of a database before sharing it with non-production environments.',
    'การปกปิดข้อมูลจริงอย่างถาวรในชุดสำเนาแยกต่างหากก่อนนำไปใช้ในระบบทดสอบหรือพัฒนา เพื่อไม่ให้ข้อมูลจริงรั่วออกนอกระบบผลิต',
    'Engineers run static masking on a snapshot of production data before loading it into the QA environment.',
    'วิศวกรทำ Static Masking กับสำเนาข้อมูลระบบผลิตก่อนนำเข้าสู่สภาพแวดล้อมทดสอบ QA',
    'Static masking modifies a copied dataset for dev/test; dynamic masking leaves stored values intact and masks output on the fly.',
    'Static Masking แก้ค่าในสำเนาสำหรับทดสอบ ส่วน Dynamic Masking คงข้อมูลเดิมไว้แล้วบังเฉพาะตอนแสดงผลตามสิทธิ์',
    ['Dynamic masking']
  ],
  V017: [
    'Masking sensitive fields on the fly during query or display based on the requester\'s permissions without altering stored data.',
    'การปกปิดข้อมูลบางส่วนขณะดึงหรือแสดงผลตามระดับสิทธิ์ของผู้ใช้ โดยไม่เปลี่ยนแปลงข้อมูลต้นฉบับในฐานข้อมูล',
    'Dynamic masking shows support agents only the last four digits of a customer ID while billing staff view the full value.',
    'Dynamic Masking แสดงเฉพาะ 4 หลักท้ายของรหัสลูกค้าให้ฝ่ายซัพพอร์ต ขณะที่ฝ่ายบัญชีเห็นเต็มจำนวนตามสิทธิ์',
    'Dynamic masking controls what is displayed at query time; static masking creates a permanently masked copy.',
    'Dynamic Masking ปกปิดเฉพาะตอนแสดงผลตามสิทธิ์ ส่วน Static Masking สร้างสำเนาที่ปกปิดถาวร',
    ['Static masking']
  ],
  V018: [
    'Removing or permanently obscuring sensitive text, images, or metadata from a document before sharing or publishing it.',
    'การลบหรือปิดทับข้อความ ภาพ หรือ Metadata ที่ไม่ควรเปิดเผยออกจากเอกสารอย่างถาวรก่อนเผยแพร่หรือส่งต่อ',
    'Legal staff apply true redaction to remove patient names and hidden metadata before releasing a public case summary.',
    'ฝ่ายกฎหมายทำ Redaction ลบชื่อผู้ป่วยและ Metadata ซ่อนเร้นก่อนเผยแพร่สรุปกรณีศึกษา',
    'Simply drawing a black box over text in a PDF without removing underlying text is unsafe; true redaction removes the underlying data.',
    'การวางแถบสีดำทับข้อความโดยไม่ลบเนื้อหาเบื้องหลังไม่ปลอดภัย Redaction ที่ถูกต้องต้องลบข้อมูลต้นทางออกจริง',
    ['Data masking']
  ],
  V019: [
    'Replacing sensitive data with a nonsensitive surrogate value (token) whose mapping to the original value is stored separately in a secure token vault.',
    'การแทนที่ข้อมูลอ่อนไหว (เช่น เลขบัตรเครดิต) ด้วยค่าแทนที่ (Token) ที่ไม่มีความหมายในตัว โดยเก็บตารางเชื่อมโยงแยกไว้ในระบบ Token Vault ที่ปลอดภัย',
    'An e-commerce platform uses tokenization so its order database stores tokens rather than raw payment card numbers.',
    'แพลตฟอร์มอีคอมเมิร์ซใช้ Tokenization เพื่อเก็บเฉพาะโทเคนแทนเลขบัตรเครดิตจริงในฐานข้อมูลคำสั่งซื้อ',
    'Unlike encryption, tokens generally have no mathematical relationship to the original value and rely on a protected vault to map back.',
    'ต่างจากการเข้ารหัสตรงที่ Token ไม่มีสูตรคณิตศาสตร์ถอดกลับเองได้ แต่ต้องอ้างอิงผ่านระบบ Token Vault ที่ปกป้องไว้',
    ['Encryption', 'Pseudonymization']
  ],
  V020: [
    'Processing personal data so that individuals can no longer be reasonably identified directly or indirectly.',
    'กระบวนการแปลงข้อมูลส่วนบุคคลจนไม่สามารถระบุหรือเชื่อมโยงกลับไปถึงตัวบุคคลได้อย่างสมเหตุสมผล',
    'Researchers apply anonymization and aggregation to health statistics before releasing an open research dataset.',
    'นักวิจัยทำ Anonymization และรวมกลุ่มสถิติสุขภาพก่อนเผยแพร่ชุดข้อมูลวิจัยสาธารณะ',
    'Anonymization aims to prevent re-identification; pseudonymization retains an indirect link via separately held mapping data.',
    'Anonymization มุ่งไม่ให้เชื่อมกลับถึงตัวบุคคลได้ ส่วน Pseudonymization ยังอาจเชื่อมกลับได้ด้วยข้อมูลอ้างอิงที่เก็บแยกไว้',
    ['Pseudonymization']
  ],
  V021: [
    'Replacing direct personal identifiers with artificial pseudonyms while keeping the re-identification mapping stored separately under strict controls.',
    'การแทนที่ตัวระบุส่วนบุคคลด้วยนามแฝงหรือรหัสแทน โดยแยกเก็บข้อมูลเชื่อมโยงกลับไว้ต่างหากภายใต้การควบคุมสิทธิ์เข้มงวด',
    'Clinical analysts work with pseudonymized patient IDs while only authorized coordinators hold the lookup key.',
    'นักวิเคราะห์คลินิกใช้รหัสนามแฝงของผู้ป่วย ขณะที่เฉพาะผู้ประสานงานที่ได้รับอนุญาตเท่านั้นที่ถือตารางเทียบกลับ',
    'Pseudonymized data can still be re-linked with additional information and therefore often remains regulated personal data.',
    'ข้อมูลที่ทำ Pseudonymization ยังอาจเชื่อมกลับถึงตัวบุคคลได้หากมีข้อมูลเสริม จึงมักยังอยู่ใต้ข้อกำหนดข้อมูลส่วนบุคคล',
    ['Anonymization', 'Tokenization']
  ],
  V023: [
    'A NIST SP 800-88 sanitization method that applies logical techniques to overwrite user-addressable storage against simple, non-invasive recovery.',
    'วิธี Sanitization ระดับพื้นฐานตาม NIST SP 800-88 ใช้เทคนิคเชิงตรรกะล้างพื้นที่จัดเก็บที่ผู้ใช้เข้าถึงได้ เพื่อป้องกันการกู้คืนด้วยวิธีทั่วไป (สื่อยังนำกลับมาใช้ใหม่ได้)',
    'IT applies a Clear overwrite to a corporate workstation drive before reissuing it to another employee in the same department.',
    'ฝ่ายไอทีทำ Clear บนไดรฟ์คอมพิวเตอร์บริษัทก่อนนำกลับมาใช้งานซ้ำให้พนักงานอีกคนในองค์กรเดียวกัน',
    'Compare Clear (protects against simple recovery, reusable), Purge (resists advanced lab recovery, reusable), and Destroy (renders media unusable).',
    'เทียบ Clear (ต้านการกู้คืนทั่วไป ใช้สื่อซ้ำได้), Purge (ต้านการกู้คืนขั้นสูง ใช้สื่อซ้ำได้) และ Destroy (ทำลายสื่อจนใช้ไม่ได้)',
    ['Purge', 'Destroy']
  ],
  V024: [
    'A NIST SP 800-88 sanitization method using physical or logical techniques (such as supported secure erase or cryptographic erase) that make recovery infeasible even with advanced laboratory tools.',
    'วิธี Sanitization ขั้นสูงตาม NIST SP 800-88 ที่ทำให้กู้ข้อมูลคืนไม่ได้แม้ใช้เครื่องมือห้องปฏิบัติการขั้นสูง โดยสื่ออาจยังนำกลับมาใช้ใหม่ได้',
    'Before donating an SSD that previously held sensitive records, the hospital applies a verified Purge method supported by the drive.',
    'ก่อนบริจาค SSD ที่เคยเก็บข้อมูลสำคัญ โรงพยาบาลใช้วิธี Purge ที่สื่อรองรับพร้อมตรวจยืนยันผล',
    'Choose Purge when media may leave organizational control or be reused for lower sensitivity; note degaussing does not work on SSDs.',
    'เลือก Purge เมื่อสื่อจะออกนอกองค์กรหรือใช้ซ้ำในระดับความลับต่ำกว่า และจำไว้ว่า Degaussing ใช้ไม่ได้กับ SSD',
    ['Clear', 'Destroy', 'Cryptographic erase']
  ],
  V025: [
    'A NIST SP 800-88 sanitization method that physically damages storage media (e.g., shredding, disintegrating, incinerating) so data recovery is infeasible and the media cannot be reused.',
    'วิธี Sanitization ขั้นสูงสุดตาม NIST SP 800-88 ด้วยการทำลายสื่อทางกายภาพ (เช่น บด ย่อย เผา) จนกู้ข้อมูลไม่ได้และนำสื่อกลับมาใช้ใหม่ไม่ได้อีก',
    'Failed drives from a restricted database server are physically shredded under documented Destroy procedures.',
    'ฮาร์ดไดรฟ์ที่เสียจากเซิร์ฟเวอร์ฐานข้อมูลชั้น Restricted ถูกส่งทำลายด้วยการบดย่อยตามขั้นตอน Destroy พร้อมเอกสารยืนยัน',
    'Destroy prevents reuse; do not assume every retired drive must be physically destroyed when verified Clear or Purge satisfies policy.',
    'Destroy ทำให้ใช้สื่อซ้ำไม่ได้ อย่าเหมารวมว่าต้องทำลายกายภาพทุกครั้งหาก Clear หรือ Purge ที่ตรวจยืนยันผลตรงตามนโยบายแล้ว',
    ['Clear', 'Purge']
  ],
  V028: [
    'The cryptographic process of converting ciphertext back into readable plaintext using the authorized decryption key and algorithm.',
    'กระบวนการทางวิทยาการรหัสลับในการแปลงข้อมูลที่เข้ารหัส (Ciphertext) กลับเป็นข้อความเดิมที่อ่านได้ (Plaintext) ด้วยกุญแจที่ถูกต้อง',
    'The recipient uses their private key to decrypt a message encrypted with their public key.',
    'ผู้รับใช้กุญแจส่วนตัวของตนถอดรหัสข้อความที่ถูกเข้ารหัสด้วยกุญแจสาธารณะของผู้รับ',
    'In asymmetric encryption, decryption uses the recipient\'s private key; in symmetric encryption, both encryption and decryption use the same secret key.',
    'ในการเข้ารหัสแบบอสมมาตร ผู้รับถอดรหัสด้วยกุญแจส่วนตัวของตน ส่วนแบบสมมาตรใช้กุญแจลับเดียวกันทั้งเข้าและถอดรหัส',
    ['Encryption']
  ],
  V029: [
    'Unencrypted, readable data before encryption is applied or after decryption is completed.',
    'ข้อมูลต้นฉบับที่ยังไม่ได้เข้ารหัส (หรือหลังถอดรหัสแล้ว) ซึ่งสามารถอ่านทำความเข้าใจได้โดยตรง',
    'Transmitting credentials in plaintext over an unencrypted network allows passive eavesdroppers to read them.',
    'การส่งข้อมูลรับรองแบบ Plaintext ผ่านเครือข่ายที่ไม่เข้ารหัสเปิดโอกาสให้ผู้ดักฟังอ่านข้อมูลได้โดยตรง',
    'Plaintext is vulnerable to unauthorized reading if exposed in storage or transit; protect it using encryption and access controls.',
    'Plaintext เสี่ยงถูกอ่านโดยมิชอบหากหลุดรอดระหว่างเก็บหรือส่ง ต้องปกป้องด้วยการเข้ารหัสและการควบคุมสิทธิ์',
    ['Ciphertext']
  ],
  V030: [
    'The unreadable output produced after transforming plaintext with an encryption algorithm and cryptographic key.',
    'ผลลัพธ์ข้อมูลที่ผ่านการเข้ารหัสแล้ว ไม่สามารถอ่านเข้าใจได้หากไม่มีกุญแจถอดรหัสที่ถูกต้อง',
    'Even if an attacker copies the backup file, strong encryption ensures they obtain only ciphertext without the key.',
    'แม้ผู้โจมตีจะคัดลอกไฟล์สำรองไปได้ การเข้ารหัสที่แข็งแรงทำให้ได้ไปเพียง Ciphertext โดยไม่เห็นข้อมูลจริงหากไม่มีกุญแจ',
    'Ciphertext protects confidentiality only while the algorithm is sound and the corresponding key remains protected.',
    'Ciphertext ช่วยรักษาความลับได้ก็ต่อเมื่ออัลกอริทึมแข็งแรงและกุญแจถูกเก็บรักษาอย่างปลอดภัย',
    ['Plaintext', 'Hash digest']
  ],
  V031: [
    'A mathematical algorithm used to perform encryption and decryption (such as AES for symmetric encryption).',
    'อัลกอริทึมทางคณิตศาสตร์ที่ใช้ในการเข้ารหัสและถอดรหัสข้อมูล เช่น AES',
    'The security standard requires modern authenticated ciphers rather than deprecated weak algorithms.',
    'มาตรฐานความปลอดภัยกำหนดให้ใช้ Cipher สมัยใหม่ที่รองรับการตรวจสอบความถูกต้องแทนอัลกอริทึมเก่าที่อ่อนแอ',
    'Modern security relies on strong secret keys and vetted public ciphers (Kerckhoffs\'s principle), not keeping the algorithm secret.',
    'ความมั่นคงปลอดภัยสมัยใหม่อาศัยกุญแจที่เป็นความลับและอัลกอริทึมมาตรฐานที่ผ่านการตรวจสอบ ไม่ใช่การซ่อนชื่ออัลกอริทึม',
    ['Encryption', 'Hashing']
  ],
  V034: [
    'A secret key or value known only to authorized communicating parties for symmetric encryption, authentication, or key derivation.',
    'ค่าความลับหรือกุญแจที่คู่สื่อสารที่ได้รับอนุญาตรู้ร่วมกัน ใช้สำหรับการเข้ารหัสแบบสมมาตร การยืนยันตัวตน หรือการสร้างกุญแจเซสชัน',
    'Both VPN gateways authenticate and derive session keys using a protected shared secret.',
    'เกตเวย์ VPN ทั้งสองฝั่งยืนยันตัวตนและสร้างกุญแจเซสชันโดยใช้ Shared Secret ที่ปกป้องไว้',
    'Securely distributing a shared secret at scale is the primary key-management challenge solved by asymmetric key exchange.',
    'การส่งมอบ Shared Secret ให้ปลอดภัยในวงกว้างคือโจทย์หลักที่แก้ได้ด้วยกลไกแลกเปลี่ยนกุญแจแบบอสมมาตร',
    ['Symmetric encryption', 'Public key']
  ],
  V035: [
    'The non-secret half of an asymmetric key pair that can be shared openly to encrypt data for the key holder or verify signatures made with the matching private key.',
    'กุญแจฝั่งที่เปิดเผยได้ในคู่กุญแจอสมมาตร ใช้สำหรับเข้ารหัสข้อมูลส่งให้เจ้าของกุญแจ หรือใช้ตรวจสอบลายมือชื่อที่สร้างด้วยกุญแจส่วนตัวที่คู่กัน',
    'The server distributes its public key inside a digital certificate so clients can verify it during TLS setup.',
    'เซิร์ฟเวอร์เผยแพร่กุญแจสาธารณะในใบรับรองดิจิทัลเพื่อให้เครื่องผู้ใช้ตรวจสอบระหว่างเชื่อมต่อ TLS',
    'Public key encrypts to the recipient (confidentiality) or verifies the sender\'s signature (authenticity/integrity).',
    'กุญแจสาธารณะใช้เข้ารหัสส่งให้ผู้รับ (ความลับ) หรือใช้ตรวจลายมือชื่อของผู้ส่ง (แหล่งที่มาและความครบถ้วน)',
    ['Private key']
  ],
  V036: [
    'The secret half of an asymmetric key pair that must remain strictly protected by its owner, used to decrypt data encrypted with the matching public key or to create digital signatures.',
    'กุญแจฝั่งความลับในคู่กุญแจอสมมาตรที่เจ้าของต้องเก็บรักษาอย่างเข้มงวด ใช้ถอดรหัสข้อมูลที่เข้ารหัสด้วยกุญแจสาธารณะของตน หรือใช้ลงลายมือชื่อดิจิทัล',
    'Storing the certificate authority\'s private key inside a hardware security module reduces key-theft risk.',
    'การเก็บกุญแจส่วนตัวของ CA ไว้ใน HSM ช่วยลดความเสี่ยงจากการถูกขโมยกุญแจ',
    'Sign with the sender\'s private key; decrypt with the recipient\'s private key. Compromise of a private key invalidates trust in its key pair.',
    'ลงลายมือชื่อใช้กุญแจส่วนตัวของผู้ส่ง ถอดรหัสใช้กุญแจส่วนตัวของผู้รับ หากกุญแจส่วนตัวรั่วต้องเพิกถอนและเปลี่ยนทันที',
    ['Public key']
  ],
  V037: [
    'Advanced Encryption Standard—a widely adopted symmetric block cipher standardized by NIST (128-, 192-, or 256-bit keys) for protecting bulk data.',
    'มาตรฐานการเข้ารหัสแบบสมมาตรที่แพร่หลายและได้รับการรับรองโดย NIST (รองรับกุญแจ 128, 192 และ 256 บิต) นิยมใช้เข้ารหัสข้อมูลปริมาณมากอย่างรวดเร็ว',
    'The database encrypts stored customer tables using AES-256.',
    'ฐานข้อมูลเข้ารหัสตารางข้อมูลลูกค้าที่จัดเก็บอยู่ด้วย AES-256',
    'Recognize AES as symmetric (fast, suited for bulk data at rest/in transit), in contrast to asymmetric algorithms like RSA and ECC.',
    'จำว่า AES เป็นการเข้ารหัสแบบสมมาตร (เร็ว เหมาะกับข้อมูลปริมาณมาก) ต่างจาก RSA และ ECC ซึ่งเป็นแบบอสมมาตร',
    ['RSA', 'ECC']
  ],
  V038: [
    'A widely used asymmetric cryptographic algorithm based on integer factorization, used for digital signatures and key transport/exchange.',
    'อัลกอริทึมวิทยาการรหัสลับแบบกุญแจสาธารณะ (อสมมาตร) ที่อาศัยความยากของการแยกตัวประกอบจำนวนเต็ม นิยมใช้สร้างลายมือชื่อดิจิทัลและแลกเปลี่ยนกุญแจ',
    'A legacy PKI uses RSA certificates to authenticate internal servers during TLS handshakes.',
    'ระบบ PKI ขององค์กรใช้ใบรับรองแบบ RSA เพื่อยืนยันตัวตนเซิร์ฟเวอร์ภายในระหว่าง TLS Handshake',
    'RSA is asymmetric (slower than AES and generally used for key exchange/signing, not bulk file encryption) and is vulnerable to sufficiently capable quantum computers.',
    'RSA เป็นแบบอสมมาตร (ช้ากว่า AES จึงไม่นิยมเข้ารหัสไฟล์ขนาดใหญ่โดยตรง) และมีความเสี่ยงต่อคอมพิวเตอร์ควอนตัมในอนาคต',
    ['AES', 'ECC']
  ],
  V039: [
    'Elliptic Curve Cryptography—an asymmetric cryptographic family providing comparable security strength to RSA with significantly smaller key sizes.',
    'วิทยาการรหัสลับแบบอสมมาตรบนเส้นโค้งวงรี ให้ระดับความแข็งแรงเทียบเท่า RSA โดยใช้ความยาวกุญแจสั้นกว่าและประหยัดทรัพยากรกว่า',
    'Mobile IoT sensors use ECC certificates to establish TLS connections efficiently with limited CPU power.',
    'เซ็นเซอร์ IoT ใช้ใบรับรองแบบ ECC เพื่อสร้างการเชื่อมต่อ TLS ได้อย่างประหยัดพลังประมวลผล',
    'ECC is asymmetric and offers smaller keys and lower overhead than RSA, making it popular for mobile and constrained devices.',
    'ECC เป็นแบบอสมมาตรที่ใช้กุญแจสั้นกว่าและประหยัดทรัพยากรมากกว่า RSA จึงเหมาะกับอุปกรณ์พกพาและ IoT',
    ['RSA', 'AES']
  ],
  V041: [
    'The fixed-length output value produced by applying a cryptographic hash function to input data of any size.',
    'ค่าผลลัพธ์ความยาวคงที่ที่ได้จากการนำข้อมูลขนาดใดก็ตามผ่านฟังก์ชันแฮช ใช้เป็นลายนิ้วมือตรวจสอบความครบถ้วนของข้อมูล',
    'The release page lists the SHA-256 hash digest so administrators can verify installer integrity.',
    'หน้าดาวน์โหลดระบุค่า Hash Digest แบบ SHA-256 เพื่อให้ผู้ดูแลตรวจสอบความครบถ้วนของตัวติดตั้ง',
    'A hash digest cannot be reversed back to the original file; it verifies integrity only when compared to a trusted reference.',
    'Hash Digest แปลงย้อนกลับเป็นไฟล์ต้นฉบับไม่ได้ และใช้ยืนยันความครบถ้วนได้เมื่อเทียบกับค่าอ้างอิงที่เชื่อถือได้',
    ['Ciphertext', 'Hashing']
  ],
  V042: [
    'A cryptographic hash function in the SHA-2 family that produces a 256-bit (64-hex-character) digest for integrity verification and digital signatures.',
    'ฟังก์ชันแฮชในตระกูล SHA-2 ที่ให้ผลลัพธ์ความยาว 256 บิต นิยมใช้ตรวจความสมบูรณ์ของไฟล์ ลายมือชื่อดิจิทัล และโครงสร้างพื้นฐาน PKI',
    'The build pipeline publishes a SHA-256 digest alongside every signed software package.',
    'ระบบสร้างซอฟต์แวร์เผยแพร่ค่าแฮช SHA-256 คู่กับแพ็กเกจซอฟต์แวร์ที่ลงนามแล้วทุกชุด',
    'SHA-256 is a one-way hash function (integrity), NOT an encryption algorithm—it cannot decrypt data back to plaintext.',
    'SHA-256 เป็นฟังก์ชันแฮชทางเดียวสำหรับความสมบูรณ์ ไม่ใช่การเข้ารหัส และไม่สามารถถอดรหัสย้อนกลับได้',
    ['AES', 'SHA-512']
  ],
  V043: [
    'A cryptographic hash function in the SHA-2 family that produces a 512-bit digest for strong integrity verification.',
    'ฟังก์ชันแฮชในตระกูล SHA-2 ที่ให้ผลลัพธ์ความยาว 512 บิต สำหรับการตรวจสอบความสมบูรณ์ที่ต้องการความแข็งแรงสูง',
    'Forensic analysts record both SHA-256 and SHA-512 digests when sealing an evidence image.',
    'นักนิติวิทยาศาสตร์ดิจิทัลบันทึกค่าแฮชทั้ง SHA-256 และ SHA-512 เมื่อปิดผนึกไฟล์ภาพหลักฐาน',
    'Like SHA-256, SHA-512 is a one-way hashing function from the SHA-2 family rather than an encryption cipher.',
    'เช่นเดียวกับ SHA-256 ตัว SHA-512 เป็นฟังก์ชันแฮชทางเดียวในตระกูล SHA-2 ไม่ใช่การเข้ารหัส',
    ['SHA-256']
  ],
  V044: [
    'A condition in which two distinct inputs produce the exact same hash digest.',
    'เหตุการณ์ที่ข้อมูลต้นทางต่างกันสองชุดให้ค่าแฮช (Hash Digest) ออกมาเหมือนกันทุกประการ ซึ่งบั่นทอนความน่าเชื่อถือของฟังก์ชันแฮช',
    'Because practical collisions have been demonstrated in MD5 and SHA-1, organizations migrate to SHA-2 or SHA-3.',
    'เนื่องจากพิสูจน์ได้ว่าเกิด Collision ใน MD5 และ SHA-1 ได้จริง องค์กรจึงย้ายไปใช้ SHA-2 หรือ SHA-3',
    'Collisions are theoretically inevitable by the pigeonhole principle, so secure hash functions aim for computational collision resistance rather than mathematical impossibility.',
    'การชนกันมีอยู่ได้ตามหลักคณิตศาสตร์ ฟังก์ชันแฮชที่ดีจึงเน้นให้หาคู่ที่ชนกันได้ยากจนไม่เป็นไปได้ในทางปฏิบัติ (Collision Resistance)',
    ['Collision Resistance']
  ],
  V045: [
    'A unique random value added to a password before hashing so identical passwords produce different stored hashes and resist precomputed rainbow tables.',
    'ค่าสุ่มเฉพาะตัวที่นำไปผสมกับรหัสผ่านก่อนทำการแฮช เพื่อให้รหัสผ่านที่เหมือนกันได้ค่าแฮชต่างกัน และช่วยต้านการโจมตีด้วย Rainbow Table',
    'Because each account receives a unique random salt, two users with the same password have completely different hashes in the database.',
    'เพราะแต่ละบัญชีได้รับ Salt แบบสุ่มเฉพาะตัว ผู้ใช้สองคนที่ตั้งรหัสผ่านเหมือนกันจึงมีค่าแฮชในฐานข้อมูลต่างกันโดยสิ้นเชิง',
    'A salt does not need to be secret, but it should be unique per password and paired with a slow password-hashing function (e.g., Argon2, PBKDF2).',
    'Salt ไม่จำเป็นต้องเป็นความลับ แต่ต้องสุ่มเฉพาะแต่ละบัญชีและควรใช้ร่วมกับฟังก์ชันแฮชรหัสผ่านที่ช้าโดยตั้งใจ',
    ['Hashing', 'HMAC']
  ],
  V046: [
    'Hash-based Message Authentication Code—a keyed hash mechanism that uses a cryptographic hash function plus a shared secret key to verify both message integrity and authenticity.',
    'รหัสตรวจสอบความถูกต้องของข้อความที่ใช้ฟังก์ชันแฮชร่วมกับกุญแจลับร่วมกัน เพื่อยืนยันทั้งความครบถ้วน (Integrity) และแหล่งที่มา (Authenticity)',
    'The payment webhook attaches an HMAC-SHA256 header so the receiving server can verify that the payload came from the payment gateway unaltered.',
    'ระบบ Webhook ชำระเงินแนบค่า HMAC-SHA256 เพื่อให้เซิร์ฟเวอร์ปลายทางยืนยันว่าข้อมูลมาจากเกตเวย์จริงและไม่ถูกแก้ไข',
    'HMAC verifies integrity and authenticity using a shared symmetric secret, but does not provide non-repudiation (both parties hold the same key) or confidentiality.',
    'HMAC ยืนยันความครบถ้วนและแหล่งที่มาด้วยกุญแจลับร่วม แต่ไม่ให้ Non-repudiation (เพราะทั้งสองฝ่ายมีกุญแจเดียวกัน) และไม่ได้เข้ารหัสเนื้อหา',
    ['Hashing', 'Digital signature']
  ],
  V048: [
    'Replacing an active cryptographic key with a new key on a defined schedule or immediately after suspected compromise.',
    'การเปลี่ยนกุญแจเข้ารหัสเป็นชุดใหม่ตามรอบเวลาที่กำหนด หรือเปลี่ยนทันทีเมื่อสงสัยว่ากุญแจรั่วไหล เพื่อจำกัดปริมาณข้อมูลที่ผูกกับกุญแจชุดเดียว',
    'Security policy mandates annual key rotation for storage encryption keys and immediate rotation if an administrator credential is compromised.',
    'นโยบายความปลอดภัยกำหนดให้หมุนเวียนกุญแจเข้ารหัสทุกปี และเปลี่ยนทันทีหากข้อมูลรับรองผู้ดูแลระบบรั่วไหล',
    'Key rotation limits blast radius and supports crypto hygiene, while older keys may need controlled retention if archived data still requires decryption.',
    'การหมุนเวียนกุญแจช่วยจำกัดขอบเขตความเสียหาย ทั้งนี้อาจต้องจัดการกุญแจเก่าอย่างเหมาะสมหากยังต้องถอดรหัสข้อมูลสำรองเดิม',
    ['Cryptographic erase']
  ],
  V050: [
    'The ability of systems and applications to transition smoothly to stronger cryptographic algorithms, key sizes, or protocols without major redesign.',
    'ความสามารถของระบบและแอปพลิเคชันในการปรับเปลี่ยนอัลกอริทึม ความยาวกุญแจ หรือโปรโตคอลการเข้ารหัสได้อย่างยืดหยุ่นเมื่อมาตรฐานเดิมอ่อนแอลง',
    'Cryptographic agility allows an enterprise to adopt post-quantum algorithms without rewriting every business application.',
    'Cryptographic Agility ช่วยให้องค์กรย้ายไปใช้อัลกอริทึมต้านควอนตัมได้โดยไม่ต้องเขียนแอปพลิเคชันธุรกิจใหม่ทั้งหมด',
    'Avoid hardcoding algorithms and key lengths; cryptographic agility is foundational for responding to broken ciphers and PQC migration.',
    'หลีกเลี่ยงการฝังตายตัวชื่ออัลกอริทึมในโค้ด ความยืดหยุ่นเชิงรหัสลับเป็นรากฐานสำคัญของการรับมืออัลกอริทึมที่เสื่อมสภาพและการย้ายสู่ PQC',
    ['Post-Quantum Cryptography (PQC)']
  ],

  // === 5.2 Security Operations (39) ===
  V052: [
    'Ongoing observation of systems, networks, endpoints, and logs to detect anomalies, policy violations, or potential security incidents.',
    'การเฝ้าติดตามระบบ เครือข่าย เครื่องปลายทาง และบันทึกเหตุการณ์อย่างต่อเนื่องเพื่อตรวจจับความผิดปกติหรือสัญญาณการโจมตี',
    'Continuous monitoring of cloud audit logs alerted analysts to an unexpected IAM role change.',
    'การเฝ้าติดตามบันทึกคลาวด์อย่างต่อเนื่องแจ้งเตือนนักวิเคราะห์เมื่อมีการเปลี่ยนบทบาท IAM ผิดปกติ',
    'Logging records events, whereas monitoring actively watches and evaluates telemetry to spot issues.',
    'Logging คือการบันทึกเหตุการณ์ ส่วน Monitoring คือการเฝ้าติดตามและตรวจจับความผิดปกติจากบันทึกเหล่านั้น',
    ['Logging']
  ],
  V053: [
    'Any observable occurrence in a system or network, whether normal operational activity or potentially security-relevant.',
    'เหตุการณ์ใดๆ ที่สังเกตและบันทึกได้ในระบบหรือเครือข่าย ทั้งกิจกรรมปกติ (เช่น ล็อกอินสำเร็จ) และกิจกรรมที่อาจเกี่ยวข้องกับความปลอดภัย',
    'A user login, a firewall connection log, and a file download are all recorded as system events.',
    'การเข้าสู่ระบบ บันทึกการเชื่อมต่อไฟร์วอลล์ และการดาวน์โหลดไฟล์ ล้วนถูกบันทึกเป็น Event',
    'Distinguish Event (any observable occurrence) -> Alert (automated signal flagging suspicious activity) -> Incident (confirmed or active security impact).',
    'แยกให้ชัด: Event (เหตุการณ์ทั่วไปที่สังเกตได้) -> Alert (สัญญาณแจ้งเตือนให้ตรวจ) -> Incident (เหตุการณ์ที่กระทบหรือคุกคามความปลอดภัย)',
    ['Alert', 'Incident']
  ],
  V055: [
    'An event or series of events that actually or imminently jeopardizes the confidentiality, integrity, or availability of an information system or violates security policy.',
    'เหตุการณ์ที่กระทบหรือคุกคามความลับ ความถูกต้องสมบูรณ์ หรือความพร้อมใช้งานของระบบ หรือละเมิดนโยบายความปลอดภัยอย่างมีนัยสำคัญ',
    'After confirming unauthorized ransomware encryption on file servers, the SOC escalated the alert to a security incident.',
    'หลังยืนยันว่าไฟล์เซิร์ฟเวอร์ถูกแรนซัมแวร์เข้ารหัสโดยมิชอบ ทีม SOC จึงยกระดับแจ้งเตือนเป็น Security Incident',
    'Not every event or alert is an incident; triage and analysis validate whether an alert represents an actual incident.',
    'ไม่ใช่ทุก Event หรือ Alert จะเป็น Incident ต้องผ่านการคัดกรองและวิเคราะห์ก่อนประกาศเป็น Incident',
    ['Event', 'Alert']
  ],
  V056: [
    'A chronological record of security-relevant actions—such as permission changes, data access, and administrative commands—retained for accountability and review.',
    'บันทึกกิจกรรมสำคัญด้านความปลอดภัยตามลำดับเวลา เช่น การแก้สิทธิ์ การเข้าถึงข้อมูลลับ หรือคำสั่งผู้ดูแลระบบ เพื่อการตรวจสอบย้อนหลังและความรับผิดชอบ',
    'Auditors reviewed the database audit log to verify who accessed restricted HR records.',
    'ผู้ตรวจสอบตรวจ Audit Log ของฐานข้อมูลเพื่อยืนยันว่าใครเข้าถึงข้อมูลฝ่ายบุคคลชั้น Restricted',
    'Audit logs must be protected against unauthorized alteration or deletion so they remain trustworthy for audits and forensics.',
    'Audit Log ต้องได้รับการป้องกันจากการแก้ไขหรือลบโดยมิชอบ เพื่อให้เชื่อถือได้สำหรับการตรวจสอบและการสืบสวน',
    ['System log', 'Authentication log']
  ],
  V057: [
    'A log recording sign-in attempts, MFA challenges, lockouts, and token issuance to monitor account access and detect credential attacks.',
    'บันทึกกิจกรรมการยืนยันตัวตน เช่น การล็อกอินสำเร็จหรือล้มเหลว การยืนยัน MFA การล็อกบัญชี และการออกโทเคน เพื่อตรวจจับการโจมตีบัญชี',
    'Repeated failed logins in the authentication log revealed a password-spraying attempt against VPN accounts.',
    'การล็อกอินล้มเหลวซ้ำๆ ใน Authentication Log เผยให้เห็นความพยายามโจมตีแบบ Password Spraying บนบัญชี VPN',
    'Authentication logs are primary evidence for investigating brute force, credential stuffing, and impossible travel alerts.',
    'Authentication Log เป็นหลักฐานหลักในการตรวจจับ Brute Force, Credential Stuffing และความผิดปกติของการเข้าสู่ระบบ',
    ['Audit log', 'Application log']
  ],
  V058: [
    'A log generated by an operating system or platform capturing startup, service status, driver errors, and kernel or host-level events.',
    'บันทึกเหตุการณ์ระดับระบบปฏิบัติการ เช่น การเปิดปิดบริการ ข้อผิดพลาดของระบบ เคอร์เนล และการเปลี่ยนแปลงระดับโฮสต์',
    'The administrator checked the Windows System log to see why the antivirus service stopped unexpectedly.',
    'ผู้ดูแลระบบตรวจ System Log เพื่อหาสาเหตุที่บริการแอนติไวรัสหยุดทำงานกะทันหัน',
    'System logs provide host operational context that complements authentication and application logs during incident triage.',
    'System Log ให้บริบทการทำงานระดับเครื่องซึ่งช่วยเสริม Authentication Log และ Application Log ระหว่างวิเคราะห์เหตุการณ์',
    ['Application log', 'Audit log']
  ],
  V059: [
    'A log generated by a software application recording business transactions, API requests, errors, and user actions within the app.',
    'บันทึกกิจกรรมที่สร้างจากตัวแอปพลิเคชัน เช่น คำขอ API การทำธุรกรรม ข้อผิดพลาด และการกระทำของผู้ใช้ภายในโปรแกรม',
    'Application logs showed repeated malformed SQL queries submitted through the public search endpoint.',
    'Application Log แสดงคำสั่ง SQL ผิดปกติที่ถูกส่งเข้ามาซ้ำๆ ผ่านหน้าค้นหาสาธารณะ',
    'Application logs reveal web and logic-layer attacks (such as SQL injection or abuse) that OS or firewall logs may miss.',
    'Application Log ช่วยให้เห็นการโจมตีระดับแอป (เช่น SQL Injection หรือการใช้ฟังก์ชันผิดวัตถุประสงค์) ที่ Log ของ OS หรือไฟร์วอลล์อาจไม่เห็น',
    ['System log', 'Audit log']
  ],
  V061: [
    'Automatically transmitting log records from endpoints, servers, and network appliances to a central log collector or SIEM.',
    'การส่งต่อบันทึกเหตุการณ์จากเครื่องปลายทาง เซิร์ฟเวอร์ และอุปกรณ์เครือข่ายไปยังศูนย์รวมบันทึกหรือ SIEM โดยอัตโนมัติ',
    'Log forwarding ensures that even if an attacker wipes local host logs, copies remain preserved on the central SIEM.',
    'การส่งต่อ Log ไปยังศูนย์กลางช่วยให้ยังมีสำเนาหลักฐานเก็บรักษาไว้ใน SIEM แม้ผู้โจมตีจะลบบันทึกในเครื่องที่ถูกบุกรุก',
    'Forwarding logs off-host protects forensic visibility and enables centralized correlation across multiple systems.',
    'การส่ง Log ออกนอกเครื่องช่วยปกป้องหลักฐานและทำให้ SIEM เชื่อมโยงเหตุการณ์ข้ามหลายระบบได้',
    ['Log aggregation']
  ],
  V062: [
    'Storing log records for a defined period based on regulatory, legal, operational, and forensic investigation requirements.',
    'การเก็บบันทึกเหตุการณ์ไว้ตามระยะเวลาที่กำหนด เพื่อให้สอดคล้องกับกฎหมาย มาตรฐาน การตรวจสอบย้อนหลัง และการสืบสวนเหตุการณ์',
    'A 12-month log retention policy allowed responders to trace an intrusion that began four months earlier.',
    'นโยบายเก็บ Log นาน 12 เดือนช่วยให้ทีมรับมือเหตุการณ์สืบย้อนรอยการบุกรุกที่เริ่มขึ้นเมื่อ 4 เดือนก่อนได้',
    'Too-short retention destroys forensic trails; retention duration should balance legal/security needs, storage cost, and privacy rules.',
    'เก็บ Log สั้นเกินไปอาจไม่มีหลักฐานย้อนหลัง ส่วนระยะเวลาเก็บต้องสมดุลทั้งกฎหมาย ความมั่นคง ต้นทุน และความเป็นส่วนตัว',
    ['Data retention']
  ],
  V066: [
    'Security Operations Center—a centralized team, process, and technology function responsible for continuous security monitoring, detection, triage, and incident coordination.',
    'ศูนย์ปฏิบัติการด้านความปลอดภัยไซเบอร์ ทำหน้าที่เฝ้าระวัง ตรวจจับ คัดกรองแจ้งเตือน วิเคราะห์ภัยคุกคาม และประสานงานรับมือเหตุการณ์อย่างต่อเนื่อง',
    'The SOC triaged the high-severity EDR alert within ten minutes and initiated containment under the IRP.',
    'ทีม SOC คัดกรองแจ้งเตือนระดับสูงจาก EDR ภายในสิบนาทีและเริ่มจำกัดวงความเสียหายตามแผน IRP',
    'The SOC focuses on ongoing operational monitoring and detection; major business or legal decisions escalate to leadership and legal counsel.',
    'SOC ดูแลการเฝ้าระวังและตรวจจับต่อเนื่อง ส่วนการตัดสินใจเชิงธุรกิจหรือกฎหมายต้องส่งต่อผู้บริหารและฝ่ายกฎหมายตามแผน',
    ['Security Information and Event Management (SIEM)']
  ],
  V068: [
    'In security operations, a documented scenario or detection rule logic specifying what threat behavior to detect, which logs are needed, and how analysts respond.',
    'ในงานปฏิบัติการความปลอดภัย หมายถึงกรณีการใช้งานหรือเงื่อนไขตรวจจับภัยที่ระบุชัดว่าจะตรวจจับพฤติกรรมใด ใช้ Log แหล่งใด และนักวิเคราะห์ต้องรับมืออย่างไร',
    'The SOC engineered a SIEM use case to alert when an administrator account logs in from an unusual country and exports bulk data.',
    'ทีม SOC สร้าง Use Case ใน SIEM เพื่อแจ้งเตือนเมื่อบัญชีผู้ดูแลล็อกอินจากประเทศผิดปกติและส่งออกข้อมูลจำนวนมาก',
    'Effective SIEM use cases require the right log sources, tuning to reduce false positives, and clear triage playbooks.',
    'Use Case ที่ดีต้องมีแหล่ง Log ครบ มีการปรับจูนลด False Positive และมีแนวทางคัดกรองที่ชัดเจน'
  ],
  V069: [
    'Ranking alerts, vulnerabilities, or incidents in order of urgency and risk so limited security resources address the highest-impact issues first.',
    'การจัดลำดับความสำคัญของแจ้งเตือน ช่องโหว่ หรือเหตุการณ์ตามความเสี่ยง ความรุนแรง และความเร่งด่วน เพื่อให้ทีมจัดการเรื่องที่กระทบมากที่สุดก่อน',
    'Effective prioritization places an active ransomware alert on a domain controller ahead of a low-severity informational warning.',
    'การจัดลำดับความสำคัญที่ดีจะจัดการแจ้งเตือนแรนซัมแวร์บน Domain Controller ก่อนคำเตือนระดับต่ำ',
    'Base prioritization on asset criticality, impact, urgency, and exploitability—not merely alert timestamp or volume.',
    'จัดลำดับความสำคัญจากความสำคัญของสินทรัพย์ ผลกระทบ ความเร่งด่วน และโอกาสถูกโจมตี ไม่ใช่เพียงลำดับเวลาหรือจำนวนแจ้งเตือน',
    ['Security Event Triage']
  ],
  V071: [
    'A rating indicating the technical seriousness or potential harm of an alert, vulnerability, or incident (e.g., Critical, High, Medium, Low).',
    'ระดับความรุนแรงของแจ้งเตือน ช่องโหว่ หรือเหตุการณ์ เพื่อช่วยประเมินขนาดอันตรายและกำหนดแนวทางตอบสนอง',
    'A remotely exploitable vulnerability on an internet-facing server received a Critical severity rating.',
    'ช่องโหว่ที่โจมตีจากระยะไกลได้บนเซิร์ฟเวอร์ที่ออกอินเทอร์เน็ตถูกจัดความรุนแรงระดับ Critical',
    'Severity alone is not the full priority picture—combine severity with asset criticality, exposure, and active threat context.',
    'ระดับความรุนแรงอย่างเดียวไม่ใช่ลำดับความสำคัญทั้งหมด ต้องพิจารณาร่วมกับความสำคัญของสินทรัพย์ การเปิดรับ และบริบทภัยจริง',
    ['Impact', 'Urgency']
  ],
  V072: [
    'The magnitude of business, operational, financial, legal, or safety harm that an incident or vulnerability could cause or has caused.',
    'ขนาดของผลกระทบหรือความเสียหายต่อธุรกิจ การดำเนินงาน การเงิน กฎหมาย หรือความปลอดภัยที่อาจเกิดหรือเกิดขึ้นแล้ว',
    'An outage affecting the hospital\'s patient-care system carries far higher impact than an outage on an internal test server.',
    'การล่มของระบบดูแลผู้ป่วยในโรงพยาบาลมีผลกระทบสูงกว่าการล่มของเซิร์ฟเวอร์ทดสอบภายในมาก',
    'Impact measures how badly the organization is harmed; combine impact with urgency and likelihood when prioritizing response.',
    'Impact วัดขนาดความเสียหายต่อองค์กร ควรใช้ควบคู่กับความเร่งด่วนและโอกาสเกิดเพื่อจัดลำดับการตอบสนอง',
    ['Severity', 'Urgency']
  ],
  V073: [
    'How quickly an incident or vulnerability requires action to prevent escalating damage or missed deadlines.',
    'ระดับความเร่งด่วนที่ต้องลงมือจัดการเพื่อหยุดความเสียหายไม่ให้ลุกลามหรือป้องกันการพลาดกรอบเวลาสำคัญ',
    'Active lateral movement inside production carries immediate urgency compared with a dormant misconfiguration in a lab.',
    'การเคลื่อนที่ข้ามเครื่องที่กำลังเกิดขึ้นในระบบผลิตมีความเร่งด่วนสูงกว่าการตั้งค่าผิดในห้องทดสอบ',
    'High impact plus high urgency produces the highest triage priority (e.g., active containment before routine patching).',
    'ผลกระทบสูงร่วมกับความเร่งด่วนสูงจะได้ลำดับความสำคัญสูงสุดในการคัดกรองและตอบสนอง',
    ['Impact', 'Severity']
  ],
  V074: [
    'The relative importance of a system, application, or dataset to core business operations, safety, or regulatory obligations.',
    'ระดับความสำคัญของสินทรัพย์ ระบบ หรือข้อมูลต่อภารกิจหลักขององค์กร ความปลอดภัย หรือข้อกำหนดทางกฎหมาย',
    'Because the Active Directory domain controller has maximum asset criticality, alerts targeting it receive immediate investigation.',
    'เนื่องจาก Domain Controller มีความสำคัญของสินทรัพย์สูงสุด แจ้งเตือนที่เกี่ยวข้องจึงได้รับการตรวจสอบทันที',
    'The same vulnerability or alert warrants higher priority on a mission-critical asset than on an isolated low-value workstation.',
    'ช่องโหว่หรือแจ้งเตือนเดียวกันย่อมต้องให้ความสำคัญสูงกว่าเมื่อเกิดบนสินทรัพย์สำคัญต่อธุรกิจ',
    ['Asset', 'Impact']
  ],
  V077: [
    'A detection outcome in which a security tool correctly identifies and alerts on actual malicious or policy-violating activity.',
    'ผลการตรวจจับที่ถูกต้อง โดยระบบแจ้งเตือนเมื่อมีภัยคุกคามหรือการละเมิดนโยบายเกิดขึ้นจริง',
    'The EDR generated a true positive when it flagged an attacker running an unauthorized credential-dumping tool.',
    'EDR สร้างผล True Positive เมื่อแจ้งเตือนผู้โจมตีที่กำลังรันเครื่องมือดึงข้อมูลรับรองโดยมิชอบ',
    'Compare all four detection outcomes: True Positive (real threat detected), True Negative (benign ignored), False Positive (false alarm), False Negative (missed threat).',
    'เทียบให้ครบ 4 สถานะ: True Positive (เจอภัยจริง), True Negative (ปกติและไม่เตือน), False Positive (เตือนพลาด), False Negative (พลาดภัยจริง)',
    ['False Positive', 'True negative']
  ],
  V078: [
    'A detection outcome in which a security control correctly treats benign, authorized activity as normal and does not raise a false alert.',
    'ผลการตรวจจับที่ถูกต้อง โดยระบบไม่แจ้งเตือนเมื่อกิจกรรมที่เกิดขึ้นเป็นกิจกรรมปกติที่ได้รับอนุญาต',
    'Routine scheduled backups completed without triggering alerts, representing a true negative.',
    'การสำรองข้อมูลตามรอบปกติทำงานเสร็จโดยไม่สร้างแจ้งเตือนผิดพลาด ถือเป็น True Negative',
    'True Negative is normal silence on benign traffic; do not confuse it with False Negative (silence when a real attack was missed).',
    'True Negative คือไม่เตือนเมื่อปกติ อย่าสับสนกับ False Negative ที่ระบบเงียบทั้งที่เกิดการโจมตีจริง',
    ['False Negative', 'True positive']
  ],
  V080: [
    'A threat actor primarily motivated by financial profit through activities such as ransomware, fraud, payment-card theft, or extortion.',
    'ผู้ก่อภัยคุกคามที่มีแรงจูงใจหลักเพื่อผลประโยชน์ทางการเงิน เช่น การเรียกค่าไถ่ด้วยแรนซัมแวร์ การฉ้อโกง หรือการขโมยข้อมูลไปขาย',
    'Organized cybercriminals deployed ransomware demanding payment in cryptocurrency to decrypt company files.',
    'กลุ่มอาชญากรไซเบอร์ปล่อยแรนซัมแวร์เรียกค่าไถ่เป็นคริปโทเคอร์เรนซีเพื่อแลกกุญแจถอดรหัสไฟล์บริษัท',
    'Associate cybercriminals primarily with financial gain, in contrast to nation-states (espionage/geopolitics) or hacktivists (ideology).',
    'เชื่อมโยง Cybercriminal กับแรงจูงใจทางการเงินเป็นหลัก ต่างจาก Nation-state (จารกรรม/ภูมิรัฐศาสตร์) และ Hacktivist (อุดมการณ์)',
    ['Nation-state', 'Hacktivist']
  ],
  V081: [
    'A well-funded, sophisticated threat actor sponsored by or affiliated with a national government, often pursuing espionage, intelligence gathering, or strategic disruption.',
    'ผู้ก่อภัยคุกคามที่มีรัฐสนับสนุน มีทรัพยากรและทักษะสูง มักมุ่งเน้นการจารกรรม ขโมยความลับทางยุทธศาสตร์ หรือการก่อกวนโครงสร้างพื้นฐานสำคัญ',
    'A nation-state group maintained stealthy long-term persistence inside a defense contractor\'s network to steal design blueprints.',
    'กลุ่มผู้โจมตีระดับรัฐแฝงตัวระยะยาวในเครือข่ายผู้รับเหมาด้านกลาโหมเพื่อขโมยแบบพิมพ์เขียว',
    'Nation-state actors (often associated with APTs) emphasize stealth, persistence, and geopolitical or espionage objectives.',
    'ผู้โจมตีระดับรัฐมักมีทรัพยากรสูง แฝงตัวแนบเนียนระยะยาว (APT) และมีเป้าหมายด้านจารกรรมหรือยุทธศาสตร์',
    ['Cybercriminal', 'Hacktivist']
  ],
  V082: [
    'A threat actor motivated by political, social, or ideological causes who uses cyberattacks such as website defacement, leaks, or DDoS to draw attention to a cause.',
    'ผู้ก่อภัยคุกคามที่ลงมือโจมตีเพื่อผลักดันอุดมการณ์ทางการเมืองหรือสังคม เช่น การเปลี่ยนหน้าเว็บ การปล่อยข้อมูล หรือการโจมตี DDoS',
    'Hacktivists launched a DDoS attack against an energy company\'s website to protest a pipeline project.',
    'กลุ่ม Hacktivist โจมตี DDoS ใส่เว็บไซต์บริษัทพลังงานเพื่อประท้วงโครงการท่อส่ง',
    'Identify Hacktivist by ideological or political motivation rather than financial extortion.',
    'สังเกตคำใบ้ด้านอุดมการณ์หรือการประท้วงทางสังคม/การเมืองเพื่อเลือก Hacktivist แทนอาชญากรไซเบอร์ทั่วไป',
    ['Cybercriminal', 'Nation-state']
  ],
  V083: [
    'An unskilled or minimally experienced attacker who relies on prebuilt scripts, exploit kits, or tools written by others without deeply understanding how they work.',
    'ผู้โจมตีที่มีทักษะจำกัด อาศัยสคริปต์หรือเครื่องมือสำเร็จรูปที่ผู้อื่นสร้างไว้เพื่อลองโจมตีโดยไม่ได้เข้าใจกลไกเชิงลึก',
    'A script kiddie ran a publicly downloaded scanner against random web servers looking for default passwords.',
    'Script Kiddie นำสแกนเนอร์ที่ดาวน์โหลดจากสาธารณะมาสุ่มสแกนเว็บเซิร์ฟเวอร์เพื่อหารหัสผ่านค่าเริ่มต้น',
    'Even low-skill script kiddies can cause real damage if basic hygiene (patching, strong authentication) is neglected.',
    'แม้ทักษะจำกัด แต่ Script Kiddie ก็สร้างความเสียหายได้จริงหากองค์กรละเลยพื้นฐานอย่างการแพตช์และรหัสผ่านที่แข็งแรง',
    ['Cybercriminal', 'Nation-state']
  ],
  V085: [
    'An employee, contractor, or trusted partner who intentionally misuses authorized access to steal data, sabotage systems, or commit fraud.',
    'บุคคลภายใน (พนักงาน ผู้รับเหมา หรือคู่ค้า) ที่มีสิทธิ์เข้าถึงและจงใจใช้สิทธิ์ในทางมิชอบเพื่อขโมยข้อมูล ก่อวินาศกรรม หรือทุจริต',
    'Before resigning, a malicious insider downloaded the company\'s confidential client list to sell to a competitor.',
    'ก่อนลาออก พนักงานที่มีเจตนาร้ายดาวน์โหลดรายชื่อลูกค้าชั้นความลับเพื่อนำไปขายให้คู่แข่ง',
    'Distinguish Malicious Insider (intentional harm) from Negligent Insider (accidental mistake); least privilege, SoD, and DLP help mitigate both.',
    'แยก Malicious Insider (ตั้งใจก่อภัย) ออกจาก Negligent Insider (พลาดจากความประมาท) โดยใช้ Least Privilege, SoD และ DLP ช่วยลดความเสี่ยง',
    ['Negligent insider', 'Insider Risk']
  ],
  V086: [
    'An authorized insider who unintentionally creates security exposure through carelessness, human error, or failure to follow policy.',
    'บุคคลภายในที่ไม่ได้มีเจตนาร้าย แต่ก่อความเสี่ยงหรือเหตุข้อมูลรั่วไหลจากความประมาท ความผิดพลาด หรือไม่ปฏิบัติตามขั้นตอน',
    'A negligent insider accidentally emailed an unencrypted spreadsheet of employee records to an external recipient.',
    'พนักงานที่ประมาทเผลอส่งไฟล์สเปรดชีตข้อมูลพนักงานที่ไม่ได้เข้ารหัสไปยังผู้รับภายนอกโดยไม่ได้ตั้งใจ',
    'Negligent insiders lack malicious intent; technical guardrails (DLP, least privilege) and security awareness training reduce accidental errors.',
    'Negligent Insider ไม่มีเจตนาร้าย การอบรมความตระหนักร่วมกับมาตรการป้องกันทางเทคนิค (เช่น DLP, Least Privilege) ช่วยลดความผิดพลาดได้',
    ['Malicious insider', 'Insider Risk']
  ],
  V087: [
    'A primary threat-actor motivation centered on monetary profit through extortion, theft, fraud, or selling stolen data.',
    'แรงจูงใจด้านผลประโยชน์ทางการเงิน ซึ่งเป็นเป้าหมายหลักของอาชญากรไซเบอร์ เช่น การเรียกค่าไถ่ การขโมยเงิน หรือการขายข้อมูล',
    'Ransomware operators and BEC scammers are typically driven by financial gain.',
    'ผู้ปล่อยแรนซัมแวร์และมิจฉาชีพ BEC มักมีแรงจูงใจหลักคือผลประโยชน์ทางการเงิน',
    'Match motivation clues in exam scenarios to actor profiles: financial gain typically aligns with cybercriminals.',
    'จับคู่แรงจูงใจในโจทย์กับประเภทผู้โจมตี: ผลประโยชน์ทางการเงินมักสอดคล้องกับ Cybercriminal',
    ['Espionage', 'Ideology']
  ],
  V088: [
    'The covert gathering of confidential political, military, commercial, or intellectual-property information without authorization.',
    'การลักลอบสืบหาหรือขโมยข้อมูลลับด้านการเมือง ความมั่นคง การค้า หรือทรัพย์สินทางปัญญาโดยไม่ได้รับอนุญาต',
    'Covert theft of proprietary pharmaceutical research represents corporate or state-backed espionage.',
    'การลักลอบขโมยข้อมูลวิจัยยาที่เป็นความลับทางธุรกิจจัดเป็นการจารกรรม (Espionage)',
    'Espionage emphasizes stealthy long-term intelligence collection rather than visible disruption or ransom demands.',
    'การจารกรรมเน้นการแฝงตัวเก็บข้อมูลลับอย่างเงียบเชียบ ต่างจากการเรียกค่าไถ่หรือการก่อกวนที่แสดงตัวชัดเจน',
    ['Financial gain', 'Disruption']
  ],
  V089: [
    'A set of political, social, or philosophical beliefs that motivates certain threat actors (such as hacktivists) to target specific organizations.',
    'อุดมการณ์หรือความเชื่อทางการเมือง/สังคมที่ใช้เป็นแรงจูงใจในการโจมตีองค์กรที่ผู้โจมตีไม่เห็นด้วย',
    'An attacker defaced a ministry portal to broadcast a political message driven by ideology.',
    'ผู้โจมตีเปลี่ยนหน้าเว็บไซต์หน่วยงานเพื่อประกาศข้อความทางการเมืองจากแรงจูงใจด้านอุดมการณ์',
    'Ideology is the hallmark motivation of hacktivists, distinguishing them from financially motivated cybercriminals.',
    'อุดมการณ์เป็นแรงจูงใจเด่นของกลุ่ม Hacktivist ซึ่งแยกออกจากอาชญากรไซเบอร์ที่หวังเงิน',
    ['Financial gain', 'Revenge']
  ],
  V090: [
    'A personal grievance or desire for retaliation that can motivate a disgruntled insider or former employee to harm organizational systems or data.',
    'ความต้องการแก้แค้นจากความไม่พอใจส่วนตัว ซึ่งอาจเป็นแรงจูงใจให้พนักงานที่ไม่พอใจหรืออดีตพนักงานทำลายระบบหรือปล่อยข้อมูลลับ',
    'Prompt offboarding and access revocation help prevent an act of revenge by a terminated administrator.',
    'การเพิกถอนสิทธิ์ทันทีเมื่อพ้นสภาพช่วยป้องกันการแก้แค้นจากอดีตผู้ดูแลระบบ',
    'Revenge is a common motive for disgruntled insiders; timely deprovisioning and separation of duties reduce this risk.',
    'การแก้แค้นเป็นแรงจูงใจที่พบบ่อยในกลุ่ม Disgruntled Insider จึงต้องถอนสิทธิ์ทันทีเมื่อพ้นสภาพและแบ่งแยกหน้าที่',
    ['Malicious insider', 'Ideology']
  ],
  V094: [
    'Indicator of Attack—proactive evidence of an adversary\'s real-time behavior, intent, and tactics while an attack is underway.',
    'ตัวบ่งชี้พฤติกรรมการโจมตีที่เน้นการตรวจจับเจตนาและเทคนิคของผู้โจมตีขณะที่กำลังลงมือ แทนการรอเพียงร่องรอยหลังถูกบุกรุก',
    'An EDR flagged an IOA when a document macro spawned PowerShell to download an unknown payload.',
    'EDR แจ้งเตือน IOA เมื่อมาโครในเอกสารสั่งเปิด PowerShell เพื่อดาวน์โหลดไฟล์แปลกปลอม',
    'Compare IOA (behavioral/intent-focused, proactive during attack) with IOC (forensic artifact like a file hash or IP often observed after compromise).',
    'เทียบ IOA (ดูพฤติกรรมและเจตนาขณะเกิดเหตุ เชิงรุก) กับ IOC (ร่องรอยหลักฐานเช่นค่าแฮชหรือ IP ที่มักพบหลังเกิดการบุกรุก)',
    ['Indicator of Compromise (IOC)', 'TTPs']
  ],
  V095: [
    'Tactics, Techniques, and Procedures—the high-level goals (tactics), technical methods (techniques), and specific step-by-step implementations (procedures) used by threat actors.',
    'ยุทธวิธี (เป้าหมาย) เทคนิค (วิธีการ) และขั้นตอนปฏิบัติเฉพาะของผู้โจมตี ซึ่งยากต่อการเปลี่ยนแปลงกว่าตัวบ่งชี้พื้นฐานอย่าง IP หรือค่าแฮช',
    'Defenders mapped the adversary\'s TTPs to MITRE ATT&CK to build durable behavioral detections.',
    'ฝ่ายป้องกันจับคู่ TTPs ของผู้โจมตีเข้ากับ MITRE ATT&CK เพื่อสร้างกฎตรวจจับเชิงพฤติกรรมที่ยั่งยืน',
    'TTPs sit at the top of the Pyramid of Pain: detecting TTPs is far harder for attackers to evade than blocking single IP addresses or file hashes.',
    'การตรวจจับระดับ TTPs ทำให้ผู้โจมตีหลบเลี่ยงได้ยากกว่าการบล็อกแค่ IP หรือค่าแฮชไฟล์ที่เปลี่ยนได้ง่าย',
    ['Indicator of Compromise (IOC)', 'IOA']
  ],
  V096: [
    'A continuous stream of threat data—such as malicious IPs, domains, hashes, or advisories—supplied by commercial, open-source, or industry-sharing sources.',
    'แหล่งข้อมูลภัยคุกคามที่อัปเดตต่อเนื่อง เช่น รายชื่อ IP โดเมน ค่าแฮช หรือคำเตือนช่องโหว่ จากผู้ให้บริการ แหล่งเปิด หรือเครือข่ายแบ่งปันข้อมูล',
    'The SIEM ingests a curated threat feed to flag outbound connections to known command-and-control domains.',
    'SIEM รับข้อมูลจาก Threat Feed เพื่อแจ้งเตือนเมื่อมีการเชื่อมต่อไปยังโดเมนควบคุมสั่งการที่เป็นอันตราย',
    'A raw threat feed is not automatically actionable intelligence—it must be vetted for accuracy, relevance, and timeliness to avoid false positives.',
    'Threat Feed ดิบยังไม่เท่ากับข่าวกรองที่พร้อมใช้ทันที ต้องคัดกรองความแม่นยำ ความเกี่ยวข้อง และความทันสมัยเพื่อลด False Positive',
    ['Cyber Threat Intelligence (CTI)']
  ],
  V097: [
    'High-level threat intelligence describing broad threat trends, adversary motivations, and geopolitical or industry risks to inform executive and long-term planning.',
    'ข่าวกรองภัยคุกคามภาพรวมระดับสูง เช่น แนวโน้มภัยคุกคาม แรงจูงใจผู้โจมตี และความเสี่ยงระดับอุตสาหกรรม เพื่อช่วยผู้บริหารวางแผนระยะยาว',
    'The CISO presented strategic intelligence on healthcare ransomware trends to justify multi-year security investments.',
    'CISO นำเสนอ Strategic Intelligence เรื่องแนวโน้มแรนซัมแวร์ในกลุ่มโรงพยาบาลเพื่อประกอบแผนลงทุนความปลอดภัยระยะยาว',
    'Distinguish CTI levels: Strategic (executives/long-term trends), Tactical (TTPs for defenders), Operational (specific campaigns), Technical (IOCs/tools).',
    'แยกระดับข่าวกรอง: Strategic (ผู้บริหาร/แนวโน้มระยะยาว), Tactical (TTPs สำหรับทีมป้องกัน), Operational (ปฏิบัติการเฉพาะ), Technical (ตัวบ่งชี้ทางเทคนิค)',
    ['Tactical intelligence', 'Operational intelligence', 'Technical intelligence']
  ],
  V098: [
    'Threat intelligence detailing adversary TTPs, attack vectors, and tools to help defenders, architects, and SOC teams strengthen detection and controls.',
    'ข่าวกรองที่อธิบายยุทธวิธี เทคนิค และเครื่องมือของผู้โจมตี เพื่อช่วยให้ทีมป้องกัน สถาปนิก และ SOC ปรับปรุงกฎตรวจจับและมาตรการป้องกัน',
    'SOC engineers used tactical intelligence on credential-dumping TTPs to tune EDR detection rules.',
    'วิศวกร SOC ใช้ Tactical Intelligence เรื่อง TTPs การขโมยข้อมูลรับรองเพื่อปรับแต่งกฎตรวจจับใน EDR',
    'Tactical intelligence answers HOW adversaries operate (TTPs) and helps defenders tune controls and detection logic.',
    'Tactical Intelligence ตอบว่าผู้โจมตีใช้วิธีการอย่างไร (TTPs) เพื่อให้ฝ่ายป้องกันปรับปรุงมาตรการและกฎตรวจจับ',
    ['Strategic intelligence', 'Technical intelligence']
  ],
  V099: [
    'Threat intelligence providing actionable details about specific impending or ongoing attack campaigns, targets, timing, and infrastructure.',
    'ข่าวกรองที่ให้รายละเอียดเกี่ยวกับปฏิบัติการหรือแคมเปญโจมตีเฉพาะที่กำลังจะเกิดหรือกำลังดำเนินอยู่ เพื่อสนับสนุนการเตรียมรับมือและสืบสวน',
    'Operational intelligence warned regional banks of an active phishing campaign targeting wire-transfer staff that week.',
    'Operational Intelligence เตือนธนาคารในภูมิภาคถึงแคมเปญฟิชชิงที่กำลังพุ่งเป้าพนักงานโอนเงินในสัปดาห์นั้น',
    'Operational intelligence focuses on specific campaigns (who, when, and targeting) for incident responders and threat hunters.',
    'Operational Intelligence มุ่งเน้นปฏิบัติการโจมตีเฉพาะ (ใคร เมื่อใด เป้าหมายใด) เพื่อช่วยทีมรับมือเหตุการณ์และ Threat Hunter',
    ['Strategic intelligence', 'Tactical intelligence']
  ],
  V100: [
    'Threat intelligence consisting of specific observable technical indicators—such as file hashes, malicious URLs, IP addresses, or registry keys—often consumed by security tools.',
    'ข่าวกรองเชิงเทคนิคที่ประกอบด้วยตัวบ่งชี้เฉพาะ เช่น ค่าแฮชไฟล์ URL อันตราย หรือ IP Address ซึ่งมักป้อนเข้าสู่ระบบตรวจจับหรือไฟร์วอลล์',
    'Technical intelligence provided SHA-256 hashes of a newly observed trojan for endpoint scanning.',
    'Technical Intelligence ให้ค่าแฮช SHA-256 ของโทรจันสายพันธุ์ใหม่เพื่อนำไปสแกนบนเครื่องปลายทาง',
    'Technical intelligence (IOCs) has a short shelf life because attackers can rapidly change IPs, domains, and file hashes.',
    'Technical Intelligence มีอายุสั้นเพราะผู้โจมตีเปลี่ยน IP โดเมน หรือค่าแฮชได้ง่าย จึงต้องใช้ร่วมกับบริบทและ TTPs',
    ['Tactical intelligence', 'Indicator of Compromise (IOC)']
  ],
  V102: [
    'A structured model (developed by Lockheed Martin) describing seven sequential stages of an intrusion from reconnaissance through actions on objectives.',
    'กรอบแนวคิดอธิบาย 7 ขั้นตอนของการโจมตีไซเบอร์ (ตั้งแต่ Reconnaissance จนถึง Actions on Objectives) เพื่อช่วยวิเคราะห์จุดตัดวงจรการโจมตี',
    'Blocking the phishing link during the Delivery phase of the Cyber Kill Chain prevented malware installation.',
    'การบล็อกลิงก์ฟิชชิงตั้งแต่ช่วง Delivery ของ Cyber Kill Chain ช่วยหยุดไม่ให้เกิดการติดตั้งมัลแวร์',
    'Breaking any stage of the Cyber Kill Chain disrupts the attack sequence; compare with MITRE ATT&CK (non-sequential TTP matrix) and Diamond Model (4-node intrusion analysis).',
    'การตัดตอนขั้นตอนใดขั้นตอนหนึ่งใน Cyber Kill Chain ช่วยหยุดการโจมตีได้ เทียบกับ MITRE ATT&CK (เมทริกซ์ TTPs) และ Diamond Model (วิเคราะห์ 4 องค์ประกอบ)',
    ['MITRE ATT&CK', 'Diamond Model']
  ],
  V103: [
    'An intrusion analysis framework relating four core features of a malicious event: Adversary, Infrastructure, Capability, and Victim.',
    'กรอบวิเคราะห์เหตุการณ์บุกรุกโดยเชื่อมโยง 4 องค์ประกอบหลัก ได้แก่ ผู้โจมตี (Adversary), โครงสร้างพื้นฐาน (Infrastructure), ความสามารถ (Capability) และเหยื่อ (Victim)',
    'Analysts used the Diamond Model to link a phishing domain (infrastructure) and custom loader (capability) across two targeted victims.',
    'นักวิเคราะห์ใช้ Diamond Model เชื่อมโยงโดเมนฟิชชิง (Infrastructure) และมัลแวร์ (Capability) ข้ามเหยื่อสองราย',
    'Memorize the four Diamond Model vertices: Adversary, Infrastructure, Capability, and Victim.',
    'จำ 4 มุมหลักของ Diamond Model: Adversary, Infrastructure, Capability และ Victim',
    ['Cyber Kill Chain', 'MITRE ATT&CK']
  ],
  V104: [
    'An attack technique that systematically tries many passwords, PINs, or cryptographic keys until the correct value is found.',
    'เทคนิคการโจมตีด้วยการทดลองสุ่มหรือไล่ค่าจำนวนมาก (เช่น รหัสผ่าน PIN หรือกุญแจ) เพื่อหาค่าที่ถูกต้อง',
    'Rate limiting, account lockout policies, and MFA help defend login portals against brute-force attacks.',
    'การจำกัดอัตราการลอง ล็อกบัญชีเมื่อผิดเกินกำหนด และเปิดใช้ MFA ช่วยป้องกันหน้าล็อกอินจากการโจมตีแบบ Brute Force',
    'Longer, complex passwords/keys and rate limiting or MFA significantly increase the cost and difficulty of brute-force attacks.',
    'รหัสผ่าน/กุญแจที่ยาวและซับซ้อน ร่วมกับ Rate Limiting และ MFA ช่วยลดโอกาสสำเร็จของ Brute Force ได้มาก',
    ['Authentication log']
  ],
  V105: [
    'The unauthorized transfer, copying, or extraction of sensitive data from an organization\'s systems or networks to an external destination.',
    'การลักลอบนำ คัดลอก หรือส่งข้อมูลสำคัญออกนอกระบบหรือเครือข่ายขององค์กรโดยไม่ได้รับอนุญาต',
    'DLP alerts detected data exfiltration when a compromised workstation uploaded gigabytes of archived files to an unapproved cloud storage site.',
    'ระบบ DLP ตรวจพบการลักลอบนำข้อมูลออกเมื่อเครื่องที่ถูกบุกรุกอัปโหลดไฟล์สำรองขนาดใหญ่ไปยังคลาวด์ที่ไม่ได้รับอนุญาต',
    'Data exfiltration is a direct Confidentiality breach; egress filtering, DLP, and behavioral monitoring help detect and limit it.',
    'Data Exfiltration กระทบ Confidentiality โดยตรง การกรองทราฟฟิกขาออก DLP และการติดตามพฤติกรรมช่วยตรวจจับและจำกัดผลกระทบได้'
  ],

  // === 5.3 Incident Response (25) ===
  V108: [
    'The proactive incident response phase focused on establishing plans, roles, playbooks, tools, logging, training, and exercises before an incident occurs.',
    'ระยะเตรียมความพร้อมก่อนเกิดเหตุ เช่น การจัดทำแผน IRP กำหนดบทบาท Playbook เครื่องมือ Log การฝึกอบรม และการซ้อมรับมือ',
    'During preparation, the organization deployed centralized logging, defined CSIRT roles, and ran a tabletop exercise.',
    'ในระยะ Preparation องค์กรติดตั้งระบบรวม Log กำหนดบทบาททีม CSIRT และจัดซ้อมแผนบนโต๊ะ',
    'Preparation happens before an incident and directly determines how quickly and safely the team can detect, contain, and recover.',
    'Preparation ทำล่วงหน้าก่อนเกิดเหตุ และเป็นตัวชี้วัดสำคัญว่าทีมจะตรวจจับ จำกัดวง และกู้คืนได้เร็วและปลอดภัยเพียงใด',
    ['Detection', 'Post-incident activity']
  ],
  V109: [
    'Identifying signs of a potential security event or intrusion through monitoring tools, alerts, logs, or user reports.',
    'การตรวจพบสัญญาณหรือสิ่งบ่งชี้ว่าอาจเกิดเหตุการณ์ด้านความปลอดภัย จากเครื่องมือเฝ้าระวัง แจ้งเตือน บันทึก หรือรายงานจากผู้ใช้',
    'EDR and SIEM alerts enabled rapid detection of suspicious lateral movement on the internal network.',
    'แจ้งเตือนจาก EDR และ SIEM ช่วยให้ตรวจพบการเคลื่อนที่ข้ามเครื่องที่ผิดปกติได้อย่างรวดเร็ว',
    'Detection identifies potential signs, while Analysis validates scope, severity, and whether a true incident has occurred.',
    'Detection คือการตรวจพบสัญญาณ ส่วน Analysis คือการวิเคราะห์ยืนยันขอบเขต ความรุนแรง และความเป็นเหตุการณ์จริง',
    ['Analysis', 'Monitoring']
  ],
  V110: [
    'Investigating detected alerts and telemetry to validate whether an incident is real, determine its scope and root cause, and guide containment decisions.',
    'การสืบสวนและวิเคราะห์แจ้งเตือนกับหลักฐานเพื่อยืนยันเหตุการณ์ ประเมินขอบเขต สาเหตุ และใช้ตัดสินใจเลือกวิธีรับมือที่เหมาะสม',
    'During analysis, responders correlated endpoint telemetry and proxy logs to identify every host communicating with the malicious domain.',
    'ในขั้น Analysis ทีมรับมือเชื่อมโยงข้อมูลเครื่องปลายทางและ Proxy Log เพื่อระบุทุกเครื่องที่ติดต่อโดเมนอันตราย',
    'Thorough analysis avoids premature eradication or misdirected containment that could miss additional compromised hosts.',
    'การวิเคราะห์อย่างรอบคอบช่วยป้องกันการกำจัดภัยไม่ครบหรือการจำกัดวงผิดจุดจนหลุดเครื่องอื่นที่ถูกบุกรุก',
    ['Detection', 'Root cause analysis']
  ],
  V113: [
    'The incident response phase focused on safely restoring affected systems and data to normal operation, validating readiness, and monitoring for recurrence.',
    'ระยะกู้คืนระบบและข้อมูลให้กลับมาใช้งานตามปกติอย่างปลอดภัย พร้อมตรวจยืนยันความพร้อมและเฝ้าระวังไม่ให้เกิดซ้ำ',
    'After eradicating the malware and patching the flaw, the team entered recovery by restoring clean backups and monitoring network traffic.',
    'หลังกำจัดมัลแวร์และอุดช่องโหว่ ทีมเข้าสู่ระยะ Recovery โดยกู้คืนจากสำรองที่สะอาดและเฝ้าระวังทราฟฟิกต่อเนื่อง',
    'Recovery comes after containment and eradication; restoring before eradication risks immediate re-infection.',
    'Recovery ทำหลัง Containment และ Eradication หากรีบกู้คืนก่อนกำจัดต้นเหตุอาจติดซ้ำได้ทันที',
    ['Containment', 'Eradication', 'Restoration']
  ],
  V114: [
    'Follow-up activities after incident closure—such as lessons-learned reviews, after-action reports, evidence archiving, and control improvements.',
    'กิจกรรมหลังปิดเหตุการณ์ เช่น การประชุมทบทวนบทเรียน การจัดทำรายงานหลังเหตุการณ์ การจัดเก็บหลักฐาน และการปรับปรุงมาตรการควบคุม',
    'In post-incident activity, the team updated firewall rules, refined the ransomware playbook, and documented findings.',
    'ในระยะ Post-Incident Activity ทีมปรับปรุงกฎไฟร์วอลล์ อัปเดต Playbook แรนซัมแวร์ และสรุปบทเรียน',
    'Post-incident activity turns incident experience into stronger defenses and improved response procedures without claiming recurrence is impossible.',
    'กิจกรรมหลังเหตุการณ์ช่วยนำบทเรียนไปยกระดับการป้องกันและขั้นตอนรับมือ แต่ไม่ได้รับประกันว่าเหตุการณ์จะไม่มีวันเกิดซ้ำ',
    ['Lessons learned', 'After-action report']
  ],
  V115: [
    'A structured post-incident review examining what happened, what worked well, what failed, and which controls or procedures should be improved.',
    'กระบวนการทบทวนหลังเหตุการณ์เพื่อสรุปว่าเกิดอะไรขึ้น สิ่งใดทำได้ดี สิ่งใดบกพร่อง และควรปรับปรุงนโยบาย ขั้นตอน หรือมาตรการใด',
    'A blameless lessons learned meeting revealed that emergency contact lists were outdated during the weekend outage.',
    'การประชุมทบทวนบทเรียนแบบไม่กล่าวโทษพบว่ารายชื่อผู้ติดต่อฉุกเฉินไม่ได้รับการอัปเดตในช่วงวันหยุด',
    'Lessons learned aims to improve people, processes, and technology—not to assign personal blame.',
    'Lessons Learned มุ่งปรับปรุงคน กระบวนการ และเทคโนโลยี ไม่ใช่การจับผิดเพื่อลงโทษรายบุคคล',
    ['Post-incident activity', 'After-action report']
  ],
  V116: [
    'A systematic investigation to uncover the underlying technical, procedural, or organizational factors that enabled an incident rather than treating only surface symptoms.',
    'การวิเคราะห์เชิงลึกเพื่อหาสาเหตุรากเหง้าทางเทคนิค กระบวนการ หรือการบริหารที่ทำให้เกิดเหตุการณ์ แทนการแก้เฉพาะอาการปลายเหตุ',
    'Root cause analysis showed the breach began with an unpatched VPN appliance lacking MFA.',
    'การวิเคราะห์สาเหตุรากพบว่าการบุกรุกเริ่มจากอุปกรณ์ VPN ที่ไม่ได้แพตช์และไม่ได้เปิดใช้ MFA',
    'Addressing only symptoms (e.g., deleting malware without patching the entry point) allows attackers to return; RCA targets the underlying cause.',
    'การแก้เพียงอาการปลายเหตุ (เช่น ลบไฟล์มัลแวร์โดยไม่อุดช่องโหว่ทางเข้า) ทำให้ถูกเจาะซ้ำได้ RCA จึงมุ่งแก้ที่ต้นเหตุจริง',
    ['Analysis', 'Eradication']
  ],
  V117: [
    'A structured, incident-specific guide defining response steps, decision points, escalation paths, and roles for a particular threat scenario (such as phishing or ransomware).',
    'แนวทางตอบสนองเหตุการณ์เฉพาะประเภท เช่น ฟิชชิง หรือแรนซัมแวร์ ซึ่งระบุขั้นตอน จุดตัดสินใจ และการส่งต่ออย่างชัดเจนภายใต้แผน IRP',
    'Analysts followed the ransomware playbook to isolate affected endpoints and notify the Incident Commander.',
    'นักวิเคราะห์ปฏิบัติตาม Playbook รับมือแรนซัมแวร์เพื่อแยกเครื่องที่ได้รับผลกระทบและแจ้ง Incident Commander',
    'Distinguish IRP (organization-wide overarching plan), Playbook (scenario-specific response workflow), and Runbook (step-by-step operational task procedures).',
    'แยก IRP (แผนภาพรวมองค์กร), Playbook (แนวทางรับมือเหตุเฉพาะประเภท) และ Runbook (คู่มือขั้นตอนปฏิบัติงานเฉพาะอย่าง)',
    ['Incident Response Plan (IRP)', 'Runbook']
  ],
  V118: [
    'A detailed step-by-step technical procedure documenting how to execute a specific routine or operational task consistently.',
    'คู่มือขั้นตอนปฏิบัติงานเชิงเทคนิคแบบละเอียดทีละขั้น เพื่อให้เจ้าหน้าที่ดำเนินงานเฉพาะอย่างได้ถูกต้องและสม่ำเสมอ',
    'The responder used the firewall runbook to safely block a malicious IP and verify active session termination.',
    'ผู้ตอบสนองใช้ Runbook ของไฟร์วอลล์เพื่อบล็อก IP อันตรายและตรวจยืนยันการตัดเซสชันอย่างปลอดภัย',
    'Runbooks provide granular step-by-step execution instructions, whereas playbooks coordinate broader scenario decisions across a response workflow.',
    'Runbook เน้นขั้นตอนปฏิบัติการทีละขั้นแบบละเอียด ส่วน Playbook คุมภาพรวมการตัดสินใจและการประสานงานตามสถานการณ์',
    ['Playbook', 'Incident Response Plan (IRP)']
  ],
  V119: [
    'Transferring or elevating an alert or incident to higher-tier specialists, management, or external authorities when severity, complexity, or authority thresholds are exceeded.',
    'การส่งต่อหรือยกระดับเหตุการณ์ให้ผู้เชี่ยวชาญระดับสูงกว่า ผู้บริหาร หรือหน่วยงานที่เกี่ยวข้องเมื่อเกินขอบเขตความเชี่ยวชาญหรืออำนาจตัดสินใจ',
    'Tier-1 analysts escalated the confirmed database intrusion to Tier-2 responders and the Incident Commander.',
    'นักวิเคราะห์ระดับ 1 ส่งต่อเหตุการณ์การบุกรุกฐานข้อมูลที่ยืนยันแล้วให้ทีมระดับ 2 และ Incident Commander',
    'Follow the IRP\'s defined escalation criteria and delegated authority rather than making unauthorized high-impact decisions.',
    'ปฏิบัติตามเกณฑ์การส่งต่อและอำนาจที่ได้รับมอบหมายในแผน IRP แทนการตัดสินใจที่มีผลกระทบสูงโดยไม่มีอำนาจ',
    ['Notification', 'Incident reporting']
  ],
  V120: [
    'Informing relevant internal or external stakeholders—such as executives, legal counsel, regulators, partners, or affected customers—through approved channels.',
    'การแจ้งผู้เกี่ยวข้องทั้งภายในและภายนอก (เช่น ผู้บริหาร ฝ่ายกฎหมาย หน่วยงานกำกับ หรือผู้ได้รับผลกระทบ) ผ่านช่องทางที่อนุมัติ',
    'Legal counsel and communications coordinated customer notification in accordance with breach-reporting laws.',
    'ฝ่ายกฎหมายและฝ่ายสื่อสารประสานงานการแจ้งลูกค้าให้สอดคล้องกับกฎหมายแจ้งเหตุข้อมูลรั่วไหล',
    'External notifications should be coordinated through authorized PR/communications and legal counsel, not sent informally by technical staff.',
    'การแจ้งบุคคลภายนอกต้องผ่านการประสานงานจากฝ่ายสื่อสารและฝ่ายกฎหมายที่ได้รับมอบหมาย ไม่ใช่ให้ฝ่ายเทคนิคแจ้งเองโดยพลการ',
    ['Escalation', 'Incident reporting']
  ],
  V121: [
    'Formally documenting and submitting information about suspected or confirmed security incidents to designated internal teams or external bodies.',
    'การรายงานและบันทึกข้อมูลเหตุการณ์ความปลอดภัยที่ต้องสงสัยหรือยืนยันแล้วต่อทีมภายในหรือหน่วยงานภายนอกตามข้อกำหนด',
    'Employees are trained on prompt incident reporting whenever they encounter a suspicious email or lost device.',
    'พนักงานได้รับการอบรมให้รายงานเหตุการณ์ทันทีเมื่อพบอีเมลน่าสงสัยหรืออุปกรณ์สูญหาย',
    'Timely internal reporting accelerates detection and containment; external regulatory reporting depends on applicable laws and legal review.',
    'การรายงานภายในอย่างรวดเร็วช่วยลดเวลาตรวจจับและจำกัดความเสียหาย ส่วนการรายงานหน่วยงานภายนอกต้องพิจารณาตามกฎหมายและฝ่ายกฎหมาย',
    ['Notification', 'Escalation']
  ],
  V122: [
    'The designated role responsible for coordinating overall incident response activities, assigning tasks, and making or escalating operational decisions within delegated authority.',
    'บทบาทผู้ประสานงานและกำกับภาพรวมการตอบสนองเหตุการณ์ จัดสรรงาน ติดตามสถานะ และตัดสินใจหรือยกระดับตามอำนาจที่แผน IRP มอบหมาย',
    'The Incident Commander coordinated technical containment, legal review, and executive briefings during the outage.',
    'Incident Commander ประสานงานระหว่างฝ่ายเทคนิค ฝ่ายกฎหมาย และผู้บริหารตลอดช่วงเกิดเหตุ',
    'The Incident Commander coordinates response within delegated IRP authority—they do not automatically hold unlimited executive or legal authority.',
    'Incident Commander กำกับการรับมือภายใต้อำนาจที่แผน IRP มอบหมาย ไม่ได้มีอำนาจเด็ดขาดเหนือผู้บริหารหรือฝ่ายกฎหมายเสมอไป',
    ['Incident Response Plan (IRP)']
  ],
  V124: [
    'Protecting relevant digital and physical artifacts from alteration, loss, or premature deletion to support investigation, disciplinary, or legal processes.',
    'การรักษาหลักฐานดิจิทัลและกายภาพไม่ให้สูญหาย ถูกแก้ไข หรือถูกลบก่อนกำหนด เพื่อใช้ประกอบการสืบสวนหรือกระบวนการทางกฎหมาย',
    'Before rebuilding the compromised server, responders prioritized evidence preservation by capturing memory and disk images.',
    'ก่อนติดตั้งเซิร์ฟเวอร์ที่ถูกบุกรุกใหม่ ทีมรับมือให้ความสำคัญกับการเก็บหลักฐานโดยบันทึกหน่วยความจำและภาพดิสก์ไว้ก่อน',
    'Collect volatile data before powering down when safe and authorized; balance evidence preservation with urgent containment needs.',
    'เก็บข้อมูลที่สูญหายง่ายก่อนปิดเครื่องเมื่อปลอดภัยและได้รับอนุญาต และสร้างสมดุลระหว่างการรักษาหลักฐานกับการจำกัดวงความเสียหาย',
    ['Evidence integrity', 'Chain of custody']
  ],
  V125: [
    'Assurance that collected evidence has remained complete and unaltered from acquisition through analysis and storage, typically verified using cryptographic hashes.',
    'ความมั่นใจว่าหลักฐานที่เก็บรวบรวมยังคงถูกต้องครบถ้วนและไม่ถูกเปลี่ยนแปลงตั้งแต่เริ่มเก็บจนถึงวิเคราะห์ โดยนิยมยืนยันด้วยค่าแฮช',
    'Analysts computed a SHA-256 hash immediately after acquiring the disk image and re-verified it before examination to demonstrate evidence integrity.',
    'นักวิเคราะห์คำนวณค่าแฮช SHA-256 ทันทีหลังทำสำเนาภาพดิสก์และตรวจซ้ำก่อนวิเคราะห์เพื่อพิสูจน์ความครบถ้วนของหลักฐาน',
    'Work on forensic copies rather than original media, and use write-blockers plus cryptographic hashes to maintain evidence integrity.',
    'วิเคราะห์บนสำเนาหลักฐานแทนสื่อต้นฉบับ และใช้ Write-blocker ร่วมกับค่าแฮชเพื่อรักษาความครบถ้วนของหลักฐาน',
    ['Evidence preservation', 'Chain of custody']
  ],
  V126: [
    'A chronological written record documenting who collected, handled, transferred, stored, or analyzed evidence—including dates, times, and purposes—to establish accountability.',
    'บันทึกตามลำดับเวลาที่ระบุรายละเอียดผู้เก็บ ผู้ถือครอง การส่งมอบ การจัดเก็บ และการเข้าถึงหลักฐานทุกขั้นตอน เพื่อพิสูจน์ความน่าเชื่อถือและป้องกันข้อโต้แย้ง',
    'Every transfer of the seized laptop was signed with timestamps and hash values in the chain of custody log.',
    'ทุกครั้งที่ส่งมอบแล็ปท็อปหลักฐานมีการลงชื่อกำกับวันเวลาและค่าแฮชในบันทึก Chain of Custody',
    'Gaps in chain of custody can undermine legal admissibility or investigative credibility even if technical hashes match.',
    'หากบันทึก Chain of Custody ขาดช่วง อาจทำให้ความน่าเชื่อถือหรือการรับฟังพยานหลักฐานทางกฎหมายลดลงได้',
    ['Evidence integrity', 'Evidence preservation']
  ],
  V127: [
    'A bit-for-bit copy of a storage device (including unallocated space and metadata) created using write-blocking and verified with cryptographic hashes for forensic analysis.',
    'สำเนาสื่อจัดเก็บแบบบิตต่อบิต (รวมพื้นที่ว่างและ Metadata) ที่สร้างผ่านอุปกรณ์ป้องกันการเขียนทับและตรวจยืนยันด้วยค่าแฮช เพื่อใช้วิเคราะห์แทนสื่อต้นฉบับ',
    'Investigators created a write-blocked forensic image of the compromised drive and examined only the verified copy.',
    'ผู้สืบสวนสร้าง Forensic Image ของไดรฟ์ที่ถูกบุกรุกผ่าน Write-blocker และตรวจสอบเฉพาะชุดสำเนาที่ยืนยันค่าแฮชแล้ว',
    'Always analyze a verified forensic image rather than altering the original drive; ordinary file copy misses deleted artifacts and metadata.',
    'วิเคราะห์บน Forensic Image ที่ยืนยันค่าแฮชแล้วเสมอแทนสื่อต้นฉบับ เพราะการคัดลอกไฟล์ทั่วไปจะพลาดข้อมูลที่ถูกลบและ Metadata',
    ['Evidence preservation', 'Evidence integrity']
  ],
  V128: [
    'Temporary system data stored in memory, CPU caches, network tables, or running process lists that is lost when power is removed or the system reboots.',
    'ข้อมูลชั่วคราวในหน่วยความจำ (RAM) แคช ตารางการเชื่อมต่อเครือข่าย หรือรายการโปรเซสที่กำลังทำงาน ซึ่งจะสูญหายเมื่อปิดเครื่องหรือรีบูต',
    'Following the order of volatility, responders captured RAM and active network connections before shutting down the host.',
    'ตามหลักลำดับความสูญหายง่าย ทีมรับมือเก็บข้อมูล RAM และการเชื่อมต่อที่เปิดอยู่ก่อนปิดเครื่อง',
    'Order of volatility prioritizes capturing the most transient evidence first (registers/cache -> RAM -> network state/processes -> disk -> archive).',
    'หลัก Order of Volatility ให้เก็บข้อมูลที่สูญหายง่ายที่สุดก่อน (เช่น RAM และการเชื่อมต่อที่กำลังทำงาน) ก่อนข้อมูลบนดิสก์หรือเทปสำรอง',
    ['Forensic image', 'Evidence preservation']
  ],
  V130: [
    'Physical or logical storage protected with access controls, encryption, environmental safeguards, and logging to keep evidence or sensitive assets safe from tampering or theft.',
    'การจัดเก็บหลักฐานหรือข้อมูลสำคัญในพื้นที่กายภาพหรือดิจิทัลที่มีการควบคุมสิทธิ์ การเข้ารหัส และการบันทึกการเข้าถึงอย่างรัดกุม',
    'Original seized drives were sealed in tamper-evident bags and placed in locked, access-logged secure storage.',
    'ไดรฟ์หลักฐานต้นฉบับถูกปิดผนึกในถุงกันเปิดและเก็บไว้ในตู้จัดเก็บที่ล็อกและบันทึกการเข้าออกอย่างเข้มงวด',
    'Secure storage supports both evidence integrity and chain of custody by restricting who can physically or logically access collected artifacts.',
    'การจัดเก็บอย่างปลอดภัยช่วยสนับสนุนทั้งความครบถ้วนของหลักฐานและ Chain of Custody โดยจำกัดผู้เข้าถึงอย่างชัดเจน',
    ['Chain of custody', 'Authorized access']
  ],
  V131: [
    'Access to systems, facilities, or evidence granted only to approved individuals or processes according to policy, least privilege, and documented authorization.',
    'การเข้าถึงระบบ พื้นที่ หรือหลักฐานที่ได้รับอนุมัติอย่างถูกต้องตามนโยบาย หลักสิทธิ์เท่าที่จำเป็น และขอบเขตอำนาจที่กำหนด',
    'Only designated investigators with authorized access may retrieve forensic images from the evidence repository.',
    'เฉพาะผู้สืบสวนที่ได้รับอนุญาตเท่านั้นจึงจะเบิกไฟล์ Forensic Image จากคลังเก็บหลักฐานได้',
    'Even during urgent incident response, access to sensitive evidence and production systems must follow documented authorization.',
    'แม้ในสถานการณ์เร่งด่วน การเข้าถึงหลักฐานและระบบผลิตต้องอยู่ภายใต้สิทธิ์และการอนุมัติที่ถูกต้อง',
    ['Unauthorized']
  ],
  V133: [
    'Moving a suspicious file, email, or endpoint into an isolated, restricted state so it cannot execute or spread while analysts investigate it.',
    'การกักกันไฟล์ อีเมล หรือเครื่องที่ต้องสงสัยไว้ในพื้นที่จำกัดไม่ให้ทำงานหรือแพร่กระจาย ระหว่างรอการตรวจสอบวิเคราะห์',
    'The antivirus tool placed the suspicious attachment into quarantine so it could not run while remaining available for inspection.',
    'โปรแกรมแอนติไวรัสย้ายไฟล์แนบต้องสงสัยเข้าสู่ Quarantine เพื่อไม่ให้รันได้แต่ยังเก็บไว้ตรวจสอบได้',
    'Quarantine neutralizes execution/spread while preserving the artifact for analysis—unlike immediate deletion which can destroy evidence.',
    'Quarantine ช่วยหยุดการทำงานและการแพร่กระจายโดยยังเก็บตัวอย่างไว้ตรวจได้ ต่างจากการลบทิ้งทันทีที่อาจทำลายหลักฐาน',
    ['Isolation', 'Containment']
  ],
  V134: [
    'Taking corrective action to fix a vulnerability, misconfiguration, policy gap, or security weakness identified through incidents, audits, or testing.',
    'การดำเนินการแก้ไขช่องโหว่ การตั้งค่าผิดพลาด หรือข้อบกพร่องด้านความปลอดภัยที่พบจากการทดสอบ การตรวจสอบ หรือเหตุการณ์จริง',
    'Remediation of the security finding included applying the vendor patch and enforcing MFA on the exposed portal.',
    'การแก้ไขประเด็นความปลอดภัยรวมถึงการติดตั้งแพตช์จากผู้ผลิตและบังคับใช้ MFA บนพอร์ทัลที่เปิดสู่ภายนอก',
    'Remediation resolves the underlying weakness; always follow remediation with verification or retesting to confirm the fix worked.',
    'Remediation คือการแก้จุดอ่อนที่ต้นเหตุ และควรตรวจยืนยันหรือทดสอบซ้ำหลังแก้ไขเพื่อยืนยันว่าแก้ได้จริง',
    ['Eradication', 'Mitigate']
  ],
  V135: [
    'Returning data, configurations, or systems from trusted clean backups or rebuilds to re-establish operational capability.',
    'การคืนข้อมูล การตั้งค่า หรือระบบจากสำเนาสำรองที่สะอาดหรือการติดตั้งใหม่ เพื่อให้ระบบกลับมาใช้งานได้ตามปกติ',
    'Before restoration from backups, the team confirmed the backup snapshots predated the ransomware intrusion.',
    'ก่อนคืนข้อมูลจากสำรอง ทีมยืนยันว่าชุดสำรองถูกสร้างก่อนช่วงเวลาที่แรนซัมแวร์บุกรุก',
    'Restoration is a core step within Recovery; always verify backup integrity and complete eradication first so malware is not reintroduced.',
    'Restoration เป็นขั้นตอนสำคัญในระยะ Recovery ต้องตรวจความสะอาดของสำรองและกำจัดภัยให้หมดก่อนเพื่อไม่ให้ติดซ้ำ',
    ['Recovery', 'Validation']
  ],
  V136: [
    'Confirming through testing, checks, or monitoring that a restored system, patch, or security control operates as intended and meets requirements.',
    'การตรวจยืนยันด้วยการทดสอบหรือเฝ้าติดตามว่าระบบที่กู้คืน แพตช์ หรือมาตรการที่แก้ไขทำงานได้ถูกต้องตามข้อกำหนด',
    'Validation confirmed that the restored payment API passed security checks and functioned normally before reopening public traffic.',
    'การทำ Validation ยืนยันว่า API ชำระเงินที่กู้คืนผ่านการตรวจความปลอดภัยและทำงานได้ปกติก่อนเปิดรับทราฟฟิกสาธารณะ',
    'Never declare recovery or remediation complete solely because a task was executed—validate actual operational and security outcomes.',
    'อย่าเพิ่งปิดงานกู้คืนหรือแก้ไขเพียงเพราะสั่งรันเสร็จแล้ว ต้องตรวจยืนยันผลลัพธ์จริงทั้งด้านการทำงานและความปลอดภัย',
    ['Verify', 'Restoration']
  ],
  V140: [
    'A formal post-incident or post-exercise document summarizing the timeline, actions taken, gaps identified, and prioritized recommendations for improvement.',
    'รายงานสรุปอย่างเป็นทางการหลังจบเหตุการณ์หรือการฝึกซ้อม ระบุลำดับเหตุการณ์ การดำเนินการ จุดแข็ง จุดอ่อน และแผนปรับปรุง',
    'The after-action report assigned owners and deadlines to fix the log-retention gap discovered during the incident.',
    'รายงาน After-Action Report มอบหมายผู้รับผิดชอบและกำหนดเวลาแก้ไขช่องว่างด้านการเก็บ Log ที่พบจากเหตุการณ์',
    'An after-action report documents lessons learned into concrete, trackable action items.',
    'After-Action Report แปลงบทเรียนจากเหตุการณ์หรือการซ้อมให้เป็นรายการปรับปรุงที่ติดตามผลได้จริง',
    ['Lessons learned', 'Post-incident activity']
  ]
};
