import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Runtime reads these excerpts only when a local QA process requests the lab.
// Each replacement preserves the existing excerpt except for explicitly recorded wording changes.
const cases = [
  {
    name: 'core-concepts', domain: 1, anchor: 'topic-1-1-core-concepts', stop: '<div id="topic-1-1-cia-triad"',
    pivot: '#### แยกสิ่งที่มีค่าออกจากสิ่งที่อาจทำให้เสียหาย',
    add: 'หลักที่ใช้แยกคำศัพท์คือดูว่าเรากำลังพูดถึง **สิ่งที่มีค่า แหล่งอันตราย จุดอ่อน หรือผลที่อาจเกิด** ให้ลองแยกจากเหตุการณ์เดียวก่อน แล้วใช้รายการคำศัพท์ด้านล่างทบทวนความหมาย'
  },
  {
    name: 'cia-triad', domain: 1, anchor: 'topic-1-1-cia-triad', stop: '<div id="topic-1-1-identification-authentication"',
    pivot: '#### 1. Confidentiality',
    add: 'ลองเปลี่ยนผลในกรณีสมมติทีละอย่าง ถ้าเวชระเบียนถูกต้องและเปิดได้ทันเวลา แต่คนที่ไม่มีสิทธิ์อ่านได้ ผลที่เห็นโดยตรงคือ **Confidentiality** ถ้าค่ากรุ๊ปเลือดถูกเปลี่ยนโดยไม่ได้รับอนุญาต ข้อมูลที่เชื่อถือไม่ได้จึงเป็นเรื่อง **Integrity**'
  },
  {
    name: 'authorization-accounting', domain: 1, anchor: 'topic-1-1-authorization-accounting', stop: '<div id="topic-1-1-privacy-data-protection"',
    pivot: '<ul class="re-log-summary re-rows">',
    add: 'ให้สังเกตว่า <code>ACTION</code> บอกสิ่งที่ผู้ใช้ขอทำ ส่วน <code>STATUS</code> บอกผลที่ระบบบันทึกไว้ คำว่า <code>READ</code> จึงปรากฏได้ทั้งในรายการที่สำเร็จและรายการที่ถูกปฏิเสธ การยืนยันตัวตนของทั้งสองคนมาจากข้อมูลในสถานการณ์ ไม่ได้สรุปจากสองบรรทัดนี้'
  },
  {
    name: 'quantitative-risk', domain: 1, anchor: 'topic-1-2-quantitative-risk', stop: '<div id="topic-1-2-risk-lifecycle"',
    pivot: 'สองกรณีนี้มี **SLE เท่ากัน**',
    add: 'ตรวจหน่วยก่อนตัดสินใจ: **เงินต่อเหตุ × เหตุต่อปี = เงินต่อปี** ถ้าโจทย์ถามผลต่อครั้ง ให้หยุดที่ SLE แล้วใช้ ARO ต่อเมื่อโจทย์ถามค่าเฉลี่ยต่อปี'
  },
  {
    name: 'overlapping-controls', domain: 1, anchor: 'topic-1-4-overlapping-controls', stop: '<section id="obj-1-5"',
    pivot: '### 1.4.3 Contextual & Overlapping Controls',
    add: 'ก่อนเลือกคำตอบ ให้แยกให้ได้ว่าโจทย์ถามว่า **มาตรการเป็นชนิดไหน** หรือถามว่า **มาตรการทำอะไร** เช่น Firewall ยังอยู่ในหมวด Technical ทั้งตอนสกัดกั้นแพ็กเก็ตและตอนบันทึกเหตุที่ใช้ตรวจจับ'
  },
  {
    name: 'recovery-metrics', domain: 2, anchor: 'topic-2-2-rto-rpo', stop: '#### ความหมายและข้อแตกต่างของ 4 ตัวชี้วัดการกู้คืน',
    pivot: '<figure class="re-figure">',
    add: 'ให้ยึด **17:00 น. เป็นจุดเกิดเหตุเดียวกัน** แล้วถามทีละข้อ ย้อนกลับไป 16:30 น. เพื่อหาขอบเขตของข้อมูลที่ยอมสูญเสียได้ (RPO) จากนั้นมองไปข้างหน้าถึง 18:00 น. เพื่อหาเส้นตายของการกู้คืนระบบ (RTO) ตัวอย่างสมมติว่าจุดสำรอง 16:30 น. กู้ได้จริง แต่เวลา 18:00 น. เป็นเพียงเป้าหมาย'
  },
  {
    name: 'dmz-boundary', domain: 4, anchor: 'topic-4-2-dmz-architecture', stop: 'รูปแบบการติดตั้ง DMZ:',
    pivot: '<div class="reading-semantic-diagram" data-diagram="dmzFirewallArchitecture"></div>',
    add: 'อ่านภาพจาก **ขอบเขตนโยบาย** สองด้าน ด้านนอกกำหนดว่าคำขอสาธารณะไปถึงบริการใดใน DMZ เช่น HTTPS ไปยังเว็บ ด้านในกำหนดว่าอะไรไปถึงเครือข่ายภายในได้ การอนุญาตด้านแรกจึงไม่ใช่การอนุญาตข้ามด้านที่สอง'
  },
  {
    name: 'hashing-integrity', domain: 5, anchor: 'topic-5-1-hashing-digital-signatures', stop: 'Password Hashing และบทบาทของ Salt:',
    pivot: '<section class="reading-definition-unit">',
    add: 'แยกสองคำถามก่อน ถ้าต้องการอ่านเนื้อหาเดิมกลับจากข้อมูลที่ถูกซ่อนไว้ ต้องอาศัยการถอดรหัสด้วยกุญแจตามอัลกอริทึม ถ้าต้องการตรวจว่าไฟล์ที่ได้รับตรงกับไฟล์อ้างอิง ให้เทียบค่า **Digest** จากอัลกอริทึมเดียวกันกับค่าจากแหล่งที่เชื่อถือได้'
  },
  {
    name: 'logging-monitoring', domain: 5, anchor: 'topic-5-2-logging-telemetry-audit', stop: '6 แหล่ง Log สำคัญในระบบไอที',
    pivot: '- **ข้อสรุปสำคัญ:**',
    add: 'ในกรณีนี้เรามีหลักฐานสองระดับ **Log หนึ่งรายการ** บอกว่ามีการปฏิเสธคำขอ ส่วน **การเฝ้าระวัง** ใช้เหตุการณ์หลายรายการกับเงื่อนไขเวลาเพื่อให้ผลเป็น alert รายการเดียวจึงไม่ยืนยันจำนวนครั้งทั้งหมด และ alert ยังเป็นผลของกฎที่ต้องตรวจสอบต่อ'
  }
];

const appendix = {
  name: 'artifact-formats', domain: 1,
  after: `### รูปแบบหลักฐานและผลลัพธ์ · ตัวอย่างสังเคราะห์

#### Log หนึ่งรายการบอกอะไรได้

บันทึกจำลองนี้ระบุการปฏิเสธคำขอหนึ่งครั้ง เวลาอยู่ใน UTC ยังสรุปจำนวนเหตุการณ์ทั้งหมดหรือตัวตนของผู้ใช้จากบรรทัดนี้ไม่ได้

<div class="re-raw-log" tabindex="0" role="region" aria-label="ตัวอย่าง Log แบบ JSON">

\`\`\`json
{"ts":"2026-09-01T10:15:00Z","source":"gateway.example.test","action":"deny","event_id":"demo-27","resource":"example-document","outcome":"request_rejected"}
\`\`\`

</div>

#### PowerShell · คำสั่งและผลลัพธ์

บรรทัดที่มี prompt คือคำสั่งที่ผู้ใช้ป้อน ส่วน <code>Path</code> เป็นชื่อคอลัมน์ของผลลัพธ์ ตัวอย่างนี้แสดงตำแหน่งปัจจุบันในห้องทดลอง

<div class="re-raw-log" tabindex="0" role="region" aria-label="ตัวอย่าง PowerShell ที่อ่านตำแหน่งปัจจุบัน">

\`\`\`text
PS C:\\Lab> Get-Location

Path
----
C:\\Lab
\`\`\`

</div>

#### HTTP/1.1 · แยกคำขอกับผลตอบกลับ

<code>Host</code> ระบุปลายทางที่ขอ ส่วน <code>200 OK</code> เป็นสถานะที่เซิร์ฟเวอร์ตอบกลับ <code>Content-Length: 2</code> คือความยาวของ body ตัวอย่าง <code>OK</code> สองไบต์เมื่อไม่มี newline ต่อท้าย ทั้งสองข้อความมีบรรทัดว่างจบส่วน headers ภาพนี้ถอดรูปแบบให้อ่านบนหน้าเว็บ ตัวคั่นบรรทัดบนสายจริงเป็น CRLF

<div class="re-raw-log" tabindex="0" role="region" aria-label="ตัวอย่างคำขอ HTTP">

\`\`\`http
GET /status HTTP/1.1
Host: example.test


\`\`\`

</div>

<div class="re-raw-log" tabindex="0" role="region" aria-label="ตัวอย่างผลตอบกลับ HTTP">

\`\`\`http
HTTP/1.1 200 OK
Content-Length: 2

OK
\`\`\`

</div>
`
};

const compactDmz = `<figure class="re-figure">
<svg class="reading-diagram-svg" viewBox="0 0 640 170" role="img" aria-label="อินเทอร์เน็ตไปถึงบริการสาธารณะใน DMZ ตามไฟร์วอลล์ด้านนอก ขอบเขตด้านในมีนโยบายแยกต่างหาก">
<rect x="12" y="48" width="143" height="84" rx="8" fill="var(--panel-2)" stroke="var(--line)"></rect>
<rect x="248" y="48" width="143" height="84" rx="8" fill="var(--panel-2)" stroke="var(--blue)"></rect>
<rect x="485" y="48" width="143" height="84" rx="8" fill="var(--panel-2)" stroke="var(--line)"></rect>
<line x1="201" y1="27" x2="201" y2="148" stroke="var(--text-muted)" stroke-dasharray="5 4"></line>
<line x1="441" y1="27" x2="441" y2="148" stroke="var(--text-muted)" stroke-dasharray="5 4"></line>
<path d="M 155 90 H 242 M 234 84 L 242 90 L 234 96" stroke="var(--blue)" stroke-width="2" fill="none"></path>
<text x="84" y="83" text-anchor="middle" fill="var(--text)" font-size="17">Internet</text>
<text x="84" y="108" text-anchor="middle" fill="var(--text)" font-size="14">เครือข่ายภายนอก</text>
<text x="320" y="83" text-anchor="middle" fill="var(--text)" font-size="17">DMZ</text>
<text x="320" y="108" text-anchor="middle" fill="var(--text)" font-size="14">บริการสาธารณะ</text>
<text x="556" y="83" text-anchor="middle" fill="var(--text)" font-size="17">Internal</text>
<text x="556" y="108" text-anchor="middle" fill="var(--text)" font-size="14">ระบบงานและข้อมูล</text>
<text x="201" y="20" text-anchor="middle" fill="var(--text)" font-size="13">External Firewall</text>
<text x="441" y="20" text-anchor="middle" fill="var(--text)" font-size="13">Internal Firewall</text>
</svg>
<figcaption>เส้นประคือขอบเขตที่ไฟร์วอลล์บังคับใช้นโยบาย ลูกศรแสดงเฉพาะตัวอย่างคำขอ HTTPS ที่นโยบายอนุญาตให้ไปถึงเว็บใน DMZ การอนุญาตนี้ไม่ได้สร้างเส้นทางตรงถึงระบบภายใน</figcaption>
</figure>`;

export function loadAuthoringCases(root, selected) {
  const includes = name => !selected || selected.includes(name);
  const examples = cases.filter(({ name }) => includes(name)).map(({ name, domain, anchor, stop, pivot, add }) => {
    const path = `content/isc2-cc-2026/reading-edit/domain-${domain}.md`;
    const raw = readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n');
    const index = raw.indexOf(`id="${anchor}"`);
    const end = raw.indexOf(stop, index + 1);
    assert.ok(index >= 0 && end > index, `Missing source bounds for ${anchor}`);
    let before = raw.slice(raw.lastIndexOf('\n', index) + 1, raw.lastIndexOf('\n', end) + 1).trim();
    // Text cutoffs can fall inside a heading nested in a new, empty section.
    before = before.replace(/(?:\n<section[^>]*>\s*)+$/, '').trimEnd();
    const sectionStarts = (before.match(/<section\b/g) || []).length;
    const sectionEnds = (before.match(/<\/section>/g) || []).length;
    if (sectionEnds > sectionStarts) {
      before = before.replace(/<\/section>\s*$/, '').trimEnd();
    }
    const position = before.indexOf(pivot);
    assert.ok(position >= 0, `Missing teaching insertion point for ${anchor}`);
    const where = name === 'overlapping-controls' ? before.indexOf('\n', position) + 2 : position;
    const focus = '<div id="lab-change"></div>\n\n';
    const addition = pivot.startsWith('- ') ? '' : focus + add + '\n\n';
    let after = addition
      ? before.slice(0, where) + addition + before.slice(where)
      : before + '\n\n' + focus + add;
    // Explicitly reviewed lab wording. Source files retain their archived claims.
    if (name === 'dmz-boundary') after = after.replace(
      'ผู้โจมตีจะติดอยู่เพียงใน DMZ และไม่สามารถเข้าถึงเครือข่ายภายในหรือฐานข้อมูลหลักได้โดยตรง',
      'นโยบายที่บังคับใช้ช่วยจำกัดเส้นทางตรงจาก DMZ ไปยังเครือข่ายภายในและฐานข้อมูลหลัก');
    if (name === 'dmz-boundary') after = after
      .replace('ป้าย Policy Ports ในภาพไม่ใช่การกำหนดให้ทุก DMZ เปิดพอร์ตเหมือนกัน', 'พอร์ตในตัวอย่างขึ้นกับบริการและนโยบายของระบบนั้น')
      .replace(pivot, compactDmz + '\n\nเขตภายในอาจมีฐานข้อมูล, Active Directory, ERP/HR และเครื่องพนักงาน ตัวอย่างการตรวจด้านนอกคือ stateful packet filtering ส่วนไฟร์วอลล์ด้านในอาจใช้ ACL ที่เข้มงวดและตรวจทราฟฟิกเชิงลึกตามนโยบายและความสามารถของอุปกรณ์');
    if (name === 'hashing-integrity') after = after
      .replace('หากค่าตรงกันแสดงว่าไฟล์ไม่ถูกมัลแวร์ดัดแปลงระหว่างทาง',
        'หากค่าตรงกับค่าอ้างอิงที่เชื่อถือได้ ผลนี้สนับสนุนว่าไฟล์ที่ได้รับตรงกับไฟล์อ้างอิง แต่ไม่ยืนยันว่าไฟล์ต้นทางปลอดภัย')
      .replace('เช่น เปลี่ยนตัวพิมพ์เล็กเป็นตัวพิมพ์ใหญ่ หรือเติมจุด', 'เช่น สลับบิตหนึ่งจาก 0 เป็น 1 โดยคงความยาวของข้อมูลเดิม')
      .replace('สามารถถอดรหัสกลับมาเป็นข้อความเดิมได้เสมอเมื่อมีกุญแจ', 'ออกแบบให้ผู้รับถอดข้อมูลกลับได้เมื่อใช้กุญแจและพารามิเตอร์ที่ถูกต้องกับ ciphertext ที่สมบูรณ์');
    if (name === 'logging-monitoring') after = after
      .replace('โดยระบุวัน เวลา (Timestamp), บัญชีผู้ใช้, หมายเลข IP, และเหตุการณ์ที่เกิดขึ้น', 'โดยมักระบุวันเวลา (Timestamp) และเหตุการณ์ รวมถึงบัญชีผู้ใช้หรือหมายเลข IP เมื่อแหล่งข้อมูลมีฟิลด์นั้น')
      .replace('จากข้อมูล Log เหล่านั้นอย่างต่อเนื่องในเวลาจริง', 'จาก Log หรือข้อมูลโทรมาตรอื่น ทั้งแบบต่อเนื่องและตามรอบที่กำหนด');
    if (name === 'recovery-metrics') after = after.replace(
      /<figure class="re-figure">[\s\S]*?<\/figure>/, `| จุดเวลา | ความหมายในตัวอย่าง |
|---|---|
| **16:30 น.** | จุดสำรองที่กู้คืนได้ ขอบเขตย้อนหลัง 30 นาทีตาม RPO |
| **17:00 น.** | ระบบหยุดให้บริการ จุดเริ่มวัดทั้งสองด้าน |
| **18:00 น.** | เป้าหมายระบบพร้อมใช้งานภายใน RTO 1 ชั่วโมง ยังต้องเผื่อเวลาก่อน MTD |`);
    return { name, domain, path, anchor, before, after };
  });
  const bcPath = 'content/isc2-cc-2026/reading-edit/domain-2.md';
  const raw = readFileSync(new URL(bcPath, root), 'utf8').replaceAll('\r\n', '\n');
  const start = raw.indexOf('<div id="topic-2-2-bc-vs-dr"');
  const end = raw.indexOf('<div id="topic-2-2-rto-rpo"', start + 1);
  assert.ok(start >= 0 && end > start, 'Missing BC/DR source bounds');
  const bcDr = { name: 'bc-dr-editorial', domain: 2,
    before: raw.slice(start, end).trim(),
    after: readFileSync(new URL('docs/plans/isc2-cc-2026/reading-edit/semantic-transformation-bc-dr.md', root), 'utf8') };
  const rawFences = text => [...text.matchAll(/^```[^\n]*\n([\s\S]*?)^```/gm)].map(match => match[1]);
  const appendixBefore = appendix.after
    .replace(/^บันทึกจำลองนี้.*$/m, 'หลักฐานแบบ JSON มีเวลา แหล่งบันทึก และผลลัพธ์ของเหตุการณ์ที่บันทึก')
    .replace(/^บรรทัดที่มี prompt.*$/m, 'ตัวอย่างผลการเรียกคำสั่ง PowerShell ที่แสดง path ปัจจุบัน')
    .replace(/^<code>Host<\/code> ระบุ.*$/m, 'ตัวอย่างคำขอและผลตอบกลับ HTTP/1.1 พร้อมส่วน header และ body');
  assert.notEqual(appendixBefore, appendix.after, 'Artifact explanation must change between versions');
  assert.deepEqual(rawFences(appendixBefore), rawFences(appendix.after), 'Artifact punctuation or line structure changed');
  assert.equal(rawFences(appendix.after).length, 4, 'Expected JSON, terminal, HTTP request, and HTTP response');
  return [...examples, bcDr, { ...appendix, before: appendixBefore }].filter(({ name }) => includes(name));
}
