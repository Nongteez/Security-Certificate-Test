# Domain 1 source coverage

## Final audit

All 24 topics across Objectives 1.1–1.5 are ready for human acceptance. The table records the current source coverage and the sections below retain the objective-level implementation history. [Final audit and Chrome evidence](domain-1-final-audit.md) · [Independent review](domain-1-final-independent-review.md)

## Objective 1.3 production revision

The five governance topics are implemented in Reading Note (Edit). The source mapping records the governance roles, regulatory scope, frameworks, four document types, integrated GRC and the limits of compliance evidence. The transcript and the Original Reading Note differ on the status of procedures. The revision applies mandatory status to approved procedures within the assigned work scope, as requested. [Coverage and Chrome evidence](objective-1-3-transformation.md)

## Objective 1.2 production revision

The five risk-management topics have completed production authoring and independent review. See the [source-to-output mapping and Chrome captures](objective-1-2-transformation.md) and the [review findings](objective-1-2-independent-review.md). The new evidence applies to the five Objective 1.2 rows below. The owner acceptance decision is pending.

Source line ranges refer to content/isc2-cc-2026/reading/domain-1.md. Academic inputs: ISC2 Update 2026/Domain 1/D1 sum.md, Domain 1.md, the published notes, topic metadata, scenario exports and prior Domain 1 final audit. The published notes and existing semantics are the Edit baseline.

Coverage is tracked at topic level. All eight existing review scenarios remain together in the final topic.

| Source lines | Topic | Edit destination | Status | Coverage |
|---|---|---|---|---|
| 9–45 | 1.1.1 Core Security Concepts & Assets | `topic-1-1-core-concepts` | Ready for human acceptance | InfoSec, Asset, Threat, Threat Actor, Vulnerability, Exploit, Impact, Risk, Control. ฐานข้อมูลลูกค้าเชื่อมภัย ช่องโหว่ ผลกระทบ และมาตรการ ภัยธรรมชาติไม่จำเป็นต้องมีผู้โจมตี |
| 46–178 | 1.1.2 The CIA Triad | `topic-1-1-cia-triad` | Ready for human acceptance | Confidentiality, Integrity, Availability และกรณี EHR. ผังสามเป้าหมายเท่าเทียมและ Load Balancer แยก Active/Standby ส่วน MFA ลดความเสี่ยงจากการสวมรอย |
| 179–205 | 1.1.3 Identification & Authentication (AAA) | `topic-1-1-identification-authentication` | Ready for human acceptance | การกล่าวอ้างตัวตน การพิสูจน์ การกำหนดสิทธิ์และการบันทึก. ผังแสดงการบันทึกตลอดกระบวนการ ขยาย ACL/RBAC ที่จุดใช้ครั้งแรก |
| 206–269 | 1.1.4 Multi-Factor Authentication (MFA) | `topic-1-1-mfa` | Ready for human acceptance | Knowledge, Possession, Inherence, บริบท และตัวอย่างอุปกรณ์. ตัวอย่าง Password/PIN ตรวจความเข้าใจว่าเป็นปัจจัยชนิดเดียวกัน รักษาภาพและเครดิตเดิม |
| 270–324 | 1.1.5 Authorization & Accounting | `topic-1-1-authorization-accounting` | Ready for human acceptance | นโยบาย สิทธิ์ บทบาท สองคำขอ และหลักฐาน. Alice/Bob มีผลแยกกัน แยกผล HTTP จาก Audit Log และระบุว่าเป็นตัวอย่างบางส่วน |
| 325–490 | 1.1.6 Non-repudiation, Privacy & Data Protection | `topic-1-1-privacy-data-protection` | Ready for human acceptance | Non-repudiation, Privacy, บทบาทข้อมูล และ Masking. แยกความลับจากความเป็นส่วนตัว เก็บบริบทข้อยกเว้น การเก็บรักษา และกรณี Call Center |
| 491–559 | 1.1.7 Zero Trust & Defense in Depth | `topic-1-1-zero-trust-defense-in-depth` | Ready for human acceptance | การตัดสินตามบริบท ประเมินต่อเนื่อง และการป้องกันหลายชั้น. แยกนโยบายอนุญาต/ปฏิเสธออกจากแนวทางหลายชั้น รักษาตารางมาตรการ |
| 560–588 | 1.2.1 Risk Definition & Core Components | `topic-1-2-risk-components` | Ready for human acceptance | Likelihood, Impact และเมทริกซ์ตัวอย่าง. ตรวจผลทั้ง 25 ช่อง มีระดับกำกับด้วยตัวอักษร และเกณฑ์แบ่งระดับเป็นสมมติฐาน |
| 589–706 | 1.2.2 Quantitative Risk Analysis & Formulas | `topic-1-2-quantitative-risk` | Ready for human acceptance | AV, EF, SLE, ARO, ALE, ค่าใช้จ่ายและประโยชน์สุทธิ. ตรวจหน่วย สูตร ผลลัพธ์ติดลบ กรณีสำรอง Snapshot และสัดส่วนกราฟ |
| 707–732 | 1.2.3 Risk Management Lifecycle | `topic-1-2-risk-lifecycle` | Ready for human acceptance | Identify, Assess, Treat, Monitor และรายงาน. ผังวนกลับจากติดตามผล ส่วนการสื่อสารเกิดตลอดรอบ |
| 733–776 | 1.2.4 Risk Treatment: The 4 Responses | `topic-1-2-risk-treatment` | Ready for human acceptance | Avoid, Mitigate, Transfer/Share, Accept. แยกสัญญาที่จัดสรรภาระจริงกับการลดความเสี่ยง การรับความเสี่ยงมีการอนุมัติ |
| 777–830 | 1.2.5 Inherent Risk, Residual Risk, Risk Appetite & Tolerance | `topic-1-2-inherent-residual-risk` | Ready for human acceptance | Inherent/Residual Risk, Appetite และ Tolerance. แก้ฐานเทียบรหัสผ่าน/MFA และคงตัวอย่างเกณฑ์บริการ การเลือกวิธีจัดการและการทบทวน |
| 831–842 | 1.3.1 Security Governance Fundamentals | `topic-1-3-governance-fundamentals` | Ready for human acceptance | Direction, Oversight, Accountability และกฎ Firewall. ผังบทบาทแยกทิศทางลงกับรายงานผลขึ้น ตารางกฎแสดงเงื่อนไขที่มีผลต่อการตัดสิน |
| 843–873 | 1.3.2 Laws and Regulations | `topic-1-3-laws-regulations` | Ready for human acceptance | GDPR, HIPAA, PCI DSS และเงื่อนไขการใช้. แยกกฎหมาย ระเบียบ และมาตรฐานตามสัญญา แบบเปิดคำอธิบายรักษาข้อเท็จจริงที่ต้องถามเพิ่ม |
| 874–896 | 1.3.3 Security Frameworks | `topic-1-3-security-frameworks` | Ready for human acceptance | NIST CSF, ISO/IEC 27001 และ CIS Controls. ผังแยกหกหน้าที่ออกจากวงจรระบบจัดการ และเทียบผลที่ทีมใช้ต่อของแต่ละแนวทาง |
| 897–936 | 1.3.4 Security Document Hierarchy | `topic-1-3-document-hierarchy` | Ready for human acceptance | Policy, Standard, Procedure, Guideline. เทียบข้อบังคับกับข้อแนะนำ ขั้นตอน Password Reset มีการลงมือก่อนบันทึกผล |
| 937–974 | 1.3.5 Governance, Risk, and Compliance (GRC) | `topic-1-3-grc` | Ready for human acceptance | Governance, Risk Management, Compliance. ผังเชื่อมหน้าที่กับเป้าหมายธุรกิจ การผ่านข้อประเมินยังต้องติดตามความเสี่ยงที่เหลือ |
| 975–1003 | 1.4.1 Security Control Categories | `topic-1-4-control-categories` | Ready for human acceptance | Technical, Administrative, Physical และงาน Managerial/Operational. ผังแยกหมวดทางการจากการแจกแจงในบทเรียน คงภาพประตู จุดควบคุมสถานที่ และเครดิต |
| 1004–1075 | 1.4.2 Security Control Types / Functions | `topic-1-4-control-types` | Ready for human acceptance | หน้าที่ควบคุม 7 แบบและเงื่อนไขทดแทน. ผังหน้าที่ไม่เรียงเป็นเหตุการณ์ Passive IDS รับสำเนา สิทธิ์ผ่าน VPN กับการส่ง Log แยกเส้นทาง |
| 1076–1116 | 1.4.3 Contextual & Overlapping Controls | `topic-1-4-overlapping-controls` | Ready for human acceptance | หมวด/หน้าที่แยกมิติ CCTV, ACL, Firewall และ IDS. เมทริกซ์และหลักฐานสมมติแยกการปฏิเสธจากการตรวจพบ คงการจำแนกปลายเปิดและแบบฝึกหกข้อ |
| 1122–1135 | 1.5.1 Professional Code of Conduct & Authority Boundaries | `topic-1-5-code-of-conduct` | Ready for human acceptance | Integrity, Trustworthiness, Accountability และขอบเขตอำนาจ. บัญชีเปิดข้อมูลได้ทางเทคนิค แต่ใบงานของผู้ดูแลอนุมัติเฉพาะการบำรุงรักษา |
| 1136–1185 | 1.5.2 Due Care vs. Due Diligence | `topic-1-5-due-care-due-diligence` | Ready for human acceptance | DO / CHECK, ขั้นตอน และขอบเขตหลักฐาน. บันทึกสแกนและยืนยันผลเป็นตัวอย่างสมมติ ผลไม่พบระบุเฉพาะข้อค้นพบเดิมในขอบเขตที่ตรวจ |
| 1186–1341 | 1.5.3 ISC2 Code of Ethics (The 4 Canons) | `topic-1-5-isc2-ethics` | Ready for human acceptance | Preamble, Four Canons, SAPP และขอบเขตหน้าที่. ถ้อยคำตรงกับ Code กรณีสมชาย มินตรา และน้ำประปาใช้ข้อเท็จจริงร่วมกับหน้าที่ ไม่ตัดสินจากลำดับเลข |
| 1342–1644 | 1.5.4 Concept Distinctions, Scenarios & Quick Review | `topic-1-5-distinctions-scenarios` | Ready for human acceptance | 12 คู่คำ, 8 ข้อ, 23 คำใบ้. ทบทวนทีละข้อจากความเข้าใจ คะแนนคำตอบแรก กรองคำใบ้สองภาษา และคงอยู่ใน Objective 1.5 |

## Objective 1.1 transformation, current review cycle

The seven Objective 1.1 topics now form one completed production reading view. The original academic files remain read-only. Detailed source obligations, explanation choices and visual destinations are mapped in `objective-1-1-transformation.md`. Independent findings and resolutions are recorded in `objective-1-1-independent-review.md`. Human acceptance remains pending.

Each topic received its own four-state Chrome pass before moving to the next. The final production sweep covered 56 topic/theme/sidebar/width combinations. Screenshots before and after, focused SVG and raw evidence images are in `artifacts/reading-edit/objective-1-1/`. Direct topic links, heading and raw evidence rendering, narrow text size >=12px, zero page overflow and SVG outer bounds were checked. Manual focused image inspection caught and corrected inner engine-label overlap, Privacy connector overlap and inconsistent server connector endpoints.

Raw audit and HTTP/JSON fences are identical to the starting snapshot. All topic anchors remain in order. Licensed photographs and attributions remain. Content from Objective 1.2 onward was compared byte-for-byte against the starting snapshot. Additional transcript examples NDA, the bank single-zero change, checksum/email evidence, planned maintenance, Cloud Replica/DR site and Accounting event families were retained in concise prose. The original unconditional malware/PCI, crypto and prevention claims were qualified in their lesson context.

## Objective 1.4 — Cybersecurity Controls

Academic inputs for this revision are the Original Reading Notes, `D1 sum.md` §§35–45, `Domain 1.md` §§6–6.3, and the current ISC2 CC outline. See the [transformation and Chrome evidence](objective-1-4-transformation.md).

| Source | Unique instructional material retained | Edit destination |
|---|---|---|
| D1 sum §35 and Domain 1 §6 | Security control purpose; mechanism/category and contextual function as separate dimensions; firewall prevention and detection | Objective introduction |
| D1 sum §36, Domain 1 §6.1 and original 975–1003 | Technical/Logical with hardware, software, configurations, encryption, credentials, firewall, ACL, router, IDS/IPS, and endpoint safeguards. Official Administrative category, course distinction between Managerial and Operational, and Physical. | Definitions and hierarchy in 1.4.1; compact technical usage table; technical IDS explicitly explained in 1.4.2 and the matrix |
| D1 sum §36 and original 975–1003 | Governance, planning, assessment, risk, vendor, hiring, background checks, data classification, separation of duties; backup/restore, awareness, change/configuration, media protection and destruction | Administrative prose and backup case in 1.4.1 |
| D1 sum §36 and original 975–1003 | Facilities and asset protection; gates, door locks, fences, guards, lights, cameras, motion detectors, mantraps and alarms; laptop locks; original turnstile image and qualified anti-tailgating, sensor, and alarm functions | 1.4.1 facility plan and photo with Fabtron and CC BY-SA attribution |
| D1 sum §§37–40 and 45, Domain 1 §6.2, and original 1004–1075 | Deterrent with visible signs, guards/cameras, guard station and lighting. Preventive with blocking, authentication, MFA, locks, encryption, least privilege and vestibule. Detective with IDS, audit/security logs, motion detectors, monitoring and honeytokens. | 1.4.2 taxonomy, definitions, keyword lines, sign, firewall and passive IDS diagrams, and synthetic IDS evidence |
| D1 sum §§41–43 and 45, Domain 1 §6.2, and original 1004–1075 | Corrective with malware removal, patch/configuration repair, incident response, backup restoration; Compensating with legacy MFA, restricted VPN, enhanced monitoring, technical or cost constraints under reviewed exception; Directive with policy, standards, procedure, guidelines, instruction and exit signage; Recovery with restore, DR plan and alternate site. Sequence caveat and mnemonic “กลัว กัน เจอ แก้”. | 1.4.2 remediation, VPN/log separation, policy versus enforcement, restoration workflow, comparison and memory aid |
| D1 sum §§44–45, Domain 1 §§6.2–6.3, and original 1076–1116 | CCTV, Firewall and guard overlap, keycard/fence and login banner, question about visible and monitored CCTV, event timing as context, and three-step examination method | 1.4.3 CCTV relationship, matrix, examples, original reveal, six original English-language exercises with Thai feedback, and the reasoning steps |
| Domain 1 instructor transcript 00:58:31–01:06:32 | Complementary layers, guard dogs, job rotation and mandatory vacation, violation reports, supervision and task procedures, forensic analysis and disciplinary action, verbal instructions and contracts, ACL enforcement versus logged permission | 1.4.1 backup/Defense in Depth and physical controls; 1.4.2 contextual examples in each function; 1.4.3 ACL example. Testing and forensic analysis are explained through how their findings support prevention or remediation. |

## Objective 1.5 — Professional and ethical conduct

See the [transformation and browser evidence](objective-1-5-transformation.md) and [independent review](objective-1-5-independent-review.md). Academic inputs include the Original Reading Note Objective 1.5, Domain 1 §§7.3, 8 and 9, D1 sum §§46–51 and its short review, and the instructor transcript 01:06:33–01:11:04. ISC2's official Code of Ethics, Candidate Policies, Exam Agreement, Exam NDA and certification application material resolve scope and wording.

| Source material | Academic coverage and lesson destination |
|---|---|
| Original 1.5.1; D1 sum §46; transcript professional conduct | 1.5.1 professional integrity, trustworthiness, accountability, respect, confidentiality, protecting information and applicable rules. The HR server example retains technical access, salary and medical files, lack of a legitimate purpose, and conditionally approved maintenance. English transfer check adds an informal request. |
| Original 1.5.2; D1 sum §§47–49; Domain 1 §7.3; transcript reasonable professional action | 1.5.2 retains all four implementation examples and all four assessment examples, emerging-threat and control reviews, scan/patch/rescan cycle and verb clusters. A synthetic nine-line record illustrates approved remediation, limited rescan evidence and change risks. Reasonable-person and gross-negligence discussion is qualified by authority, facts and applicable rules. |
| Original 1.5.3 Preamble, Canons and mnemonic; D1 sum §§50–51; Domain 1 §8; ISC2 | 1.5.3 includes both Preamble sentences, observable ethical conduct, four exact official Canons, disciplinary scope, and S-A-P-P. Coverage includes public welfare and infrastructure, all five Canon 2 obligations and dishonest audit reporting, competence and confidentiality/NDA for principals, CPE and mentorship, exam integrity, certification status and professional fairness. Official judgment guidance supersedes the transcript's suggestion of an automatic order. |
| Original 1.5.3 examples and guide | 1.5.3 preserves the hospital/power, gift, audit, ICS, prior employer, exam NDA, mentoring, and coordinated disclosure examples and their associated Canons. Preserves Somchai's three vendors and family shareholding and Mintra's authorized discovery and OT/ICS scope. The water-supply concern, share price, preservation, escalation and applicable law appear together, with an added decision exercise. |
| Original 1.5.3 exam traps | Principles and glossary distinguish legitimate principals, legality versus ethics, conflict, disclosure, recusal, scope of competence, internal escalation, coordinated external disclosure and public leaks. |
| Original 1.5.4 comparisons | All 12 are in the comparison library: Threat/Vulnerability, Risk/Impact, Authentication/Authorization, Confidentiality/Privacy, Integrity/Availability, Hashing/Encryption, Preventive/Detective, Corrective/Recovery, Transfer/Mitigation, Policy/Procedure, Care/Diligence, Zero Trust/Defense in Depth. Related functions and complementary architectures may coexist. |
| Original 1.5.4 integrated exercises and keywords | All 8 original scenario answers and facts, including THB 50 million, THB 1 million, THB 50,000 ALE and 24-hour recording. All 23 mappings in groups of 8/6/4/3/2. The SLA clue applies when a contract actually allocates the relevant burden. Remains part of Objective 1.5. |

### Domain 1 knowledge-review interaction refinement

The eight scenarios remain in Topic 1.5.4. A one-question-at-a-time practice component now locks each first answer, gives Thai feedback, tracks attempts in the current reader session, and supports missed-answer review and reset. The 23 keyword mappings retain their five categories and add Thai search terms. The same component is used for MFA (1.1.4), document classification (1.3.4), control practice (1.4.3), and the two ethical decisions (1.5.1 and 1.5.3). The ALE calculation, governance scope prompts, and open-ended control cases retain their existing presentation. See [interaction inventory, key mapping and evidence](domain-1-quiz-refinement.md) and the [independent review](domain-1-quiz-independent-review.md).
