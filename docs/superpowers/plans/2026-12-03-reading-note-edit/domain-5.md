# Domain 5: Security Operations Implementation Plan

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. ผู้ใช้เป็นผู้จัดผู้ทำงาน; ไม่ spawn agent จากใบงานนี้. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** จัด operations ที่มีศัพท์และรายละเอียดมากเป็นเหตุการณ์ หลักฐาน การตัดสินใจ และผล; แยก crypto/Log/IR/asset/testing ให้มีจังหวะพักและรูปแบบที่เหมาะกับแต่ละเรื่อง

**Architecture:** แก้เฉพาะ Markdown Edit ของ Domain 5 ด้วย markup/CSS contract ส่วนกลาง ใช้ข้อมูลเดิมและ anchors เดิม. รอ foundation และ pilot ก่อนเริ่ม rollout.

**Tech Stack:** Markdown, semantic HTML/CSS, SVG ตามจำเป็น และ parser เดิม ไม่เพิ่ม dependency.

**Authoring Standard (Read First):** [Master Authoring Guide](../../../plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md) · Skills: `$educational-visual-explainer` & `$educational-content-reviewer` (`.agents/skills/`) · [Golden Reference Library](../../../plans/isc2-cc-2026/reading-edit/golden-reference-library.md) · [Design](../../specs/2026-12-03-reading-note-edit-design.md) · [124-Topic Tracker](../../../plans/isc2-cc-2026/reading-edit/implementation-tracker.md).

## Global Constraints & Domain Baseline

- **Baseline Status:** `Not started` (`reading-edit/domain-5.md` is an exact untouched copy of `reading/domain-5.md`, 33 topics + 1 review; `5.1.7` & `5.2.1` were tested in isolated authoring lab only). Wait for explicit owner rollout approval before starting Batch 1.
- **Golden Examples for Domain 5:** #8 Security Log Interpretation (`Demo 04` & `logging-monitoring-after.png`), #9 Technical Artifacts (`Demo 05A/B` & `artifact-formats-after.png`), #11 Plain Prose (`Demo 02` Hashing vs. Encryption vs. Masking, `hashing-integrity-detail.png`). *(All `Pending Human Approval`.)*
- **Typography & Adaptive Freedom:** Application layout stays `768px` centered, body `16px / 1.8`, Sidebar/Top Bar untouched. Log frames, crypto comparisons, IR/patch/change workflows, and SVG proportions follow Adaptive Visual Design Freedom verified in Chrome.
- **Editorial Freedom & Academic Preservation:** Preserve all unique academic meaning, inline qualifications, authentic raw log/crypto/workflow integrity, and navigation IDs — not literal source wording. Original sources (`ISC2 Update 2026/Domain 5/`, `content/isc2-cc-2026/reading/domain-5.md`) stay strictly read-only. Any supplemental example must be explicitly labeled `Synthetic` (`RFC 5737`/`RFC 2606`).

## Review Focus

- hash/encryption/signature และ key roles ไม่ถูกรวมเป็นภาพกุญแจที่สื่อผิด
- Log summary เทียบกลับ raw log เดิมได้ทุก field; SIEM correlation ไม่ถูกวาดว่าเป็นข้อพิสูจน์อัตโนมัติ
- IR 6 phase, patch 5 ขั้น และ change 7 ขั้น คงตาม source แม้จัดภาพเป็นช่วงใหม่
- evidence/chain of custody มีเวลา ผู้เกี่ยวข้อง และเหตุผลครบ; scope/authorization ใน testing คงอยู่
- ภาษาไทยและศัพท์อังกฤษยาวต้องไม่ล้นเมื่อ pane แคบ/zoom 200%; เนื้อหาเดิมทุกข้อและทุกสถานการณ์ต้องมี coverage mapping.

## Files และ ownership

- Read-only: `ISC2 Update 2026/Domain 5/`, `content/isc2-cc-2026/reading/domain-5.md`, `domain-5.js` และ `domain-5-scenarios.js` ถ้ามี.
- Modify หลังส่วนกลางสร้างสำเนา: `content/isc2-cc-2026/reading-edit/domain-5.md`.
- Create: `docs/plans/isc2-cc-2026/reading-edit/domain-5-coverage.md`.
- QA output: `artifacts/reading-edit/domain-5/`.
- ไม่แก้ CSS/loader/screen/parser/manifest หรือ Markdown ของ Domain อื่น. ต้องการ pattern เพิ่มให้ส่งข้อเสนอผู้ดูแลส่วนกลาง.

## Interfaces

Consumes: markup contract ใน master และ original metadata. Produces: Markdown ที่ `loadDomainReadingEdit(5)` อ่านได้ด้วย parser เดิม มี objective/topic/review IDs เดิมครบ และ coverage report. ไม่สร้าง JS metadata ใหม่.

## แผนจัดเนื้อหาทุกหัวข้อ (33 หัวข้อ)

รักษาสาระ ตัวเลข ลำดับขั้น เงื่อนไข ข้อยกเว้น และสถานการณ์เดิมทุกข้ออย่างครบถ้วน (สามารถเรียบเรียงภาษา ย่อป้ายกำกับภาพ และปรับรูปแบบการนำเสนอได้อย่างอิสระตาม `MASTER-AUTHORING-GUIDE.md`; หากเสริมตัวอย่างประกอบให้ติดป้าย `Synthetic` ชัดเจน). บรรทัดในตารางเป็นแนวทางหลัก ไม่ใช่รายการข้อมูลทั้งหมดที่จะเหลือหลังแก้.

| หัวข้อและ anchor ที่ต้องรักษา | วิธีอธิบายและรูปแบบที่เสนอ |
|---|---|
| 5.1.1 Data Handling, Governance & Classification<br>`topic-5-1-data-handling-classification` | แยก classification/owner/handling เป็นลำดับคำอธิบาย ใช้ข้อมูลเดิมจัดชั้นพร้อมเหตุผล; แสดงสิ่งที่เปลี่ยนในวิธีดูแล ไม่ทำเป็นแค่ป้ายสี |
| 5.1.2 Data Labeling & Metadata Tagging<br>`topic-5-1-data-labeling-tagging` | แสดงเอกสารหรือ record เดิมก่อน–หลังติด label/tag แล้วชี้ว่าฟิลด์ใดมีความหมาย; แยกการจัดประเภทจาก metadata labeling |
| 5.1.3 Data Masking & Obfuscation<br>`topic-5-1-data-masking-obfuscation` | ใช้ masking ก่อน–หลังจากข้อมูลจำลองเดิม อธิบายสิ่งที่ยังคงใช้ได้และข้อจำกัด; เทียบเทคนิค obfuscation ตามที่ source ระบุ |
| 5.1.4 Data Sanitization & NIST SP 800-88<br>`topic-5-1-data-sanitization-destruction` | จัดวิธี sanitization ตามชนิดสื่อ/เป้าหมายจาก source รวม NIST SP 800-88 ตามฉบับเดิม; แสดงวิธีเลือกโดยไม่แปลงเป็นคำสั่งทำลายข้อมูลจริง |
| 5.1.5 Data States & Protection Controls<br>`topic-5-1-data-states-controls` | แสดง At Rest/In Transit/In Use เป็นสามสถานะพร้อมตัวอย่างและ control เดิม; ลูกศรใช้เฉพาะเหตุการณ์เคลื่อนข้อมูล ไม่ทำให้ทุก control ใช้แทนกัน |
| 5.1.6 Cryptography Foundations: Symmetric vs. Asymmetric<br>`topic-5-1-cryptography-symmetric-asymmetric` | อธิบาย symmetric/asymmetric แยก key roles ด้วยตัวอย่างเดิม; ภาพ encrypt/decrypt เล็กและคู่เทียบด้านการใช้งาน ไม่ใช้รูปกุญแจแทนเหตุผล |
| 5.1.7 Hashing, Integrity & Digital Signatures<br>`topic-5-1-hashing-digital-signatures` | แยก hashing/signing/verification เป็นคำถามและผลคนละอย่าง; แสดงเหตุการณ์แก้ไขข้อมูลเดิมพร้อมผลตรวจ โดยคงข้อจำกัด ไม่อธิบาย hash ว่าเข้ารหัสถอดกลับได้ |
| 5.1.8 Hardware Security: TPM vs. HSM<br>`topic-5-1-tpm-vs-hsm` | เทียบ TPM/HSM ตามตำแหน่ง บทบาท และตัวอย่างเดิม; ภาพอุปกรณ์เล็กประกอบ ไม่สร้างรายละเอียด hardware ใหม่ |
| 5.2.1 Logging, Telemetry & Audit Trails<br>`topic-5-2-logging-telemetry-audit` | เริ่มจากเหตุการณ์ที่ต้องตรวจย้อนหลัง แยกฟิลด์ log เป็น summary/table ที่อ่านง่าย; raw log เดิมอยู่ส่วนเฉพาะและคง timestamps/user/action/result |
| 5.2.2 Security Monitoring, SIEM & Telemetry Correlation<br>`topic-5-2-monitoring-siem-correlation` | แสดงหลาย event เดิมตามเวลา แล้วอธิบายว่าการ correlate ทำให้เห็นอะไร; แยก SIEM detection จากข้อสรุปที่ยังต้องตรวจ |
| 5.2.3 Endpoint Detection & Response (EDR) and Antivirus<br>`topic-5-2-edr-antivirus` | เทียบ Antivirus/EDR ด้วยข้อมูลที่เห็นและการตอบสนองใน scenario เดิม; timeline เหตุการณ์ย่อและคำอธิบาย ไม่อ้างความสามารถผลิตภัณฑ์ใหม่ |
| 5.2.4 Data Loss Prevention (DLP) Across Environments<br>`topic-5-2-dlp-controls` | แบ่ง DLP ตามจุดควบคุมและ data states จาก source; ใช้ข้อมูลเดียวกันในสถานการณ์เดิมเทียบ allow/block/alert ที่ระบุไว้ |
| 5.2.5 Network Monitoring & Protocol Traps<br>`topic-5-2-snmp-traps-network-monitoring` | แสดงต้นทาง event/trap กับปลายทาง monitoring ในผังเล็ก พร้อมตัวอย่างข้อความเดิม; แยก trap กับ polling เท่าที่ source มี |
| 5.2.6 Alert Triage & Risk Matrix Prioritization<br>`topic-5-2-alert-triage-prioritization` | อธิบาย severity/likelihood/impact/context ตามเดิมก่อน matrix; ใช้ alert เดิมให้เห็นเหตุผลในการจัดลำดับ ไม่เพิ่มคะแนนประเมิน |
| 5.2.7 Threat Actors & Motivations<br>`topic-5-2-threat-actors-motivations` | จัด actor เป็นกลุ่มตามแรงจูงใจ/ทรัพยากร/เป้าหมายใน source; แยกเหตุการณ์จาก stereotype และไม่ให้ภาพบุคคลแทนข้อมูลทั้งหมด |
| 5.2.8 Cyber Threat Intelligence (CTI) & Indicators of Compromise<br>`topic-5-2-cti-iocs-pyramid` | แยก CTI/IOC และระดับ indicator ก่อนภาพ pyramid กระชับ; ยกหลักฐานเดิมพร้อมอธิบายข้อจำกัด ไม่สื่อว่า indicator อย่างเดียวพิสูจน์ incident |
| 5.2.9 MITRE ATT&CK Framework: Tactics, Techniques & Procedures<br>`topic-5-2-mitre-attack-framework` | ใช้เหตุการณ์เดียวใน source แยก Tactic/Technique/Procedure เป็นสามระดับ; table/ผังสั้นและคำอธิบาย ไม่สร้าง ATT&CK identifier ใหม่ |
| 5.3.1 Incident Response Goals, Terminology & Event vs. Incident<br>`topic-5-3-ir-goals-terminology` | เริ่มจาก Event/Alert/Incident ตามเงื่อนไขเดิม ใช้เหตุการณ์เปรียบเทียบผลการตัดสิน; แยกเป้าหมาย IR และความหมายศัพท์ |
| 5.3.2 Incident Response Plan (IRP) & Roles<br>`topic-5-3-irp-roles-csirt` | จัดบทบาท CSIRT/ผู้เกี่ยวข้องและการประสานงานเป็นแถวหน้าที่; อธิบาย escalation ตาม source โดยไม่ทำผังองค์กรเกินจำเป็น |
| 5.3.3 The 6-Phase Incident Response Lifecycle<br>`topic-5-3-irp-lifecycle-phases` | แสดงหก phase ตามวงจรใน source เป็นช่วงอ่านแนวตั้งพร้อมกิจกรรม/ผลลัพธ์; ชี้การย้อนกลับที่ระบุ ไม่เปลี่ยนไปใช้วงจรมาตรฐานอีกฉบับ |
| 5.3.4 Evidence Handling, Chain of Custody & Forensic Readiness<br>`topic-5-3-evidence-handling-chain-of-custody` | แสดง evidence record และการส่งมอบเป็น timeline มีผู้ถือหลักฐาน/เวลา/การกระทำจาก source; แยกข้อควรระวังด้านความสมบูรณ์และ chain of custody |
| 5.3.5 Incident Response Exercises: Tabletop vs. Technical Simulation<br>`topic-5-3-ir-exercises-tabletop-simulation` | เทียบ tabletop/technical simulation ด้วยสิ่งที่ทำ คนที่เกี่ยวข้อง และผลจากตัวอย่างเดิม; ไม่ทำให้การฝึกดูเป็น incident จริง |
| 5.4.1 Asset Lifecycle Management (ALM)<br>`topic-5-4-asset-lifecycle-management` | จัด lifecycle ของ asset เป็นขั้นอ่านง่าย พร้อม record ตัวอย่างเดิมแต่ละช่วง; เก็บการระบุเจ้าของ/ติดตาม/ยกเลิกตาม source |
| 5.4.2 End of Life (EOL) / End of Support (EOS) Risks & Compensating Controls<br>`topic-5-4-eol-eos-compensating-controls` | เทียบ EOL/EOS และแสดงผลต่อความเสี่ยงจากกรณีเดิม; แยกทางเลือกเปลี่ยนระบบกับ compensating controls และข้อจำกัด |
| 5.4.3 Configuration Management, Baselines & Drift<br>`topic-5-4-configuration-management-baselines` | ใช้ baseline เดิมเทียบ current configuration ให้เห็น drift ราย field; อธิบายการตรวจ/แก้/บันทึกโดยไม่ใส่ config ใหม่ |
| 5.4.4 The 5-Step Patch Management Process<br>`topic-5-4-patch-management-process` | จัดห้าขั้น patch management เป็นแนวตั้ง พร้อมเหตุผล ทดสอบ และการยืนยันตาม source; เก็บข้อจำกัดการหยุดบริการ/rollback ที่มีอยู่ |
| 5.4.5 The 7-Step Change Management Process & CAB<br>`topic-5-4-change-management-process` | จัดเจ็ดขั้น change management เป็นช่วงก่อนอนุมัติ/ดำเนินการ/ตรวจผล โดยรักษาลำดับจริง; แยก CAB/approval/rollback และข้อมูลเดิมให้ครบ |
| 5.5.1 Security Assessment Strategies & Teaming: Blue, Red & Purple<br>`topic-5-5-security-teaming` | จัด Blue/Red/Purple เป็นบทบาท เป้าหมาย และความร่วมมือตาม source; ไม่สื่อเป็นฝ่ายเรียงระดับเก่งหรือเป็นสามขั้นบังคับ |
| 5.5.2 Vulnerability Assessment vs. Penetration Testing<br>`topic-5-5-vulnerability-assessment-pentest` | เทียบ VA/Pentest จากคำถามที่ต้องตอบและหลักฐานที่ได้ ใช้ scenario เดิม; คงขอบเขตการอนุญาตและข้อจำกัด |
| 5.5.3 Application Security Testing: SAST vs. DAST<br>`topic-5-5-appsec-sast-dast` | ใช้วงจรพัฒนาเดิมวางจุดตรวจ SAST/DAST แยกสิ่งที่ตรวจและข้อจำกัด; ไม่สื่อว่าทำอย่างเดียวตรวจได้ทุกปัญหา |
| 5.5.4 Threat Modeling in Secure System Design & STRIDE<br>`topic-5-5-threat-modeling-design` | แยก asset/data flow/trust boundary จากตัวอย่างเดิม แล้วใช้ STRIDE ทีละคำถาม; ผังระบบกับรายการ threats อยู่คนละช่วงเพื่ออ่านง่าย |
| 5.5.5 Physical Penetration Testing & Facility Controls<br>`topic-5-5-physical-penetration-testing` | แยกวัตถุประสงค์ ขอบเขตอนุญาต สิ่งที่ตรวจ และผลตามสถานการณ์เดิม; เก็บภาพ facility ที่ช่วยเรียน โดยไม่เพิ่มขั้นตอนบุกรุกใหม่ |
| 5.5.6 Social Engineering Testing & Awareness<br>`topic-5-5-social-engineering-testing` | อธิบายการทดสอบ social engineering กับ awareness จากกรณีเดิม; ชี้ขอบเขต/การอนุมัติ/สิ่งที่เรียนรู้ตาม source และไม่สร้าง campaign ใหม่ |

## Objective และ review contract

- `obj-5-1`: 5.1 Understand data security
- `obj-5-2`: 5.2 Understand security operations
- `obj-5-3`: 5.3 Understand Incident Response (IR)
- `obj-5-4`: 5.4 Understand asset protection
- `obj-5-5`: 5.5 Understand security testing
- `domain-5-review` และ review topic IDs: `topic-5-review-scenarios`.

ส่วน review ใช้สถานการณ์/คำถาม/คำตอบ/เหตุผลเดิมครบ แบ่งทีละกรณีและชี้จุดตัดสิน. หากตัวเลือกพร้อมเหตุผลไม่มีในต้นฉบับ ไม่ต้องแต่งตัวเลือกใหม่เพื่อเลียนแบบภาพ ChatGPT. ตาราง keyword เป็นตัวช่วยพร้อมคำอธิบายบริบท ไม่สื่อว่าเห็นคำแล้วเลือกคำตอบได้เสมอ.

## Task A: สร้าง coverage ก่อนเรียบเรียง

- [ ] อ่าน source ทั้งหมดของ Domain และไฟล์ scenarios ที่เกี่ยวข้อง ไม่ถือ metadata 33 หัวข้อว่าเพียงพอแทนการอ่าน.
- [ ] บันทึกแต่ละส่วนของ source: topic + heading/paragraph/table/scenario identifier + ค่าหรือเงื่อนไขสำคัญ + Edit destination anchor + รูปแบบใหม่ + สถานะตรวจ.
- [ ] รวม introduction, HTML examples, formulas, units, figure captions/legend, rows ในตาราง และ summary/review. ไฟล์ scenario export อาจซ้ำ directive ให้ map ความหมายเดียวกัน ไม่เพิ่ม scenario ซ้ำเพราะนับจากสองที่.
- [ ] ใช้สถานะ `mapped` / `rewritten` / `verified` / `issue`; ก่อนทำเสร็จไม่มี source item ที่ไม่มี destination หรือ issue explanation. ถ้าพบต้นฉบับขัดกันให้ลง issue ก่อนแก้ความรู้.

## Task B: ทำเป็น batch ที่ตรวจแยกได้

- [ ] Batch 1: 5.1.1–5.1.8: data handling และ crypto.
- [ ] Batch 2: 5.2.1–5.2.9: logging/monitoring/detection/CTI.
- [ ] Batch 3: 5.3.1–5.3.5: IR/evidence/exercises.
- [ ] Batch 4: 5.4.1–5.4.5: assets/baseline/patch/change.
- [ ] Batch 5: 5.5.1–5.5.6 พร้อม review: security testing/STRIDE/physical/social.

หลังแต่ละ batch: ตรวจ source-to-edit ครบ, parse anchors ไม่ซ้ำ, เปิดหน้าจริงอ่านตั้งแต่คำอธิบายถึงผลสรุป, ตรวจเส้น/label/ความหนาแน่น แล้วจึงไป batch ถัดไป. เก็บรูปถ่ายเดิมที่ช่วยสอน; ไม่สร้างภาพ raster ใหม่หรือเปลี่ยน assets โดยไม่มีเหตุจำเป็น.

## Task C: ตรวจ, Independent Review และส่งมอบ

- [ ] Run: `node tools/verify-reading-edit-contract.mjs --domain=5`. ต้องผ่าน source hashes, anchors และ coverage structure.
- [ ] Run: `node tools/build-production.mjs` แล้ว `node tools/verify-reading-edit-browser.mjs --dist --domain=5 --screenshots=artifacts/reading-edit/domain-5`. ตรวจ geometry (`768px`, body `16px`), load errors, anchors/reload, theme และ overflow.
- [ ] ตรวจด้วยตา 1280×800, 1440×900, 1920×1080, light/dark, sidebar เปิด/ปิด รวมถึง `1024px` และ `200%` reflow ว่าเนื้อหาและข้อความใน SVG อ่านชัด ไม่ตัดขอบ/ทับเส้น.
- [ ] ตรวจ Review Focus ทุกข้อและส่งให้ `$educational-content-reviewer` ในบริบทอิสระตรวจครบ 16 มิติ แก้ Blocking (`P0`) และ Significant (`P1`) แบบ inline ใน `domain-5.md`.
- [ ] อัปเดตสถานะใน `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` เป็น `Ready for human acceptance` แล้วรอการอนุมัติจากเจ้าของโครงการ (ไม่ deploy และไม่ลบหน้าเดิม).

## เกณฑ์เสร็จของ Domain

ผู้เรียนอ่านคำอธิบายทีละประเด็นและเชื่อมตัวอย่างกับหลักการได้ ไม่ต้องกวาดสายตาตามภาพกว้างหรืออ่านข้อความแน่นใน cell; สาระต้นฉบับทั้งหมดตามเจอและมีหลักฐานตรวจ source → Edit. จำนวนคำ รูป หรือตารางไม่ต้องเท่าต้นฉบับ. การมี screenshot อย่างเดียวไม่พิสูจน์ความครบทางเนื้อหา.
