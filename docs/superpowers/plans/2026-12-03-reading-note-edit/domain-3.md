# Domain 3: Identity and Access Management (IAM) Concepts Implementation Plan

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. ผู้ใช้เป็นผู้จัดผู้ทำงาน; ไม่ spawn agent จากใบงานนี้. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ใกล้ตัวอย่าง ChatGPT ที่ผู้ใช้ให้มากที่สุด: สอนผ่านพนักงาน บทบาท สิทธิ์ และผลของการเปลี่ยนงาน เห็นก่อน–หลังและเหตุผลการตัดสินใจ

**Architecture:** แก้เฉพาะ Markdown Edit ของ Domain 3 ด้วย markup/CSS contract ส่วนกลาง ใช้ข้อมูลเดิมและ anchors เดิม. รอ foundation และ pilot ก่อนเริ่ม rollout.

**Tech Stack:** Markdown, semantic HTML/CSS, SVG ตามจำเป็น และ parser เดิม ไม่เพิ่ม dependency.

**Authoring Standard (Read First):** [Master Authoring Guide](../../../plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md) · Skills: `$educational-visual-explainer` & `$educational-content-reviewer` (`.agents/skills/`) · [Golden Reference Library](../../../plans/isc2-cc-2026/reading-edit/golden-reference-library.md) · [Design](../../specs/2026-12-03-reading-note-edit-design.md) · [124-Topic Tracker](../../../plans/isc2-cc-2026/reading-edit/implementation-tracker.md).

## Global Constraints & Domain Baseline

- **Baseline Status:** `Not started` (`reading-edit/domain-3.md` is an exact untouched copy of `reading/domain-3.md`, 16 topics + 1 review). Wait for explicit owner rollout approval before starting Batch 1.
- **Golden Examples for Domain 3:** #3 AuthN & AuthZ (`Demo 05B`), #4 Privilege Creep & Least Privilege (`Demo 03`), #9 Technical Artifacts (IAM JSON / Permission Matrices). *(All `Pending Human Approval`.)*
- **Typography & Adaptive Freedom:** Application layout stays `768px` centered, body `16px / 1.8`, Sidebar/Top Bar untouched. Permission panels, before/after state diagrams, and SVG proportions follow Adaptive Visual Design Freedom verified in Chrome.
- **Editorial Freedom & Academic Preservation:** Preserve all unique academic meaning, inline qualifications, role/permission boundaries, and navigation IDs — not literal source wording. Original sources (`ISC2 Update 2026/Domain 3/`, `content/isc2-cc-2026/reading/domain-3.md`) stay strictly read-only. Any supplemental example must be explicitly labeled `Synthetic`.

## Review Focus

- สถานการณ์ Mover ถอนเฉพาะสิทธิ์เดิมที่ไม่จำเป็นกับ Leaver ปิดใช้งานตาม source แยกกันชัด
- สิทธิ์สะสมเห็นทั้งสิทธิ์ปัจจุบันและสิทธิ์เก่า พร้อมข้อความกำกับสี
- SoD เห็นว่าผู้สร้างกับผู้อนุมัติเป็นคนละบทบาทและรักษา stage ของต้นฉบับ
- DAC/MAC/RBAC/ABAC มีผู้ตัดสินและข้อมูลที่ใช้ตัดสินถูกต้องตาม source; ไม่ให้ทุกโมเดลกลายเป็น checklist เหมือนกัน
- ภาษาไทยและศัพท์อังกฤษยาวต้องไม่ล้นเมื่อ pane แคบ/zoom 200%; เนื้อหาเดิมทุกข้อและทุกสถานการณ์ต้องมี coverage mapping.

## Files และ ownership

- Read-only: `ISC2 Update 2026/Domain 3/`, `content/isc2-cc-2026/reading/domain-3.md`, `domain-3.js` และ `domain-3-scenarios.js` ถ้ามี.
- Modify หลังส่วนกลางสร้างสำเนา: `content/isc2-cc-2026/reading-edit/domain-3.md`.
- Create: `docs/plans/isc2-cc-2026/reading-edit/domain-3-coverage.md`.
- QA output: `artifacts/reading-edit/domain-3/`.
- ไม่แก้ CSS/loader/screen/parser/manifest หรือ Markdown ของ Domain อื่น. ต้องการ pattern เพิ่มให้ส่งข้อเสนอผู้ดูแลส่วนกลาง.

## Interfaces

Consumes: markup contract ใน master และ original metadata. Produces: Markdown ที่ `loadDomainReadingEdit(3)` อ่านได้ด้วย parser เดิม มี objective/topic/review IDs เดิมครบ และ coverage report. ไม่สร้าง JS metadata ใหม่.

## แผนจัดเนื้อหาทุกหัวข้อ (16 หัวข้อ)

รักษาสาระ ตัวเลข เงื่อนไข ข้อยกเว้น และสถานการณ์เดิมทุกข้ออย่างครบถ้วน (สามารถเรียบเรียงภาษา ย่อป้ายกำกับภาพ และปรับรูปแบบการนำเสนอได้อย่างอิสระตาม `MASTER-AUTHORING-GUIDE.md`; หากเสริมตัวอย่างประกอบให้ติดป้าย `Synthetic` ชัดเจน). บรรทัดในตารางเป็นแนวทางหลัก ไม่ใช่รายการข้อมูลทั้งหมดที่จะเหลือหลังแก้.

| หัวข้อและ anchor ที่ต้องรักษา | วิธีอธิบายและรูปแบบที่เสนอ |
|---|---|
| 3.1.1 IAM Overview & The JML Lifecycle<br>`topic-3-1-jml-lifecycle` | ทำ Joiner/Mover/Leaver เป็นสามแถวชื่อบทบาท–กิจกรรม–เหตุผล; ใช้การเปลี่ยนสิทธิ์จาก source เป็นภาพก่อน–หลัง และรักษารายละเอียดวงจร IAM |
| 3.1.2 Roles Definition & Permission Alignment<br>`topic-3-1-roles-definition` | เริ่มจากงานที่ต้องทำแล้วกำหนด role/responsibility/permission; แสดงสิทธิ์จำเป็นของบทบาทเดิม ไม่เริ่มจากกลุ่มศัพท์นามธรรม |
| 3.1.3 Identity Provisioning: 6 Example Activities<br>`topic-3-1-provisioning` | จัดหกกิจกรรม provisioning เป็นช่วงอ่านสั้น มีสิ่งที่เกิดและผลแต่ละกิจกรรมตาม source; ไม่สร้างลำดับที่ต้นฉบับไม่ได้กำหนด |
| 3.1.4 Access Review & 6 Core Audit Findings<br>`topic-3-1-access-review` | แยกขั้นตรวจ access กับหก audit findings; ใช้รายการสิทธิ์เดิม/ใหม่/ควรถอนให้เห็น privilege creep และเหตุผลทีละ finding |
| 3.1.5 Deprovisioning: Triggers & Revocation<br>`topic-3-1-deprovisioning` | เทียบ mover กับ leaver และเหตุอื่นตาม source; แสดง revoke permission กับ disable account และผลกระทบ แยกไม่ให้เข้าใจว่าต้องปิดทุกบัญชีเสมอ |
| 3.1.6 IAM Management Frameworks: NIST SP 800-63 vs CSF<br>`topic-3-1-iam-frameworks` | อธิบาย NIST SP 800-63 กับ CSF ตาม scope เดิมเป็นคู่เทียบ จุดประสงค์/ระดับการใช้/ตัวอย่าง; ไม่ทำเป็น framework ทดแทนกัน |
| 3.1.7 IAM Technology Stack: Directory, IdP & Access<br>`topic-3-1-iam-tools` | แสดง Directory/IdP/Access tools เป็นองค์ประกอบเล็กและเหตุการณ์เข้าใช้เดิม; แยก authentication decision กับ permission decision |
| 3.1.8 Principle of Least Privilege (PoLP)<br>`topic-3-1-least-privilege` | ใช้ permission panel แบบตัวอย่างผู้ใช้ Read/Write/Delete/Admin ตามสถานการณ์เดิม; อธิบายว่าข้อใดจำเป็น และการทบทวน/ถอนสิทธิ์ช่วยอย่างไร |
| 3.2.1 Logical vs. Physical Access Controls<br>`topic-3-2-logical-controls` | ใช้เป้าหมายการควบคุมและตัวอย่างระบบ/สถานที่เดิมเป็นคู่เทียบ; ไม่ทำให้ physical control ถูกมองว่าเป็น logical เพียงเพราะมี software |
| 3.2.2 Segregation of Duties (SoD): 3-Stage Workflow<br>`topic-3-2-sod` | ใช้สถานการณ์จ่ายเงินเดิมก่อน–หลัง แล้วแสดงผู้สร้าง ผู้ตรวจ/อนุมัติ และผล; คงสาม stage เดิมโดยอ่านตามแนวตั้ง ไม่ใช้ diagram ใหญ่เต็มจอ |
| 3.2.3 Least Privilege vs. Segregation of Duties<br>`topic-3-2-polp-vs-sod` | ใช้สถานการณ์เดิมแยกจำกัดสิทธิ์ของคนหนึ่งกับแบ่งหน้าที่ระหว่างคน; เปรียบเทียบผลที่ควบคุม ไม่สรุปว่าทั้งสองทดแทนกัน |
| 3.2.4 Discretionary Access Control (DAC)<br>`topic-3-2-dac` | เล่าเจ้าของ resource ให้สิทธิ์ตามตัวอย่างเดิม; permission panel สั้นและคำอธิบายว่าใครตัดสินใจ พร้อมข้อจำกัด DAC |
| 3.2.5 Mandatory Access Control (MAC)<br>`topic-3-2-mac` | แสดง label/clearance และผู้กำหนดนโยบายตาม source; เทียบผู้ใช้ที่ผ่าน/ไม่ผ่านเงื่อนไข โดยไม่สอนเป็น hierarchy ที่แต่งใหม่ |
| 3.2.6 Role-Based Access Control (RBAC)<br>`topic-3-2-rbac` | เชื่อม User → Role → Permissions จากตัวอย่างเดิมเป็นผังเล็กพร้อมข้อความ; แสดงผลเมื่อย้าย role และความเสี่ยงสิทธิ์ค้าง |
| 3.2.7 Attribute-Based Access Control (ABAC)<br>`topic-3-2-abac` | แยก subject/resource/action/environment ตามข้อมูลเดิม แล้วประเมิน policy ทีละเงื่อนไข; แสดงผล allow/deny พร้อมเหตุผลอ่านง่าย |
| 3.2.8 Master Access Control Models Comparison Matrix<br>`topic-3-2-models-matrix` | แบ่ง master matrix เป็นสองมิติ: ใครกำหนดสิทธิ์ และใช้ข้อมูลอะไรตัดสินใจ; คง DAC/MAC/RBAC/ABAC ทุกข้อและรายละเอียดเดิมในส่วนอธิบายใกล้กัน |

## Objective และ review contract

- `obj-3-1`: 3.1 Understand identity life cycle management
- `obj-3-2`: 3.2 Understand logical access controls
- `domain-3-review` และ review topic IDs: `topic-3-review-scenarios`.

ส่วน review ใช้สถานการณ์/คำถาม/คำตอบ/เหตุผลเดิมครบ แบ่งทีละกรณีและชี้จุดตัดสิน. หากตัวเลือกพร้อมเหตุผลไม่มีในต้นฉบับ ไม่ต้องแต่งตัวเลือกใหม่เพื่อเลียนแบบภาพ ChatGPT. ตาราง keyword เป็นตัวช่วยพร้อมคำอธิบายบริบท ไม่สื่อว่าเห็นคำแล้วเลือกคำตอบได้เสมอ.

## Task A: สร้าง coverage ก่อนเรียบเรียง

- [ ] อ่าน source ทั้งหมดของ Domain และไฟล์ scenarios ที่เกี่ยวข้อง ไม่ถือ metadata 16 หัวข้อว่าเพียงพอแทนการอ่าน.
- [ ] บันทึกแต่ละส่วนของ source: topic + heading/paragraph/table/scenario identifier + ค่าหรือเงื่อนไขสำคัญ + Edit destination anchor + รูปแบบใหม่ + สถานะตรวจ.
- [ ] รวม introduction, HTML examples, formulas, units, figure captions/legend, rows ในตาราง และ summary/review. ไฟล์ scenario export อาจซ้ำ directive ให้ map ความหมายเดียวกัน ไม่เพิ่ม scenario ซ้ำเพราะนับจากสองที่.
- [ ] ใช้สถานะ `mapped` / `rewritten` / `verified` / `issue`; ก่อนทำเสร็จไม่มี source item ที่ไม่มี destination หรือ issue explanation. ถ้าพบต้นฉบับขัดกันให้ลง issue ก่อนแก้ความรู้.

## Task B: ทำเป็น batch ที่ตรวจแยกได้

- [ ] Batch 1: 3.1.1–3.1.5: JML, role, provisioning, access review, deprovisioning.
- [ ] Batch 2: 3.1.6–3.1.8: frameworks/tools/least privilege.
- [ ] Batch 3: 3.2.1–3.2.3: physical/logical, SoD, PoLP vs SoD.
- [ ] Batch 4: 3.2.4–3.2.8 พร้อม review: access models/comparison.

หลังแต่ละ batch: ตรวจ source-to-edit ครบ, parse anchors ไม่ซ้ำ, เปิดหน้าจริงอ่านตั้งแต่คำอธิบายถึงผลสรุป, ตรวจเส้น/label/ความหนาแน่น แล้วจึงไป batch ถัดไป. เก็บรูปถ่ายเดิมที่ช่วยสอน; ไม่สร้างภาพ raster ใหม่หรือเปลี่ยน assets โดยไม่มีเหตุจำเป็น.

## Task C: ตรวจ, Independent Review และส่งมอบ

- [ ] Run: `node tools/verify-reading-edit-contract.mjs --domain=3`. ต้องผ่าน source hashes, anchors และ coverage structure.
- [ ] Run: `node tools/build-production.mjs` แล้ว `node tools/verify-reading-edit-browser.mjs --dist --domain=3 --screenshots=artifacts/reading-edit/domain-3`. ตรวจ geometry (`768px`, body `16px`), load errors, anchors/reload, theme และ overflow.
- [ ] ตรวจด้วยตา 1280×800, 1440×900, 1920×1080, light/dark, sidebar เปิด/ปิด รวมถึง `1024px` และ `200%` reflow ว่าเนื้อหาและข้อความใน SVG อ่านชัด ไม่ตัดขอบ/ทับเส้น.
- [ ] ตรวจ Review Focus ทุกข้อและส่งให้ `$educational-content-reviewer` ในบริบทอิสระตรวจครบ 16 มิติ แก้ Blocking (`P0`) และ Significant (`P1`) แบบ inline ใน `domain-3.md`.
- [ ] อัปเดตสถานะใน `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` เป็น `Ready for human acceptance` แล้วรอการอนุมัติจากเจ้าของโครงการ (ไม่ deploy และไม่ลบหน้าเดิม).

## เกณฑ์เสร็จของ Domain

ผู้เรียนอ่านคำอธิบายทีละประเด็นและเชื่อมตัวอย่างกับหลักการได้ ไม่ต้องกวาดสายตาตามภาพกว้างหรืออ่านข้อความแน่นใน cell; สาระต้นฉบับทั้งหมดตามเจอและมีหลักฐานตรวจ source → Edit. จำนวนคำ รูป หรือตารางไม่ต้องเท่าต้นฉบับ. การมี screenshot อย่างเดียวไม่พิสูจน์ความครบทางเนื้อหา.
