# Domain 4: Networking and Cloud Security Concepts Implementation Plan

## Objective reading and authoring unit

Reading Note (Edit) renders one objective and its associated subtopics at a time. The ordered metadata inventory defines the 19 objectives and 124 topics across all five domains. Domain reviews remain separate reading views accessible from the sidebar. Previous and Next replace the view and continue across domain boundaries.

Refine one complete objective at a time. Finish all of its subtopics, explanations, visuals, source coverage, Chrome inspection and independent academic review before proceeding to the next objective. Topic checklists remain evidence within that objective. Preserve existing anchors and the full semantic coverage. Full educational refinement requires owner acceptance of the navigation and authoring standard.


> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. ผู้ใช้เป็นผู้จัดผู้ทำงาน; ไม่ spawn agent จากใบงานนี้. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** แผนภาพเครือข่ายต้องอ่านเส้นทางและขอบเขตได้ โดยลดจำนวนสิ่งในภาพหนึ่งครั้ง; ตารางและเลขพอร์ตยังครบ ไม่ขยายภาพให้กว้างตามจอ

**Architecture:** แก้เฉพาะ Markdown Edit ของ Domain 4 ด้วย markup/CSS contract ส่วนกลาง ใช้ข้อมูลเดิมและ anchors เดิม. รอ foundation และ pilot ก่อนเริ่ม rollout.

**Tech Stack:** Markdown, semantic HTML/CSS, SVG ตามจำเป็น และ parser เดิม ไม่เพิ่ม dependency.

**Authoring Standard (Read First):** [Master Authoring Guide](../../../plans/isc2-cc-2026/reading-edit/MASTER-AUTHORING-GUIDE.md) · Skills: `$educational-visual-explainer` & `$educational-content-reviewer` (`.agents/skills/`) · [Golden Reference Library](../../../plans/isc2-cc-2026/reading-edit/golden-reference-library.md) · [Design](../../specs/2026-12-03-reading-note-edit-design.md) · [124-Topic Tracker](../../../plans/isc2-cc-2026/reading-edit/implementation-tracker.md).

## Global Constraints & Domain Baseline

- **Baseline Status:** `Not started` (`reading-edit/domain-4.md` is an exact untouched copy of `reading/domain-4.md`, 23 topics + 1 review; `4.2.3 DMZ` was tested in isolated authoring lab only). Wait for explicit owner rollout approval before starting Batch 1.
- **Golden Examples for Domain 4:** #5 Defense in Depth, #7 DMZ Architecture & Ordered Firewall Policy (`Demo 06` & `dmz-boundary-after.png`), #9 Technical Artifacts (DNS, HTTP, Routing vs. Firewall Policy). *(All `Pending Human Approval`.)*
- **Typography & Adaptive Freedom:** Application layout stays `768px` centered, body `16px / 1.8`, Sidebar/Top Bar untouched. Network topologies, device glyphs, trust boundaries, and SVG proportions follow Adaptive Visual Design Freedom verified in Chrome (using parser-safe SVG tags only — no `<ellipse>`/`<marker>`/`<defs>`).
- **Editorial Freedom & Academic Preservation:** Preserve all unique academic meaning, inline qualifications, exact port numbers, OSI/TCP-IP mappings, and navigation IDs — not literal source wording. Original sources (`ISC2 Update 2026/Domain 4/`, `content/isc2-cc-2026/reading/domain-4.md`) stay strictly read-only. Any supplemental example must be explicitly labeled `Synthetic` (`RFC 5737`/`RFC 2606`).

## Review Focus

- OSI/TCP-IP mapping และ port/protocol ทุกแถวเดิมตามเจอ เลขไม่เปลี่ยน
- diagram อ่านทุก label ได้ที่ 768 px โดยไม่ย่อ font; flow labels ไม่ทับเส้น
- DMZ/VLAN/segmentation ไม่ถูกอธิบายเป็นการป้องกันทุกอย่างหรือเป็น encryption
- Shared responsibility คงข้อยกเว้นตาม source; ไม่ทำ matrix สวยแต่สรุปผิดว่า cloud ทั้งหมดเหมือนกัน
- ภาษาไทยและศัพท์อังกฤษยาวต้องไม่ล้นเมื่อ pane แคบ/zoom 200%; เนื้อหาเดิมทุกข้อและทุกสถานการณ์ต้องมี coverage mapping.

## Files และ ownership

- Read-only: `ISC2 Update 2026/Domain 4/`, `content/isc2-cc-2026/reading/domain-4.md`, `domain-4.js` และ `domain-4-scenarios.js` ถ้ามี.
- Modify หลังส่วนกลางสร้างสำเนา: `content/isc2-cc-2026/reading-edit/domain-4.md`.
- Create: `docs/plans/isc2-cc-2026/reading-edit/domain-4-coverage.md`.
- QA output: `artifacts/reading-edit/domain-4/`.
- ไม่แก้ CSS/loader/screen/parser/manifest หรือ Markdown ของ Domain อื่น. ต้องการ pattern เพิ่มให้ส่งข้อเสนอผู้ดูแลส่วนกลาง.

## Interfaces

Consumes: markup contract ใน master และ original metadata. Produces: Markdown ที่ `loadDomainReadingEdit(4)` อ่านได้ด้วย parser เดิม มี objective/topic/review IDs เดิมครบ และ coverage report. ไม่สร้าง JS metadata ใหม่.

## แผนจัดเนื้อหาทุกหัวข้อ (23 หัวข้อ)

รักษาสาระ ตัวเลขพอร์ต เงื่อนไข ข้อยกเว้น และสถานการณ์เดิมทุกข้ออย่างครบถ้วน (สามารถเรียบเรียงภาษา ย่อป้ายกำกับภาพ และปรับรูปแบบการนำเสนอได้อย่างอิสระตาม `MASTER-AUTHORING-GUIDE.md`; หากเสริมตัวอย่างประกอบให้ติดป้าย `Synthetic` ชัดเจน). บรรทัดในตารางเป็นแนวทางหลัก ไม่ใช่รายการข้อมูลทั้งหมดที่จะเหลือหลังแก้.

| หัวข้อและ anchor ที่ต้องรักษา | วิธีอธิบายและรูปแบบที่เสนอ |
|---|---|
| 4.1.1 Network Fundamentals & Topologies<br>`topic-4-1-fundamentals-topologies` | แยกพื้นฐานเครือข่ายกับ topologies; แต่ละ topology ใช้ node จำนวนน้อยและตัวอย่างเดิม พร้อมข้อดี/ข้อจำกัด ไม่รวมหลาย topology ในภาพเดียว |
| 4.1.2 OSI 7-Layer Reference Model<br>`topic-4-1-osi-model` | แสดง OSI เป็นเจ็ดแถวกระชับพร้อมหน้าที่และตัวอย่างเดิม; ตามด้วยการเดินทางข้อมูลหนึ่งเหตุการณ์ ไม่ใช้ภาพ stack สูงเกือบเต็มจอ |
| 4.1.3 TCP/IP 4-Layer Architecture Mapping<br>`topic-4-1-tcp-ip-mapping` | เทียบ TCP/IP กับ OSI โดยจัดแถวที่สัมพันธ์กันพร้อมข้อความกำกับ; แยก encapsulation/หน้าที่ตาม source ไม่ลากเส้นจำนวนมากจนสับสน |
| 4.1.4 IPv4 Addressing, Subnetting, Classes & NAT<br>`topic-4-1-ipv4-cidr-nat` | แยก address/subnet/CIDR/classes/NAT เป็นบทอธิบายย่อย; worked example ใช้ IP และค่าคำนวณเดิม แล้วภาพ NAT ก่อน–หลังแยกต่างหาก |
| 4.1.5 IPv6 Architecture, SLAAC & Dual-Stack<br>`topic-4-1-ipv6-architecture` | แบ่งรูปแบบ IPv6 กับ SLAAC/Dual-Stack เป็นช่วง; ใช้ address blocks และการทำงานเดิม พร้อมอธิบายความต่างจาก IPv4 เท่าที่ source มี |
| 4.1.6 Transport Layer Protocols (TCP vs. UDP)<br>`topic-4-1-tcp-vs-udp` | เทียบ TCP/UDP ด้วยเป้าหมาย การทำงาน และกรณีใช้เดิม; handshake เป็นภาพเล็กเฉพาะส่วน ไม่อัดทุกความต่างในลูกศร |
| 4.1.7 Network Ports, Multiplexing & Core Services<br>`topic-4-1-ports-multiplexing` | อธิบาย port ผ่าน service เดิมและการแยก session ก่อนตารางพอร์ต; แบ่ง service ตามกลุ่ม คงหมายเลข/protocol/ข้อควรจำทุกแถว |
| 4.1.8 Network Devices & Security Filtering<br>`topic-4-1-network-devices` | จัดอุปกรณ์ตามบทบาทและสิ่งที่ตรวจ/ส่งต่อ ใช้ packet path เดิมเป็นตัวอย่าง; เทียบ firewall/IDS/IPS และอุปกรณ์อื่นตาม source ทีละคู่ |
| 4.1.9 Wireless Security: Wi-Fi, Bluetooth & VPN<br>`topic-4-1-wireless-security` | แยก Wi-Fi/Bluetooth/VPN เป็นสามช่วง ชี้ช่องทางที่ปกป้องและข้อจำกัด; ใช้ connection diagram เล็กตามกรณีเดิม ไม่รวมเป็นคำว่าปลอดภัยเดียวกัน |
| 4.1.10 Network Threats, Embedded Systems & IoT Security<br>`topic-4-1-network-threats-iot` | แยก threat scenarios จากข้อจำกัด embedded/IoT; ทุกกรณีชี้วิธีโจมตี ผล และการป้องกันจาก source ด้วยภาพก่อน–หลังเท่าที่จำเป็น |
| 4.2.1 Network Segmentation & Blast Radius Reduction<br>`topic-4-2-segmentation-blast-radius` | ใช้เครือข่ายเดิมเทียบ flat กับ segmented ให้เห็นขอบเขตผลกระทบ; แยก caption ว่าอะไรถูกจำกัดและอะไรยังต้องมี control |
| 4.2.2 Firewall Security Zones & Trust Boundaries<br>`topic-4-2-firewall-zones` | แสดง trust boundaries และ policy ระหว่าง zones โดยใช้ระบบเดิม; label allow/deny อยู่ใน HTML ใกล้ภาพ ลดเส้นทับกัน |
| 4.2.3 Demilitarized Zone (DMZ) Architecture<br>`topic-4-2-dmz-architecture` | แสดง Internet/DMZ/Internal ในผังเล็กพร้อม service เดิม; อธิบายการอนุญาตเส้นทางทีละคู่ ไม่วาดทุก packet flow พร้อมกัน |
| 4.2.4 Virtual Local Area Networks (VLANs) & Routing<br>`topic-4-2-vlans-routing` | แสดง VLAN แยกกลุ่มและจุด routing ที่มี policy; แยก logical separation กับการบังคับใช้สิทธิ์ตาม source ไม่ทำให้ VLAN ดูเป็น encryption |
| 4.2.5 Micro-Segmentation & East-West Traffic Control<br>`topic-4-2-microsegmentation` | ใช้ workload เดิมเทียบก่อน–หลังจำกัด east-west traffic; แสดงกฎเฉพาะคู่ที่ต้องสื่อสารพร้อมเหตุผล |
| 4.2.6 Defense in Depth Layered Strategy<br>`topic-4-2-defense-in-depth` | แบ่ง controls ตามบทบาทในเหตุการณ์เดิมเป็นภาพย่อย; อธิบายว่าชั้นช่วยกันอย่างไร ไม่วาดกำแพงใหญ่หลายชั้นที่มีเพียงชื่อ |
| 4.2.7 Zero Trust Architecture (ZTA) in Networking<br>`topic-4-2-zero-trust` | แสดง request → การประเมินเงื่อนไข → ผลตามตัวอย่างเดิม; แยกจากตำแหน่งเครือข่าย ไม่สื่อว่าอยู่ภายในแล้วเชื่อถืออัตโนมัติ |
| 4.3.1 Cloud Computing Foundations & 5 Characteristics<br>`topic-4-3-cloud-characteristics` | เริ่มจากบริการ cloud เดิม แล้วแยกห้าคุณลักษณะพร้อมตัวอย่างที่มีอยู่; ใช้รายการอ่านง่าย ไม่ต้องมีรูปเมฆใหญ่ |
| 4.3.2 Cloud Service Models (IaaS, PaaS, SaaS, FaaS)<br>`topic-4-3-service-models` | จัด IaaS/PaaS/SaaS/FaaS เป็นสี่ช่วงถามว่าผู้ใช้จัดการอะไร; ใช้ stack เปรียบเทียบกระชับพร้อมรายละเอียดเดิมแทน matrix แน่น |
| 4.3.3 The Shared Responsibility Model<br>`topic-4-3-shared-responsibility` | ใช้ responsibility matrix เฉพาะมิติจำเป็นแล้วอธิบายข้อยกเว้นตาม service; เน้นความต่าง provider/customer ไม่อ้างว่าสีใน matrix ใช้ได้ทุกบริการ |
| 4.3.4 Cloud Deployment Models<br>`topic-4-3-deployment-models` | อธิบาย deployment ทีละรูปแบบพร้อมตัวอย่างองค์กรเดิม; แผนภาพเฉพาะขอบเขต/ผู้ใช้ที่แตกต่าง ไม่ใส่ไอคอน cloud ซ้ำจำนวนมาก |
| 4.3.5 Critical Deployment Distinction (Hybrid vs. Multi-Cloud)<br>`topic-4-3-hybrid-vs-multicloud` | เทียบ Hybrid กับ Multi-Cloud ด้วยกรณีเดิมและเส้นแบ่งที่ชัด; หากมีกรณีทับกันใน source ให้แสดง ไม่สร้างคู่ตรงข้ามปลอม |
| 4.3.6 Cloud Network Architecture & Security Controls<br>`topic-4-3-cloud-network-controls` | แยก VPC/subnet/SG/NACL และ controls ตาม source เป็นผังย่อยกับตารางกฎสั้น; คง stateful/stateless และขอบเขตที่เกี่ยวข้อง ไม่แต่ง rule ใหม่ |

## Objective และ review contract

- `obj-4-1`: 4.1 Understand network security
- `obj-4-2`: 4.2 Understand network security architecture
- `obj-4-3`: 4.3 Understand cloud security
- `domain-4-review` และ review topic IDs: `topic-4-review-scenarios`.

ส่วน review ใช้สถานการณ์/คำถาม/คำตอบ/เหตุผลเดิมครบ แบ่งทีละกรณีและชี้จุดตัดสิน. หากตัวเลือกพร้อมเหตุผลไม่มีในต้นฉบับ ไม่ต้องแต่งตัวเลือกใหม่เพื่อเลียนแบบภาพ ChatGPT. ตาราง keyword เป็นตัวช่วยพร้อมคำอธิบายบริบท ไม่สื่อว่าเห็นคำแล้วเลือกคำตอบได้เสมอ.

## Task A: สร้าง coverage ก่อนเรียบเรียง

- [ ] อ่าน source ทั้งหมดของ Domain และไฟล์ scenarios ที่เกี่ยวข้อง ไม่ถือ metadata 23 หัวข้อว่าเพียงพอแทนการอ่าน.
- [ ] บันทึกแต่ละส่วนของ source: topic + heading/paragraph/table/scenario identifier + ค่าหรือเงื่อนไขสำคัญ + Edit destination anchor + รูปแบบใหม่ + สถานะตรวจ.
- [ ] รวม introduction, HTML examples, formulas, units, figure captions/legend, rows ในตาราง และ summary/review. ไฟล์ scenario export อาจซ้ำ directive ให้ map ความหมายเดียวกัน ไม่เพิ่ม scenario ซ้ำเพราะนับจากสองที่.
- [ ] ใช้สถานะ `mapped` / `rewritten` / `verified` / `issue`; ก่อนทำเสร็จไม่มี source item ที่ไม่มี destination หรือ issue explanation. ถ้าพบต้นฉบับขัดกันให้ลง issue ก่อนแก้ความรู้.

## Task B: ทำเป็น batch ที่ตรวจแยกได้

- [ ] Batch 1: 4.1.1–4.1.5: topology/layers/addressing.
- [ ] Batch 2: 4.1.6–4.1.10: transport/ports/devices/wireless/threats.
- [ ] Batch 3: 4.2.1–4.2.7: segmentation/zones/DMZ/VLAN/microsegmentation/Zero Trust.
- [ ] Batch 4: 4.3.1–4.3.6 พร้อม review: cloud models/responsibility/deployment/controls.

หลังแต่ละ batch: ตรวจ source-to-edit ครบ, parse anchors ไม่ซ้ำ, เปิดหน้าจริงอ่านตั้งแต่คำอธิบายถึงผลสรุป, ตรวจเส้น/label/ความหนาแน่น แล้วจึงไป batch ถัดไป. เก็บรูปถ่ายเดิมที่ช่วยสอน; ไม่สร้างภาพ raster ใหม่หรือเปลี่ยน assets โดยไม่มีเหตุจำเป็น.

## Task C: ตรวจ, Independent Review และส่งมอบ

- [ ] Run: `node tools/verify-reading-edit-contract.mjs --domain=4`. ต้องผ่าน source hashes, anchors และ coverage structure.
- [ ] Run: `node tools/build-production.mjs` แล้ว `node tools/verify-reading-edit-browser.mjs --dist --domain=4 --screenshots=artifacts/reading-edit/domain-4`. ตรวจ geometry (`768px`, body `16px`), load errors, anchors/reload, theme และ overflow.
- [ ] ตรวจด้วยตา 1280×800, 1440×900, 1920×1080, light/dark, sidebar เปิด/ปิด รวมถึง `1024px` และ `200%` reflow ว่าเนื้อหาและข้อความใน SVG อ่านชัด ไม่ตัดขอบ/ทับเส้น.
- [ ] ตรวจ Review Focus ทุกข้อและส่งให้ `$educational-content-reviewer` ในบริบทอิสระตรวจครบ 16 มิติ แก้ Blocking (`P0`) และ Significant (`P1`) แบบ inline ใน `domain-4.md`.
- [ ] อัปเดตสถานะใน `docs/plans/isc2-cc-2026/reading-edit/implementation-tracker.md` เป็น `Ready for human acceptance` แล้วรอการอนุมัติจากเจ้าของโครงการ (ไม่ deploy และไม่ลบหน้าเดิม).

## เกณฑ์เสร็จของ Domain

ผู้เรียนอ่านคำอธิบายทีละประเด็นและเชื่อมตัวอย่างกับหลักการได้ ไม่ต้องกวาดสายตาตามภาพกว้างหรืออ่านข้อความแน่นใน cell; สาระต้นฉบับทั้งหมดตามเจอและมีหลักฐานตรวจ source → Edit. จำนวนคำ รูป หรือตารางไม่ต้องเท่าต้นฉบับ. การมี screenshot อย่างเดียวไม่พิสูจน์ความครบทางเนื้อหา.
