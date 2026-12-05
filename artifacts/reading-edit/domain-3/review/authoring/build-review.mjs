// Generates the Domain 3 Review slice of content/isc2-cc-2026/reading-edit/domain-3.md and splices it
// from <section ... id="domain-3-review"> to the end of the file. Agent 03 authoring tool.
// Usage: node build-review.mjs <domain-3.md> [--dry]
import fs from 'node:fs';
import { icon } from './icons-review.mjs';

const I = (name, size = 20, tone = 'blue', mt) => icon(name, size, tone, mt);

// ---------- semantic spacing (tokens from css/reading-edit.css; px where no token matches) ----------
const H3 = (id, ic, text, first = false) => first
  ? `<h3 id="${id}" style="display:flex;align-items:center;gap:10px;margin-top:var(--space-xl)">${I(ic, 24, 'blue')}<span>${text}</span></h3>`
  : `<h3 id="${id}" style="display:flex;align-items:center;gap:10px;margin-top:56px;padding-top:var(--space-lg);border-top:1px solid var(--line)">${I(ic, 24, 'blue')}<span>${text}</span></h3>`;
const LEADP = t => `<p style="margin-block:var(--space-sm) var(--space-md)">${t}</p>`;
const P = (t, mb = 'var(--space-md)') => `<p style="margin:0 0 ${mb}">${t}</p>`;
const PAIR = (id, title, body) => `<div data-review-pair="${id}" style="margin-top:36px">\n<h4 style="margin:0 0 var(--space-sm)">${title}</h4>\n${body}\n</div>`;
const LINE = (ic, tone, label, text, size = 24) =>
  `<p style="display:flex;gap:10px;align-items:flex-start;margin:0 0 var(--space-md)">${I(ic, size, tone, 2)}<span><strong>${label}</strong> ${text}</span></p>`;
const NOTE = (ic, text, tone = 'dim') => `<p style="display:flex;gap:10px;align-items:flex-start;margin:var(--space-sm) 0 0;color:var(--text-dim);font-size:var(--re-support-size)">${I(ic, 18, tone, 3)}<span>${text}</span></p>`;
const GROUP = (items, minCol = 220) => `<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,${minCol}px),1fr));gap:var(--space-md) var(--space-xl);margin:var(--space-sm) 0 0">\n${items.map(it =>
  `<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">\n<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)">${it.icon ? I(it.icon, 22, it.tone || 'blue') : ''}<strong>${it.title}</strong></p>\n${(Array.isArray(it.body) ? it.body : [it.body]).map((b, i, a) => `<p style="margin:0 0 ${i === a.length - 1 ? '0' : 'var(--space-xs)'}">${b}</p>`).join('\n')}\n</div>`).join('\n')}\n</div>`;
const BOXED = items => `<div class="re-compare" style="margin:var(--space-sm) 0 0">\n${items.map(it => `<div class="re-compare-item">\n<p style="margin:0 0 var(--space-xs)"><strong>${it.title}</strong></p>\n${it.body.map((b, i, a) => `<p style="margin:0 0 ${i === a.length - 1 ? '0' : 'var(--space-xs)'}">${b}</p>`).join('\n')}\n</div>`).join('\n')}\n</div>`;
const ROWS = items => `<ul class="re-rows" style="margin:var(--space-sm) 0 0">\n${items.map(it => it.icon ? `<li style="display:flex;gap:12px;align-items:flex-start">${I(it.icon, 20, it.tone || 'blue', 4)}<span>${it.html}</span></li>` : `<li>${it.html}</li>`).join('\n')}\n</ul>`;
const HINT = n => `<p style="display:flex;align-items:center;gap:8px;margin:var(--space-sm) 0 calc(-1 * var(--space-md));color:var(--text-dim);font-size:var(--re-support-size)">${I('arrow-right-left', 16, 'dim')}<span>ตารางนี้มี ${n} คอลัมน์ บนจอแคบเลื่อนภายในกรอบตารางไปทางขวาได้</span></p>`;
const TABLE = md => `<div class="reading-table-group">\n\n${md}\n\n</div>`;
const OK = t => `<span class="re-status is-allowed">${t}</span>`;
const NO = t => `<span class="re-status is-denied">${t}</span>`;
const ANS = t => `<span class="re-status" style="border-color:var(--re-viz-blue)">${t}</span>`;
const WARN = t => `<span class="re-status" style="border-color:var(--re-viz-amber)">${t}</span>`;
const SVGOPEN = (id, h, label, max = 420) => `<svg id="${id}" viewBox="0 0 400 ${h}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${max}px;height:auto;margin:0 auto">`;
const T = (x, y, s, opt = {}) => `<text x="${x}" y="${y}" font-size="${(opt.size || 16) + 1}"${opt.anchor ? ` text-anchor="${opt.anchor}"` : ''} fill="${opt.fill || 'var(--text)'}"${opt.regular ? ' style="font-weight:400"' : ''}>${s}</text>`;
const FIG = (svg, caption) => `<figure class="re-figure" style="border:0;padding:0;margin:var(--space-md) 0 0">\n${svg}\n${caption ? `<figcaption>${caption}</figcaption>\n` : ''}</figure>`;
const box = (x, y, w, h, stroke, dashed) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${stroke}" stroke-width="2"${dashed ? ' stroke-dasharray="6 4"' : ''}/>`;
const arrowDown = (x, y1, y2, stroke = 'var(--text-dim)') => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 7}" stroke="${stroke}" stroke-width="2"/><polygon points="${x - 5},${y2 - 8} ${x + 5},${y2 - 8} ${x},${y2}" fill="${stroke}"/>`;
const arrowRight = (x1, x2, y, stroke = 'var(--text-dim)') => `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="${stroke}" stroke-width="2"/><polygon points="${x2 - 8},${y - 5} ${x2 - 8},${y + 5} ${x2},${y}" fill="${stroke}"/>`;

// ---------- A4: privilege creep timeline vs excessive permissions from the initial grant ----------
const bar = (x, y, label, stroke, dashed) => `<rect x="${x}" y="${y}" width="104" height="32" rx="6" fill="none" stroke="${stroke}" stroke-width="2"${dashed ? ' stroke-dasharray="6 4"' : ''}/>` + T(x + 52, y + 22, label, { anchor: 'middle', size: 16, regular: true });
const creepSvg = [
  SVGOPEN('d3-review-creep', 272, 'แผนภาพเปรียบเทียบ ซ้ายคือพนักงานที่เริ่มงานด้วยสิทธิ์ Finance แล้วย้ายไป IT ได้สิทธิ์ IT เพิ่ม แต่สิทธิ์ Finance เดิมไม่ถูกถอน ซึ่งคือ Privilege Creep ขวาคือพนักงานใหม่อีกคนที่ได้สิทธิ์ Admin เกินงานตั้งแต่วันแรก ทั้งสองกรณีลงเอยเป็น Excessive Permissions'),
  T(70, 22, 'เริ่มงาน', { anchor: 'middle', size: 16 }),
  arrowRight(112, 148, 16),
  T(196, 22, 'ย้ายไป IT', { anchor: 'middle', size: 16 }),
  `<line x1="266" y1="6" x2="266" y2="176" stroke="var(--line)" stroke-width="1.5"/>`,
  T(334, 22, 'พนักงานใหม่', { anchor: 'middle', size: 16 }),
  T(334, 44, 'อีกคน', { anchor: 'middle', size: 16, fill: 'var(--text-dim)', regular: true }),
  bar(18, 60, 'Finance', 'var(--re-viz-blue)'),
  bar(144, 60, 'Finance', 'var(--re-viz-amber)', true),
  bar(144, 104, 'IT', 'var(--re-viz-blue)'),
  bar(282, 60, 'Finance', 'var(--re-viz-blue)'),
  bar(282, 104, 'Admin', 'var(--re-viz-red)', true),
  T(196, 164, 'สิทธิ์เดิมค้าง', { anchor: 'middle', size: 16, fill: 'var(--re-viz-amber)' }),
  T(334, 164, 'เกินตั้งแต่แรก', { anchor: 'middle', size: 16, fill: 'var(--re-viz-red)' }),
  `<line x1="18" y1="198" x2="44" y2="198" stroke="var(--re-viz-amber)" stroke-width="3" stroke-dasharray="6 4"/>`,
  T(54, 204, 'สิทธิ์ที่ไม่ถูกถอนเมื่อย้ายงาน = Privilege Creep', { size: 16, regular: true }),
  `<line x1="18" y1="228" x2="44" y2="228" stroke="var(--re-viz-red)" stroke-width="3" stroke-dasharray="6 4"/>`,
  T(54, 234, 'สิทธิ์ที่ให้เกินงานตั้งแต่ Provisioning', { size: 16, regular: true }),
  T(18, 264, 'ทั้งสองแบบทำให้เกิด Excessive Permissions', { size: 16, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

// ---------- A6: RBAC relationship vs ABAC evaluation ----------
const twoLine = (x, y, w, h, a, b, stroke, dashed) => box(x, y, w, h, stroke, dashed) + T(x + w / 2, y + 24, a, { anchor: 'middle', size: 16 }) + T(x + w / 2, y + 47, b, { anchor: 'middle', size: 16, fill: 'var(--text-dim)', regular: true });
const modelsSvg = [
  SVGOPEN('d3-review-rbac-abac', 392, 'แผนภาพสองแถว แถวบน RBAC ผู้ใช้ผูกกับบทบาท และบทบาทผูกกับสิทธิ์ แถวล่าง ABAC นำคุณลักษณะของผู้ใช้ ทรัพยากร และสภาพแวดล้อม รวมกับการกระทำที่ขอ เข้าสู่การประเมินนโยบายต่อคำขอนั้น แล้วได้ผลอนุญาตหรือปฏิเสธ'),
  T(0, 18, 'RBAC', { size: 16, fill: 'var(--re-viz-blue)' }),
  twoLine(0, 30, 120, 60, 'Users', 'ผู้ใช้', 'var(--re-viz-blue)'),
  arrowRight(122, 138, 60),
  twoLine(140, 30, 120, 60, 'Roles', 'บทบาท', 'var(--re-viz-blue)'),
  arrowRight(262, 278, 60),
  twoLine(280, 30, 120, 60, 'Permissions', 'สิทธิ์', 'var(--re-viz-blue)'),
  `<line x1="0" y1="116" x2="400" y2="116" stroke="var(--line)" stroke-width="1.5"/>`,
  T(0, 146, 'ABAC', { size: 16, fill: 'var(--re-viz-green)' }),
  twoLine(0, 158, 190, 60, 'Attributes', 'ผู้ใช้ · ทรัพยากร · บริบท', 'var(--re-viz-green)'),
  twoLine(210, 158, 190, 60, 'Requested Action', 'การกระทำที่ขอ', 'var(--re-viz-green)'),
  arrowDown(95, 218, 250), arrowDown(305, 218, 250),
  twoLine(60, 250, 280, 60, 'Policy Evaluation', 'ประเมินนโยบายต่อคำขอนี้', 'var(--text)'),
  arrowDown(200, 310, 336),
  box(120, 336, 160, 48, 'var(--text-dim)', true),
  T(200, 366, 'Permit / Deny', { anchor: 'middle', size: 16 }),
  '</svg>'
].join('\n');

// ---------- Exam traps (14 source cues, 4 groups; answers in native disclosures) ----------
const TRAP_GROUPS = [
  { id: 'lifecycle', icon: 'refresh-cw', title: 'Identity Lifecycle', th: 'วงจรชีวิตตัวตน', traps: [
    { id: 'T01', src: 1, cue: 'ยังไม่ได้กำหนดบทบาทและสิทธิ์ที่งานต้องใช้ ก่อนให้สิทธิ์เข้าถึง (Grant Access) ควรทำอะไร', answer: 'Define Roles and Responsibilities', note: 'คำบ่งชี้สำคัญคือ "ยังไม่ได้กำหนด" ถ้าโจทย์บอกว่าบทบาทกำหนดไว้แล้วและกำลังสร้างบัญชี คำถามมักเลื่อนไปที่ขั้น Provisioning' },
    { id: 'T02', src: 2, cue: 'กระบวนการสร้างบัญชี กำหนดบทบาท และให้สิทธิ์เข้าถึงเริ่มต้น', answer: 'Provisioning', note: 'ครอบคลุมทั้งการสร้างตัวตน ผูกบทบาท ให้สิทธิ์ และออกข้อมูลประจำตัวเริ่มต้น ไม่ใช่แค่การสร้างบัญชีอย่างเดียว' },
    { id: 'T03', src: 3, cue: 'สิทธิ์เก่าสะสมเพิ่มขึ้นเรื่อย ๆ เมื่อพนักงานเปลี่ยนบทบาทหรือย้ายฝ่าย', answer: 'Privilege Accumulation / Privilege Creep', note: 'Privilege Creep ทำให้เกิด Excessive Permissions ได้ แต่ Excessive Permissions อาจเกิดจากการให้สิทธิ์เกินตั้งแต่ต้นด้วย สองคำนี้จึงซ้อนกันได้ ไม่ได้แยกขาดจากกัน' },
    { id: 'T04', src: 4, cue: 'บัญชีของพนักงานที่ลาออกไปแล้วแต่ยังค้างอยู่ในระบบ', answer: 'Orphaned Accounts', note: 'ตัดสินจากการที่บัญชีไม่มีเจ้าของหรือผู้ใช้ที่ได้รับอนุญาตแล้ว ไม่ใช่จากการไม่ได้ใช้งานอย่างเดียว บัญชีที่ไม่มีการใช้งานนาน ๆ อาจยังมีเจ้าของที่ถูกต้องอยู่' },
    { id: 'T05', src: 13, cue: 'การเพิกถอนสิทธิ์พนักงานที่ลาออก ควรทำอย่างไรเป็นแนวปฏิบัติที่ดีที่สุด', answer: 'Disable Account (ไม่ใช่ Delete Account ทันที)', note: 'เป็นแนวปฏิบัติทั่วไปเมื่อองค์กรต้องเก็บบัญชีไว้ตรวจสอบหรือโอนไฟล์ การลบอาจเหมาะเมื่อพ้นระยะเก็บรักษาตามนโยบาย และเซสชันหรือ Token ที่เปิดค้างอาจต้องเพิกถอนแยกต่างหาก' }
  ] },
  { id: 'principles', icon: 'scale', title: 'Security Principles', th: 'หลักการความมั่นคงปลอดภัย', traps: [
    { id: 'T06', src: 5, cue: 'ผู้สร้างรายการไม่สามารถอนุมัติรายการของตนเองได้', answer: 'Segregation of Duties (SoD)', note: 'คำบ่งชี้คือการห้ามอนุมัติงานของตนเอง ซึ่งเป็นกฎหลักของ SoD' },
    { id: 'T07', src: 6, cue: 'หนึ่งกระบวนการสำคัญต้องใช้คนมากกว่าหนึ่งคนรับผิดชอบ', answer: 'Segregation of Duties (SoD)', note: 'SoD ลดความเสี่ยงการทุจริตและความผิดพลาด แต่ไม่ได้รับประกันว่าจะไม่เกิดการทุจริต เพราะหลายคนยังสมรู้ร่วมคิดกันได้ (Collusion)' },
    { id: 'T08', src: 7, cue: 'จำกัดสิทธิ์ให้มีเฉพาะเท่าที่จำเป็นต่องาน', answer: 'Principle of Least Privilege (PoLP)', note: 'ผู้ใช้ยังต้องมีสิทธิ์เพียงพอให้ทำงานได้ หลักการนี้ไม่ได้หมายถึงการให้สิทธิ์น้อยจนทำงานไม่ได้' }
  ] },
  { id: 'models', icon: 'layers', title: 'Access Control Models', th: 'โมเดลการควบคุมการเข้าถึง', traps: [
    { id: 'T09', src: 8, cue: 'เจ้าของไฟล์เป็นผู้ตัดสินใจกำหนดสิทธิ์การเข้าถึงด้วยตนเอง', answer: 'DAC (Discretionary Access Control)', note: 'เจ้าของใช้ดุลยพินิจได้ภายในขอบเขตที่ระบบและนโยบายองค์กรอนุญาต ไม่ใช่อำนาจไร้ขีดจำกัด และ ACL ถูกใช้ในหลายโมเดล ไม่ได้เป็นของ DAC เท่านั้น' },
    { id: 'T10', src: 9, cue: 'การควบคุมการเข้าถึงโดยใช้ Security Classification, Labels และ Clearance', answer: 'MAC (Mandatory Access Control)', note: 'Clearance ที่สูงพออย่างเดียวยังไม่พอ ต้องมี Need-to-Know และผ่านนโยบายที่เกี่ยวข้องด้วย' },
    { id: 'T11', src: 10, cue: 'การควบคุมที่ผู้ใช้หรือเจ้าของไฟล์ไม่มีสิทธิ์เปลี่ยนแปลงการตั้งค่าได้เอง', answer: 'MAC (Mandatory Access Control)', note: 'นโยบายส่วนกลางเป็นผู้บังคับใช้ป้ายกำกับและกฎ ผู้ใช้ทั่วไปจึงเปลี่ยนเองไม่ได้' },
    { id: 'T12', src: 11, cue: 'การให้สิทธิ์เข้าถึงตามหน้าที่การทำงาน (Job Function / Role)', answer: 'RBAC (Role-Based Access Control)', note: 'บทบาทคือชุดสิทธิ์ที่ผูกกับหน้าที่งาน ไม่ใช่ผู้อนุมัติคำขอ การอนุมัติยังเป็นหน้าที่ของคนหรือกระบวนการ' },
    { id: 'T13', src: 12, cue: 'การควบคุมการเข้าถึงที่ประเมินเวลา สถานที่ อุปกรณ์ และแผนกแบบไดนามิก', answer: 'ABAC (Attribute-Based Access Control)', note: 'นโยบาย ABAC ประเมินผู้ใช้ ทรัพยากร การกระทำที่ขอ และสภาพแวดล้อมร่วมกัน และใช้ร่วมกับ RBAC ในระบบเดียวกันได้' }
  ] },
  { id: 'identity', icon: 'id-card', title: 'Digital Identity', th: 'ตัวตนดิจิทัล', traps: [
    { id: 'T14', src: 14, cue: 'การตรวจสอบความมีอยู่จริงของบุคคลในโลกจริงก่อนออกรหัสดิจิทัล', answer: 'Identity Proofing (NIST SP 800-63A)', note: 'ต่างจาก Authentication (SP 800-63B) ที่ยืนยันทุกครั้งที่เข้าใช้ว่าผู้ล็อกอินคือผู้ครอบครองข้อมูลประจำตัวที่ถูกต้อง' }
  ] }
];
const trapItem = t => `<details class="re-self-check" data-review-trap="${t.id}" style="margin:0;padding:var(--space-sm) 0;border:0;border-top:1px solid var(--line);border-radius:0;background:none">\n<summary style="font-weight:400;color:var(--text)">โจทย์ถามถึง “${t.cue}”</summary>\n<p style="margin:0 0 var(--space-xs)">${ANS(t.answer)}</p>\n<p style="margin:0;color:var(--text-dim)">${t.note}</p>\n</details>`;
const trapGroup = (g, first) => `<div data-trap-group="${g.id}" style="margin-top:var(--space-xl)">\n<h4 style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-sm)">${I(g.icon, 22, 'blue')}<span>${g.title} · ${g.th} (${g.traps.length})</span></h4>\n${g.traps.map(trapItem).join('\n')}\n</div>`;

// ---------- Keyword-to-concept matrix (10 concepts x 4 dimensions) ----------
const DIM = { kw: 'Keywords · คำบ่งชี้', purpose: 'Purpose · วัตถุประสงค์', example: 'Example · ตัวอย่าง' };
const CONCEPTS = [
  ['Provisioning', '"Create identity", "Grant required access", "Onboarding"', 'จัดสรรตัวตนดิจิทัลและสิทธิ์เริ่มต้นทำงาน', 'พนักงานใหม่ได้รับการสร้าง AD User และมอบสิทธิ์ ERP'],
  ['Deprovisioning', '"Disable access", "Termination", "Contract ended"', 'ระงับและเพิกถอนสิทธิ์เมื่อหมดความจำเป็น', 'ระงับบัญชี VPN และอีเมลทันทีที่พนักงานพ้นสภาพ'],
  ['Periodic Review', '"Regular review", "Audit findings", "Verify permissions"', 'ตรวจสอบความถูกต้องของสิทธิ์เป็นระยะ', 'ผู้จัดการตรวจสอบรายชื่อสิทธิ์ของทีมงานทุก 3 เดือน'],
  ['Privilege Creep', '"Role change", "Accumulated rights", "Mover event"', 'ระบุสิทธิ์ตกค้างจากการย้ายแผนก', 'ย้ายจาก Finance ไป IT แต่ยังเปิดดูไฟล์การเงินได้'],
  ['Least Privilege', '"Minimum necessary access", "Limit blast radius"', 'จำกัดความเสียหายไม่ให้ลุกลามเมื่อบัญชีถูกแฮก', 'Helpdesk รีเซ็ตรหัสผ่านได้แต่ไม่มีสิทธิ์ Domain Admin'],
  ['SoD', '"Multiple people", "Creator cannot approve", "Prevent fraud"', 'ลดความเสี่ยงการทุจริตและความผิดพลาดร้ายแรง', 'ผู้ขอซื้อสินค้าต้องไม่ใช่บุคคลเดียวกับผู้อนุมัติจ่ายเงิน'],
  ['DAC', '"Resource owner decides", "File creator", "NTFS/ACL"', 'ให้เจ้าของข้อมูลกำหนดสิทธิ์ตามดุลยพินิจ ภายในขอบเขตที่ระบบและนโยบายอนุญาต', 'ผู้สร้างไฟล์กำหนดสิทธิ์ Read/Write ให้เพื่อนร่วมงาน'],
  ['MAC', '"Security labels", "Clearance", "Central authority"', 'บังคับใช้นโยบายส่วนกลางเพื่อจำกัดการเปิดเผยข้อมูล', 'ระบบทหารตรวจ Clearance, Need-to-Know และนโยบายที่เกี่ยวข้องก่อนอนุญาตให้อ่านเอกสารลับ'],
  ['RBAC', '"Predefined role", "Job function", "Scalability"', 'บริหารสิทธิ์พนักงานจำนวนมากอย่างเป็นระบบ', 'พยาบาลทุกคนในแผนกได้รับสิทธิ์ดูเวชระเบียนเหมือนกัน'],
  ['ABAC', '"Attributes", "Environment", "Time/Device/Location"', 'ควบคุมการเข้าถึงแบบละเอียดตามบริบท', 'เข้าถึงข้อมูลการเงินได้เฉพาะเครื่องบริษัทในเวลาทำการ']
];
const cell = (label, html) => `<p style="margin:0"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size)">${label}</span>${html}</p>`;
const conceptRow = ([name, kw, purpose, example], i) => `<div data-review-concept="${name}" style="padding:var(--space-md) 0;border-top:1px solid var(--line)${i === CONCEPTS.length - 1 ? ';border-bottom:1px solid var(--line)' : ''}">\n<p style="margin:0 0 var(--space-xs)"><strong>${name}</strong></p>\n<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:var(--space-xs) var(--space-lg)">\n${cell(DIM.kw, `${kw}`)}\n${cell(DIM.purpose, purpose)}\n${cell(DIM.example, example)}\n</div>\n</div>`;

// ---------- Review scenarios (12; neutral titles, answers behind native disclosures) ----------
const SCENARIOS = [
  { n: '01', title: 'ทีมพัฒนาซอฟต์แวร์ชุดใหม่ก่อนเปิดสิทธิ์', concept: 'Roles Definition &amp; Access Prerequisite',
    situation: 'องค์กรกำลังเริ่มรับพนักงานใหม่จำนวนมากในสายงานพัฒนาซอฟต์แวร์ โดยยังไม่ได้กำหนดบทบาทและสิทธิ์ที่แต่ละงานต้องใช้ ผู้บริหารฝ่ายความมั่นคงปลอดภัยได้กำชับทีม IT Admin ว่าก่อนที่จะเริ่มทำการอนุมัติหรือมอบสิทธิ์การเข้าถึง (Grant Access) ให้กับระบบฐานข้อมูลและซอร์สโค้ดของบริษัท จะต้องดำเนินการขั้นตอนใดให้แล้วเสร็จอย่างเป็นทางการก่อน',
    question: 'ขั้นตอนสำคัญที่สุดที่องค์กรต้องดำเนินการให้ชัดเจนก่อนทำการให้สิทธิ์การเข้าถึง (Grant Access) แก่ผู้ใช้คืออะไร?',
    answer: 'Define Roles and Responsibilities — กำหนดบทบาทและหน้าที่ความรับผิดชอบ',
    explanation: 'ตามหลักการบริหารจัดการตัวตนและการเข้าถึง (IAM) องค์กรจะต้องทำการ "กำหนดบทบาทและหน้าที่ความรับผิดชอบ (Define Roles and Responsibilities)" ให้ชัดเจนก่อนจัดสรรสิทธิ์ในกรณีที่ยังไม่กำหนดไว้ เพื่อให้ทราบว่าหน้าที่งาน (Job Function) นั้นต้องการสิทธิ์ใดบ้างที่จำเป็นอย่างแท้จริง การให้สิทธิ์โดยไม่มีการกำหนดบทบาทล่วงหน้าจะนำไปสู่ปัญหาการให้สิทธิ์เกินจำเป็น (Excessive Permissions)',
    evidence: ['"ยังไม่ได้กำหนดบทบาทและสิทธิ์ที่แต่ละงานต้องใช้" คือเงื่อนไขที่ยังขาดอยู่', 'คำถามถามถึงสิ่งที่ต้องทำ "ก่อน" Grant Access ไม่ใช่ขั้นการสร้างบัญชี'] },
  { n: '02', title: 'พนักงานใหม่ฝ่ายการเงินวันแรก', concept: 'Identity Provisioning',
    situation: 'มีพนักงานใหม่เพิ่งเริ่มงานในแผนกการเงิน ฝ่ายบุคคลได้ส่งเอกสารส่งมอบงานให้ทีม IT เพื่อสร้างบัญชีผู้ใช้งานใหม่ กำหนดรหัสประจำตัวเฉพาะ (Unique ID) ผูกสิทธิ์ตามบทบาท Finance Staff มอบสิทธิ์เข้าถึงโฟลเดอร์งบประมาณ และออกบัตร Smart Card พร้อมรหัสผ่านเริ่มต้นสำหรับการยืนยันตัวตน',
    question: 'กระบวนการสร้างตัวตน มอบหมายบทบาท สิทธิ์ และการออกข้อมูลประจำตัวสำหรับเข้าใช้งานระบบทั้งหมดนี้ เรียกว่าอะไร?',
    answer: 'Provisioning — การจัดสรรสิทธิ์และตัวตน',
    explanation: 'Provisioning คือกระบวนการเตรียมและจัดสรรทรัพยากรตัวตน (Identity Lifecycle Management) ซึ่งครอบคลุมตั้งแต่การสร้าง User Account, การกำหนด Unique Identity, การผูก Roles, การให้ Permissions, การเปิดสิทธิ์เข้าถึง Applications ตลอดจนการออก Authentication Credentials เพื่อให้ผู้ใช้สามารถเริ่มต้นทำงานได้',
    evidence: ['สร้างบัญชีใหม่และกำหนด Unique ID', 'ผูกบทบาท Finance Staff และให้สิทธิ์โฟลเดอร์งบประมาณ', 'ออก Smart Card และรหัสผ่านเริ่มต้น ซึ่งเป็นข้อมูลประจำตัวเริ่มต้น'] },
  { n: '03', title: 'ย้ายจากฝ่ายบริการลูกค้าไปฝ่ายการตลาด', concept: 'Privilege Accumulation / Creep',
    situation: 'พนักงานคนหนึ่งเคยทำงานในฝ่ายบริการลูกค้า (Customer Support) และได้รับสิทธิ์เข้าถึงข้อมูลประวัติการซื้อของลูกค้า ต่อมาได้รับการเลื่อนตำแหน่งและย้ายไปอยู่ฝ่ายการตลาด (Marketing) แม้จะได้รับสิทธิ์ใหม่สำหรับงานการตลาดแล้ว แต่ทีม IT ไม่ได้เพิกถอนสิทธิ์เก่าของฝ่ายบริการลูกค้าออก ทำให้พนักงานรายนี้สามารถเข้าถึงข้อมูลของทั้งสองฝ่ายได้พร้อมกัน',
    question: 'ปรากฏการณ์ที่ผู้ใช้มีสิทธิ์ในระบบสะสมเพิ่มขึ้นเรื่อย ๆ จากการเปลี่ยนบทบาทหรือย้ายแผนกโดยไม่มีการลบสิทธิ์เก่าออก เรียกว่าอะไร?',
    answer: 'Privilege Accumulation / Privilege Creep — การสะสมสิทธิ์เกินจำเป็น',
    explanation: 'Privilege Accumulation หรือ Privilege Creep เกิดขึ้นเมื่อพนักงานเปลี่ยนบทบาท หน้าที่ หรือย้ายแผนก (Mover event) แล้วได้รับสิทธิ์ใหม่เพิ่มเข้ามา แต่สิทธิ์เดิมที่ไม่จำเป็นต่องานปัจจุบันไม่ถูกเพิกถอนออกไป ส่งผลให้สิทธิ์การเข้าถึงพอกพูนขึ้นเรื่อย ๆ จนละเมิดหลักการสิทธิ์ขั้นต่ำที่จำเป็น (Least Privilege)',
    evidence: ['มีการย้ายฝ่าย (Mover event) จาก Customer Support ไป Marketing', 'ได้สิทธิ์ใหม่ แต่สิทธิ์เก่าไม่ถูกเพิกถอน', 'ผลคือเข้าถึงข้อมูลของทั้งสองฝ่ายพร้อมกัน'] },
  { n: '04', title: 'นโยบายขั้นตอนสั่งซื้อและจ่ายเงิน', concept: 'Segregation of Duties (SoD)',
    situation: 'บริษัทกำหนดนโยบายทางการเงินว่า พนักงานผู้ทำหน้าที่กรอกข้อมูลคำขอสั่งซื้อสินค้า (Purchase Requisition) จะต้องไม่ใช่บุคคลเดียวกับผู้มีอำนาจกดอนุมัติการสั่งซื้อ (Payment Approval) และการกระทบยอดทางบัญชี (Reconciliation) จะต้องทำโดยเจ้าหน้าที่อีกคนหนึ่ง',
    question: 'นโยบายที่ป้องกันไม่ให้บุคคลใดบุคคลหนึ่งมีอำนาจดำเนินกระบวนการที่สำคัญตั้งแต่ต้นจนจบเพียงลำพังนี้ สอดคล้องกับหลักการใด?',
    answer: 'Segregation of Duties (SoD) — การแบ่งแยกหน้าที่ความรับผิดชอบ',
    explanation: 'Segregation of Duties (SoD) หรือ Separation of Duties มีหลักการสำคัญคือ การแบ่งขั้นตอนการทำงานที่สำคัญ (Critical Tasks) ออกเป็นส่วน ๆ และมอบหมายให้ผู้ปฏิบัติงานมากกว่าหนึ่งคน (Multiple People) เพื่อลดความเสี่ยงการทุจริต (Fraud) ความผิดพลาด (Errors) และการกระทำโดยไม่ได้รับอนุญาต โดยกฎทองคือ "ผู้สร้างรายการต้องไม่สามารถอนุมัติรายการของตนเองได้" ทั้งนี้ SoD ลดความเสี่ยงได้มาก แต่ไม่ได้รับประกันว่าจะไม่มีการทุจริต หากหลายคนสมรู้ร่วมคิดกัน',
    evidence: ['ผู้กรอกคำขอสั่งซื้อต้องไม่ใช่ผู้อนุมัติ', 'การกระทบยอดทำโดยเจ้าหน้าที่อีกคน', 'ไม่มีใครทำกระบวนการสำคัญได้ครบตั้งแต่ต้นจนจบคนเดียว'] },
  { n: '05', title: 'ขอบเขตงานของทีม Helpdesk', concept: 'Principle of Least Privilege (PoLP)',
    situation: 'ผู้บริหารระบบเครือข่ายตั้งค่านโยบายความปลอดภัยให้เจ้าหน้าที่ฝ่ายสนับสนุนด้านเทคนิค (Helpdesk) สามารถทำได้เพียงแค่การรีเซ็ตรหัสผ่านของผู้ใช้ทั่วไปเท่านั้น โดยไม่สามารถเข้าถึงฐานข้อมูลเงินเดือน ไม่สามารถแก้ไขไฟล์คอนฟิกูเรชันของไฟร์วอลล์ และไม่ได้รับสิทธิ์ Domain Admin',
    question: 'การจำกัดสิทธิ์การเข้าถึงทรัพยากรสารสนเทศให้มีเฉพาะเท่าที่จำเป็นต่อการปฏิบัติหน้าที่ตามตำแหน่งงานเท่านั้น สอดคล้องกับหลักการใด?',
    answer: 'Principle of Least Privilege (PoLP) — หลักการให้สิทธิ์ขั้นต่ำที่จำเป็น',
    explanation: 'Principle of Least Privilege (PoLP) คือหลักการความมั่นคงปลอดภัยพื้นฐานที่กำหนดให้ผู้ใช้ ระบบ หรือกระบวนการ ได้รับสิทธิ์ในการเข้าถึงและทำงานเฉพาะเท่าที่จำเป็นอย่างแท้จริงต่อการทำหน้าที่ของตนเท่านั้น (Minimum Necessary Access) เพื่อลดผลกระทบหากบัญชีดังกล่าวถูกแฮกหรือถูกนำไปใช้ในทางที่ผิด สิทธิ์ที่เหลืออยู่ยังต้องเพียงพอให้ Helpdesk รีเซ็ตรหัสผ่านได้จริง',
    evidence: ['งานของ Helpdesk คือรีเซ็ตรหัสผ่านผู้ใช้ทั่วไป และยังทำได้', 'ไม่มีสิทธิ์ฐานข้อมูลเงินเดือน คอนฟิกไฟร์วอลล์ และ Domain Admin ซึ่งเกินงาน', 'เป็นการจำกัดสิทธิ์ของคนกลุ่มเดียว ไม่ใช่การแบ่งขั้นตอนงานให้หลายคน'] },
  { n: '06', title: 'เอกสารผลการทดลองของนักวิจัย R&amp;D', concept: 'Discretionary Access Control (DAC)',
    situation: 'นักวิจัยในแผนก R&amp;D ได้สร้างเอกสารผลการทดลองลับขึ้นมาบนระบบแชร์ไฟล์ของแผนก ในฐานะผู้สร้างไฟล์ เธอจึงสามารถเปิดการตั้งค่าของไฟล์และเลือกกำหนดได้ด้วยตนเองว่าจะอนุญาตให้เพื่อนร่วมทีมคนใดอ่านได้ (Read) ใครแก้ไขได้ (Write) และใครที่ไม่ได้รับอนุญาตให้เข้าถึง',
    question: 'รูปแบบการควบคุมการเข้าถึงที่ให้อำนาจแก่ "เจ้าของทรัพยากร" (Resource Owner) เป็นผู้ตัดสินใจและกำหนดสิทธิ์แก่ผู้อื่นตามดุลยพินิจของตน เรียกว่าอะไร?',
    answer: 'Discretionary Access Control (DAC) — การควบคุมการเข้าถึงตามดุลยพินิจของเจ้าของ',
    explanation: 'ในโมเดล Discretionary Access Control (DAC) ผู้เป็นเจ้าของข้อมูลหรือทรัพยากร (Resource Owner) มีดุลยพินิจในการกำหนดและเปลี่ยนแปลงสิทธิ์การเข้าถึงทรัพยากรนั้น ๆ ภายในขอบเขตที่ระบบและนโยบายองค์กรอนุญาต (เช่น สิทธิ์ NTFS หรือ Unix File Permissions) ข้อดีคือมีความยืดหยุ่นสูง แต่ข้อเสียคือเจ้าของอาจเผลอให้สิทธิ์ที่หละหลวมจนเกิดความเสี่ยงด้านความปลอดภัย',
    evidence: ['ผู้สร้างไฟล์เป็นผู้เลือกเองว่าใครอ่าน ใครแก้ไข และใครเข้าไม่ได้', 'การตัดสินใจอยู่ที่เจ้าของ ไม่ใช่ป้ายกำกับจากนโยบายส่วนกลาง'] },
  { n: '07', title: 'เอกสารชั้นความลับในหน่วยงานความมั่นคง', concept: 'Mandatory Access Control (MAC)',
    situation: 'ในระบบสารสนเทศของหน่วยงานความมั่นคง เอกสารทุกฉบับจะถูกระบบตีตรากำกับระดับชั้นความลับอย่างเข้มงวด เช่น Confidential, Secret หรือ Top Secret ผู้ใช้งานจะสามารถเปิดอ่านเอกสารได้ก็ต่อเมื่อระดับความไว้วางใจหรือระดับการตรวจสอบประวัติ (Security Clearance) ของผู้ใช้นั้นมีระดับเท่ากับหรือสูงกว่าระดับชั้นความลับของเอกสาร และต้องมี Need-to-Know พร้อมผ่านนโยบายที่เกี่ยวข้องด้วย โดยผู้ใช้ไม่มีสิทธิ์เปลี่ยนแปลงป้ายกำกับของเอกสารด้วยตนเอง',
    question: 'รูปแบบการควบคุมการเข้าถึงที่ถูกบังคับใช้โดยนโยบายกลางของระบบโดยพิจารณาจาก "ป้ายกำกับความลับ" (Security Labels) และ "ระดับความไว้วางใจ" (Clearance) ของผู้ใช้ เรียกว่าอะไร?',
    answer: 'Mandatory Access Control (MAC) — การควบคุมการเข้าถึงแบบบังคับ',
    explanation: 'Mandatory Access Control (MAC) เป็นโมเดลการควบคุมที่บังคับใช้นโยบายส่วนกลาง โดยอำนาจการตัดสินใจไม่ได้อยู่ที่ผู้ใช้หรือเจ้าของไฟล์ แต่อยู่ที่นโยบายของระบบส่วนกลาง (Central Authority) การเข้าถึงถูกควบคุมผ่านการเปรียบเทียบระหว่าง Security Label ของวัตถุ (Object) กับ Security Clearance ของผู้ใช้ (Subject) ร่วมกับ Need-to-Know และนโยบายที่เกี่ยวข้อง Clearance ที่สูงพออย่างเดียวจึงยังไม่พอ นิยมใช้ในองค์กรทางทหารและหน่วยงานรัฐบาลระดับสูง',
    evidence: ['เอกสารมีป้ายชั้นความลับที่ระบบกำหนด', 'ต้องมี Clearance เท่ากับหรือสูงกว่า และมี Need-to-Know พร้อมผ่านนโยบาย', 'ผู้ใช้เปลี่ยนป้ายกำกับเองไม่ได้'] },
  { n: '08', title: 'กลุ่มสิทธิ์ในระบบเวชระเบียน', concept: 'Role-Based Access Control (RBAC)',
    situation: 'โรงพยาบาลแห่งหนึ่งกำหนดกลุ่มสิทธิ์การใช้งานระบบเวชระเบียนอิเล็กทรอนิกส์ไว้ล่วงหน้า เช่น บทบาท "พยาบาลประจำตึก" สามารถดูประวัติคนไข้และบันทึกสัญญาณชีพได้, บทบาท "แพทย์เจ้าของไข้" สามารถสั่งยาได้, และบทบาท "เจ้าหน้าที่การเงิน" ดูได้เฉพาะข้อมูลค่ารักษาพยาบาล เมื่อมีพยาบาลใหม่เข้ามาทำงาน IT เพียงแค่กำหนดให้ผู้ใช้อยู่ในกลุ่มบทบาทพยาบาล ก็จะได้รับสิทธิ์ทั้งหมดที่พยาบาลพึงมีทันที',
    question: 'รูปแบบการควบคุมการเข้าถึงที่กำหนดสิทธิ์ไว้กับ "บทบาทหน้าที่การทำงาน" (Job Roles) แล้วนำผู้ใช้ไปผูกไว้กับบทบาทเหล่านั้น เรียกว่าอะไร?',
    answer: 'Role-Based Access Control (RBAC) — การควบคุมการเข้าถึงตามบทบาทหน้าที่',
    explanation: 'Role-Based Access Control (RBAC) คือโมเดลที่ผูกสิทธิ์ (Permissions) ไว้กับบทบาทหน้าที่ (Roles) ภายในองค์กร จากนั้นจึงมอบหมายบทบาทนั้นให้กับผู้ใช้งาน โมเดลนี้ช่วยให้การบริหารจัดการสิทธิ์ทำได้ง่าย รวดเร็ว และรองรับการขยายตัวขององค์กร (Scalability) ได้เป็นอย่างดีเมื่อเทียบกับการให้สิทธิ์รายบุคคล',
    evidence: ['สิทธิ์ถูกกำหนดไว้ล่วงหน้ากับบทบาท เช่น พยาบาลประจำตึก แพทย์เจ้าของไข้ เจ้าหน้าที่การเงิน', 'พยาบาลใหม่ได้สิทธิ์ครบเพียงแค่ถูกใส่ในบทบาท'] },
  { n: '09', title: 'เงื่อนไขระบบโอนเงินข้ามประเทศ', concept: 'Attribute-Based Access Control (ABAC)',
    situation: 'บริษัทด้านการเงินแห่งหนึ่งกำหนดเงื่อนไขการเข้าถึงระบบโอนเงินข้ามประเทศไว้ว่า: ผู้ใช้จะต้องมีตำแหน่งเป็น "ผู้จัดการฝ่ายการเงิน", เข้าถึงผ่าน "คอมพิวเตอร์แล็ปท็อปของบริษัทที่มีการเข้ารหัสฮาร์ดดิสก์และต่อผ่านเครือข่ายสำนักงานเท่านั้น", และต้องทำรายการโอนเงิน "ในวันจันทร์-ศุกร์ ระหว่างเวลา 08:30 - 17:00 น." เท่านั้น หากอยู่นอกเงื่อนไขเหล่านี้ระบบจะปฏิเสธการเข้าถึงทันที',
    question: 'รูปแบบการควบคุมการเข้าถึงที่นำเอาคุณลักษณะหลายด้าน ทั้งตัวผู้ใช้ ทรัพยากร อุปกรณ์ และสภาพแวดล้อม มาประมวลผลร่วมกันแบบไดนามิก เรียกว่าอะไร?',
    answer: 'Attribute-Based Access Control (ABAC) — การควบคุมการเข้าถึงตามคุณลักษณะและบริบท',
    explanation: 'Attribute-Based Access Control (ABAC) เป็นโมเดลการควบคุมขั้นสูงที่ประเมินคุณลักษณะ (Attributes) หลากหลายมิติอย่างยืดหยุ่นและละเอียด (Fine-grained) ได้แก่ Subject (ผู้ใช้), Object/Resource (ข้อมูล), Action (การกระทำ) และ Environment (เวลา, พิกัดสถานที่, ประเภทอุปกรณ์, สถานะความปลอดภัย) เพื่อตัดสินใจอนุญาตหรือปฏิเสธแบบเรียลไทม์ ทุกเงื่อนไขต้องผ่านครบสำหรับคำขอนั้น และในองค์กรจริงอาจใช้ร่วมกับ RBAC ได้',
    evidence: ['ผู้จัดการฝ่ายการเงิน → Subject Attribute', 'แล็ปท็อปของบริษัทที่เข้ารหัสฮาร์ดดิสก์ และต่อผ่านเครือข่ายสำนักงาน → Device &amp; Location Attributes', 'การโอนเงินข้ามประเทศ → Requested Action', 'จันทร์-ศุกร์ 08:30 - 17:00 น. → Environmental Attributes'] },
  { n: '10', title: 'วันสุดท้ายของพนักงานฝ่ายขาย', concept: 'Identity Deprovisioning &amp; Account Retention',
    situation: 'ตามนโยบายองค์กรต้องเก็บบัญชีที่ปิดใช้งานเพื่อการตรวจสอบและการโอนความเป็นเจ้าของไฟล์ พนักงานฝ่ายขายได้ยื่นใบลาออกและทำงานวันสุดท้ายเสร็จสิ้น ทีม IT ได้รับแจ้งคำสั่งจึงทำการระงับการใช้งานบัญชี (Disable Account), เพิกถอนสิทธิ์การเข้าถึง VPN, อีเมล และระบบ CRM ทั้งหมดทันที แต่ไม่ได้ทำการลบชื่อบัญชีและประวัติการทำรายการทิ้งไปจากฐานข้อมูล Active Directory เพื่อเก็บไว้ใช้ในการตรวจสอบย้อนหลัง (Audit Trail)',
    question: 'กระบวนการเพิกถอนสิทธิ์และระงับการเข้าถึงทรัพยากรเมื่อพนักงานสิ้นสุดสภาพการทำงานนี้ เรียกว่าอะไร และเหตุใดจึงควรใช้วิธี Disable มากกว่า Delete ทันที?',
    answer: 'Deprovisioning — การเพิกถอนสิทธิ์ โดยเลือก Disable เพื่อคงบัญชีไว้รองรับการตรวจสอบย้อนหลัง (Audit Trail) ตามนโยบาย',
    explanation: 'Deprovisioning คือการเพิกถอนหรือระงับสิทธิ์ทั้งหมดเมื่อหมดความจำเป็น (เช่น ลาออก ถูกเลิกจ้าง หรือหมดสัญญาจ้าง) และตามนโยบายการเก็บรักษาขององค์กรในสถานการณ์นี้ ไม่ควรลบบัญชีผู้ใช้ทิ้งทันที (Delete) แต่ควรระงับการใช้งาน (Disable) เพื่อคงประวัติการทำงานและบัญชีไว้ให้เชื่อมโยงกับบันทึกการตรวจสอบย้อนหลัง (Audit Logs) และป้องกันการสูญหายของความเป็นเจ้าของไฟล์ในระบบ การคงบัญชีไว้อย่างเดียวไม่ได้รับประกันว่า Audit Logs จะถูกเก็บ การเก็บ Log ขึ้นอยู่กับนโยบายการเก็บรักษาและการตั้งค่าของระบบ',
    evidence: ['นโยบายองค์กรกำหนดให้เก็บบัญชีที่ปิดใช้งานไว้เพื่อการตรวจสอบและโอนไฟล์', 'พนักงานพ้นสภาพ จึงระงับบัญชีและเพิกถอน VPN อีเมล และ CRM ทันที', 'ไม่ลบบัญชีและประวัติรายการ เพื่อใช้ตรวจสอบย้อนหลัง'] },
  { n: '11', title: 'ผลตรวจบัญชี ERP ประจำไตรมาส', concept: 'Periodic Access Review &amp; Orphaned Accounts',
    situation: 'ในการตรวจสอบความมั่นคงปลอดภัยประจำไตรมาส ผู้ตรวจสอบภายในพบว่ามีบัญชีผู้ใช้งานระบบ ERP จำนวน 8 บัญชีที่ยังคงเปิดใช้งานอยู่ ทั้งที่สัญญาจ้างของพนักงานภายนอก (Contractors) ที่เป็นเจ้าของบัญชีเหล่านั้นได้สิ้นสุดลงไปแล้วเมื่อ 3 เดือนก่อน',
    question: 'บัญชีผู้ใช้ที่ผู้ถือครองพ้นสภาพไปแล้วแต่ยังคงค้างอยู่ในระบบนี้เรียกว่าอะไร และกระบวนการใดที่ช่วยตรวจพบปัญหานี้ได้อย่างสม่ำเสมอ?',
    answer: 'Orphaned Accounts (บัญชีไร้เจ้าของ) ตรวจพบผ่าน Periodic Access Review (การทบทวนสิทธิ์เป็นระยะ)',
    explanation: 'บัญชีที่ยังคงเปิดใช้งานค้างอยู่โดยไม่มีผู้รับผิดชอบหรือผู้ใช้งานจริงที่ได้รับอนุญาตหลงเหลืออยู่ เรียกว่า "Orphaned Accounts" ซึ่งมักเกิดจากกระบวนการ Deprovisioning ที่บกพร่อง การทำ "Periodic Access Review" หรือการตรวจสอบทบทวนสิทธิ์ของผู้ใช้งานในระบบอย่างสม่ำเสมอ เป็นมาตรการสำคัญในการค้นพบบัญชีเหล่านี้ จากนั้นจึงต้องดำเนินการแก้ไข เช่น ระงับหรือลบตามนโยบาย เพื่อลดความเสี่ยงจากการถูกนำไปใช้ในทางมิชอบ การทบทวนช่วยค้นพบ ส่วนการแก้ไขเป็นอีกขั้นหนึ่ง',
    evidence: ['พบ 8 บัญชี ERP ที่ยังเปิดใช้งาน', 'สัญญาของ Contractors ที่เป็นเจ้าของบัญชีสิ้นสุดไปแล้ว 3 เดือน จึงไม่มีผู้ใช้ที่ได้รับอนุญาตแล้ว', 'พบระหว่างการตรวจสอบประจำไตรมาส ซึ่งเป็นการทบทวนตามรอบ'] },
  { n: '12', title: 'สมัครใช้พอร์ทัลบริการภาครัฐ', concept: 'NIST SP 800-63: Identity Proofing vs Authentication',
    situation: 'ประชาชนต้องการสมัครใช้งานแอปพลิเคชันพอร์ทัลบริการภาครัฐ ในขั้นตอนแรก ผู้สมัครจะต้องเดินทางไปแสดงตนที่จุดบริการพร้อมแสดงบัตรประชาชนตัวจริงและสแกนใบหน้าเพื่อยืนยันว่าตนเองคือบุคคลที่มีตัวตนอยู่จริงตามกฎหมาย จากนั้นจึงได้รับสิทธิ์ให้ตั้งชื่อบัญชีและรหัสผ่านสำหรับการเข้าสู่ระบบในครั้งต่อไปจากที่บ้าน',
    question: 'ขั้นตอนการตรวจสอบเอกสารและอัตลักษณ์บุคคลในโลกจริงก่อนการออกบัตรประจำตัวดิจิทัลนี้ สอดคล้องกับฟังก์ชันใดของ NIST SP 800-63?',
    answer: 'Identity Proofing &amp; Enrollment (NIST SP 800-63A) — การพิสูจน์ตัวตนในโลกจริง',
    explanation: 'ตามมาตรฐาน NIST SP 800-63 ฟังก์ชัน "Identity Proofing" (SP 800-63A) คือกระบวนการตรวจสอบความมีอยู่จริงและความถูกต้องของตัวตนบุคคลในโลกจริง (Real-world Identity Verification) ก่อนการออกข้อมูลประจำตัวดิจิทัล ในขณะที่ "Authentication" (SP 800-63B) คือการตรวจสอบว่าผู้ที่กำลังล็อกอินในระบบคือผู้ครอบครองข้อมูลประจำตัว (Authenticator) ที่ถูกต้องจริง',
    evidence: ['แสดงบัตรประชาชนตัวจริงและสแกนใบหน้าที่จุดบริการ ก่อนได้บัญชี', 'เกิดครั้งเดียวตอนสมัคร ส่วนการล็อกอินจากบ้านครั้งต่อไปเป็นอีกขั้นหนึ่ง'] }
];
const scenario = s => `<div data-review-scenario="${s.n}" style="margin-top:36px;padding-top:var(--space-lg);border-top:1px solid var(--line)">\n<h4 style="margin:0 0 var(--space-sm)"><span style="display:block;color:var(--text-dim);font-size:var(--re-support-size);font-weight:400">Scenario ${s.n}</span>${s.title}</h4>\n<p style="margin:0 0 var(--space-md)"><strong>สถานการณ์:</strong> ${s.situation}</p>\n<p style="margin:0 0 var(--space-md)"><strong>คำถาม:</strong> ${s.question}</p>\n<details class="re-self-check" style="margin:0">\n<summary>ลองตอบก่อน แล้วเปิดดูคำตอบ</summary>\n<p data-answer style="margin:0 0 var(--space-xs)">${ANS(s.answer)}</p>\n<p style="margin:0 0 var(--space-md);color:var(--text-dim);font-size:var(--re-support-size)">หัวข้อแนวคิด: ${s.concept}</p>\n<p data-explanation style="margin:0 0 var(--space-md)"><strong>เหตุผล:</strong> ${s.explanation}</p>\n<div data-evidence>\n<p style="margin:0 0 var(--space-xs)"><strong>หลักฐานสำคัญในโจทย์</strong></p>\n<ul style="margin:0">\n${s.evidence.map(e => `<li>${e}</li>`).join('\n')}\n</ul>\n</div>\n</details>\n</div>`;

// ---------- assemble ----------
const out = [];
const add = (...x) => out.push(x.join('\n\n'), '');

add('<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-3-review">',
  '## Domain 3 Summary, Key Distinctions &amp; Review Scenarios',
  'ส่วนนี้เป็นชุดเครื่องมือทบทวนและแบบฝึกปฏิบัติสถานการณ์จำลองระดับ Domain-wide เพื่อเสริมสร้างความเข้าใจเชิงลึกสำหรับทั้ง 2 วัตถุประสงค์ใน Domain 3',
  H3('topic-3-review-scenarios', 'book-open', 'Domain 3 Review &amp; Practical Analysis', true),
  LEADP('ทบทวนได้ 4 แบบ เรียงจากแยกแนวคิด ไปจนถึงลองวิเคราะห์สถานการณ์เอง'),
  `<ol style="margin:0 0 var(--space-md)">\n<li><strong>Concept Distinctions</strong> — 10 คู่แนวคิดที่มักสับสน</li>\n<li><strong>Exam Traps</strong> — 14 คำบ่งชี้ในโจทย์ แบ่งเป็น 4 กลุ่ม เปิดดูคำตอบทีละข้อได้</li>\n<li><strong>Keyword-to-Concept Matrix</strong> — 10 แนวคิด กับคำบ่งชี้ วัตถุประสงค์ และตัวอย่าง</li>\n<li><strong>Review Scenarios</strong> — 12 สถานการณ์ ลองตอบก่อนเปิดเฉลย</li>\n</ol>`);

// 1. Concept distinctions
add(H3('topic-3-review-distinctions', 'arrow-right-left', '1. คู่แนวคิดที่มักสับสนในข้อสอบ (Concept Distinctions)'),
  LEADP('แต่ละคู่ด้านล่างแสดงจุดที่แยกสองแนวคิดออกจากกัน และบอกไว้ด้วยเมื่อสองแนวคิดซ้อนกันหรือใช้ร่วมกันได้'));

add(PAIR('A1', '1. Provisioning vs. Deprovisioning', [
  LINE('user-plus', 'green', 'Provisioning — Give Access', 'กระบวนการจัดเตรียม สร้างตัวตนดิจิทัล และจัดสรรสิทธิ์การเข้าถึงให้แก่ผู้ใช้เริ่มต้นทำงาน', 28),
  LINE('user-minus', 'red', 'Deprovisioning — Remove / Disable Access', 'กระบวนการเพิกถอนสิทธิ์ ระงับการใช้งาน หรือปิดบัญชีเมื่อหมดความจำเป็นหรือพ้นสภาพ', 28).replace('margin:0 0 var(--space-md)', 'margin:0')
].join('\n')));

add(PAIR('A2', '2. Access Review vs. Deprovisioning', [
  P('<strong>Periodic Access Review</strong> คือการตรวจสอบและทบทวนความถูกต้องของสิทธิ์ผู้ใช้งานเป็นระยะ เพื่อค้นหาสิทธิ์ตกค้างหรือสิทธิ์ที่เกินจำเป็น ส่วน <strong>Deprovisioning</strong> คือการลงมือปฏิบัติเพื่อเพิกถอนหรือระงับสิทธิ์การเข้าถึง ซึ่งเกิดขึ้นเมื่อมีเหตุการณ์กระตุ้น (Triggers) หรือหลังผลการตรวจพบ ในลำดับด้านล่าง ขั้น Revoke คือ Deprovisioning'),
  `<ol class="re-flow" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,7.5rem),1fr));gap:var(--space-sm) var(--space-md)" aria-label="ลำดับเมื่อการทบทวนพบสิทธิ์ที่ไม่ถูกต้อง">\n<li><strong>Review</strong><br>การทบทวนพบสิทธิ์ที่ไม่ถูกต้อง</li>\n<li><strong>Authorized Decision</strong><br>ผู้มีอำนาจยืนยันว่าต้องถอน</li>\n<li><strong>Revoke</strong><br>ลงมือถอนหรือระงับสิทธิ์</li>\n<li><strong>Verify</strong><br>ตรวจว่าสิทธิ์ถูกถอนแล้วจริง</li>\n</ol>`,
  NOTE('lightbulb', 'ลำดับนี้คือกรณีที่ Review เป็นผู้พบปัญหา Deprovisioning ไม่จำเป็นต้องรอรอบการทบทวนเสมอไป เหตุการณ์อย่างการลาออกหรือสัญญาสิ้นสุดเป็น Trigger ให้ถอนสิทธิ์ได้ทันที')
].join('\n')));

add(PAIR('A3', '3. Principle of Least Privilege vs. Segregation of Duties', [
  P('<strong>PoLP</strong> ดูสิทธิ์ของบุคคลคนเดียว ส่วน <strong>SoD</strong> ดูว่างานสำคัญหนึ่งงานถูกแบ่งให้หลายคนหรือไม่ จึงใช้ทั้งสองหลักพร้อมกันได้'),
  BOXED([
    { title: 'Principle of Least Privilege (PoLP)', body: ['จำกัดสิทธิ์ของบุคคลคนเดียวให้มีเฉพาะเท่าที่จำเป็นต่องาน (Minimum Necessary Access) และยังเพียงพอให้ทำงานได้', `${OK('Helpdesk รีเซ็ตรหัสผ่านผู้ใช้ได้')}`, `${NO('ไม่มีสิทธิ์ Domain Admin')}`] },
    { title: 'Segregation of Duties (SoD)', body: ['แบ่งขั้นตอนของกระบวนการงานสำคัญให้ใช้คนมากกว่าหนึ่งคนรับผิดชอบร่วมกัน (Multiple People) เพื่อลดความเสี่ยงการทุจริตและความผิดพลาด', `${OK('ทำได้: ผู้ขอซื้อ → ผู้อนุมัติอีกคน')}`, `${NO('ห้าม: ผู้สร้างรายการอนุมัติรายการของตนเอง')}`] }
  ])
].join('\n')));

add(PAIR('A4', '4. Privilege Creep vs. Excessive Permissions', [
  P('<strong>Privilege Creep (Accumulation)</strong> คือการที่สิทธิ์ค่อย ๆ สะสมเพิ่มขึ้นจากการเปลี่ยนบทบาทหรือย้ายฝ่าย (Mover event) โดยสิทธิ์เดิมไม่ได้ถูกเพิกถอนออกไป ส่วน <strong>Excessive Permissions</strong> คือการมีสิทธิ์มากเกินความจำเป็น ซึ่งอาจได้รับเกินมาตั้งแต่เริ่มต้น (Provisioning) หรือเป็นสิทธิ์ที่กว้างเกินขอบเขตงานโดยรวม', 0),
  FIG(creepSvg),
  NOTE('merge', 'สองคำนี้ไม่ได้แยกขาดจากกัน Privilege Creep เป็นสาเหตุหนึ่งของ Excessive Permissions แต่ไม่ใช่สาเหตุเดียว')
].join('\n')));

const ASPECTS = [
  ['ใครกำหนดสิทธิ์', 'เจ้าของทรัพยากร (Resource Owner) ใช้ดุลยพินิจกำหนดสิทธิ์ให้ผู้อื่น', 'นโยบายระบบส่วนกลาง (Central Authority)'],
  ['อิงอะไร', 'การตัดสินใจของเจ้าของ เช่น การตั้งค่าสิทธิ์ไฟล์', 'Security Labels และ Clearances ร่วมกับ Need-to-Know และนโยบาย'],
  ['ผู้ใช้แก้เองได้ไหม', 'เจ้าของแก้ได้ ภายในขอบเขตที่ระบบและนโยบายองค์กรอนุญาต', 'ผู้ใช้แก้ไขเองไม่ได้']
];
const twoCol = (l, r) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:var(--space-xs) var(--space-lg)">
${l}
${r}
</div>`;
add(PAIR('A5', '5. DAC vs. MAC', [
  twoCol('<p style="margin:0;color:var(--re-viz-blue)"><strong>Discretionary Access Control (DAC)</strong></p>', '<p style="margin:0;color:var(--re-viz-green)"><strong>Mandatory Access Control (MAC)</strong></p>'),
  ...ASPECTS.map(([k, d, m]) => `<div data-aspect style="margin-top:var(--space-sm);padding-top:var(--space-sm);border-top:1px solid var(--line)">
<p style="margin:0 0 var(--space-xs);color:var(--text-dim);font-size:var(--re-support-size)">${k}</p>
${twoCol(`<p style="margin:0"><strong>DAC:</strong> ${d}</p>`, `<p style="margin:0"><strong>MAC:</strong> ${m}</p>`)}
</div>`),
  NOTE('lightbulb', 'ดุลยพินิจของเจ้าของใน DAC ไม่ใช่อำนาจไร้ขีดจำกัด และ ACL ถูกใช้ได้ในหลายโมเดล ไม่ได้เป็นสัญลักษณ์ของ DAC เท่านั้น')
].join('\n')));

add(PAIR('A6', '6. RBAC vs. ABAC', [
  P('<strong>RBAC</strong> ผูกสิทธิ์กับตำแหน่งงานหรือบทบาทที่กำหนดไว้ล่วงหน้า (Predefined Job Roles) เหมาะสำหรับการขยายขนาดในองค์กร ส่วน <strong>ABAC</strong> ประเมินสิทธิ์แบบไดนามิกจากคุณลักษณะหลากหลายด้าน (Subject, Object, Requested Action, Environment และอาจใช้ Device Posture)', 0),
  FIG(modelsSvg),
  NOTE('merge', 'สองโมเดลใช้ร่วมกันได้ เช่น ใช้บทบาทจาก RBAC เป็น Attribute หนึ่งในนโยบาย ABAC')
].join('\n')));

add(PAIR('A7', '7. Authentication vs. Authorization', [
  P('<strong>Authentication (AuthN)</strong> คือการพิสูจน์ตัวตนที่ผู้ใช้กล่าวอ้าง (Prove the claimed identity) ผ่านข้อมูลประจำตัว เช่น รหัสผ่าน หรือไบโอเมตริกซ์ ส่วน <strong>Authorization (AuthZ)</strong> คือการตรวจสอบและกำหนดว่าผู้ใช้ที่ผ่านการยืนยันตัวตนแล้วมีสิทธิ์ทำอะไรได้บ้าง (What are you allowed to do?)', 'var(--space-sm)'),
  P('<strong>ตัวอย่าง:</strong> พนักงานฝ่ายขายคนหนึ่งเข้าระบบ HR แล้วพยายามเปิดข้อมูลเงินเดือนของทั้งบริษัท', 0),
  ROWS([
    { icon: 'log-in', tone: 'green', html: `<strong>AuthN</strong> — รหัสผ่านและ MFA ถูกต้อง ${OK('ผ่าน')}` },
    { icon: 'ban', tone: 'red', html: `<strong>AuthZ</strong> — บทบาทฝ่ายขายไม่มีสิทธิ์ดูเงินเดือนทั้งบริษัท ${NO('ปฏิเสธ')}` }
  ]),
  NOTE('lightbulb', 'ยืนยันตัวตนสำเร็จไม่ได้แปลว่าได้รับอนุญาต ทั้งสองขั้นตรวจคนละคำถาม (ตัวอย่างนี้เป็นสถานการณ์สมมติ)')
].join('\n')));

add(PAIR('A8', '8. Identity Proofing vs. Authentication', [
  GROUP([
    { icon: 'id-card', title: 'Identity Proofing (SP 800-63A)', body: ['การตรวจสอบอัตลักษณ์และหลักฐานในโลกจริง (เช่น บัตรประชาชน) ก่อนการออกรหัสดิจิทัล (Enrollment)', '<strong>เกิดเมื่อไร:</strong> โดยทั่วไปตอนลงทะเบียน ก่อนออกข้อมูลประจำตัว'] },
    { icon: 'key', title: 'Authentication (SP 800-63B)', body: ['การยืนยันว่าผู้ล็อกอินเป็นผู้ครอบครอง Authenticator หรือข้อมูลประจำตัวดิจิทัล (เช่น รหัสผ่าน โทเค็น) ที่ถูกต้องจริงในการใช้งานประจำวัน', '<strong>เกิดเมื่อไร:</strong> ทุกครั้งที่เข้าใช้งาน'] }
  ])
].join('\n')));

add(PAIR('A9', '9. Logical vs. Physical Access Controls', [
  ROWS([
    { icon: 'monitor', html: '<strong>Logical Access Controls</strong> — การควบคุมทางเทคโนโลยี ซอฟต์แวร์ และนโยบาย เพื่อจำกัดการเข้าถึงทรัพยากรดิจิทัล (Data, Systems, Networks) เช่น สิทธิ์บัญชี ACL กฎไฟร์วอลล์ และนโยบายรหัสผ่าน' },
    { icon: 'door-open', html: '<strong>Physical Access Controls</strong> — การควบคุมทางกายภาพ เพื่อป้องกันการเข้าถึงสถานที่ อาคาร ห้องเซิร์ฟเวอร์ และอุปกรณ์ฮาร์ดแวร์โดยตรง เช่น บัตรผ่านเข้าออก กุญแจ และยามรักษาความปลอดภัย' }
  ]),
  NOTE('lightbulb', 'Logical Controls ไม่ได้หมายถึงซอฟต์แวร์อย่างเดียว ยังรวมนโยบายและการตั้งค่าบนอุปกรณ์เครือข่าย สิ่งที่แยกสองแบบคือสิ่งที่ถูกป้องกัน ทรัพยากรดิจิทัลหรือพื้นที่และอุปกรณ์ทางกายภาพ')
].join('\n')));

add(PAIR('A10', '10. Disabling vs. Deleting Accounts', [
  GROUP([
    { icon: 'user-x', tone: 'amber', title: 'Disable Account (ระงับการใช้งาน)', body: ['ปิดการใช้งานบัญชีโดยผู้ดูแล (Administrative Disable) บัญชียังอยู่และเปิดใช้ใหม่ได้', 'การเก็บบัญชีและ Audit Logs ต้องเป็นไปตามนโยบายและความสัมพันธ์ของระบบ'] },
    { icon: 'trash', tone: 'red', title: 'Delete Account (ลบทิ้งถาวร)', body: ['การลบบัญชีถาวร ต้องพิจารณานโยบายการเก็บรักษา หลักฐาน ความเป็นเจ้าของไฟล์ และระบบที่ยังผูกกับบัญชีนี้', 'ผลต่อ Audit Logs ขึ้นอยู่กับระบบ ไม่ใช่ว่าการลบบัญชีทำลาย Log เสมอไป'] },
    { icon: 'lock', tone: 'dim', title: 'Account Lockout', body: ['ระบบล็อกบัญชีอัตโนมัติ เช่น เมื่อใส่รหัสผ่านผิดเกินกำหนด มักเป็นการล็อกชั่วคราว แต่บางนโยบายต้องให้ผู้ดูแลปลดล็อก แตกต่างจาก Disable ที่ผู้ดูแลเป็นผู้สั่ง', 'ไม่ได้ออกแบบมาเพื่อเพิกถอนสิทธิ์ของผู้ที่พ้นสภาพ'] }
  ], 160),
  NOTE('shield-alert', 'Disable ไม่ได้ปิดทุกเซสชันเสมอไป เซสชันหรือ Token ที่เปิดค้างอยู่อาจต้องเพิกถอนแยกต่างหาก', 'amber')
].join('\n')));

// 2. Exam traps
add(H3('topic-3-review-traps', 'warning', '2. ข้อสังเกตและจุดจำสำคัญสำหรับข้อสอบ (Exam Traps)'),
  LEADP('อ่านคำบ่งชี้แล้วนึกคำตอบก่อน จากนั้นเปิดดูคำตอบและขอบเขตของคำนั้น'),
  NOTE('circle-alert', 'คำบ่งชี้ช่วยให้จำแนวคิดได้เร็ว แต่ไม่ได้รับประกันคำตอบ ต้องอ่านบริบทของโจทย์ทั้งข้อทุกครั้ง'),
  TRAP_GROUPS.map((g, i) => trapGroup(g, i === 0)).join('\n\n'));

// 3. Keyword-to-concept matrix
add(H3('topic-3-review-quickref', 'list-checks', '3. สรุปคำสำคัญบ่งชี้แนวคิด (Keyword-to-Concept Matrix)'),
  LEADP('แต่ละแถวคือหนึ่งแนวคิด (Concept · แนวคิดสำคัญ) พร้อม 3 มิติ: Exam Trigger Keywords (คำบ่งชี้ในโจทย์ข้อสอบ), Core Purpose (วัตถุประสงค์หลัก) และ Practical Scenario Example (ตัวอย่างสถานการณ์จริง)'),
  NOTE('circle-alert', 'คำบ่งชี้เป็นเพียงตัวช่วยจำ คำเดียวกันอาจปรากฏในโจทย์ที่ถามแนวคิดอื่นได้'),
  `<div data-review-matrix style="margin-top:var(--space-lg)">\n${CONCEPTS.map(conceptRow).join('\n')}\n</div>`);

// 4. Scenarios
add(H3('topic-3-review-practice', 'clipboard-list', '4. สถานการณ์จำลองและแนวคิดการวิเคราะห์ (Review Scenarios)'),
  LEADP('อ่านสถานการณ์และลองตอบก่อน แล้วเปิดดูคำตอบ เหตุผล และหลักฐานสำคัญในโจทย์'),
  SCENARIOS.map(scenario).join('\n\n'));

out.push('</section>');
const section = out.join('\n');

const file = process.argv[2];
if (!file) { process.stdout.write(section); process.exit(0); }
const src = fs.readFileSync(file, 'utf8');
const startTag = '<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-3-review">';
const a = src.indexOf(startTag);
if (a < 0 || src.indexOf(startTag, a + 1) >= 0) throw new Error('review start tag not found exactly once');
const result = src.slice(0, a) + section;
if (process.argv.includes('--dry')) { console.log('dry run: would write', result.length, 'chars (review', section.length, ')'); process.exit(0); }
fs.writeFileSync(file, result);
console.log('wrote', file, 'review chars', section.length);
export { TRAP_GROUPS, CONCEPTS, SCENARIOS };
