# Domain 1: Security Principles Implementation Plan

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. ผู้ใช้เป็นผู้จัดผู้ทำงาน; ไม่ spawn agent จากใบงานนี้. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ลดภาพใหญ่และข้อความก้อนแน่นในหลักการพื้นฐาน ให้เข้าใจศัพท์จากเหตุการณ์ ก่อนเชื่อมเป็นโมเดล; สูตรและข้อยกเว้นต้องยังเรียนได้ครบ

**Architecture:** แก้เฉพาะ Markdown Edit ของ Domain 1 ด้วย markup/CSS contract ส่วนกลาง ใช้ข้อมูลเดิมและ anchors เดิม. รอ foundation และ pilot ก่อนเริ่ม rollout.

**Tech Stack:** Markdown, semantic HTML/CSS, SVG ตามจำเป็น และ parser เดิม ไม่เพิ่ม dependency.

**Authoring Standard (Read First):** [Master Authoring Guide](../../../plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md) · Skills: `$educational-visual-explainer` & `$educational-content-reviewer` (`.agents/skills/`) · [Golden Reference Library](../../../plans/isc2-cc-2026/reading-edit/golden-reference-library.md) · [Design](../../specs/2026-12-03-reading-note-edit-design.md) · [124-Topic Tracker](../../../plans/isc2-cc-2026/reading-edit/implementation-tracker.md).

## Global Constraints & Domain Baseline

- **Baseline Status:** 5 pilot topics (`1.1.1`, `1.1.2`, `1.1.5`, `1.2.2`, `1.4.3`) have completed independent audit with tracked P0/P1 findings to remediate first; remaining 19 topics have initial Reading Edit drafts pending independent review under `MASTER-AUTHORING-GUIDE.md`.
- **Golden Examples for Domain 1:** #1 CIA Triad, #3 AuthN & AuthZ (`Demo 05B`), #5 Overlapping Controls (`Demo 07`), #10 Worked Risk Calculations (`Demo 08–09`), #11 Plain Prose (`Demo 01`, `Demo 10`). *(All `Pending Human Approval`.)*
- **Typography & Adaptive Freedom:** Application layout stays `768px` centered, body `16px / 1.8`, Sidebar/Top Bar untouched. Diagram typography, spacing, icons, and SVG proportions follow Adaptive Visual Design Freedom verified in Chrome.
- **Editorial Freedom & Academic Preservation:** Preserve all unique academic meaning, inline qualifications, formulas, units, and navigation IDs — not literal source wording. Original sources (`ISC2 Update 2026/Domain 1/`, `content/isc2-cc-2026/reading/domain-1.md`) stay strictly read-only. Any supplemental example must be explicitly labeled `Synthetic` (`RFC 5737`/`RFC 2606`).

## Review Focus

- ภาพ CIA ไม่กินเกือบทั้งจอ; ขนาดไอคอนไม่ใหญ่กว่าข้อมูลที่สอน
- Log Alice/Bob และผล Authorization ยังคงค่าเดิมทุก field; อ่านความหมายได้ก่อน raw log
- SLE/ALE/ARO เก็บหน่วย ตัวเลข และคำอธิบาย frequency เดิม ไม่เปลี่ยนเป็น probability โดยพลการ
- หมวด controls และ Canons ไม่ถูกวาดเป็นขั้นตอนบังคับ; due care ไม่ถูกย่อเหลือเพียง IT patching
- ภาษาไทยและศัพท์อังกฤษยาวต้องไม่ล้นเมื่อ pane แคบ/zoom 200%; เนื้อหาเดิมทุกข้อและทุกสถานการณ์ต้องมี coverage mapping.

## Files และ ownership

- Read-only: `ISC2 Update 2026/Domain 1/`, `content/isc2-cc-2026/reading/domain-1.md`, `domain-1.js` และ `domain-1-scenarios.js` ถ้ามี.
- Modify หลังส่วนกลางสร้างสำเนา: `content/isc2-cc-2026/reading-edit/domain-1.md`.
- Create: `docs/plans/isc2-cc-2026/reading-edit/domain-1-coverage.md`.
- QA output: `artifacts/reading-edit/domain-1/`.
- ไม่แก้ CSS/loader/screen/parser/manifest หรือ Markdown ของ Domain อื่น. ต้องการ pattern เพิ่มให้ส่งข้อเสนอผู้ดูแลส่วนกลาง.

## Interfaces

Consumes: markup contract ใน master และ original metadata. Produces: Markdown ที่ `loadDomainReadingEdit(1)` อ่านได้ด้วย parser เดิม มี objective/topic/review IDs เดิมครบ และ coverage report. ไม่สร้าง JS metadata ใหม่.

## แผนจัดเนื้อหาทุกหัวข้อ (24 หัวข้อ)

รักษาสาระ ตัวเลข สูตร หน่วย ข้อยกเว้น และสถานการณ์เดิมทุกข้ออย่างครบถ้วน (สามารถเรียบเรียงภาษา ย่อป้ายกำกับภาพ และปรับรูปแบบการนำเสนอได้อย่างอิสระตาม `MASTER-AUTHORING-GUIDE.md`; หากเสริมตัวอย่างประกอบให้ติดป้าย `Synthetic` ชัดเจน). บรรทัดในตารางเป็นแนวทางหลัก ไม่ใช่รายการข้อมูลทั้งหมดที่จะเหลือหลังแก้.

| หัวข้อและ anchor ที่ต้องรักษา | วิธีอธิบายและรูปแบบที่เสนอ |
|---|---|
| 1.1.1 Core Security Concepts & Assets<br>`topic-1-1-core-concepts` | เริ่มจากสิ่งที่ต้องปกป้องและเหตุการณ์เดิม แยก Asset/Threat/Actor/Vulnerability/Exploit/Risk เป็นคำอธิบายสั้น; ผังเหตุและผลขนาดเล็กพร้อม controls ที่แทรกช่วยลดความเสี่ยง ไม่ทำเป็นลำดับโจมตีบังคับ |
| 1.1.2 The CIA Triad<br>`topic-1-1-cia-triad` | ภาพรวม CIA กระชับ แล้วอธิบาย C/I/A ทีละส่วนผ่านสถานการณ์โรงพยาบาลเดิม; เทียบสิ่งที่ปกป้อง เหตุการณ์ และผล ไม่ใช้สามเหลี่ยมใหญ่เต็มจอ |
| 1.1.3 Identification & Authentication (AAA)<br>`topic-1-1-identification-authentication` | แยกการบอกว่าเป็นใครกับการพิสูจน์ตัวตน ใช้ตัวอย่าง login เดิมสองช่วงและเหตุผล; แยกศัพท์ AAA จากกระบวนการที่เกิดจริง |
| 1.1.4 Multi-Factor Authentication (MFA)<br>`topic-1-1-mfa` | จัด factor เป็นรายการมีไอคอนเล็กและตัวอย่างเดิม แล้วเทียบ password+PIN กับหลาย factor; รักษารายละเอียด token/biometric และรูปถ่ายที่ช่วยแยกอุปกรณ์ |
| 1.1.5 Authorization & Accounting<br>`topic-1-1-authorization-accounting` | เริ่มจาก login ผ่านแต่สิทธิ์ต่างกัน ใช้ permission panel ของ Alice/Bob และ policy เดิม; ตามด้วยผลอนุญาต/ปฏิเสธ ตารางอ่าน Log และ raw log เดิมแยกต่างหาก |
| 1.1.6 Non-repudiation, Privacy & Data Protection<br>`topic-1-1-privacy-data-protection` | แบ่ง Non-repudiation/Privacy/Accountability/Data Protection เป็นส่วนสั้น; เทียบ Privacy กับ Confidentiality และ data roles ตามเดิม ใช้ masking ก่อน–หลังโดยรักษาข้อยกเว้น |
| 1.1.7 Zero Trust & Defense in Depth<br>`topic-1-1-zero-trust-defense-in-depth` | อธิบาย Zero Trust กับ Defense in Depth แยกจุดประสงค์ ใช้เหตุการณ์เดิมประกอบภาพย่อย; ไม่วาดวงหรือกำแพงหลายชั้นแทนคำอธิบายทั้งหมด |
| 1.2.1 Risk Definition & Core Components<br>`topic-1-2-risk-components` | ผูกองค์ประกอบความเสี่ยงกับสถานการณ์เดียวจาก source และแยกโอกาส/ผลกระทบ; ใช้คู่เทียบศัพท์ที่สับสนโดยไม่ทวนผังใหญ่จากหัวข้อแรก |
| 1.2.2 Quantitative Risk Analysis & Formulas<br>`topic-1-2-quantitative-risk` | แยก AV/EF/ARO และหน่วยก่อน SLE/ALE; ทำ worked example เดิมทีละบรรทัด แทนค่า คำนวณ และตีความ ARO โดยเก็บทุกสูตร/ตัวอย่าง |
| 1.2.3 Risk Management Lifecycle<br>`topic-1-2-risk-lifecycle` | ใช้กระบวนการความเสี่ยงเดิมแบบแนวตั้ง มีสิ่งที่ทำและผลลัพธ์แต่ละช่วง; แสดงการทบทวนกลับตาม source ไม่สื่อว่าจบแล้วไม่ติดตาม |
| 1.2.4 Risk Treatment: The 4 Responses<br>`topic-1-2-risk-treatment` | จัด Avoid/Mitigate/Transfer/Accept เป็นสี่ส่วนย่อยพร้อมเหตุการณ์เดิม แล้วสรุปความต่างในตารางสั้น; แยกความรับผิดชอบกับการโอนความเสี่ยงตาม source |
| 1.2.5 Inherent Risk, Residual Risk, Risk Appetite & Tolerance<br>`topic-1-2-inherent-residual-risk` | อธิบาย Inherent กับ Residual ก่อน–หลัง controls และแยก Appetite/Tolerance อีกคู่; คงตัวเลข/เกณฑ์เดิมและไม่สร้างสเกลความเสี่ยงใหม่ |
| 1.3.1 Security Governance Fundamentals<br>`topic-1-3-governance-fundamentals` | แยกผู้กำหนดทิศทาง ผู้รับผิดชอบ และการดำเนินงานจากสถานการณ์เดิม; ใช้บทบาทที่อ่านเป็นแถว ไม่อัด governance เป็นแผนผังองค์กรใหญ่ |
| 1.3.2 Laws and Regulations<br>`topic-1-3-laws-regulations` | จัดกฎหมาย/ข้อกำหนด/บริบทบังคับใช้เป็นกลุ่มอ่านสั้น เก็บชื่อและข้อจำกัดเดิม; ตารางเทียบเฉพาะความต่างที่ผู้เรียนต้องใช้ ไม่ขยายความกฎหมายใหม่ |
| 1.3.3 Security Frameworks<br>`topic-1-3-security-frameworks` | จัด framework ทีละชื่อว่าใช้เพื่ออะไรและขอบเขตใด แล้วเทียบประเด็นเดียวกัน; เก็บรายละเอียดมาตรฐานเดิม ไม่เพิ่ม version หรือข้อกำหนดจากภายนอก |
| 1.3.4 Security Document Hierarchy<br>`topic-1-3-document-hierarchy` | แสดง Policy/Standard/Procedure/Guideline เป็นชั้นความสัมพันธ์ขนาดเล็กพร้อมตัวอย่างเอกสารเดิม; ไม่ใช้ลูกศรสื่อว่าต้องทำตามลำดับเสมอ |
| 1.3.5 Governance, Risk, and Compliance (GRC)<br>`topic-1-3-grc` | อธิบาย G/R/C ด้วยคำถามสามแบบและสถานการณ์ร่วมจาก source; เชื่อมบทบาทด้วยข้อความสั้น แล้วสรุปความสัมพันธ์โดยไม่วาดวงซ้อนใหญ่ |
| 1.4.1 Security Control Categories<br>`topic-1-4-control-categories` | แสดงหมวด controls เป็นรายการหรือกลุ่มเทียบที่เท่าเทียมกัน มีตัวอย่างเดิม/รูปอุปกรณ์ตามจำเป็น; ไม่ใส่เลขขั้นตอนให้หมวดหมู่ |
| 1.4.2 Security Control Types / Functions<br>`topic-1-4-control-types` | จัดแต่ละ function ตามวัตถุประสงค์และตัวอย่าง แยก Corrective/Recovery ชัด; ตารางเทียบสั้น ไม่วาด timeline บังคับของทุก control |
| 1.4.3 Contextual & Overlapping Controls<br>`topic-1-4-overlapping-controls` | ใช้ control เดียวในบริบทต่างกันจาก source อธิบายว่าเหตุใดจึงได้หลายป้าย; แยก category กับ function แล้วแสดงวิธีจับประเด็นโจทย์ |
| 1.5.1 Professional Code of Conduct & Authority Boundaries<br>`topic-1-5-code-of-conduct` | เล่าสถานการณ์เรื่องสิทธิ์ทางเทคนิคกับขอบเขตอำนาจตามเดิม แสดงสิ่งที่ทำได้/ได้รับอนุญาต/ควรทำแยกกัน; รักษาเหตุผลทางจริยธรรม |
| 1.5.2 Due Care vs. Due Diligence<br>`topic-1-5-due-care-due-diligence` | เปรียบเทียบ Due Care/Due Diligence ด้วยนิยามและตัวอย่างเดิมก่อนภาพการปฏิบัติ; ไม่จำกัดความหมายเหลือแค่ scan/patch |
| 1.5.3 ISC2 Code of Ethics (The 4 Canons)<br>`topic-1-5-isc2-ethics` | นำเสนอ 4 Canons เป็นหลักการที่มีลำดับความสำคัญตาม source แต่ละข้อมีความหมายและบริบท; ไม่ใช้ลูกศรเป็นขั้นตอนปฏิบัติ |
| 1.5.4 Concept Distinctions, Scenarios & Quick Review<br>`topic-1-5-distinctions-scenarios` | แบ่งคู่ศัพท์และสถานการณ์เดิมเป็นชุดเล็กตามประเด็น คงคำถาม/เฉลย/เหตุผลทั้งหมด; สรุปสิ่งที่ควรแยกให้ออกโดยไม่ทำ cheat sheet แทนบทเรียน |

## Objective และ review contract

- `obj-1-1`: 1.1 Understand cybersecurity concepts
- `obj-1-2`: 1.2 Understand risk management concepts
- `obj-1-3`: 1.3 Understand governance concepts
- `obj-1-4`: 1.4 Understand cybersecurity controls
- `obj-1-5`: 1.5 Maintain professional and ethical conduct
- Domain นี้ไม่มี review entry แยกใน metadata. รักษา review/scenarios ภายในหัวข้อท้ายตาม source และ ID อื่นที่มีอยู่ ห้ามเพิ่มเมนู review ใหม่เอง.

ส่วน review ใช้สถานการณ์/คำถาม/คำตอบ/เหตุผลเดิมครบ แบ่งทีละกรณีและชี้จุดตัดสิน. หากตัวเลือกพร้อมเหตุผลไม่มีในต้นฉบับ ไม่ต้องแต่งตัวเลือกใหม่เพื่อเลียนแบบภาพ ChatGPT. ตาราง keyword เป็นตัวช่วยพร้อมคำอธิบายบริบท ไม่สื่อว่าเห็นคำแล้วเลือกคำตอบได้เสมอ.

## Task A: สร้าง coverage ก่อนเรียบเรียง

- [ ] อ่าน source ทั้งหมดของ Domain และไฟล์ scenarios ที่เกี่ยวข้อง ไม่ถือ metadata 24 หัวข้อว่าเพียงพอแทนการอ่าน.
- [ ] บันทึกแต่ละส่วนของ source: topic + heading/paragraph/table/scenario identifier + ค่าหรือเงื่อนไขสำคัญ + Edit destination anchor + รูปแบบใหม่ + สถานะตรวจ.
- [ ] รวม introduction, HTML examples, formulas, units, figure captions/legend, rows ในตาราง และ summary/review. ไฟล์ scenario export อาจซ้ำ directive ให้ map ความหมายเดียวกัน ไม่เพิ่ม scenario ซ้ำเพราะนับจากสองที่.
- [ ] ใช้สถานะ `mapped` / `rewritten` / `verified` / `issue`; ก่อนทำเสร็จไม่มี source item ที่ไม่มี destination หรือ issue explanation. ถ้าพบต้นฉบับขัดกันให้ลง issue ก่อนแก้ความรู้.

## Task B: ทำเป็น batch ที่ตรวจแยกได้

- [ ] Batch 1: 1.1.1–1.1.7: แนวคิด, CIA, AAA/MFA, permissions/Log, privacy, Zero Trust.
- [ ] Batch 2: 1.2.1–1.2.5: ความเสี่ยงและ worked examples.
- [ ] Batch 3: 1.3.1–1.4.3: governance, documents, controls.
- [ ] Batch 4: 1.5.1–1.5.4 และ scenario ทบทวน: authority/ethics/distinctions.

หลังแต่ละ batch: ตรวจ source-to-edit ครบ, parse anchors ไม่ซ้ำ, เปิดหน้าจริงอ่านตั้งแต่คำอธิบายถึงผลสรุป, ตรวจเส้น/label/ความหนาแน่น แล้วจึงไป batch ถัดไป. เก็บรูปถ่ายเดิมที่ช่วยสอน; ไม่สร้างภาพ raster ใหม่หรือเปลี่ยน assets โดยไม่มีเหตุจำเป็น.

## Task C: ตรวจ, Independent Review และส่งมอบ

- [ ] Run: `node tools/verify-reading-edit-contract.mjs --domain=1`. ต้องผ่าน source hashes, anchors และ coverage structure.
- [ ] Run: `node tools/build-production.mjs` แล้ว `node tools/verify-reading-edit-browser.mjs --dist --domain=1 --screenshots=artifacts/reading-edit/domain-1`. ตรวจ geometry (`768px`, body `16px`), load errors, anchors/reload, theme และ overflow.
- [ ] ตรวจด้วยตา 1280×800, 1440×900, 1920×1080, light/dark, sidebar เปิด/ปิด รวมถึง `1024px` และ `200%` reflow ว่าเนื้อหาและข้อความใน SVG อ่านชัด ไม่ตัดขอบ/ทับเส้น.
- [ ] ตรวจ Review Focus ทุกข้อและส่งให้ `$educational-content-reviewer` ในบริบทอิสระตรวจครบ 16 มิติ แก้ Blocking (`P0`) และ Significant (`P1`) แบบ inline ใน `domain-1.md`.
- [ ] อัปเดตสถานะใน `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` เป็น `Ready for human acceptance` แล้วรอการอนุมัติจากเจ้าของโครงการ (ไม่ deploy และไม่ลบหน้าเดิม).

## เกณฑ์เสร็จของ Domain

ผู้เรียนอ่านคำอธิบายทีละประเด็นและเชื่อมตัวอย่างกับหลักการได้ ไม่ต้องกวาดสายตาตามภาพกว้างหรืออ่านข้อความแน่นใน cell; สาระต้นฉบับทั้งหมดตามเจอและมีหลักฐานตรวจ source → Edit. จำนวนคำ รูป หรือตารางไม่ต้องเท่าต้นฉบับ. การมี screenshot อย่างเดียวไม่พิสูจน์ความครบทางเนื้อหา.
