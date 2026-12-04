# Domain 2: Security Governance Implementation Plan

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. ผู้ใช้เป็นผู้จัดผู้ทำงาน; ไม่ spawn agent จากใบงานนี้. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** เปลี่ยนเรื่ององค์กรและการกู้คืนให้เห็นว่าใครทำอะไร ธุรกิจเดินต่ออย่างไร และตัวเลขวัดอะไร โดยไม่ลดเหลือคำจำกัดความ

**Architecture:** แก้เฉพาะ Markdown Edit ของ Domain 2 ด้วย markup/CSS contract ส่วนกลาง ใช้ข้อมูลเดิมและ anchors เดิม. รอ foundation และ pilot ก่อนเริ่ม rollout.

**Tech Stack:** Markdown, semantic HTML/CSS, SVG ตามจำเป็น และ parser เดิม ไม่เพิ่ม dependency.

**Authoring Standard (Read First):** [Master Authoring Guide](../../../plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md) · Skills: `$educational-visual-explainer` & `$educational-content-reviewer` (`.agents/skills/`) · [Golden Reference Library](../../../plans/isc2-cc-2026/reading-edit/golden-reference-library.md) · [Design](../../specs/2026-12-03-reading-note-edit-design.md) · [124-Topic Tracker](../../../plans/isc2-cc-2026/reading-edit/implementation-tracker.md).

## Global Constraints & Domain Baseline

- **Baseline Status:** All 28 topics + review have initial Reading Edit drafts, `domain-2-coverage.md`, and 12 Chrome captures (`Browser review completed`); pending independent `$educational-content-reviewer` pass under `MASTER-AUTHORING-GUIDE.md`.
- **Golden Examples for Domain 2:** #2 BC vs. DR (`03-bc-vs-dr-light-1440.png`), #6 RTO & RPO (`04-rto-rpo-timeline-light-1440.png` & `recovery-metrics-after.png`), #11 Plain Prose (`Demo 01`). *(All `Pending Human Approval`.)*
- **Typography & Adaptive Freedom:** Application layout stays `768px` centered, body `16px / 1.8`, Sidebar/Top Bar untouched. Diagram typography, timelines, spacing, and SVG proportions follow Adaptive Visual Design Freedom verified in Chrome.
- **Editorial Freedom & Academic Preservation:** Preserve all unique academic meaning, inline qualifications, recovery metrics/units, and navigation IDs — not literal source wording. Original sources (`ISC2 Update 2026/Domain 2/`, `content/isc2-cc-2026/reading/domain-2.md`) stay strictly read-only. Any supplemental example must be explicitly labeled `Synthetic`.

## Review Focus

- RTO/RPO มีคนละความหมายและคนละแกนการอ่าน; WRT/MTD และตัวเลขใน source ตามเจอ
- backup chain ระบุสิ่งที่ต้องใช้ restore ตาม source ไม่ทำให้ differential/incremental เหมือนกัน
- BC ไม่หดเหลือ IT recovery; DR ไม่ขยายเป็นทุกกระบวนการธุรกิจ
- KPI/KRI และ dashboard/scorecard/report มีเหตุผลแยกกัน ไม่ใช่แค่เปลี่ยนหัวข้อบนกล่องหน้าตาเดียวกัน
- ภาษาไทยและศัพท์อังกฤษยาวต้องไม่ล้นเมื่อ pane แคบ/zoom 200%; เนื้อหาเดิมทุกข้อและทุกสถานการณ์ต้องมี coverage mapping.

## Files และ ownership

- Read-only: `ISC2 Update 2026/Domain 2/`, `content/isc2-cc-2026/reading/domain-2.md`, `domain-2.js` และ `domain-2-scenarios.js` ถ้ามี.
- Modify หลังส่วนกลางสร้างสำเนา: `content/isc2-cc-2026/reading-edit/domain-2.md`.
- Create: `docs/plans/isc2-cc-2026/reading-edit/domain-2-coverage.md`.
- QA output: `artifacts/reading-edit/domain-2/`.
- ไม่แก้ CSS/loader/screen/parser/manifest หรือ Markdown ของ Domain อื่น. ต้องการ pattern เพิ่มให้ส่งข้อเสนอผู้ดูแลส่วนกลาง.

## Interfaces

Consumes: markup contract ใน master และ original metadata. Produces: Markdown ที่ `loadDomainReadingEdit(2)` อ่านได้ด้วย parser เดิม มี objective/topic/review IDs เดิมครบ และ coverage report. ไม่สร้าง JS metadata ใหม่.

## แผนจัดเนื้อหาทุกหัวข้อ (28 หัวข้อ)

รักษาสาระ ตัวเลข สูตร หน่วย ข้อยกเว้น และสถานการณ์เดิมทุกข้ออย่างครบถ้วน (สามารถเรียบเรียงภาษา ย่อป้ายกำกับภาพ และปรับรูปแบบการนำเสนอได้อย่างอิสระตาม `MASTER-AUTHORING-GUIDE.md`; หากเสริมตัวอย่างประกอบให้ติดป้าย `Synthetic` ชัดเจน). บรรทัดในตารางเป็นแนวทางหลัก ไม่ใช่รายการข้อมูลทั้งหมดที่จะเหลือหลังแก้.

| หัวข้อและ anchor ที่ต้องรักษา | วิธีอธิบายและรูปแบบที่เสนอ |
|---|---|
| 2.1.1 GRC Foundations: 3 Pillars Defined<br>`topic-2-1-grc-foundations` | เปิดด้วยคำถามว่าใครกำหนดทิศทาง เสี่ยงอะไร และทำตามอะไร; แสดง G/R/C เป็นสามแถวพร้อมตัวอย่างร่วมเดิม ไม่เริ่มด้วยตารางหลายคอลัมน์ |
| 2.1.2 The Purpose of GRC<br>`topic-2-1-purpose-of-grc` | แยกวัตถุประสงค์ของ GRC ทีละผลต่อองค์กร พร้อมเหตุผลจาก source; ใช้ย่อหน้าสั้นและ list แทนภาพที่ซ้ำกับ foundations |
| 2.1.3 The Importance of GRC<br>`topic-2-1-importance-of-grc` | จัดประโยชน์/ผลเมื่อขาด GRC เป็นคู่เปรียบเทียบตามตัวอย่างเดิม แยกจากหัวข้อ purpose ให้ชัดโดยไม่ลบสาระที่ทับกัน |
| 2.1.4 GRC Frameworks and Standards<br>`topic-2-1-frameworks-standards` | จัด framework/standard ทีละชื่อพร้อมหน้าที่ ขอบเขต และตัวอย่างเดิม; ตารางสรุปสั้นเฉพาะมิติที่เทียบจริง ไม่อัดคำจำกัดความยาวลง cell |
| 2.1.5 Centralized GRC Tools and Platforms<br>`topic-2-1-grc-tools` | แสดงตัวอย่างหน้ารวม GRC แบบเรียบง่ายโดยใช้ field เดิม แล้วอธิบายการติดตาม/เจ้าของงาน/หลักฐาน; ไม่สร้าง dashboard ใช้งานจริง |
| 2.1.6 The Risk Register & Risk Tracking<br>`topic-2-1-risk-register` | แบ่ง risk register เป็น record เดียวที่อ่านตาม field แล้วค่อยแสดงรายการเปรียบเทียบ; คง owner/status/rating และข้อมูลเดิมครบ |
| 2.2.1 Business Continuity (BC) Foundations<br>`topic-2-2-bc-foundations` | เล่าเหตุหยุดชะงักเดิมแล้วชี้ว่ากิจกรรมธุรกิจใดต้องดำเนินต่อ; แยกคน สถานที่ กระบวนการ และเทคโนโลยีด้วยรายการสั้น |
| 2.2.2 The Business Continuity Plan (BCP)<br>`topic-2-2-bcp-components` | จัดส่วนของ BCP เป็น checklist มีคำอธิบาย/ผู้รับผิดชอบจาก source; เลี่ยงผังใหญ่ที่รวมทุกองค์ประกอบพร้อมกัน |
| 2.2.3 Business Impact Analysis (BIA)<br>`topic-2-2-bia` | เริ่มจากกระบวนการสำคัญและผลกระทบเมื่อหยุด ใช้ตัวอย่าง BIA เดิมทีละเงื่อนไข; แสดงการนำผลไปกำหนดความต้องการกู้คืน |
| 2.2.4 Disaster Recovery (DR) & IT Scope<br>`topic-2-2-dr-it-scope` | อธิบาย DR เฉพาะขอบเขต IT ด้วยสิ่งที่เสียและสิ่งที่กู้จาก source; แยกกิจกรรมเทคนิคออกจากการทำธุรกิจต่อ |
| 2.2.5 BC vs. DR: Scope & Relationship<br>`topic-2-2-bc-vs-dr` | ใช้สถานการณ์อุทกภัยเดิมให้เห็นงาน BC และ DR สองฝั่งที่สัมพันธ์กัน; มีข้อสรุปเรื่อง scope ไม่วาดให้สองอย่างเป็นคำเดียวกัน |
| 2.2.6 RTO and RPO Recovery Metrics<br>`topic-2-2-rto-rpo` | ใช้ timeline ของเหตุการณ์เดิมแยก RPO จุดข้อมูลย้อนหลังจาก RTO เวลากู้; อธิบาย WRT/MTD และตัวเลขเดิมในช่วงถัดไปเพื่อไม่ให้ label ซ้อน |
| 2.2.7 DRP, Backup & Recovery Sites<br>`topic-2-2-drp-sites` | แบ่งเป็น backup/restore และ recovery site สองส่วน; แสดง full/differential/incremental chain เดิมทีละกรณี แล้วเทียบ Hot/Warm/Cold ตามข้อกำหนดเดิม |
| 2.2.8 DR Testing, Exercises & Drills<br>`topic-2-2-dr-testing` | อธิบายแต่ละรูปแบบทดสอบว่าทำอะไร/กระทบงานจริงแค่ไหน พร้อม scenario เดิม; ไม่ทำภาพใหญ่ที่อ่านเหมือนทุกองค์กรต้องใช้เรียงขั้นเสมอ |
| 2.3.1 Security Culture as Shared Responsibility<br>`topic-2-3-security-culture` | แสดงพฤติกรรมและความรับผิดชอบจากสถานการณ์เดิมเป็นตัวอย่างสั้น; ใช้คำอธิบายเชื่อมเหตุและผลแทนรายการคำขวัญ |
| 2.3.2 Security Leadership & Accountability<br>`topic-2-3-security-leadership` | แยกบทบาท leadership/accountability และพนักงาน พร้อมการตัดสินใจที่มีใน source; ไม่ทำให้ security เป็นหน้าที่ฝ่าย IT อย่างเดียว |
| 2.3.3 Security Awareness Programs<br>`topic-2-3-awareness-programs` | จัดวงจร awareness ตาม source เป็นเป้าหมาย กิจกรรม การประเมิน และการปรับ; คงรายละเอียดกลุ่มเป้าหมายและวิธีฝึก |
| 2.3.4 Social Engineering & Psychology<br>`topic-2-3-social-engineering-psychology` | เชื่อมแรงกดดัน/ความไว้วางใจ/สิ่งล่อใจจากตัวอย่างเดิมกับการตัดสินใจผู้ถูกหลอก; ใช้เหตุการณ์สั้นก่อนศัพท์เทคนิค |
| 2.3.5 Common Social Engineering Techniques<br>`topic-2-3-social-engineering-techniques` | แบ่ง phishing/pretexting/impersonation และเทคนิคเดิมเป็นสถานการณ์ย่อย; เทียบจุดสังเกตและการตอบสนอง ใช้ AI voice case เดิมโดยไม่สร้างภัยใหม่ |
| 2.3.6 Password Protection & Modern Authentication<br>`topic-2-3-password-protection` | แยกรหัสผ่าน การเก็บรักษา และ modern authentication เป็นช่วง; ใช้คู่เทียบตาม source และเก็บข้อจำกัด ไม่เติมนโยบาย password ใหม่ |
| 2.4.1 Rationale for Security Measurement<br>`topic-2-4-measurement-rationale` | เริ่มจากคำถามที่องค์กรต้องการตอบ แล้วโยงไปสิ่งที่วัด; แยกการเก็บตัวเลขกับการตัดสินใจจากข้อมูล |
| 2.4.2 Security Metrics Characteristics<br>`topic-2-4-metrics-characteristics` | จัดคุณสมบัติของ metric พร้อมตัวอย่างดี/ข้อจำกัดจาก source เป็นแถวสั้น; ไม่ใช้ badge จำนวนมากแทนคำอธิบาย |
| 2.4.3 Incident Response Metrics: MTTD & MTTR<br>`topic-2-4-mttd-mttr` | แสดงเวลา detect/respond/recover ตามนิยามและ timestamps เดิม แล้วคำนวณ MTTD/MTTR ทีละขั้น; คงนิยาม MTTR ใน source และ flag หากกำกวม |
| 2.4.4 Key Performance (KPI) vs. Risk (KRI) Indicators<br>`topic-2-4-kpi-vs-kri` | ใช้ข้อมูลเดิมเทียบสิ่งที่บอกผลการทำงานกับสิ่งที่เตือนความเสี่ยง; อธิบายเหตุผลของแต่ละตัวอย่าง ไม่สอนให้ท่อง keyword อย่างเดียว |
| 2.4.5 Security Dashboards: Operational Visualization<br>`topic-2-4-dashboards` | ยก dashboard จำลองขนาดเล็กจาก metric เดิม ระบุแต่ละตัวเลขช่วยตัดสินใจอะไร; ไม่เพิ่มกราฟหลายสีที่ไม่มีคำถามรองรับ |
| 2.4.6 Security Scorecards: Benchmark Comparison<br>`topic-2-4-scorecards` | แสดงเกณฑ์และผลเทียบ benchmark จาก source เป็น scorecard กระชับ; แยกความหมายจาก dashboard และไม่ invent คะแนนใหม่ |
| 2.4.7 Cybersecurity Reports: Formal Communication<br>`topic-2-4-reports` | แบ่ง report ตามผู้อ่าน วัตถุประสงค์ และข้อค้นพบเดิม; ตัวอย่างหน้าสรุปสั้นพร้อมคำอธิบาย ไม่สร้างรายงานองค์กรใหม่ |
| 2.4.8 The 6-Part Measurement Memory Aid<br>`topic-2-4-memory-aid` | จัด 6 ส่วนเป็นรายการทบทวนที่เชื่อมกลับหัวข้อก่อนหน้า คง mnemonic เดิม; ให้เห็นความต่างและไม่ทำเป็นขั้นตอนบังคับหาก source ไม่ได้ระบุ |

## Objective และ review contract

- `obj-2-1`: 2.1 Plan Governance, Risk, and Compliance (GRC)
- `obj-2-2`: 2.2 Understand redundancy
- `obj-2-3`: 2.3 Understand security awareness
- `obj-2-4`: 2.4 Measure cybersecurity effectiveness
- `domain-2-review` และ review topic IDs: `topic-2-review-scenarios`.

ส่วน review ใช้สถานการณ์/คำถาม/คำตอบ/เหตุผลเดิมครบ แบ่งทีละกรณีและชี้จุดตัดสิน. หากตัวเลือกพร้อมเหตุผลไม่มีในต้นฉบับ ไม่ต้องแต่งตัวเลือกใหม่เพื่อเลียนแบบภาพ ChatGPT. ตาราง keyword เป็นตัวช่วยพร้อมคำอธิบายบริบท ไม่สื่อว่าเห็นคำแล้วเลือกคำตอบได้เสมอ.

## Task A: สร้าง coverage ก่อนเรียบเรียง

- [ ] อ่าน source ทั้งหมดของ Domain และไฟล์ scenarios ที่เกี่ยวข้อง ไม่ถือ metadata 28 หัวข้อว่าเพียงพอแทนการอ่าน.
- [ ] บันทึกแต่ละส่วนของ source: topic + heading/paragraph/table/scenario identifier + ค่าหรือเงื่อนไขสำคัญ + Edit destination anchor + รูปแบบใหม่ + สถานะตรวจ.
- [ ] รวม introduction, HTML examples, formulas, units, figure captions/legend, rows ในตาราง และ summary/review. ไฟล์ scenario export อาจซ้ำ directive ให้ map ความหมายเดียวกัน ไม่เพิ่ม scenario ซ้ำเพราะนับจากสองที่.
- [ ] ใช้สถานะ `mapped` / `rewritten` / `verified` / `issue`; ก่อนทำเสร็จไม่มี source item ที่ไม่มี destination หรือ issue explanation. ถ้าพบต้นฉบับขัดกันให้ลง issue ก่อนแก้ความรู้.

## Task B: ทำเป็น batch ที่ตรวจแยกได้

- [ ] Batch 1: 2.1.1–2.1.6: GRC และ risk register.
- [ ] Batch 2: 2.2.1–2.2.8: BC/DR, BIA, recovery timeline/backup/sites/testing.
- [ ] Batch 3: 2.3.1–2.3.6: culture, awareness และ social engineering.
- [ ] Batch 4: 2.4.1–2.4.8 พร้อม review: metrics/dashboards/scorecards/reports.

หลังแต่ละ batch: ตรวจ source-to-edit ครบ, parse anchors ไม่ซ้ำ, เปิดหน้าจริงอ่านตั้งแต่คำอธิบายถึงผลสรุป, ตรวจเส้น/label/ความหนาแน่น แล้วจึงไป batch ถัดไป. เก็บรูปถ่ายเดิมที่ช่วยสอน; ไม่สร้างภาพ raster ใหม่หรือเปลี่ยน assets โดยไม่มีเหตุจำเป็น.

## Task C: ตรวจ, Independent Review และส่งมอบ

- [ ] Run: `node tools/verify-reading-edit-contract.mjs --domain=2`. ต้องผ่าน source hashes, anchors และ coverage structure.
- [ ] Run: `node tools/build-production.mjs` แล้ว `node tools/verify-reading-edit-browser.mjs --dist --domain=2 --screenshots=artifacts/reading-edit/domain-2`. ตรวจ geometry (`768px`, body `16px`), load errors, anchors/reload, theme และ overflow.
- [ ] ตรวจด้วยตา 1280×800, 1440×900, 1920×1080, light/dark, sidebar เปิด/ปิด รวมถึง `1024px` และ `200%` reflow ว่าเนื้อหาและข้อความใน SVG อ่านชัด ไม่ตัดขอบ/ทับเส้น.
- [ ] ตรวจ Review Focus ทุกข้อและส่งให้ `$educational-content-reviewer` ในบริบทอิสระตรวจครบ 16 มิติ แก้ Blocking (`P0`) และ Significant (`P1`) แบบ inline ใน `domain-2.md`.
- [ ] อัปเดตสถานะใน `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` เป็น `Ready for human acceptance` แล้วรอการอนุมัติจากเจ้าของโครงการ (ไม่ deploy และไม่ลบหน้าเดิม).

## เกณฑ์เสร็จของ Domain

ผู้เรียนอ่านคำอธิบายทีละประเด็นและเชื่อมตัวอย่างกับหลักการได้ ไม่ต้องกวาดสายตาตามภาพกว้างหรืออ่านข้อความแน่นใน cell; สาระต้นฉบับทั้งหมดตามเจอและมีหลักฐานตรวจ source → Edit. จำนวนคำ รูป หรือตารางไม่ต้องเท่าต้นฉบับ. การมี screenshot อย่างเดียวไม่พิสูจน์ความครบทางเนื้อหา.
