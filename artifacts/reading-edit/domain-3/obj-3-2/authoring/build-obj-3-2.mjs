// Generates the Objective 3.2 section of content/isc2-cc-2026/reading-edit/domain-3.md and splices it
// between <section ... id="obj-3-2"> and <section ... id="domain-3-review">. Agent 03 authoring tool.
// Usage: node build-obj-3-2.mjs <domain-3.md> [--dry]
import fs from 'node:fs';
import { icon } from './icons32.mjs';

const I = (name, size = 20, tone = 'blue', mt) => icon(name, size, tone, mt);

// ---------- shared semantic-spacing helpers (tokens from css/reading-edit.css) ----------
const H3 = (id, text, first = false) => first
  ? `<h3 id="${id}" style="margin-top:var(--space-xl)">${text}</h3>`
  : `<h3 id="${id}" style="margin-top:var(--space-2xl);padding-top:var(--space-lg);border-top:1px solid var(--line)">${text}</h3>`;
const H4 = (ic, text, tone = 'blue', major = false) =>
  `<h4 style="display:flex;align-items:center;gap:10px;margin-top:${major ? 'var(--space-2xl)' : 'var(--space-xl)'}">${I(ic, 22, tone)}<span>${text}</span></h4>`;
const FIG = (svg, caption) => `<figure class="re-figure" style="border:0;padding:0;margin-block:var(--space-xl) var(--space-lg)">\n${svg}\n${caption ? `<figcaption>${caption}</figcaption>\n` : ''}</figure>`;
const LINE = (ic, tone, label, text, mt = 'var(--space-lg)') =>
  `<p style="display:flex;gap:10px;align-items:flex-start;margin-block:${mt}">${I(ic, 20, tone, 4)}<span><strong>${label}</strong> ${text}</span></p>`;
const EXAM = (title, paras) => `<div class="reading-callout tip" role="note" style="margin-block:var(--space-xl) var(--space-lg)">\n<div class="reading-callout-header">${I('graduation-cap', 20, 'blue')}<span>${title}</span></div>\n${paras.map(p => `<p>${p}</p>`).join('\n')}\n</div>`;
const GROUP = (items, minCol = 230) => `<div class="re-compare" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,${minCol}px),1fr));gap:var(--space-lg) var(--space-xl);margin-block:var(--space-lg) var(--space-xl)">\n${items.map(it =>
  `<div class="re-compare-item" style="border:0;border-top:1px solid var(--line);border-radius:0;padding:var(--space-sm) 0 0">\n<p style="display:flex;align-items:center;gap:10px;margin:0 0 var(--space-xs)">${it.icon ? I(it.icon, it.size || 24, it.tone || 'blue') : ''}<strong>${it.title}</strong></p>\n${(Array.isArray(it.body) ? it.body : [it.body]).map((b, i, a) => `<p style="margin:0 0 ${i === a.length - 1 ? '0' : 'var(--space-xs)'}">${b}</p>`).join('\n')}\n</div>`).join('\n')}\n</div>`;
const ROWS = items => `<ul class="re-rows" style="margin-block:var(--space-md) var(--space-lg)">\n${items.map(it => it.icon ? `<li style="display:flex;gap:12px;align-items:flex-start">${I(it.icon, 20, it.tone || 'blue', 4)}<span>${it.html}</span></li>` : `<li>${it.html}</li>`).join('\n')}\n</ul>`;
const HINT = n => `<p style="display:flex;align-items:center;gap:8px;margin:var(--space-lg) 0 calc(-1 * var(--space-md));color:var(--text-dim);font-size:var(--re-support-size)">${I('arrow-right-left', 16, 'dim')}<span>ตารางนี้มี ${n} คอลัมน์ บนจอแคบเลื่อนภายในกรอบตารางไปทางขวาได้</span></p>`;
const TABLE = md => `<div class="reading-table-group">\n\n${md}\n\n</div>`;
const OK = t => `<span class="re-status is-allowed">${t}</span>`;
const NO = t => `<span class="re-status is-denied">${t}</span>`;
const WARN = t => `<span class="re-status" style="border-color:var(--re-viz-amber)">${t}</span>`;
const SVGOPEN = (id, h, label, max = 480) => `<svg id="${id}" viewBox="0 0 400 ${h}" role="img" aria-label="${label}" style="display:block;width:100%;max-width:${max}px;height:auto;margin:0 auto">`;
const T = (x, y, s, opt = {}) => `<text x="${x}" y="${y}" font-size="${(opt.size || 16) + 1}"${opt.anchor ? ` text-anchor="${opt.anchor}"` : ''} fill="${opt.fill || 'var(--text)'}"${opt.regular ? ' style="font-weight:400"' : ''}${opt.rotate ? ` transform="rotate(${opt.rotate} ${x} ${y})"` : ''}>${s}</text>`;
const person = (cx, cy, stroke = 'var(--re-viz-blue)') => `<circle cx="${cx}" cy="${cy - 9}" r="8" fill="none" stroke="${stroke}" stroke-width="2"/><path d="M${cx - 13} ${cy + 15} a13 13 0 0 1 26 0" fill="none" stroke="${stroke}" stroke-width="2"/>`;
const doc = (x, y, stroke, dashed) => `<path d="M${x} ${y} h18 l8 8 v26 h-26 z" fill="none" stroke="${stroke}" stroke-width="2"${dashed ? ' stroke-dasharray="4 3"' : ''}/>`;
const arrowDown = (x, y1, y2, stroke = 'var(--text-dim)') => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2 - 7}" stroke="${stroke}" stroke-width="2"/><polygon points="${x - 5},${y2 - 8} ${x + 5},${y2 - 8} ${x},${y2}" fill="${stroke}"/>`;
const branch = (x, y1, ys, xs, stroke = 'var(--text-dim)') => `<path d="M${x} ${y1} V${ys} M${xs[0]} ${ys} H${xs[1]}" fill="none" stroke="${stroke}" stroke-width="2"/>` + xs.map(bx => arrowDown(bx, ys, ys + 22, stroke)).join('');
const arrowRight = (x1, x2, y, stroke = 'var(--text-dim)') => `<line x1="${x1}" y1="${y}" x2="${x2 - 7}" y2="${y}" stroke="${stroke}" stroke-width="2"/><polygon points="${x2 - 8},${y - 5} ${x2 - 8},${y + 5} ${x2},${y}" fill="${stroke}"/>`;

// ---------- 3.2.1 biometric chart (synthetic, single source of truth for curve + demo) ----------
const BIO = { A: { far: 8, frr: 1 }, B: { far: 3, frr: 3 }, C: { far: 0.5, frr: 9 } };
const X = { A: 120, B: 220, C: 320 };
const yOf = pct => 250 - pct * 21; // plot: 0% at y=250, 10% at y=40
// Monotone cubic Hermite (Fritsch–Carlson): never overshoots, so FAR is strictly falling and FRR strictly rising.
function catmull(points) {
  const n = points.length, dx = [], m = [], t = [];
  for (let i = 0; i < n - 1; i++) { dx[i] = points[i + 1][0] - points[i][0]; m[i] = (points[i + 1][1] - points[i][1]) / dx[i]; }
  t[0] = m[0]; t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; }
    const al = t[i] / m[i], be = t[i + 1] / m[i], h = al * al + be * be;
    if (h > 9) { const k = 3 / Math.sqrt(h); t[i] = k * al * m[i]; t[i + 1] = k * be * m[i]; }
  }
  let d = `M${points[0][0]} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i], [x1, y1] = points[i + 1], h = dx[i] / 3;
    d += ` C${(x0 + h).toFixed(1)} ${(y0 + t[i] * h).toFixed(1)} ${(x1 - h).toFixed(1)} ${(y1 - t[i + 1] * h).toFixed(1)} ${x1} ${y1.toFixed(1)}`;
  }
  return d;
}
const farPts = [[56, yOf(10)], [X.A, yOf(BIO.A.far)], [X.B, yOf(BIO.B.far)], [X.C, yOf(BIO.C.far)], [384, yOf(0.2)]];
const frrPts = [[56, yOf(0.2)], [X.A, yOf(BIO.A.frr)], [X.B, yOf(BIO.B.frr)], [X.C, yOf(BIO.C.frr)], [372, yOf(10)]];
const bioChart = [
  SVGOPEN('d3-biometric-tradeoff', 330, 'กราฟแนวคิดสมมติ แกนนอนคือความเข้มงวดของการจับคู่ที่เพิ่มขึ้นไปทางขวา แกนตั้งคืออัตราความผิดพลาด FAR เส้นทึบลดลงเมื่อเข้มงวดขึ้น FRR เส้นประเพิ่มขึ้นเมื่อเข้มงวดขึ้น สองเส้นตัดกันที่จุด CER หรือ EER ที่ตำแหน่ง B เกณฑ์ A ผ่อนปรน และ C เข้มงวด'),
  `<line x1="56" y1="30" x2="56" y2="250" stroke="var(--text-dim)" stroke-width="1.5"/>`,
  `<line x1="56" y1="250" x2="382" y2="250" stroke="var(--text-dim)" stroke-width="1.5"/><polygon points="382,245 382,255 392,250" fill="var(--text-dim)"/>`,
  T(50, 46, '10%', { anchor: 'end', size: 15, fill: 'var(--text-dim)', regular: true }),
  T(50, 254, '0%', { anchor: 'end', size: 15, fill: 'var(--text-dim)', regular: true }),
  T(18, 150, 'อัตราความผิดพลาด', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true, rotate: -90 }),
  ...['A', 'B', 'C'].map(k => `<line x1="${X[k]}" y1="34" x2="${X[k]}" y2="250" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="3 4"/>` + T(X[k], 274, k, { anchor: 'middle', size: 17 })),
  `<path d="${catmull(farPts)}" fill="none" stroke="var(--re-viz-red)" stroke-width="3"/>`,
  `<path d="${catmull(frrPts)}" fill="none" stroke="var(--re-viz-amber)" stroke-width="3" stroke-dasharray="9 6"/>`,
  T(384, 232, 'FAR', { anchor: 'end', size: 17, fill: 'var(--re-viz-red)' }),
  T(384, 24, 'FRR', { anchor: 'end', size: 17, fill: 'var(--re-viz-amber)' }),
  `<line x1="${X.B}" y1="146" x2="${X.B}" y2="${yOf(3) - 8}" stroke="var(--text)" stroke-width="1.5"/>`,
  `<circle cx="${X.B}" cy="${yOf(3)}" r="6" fill="var(--text)"/>`,
  T(X.B, 140, 'CER / EER', { anchor: 'middle', size: 16 }),
  T(220, 298, 'ความเข้มงวดของการจับคู่ →', { anchor: 'middle', size: 16 }),
  T(220, 322, 'ค่าสมมติเพื่อการเรียนรู้ ไม่ใช่ผลวัดของอุปกรณ์จริง', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

const bar = (label, pct, color, dashed) => `<div style="display:grid;grid-template-columns:3.2rem 1fr 3.4rem;gap:10px;align-items:center;margin-block:6px"><strong>${label}</strong><span style="display:block;height:12px;border-radius:6px;background:var(--line)"><span style="display:block;height:100%;width:${pct * 10}%;border-radius:6px;background:${color}${dashed ? ';background-image:repeating-linear-gradient(90deg,transparent 0 6px,var(--bg) 6px 9px)' : ''}"></span></span><span>${pct}%</span></div>`;
const bioOption = (k, title, effect) => `<details class="re-self-check" name="d3-bio-threshold">\n<summary>${title}</summary>\n${bar('FAR', BIO[k].far, 'var(--re-viz-red)')}\n${bar('FRR', BIO[k].frr, 'var(--re-viz-amber)', true)}\n<p>${effect}</p>\n</details>`;

// ---------- 3.2.2 SoD workflow ----------
const sodRow = (y, who, role, task, task2) => person(40, y + 40) + T(76, y + 28, who, { size: 17 }) + T(76, y + 51, role, { size: 15, fill: 'var(--text-dim)', regular: true }) + T(76, y + 74, task, { regular: true }) + (task2 ? T(76, y + 96, task2, { regular: true }) : '');
const sodSvg = [
  SVGOPEN('d3-sod-workflow', 456, 'ตัวอย่างการแบ่งหน้าที่ในธุรกรรมการเงิน Employee A ฝ่าย Purchasing สร้างและส่ง Purchase Order จากนั้น Employee B ฝ่าย Payment Processing ตรวจ อนุมัติ และจ่ายเงิน จากนั้น Employee C หรือระบบ ฝ่าย Record Keeping บันทึก Transactions ตรวจ Bank Statement และกระทบยอด เส้นประแดงพร้อมกากบาทชี้จาก Employee A ไปที่ขั้น Approval แสดงว่า Employee A อนุมัติคำขอของตัวเองไม่ได้'),
  sodRow(8, 'Employee A', 'Purchasing · Request', 'สร้างและส่ง Purchase Order'),
  `<line x1="70" y1="118" x2="330" y2="118" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5"/>`,
  arrowDown(40, 100, 146),
  sodRow(144, 'Employee B', 'Payment Processing · Approval', 'ตรวจและอนุมัติ PO แล้วจ่ายเงิน'),
  `<line x1="70" y1="254" x2="330" y2="254" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5"/>`,
  arrowDown(40, 236, 282),
  sodRow(280, 'Employee C หรือระบบ', 'Record Keeping · Reconciliation', 'บันทึก Transactions', 'ตรวจ Bank Statement และกระทบยอด'),
  `<path d="M310 44 C 392 58, 394 186, 352 191" fill="none" stroke="var(--re-viz-red)" stroke-width="2.5" stroke-dasharray="7 5"/>`,
  `<polygon points="354,185 354,197 342,191" fill="var(--re-viz-red)"/>`,
  `<circle cx="380" cy="121" r="13" fill="var(--bg)" stroke="var(--re-viz-red)" stroke-width="2.5"/><path d="M374 115 l12 12 M386 115 l-12 12" stroke="var(--re-viz-red)" stroke-width="2.5"/>`,
  `<rect x="8" y="398" width="384" height="54" rx="8" fill="none" stroke="var(--re-viz-red)" stroke-width="1.5" stroke-dasharray="6 4"/>`,
  T(200, 421, '✗ A อนุมัติ PO ของตัวเองไม่ได้', { anchor: 'middle', size: 16, fill: 'var(--re-viz-red)' }),
  T(200, 440, 'ตามนโยบายตัวอย่างในบทเรียนนี้', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

// ---------- 3.2.3 three control dimensions ----------
const block = (y, label, ok) => `<rect x="40" y="${y}" width="176" height="30" rx="5" fill="none" stroke="${ok ? 'var(--re-viz-green)' : 'var(--re-viz-amber)'}" stroke-width="2"${ok ? '' : ' stroke-dasharray="6 4"'}/>` + T(52, y + 21, label, { size: 15, regular: true });
const dimSvg = [
  SVGOPEN('d3-control-dimensions', 600, 'สามมุมมองของการจำกัดความเสี่ยง Least Privilege แนวดิ่งคือปริมาณสิทธิ์ของบัญชีหนึ่ง ตัดสิทธิ์ที่เกินงานออกแต่เก็บสิทธิ์ที่จำเป็นไว้ Segregation of Duties แนวนอนคือขั้นตอนงานเดียวที่กระจายให้หลายคน ขอ อนุมัติ บันทึก Need-to-Know คือชุดข้อมูลเฉพาะที่งานต้องใช้ โครงการที่ได้รับมอบหมายเปิดได้ ข้อมูลที่ไม่เกี่ยวกับงานไม่เปิดแม้ Clearance ถึง'),
  T(8, 22, 'Least Privilege · แนวดิ่ง', { size: 17 }),
  T(8, 44, 'สิทธิ์ของบัญชีหนึ่งบัญชี', { size: 15, fill: 'var(--text-dim)', regular: true }),
  block(60, 'Domain Admin', false), block(96, 'Delete Security Logs', false),
  `<line x1="30" y1="138" x2="226" y2="138" stroke="var(--re-viz-green)" stroke-width="2"/>`,
  block(146, 'Read SIEM Reports', true), block(182, 'Read Security Logs', true),
  T(234, 86, 'เกินงาน', { size: 15, fill: 'var(--re-viz-amber)' }), T(234, 106, '→ ตัดออก', { size: 15, regular: true }),
  T(234, 143, 'พอดีกับงาน', { size: 15, fill: 'var(--re-viz-green)' }),
  T(234, 186, 'จำเป็น', { size: 15, fill: 'var(--re-viz-green)' }), T(234, 206, '→ เก็บไว้', { size: 15, regular: true }),
  `<line x1="8" y1="236" x2="392" y2="236" stroke="var(--line)" stroke-width="1"/>`,
  T(8, 264, 'Segregation of Duties · แนวนอน', { size: 17 }),
  T(8, 286, 'งานสำคัญหนึ่งงานกระจายให้หลายคน', { size: 15, fill: 'var(--text-dim)', regular: true }),
  person(60, 330), person(200, 330), person(340, 330),
  arrowRight(84, 174, 330), arrowRight(224, 314, 330),
  T(60, 372, 'ขอ', { anchor: 'middle', regular: true }), T(200, 372, 'อนุมัติ', { anchor: 'middle', regular: true }), T(340, 372, 'บันทึก', { anchor: 'middle', regular: true }),
  `<line x1="8" y1="398" x2="392" y2="398" stroke="var(--line)" stroke-width="1"/>`,
  T(8, 426, 'Need-to-Know · ข้อมูลเฉพาะงาน', { size: 17 }),
  T(8, 448, 'Clearance ถึงระดับ แต่ต้องมีเหตุจำเป็นต่องานด้วย', { size: 15, fill: 'var(--text-dim)', regular: true }),
  doc(47, 470, 'var(--re-viz-green)', false), doc(187, 470, 'var(--re-viz-amber)', true), doc(327, 470, 'var(--re-viz-amber)', true),
  T(60, 528, 'โครงการ A', { anchor: 'middle', size: 15, regular: true }), T(60, 550, 'ได้รับมอบหมาย', { anchor: 'middle', size: 15, fill: 'var(--re-viz-green)' }),
  T(200, 528, 'โครงการ B', { anchor: 'middle', size: 15, regular: true }), T(200, 550, 'ไม่เกี่ยวกับงาน', { anchor: 'middle', size: 15, fill: 'var(--re-viz-amber)' }),
  T(340, 528, 'แฟ้ม HR', { anchor: 'middle', size: 15, regular: true }), T(340, 550, 'ไม่เกี่ยวกับงาน', { anchor: 'middle', size: 15, fill: 'var(--re-viz-amber)' }),
  T(200, 588, 'เปิดได้เฉพาะชุดข้อมูลที่งานต้องใช้', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

// ---------- 3.2.5 MAC decision architecture ----------
const box = (x, y, w, h, stroke, dashed) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="${stroke}" stroke-width="2"${dashed ? ' stroke-dasharray="6 4"' : ''}/>`;
const macSvg = [
  SVGOPEN('d3-mac-decision', 470, 'MAC เปรียบเทียบ Clearance ของผู้ใช้ กับ Classification Label ของเอกสาร ร่วมกับเงื่อนไข Need-to-Know ภายใต้นโยบายส่วนกลาง แล้วจึงตัดสินอนุญาตหรือปฏิเสธ เจ้าของเอกสารและผู้ใช้เปลี่ยนนโยบายเองไม่ได้'),
  box(8, 8, 184, 104, 'var(--re-viz-blue)'), person(40, 56),
  T(66, 40, 'Subject', { size: 17 }), T(66, 62, 'ผู้ใช้', { size: 15, fill: 'var(--text-dim)', regular: true }),
  T(20, 98, 'Clearance: Secret', { size: 15 }),
  box(208, 8, 184, 104, 'var(--re-viz-blue)'), doc(222, 30, 'var(--re-viz-blue)', false),
  T(260, 40, 'Object', { size: 17 }), T(260, 62, 'เอกสาร', { size: 15, fill: 'var(--text-dim)', regular: true }),
  T(220, 98, 'Label: Confidential', { size: 15 }),
  box(110, 130, 180, 58, 'var(--text-dim)'),
  T(200, 154, 'Need-to-Know', { anchor: 'middle', size: 16 }), T(200, 176, 'งานนี้ต้องใช้หรือไม่', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  arrowDown(56, 112, 218), arrowDown(344, 112, 218), arrowDown(200, 188, 218),
  box(8, 218, 384, 72, 'var(--text)'),
  T(200, 246, 'Central Policy · นโยบายส่วนกลาง', { anchor: 'middle', size: 17 }),
  T(200, 270, 'ระบบเทียบ Clearance กับ Label และเงื่อนไขอื่น', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  branch(200, 290, 302, [101, 299]),
  box(8, 324, 186, 50, 'var(--re-viz-green)'), T(101, 355, 'อนุญาต · ผ่านทุกเงื่อนไข', { anchor: 'middle', size: 15 }),
  box(206, 324, 186, 50, 'var(--re-viz-red)', true), T(299, 355, 'ปฏิเสธ · ขาดเงื่อนไขใด', { anchor: 'middle', size: 15 }),
  box(8, 398, 384, 64, 'var(--text-dim)'),
  T(200, 424, 'เจ้าของเอกสารหรือผู้ใช้', { anchor: 'middle', size: 16 }),
  T(200, 448, 'เปลี่ยนนโยบายหรือ Label ตามใจตัวเองไม่ได้', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');
const LEVELS = ['Unclassified', 'Confidential', 'Secret', 'Top Secret'];
const levelsSvg = [
  SVGOPEN('d3-mac-levels', 236, 'ระดับชั้นความลับตัวอย่างจากต่ำไปสูง Unclassified Confidential Secret และ Top Secret ระดับที่สูงขึ้นจำกัดการเข้าถึงมากขึ้น', 440),
  ...LEVELS.map((l, i) => { const y = 176 - i * 50, w = 170 + i * 50; return `<rect x="8" y="${y}" width="${w}" height="40" rx="6" fill="none" stroke="var(--re-viz-blue)" stroke-width="${1.5 + i * 0.5}"/>` + T(22, y + 26, l, { size: 16 }); }).reverse(),
  `<line x1="372" y1="204" x2="372" y2="52" stroke="var(--text-dim)" stroke-width="2"/><polygon points="366,54 378,54 372,42" fill="var(--text-dim)"/>`, T(372, 30, 'สูง', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  T(372, 226, 'ต่ำ', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

// ---------- 3.2.6 RBAC many-to-many ----------
const U = [['มาลี', 80], ['วิภา', 150], ['ธนา', 220]];
const R = [['Emergency', 'Nurse', 80], ['Cardiologist', '', 150], ['Emergency', 'Physician', 220]];
const PM = [['บันทึกสัญญาณชีพ', 80], ['ดูเวชระเบียน', 150], ['สั่งยาควบคุม', 220]];
const UR = [[0, 0], [1, 0], [2, 1], [2, 2]];
const RP = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1], [2, 2]];
const rbacSvg = [
  SVGOPEN('d3-rbac-relation', 292, 'ความสัมพันธ์แบบหลายต่อหลาย มาลีและวิภาใช้บทบาท Emergency Nurse ร่วมกัน ธนาได้รับสองบทบาทคือ Cardiologist และ Emergency Physician บทบาท Emergency Nurse ให้สิทธิ์บันทึกสัญญาณชีพและดูเวชระเบียน Cardiologist และ Emergency Physician ให้สิทธิ์ดูเวชระเบียนและสั่งยาควบคุม ตัวอย่างสมมติ'),
  T(32, 30, 'Users', { anchor: 'middle', size: 16, fill: 'var(--text-dim)' }), T(154, 30, 'Roles', { anchor: 'middle', size: 16, fill: 'var(--text-dim)' }), T(326, 30, 'Permissions', { anchor: 'middle', size: 16, fill: 'var(--text-dim)' }),
  ...UR.map(([u, r]) => `<line x1="60" y1="${U[u][1]}" x2="98" y2="${R[r][2]}" stroke="var(--re-viz-blue)" stroke-width="2"/>`),
  ...RP.map(([r, p]) => `<line x1="210" y1="${R[r][2]}" x2="256" y2="${PM[p][1]}" stroke="var(--re-viz-green)" stroke-width="2"/>`),
  ...U.map(([n, y]) => box(4, y - 20, 56, 40, 'var(--re-viz-blue)') + T(32, y + 6, n, { anchor: 'middle', size: 16 })),
  ...R.map(([a, b, y]) => box(98, y - 26, 112, 52, 'var(--text)') + (b ? T(154, y - 3, a, { anchor: 'middle', size: 15 }) + T(154, y + 16, b, { anchor: 'middle', size: 15 }) : T(154, y + 6, a, { anchor: 'middle', size: 15 }))),
  ...PM.map(([n, y]) => box(256, y - 20, 140, 40, 'var(--re-viz-green)') + T(326, y + 6, n, { anchor: 'middle', size: 15, regular: true })),
  T(200, 284, 'ชื่อ บทบาท และสิทธิ์เป็นตัวอย่างสมมติ', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

// ---------- 3.2.7 ABAC architecture + evaluator ----------
const chip = (x, y, w, title, ex) => box(x, y, w, 64, 'var(--re-viz-blue)') + T(x + 12, y + 26, title, { size: 16 }) + T(x + 12, y + 50, ex, { size: 15, fill: 'var(--text-dim)', regular: true });
const abacSvg = [
  SVGOPEN('d3-abac-evaluation', 504, 'ABAC รวมคุณลักษณะของผู้ใช้ ทรัพยากร สภาพแวดล้อม และอุปกรณ์ กับการกระทำที่ร้องขอไว้ในกรอบเดียว แล้วส่งทั้งหมดไปประเมินกับนโยบายในขั้น Policy Evaluation นโยบายเขียนและดูแลโดยผู้มีอำนาจแยกต่างหาก ผลคืออนุญาตหรือปฏิเสธทีละคำขอ แล้วระบบบังคับใช้ผลนั้น'),
  `<rect x="2" y="2" width="396" height="210" rx="10" fill="none" stroke="var(--text-dim)" stroke-width="1.5" stroke-dasharray="5 4"/>`, chip(8, 8, 188, 'Subject', 'แผนก ตำแหน่ง สถานะ'), chip(204, 8, 188, 'Resource', 'ประเภท ความลับ เจ้าของ'),
  chip(8, 82, 188, 'Environment', 'เวลา วัน สถานที่'), chip(204, 82, 188, 'Device', 'เครื่องบริษัท เข้ารหัส'),
  box(8, 156, 384, 48, 'var(--re-viz-amber)'),
  T(20, 186, 'Requested Action', { size: 16 }), T(380, 186, 'Read · Write · Delete', { anchor: 'end', size: 15, regular: true }),
  arrowDown(106, 212, 244),
  box(8, 244, 196, 70, 'var(--text)'),
  T(106, 272, 'Policy Evaluation', { anchor: 'middle', size: 17 }), T(106, 296, 'ประเมินทีละคำขอ', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  box(230, 244, 162, 70, 'var(--text-dim)', true),
  T(311, 272, 'Policy', { anchor: 'middle', size: 16 }), T(311, 296, 'ผู้ดูแลนโยบายเขียน', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  `<line x1="230" y1="279" x2="212" y2="279" stroke="var(--text-dim)" stroke-width="2" stroke-dasharray="4 3"/><polygon points="213,274 213,284 205,279" fill="var(--text-dim)"/>`,
  branch(106, 314, 328, [100, 300]),
  box(8, 350, 184, 50, 'var(--re-viz-green)'), T(100, 381, 'Permit · อนุญาต', { anchor: 'middle', size: 16 }),
  box(208, 350, 184, 50, 'var(--re-viz-red)', true), T(300, 381, 'Deny · ปฏิเสธ', { anchor: 'middle', size: 16 }),
  arrowDown(200, 400, 436),
  T(200, 460, 'ระบบบังคับใช้ผลการตัดสิน', { anchor: 'middle', size: 16 }),
  T(200, 484, '(Enforcement)', { anchor: 'middle', size: 15, fill: 'var(--text-dim)', regular: true }),
  '</svg>'
].join('\n');

const POLICY = [
  { key: 'dept', label: 'subject.department == "Finance"', test: r => r.dept === 'Finance', show: r => `department = "${r.dept}"` },
  { key: 'type', label: 'resource.type == "FinanceContract"', test: r => r.type === 'FinanceContract', show: r => `type = "${r.type}"` },
  { key: 'managed', label: 'device.managed == true', test: r => r.managed === true, show: r => `managed = ${r.managed}` },
  { key: 'enc', label: 'device.encrypted == true', test: r => r.encrypted === true, show: r => `encrypted = ${r.encrypted}` },
  { key: 'from', label: 'environment.time >= "08:30"', test: r => r.time >= '08:30', show: r => `time = "${r.time}"` },
  { key: 'to', label: 'environment.time <= "17:00"', test: r => r.time <= '17:00', show: r => `time = "${r.time}"` },
  { key: 'act', label: 'action == "read"', test: r => r.action === 'read', show: r => `action = "${r.action}"` }
];
const base = { dept: 'Finance', type: 'FinanceContract', managed: true, encrypted: true, time: '10:15', action: 'read' };
const REQUESTS = [
  { id: 1, title: 'คำขอ 1 · อรจาก Finance อ่านสัญญาด้วยโน้ตบุ๊กบริษัท 10:15', r: { ...base }, device: 'โน้ตบุ๊กบริษัท' },
  { id: 2, title: 'คำขอ 2 · อรคนเดิม ไฟล์เดิม แต่ขอลบ (delete)', r: { ...base, action: 'delete' }, device: 'โน้ตบุ๊กบริษัท' },
  { id: 3, title: 'คำขอ 3 · อรคนเดิม อ่านไฟล์เดิม เวลา 18:40', r: { ...base, time: '18:40' }, device: 'โน้ตบุ๊กบริษัท' },
  { id: 4, title: 'คำขอ 4 · อรคนเดิม อ่านจากมือถือส่วนตัวที่เข้ารหัส', r: { ...base, managed: false }, device: 'มือถือส่วนตัว' },
  { id: 5, title: 'คำขอ 5 · อรคนเดิม โน้ตบุ๊กบริษัทที่ปิดการเข้ารหัส', r: { ...base, encrypted: false }, device: 'โน้ตบุ๊กบริษัท' },
  { id: 6, title: 'คำขอ 6 · ภพจาก HR อ่านสัญญาด้วยโน้ตบุ๊กบริษัท 10:15', r: { ...base, dept: 'HR' }, device: 'โน้ตบุ๊กบริษัท' }
];
const evaluate = r => POLICY.map(c => ({ ...c, pass: c.test(r) }));
const abacOption = q => {
  const res = evaluate(q.r), permit = res.every(c => c.pass), failed = res.filter(c => !c.pass);
  const why = permit ? 'ทุกเงื่อนไขเป็นจริง นโยบายจึงอนุญาตเฉพาะการอ่าน' : `เงื่อนไข <code>${failed.map(c => c.label).join('</code> และ <code>')}</code> ไม่เป็นจริง นโยบายจึงตกไปที่ <code>OTHERWISE DENY</code>`;
  return `<details class="re-self-check" name="d3-abac-request" data-abac-request='${JSON.stringify(q.r)}' data-abac-expected="${permit ? 'PERMIT' : 'DENY'}">\n<summary>${q.title}</summary>\n<p style="margin-bottom:var(--space-xs)"><strong>คำขอ</strong> ${q.device} · <code>action = "${q.r.action}"</code> · <code>time = "${q.r.time}"</code></p>\n<ul class="re-rows" style="margin-block:0 var(--space-sm)">\n${res.map(c => `<li>${c.pass ? OK('ผ่าน') : NO('ไม่ผ่าน')} <code>${c.label}</code> · ค่าจริง <code>${c.show(q.r)}</code></li>`).join('\n')}\n</ul>\n<p><strong>ผลลัพธ์</strong> ${permit ? OK('PERMIT · อนุญาต') : NO('DENY · ปฏิเสธ')} ${why}</p>\n</details>`;
};

// ---------- section assembly ----------
const out = [];
const add = (...x) => out.push(x.join('\n\n'), '');

add(`<section class="reading-objective-section reading-structured-objective" id="obj-3-2">`,
  `## Objective 3.2: Understand Logical Access Controls`,
  `<p class="reading-intro-label"><svg class="reading-label-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>การควบคุมการเข้าถึงเชิงตรรกะตัดสินว่าใครหรือกระบวนการใดเข้าถึงระบบ แอปพลิเคชัน ข้อมูล และทรัพยากรดิจิทัลได้ ทำอะไรได้ และภายใต้เงื่อนไขใด</p>`);

// 3.2.1
add(H3('topic-3-2-logical-controls', '3.2.1 Logical vs. Physical Access Controls: สิ่งที่ถูกปกป้องเป็นตัวแบ่ง', true),
  `การควบคุมการเข้าถึงแบ่งเป็นสองกลุ่มใหญ่ตาม **สิ่งที่ถูกปกป้อง** ไม่ใช่ตามว่าใช้ซอฟต์แวร์หรือฮาร์ดแวร์ กลุ่มแรกปกป้องทรัพยากรดิจิทัล กลุ่มที่สองปกป้องพื้นที่และอุปกรณ์ที่จับต้องได้`,
  GROUP([
    { icon: 'monitor', title: 'Logical Access Controls · เชิงตรรกะ', body: ['ปกป้องระบบคอมพิวเตอร์ เครือข่าย ข้อมูล ฐานข้อมูล และแอปพลิเคชัน โดยกำหนดว่าใครทำอะไรกับทรัพยากรดิจิทัลได้ภายใต้เงื่อนไขใด', 'ใช้ได้ทั้งซอฟต์แวร์ ฮาร์ดแวร์ และนโยบาย เช่น <strong>รหัสผ่าน</strong>, <strong>ACL</strong> (Access Control List), <strong>การเข้ารหัสข้อมูล</strong> และ <strong>ไฟร์วอลล์</strong>'] },
    { icon: 'building', title: 'Physical Access Controls · ทางกายภาพ', body: ['ปกป้องสถานที่ อาคาร ห้องเซิร์ฟเวอร์ และอุปกรณ์ฮาร์ดแวร์ โดยกั้นหรือคัดกรองการเข้าถึงทางกายภาพโดยตรง', 'เช่น <strong>รั้ว</strong>, <strong>ประตูล็อก</strong>, <strong>ยามรักษาความปลอดภัย</strong> (Security Guards), <strong>บัตรผ่านเข้าออก</strong> (Access Badges) และ <strong>กล้องวงจรปิด</strong> (CCTV)'] }
  ]),
  `ไฟร์วอลล์อาจเป็นอุปกรณ์ฮาร์ดแวร์ แต่ยังเป็น Logical Control เพราะคัดกรองการเข้าถึงเครือข่ายและข้อมูล ส่วนเครื่องอ่านบัตรหน้าห้องมีซอฟต์แวร์อยู่ข้างใน แต่เป็น Physical Control เพราะสิ่งที่ปกป้องคือพื้นที่`,
  H4('fingerprint', 'ชีวมิติใช้ได้ทั้งสองฝั่ง'),
  `การตรวจชีวมิติ (Biometric Matching) เช่น ลายนิ้วมือหรือม่านตา เป็นวิธียืนยันตัวตนที่ใช้ได้ทั้งสองกลุ่ม จะนับเป็นแบบใดขึ้นกับทรัพยากรที่มันเฝ้าอยู่`,
  ROWS([
    { icon: 'monitor', html: '<strong>ปลดล็อกโน้ตบุ๊กหรือเข้าแอปด้วยลายนิ้วมือ</strong> — ปกป้องทรัพยากรดิจิทัล จึงทำหน้าที่เป็น Logical Access Control' },
    { icon: 'building', html: '<strong>เปิดประตูห้องเซิร์ฟเวอร์ด้วยลายนิ้วมือ</strong> — ปกป้องพื้นที่ จึงทำหน้าที่เป็น Physical Access Control' }
  ]),
  H4('chart-line', 'Biometric Performance: FAR, FRR และ CER', 'blue', true),
  `เครื่องชีวมิติไม่ได้ตอบว่า “ใช่หรือไม่ใช่” ตรง ๆ มันเทียบตัวอย่างที่สแกนได้กับแม่แบบที่ลงทะเบียนไว้ แล้วให้คะแนนความคล้าย จากนั้นใช้ **เกณฑ์ (Threshold)** ตัดสินว่ายอมรับหรือปฏิเสธ เกณฑ์นี้ทำให้เกิดความผิดพลาดได้สองทางที่สวนทางกัน`,
  GROUP([
    { icon: 'user-check', tone: 'red', title: 'FAR · False Acceptance Rate', body: ['สัดส่วนครั้งที่ระบบ <strong>ยอมรับผู้ที่ไม่ใช่เจ้าของ</strong> (Impostor) ผิดพลาดนี้กระทบความปลอดภัยโดยตรง', 'บทเรียนนี้เรียกว่า <strong>Type II Error</strong>'] },
    { icon: 'user-x', tone: 'amber', title: 'FRR · False Rejection Rate', body: ['สัดส่วนครั้งที่ระบบ <strong>ปฏิเสธเจ้าของตัวจริง</strong> ผู้ใช้ต้องสแกนซ้ำ เสียเวลา และภาระ Helpdesk เพิ่มขึ้น บางตำราเรียกว่า <strong>Insult Rate</strong>', 'บทเรียนนี้เรียกว่า <strong>Type I Error</strong>'] }
  ]),
  LINE('lightbulb', 'dim', 'เรื่อง Type I และ Type II:', 'การจับคู่ข้างบนใช้ตามแบบแผนของบทเรียนนี้ ซึ่งตั้งสมมติฐานว่าผู้ขอเข้าเป็นเจ้าของตัวจริง การปฏิเสธเจ้าของจึงเป็น Type I ถ้าตำราตั้งสมมติฐานกลับด้าน ชื่อทั้งสองจะสลับกัน จึงควรจำจากความหมาย “ยอมรับผิดคน” กับ “ปฏิเสธคนจริง” เป็นหลัก'),
  `เมื่อปรับเกณฑ์ให้ **เข้มงวดขึ้น** FAR มักลดลง แต่ FRR มักเพิ่มขึ้น เมื่อปรับให้ **ผ่อนปรนลง** จะกลับกัน จุดที่สองเส้นตัดกันเรียกว่า **Crossover Error Rate (CER)** หรือ **Equal Error Rate (EER)**`,
  FIG(bioChart, 'เส้นทึบสีแดงคือ FAR เส้นประสีเหลืองคือ FRR จุด B คือจุดที่สองค่าเท่ากัน เส้นโค้งเป็นภาพแนวคิดสมมติ อุปกรณ์จริงแต่ละรุ่นมีรูปเส้นต่างกัน'),
  `เลือกตำแหน่งเกณฑ์ A, B หรือ C ด้านล่างเพื่อดูว่าความผิดพลาดสองแบบเปลี่ยนไปอย่างไร เปิดได้ทีละตัวเลือก ปิดตัวเลือกที่เปิดอยู่เพื่อเริ่มใหม่ ตัวเลขทั้งหมดเป็น **ค่าสมมติเพื่อการเรียนรู้**`,
  bioOption('A', 'A · เกณฑ์ผ่อนปรน', 'คนจริงผ่านง่าย แทบไม่ต้องสแกนซ้ำ แต่โอกาสยอมรับผิดคนสูงที่สุดในสามตำแหน่ง เหมาะกับจุดที่มีมาตรการอื่นช่วยคัดกรองอยู่แล้ว'),
  bioOption('B', 'B · เกณฑ์ที่จุดตัด (CER / EER)', 'FAR เท่ากับ FRR พอดี เป็นจุดอ้างอิงที่ดีสำหรับเปรียบเทียบเทคโนโลยี แต่ไม่ได้แปลว่าเป็นเกณฑ์ใช้งานที่ดีที่สุดสำหรับทุกพื้นที่'),
  bioOption('C', 'C · เกณฑ์เข้มงวด', 'ยอมรับผิดคนน้อยลงมาก แต่คนจริงถูกปฏิเสธบ่อยขึ้นจนต้องสแกนซ้ำ เหมาะกับพื้นที่ที่ความเสียหายจากการปล่อยผิดคนรุนแรงกว่าความไม่สะดวก'),
  LINE('lightbulb', 'blue', 'CER ใช้เปรียบเทียบ ไม่ใช่สั่งให้ใช้:', 'ค่า CER หรือ EER ต่ำบอกว่าเทคโนโลยีแม่นยำกว่า <strong>เมื่อทดสอบด้วยชุดข้อมูลและเงื่อนไขที่เทียบกันได้</strong> ส่วนเกณฑ์ใช้งานจริงควรเลือกตามความเสี่ยงของแต่ละพื้นที่ ซึ่งมักไม่ใช่จุดที่ FAR เท่ากับ FRR', 'var(--space-lg) var(--space-xl)'),
  H4('scan-eye', 'สถานการณ์: ห้องนิรภัยเทียบกับประตูอัตโนมัติที่สนามบิน'),
  `องค์กรด้านความมั่นคงติดตั้งเครื่องสแกนม่านตา (Iris Scanner) สองจุดที่มีเป้าหมายต่างกันมาก จุดแรกคือประตูห้องนิรภัยเก็บข้อมูลลับทางทหาร จุดที่สองคือประตูผ่านอัตโนมัติ (Automated Border Gate) ที่สนามบินนานาชาติ`,
  GROUP([
    { icon: 'vault', title: 'ห้องนิรภัย · เน้น FAR ต่ำ', body: ['<strong>เป้าหมาย</strong> ลดโอกาสที่ผู้ไม่มีสิทธิ์ผ่านเข้าไปให้ต่ำที่สุดเท่าที่ทำได้ แม้เจ้าหน้าที่ตัวจริงจะถูกปฏิเสธบ้าง', '<strong>การตั้งค่า</strong> ใช้เกณฑ์เข้มงวด (ใกล้ C) FAR ที่วัดได้ลดลง แต่ไม่ได้รับประกันว่าจะไม่มีการยอมรับผิดคนเลย', '<strong>ผลข้างเคียง</strong> FRR สูงขึ้น เจ้าหน้าที่อาจต้องสแกน 2–3 ครั้ง ซึ่งยอมรับได้ในบริบทนี้ และมักใช้ร่วมกับบัตร PIN หรือผู้ควบคุมพื้นที่'] },
    { icon: 'plane', title: 'ประตูสนามบิน · เน้น FRR ต่ำ', body: ['<strong>เป้าหมาย</strong> ให้ผู้โดยสารหลายหมื่นคนต่อชั่วโมงผ่านได้ต่อเนื่อง ไม่เกิดคิวสะสมหน้าประตู', '<strong>การตั้งค่า</strong> ผ่อนเกณฑ์ลงเล็กน้อย (ใกล้ A) เพื่อให้คนจริงผ่านเร็วและ FRR ต่ำ', '<strong>มาตรการเสริม</strong> FAR ที่สูงขึ้นถูกชดเชยด้วยเจ้าหน้าที่ตรวจซ้ำเป็นด่านที่สอง ผู้ที่ระบบปฏิเสธจะถูกส่งไปตรวจด้วยคน'] }
  ]),
  `ทั้งสองจุดอาจใช้อุปกรณ์รุ่นเดียวกันและมีค่า CER เท่ากัน ต่างกันแค่ตำแหน่งเกณฑ์ที่เลือกตามความเสี่ยง ผู้จัดซื้อเปรียบเทียบ CER ของหลายรุ่นภายใต้การทดสอบที่เทียบกันได้ ส่วนผู้ดูแลพื้นที่เลือกเกณฑ์ใช้งาน`,
  EXAM('จำสอบ: FAR กับ FRR', ['<strong>FAR</strong> = ยอมรับผิดคน (Impostor Accepted) กระทบความปลอดภัย · <strong>FRR</strong> = ปฏิเสธคนจริง (Valid User Rejected) กระทบความสะดวก', 'เข้มงวดขึ้น → FAR ลง FRR ขึ้น · <strong>CER/EER</strong> = จุดที่ FAR = FRR ใช้เปรียบเทียบความแม่นยำของระบบ ค่ายิ่งต่ำยิ่งแม่นยำเมื่อเงื่อนไขทดสอบเทียบกันได้']),
  H4('clipboard-check', 'ตรวจผลจริงเทียบกับสิทธิ์ที่อนุมัติ', 'blue', true),
  `Logical Access Control ต้องบังคับใช้ได้จริง ไม่ใช่แค่เขียนไว้ในนโยบาย ตัวอย่างสมมติ: ผู้มีอำนาจตามนโยบายอนุมัติให้นักวิเคราะห์ **อ่านรายงานรายเดือนเท่านั้น** ไม่ให้แก้ Payroll และไม่ให้ดูแล Network แต่เมื่อทดสอบจริงกลับพบว่าแก้ Payroll ได้`,
  TABLE(`| สิทธิ์ | อนุมัติไว้ | ผลตรวจก่อนแก้ | หลังแก้และทดสอบซ้ำ |
|---|---|---|---|
| อ่านรายงานรายเดือน | ${OK('ให้')} | ${OK('ใช้ได้')} | ${OK('อ่านได้ · ถูกต้อง')} |
| แก้ไข Payroll | ${NO('ไม่ให้')} | ${WARN('ใช้ได้ · เกินอนุมัติ')} | ${NO('ถูกปฏิเสธ · ถูกต้อง')} |
| ดูแล Network | ${NO('ไม่ให้')} | ${NO('ถูกปฏิเสธ')} | ${NO('ถูกปฏิเสธ · ถูกต้อง')} |`),
  `การตรวจซ้ำต้องได้ผลทั้งสองด้าน ด้านบวกคืองานที่อนุมัติยังทำได้ (อ่านรายงานสำเร็จ) ด้านลบคือสิ่งที่ไม่อนุมัติถูกปฏิเสธจริง (แก้ Payroll และดูแล Network ไม่ได้) ถ้าตรวจแค่ด้านเดียว อาจตัดสิทธิ์เกินจนงานหยุด หรือคิดว่าแก้แล้วทั้งที่ยังเปิดอยู่`);

// 3.2.2
add(H3('topic-3-2-sod', '3.2.2 Segregation of Duties (SoD): แบ่งงานสำคัญให้หลายคน'),
  `**Segregation of Duties (SoD)** หรือ **Separation of Duties** คือหลักการควบคุมภายในที่แบ่งหน้าที่ซึ่งขัดกันในกระบวนการสำคัญ (Critical Tasks) ให้คนมากกว่าหนึ่งคนรับผิดชอบ เพื่อไม่ให้คนใดคนหนึ่งควบคุมงานที่อ่อนไหวได้ตั้งแต่ต้นจนจบ`,
  `ในทางปฏิบัติ องค์กรแยกขั้น **ขอ (Request)** **อนุมัติ (Approval)** และ **ดำเนินการหรือบันทึก (Execution / Recording)** ออกจากกัน และจำกัดสิทธิ์ที่ทับซ้อนกัน การแบ่งต้องบังคับใช้ผ่านสิทธิ์ในระบบด้วย ไม่ใช่แค่ตั้งชื่อตำแหน่งต่างกัน`,
  LINE('lightbulb', 'blue', 'หลักสำคัญ:', 'One Critical Process → Multiple Responsible Parties และผู้สร้างรายการต้องไม่อนุมัติรายการของตัวเอง'),
  H4('workflow', 'ตัวอย่างธุรกรรมการเงินสามขั้น'),
  `ตัวอย่างจากบทเรียนแบ่งการจัดซื้อและจ่ายเงินเป็นสามหน้าที่ แต่ละคนเห็นและทำได้เฉพาะส่วนของตน`,
  FIG(sodSvg, 'ลูกศรแสดงลำดับงาน เส้นประสีเทาคือขอบเขตหน้าที่ระหว่างคน ตัวอย่างนี้ใช้สามขั้นตามบทเรียน กระบวนการจริงอาจต้องการสองคนหรือมากกว่าตามความเสี่ยงของงาน'),
  `ถ้า Employee A ซึ่งสร้าง Purchase Order สามารถอนุมัติและจ่ายเงินเองได้ A ก็สร้างผู้ขายปลอมแล้วโอนเงินให้ตัวเองได้โดยไม่มีใครเห็น การแยก B ออกมาทำให้ต้องมีอีกคนตรวจก่อนเงินออก และการให้ C หรือระบบกระทบยอดกับ Bank Statement ทำให้รายการผิดปกติถูกพบภายหลังได้`,
  H4('target', 'SoD ช่วยอะไร'),
  GROUP([
    { icon: 'banknote', title: 'Prevent Fraud', body: 'คนเดียวสร้างและอนุมัติรายการให้ตัวเองไม่ได้ การทุจริตจึงทำยากขึ้นและถูกพบง่ายขึ้น' },
    { icon: 'circle-alert', title: 'Prevent Errors', body: 'อีกคนตรวจงานก่อนดำเนินการต่อ ความผิดพลาดจากการกรอกหรือคำนวณจึงถูกจับได้เร็ว' },
    { icon: 'ban', title: 'Prevent Unauthorized Actions', body: 'ขั้นที่อ่อนไหวต้องผ่านผู้มีอำนาจอีกคน การกระทำนอกอำนาจจึงหยุดได้ก่อนเกิดผล' },
    { icon: 'shield-alert', title: 'Mitigate Insider Threats', body: 'คนในที่คิดร้ายต้องหาคนร่วมมือ ความเสี่ยงจากคนคนเดียวจึงลดลง' }
  ], 260),
  `ผลที่ตามมาคือ **Accountability** ชัดขึ้น เพราะรู้ว่าใครทำขั้นใด การยับยั้งภัยจากคนใน (Deter Insider Threats) และความมั่นคงปลอดภัยโดยรวมที่แข็งแรงขึ้น`,
  LINE('warning', 'amber', 'ข้อจำกัด:', 'SoD ลดโอกาสที่คนคนเดียวจะทำผิดได้ แต่ไม่รับประกันว่าป้องกันการทุจริตได้ทั้งหมด หลายคนยังสมรู้ร่วมคิดกันได้ (Collusion) และถ้าคนเดียวถือสิทธิ์ทั้งสามบทบาท การตั้งชื่อหน้าที่แยกกันก็ไม่มีผล', 'var(--space-lg) var(--space-xl)'));

// 3.2.3
add(H3('topic-3-2-polp-vs-sod', '3.2.3 Least Privilege, SoD และ Need-to-Know: สามมิติที่ทำงานร่วมกัน'),
  `ทั้งสามหลักการลดความเสี่ยงจากการเข้าถึง แต่ตอบคำถามต่างกัน **Least Privilege** ถามว่าบัญชีนี้มีสิทธิ์มากเกินงานหรือไม่ **Segregation of Duties** ถามว่างานสำคัญถูกคนเดียวคุมทั้งหมดหรือไม่ และ **Need-to-Know** ถามว่างานนี้ต้องใช้ข้อมูลชุดนี้จริงหรือไม่`,
  FIG(dimSvg, 'แนวดิ่งและแนวนอนเป็นภาพช่วยจำของบทเรียน แนวดิ่งหมายถึงปริมาณสิทธิ์ของบัญชีเดียว แนวนอนหมายถึงขั้นตอนงานที่ต่อกัน ไม่ได้หมายถึงลำดับชั้นในผังองค์กร'),
  `Least Privilege ไม่ได้แปลว่าให้สิทธิ์น้อยที่สุดจนทำงานไม่ได้ สิทธิ์ที่จำเป็นต้องอยู่ครบ ส่วน Need-to-Know ต่างจากระดับสิทธิ์ ผู้ที่มี Clearance สูงก็ยังเปิดข้อมูลที่ไม่เกี่ยวกับงานของตนไม่ได้`,
  HINT(4),
  TABLE(`| มิติ | Least Privilege | Segregation of Duties | Need-to-Know |
|---|---|---|---|
| **Focus** | สิทธิ์ของบัญชีรายบุคคล | ขั้นตอนของกระบวนการทำงาน | ข้อมูลเฉพาะที่งานต้องใช้ |
| **Core Rule** | ให้ **Minimum Necessary Access** | งานสำคัญต้องมี **Multiple People** และห้ามอนุมัติรายการตัวเอง | เปิดได้เฉพาะข้อมูลที่งานที่ได้รับอนุญาตต้องใช้ แม้ Clearance จะถึง |
| **Primary Risk Mitigated** | บัญชีถูกแฮกแล้วความเสียหายลุกลาม (Blast Radius) | การทุจริต การฉ้อโกง และความผิดพลาดโดยคนคนเดียว | การเปิดเผยข้อมูลอ่อนไหวให้ผู้ที่ไม่มีเหตุจำเป็น |
| **Exam Keyword Triggers** | *Minimum necessary*, *Excessive permissions* | *Single person controls entire process*, *Approving own request* | *Clearance alone*, *Not assigned to the project* |`),
  `<p style="color:var(--text-dim);font-size:var(--re-support-size);margin-top:calc(-1 * var(--space-sm))">คำใบ้ในคอลัมน์ Need-to-Know เป็นตัวอย่างที่เพิ่มเพื่อช่วยแยกแนวคิด ไม่ได้มาจากสไลด์ของบทเรียน</p>`,
  H4('merge', 'ใช้ร่วมกันได้ ไม่ต้องเลือกอย่างใดอย่างหนึ่ง'),
  `ทั้งสามเป็นหลักการ ไม่ใช่โมเดลควบคุมการเข้าถึงที่แข่งกัน ระบบจ่ายเงินหนึ่งระบบใช้ได้พร้อมกัน`,
  ROWS([
    { icon: 'key', tone: 'green', html: '<strong>Least Privilege</strong> — เจ้าหน้าที่จัดซื้อมีสิทธิ์สร้าง Purchase Order แต่ไม่มีสิทธิ์ผู้ดูแลระบบ' },
    { icon: 'users', html: '<strong>SoD</strong> — Purchase Order ที่เขาสร้าง ต้องให้อีกคนอนุมัติ' },
    { icon: 'file-search', html: '<strong>Need-to-Know</strong> — เขาเปิดได้เฉพาะเอกสารผู้ขายของรายการที่ตนรับผิดชอบ ไม่เห็นสัญญาของฝ่ายอื่น' }
  ]),
  EXAM('จำสอบ: แยกสามหลักการจากคำในโจทย์', ['สิทธิ์ของบัญชีเดียวเกินงาน → <strong>Least Privilege</strong> · คนเดียวทำครบทั้งขอและอนุมัติ → <strong>SoD</strong> · มี Clearance แต่ไม่ได้ทำงานที่ต้องใช้ข้อมูลนั้น → <strong>Need-to-Know</strong>']));

// 3.2.4 DAC
const dacOption = (title, entry, effect, label = 'รายการ ACL ของ User C') => `<details class="re-self-check" name="d3-dac-share">\n<summary>${title}</summary>\n<p style="margin-bottom:var(--space-xs)"><strong>${label}</strong> <code>${entry}</code></p>\n<p>${effect}</p>\n</details>`;
add(H3('topic-3-2-dac', '3.2.4 Discretionary Access Control (DAC): เจ้าของเป็นผู้ตัดสิน'),
  `**DAC (Discretionary Access Control)** ให้ **เจ้าของทรัพยากร (Resource Owner)** หรือผู้ที่ได้รับมอบอำนาจควบคุม ตัดสินว่าใครเข้าถึงทรัพยากรนั้นได้และทำอะไรได้บ้าง สิทธิ์จึงขึ้นกับดุลยพินิจของเจ้าของ ไม่ได้มาจากผู้ดูแลส่วนกลางทั้งหมด`,
  `ดุลยพินิจนี้ยังอยู่ภายใต้ข้อจำกัดของระบบและนโยบายองค์กร เช่น นโยบายห้ามแชร์ข้อมูลออกนอกบริษัท และระบบยังเป็นผู้บังคับใช้สิทธิ์ที่เจ้าของกำหนด`,
  H4('file-key', 'ACL: รายการสิทธิ์ที่ติดอยู่กับไฟล์'),
  `DAC มักบันทึกสิทธิ์ไว้ใน **Access Control List (ACL)** ที่ผูกกับวัตถุ แต่ละรายการระบุผู้ใช้หรือกลุ่มกับสิทธิ์ เช่น Read, Write หรือ Execute บางระบบรองรับรายการ Deny ที่ระบุชัดด้วย ACL ไม่ได้เป็นของ DAC เพียงอย่างเดียว ไฟร์วอลล์และระบบอื่นก็ใช้ ACL เช่นกัน`,
  `ตัวอย่างสมมติ: สุดาสร้างไฟล์ <code>Q3-Budget.xlsx</code> บนระบบแชร์ไฟล์ ในฐานะเจ้าของ เธอกำหนดสิทธิ์ดังนี้`,
  TABLE(`| ผู้ใช้ | รายการใน ACL | ผลที่เกิดขึ้น |
|---|---|---|
| **สุดา (Owner)** | Full Control | อ่าน แก้ และเปลี่ยน ACL ได้ |
| **User A** | Read | ${OK('เปิดอ่านได้')} แก้ไม่ได้ |
| **User B** | Read, Write | ${OK('อ่านและแก้ได้')} |
| **User C** | ไม่มีรายการ | ${NO('เปิดไม่ได้')} เพราะไม่ได้รับสิทธิ์ |`),
  `User C ถูกปฏิเสธเพราะ **ไม่มีรายการที่ให้สิทธิ์** ไม่ใช่เพราะมีรายการ Deny ทั้งสองต่างกัน ในระบบอย่าง Windows NTFS รายการ Deny ที่ระบุชัดมักมีผลเหนือ Allow ที่ได้มาทางกลุ่ม และสิทธิ์อาจสืบทอด (Inheritance) จากโฟลเดอร์แม่ ตารางนี้จึงเป็นภาพย่อ ไม่ได้จำลองการประเมินของระบบใดทั้งหมด`,
  `ลองเลือกสิ่งที่สุดาทำกับ User C เพื่อดูว่าการตัดสินใจของเจ้าของเปลี่ยนสถานะการเข้าถึงอย่างไร เปิดได้ทีละตัวเลือก`,
  dacOption('สุดาไม่เปลี่ยนอะไร', 'ไม่มีรายการ', `User C ${NO('เปิดไม่ได้')} ระบบไม่พบสิทธิ์ที่อนุญาต`),
  dacOption('สุดาเพิ่มสิทธิ์ Read ให้ User C', 'User C : Read', `User C ${OK('เปิดอ่านได้')} แต่ ${NO('บันทึกการแก้ไขไม่ได้')} เพราะไม่มี Write`),
  dacOption('สุดาเพิ่มสิทธิ์ Read และ Write ให้ User C', 'User C : Read, Write', `User C ${OK('อ่านและแก้ได้')} ถ้า User C ไม่จำเป็นต้องแก้ไฟล์นี้ นี่คือการแชร์เกินจำเป็น`),
  dacOption('สุดาพยายามแชร์ให้บัญชีนอกบริษัท', 'external.partner : Read', `${NO('ระบบปฏิเสธการเพิ่มรายการ')} ถ้านโยบายองค์กรห้ามแชร์ออกภายนอก ดุลยพินิจของเจ้าของยังอยู่ใต้ข้อจำกัดของระบบ`, 'รายการที่สุดาพยายามเพิ่ม'),
  H4('terminal', 'ตัวอย่างจริง: สิทธิ์ไฟล์บน Linux'),
  `บน Linux/Unix เจ้าของไฟล์เปลี่ยนสิทธิ์ของไฟล์ตัวเองได้ด้วย <code>chmod</code> โดยไม่ต้องขอผู้ดูแลระบบ นี่คือลักษณะของ DAC ตัวอย่างนี้เป็นข้อมูลสังเคราะห์`,
  `<div class="re-raw-log" role="region" aria-label="ตัวอย่างคำสั่งสังเคราะห์บน Linux ที่เจ้าของไฟล์เพิ่มสิทธิ์เขียนให้กลุ่ม" tabindex="0">`,
  `<pre class="reading-code-block"><code class="language-text" style="font-variant-ligatures:none">suda@ws01:~/finance&#36; ls -l q3-budget.xlsx&#10;-rw-r----- 1 suda finance 18432 Mar  3 09:14 q3-budget.xlsx&#10;suda@ws01:~/finance&#36; chmod g+w q3-budget.xlsx&#10;suda@ws01:~/finance&#36; ls -l q3-budget.xlsx&#10;-rw-rw---- 1 suda finance 18432 Mar  3 09:14 q3-budget.xlsx</code></pre>`,
  `</div>`,
  TABLE(`| ส่วนของ <code>-rw-r-----</code> | ใคร | ความหมาย |
|---|---|---|
| <code>rw-</code> | เจ้าของ <code>suda</code> | อ่านและเขียนได้ |
| <code>r--</code> | กลุ่ม <code>finance</code> | อ่านได้อย่างเดียว ก่อน <code>chmod g+w</code> |
| <code>---</code> | ผู้ใช้อื่น | ไม่มีสิทธิ์ |`),
  `หลัง <code>chmod g+w</code> กลุ่ม finance ได้สิทธิ์เขียนเพิ่ม (<code>rw-</code>) ล็อกนี้แสดงว่าเจ้าของเปลี่ยนสิทธิ์เองได้ แต่ไม่ได้บอกว่าการให้สิทธิ์เขียนนั้นเหมาะสมกับงานหรือไม่ บน Windows ใช้หลักเดียวกันผ่าน NTFS Permissions ในหน้าต่าง Security ของไฟล์`,
  GROUP([
    { icon: 'badge-check', tone: 'green', title: 'ข้อดี', body: ['<strong>Flexible</strong> ยืดหยุ่น เจ้าของปรับสิทธิ์ได้ตามงานจริง', '<strong>User-friendly</strong> ใช้งานง่าย และไม่ต้องรอผู้ดูแลส่วนกลางทุกครั้งที่เปลี่ยนสิทธิ์รายไฟล์'] },
    { icon: 'warning', tone: 'amber', title: 'ข้อจำกัด', body: ['เจ้าของอาจตั้งสิทธิ์ผิดหรือแชร์กว้างเกินจำเป็น (<strong>Excessive Access</strong>)', 'โปรแกรมประสงค์ร้าย เช่น Trojan Horse ที่ทำงานด้วยบัญชีผู้ใช้ จะได้สิทธิ์ทั้งหมดของผู้ใช้นั้นด้วย DAC อย่างเดียวจึงต้องใช้ร่วมกับมาตรการอื่น เช่น Anti-malware'] }
  ]),
  LINE('graduation-cap', 'blue', 'จำสอบ:', '<code>DAC = Owner Decides</code> · คำใบ้ในโจทย์ Resource Owner, Owner grants permissions, File owner controls access'));

// 3.2.5 MAC
const MAC_CASES = [
  { q: 'Clearance Secret · เอกสาร Confidential · ได้รับมอบหมายงานนี้', a: OK('อนุญาต'), why: 'Clearance ถึงระดับ Label และมี Need-to-Know ครบทั้งสองเงื่อนไข' },
  { q: 'Clearance Confidential · เอกสาร Secret · ได้รับมอบหมายงานนี้', a: NO('ปฏิเสธ'), why: 'Clearance ต่ำกว่า Label แม้มีเหตุจำเป็นต่องานก็เปิดไม่ได้' },
  { q: 'Clearance Top Secret · เอกสาร Top Secret · ไม่ได้อยู่ในโครงการ', a: NO('ปฏิเสธ'), why: 'Clearance ถึงระดับ แต่ไม่มี Need-to-Know Clearance อย่างเดียวไม่พอ' },
  { q: 'เจ้าของเอกสาร Secret อยากให้เพื่อนที่ไม่มี Clearance ช่วยอ่าน', a: NO('ปฏิเสธ'), why: 'ใน MAC เจ้าของเปลี่ยนสิทธิ์ตามดุลยพินิจไม่ได้ นโยบายส่วนกลางเป็นผู้ตัดสิน' }
];
add(H3('topic-3-2-mac', '3.2.5 Mandatory Access Control (MAC): นโยบายส่วนกลางเป็นผู้ตัดสิน'),
  `**MAC (Mandatory Access Control)** บังคับใช้นโยบายที่ **ผู้มีอำนาจส่วนกลาง (Central Authority)** กำหนด ผู้ใช้ทั่วไปและเจ้าของทรัพยากรเปลี่ยนสิทธิ์ตามดุลยพินิจของตัวเองไม่ได้ ระบบตัดสินโดยเทียบป้ายกำกับของข้อมูลกับสิทธิ์ของผู้ขอ`,
  GROUP([
    { icon: 'tag', title: 'Security Classification / Label', body: 'ติดอยู่กับวัตถุ (Object) เช่น ไฟล์หรือเอกสาร บอกระดับความลับของข้อมูล' },
    { icon: 'id-card', title: 'Security Clearance', body: 'มอบให้ผู้ใช้ (Subject) หลังตรวจสอบประวัติตามนโยบาย บอกระดับข้อมูลที่ผู้นั้นได้รับความไว้วางใจ' }
  ]),
  FIG(levelsSvg, 'ระดับชั้นความลับตัวอย่างจากบทเรียน ระดับยิ่งสูง ข้อมูลยิ่งอ่อนไหวและผู้ที่เข้าถึงได้ยิ่งจำกัด'),
  `Clearance ที่สูงกว่าแสดงว่าผ่านเกณฑ์ระดับสำหรับข้อมูลชั้นต่ำกว่า แต่ไม่ได้แปลว่าเปิดเอกสารชั้นต่ำกว่าได้ทุกฉบับโดยอัตโนมัติ เงื่อนไขอื่นของนโยบายยังต้องผ่าน`,
  FIG(macSvg, 'ระบบนำ Clearance, Label และ Need-to-Know ไปตัดสินภายใต้นโยบายส่วนกลาง ขาดเงื่อนไขใดเงื่อนไขหนึ่งก็ถูกปฏิเสธ'),
  LINE('file-search', 'blue', 'Clearance อย่างเดียวไม่พอ:', 'ในตัวอย่างข้อมูลลับของรัฐ ผู้ใช้ต้องมี <strong>Need-to-Know</strong> ที่ชอบธรรม และผ่านเงื่อนไขอื่นของนโยบายด้วย ผู้มี Clearance ระดับ Top Secret ที่ไม่ได้อยู่ในโครงการก็ยังถูกปฏิเสธ Need-to-Know เสริมกับ Least Privilege แต่ไม่ใช่สิ่งเดียวกัน Least Privilege จำกัดปริมาณสิทธิ์ ส่วน Need-to-Know จำกัดชุดข้อมูลที่งานต้องใช้'),
  H4('list-checks', 'ลองตัดสินแบบ MAC'),
  `แต่ละข้อใช้ **นโยบายอ่านข้อมูลลับแบบย่อ**: อนุญาตเมื่อ Clearance ถึงระดับ Label และมี Need-to-Know เท่านั้น นโยบาย MAC จริงและโมเดลความปลอดภัยแต่ละแบบมีกฎละเอียดกว่านี้ เช่น กฎการเขียน ลองตอบในใจก่อนเปิดดูเฉลย`,
  ...MAC_CASES.map((c, i) => `<details class="re-self-check">\n<summary>กรณี ${i + 1} · ${c.q}</summary>\n<p>${c.a} ${c.why}</p>\n</details>`),
  GROUP([
    { icon: 'badge-check', tone: 'green', title: 'ข้อดี', body: 'จำกัดการเปิดเผยข้อมูลโดยไม่ได้รับอนุญาตได้เข้มงวด เพราะผู้ใช้เปลี่ยนนโยบายเองไม่ได้ แต่ไม่รับประกันว่าข้อมูลจะไม่รั่วในทุกกรณี' },
    { icon: 'warning', tone: 'amber', title: 'ข้อจำกัด', body: 'ขาดความยืดหยุ่น (Inflexible) บริหารจัดการซับซ้อน (Complex to Manage) และมีต้นทุนการดำเนินงานสูง เพราะต้องจัดระดับข้อมูลและผู้ใช้ทั้งหมด' }
  ]),
  `MAC พบในเครือข่ายทางทหาร หน่วยงานความมั่นคงของรัฐ และระบบปฏิบัติการ **SELinux** ซึ่งบังคับใช้นโยบายแบบ Mandatory ที่ผู้ดูแลกำหนดไว้ แต่นโยบาย SELinux ส่วนใหญ่ควบคุมว่าโปรเซสประเภทใดเข้าถึงไฟล์ประเภทใดได้ (Type Enforcement) ไม่จำเป็นต้องใช้ระดับชั้นความลับแบบทหาร`,
  LINE('graduation-cap', 'blue', 'จำสอบ:', '<code>MAC = Security Labels + Central Policy</code> · คำใบ้ในโจทย์ Security Classification, Clearance, Confidential, Secret, Top Secret, Central Authority'));

// 3.2.6 RBAC
add(H3('topic-3-2-rbac', '3.2.6 Role-Based Access Control (RBAC): บทบาทเป็นตัวกำหนดสิทธิ์'),
  `**RBAC (Role-Based Access Control)** ผูกสิทธิ์ (Permissions) ไว้กับ **บทบาท (Role)** ที่สะท้อนหน้าที่งาน แล้วมอบบทบาทให้ผู้ใช้ตามตำแหน่งงานจริง ผู้ใช้จึงได้สิทธิ์ผ่านบทบาท ไม่ได้ถูกตั้งสิทธิ์ทีละคน`,
  `<p style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-block:var(--space-md) var(--space-lg)">${I('users', 22)}<strong>Users</strong><span aria-hidden="true">→</span>${I('id-card', 22)}<strong>Assigned Roles</strong><span aria-hidden="true">→</span>${I('key', 22, 'green')}<strong>Permissions</strong></p>`,
  FIG(rbacSvg, 'ผู้ใช้หลายคนใช้บทบาทเดียวกันได้ ผู้ใช้หนึ่งคนถือหลายบทบาทได้เมื่อนโยบายอนุญาต และสิทธิ์เดียวกันอาจอยู่ในหลายบทบาท สิทธิ์รวมของธนามาจากทั้งสองบทบาท'),
  `บทบาทคือชุดสิทธิ์ตามหน้าที่งาน **ไม่ใช่ผู้อนุมัติ** การมอบบทบาทให้ใครยังต้องผ่านผู้มีอำนาจอนุมัติ การยืนยันตัวตน และการทบทวนสิทธิ์ตามปกติ`,
  H4('stethoscope', 'ตัวอย่างโรงพยาบาลและ ERP'),
  ROWS([
    { html: '<strong>Emergency Nurse</strong> — บันทึกสัญญาณชีพและดูเวชระเบียนผู้ป่วยในความดูแล แต่สั่งยาควบคุมไม่ได้' },
    { html: '<strong>Cardiologist</strong> — ดูเวชระเบียนและสั่งยาตามความเชี่ยวชาญ รวมถึงยาควบคุม' },
    { html: '<strong>Pharmacist</strong> — ตรวจและจ่ายยาตามใบสั่งแพทย์' },
    { html: '<strong>Finance Employee</strong> — บันทึกรายการบัญชีในระบบ ERP ขององค์กร' }
  ]),
  `สิทธิ์ข้างบนเป็นตัวอย่างสมมติ ไม่ใช่กฎทางการแพทย์หรือขององค์กรใดโดยทั่วไป ตัวอย่างจากบทเรียนอีกแบบคือ HR Manager เข้าถึงระเบียนพนักงาน, IT Staff เข้าถึงการตั้งค่าระบบ และ Finance Employee เข้าถึงระบบบัญชี ถ้ามีพนักงานการเงินใหม่ 20 คน ผู้ดูแลมอบ Finance Role ครั้งเดียวต่อคนแทนการตั้งสิทธิ์ทีละรายการ`,
  GROUP([
    { icon: 'refresh-cw', title: 'Administrative Simplicity', body: 'แก้สิทธิ์ที่บทบาทครั้งเดียว มีผลกับทุกคนในบทบาทนั้น' },
    { icon: 'copy', title: 'Consistency', body: 'คนในงานเดียวกันได้สิทธิ์ชุดเดียวกัน ลดความคลาดเคลื่อนรายบุคคล' },
    { icon: 'trending-up', title: 'Scalability', body: 'องค์กรโตขึ้นก็เพิ่มผู้ใช้เข้าบทบาทเดิมได้โดยไม่ต้องออกแบบใหม่' },
    { icon: 'user-plus', title: 'Efficient Onboarding', body: 'พนักงานใหม่เริ่มงานได้เร็วเมื่อได้รับบทบาทที่อนุมัติแล้ว' }
  ], 260),
  H4('warning', 'บทบาทที่ดีกับบทบาทที่มีปัญหา', 'amber'),
  GROUP([
    { icon: 'shield-check', tone: 'green', title: 'Well-defined Role', body: 'สะท้อนหน้าที่งานจริง มีสิทธิ์เท่าที่จำเป็น และแยกหน้าที่ที่ขัดกันออกจากกัน' },
    { icon: 'layers', tone: 'amber', title: 'Role Explosion', body: 'สร้างบทบาทย่อยมากเกินไปจนหลายร้อยบทบาท ทับซ้อนกัน ตรวจทานและดูแลยาก' },
    { icon: 'key-plus', tone: 'amber', title: 'Overprivileged Role', body: 'บทบาทกว้างเกินไป ทุกคนที่ได้รับบทบาทนี้จึงได้สิทธิ์เกินงาน (Excessive Permissions)' }
  ], 200),
  `RBAC ช่วยให้ทำ Least Privilege และ SoD ง่ายขึ้น แต่ไม่รับประกันเองโดยอัตโนมัติ ผลลัพธ์ขึ้นกับการออกแบบบทบาทและการทบทวนอย่างต่อเนื่อง`,
  LINE('graduation-cap', 'blue', 'จำสอบ:', '<code>RBAC = Role Decides</code> · คำใบ้ในโจทย์ Job role, Job function, Predefined roles, Role-based permissions'));

// 3.2.7 ABAC
add(H3('topic-3-2-abac', '3.2.7 Attribute-Based Access Control (ABAC): ประเมินคุณลักษณะกับนโยบาย'),
  `**ABAC (Attribute-Based Access Control)** ตัดสินแต่ละคำขอโดยนำ **คุณลักษณะ (Attributes)** ของผู้ขอ ทรัพยากร การกระทำที่ร้องขอ และบริบทแวดล้อม ไปประเมินกับนโยบาย ผลเป็นอนุญาตหรือปฏิเสธทีละคำขอ ไม่ได้ผูกกับบทบาทอย่างเดียว บทบาทเป็นเพียงคุณลักษณะหนึ่งได้`,
  FIG(abacSvg, 'Policy Evaluation ประเมินคำขอตามนโยบาย ส่วนการเขียนและอนุมัตินโยบายเป็นงานของผู้ดูแลนโยบาย ทั้งสองเป็นคนละหน้าที่กัน'),
  `ตัวอย่างคุณลักษณะที่นโยบายอาจใช้ (ไม่ใช่หมวดหมู่ตายตัวของ ABAC ทุกระบบ):`,
  ROWS([
    { icon: 'user', html: '<strong>Subject</strong> — แผนก, ตำแหน่งงาน, ระดับตำแหน่ง, สถานะการจ้างงาน' },
    { icon: 'file-text', html: '<strong>Resource</strong> — ระดับชั้นความลับ, แผนกเจ้าของข้อมูล, ประเภทไฟล์' },
    { icon: 'globe', html: '<strong>Environment</strong> — เวลาที่ร้องขอ, วันในสัปดาห์, ตำแหน่งที่ตั้ง, เครือข่ายที่เชื่อมต่อ' },
    { icon: 'laptop', html: '<strong>Device</strong> — เครื่องบริษัทหรือส่วนตัว, สถานะการเข้ารหัส, สถานะซอฟต์แวร์ป้องกันไวรัส บางระบบจัดข้อมูลอุปกรณ์ไว้ใน Environment หรือ Subject แทน' },
    { icon: 'mouse-pointer', tone: 'amber', html: '<strong>Requested Action</strong> — Read, Write หรือ Delete ต้องประเมินร่วมด้วยเสมอ ผู้ใช้และไฟล์เดียวกันอาจอ่านได้แต่ลบไม่ได้' }
  ]),
  H4('scale', 'นโยบายตัวอย่าง: สัญญาการเงิน'),
  `นโยบายจากบทเรียน: อนุญาตให้ **อ่าน** ไฟล์สัญญาการเงินได้ เมื่อผู้ใช้สังกัดแผนก Finance ใช้คอมพิวเตอร์ของบริษัทที่เข้ารหัส และร้องขอในเวลาทำการ 08:30–17:00 เท่านั้น เขียนเป็น Pseudocode ได้ดังนี้`,
  `<div class="re-raw-log" role="region" aria-label="Pseudocode ของนโยบาย ABAC สำหรับอ่านสัญญาการเงิน" tabindex="0">`,
  `<pre class="reading-code-block"><code class="language-text" style="font-variant-ligatures:none">ALLOW IF&#10;    subject.department == "Finance"&#10;    AND resource.type == "FinanceContract"&#10;    AND device.managed == true&#10;    AND device.encrypted == true&#10;    AND environment.time &gt;= "08:30"&#10;    AND environment.time &lt;= "17:00"&#10;    AND action == "read"&#10;&#10;OTHERWISE DENY</code></pre>`,
  `</div>`,
  `นี่คือ **Pseudocode เพื่อการเรียนรู้** ไม่ใช่ไวยากรณ์ของภาษานโยบายใด เช่น XACML ทรัพยากรในตัวอย่างคงที่คือไฟล์ <code>FY2026-Vendor-Contract.pdf</code> ซึ่งมี <code>resource.type = "FinanceContract"</code>`,
  H4('list-checks', 'ลองประเมินคำขอ'),
  `เลือกคำขอทีละรายการเพื่อดูว่าแต่ละเงื่อนไขผ่านหรือไม่ และผลลัพธ์เป็นอย่างไร ผู้ใช้และไฟล์เหมือนกันเกือบทุกรายการ ต่างกันแค่บริบทหรือการกระทำ ปิดรายการที่เปิดอยู่เพื่อเริ่มใหม่`,
  ...REQUESTS.map(abacOption),
  `คำขอ 1 ได้รับอนุญาต แต่คำขอ 2–5 ถูกปฏิเสธ ทั้งที่เป็นอรคนเดิมกับไฟล์เดิม เพราะเปลี่ยนการกระทำ เวลา หรืออุปกรณ์ นี่คือจุดที่ ABAC ต่างจาก RBAC ซึ่งดูแค่ว่าผู้ใช้อยู่ในบทบาทใด`,
  `<div class="reading-callout info" role="note" style="margin-block:var(--space-xl) var(--space-lg)">`,
  `<div class="reading-callout-header">${I('lightbulb', 20, 'blue')}<span>บริบทวิชาการเพิ่มเติม (นอกสไลด์)</span></div>`,
  `<p>สไลด์ของบทเรียนไม่ได้ระบุข้อดีและข้อจำกัดของ ABAC ส่วนนี้จึงเป็นความรู้เสริม จุดเด่นคือ <strong>Fine-grained Access Control</strong> และ <strong>Context-aware Decisions</strong> ที่ประเมินเวลา สถานที่ และอุปกรณ์ได้ทุกครั้งที่ร้องขอ ข้อจำกัดคือ <strong>Policy Complexity</strong> และ <strong>Processing Overhead</strong> และกฎจำนวนมากต้องตรวจความถูกต้องและดูแลต่อเนื่อง (Rule Validation and Maintenance)</p>`,
  `<p>ABAC รองรับสถาปัตยกรรม Zero Trust ได้ดีเพราะตัดสินทีละคำขอตามบริบท แต่ ABAC ไม่ใช่ Zero Trust และไม่ได้ปลอดภัยหรือเหมาะกว่าโมเดลอื่นเสมอไป</p>`,
  `</div>`,
  LINE('graduation-cap', 'blue', 'จำสอบ:', '<code>ABAC = Attributes / Conditions</code> · คำใบ้ในโจทย์ Department, Device, Location, Time, Multiple Conditions'));

// 3.2.8
const ID_CASES = [
  ['เจ้าของโฟลเดอร์โครงการเพิ่มเพื่อนร่วมทีมให้แก้ไขไฟล์ได้เอง', 'DAC', 'เจ้าของทรัพยากรเป็นผู้ให้สิทธิ์ตามดุลยพินิจ'],
  ['ระบบปฏิเสธเพราะเอกสารมีป้าย Secret แต่ผู้ใช้มี Clearance ระดับ Confidential', 'MAC', 'นโยบายส่วนกลางเทียบ Label กับ Clearance'],
  ['พนักงานการเงินใหม่ 20 คนได้สิทธิ์ระบบบัญชีทันทีเมื่อได้รับ Finance Role', 'RBAC', 'สิทธิ์มาจากบทบาทงานที่กำหนดไว้ล่วงหน้า'],
  ['อนุญาตเฉพาะเครื่องบริษัทที่เข้ารหัส ในเวลาทำการ และให้อ่านอย่างเดียว', 'ABAC', 'นโยบายประเมินหลายคุณลักษณะและการกระทำร่วมกัน'],
  ['ระบบให้สิทธิ์พื้นฐานตาม Role แล้วตรวจอุปกรณ์และเวลาก่อนเปิดข้อมูลผู้ป่วย', 'RBAC ร่วมกับ ABAC', 'ระบบจริงผสมหลายโมเดลได้ โจทย์นี้ใช้ทั้งบทบาทและบริบท']
];
add(H3('topic-3-2-models-matrix', '3.2.8 Access Control Models Comparison: เทียบสี่โมเดล'),
  `**Access Control Model** อธิบายว่าระบบใช้อะไรเป็นฐานตัดสินว่า **ใครเข้าถึงทรัพยากรใดได้ และภายใต้เงื่อนไขใด** เพื่อให้การควบคุมสม่ำเสมอ บังคับใช้นโยบายความปลอดภัย ใช้หลัก Least Privilege และปกป้องข้อมูลสำคัญ ทั้งสี่โมเดลต่างกันที่ฐานของการตัดสิน`,
  GROUP([
    { icon: 'file-key', title: 'DAC · Owner', body: 'เจ้าของทรัพยากรให้สิทธิ์ตามดุลยพินิจ ภายในข้อจำกัดของระบบ' },
    { icon: 'landmark', title: 'MAC · Label + Central Policy', body: 'นโยบายส่วนกลางเทียบ Label ของข้อมูลกับ Clearance และ Need-to-Know' },
    { icon: 'users', title: 'RBAC · Role', body: 'สิทธิ์ผูกกับบทบาทงาน ผู้ใช้ได้สิทธิ์จากบทบาทที่ได้รับ' },
    { icon: 'sliders', title: 'ABAC · Attributes', body: 'ประเมินคุณลักษณะ บริบท และการกระทำกับนโยบายทีละคำขอ' }
  ], 260),
  `ตารางด้านล่างแยก **ฐานการตัดสิน** ออกจาก **กลไกหลัก** ทุกโมเดลมีระบบเป็นผู้บังคับใช้ผลจริง (Enforcement) และมีผู้ดูแลกำหนดหรืออนุมัตินโยบายในระดับองค์กร ความต่างอยู่ที่ใครหรืออะไรเป็นตัวตัดสินสิทธิ์ของแต่ละคำขอ`,
  HINT(5),
  TABLE(`| Access Control Model | Decision Basis / Authority | Primary Mechanism | Typical Use Case / Environment | Exam Keyword Triggers |
|---|---|---|---|---|
| **DAC** (Discretionary) | **Resource Owner** หรือผู้ได้รับมอบอำนาจ ภายในข้อจำกัดของระบบ | ACL ที่ผูกกับไฟล์หรือวัตถุ | ระบบแชร์ไฟล์ทั่วไป, Windows NTFS, Unix Permissions | *Owner decides*, *File creator sets access*, *Discretion* |
| **MAC** (Mandatory) | **Central Authority** ผ่านนโยบายของระบบ | Security Labels เทียบกับ Subject Clearances และ Need-to-Know | ทางทหาร, หน่วยงานความมั่นคง, ระบบข้อมูลลับของรัฐ, SELinux | *Security classification*, *Clearance*, *Top Secret*, *Labels* |
| **RBAC** (Role-Based) | **Predefined Role** ที่สะท้อนหน้าที่งาน | Permissions ผูกกับ Roles และ Users ได้รับ Roles | องค์กรธุรกิจ, สถาบันการเงิน, โรงพยาบาล, ERP | *Job function*, *Predefined roles*, *Onboarding scalability* |
| **ABAC** (Attribute-Based) | **Policy** ที่ประเมินคุณลักษณะในขณะร้องขอ | Subject, Resource, Action และ Environment Attributes | ระบบคลาวด์, การเข้าถึงที่ขึ้นกับบริบท, สถาปัตยกรรม Zero Trust | *Attributes*, *Environmental conditions*, *Time / Location / Device* |`),
  H4('stethoscope', 'สถานการณ์: เวชระเบียนและเอกสารวิจัยในสี่โมเดล', 'blue', true),
  `โรงพยาบาลแห่งหนึ่งกำหนดให้บุคลากรเข้าถึงเอกสารและฐานข้อมูลเวชระเบียน แต่ละฝ่ายเลือกโมเดลที่เหมาะกับบริบทของตน`,
  GROUP([
    { icon: 'file-key', title: 'DAC · นพ.สมชาย', body: ['นพ.สมชายสร้างไฟล์ผลวิจัย <code>Research_2026.docx</code> บนระบบแชร์ไฟล์ ในฐานะ Resource Owner เขากำหนดให้เพื่อนร่วมงานอ่านได้และไม่ให้คนอื่นเปิดได้เอง ภายใต้นโยบายข้อมูลของโรงพยาบาล', `ผลลัพธ์ ${OK('เพื่อนที่ได้รับสิทธิ์อ่านได้')}`] },
    { icon: 'landmark', title: 'MAC · นพ.สมเกียรติ', body: ['หน่วยวิจัยด้านความมั่นคงติดป้ายไฟล์เป็น Top Secret นพ.สมเกียรติมี Clearance ระดับ Top Secret แต่ไม่มี Need-to-Know ในโครงการนี้', `ผลลัพธ์ ${NO('ระบบส่วนกลางปฏิเสธ')}`] },
    { icon: 'users', title: 'RBAC · Emergency Nurse กับ Cardiologist', body: ['พยาบาลที่อยู่ใน Role Emergency Nurse บันทึกสัญญาณชีพได้ทันที แต่สั่งยาจำพวกสารเสพติดไม่ได้ เพราะสิทธิ์นั้นอยู่ใน Role แพทย์อย่าง Cardiologist', `ผลลัพธ์ ${OK('บันทึกสัญญาณชีพได้')} ${NO('สั่งยาควบคุมไม่ได้')}`] },
    { icon: 'sliders', title: 'ABAC · พยาบาลคนเดิม สองบริบท', body: ['ใช้แท็บเล็ตของโรงพยาบาลในกะ 08:00–16:00 ผ่าน Wi-Fi หอผู้ป่วย ระบบให้ดูประวัติผู้ป่วยได้ แต่ถ้าใช้สมาร์ตโฟนส่วนตัวเวลา 22:00 จากที่พัก Policy Engine ปฏิเสธ เพราะอุปกรณ์ เวลา และเครือข่ายไม่ตรงนโยบาย', `ผลลัพธ์ ${OK('ในกะ · อนุญาต')} ${NO('นอกกะ · ปฏิเสธ')}`] }
  ], 260),
  LINE('merge', 'blue', 'ใช้ร่วมกันได้:', 'สี่โมเดลไม่ใช่สถาปัตยกรรมที่ต้องเลือกเพียงหนึ่ง โรงพยาบาลเดียวกันใช้ DAC กับไฟล์วิจัย, RBAC กับระบบเวชระเบียน และเพิ่มเงื่อนไข ABAC ก่อนเปิดข้อมูลได้พร้อมกัน', 'var(--space-lg) var(--space-xl)'),
  H4('list-checks', 'ลองระบุโมเดลจากฐานการตัดสิน'),
  `อ่านสถานการณ์ ถามตัวเองว่า “อะไรเป็นตัวตัดสินสิทธิ์” แล้วเปิดดูเฉลย`,
  ...ID_CASES.map(([q, a, why], i) => `<details class="re-self-check">\n<summary>${i + 1}. ${q}</summary>\n<p><strong>${a}</strong> — ${why}</p>\n</details>`),
  EXAM('จำสอบ: สี่โมเดลในหนึ่งบรรทัด', ['<strong>DAC → Owner</strong> · <strong>MAC → Label + Central Policy</strong> · <strong>RBAC → Role</strong> · <strong>ABAC → Attributes / Conditions</strong>', 'คู่ที่มักสับสน: DAC กับ RBAC ต่างกันที่เจ้าของให้สิทธิ์ หรือบทบาทกำหนดสิทธิ์ · MAC กับ ABAC ต่างกันที่ใช้ Label ภายใต้นโยบายกลาง หรือใช้หลายคุณลักษณะและเงื่อนไข']),
  `</section>`);

const section = out.join('\n');
if (/⟦/.test(section)) throw new Error('unexpanded token');

// ---------- splice ----------
const file = process.argv[2];
if (file) {
  const s = fs.readFileSync(file, 'utf8');
  const startTag = '<section class="reading-objective-section reading-structured-objective" id="obj-3-2">';
  const endTag = '<section class="reading-objective-section reading-review-section reading-structured-objective" id="domain-3-review">';
  const a = s.indexOf(startTag), b = s.indexOf(endTag);
  if (a < 0 || b < 0 || b < a) throw new Error('markers not found');
  const next = s.slice(0, a) + section + '\n' + s.slice(b);
  if (process.argv.includes('--dry')) console.log(section.length, 'chars (dry)');
  else { fs.writeFileSync(file, next); console.log('spliced', section.length, 'chars'); }
}
export { evaluate, REQUESTS, POLICY, BIO };
