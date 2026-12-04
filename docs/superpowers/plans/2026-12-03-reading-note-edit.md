# Reading Note (Edit) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. ผู้ใช้จะจัดผู้ทำงานสองคนเองภายหลัง; ไม่สร้าง agent เพิ่มจากเอกสารนี้. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** จัดเนื้อหาเดิมครบ 5 Domain ให้อ่านและเรียนง่ายตามภาพตัวอย่าง ChatGPT เฉพาะพื้นที่เนื้อหาบนเดสก์ท็อปของ Reading Note (Edit).

**Architecture:** แยกสำเนา Markdown และ loader/cache สำหรับ Edit ใช้ metadata/anchors เดิมแบบอ่านอย่างเดียว กำหนด semantic HTML และ CSS ร่วมที่ scope อยู่ในเนื้อหา จากนั้นแก้ Markdown แยกตาม Domain โดยไม่แตะ shell หรือเนื้อหาของหน้าเก่า.

**Tech Stack:** Vanilla JavaScript ES modules, Markdown parser ปัจจุบัน, semantic HTML/CSS, inline SVG เท่าที่จำเป็น, Node.js และ headless Chrome ตามเครื่องมือเดิม. ไม่เพิ่ม dependency.

**Spec:** [Reading Note Edit design](../specs/2026-12-03-reading-note-edit-design.md)

## Global Constraints

- ทำเฉพาะ Reading Note (Edit); sidebar, topbar, ปุ่ม, ธีม และหน้า Reading Notes เดิมคงพฤติกรรมเดิม.
- เนื้อหา 124 หัวข้อและ review เดิมครบ ไม่เปลี่ยนความรู้ สูตร ตัวเลข หน่วย เงื่อนไข หรือคำตอบของสถานการณ์.
- ใช้คอลัมน์อ่านสูงสุด 768 px ทั้งเปิด/ปิด sidebar; body 16 px/1.8 ตาม typography spec ฉบับล่าสุด.
- ไม่ย่อ SVG ทั้งผืนเพื่อแก้ข้อความแน่น; ไม่ซ่อนเนื้อหาเพื่อให้ผ่านการวัดขนาด.
- รักษา objective/topic/review anchors และ Edit route prefix; อุปกรณ์มือถือยังไม่ใช่งานออกแบบรอบนี้ แต่ห้ามทำเนื้อหาหายเมื่อพื้นที่แคบ.
- ไฟล์เนื้อหาและ metadata เดิม, loader/parser/scenario-component/diagram-generator เดิมเป็น read-only.
- รอผู้ใช้ตรวจแผนและ pilot ก่อนขยายงาน; ไม่ commit หรือ publish จากการวางแผน.

## Review Focus

1. sidebar ปิดแล้ว CSS เดิมอาจขยาย article เป็น 1140 px: วัดบทความทั้งสองสถานะใน browser task ส่วนกลาง.
2. Markdown/raw HTML/scenario directive อาจทำ wrapper หรือ anchors หลุด: parse ทุก domain และตรวจ ID เดิมไม่ซ้ำใน contract task.
3. คำไทย ศัพท์อังกฤษ และ raw log ยาวทำ overflow: browser task ใช้ข้อความจริง + zoom 200% และตรวจ local scroll region.
4. เปลี่ยน source หรือแก้ shared cache โดยไม่ตั้งใจ: hash baseline + loader isolation tests ใน foundation และ final integration.
5. ปรับสั้นลงแล้วข้อมูล/เงื่อนไขหาย: ทุก Domain มี source-to-edit coverage map และตรวจด้วยคนทีละสถานการณ์/สูตร ไม่ใช้จำนวนคำเป็นหลักฐาน.

## ใบงานราย Domain

| Domain | หัวข้อเมนู | เอกสารที่ผู้รับงานต้องอ่าน | ภาระสำคัญ |
|---|---:|---|---|
| 1 Security Principles | 24 | [Domain 1](2026-12-03-reading-note-edit/domain-1.md) | CIA, ความเสี่ยง, สูตร, controls, จริยธรรม |
| 2 Security Governance | 28 | [Domain 2](2026-12-03-reading-note-edit/domain-2.md) | GRC, BC/DR, timeline, metrics |
| 3 IAM Concepts | 16 | [Domain 3](2026-12-03-reading-note-edit/domain-3.md) | JML, permission panel, SoD, access models |
| 4 Networking and Cloud | 23 | [Domain 4](2026-12-03-reading-note-edit/domain-4.md) | layer mapping, network zones, cloud responsibility |
| 5 Security Operations | 33 | [Domain 5](2026-12-03-reading-note-edit/domain-5.md) | crypto, logs/SIEM, IR, evidence, asset/test workflows |

124 คือจำนวนหัวข้อจาก metadata ไม่ใช่จำนวนข้อเท็จจริงทั้งหมด. [Source inventory](2026-12-03-reading-note-edit/source-inventory.json) บันทึก objective/topic/review IDs, source hashes และจำนวน markup เพื่อใช้เริ่มตรวจ.

## ความรับผิดชอบและการแบ่งผู้ทำงาน

ผู้ดูแลงานส่วนกลางหนึ่งคนถือไฟล์ loader, screen, CSS, production manifest และเครื่องมือทดสอบ. ผู้ทำ Domain แก้เฉพาะ Markdown Edit ของตน, coverage report และภาพ QA. ต้องการ pattern ใหม่ให้เสนอผู้ดูแลส่วนกลางก่อน ห้ามต่างคนต่างเพิ่ม global CSS หรือแก้ parser.

ข้อเสนอการแบ่งหลัง pilot: ผู้ทำ A รับส่วนกลาง + Domain 1, 3, 4 (63 หัวข้อ); ผู้ทำ B รับ Domain 2, 5 (61 หัวข้อ). ตัวเลขใกล้กันแต่ไม่รับประกันเวลาเท่ากัน เพราะ Domain 4 มีงานผังและ Domain 5 มีรายละเอียดมาก. ผู้ใช้เปลี่ยนการแบ่งได้ โดยยังรักษา file ownership.

ผู้ใช้สามารถให้ผู้ทำ A ทำ pilot JML/SoD ก่อน แล้วส่งมอบสองหัวข้อนั้นให้ผู้รับ Domain 3 ตรวจต่อได้ ต้องระบุเจ้าของก่อนเริ่ม ไม่แก้ Markdown เดียวกันพร้อมกัน.

## File structure และ interface ที่ตกลงผ่านแผน

| ไฟล์ | หน้าที่ / ผู้รับผิดชอบ |
|---|---|
| `content/isc2-cc-2026/reading-edit/domain-1.md` ถึง `domain-5.md` | สำเนาสาระเดิมที่เรียบเรียงและจัดใหม่ / ผู้ทำแต่ละ Domain |
| `js/core/reading-edit-loader.js` | โหลด metadata เดิม + Markdown Edit, cache แยก / ส่วนกลาง |
| `js/ui/screen-reading-edit.js` | เปลี่ยน import loader เป็น Edit และเพิ่ม class `.reading-edit-article` ที่ article และ wrapper `.reading-edit-content` ใน body เท่านั้น / ส่วนกลาง |
| `css/reading-edit.css` | typography/layout และ patterns ใต้ wrapper; จำกัด article/header เฉพาะ Edit / ส่วนกลาง |
| `tools/production-runtime.mjs` | เพิ่ม loader และ Markdown Edit ทั้งห้าใน allowlist / ส่วนกลาง |
| `tools/reading-edit-loader.test.mjs` | loader/cache/error/isolation tests / ส่วนกลาง |
| `tools/verify-reading-edit-contract.mjs` | parse/anchors/source baseline/coverage structure CLI / ส่วนกลาง |
| `tools/verify-reading-edit-browser.mjs` | เพิ่ม domain selection, geometry และ screenshots จาก script ปัจจุบัน / ส่วนกลาง |
| `docs/plans/isc2-cc-2026/reading-edit/domain-N-coverage.md` | mapping สาระ source → Edit, issues, QA ของ Domain นั้น / ผู้ทำ Domain |

### Loader contract

`loadDomainReadingEdit(domainId: number|string): Promise<ReadingData>` และ `getDomainReadingEditCached(domainId: number|string): ReadingData|null` รวม `clearReadingEditCache(): void` โดย ReadingData มี `id, title, shortTitle, weight, published, objectives, review?, rawMarkdown, renderedHtml` ตามรูปแบบ loader ปัจจุบัน.

ใช้ metadata exports เดิมจาก `reading/domain-N.js`; อ่านเนื้อหาจาก `reading-edit/domain-N.md` อย่างชัดเจน. cache ใหม่ไม่ใช้ Map ของ loader เดิม. เมื่อโหลดไฟล์ Edit ล้มเหลว แสดง error ที่อ่านได้ในพื้นที่เนื้อหาและไม่แสดง HTML เดิมราวกับโหลดสำเร็จ. invalid domain มี `published:false` ตามพฤติกรรมเดิม. Node/browser paths ต้องได้เนื้อหาฉบับเดียวกัน.

ใน screen สามารถ import functions ใหม่เป็น alias `loadDomainReading/getDomainReadingCached` เพื่อลดการแก้ routing. loading/error UI อยู่ในบทความ ไม่เพิ่ม control บน topbar.

### Markup contract สำหรับผู้ทำ Domain

root ของเนื้อหาที่ screen เพิ่มคือ `.reading-edit-content`; ผู้ทำ Markdown ไม่สร้าง root นี้ซ้ำ. CSS variables ใหม่ตั้งใต้ root นี้ ไม่ใต้ `:root`.

| class | ใช้กับ / ความหมาย |
|---|---|
| `.re-example` | `<section>` หรือ `<figure>` รวมตัวอย่างที่มีชื่อหัวข้อ |
| `.re-compare` + `.re-compare-item` | กลุ่มเปรียบเทียบสองฝั่ง; แคบแล้วเรียงลง |
| `.re-before-after` | กลุ่มก่อน–หลัง มีข้อความกำกับแต่ละช่วง |
| `.re-permissions` + `.re-permission-row` | แสดงสิทธิ์หนึ่งรายการต่อแถว |
| `.re-status` + `.is-allowed/.is-denied/.is-revoked` | สถานะที่มีข้อความ ไม่ใช้สีอย่างเดียว |
| `.re-steps` + `.re-step` | `<ol>` เฉพาะกระบวนการจริง; list ธรรมดาสำหรับหมวดหมู่ |
| `.re-worked-example` | ตัวแปร → แทนค่า → ผล → ตีความ |
| `.re-table` | `<table>` มี caption/headers ตามข้อมูลที่เทียบ |
| `.re-log-summary` | ฟิลด์จาก log พร้อมเหตุผล/ผลลัพธ์ |
| `.re-raw-log` | `<div role="region" aria-label="..." tabindex="0"><pre><code>...</code></pre></div>` |
| `.re-figure` | `<figure>` มี `<figcaption>` เป็นคำอธิบายจุดที่ควรมอง |
| `.re-takeaway` | ข้อสรุปสั้น 1–2 ประโยค |

ไม่ใช้ inline script/style/event handlers. ใช้ tags ที่ parser รองรับ. SVG ใส่ `role="img"` + `aria-label` หรือผูกกับ caption HTML; ไอคอนตกแต่ง `aria-hidden="true"`. ID ภายใน SVG ต้องไม่ชนกัน โดย prefix domain/topic. ไม่มี library/icon dependency ใหม่.

## Task 1: Foundation และ isolation — ผู้ดูแลส่วนกลาง

**Files:** loader, screen Edit, CSS Edit, allowlist, loader tests, contract verifier ตามตาราง; สร้าง Markdown Edit ทั้งห้าเป็นสำเนาเริ่มต้น. ไม่แก้ source เดิม.

**Consumes:** source inventory, metadata modules เดิม และ `parseMarkdown(markdown)`.
**Produces:** loader API และ markup contract ด้านบน พร้อม Edit content isolation ใช้งานจริง.

- [ ] เขียน loader tests ที่พิสูจน์ว่า Edit/เดิมโหลดคนละ Markdown และ clear/cache แต่ละฝั่งไม่เปลี่ยนอีกฝั่ง; mock failed fetch ต้องได้ error. รัน `node --test tools/reading-edit-loader.test.mjs` ให้เห็น fail ที่ชี้ส่วนใหม่ที่ยังไม่มี.
- [ ] สร้างสำเนา Markdown Edit ทั้งห้า และ loader ใหม่ตาม interface. เปลี่ยนเฉพาะ screen Edit ให้โหลดฉบับใหม่; เพิ่ม `.reading-edit-content` ที่ body และ `.reading-edit-article` ที่ article เพื่อจัด header ให้อยู่คอลัมน์เดียวกัน.
- [ ] ทำ CSS patterns ร่วมและแก้ specificity ที่ปัจจุบันขยายบทความเมื่อ sidebar ปิด. คง controls/layout shell เดิมทุกจุด.
- [ ] เพิ่ม runtime allowlist สำหรับ loader และ Markdown ทั้งห้า; ไม่พึ่งการมีไฟล์อยู่ใน root เพียงอย่างเดียว.
- [ ] สร้าง contract verifier รองรับ `--domain=N` หรือไม่ใส่เพื่อครบ 5; ตรวจ original hashes, expected anchor uniqueness และ coverage row ทุก topic. หาก fail ต้อง exit nonzero; การตรวจนี้ไม่อ้างว่าพิสูจน์ความเท่ากันทางความหมายอัตโนมัติ.
- [ ] รัน loader tests, contract verifier และ production build ให้ผ่าน; ทดลองทั้ง Node path กับ browser path.

## Task 2: Pilot วิธีสอน — ผู้ดูแลส่วนกลางกับเจ้าของ Domain

**Files:** Edit Domain 1, Edit Domain 3, coverage reports, browser verifier; CSS ส่วนกลางตามความจำเป็น.
**Consumes:** Task 1 patterns.
**Produces:** ตัวอย่างจริงสำหรับให้ผู้ใช้รับทิศทางก่อนทำซ้ำทั้ง 124 หัวข้อ.

- [ ] จัด D1 `core-concepts`, `cia-triad`, `authorization-accounting`, `quantitative-risk` และ D3 `jml-lifecycle`, `sod` ตามใบงาน. กรณีเหล่านี้ครอบคลุม prose/table/ภาพ/Log/สูตร/ขั้นตอน.
- [ ] เพิ่ม browser assertions: คอลัมน์ ≤768 px และ centered ใน pane, เปิด/ปิด sidebar ความกว้างไม่เปลี่ยนเมื่อ pane มีที่พอ, content body 16 px, ไม่มี page overflow, ไม่มี console/CSP/network error.
- [ ] screenshot pilot 1280/1440/1920 ทั้งสองธีมและสถานะ sidebar; ตรวจ zoom 200% และความกว้าง 1024 ให้ยังอ่านถึงทุกข้อมูล.
- [ ] ทำรายการเทียบข้อความ/ตัวเลข/สูตร/สถานการณ์เดิมกับ Edit. ตรวจจุด label ติดเส้นด้วยตา ไม่ใช้ screenshot existence เป็นเกณฑ์ผ่าน.
- [ ] ส่งภาพและ coverage ให้ผู้ใช้ตรวจความสบายตาและวิธีสอนก่อนขยาย. ปรับมาตรฐานร่วมรอบเดียวให้ชัด แล้วแจ้งผู้ทำ Domain ทั้งสองคน.

## Tasks 3–7: Domain 1 ถึง 5

แต่ละ Task เป็น deliverable ที่ตรวจแยกได้ ใช้ใบงานตามตารางด้านบนและ checklist ในไฟล์นั้น. ทำตาม batches ภายใน Domain ไม่ส่งทั้งก้อนโดยไม่มี QA ระหว่างทาง.

**Consumes:** patterns ที่ผ่าน pilot, original source แบบ read-only, objective/topic IDs ใน inventory.
**Produces:** `reading-edit/domain-N.md` ที่ครบสาระ + coverage + screenshots. ไม่มี export/metadata ใหม่จากผู้ทำ Domain.

- [ ] inventory สาระละเอียดของ Domain ก่อนเรียบเรียง รวม HTML examples, scenario exports/directives, สูตร, ตาราง, ข้อยกเว้น และรูปถ่ายที่เป็นประโยชน์.
- [ ] ทำ batches ตามใบงานและตรวจ coverage ก่อนย้าย batch ถัดไป.
- [ ] รัน `node tools/verify-reading-edit-contract.mjs --domain=N` และ `node tools/verify-reading-edit-browser.mjs --domain=N --screenshots=artifacts/reading-edit/domain-N` หลังส่วนกลางเพิ่ม CLI ให้แล้ว.
- [ ] ส่ง coverage/ภาพ/ปัญหาที่ยังไม่ตัดสินให้ผู้ดูแลส่วนกลาง ตรวจเนื้อหาที่เสี่ยงโดยเทียบต้นฉบับจริง.

## Task 8: Integration และตรวจรักษาหน้าเดิม — ผู้ดูแลส่วนกลาง

**Files:** integration tools/coverage และ allowlist เท่าที่จำเป็น. ไม่แก้เนื้อหา Domain ของอีกผู้ทำขณะยังทำงานอยู่.
**Consumes:** Domain deliverables ทั้งห้า.
**Produces:** หลักฐานตรวจครบและ Edit พร้อมให้ผู้ใช้เรียนลอง; ยังไม่ลบหน้าเก่า.

- [ ] รัน `node tools/verify-reading-edit-contract.mjs` และ loader tests ให้ผ่านครบ 5.
- [ ] รัน browser verifier ทุก Domain ที่ 1280/1440/1920 ตาม matrix; ตรวจต้น–กลาง–ท้าย, รูปที่ซับซ้อน, raw log, ตาราง และสูตรที่มีจริง. ตรวจ sidebar anchor scroll, scroll spy, refresh, Back/Forward, theme, กลับ versions และสลับเดิม/Edit.
- [ ] รัน `node tools/verify-reading-persistence.mjs` (baseline เดิม 20/20), `node tools/build-production.mjs`, `node tools/verify-production-output.mjs`, `node --test tools/production-packaging.test.mjs` และ `node --test tools/verify-delivery-headers.test.mjs`.
- [ ] ให้ headless browser เปิดจาก `dist/` ด้วย เพื่อจับไฟล์ Edit ที่ตก allowlist. ตรวจ CSP โดยไม่เพิ่ม `unsafe-inline`/`unsafe-eval`.
- [ ] ตรวจ hashes หน้าเดิมและ diff ของไฟล์ร่วม; UI เดิมต้องไม่เปลี่ยนจากงานนี้.
- [ ] สรุปสิ่งที่ผ่านและคงค้างอย่างตรงไปตรงมา ให้ผู้ใช้ตรวจครบก่อนตัดสินใจแทนที่หน้าเดิม.

## Known baseline และการรายงาน

`verify-reading-notes-foundation.mjs` รอบก่อนผ่าน 7/9: ยังมี assertion เรื่อง unpublished domain และจำนวนข้อสอบเดิม 583 ขณะที่ registry มี 620. บันทึกไว้เป็น baseline ไม่ถือเป็นเหตุให้ปรับข้อมูลหรือแก้หน้าเก่าในงานนี้. หากมี failure ใหม่ต้องสืบจาก diff ไม่เหมารวมว่าเป็นของเก่า.

งานวางแผนนี้ตรวจเฉพาะเอกสาร/coverage ของแผน ไม่อ้างว่า UX ใหม่หรือเครื่องมือทดสอบที่เสนอถูก implement แล้ว. เอกสาร review/coverage ที่ผู้ทำ Domain สร้างต้องแยก `ตรวจแล้ว`, `รอตรวจ`, `ปัญหา` ชัดเจน.

## การเริ่มงานหลังผู้ใช้ตรวจแผน

ส่ง master plan + design + ใบงานของ Domain ที่รับให้ผู้ทำแต่ละคน. เริ่ม Task 1 ก่อน แล้ว Task 2 pilot. หลังผ่าน pilot จึงใช้ ownership ที่ผู้ใช้เลือกทำแต่ละ Domain; ทุกการเปลี่ยน pattern ร่วมต้องผ่านผู้ดูแลส่วนกลาง. การลบหน้าเก่าหรือ deploy ไม่ได้รวมอยู่ในการรับแผนนี้.

## Educational authoring workflow

Before revising a topic, invoke `$educational-visual-explainer`. The [research and renderer audit](../../plans/isc2-cc-2026/reading-edit/educational-research.md) explains the tool choices. Use the five Domain 1 topics as examples of reasoning and format choice. The educational pilot acceptance applies to that set before any rollout.

## Authoring capability enhancement

Use the [Domain authoring workflow](../../plans/isc2-cc-2026/reading-edit/authoring-workflow.md) and invoke `$educational-content-reviewer` from a separate review context after authoring. The [isolated evaluation](../../plans/isc2-cc-2026/reading-edit/authoring-lab-results.md) tests technical representations and nine paired excerpts without writing any production lesson. The rollout gate remains owner acceptance.
