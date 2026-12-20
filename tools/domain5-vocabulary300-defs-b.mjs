// Handcrafted bilingual definitions for Domain 5 Vocabulary 300 — Objectives 5.4, 5.5, and exam_strategy (113 new terms).
// Tuple format: [definition_en, explanation_th, example_en, example_th, exam_relevance?, exam_relevance_th?, confused_with?]
export const defsB = {
  // === 5.4 Asset Protection (26) ===
  V143: [
    'An authoritative, up-to-date catalog of organizational hardware, software, cloud resources, and data assets along with ownership, location, and support status.',
    'ทะเบียนรายการสินทรัพย์ขององค์กรทั้งฮาร์ดแวร์ ซอฟต์แวร์ ทรัพยากรคลาวด์ และข้อมูล พร้อมระบุเจ้าของ ตำแหน่ง และสถานะการสนับสนุน',
    'An accurate asset inventory helped security engineers quickly locate every server running the vulnerable library.',
    'ทะเบียนสินทรัพย์ที่ถูกต้องแม่นยำช่วยให้วิศวกรความปลอดภัยค้นหาทุกเซิร์ฟเวอร์ที่ใช้ไลบรารีมีช่องโหว่ได้อย่างรวดเร็ว',
    'You cannot protect what you do not know you have; distinguish an asset inventory from a CMDB (which also maps service dependencies and relationships).',
    'องค์กรไม่สามารถปกป้องสิ่งที่ไม่รู้ว่ามีอยู่ แยก Asset Inventory ออกจาก CMDB ซึ่งมักเก็บความสัมพันธ์และการพึ่งพาของบริการเพิ่มเติม',
    ['Asset Lifecycle Management', 'Asset tracking']
  ],
  V144: [
    'The designated individual or role accountable for an asset\'s proper use, lifecycle decisions, security requirements, and disposal approval.',
    'บุคคลหรือบทบาทที่รับผิดชอบต่อสินทรัพย์ ทั้งการอนุมัติการใช้งาน การกำหนดข้อกำหนดความปลอดภัย การทบทวน และความรับผิดชอบตลอดวงจรชีวิต',
    'The operations manager, as asset owner, approved decommissioning the retired warehouse server.',
    'ผู้จัดการฝ่ายปฏิบัติการในฐานะ Asset Owner อนุมัติการยุติใช้งานเซิร์ฟเวอร์คลังสินค้าที่ปลดระวาง',
    'Asset ownership establishes accountability—without an identified owner, unpatched or orphaned systems are easily overlooked.',
    'การระบุ Asset Owner สร้างความรับผิดชอบที่ชัดเจน หากไม่มีเจ้าของ ระบบเก่าหรือระบบตกค้างมักถูกละเลยการอัปเดต',
    ['Data owner']
  ],
  V145: [
    'Continuously monitoring an asset\'s location, custodian, operational state, configuration, and lifecycle status from acquisition to disposal.',
    'การติดตามสถานะ ตำแหน่ง ผู้ถือครอง การตั้งค่า และช่วงวงจรชีวิตของสินทรัพย์อย่างต่อเนื่องตั้งแต่จัดหาจนถึงปลดระวาง',
    'Asset tracking flagged an unreturned laptop two days after an employee left the company.',
    'ระบบติดตามสินทรัพย์แจ้งเตือนว่าแล็ปท็อปยังไม่ได้รับคืนหลังพนักงานพ้นสภาพไปแล้วสองวัน',
    'Tracking keeps the asset inventory accurate over time and prevents shadow IT and unaccounted-for devices.',
    'การติดตามช่วยให้ทะเบียนสินทรัพย์ทันสมัยอยู่เสมอและช่วยลดอุปกรณ์ตกหล่นหรือ Shadow IT',
    ['Asset inventory']
  ],
  V146: [
    'The lifecycle stage of procuring, purchasing, or provisioning a new hardware, software, or cloud asset after business and security requirements are approved.',
    'ขั้นตอนการจัดหา จัดซื้อ หรือจัดเตรียมสินทรัพย์ใหม่หลังประเมินความต้องการทางธุรกิจ ความปลอดภัย และความเสี่ยงผู้ขายแล้ว',
    'During acquisition, procurement verified that the new firewall vendor met organizational support and patching terms.',
    'ในขั้นตอนจัดหา ฝ่ายจัดซื้อตรวจสอบว่าผู้จำหน่ายไฟร์วอลล์รายใหม่มีเงื่อนไขการสนับสนุนและแพตช์ตรงตามมาตรฐานองค์กร',
    'Building security requirements into acquisition prevents introducing unsupported or insecure technology into the environment.',
    'การใส่ข้อกำหนดความปลอดภัยตั้งแต่ขั้นจัดหาช่วยป้องกันไม่ให้นำเทคโนโลยีที่ไม่ปลอดภัยหรือใกล้หมดการสนับสนุนเข้ามาใช้งาน',
    ['Deployment', 'Retirement']
  ],
  V147: [
    'Installing, hardening, configuring to an approved baseline, and placing an asset into operational service.',
    'การนำระบบหรือสินทรัพย์ไปติดตั้ง ปรับแต่งตามค่ามาตรฐานความปลอดภัย และเปิดใช้งานจริงในสภาพแวดล้อมปฏิบัติการ',
    'Before deployment, each workstation is hardened, joined to management tools, and equipped with EDR.',
    'ก่อนเปิดใช้งานจริง เครื่องคอมพิวเตอร์ทุกเครื่องผ่านการ Hardening เชื่อมต่อระบบจัดการ และติดตั้ง EDR',
    'Apply security baselines, hardening, and inventory registration before—not after—exposing a newly deployed asset to production.',
    'ควรตั้งค่าตาม Baseline ทำ Hardening และลงทะเบียนสินทรัพย์ให้ครบก่อนเปิดใช้งานในระบบผลิต',
    ['Acquisition', 'Hardening']
  ],
  V148: [
    'Ongoing operational upkeep of an asset, including applying security patches, software updates, hardware servicing, and health checks.',
    'การบำรุงรักษาสินทรัพย์อย่างต่อเนื่องระหว่างใช้งาน เช่น การติดตั้งแพตช์ความปลอดภัย อัปเดตซอฟต์แวร์ และดูแลสภาพฮาร์ดแวร์',
    'Scheduled maintenance kept production servers patched and monitored throughout their service life.',
    'การบำรุงรักษาตามรอบช่วยให้เซิร์ฟเวอร์ผลิตได้รับแพตช์และดูแลสภาพอย่างต่อเนื่องตลอดอายุการใช้งาน',
    'Maintenance and monitoring occur continuously and concurrently throughout an asset\'s operational life—not as a one-time step.',
    'การบำรุงรักษาและการเฝ้าติดตามเกิดขึ้นต่อเนื่องและคู่ขนานตลอดอายุการใช้งานของสินทรัพย์ ไม่ใช่ทำครั้งเดียวแล้วจบ',
    ['Maintenance Window', 'Patch Management / Patching']
  ],
  V149: [
    'The lifecycle decision and transition phase in which an asset is removed from active operational service due to age, obsolescence, or changing business needs.',
    'ขั้นตอนการปลดสินทรัพย์ออกจากการใช้งานจริงเมื่อหมดอายุการใช้งาน หมดความจำเป็น หรือถูกแทนที่ด้วยระบบใหม่',
    'The team scheduled retirement of the legacy billing server once workloads migrated to the supported platform.',
    'ทีมวางแผนปลดระวางเซิร์ฟเวอร์ระบบบิลรุ่นเก่าเมื่อย้ายงานไปยังแพลตฟอร์มที่ยังได้รับการสนับสนุนเรียบร้อยแล้ว',
    'Retirement transitions an asset out of active service; secure decommissioning and media sanitization must follow before release or recycling.',
    'การปลดระวางคือการยุติบทบาทการใช้งานจริง และต้องทำ Decommissioning กับ Sanitization ให้ครบก่อนส่งต่อหรือทิ้ง',
    ['Decommissioning', 'Data disposal']
  ],
  V150: [
    'The controlled operational process of removing a retired system from service—revoking access, migrating dependencies, sanitizing storage, and updating inventory records.',
    'กระบวนการยุติการใช้งานระบบอย่างเป็นขั้นตอน ทั้งการย้ายงานที่พึ่งพา ถอนสิทธิ์ ล้างทำลายสื่อจัดเก็บ และปรับปรุงทะเบียนสินทรัพย์ให้เป็นปัจจุบัน',
    'Formal decommissioning ensured certificates were revoked, DNS entries removed, and drives sanitized before disposal.',
    'การทำ Decommissioning อย่างเป็นขั้นตอนทำให้แน่ใจว่ามีการเพิกถอนใบรับรอง ลบรายการ DNS และทำลายข้อมูลในไดรฟ์ก่อนกำจัด',
    'Simply powering off or deleting a server from inventory is incomplete decommissioning; handle credentials, dependencies, and data sanitization.',
    'การปิดเครื่องหรือลบชื่อออกจากบัญชีเฉยๆ ยังไม่ใช่ Decommissioning ที่สมบูรณ์ ต้องจัดการสิทธิ์ ใบรับรอง และ Sanitization ให้ครบ',
    ['Retirement', 'Data disposal']
  ],
  V151: [
    'End of Life—the vendor-defined milestone indicating that a hardware or software product has reached the end of its commercial lifecycle (often no longer sold or marketed).',
    'จุดสิ้นสุดวงจรชีวิตผลิตภัณฑ์ตามประกาศของผู้ผลิต ซึ่งมักหมายถึงการเลิกผลิตหรือเลิกจำหน่ายผลิตภัณฑ์รุ่นนั้น (อาจต่างจากวันสิ้นสุดการออกแพตช์ EOS)',
    'The network switch reached EOL last year, prompting IT to budget for replacement hardware before security updates cease.',
    'สวิตช์เครือข่ายเข้าสู่ช่วง EOL เมื่อปีที่แล้ว ฝ่ายไอทีจึงตั้งงบจัดหาอุปกรณ์ทดแทนก่อนหมดระยะอัปเดตความปลอดภัย',
    'Distinguish EOL (end of product sale/lifecycle) from EOS (End of Support, when security patches and technical assistance stop)—check exact vendor dates.',
    'แยก EOL (สิ้นสุดการขาย/วงจรผลิต) ออกจาก EOS (End of Support ที่หยุดออกแพตช์ความปลอดภัย) โดยยึดวันที่ที่ผู้ผลิตประกาศจริง',
    ['End of Support']
  ],
  V153: [
    'An older hardware or software system that remains in operational service despite outdated architecture, limited security features, or approaching/past vendor support.',
    'ระบบฮาร์ดแวร์หรือซอฟต์แวร์รุ่นเก่าที่ยังคงใช้งานอยู่ในองค์กรเนื่องจากความจำเป็นทางธุรกิจ แม้เทคโนโลยีจะล้าสมัยหรือใกล้หมดการสนับสนุน',
    'Because the manufacturing line depends on a legacy system that cannot be upgraded immediately, IT isolated it behind strict firewall rules.',
    'เนื่องจากสายการผลิตยังต้องพึ่งพาระบบเก่าที่อัปเกรดทันทีไม่ได้ ฝ่ายไอทีจึงแยกไว้หลังไฟร์วอลล์ที่มีกฎเข้มงวด',
    'An unsupported legacy system may still be "In Service" in inventory; apply compensating controls and plan migration rather than ignoring it.',
    'ระบบเก่าที่หมดการสนับสนุนอาจยังมีสถานะใช้งานอยู่ (In Service) ต้องใช้มาตรการทดแทน (Compensating Controls) และวางแผนย้ายระบบ',
    ['Unsupported software', 'Compensating Control']
  ],
  V154: [
    'Software that no longer receives security patches, bug fixes, or technical assistance from its vendor, leaving newly discovered vulnerabilities unpatched.',
    'ซอฟต์แวร์ที่ผู้ผลิตหยุดออกแพตช์ความปลอดภัยและการช่วยเหลือแล้ว ทำให้ช่องโหว่ใหม่ที่ค้นพบไม่ได้รับการแก้ไขจากผู้ผลิต',
    'Running unsupported software on an internet-facing host exposes the organization to unpatched remote exploits.',
    'การใช้งานซอฟต์แวร์ที่หมดการสนับสนุนบนเครื่องที่ออกอินเทอร์เน็ตทำให้องค์กรเสี่ยงต่อช่องโหว่ที่ไม่มีแพตช์แก้ไข',
    'Unsupported software increases residual risk; prioritize upgrade/replacement, or apply compensating controls (segmentation, restricted access, monitoring) with formal risk acceptance.',
    'ซอฟต์แวร์ที่หมดการสนับสนุนเพิ่มความเสี่ยงที่เหลืออยู่ ควรอัปเกรดหรือเปลี่ยนใหม่ หากยังทำไม่ได้ต้องใช้มาตรการทดแทนและขออนุมัติรับความเสี่ยง',
    ['End of Support', 'Legacy system']
  ],
  V156: [
    'The specific settings, parameters, installed components, and operational options that define how a system, application, or security device behaves.',
    'การตั้งค่า พารามิเตอร์ ส่วนประกอบ และตัวเลือกการทำงานที่กำหนดพฤติกรรมและระดับความปลอดภัยของระบบหรืออุปกรณ์',
    'A misconfigured cloud bucket configuration accidentally exposed private backups to public read access.',
    'การกำหนดค่า Cloud Bucket ผิดพลาดทำให้ไฟล์สำรองส่วนตัวถูกเปิดให้สาธารณะอ่านได้โดยไม่ตั้งใจ',
    'Weak or inconsistent configurations are a leading cause of breaches; manage configurations against approved baselines.',
    'การตั้งค่าที่อ่อนแอหรือไม่สม่ำเสมอเป็นสาเหตุหลักของเหตุข้อมูลรั่ว จึงต้องควบคุมให้สอดคล้องกับค่าฐานที่อนุมัติ',
    ['Configuration Baseline', 'Configuration management']
  ],
  V157: [
    'The disciplined process of establishing, documenting, monitoring, and controlling system configurations against approved baselines throughout an asset\'s lifecycle.',
    'กระบวนการกำหนด บันทึก ติดตาม และควบคุมการตั้งค่าของระบบให้เป็นไปตามค่าฐานที่อนุมัติตลอดอายุการใช้งาน',
    'Automated configuration management detected an unapproved firewall port opening within fifteen minutes.',
    'ระบบ Configuration Management อัตโนมัติตรวจพบการเปิดพอร์ตไฟร์วอลล์โดยไม่ได้รับอนุมัติภายในสิบห้านาที',
    'Configuration management maintains desired state and detects drift; change management governs how authorized modifications are evaluated and approved.',
    'Configuration Management คุมสถานะการตั้งค่าและตรวจจับ Drift ส่วน Change Management คุมกระบวนการประเมินและอนุมัติการเปลี่ยนแปลง',
    ['Change Control', 'Configuration Baseline', 'Configuration Drift']
  ],
  V160: [
    'Reducing a system\'s attack surface by removing unnecessary software and services, disabling default accounts, applying patches, and enforcing secure baseline settings.',
    'การปรับแต่งระบบให้ปลอดภัยขึ้นด้วยการลดพื้นผิวการโจมตี เช่น ปิดบริการที่ไม่จำเป็น เปลี่ยนหรือปิดบัญชีค่าเริ่มต้น ติดตั้งแพตช์ และตั้งค่าตาม Baseline',
    'Server hardening disabled unused Telnet and FTP services and enforced SSH key authentication.',
    'การทำ Hardening บนเซิร์ฟเวอร์ได้ปิดบริการ Telnet และ FTP ที่ไม่ใช้ และบังคับยืนยันตัวตนด้วยคีย์ SSH',
    'Hardening proactively removes common weaknesses before deployment; verify hardened settings continuously to prevent drift.',
    'Hardening ช่วยลดจุดอ่อนเชิงรุกก่อนเปิดใช้งาน และต้องตรวจติดตามต่อเนื่องเพื่อป้องกันการเบี่ยงเบน (Drift)',
    ['Configuration Baseline', 'Unnecessary service']
  ],
  V161: [
    'A built-in user or administrative account shipped automatically with an operating system, database, or appliance, often carrying well-known default credentials.',
    'บัญชีผู้ใช้หรือผู้ดูแลระบบที่ติดตั้งมากับระบบปฏิบัติการ ฐานข้อมูล หรืออุปกรณ์ตั้งแต่โรงงาน ซึ่งมักมีชื่อหรือรหัสผ่านเริ่มต้นที่เป็นที่รู้จักทั่วไป',
    'Attackers quickly compromised the newly installed camera because the vendor default account was never disabled or changed.',
    'ผู้โจมตีเข้ายึดกล้องที่เพิ่งติดตั้งได้อย่างรวดเร็วเพราะไม่ได้ปิดหรือเปลี่ยนรหัสผ่านบัญชีเริ่มต้นจากโรงงาน',
    'Disable, rename, or replace credentials on default accounts during hardening before connecting any system to production networks.',
    'ต้องปิด เปลี่ยนชื่อ หรือเปลี่ยนรหัสผ่านบัญชีเริ่มต้นระหว่างทำ Hardening ก่อนเชื่อมต่อเข้าเครือข่ายใช้งานจริง',
    ['Hardening']
  ],
  V162: [
    'Any running network daemon, port, application feature, or background process not required for a system\'s intended business role, expanding its attack surface.',
    'บริการ พอร์ต หรือโปรเซสเบื้องหลังที่ไม่ได้จำเป็นต่อหน้าที่ของระบบ ซึ่งเปิดช่องทางโจมตีเพิ่มขึ้นโดยไม่จำเป็น',
    'Disabling unnecessary services on the web server eliminated an exposed legacy print-spooler port.',
    'การปิดบริการที่ไม่จำเป็นบนเว็บเซิร์ฟเวอร์ช่วยลดช่องโหว่จากพอร์ต Print Spooler ที่ไม่ใช้งาน',
    'Removing or disabling unnecessary services follows least functionality and is a core step in system hardening.',
    'การปิดบริการที่ไม่จำเป็นสอดคล้องกับหลัก Least Functionality และเป็นขั้นตอนหลักของการทำ Hardening',
    ['Hardening', 'Attack surface']
  ],
  V163: [
    'A software update or code fix released by a vendor to remediate security vulnerabilities, correct bugs, or improve stability.',
    'ชุดแก้ไขซอฟต์แวร์ที่ผู้ผลิตปล่อยออกมาเพื่ออุดช่องโหว่ความปลอดภัย แก้บั๊ก หรือปรับปรุงเสถียรภาพของระบบ',
    'The vendor released an out-of-band security patch to close a critical remote code execution flaw.',
    'ผู้ผลิตปล่อยแพตช์ความปลอดภัยเร่งด่วนเพื่อปิดช่องโหว่การรันโค้ดจากระยะไกลระดับวิกฤต',
    'Test patches before production deployment when feasible and verify installation afterward; applying a patch still requires change control.',
    'ควรทดสอบแพตช์ก่อนติดตั้งจริงเมื่อทำได้ ตรวจยืนยันผลหลังติดตั้ง และดำเนินการภายใต้กระบวนการควบคุมการเปลี่ยนแปลง',
    ['Patch Management / Patching', 'Patch verification']
  ],
  V165: [
    'Confirming after deployment that a patch actually installed cleanly, took effect (including required restarts), and remediated the target vulnerability without breaking services.',
    'การตรวจสอบยืนยันหลังติดตั้งว่าแพตช์ถูกติดตั้งสมบูรณ์ มีผลบังคับใช้จริง (รวมถึงการรีสตาร์ตหากจำเป็น) และปิดช่องโหว่ได้โดยไม่ทำให้บริการเสียหาย',
    'A follow-up authenticated vulnerability scan served as patch verification confirming the library flaw was resolved.',
    'การสแกนช่องโหว่แบบยืนยันตัวตนซ้ำหลังติดตั้งใช้เป็น Patch Verification ยืนยันว่าช่องโหว่ถูกปิดแล้วจริง',
    'Pushing a patch package does not prove remediation—always perform patch verification via version checks or rescans.',
    'การสั่งแจกจ่ายแพตช์ยังไม่ถือว่าปิดช่องโหว่แล้ว ต้องทำ Patch Verification ด้วยการตรวจเวอร์ชันหรือสแกนซ้ำเสมอ',
    ['Patch', 'Validation']
  ],
  V167: [
    'A formal submission (often called an RFC) proposing a system modification, detailing scope, justification, risk/impact analysis, testing plan, and rollback steps.',
    'คำขอเปลี่ยนแปลงระบบอย่างเป็นทางการ (RFC) ที่ระบุขอบเขต เหตุผล การประเมินผลกระทบ แผนทดสอบ และแผนย้อนกลับเพื่อให้ผู้มีอำนาจพิจารณา',
    'The engineer submitted a change request documenting the firewall rule update and its rollback procedure.',
    'วิศวกรยื่นคำขอ Change Request พร้อมรายละเอียดการปรับกฎไฟร์วอลล์และขั้นตอนย้อนกลับ',
    'A formal change request ensures proposed modifications are evaluated and authorized before touching production.',
    'การยื่นคำขอเปลี่ยนแปลงทำให้มั่นใจว่าทุกการแก้ไขถูกประเมินความเสี่ยงและอนุมัติก่อนทำจริงบนระบบผลิต',
    ['Change Control', 'Change approval']
  ],
  V168: [
    'Formal authorization granted by designated approvers or a Change Advisory Board (CAB) before a proposed system modification is implemented.',
    'การอนุมัติอย่างเป็นทางการจากผู้มีอำนาจหรือคณะกรรมการ CAB ก่อนนำการเปลี่ยนแปลงไปดำเนินการบนระบบจริง',
    'Production database schema updates cannot proceed without documented change approval and a verified backup.',
    'การแก้ไขโครงสร้างฐานข้อมูลระบบผลิตไม่สามารถดำเนินการได้หากยังไม่ได้รับ Change Approval และมีสำเนาสำรองที่ตรวจสอบแล้ว',
    'Approval authority depends on change type (standard, normal, emergency) and organizational governance—CAB advises or approves per local policy.',
    'อำนาจอนุมัติขึ้นกับประเภทการเปลี่ยนแปลง (Standard, Normal, Emergency) และโครงสร้างกำกับดูแลของแต่ละองค์กร',
    ['Change request', 'Change Control']
  ],
  V169: [
    'Evaluating how a proposed change, vulnerability, or incident could affect security controls, system availability, dependencies, compliance, and business operations.',
    'การประเมินผลกระทบของการเปลี่ยนแปลง ช่องโหว่ หรือเหตุการณ์ ต่อมาตรการความปลอดภัย ความพร้อมใช้งาน ระบบที่พึ่งพากัน และการดำเนินธุรกิจ',
    'An impact assessment revealed that restarting the authentication proxy would briefly disconnect VPN users.',
    'การประเมินผลกระทบพบว่าการรีสตาร์ตพร็อกซียืนยันตัวตนจะทำให้ผู้ใช้ VPN หลุดการเชื่อมต่อชั่วคราว',
    'Impact assessment informs approval decisions, maintenance window scheduling, stakeholder notice, and rollback planning.',
    'การประเมินผลกระทบช่วยตัดสินใจอนุมัติ กำหนดช่วงบำรุงรักษา แจ้งผู้เกี่ยวข้อง และวางแผนย้อนกลับ',
    ['Change request', 'Impact']
  ],
  V170: [
    'A low-risk, well-understood, repeatable change that has been pre-authorized under a documented procedure and does not require separate CAB review each time.',
    'การเปลี่ยนแปลงที่มีความเสี่ยงต่ำ เกิดขึ้นซ้ำๆ และมีขั้นตอนมาตรฐานที่ผ่านการอนุมัติล่วงหน้าแล้ว จึงไม่ต้องเข้าพิจารณา CAB ใหม่ทุกครั้ง',
    'Adding a user workstation to a standard endpoint group follows a pre-approved standard change procedure.',
    'การเพิ่มเครื่องคอมพิวเตอร์เข้ากลุ่มมาตรฐานดำเนินการตามขั้นตอน Standard Change ที่อนุมัติล่วงหน้าไว้แล้ว',
    'Compare Standard change (low-risk, pre-approved procedure), Normal change (full assessment/approval), and Emergency change (expedited approval for urgent risk).',
    'เทียบ Standard Change (เสี่ยงต่ำ อนุมัติล่วงหน้า), Normal Change (ประเมินและอนุมัติตามขั้นตอนปกติ) และ Emergency Change (เร่งด่วนตามกระบวนการฉุกเฉิน)',
    ['Normal change', 'Emergency change']
  ],
  V171: [
    'A non-routine change that must go through the full standard change-management workflow of documentation, impact assessment, testing, and formal approval before implementation.',
    'การเปลี่ยนแปลงทั่วไปที่ไม่ใช่รายการอนุมัติล่วงหน้า ต้องผ่านกระบวนการบันทึก ประเมินผลกระทบ ทดสอบ และอนุมัติตามขั้นตอนปกติก่อนดำเนินการ',
    'Upgrading the core firewall firmware required a normal change review, lab testing, and scheduled maintenance window.',
    'การอัปเกรดเฟิร์มแวร์ไฟร์วอลล์หลักต้องผ่านกระบวนการ Normal Change ทดสอบในแล็บ และทำในช่วงบำรุงรักษาที่กำหนด',
    'Normal changes follow full review and scheduling; they are neither pre-approved like standard changes nor expedited like emergency changes.',
    'Normal Change ต้องผ่านการประเมินและอนุมัติเต็มรูปแบบ ไม่ได้อนุมัติล่วงหน้าแบบ Standard และไม่เร่งด่วนแบบ Emergency',
    ['Standard change', 'Emergency change']
  ],
  V172: [
    'An urgent change required immediately to resolve a critical outage or actively exploited vulnerability, following an expedited emergency approval and post-change documentation process.',
    'การเปลี่ยนแปลงเร่งด่วนเพื่อรับมือเหตุระบบล่มวิกฤตหรือช่องโหว่ที่กำลังถูกโจมตี โดยใช้กระบวนการอนุมัติฉุกเฉินแบบเร่งรัดและบันทึกทบทวนย้อนหลัง',
    'An emergency change was authorized to deploy a zero-day firewall mitigation within two hours, with full documentation completed afterward.',
    'มีการอนุมัติ Emergency Change เพื่อติดตั้งมาตรการอุดช่องโหว่ Zero-day บนไฟร์วอลล์ภายในสองชั่วโมง พร้อมบันทึกเอกสารทบทวนภายหลัง',
    'Emergency changes still require authorized emergency approval, rollback readiness, and post-implementation review—never undocumented ad-hoc edits.',
    'Emergency Change ยังต้องผ่านการอนุมัติฉุกเฉิน มีแผนย้อนกลับ และทบทวนบันทึกย้อนหลัง ไม่ใช่การแก้ระบบตามใจชอบโดยไม่บันทึก',
    ['Normal change', 'Standard change']
  ],
  V175: [
    'A verified saved copy of a device or system\'s known-good configuration settings captured before making changes so administrators can rapidly restore prior state if needed.',
    'สำเนาสำรองค่ากำหนดระบบที่ทำงานได้ปกติซึ่งเก็บไว้ก่อนทำการเปลี่ยนแปลง เพื่อให้กู้คืนค่าเดิมได้ทันทีหากเกิดปัญหา',
    'Before editing core router ACLs, the engineer exported a configuration backup to an encrypted repository.',
    'ก่อนแก้กฎ ACL บนเราเตอร์หลัก วิศวกรส่งออก Configuration Backup เก็บไว้ในคลังที่เข้ารหัส',
    'Taking a configuration backup before any change enables reliable rollback and helps diagnose unintended drift.',
    'การสำรองค่ากำหนดก่อนเปลี่ยนช่วยให้ย้อนกลับ (Rollback) ได้อย่างมั่นใจและตรวจเทียบความเบี่ยงเบนได้ง่าย',
    ['Rollback', 'Configuration Baseline']
  ],
  V176: [
    'Permanent records of what was changed, why, who approved and executed it, test/verification results, and any baseline updates.',
    'เอกสารบันทึกการเปลี่ยนแปลงระบบอย่างครบถ้วน ระบุสิ่งที่เปลี่ยน เหตุผล ผู้อนุมัติ ผู้ดำเนินการ ผลทดสอบ และการอัปเดตค่าฐาน',
    'Complete change documentation allowed auditors and SOC analysts to verify that the new listening port was authorized.',
    'เอกสารบันทึกการเปลี่ยนแปลงที่ครบถ้วนช่วยให้ผู้ตรวจสอบและทีม SOC ยืนยันได้ว่าพอร์ตที่เปิดใหม่ได้รับอนุมัติจริง',
    'Updating documentation and baselines after an authorized change prevents false configuration-drift alerts later.',
    'การอัปเดตเอกสารและค่าฐานหลังการเปลี่ยนแปลงที่อนุมัติช่วยป้องกันแจ้งเตือน Configuration Drift ผิดพลาดในภายหลัง',
    ['Change Control', 'Configuration Drift']
  ],

  // === 5.5 Security Testing (39) ===
  V177: [
    'An organization\'s overall preparedness—across people, processes, controls, and technology—to prevent, detect, respond to, and recover from cybersecurity threats.',
    'ความพร้อมโดยรวมขององค์กรทั้งด้านบุคลากร กระบวนการ มาตรการควบคุม และเทคโนโลยีในการป้องกัน ตรวจจับ ตอบสนอง และกู้คืนจากภัยคุกคาม',
    'Regular vulnerability assessments, exercises, and purple-team validations measure and improve security readiness.',
    'การประเมินช่องโหว่ การฝึกซ้อม และการทำงานร่วมแบบ Purple Team ช่วยวัดและยกระดับความพร้อมด้านความปลอดภัย',
    'Security readiness is evaluated continuously through testing and exercises rather than assumed from written policies alone.',
    'ความพร้อมด้านความปลอดภัยต้องประเมินและพิสูจน์ผ่านการทดสอบและการซ้อมอย่างต่อเนื่อง ไม่ใช่เพียงมีเอกสารนโยบาย',
    ['Red Team', 'Blue Team', 'Purple Team']
  ],
  V181: [
    'The neutral coordinating and officiating group in a security exercise that sets rules, monitors safety, enforces scope, and scores or evaluates Red and Blue Team outcomes.',
    'ทีมกลางที่ทำหน้าที่กำกับดูแลการฝึกทดสอบ กำหนดกติกา ควบคุมขอบเขตและความปลอดภัย รวมถึงประเมินผลการทำงานของ Red Team และ Blue Team',
    'The white team paused the exercise when a simulated action risked impacting an out-of-scope production service.',
    'White Team สั่งหยุดการฝึกชั่วคราวเมื่อพบว่าการจำลองอาจกระทบระบบผลิตที่อยู่นอกขอบเขต',
    'Distinguish teams: Red (offense/emulation), Blue (defense/detection), Purple (collaborative improvement), White (exercise governance/referee).',
    'แยกบทบาททีม: Red (จำลองโจมตี), Blue (ป้องกัน/ตรวจจับ), Purple (ประสานปรับปรุงร่วมกัน), White (ผู้กำกับดูแลและตัดสินกติกาการฝึก)',
    ['Red Team', 'Blue Team', 'Purple Team']
  ],
  V182: [
    'An authorized assessment that replicates specific real-world threat-actor behaviors, TTPs, and objectives to test organizational detection and response.',
    'การจำลองพฤติกรรม ยุทธวิธี (TTPs) และเป้าหมายของกลุ่มผู้โจมตีจริงภายใต้การอนุญาต เพื่อวัดประสิทธิภาพการตรวจจับและรับมือขององค์กร',
    'During adversary simulation, testers emulated a ransomware group\'s MITRE ATT&CK techniques to test SOC alerting.',
    'ระหว่างการจำลองคู่โจมตี ผู้ทดสอบจำลองเทคนิคใน MITRE ATT&CK ของกลุ่มแรนซัมแวร์เพื่อวัดการแจ้งเตือนของ SOC',
    'Adversary simulation focuses on realistic attacker TTPs and end-to-end detection/response rather than listing every theoretical vulnerability.',
    'Adversary Simulation เน้นพฤติกรรมและ TTPs ของผู้โจมตีจริงเพื่อวัดการตรวจจับและตอบสนอง ไม่ใช่เพียงไล่รายการช่องโหว่ทั้งหมด',
    ['Red Team', 'Penetration testing']
  ],
  V183: [
    'An authorized, controlled simulated attack in which skilled testers actively attempt to exploit vulnerabilities to validate real-world impact and control weaknesses.',
    'การทดสอบเจาะระบบที่ได้รับอนุญาตอย่างเป็นทางการ โดยผู้เชี่ยวชาญพยายามใช้ประโยชน์จากช่องโหว่จริงภายใต้ขอบเขต เพื่อพิสูจน์ผลกระทบและจุดอ่อนของมาตรการ',
    'Annual penetration testing confirmed that an internal web flaw could be chained to access administrative screens.',
    'การทดสอบเจาะระบบประจำปีพิสูจน์ว่าช่องโหว่เว็บภายในสามารถใช้เชื่อมต่อไปสู่หน้าผู้ดูแลระบบได้จริง',
    'Compare Vulnerability Scanning (identifies potential weaknesses broadly) vs. Penetration Testing (authorized active exploitation to prove impact). Written authorization and scope are mandatory.',
    'เทียบ Vulnerability Scanning (สแกนหาช่องโหว่ที่อาจมี) กับ Penetration Testing (เจาะทดสอบจริงเพื่อพิสูจน์ผลกระทบ) โดยต้องมีเอกสารอนุญาตและขอบเขตชัดเจน',
    ['Vulnerability Scanning', 'Rules of engagement']
  ],
  V184: [
    'The explicitly authorized boundaries of a security assessment—defining which IP ranges, systems, applications, locations, techniques, and timeframes are permitted or excluded.',
    'ขอบเขตที่ได้รับอนุญาตอย่างชัดแจ้งสำหรับการทดสอบความปลอดภัย เช่น ระบบ ช่วง IP แอปพลิเคชัน สถานที่ ช่วงเวลา และเทคนิคที่ทำได้หรือห้ามทำ',
    'Testers halted immediately after discovering an external partner\'s server was outside the signed engagement scope.',
    'ผู้ทดสอบหยุดทันทีเมื่อพบว่าเซิร์ฟเวอร์ของคู่ค้าอยู่นอกขอบเขตที่ลงนามอนุญาตไว้',
    'Testing out-of-scope systems can violate law, contracts, and ethics—even during an authorized engagement.',
    'การทดสอบระบบนอกขอบเขตอาจผิดกฎหมาย สัญญา และจรรยาบรรณ แม้จะอยู่ระหว่างโครงการทดสอบที่ได้รับอนุญาต',
    ['Rules of engagement', 'Penetration testing']
  ],
  V185: [
    'A formal written agreement established before security testing specifying authorized scope, permitted/prohibited techniques, testing windows, emergency contacts, and data-handling rules.',
    'เอกสารข้อตกลงและกติกาการทดสอบที่ลงนามก่อนเริ่มงาน ระบุขอบเขต เทคนิคที่อนุญาตหรือห้าม ช่วงเวลา ผู้ติดต่อฉุกเฉิน และแนวทางจัดการข้อมูลที่พบ',
    'The rules of engagement prohibited denial-of-service testing and required immediate notification if sensitive customer records were exposed.',
    'เอกสาร Rules of Engagement ห้ามทดสอบแบบ DoS และกำหนดให้แจ้งทันทีหากพบข้อมูลลูกค้าอ่อนไหวหลุดรอด',
    'Never begin penetration testing or social engineering assessments without signed authorization, clear scope, and agreed Rules of Engagement.',
    'ห้ามเริ่มทดสอบเจาะระบบหรือทดสอบวิศวกรรมสังคมโดยไม่มีเอกสารอนุมัติ ขอบเขต และ Rules of Engagement ที่ลงนามแล้ว',
    ['Scope', 'Penetration testing']
  ],
  V186: [
    'A testing approach in which testers receive little or no prior internal knowledge (no source code, diagrams, or credentials), simulating an external attacker\'s perspective.',
    'แนวทางทดสอบที่ผู้ทดสอบไม่มีข้อมูลภายในระบบล่วงหน้า (ไม่มีซอร์สโค้ด แผนผัง หรือบัญชี) เพื่อจำลองมุมมองผู้โจมตีภายนอก',
    'Black-box testing evaluated how easily an outsider could discover and exploit exposed internet services.',
    'การทดสอบแบบ Black-box ประเมินว่าผู้โจมตีภายนอกสามารถค้นหาและเจาะบริการที่ออกอินเทอร์เน็ตได้ง่ายเพียงใด',
    'Compare Black-box (no internal info, realistic external view), White-box (full internal info, thorough depth), and Gray-box (partial info, balances realism and efficiency).',
    'เทียบ Black-box (ไม่รู้ข้อมูลภายใน จำลองคนนอก), White-box (รู้ข้อมูลภายในครบ ตรวจลึกสุด) และ Gray-box (รู้บางส่วน สมดุลระหว่างเวลาและความลึก)',
    ['White-box testing', 'Gray-box testing']
  ],
  V187: [
    'A testing approach in which testers are given comprehensive internal knowledge—such as source code, architecture diagrams, credentials, and configurations—for maximum coverage.',
    'แนวทางทดสอบที่ผู้ทดสอบได้รับข้อมูลภายในอย่างครบถ้วน เช่น ซอร์สโค้ด สถาปัตยกรรม การตั้งค่า และบัญชีผู้ใช้ เพื่อให้ตรวจสอบได้ลึกและทั่วถึงที่สุด',
    'White-box testing enabled reviewers to inspect source code and uncover subtle authorization flaws quickly.',
    'การทดสอบแบบ White-box ช่วยให้ผู้ตรวจตรวจสอบซอร์สโค้ดและพบจุดอ่อนการควบคุมสิทธิ์ที่ซ่อนอยู่ได้รวดเร็ว',
    'White-box testing achieves deepest coverage per hour, though it does not simulate an uninformed external attacker.',
    'White-box ให้ความครอบคลุมเชิงลึกสูงสุดต่อเวลาที่ใช้ แต่ไม่ได้จำลองมุมมองของผู้โจมตีที่ไม่รู้อะไรเลย',
    ['Black-box testing', 'Gray-box testing']
  ],
  V188: [
    'A testing approach in which testers receive partial internal knowledge—such as standard user credentials or basic architecture notes—balancing realistic threat modeling with testing efficiency.',
    'แนวทางทดสอบที่ผู้ทดสอบได้รับข้อมูลภายในบางส่วน เช่น บัญชีผู้ใช้ทั่วไปหรือแผนผังเบื้องต้น เพื่อสร้างสมดุลระหว่างความสมจริงและความคุ้มค่าด้านเวลา',
    'Gray-box testing simulated a compromised standard employee account attempting to reach finance servers.',
    'การทดสอบแบบ Gray-box จำลองกรณีบัญชีพนักงานทั่วไปถูกยึดแล้วพยายามเข้าถึงเซิร์ฟเวอร์ฝ่ายการเงิน',
    'Gray-box testing is widely used to model insider or post-phishing threats while saving reconnaissance time.',
    'Gray-box นิยมใช้จำลองภัยจากบุคคลภายในหรือหลังถูกฟิชชิง โดยประหยัดเวลาการสำรวจและตรวจจุดสำคัญได้ตรงเป้า',
    ['Black-box testing', 'White-box testing']
  ],
  V191: [
    'A vulnerability scan performed using authorized credentials on target hosts, enabling deeper inspection of installed patch levels, local configurations, and software versions.',
    'การสแกนช่องโหว่โดยใช้บัญชีที่ได้รับอนุญาตเข้าตรวจสอบภายในเครื่อง ทำให้เห็นระดับแพตช์ ซอฟต์แวร์ และการตั้งค่าท้องถิ่นได้ละเอียดและแม่นยำกว่า',
    'An authenticated scan detected missing OS security updates that an external network scan could not observe.',
    'Authenticated Scan ตรวจพบอัปเดตความปลอดภัยของระบบปฏิบัติการที่ขาดหายไปซึ่งการสแกนจากภายนอกมองไม่เห็น',
    'Authenticated scans give deeper accuracy and fewer false negatives/positives for patch state, while unauthenticated scans reflect an outsider\'s exposed view.',
    'Authenticated Scan ให้ความแม่นยำและเห็นแพตช์ภายในลึกกว่า ส่วน Unauthenticated Scan สะท้อนมุมมองที่คนภายนอกเห็น',
    ['Unauthenticated scan', 'Vulnerability Scanning']
  ],
  V192: [
    'A vulnerability scan executed without login credentials, inspecting only externally visible ports, banners, and network responses as an outsider would see them.',
    'การสแกนช่องโหว่โดยไม่ใช้บัญชีเข้าสู่ระบบ ตรวจเฉพาะพอร์ต บริการ และข้อมูลตอบกลับที่มองเห็นจากเครือข่ายภายนอก',
    'An unauthenticated scan identified an outdated TLS cipher suite exposed on the public web server.',
    'Unauthenticated Scan ตรวจพบชุดเข้ารหัส TLS รุ่นเก่าที่เปิดรับอยู่บนเว็บเซิร์ฟเวอร์สาธารณะ',
    'Unauthenticated scans show external exposure but miss internal missing patches and host-level misconfigurations.',
    'Unauthenticated Scan แสดงจุดเปิดรับจากภายนอก แต่จะพลาดช่องโหว่แพตช์และการตั้งค่าภายในเครื่อง',
    ['Authenticated scan', 'Vulnerability Scanning']
  ],
  V193: [
    'Common Vulnerabilities and Exposures—a standardized catalog assigning unique public identifiers (e.g., CVE-2026-12345) to publicly disclosed security vulnerabilities.',
    'ระบบรหัสมาตรฐานสากลสำหรับอ้างอิงช่องโหว่ความปลอดภัยที่เผยแพร่สาธารณะ (เช่น CVE-2026-12345) เพื่อให้เครื่องมือและทีมงานสื่อสารตรงกัน',
    'The vulnerability scanner matched the outdated server banner to a documented CVE identifier.',
    'เครื่องมือสแกนช่องโหว่จับคู่เวอร์ชันเซิร์ฟเวอร์รุ่นเก่าเข้ากับรหัส CVE ที่เผยแพร่ไว้',
    'Distinguish CVE (unique vulnerability identifier) from CVSS (numerical severity scoring system from 0.0 to 10.0).',
    'แยก CVE (รหัสอ้างอิงชื่อช่องโหว่) ออกจาก CVSS (ระบบให้คะแนนความรุนแรง 0.0–10.0)',
    ['CVSS']
  ],
  V194: [
    'Common Vulnerability Scoring System—an open framework that produces a standardized 0.0–10.0 severity score representing the technical characteristics and potential severity of a vulnerability.',
    'ระบบมาตรฐานเปิดสำหรับให้คะแนนความรุนแรงของช่องโหว่ตั้งแต่ 0.0 ถึง 10.0 โดยพิจารณาปัจจัยทางเทคนิคและผลกระทบที่เป็นไปได้',
    'Although the vulnerability carried a CVSS base score of 8.8, the team also checked exploitability and asset exposure before scheduling remediation.',
    'แม้ช่องโหว่มีคะแนน CVSS พื้นฐาน 8.8 ทีมยังตรวจโอกาสถูกโจมตีจริงและการเปิดรับของสินทรัพย์ร่วมด้วยก่อนจัดลำดับแก้ไข',
    'CVSS measures technical severity, not complete organizational risk—prioritize patches using CVSS plus asset criticality, exposure, and active threat intelligence.',
    'CVSS วัดความรุนแรงเชิงเทคนิค ไม่ใช่ความเสี่ยงทั้งหมดขององค์กร การจัดลำดับแพตช์ควรดูร่วมกับความสำคัญสินทรัพย์ การเปิดรับ และภัยจริง',
    ['CVE', 'Severity']
  ],
  V198: [
    'Human-readable programming instructions written by developers before compilation or interpretation, analyzed directly by SAST and manual code review.',
    'รหัสต้นฉบับของโปรแกรมที่นักพัฒนาเขียนขึ้นในรูปแบบที่มนุษย์อ่านได้ ใช้สำหรับวิเคราะห์หาจุดอ่อนตั้งแต่ต้นน้ำด้วย SAST และการตรวจโค้ด',
    'Running SAST on source code inside the CI pipeline caught an unsanitized database query before release.',
    'การรัน SAST บน Source Code ในไปป์ไลน์ CI ช่วยพบคำสั่งฐานข้อมูลที่ไม่ได้กรองก่อนปล่อยใช้งานจริง',
    'SAST inspects source code (or bytecode/binaries) without running the application, supporting shift-left security in the SDLC.',
    'SAST ตรวจวิเคราะห์ Source Code โดยไม่ต้องรันโปรแกรม ช่วยตรวจพบจุดอ่อนตั้งแต่ช่วงต้นของ SDLC (Shift-Left)',
    ['Runtime', 'Static Application Security Testing (SAST)']
  ],
  V199: [
    'The operational phase during which an application or system is actively executing in memory and handling live inputs, sessions, and network requests.',
    'ช่วงเวลาที่โปรแกรมหรือระบบกำลังทำงานจริงในหน่วยความจำ รับส่งข้อมูล จัดการเซสชัน และตอบสนองคำขอจากผู้ใช้หรือเครือข่าย',
    'DAST evaluates a running web application at runtime to detect authentication, session, and configuration issues.',
    'DAST ทดสอบเว็บแอปพลิเคชันในช่วง Runtime เพื่อตรวจหาปัญหาการยืนยันตัวตน เซสชัน และการตั้งค่าจริง',
    'Issues tied to live server configuration, authentication flows, and third-party integration often surface at runtime during DAST.',
    'จุดอ่อนที่เกิดจากการตั้งค่าเซิร์ฟเวอร์จริง ระบบเซสชัน หรือการเชื่อมต่อภายนอกมักพบในช่วง Runtime ผ่าน DAST',
    ['Source code', 'Dynamic Application Security Testing (DAST)']
  ],
  V200: [
    'Automated analysis (also part of Software Composition Analysis / SCA) that checks third-party libraries, packages, and open-source components for known vulnerabilities.',
    'การตรวจสอบไลบรารี แพ็กเกจ และส่วนประกอบโอเพนซอร์สที่แอปพลิเคชันพึ่งพาเพื่อหาช่องโหว่ที่ทราบแล้ว (เช่นผ่านเครื่องมือ SCA)',
    'Dependency scanning alerted developers that an included logging package matched a critical CVE.',
    'การสแกน Dependency แจ้งเตือนนักพัฒนาว่าแพ็กเกจบันทึก Log ที่นำมาใช้มีรหัส CVE ระดับวิกฤต',
    'SAST inspects custom code, while dependency scanning (SCA) targets vulnerable third-party libraries and supply-chain components.',
    'SAST ตรวจโค้ดที่ทีมเขียนเอง ส่วน Dependency Scanning (SCA) ตรวจช่องโหว่ในไลบรารีและส่วนประกอบภายนอกที่นำมาใช้',
    ['Static Application Security Testing (SAST)', 'Vulnerability Scanning']
  ],
  V202: [
    'The sum of all exposed entry points—network ports, APIs, user inputs, endpoints, accounts, and physical interfaces—where an unauthorized actor could attempt to enter or extract data.',
    'จุดเปิดรับทั้งหมดที่ผู้โจมตีอาจใช้เป็นช่องทางเข้าถึงหรือขโมยข้อมูล เช่น พอร์ตเครือข่าย API อินเทอร์เฟซผู้ใช้ บัญชี และจุดเข้าออกกายภาพ',
    'Closing unused ports and removing retired web apps significantly shrank the organization\'s external attack surface.',
    'การปิดพอร์ตที่ไม่ใช้และถอดเว็บแอปที่เลิกใช้งานช่วยลด Attack Surface ฝั่งภายนอกขององค์กรได้อย่างมาก',
    'Hardening, least functionality, and network segmentation directly reduce attack surface.',
    'การทำ Hardening หลัก Least Functionality และการแบ่งส่วนเครือข่ายช่วยลด Attack Surface โดยตรง',
    ['Hardening', 'Attack path']
  ],
  V203: [
    'A sequence of connected vulnerabilities, misconfigurations, or trust relationships that an attacker could chain together to move from an entry point to a target asset.',
    'ลำดับเส้นทางของช่องโหว่ การตั้งค่าผิด หรือความสัมพันธ์ความไว้วางใจที่ผู้โจมตีอาจเชื่อมโยงต่อกันจากจุดเริ่มต้นไปสู่สินทรัพย์เป้าหมาย',
    'Threat modeling mapped an attack path from a public upload form to an over-privileged internal storage role.',
    'การทำ Threat Modeling เผยเส้นทางโจมตีจากหน้าอัปโหลดสาธารณะไปยังสิทธิ์เก็บข้อมูลภายในที่กว้างเกินจำเป็น',
    'Breaking key links along an attack path (e.g., removing excessive privileges or segmenting networks) prevents compromise of high-value assets.',
    'การตัดตอนจุดเชื่อมสำคัญบน Attack Path (เช่น ลดสิทธิ์เกินจำเป็นหรือแบ่งโซนเครือข่าย) ช่วยป้องกันการลุกลามไปยังสินทรัพย์หลัก',
    ['Attack surface', 'Threat Modeling']
  ],
  V205: [
    'A threat-modeling mnemonic categorizing six threat types—Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege—mapped to security properties.',
    'กรอบช่วยจำสำหรับ Threat Modeling ที่จำแนกภัยคุกคามออกเป็น 6 หมวด ได้แก่ Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service และ Elevation of Privilege',
    'Architects applied STRIDE to each data flow and trust boundary of the new mobile banking API during design.',
    'สถาปนิกใช้กรอบ STRIDE ประเมินทุกเส้นทางข้อมูลและขอบเขตความเชื่อถือของ API ธนาคารมือถือตั้งแต่ขั้นออกแบบ',
    'Map STRIDE to violated properties: S=Authentication, T=Integrity, R=Non-repudiation, I=Confidentiality, D=Availability, E=Authorization.',
    'จับคู่ STRIDE กับคุณสมบัติความปลอดภัยที่ถูกกระทบ: S=Authentication, T=Integrity, R=Non-repudiation, I=Confidentiality, D=Availability, E=Authorization',
    ['Threat Modeling']
  ],
  V208: [
    'A STRIDE threat in which an actor denies performing an action or transaction and the system lacks trustworthy logs or cryptographic proof to refute the denial.',
    'หมวดภัยคุกคามใน STRIDE ที่ผู้กระทำปฏิเสธว่าไม่ได้ดำเนินการหรือทำธุรกรรมใดๆ และระบบไม่มีหลักฐานหรือบันทึกที่น่าเชื่อถือมายืนยันได้',
    'Without tamper-evident audit logs and digital signatures, an insider could attempt repudiation of an unauthorized transfer.',
    'หากไม่มี Audit Log ที่ป้องกันการแก้ไขและลายมือชื่อดิจิทัล คนภายในอาจปฏิเสธความรับผิดชอบต่อรายการโอนโดยมิชอบได้',
    'Repudiation violates Non-repudiation; counter it with strong authentication, protected audit logging, time synchronization, and digital signatures.',
    'Repudiation กระทบ Non-repudiation ป้องกันได้ด้วยการยืนยันตัวตนที่แข็งแรง Audit Log ที่ปกป้องไว้ การซิงก์เวลา และลายมือชื่อดิจิทัล',
    ['Non-repudiation', 'STRIDE']
  ],
  V209: [
    'A STRIDE threat involving unauthorized exposure or leakage of confidential or restricted information to parties who should not have access.',
    'หมวดภัยคุกคามใน STRIDE ที่ข้อมูลลับหรือข้อมูลอ่อนไหวถูกเปิดเผยหรือรั่วไหลไปยังบุคคลหรือระบบที่ไม่ได้รับอนุญาต',
    'Verbose error messages revealing database table names caused an information disclosure weakness.',
    'ข้อความแสดงข้อผิดพลาดที่ละเอียดเกินไปจนเผยชื่อตารางฐานข้อมูลก่อให้เกิดจุดอ่อนด้าน Information Disclosure',
    'Information Disclosure violates Confidentiality; defend with encryption, access controls, data masking, and minimal error output.',
    'Information Disclosure กระทบ Confidentiality ป้องกันได้ด้วยการเข้ารหัส การคุมสิทธิ์ การพรางข้อมูล และไม่แสดงรายละเอียดข้อผิดพลาดเกินจำเป็น',
    ['Confidentiality', 'STRIDE']
  ],
  V211: [
    'A STRIDE threat in which an attacker or unprivileged user gains higher permissions or administrative authority than authorized.',
    'หมวดภัยคุกคามใน STRIDE ที่ผู้โจมตีหรือผู้ใช้ทั่วไปยกระดับสิทธิ์ของตนให้สูงกว่าที่ได้รับอนุญาต (เช่น จากผู้ใช้ธรรมดาเป็นผู้ดูแลระบบ)',
    'A flawed role-check allowed a standard user to modify the request parameter and achieve elevation of privilege.',
    'การตรวจสอบบทบาทที่บกพร่องเปิดให้ผู้ใช้ทั่วไปแก้พารามิเตอร์คำขอจนยกระดับสิทธิ์โดยมิชอบได้',
    'Elevation of Privilege violates Authorization; counter it with server-side authorization checks, least privilege, and patching. Distinct from approved JIT Privilege Elevation.',
    'Elevation of Privilege กระทบ Authorization ป้องกันด้วยตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์และ Least Privilege (ต่างจาก Privilege Elevation ที่ได้รับอนุมัติในงาน IAM)',
    ['Privilege Elevation', 'Broken access control', 'STRIDE']
  ],
  V212: [
    'An injection vulnerability where untrusted user input is concatenated into a database query, allowing an attacker to alter query logic, read data, or modify records.',
    'ช่องโหว่ที่ข้อมูลนำเข้าซึ่งไม่น่าเชื่อถือถูกนำไปต่อเป็นคำสั่งฐานข้อมูลโดยไม่แยกส่วน ทำให้ผู้โจมตีแทรกคำสั่งเพื่ออ่าน แก้ไข หรือลบข้อมูลได้',
    'Parameterized queries (prepared statements) prevented SQL injection on the customer search page.',
    'การใช้ Parameterized Queries (Prepared Statements) ช่วยป้องกัน SQL Injection บนหน้าค้นหาลูกค้า',
    'Defend against SQL injection primarily with parameterized queries/prepared statements, input validation, and least-privilege database accounts.',
    'วิธีป้องกันหลักของ SQL Injection คือ Parameterized Queries / Prepared Statements ควบคู่กับการตรวจอินพุตและใช้บัญชีฐานข้อมูลสิทธิ์เท่าที่จำเป็น',
    ['XSS', 'Broken access control']
  ],
  V213: [
    'Cross-Site Scripting—a web vulnerability that allows an attacker to inject malicious client-side script into a trusted web page so it executes inside victims\' browsers.',
    'ช่องโหว่เว็บแอปพลิเคชันที่เปิดให้ผู้โจมตีแทรกสคริปต์อันตรายลงในหน้าเว็บเพื่อให้ทำงานบนเบราว์เซอร์ของเหยื่อ เช่น เพื่อขโมยเซสชันหรือดัดแปลงหน้าจอ',
    'Context-aware output encoding and a strict Content Security Policy mitigated stored XSS in the comment form.',
    'การเข้ารหัสผลลัพธ์ตามบริบท (Output Encoding) ร่วมกับ Content Security Policy ช่วยป้องกันช่องโหว่ XSS ในช่องแสดงความคิดเห็น',
    'XSS executes in the victim\'s browser (unlike SQL injection which targets the database); defend with output encoding, input handling, and CSP.',
    'XSS รันในเบราว์เซอร์ของเหยื่อ (ต่างจาก SQL Injection ที่โจมตีฐานข้อมูล) ป้องกันด้วย Output Encoding, CSP และการจัดการอินพุต',
    ['SQL injection']
  ],
  V214: [
    'An application security flaw in which users can act outside their intended permissions—such as viewing another user\'s records or invoking admin endpoints—due to missing or flawed enforcement.',
    'จุดอ่อนด้านการควบคุมสิทธิ์ในแอปพลิเคชันที่ทำให้ผู้ใช้เข้าถึงข้อมูลของผู้อื่นหรือเรียกใช้ฟังก์ชันผู้ดูแลระบบได้เกินสิทธิ์ที่กำหนด',
    'Changing the invoice ID in the URL exposed another customer\'s bill because of broken access control.',
    'การเปลี่ยนเลขใบแจ้งหนี้ใน URL ทำให้เห็นบิลของลูกค้ารายอื่นได้เนื่องจาก Broken Access Control',
    'Always enforce authorization server-side on every request using default-deny and object-level ownership checks—never rely solely on hiding UI buttons.',
    'ต้องตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์ทุกคำขอตามหลัก Default Deny และตรวจสิทธิ์ระดับอ็อบเจกต์ อย่าพึ่งพาเพียงการซ่อนปุ่มบนหน้าจอ',
    ['Elevation of privilege', 'Access Control']
  ],
  V219: [
    'A targeted social engineering scam in which an attacker impersonates a chief executive or senior leader to pressure staff into wiring funds or sharing sensitive records.',
    'กลโกงวิศวกรรมสังคมที่ผู้โจมตีแอบอ้างเป็นซีอีโอหรือผู้บริหารระดับสูง เพื่อกดดันให้พนักงานโอนเงินด่วนหรือส่งข้อมูลลับ',
    'An accounting clerk thwarted CEO fraud by calling the real CFO on a known internal number before processing the urgent wire request.',
    'เจ้าหน้าที่บัญชีหยุดยั้ง CEO Fraud ได้ด้วยการโทรยืนยันกับ CFO ตัวจริงผ่านเบอร์ภายในที่รู้จักก่อนโอนเงินด่วน',
    'Compare Whaling (targeting executives as victims) vs. CEO Fraud (impersonating executives to deceive staff—often a form of BEC).',
    'เทียบ Whaling (พุ่งเป้าโจมตีผู้บริหารเป็นเหยื่อ) กับ CEO Fraud (แอบอ้างเป็นผู้บริหารเพื่อหลอกพนักงาน ซึ่งมักเป็นรูปแบบหนึ่งของ BEC)',
    ['Whaling', 'BEC']
  ],
  V220: [
    'Business Email Compromise—a sophisticated attack using a hijacked or spoofed corporate email account to defraud an organization, redirect vendor payments, or obtain sensitive data.',
    'การโจมตีทางอีเมลธุรกิจโดยใช้บัญชีอีเมลองค์กรที่ถูกยึดหรืออีเมลปลอมที่คล้ายคลึง เพื่อหลอกโอนเงิน เปลี่ยนเลขบัญชีคู่ค้า หรือขโมยข้อมูลสำคัญ',
    'Attackers hijacked a supplier\'s mailbox in a BEC scheme and sent realistic invoices with altered bank account details.',
    'ผู้โจมตียึดกล่องจดหมายของคู่ค้าในแผน BEC แล้วส่งใบแจ้งหนี้เสมือนจริงที่เปลี่ยนเลขบัญชีธนาคารปลายทาง',
    'Defend against BEC with out-of-band independent verification for payment changes, strong MFA, and email authentication (SPF, DKIM, DMARC).',
    'ป้องกัน BEC ด้วยการตรวจสอบอิสระนอกช่องทาง (Out-of-Band) ก่อนแก้ข้อมูลโอนเงิน เปิดใช้ MFA และตั้งค่า SPF/DKIM/DMARC',
    ['CEO fraud', 'Email spoofing', 'Spear Phishing']
  ],
  V223: [
    'QR code phishing—a phishing technique that embeds malicious URLs inside QR codes in emails, posters, or invoices to redirect victims (often on mobile devices) to fraudulent sites.',
    'ฟิชชิงผ่านคิวอาร์โค้ด โดยฝังลิงก์อันตรายไว้ใน QR Code บนอีเมล โปสเตอร์ หรือเอกสาร เพื่อหลอกให้เหยื่อสแกนด้วยมือถือไปยังหน้าเว็บปลอม',
    'A quishing email asked employees to scan a QR code on their personal phones to reset MFA, bypassing desktop URL scanners.',
    'อีเมล Quishing หลอกให้พนักงานสแกน QR Code บนมือถือส่วนตัวเพื่อรีเซ็ต MFA ซึ่งหลบเลี่ยงตัวกรองลิงก์บนคอมพิวเตอร์ได้',
    'Quishing obscures destination URLs and shifts victims onto mobile devices that may have weaker inspection controls; always inspect the decoded URL before acting.',
    'Quishing ปิดบัง URL จริงและดึงเหยื่อไปเปิดบนมือถือที่อาจมีตัวกรองน้อยกว่า จึงต้องตรวจลิงก์ปลายทางก่อนกรอกข้อมูลทุกครั้ง',
    ['Phishing', 'Smishing']
  ],
  V224: [
    'A phishing attack that copies a legitimate, previously delivered email and replaces a safe link or attachment with a malicious one, claiming to send an updated version.',
    'ฟิชชิงที่คัดลอกอีเมลจริงที่เหยื่อเคยได้รับมาดัดแปลง แล้วเปลี่ยนลิงก์หรือไฟล์แนบเป็นอันตราย พร้อมอ้างว่าเป็นการส่งฉบับแก้ไขหรืออัปเดต',
    'In a clone phishing attack, the adversary resent a genuine vendor receipt email with a trojanized PDF attached.',
    'ในการโจมตี Clone Phishing ผู้โจมตีส่งอีเมลใบเสร็จที่เลียนแบบฉบับจริงแต่เปลี่ยนไฟล์แนบ PDF เป็นมัลแวร์',
    'Clone phishing exploits familiarity with a real prior message; verify unexpected "updated" attachments or links independently.',
    'Clone Phishing อาศัยความคุ้นเคยกับอีเมลจริงเดิม จึงควรตรวจยืนยันหากได้รับอีเมลอ้างว่าส่งไฟล์หรือลิงก์ฉบับแก้ไข',
    ['Phishing', 'Spear Phishing']
  ],
  V226: [
    'A social engineering technique that uses an enticing physical or digital lure—such as a labeled USB drive or free software download—to tempt victims into triggering malware.',
    'เทคนิคหลอกลวงโดยใช้สิ่งล่อใจทั้งทางกายภาพหรือดิจิทัล เช่น แฟลชไดรฟ์ที่ติดป้ายชวนสงสัยหรือไฟล์ดาวน์โหลดฟรี เพื่อล่อให้เหยื่อเสียบหรือเปิดใช้งาน',
    'During an authorized awareness test, leaving USB drives labeled "Bonus Plan" in the parking lot demonstrated baiting risks.',
    'ระหว่างการทดสอบความตระหนักที่ได้รับอนุญาต การวางแฟลชไดรฟ์ติดป้าย "แผนโบนัส" ที่ลานจอดรถสะท้อนความเสี่ยงของ Baiting',
    'Baiting relies on curiosity or greed via an enticing lure (unlike Quid Pro Quo which offers a service/benefit in exchange for information).',
    'Baiting ใช้สิ่งล่อใจกระตุ้นความอยากรู้หรือความโลภ ต่างจาก Quid Pro Quo ที่เสนอผลประโยชน์หรือบริการแลกข้อมูล',
    ['Quid pro quo', 'Social Engineering']
  ],
  V227: [
    'A social engineering attack offering a promised benefit, gift, or technical assistance in exchange for sensitive information or unauthorized access.',
    'การหลอกลวงแบบยื่นหมูยื่นแมว โดยเสนอผลประโยชน์ ของรางวัล หรือบริการช่วยเหลือ (เช่น อ้างว่าเป็นช่างไอทีมาซ่อมให้) เพื่อแลกกับข้อมูลหรือสิทธิ์เข้าถึง',
    'An attacker calling staff to offer free IT troubleshooting in exchange for their login password is an example of quid pro quo.',
    'ผู้โจมตีโทรหาพนักงานเสนอช่วยซ่อมคอมพิวเตอร์ฟรีเพื่อแลกกับรหัสผ่านเข้าสู่ระบบ เป็นตัวอย่างของ Quid Pro Quo',
    'Remember "something for something": Quid Pro Quo trades a promised favor/service for credentials or access.',
    'จำว่า Quid Pro Quo คือ "แลกเปลี่ยนผลประโยชน์" โดยเสนอบริการหรือของรางวัลแลกข้อมูลหรือสิทธิ์เข้าถึง',
    ['Baiting', 'Pretexting']
  ],
  V229: [
    'Gaining physical entry to a restricted area with the knowledge or assistance of an authorized person (for example, when an employee politely holds the secure door open).',
    'การเข้าพื้นที่ควบคุมทางกายภาพโดยอาศัยความยินยอมหรือความช่วยเหลือจากผู้มีสิทธิ์ เช่น พนักงานเปิดประตูค้างไว้ให้เดินตามเข้ามาโดยไม่ได้แตะบัตร',
    'An employee holding the badge-controlled door open for a visitor carrying boxes enabled piggybacking during a physical test.',
    'พนักงานที่ช่วยเปิดประตูคีย์การ์ดค้างไว้ให้ผู้มาเยือนที่ถือกล่องของทำให้เกิด Piggybacking ระหว่างการทดสอบความปลอดภัยกายภาพ',
    'Terminology varies across sources, but ISC2 CC typically distinguishes Tailgating (following without consent/awareness) from Piggybacking (entry aided by an authorized person); mantraps and turnstiles help counter both.',
    'แม้บางแหล่งใช้ใกล้เคียงกัน แต่ข้อสอบมักแยก Tailgating (เดินตามโดยไม่ยินยอม/ไม่รู้ตัว) จาก Piggybacking (ผู้มีสิทธิ์ช่วยเปิดหรือยินยอม) ทั้งคู่ลดได้ด้วย Mantrap, Turnstile และนโยบายแตะบัตรทุกคน',
    ['Tailgating']
  ],
  V230: [
    'Pretending to be another person, role, vendor, or authority figure—in person, by phone, or electronically—to gain trust, entry, or sensitive data.',
    'การสวมรอยหรือแอบอ้างเป็นบุคคลอื่น ตำแหน่งงาน ผู้รับเหมา หรือผู้มีอำนาจ เพื่อสร้างความเชื่อใจและหลอกขอข้อมูลหรือการเข้าถึง',
    'A physical penetration tester attempted impersonation as an HVAC technician without presenting verified work-order credentials.',
    'ผู้ทดสอบเจาะระบบกายภาพพยายามแอบอ้างเป็นช่างซ่อมแอร์โดยไม่แสดงเอกสารใบงานที่ตรวจสอบได้',
    'Verify identity and authorization against official directories or work orders rather than trusting uniforms, badges at a glance, or confident demeanor.',
    'ควรตรวจสอบตัวตนและสิทธิ์กับทะเบียนหรือใบงานอย่างเป็นทางการ แทนการเชื่อเพียงเครื่องแบบหรือท่าทางที่น่าเชื่อถือ',
    ['Pretexting', 'Spoofing']
  ],
  V231: [
    'Directly observing someone\'s screen, keyboard, keypad, or printed documents from nearby (or via cameras/reflections) to steal passwords or confidential data.',
    'การแอบมองหน้าจอ แป้นพิมพ์ รหัส PIN หรือเอกสารของผู้อื่นจากระยะใกล้หรือผ่านเงาสะท้อน เพื่อขโมยรหัสผ่านหรือข้อมูลลับ',
    'Using privacy screen filters on laptops helps prevent shoulder surfing in airports and cafes.',
    'การติดแผ่นฟิล์มกันแอบมองบนแล็ปท็อปช่วยป้องกัน Shoulder Surfing ในสนามบินหรือร้านกาแฟ',
    'Counter shoulder surfing with privacy screens, workstation positioning, locking screens when stepping away, and avoiding sensitive work in public.',
    'ป้องกัน Shoulder Surfing ด้วยฟิล์มกันมอง การจัดมุมหน้าจอ การล็อกหน้าจอเมื่อลุกออก และเลี่ยงเปิดข้อมูลลับในที่สาธารณะ',
    ['Dumpster diving']
  ],
  V232: [
    'Searching through discarded trash, recycling bins, or unshredded documents to recover sensitive information such as passwords, org charts, or customer records.',
    'การคุ้ยหาข้อมูลสำคัญจากขยะ ถังรีไซเคิล หรือเอกสารที่ทิ้งโดยไม่ได้ย่อยทำลาย เช่น โครงสร้างองค์กร รหัสผ่าน หรือข้อมูลลูกค้า',
    'Cross-cut shredding and locked disposal bins mitigate dumpster diving around office facilities.',
    'การย่อยเอกสารแบบตัดละเอียดและใช้ถังทิ้งแบบมีกุญแจล็อกช่วยลดความเสี่ยงจาก Dumpster Diving',
    'Apply clean-desk policies, cross-cut shredders, and locked disposal bins—remember physical paper also needs secure disposal.',
    'ใช้นโยบาย Clean Desk เครื่องย่อยกระดาษละเอียด และถังทิ้งแบบล็อก เพราะเอกสารกระดาษก็ต้องกำจัดอย่างปลอดภัยเช่นกัน',
    ['Shoulder surfing', 'Data disposal']
  ],
  V233: [
    'Falsifying the phone number or caller name shown on a recipient\'s caller ID display to appear as a trusted bank, executive, or IT help desk.',
    'การปลอมแปลงหมายเลขโทรศัพท์หรือชื่อผู้โทรที่แสดงบนหน้าจอปลายทาง เพื่อให้ดูเหมือนโทรมาจากธนาคาร ผู้บริหาร หรือฝ่ายไอทีที่เชื่อถือได้',
    'Attackers used caller ID spoofing during a vishing call so the phone displayed the company\'s real help-desk number.',
    'ผู้โจมตีใช้ Caller ID Spoofing ระหว่างการโทรแบบ Vishing เพื่อให้หน้าจอแสดงเบอร์จริงของฝ่ายช่วยเหลือไอทีบริษัท',
    'Never treat caller ID as proof of identity; hang up and call back using an independently verified official number.',
    'อย่าถือว่าหมายเลขที่โชว์บนหน้าจอเป็นการยืนยันตัวตน ให้วางสายแล้วโทรกลับผ่านหมายเลขทางการที่ตรวจสอบเอง',
    ['Voice Phishing', 'Email spoofing']
  ],
  V234: [
    'Forging the sender ("From") address or headers of an email so it appears to originate from a trusted colleague, executive, or legitimate domain.',
    'การปลอมแปลงที่อยู่ผู้ส่งหรือส่วนหัวของอีเมลเพื่อให้ดูเหมือนส่งมาจากเพื่อนร่วมงาน ผู้บริหาร หรือโดเมนที่น่าเชื่อถือ',
    'Deploying SPF, DKIM, and DMARC with a strict policy helps detect and block unauthorized email spoofing.',
    'การตั้งค่า SPF, DKIM และ DMARC อย่างเหมาะสมช่วยตรวจจับและป้องกันการปลอมแปลงผู้ส่งอีเมล',
    'Technical email controls (SPF, DKIM, DMARC) reduce domain spoofing, while user awareness catches lookalike domains that pass authentication.',
    'SPF, DKIM และ DMARC ช่วยลดการปลอมโดเมน ส่วนการอบรมผู้ใช้ช่วยจับผิดโดเมนคล้ายคลึง (Lookalike) ที่ผ่านการตรวจได้',
    ['Caller ID spoofing', 'BEC', 'Spoofing']
  ],
  V235: [
    'A targeted attack in which adversaries compromise a legitimate website frequently visited by a specific target group in order to infect visitors with malware.',
    'การโจมตีแบบเจาะจงโดยผู้โจมตีแอบเจาะเว็บไซต์ที่กลุ่มเป้าหมายนิยมเข้าใช้งานประจำ แล้วฝังมัลแวร์ไว้รอให้เหยื่อเข้ามาติดเอง',
    'Attackers compromised a niche industrial-engineering forum in a watering hole attack targeting power-grid engineers.',
    'ผู้โจมตีเจาะเว็บบอร์ดเฉพาะทางด้านวิศวกรรมอุตสาหกรรมเพื่อทำ Watering Hole โจมตีวิศวกรโรงไฟฟ้า',
    'Unlike phishing (which pushes a lure to victims), a watering hole compromises a trusted third-party site that victims already visit.',
    'ต่างจากฟิชชิงที่ส่งเหยื่อล่อไปหาผู้รับ Watering Hole คือการวางกับดักบนเว็บไซต์ที่กลุ่มเป้าหมายเข้าใช้งานประจำอยู่แล้ว',
    ['Spear Phishing', 'Baiting']
  ],
  V236: [
    'Confirming a suspicious request, identity, or urgent instruction using a separate, trusted communication channel rather than replying to the suspect message or caller.',
    'การตรวจสอบยืนยันคำขอ ตัวตน หรือคำสั่งเร่งด่วนผ่านช่องทางทางการอื่นที่เชื่อถือได้อย่างเป็นอิสระ แทนการตอบกลับหรือใช้เบอร์ที่แนบมากับข้อความต้องสงสัย',
    'Independent verification through the official corporate directory confirmed the urgent bank-account change email was fraudulent.',
    'การตรวจสอบอิสระผ่านสมุดรายชื่อทางการของบริษัทช่วยยืนยันได้ว่าอีเมลขอเปลี่ยนเลขบัญชีเร่งด่วนเป็นของปลอม',
    'Out-of-band independent verification is the primary human defense against BEC, CEO fraud, vishing, and spoofed urgent requests.',
    'การตรวจสอบนอกช่องทางอย่างเป็นอิสระคือแนวป้องกันสำคัญที่สุดต่อ BEC, CEO Fraud, Vishing และคำขอเร่งด่วนที่ปลอมแปลง',
    ['BEC', 'CEO fraud']
  ],

  // === exam_strategy (48) ===
  V237: [
    'Exam action verb asking you to recognize, name, or pinpoint a specific asset, threat, control, or phase described in a scenario.',
    'คำกริยาในโจทย์สอบที่ให้ระบุหรือชี้ชัดว่าสินทรัพย์ ภัยคุกคาม มาตรการ หรือขั้นตอนใดตรงกับสถานการณ์ที่ให้มา',
    'Identify the primary security property threatened by a ransomware outage.',
    'จงระบุคุณสมบัติความปลอดภัยหลักที่ถูกคุกคามจากการล่มเพราะแรนซัมแวร์',
    'Focus on matching the exact scenario clue to the precise concept—do not jump ahead to remediation if the question only asks to identify.',
    'จับคู่คำใบ้ในโจทย์กับแนวคิดที่ตรงที่สุด ไม่ต้องกระโดดไปเลือกขั้นแก้ไขหากโจทย์ถามเพียงให้ระบุ (Identify)'
  ],
  V238: [
    'Exam action verb asking you to analyze given facts and reach a reasoned conclusion about cause, scope, priority, or applicability.',
    'คำกริยาในโจทย์สอบที่ให้พิจารณา วิเคราะห์ข้อเท็จจริง และสรุปคำตอบเกี่ยวกับสาเหตุ ขอบเขต ลำดับความสำคัญ หรือความเหมาะสม',
    'Determine which incident response phase is underway when analysts isolate an infected host.',
    'จงพิจารณาว่าขั้นตอนตอบสนองเหตุการณ์ใดกำลังดำเนินอยู่เมื่อนักวิเคราะห์แยกเครื่องที่ติดเชื้อ',
    'Base your determination strictly on facts stated in the prompt rather than unstated assumptions.',
    'สรุปคำตอบจากข้อเท็จจริงที่โจทย์ระบุไว้เท่านั้น หลีกเลี่ยงการคาดเดาเงื่อนไขที่โจทย์ไม่ได้ให้'
  ],
  V239: [
    'Exam action verb referring to noticing or discovering an event, anomaly, intrusion, or configuration drift after or as it occurs.',
    'คำกริยาที่หมายถึงการตรวจพบเหตุการณ์ ความผิดปกติ การบุกรุก หรือการเบี่ยงเบนของการตั้งค่า ซึ่งสอดคล้องกับมาตรการแบบ Detective',
    'SIEM correlation rules help analysts detect unauthorized privilege changes.',
    'กฎเชื่อมโยงใน SIEM ช่วยให้นักวิเคราะห์ตรวจพบการเปลี่ยนแปลงสิทธิ์โดยไม่ได้รับอนุญาต',
    'Match "detect" to detective controls (IDS, SIEM, logs, monitoring) rather than preventive controls (firewalls blocking, MFA).',
    'เชื่อมโยงคำว่า Detect กับมาตรการแบบ Detective (IDS, SIEM, Log, Monitoring) แยกจาก Preventive ที่ป้องกันล่วงหน้า',
    ['Prevent']
  ],
  V240: [
    'Exam action verb referring to stopping an unwanted action, unauthorized access, or security incident from occurring in the first place.',
    'คำกริยาที่หมายถึงการป้องกันไม่ให้เหตุการณ์ไม่พึงประสงค์หรือการเข้าถึงโดยมิชอบเกิดขึ้นตั้งแต่แรก สอดคล้องกับมาตรการแบบ Preventive',
    'Strong access controls and input validation help prevent unauthorized data modification.',
    'การควบคุมสิทธิ์ที่แข็งแรงและการตรวจสอบข้อมูลนำเข้าช่วยป้องกันการแก้ไขข้อมูลโดยมิชอบ',
    'Match "prevent" to preventive controls (e.g., MFA, IPS inline blocking, encryption, locks) rather than detective controls (e.g., passive IDS, CCTV).',
    'เชื่อมโยงคำว่า Prevent กับมาตรการแบบ Preventive (เช่น MFA, IPS, การเข้ารหัส, กุญแจ) แยกจาก Detective ที่เพียงตรวจจับ',
    ['Detect', 'Mitigate']
  ],
  V244: [
    'Exam action verb meaning to check or confirm accuracy, authenticity, identity, or completion against a trusted reference or requirement.',
    'คำกริยาที่หมายถึงการตรวจสอบยืนยันความถูกต้อง ตัวตน แหล่งที่มา หรือความสำเร็จของงานเทียบกับเกณฑ์หรือแหล่งอ้างอิงที่เชื่อถือได้',
    'Always verify a vendor\'s request to change bank details through an independent phone call.',
    'ควรตรวจสอบยืนยันคำขอเปลี่ยนเลขบัญชีของคู่ค้าผ่านการโทรศัพท์ทางช่องทางอิสระเสมอ',
    'In exam scenarios, "verify" signals checking evidence or identity before trusting a claim or closing a task.',
    'ในข้อสอบ คำว่า Verify มักชี้ให้ตรวจหลักฐานหรือยืนยันตัวตนก่อนเชื่อคำอ้างหรือปิดงาน',
    ['Validate']
  ],
  V245: [
    'Exam action verb meaning to confirm through testing or evidence that a system, control, recovery, or sanitization result meets its intended purpose.',
    'คำกริยาที่หมายถึงการยืนยันด้วยผลทดสอบหรือหลักฐานว่าระบบ มาตรการ การกู้คืน หรือการล้างข้อมูลได้ผลตามวัตถุประสงค์จริง',
    'Responders must validate system functionality and security before returning a recovered server to production.',
    'ผู้ตอบสนองต้องยืนยันความถูกต้องทั้งการทำงานและความปลอดภัยก่อนนำเซิร์ฟเวอร์ที่กู้คืนกลับสู่ระบบผลิต',
    'Validate emphasizes proving real-world effectiveness or outcome—such as retesting a new SIEM rule or checking a restored backup.',
    'Validate เน้นการพิสูจน์ผลลัพธ์จริง เช่น การทดสอบกฎ SIEM ซ้ำหลังปรับแก้ หรือตรวจระบบสำรองที่กู้คืนแล้ว',
    ['Verify', 'Validation']
  ],
  V249: [
    'Exam action verb meaning to limit access, permissions, network paths, or actions strictly to authorized users, systems, or conditions.',
    'คำกริยาที่หมายถึงการจำกัดสิทธิ์การเข้าถึง เส้นทางเครือข่าย หรือการกระทำให้อยู่เฉพาะผู้ที่ได้รับอนุญาตและจำเป็นเท่านั้น',
    'Firewall rules restrict administrative SSH access solely to the management subnet.',
    'กฎไฟร์วอลล์จำกัดการเข้าถึง SSH สำหรับผู้ดูแลไว้เฉพาะเครือข่ายย่อยฝ่ายบริหารเท่านั้น',
    'Restrict aligns closely with Least Privilege, segmentation, and default-deny policies.',
    'คำว่า Restrict สอดคล้องโดยตรงกับหลัก Least Privilege การแบ่งส่วนเครือข่าย และนโยบาย Default Deny',
    ['Allow', 'Deny']
  ],
  V250: [
    'Exam action verb or policy rule permitting a specified subject, traffic flow, or action under defined conditions.',
    'คำกริยาหรือกฎนโยบายที่อนุญาตให้ผู้ใช้ ทราฟฟิก หรือการกระทำที่ระบุสามารถผ่านหรือดำเนินการได้ภายใต้เงื่อนไขที่กำหนด',
    'The DMZ firewall rule allows inbound HTTPS traffic on TCP port 443 to the web server.',
    'กฎไฟร์วอลล์โซน DMZ อนุญาตทราฟฟิก HTTPS ขาเข้าพอร์ต TCP 443 ไปยังเว็บเซิร์ฟเวอร์',
    'Check the exact source, destination, port, and order of Allow vs. Deny rules in policy questions.',
    'ในโจทย์กฎไฟร์วอลล์หรือสิทธิ์ ให้ตรวจต้นทาง ปลายทาง พอร์ต และลำดับของกฎ Allow กับ Deny ให้ครบถ้วน',
    ['Deny', 'Restrict']
  ],
  V251: [
    'Exam action verb or policy rule blocking or refusing an unauthorized request, connection, or operation.',
    'คำกริยาหรือกฎนโยบายที่ปฏิเสธหรือบล็อกคำขอ การเชื่อมต่อ หรือการกระทำที่ไม่ได้รับอนุญาต',
    'Under a default-deny firewall policy, any traffic not explicitly permitted is denied.',
    'ภายใต้นโยบายไฟร์วอลล์แบบ Default Deny ทราฟฟิกใดที่ไม่ได้รับอนุญาตอย่างชัดแจ้งจะถูกปฏิเสธ',
    'Watch for implicit/default deny vs. explicit deny rules when evaluating firewall and access-control scenarios.',
    'สังเกตความต่างระหว่าง Default/Implicit Deny กับ Explicit Deny เมื่อวิเคราะห์โจทย์ไฟร์วอลล์และการควบคุมสิทธิ์',
    ['Allow', 'Restrict']
  ],
  V253: [
    'Exam action verb meaning to bring systems, services, or data back to a clean operational state after an outage or incident.',
    'คำกริยาที่หมายถึงการกู้คืนระบบ บริการ หรือข้อมูลให้กลับมาทำงานปกติจากชุดสำรองที่สะอาดหลังเกิดเหตุการณ์หรือระบบล่ม',
    'After eradicating the malware, administrators restored the database from an immutable backup.',
    'หลังกำจัดมัลแวร์เสร็จ ผู้ดูแลกู้คืนฐานข้อมูลจากชุดสำรองที่แก้ไขไม่ได้',
    'In IR order, restore occurs during Recovery—after containment and eradication, followed by validation.',
    'ในลำดับ IR การ Restore อยู่ในระยะ Recovery หลัง Containment และ Eradication แล้วตามด้วย Validation',
    ['Restoration', 'Recovery']
  ],
  V254: [
    'Exam action verb meaning to protect and retain evidence, logs, or system state without alteration or premature loss.',
    'คำกริยาที่หมายถึงการเก็บรักษาหลักฐาน บันทึก หรือสถานะระบบไว้โดยไม่ให้ถูกเปลี่ยนแปลงหรือสูญหายก่อนเวลาอันควร',
    'Incident responders captured memory before rebooting to preserve volatile forensic evidence.',
    'ทีมตอบสนองเก็บข้อมูลหน่วยความจำก่อนรีบูตเพื่อรักษาหลักฐานที่สูญหายง่ายไว้',
    'When a scenario mentions legal proceedings, forensics, or active holds, "preserve" takes precedence over routine wiping or rebooting.',
    'เมื่อโจทย์กล่าวถึงคดี นิติวิทยาศาสตร์ หรือคำสั่งสงวนข้อมูล คำว่า Preserve มีความสำคัญกว่าการล้างเครื่องหรือรีบูตตามปกติ',
    ['Evidence preservation', 'Retain']
  ],
  V256: [
    'Exam action verb meaning to throw away or dispose of obsolete items, media, or records—which requires secure sanitization if sensitive data was stored.',
    'คำกริยาที่หมายถึงการทิ้งหรือกำจัดสื่อ อุปกรณ์ หรือเอกสารที่ไม่ใช้งานแล้ว ซึ่งต้องทำลายข้อมูลอย่างปลอดภัยหากเคยเก็บข้อมูลลับ',
    'Staff must never discard printed customer lists in open trash bins without shredding.',
    'พนักงานต้องไม่ทิ้งเอกสารรายชื่อลูกค้าลงถังขยะทั่วไปโดยไม่ผ่านเครื่องย่อยกระดาษ',
    'Watch for "discard" traps in physical security and data-disposal scenarios (dumpster diving, un-sanitized drives).',
    'ระวังคำว่า Discard ในโจทย์การกำจัดข้อมูลและความปลอดภัยกายภาพ เช่น การทิ้งเอกสารโดยไม่ย่อยหรือทิ้งสื่อโดยไม่ทำ Sanitization',
    ['Data disposal', 'Retain']
  ],
  V257: [
    'Exam action verb meaning to substitute an outdated, unsupported, compromised, or failing asset, key, or control with a secure new one.',
    'คำกริยาที่หมายถึงการแทนที่อุปกรณ์เก่าที่หมดการสนับสนุน กุญแจที่รั่วไหล หรือมาตรการที่บกพร่องด้วยสิ่งใหม่ที่ปลอดภัยกว่า',
    'The organization planned to replace end-of-support switches with vendor-supported models.',
    'องค์กรวางแผนเปลี่ยนแทนที่สวิตช์ที่หมดการสนับสนุนด้วยรุ่นที่ผู้ผลิตยังดูแลอยู่',
    'Replace is the long-term solution for EOL/EOS hardware or compromised cryptographic keys/certificates.',
    'Replace เป็นทางแก้ระยะยาวสำหรับอุปกรณ์ที่หมดการสนับสนุน (EOL/EOS) หรือกุญแจ/ใบรับรองที่รั่วไหล',
    ['Compensating Control']
  ],
  V259: [
    'Exam action verb meaning to temporarily pause or disable an account, service, or process pending investigation or approval without permanently deleting it.',
    'คำกริยาที่หมายถึงการระงับบัญชี บริการ หรือกระบวนการไว้ชั่วคราวระหว่างรอการตรวจสอบหรืออนุมัติ โดยยังไม่ลบถาวร',
    'IT suspended the employee\'s account during an extended leave of absence.',
    'ฝ่ายไอทีระงับบัญชีพนักงานชั่วคราวระหว่างลาหยุดระยะยาว',
    'Distinguish Suspend/Disable (temporary pause preserving audit trail/account) from Remove/Delete (permanent deletion).',
    'แยก Suspend/Disable (ระงับชั่วคราวและคงประวัติไว้ตรวจได้) ออกจาก Remove/Delete (ลบถาวร)',
    ['Remove', 'Resume']
  ],
  V260: [
    'Exam action verb meaning to restart or return to normal business or system operations after containment, recovery, or maintenance completes.',
    'คำกริยาที่หมายถึงการกลับมาดำเนินงานหรือเปิดให้บริการต่อตามปกติหลังเสร็จสิ้นการกู้คืนหรือการบำรุงรักษา',
    'Once validation checks passed, the business resumed online order processing.',
    'เมื่อการตรวจยืนยันผ่านครบถ้วน ธุรกิจจึงกลับมาเปิดรับคำสั่งซื้อออนไลน์ต่อ',
    'Normal operations should resume only after eradication, restoration, and validation confirm safety.',
    'ควรกลับมาดำเนินการต่อ (Resume) หลังผ่านการกำจัดภัย การกู้คืน และตรวจยืนยันความปลอดภัยเรียบร้อยแล้ว',
    ['Restore', 'Suspend']
  ],
  V261: [
    'Exam action verb meaning to take concrete steps or apply controls that verify or uphold a required security outcome or compliance condition.',
    'คำกริยาที่หมายถึงการดำเนินการหรือใช้มาตรการเพื่อให้มั่นใจว่าบรรลุเงื่อนไขความปลอดภัยหรือข้อกำหนดที่ต้องการ',
    'Encryption and access controls help ensure that customer records remain confidential.',
    'การเข้ารหัสและการควบคุมสิทธิ์ช่วยให้มั่นใจว่าข้อมูลลูกค้ายังคงเป็นความลับ',
    'In exam questions, look for the control that directly achieves the stated objective after "to ensure..."',
    'ในโจทย์สอบ ให้ดูเป้าหมายที่ตามหลังคำว่า "to ensure..." แล้วเลือกมาตรการที่ตอบโจทย์นั้นโดยตรง'
  ],
  V262: [
    'Exam action verb meaning to keep systems, controls, logs, or documentation up to date, operational, and effective over time.',
    'คำกริยาที่หมายถึงการดูแลรักษาให้ระบบ มาตรการควบคุม บันทึก หรือเอกสารยังคงใช้งานได้และทันสมัยอย่างต่อเนื่อง',
    'Teams must maintain accurate asset inventories and update baselines after approved changes.',
    'ทีมงานต้องดูแลทะเบียนสินทรัพย์ให้ถูกต้องและอัปเดตค่าฐานหลังมีการเปลี่ยนแปลงที่อนุมัติ',
    'Security is an ongoing lifecycle; "maintain" points to recurring upkeep such as patching, reviews, and baseline updates.',
    'ความปลอดภัยเป็นงานต่อเนื่อง คำว่า Maintain ชี้ถึงการดูแลตามรอบ เช่น แพตช์ ทบทวนสิทธิ์ และอัปเดตค่าฐาน',
    ['Maintenance']
  ],
  V263: [
    'Exam action verb meaning to examine logs, permissions, changes, policies, or post-incident findings systematically to spot gaps or confirm compliance.',
    'คำกริยาที่หมายถึงการทบทวนและตรวจสอบบันทึก สิทธิ์ การเปลี่ยนแปลง นโยบาย หรือผลหลังเหตุการณ์อย่างเป็นระบบเพื่อหาช่องว่าง',
    'Regularly review privileged access and firewall rules to remove obsolete entries.',
    'ทบทวนสิทธิ์ระดับสูงและกฎไฟร์วอลล์อย่างสม่ำเสมอเพื่อนำรายการที่หมดความจำเป็นออก',
    'Review is a detective/governance activity (Due Diligence) that identifies issues needing remediation.',
    'Review เป็นกิจกรรมตรวจสอบและกำกับดูแล (Due Diligence) เพื่อค้นหาจุดที่ต้องนำไปแก้ไข',
    ['Assess', 'Investigate']
  ],
  V264: [
    'Exam action verb meaning to examine alerts, logs, artifacts, and context in depth to determine what happened, how it occurred, and what is affected.',
    'คำกริยาที่หมายถึงการสืบสวนตรวจสอบแจ้งเตือน บันทึก หลักฐาน และบริบทอย่างละเอียดเพื่อหาข้อเท็จจริง ขอบเขต และต้นเหตุ',
    'Analysts investigate suspicious outbound connections before deciding whether to isolate a host.',
    'นักวิเคราะห์สืบสวนการเชื่อมต่อขาออกที่น่าสงสัยก่อนตัดสินใจว่าจะแยกเครื่องออกจากเครือข่ายหรือไม่',
    'Investigate sits between initial alert detection and informed containment/remediation decisions.',
    'Investigate อยู่ระหว่างการตรวจพบแจ้งเตือนกับการตัดสินใจจำกัดวงหรือแก้ไขอย่างมีข้อมูลรองรับ',
    ['Review', 'Analysis']
  ],
  V265: [
    'Exam action verb meaning to gather logs, telemetry, threat intelligence, or forensic evidence from relevant sources.',
    'คำกริยาที่หมายถึงการรวบรวมบันทึก ข้อมูลเฝ้าระวัง ข่าวกรอง หรือหลักฐานจากแหล่งที่เกี่ยวข้อง',
    'Log aggregation tools collect event records from firewalls, servers, and endpoints.',
    'เครื่องมือรวม Log รวบรวมบันทึกเหตุการณ์จากไฟร์วอลล์ เซิร์ฟเวอร์ และเครื่องปลายทาง',
    'Collecting logs or evidence is only the first step—data must still be preserved, correlated, and analyzed.',
    'การรวบรวม Log หรือหลักฐานเป็นเพียงก้าวแรก ยังต้องมีการเก็บรักษา เชื่อมโยง และวิเคราะห์ต่อ',
    ['Log Aggregation', 'Preserve']
  ],
  V266: [
    'Exam action verb meaning to check one state or value against another—such as current system configuration against an approved baseline, or a computed hash against a trusted digest.',
    'คำกริยาที่หมายถึงการเปรียบเทียบค่าหรือสถานะสองชุด เช่น การตั้งค่าปัจจุบันเทียบกับ Baseline หรือค่าแฮชที่คำนวณได้เทียบกับค่าอ้างอิง',
    'Compare the server\'s active settings against the approved configuration baseline to spot drift.',
    'เปรียบเทียบการตั้งค่าที่ใช้งานอยู่ของเซิร์ฟเวอร์กับ Configuration Baseline ที่อนุมัติเพื่อตรวจหา Drift',
    'Comparing observed state with an authorized reference is central to drift detection, hash verification, and anomaly analysis.',
    'การเปรียบเทียบสภาพจริงกับค่าอ้างอิงที่อนุมัติเป็นหัวใจของการตรวจ Configuration Drift การตรวจค่าแฮช และการหาความผิดปกติ',
    ['Verify', 'Baseline']
  ],
  V267: [
    'Exam adjective indicating a control, action, or level of protection that fits the stated risk, asset sensitivity, policy, and operational constraints.',
    'คำคุณศัพท์ในโจทย์สอบที่หมายถึงมาตรการหรือการกระทำที่เหมาะสมกับระดับความเสี่ยง ความลับของข้อมูล นโยบาย และข้อจำกัดของบริบท',
    'Select the most appropriate sanitization method for a drive being reassigned internally.',
    'เลือกวิธี Sanitization ที่เหมาะสมที่สุดสำหรับไดรฟ์ที่จะนำไปใช้งานใหม่ภายในองค์กร',
    'Appropriate means proportionate to the scenario—neither weak/insufficient nor needlessly destructive or out-of-policy.',
    'Appropriate หมายถึงเหมาะสมตามบริบท ไม่ใช่มาตรการที่อ่อนเกินไปหรือเกินความจำเป็นจนขัดนโยบาย',
    ['Effective', 'Sufficient']
  ],
  V268: [
    'Exam adjective indicating that a control or action actually achieves its intended security objective in practice.',
    'คำคุณศัพท์ที่หมายถึงมาตรการหรือการกระทำที่ให้ผลลัพธ์ด้านความปลอดภัยตามเป้าหมายได้จริงในทางปฏิบัติ',
    'Which control is most effective at preventing credential reuse from compromising VPN logins?',
    'มาตรการใดมีประสิทธิผลสูงสุดในการป้องกันไม่ให้การใช้รหัสผ่านซ้ำทำให้บัญชี VPN ถูกเจาะ?',
    'Evaluate real security impact—not merely whether a policy exists on paper or a task was checked off.',
    'ประเมินผลลัพธ์เชิงป้องกันที่เกิดขึ้นจริง ไม่ใช่ดูแค่ว่ามีนโยบายบนกระดาษหรือทำกิจกรรมครบตามเช็กลิสต์',
    ['Appropriate', 'Sufficient']
  ],
  V269: [
    'Exam adverb signaling the main, central, or core purpose of a control, role, or concept—even if secondary benefits exist.',
    'คำวิเศษณ์ในโจทย์สอบที่เน้นวัตถุประสงค์หลักหรือหน้าที่สำคัญที่สุดของมาตรการ บทบาท หรือแนวคิด แม้จะมีผลพลอยได้อื่นร่วมด้วย',
    'Hashing is primarily used to verify data integrity rather than to keep data confidential.',
    'การแฮชถูกใช้เป็นหลักเพื่อตรวจสอบความครบถ้วนของข้อมูล ไม่ใช่เพื่อรักษาความลับ',
    'When a stem includes "primarily", eliminate secondary side-effects and choose the concept\'s core defining function.',
    'เมื่อโจทย์มีคำว่า Primarily ให้ตัดผลพลอยได้รองทิ้งแล้วเลือกหน้าที่หลักที่เป็นนิยามของแนวคิดนั้น'
  ],
  V270: [
    'Exam adverb signaling urgent, time-critical action needed right away to stop active harm or preserve fragile evidence.',
    'คำวิเศษณ์ที่ชี้ถึงความเร่งด่วนที่ต้องดำเนินการทันทีเพื่อหยุดความเสียหายที่กำลังลุกลามหรือรักษาหลักฐานที่อาจหายไป',
    'When an employee is terminated for cause, IT must immediately revoke active access and sessions.',
    'เมื่อพนักงานถูกเลิกจ้างด้วยเหตุผิดวินัย ฝ่ายไอทีต้องเพิกถอนสิทธิ์และเซสชันทันที',
    'Look for "immediately" to distinguish urgent containment/revocation from routine periodic reviews.',
    'สังเกตคำว่า Immediately เพื่อแยกการรับมือเร่งด่วนออกจากการทบทวนหรือบำรุงรักษาตามรอบปกติ',
    ['Urgency', 'FIRST']
  ],
  V271: [
    'Exam adverb referring to a state, approval, event, or incident that already occurred earlier in the scenario timeline.',
    'คำวิเศษณ์ที่อ้างถึงสถานะ การอนุมัติ หรือเหตุการณ์ที่เกิดขึ้นไปแล้วก่อนหน้านี้ในลำดับเวลาของโจทย์',
    'A drive that previously stored patient records requires Purge or Destroy before leaving hospital control.',
    'ไดรฟ์ที่เคยเก็บข้อมูลผู้ป่วยมาก่อนหน้านี้ต้องทำ Purge หรือ Destroy ก่อนออกนอกการควบคุมของโรงพยาบาล',
    'Pay attention to "previously" for data-remanence rules (sanitization) and completed workflow steps (do not repeat finished actions).',
    'ใส่ใจคำว่า Previously ในโจทย์ข้อมูลตกค้าง (Sanitization) และขั้นตอนที่ทำไปแล้วเพื่อไม่ให้เลือกขั้นตอนซ้ำ',
    ['Before', 'NEXT']
  ],
  V272: [
    'Exam adjective describing a possible risk, threat, vulnerability, or impact that has not yet been confirmed as actively exploited or realized.',
    'คำคุณศัพท์ที่หมายถึงความเสี่ยง ภัยคุกคาม ช่องโหว่ หรือผลกระทบที่อาจเกิดขึ้นได้ แต่ยังไม่ได้รับการยืนยันว่าเกิดจริงแล้ว',
    'A vulnerability scanner reports potential weaknesses that analysts must validate in context.',
    'เครื่องมือสแกนช่องโหว่รายงานจุดอ่อนที่อาจมีอยู่ ซึ่งนักวิเคราะห์ต้องตรวจสอบยืนยันตามบริบท',
    'Distinguish Potential (possible) from Suspected (evidence hints at it) and Confirmed (verified as true).',
    'แยก Potential (อาจเกิดขึ้นได้) ออกจาก Suspected (ต้องสงสัย) และ Confirmed (ยืนยันแล้วว่าเป็นจริง)',
    ['Suspected', 'Confirmed']
  ],
  V273: [
    'Exam adjective indicating an anomaly, intrusion, or compromise supported by initial signs or alerts, requiring investigation before final confirmation.',
    'คำคุณศัพท์ที่หมายถึงเหตุการณ์หรือการบุกรุกที่มีสัญญาณบ่งชี้เบื้องต้นให้สงสัย แต่ยังอยู่ระหว่างตรวจสอบยืนยัน',
    'The SOC isolated a host with suspected malware activity while analysts collected telemetry.',
    'ทีม SOC แยกเครื่องที่ต้องสงสัยว่าติดมัลแวร์ไว้ระหว่างที่นักวิเคราะห์เก็บข้อมูลตรวจสอบ',
    'Suspected events warrant triage, evidence preservation, and proportionate response—not premature public blame.',
    'เหตุการณ์ที่ต้องสงสัยควรผ่านการคัดกรอง เก็บหลักฐาน และรับมืออย่างได้สัดส่วน ยังไม่ด่วนสรุปโดยไร้หลักฐาน',
    ['Potential', 'Confirmed']
  ],
  V274: [
    'Exam adjective indicating that an incident, compromise, vulnerability, or fix has been verified with concrete evidence.',
    'คำคุณศัพท์ที่หมายถึงเหตุการณ์ การบุกรุก ช่องโหว่ หรือการแก้ไขที่ผ่านการตรวจยืนยันด้วยหลักฐานชัดเจนแล้ว',
    'Once the breach was confirmed, the Incident Commander notified executive leadership and legal counsel.',
    'เมื่อยืนยันการบุกรุกแล้ว Incident Commander จึงแจ้งผู้บริหารระดับสูงและฝ่ายกฎหมาย',
    'Confirmed status triggers formal incident escalation, eradication, or notification steps per the IRP.',
    'สถานะ Confirmed เป็นจุดเชื่อมสู่การยกระดับเหตุ การกำจัดภัย หรือการแจ้งเตือนตามแผน IRP',
    ['Suspected', 'Potential']
  ],
  V275: [
    'Exam adjective referring to specific systems, accounts, data, or users impacted by a vulnerability, change, or security incident.',
    'คำคุณศัพท์ที่หมายถึงระบบ บัญชี ข้อมูล หรือผู้ใช้ที่ได้รับผลกระทบจากช่องโหว่ การเปลี่ยนแปลง หรือเหตุการณ์ความปลอดภัย',
    'During analysis, responders list all affected endpoints before executing containment and eradication.',
    'ระหว่างวิเคราะห์ ทีมรับมือจัดทำรายชื่อเครื่องปลายทางที่ได้รับผลกระทบทั้งหมดก่อนจำกัดวงและกำจัดภัย',
    'Focus containment, notification, and recovery precisely on affected scope rather than disrupting unrelated systems.',
    'มุ่งเน้นการจำกัดวง การแจ้งเตือน และการกู้คืนให้ตรงกับขอบเขตที่ได้รับผลกระทบ โดยไม่รบกวนระบบอื่นที่ไม่เกี่ยวข้อง',
    ['Compromised']
  ],
  V277: [
    'Exam adjective describing any access, change, disclosure, software installation, or testing performed without formal permission or policy approval.',
    'คำคุณศัพท์ที่หมายถึงการเข้าถึง การเปลี่ยนแปลง การเปิดเผย การติดตั้ง หรือการทดสอบใดๆ ที่ทำโดยไม่ได้รับอนุญาตอย่างเป็นทางการ',
    'Even well-intentioned vulnerability scanning against a production server is unauthorized without written approval.',
    'แม้มีเจตนาดี การสแกนช่องโหว่เซิร์ฟเวอร์ผลิตโดยไม่มีเอกสารอนุมัติก็ถือว่า Unauthorized',
    'Unauthorized actions violate policy and often signal an incident, configuration drift, or ethics violation.',
    'การกระทำที่ไม่ได้รับอนุญาตถือเป็นการละเมิดนโยบาย และมักเป็นสัญญาณของเหตุการณ์ความปลอดภัย Drift หรือผิดจรรยาบรรณ',
    ['Authorized access']
  ],
  V278: [
    'Exam adjective describing information—such as PII, healthcare, financial, or proprietary data—that requires confidentiality and controlled handling to prevent harm.',
    'คำคุณศัพท์ที่หมายถึงข้อมูลอ่อนไหว (เช่น ข้อมูลส่วนบุคคล สุขภาพ การเงิน หรือความลับทางธุรกิจ) ที่ต้องปกป้องความลับและจัดการอย่างรัดกุม',
    'Sensitive customer records must be encrypted at rest and in transit and masked in test environments.',
    'ข้อมูลลูกค้าที่อ่อนไหวต้องเข้ารหัสทั้งขณะจัดเก็บและส่งผ่าน รวมถึงพรางข้อมูลเมื่อนำไปทดสอบ',
    'Presence of "sensitive" data signals stronger requirements for encryption, access control, masking, and sanitization.',
    'เมื่อโจทย์ระบุว่ามีข้อมูล Sensitive ให้คำนึงถึงการเข้ารหัส การคุมสิทธิ์ การพรางข้อมูล และการทำลายข้อมูลระดับสูงขึ้น',
    ['Confidential', 'Restricted']
  ],
  V279: [
    'Exam adjective indicating an asset, vulnerability, service, or step of highest importance where failure or delay causes severe business or safety harm.',
    'คำคุณศัพท์ที่หมายถึงสินทรัพย์ ช่องโหว่ บริการ หรือขั้นตอนที่มีความสำคัญสูงสุด หากล้มเหลวหรือล่าช้าจะเกิดผลกระทบร้ายแรง',
    'A critical vulnerability on an internet-facing payment gateway receives top remediation priority.',
    'ช่องโหว่ระดับ Critical บนเกตเวย์ชำระเงินที่ออกอินเทอร์เน็ตได้รับลำดับความสำคัญสูงสุดในการแก้ไข',
    'Critical assets and critical vulnerabilities drive urgent prioritization, tighter change testing, and strict access controls.',
    'คำว่า Critical ช่วยชี้ลำดับความสำคัญสูงสุดในการจัดลำดับแพตช์ การคัดกรองแจ้งเตือน และการควบคุมการเปลี่ยนแปลง',
    ['Asset criticality', 'Severity']
  ],
  V280: [
    'Exam adjective indicating logs, evidence, threat intelligence, or controls that directly pertain to the specific system, threat, or compliance scope in question.',
    'คำคุณศัพท์ที่หมายถึงบันทึก หลักฐาน ข่าวกรอง หรือมาตรการที่เกี่ยวข้องโดยตรงกับระบบ ภัยคุกคาม หรือขอบเขตที่โจทย์ถาม',
    'Analysts preserve all relevant authentication and proxy logs linked to the compromised account.',
    'นักวิเคราะห์เก็บรักษาบันทึกยืนยันตัวตนและ Proxy Log ทั้งหมดที่เกี่ยวข้องกับบัญชีที่ถูกบุกรุก',
    'Filter out irrelevant distractions—both in threat feeds and in answer choices that are true statements but unrelated to the prompt.',
    'ตัดตัวเลือกหรือข้อมูลที่ไม่เกี่ยวข้องออก แม้ประโยคจะถูกต้องในตัวเองแต่ไม่ตอบโจทย์ของสถานการณ์'
  ],
  V281: [
    'Exam adjective asking whether a control, evidence set, or sanitization step is adequate by itself to satisfy the stated security requirement.',
    'คำคุณศัพท์ที่ถามว่ามาตรการ หลักฐาน หรือขั้นตอนหนึ่งๆ เพียงพอต่อข้อกำหนดความปลอดภัยที่ระบุไว้แล้วหรือไม่',
    'Ordinary file deletion is not sufficient to sanitize a drive containing confidential data before disposal.',
    'การลบไฟล์ทั่วไปไม่เพียงพอต่อการทำ Sanitization ไดรฟ์ที่เคยเก็บข้อมูลลับก่อนกำจัด',
    'Watch for "sufficient" traps: deleting a file, writing a policy, or receiving telemetry alone is often NOT sufficient without verification or enforcement.',
    'ระวังกับดักคำว่า Sufficient: การลบไฟล์เฉยๆ การมีนโยบายบนกระดาษ หรือการรับ Log อย่างเดียว มักยังไม่เพียงพอหากขาดการบังคับใช้หรือตรวจยืนยัน',
    ['Necessary', 'Appropriate']
  ],
  V282: [
    'Exam adjective indicating a permission, step, control, or condition that is genuinely required to accomplish an authorized task or meet policy.',
    'คำคุณศัพท์ที่หมายถึงสิทธิ์ ขั้นตอน มาตรการ หรือเงื่อนไขที่จำเป็นต้องมีจริงเพื่อทำงานที่ได้รับอนุญาตหรือให้เป็นไปตามนโยบาย',
    'Least privilege grants users only the permissions necessary to perform their job duties.',
    'หลัก Least Privilege มอบเฉพาะสิทธิ์ที่จำเป็นต่อการปฏิบัติหน้าที่เท่านั้น',
    'Necessary aligns with Least Privilege and Data Minimization: include what is required, exclude convenient extras.',
    'Necessary สอดคล้องกับ Least Privilege และ Data Minimization คือให้เท่าที่จำเป็นและตัดส่วนเกินออก',
    ['Sufficient']
  ],
  V284: [
    'Exam superlative qualifier asking you to rank plausible options and pick the single strongest, highest-priority, or highest-impact choice.',
    'คำขยายขั้นสูงสุดในโจทย์สอบที่ให้เปรียบเทียบตัวเลือกที่เป็นไปได้หลายข้อ แล้วเลือกข้อที่ตรงจุด แข็งแรง หรือสำคัญที่สุดเพียงข้อเดียว',
    'Which measure is MOST effective at stopping an attacker from using a stolen password?',
    'มาตรการใดมีประสิทธิผลมากที่สุดในการหยุดผู้โจมตีไม่ให้ใช้รหัสผ่านที่ขโมยมาได้?',
    'When you see MOST, more than one option may be helpful—compare them against the exact goal stated in the stem.',
    'เมื่อเห็นคำว่า MOST อาจมีหลายข้อที่ดูดี ให้เทียบทุกข้อกับเป้าหมายที่โจทย์ถามเพื่อหาข้อที่ตรงและแรงที่สุด',
    ['LEAST', 'BEST']
  ],
  V288: [
    'Exam sequence word indicating a prerequisite step that must be completed prior to another action.',
    'คำบอกลำดับเวลาที่ระบุขั้นตอนเบื้องต้นซึ่งต้องทำเสร็จก่อนจึงจะเริ่มการกระทำถัดไปได้',
    'Testers must obtain written authorization and agreed rules of engagement BEFORE beginning a penetration test.',
    'ผู้ทดสอบต้องได้รับอนุมัติเป็นลายลักษณ์อักษรและตกลงกติกาก่อนเริ่มทดสอบเจาะระบบ',
    'Watch "before" closely: e.g., obtain authorization before testing, capture volatile data before rebooting, test patches before production rollout.',
    'สังเกตคำว่า Before ให้ดี เช่น ขออนุมัติก่อนทดสอบ เก็บ RAM ก่อนรีบูต ทดสอบแพตช์ก่อนลงระบบผลิต',
    ['After', 'During']
  ],
  V289: [
    'Exam sequence word indicating a follow-up step that takes place once a preceding action or phase has finished.',
    'คำบอกลำดับเวลาที่ระบุขั้นตอนติดตามผลซึ่งต้องดำเนินการหลังจากขั้นตอนหรือเหตุการณ์ก่อนหน้าเสร็จสิ้นแล้ว',
    'AFTER installing security patches, administrators verify installation and update documentation.',
    'หลังติดตั้งแพตช์ความปลอดภัยแล้ว ผู้ดูแลตรวจสอบยืนยันการติดตั้งและอัปเดตเอกสาร',
    'Watch "after" to avoid picking an already-completed step; e.g., validate after restoration, lessons learned after incident closure.',
    'สังเกตคำว่า After เพื่อไม่เลือกขั้นตอนที่ทำไปแล้ว เช่น ตรวจยืนยันหลังกู้คืน หรือทบทวนบทเรียนหลังปิดเหตุการณ์',
    ['Before', 'During', 'NEXT']
  ],
  V290: [
    'Exam timing word specifying actions or controls that apply while an event, phase, or operation is actively in progress.',
    'คำบอกช่วงเวลาที่ระบุการกระทำหรือมาตรการที่ต้องใช้ขณะที่เหตุการณ์ ขั้นตอน หรือการปฏิบัติงานกำลังดำเนินอยู่',
    'DURING a tabletop exercise, participants discuss roles and escalation without modifying live systems.',
    'ระหว่างการซ้อมบนโต๊ะ ผู้เข้าร่วมอภิปรายบทบาทและการส่งต่อเหตุโดยไม่แตะระบบใช้งานจริง',
    'Match the action to the exact active phase named after "during" (e.g., containment during spread vs. lessons learned afterward).',
    'เลือกการกระทำที่ตรงกับระยะที่กำลังดำเนินอยู่หลังคำว่า During (เช่น จำกัดวงระหว่างลุกลาม ไม่ใช่ทำบทเรียนหลังเหตุการณ์)',
    ['Before', 'After']
  ],
  V291: [
    'Exam conditional word introducing an exception where a default rule applies in every case except when the stated condition is met.',
    'คำเชื่อมเงื่อนไขที่ระบุข้อยกเว้น โดยกฎปกติจะบังคับใช้ทุกกรณีเว้นแต่เงื่อนไขที่ตามหลังจะเกิดขึ้นจริง',
    'Routine logs are deleted after 90 days UNLESS an active legal hold applies.',
    'บันทึกทั่วไปจะถูกลบหลัง 90 วัน เว้นแต่จะมีคำสั่ง Legal Hold ที่มีผลอยู่',
    'Re-read the clause after "unless" carefully—it frequently flips the standard textbook answer because of a stated exception.',
    'อ่านเงื่อนไขหลังคำว่า Unless ให้ละเอียด เพราะมักเป็นจุดเปลี่ยนคำตอบจากกฎทั่วไป',
    ['Despite', 'Without']
  ],
  V292: [
    'Exam contrast word signaling that a problem, risk, or condition still persists even though another control or fact is present.',
    'คำเชื่อมแสดงความขัดแย้งที่ชี้ว่าปัญหา ความเสี่ยง หรือเงื่อนไขยังคงอยู่แม้ว่าจะมีมาตรการหรือข้อเท็จจริงอีกอย่างอยู่แล้วก็ตาม',
    'Data leaked DESPITE full-disk encryption because the attacker accessed the laptop while the user was logged in.',
    'ข้อมูลยังรั่วไหลแม้จะเปิด Full-Disk Encryption เพราะผู้โจมตีเข้าถึงเครื่องขณะที่ผู้ใช้ล็อกอินค้างไว้',
    'When you see "despite", identify the limitation or residual risk that the existing control did not cover.',
    'เมื่อเห็นคำว่า Despite ให้มองหาข้อจำกัดหรือความเสี่ยงที่เหลืออยู่ซึ่งมาตรการเดิมไม่ได้ครอบคลุม',
    ['Unless', 'Regardless Of']
  ],
  V293: [
    'Exam contrast word indicating a replacement choice or alternative action taken in place of another approach.',
    'คำแสดงทางเลือกทดแทนที่ระบุว่าควรเลือกใช้วิธีหรือมาตรการหนึ่งแทนที่อีกวิธีหนึ่ง',
    'Use parameterized queries INSTEAD of concatenating user input directly into SQL statements.',
    'ใช้ Parameterized Queries แทนการนำอินพุตผู้ใช้มาต่อเป็นคำสั่ง SQL โดยตรง',
    'Pay attention to what is being replaced after "instead of" so you do not pick the discarded or flawed option.',
    'สังเกตสิ่งที่ถูกแทนที่หลังคำว่า Instead of เพื่อไม่เผลอเลือกตัวเลือกที่โจทย์ต้องการให้หลีกเลี่ยง',
    ['Unless', 'Without']
  ],
  V294: [
    'Exam condition word indicating the absence of a requirement, permission, key, or safeguard—often creating a specific risk or constraint.',
    'คำระบุเงื่อนไขที่ชี้ว่าขาดองค์ประกอบสำคัญ เช่น ขาดการอนุมัติ ขาดกุญแจ หรือขาดการรันโปรแกรม ซึ่งเปลี่ยนคำตอบโดยตรง',
    'SAST analyzes application code WITHOUT executing the running program.',
    'SAST วิเคราะห์โค้ดแอปพลิเคชันโดยไม่ต้องรันโปรแกรมจริง',
    'Spot "without" immediately—it often defines the core distinction (e.g., SAST without running, black-box without internal info, unauthorized without approval).',
    'จับคำว่า Without ให้แม่น เพราะมักเป็นจุดแยกแนวคิดสำคัญ เช่น SAST ไม่ต้องรันแอป หรือ Black-box ไม่มีข้อมูลภายใน',
    ['Unless']
  ],
  V295: [
    'Exam framing phrase instructing you to apply the exact policy, standard, law, or model named in the stem.',
    'วลีในโจทย์สอบที่สั่งให้ยึดตามนโยบาย มาตรฐาน กฎหมาย หรือกรอบแนวคิดที่โจทย์ระบุไว้เป็นเกณฑ์ตัดสินคำตอบ',
    'ACCORDING TO NIST SP 800-88, which sanitization category resists advanced laboratory recovery while allowing media reuse?',
    'ตามมาตรฐาน NIST SP 800-88 ระดับ Sanitization ใดที่ต้านการกู้คืนขั้นสูงและยังอาจใช้สื่อซ้ำได้?',
    'Follow the specific policy or framework cited after "according to" rather than substituting another organization\'s rules.',
    'ยึดเกณฑ์ของนโยบายหรือมาตรฐานที่ตามหลังคำว่า According to โดยตรง ไม่เอาเกณฑ์อื่นมาแทน',
    ['Based on']
  ],
  V296: [
    'Exam framing phrase instructing you to anchor your decision strictly on the data, logs, risk matrix, or scenario facts provided.',
    'วลีในโจทย์สอบที่ให้ตัดสินใจโดยอ้างอิงจากข้อมูล บันทึก เมทริกซ์ความเสี่ยง หรือข้อเท็จจริงที่โจทย์ให้มาเท่านั้น',
    'BASED ON the triage matrix provided, which alert should the SOC investigate first?',
    'โดยอ้างอิงจากตารางคัดกรองที่ให้มา ทีม SOC ควรตรวจสอบแจ้งเตือนใดก่อน?',
    'Check every concrete number, label, or constraint in the prompt—do not contradict the supplied scenario data.',
    'ตรวจตัวเลข ป้าย และเงื่อนไขทุกจุดที่โจทย์ให้มา อย่าเลือกคำตอบที่ขัดกับข้อมูลตั้งต้นในโจทย์',
    ['According to']
  ],
  V298: [
    'Standard multiple-choice stem phrase introducing the four candidate answers from which you must select the single best match to the prompt\'s criteria.',
    'วลีมาตรฐานนำหน้าตัวเลือกในข้อสอบปรนัย ("ข้อใดต่อไปนี้...") ที่ให้คัดเลือกคำตอบที่ตรงเกณฑ์ของโจทย์ที่สุดจากตัวเลือกที่ให้',
    'WHICH OF THE FOLLOWING best distinguishes a tabletop exercise from a functional exercise?',
    'ข้อใดต่อไปนี้แยกความแตกต่างระหว่าง Tabletop Exercise กับ Functional Exercise ได้ดีที่สุด?',
    'Never skim past qualifiers immediately following "which of the following" (such as BEST, FIRST, NOT, EXCEPT, or LEAST).',
    'อย่าอ่านข้ามคำขยายที่ตามหลัง Which of the following เช่น BEST, FIRST, NOT, EXCEPT หรือ LEAST เพราะเป็นตัวกำหนดเกณฑ์เลือกคำตอบ'
  ],
  V300: [
    'An inverted probability qualifier asking you to pick the option with the lowest likelihood of occurring or being the cause/outcome.',
    'คำขยายเชิงกลับขั้วด้านความน่าจะเป็นที่ให้เลือกตัวเลือกที่มีโอกาสเกิดขึ้นหรือเป็นสาเหตุ/ผลลัพธ์น้อยที่สุด',
    'Which attack is LEAST LIKELY to be mitigated by network firewall rules alone?',
    'การโจมตีใดมีแนวโน้มน้อยที่สุดที่จะถูกลดความเสี่ยงด้วยกฎไฟร์วอลล์เครือข่ายเพียงอย่างเดียว?',
    'Slow down on LEAST LIKELY: three choices will be probable or strongly related, and the correct answer is the outlier with the lowest probability.',
    'ชะลออ่านคำว่า LEAST LIKELY ให้ชัด: 3 ตัวเลือกมักมีโอกาสเกิดสูง ส่วนคำตอบที่ถูกคือข้อที่มีความเป็นไปได้ต่ำที่สุด',
    ['MOST LIKELY', 'LEAST']
  ]
};
